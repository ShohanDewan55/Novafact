/**
 * Universal Quality Rules applicable across all content types in NovaFact.
 */

import type {
  QualityRule,
  AuditIssue,
  AutoFixChange,
  QualityAuditContext
} from '../types';
import type { Language, TranslatedString } from '../../../types';

export const SUPPORTED_LANGUAGES: Language[] = [
  'en', 'bn', 'ru', 'es', 'zh', 'hi', 'ar', 'fr', 'pt', 'de', 'ja', 'ko'
];

const PLACEHOLDER_PATTERNS = [
  /\[insert\s+[^\]]+\]/i,
  /\[citation\s+needed\]/i,
  /\[TODO[^\]]*\]/i,
  /\[TBD[^\]]*\]/i,
  /\bLorem\s+ipsum\b/i,
  /\bDolor\s+sit\s+amet\b/i,
  /\bundefined\b/,
  /\bNaN\b/,
  /^\s*null\s*$/i,
  /\[null\]/i,
  /As an AI (language model|assistant)/i,
  /Here is (the|a) (summary|explanation|fact)/i,
  /I hope this (helps|summary is useful)/i
];

/**
 * Universal Rule 1: Placeholder, AI Preambles, and Hallucination Marker Check
 */
export const placeholderAndHallucinationRule: QualityRule = {
  id: 'common_placeholder_hallucination',
  name: 'Placeholder & Hallucination Pattern Detection',
  description: 'Detects placeholder tokens, dummy text, AI meta-chatter, and undefined values.',
  category: 'hallucination_placeholder',
  severity: 'critical',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];
    const textPool: { field: string; text: string; lang?: string }[] = [];

    // Helper to extract strings recursively from translated objects and fields
    const harvestStrings = (obj: any, prefix: string) => {
      if (!obj) return;
      if (typeof obj === 'string') {
        textPool.push({ field: prefix, text: obj });
      } else if (typeof obj === 'object') {
        for (const [key, val] of Object.entries(obj)) {
          if (typeof val === 'string') {
            textPool.push({ field: `${prefix}.${key}`, text: val, lang: key });
          } else if (Array.isArray(val)) {
            val.forEach((elem, idx) => {
              if (typeof elem === 'string') {
                textPool.push({ field: `${prefix}.${key}[${idx}]`, text: elem, lang: key });
              } else {
                harvestStrings(elem, `${prefix}.${key}[${idx}]`);
              }
            });
          } else if (typeof val === 'object') {
            harvestStrings(val, `${prefix}.${key}`);
          }
        }
      }
    };

    harvestStrings(item.title, 'title');
    harvestStrings(item.subtitle, 'subtitle');
    harvestStrings(item.text, 'text');
    if (item.biodata) harvestStrings(item.biodata, 'biodata');
    if (item.personalityDetail) harvestStrings(item.personalityDetail, 'personalityDetail');
    if (item.bookDetail) harvestStrings(item.bookDetail, 'bookDetail');
    if (item.description) harvestStrings(item.description, 'description');
    if (item.content) harvestStrings(item.content, 'content');

    for (const entry of textPool) {
      for (const pattern of PLACEHOLDER_PATTERNS) {
        if (pattern.test(entry.text)) {
          const isAiBoilerplate = /As an AI|Here is (the|a)|I hope this/i.test(pattern.source);
          issues.push({
            id: `placeholder_${entry.field}_${Math.random().toString(36).substring(2, 7)}`,
            ruleId: 'common_placeholder_hallucination',
            category: 'hallucination_placeholder',
            severity: isAiBoilerplate ? 'warning' : 'critical',
            message: isAiBoilerplate
              ? `AI boilerplate phrasing detected in "${entry.field}": "${pattern.source}"`
              : `Potential placeholder or invalid token detected in "${entry.field}": matches ${pattern.source}`,
            field: entry.field,
            language: entry.lang,
            canAutoFix: isAiBoilerplate,
            suggestedFix: isAiBoilerplate
              ? 'Remove conversational AI intro/outro boilerplate'
              : 'Replace placeholder with verified accurate content'
          });
          break;
        }
      }
    }

    return issues;
  },
  autoFix: (item: any) => {
    const changes: AutoFixChange[] = [];
    const modifiedItem = JSON.parse(JSON.stringify(item));

    const cleanBoilerplate = (text: string): string => {
      let cleaned = text;
      // Clean intro
      cleaned = cleaned.replace(/^(Sure,\s+here\s+is\s+[^:\n]+:\s*)/i, '');
      cleaned = cleaned.replace(/^(Here\s+is\s+the\s+[^:\n]+:\s*)/i, '');
      cleaned = cleaned.replace(/^(As\s+an\s+AI\s+language\s+model,\s*)/i, '');
      // Clean outro
      cleaned = cleaned.replace(/\n*I hope this (summary|explanation|helps)[^.\n]*\.?\s*$/i, '');
      return cleaned.trim();
    };

    const traverseAndFix = (obj: any, path: string) => {
      if (!obj) return;
      for (const [key, val] of Object.entries(obj)) {
        const currentPath = `${path}.${key}`;
        if (typeof val === 'string') {
          const cleaned = cleanBoilerplate(val);
          if (cleaned !== val) {
            changes.push({
              field: currentPath,
              description: 'Removed AI conversational boilerplate introductory/concluding phrase',
              before: val,
              after: cleaned
            });
            obj[key] = cleaned;
          }
        } else if (Array.isArray(val)) {
          val.forEach((elem, idx) => {
            if (typeof elem === 'string') {
              const cleaned = cleanBoilerplate(elem);
              if (cleaned !== elem) {
                changes.push({
                  field: `${currentPath}[${idx}]`,
                  description: 'Removed AI conversational boilerplate in array item',
                  before: elem,
                  after: cleaned
                });
                val[idx] = cleaned;
              }
            } else if (typeof elem === 'object') {
              traverseAndFix(elem, `${currentPath}[${idx}]`);
            }
          });
        } else if (typeof val === 'object') {
          traverseAndFix(val, currentPath);
        }
      }
    };

    if (modifiedItem.text) traverseAndFix(modifiedItem.text, 'text');
    if (modifiedItem.personalityDetail) traverseAndFix(modifiedItem.personalityDetail, 'personalityDetail');
    if (modifiedItem.bookDetail) traverseAndFix(modifiedItem.bookDetail, 'bookDetail');

    return { modifiedItem, changes };
  }
};

