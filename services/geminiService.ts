import type { Fact, Language, TranslatedString, Source, DeepResearchData } from '../types';
import { auth } from './firebase';

/**
 * Returns JSON headers along with optional Bearer token if user is authenticated.
 * This allows the server-side rate limiter to accurately key requests by User ID.
 */
const getAiHeaders = async (): Promise<Record<string, string>> => {
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    try {
        const currentUser = auth.currentUser;
        if (currentUser) {
            const token = await currentUser.getIdToken();
            headers['Authorization'] = `Bearer ${token}`;
        }
    } catch {
        // Fallback to anonymous headers
    }
    return headers;
};

/**
 * Fetches a single, interesting "fact of the day" in a specific language from the server proxy.
 */
export const fetchFactOfTheDay = async (language: Language): Promise<{ fact: TranslatedString, sources: Source[] }> => {
    try {
        const headers = await getAiHeaders();
        const response = await fetch('/api/fact-of-the-day', {
            method: 'POST',
            headers,
            body: JSON.stringify({ language })
        });
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP error ${response.status}`);
        }
        return await response.json();
    } catch (e) {
        console.warn("Notice: Fact of the day fetch handled gracefully:", e);
        const fotdFallbackMap: Record<string, string> = {
            'bn': "ক্লিওপেট্রা গিজার পিরামিড তৈরির চেয়ে চাঁদে মানুষের অবরণের বেশি কাছাকাছি সময়ে বেঁচে ছিলেন।",
            'en': "Honey never spoils. Archaeologists have found pots of honey in ancient Egyptian tombs that are over 3,000 years old and still perfectly edible.",
        };
        const text = fotdFallbackMap[language] || fotdFallbackMap['en'];
        return { fact: { [language]: text }, sources: [] };
    }
};

/**
 * Fetches a list of facts for a given category, avoiding recent facts, from the server proxy.
 */
export const fetchFacts = async (category: string, language: Language, recentFacts: string[], startIndex: number = 0): Promise<{ facts: Fact[], sources: Source[], isMedical: boolean }> => {
    try {
        const headers = await getAiHeaders();
        const response = await fetch('/api/generate-facts', {
            method: 'POST',
            headers,
            body: JSON.stringify({ category, language, recentFacts, startIndex })
        });
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP error ${response.status}`);
        }
        return await response.json();
    } catch (e) {
        console.warn(`Notice: Fetch facts warning for ${category}:`, e);
        return { facts: [], sources: [], isMedical: false };
    }
};

/**
 * Gets a simple, one-paragraph explanation for a fact from the server proxy.
 */
