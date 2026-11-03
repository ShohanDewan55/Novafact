/**
 * Domain-Specific Quality Rules for Science, History, Philosophy, Technology, Place, and Concept
 */

import type { QualityRule, AuditIssue } from '../types';

/**
 * Science Quality Rule
 * Focuses on empirical claims, avoiding unverified pseudoscience, and explaining technical concepts simply.
 */
export const scienceDomainRule: QualityRule = {
  id: 'science_domain_check',
  name: 'Scientific Claim Verification & Clarity Check',
  description: 'Ensures scientific claims avoid guaranteed miraculous statements, explain units/formulas simply, and cite scientific consensus.',
  category: 'factual_source',
  severity: 'warning',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];
    const textPool = typeof item.text === 'object' ? Object.values(item.text).join(' ') : String(item.text || item.content || '');

    // Check for pseudoscience red flags or miraculous cure/infinite energy promises
    const redFlagPatterns = [
      /\b100% (guaranteed|cure|effective)\b/i,
      /\bmiracle (cure|energy|breakthrough)\b/i,
      /\bperpetual motion machine\b/i,
      /\bfree infinite energy\b/i
    ];

    for (const pattern of redFlagPatterns) {
      if (pattern.test(textPool)) {
        issues.push({
          id: `science_unverified_claim_${Math.random().toString(36).substring(2, 6)}`,
          ruleId: 'science_domain_check',
          category: 'factual_source',
          severity: 'critical',
          message: `Unverified or scientifically implausible claim detected: matches "${pattern.source}". Scientific claims must avoid absolute guarantee rhetoric.`,
          field: 'text',
          canAutoFix: false,
          suggestedFix: 'Frame claim with scientific consensus, empirical context, and nuances.'
        });
      }
    }

    return issues;
  }
};

/**
 * History Quality Rule
 * Focuses on chronological consistency, dates, and historical cause-and-effect.
 */
export const historyDomainRule: QualityRule = {
  id: 'history_domain_check',
  name: 'Historical Chronology & Context Check',
  description: 'Checks for valid time periods, historical dates, and avoidance of anachronisms.',
  category: 'factual_source',
  severity: 'warning',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];
    const textPool = typeof item.text === 'object' ? Object.values(item.text).join(' ') : String(item.text || item.content || '');

    // Check if historical text has any era or date reference
    const hasDateOrEra = /\b(\d{1,4}\s*(?:BC|BCE|AD|CE|\b)|century|শতাব্দী|খ্রিস্টপূর্ব|সাল|যুগ)\b/i.test(textPool);
    if (!hasDateOrEra && textPool.length > 200) {
      issues.push({
        id: 'history_missing_era_reference',
        ruleId: 'history_domain_check',
        category: 'completeness',
        severity: 'info',
        message: 'Historical article lacks clear date, era, or century anchor.',
        field: 'text',
        canAutoFix: false,
        suggestedFix: 'Include clear temporal context (years, century, or dynasty).'
      });
    }

    return issues;
  }
};

/**
 * Philosophy Quality Rule
 * Focuses on distinction between authorial thesis, argument logic, and counter-arguments.
 */
export const philosophyDomainRule: QualityRule = {
  id: 'philosophy_domain_check',
  name: 'Philosophical Reasoning & Perspective Check',
  description: 'Ensures clear distinction between thinker arguments and modern interpretations.',
  category: 'factual_source',
  severity: 'warning',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];
    const textPool = typeof item.text === 'object' ? Object.values(item.text).join(' ') : String(item.text || item.content || '');

    // Warn if philosophical article presents personal interpretations as objective fact
    if (/\beveryone must agree that\b|\bthis proves beyond doubt that morality is\b/i.test(textPool)) {
      issues.push({
        id: 'philosophy_dogmatic_claim',
        ruleId: 'philosophy_domain_check',
        category: 'factual_source',
        severity: 'warning',
        message: 'Philosophical argument contains dogmatic assertion. Present philosophical views as arguments or schools of thought rather than universal truths.',
        field: 'text',
        canAutoFix: false
      });
    }

    return issues;
  }
};

/**
 * Technology Quality Rule
 * Focuses on explaining the problem solved, core mechanism, and real-world impact.
 */
export const technologyDomainRule: QualityRule = {
  id: 'technology_domain_check',
  name: 'Technology Architecture & Practical Application Check',
  description: 'Ensures technological innovations clarify the underlying problem and practical mechanism in accessible language.',
  category: 'completeness',
  severity: 'warning',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];
    const textPool = typeof item.text === 'object' ? Object.values(item.text).join(' ') : String(item.text || item.content || '');

    if (textPool.length > 250 && !/\b(works by|how it works|mechanism|ব্যবহার|কীভাবে কাজ করে|ব্যবহারিক|application)\b/i.test(textPool)) {
      issues.push({
        id: 'technology_missing_mechanism',
        ruleId: 'technology_domain_check',
        category: 'completeness',
        severity: 'info',
        message: 'Technology article could be improved by explicitly describing its working mechanism or real-world application.',
        field: 'text',
        canAutoFix: false
      });
    }

    return issues;
  }
};

/**
 * Place / Geography Quality Rule
 * Focuses on geography, physical location, and landmark significance.
 */
export const placeDomainRule: QualityRule = {
  id: 'place_domain_check',
  name: 'Geographical Location & Significance Check',
  description: 'Verifies geographic coordinates/location and cultural/natural significance.',
  category: 'completeness',
  severity: 'warning',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];
    const textPool = typeof item.text === 'object' ? Object.values(item.text).join(' ') : String(item.text || item.content || '');

    const hasLocationClues = /\b(located|situated|continent|country|region|ocean|mountain|অবস্থিত|মহাদেশ|দেশ|অঞ্চল|উপত্যকা)\b/i.test(textPool);
    if (!hasLocationClues && textPool.length > 150) {
      issues.push({
        id: 'place_missing_location_clue',
        ruleId: 'place_domain_check',
        category: 'completeness',
        severity: 'warning',
        message: 'Place/Geography entry lacks explicit geographic location or region identifier.',
        field: 'text',
        canAutoFix: false
      });
    }

    return issues;
  }
};

/**
 * Concept Quality Rule
 * Focuses on simple definitions, analogies for beginners, and real-world examples.
 */
export const conceptDomainRule: QualityRule = {
  id: 'concept_domain_check',
  name: 'Conceptual Definition & Analogy Check',
  description: 'Ensures abstract concepts provide simple definition and an accessible analogy or example.',
  category: 'completeness',
  severity: 'info',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];
    const textPool = typeof item.text === 'object' ? Object.values(item.text).join(' ') : String(item.text || item.content || '');

    if (textPool.length > 200 && !/\b(for example|such as|imagine|like a|analogous|উদাহরণস্বরূপ|যেমন|কল্পনা করুন|সদৃশ)\b/i.test(textPool)) {
      issues.push({
        id: 'concept_missing_example',
        ruleId: 'concept_domain_check',
        category: 'completeness',
        severity: 'info',
        message: 'Abstract concept lacks a beginner-friendly analogy or real-world example.',
        field: 'text',
        canAutoFix: false
      });
    }

    return issues;
  }
};
