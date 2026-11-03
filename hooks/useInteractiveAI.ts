
import { useState, useCallback } from 'react';
import type { Fact, Language, ExplanationState, ResearchState, TranslatedString } from '../types';
import { getDetailedExplanation, getDeepResearch } from '../services/geminiService';
import { UI_TEXT } from '../components/constants';

/**
 * Safely gets the fact text for a prompt.
 * Prioritizes the current language, falls back to English, then to the first available language.
 * @param text - The TranslatedString object from a Fact.
 * @param lang - The currently selected language.
 * @returns The best available string for the prompt, or an empty string if none are found.
 */
const getFactTextForPrompt = (text: any, lang: Language): string => {
  if (!text) return '';
  if (typeof text === 'string') return text;
  return text[lang] || text['en'] || text['bn'] || Object.values(text)[0] || '';
};

export const useInteractiveAI = (language: Language) => {
  const [explanations, setExplanations] = useState<Record<string, ExplanationState>>({});
  const [researchData, setResearchData] = useState<Record<string, ResearchState>>({});

  const handleGetExplanation = useCallback(async (fact: Fact) => {
    const promptText = getFactTextForPrompt(fact.text, language);
    if (!promptText) return;

    setExplanations(prev => ({
      ...prev,
      [fact.id]: { text: '', loading: true, error: null }
    }));

    try {
      const explanationText = await getDetailedExplanation(promptText, language);
      setExplanations(prev => ({
        ...prev,
        [fact.id]: { text: explanationText, loading: false, error: null }
      }));
    } catch (error) {
      console.error('Explanation fetch failed:', error);
      setExplanations(prev => ({
        ...prev,
        [fact.id]: { 
          text: '', 
          loading: false, 
          error: UI_TEXT[language].explanationError || 'Could not get explanation.' 
        }
      }));
    }
  }, [language]);

  const handleGetDeepResearch = useCallback(async (fact: Fact) => {
    const promptText = getFactTextForPrompt(fact.text, language);
    if (!promptText) return;

    setResearchData(prev => ({
      ...prev,
      [fact.id]: { content: '', sources: [], loading: true, error: null }
    }));

    try {
      const factTitle = typeof fact.title === 'string' 
        ? fact.title 
        : (fact.title ? (fact.title[language] || fact.title['en'] || '') : '');
      const { researchContent, sources, structured } = await getDeepResearch(
        promptText, 
        language, 
        fact.category, 
        factTitle
      );
      setResearchData(prev => ({
        ...prev,
        [fact.id]: { content: researchContent, sources, loading: false, error: null, structured }
      }));
    } catch (error) {
      console.error('Deep research failed:', error);
      setResearchData(prev => ({
        ...prev,
        [fact.id]: { 
          content: '', 
          sources: [],
          loading: false, 
          error: UI_TEXT[language].researchError || 'Could not conduct research.' 
        }
      }));
    }
  }, [language]);

  return {
    explanations,
    researchData,
    handleGetExplanation,
    handleGetDeepResearch,
  };
};