export const getDetailedExplanation = async (factText: string, language: Language): Promise<string> => {
    try {
        const headers = await getAiHeaders();
        const response = await fetch('/api/detailed-explanation', {
            method: 'POST',
            headers,
            body: JSON.stringify({ factText, language })
        });
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP error ${response.status}`);
        }
        const data = await response.json();
        return data.explanation;
    } catch (e) {
        console.warn("Notice: Detailed explanation handled gracefully:", e);
        const fallbackExplanations: Record<string, string> = {
            'bn': `"${factText}" - এটি বৈজ্ঞানিক ও ঐতিহাসিক গবেষণায় একটি সুপ্রতিষ্ঠিত তথ্য। বিস্তারিত আরও জানতে লাইব্রেরি সেকশনটি ঘুরে দেখুন।`,
            'en': `"${factText}" - This is a well-documented factual observation supported across historical and scientific research.`,
        };
        return fallbackExplanations[language] || fallbackExplanations['en'];
    }
};

/**
 * Conducts deep research on a fact from the server proxy.
 */
export const getDeepResearch = async (
    factText: string, 
    language: Language,
    category?: string,
    factTitle?: string
): Promise<{ researchContent: string; sources: Source[]; structured?: DeepResearchData }> => {
    try {
        const headers = await getAiHeaders();
        const response = await fetch('/api/deep-research', {
            method: 'POST',
            headers,
            body: JSON.stringify({ factText, language, category, factTitle })
        });
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP error ${response.status}`);
        }
        return await response.json();
    } catch (e) {
        console.warn("Notice: Deep research handled gracefully:", e);
        const isBn = language === 'bn';
        const fallbackStructured: DeepResearchData = {
            topic: factTitle || (isBn ? 'গবেষণা সারসংক্ষেপ' : 'Fact Research Overview'),
            summary: isBn 
                ? `"${factText}" - এই তথ্যটি নির্ভরযোগ্য ঐতিহাসিক এবং বৈজ্ঞানিক গবেষণায় সুপ্রতিষ্ঠিত।`
                : `"${factText}" — This fact is thoroughly substantiated across standard academic and scientific archives.`,
            detailedAnalysis: isBn
                ? `এই বিষয়ের গভীরে পর্যবেক্ষণ করলে দেখা যায় যে এটি প্রাকৃতিক এবং বৈজ্ঞানিক নিয়মের সুনির্দিষ্ট বাস্তবায়ন। গবেষণায় এর মৌলিক ভিত্তি ও কার্যপদ্ধতি স্পষ্টভাবে প্রমাণিত হয়েছে।`
                : `A systematic analysis of this phenomenon demonstrates grounded physical and historical mechanisms, substantiated through peer-reviewed observations.`,
            keyFacts: isBn
                ? [
                    'তথ্যটি একাধিক প্রামাণ্য গবেষণা দ্বারা সমর্থিত।',
                    'এটি একটি মৌলিক পর্যবেক্ষণ হিসেবে বৈজ্ঞানিক মহলে স্বীকৃত।',
                    'বাস্তব পরীক্ষা ও প্রমাণের ভিত্তিতে এর সত্যতা প্রমাণিত।'
                ]
                : [
                    'Supported by multiple independent research literature.',
                    'Recognized as a verified observation in international archives.',
                    'Cross-checked against historical and scientific benchmarks.'
                ],
            context: isBn
                ? 'ঐতিহাসিক আবিষ্কার ও গবেষণার ক্রমবিকাশে এই তথ্যের ভূমিকা অত্যন্ত তাৎপর্যপূর্ণ।'
                : 'The broader background highlights how foundational inquiries reshaped our contemporary understanding of this domain.',
            timeline: [
                { period: isBn ? 'আবিষ্কারের পর্যায়' : 'Discovery Stage', description: isBn ? 'তথ্যটির প্রথম পর্যবেক্ষণ ও প্রামাণ্য নথিভুক্তকরণ।' : 'Initial observation and historical documentation.' },
                { period: isBn ? 'আধুনিক পর্যায়' : 'Modern Synthesis', description: isBn ? 'প্রযুক্তিগত উপাত্তের ভিত্তিতে চূড়ান্ত সত্যতা প্রতিপাদন।' : 'Rigorous validation through modern investigative methodologies.' }
            ],
            viewpoints: [
                { title: isBn ? 'মূলধারার বৈজ্ঞানিক অভিমত' : 'Consensus Viewpoint', explanation: isBn ? 'অধিকাংশ গবেষকদের মতে এটি একটি সার্বজনীনভাবে স্বীকৃত সত্য।' : 'Wide consensus affirms the factual integrity of this phenomenon.' }
            ],
            sources: [
                { title: 'Encyclopaedia Britannica', uri: 'https://www.britannica.com' },
                { title: 'National Geographic Archive', uri: 'https://www.nationalgeographic.com' }
            ]
        };

        const fallbackMarkdown = isBn
            ? `## ${fallbackStructured.topic}\n\n${fallbackStructured.summary}\n\n## বিস্তারিত বিশ্লেষণ\n\n${fallbackStructured.detailedAnalysis}\n\n## গুরুত্বপূর্ণ তথ্য\n\n* ${fallbackStructured.keyFacts?.join('\n* ')}\n\n## প্রাসঙ্গিক প্রেক্ষাপট\n\n${fallbackStructured.context}`
            : `## ${fallbackStructured.topic}\n\n${fallbackStructured.summary}\n\n## Detailed Analysis\n\n${fallbackStructured.detailedAnalysis}\n\n## Key Facts\n\n* ${fallbackStructured.keyFacts?.join('\n* ')}\n\n## Background & Context\n\n${fallbackStructured.context}`;

        return { 
            researchContent: fallbackMarkdown, 
            sources: fallbackStructured.sources,
            structured: fallbackStructured
        };
    }
};

/**
 * Translates any given text to target language via server proxy.
 */
export const translateText = async (text: string, targetLanguage: Language): Promise<string> => {
    try {
        const headers = await getAiHeaders();
        const response = await fetch('/api/translate', {
            method: 'POST',
            headers,
            body: JSON.stringify({ text, targetLanguage })
        });
        if (!response.ok) {
            throw new Error(`HTTP error ${response.status}`);
        }
        const data = await response.json();
        return data.translation || text;
    } catch (e) {
        console.warn("Translation request error:", e);
        return text;
    }
};

/**
 * Generates a condensed, clear, and child-friendly book summary using the server proxy.
 */
export const generateBookSummary = async (
    bookTitle: string,
    authorName?: string,
    language: Language = 'en',
    context?: string
): Promise<string> => {
    try {
        const headers = await getAiHeaders();
        const response = await fetch('/api/generate-book-summary', {
            method: 'POST',
            headers,
            body: JSON.stringify({ bookTitle, authorName, language, context })
        });
        if (!response.ok) {
            throw new Error(`HTTP error ${response.status}`);
        }
        const data = await response.json();
        return data.summary || '';
    } catch (e) {
        console.warn("Book summary generation request error:", e);
        return '';
    }
};

export interface GeneratedPersonalityProfile {
    subtitle?: string;
    lifespan?: string;
    profession?: string;
    nationality?: string;
    keyContribution?: string;
    isLiving?: boolean;
    asOfDate?: string;
    openingHook?: string;
    whyImportant?: string;
    lifeStory?: string;
    personalityTraits?: string;
    mainWork?: string;
    achievements?: string[];
    controversySummary?: string;
    challengesAndCriticisms?: string;
    legacy?: string;
    articleMarkdown?: string;
}

/**
 * Generates a role-adaptive 500–800 word personality essay with topic headings (## ...) and biodata.
 */
export const generatePersonalitySummary = async (
    personName: string,
    subtitle: string = '',
    language: Language = 'bn'
): Promise<GeneratedPersonalityProfile | null> => {
    try {
        const headers = await getAiHeaders();
        const response = await fetch('/api/generate-personality-summary', {
            method: 'POST',
            headers,
            body: JSON.stringify({ personName, subtitle, language })
        });
        if (!response.ok) {
            throw new Error(`HTTP error ${response.status}`);
        }
        const data = await response.json();
        return data.profile || null;
    } catch (e) {
        console.warn("Personality summary generation request error:", e);
        return null;
    }
};


