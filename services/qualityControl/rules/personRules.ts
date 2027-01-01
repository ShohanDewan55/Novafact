/**
 * Personality / Biography specific Quality Rules and Auto-Fixers
 * Focuses on identity, non-duplication with biodata, deep-knowledge completeness,
 * logical timeline order (BCE/CE aware), cross-section repetition, source verification,
 * living-person explicit flags, hype/complex Bengali checks, English-in-bracket warnings,
 * and Markdown/KaTeX-safe dollar-sign checks.
 */

import type { QualityRule, AuditIssue, AutoFixChange } from '../types';

// Dictionary of overly bookish/complex Bengali phrases and their clear, natural replacements for personalities
export const BN_COMPLEX_TO_SIMPLE_MAP: Array<{ complex: string; simple: string }> = [
  { complex: 'সামন্ততান্ত্রিক শোষণ', simple: 'ধনী-প্রভাবশালীদের হাতে গরিবের বঞ্চনা' },
  { complex: 'কাব্যিক ঘোষণাপত্র', simple: 'কবিতার বই' },
  { complex: 'সৃষ্টিসম্ভার', simple: 'বিশাল ভাণ্ডার' },
  { complex: 'দুরারোগ্য স্নায়বিক ব্যাধিতে', simple: 'মস্তিষ্কের জটিল রোগে' },
  { complex: 'বাকশক্তি হারান', simple: 'কথা বলার শক্তি হারান' },
  { complex: 'অর্ধ-সাপ্তাহিক পত্রিকা', simple: 'সপ্তাহে দুইবার প্রকাশিত পত্রিকা' },
  { complex: 'বহুত্ববাদ ও সম্প্রীতি', simple: 'সব ধর্ম ও মানুষের প্রতি শ্রদ্ধা' },
  { complex: 'কর্তৃক বাজেয়াপ্ত হওয়া', simple: 'নিষিদ্ধ করা' },
  { complex: 'তৎকালীন', simple: 'ওই সময়ের' },
  { complex: 'উপস্থাপন করেন', simple: 'সামনে আনেন' },
  { complex: 'উপস্থাপনা', simple: 'দেখানোর ধরন' },
  { complex: 'অনুপ্রাণিত', simple: 'প্রেরণা দেন' },
  { complex: 'বৈপ্লবিক', simple: 'একেবারে নতুন' },
  { complex: 'সমসাময়িক', simple: 'একই সময়ের' },
  { complex: 'সমসাময়িক', simple: 'একই সময়ের' },
  { complex: 'অভিষিক্ত করেন', simple: 'সম্রাটের মুকুট পরান' },
  { complex: 'সামন্ততান্ত্রিক', simple: 'জমিদারি বা জন্মগত' }
];

export const HYPE_WORDS_CHECK_LIST = [
  'সর্বকালের শ্রেষ্ঠ',
  'অতুলনীয়',
  'অতুলনীয়',
  'অমর',
  'কিংবদন্তি',
  'মহামানব',
  'কালজয়ী',
  'কালজয়ী',
  'অনন্য',
  'যুগান্তকারী',
  'বিশ্বখ্যাত',
  'greatest of all time',
  'unparalleled',
  'legendary',
  'timeless',
  'world-famous',
  'immortal',
  'unrivaled'
];

// Soft warning word: allowed in natural contexts like "মহান আল্লাহ" or "মহান আলেকজান্ডার"
export const SOFT_HYPE_WARNING_WORDS = ['মহান'];

// Proper nouns / city names exempted from matching shorter hype tokens (e.g. "অমরকোট" contains "অমর")
const BN_HYPE_EXEMPTIONS = ['অমরকোট', 'অমরকোটে', 'অমরকোটের'];

function toAsciiDigits(str: string): string {
  return str.replace(/[০-৯]/g, (d) => String(d.charCodeAt(0) - 0x09e6));
}

