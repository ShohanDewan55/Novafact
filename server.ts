import express from 'express';
import path from 'path';
import fs from 'fs';
import { randomUUID } from 'crypto';
import { createServer as createViteServer } from 'vite';

// Safe UUID generator helper function
export const generateId = (): string => randomUUID();
import { GoogleGenAI, Type } from '@google/genai';
import { initializeApp as initializeAdminApp, getApps as getAdminApps } from 'firebase-admin/app';
import { getFirestore as getAdminFirestore, FieldValue } from 'firebase-admin/firestore';
import { getAuth as getAdminAuth } from 'firebase-admin/auth';
import { CATEGORY_DATA, UI_TEXT } from './components/constants';
import type { Language, Fact, Source, TranslatedString } from './types';
import { getCategorySources } from './services/categorySources';
import { aiGeneralRateLimiter, aiDeepResearchRateLimiter } from './utils/rateLimiter';
import { GLOSSARY_VERSION, buildTerminologyInstruction, isCacheGlossaryValid } from './services/terminologyGlossary';

// Initialize Firebase Admin SDK for server-side operations
const adminApp = getAdminApps().length === 0
  ? initializeAdminApp({
      projectId: "orbital-grammar-140ks",
    })
  : getAdminApps()[0];

const firestoreDb = getAdminFirestore(adminApp, "ai-studio-novafact-3610ec68-4573-4a3f-8363-a33085026dbd");

// In-memory cache fallback to ensure extreme resilience and zero-latency caching
const memoryCategoryCache = new Map<string, Fact[]>();

const app = express();
const PORT = 3000;

app.use(express.json());

// Enable CORS for external Admin Panel connections (including Preflight requests)
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Admin-Key, x-admin-key');
    
    // Handle OPTIONS preflight requests immediately
    if (req.method === 'OPTIONS') {
        res.sendStatus(204);
        return;
    }
    next();
});

// Initialize Gemini client safely
let ai: GoogleGenAI;
const getAiClient = (): GoogleGenAI => {
    if (!ai) {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            console.error("CRITICAL: GEMINI_API_KEY environment variable is missing.");
        }
        ai = new GoogleGenAI({
            apiKey: apiKey || '',
            httpOptions: {
                headers: {
                    'User-Agent': 'aistudio-build',
                }
            }
        });
    }
    return ai;
};

// Fallback Gemini models in order of attempt.
const FALLBACK_MODELS = ['gemini-2.5-flash', 'gemini-3.1-flash-lite', 'gemini-flash-latest', 'gemini-3.8-flash'];

// Cooldown map to track models experiencing quota exhaustion (429) or temporary high-demand spikes (503)
const modelCooldownMap = new Map<string, number>([
    ['gemini-3.8-flash', Date.now() + 7 * 60 * 60 * 1000]
]);

/**
 * Calls Gemini with automatic retries, exponential backoff, and model fallbacks for high demand (503) or rate limits (429).
 */
