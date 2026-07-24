import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { initializeApp as initializeFirebaseApp } from 'firebase/app';
import { getFirestore, collection, getDocs, doc, setDoc, updateDoc } from 'firebase/firestore';
import { CATEGORY_DATA } from './components/constants';
import type { Language, Fact, Source, TranslatedString } from './types';

// Initialize Firebase App in Server to query stats and allow admin controls
const firebaseConfig = {
  projectId: "orbital-grammar-140ks",
  appId: "1:57813778057:web:c29c2ae22146000f595058",
  apiKey: "AIzaSyDQv_MfwEDdCHoXdG4qZMOdF8WGBmacKGM",
  authDomain: "orbital-grammar-140ks.firebaseapp.com",
  storageBucket: "orbital-grammar-140ks.firebasestorage.app",
  messagingSenderId: "57813778057",
};

const firebaseApp = initializeFirebaseApp(firebaseConfig);
const firestoreDb = getFirestore(firebaseApp, "ai-studio-novafact-3610ec68-4573-4a3f-8363-a33085026dbd");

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
    
    return systemInstructionParts.join('\n');
};

// API Endpoints
app.post("/api/fact-of-the-day", async (req, res) => {
    try {
        const { language } = req.body;
        if (!language) {
            return res.status(400).json({ error: "Language is required" });
        }
        const prompt = `Provide a single, interesting, and surprising fact. This will be displayed as the 'Fact of the Day'. The fact can be from any category like science, history, or nature. CRITICAL: The fact MUST be written exclusively in ${getLanguageName(language)}.`;
        const client = getAiClient();
        const response = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        const factText = response.text?.trim() || "";
        if (!factText) {
            throw new Error("Empty response from model");
        }
        res.json({ fact: { [language]: factText }, sources: [] });
    } catch (error) {
        console.error("Error in /api/fact-of-the-day:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

app.post("/api/generate-facts", async (req, res) => {
    try {
        const { category, language, recentFacts = [] } = req.body;
        if (!category || !language) {
            return res.status(400).json({ error: "Category and language are required" });
        }

        const categoryLower = category.toLowerCase();
        const isNews = categoryLower === 'world news';
        const isPolitics = categoryLower === 'politics';
        const useSearch = isNews || isPolitics;
        const isMedical = isMedicalQuery(category);
        const topic = category === 'Random' ? 'a random interesting topic' : category;
        const client = getAiClient();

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

            const response = await client.models.generateContent({
                model: 'gemini-2.5-flash',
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
                            id: crypto.randomUUID(),
                            text: { [language]: factText } as TranslatedString,
                            category: category,
                            date: date,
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
            return res.json({ facts, sources, isMedical });

        } else {
            const systemInstruction = buildSystemInstruction(category, language, recentFacts);
            const properties = {
                fact: {
                    type: Type.STRING,
                    description: `The fact translated into ${getLanguageName(language)}.`
                }
            };

            const response = await client.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `Generate facts about: ${topic}`,
                config: {
                    systemInstruction: systemInstruction,
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            facts: {
                                type: Type.ARRAY,
                                description: "An array of interesting facts about the topic.",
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
                return res.json({ facts: [], sources: [], isMedical });
            }

            if (!parsed.facts || !Array.isArray(parsed.facts)) {
                return res.json({ facts: [], sources: [], isMedical });
            }

            const facts = parsed.facts.map((f: any) => ({
                id: crypto.randomUUID(),
                text: { [language]: f.fact },
                category: category,
            })).filter((fact: Fact) => fact.text[language]);
            
            return res.json({ facts, sources: [], isMedical });
        }
    } catch (error) {
        console.error("Error in /api/generate-facts:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

app.post("/api/detailed-explanation", async (req, res) => {
    try {
        const { factText, language } = req.body;
        if (!factText || !language) {
            return res.status(400).json({ error: "factText and language are required" });
        }
        const prompt = `Provide a brief, one-paragraph explanation of the following fact. Keep it simple and easy to understand for a general audience. The explanation should be in ${getLanguageName(language)}. Fact: "${factText}"`;
        const client = getAiClient();
        const response = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        res.json({ explanation: response.text });
    } catch (error) {
        console.error("Error in /api/detailed-explanation:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

app.post("/api/deep-research", async (req, res) => {
    try {
        const { factText, language } = req.body;
        if (!factText || !language) {
            return res.status(400).json({ error: "factText and language are required" });
        }
        const prompt = `Conduct a deep research on the following fact and provide a detailed summary. Format your response using Markdown, including headings (e.g., '## Key Points') and bullet points (e.g., '* Detail 1'). The response should be in ${getLanguageName(language)}. Fact: "${factText}"`;
        const client = getAiClient();
        const response = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                tools: [{ googleSearch: {} }]
            }
        });

        const researchContent = response.text || "";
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
        res.json({ researchContent, sources });
    } catch (error) {
        console.error("Error in /api/deep-research:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

// --- ADMIN PANEL API ENDPOINTS ---
const ADMIN_API_KEY = process.env.ADMIN_API_KEY || "novafact-admin-secret-key-2026";

// Auth middleware for Admin actions
const checkAdminAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    const authHeader = req.headers['authorization'] || req.headers['x-admin-key'];
    let providedKey = '';
    
    if (typeof authHeader === 'string') {
        if (authHeader.startsWith('Bearer ')) {
            providedKey = authHeader.substring(7);
        } else {
            providedKey = authHeader;
        }
    }
    
    if (providedKey === ADMIN_API_KEY) {
        next();
    } else {
        res.status(401).json({ error: "Unauthorized. Invalid or missing Admin API Key." });
    }
};

// 1. Fetch live analytical stats for users and categories
app.get("/api/admin/stats", checkAdminAuth, async (req, res) => {
    try {
        const usersRef = collection(firestoreDb, 'users');
        const querySnapshot = await getDocs(usersRef);
        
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

// 2. Update System Announcement
app.post("/api/admin/announcement", checkAdminAuth, async (req, res) => {
    try {
        const { text } = req.body;
        if (typeof text !== 'string') {
            return res.status(400).json({ error: "Announcement 'text' must be a string." });
        }
        
        const announcementRef = doc(firestoreDb, 'settings', 'announcement');
        await setDoc(announcementRef, { text }, { merge: true });
        
        res.json({ success: true, message: "Announcement updated successfully." });
    } catch (error) {
        console.error("Error in /api/admin/announcement:", error);
        res.status(500).json({ error: error instanceof Error ? error.message : "Internal Server Error" });
    }
});

// 3. Add Custom Verified Fact
app.post("/api/admin/custom-fact", checkAdminAuth, async (req, res) => {
    try {
        const { category, text, date } = req.body;
        if (!category || !text || typeof text !== 'object') {
            return res.status(400).json({ error: "Both 'category' and translation 'text' object (e.g. { en: '...', bn: '...' }) are required." });
        }
        
        const customFactsRef = collection(firestoreDb, 'custom_facts');
        const newFactRef = doc(customFactsRef); // auto-generated ID
        
        await setDoc(newFactRef, {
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

// Vite Setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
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
}

startServer();
