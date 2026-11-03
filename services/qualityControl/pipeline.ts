/**
 * Universal Quality Control Pipeline
 * Coordinates: Content → Detect Type → Apply Rules → Audit → Auto-Fix → Re-Audit → Save/Publish
 */

import { qualityRegistry } from './registry';
import { contentAuditor } from './auditor';
import { contentAutoFixer } from './autoFixer';
import type {
  AuditReport,
  BatchAuditSummary,
  ContentKind
} from './types';
import { ALL_MODULAR_BOOK_SUMMARIES } from '../bookSummaries/index';
import { MULTILINGUAL_BOOK_DETAILS } from '../multilingualBookSummaries';
import { MULTILINGUAL_PERSONALITIES } from '../multilingualOfficialData';
import { OFFICIAL_DEEP_PERSONALITY_PROFILES } from '../personalityDeepData';
import { SUBJECTS, SUBJECT_TOPICS, CREATURES } from '../learnData';

export class QualityPipeline {
  /**
   * Executes the full quality control flow on a single content item.
   * Content → Detect Type → Apply Rules → Audit → Auto-Fix → Re-Audit
   */
  public auditContent(
    item: any,
    options?: {
      autoFix?: boolean;
      allContent?: any[];
      isPublishing?: boolean;
    }
  ): AuditReport {
    const shouldAutoFix = options?.autoFix !== false;

    // 1. Initial Audit
    const initialReport = contentAuditor.audit(item, {
      allContent: options?.allContent,
      isPublishing: options?.isPublishing
    });

    // If already pristine, return passed report
    if (initialReport.issues.length === 0) {
      return {
        ...initialReport,
        status: 'passed',
        initialStatus: 'passed',
        reAuditDone: true,
        fixedItem: item
      };
    }

    // 2. If no auto-fix requested, return initial audit
    if (!shouldAutoFix) {
      return initialReport;
    }

    // 3. Attempt Auto-Fix on fixable issues
    const { modifiedItem, changes, wasModified } = contentAutoFixer.fix(
      item,
      initialReport,
      { allContent: options?.allContent }
    );

    // 4. Re-Audit on modified item
    const reAuditReport = contentAuditor.audit(modifiedItem, {
      allContent: options?.allContent,
      isPublishing: options?.isPublishing
    });

    // 5. Final Status Calculation
    let finalStatus = reAuditReport.status;
    if (wasModified && reAuditReport.issues.length === 0) {
      finalStatus = 'auto_fixed';
    } else if (wasModified && reAuditReport.issues.every((i) => i.severity === 'info')) {
      finalStatus = 'auto_fixed';
    } else if (reAuditReport.stats.critical > 0) {
      finalStatus = 'failed';
    } else if (reAuditReport.issues.length > 0) {
      finalStatus = 'needs_review';
    }

    return {
      contentId: initialReport.contentId,
      contentType: initialReport.contentType,
      contentTitle: initialReport.contentTitle,
      timestamp: new Date().toISOString(),
      status: finalStatus,
      initialStatus: initialReport.status,
      issues: reAuditReport.issues,
      autoFixApplied: wasModified,
      autoFixChanges: changes,
      reAuditDone: true,
      reviewReasons: reAuditReport.reviewReasons,
      stats: reAuditReport.stats,
      originalItem: item,
      fixedItem: wasModified ? modifiedItem : item
    };
  }

  /**
   * Pre-publish quality gate:
   * Validates content before saving to database or publishing.
   */
  public processContentForPublish(
    item: any,
    options?: { allContent?: any[]; force?: boolean }
  ): {
    allowed: boolean;
    report: AuditReport;
    finalItem: any;
  } {
    const report = this.auditContent(item, {
      autoFix: true,
      allContent: options?.allContent,
      isPublishing: true
    });

    // If critical unfixable error or failed, disallow unless admin forcefully bypassed
    const allowed = options?.force ? true : report.status !== 'failed';
    const finalItem = report.fixedItem || item;

    return {
      allowed,
      report,
      finalItem
    };
  }

