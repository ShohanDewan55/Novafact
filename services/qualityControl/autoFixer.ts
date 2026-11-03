/**
 * Content Quality Auto-Fixer
 * Applies safe, deterministic fixes without hallucinating or altering unverified factual claims.
 */

import { qualityRegistry } from './registry';
import type {
  AuditReport,
  AutoFixChange,
  QualityAuditContext
} from './types';

export class ContentAutoFixer {
  /**
   * Run auto-fixers for all fixable rules registered for the content type.
   */
  public fix(
    item: any,
    initialReport: AuditReport,
    options?: { allContent?: any[] }
  ): {
    modifiedItem: any;
    changes: AutoFixChange[];
    wasModified: boolean;
  } {
    const contentType = initialReport.contentType;
    const typeDef = qualityRegistry.getTypeDefinition(contentType);

    let currentItem = JSON.parse(JSON.stringify(item));
    const allChanges: AutoFixChange[] = [];

    const context: QualityAuditContext = {
      contentType,
      allContent: options?.allContent
    };

    if (typeDef?.rules) {
      for (const rule of typeDef.rules) {
        if (typeof rule.autoFix === 'function') {
          try {
            const { modifiedItem: updatedItem, changes } = rule.autoFix(currentItem, context);
            if (changes && changes.length > 0) {
              allChanges.push(...changes);
              currentItem = updatedItem;
            }
          } catch (e: any) {
            console.error(`Error executing autoFix for rule ${rule.id}:`, e);
          }
        }
      }
    }

    return {
      modifiedItem: currentItem,
      changes: allChanges,
      wasModified: allChanges.length > 0
    };
  }
}

export const contentAutoFixer = new ContentAutoFixer();
