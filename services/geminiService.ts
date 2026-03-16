import { GoogleGenAI, Type } from "@google/genai";
import type { Fact, Language, TranslatedString, Source } from './types';
import { CATEGORY_DATA } from '../components/constants';

// Lazy-initialize the AI client to prevent app crash on load if API key is not ready.
let ai: GoogleGenAI;
const getAiClient = (): GoogleGenAI => {
    if (!ai) {
        ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    }
    return ai;
};

/**
 * Checks if a query is related to a medical or health topic.
 * @param query The user's search query or category.
 * @returns True if the query seems medical, false otherwise.
 */
export const isMedicalQuery = (query: string): boolean => {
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
}

/**
 * Builds the system instruction prompt for fact generation, handling various customizations.
 */
const buildSystemInstruction = (
    category: string,
    language: Language,
    recentFacts: string[],
    isStreaming: boolean
): string => {
    const categoryLower = category.toLowerCase();
    const isMedical = isMedicalQuery(category);
    
    const systemInstructionParts = [
        "You are a factual content provider for an app called Novafact.",
        "Your highest priority is to provide information that is accurate, reliable, and well-established. Double-check your information before outputting. Do not generate speculative or unverified claims.",
        "Your goal is to provide a list of 10 interesting, accurate, and engaging facts about a given topic.",
        "The facts must be written in simple, clear language that a curious teenager could easily understand. Avoid jargon or overly complex vocabulary.",
        `CRITICAL: You MUST write the facts EXCLUSIVELY in ${getLanguageName(language)}. Do not use English, except for proper nouns.`
    ];

    if (isStreaming) {
        systemInstructionParts.push("CRITICAL: Stream each fact on a new, single line as soon as you generate it. Do not use numbers, bullet points, markdown, or any other formatting. Each complete fact, including special formats like riddles, must be on its own single line.");
    } else {
        systemInstructionParts.push("Ensure the facts are distinct and not repetitive.");
    }
    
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

    if (recentFacts.length > 0) {
        systemInstructionParts.push("Please avoid generating facts that are too similar to the following, which the user has recently seen:");
        systemInstructionParts.push(recentFacts.map(f => `- ${f}`).join('\n'));
    }
    
    return systemInstructionParts.join('\n');
}


/**
 * Fetches a single, interesting "fact of the day" in a specific language.
 */
export const fetchFactOfTheDay = async (language: Language): Promise<{ fact: TranslatedString, sources: Source[] }> => {
    try {
        const prompt = `Provide a single, interesting, and surprising fact. This will be displayed as the 'Fact of the Day'. The fact can be from any category like science, history, or nature. CRITICAL: The fact MUST be written exclusively in ${getLanguageName(language)}.`;
        const client = getAiClient();
        const response = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        const factText = response.text.trim();
        
        // Sources are not available as this feature does not use search grounding
        // to avoid permission issues.
        const sources: Source[] = [];

        if (factText) {
            return { fact: { [language]: factText }, sources };
        } else {
            throw new Error("Empty response for fact of the day");
        }
    } catch (e) {
        console.error("Error fetching fact of the day:", e);
        const errorMessage = e instanceof Error ? e.message.toLowerCase() : '';
        if (errorMessage.includes('rate limit') || errorMessage.includes('resource_exhausted')) {
            throw new Error('RATE_LIMIT_EXCEEDED');
        }
        throw new Error("Failed to fetch fact of the day");
    }
};

/**
 * Fetches a list of facts for a given category, avoiding recent facts.
 * Uses Google Search for news and politics topics.
 */
export const fetchFacts = async (category: string, language: Language, recentFacts: string[]): Promise<{ facts: Fact[], sources: Source[], isMedical: boolean }> => {
    const categoryLower = category.toLowerCase();
    const isNews = categoryLower === 'world news';
    const isPolitics = categoryLower === 'politics';
    const useSearch = isNews || isPolitics;
    const isMedical = isMedicalQuery(category);
    
    const topic = category === 'Random' ? 'a random interesting topic' : category;
    const client = getAiClient();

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
                searchInstructionParts.push(...recentFacts.map(f => `- ${f}`));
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

            const responseText = response.text.trim();
            const factLines = responseText.split('\n').filter(line => line.trim() !== '');
            
            const facts: Fact[] = factLines
                .map((line: string) => {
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
                            text: { [language]: factText },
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
            return { facts, sources, isMedical };

        } else {
            const systemInstruction = buildSystemInstruction(category, language, recentFacts, false);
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

            const jsonString = response.text.trim().replace(/^```json\s*|```\s*$/g, '');
            const parsed = JSON.parse(jsonString);

            if (!parsed.facts || !Array.isArray(parsed.facts)) {
                return { facts: [], sources: [], isMedical };
            }

            const facts: Fact[] = parsed.facts.map((f: any) => ({
                id: crypto.randomUUID(),
                text: { [language]: f.fact },
                category: category,
            })).filter((fact: Fact) => fact.text[language]);
            
            return { facts, sources: [], isMedical };
        }

    } catch (e) {
        console.error(`Error fetching facts for ${category}:`, e);
        const errorMessage = e instanceof Error ? e.message.toLowerCase() : '';
        if (errorMessage.includes('rate limit') || errorMessage.includes('resource_exhausted')) {
            throw new Error('RATE_LIMIT_EXCEEDED');
        }
        throw new Error("Failed to fetch facts");
    }
};

/**
 * Gets a simple, one-paragraph explanation for a fact.
 */
export const getDetailedExplanation = async (factText: string, language: Language): Promise<string> => {
    const prompt = `Provide a brief, one-paragraph explanation of the following fact. Keep it simple and easy to understand for a general audience. The explanation should be in ${getLanguageName(language)}. Fact: "${factText}"`;
    try {
        const client = getAiClient();
        const response = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt
        });
        return response.text;
    } catch (e) {
        console.error("Error getting explanation:", e);
        const errorMessage = e instanceof Error ? e.message.toLowerCase() : '';
        if (errorMessage.includes('rate limit') || errorMessage.includes('resource_exhausted')) {
            throw new Error('RATE_LIMIT_EXCEEDED');
        }
        throw new Error("Failed to get explanation");
    }
};

/**
 * Conducts deep research on a fact using Google Search and returns content and sources.
 */
export const getDeepResearch = async (factText: string, language: Language): Promise<{ researchContent: string, sources: Source[] }> => {
    const prompt = `Conduct a deep research on the following fact and provide a detailed summary. Format your response using Markdown, including headings (e.g., '## Key Points') and bullet points (e.g., '* Detail 1'). The response should be in ${getLanguageName(language)}. Fact: "${factText}"`;
    
    try {
        const client = getAiClient();
        const response = await client.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                tools: [{ googleSearch: {} }]
            }
        });

        const researchContent = response.text;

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

        return { researchContent, sources };
    } catch (e) {
        console.error("Error conducting deep research:", e);
        const errorMessage = e instanceof Error ? e.message.toLowerCase() : '';
        if (errorMessage.includes('rate limit') || errorMessage.includes('resource_exhausted')) {
            throw new Error('RATE_LIMIT_EXCEEDED');
        }
        throw new Error("Failed to conduct research");
    }
};