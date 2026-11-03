/**
 * Animal / Creature specific Quality Rules and Auto-Fixers
 * Focuses on binomial scientific name, habitat, diet, lifespan, social structure, and biological traits.
 */

import type { QualityRule, AuditIssue, AutoFixChange } from '../types';

export const animalBiologicalRules: QualityRule = {
  id: 'animal_biological_check',
  name: 'Animal Scientific & Ecological Information Check',
  description: 'Verifies scientific binomial nomenclature, habitat, diet, lifespan, and unique ecological traits.',
  category: 'factual_source',
  severity: 'critical',
  check: (item: any): AuditIssue[] => {
    const issues: AuditIssue[] = [];

    // Check name
    const hasName = item.name && (item.name.en || item.name.bn);
    if (!hasName) {
      issues.push({
        id: 'animal_missing_name',
        ruleId: 'animal_biological_check',
        category: 'completeness',
        severity: 'critical',
        message: 'Creature/Animal entry is missing name.',
        field: 'name',
        canAutoFix: false
      });
    }

    // Check scientific name format
    if (item.scientificName) {
      const parts = item.scientificName.trim().split(/\s+/);
      if (parts.length < 2) {
        issues.push({
          id: 'animal_invalid_scientific_name',
          ruleId: 'animal_biological_check',
          category: 'factual_source',
          severity: 'warning',
          message: `Scientific name "${item.scientificName}" should follow binomial nomenclature (Genus species).`,
          field: 'scientificName',
          canAutoFix: false,
          suggestedFix: 'Provide standard two-word Latin binomial name (e.g. Panthera tigris).'
        });
      } else {
        const genus = parts[0];
        const species = parts[1];
        if (genus[0] !== genus[0].toUpperCase() || species !== species.toLowerCase()) {
          issues.push({
            id: 'animal_scientific_name_casing',
            ruleId: 'animal_biological_check',
            category: 'grammar_encoding',
            severity: 'info',
            message: `Scientific name "${item.scientificName}" has non-standard capitalization. Genus should be capitalized and species lowercase.`,
            field: 'scientificName',
            canAutoFix: true,
            suggestedFix: `${genus[0].toUpperCase() + genus.slice(1).toLowerCase()} ${species.toLowerCase()}`
          });
        }
      }
    } else {
      issues.push({
        id: 'animal_missing_scientific_name',
        ruleId: 'animal_biological_check',
        category: 'completeness',
        severity: 'warning',
        message: 'Animal entry is missing scientificName (Latin binomial name).',
        field: 'scientificName',
        canAutoFix: false
      });
    }

    // Check biodata
    if (!item.biodata) {
      issues.push({
        id: 'animal_missing_biodata',
        ruleId: 'animal_biological_check',
        category: 'completeness',
        severity: 'critical',
        message: 'Animal is missing biodata (habitat, diet, lifespan, social life, special traits).',
        field: 'biodata',
        canAutoFix: false
      });
    } else {
      const bio = item.biodata;
      ['habitat', 'diet', 'lifespan'].forEach((key) => {
        const val = bio[key];
        const hasVal = val && (val.en || val.bn || typeof val === 'string');
        if (!hasVal) {
          issues.push({
            id: `animal_missing_bio_${key}`,
            ruleId: 'animal_biological_check',
            category: 'completeness',
            severity: 'warning',
            message: `Animal biodata is missing "${key}".`,
            field: `biodata.${key}`,
            canAutoFix: false
          });
        }
      });
    }

    // Check interesting facts
    if (!item.interestingFacts || !Array.isArray(item.interestingFacts) || item.interestingFacts.length === 0) {
      issues.push({
        id: 'animal_missing_facts',
        ruleId: 'animal_biological_check',
        category: 'completeness',
        severity: 'warning',
        message: 'Animal entry should have at least 1-2 interesting scientific facts.',
        field: 'interestingFacts',
        canAutoFix: false
      });
    }

    return issues;
  },
  autoFix: (item: any) => {
    const changes: AutoFixChange[] = [];
    const modifiedItem = JSON.parse(JSON.stringify(item));

    if (modifiedItem.scientificName && typeof modifiedItem.scientificName === 'string') {
      const parts = modifiedItem.scientificName.trim().split(/\s+/);
      if (parts.length >= 2) {
        const correctedGenus = parts[0][0].toUpperCase() + parts[0].slice(1).toLowerCase();
        const correctedSpecies = parts[1].toLowerCase();
        const remainder = parts.slice(2).join(' ');
        const fixed = remainder ? `${correctedGenus} ${correctedSpecies} ${remainder}` : `${correctedGenus} ${correctedSpecies}`;
        if (fixed !== modifiedItem.scientificName) {
          changes.push({
            field: 'scientificName',
            description: 'Standardized binomial nomenclature capitalization (Capitalized Genus, lowercase species)',
            before: modifiedItem.scientificName,
            after: fixed
          });
          modifiedItem.scientificName = fixed;
        }
      }
    }

    return { modifiedItem, changes };
  }
};
