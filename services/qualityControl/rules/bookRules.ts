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
  'বইয়ের পরিচিতি',
  'মূল ভাবনা',
  'প্রধান ধারণা ও যুক্তি',
  'গুরুত্বপূর্ণ শিক্ষা',
  'দৈনন্দিন জীবনের সংক্ষিপ্ত প্রয়োগ',
  'চূড়ান্ত শিক্ষা'
];

/**
 * Rule: Canonical 6-Section Structure Check (Genre-Aware, Zero Parentheses)
 */
export const bookStructureRule: QualityRule = {
  id: 'book_structure_check',
  name: 'Canonical 6-Section Structure Check',
  description: 'Verifies the presence and order of the 6 canonical genre-appropriate book summary sections.',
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

      const missingSections: string[] = [];
      const isEnglish = lang === 'en';
      const isBengali = lang === 'bn';

      if (isEnglish) {
        const enKeywordGroups = [
          ['introduction', 'about the book'],
          ['main idea', 'central thesis', 'central question', 'core vision'],
          ['major concepts', 'story and themes', 'poetic themes', 'scientific exploration', 'historical analysis', 'economic', 'philosophical teachings', 'strategic principles', 'narrative'],
          ['important lessons', 'key insights'],
          ['practical application', 'deep reflection', 'literary reflection'],
          ['final takeaway', 'enduring legacy', 'lasting reflection']
        ];
        enKeywordGroups.forEach((group, i) => {
          const match = foundHeadings.some((h) => group.some((kw) => h.toLowerCase().includes(kw)));
          if (!match) missingSections.push(CANONICAL_BOOK_SECTIONS_EN[i]);
        });
      } else if (isBengali) {
        const bnKeywordGroups = [
          ['পরিচিতি', 'পটভূমি'],
          ['মূল ভাবনা', 'মূল বক্তব্য', 'মূল প্রশ্ন', 'মূল দর্শন', 'মূল বিচার'],
          ['প্রধান ধারণা', 'যুক্তি', 'কাহিনি', 'গল্পের প্রবাহ', 'কবিতার', 'বৈজ্ঞানিক', 'ঐতিহাসিক', 'অর্থনৈতিক', 'দার্শনিক', 'রণনীতি', 'মতবাদ', 'তত্ত্ব'],
          ['গুরুত্বপূর্ণ শিক্ষা', 'মূল উপলব্ধি', 'কী শেখা যায়'],
          ['প্রয়োগ', 'গভীর উপলব্ধি ও প্রতিফলন', 'জীবনবোধ ও প্রতিফলন'],
          ['চূড়ান্ত', 'চিরন্তন আবেদন']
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
          suggestedFix: 'Include all 6 genre-appropriate canonical sections.'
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

/**
 * Rule: Editorial Readability & Psychological Flow Check (BOOK_SUMMARY_STYLE_GUIDE.md)
 * - No unnecessary bracketed English/Latin terms in Bengali text
 * - No excessive mid-paragraph bolding (**...**)
 * - No mechanical chapter/part/numbered ### headings
 */
export const bookEditorialReadabilityRule: QualityRule = {
  id: 'book_editorial_readability_check',
  name: 'Editorial Readability & Psychological Flow',
  description: 'Enforces clean prose without bracketed foreign words, mid-paragraph bold clutter, or mechanical chapter headings.',
  category: 'structure',
  severity: 'warning',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];
    const bn = item?.text?.bn;
    if (!bn || typeof bn !== 'string') return issues;

    const brackets = bn.match(/\([^()\n]*[A-Za-z][^()\n]*\)/g) || [];
    if (brackets.length > 0) {
      issues.push({
        id: 'book_bn_parenthetical_foreign',
        ruleId: 'book_editorial_readability_check',
        category: 'structure',
        severity: 'warning',
        message: `Found ${brackets.length} bracketed foreign/English phrase(s) in Bengali summary (e.g., ${brackets.slice(0, 3).join(', ')}).`,
        field: 'text.bn',
        language: 'bn',
        canAutoFix: false,
        suggestedFix: 'Remove bracketed foreign terms and express cleanly in natural Bengali.'
      });
    }

    const lines = bn.split('\n');
    const midParaBolds = lines
      .filter((l) => !l.trim().startsWith('#'))
      .reduce((acc, l) => {
        const cleaned = l.replace(/^\s*[-*•\d.]+\s*\*\*[^*]+\*\*[:：]?/, '');
        return acc + (cleaned.match(/\*\*[^*\n]+\*\*/g) || []).length;
      }, 0);

    if (midParaBolds > 4) {
      issues.push({
        id: 'book_bn_mid_paragraph_bolds',
        ruleId: 'book_editorial_readability_check',
        category: 'structure',
        severity: 'warning',
        message: `Found ${midParaBolds} mid-paragraph bold segments in Bengali summary. Keep body prose unbolded for calm reading flow.`,
        field: 'text.bn',
        language: 'bn',
        canAutoFix: false,
        suggestedFix: 'Remove mid-sentence **bold** formatting; keep bold only on short bullet lead-in labels.'
      });
    }

    const h3s = bn.match(/^###\s+.+$/gm) || [];
    const mechH3 = h3s.filter((h) =>
      /(অধ্যায়|অধ্যায়|পর্ব|খণ্ড|পত্র|প্রস্তাবনা|ভূমিকা|অংশ|স্তবক|গীত|১\.|২\.|৩\.|৪\.|৫\.|৬\.|৭\.|৮\.|৯\.|^\s*###\s+\d+\.|Chapter|Part)/i.test(h)
    );
    if (mechH3.length > 0) {
      issues.push({
        id: 'book_bn_mechanical_h3',
        ruleId: 'book_editorial_readability_check',
        category: 'structure',
        severity: 'warning',
        message: `Found ${mechH3.length} mechanical chapter/part/numbered H3 heading(s) in Bengali summary.`,
        field: 'text.bn',
        language: 'bn',
        canAutoFix: false,
        suggestedFix: 'Replace mechanical TOC-style H3 headings with engaging thematic titles.'
      });
    }

    return issues;
  }
};

