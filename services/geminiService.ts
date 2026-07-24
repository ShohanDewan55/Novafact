import type { Fact, Language, TranslatedString, Source } from '../types';

/**
 * Fetches a single, interesting "fact of the day" in a specific language from the server proxy.
 */
export const fetchFactOfTheDay = async (language: Language): Promise<{ fact: TranslatedString, sources: Source[] }> => {
    try {
        const response = await fetch('/api/fact-of-the-day', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ language })
        });
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP error ${response.status}`);
        }
        return await response.json();
    } catch (e) {
        console.error("Error fetching fact of the day:", e);
        const errorMessage = e instanceof Error ? e.message.toLowerCase() : '';
        if (errorMessage.includes('rate limit') || errorMessage.includes('resource_exhausted') || errorMessage.includes('429')) {
            throw new Error('RATE_LIMIT_EXCEEDED');
        }
        throw new Error("Failed to fetch fact of the day");
    }
};

/**
 * Fetches a list of facts for a given category, avoiding recent facts, from the server proxy.
 */
export const fetchFacts = async (category: string, language: Language, recentFacts: string[]): Promise<{ facts: Fact[], sources: Source[], isMedical: boolean }> => {
    try {
        const response = await fetch('/api/generate-facts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ category, language, recentFacts })
        });
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP error ${response.status}`);
        }
        return await response.json();
    } catch (e) {
        console.error(`Error fetching facts for ${category}:`, e);
        const errorMessage = e instanceof Error ? e.message.toLowerCase() : '';
        if (errorMessage.includes('rate limit') || errorMessage.includes('resource_exhausted') || errorMessage.includes('429')) {
            throw new Error('RATE_LIMIT_EXCEEDED');
        }
        throw new Error("Failed to fetch facts");
    }
};

/**
 * Gets a simple, one-paragraph explanation for a fact from the server proxy.
 */
export const getDetailedExplanation = async (factText: string, language: Language): Promise<string> => {
    try {
        const response = await fetch('/api/detailed-explanation', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ factText, language })
        });
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP error ${response.status}`);
        }
        const data = await response.json();
        return data.explanation;
    } catch (e) {
        console.error("Error getting explanation:", e);
        const errorMessage = e instanceof Error ? e.message.toLowerCase() : '';
        if (errorMessage.includes('rate limit') || errorMessage.includes('resource_exhausted') || errorMessage.includes('429')) {
            throw new Error('RATE_LIMIT_EXCEEDED');
        }
        throw new Error("Failed to get explanation");
    }
};

/**
 * Conducts deep research on a fact from the server proxy.
 */
export const getDeepResearch = async (factText: string, language: Language): Promise<{ researchContent: string, sources: Source[] }> => {
    try {
        const response = await fetch('/api/deep-research', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ factText, language })
        });
        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.error || `HTTP error ${response.status}`);
        }
        return await response.json();
    } catch (e) {
        console.error("Error conducting deep research:", e);
        const errorMessage = e instanceof Error ? e.message.toLowerCase() : '';
        if (errorMessage.includes('rate limit') || errorMessage.includes('resource_exhausted') || errorMessage.includes('429')) {
            throw new Error('RATE_LIMIT_EXCEEDED');
        }
        throw new Error("Failed to conduct research");
    }
};
