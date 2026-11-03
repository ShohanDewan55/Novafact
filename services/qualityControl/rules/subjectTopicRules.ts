/**
 * Subject and SubjectTopic specific Quality Rules and Auto-Fixers
 * Ensures pedagogical clarity, beginner-friendly explanations, and curriculum coherence.
 */

import type { QualityRule, AuditIssue, AutoFixChange } from '../types';

export const subjectQualityRule: QualityRule = {
  id: 'subject_quality_check',
  name: 'Subject Educational Completeness Check',
  description: 'Verifies educational subject title, iconography, and foundational description.',
  category: 'completeness',
  severity: 'critical',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];

    // Check title
    if (!item.title || (!item.title.en && !item.title.bn)) {
      issues.push({
        id: 'subject_missing_title',
        ruleId: 'subject_quality_check',
        category: 'completeness',
        severity: 'critical',
        message: 'Subject is missing title in English or Bengali.',
        field: 'title',
        canAutoFix: false
      });
    }

    // Check icon
    if (!item.icon || typeof item.icon !== 'string' || item.icon.trim() === '') {
      issues.push({
        id: 'subject_missing_icon',
        ruleId: 'subject_quality_check',
        category: 'completeness',
        severity: 'warning',
        message: 'Subject is missing visual icon/emoji.',
        field: 'icon',
        canAutoFix: false
      });
    }

    // Check description
    if (!item.description || (!item.description.en && !item.description.bn)) {
      issues.push({
        id: 'subject_missing_desc',
        ruleId: 'subject_quality_check',
        category: 'completeness',
        severity: 'critical',
        message: 'Subject is missing foundational overview description.',
        field: 'description',
        canAutoFix: false
      });
    }

    return issues;
  },
  autoFix: (item: any) => {
    const changes: AutoFixChange[] = [];
    const modifiedItem = JSON.parse(JSON.stringify(item));

    if (modifiedItem.icon && typeof modifiedItem.icon === 'string') {
      const trimmed = modifiedItem.icon.trim();
      if (trimmed !== modifiedItem.icon) {
        changes.push({
          field: 'icon',
          description: 'Trimmed whitespace from subject icon',
          before: modifiedItem.icon,
          after: trimmed
        });
        modifiedItem.icon = trimmed;
      }
    }

    return { modifiedItem, changes };
  }
};

export const topicQualityRule: QualityRule = {
  id: 'topic_quality_check',
  name: 'Topic Pedagogical Depth & Coherence Check',
  description: 'Verifies topic content clarity, subject hierarchy connection, and order sequence.',
  category: 'completeness',
  severity: 'critical',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];

    // Check subjectId association
    if (!item.subjectId) {
      issues.push({
        id: 'topic_missing_subject_ref',
        ruleId: 'topic_quality_check',
        category: 'factual_source',
        severity: 'warning',
        message: 'Topic is not linked to a parent subjectId.',
        field: 'subjectId',
        canAutoFix: false
      });
    }

    // Check title
    if (!item.title || (!item.title.en && !item.title.bn)) {
      issues.push({
        id: 'topic_missing_title',
        ruleId: 'topic_quality_check',
        category: 'completeness',
        severity: 'critical',
        message: 'Topic is missing title.',
        field: 'title',
        canAutoFix: false
      });
    }

    // Check content
    const content = item.content || item.text;
    if (!content || (!content.en && !content.bn && typeof content !== 'string')) {
      issues.push({
        id: 'topic_missing_content',
        ruleId: 'topic_quality_check',
        category: 'completeness',
        severity: 'critical',
        message: 'Topic has no content explanation.',
        field: 'content',
        canAutoFix: false
      });
    } else {
      const enText = typeof content === 'object' ? content.en : String(content);
      if (enText && enText.length < 80) {
        issues.push({
          id: 'topic_content_too_brief',
          ruleId: 'topic_quality_check',
          category: 'completeness',
          severity: 'warning',
          message: 'Topic explanation is very brief (< 80 characters). Expand for pedagogical value.',
          field: 'content',
          canAutoFix: false
        });
      }
    }

    return issues;
  }
};
