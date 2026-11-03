/**
 * Book Summary specific Quality Rules and Auto-Fixers
 * Adheres strictly to NovaFact Book Summary Guidelines:
 * 1. Accuracy
 * 2. Complete but concise
 * 3. Natural explanation
 * 4. Simple language
 * 5. Do not overinterpret
 * 6. Numbers and scientific claims
 * 7. Quotations integrity
 * 8. Reliable examples
 * 9. Canonical 6-part structure:
 *    - Book Introduction
 *    - Main Idea
 *    - Major Concepts and Arguments
 *    - Important Lessons
 *    - Brief Practical Application
 *    - Final Takeaway
 * 10. Moderately detailed length (approx 900-1400 words ideal; min 450 words)
 * 11. Practical application kept brief
 * 12. Purchase recommendation completely separate
 */

import type { QualityRule, AuditIssue, AutoFixChange } from '../types';

export const CANONICAL_BOOK_SECTIONS_EN = [
  'Book Introduction',
  'Main Idea',
  'Major Concepts and Arguments',
  'Important Lessons',
  'Brief Practical Application',
  'Final Takeaway'
];

export const CANONICAL_BOOK_SECTIONS_BN = [
  'বই পরিচিতি (Book Introduction)',
  'মূল বক্তব্য (Main Idea)',
  'প্রধান ধারণা ও যুক্তি (Major Concepts and Arguments)',
  'গুরুত্বপূর্ণ শিক্ষণীয় বিষয় (Important Lessons)',
  'বাস্তব জীবনে প্রয়োগ (Brief Practical Application)',
  'চূড়ান্ত উপলব্ধি (Final Takeaway)'
];

/**
 * Rule: Canonical 6-Section Structure Check
 */
