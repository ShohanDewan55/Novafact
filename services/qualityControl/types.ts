/**
 * Universal Content Quality Control & Auto-Fix System
 * Type definitions for modular schema validation, audit rules, auto-fixing, and reports.
 */

import type { TranslatedString, Language } from '../../types';

export type ContentKind =
  | 'book'
  | 'personality'
  | 'animal'
  | 'subject'
  | 'topic'
  | 'science'
  | 'history'
  | 'philosophy'
  | 'technology'
  | 'place'
  | 'concept'
  | string;

export type AuditSeverity = 'critical' | 'warning' | 'info';

export type AuditIssueCategory =
  | 'completeness'
  | 'structure'
  | 'repetition'
  | 'hallucination_placeholder'
  | 'factual_source'
  | 'grammar_encoding'
  | 'translation_parity'
  | 'english_fallback'
  | 'contradiction'
  | 'duplicate';

export type AuditStatus = 'passed' | 'auto_fixed' | 'needs_review' | 'failed';

export interface AuditIssue {
  id: string;
  ruleId: string;
  category: AuditIssueCategory;
  severity: AuditSeverity;
  message: string;
  field?: string;
  language?: Language | string;
  canAutoFix: boolean;
  suggestedFix?: string;
}

export interface AutoFixChange {
  field: string;
  description: string;
  before: any;
  after: any;
  language?: Language | string;
}

export interface AuditReport {
  contentId: string;
  contentType: ContentKind;
  contentTitle: string;
  timestamp: string;
  status: AuditStatus;
  initialStatus: AuditStatus;
  issues: AuditIssue[];
  autoFixApplied: boolean;
  autoFixChanges: AutoFixChange[];
  reAuditDone: boolean;
  reviewReasons: string[];
  stats: {
    critical: number;
    warning: number;
    info: number;
    autoFixable: number;
  };
  originalItem: any;
  fixedItem?: any;
}

export interface FieldSchema {
  name: string;
  required: boolean;
  type: 'string' | 'translated_string' | 'array' | 'object' | 'number';
  description: string;
  canonicalSections?: string[];
  minWords?: number;
  maxWords?: number;
}

export interface ContentSchema {
  contentType: ContentKind;
  displayName: {
    en: string;
    bn: string;
  };
  fields: FieldSchema[];
  requiredSections?: string[];
}

export interface QualityAuditContext {
  contentType: ContentKind;
  allContent?: any[];
  isPublishing?: boolean;
}

export interface QualityRule {
  id: string;
  name: string;
  description: string;
  category: AuditIssueCategory;
  severity: AuditSeverity;
  check: (item: any, context: QualityAuditContext) => AuditIssue[];
  autoFix?: (item: any, context: QualityAuditContext) => { modifiedItem: any; changes: AutoFixChange[] };
}

export interface ContentTypeDefinition {
  type: ContentKind;
  displayName: {
    en: string;
    bn: string;
  };
  icon: string;
  detect: (item: any) => boolean;
  schema: ContentSchema;
  rules: QualityRule[];
}

export interface BatchAuditSummary {
  totalAudited: number;
  passed: number;
  autoFixed: number;
  needsReview: number;
  failed: number;
  byType: Record<string, { total: number; passed: number; issues: number; needsReview: number }>;
  byCategory: Record<string, number>;
  reports: AuditReport[];
  timestamp: string;
}