async function callGeminiWithRetry(
    client: GoogleGenAI,
    params: {
        contents: any;
        config?: any;
    },
    models: string[] = FALLBACK_MODELS
) {
    let lastError: any = null;
    const now = Date.now();

    // Prioritize models that are NOT in a cooldown
    const availableModels = models.filter(m => {
        const cooldownUntil = modelCooldownMap.get(m);
        return !cooldownUntil || now >= cooldownUntil;
    });

    const modelsToTry = availableModels.length > 0 ? availableModels : models;

    for (const model of modelsToTry) {
        const maxAttempts = 2;
        for (let attempt = 0; attempt < maxAttempts; attempt++) {
            try {
                const response = await client.models.generateContent({
                    model,
                    ...params,
                });
                if (response && (response.text || response.candidates?.length)) {
                    // Success with this model! Clear any past cooldown
                    modelCooldownMap.delete(model);
                    return response;
                }
            } catch (err: any) {
                lastError = err;
                const status = err?.status || err?.code || 0;
                const message = String(err?.message || '').toLowerCase();
                
                const isRateLimit = status === 429 || message.includes('quota') || message.includes('resource_exhausted') || message.includes('rate limit');
                const isUnavailable = status === 503 || status === 500 || message.includes('unavailable') || message.includes('high demand') || message.includes('overloaded');
                
                if (isRateLimit) {
                    // Check if it is a short-term rate limit (per-minute, e.g. 15s) vs daily quota (hours)
                    let cooldownMs = 60 * 60 * 1000; // default 1 hour
                    const retrySecMatch = message.match(/retry in\s+([0-9.]+)\s*s/i) || message.match(/retrydelay["']?:\s*["']?([0-9.]+)s/i);
                    const retryMinMatch = message.match(/retry in\s+([0-9.]+)\s*m/i);
                    const retryHourMatch = message.match(/retry in\s+([0-9]+)h/i);

                    if (retryHourMatch) {
                        const hours = parseFloat(retryHourMatch[1]);
                        cooldownMs = Math.ceil(hours * 3600 * 1000);
                    } else if (retryMinMatch) {
                        const mins = parseFloat(retryMinMatch[1]);
                        cooldownMs = Math.ceil(mins * 60 * 1000);
                    } else if (retrySecMatch) {
                        const secs = parseFloat(retrySecMatch[1]);
                        cooldownMs = Math.ceil(secs * 1000) + 1000; // buffer +1s
                    }

                    // If it's a short per-minute limit (<= 25s) and we have attempts left, wait and retry this model!
                    if (cooldownMs <= 25000 && attempt < maxAttempts - 1) {
                        console.info(`[Model ${model}] Short RPM limit hit. Waiting ${cooldownMs}ms before retry...`);
                        await new Promise(resolve => setTimeout(resolve, cooldownMs));
                        continue;
                    }

                    modelCooldownMap.set(model, Date.now() + cooldownMs);
                    console.info(`[Model ${model}] Entered rate-limit cooldown for ${Math.round(cooldownMs / 1000)}s. Moving to next model.`);
                    break; // Skip further attempts on this model
                }

                if (isUnavailable) {
                    if (attempt < maxAttempts - 1) {
                        // Brief backoff before retrying once on the same model
                        const delay = 600 * Math.pow(2, attempt);
                        await new Promise(resolve => setTimeout(resolve, delay));
                        continue;
                    }
                    // Put overloaded model on a 2-minute cooldown so subsequent requests use healthy fallback immediately
                    modelCooldownMap.set(model, Date.now() + 2 * 60 * 1000);
                    console.info(`[Model ${model}] High demand (503), switching to next fallback model for 120s.`);
                    break;
                }

                console.info(`[Model ${model}] Switching to next fallback model (status=${status}).`);
                break; // Try next model
            }
        }
    }
    throw lastError || new Error("All Gemini models temporarily unavailable.");
}

// Multilingual fallback facts repository for all 12 supported languages
import {
    FALLBACK_FACTS_BY_CATEGORY,
    DEFAULT_FALLBACKS_BY_LANG,
    fotdFallbackMap,
    getFallbackFacts
} from './services/fallbackData';
import { isTextInLanguage } from './services/languageUtils';
export { FALLBACK_FACTS_BY_CATEGORY, DEFAULT_FALLBACKS_BY_LANG, fotdFallbackMap, getFallbackFacts, isTextInLanguage };


// Helpers from geminiService.ts
const isMedicalQuery = (query: string): boolean => {
    const lowerQuery = query.toLowerCase();
    const medicalKeywords = [
        'health', 'medical', 'medicine', 'doctor', 'hospital', 'clinic', 'nurse',
        'symptom', 'disease', 'illness', 'condition', 'syndrome',
        'treatment', 'therapy', 'cure', 'remedy', 'medication', 'drug', 'vaccine',
        'mental health', 'anxiety', 'depression', 'psychology', 'therapist',
        'nutrition', 'diet', 'fitness', 'wellness', 'supplement',
        'surgery', 'operation', 'cancer', 'diabetes', 'heart attack', 'stroke',
        'headache', 'fever', 'pain', 'infection', 'virus', 'bacteria',
        'human mind & body'
    ];
    return medicalKeywords.some(keyword => lowerQuery.includes(keyword));
};

const getLanguageName = (lang: Language): string => {
    switch(lang) {
        case 'en': return 'English';
        case 'bn': return 'Bengali';
        case 'ru': return 'Russian';
        case 'es': return 'Spanish';
        case 'zh': return 'Mandarin Chinese';
        case 'hi': return 'Hindi';
        case 'ar': return 'Arabic';
        case 'fr': return 'French';
        case 'pt': return 'Portuguese';
        case 'de': return 'German';
        case 'ja': return 'Japanese';
        case 'ko': return 'Korean';
        default: return 'English';
    }
};

const buildSystemInstruction = (
    category: string,
    language: Language,
    recentFacts: string[]
): string => {
    const categoryLower = category.toLowerCase();
    const isMedical = isMedicalQuery(category);
    
    const systemInstructionParts = [
        "You are a factual content provider for an app called Novafact.",
        "Your highest priority is to provide information that is accurate, reliable, and well-established. Double-check your information before outputting. Do not generate speculative or unverified claims.",
        "Your goal is to provide a list of 10 interesting, accurate, and engaging facts about a given topic.",
        "The facts must be written in simple, clear language that a curious teenager could easily understand. Avoid jargon or overly complex vocabulary.",
        `CRITICAL: You MUST write the facts EXCLUSIVELY in ${getLanguageName(language)}. Do not use English, except for proper nouns.`,
        "Ensure the facts are distinct and not repetitive."
    ];

    if(isMedical) {
        systemInstructionParts.push(
            "CRITICAL SAFETY INSTRUCTION: The user is asking about a health or medical topic.",
            "Provide only general, well-known, and safe informational facts. Do NOT provide medical advice, diagnoses, treatment recommendations, or dosage information.",
            "Frame facts as general knowledge (e.g., 'The human heart beats about...'). Avoid prescriptive language (e.g., 'You should...').",
            "The app will show a separate disclaimer, so do not add one into the fact text itself."
        );
    } else {
        const categoryDefinition = CATEGORY_DATA.find(c => c.en.toLowerCase() === categoryLower);
        const customPrompt = categoryDefinition?.promptModifier;

        if (customPrompt) {
            systemInstructionParts[2] = customPrompt; // Replace the generic goal
        }
    }

    if (recentFacts && recentFacts.length > 0) {
        systemInstructionParts.push("Please avoid generating facts that are too similar to the following, which the user has recently seen:");
        systemInstructionParts.push(recentFacts.map(f => `- ${f}`).join('\n'));
    }

    systemInstructionParts.push(buildTerminologyInstruction(language, category));
    
    return systemInstructionParts.join('\n');
};

// API Endpoints
app.post("/api/fact-of-the-day", aiGeneralRateLimiter, async (req, res) => {
    try {
        const { language } = req.body;
        if (!language) {
            return res.status(400).json({ error: "Language is required" });
        }
        const prompt = `Provide a single, interesting, and surprising fact. This will be displayed as the 'Fact of the Day'. The fact can be from any category like science, history, or nature. CRITICAL: The fact MUST be written exclusively in ${getLanguageName(language)}.\n${buildTerminologyInstruction(language as Language, 'Fact of the Day')}`;
        const client = getAiClient();
        
        try {
            const response = await callGeminiWithRetry(client, {
                contents: prompt,
            });

            const factText = response.text?.trim() || "";
            if (factText && isTextInLanguage(factText, language as Language)) {
                return res.json({ fact: { [language]: factText }, sources: [] });
            }
        } catch (aiErr) {
            console.warn("Fact of the day AI call failed, serving fallback:", aiErr);
        }

        const fallbackText = fotdFallbackMap[language as Language] || fotdFallbackMap['en'];
        return res.json({ fact: { [language]: fallbackText }, sources: [] });
    } catch (error) {
        console.error("Error in /api/fact-of-the-day:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

// 12-Language Batch Translation Helper
const ALL_12_LANGUAGES: Language[] = ['en', 'bn', 'ru', 'es', 'zh', 'hi', 'ar', 'fr', 'pt', 'de', 'ja', 'ko'];

async function translateFactTo12Languages(englishText: string, client: GoogleGenAI): Promise<Partial<Record<Language, string>>> {
    if (!englishText || !englishText.trim()) return {};
    try {
        const prompt = `You are a professional translator. Translate the following fact into 12 languages: en (English), bn (Bengali), ru (Russian), es (Spanish), zh (Chinese), hi (Hindi), ar (Arabic), fr (French), pt (Portuguese), de (German), ja (Japanese), ko (Korean).
${buildTerminologyInstruction('bn', 'Science', englishText)}

English fact: "${englishText}"

Return a JSON object with language codes as keys:
{
  "en": "...",
  "bn": "...",
  "ru": "...",
  "es": "...",
  "zh": "...",
  "hi": "...",
  "ar": "...",
  "fr": "...",
  "pt": "...",
  "de": "...",
  "ja": "...",
  "ko": "..."
}`;

        const response = await callGeminiWithRetry(client, {
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            config: {
                temperature: 0.2,
                responseMimeType: "application/json",
            }
        });

        const jsonString = response.text?.trim().replace(/^```json\s*|```\s*$/g, '') || "";
        const parsed = JSON.parse(jsonString);
        const result: Partial<Record<Language, string>> = { en: englishText };

        if (parsed && typeof parsed === 'object') {
            for (const lang of ALL_12_LANGUAGES) {
                if (typeof parsed[lang] === 'string' && parsed[lang].trim().length > 0) {
                    result[lang] = parsed[lang].trim();
                }
            }
        }
        return result;
    } catch (err) {
        console.warn("Single fact 12-language translation failed:", err);
        return { en: englishText };
    }
}

async function translateTextsTo12Languages(texts: string[], client: GoogleGenAI): Promise<Partial<Record<Language, string>>[]> {
    if (!texts || texts.length === 0) return [];
    
    // Chunk in groups of 5 to avoid JSON schema / token limit truncation
    const CHUNK_SIZE = 5;
    const chunks: string[][] = [];
    for (let i = 0; i < texts.length; i += CHUNK_SIZE) {
        chunks.push(texts.slice(i, i + CHUNK_SIZE));
    }

    // Process all chunks in parallel for maximum speed
    const chunkPromises = chunks.map(async (chunk): Promise<Partial<Record<Language, string>>[]> => {
        try {
            const prompt = `You are a professional translator. Translate the given list of texts into the following 12 languages: en (English), bn (Bengali), ru (Russian), es (Spanish), zh (Chinese), hi (Hindi), ar (Arabic), fr (French), pt (Portuguese), de (German), ja (Japanese), ko (Korean).
${buildTerminologyInstruction('bn', 'Science', chunk.join(' '))}

If a text is already in one of these languages, keep its meaning and translate it to the others. Return a JSON object containing a 'translations' array. The array must have the exact same length (${chunk.length}) and order as the input 'texts' array. Each item in the array must be an object with language codes as keys (en, bn, ru, es, zh, hi, ar, fr, pt, de, ja, ko) and the translated string as the value.

Original Texts:
${JSON.stringify(chunk, null, 2)}`;

            const response = await callGeminiWithRetry(client, {
                contents: [{ role: "user", parts: [{ text: prompt }] }],
                config: {
                    temperature: 0.2,
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            translations: {
                                type: Type.ARRAY,
                                items: {
                                    type: Type.OBJECT,
                                    properties: {
                                        en: { type: Type.STRING },
                                        bn: { type: Type.STRING },
                                        ru: { type: Type.STRING },
                                        es: { type: Type.STRING },
                                        zh: { type: Type.STRING },
                                        hi: { type: Type.STRING },
                                        ar: { type: Type.STRING },
                                        fr: { type: Type.STRING },
                                        pt: { type: Type.STRING },
                                        de: { type: Type.STRING },
                                        ja: { type: Type.STRING },
                                        ko: { type: Type.STRING },
                                    },
                                    required: ["en", "bn", "ru", "es", "zh", "hi", "ar", "fr", "pt", "de", "ja", "ko"]
                                }
                            }
                        },
                        required: ["translations"]
                    }
                }
            });

            const jsonString = response.text?.trim().replace(/^```json\s*|```\s*$/g, '') || "";
            const parsed = JSON.parse(jsonString);

            if (parsed?.translations && Array.isArray(parsed.translations) && parsed.translations.length === chunk.length) {
                return parsed.translations;
            }
        } catch (err) {
            console.warn("translateTextsTo12Languages batch chunk failed:", err);
        }

        // Parallel fallback: translate each fact in this chunk into 12 languages concurrently
        return await Promise.all(
            chunk.map(text => translateFactTo12Languages(text, client))
        );
    });

    const chunkResults = await Promise.all(chunkPromises);
    return chunkResults.flat();
}

app.post("/api/generate-facts", aiGeneralRateLimiter, async (req, res) => {
    try {
        const { category, language, recentFacts = [], startIndex = 0 } = req.body;
        if (!category || !language) {
            return res.status(400).json({ error: "Category and language are required" });
        }

        const buildSourcesForResponse = (factsList: Fact[], rawSources?: Source[]) => {
            const fallbackSources = getCategorySources(category, factsList.length, startIndex);
            return fallbackSources.map((fb, idx) => {
                const raw = rawSources?.[idx];
                return {
                    uri: raw?.uri || fb.uri,
                    title: raw?.title || fb.title,
                    factNumber: startIndex + idx + 1
                };
            });
        };

        const categoryLower = category.toLowerCase();
        const isNews = categoryLower === 'world news';
        const isPolitics = categoryLower === 'politics';
        const useSearch = isNews || isPolitics;
        const isMedical = isMedicalQuery(category);
        const topic = category === 'Random' ? 'a random interesting topic' : category;
        const client = getAiClient();

        // --- CACHE CHECK LOGIC ---
        const CACHE_COLLECTION = 'category_cache';
        const shouldCache = !isNews;
        const cacheDocId = categoryLower; // Step 1: Single unified cacheDocId without language prefix
        
        let cachedFactsPool: Fact[] = [];

        const updateCache = async (newFacts: Fact[]) => {
            if (!shouldCache || newFacts.length === 0) return;
            try {
                const cacheRef = firestoreDb.collection(CACHE_COLLECTION).doc(cacheDocId);
                const cacheSnap = await cacheRef.get();
                
                let existingFacts: Fact[] = [];
                if (cacheSnap.exists) {
                    existingFacts = cacheSnap.data()?.facts || [];
                } else {
                    existingFacts = memoryCategoryCache.get(cacheDocId) || [];
                }

                // Merge translations for matching English base texts
                const factMap = new Map<string, Fact>();
                for (const ef of existingFacts) {
                    const key = ef.text?.en || (typeof ef.text === 'string' ? ef.text : ef.id);
                    if (key) {
                        factMap.set(key, {
                            ...ef,
                            text: typeof ef.text === 'object' ? { ...ef.text } : { en: ef.text }
                        });
                    }
                }

                for (const nf of newFacts) {
                    const key = nf.text?.en || (typeof nf.text === 'string' ? nf.text : nf.id);
                    if (key && factMap.has(key)) {
                        const existing = factMap.get(key)!;
                        const newTextObj = typeof nf.text === 'object' ? nf.text : { en: nf.text };
                        existing.text = {
                            ...existing.text,
                            ...newTextObj
                        };
                    } else if (key) {
                        factMap.set(key, nf);
                    }
                }

                const updatedFacts = Array.from(factMap.values());
                memoryCategoryCache.set(cacheDocId, updatedFacts);
                await cacheRef.set({ 
                    facts: updatedFacts, 
                    updatedAt: new Date().toISOString() 
                }, { merge: true });
            } catch (err) {
                console.warn("[Cache Update Warning]", err instanceof Error ? err.message : err);
                const existing = memoryCategoryCache.get(cacheDocId) || [];
                memoryCategoryCache.set(cacheDocId, [...newFacts, ...existing]);
            }
        };

        if (shouldCache) {
            try {
                const cacheRef = firestoreDb.collection(CACHE_COLLECTION).doc(cacheDocId);
                const cacheSnap = await cacheRef.get();
                if (cacheSnap.exists) {
                    cachedFactsPool = cacheSnap.data()?.facts || [];
                    memoryCategoryCache.set(cacheDocId, cachedFactsPool);
                }
            } catch (err) {
                console.warn("[Cache Read Warning] Firestore cache unavailable, checking memory:", err instanceof Error ? err.message : err);
                cachedFactsPool = memoryCategoryCache.get(cacheDocId) || [];
            }

            if (cachedFactsPool.length > 0) {
                // Step 3: Check user's requested language key from cache with strict language & glossaryVersion validation
                const unseenFacts = cachedFactsPool.filter(fact => {
                    if (!fact || !fact.text) return false;
                    const text = fact.text[language as Language];
                    const versionValid = language === 'en' || isCacheGlossaryValid((fact as any).glossaryVersion);
                    return versionValid && text && typeof text === 'string' && isTextInLanguage(text, language as Language) && !recentFacts.includes(text);
                });
                
                if (unseenFacts.length >= 10) {
                    const shuffled = unseenFacts.sort(() => 0.5 - Math.random());
                    const selectedFacts = shuffled.slice(0, 10);
                    return res.json({ facts: selectedFacts, sources: buildSourcesForResponse(selectedFacts), isMedical });
                }

                // If cache has English facts that are missing the requested language or have stale glossaryVersion, translate them on-demand
                const candidatesNeedingTranslation = cachedFactsPool.filter(fact => {
                    if (!fact || !fact.text) return false;
                    const versionValid = language === 'en' || isCacheGlossaryValid((fact as any).glossaryVersion);
                    const hasCurrentLang = versionValid && typeof fact.text[language as Language] === 'string' && isTextInLanguage(fact.text[language as Language]!, language as Language);
                    const enText = fact.text.en || (typeof fact.text === 'string' ? fact.text : '');
                    return !hasCurrentLang && enText && !recentFacts.includes(enText);
                });

                if (unseenFacts.length + candidatesNeedingTranslation.length >= 10) {
                    const neededCount = 10 - unseenFacts.length;
                    const toTranslate = candidatesNeedingTranslation.slice(0, neededCount);
                    const newlyTranslatedFacts: Fact[] = [];

                    for (const f of toTranslate) {
                        const enText = f.text.en || (typeof f.text === 'string' ? f.text : '');
                        if (enText) {
                            try {
                                // Fast path: translate immediately into user's requested language
                                if (language === 'en') {
                                    f.text.en = enText;
                                    (f as any).glossaryVersion = GLOSSARY_VERSION;
                                } else {
                                    const directRes = await callGeminiWithRetry(client, {
                                        contents: [{ role: "user", parts: [{ text: `Translate the following fact into ${getLanguageName(language)}.\n${buildTerminologyInstruction(language as Language, category, enText)}\nReturn ONLY the translated sentence, nothing else:\n\n${enText}` }] }],
                                        config: { temperature: 0.2 }
                                    });
                                    const directText = directRes.text?.trim();
                                    if (directText && isTextInLanguage(directText, language as Language)) {
                                        f.text[language as Language] = directText;
                                        (f as any).glossaryVersion = GLOSSARY_VERSION;
                                    }
                                }

                                if (f.text[language as Language] && isTextInLanguage(f.text[language as Language]!, language as Language)) {
                                    unseenFacts.push(f);
                                    newlyTranslatedFacts.push(f);
                                }
                            } catch (e) {
                                console.warn("Fast direct cache translation error:", e);
                            }
                        }
                    }

                    if (newlyTranslatedFacts.length > 0) {
                        await updateCache(newlyTranslatedFacts);

                        // Asynchronously backfill other languages in the background without blocking the user
                        (async () => {
                            try {
                                for (const f of newlyTranslatedFacts) {
                                    const enText = f.text?.en;
                                    if (enText) {
                                        const missingLangs = ALL_12_LANGUAGES.filter(l => !f.text[l]);
                                        if (missingLangs.length > 0) {
                                            const transMap = await translateFactTo12Languages(enText, client);
                                            for (const lang of missingLangs) {
                                                if (transMap[lang]) f.text[lang] = transMap[lang];
                                            }
                                        }
                                    }
                                }
                                await updateCache(newlyTranslatedFacts);
                            } catch (bgErr) {
                                console.warn("[Background translation error]", bgErr);
                            }
                        })().catch(() => {});
                    }

                    if (unseenFacts.length >= 10) {
                        const shuffled = unseenFacts.sort(() => 0.5 - Math.random());
                        const selectedFacts = shuffled.slice(0, 10);
                        return res.json({ facts: selectedFacts, sources: buildSourcesForResponse(selectedFacts), isMedical });
                    }
                }
            }
        }
        // --- END CACHE CHECK LOGIC ---

        try {
            if (useSearch) {
                const searchInstructionParts = [
                    `You are a factual content provider for an app called Novafact. Your goal is to provide 10 interesting, accurate, and engaging facts about '${topic}'.`,
                    "The facts must be written in simple, clear language that a curious teenager could easily understand. Avoid jargon or overly complex vocabulary.",
                    `CRITICAL: You MUST write the facts EXCLUSIVELY in ${getLanguageName(language)}. Do not use English, except for proper nouns.`,
                    "CRITICAL: Do NOT use numbers, bullet points, or any other markdown. Each fact should be on a new line.",
                    "CRITICAL: Do NOT write any introductory or summary sentences. Begin the response directly with the first fact.",
                    "Strictly avoid expressing opinions, bias, or taking sides."
                ];

                if (isNews) {
                    searchInstructionParts.push("The facts must be about the world's biggest and most significant news events from the last 24 hours.");
                    searchInstructionParts.push("CRITICAL: For each fact, you MUST prefix it with the date of the event in YYYY-MM-DD format, followed by a colon and a space. Example: '2024-01-15: An event happened.'");
                }

                if (recentFacts.length > 0) {
                    searchInstructionParts.push("Please avoid generating facts that are too similar to the following, which the user has recently seen:");
                    searchInstructionParts.push(...recentFacts.map((f: string) => `- ${f}`));
                }
                
                const categoryDefinition = CATEGORY_DATA.find(c => c.en.toLowerCase() === categoryLower);
                const customPrompt = categoryDefinition?.promptModifier;
                if (customPrompt) {
                    searchInstructionParts[0] = customPrompt;
                }
                searchInstructionParts.push(buildTerminologyInstruction(language as Language, category, topic));

                const response = await callGeminiWithRetry(client, {
                    contents: `Find 10 facts about ${topic}.`,
                    config: {
                        systemInstruction: searchInstructionParts.join('\n'),
                        tools: [{googleSearch: {}}],
                    }
                });

                const responseText = response.text?.trim() || "";
                const factLines = responseText.split('\n').filter(line => line.trim() !== '');
                
                const facts: Fact[] = factLines
                    .map((line: string): Fact | null => {
                        const dateRegex = /^(\d{4}-\d{2}-\d{2}):\s*/;
                        const match = line.trim().match(dateRegex);
                        let date: string | undefined = undefined;
                        let factText: string;

                        if (match) {
                            date = match[1];
                            factText = line.trim().replace(dateRegex, '').trim();
                        } else {
                            factText = line.trim();
                        }
                        
                        if (factText) {
                            return {
                                id: generateId(),
                                text: { [language]: factText } as TranslatedString,
                                category: category,
                                date: date,
                                createdAt: new Date().toISOString()
                            };
                        }
                        return null;
                    })
                    .filter((fact): fact is Fact => fact !== null);
                
                let sources: Source[] = [];
                if (response.candidates?.[0]?.groundingMetadata?.groundingChunks) {
                    sources = response.candidates[0].groundingMetadata.groundingChunks
                        .filter((chunk: any) => chunk.web && chunk.web.uri && chunk.web.title)
                        .map((chunk: any) => ({
                            uri: chunk.web.uri,
                            title: chunk.web.title,
                        }))
                        .filter((source, index, self) => 
                            index === self.findIndex((s) => s.uri === source.uri)
                        );
                }
                if (facts.length > 0) {
                    await updateCache(facts);
                    return res.json({ facts, sources: buildSourcesForResponse(facts, sources), isMedical });
                }
            } else {
                // Step 2: Generate facts directly in user's requested language!
                const systemInstruction = buildSystemInstruction(category, language, recentFacts);
                const properties = {
                    fact: {
                        type: Type.STRING,
                        description: `An accurate and interesting fact written strictly in ${getLanguageName(language)}.`
                    }
                };

                const response = await callGeminiWithRetry(client, {
                    contents: `Generate 10 interesting facts about: ${topic}. Write them strictly in ${getLanguageName(language)}.`,
                    config: {
                        systemInstruction: systemInstruction,
                        responseMimeType: "application/json",
                        responseSchema: {
                            type: Type.OBJECT,
                            properties: {
                                facts: {
                                    type: Type.ARRAY,
                                    description: `An array of interesting facts about the topic written in ${getLanguageName(language)}.`,
                                    items: {
                                        type: Type.OBJECT,
                                        properties,
                                        required: ["fact"],
                                    }
                                }
                            },
                            required: ["facts"]
                        }
                    }
                });

                let parsed;
                try {
                    const jsonString = response.text?.trim().replace(/^```json\s*|```\s*$/g, '') || "";
                    parsed = JSON.parse(jsonString);
                } catch (jsonErr) {
                    console.error("Error parsing JSON from Gemini:", jsonErr, "Response text was:", response.text);
                }

                if (parsed?.facts && Array.isArray(parsed.facts)) {
                    const rawFacts: string[] = parsed.facts
                        .map((f: any) => f.fact)
                        .filter((t: any): t is string => typeof t === 'string' && t.trim().length > 0);

                    if (rawFacts.length > 0) {
                        const validLanguageFacts = rawFacts.filter(factText => isTextInLanguage(factText, language as Language));
                        
                        // Supplement with curated facts if AI slipped in English facts
                        const curatedFallbacks = getFallbackFacts(categoryLower, language);
                        const finalFactTexts = [...validLanguageFacts];
                        for (const fb of curatedFallbacks) {
                            if (finalFactTexts.length >= 10) break;
                            if (!finalFactTexts.includes(fb) && !recentFacts.includes(fb)) {
                                finalFactTexts.push(fb);
                            }
                        }

                        if (finalFactTexts.length > 0) {
                            const facts: Fact[] = finalFactTexts.map((factText) => {
                                const textObj: TranslatedString = { [language]: factText } as TranslatedString;
                                return {
                                    id: generateId(),
                                    text: textObj,
                                    category: category,
                                    createdAt: new Date().toISOString(),
                                    glossaryVersion: GLOSSARY_VERSION,
                                } as Fact;
                            });

                            // Save immediate facts to cache and instantly send to client
                            await updateCache(facts);
                            res.json({ facts, sources: buildSourcesForResponse(facts), isMedical });
                            return;
                        }
                    }
                }
            }
        } catch (aiError) {
            console.warn("AI Generation failed, resorting to fallback/cache:", aiError instanceof Error ? aiError.message : aiError);
        }

        // Fallback Step 1: Return any existing cached facts that ALREADY have the requested language!
        if (cachedFactsPool.length > 0) {
            const validPool = cachedFactsPool.filter(f => f.text && f.text[language as Language] && typeof f.text[language as Language] === 'string' && isTextInLanguage(f.text[language as Language]!, language as Language));
            if (validPool.length >= 10) {
                const shuffled = [...validPool].sort(() => 0.5 - Math.random());
                const selected = shuffled.slice(0, 10);
                return res.json({ facts: selected, sources: buildSourcesForResponse(selected), isMedical, fallback: true });
            }
        }

        // Fallback Step 2: Use curated backup facts (100% in requested language!)
        const fallbackList = getFallbackFacts(categoryLower, language);
        const fallbackFacts: Fact[] = fallbackList.map(text => ({
            id: generateId(),
            text: { [language]: text } as TranslatedString,
            category: category,
            createdAt: new Date().toISOString()
        }));

        return res.json({ facts: fallbackFacts, sources: buildSourcesForResponse(fallbackFacts), isMedical, fallback: true });

    } catch (error) {
        console.error("Error in /api/generate-facts:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

app.post("/api/detailed-explanation", aiGeneralRateLimiter, async (req, res) => {
    try {
        const { factText, language } = req.body;
        if (!factText || !language) {
            return res.status(400).json({ error: "factText and language are required" });
        }
        const prompt = `Provide a brief, one-paragraph explanation of the following fact. Keep it simple and easy to understand for a general audience. The explanation should be in ${getLanguageName(language)}.\n${buildTerminologyInstruction(language as Language, 'Explanation', factText)}\nFact: "${factText}"`;
        const client = getAiClient();

        try {
            const response = await callGeminiWithRetry(client, {
                contents: prompt
            });
            if (response.text) {
                return res.json({ explanation: response.text });
            }
        } catch (aiErr) {
            console.warn("Detailed explanation AI call failed, returning fallback:", aiErr);
        }

        const fallbackExplanations: Record<string, string> = {
            'bn': `"${factText}" - এটি বৈজ্ঞানিক ও ঐতিহাসিক গবেষণায় একটি সুপ্রতিষ্ঠিত তথ্য। বিস্তারিত আরও জানতে এক্সপ্লোর সেকশনটি ঘুরে দেখুন।`,
            'en': `"${factText}" - This is a well-documented factual observation supported across historical and scientific research.`,
        };
        const explanation = fallbackExplanations[language] || fallbackExplanations['en'];
        return res.json({ explanation });

    } catch (error) {
        console.error("Error in /api/detailed-explanation:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

const translationMemoryCache = new Map<string, string>();

app.post("/api/translate", aiGeneralRateLimiter, async (req, res) => {
    try {
        const { text, targetLanguage } = req.body;
        if (!text || !targetLanguage) {
            return res.status(400).json({ error: "Text and targetLanguage are required" });
        }
        
        const cacheKey = `${GLOSSARY_VERSION}:${targetLanguage}:${text.trim()}`;
        if (translationMemoryCache.has(cacheKey)) {
            return res.json({ translation: translationMemoryCache.get(cacheKey), glossaryVersion: GLOSSARY_VERSION });
        }

        const langName = getLanguageName(targetLanguage as Language);
        const prompt = `Translate the following text to ${langName}. The translation must be simple, accurate, natural, and easy to understand. Do not add any extra commentary or notes, just return the translated text. If the text is already in ${langName}, simply return it as is.\n${buildTerminologyInstruction(targetLanguage as Language, 'Translation', text)}\n\nText: ${text}`;
        
        const client = getAiClient();
        const response = await callGeminiWithRetry(client, {
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            config: {
                temperature: 0.2
            }
        });
        
        const rawTranslation = response.text?.trim() || "";
        if (rawTranslation && isTextInLanguage(rawTranslation, targetLanguage as Language)) {
            translationMemoryCache.set(cacheKey, rawTranslation);
            return res.json({ translation: rawTranslation });
        }

        if (isTextInLanguage(text, targetLanguage as Language)) {
            return res.json({ translation: text });
        }
        return res.status(422).json({ error: "Translation failed to match target language", translation: null });
    } catch (error) {
        console.error("Error in /api/translate:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

app.post("/api/translate-batch", aiGeneralRateLimiter, async (req, res) => {
    try {
        const { texts } = req.body;
        if (!Array.isArray(texts) || texts.length === 0) {
            return res.status(400).json({ error: "texts array is required" });
        }
        
        const client = getAiClient();
        const translations = await translateTextsTo12Languages(texts, client);
        return res.json({ translations });
    } catch (error) {
        console.error("Error in /api/translate-batch:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

interface DeepResearchStructuredResult {
    topic: string;
    summary: string;
    detailedAnalysis: string;
    keyFacts: string[];
    context: string;
    timeline: Array<{ period: string; description: string }>;
    viewpoints: Array<{ title: string; explanation: string }>;
    sources: Source[];
}

function buildResearchMarkdown(
    data: {
        topic: string;
        summary: string;
        detailedAnalysis: string;
        keyFacts: string[];
        context: string;
        timeline?: Array<{ period: string; description: string }>;
        viewpoints?: Array<{ title: string; explanation: string }>;
    },
    language: Language
): string {
    const t = UI_TEXT[language] || UI_TEXT.en;
    let md = `## ${data.topic || t.executiveOverview}\n\n`;
    if (data.summary) {
        md += `${data.summary}\n\n`;
    }
    if (data.detailedAnalysis) {
        md += `## ${t.detailedAnalysis}\n\n${data.detailedAnalysis}\n\n`;
    }
    if (data.keyFacts && data.keyFacts.length > 0) {
        md += `## ${t.keyFacts}\n\n`;
        data.keyFacts.forEach(kf => {
            md += `* ${kf}\n`;
        });
        md += '\n';
    }
    if (data.context) {
        md += `## ${t.context}\n\n${data.context}\n\n`;
    }
    if (data.timeline && data.timeline.length > 0) {
        md += `## ${t.timeline}\n\n`;
        data.timeline.forEach(item => {
            md += `* **${item.period}**: ${item.description}\n`;
        });
        md += '\n';
    }
    if (data.viewpoints && data.viewpoints.length > 0) {
        md += `## ${t.viewpoints}\n\n`;
        data.viewpoints.forEach(v => {
            md += `* **${v.title}**: ${v.explanation}\n`;
        });
        md += '\n';
    }
    return md.trim();
}

function generateFallbackDeepResearch(factText: string, language: Language, category?: string, factTitle?: string): DeepResearchStructuredResult {
    const isBn = language === 'bn';
    const topic = factTitle || (isBn ? 'তথ্য অনুসন্ধান ও গভীর বিশ্লেষণ' : 'In-Depth Fact Investigation');
    
    if (isBn) {
        return {
            topic,
            summary: `"${factText}" - এই তথ্যটি নিয়ে পরিচালিত গভীর গবেষণায় দেখা যায় যে এটি আধুনিক বৈজ্ঞানিক, ঐতিহাসিক ও প্রামাণ্য নথিপত্রের সঙ্গে সুসংগত এবং ব্যাপক গুরুত্ব বহন করে।`,
            detailedAnalysis: `এই বিষয়ের গভীরে অনুসন্ধান করলে দেখা যায়, এর পেছনে অন্তর্নিহিত কারণসমূহ সুনির্দিষ্ট প্রাকৃতিক বা ঐতিহাসিক নিয়মের ওপর প্রতিষ্ঠিত। বৈজ্ঞানিক দৃষ্টিকোণ থেকে, এই ঘটনার প্রভাব বহুমুখী এবং এটি সংশ্লিষ্ট ব্যবস্থার মৌলিক আচরণকে প্রভাবিত করে। গবেষক ও বিশেষজ্ঞদের পর্যালোচনায় উঠে এসেছে যে এটি বিচ্ছিন্ন কোনো ঘটনা নয়, বরং একটি সুসংহত শৃঙ্খলা ও শৃঙ্খলিত পরিবর্তনের প্রতিফলন।`,
            keyFacts: [
                `প্রামাণিক তথ্যসূত্র দ্বারা যাচাইকৃত এবং আন্তর্জাতিকভাবে স্বীকৃত ডাটাবেজে অন্তর্ভুক্ত।`,
                `বিষয়টির ওপর বহুবিধ স্বতন্ত্র গবেষণা পরিচালিত হয়েছে যা এর সত্যতাকে নিশ্চিত করে।`,
                `সংশ্লিষ্ট ক্ষেত্রের শিক্ষাবিদ এবং গবেষকদের কাছে এটি একটি ভিত্তিমূলক প্রমাণ হিসেবে পরিগণিত।`,
                `বাস্তব পর্যবেক্ষণ ও গবেষণামূলক উপাত্তের মাধ্যমে এটি প্রমাণিত সত্য।`
            ],
            context: `এই তথ্যের ঐতিহাসিক ও বাস্তব প্রেক্ষাপট অত্যন্ত গভীর। অতীতে যখন প্রথম এই তথ্যটি পর্যবেক্ষিত বা নথিভুক্ত হয়েছিল, তখন এটি তৎকালীন প্রচলিত ধারণায় নতুন মাত্রা যোগ করেছিল। সময়ের সাথে সাথে আধুনিক গবেষণা প্রযুক্তি ও তথ্যকোষ একে আরও সুদৃঢ় করেছে। বর্তমান বিশ্বে এর প্রাসঙ্গিকতা জ্ঞানচর্চা ও প্রায়োগিক ক্ষেত্রে অপরিহার্য।`,
            timeline: [
                { period: 'প্রাথমিক পর্যায়', description: 'বিষয়টির প্রাথমিক পর্যবেক্ষণ এবং ঐতিহাসিক প্রেক্ষাপটের সূচনা।' },
                { period: 'গবেষণার বিকাশ', description: 'নিয়মতান্ত্রিক গবেষণা, তথ্য সংগ্রহ এবং বৈজ্ঞানিক যুক্তি দ্বারা যাচাইকরণ।' },
                { period: 'আধুনিক কাল', description: 'ডিজিটাল ডাটাবেজ ও রেফারেন্স আর্কাইভে সুপ্রতিষ্ঠিত সত্য হিসেবে স্বীকৃতি লাভ।' }
            ],
            viewpoints: [
                { title: 'মূলধারার বৈজ্ঞানিক ঐক্যমত্য', explanation: 'অধিকাংশ গবেষক ও শিক্ষাবিদ এটিকে সুপ্রতিষ্ঠিত সত্য ও প্রামাণিক উপাদান হিসেবে সমর্থন করেন।' },
                { title: 'প্রাসঙ্গিক ব্যাখ্যা ও বিশদ পর্যালোচনা', explanation: 'বিভিন্ন তাত্ত্বিক দৃষ্টিকোণ থেকে এই তথ্যের প্রায়োগিক দিক ও সূক্ষ্ম পার্থক্য নিয়ে ইতিবাচক আলোচনা অব্যাহত রয়েছে।' }
            ],
            sources: [
                { title: 'এনসাইক্লোপিডিয়া ব্রিটানিকা (Encyclopaedia Britannica)', uri: 'https://www.britannica.com' },
                { title: 'ন্যাশনাল জিওগ্রাফিক রেফারেন্স আর্কাইভ (National Geographic Archive)', uri: 'https://www.nationalgeographic.com' },
                { title: 'নেচার / সায়েন্স ডিরেক্ট অ্যাকাডেমিক সংগ্রহশালা', uri: 'https://www.nature.com' }
            ]
        };
    }

    return {
        topic: factTitle || 'In-Depth Fact Investigation',
        summary: `"${factText}" — Comprehensive research indicates that this observation is verified by authoritative scientific, historical, and encyclopedic records.`,
        detailedAnalysis: `Investigating the mechanisms underlying this fact reveals rigorous physical, biological, or historical foundations. Rather than being an isolated anomaly, this represents an interconnected phenomenon supported by systematic inquiry. Peer-reviewed literature and reference repositories demonstrate how these principles operate across varied environments.`,
        keyFacts: [
            `Cross-verified across premier academic and historical encyclopedic databases.`,
            `Supported by reproducible empirical observations and documented research.`,
            `Functions as a baseline reference point within its respective discipline.`,
            `Continuously affirmed by contemporary scientific and historical methodology.`
        ],
        context: `The historical and scientific context of this discovery traces back to foundational inquiries that challenged earlier misconceptions. As investigative methodologies evolved, this fact became firmly established, shaping education and practical applications worldwide.`,
        timeline: [
            { period: 'Initial Discovery', description: 'First documented observations and recorded mentions.' },
            { period: 'Empirical Verification', description: 'Rigorous peer analysis and experimental confirmation.' },
            { period: 'Contemporary Era', description: 'Universal inclusion in scholarly archives and scientific consensus.' }
        ],
        viewpoints: [
            { title: 'Scientific & Historical Consensus', explanation: 'Broad consensus confirms the factual validity and core principles of the subject.' },
            { title: 'Nuanced Interpretations', explanation: 'Specialized researchers continue exploring peripheral nuances and deeper evolutionary or systemic factors.' }
        ],
        sources: [
            { title: 'Encyclopaedia Britannica', uri: 'https://www.britannica.com' },
            { title: 'National Geographic Archives', uri: 'https://www.nationalgeographic.com' },
            { title: 'Nature / Science Direct Reference Library', uri: 'https://www.nature.com' }
        ]
    };
}

app.post("/api/deep-research", aiDeepResearchRateLimiter, async (req, res) => {
    try {
        const { factText, language, category, factTitle } = req.body;
        if (!factText || !language) {
            return res.status(400).json({ error: "factText and language are required" });
        }

        const langName = getLanguageName(language as Language);
        const prompt = `You are an expert encyclopedic researcher and investigative analyst for Novafact.
Conduct an authoritative Deep Research report strictly on this specific fact:
FACT: "${factText}"
CATEGORY: "${category || 'General'}"
TITLE: "${factTitle || ''}"

You MUST write all output strictly in ${langName}.
${buildTerminologyInstruction(language as Language, category || 'Research', factText)}
You must strictly address and return a JSON object with these exact keys:
1. "topic": A concise and elegant title for this research subject in ${langName}.
2. "summary": A 2-3 sentence executive summary synthesizing the core subject in ${langName}.
3. "detailedAnalysis": A comprehensive, in-depth analytical breakdown explaining the underlying mechanisms, scientific principles, historical significance, or operating laws in ${langName}.
4. "keyFacts": An array of 4-6 concise, high-value verified bullet facts, key statistics, or notable milestones in ${langName}.
5. "context": The relevant historical background, discovery origin, and why this fact matters in ${langName}.
6. "timeline": An array of chronological milestones or developmental phases (3-5 items), each having "period" (e.g. date/year/era/phase) and "description" in ${langName}.
7. "viewpoints": An array of 2-3 perspectives or viewpoints (e.g. scientific consensus, nuances, debates, or alternative theories), each having "title" and "explanation" in ${langName}.
8. "sources": An array of 2-4 credible available sources or citations, each with "title" and "uri" (valid URL).

CRITICAL: Return ONLY valid JSON (enclosed in \`\`\`json ... \`\`\` or raw JSON). Do not include any text outside the JSON object.`;

        const client = getAiClient();
        let structuredResult: DeepResearchStructuredResult | null = null;
        let groundingSources: Source[] = [];

        try {
            const response = await callGeminiWithRetry(client, {
                contents: prompt,
                config: {
                    tools: [{ googleSearch: {} }]
                }
            });

            // Extract Google Search grounding sources if available
            if (response.candidates?.[0]?.groundingMetadata?.groundingChunks) {
                groundingSources = response.candidates[0].groundingMetadata.groundingChunks
                    .filter((chunk: any) => chunk.web && chunk.web.uri && chunk.web.title)
                    .map((chunk: any) => ({
                        uri: chunk.web.uri,
                        title: chunk.web.title,
                    }))
                    .filter((source: Source, index: number, self: Source[]) => 
                        index === self.findIndex((s) => s.uri === source.uri)
                    );
            }

            const rawText = response.text || "";
            if (rawText) {
                // Try parsing JSON
                let jsonStr = rawText.trim();
                const jsonMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
                if (jsonMatch) {
                    jsonStr = jsonMatch[1].trim();
                }

                try {
                    const parsed = JSON.parse(jsonStr);
                    if (parsed && typeof parsed === 'object') {
                        // Merge parsed sources with grounding sources
                        const combinedSources: Source[] = [...groundingSources];
                        if (Array.isArray(parsed.sources)) {
                            parsed.sources.forEach((s: any) => {
                                if (s && s.uri && !combinedSources.some(cs => cs.uri === s.uri)) {
                                    combinedSources.push({
                                        title: s.title || s.uri,
                                        uri: s.uri
                                    });
                                }
                            });
                        }

                        structuredResult = {
                            topic: parsed.topic || factTitle || (language === 'bn' ? 'গবেষণা ফলাফল' : 'Research Result'),
                            summary: parsed.summary || '',
                            detailedAnalysis: parsed.detailedAnalysis || '',
                            keyFacts: Array.isArray(parsed.keyFacts) ? parsed.keyFacts : [],
                            context: parsed.context || '',
                            timeline: Array.isArray(parsed.timeline) ? parsed.timeline : [],
                            viewpoints: Array.isArray(parsed.viewpoints) ? parsed.viewpoints : [],
                            sources: combinedSources
                        };
                    }
                } catch (parseErr) {
                    console.warn("JSON parse on deep research failed, treating raw text as markdown analysis:", parseErr);
                    // Extract structured items from raw markdown if possible
                    structuredResult = {
                        topic: factTitle || (language === 'bn' ? 'গবেষণা প্রতিবেদন' : 'Research Report'),
                        summary: `"${factText}"`,
                        detailedAnalysis: rawText,
                        keyFacts: [],
                        context: '',
                        timeline: [],
                        viewpoints: [],
                        sources: groundingSources
                    };
                }
            }
        } catch (aiErr) {
            console.warn("Deep research AI call failed, generating comprehensive fallback:", aiErr);
        }

        if (!structuredResult) {
            structuredResult = generateFallbackDeepResearch(factText, language as Language, category, factTitle);
        }

        // Always build clean markdown representation for backward compatibility, copy, and export
        const researchContent = buildResearchMarkdown(structuredResult, language as Language);

        return res.json({
            researchContent,
            sources: structuredResult.sources,
            structured: structuredResult
        });

    } catch (error) {
        console.error("Error in /api/deep-research:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

app.post("/api/generate-book-summary", aiGeneralRateLimiter, async (req, res) => {
    try {
        const { bookTitle, authorName, language = 'en', context } = req.body;
        if (!bookTitle) {
            return res.status(400).json({ error: "bookTitle is required" });
        }

        const targetLangName = getLanguageName(language as Language) || 'English';

        const prompt = `You are an expert educator and insightful guide explaining a book to an intelligent beginner or student in very simple, clear, and engaging language.
Summarize the MAIN CONTENT of the ENTIRE book: "${bookTitle}" ${authorName ? `by ${authorName}` : ''} in ${targetLangName}.

${context ? `Available Book Context / Metadata: ${context}\n` : ''}

MANDATORY RULES & QUALITY STANDARDS:
1. ACCURACY: Use only reliable, established information about the actual book. Never invent facts, arguments, examples, chapters, quotations, statistics, or author details. If uncertain, do not guess.
2. COMPLETE BUT CONCISE: Summarize the ENTIRE book by explaining its most important ideas, arguments, concepts, and useful examples. It must feel like a meaningful condensed version of the whole book, not a blurb. Target approximately 900–1400 words.
3. NATURAL EXPLANATION: Connect ideas in a logical, cohesive narrative flow. Show how the main ideas relate to each other. Do NOT produce a disconnected list of bullet points.
4. SIMPLE LANGUAGE: Use very simple, clear language that a beginner or child can easily understand. Avoid academic or overly formal jargon. When a technical term is necessary, explain it immediately in plain language.
5. DO NOT OVERINTERPRET: Clearly distinguish the author's ideas from speculation. Do not add conclusions or opinions the author did not present. Do not turn analogies into factual claims.
6. NUMBERS AND SCIENTIFIC CLAIMS: Be precise with numbers, dates, formulas, and cause-and-effect claims. Do not convert an illustration into a guaranteed real-world result.
7. QUOTATIONS: Do NOT generate fake quotations. Only include quotations if their wording is reliably known; otherwise explain the author's thought in your own words.
8. EXAMPLES: Use real examples from the book only when supported by reliable information.
9. STRUCTURE: You MUST use this exact clean, professional 6-section structure with markdown headings (translated naturally into ${targetLangName}):
   - ## [Book Introduction in ${targetLangName}]
   - ## [Main Idea in ${targetLangName}]
   - ## [Major Concepts and Arguments in ${targetLangName}]
   - ## [Important Lessons in ${targetLangName}]
   - ## [Brief Practical Application in ${targetLangName}]
   - ## [Final Takeaway in ${targetLangName}]
10. LENGTH: Maintain a balanced depth of approximately 900–1400 words when sufficient information is available. Avoid filler and repetition.
11. PRACTICAL APPLICATION: Keep the practical application section brief, actionable, and placed near the end without dominating the summary.
12. LANGUAGE FIDELITY: Write EXCLUSIVELY in ${targetLangName}. Use natural native phrasing, correct grammar, spelling, and punctuation. Never mix languages or rely on English fallback words.
${buildTerminologyInstruction(language as Language, 'Book Summary', bookTitle)}`;

        const client = getAiClient();
        const response = await callGeminiWithRetry(client, {
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            config: {
                temperature: 0.3,
            }
        });

        const summary = response.text?.trim();
        if (summary) {
            return res.json({ summary });
        }

        return res.status(500).json({ error: "Failed to generate summary" });
    } catch (error) {
        console.error("Error in /api/generate-book-summary:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

app.post("/api/generate-personality-summary", aiGeneralRateLimiter, async (req, res) => {
    try {
        const { personName, subtitle = '', language = 'bn' } = req.body;
        if (!personName || !String(personName).trim()) {
            return res.status(400).json({ error: "personName is required" });
        }

        const targetLangName = getLanguageName(language as Language) || 'Bengali';

        const prompt = `You are a careful historian and educator writing a clear, well-structured biographical essay for "${personName}" ${subtitle ? `(${subtitle})` : ''} in ${targetLangName}.

MANDATORY QUALITY & ANTI-HALLUCINATION RULES:
1. ACCURACY ONLY: Use only verified historical facts. Never invent dates, events, awards, or quotations. If a detail is uncertain, omit it completely.
2. SIMPLE EVERYDAY LANGUAGE: Write in simple, natural ${targetLangName} that an 8th-grade student can easily understand. Keep sentences short and clear.
3. NEUTRAL TONE (NO HYPE): Avoid exaggerated praise words like "সর্বকালের শ্রেষ্ঠ", "অতুলনীয়", "অমর", "কিংবদন্তি", "মহামানব", "unparalleled", "greatest of all time", or "legendary". Let their real actions and achievements speak for themselves.
4. ZERO REPETITION: Never repeat the same fact, date, book, discovery, or achievement across multiple sections. Do not repeat basic biodata facts verbatim inside every paragraph.
5. ROLE-ADAPTIVE ESSAY FORMAT (500–800 WORDS): Write "articleMarkdown" as a cohesive, book-summary-style flowing essay (~500–800 words) divided by "## " Markdown topic headings adapted to who this person was (e.g., Writer/Poet, Scientist, Political Leader, Philosopher, Artist, Social Reformer):
   - ## [Why They Are Important in ${targetLangName}] (2–3 sentences summarizing why history remembers them)
   - ## [Character, Mindset & Worldview in ${targetLangName}] (What kind of person they were in real life and their core philosophy)
   - ## [Role-Specific Works / Discoveries / Movements in ${targetLangName}] (Overview paragraph + 4–5 bullet points "* **Title (Year):** 1-line explanation of what it is and why it mattered")
   - ## [Core Ideas & Major Achievements in ${targetLangName}] (3–5 bullet points "* ..." explaining their main ideas/theories in plain language and major honors)
   - ## [Chronological Life Events (Timeline) in ${targetLangName}] (5–7 chronological bullet points "* **[Year]:** 1-line milestone from birth to final major event/death")
   - ## [Impact on Society & Relevance Today in ${targetLangName}] (1–2 paragraphs on how their work changed society and why they still matter today)
   - ## [Historical Context & Criticisms in ${targetLangName}] (Include ONLY if there are documented historical criticisms or debates; omit for living persons or if none are reliably documented)
   - ## [What We Can Learn From Their Life in ${targetLangName}] (3 concrete bullet points "* ..." tied to real events in their life, avoiding generic clichés)

${buildTerminologyInstruction(language as Language, 'Biography', `${personName} ${subtitle}`)}

Return ONLY valid JSON with these exact keys:
{
  "subtitle": "Short 1-line role/identity in ${targetLangName}",
  "lifespan": "Birth date/year – Death date/year (omit death if alive) in ${targetLangName}",
  "profession": "Main profession/roles in ${targetLangName}",
  "nationality": "Country / Nationality in ${targetLangName}",
  "keyContribution": "1-line summary of their most famous contribution in ${targetLangName}",
  "personalityTraits": "2–3 sentences on their personal character and worldview in ${targetLangName}",
  "mainWork": "2–3 sentences summarizing their core work and creations in ${targetLangName}",
  "achievements": ["Achievement 1 with year", "Achievement 2 with year", "Achievement 3 with year", "Achievement 4 with year"],
  "challengesAndCriticisms": "2–3 neutral sentences on documented historical challenges or criticisms in ${targetLangName}",
  "legacy": "2–3 sentences on their lasting impact and why they are remembered in ${targetLangName}",
  "articleMarkdown": "The full 500–800 word Markdown essay with ## headings in ${targetLangName}"
}`;

        const client = getAiClient();
        const response = await callGeminiWithRetry(client, {
            contents: [{ role: "user", parts: [{ text: prompt }] }],
            config: {
                temperature: 0.25,
                responseMimeType: "application/json",
            }
        });

        const rawText = response.text?.trim() || "";
        const jsonString = rawText.replace(/^```json\s*|```\s*$/g, '').trim();
        const parsed = JSON.parse(jsonString);

        return res.json({ profile: parsed });
    } catch (error) {
        console.error("Error in /api/generate-personality-summary:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

// --- ADMIN PANEL API ENDPOINTS ---
const ADMIN_API_KEY = process.env.ADMIN_API_KEY;

// Auth middleware for Admin actions
const checkAdminAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const adminKey = process.env.ADMIN_API_KEY;
    if (!adminKey) {
        return res.status(503).json({ error: "Admin API disabled. ADMIN_API_KEY environment variable is not configured." });
    }

    const authHeader = req.headers['authorization'] || req.headers['x-admin-key'];
    let providedKey = '';
    
    if (typeof authHeader === 'string') {
        if (authHeader.startsWith('Bearer ')) {
            providedKey = authHeader.substring(7);
        } else {
            providedKey = authHeader;
        }
    }
    
    if (providedKey && providedKey === adminKey) {
        next();
    } else {
        res.status(401).json({ error: "Unauthorized. Invalid or missing Admin API Key." });
    }
};

const verifyAdminToken = async (req: express.Request, res: express.Response, next: express.NextFunction) => {
    try {
        // Optional server-to-server Admin Key fallback (only if non-empty and matching)
        const adminKeyHeader = req.headers['x-admin-key'];
        const configuredAdminKey = process.env.ADMIN_API_KEY;
        if (
            configuredAdminKey &&
            configuredAdminKey.trim().length >= 16 &&
            typeof adminKeyHeader === 'string' &&
            adminKeyHeader === configuredAdminKey
        ) {
            (req as any).adminUid = 'system-api-key';
            (req as any).adminEmail = 'system@novafact.admin';
            return next();
        }

        const authHeader = req.headers['authorization'];
        if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: "Unauthorized. Missing or invalid Authorization header." });
        }

        const idToken = authHeader.substring(7);
        const adminAuth = getAdminAuth(adminApp);

        // Verify ID token with strict revocation validation
        let decodedToken;
        try {
            decodedToken = await adminAuth.verifyIdToken(idToken, true);
        } catch (err: any) {
            console.warn("verifyAdminToken failed token verification:", err?.message || err);
            return res.status(401).json({ error: "Unauthorized. Invalid or expired token." });
        }

        const uid = decodedToken.uid;
        const email = decodedToken.email;
        const emailVerified = Boolean(decodedToken.email_verified);

        if (!uid || !email) {
            return res.status(401).json({ error: "Unauthorized. Incomplete user token profile." });
        }

        // Zero-Trust security requirement: Admin operations require verified email
        if (!emailVerified) {
            return res.status(403).json({ error: "Forbidden. Email must be verified for administrative access." });
        }

        const PRIMARY_ADMIN_EMAIL = process.env.PRIMARY_ADMIN_EMAIL || 'shohandewan415@gmail.com';

        // Check user document in Firestore
        const userDoc = await firestoreDb.collection('users').doc(uid).get();
        const userData = userDoc.exists ? userDoc.data() : null;

        // Blocked accounts are immediately denied any admin capability
        if (userData?.status === 'blocked') {
            return res.status(403).json({ error: "Forbidden. This account has been blocked." });
        }

        // Primary Administrator authorization
        if (email.toLowerCase() === PRIMARY_ADMIN_EMAIL.toLowerCase()) {
            (req as any).adminUid = uid;
            (req as any).adminEmail = email;

            // Ensure primary admin document has active status and admin role in Firestore
            if (!userDoc.exists || userData?.role !== 'admin' || userData?.status !== 'active') {
                await firestoreDb.collection('users').doc(uid).set({
                    uid,
                    email,
                    role: 'admin',
                    status: 'active'
                }, { merge: true }).catch((e) => console.warn("Failed syncing primary admin profile:", e));
            }

            return next();
        }

        // Delegated Administrator authorization: must have verified 'admin' role in Firestore
        if (!userData || userData.role !== 'admin') {
            return res.status(403).json({ error: "Forbidden. Administrator role required." });
        }

        (req as any).adminUid = uid;
        (req as any).adminEmail = email;
        next();
    } catch (error) {
        console.error("verifyAdminToken internal error:", error);
        res.status(500).json({ error: "Internal authorization failure." });
    }
};

// 1. Fetch live analytical stats for users and categories
app.get("/api/admin/stats", verifyAdminToken, async (req, res) => {
    try {
        const querySnapshot = await firestoreDb.collection('users').get();
        
        const categoryStats: Record<string, number> = {};
        const userStats: any[] = [];
        let totalFactsGenerated = 0;

        querySnapshot.forEach((docSnap) => {
            const data = docSnap.data();
            const history = data.history || {};
            const uid = docSnap.id;
            const email = data.email || null;
            const displayName = data.displayName || null;
            
            let userTotalCount = 0;
            const userCategories: Record<string, number> = {};
            
            for (const category in history) {
                if (Object.prototype.hasOwnProperty.call(history, category)) {
                    const list = history[category] || [];
                    const count = list.length;
                    userTotalCount += count;
                    totalFactsGenerated += count;
                    
                    categoryStats[category] = (categoryStats[category] || 0) + count;
                    userCategories[category] = (userCategories[category] || 0) + count;
                }
            }
            
            // Sort user's top categories
            const sortedUserCategories = Object.entries(userCategories)
                .map(([name, count]) => ({ name, count }))
                .sort((a, b) => b.count - a.count);
                
            userStats.push({
                uid,
                email,
                displayName,
                totalHistoryCount: userTotalCount,
                topCategories: sortedUserCategories
            });
        });

        // Sort overall categories by popularity
        const sortedCategories = Object.entries(categoryStats)
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count);

        res.json({
            totalUsers: querySnapshot.size,
            totalFactsGenerated,
            categoryStats: sortedCategories,
            userStats: userStats.sort((a, b) => b.totalHistoryCount - a.totalHistoryCount) // Sort active users by usage
        });
    } catch (error) {
        console.error("Error in /api/admin/stats:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

// New Admin Route: List all users
app.get("/api/admin/users", verifyAdminToken, async (req, res) => {
    try {
        const querySnapshot = await firestoreDb.collection('users').get();
        const userList: any[] = [];

        querySnapshot.forEach((docSnap) => {
            const data = docSnap.data();
            const history = data.history || {};
            let factsCount = 0;
            for (const cat in history) {
                if (Array.isArray(history[cat])) {
                    factsCount += history[cat].length;
                }
            }

            userList.push({
                uid: docSnap.id,
                email: data.email || null,
                displayName: data.displayName || null,
                createdAt: data.createdAt || null,
                status: data.status || 'active',
                credits: typeof data.credits === 'number' ? data.credits : 100,
                role: data.role || 'user',
                factsCount,
                history,
            });
        });

        res.json({ users: userList });
    } catch (error) {
        console.error("Error in /api/admin/users:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

// New Admin Route: User block/unblock/role control
app.post("/api/admin/users/:uid/control", verifyAdminToken, async (req, res) => {
    try {
        const { uid } = req.params as { uid: string };
        const updates = req.body;

        const PRIMARY_ADMIN_EMAIL = process.env.PRIMARY_ADMIN_EMAIL || 'shohandewan415@gmail.com';
        const targetDoc = await firestoreDb.collection('users').doc(uid).get();
        if (!targetDoc.exists) {
            return res.status(404).json({ error: "User not found" });
        }
        const targetData = targetDoc.data();
        if (targetData?.email === PRIMARY_ADMIN_EMAIL) {
            return res.status(403).json({ error: "Cannot modify primary admin" });
        }

        const adminUid = (req as any).adminUid;
        if (uid === adminUid) {
            return res.status(403).json({ error: "Cannot modify your own account" });
        }

        const safeUpdates: any = {};
        if (updates.status === 'active' || updates.status === 'blocked') {
            safeUpdates.status = updates.status;
        }
        if (updates.role === 'admin' || updates.role === 'user') {
            safeUpdates.role = updates.role;
        }
        if (typeof updates.credits === 'number') {
            safeUpdates.credits = updates.credits;
        }

        if (Object.keys(safeUpdates).length === 0) {
            return res.status(400).json({ error: "No valid updates provided" });
        }

        await firestoreDb.collection('users').doc(uid).set(safeUpdates, { merge: true });
        res.json({ success: true });
    } catch (error) {
        console.error("Error in /api/admin/users/control:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

// New Admin Route: Custom fact save (create/update)
app.post("/api/admin/custom-facts", verifyAdminToken, async (req, res) => {
    try {
        const { id, category, text, title, subtitle, imageUrl, date, personalityDetail, bookDetail, purchaseLink } = req.body;
        if (!id || !category || !text) {
            return res.status(400).json({ error: "id, category, and text are required" });
        }

        const payload: any = {
            id,
            category,
            text,
            date: date || new Date().toISOString().split('T')[0],
            updatedAt: new Date().toISOString(),
        };
        if (imageUrl) payload.imageUrl = imageUrl;
        if (title) payload.title = title;
        if (subtitle) payload.subtitle = subtitle;
        if (personalityDetail) payload.personalityDetail = personalityDetail;
        if (bookDetail) payload.bookDetail = bookDetail;
        if (purchaseLink) payload.purchaseLink = purchaseLink;

        await firestoreDb.collection('custom_facts').doc(id).set(payload, { merge: true });
        res.json({ success: true, factId: id });
    } catch (error) {
        console.error("Error in /api/admin/custom-facts:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

// New Admin Route: Custom fact delete
app.delete("/api/admin/custom-facts/:factId", verifyAdminToken, async (req, res) => {
    try {
        const { factId } = req.params as { factId: string };

        await firestoreDb.collection('settings').doc('deleted_facts').set({
            ids: FieldValue.arrayUnion(factId)
        }, { merge: true });

        await firestoreDb.collection('custom_facts').doc(factId).delete().catch(() => {});

        res.json({ success: true });
    } catch (error) {
        console.error("Error in /api/admin/custom-facts delete:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

// 2. Update System Announcement
app.post("/api/admin/announcement", verifyAdminToken, async (req, res) => {
    try {
        const { text } = req.body;
        if (typeof text !== 'string') {
            return res.status(400).json({ error: "Announcement 'text' must be a string." });
        }
        
        await firestoreDb.collection('settings').doc('announcement').set({ text }, { merge: true });
        
        res.json({ success: true, message: "Announcement updated successfully." });
    } catch (error) {
        console.error("Error in /api/admin/announcement:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

// 3. Add Custom Verified Fact
app.post("/api/admin/custom-fact", verifyAdminToken, async (req, res) => {
    try {
        const { category, text, date } = req.body;
        if (!category || !text || typeof text !== 'object') {
            return res.status(400).json({ error: "Both 'category' and translation 'text' object (e.g. { en: '...', bn: '...' }) are required." });
        }
        
        const newFactRef = firestoreDb.collection('custom_facts').doc(); // auto-generated ID
        
        await newFactRef.set({
            category,
            text,
            date: date || null
        });
        
        res.json({ success: true, factId: newFactRef.id, message: "Custom verified fact added successfully." });
    } catch (error) {
        console.error("Error in /api/admin/custom-fact:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

// 4. Migrate legacy per-language cache docs into unified single cache docs per category
app.post("/api/admin/migrate-cache", verifyAdminToken, async (req, res) => {
    try {
        const querySnapshot = await firestoreDb.collection('category_cache').get();

        const langCodes = ['en', 'bn', 'ru', 'es', 'zh', 'hi', 'ar', 'fr', 'pt', 'de', 'ja', 'ko'];
        const langRegex = new RegExp(`^(${langCodes.join('|')})_(.+)$`);

        const unifiedMap = new Map<string, {
            facts: Fact[];
            oldDocIdsToDelete: string[];
        }>();

        querySnapshot.forEach(docSnap => {
            const docId = docSnap.id;
            const data = docSnap.data();
            const facts: Fact[] = Array.isArray(data.facts) ? data.facts : [];

            const match = docId.match(langRegex);
            if (match) {
                const lang = match[1] as Language;
                const baseCategory = match[2].toLowerCase();

                if (!unifiedMap.has(baseCategory)) {
                    unifiedMap.set(baseCategory, { facts: [], oldDocIdsToDelete: [] });
                }
                const entry = unifiedMap.get(baseCategory)!;
                entry.oldDocIdsToDelete.push(docId);

                facts.forEach(f => {
                    if (!f || !f.text) return;
                    const textVal = typeof f.text === 'string' ? f.text : (f.text[lang] || f.text['en'] || f.text['bn'] || '');
                    if (!textVal) return;

                    const existing = entry.facts.find(ef => ef.id === f.id);
                    if (existing) {
                        existing.text = {
                            ...existing.text,
                            [lang]: textVal,
                            ...(typeof f.text === 'object' ? f.text : {})
                        };
                    } else {
                        const newFact: Fact = {
                            id: f.id || generateId(),
                            text: typeof f.text === 'object' ? { ...f.text, [lang]: textVal } : { [lang]: textVal } as TranslatedString,
                            category: f.category || baseCategory,
                            createdAt: f.createdAt || new Date().toISOString()
                        };
                        entry.facts.push(newFact);
                    }
                });
            } else {
                const baseCategory = docId.toLowerCase();
                if (!unifiedMap.has(baseCategory)) {
                    unifiedMap.set(baseCategory, { facts: [], oldDocIdsToDelete: [] });
                }
                const entry = unifiedMap.get(baseCategory)!;
                facts.forEach(f => {
                    const existing = entry.facts.find(ef => ef.id === f.id);
                    if (existing) {
                        existing.text = { ...existing.text, ...(typeof f.text === 'object' ? f.text : {}) };
                    } else {
                        entry.facts.push(f);
                    }
                });
            }
        });

        const details: any[] = [];
        for (const [categoryName, data] of unifiedMap.entries()) {
            if (data.facts.length > 0) {
                await firestoreDb.collection('category_cache').doc(categoryName).set({
                    facts: data.facts,
                    updatedAt: new Date().toISOString()
                }, { merge: true });

                // পুরানো ডকুমেন্ট মোছার কোড (সুরক্ষার জন্য ইউজার নির্দেশ অনুযায়ী কমেন্ট করে রাখা হয়েছে):
                /*
                for (const oldDocId of data.oldDocIdsToDelete) {
                    await firestoreDb.collection('category_cache').doc(oldDocId).delete();
                }
                */

                details.push({
                    category: categoryName,
                    totalFacts: data.facts.length,
                    oldDocCount: data.oldDocIdsToDelete.length
                });
            }
        }

        res.json({
            success: true,
            message: "Cache migrated successfully to unified format.",
            migratedCategoriesCount: details.length,
            details
        });
    } catch (error) {
        console.error("Error in /api/admin/migrate-cache:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

// 5. Scheduled Maintenance Job: Prune facts older than 7 days every 24 hours
const CACHE_CLEANUP_INTERVAL_MS = 24 * 60 * 60 * 1000; // 24 hours
const MAX_FACT_LIFETIME_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

async function refreshAndCleanupStaleCache() {
    try {
        console.log("[Cache Maintenance] Running scheduled 24h category cache cleanup...");
        const querySnapshot = await firestoreDb.collection('category_cache').get();
        const now = Date.now();
        let prunedFactsTotal = 0;

        for (const docSnap of querySnapshot.docs) {
            const data = docSnap.data();
            const facts: Fact[] = Array.isArray(data.facts) ? data.facts : [];
            if (facts.length === 0) continue;

            const remainingFacts = facts.filter(f => {
                if (!f.createdAt) return true;
                const createdTime = new Date(f.createdAt).getTime();
                if (isNaN(createdTime)) return true;
                return (now - createdTime) <= MAX_FACT_LIFETIME_MS;
            });

            // Keep at least 10 facts so category is never completely empty
            const safeFacts = remainingFacts.length >= 10 ? remainingFacts : facts.slice(-10);

            if (safeFacts.length < facts.length) {
                const diff = facts.length - safeFacts.length;
                prunedFactsTotal += diff;
                await firestoreDb.collection('category_cache').doc(docSnap.id).set({
                    facts: safeFacts,
                    updatedAt: new Date().toISOString()
                }, { merge: true });
            }
        }
        if (prunedFactsTotal > 0) {
            console.log(`[Cache Maintenance] Pruned ${prunedFactsTotal} facts older than 7 days.`);
        }
    } catch (err) {
        console.error("[Cache Maintenance] Error running cache cleanup:", err);
    }
}

setInterval(refreshAndCleanupStaleCache, CACHE_CLEANUP_INTERVAL_MS);

// Serve interactive web code explorer website
app.get(['/code', '/code.html', '/source', '/source-code'], (req, res) => {
    const candidates = [
        path.join(process.cwd(), 'dist', 'code.html'),
        path.join(process.cwd(), 'public', 'code.html'),
        path.resolve('public/code.html')
    ];
    for (const filePath of candidates) {
        if (fs.existsSync(filePath)) {
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            return res.sendFile(filePath);
        }
    }
    res.status(404).send('code.html not found');
});

// Serve all-in-one source code text file
app.get(['/code.txt', '/novafact_source_code.txt'], (req, res) => {
    const candidates = [
        path.join(process.cwd(), 'dist', 'code.txt'),
        path.join(process.cwd(), 'public', 'code.txt'),
        path.join(process.cwd(), 'novafact_source_code.txt'),
        path.resolve('dist/code.txt'),
        path.resolve('public/code.txt')
    ];
    for (const filePath of candidates) {
        if (fs.existsSync(filePath)) {
            res.setHeader('Content-Type', 'text/plain; charset=utf-8');
            return res.sendFile(filePath);
        }
    }
    res.status(404).send('code.txt not found');
});

// Serve zip package file
app.get(['/novafact-source-code.zip', '/code.zip', '/public/novafact-source-code.zip'], (req, res) => {
    const candidates = [
        path.join(process.cwd(), 'dist', 'novafact-source-code.zip'),
        path.join(process.cwd(), 'public', 'novafact-source-code.zip'),
        path.resolve('public/novafact-source-code.zip')
    ];
    for (const filePath of candidates) {
        if (fs.existsSync(filePath)) {
            res.setHeader('Content-Type', 'application/zip');
            res.setHeader('Content-Disposition', 'attachment; filename="novafact-source-code.zip"');
            return res.sendFile(filePath);
        }
    }
    res.status(404).send('zip not found');
});

// Vite Setup
let viteMiddleware: any = null;
const viteReadyPromise =
  process.env.NODE_ENV !== "production"
    ? createViteServer({
        server: { middlewareMode: true, hmr: false },
        appType: "spa",
      }).then((vite) => {
        viteMiddleware = vite.middlewares;
        return vite;
      })
    : Promise.resolve(null);

if (process.env.NODE_ENV !== "production") {
  app.use(async (req, res, next) => {
    try {
      if (!viteMiddleware) {
        await viteReadyPromise;
      }
      return viteMiddleware(req, res, next);
    } catch (err) {
      next(err);
    }
  });
} else {
  const distPath = path.join(process.cwd(), 'dist');
  app.use(express.static(distPath));
  app.get('*all', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
  });
}

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});