/**
 * Universal Rule 2: Formatting, Markdown Integrity, and UTF-8 Encoding
 */
export const formattingAndEncodingRule: QualityRule = {
  id: 'common_formatting_encoding',
  name: 'Formatting, Markdown Integrity & Encoding Check',
  description: 'Ensures correct markdown syntax, clean punctuation, and valid UTF-8 text encoding.',
  category: 'grammar_encoding',
  severity: 'warning',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];

    const checkText = (text: string, field: string, lang?: string) => {
      if (!text) return;

      // Corrupted UTF-8 replacement character
      if (text.includes('\uFFFD')) {
        issues.push({
          id: `encoding_${field}`,
          ruleId: 'common_formatting_encoding',
          category: 'grammar_encoding',
          severity: 'critical',
          message: `Corrupted character (replacement character \\uFFFD) found in "${field}".`,
          field,
          language: lang,
          canAutoFix: false,
          suggestedFix: 'Re-encode or re-enter the text using valid UTF-8.'
        });
      }

      // Unclosed markdown bold markers: odd count of **
      const boldMatches = text.match(/\*\*/g);
      if (boldMatches && boldMatches.length % 2 !== 0) {
        issues.push({
          id: `unclosed_bold_${field}`,
          ruleId: 'common_formatting_encoding',
          category: 'grammar_encoding',
          severity: 'warning',
          message: `Unclosed markdown bold indicator (** count is ${boldMatches.length}) in "${field}".`,
          field,
          language: lang,
          canAutoFix: true,
          suggestedFix: 'Close or balance the markdown bold asterisks.'
        });
      }

      // Double punctuation like '..' (excluding ellipses '...')
      if (/(?<!\.)\.\.(?!\.)/.test(text)) {
        issues.push({
          id: `double_dot_${field}`,
          ruleId: 'common_formatting_encoding',
          category: 'grammar_encoding',
          severity: 'info',
          message: `Duplicate period (..) detected in "${field}".`,
          field,
          language: lang,
          canAutoFix: true,
          suggestedFix: 'Normalize to single period or valid ellipsis (...)'
        });
      }
    };

    const harvest = (obj: any, prefix: string) => {
      if (!obj) return;
      if (typeof obj === 'string') checkText(obj, prefix);
      else if (typeof obj === 'object') {
        for (const [k, v] of Object.entries(obj)) {
          if (typeof v === 'string') checkText(v, `${prefix}.${k}`, k);
          else if (typeof v === 'object') harvest(v, `${prefix}.${k}`);
        }
      }
    };

    if (item.text) harvest(item.text, 'text');
    if (item.title) harvest(item.title, 'title');
    if (item.content) harvest(item.content, 'content');
    if (item.description) harvest(item.description, 'description');

    return issues;
  },
  autoFix: (item: any) => {
    const changes: AutoFixChange[] = [];
    const modifiedItem = JSON.parse(JSON.stringify(item));

    const fixTextFormatting = (text: string): string => {
      let result = text;
      // Fix double period (excluding ellipses)
      result = result.replace(/(?<!\.)\.\.(?!\.)/g, '.');
      // Normalize double commas
      result = result.replace(/,,+/g, ',');
      // Fix space before punctuation: ' ,' -> ',' or ' .' -> '.'
      result = result.replace(/\s+([.,;:!?])/g, '$1');
      // Fix unclosed bold asterisks by appending closing ** if odd
      const boldMatches = result.match(/\*\*/g);
      if (boldMatches && boldMatches.length % 2 !== 0) {
        result = `${result}**`;
      }
      return result.trim();
    };

    const traverse = (obj: any, path: string) => {
      if (!obj) return;
      for (const [key, val] of Object.entries(obj)) {
        const cur = `${path}.${key}`;
        if (typeof val === 'string') {
          const fixed = fixTextFormatting(val);
          if (fixed !== val) {
            changes.push({
              field: cur,
              description: 'Normalized punctuation and balanced markdown syntax',
              before: val,
              after: fixed
            });
            obj[key] = fixed;
          }
        } else if (typeof val === 'object') {
          traverse(val, cur);
        }
      }
    };

    if (modifiedItem.text) traverse(modifiedItem.text, 'text');
    if (modifiedItem.title) traverse(modifiedItem.title, 'title');
    if (modifiedItem.content) traverse(modifiedItem.content, 'content');

    return { modifiedItem, changes };
  }
};