/**
 * Parse a specific historical year into a signed number (BCE/BC/খ্রিস্টপূর্ব = negative, CE/AD/খ্রিস্টাব্দ = positive).
 * Returns null for approximate/vague dates ('c.', 'আনু.', '19th century', 'millennium', etc.)
 * so order checks skip entries without a concrete year.
 */
export function parseHistoricalYear(raw: string, contextIsBCE = false): number | null {
  if (!raw) return null;
  const s = toAsciiDigits(String(raw).trim());
  if (!s) return null;

  // Skip approximate / vague markers in chronological ordering checks
  if (/(^|\s)(c\.|ca\.|approx\.?|আনু\.|আনুমানিক|~)/i.test(s)) return null;
  if (/(century|শতক|শতাব্দী|millennium|সহস্রাব্দ|yrs?\s*old|age\s*~?\d+)/i.test(s)) return null;

  const isBCE = contextIsBCE || /\b(BCE|BC)\b|খ্রিস্টপূর্ব|খ্রি\.?\s*পূ\.?|ঈ\.?\s*পূ\.?/i.test(s);
  const m = s.match(/\b(\d{3,4})\b/);
  if (!m) return null;
  const num = parseInt(m[1], 10);
  if (Number.isNaN(num)) return null;
  return isBCE ? -num : num;
}

/**
 * Parse birth and death years from a lifespan string (e.g. "c. 1810 – 1750 BCE" or "1879 – 1955").
 */
export function parseLifespanYears(lifespan: string): { birthYear: number | null; deathYear: number | null } {
  if (!lifespan) return { birthYear: null, deathYear: null };
  const s = toAsciiDigits(lifespan);
  const hasBce = /\b(BCE|BC)\b|খ্রিস্টপূর্ব|খ্রি\.?\s*পূ\.?|ঈ\.?\s*পূ\.?/i.test(s);
  const matches = [...s.matchAll(/\b(\d{3,4})\b/g)];
  if (matches.length === 0) return { birthYear: null, deathYear: null };

  const parseOne = (idx: number): number => {
    const val = parseInt(matches[idx][1], 10);
    // If whole lifespan says BCE and no explicit CE/AD appears on the first year, treat both as BCE
    const afterFirst = idx === 0 && matches.length >= 2 ? s.slice(matches[0].index! + matches[0][0].length, matches[1].index!) : '';
    const firstExplicitCE = /\b(CE|AD)\b|খ্রিস্টাব্দ/i.test(afterFirst);
    if (hasBce && !(idx === 0 && firstExplicitCE)) {
      // Check if death year explicitly says CE/AD while birth says BCE
      if (idx === 1 && /\b(CE|AD)\b|খ্রিস্টাব্দ/i.test(s.slice(matches[1].index!))) {
        return val;
      }
      return -val;
    }
    return val;
  };

  if (matches.length >= 2) {
    return { birthYear: parseOne(0), deathYear: parseOne(1) };
  }
  return { birthYear: parseOne(0), deathYear: null };
}

function replaceComplexBnTerms(text: string): { updated: string; replacedTerms: string[] } {
  let updated = text;
  const replacedTerms: string[] = [];
  for (const { complex, simple } of BN_COMPLEX_TO_SIMPLE_MAP) {
    if (updated.includes(complex)) {
      updated = updated.split(complex).join(simple);
      replacedTerms.push(complex);
    }
  }
  return { updated, replacedTerms };
}

function stripExemptions(text: string): string {
  let cleaned = text;
  for (const ex of BN_HYPE_EXEMPTIONS) {
    cleaned = cleaned.split(ex).join(' ');
  }
  return cleaned;
}

