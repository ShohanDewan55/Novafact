import type { Language } from '../types';

/**
 * Checks whether the given text is authentically in the requested language.
 * Ensures that Bengali text contains Bengali characters, Hindi contains Devanagari,
 * Arabic contains Arabic script, and English/Latin languages do not leak non-Latin scripts.
 */
export function isTextInLanguage(text: string, lang: Language): boolean {
  if (!text || typeof text !== 'string') return false;
  const trimmed = text.trim();
  if (trimmed.length === 0) return false;

  // Numeric-only or bracketed numeric titles (e.g., "1984", "《1984》", "『1984』") are valid in any script
  if (/\d/.test(trimmed) && /^[\d\s\-–—:.,!?'"«»《》『』「」()]+$/.test(trimmed)) {
    return true;
  }

  switch (lang) {
    case 'bn':
      // Bengali Unicode range: 0980-09FF
      return /[\u0980-\u09FF]/.test(trimmed);

    case 'hi':
      // Devanagari Unicode range: 0900-097F
      return /[\u0900-\u097F]/.test(trimmed);

    case 'ar':
      // Arabic Unicode range: 0600-06FF
      return /[\u0600-\u06FF]/.test(trimmed);

    case 'ru':
      // Cyrillic Unicode range: 0400-04FF
      return /[\u0400-\u04FF]/.test(trimmed);

    case 'zh':
      // Chinese Hanzi Unicode range: 4E00-9FFF
      return /[\u4E00-\u9FFF]/.test(trimmed);

    case 'ja':
      // Japanese Kana/Kanji
      return /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FFF]/.test(trimmed);

    case 'ko':
      // Korean Hangul
      return /[\uAC00-\uD7AF\u1100-\u11FF]/.test(trimmed);

    case 'en':
      // English: should not be predominantly composed of non-Latin Indic/Arabic/CJK/Cyrillic scripts
      return !/[\u0980-\u09FF\u0900-\u097F\u0600-\u06FF\u0400-\u04FF\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/.test(trimmed);

    case 'es':
    case 'fr':
    case 'de':
    case 'pt':
    default:
      // European Latin languages: reject non-Latin scripts
      return !/[\u0980-\u09FF\u0900-\u097F\u0600-\u06FF\u0400-\u04FF\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/.test(trimmed);
  }
}
