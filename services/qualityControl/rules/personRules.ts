/**
 * Personality / Biography specific Quality Rules and Auto-Fixers
 * Focuses on identity, non-duplication with biodata, deep-knowledge completeness,
 * logical timeline order, cross-section repetition, source verification, and multilingual accuracy.
 */

import type { QualityRule, AuditIssue, AutoFixChange } from '../types';

// Dictionary of overly bookish/complex Bengali phrases and their clear, natural replacements for personalities
const BN_COMPLEX_TO_SIMPLE_MAP: Array<{ complex: string; simple: string }> = [
  { complex: 'সামন্ততান্ত্রিক শোষণ', simple: 'ধনী-প্রভাবশালীদের হাতে গরিবের বঞ্চনা' },
  { complex: 'কাব্যিক ঘোষণাপত্র', simple: 'কবিতার বই' },
  { complex: 'সৃষ্টিসম্ভার', simple: 'বিশাল ভাণ্ডার' },
  { complex: 'দুরারোগ্য স্নায়বিক ব্যাধিতে', simple: 'মস্তিষ্কের জটিল রোগে' },
  { complex: 'বাকশক্তি হারান', simple: 'কথা বলার শক্তি হারান' },
  { complex: 'অর্ধ-সাপ্তাহিক পত্রিকা', simple: 'সপ্তাহে দুইবার প্রকাশিত পত্রিকা' },
  { complex: 'বহুত্ববাদ ও সম্প্রীতি', simple: 'সব ধর্ম ও মানুষের প্রতি শ্রদ্ধা' },
  { complex: 'কর্তৃক বাজেয়াপ্ত হওয়া', simple: 'নিষিদ্ধ করা' }
];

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

export const personIdentityAndBiodataRule: QualityRule = {
  id: 'person_identity_biodata_check',
  name: 'Personality Identity, Readability, Deep Knowledge & Timeline Verification',
  description:
    'Verifies personality identity, simple and accessible vocabulary, lifespan chronology, deep-knowledge sections, timeline logical order, cross-section non-repetition, and historical source integrity.',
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

    // 2. Check biodata & lifespan chronology
    const biodata = detail.biodata || {};
    const lifespan = biodata.lifespan?.en || biodata.lifespan?.bn || '';
    let birthYear: number | null = null;
    let deathYear: number | null = null;

    if (!lifespan) {
      issues.push({
        id: 'person_missing_lifespan',
        ruleId: 'person_identity_biodata_check',
        category: 'completeness',
        severity: 'warning',
        message: 'Missing lifespan / birth-death period in biodata.',
        field: 'personalityDetail.biodata.lifespan',
        canAutoFix: false,
        suggestedFix: 'Provide verified birth and death years (or birth year - present).'
      });
    } else {
      const years = lifespan.match(/\b(\d{4})\b/g);
      if (years && years.length >= 2) {
        birthYear = parseInt(years[0], 10);
        deathYear = parseInt(years[1], 10);
        if (birthYear > deathYear && !/BCE|BC/i.test(lifespan)) {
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
      }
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

    // 4. Deep-Knowledge Layer Quality Checks (Timeline, Cross-Section Repetition, Sources)
    const deep = detail.deepProfile;
    if (deep) {
      // 4a. Check cross-section repetition (e.g. whyImportant vs worldview vs personalityTraits vs legacy)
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

      // 4b. Check Timeline logical chronological order & birth-year contradiction
      if (Array.isArray(deep.timeline) && deep.timeline.length > 1) {
        let prevYear = -Infinity;
        let outOfOrder = false;

        for (let i = 0; i < deep.timeline.length; i++) {
          const milestone = deep.timeline[i];
          const matchYear = String(milestone.year || '').match(/\b(\d{4})\b/);
          if (matchYear) {
            const yr = parseInt(matchYear[1], 10);
            if (yr < prevYear) {
              outOfOrder = true;
            }
            if (birthYear && yr < birthYear) {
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

      // 4c. Check Sources verification for deep factual claims
      if (!Array.isArray(deep.sources) || deep.sources.length === 0) {
        issues.push({
          id: 'person_missing_sources',
          ruleId: 'person_identity_biodata_check',
          category: 'factual_source',
          severity: 'info',
          message: 'Deep personality profile should include at least one verified historical or academic source.',
          field: 'personalityDetail.deepProfile.sources',
          canAutoFix: false,
          suggestedFix: 'Add reliable biography, archival, or academic source references.'
        });
      }
    }

    // 5. Check for overly complex / bookish Bengali vocabulary in personality text
    const bnPool = [
      detail.personalityTraits?.bn,
      detail.mainWork?.bn,
      detail.challengesAndCriticisms?.bn,
      detail.legacy?.bn,
      ...(detail.achievements?.bn || []),
      deep?.whyImportant?.bn,
      deep?.worldview?.bn,
      deep?.societalImpact?.bn,
      deep?.relevanceToday?.bn,
      ...(deep?.signatureWorks?.bn || []),
      ...(deep?.coreIdeas?.bn || []),
      ...(deep?.lessonsLearned?.bn || [])
    ]
      .filter(Boolean)
      .join(' ');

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

    // 3. Auto-sort timeline milestones chronologically if out of order
    const timeline = modifiedItem.personalityDetail?.deepProfile?.timeline;
    if (Array.isArray(timeline) && timeline.length > 1) {
      const extractFirstYear = (yrStr: string): number => {
        const m = String(yrStr || '').match(/\b(\d{4})\b/);
        return m ? parseInt(m[1], 10) : 9999;
      };
      const sorted = [...timeline].sort((a, b) => extractFirstYear(a.year) - extractFirstYear(b.year));
      const isDifferent = sorted.some((item, idx) => item.year !== timeline[idx].year);
      if (isDifferent) {
        changes.push({
          field: 'personalityDetail.deepProfile.timeline',
          description: 'Sorted personality timeline milestones into chronological ascending order',
          before: timeline.map((t: any) => t.year),
          after: sorted.map((t: any) => t.year)
        });
        modifiedItem.personalityDetail.deepProfile.timeline = sorted;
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
        const deepBnStringFields = ['whyImportant', 'worldview', 'societalImpact', 'relevanceToday'] as const;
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