export const personIdentityAndBiodataRule: QualityRule = {
  id: 'person_identity_biodata_check',
  name: 'Personality Identity, Readability, Deep Knowledge & Timeline Verification',
  description:
    'Verifies personality identity, simple and accessible vocabulary, BCE/CE lifespan chronology, explicit living flags, deep-knowledge sections, timeline logical order, cross-section non-repetition, English brackets in Bengali, dollar-sign safety, and historical source integrity.',
  category: 'completeness',
  severity: 'critical',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];

    // 1. Check name / title
    const hasName = item.title && (item.title.en || item.title.bn);
    if (!hasName) {
      issues.push({
        id: 'person_missing_name',
        ruleId: 'person_identity_biodata_check',
        category: 'completeness',
        severity: 'critical',
        message: 'Personality entry is missing person name in title.',
        field: 'title',
        canAutoFix: false
      });
    }

    const detail = item.personalityDetail;
    if (!detail) {
      issues.push({
        id: 'person_missing_detail',
        ruleId: 'person_identity_biodata_check',
        category: 'completeness',
        severity: 'warning',
        message: 'Personality is missing structured personalityDetail (biodata, traits, achievements, legacy).',
        field: 'personalityDetail',
        canAutoFix: false,
        suggestedFix: 'Provide structured personality biodata and achievements.'
      });
      return issues;
    }

    // 2. Check biodata & lifespan chronology (BCE/CE aware)
    const biodata = detail.biodata || {};
    const lifespan = biodata.lifespan?.en || biodata.lifespan?.bn || '';
    const { birthYear, deathYear } = parseLifespanYears(lifespan);

    if (!lifespan) {
      issues.push({
        id: 'person_missing_lifespan',
        ruleId: 'person_identity_biodata_check',
        category: 'completeness',
        severity: 'warning',
        message: 'Missing lifespan / birth-death period in biodata.',
        field: 'personalityDetail.biodata.lifespan',
        canAutoFix: false,
        suggestedFix: 'Provide verified birth and death years (or birth year - living).'
      });
    } else if (birthYear !== null && deathYear !== null && birthYear > deathYear) {
      issues.push({
        id: 'person_lifespan_chronology_mismatch',
        ruleId: 'person_identity_biodata_check',
        category: 'contradiction',
        severity: 'critical',
        message: `Chronological contradiction: Birth year (${birthYear}) is greater than death year (${deathYear}) in lifespan "${lifespan}".`,
        field: 'personalityDetail.biodata.lifespan',
        canAutoFix: false,
        suggestedFix: 'Verify exact historical dates for this personality.'
      });
    }

    // 3. Check achievements & core contributions
    const achv = detail.achievements;
    const hasAchievements = achv && ((achv.en && achv.en.length > 0) || (achv.bn && achv.bn.length > 0));
    if (!hasAchievements) {
      issues.push({
        id: 'person_missing_achievements',
        ruleId: 'person_identity_biodata_check',
        category: 'completeness',
        severity: 'warning',
        message: 'Personality is missing list of verified major achievements.',
        field: 'personalityDetail.achievements',
        canAutoFix: false,
        suggestedFix: 'Add at least 2-3 key historical achievements.'
      });
    }

    const hasMainWork = detail.mainWork && (detail.mainWork.en || detail.mainWork.bn);
    if (!hasMainWork) {
      issues.push({
        id: 'person_missing_main_work',
        ruleId: 'person_identity_biodata_check',
        category: 'completeness',
        severity: 'critical',
        message: 'Personality is missing primary work/contribution explanation (mainWork).',
        field: 'personalityDetail.mainWork',
        canAutoFix: false
      });
    }

    // 4. Deep-Knowledge Layer Quality Checks (Timeline, Cross-Section Repetition, Sources, Living flag)
    const deep = detail.deepProfile;
    if (deep) {
      // 4a. Check cross-section repetition
      const enSections = [
        { name: 'personalityTraits', text: detail.personalityTraits?.en },
        { name: 'mainWork', text: detail.mainWork?.en },
        { name: 'legacy', text: detail.legacy?.en },
        { name: 'whyImportant', text: deep.whyImportant?.en },
        { name: 'worldview', text: deep.worldview?.en },
        { name: 'societalImpact', text: deep.societalImpact?.en },
        { name: 'relevanceToday', text: deep.relevanceToday?.en }
      ].filter((s) => typeof s.text === 'string' && s.text.trim().length > 25);

      const seenSectionTexts = new Map<string, string>();
      for (const sec of enSections) {
        const norm = sec.text!.trim().toLowerCase().replace(/\s+/g, ' ');
        if (seenSectionTexts.has(norm)) {
          issues.push({
            id: `person_duplicate_section_${sec.name}`,
            ruleId: 'person_identity_biodata_check',
            category: 'repetition',
            severity: 'warning',
            message: `Section "${sec.name}" duplicates the exact content of "${seenSectionTexts.get(norm)}". Each section must provide distinct insight.`,
            field: `personalityDetail.deepProfile.${sec.name}`,
            canAutoFix: false,
            suggestedFix: 'Write distinct explanations for each personality dimension without repeating text.'
          });
        } else {
          seenSectionTexts.set(norm, sec.name);
        }
      }

      // 4b. Check Timeline logical chronological order & birth-year contradiction (BCE/CE aware, skips approximate)
      if (Array.isArray(deep.timeline) && deep.timeline.length > 1) {
        let prevYear = -Infinity;
        let outOfOrder = false;

        for (let i = 0; i < deep.timeline.length; i++) {
          const milestone = deep.timeline[i];
          const yr = parseHistoricalYear(String(milestone.year || ''));
          if (yr !== null) {
            if (yr < prevYear) {
              outOfOrder = true;
            }
            if (birthYear !== null && yr < birthYear) {
              issues.push({
                id: `person_timeline_before_birth_${i}`,
                ruleId: 'person_identity_biodata_check',
                category: 'contradiction',
                severity: 'critical',
                message: `Timeline event in year ${yr} precedes the person's birth year (${birthYear}).`,
                field: `personalityDetail.deepProfile.timeline[${i}]`,
                canAutoFix: false,
                suggestedFix: 'Verify historical timeline date against birth year.'
              });
            }
            prevYear = yr;
          }
        }

        if (outOfOrder) {
          issues.push({
            id: 'person_timeline_unordered',
            ruleId: 'person_identity_biodata_check',
            category: 'structure',
            severity: 'warning',
            message: 'Personality timeline events are not in chronological ascending order.',
            field: 'personalityDetail.deepProfile.timeline',
            canAutoFix: true,
            suggestedFix: 'Sort timeline milestones chronologically by year.'
          });
        }
      }

      // 4c. Check Sources verification & URL format for deep factual claims
      if (!Array.isArray(deep.sources) || deep.sources.length === 0) {
        issues.push({
          id: 'person_missing_sources',
          ruleId: 'person_identity_biodata_check',
          category: 'factual_source',
          severity: 'info',
          message: 'Deep personality profile should include at least 2 verified sources. Automated checks cannot verify factual accuracy or open live URLs—verify manually before publishing.',
          field: 'personalityDetail.deepProfile.sources',
          canAutoFix: false,
          suggestedFix: 'Add reliable biography, archival, or academic source references and open each link manually.'
        });
      } else {
        const invalidUrl = deep.sources.filter(
          (src: any) => src?.url && !/^https?:\/\/\S+\.\S+/i.test(String(src.url).trim())
        );
        if (invalidUrl.length > 0) {
          issues.push({
            id: 'person_invalid_source_url',
            ruleId: 'person_identity_biodata_check',
            category: 'factual_source',
            severity: 'warning',
            message: `${invalidUrl.length} source entry has an invalid URL format. Use valid http(s) URLs that you have opened and checked.`,
            field: 'personalityDetail.deepProfile.sources',
            canAutoFix: false,
            suggestedFix: 'Fix or remove malformed source URLs.'
          });
        }
        const withoutUrl = deep.sources.filter((src: any) => !src?.url).length;
        if (withoutUrl > 0) {
          issues.push({
            id: 'person_source_without_url',
            ruleId: 'person_identity_biodata_check',
            category: 'factual_source',
            severity: 'warning',
            message: `${withoutUrl} source entry has no direct URL. Only include opened, verifiable live sources.`,
            field: 'personalityDetail.deepProfile.sources',
            canAutoFix: false,
            suggestedFix: 'Replace with a verified direct URL or remove the unlinked entry.'
          });
        }
      }

      // 4d. Explicit isLiving flag required (must be true or false, never undefined)
      if (typeof deep.isLiving !== 'boolean') {
        issues.push({
          id: 'person_missing_is_living',
          ruleId: 'person_identity_biodata_check',
          category: 'completeness',
          severity: 'critical',
          message: 'Personality deepProfile is missing explicit "isLiving" boolean flag (must be true or false).',
          field: 'personalityDetail.deepProfile.isLiving',
          canAutoFix: false,
          suggestedFix: 'Set isLiving to true for living personalities or false for deceased personalities.'
        });
      } else if (deep.isLiving === true && (!deep.asOfDate || !String(deep.asOfDate).trim())) {
        issues.push({
          id: 'person_living_missing_as_of_date',
          ruleId: 'person_identity_biodata_check',
          category: 'factual_source',
          severity: 'warning',
          message: 'Living personality profile is missing "asOfDate" ("information as of [date]" notice required for living persons).',
          field: 'personalityDetail.deepProfile.asOfDate',
          canAutoFix: false,
          suggestedFix: 'Add an asOfDate (e.g., YYYY-MM-DD) reflecting when information was last verified.'
        });
      }

      // 4e. Opening hook check for engaging storytelling
      if (!deep.openingHook?.bn && !deep.openingHook?.en) {
        issues.push({
          id: 'person_missing_opening_hook',
          ruleId: 'person_identity_biodata_check',
          category: 'structure',
          severity: 'info',
          message: 'Personality profile is missing a true, engaging openingHook to draw readers in.',
          field: 'personalityDetail.deepProfile.openingHook',
          canAutoFix: false,
          suggestedFix: 'Open with a verified event, key work, or question unique to this person.'
        });
      }
    }

    // 5. Build Bengali and multilingual pools
    const bnPool = [
      detail.personalityTraits?.bn,
      detail.mainWork?.bn,
      detail.challengesAndCriticisms?.bn,
      detail.legacy?.bn,
      ...(detail.achievements?.bn || []),
      deep?.openingHook?.bn,
      deep?.whyImportant?.bn,
      deep?.lifeStory?.bn,
      deep?.worldview?.bn,
      deep?.societalImpact?.bn,
      deep?.relevanceToday?.bn,
      deep?.controversySummary?.bn,
      ...(deep?.signatureWorks?.bn || []),
      ...(deep?.coreIdeas?.bn || []),
      ...(deep?.lessonsLearned?.bn || []),
      ...(deep?.timeline || []).map((t: any) => t?.event?.bn)
    ]
      .filter(Boolean)
      .join(' ');

    // 5b. Hype / empty praise check (Rule 5) with proper-noun exemptions (e.g. অমরকোট)
    const cleanBnForHype = stripExemptions(bnPool);
    const enPool = [
      detail.personalityTraits?.en,
      detail.mainWork?.en,
      detail.legacy?.en,
      ...(detail.achievements?.en || []),
      deep?.openingHook?.en,
      deep?.whyImportant?.en,
      deep?.lifeStory?.en,
      deep?.worldview?.en,
      deep?.societalImpact?.en,
      deep?.relevanceToday?.en,
      ...(deep?.signatureWorks?.en || []),
      ...(deep?.coreIdeas?.en || []),
      ...(deep?.lessonsLearned?.en || []),
      ...(deep?.timeline || []).map((t: any) => t?.event?.en)
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    const foundHype = HYPE_WORDS_CHECK_LIST.filter((w) => {
      const target = /^[a-z\s-]+$/i.test(w) ? enPool : cleanBnForHype;
      return target.includes(w.toLowerCase());
    });
    if (foundHype.length > 0) {
      issues.push({
        id: 'person_hype_words_detected',
        ruleId: 'person_identity_biodata_check',
        category: 'translation_parity',
        severity: 'warning',
        message: `Empty praise or hype terms detected (${foundHype.join(', ')}). Let verified facts speak for themselves.`,
        field: 'personalityDetail',
        canAutoFix: false,
        suggestedFix: 'Replace exaggerated adjectives with concrete, neutral facts.'
      });
    }

    // Soft warning for 'মহান' (allowed in phrases like 'মহান আল্লাহ' or 'মহান আলেকজান্ডার')
    const foundSoftHype = SOFT_HYPE_WARNING_WORDS.filter((w) => cleanBnForHype.includes(w));
    if (foundSoftHype.length > 0) {
      issues.push({
        id: 'person_soft_hype_warning',
        ruleId: 'person_identity_biodata_check',
        category: 'translation_parity',
        severity: 'warning',
        message: `'${foundSoftHype.join("', '")}' শব্দটি পাওয়া গেছে—'মহান আল্লাহ' বা 'মহান আলেকজান্ডার'-এর মতো স্বাভাবিক ব্যবহার হলে ঠিক আছে, ফাঁপা প্রশংসা হলে বদলে দিন।`,
        field: 'personalityDetail',
        language: 'bn',
        canAutoFix: false
      });
    }

    // 5c. Soft Bengali word-count check (Rule 7: min 350 warning, never pad)
    const bnWordCount = bnPool.trim().split(/\s+/).filter(Boolean).length;
    if (bnWordCount > 0 && bnWordCount < 350) {
      issues.push({
        id: 'person_bn_word_count_short',
        ruleId: 'person_identity_biodata_check',
        category: 'completeness',
        severity: 'warning',
        message: 'লেখা ছোট হতে পারে, কিন্তু তথ্য সত্যিই কম কি না দেখে নিন। শব্দ ভরার জন্য কিছু যোগ করবেন না।',
        field: 'personalityDetail',
        language: 'bn',
        canAutoFix: false,
        suggestedFix: 'Expand only with verified, non-repeating facts and story context.'
      });
    }

    // 5d. Complex / bookish Bengali vocabulary check
    const foundComplex = BN_COMPLEX_TO_SIMPLE_MAP.filter(({ complex }) => bnPool.includes(complex)).map(
      (x) => x.complex
    );
    if (foundComplex.length > 0) {
      issues.push({
        id: 'person_complex_bn_vocabulary',
        ruleId: 'person_identity_biodata_check',
        category: 'translation_parity',
        severity: 'warning',
        message: `Overly complex or bookish Bengali terms detected (${foundComplex.join(', ')}). Simple, reader-friendly language is recommended.`,
        field: 'personalityDetail',
        language: 'bn',
        canAutoFix: true,
        suggestedFix: 'Replace heavy literary jargon with natural, easy-to-understand Bengali phrases.'
      });
    }

    // 5e. English words inside parentheses in Bengali text
    const bnBrackets = bnPool.match(/\([A-Za-z][A-Za-z0-9\s.,'’&/-]*\)/g) || [];
    if (bnBrackets.length > 0) {
      const uniqueBrackets = [...new Set(bnBrackets)];
      issues.push({
        id: 'person_bn_english_brackets',
        ruleId: 'person_identity_biodata_check',
        category: 'translation_parity',
        severity: 'warning',
        message: `বাংলা লেখায় বন্ধনীর ভেতর ইংরেজি শব্দ পাওয়া গেছে (${uniqueBrackets.join(', ')})। সহজ বাংলা নাম বা বাংলা বানান ব্যবহার করুন।`,
        field: 'personalityDetail',
        language: 'bn',
        canAutoFix: false,
        suggestedFix: 'Write the Bengali name or transliteration directly without English parentheses.'
      });
    }

    // 5f. Dollar sign ($) check across all languages (breaks Markdown/KaTeX rendering)
    const dollarHits: string[] = [];
    const scanDollar = (obj: any, label: string) => {
      if (!obj || typeof obj !== 'object') return;
      for (const [lang, val] of Object.entries(obj)) {
        if (typeof val === 'string' && val.includes('$')) dollarHits.push(`${label}.${lang}`);
        else if (Array.isArray(val) && val.some((x) => typeof x === 'string' && x.includes('$'))) {
          dollarHits.push(`${label}.${lang}`);
        }
      }
    };
    scanDollar(detail.subtitle, 'subtitle');
    scanDollar(detail.personalityTraits, 'personalityTraits');
    scanDollar(detail.mainWork, 'mainWork');
    scanDollar(detail.achievements, 'achievements');
    scanDollar(detail.challengesAndCriticisms, 'challengesAndCriticisms');
    scanDollar(detail.legacy, 'legacy');
    if (deep) {
      scanDollar(deep.openingHook, 'openingHook');
      scanDollar(deep.whyImportant, 'whyImportant');
      scanDollar(deep.lifeStory, 'lifeStory');
      scanDollar(deep.worldview, 'worldview');
      scanDollar(deep.societalImpact, 'societalImpact');
      scanDollar(deep.relevanceToday, 'relevanceToday');
      scanDollar(deep.controversySummary, 'controversySummary');
      scanDollar(deep.signatureWorks, 'signatureWorks');
      scanDollar(deep.coreIdeas, 'coreIdeas');
      scanDollar(deep.lessonsLearned, 'lessonsLearned');
      (deep.timeline || []).forEach((t: any, idx: number) => scanDollar(t?.event, `timeline[${idx}]`));
    }
    if (dollarHits.length > 0) {
      issues.push({
        id: 'person_dollar_sign_detected',
        ruleId: 'person_identity_biodata_check',
        category: 'structure',
        severity: 'warning',
        message: `Dollar sign ($) detected in personality fields (${dollarHits.join(', ')}). Replace with words like "dollars" to prevent Markdown/KaTeX issues.`,
        field: 'personalityDetail',
        canAutoFix: false,
        suggestedFix: 'Replace "$" with the localized currency word (e.g. dollars, millions de dollars, Dollar).'
      });
    }

    // 6. Check for erroneous Book sections leaking into Person content
    const textPool = typeof item.text === 'object' ? Object.values(item.text).join(' ') : String(item.text || '');
    if (/## Book Introduction|## অধ্যায়\s*\d+|## Chapter\s*\d+/i.test(textPool)) {
      issues.push({
        id: 'person_book_section_leak',
        ruleId: 'person_identity_biodata_check',
        category: 'structure',
        severity: 'critical',
        message: 'Book summary sections (e.g. "Book Introduction" or "Chapter") found in Personality entry.',
        field: 'text',
        canAutoFix: false,
        suggestedFix: 'Remove book-specific headings from personality biographies.'
      });
    }

    return issues;
  },
  autoFix: (item: any) => {
    const changes: AutoFixChange[] = [];
    const modifiedItem = JSON.parse(JSON.stringify(item));

    // 1. Clean and deduplicate achievements array
    if (modifiedItem.personalityDetail?.achievements) {
      const achv = modifiedItem.personalityDetail.achievements;
      for (const [lang, list] of Object.entries(achv)) {
        if (Array.isArray(list)) {
          const seen = new Set<string>();
          const cleaned = list
            .map((s: string) => (typeof s === 'string' ? s.trim() : s))
            .filter((s: string) => {
              if (!s) return false;
              const norm = s.toLowerCase();
              if (seen.has(norm)) return false;
              seen.add(norm);
              return true;
            });
          if (cleaned.length !== list.length) {
            changes.push({
              field: `personalityDetail.achievements.${lang}`,
              description: 'Filtered empty or duplicate entries in achievements list',
              before: list,
              after: cleaned,
              language: lang
            });
            achv[lang] = cleaned;
          }
        }
      }
    }

    // 2. Clean lifespan formatting: e.g. "1879 - 1955" -> "1879–1955"
    if (modifiedItem.personalityDetail?.biodata?.lifespan) {
      const ls = modifiedItem.personalityDetail.biodata.lifespan;
      for (const [lang, val] of Object.entries(ls)) {
        if (typeof val === 'string' && /\d+\s*-\s*\d+/.test(val)) {
          const normalized = val.replace(/(\d+)\s*-\s*(\d+)/g, '$1–$2');
          if (normalized !== val) {
            changes.push({
              field: `personalityDetail.biodata.lifespan.${lang}`,
              description: 'Normalized lifespan dash separator to standard en-dash',
              before: val,
              after: normalized,
              language: lang
            });
            ls[lang] = normalized;
          }
        }
      }
    }

    // 3. Auto-sort timeline milestones chronologically if all entries have concrete parseable years
    const timeline = modifiedItem.personalityDetail?.deepProfile?.timeline;
    if (Array.isArray(timeline) && timeline.length > 1) {
      const parsedYears = timeline.map((t: any) => parseHistoricalYear(String(t?.year || '')));
      if (parsedYears.every((y) => y !== null)) {
        const sorted = [...timeline].sort(
          (a, b) => (parseHistoricalYear(String(a.year)) ?? 0) - (parseHistoricalYear(String(b.year)) ?? 0)
        );
        const isDifferent = sorted.some((entry, idx) => entry.year !== timeline[idx].year);
        if (isDifferent) {
          changes.push({
            field: 'personalityDetail.deepProfile.timeline',
            description: 'Sorted personality timeline milestones into chronological ascending order (BCE/CE aware)',
            before: timeline.map((t: any) => t.year),
            after: sorted.map((t: any) => t.year)
          });
          modifiedItem.personalityDetail.deepProfile.timeline = sorted;
        }
      }
    }

    // 4. Auto-simplify overly complex Bengali phrases in personality fields
    const detail = modifiedItem.personalityDetail;
    if (detail) {
      const bnStringFields = ['personalityTraits', 'mainWork', 'challengesAndCriticisms', 'legacy'] as const;
      for (const f of bnStringFields) {
        if (typeof detail[f]?.bn === 'string') {
          const { updated, replacedTerms } = replaceComplexBnTerms(detail[f].bn);
          if (replacedTerms.length > 0) {
            changes.push({
              field: `personalityDetail.${f}.bn`,
              description: `Simplified complex Bengali phrases (${replacedTerms.join(', ')})`,
              before: detail[f].bn,
              after: updated,
              language: 'bn'
            });
            detail[f].bn = updated;
          }
        }
      }

      if (detail.deepProfile) {
        const deep = detail.deepProfile;
        const deepBnStringFields = ['openingHook', 'whyImportant', 'lifeStory', 'worldview', 'societalImpact', 'relevanceToday', 'controversySummary'] as const;
        for (const df of deepBnStringFields) {
          if (typeof deep[df]?.bn === 'string') {
            const { updated, replacedTerms } = replaceComplexBnTerms(deep[df].bn);
            if (replacedTerms.length > 0) {
              changes.push({
                field: `personalityDetail.deepProfile.${df}.bn`,
                description: `Simplified complex Bengali phrases (${replacedTerms.join(', ')})`,
                before: deep[df].bn,
                after: updated,
                language: 'bn'
              });
              deep[df].bn = updated;
            }
          }
        }
      }
    }

    return { modifiedItem, changes };
  }
};