/**
 * Universal Rule 3: Repetition & Redundancy Check
 */
export const repetitionAndRedundancyRule: QualityRule = {
  id: 'common_repetition_redundancy',
  name: 'Repetition & Redundant Content Check',
  description: 'Detects repetitive sentences, identical adjacent paragraphs, or duplicate sections.',
  category: 'repetition',
  severity: 'warning',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];

    const checkRepetitionInText = (text: string, field: string, lang?: string) => {
      if (!text || text.length < 50) return;
      const paragraphs = text
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter((p) => p.length > 25);

      const seen = new Set<string>();
      for (const p of paragraphs) {
        const normalized = p.toLowerCase().replace(/\s+/g, ' ');
        if (seen.has(normalized)) {
          issues.push({
            id: `duplicate_para_${field}`,
            ruleId: 'common_repetition_redundancy',
            category: 'repetition',
            severity: 'warning',
            message: `Exact duplicate paragraph detected in "${field}".`,
            field,
            language: lang,
            canAutoFix: true,
            suggestedFix: 'Deduplicate redundant paragraph'
          });
          break;
        }
        seen.add(normalized);
      }
    };

    if (item.text && typeof item.text === 'object') {
      for (const [lang, val] of Object.entries(item.text)) {
        if (typeof val === 'string') checkRepetitionInText(val, `text.${lang}`, lang);
      }
    } else if (typeof item.text === 'string') {
      checkRepetitionInText(item.text, 'text');
    }

    return issues;
  },
  autoFix: (item: any) => {
    const changes: AutoFixChange[] = [];
    const modifiedItem = JSON.parse(JSON.stringify(item));

    const dedupeParagraphs = (text: string): string => {
      const parts = text.split(/\n\s*\n/);
      const seen = new Set<string>();
      const result: string[] = [];

      for (const part of parts) {
        const norm = part.trim().toLowerCase().replace(/\s+/g, ' ');
        if (!norm || !seen.has(norm)) {
          if (norm) seen.add(norm);
          result.push(part.trim());
        }
      }
      return result.join('\n\n');
    };

    if (modifiedItem.text && typeof modifiedItem.text === 'object') {
      for (const [lang, val] of Object.entries(modifiedItem.text)) {
        if (typeof val === 'string') {
          const deduped = dedupeParagraphs(val);
          if (deduped !== val) {
            changes.push({
              field: `text.${lang}`,
              description: 'Removed identical duplicate paragraph',
              before: val,
              after: deduped,
              language: lang
            });
            modifiedItem.text[lang] = deduped;
          }
        }
      }
    }

    return { modifiedItem, changes };
  }
};