  /**
   * Batch Audit all content across the application:
   * Books, Personalities, Subjects, Topics, Animals, and Custom Facts.
   */
  public async batchAuditAllContent(customFacts: any[] = []): Promise<BatchAuditSummary> {
    const allItems: any[] = [];

    // 1. Official Book Summaries
    for (const [bookId, summaryObj] of Object.entries(ALL_MODULAR_BOOK_SUMMARIES)) {
      const details = MULTILINGUAL_BOOK_DETAILS[bookId];
      allItems.push({
        id: bookId,
        contentType: 'book',
        category: 'Book Summaries',
        title: details?.originalName || { en: bookId },
        subtitle: details?.authorName || { en: 'Author' },
        text: summaryObj,
        bookDetail: details
      });
    }

    // 2. Official Great Personalities
    for (const [persId, persObj] of Object.entries(MULTILINGUAL_PERSONALITIES)) {
      allItems.push({
        id: persId,
        contentType: 'personality',
        category: 'Great Personalities',
        title: persObj.title,
        subtitle: persObj.subtitle,
        personalityDetail: {
          biodata: persObj.biodata,
          personalityTraits: persObj.personalityTraits,
          mainWork: persObj.mainWork,
          achievements: persObj.achievements,
          challengesAndCriticisms: persObj.challengesAndCriticisms,
          legacy: persObj.legacy,
          deepProfile: OFFICIAL_DEEP_PERSONALITY_PROFILES[persId]
        }
      });
    }

    // 3. Subjects
    for (const sub of SUBJECTS) {
      allItems.push({
        id: sub.id,
        contentType: 'subject',
        title: sub.title,
        icon: sub.icon,
        description: sub.description
      });
    }

    // 4. Subject Topics
    for (const top of SUBJECT_TOPICS) {
      allItems.push({
        id: top.id,
        contentType: 'topic',
        subjectId: top.subjectId,
        title: top.title,
        content: top.content,
        order: top.order
      });
    }

    // 5. Animals / Creatures
    for (const cre of CREATURES) {
      allItems.push({
        id: cre.id,
        contentType: 'animal',
        name: cre.name,
        scientificName: cre.scientificName,
        icon: cre.icon,
        animalType: cre.animalType,
        imageUrl: cre.imageUrl,
        taxonomicClass: cre.taxonomicClass,
        biodata: cre.biodata,
        interestingFacts: cre.interestingFacts
      });
    }

    // 6. Custom Facts & User-Added Content
    for (const cf of customFacts) {
      allItems.push(cf);
    }

    // Run audit across all collected content
    const reports: AuditReport[] = [];
    const byType: Record<string, { total: number; passed: number; issues: number; needsReview: number }> = {};
    const byCategory: Record<string, number> = {};

    let passedCount = 0;
    let autoFixedCount = 0;
    let needsReviewCount = 0;
    let failedCount = 0;

    for (const item of allItems) {
      const report = this.auditContent(item, {
        autoFix: true,
        allContent: allItems
      });
      reports.push(report);

      const type = report.contentType || 'topic';
      if (!byType[type]) {
        byType[type] = { total: 0, passed: 0, issues: 0, needsReview: 0 };
      }
      byType[type].total++;

      if (report.status === 'passed') {
        passedCount++;
        byType[type].passed++;
      } else if (report.status === 'auto_fixed') {
        autoFixedCount++;
        byType[type].passed++;
      } else if (report.status === 'needs_review') {
        needsReviewCount++;
        byType[type].needsReview++;
        byType[type].issues += report.issues.length;
      } else if (report.status === 'failed') {
        failedCount++;
        byType[type].issues += report.issues.length;
      }

      // Track issue categories
      for (const issue of report.issues) {
        byCategory[issue.category] = (byCategory[issue.category] || 0) + 1;
      }
    }

    return {
      totalAudited: reports.length,
      passed: passedCount,
      autoFixed: autoFixedCount,
      needsReview: needsReviewCount,
      failed: failedCount,
      byType,
      byCategory,
      reports,
      timestamp: new Date().toISOString()
    };
  }
}

export const qualityPipeline = new QualityPipeline();
