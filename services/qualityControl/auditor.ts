/**
 * Content Quality Auditor
 * Evaluates any content item against its type-specific schema and registered quality rules.
 */

import { qualityRegistry } from './registry';
import type {
  AuditReport,
  AuditIssue,
  AuditStatus,
  ContentKind,
  QualityAuditContext
} from './types';

export class ContentAuditor {
  /**
   * Run comprehensive audit on a single content item
   */
  public audit(item: any, options?: { allContent?: any[]; isPublishing?: boolean }): AuditReport {
    const contentType: ContentKind = qualityRegistry.detectContentType(item);
    const typeDef = qualityRegistry.getTypeDefinition(contentType);

    const issues: AuditIssue[] = [];
    const context: QualityAuditContext = {
      contentType,
      allContent: options?.allContent,
      isPublishing: options?.isPublishing
    };

    // 1. Schema Validation
    if (typeDef?.schema) {
      for (const field of typeDef.schema.fields) {
        if (field.required) {
          const val = item[field.name];
          const isEmpty =
            val === undefined ||
            val === null ||
            (typeof val === 'string' && val.trim() === '') ||
            (typeof val === 'object' && Object.keys(val).length === 0);

          if (isEmpty) {
            issues.push({
              id: `schema_missing_${field.name}`,
              ruleId: 'schema_required_field',
              category: 'completeness',
              severity: 'critical',
              message: `Required field "${field.name}" (${field.description}) is missing or empty.`,
              field: field.name,
              canAutoFix: false,
              suggestedFix: `Provide valid ${field.description}.`
            });
          }
        }
      }
    }

    // 2. Execute all registered rules for this content type
    if (typeDef?.rules) {
      for (const rule of typeDef.rules) {
        try {
          const ruleIssues = rule.check(item, context);
          if (ruleIssues && ruleIssues.length > 0) {
            issues.push(...ruleIssues);
          }
        } catch (e: any) {
          console.error(`Error running rule ${rule.id}:`, e);
        }
      }
    }

    // 3. Duplicate content check across allContent if provided
    if (options?.allContent && options.allContent.length > 0 && item.id) {
      const itemTitle = this.extractTitle(item);
      if (itemTitle && itemTitle.length > 3) {
        const dupes = options.allContent.filter(
          (other) => other.id !== item.id && this.extractTitle(other).toLowerCase() === itemTitle.toLowerCase()
        );
        if (dupes.length > 0) {
          issues.push({
            id: `duplicate_title_${item.id}`,
            ruleId: 'duplicate_content_check',
            category: 'duplicate',
            severity: 'critical',
            message: `Duplicate title detected with existing item (ID: ${dupes[0].id}). Each content entry must have a unique subject.`,
            field: 'title',
            canAutoFix: false
          });
        }
      }
    }

    // 4. Compute Status
    let status: AuditStatus = 'passed';
    const criticalCount = issues.filter((i) => i.severity === 'critical').length;
    const warningCount = issues.filter((i) => i.severity === 'warning').length;
    const infoCount = issues.filter((i) => i.severity === 'info').length;
    const autoFixableCount = issues.filter((i) => i.canAutoFix).length;

    const reviewReasons: string[] = [];
    issues.forEach((iss) => {
      if (!iss.canAutoFix) {
        reviewReasons.push(iss.message);
      }
    });

    if (criticalCount > 0) {
      status = issues.some((i) => !i.canAutoFix && i.severity === 'critical') ? 'failed' : 'needs_review';
    } else if (warningCount > 0 || infoCount > 0) {
      status = 'needs_review';
    }

    const titleStr = this.extractTitle(item) || item.id || 'Untitled Content';

    return {
      contentId: item.id || `temp_${Date.now()}`,
      contentType,
      contentTitle: titleStr,
      timestamp: new Date().toISOString(),
      status,
      initialStatus: status,
      issues,
      autoFixApplied: false,
      autoFixChanges: [],
      reAuditDone: false,
      reviewReasons,
      stats: {
        critical: criticalCount,
        warning: warningCount,
        info: infoCount,
        autoFixable: autoFixableCount
      },
      originalItem: item
    };
  }

  private extractTitle(item: any): string {
    if (!item) return '';
    if (typeof item.title === 'string') return item.title;
    if (item.title && typeof item.title === 'object') {
      return item.title.en || item.title.bn || Object.values(item.title)[0] || '';
    }
    if (item.name && typeof item.name === 'object') {
      return item.name.en || item.name.bn || Object.values(item.name)[0] || '';
    }
    if (typeof item.name === 'string') return item.name;
    if (item.originalName && typeof item.originalName === 'object') {
      return item.originalName.en || item.originalName.bn || '';
    }
    return '';
  }
}

export const contentAuditor = new ContentAuditor();
