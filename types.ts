export type View = 'home' | 'category' | 'history' | 'favorites';
export type Theme = 'light' | 'dark';

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

export interface Fact {
  id: string;
  text: TranslatedString;
  category: string; // The English name of the category
  date?: string; // Optional: For news facts, format YYY--MM-DD
}

export type Language = 'en' | 'bn' | 'ru' | 'es' | 'zh' | 'hi' | 'ar' | 'fr' | 'pt' | 'de' | 'ja' | 'ko';

export interface Category {
  id: string;
  en: string;
  bn: string;
  ru: string;
  es: string;
  zh: string;
  hi: string;
  ar: string;
  fr: string;
  pt: string;
  de: string;
  ja: string;
  ko: string;
  promptModifier?: string;
}

export type TranslatedString = Partial<{
  en: string; // English
  bn: string; // Bengali
  ru: string; // Russian
  es: string; // Spanish
  zh: string; // Mandarin Chinese
  hi: string; // Hindi
  ar: string; // Arabic
  fr: string; // French
  pt: string; // Portuguese
  de: string; // German
  ja: string; // Japanese
  ko: string; // Korean
}>;

export type HistoryData = Record<string, Fact[]>;

export interface Source {
  uri: string;
  title: string;
}

export type ExplanationState = { text: string; loading: boolean; error: string | null };
export type ResearchState = { content: string; sources: Source[]; loading: boolean; error: string | null };