export const bookStructureRule: QualityRule = {
  id: 'book_structure_check',
  name: 'Canonical 6-Section Structure Check',
  description: 'Verifies the presence and order of the 6 canonical book summary sections.',
  category: 'structure',
  severity: 'critical',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];
    const textObj = item.text;

    if (!textObj) {
      issues.push({
        id: 'book_missing_text',
        ruleId: 'book_structure_check',
        category: 'completeness',
        severity: 'critical',
        message: 'Book summary has no text content.',
        field: 'text',
        canAutoFix: false
      });
      return issues;
    }

    const checkSectionsInLang = (content: string, lang: string) => {
      if (!content || typeof content !== 'string') return;

      const lines = content.split('\n');
      const foundHeadings = lines
        .filter((l) => l.trim().startsWith('## '))
        .map((l) => l.replace(/^##\s+/, '').trim());

      // If text is short (< 150 words) and has no headings, it's an overview blurb, not a structured summary
      const wordCount = content.trim().split(/\s+/).length;
      if (wordCount < 180 && foundHeadings.length === 0) {
        issues.push({
          id: `book_short_blurb_${lang}`,
          ruleId: 'book_structure_check',
          category: 'structure',
          severity: 'warning',
          message: `Book summary in "${lang}" appears to be a short blurb (${wordCount} words) rather than a complete 6-section summary.`,
          field: `text.${lang}`,
          language: lang,
          canAutoFix: false,
          suggestedFix: 'Expand into the complete 6 canonical sections covering the whole book.'
        });
        return;
      }

      // Check required sections (either in English or Bengali format)
      const missingSections: string[] = [];
      const isEnglish = lang === 'en';
      const isBengali = lang === 'bn';

      if (isEnglish) {
        CANONICAL_BOOK_SECTIONS_EN.forEach((expected) => {
          const match = foundHeadings.some((h) =>
            h.toLowerCase().includes(expected.toLowerCase().replace(/^(brief\s+|book\s+)/, ''))
          );
          if (!match) missingSections.push(expected);
        });
      } else if (isBengali) {
        const bnKeywordGroups = [
          ['পরিচিতি', 'Introduction'],
          ['মূল ভাবনা', 'মূল বক্তব্য', 'Main Idea'],
          ['প্রধান ধারণা', 'যুক্তি', 'Major Concepts'],
          ['শিক্ষা', 'শিক্ষণীয়', 'Lessons'],
          ['প্রয়োগ', 'Application'],
          ['চূড়ান্ত', 'উপলব্ধি', 'Takeaway']
        ];
        bnKeywordGroups.forEach((group, i) => {
          const match = foundHeadings.some((h) => group.some((kw) => h.includes(kw)));
          if (!match) missingSections.push(CANONICAL_BOOK_SECTIONS_BN[i]);
        });
      }

      if (missingSections.length > 0) {
        issues.push({
          id: `book_missing_sections_${lang}`,
          ruleId: 'book_structure_check',
          category: 'structure',
          severity: missingSections.length > 2 ? 'critical' : 'warning',
          message: `Book summary in "${lang}" is missing ${missingSections.length} canonical sections: ${missingSections.join(', ')}.`,
          field: `text.${lang}`,
          language: lang,
          canAutoFix: false,
          suggestedFix: 'Include all 6 canonical sections with accurate content.'
        });
      }
    };

    if (typeof textObj === 'object') {
      if (textObj.en) checkSectionsInLang(textObj.en, 'en');
      if (textObj.bn) checkSectionsInLang(textObj.bn, 'bn');
    } else if (typeof textObj === 'string') {
      checkSectionsInLang(textObj, 'en');
    }

    return issues;
  },
  autoFix: (item: any) => {
    const changes: AutoFixChange[] = [];
    const modifiedItem = JSON.parse(JSON.stringify(item));

    // Normalize slightly variant section headings (e.g. "## 1. Book Introduction" -> "## Book Introduction")
    const normalizeHeadings = (text: string): string => {
      let updated = text;
      // Remove numbering like "## 1. Book Introduction" -> "## Book Introduction"
      updated = updated.replace(/^##\s+\d+\.\s+/gm, '## ');
      // Fix headings missing space: "##Introduction" -> "## Introduction"
      updated = updated.replace(/^##([^\s#])/gm, '## $1');
      // Ensure double newlines before ##
      updated = updated.replace(/([^\n])\n##\s+/g, '$1\n\n## ');
      return updated;
    };

    if (modifiedItem.text && typeof modifiedItem.text === 'object') {
      for (const [lang, val] of Object.entries(modifiedItem.text)) {
        if (typeof val === 'string') {
          const normalized = normalizeHeadings(val);
          if (normalized !== val) {
            changes.push({
              field: `text.${lang}`,
              description: 'Standardized markdown heading syntax (## level without numbering)',
              before: val,
              after: normalized,
              language: lang
            });
            modifiedItem.text[lang] = normalized;
          }
        }
      }
    }

    return { modifiedItem, changes };
  }
};

/**
 * Rule: Book Metadata & Purchase Separation Check
 */
export const bookMetadataAndPurchaseRule: QualityRule = {
  id: 'book_metadata_purchase_check',
  name: 'Book Metadata & Purchase Box Separation',
  description: 'Ensures book has valid author, title, and that purchase affiliate info is kept completely separate from summary text.',
  category: 'factual_source',
  severity: 'warning',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];

    // Check title / originalName
    const hasTitle =
      (item.title && (item.title.en || item.title.bn)) ||
      (item.bookDetail?.originalName && (item.bookDetail.originalName.en || item.bookDetail.originalName.bn));
    if (!hasTitle) {
      issues.push({
        id: 'book_missing_title',
        ruleId: 'book_metadata_purchase_check',
        category: 'completeness',
        severity: 'critical',
        message: 'Book summary is missing book title / originalName.',
        field: 'title',
        canAutoFix: false,
        suggestedFix: 'Provide verified book title.'
      });
    }

    // Check author
    const hasAuthor =
      (item.subtitle && (item.subtitle.en || item.subtitle.bn)) ||
      (item.bookDetail?.authorName && (item.bookDetail.authorName.en || item.bookDetail.authorName.bn));
    if (!hasAuthor) {
      issues.push({
        id: 'book_missing_author',
        ruleId: 'book_metadata_purchase_check',
        category: 'factual_source',
        severity: 'warning',
        message: 'Book summary is missing author name in subtitle/bookDetail.',
        field: 'subtitle',
        canAutoFix: false,
        suggestedFix: 'Provide verified author name.'
      });
    }

    // Verify purchase link is NOT embedded as raw buy buttons or commercial marketing within main text
    const textPool = typeof item.text === 'object' ? Object.values(item.text).join(' ') : String(item.text || '');
    if (/amazon\.com|amzn\.to|rokomari\.com|buy\s+now|click\s+here\s+to\s+buy/i.test(textPool)) {
      issues.push({
        id: 'book_purchase_in_text',
        ruleId: 'book_metadata_purchase_check',
        category: 'structure',
        severity: 'warning',
        message: 'Commercial purchase link or "buy now" text found inside main summary body. Purchase box must be kept strictly separate.',
        field: 'text',
        canAutoFix: true,
        suggestedFix: 'Move purchase URLs to separate purchaseLink / bookDetail.purchaseLink field.'
      });
    }

    return issues;
  },
  autoFix: (item: any) => {
    const changes: AutoFixChange[] = [];
    const modifiedItem = JSON.parse(JSON.stringify(item));

    // If purchase link found in text, extract URL to purchaseLink if not set, and remove from text
    const urlRegex = /(https?:\/\/(?:www\.)?(?:amazon\.[a-z.]+|amzn\.to|rokomari\.com)[^\s\)]+)/i;

    if (modifiedItem.text && typeof modifiedItem.text === 'object') {
      for (const [lang, val] of Object.entries(modifiedItem.text)) {
        if (typeof val === 'string') {
          const match = val.match(urlRegex);
          if (match) {
            const foundUrl = match[1];
            if (!modifiedItem.purchaseLink) {
              modifiedItem.purchaseLink = foundUrl;
              changes.push({
                field: 'purchaseLink',
                description: 'Extracted purchase link from summary body into separate purchaseLink metadata',
                before: null,
                after: foundUrl
              });
            }
            const cleanedText = val.replace(urlRegex, '').replace(/\[(?:Buy on Amazon|রকমারি থেকে কিনুন)\]\(\)/gi, '').trim();
            modifiedItem.text[lang] = cleanedText;
            changes.push({
              field: `text.${lang}`,
              description: 'Removed inline purchase URL from summary text',
              before: val,
              after: cleanedText,
              language: lang
            });
          }
        }
      }
    }

    return { modifiedItem, changes };
  }
};
