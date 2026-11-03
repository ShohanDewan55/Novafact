

import { createContext } from 'react';
import type { Language, Fact, ExplanationState, ResearchState, Theme } from '../types';

export interface AppContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  favorites: Fact[];
  onToggleFavorite: (fact: Fact) => void;
  readItemIds: string[];
  onToggleRead: (id: string) => void;
  explanations: Record<string, ExplanationState>;
  researchData: Record<string, ResearchState>;
  onGetExplanation: (fact: Fact) => void;
  onGetDeepResearch: (fact: Fact) => void;
  onShowToast: (message: string) => void;
  isSearching: boolean;
  setIsSearching: (searching: boolean) => void;
}

// Set a default value that matches the shape of the context type.
// This helps with type inference and prevents errors in components
// that might render without a Provider in certain test environments.
const defaultContextValue: AppContextType = {
  language: 'en',
  setLanguage: () => {},
  theme: 'light',
  setTheme: () => {},
  favorites: [],
  onToggleFavorite: () => {},
  readItemIds: [],
  onToggleRead: () => {},
  explanations: {},
  researchData: {},
  onGetExplanation: () => {},
  onGetDeepResearch: () => {},
  onShowToast: () => {},
  isSearching: false,
  setIsSearching: () => {},
};


export const AppContext = createContext<AppContextType>(defaultContextValue);