/**
 * Universal Rule 4: 12-Language Parity & English Fallback Leakage Check
 */
export const multilingualParityAndFallbackRule: QualityRule = {
  id: 'common_translation_parity_fallback',
  name: '12-Language Parity & Fallback Leakage Check',
  description: 'Verifies translation presence across all 12 NovaFact languages and flags raw English fallback leakage in non-English fields.',
  category: 'translation_parity',
  severity: 'warning',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];
    const textObj = item.text || item.content || item.description;

    if (!textObj || typeof textObj !== 'object') {
      return issues;
    }

    // Determine baseline language length (prefer English or Bengali)
    const baseText: string = textObj.en || textObj.bn || Object.values(textObj)[0] || '';
    if (!baseText || typeof baseText !== 'string' || baseText.length < 30) {
      return issues;
    }

    const baseLength = baseText.length;

    // Non-Latin alphabet languages where pure English text indicates untranslated fallback leak
    const nonLatinLanguages: Language[] = ['bn', 'hi', 'ru', 'zh', 'ar', 'ja', 'ko'];

    // Books and Personalities in NovaFact require all 12 languages.
    // Subjects, Topics, and Animals require at least primary languages ('en' and 'bn') plus any languages present.
    const isFullMultilingual = item.contentType === 'book' || item.contentType === 'personality';
    const languagesToCheck = isFullMultilingual
      ? SUPPORTED_LANGUAGES
      : SUPPORTED_LANGUAGES.filter(lang => lang === 'en' || lang === 'bn' || (textObj[lang] && typeof textObj[lang] === 'string'));

    for (const lang of languagesToCheck) {
      const langText = textObj[lang];

      if (!langText || typeof langText !== 'string' || langText.trim() === '') {
        issues.push({
          id: `missing_lang_${lang}`,
          ruleId: 'common_translation_parity_fallback',
          category: 'translation_parity',
          severity: 'warning',
          message: `Missing translation for language "${lang}" in main content.`,
          field: `text.${lang}`,
          language: lang,
          canAutoFix: false,
          suggestedFix: `Generate high-quality native translation for "${lang}" maintaining exact meaning and structure.`
        });
        continue;
      }

      const currentLength = langText.length;

      // Abnormally truncated check (< 30% of baseline length)
      // Note: Chinese, Japanese, Korean characters are denser, so allow 18% for CJK
      const minThresholdRatio = ['zh', 'ja', 'ko'].includes(lang) ? 0.18 : 0.30;
      if (currentLength < baseLength * minThresholdRatio) {
        issues.push({
          id: `truncated_lang_${lang}`,
          ruleId: 'common_translation_parity_fallback',
          category: 'translation_parity',
          severity: 'warning',
          message: `Translation for "${lang}" is unusually short (${currentLength} chars vs baseline ${baseLength} chars). May be incomplete.`,
          field: `text.${lang}`,
          language: lang,
          canAutoFix: false,
          suggestedFix: 'Review translated text completeness and expand missing sections.'
        });
      }

      // Check for English fallback leakage in non-Latin languages
      if (nonLatinLanguages.includes(lang)) {
        // Count ASCII english letters
        const asciiLetters = (langText.match(/[a-zA-Z]/g) || []).length;
        const totalChars = langText.replace(/\s+/g, '').length;
        const asciiRatio = totalChars > 0 ? asciiLetters / totalChars : 0;

        // If more than 60% of non-space chars in a Bengali/Hindi/Russian/Arabic/CJK field are ASCII English letters
        if (asciiRatio > 0.60 && totalChars > 40) {
          issues.push({
            id: `english_fallback_leak_${lang}`,
            ruleId: 'common_translation_parity_fallback',
            category: 'english_fallback',
            severity: 'critical',
            message: `Raw English text detected in non-English translation "${lang}" (${Math.round(asciiRatio * 100)}% English characters). English fallback must not leak into native language display.`,
            field: `text.${lang}`,
            language: lang,
            canAutoFix: false,
            suggestedFix: `Translate content properly into native ${lang} script without unlocalized English placeholders.`
          });
        }
      }
    }

    return issues;
  }
};
