/**
 * Universal Content Type Registry & Schema Manager
 * Supports dynamic addition of new content types without altering core pipeline code.
 */

import type {
  ContentTypeDefinition,
  ContentKind,
  ContentSchema,
  QualityRule
} from './types';
import {
  placeholderAndHallucinationRule,
  formattingAndEncodingRule,
  repetitionAndRedundancyRule,
  multilingualParityAndFallbackRule
} from './rules/commonRules';
import { bookStructureRule, bookMetadataAndPurchaseRule, bookEditorialReadabilityRule } from './rules/bookRules';
import { personIdentityAndBiodataRule } from './rules/personRules';
import { animalBiologicalRules } from './rules/animalRules';
import { subjectQualityRule, topicQualityRule } from './rules/subjectTopicRules';
import {
  scienceDomainRule,
  historyDomainRule,
  philosophyDomainRule,
  technologyDomainRule,
  placeDomainRule,
  conceptDomainRule
} from './rules/domainRules';

class QualityRegistry {
  private typeDefinitions = new Map<string, ContentTypeDefinition>();

  constructor() {
    this.registerBuiltInTypes();
  }

  /**
   * Register a new Content Type definition.
   * Can be called anytime to add new content types (e.g., Medicine, Economy, Mythology, Art).
   */
  public registerContentType(def: ContentTypeDefinition): void {
    // Ensure every content type has the universal common rules
    const commonRules: QualityRule[] = [
      placeholderAndHallucinationRule,
      formattingAndEncodingRule,
      repetitionAndRedundancyRule,
      multilingualParityAndFallbackRule
    ];

    const ruleIds = new Set(def.rules.map((r) => r.id));
    const mergedRules = [...def.rules];

    for (const rule of commonRules) {
      if (!ruleIds.has(rule.id)) {
        mergedRules.push(rule);
        ruleIds.add(rule.id);
      }
    }

    this.typeDefinitions.set(def.type.toLowerCase(), {
      ...def,
      rules: mergedRules
    });
  }

  /**
   * Retrieve definition for a specific content type
   */
  public getTypeDefinition(type: ContentKind): ContentTypeDefinition | undefined {
    return this.typeDefinitions.get(type.toLowerCase());
  }

  /**
   * List all registered content types
   */
  public getAllRegisteredTypes(): ContentTypeDefinition[] {
    return Array.from(this.typeDefinitions.values());
  }

  /**
   * Detect content type of an arbitrary content item using schemas and heuristics
   */
  public detectContentType(item: any): ContentKind {
    if (!item) return 'topic';

    // 1. Explicit type field if present
    if (item.contentType && typeof item.contentType === 'string') {
      const explicit = item.contentType.toLowerCase();
      if (this.typeDefinitions.has(explicit)) return explicit;
    }

    // 2. Custom detector functions on registered types
    for (const def of this.typeDefinitions.values()) {
      try {
        if (def.detect(item)) {
          return def.type;
        }
      } catch (e) {
        // Ignore detector evaluation error and proceed
      }
    }

    // 3. Fallback to topic
    return 'topic';
  }

  private registerBuiltInTypes() {
    // 1. Book Summary
    this.registerContentType({
      type: 'book',
      displayName: {
        en: 'Book Summary',
        bn: 'বইয়ের সারসংক্ষেপ'
      },
      icon: '📚',
      detect: (item: any) =>
        Boolean(
          item.bookDetail ||
          item.category === 'Book Summaries' ||
          item.category === 'বইয়ের সারসংক্ষেপ' ||
          (typeof item.text === 'object' &&
            item.text.en &&
            /## Book Introduction|## Main Idea/i.test(item.text.en))
        ),
      schema: {
        contentType: 'book',
        displayName: { en: 'Book Summary', bn: 'বইয়ের সারসংক্ষেপ' },
        fields: [
          { name: 'title', required: true, type: 'translated_string', description: 'Book Title' },
          { name: 'subtitle', required: true, type: 'translated_string', description: 'Author Name' },
          {
            name: 'text',
            required: true,
            type: 'translated_string',
            description: '6-part structured summary text',
            canonicalSections: [
              'Book Introduction',
              'Main Idea',
              'Major Concepts and Arguments',
              'Important Lessons',
              'Brief Practical Application',
              'Final Takeaway'
            ],
            minWords: 400
          }
        ]
      },
      rules: [bookStructureRule, bookMetadataAndPurchaseRule, bookEditorialReadabilityRule]
    });

    // 2. Personality / Biography
    this.registerContentType({
      type: 'personality',
      displayName: {
        en: 'Great Personality',
        bn: 'মহৎ ব্যক্তিত্ব'
      },
      icon: '👤',
      detect: (item: any) =>
        Boolean(
          item.personalityDetail ||
          item.category === 'Great Personalities' ||
          item.category === 'মহৎ ব্যক্তিত্ব'
        ),
      schema: {
        contentType: 'personality',
        displayName: { en: 'Great Personality', bn: 'মহৎ ব্যক্তিত্ব' },
        fields: [
          { name: 'title', required: true, type: 'translated_string', description: 'Person Name' },
          { name: 'personalityDetail', required: true, type: 'object', description: 'Biodata & Achievements' }
        ]
      },
      rules: [personIdentityAndBiodataRule]
    });

    // 3. Animal / Creature
    this.registerContentType({
      type: 'animal',
      displayName: {
        en: 'Animal & Wildlife',
        bn: 'প্রাণী ও বন্যপ্রাণী'
      },
      icon: '🐾',
      detect: (item: any) =>
        Boolean(
          item.scientificName ||
          item.animalType ||
          (item.biodata && (item.biodata.diet || item.biodata.habitat))
        ),
      schema: {
        contentType: 'animal',
        displayName: { en: 'Animal & Wildlife', bn: 'প্রাণী ও বন্যপ্রাণী' },
        fields: [
          { name: 'name', required: true, type: 'translated_string', description: 'Common Name' },
          { name: 'scientificName', required: true, type: 'string', description: 'Binomial Latin Name' },
          { name: 'biodata', required: true, type: 'object', description: 'Habitat, Diet, Traits' }
        ]
      },
      rules: [animalBiologicalRules]
    });

    // 4. Subject
    this.registerContentType({
      type: 'subject',
      displayName: {
        en: 'Educational Subject',
        bn: 'শিক্ষামূলক বিষয়'
      },
      icon: '🎓',
      detect: (item: any) =>
        Boolean(item.id && item.icon && item.description && !item.subjectId && !item.personalityDetail),
      schema: {
        contentType: 'subject',
        displayName: { en: 'Educational Subject', bn: 'শিক্ষামূলক বিষয়' },
        fields: [
          { name: 'title', required: true, type: 'translated_string', description: 'Subject Title' },
          { name: 'icon', required: true, type: 'string', description: 'Subject Icon/Emoji' },
          { name: 'description', required: true, type: 'translated_string', description: 'Subject Overview' }
        ]
      },
      rules: [subjectQualityRule]
    });

    // 5. Science
    this.registerContentType({
      type: 'science',
      displayName: {
        en: 'Science & Cosmos',
        bn: 'বিজ্ঞান ও মহাকাশ'
      },
      icon: '🔬',
      detect: (item: any) =>
        Boolean(
          item.category &&
          /(science|physics|chemistry|biology|astronomy|cosmos|বিজ্ঞান|পদার্থ|রসায়ন|জীববিজ্ঞান)/i.test(
            item.category
          )
        ),
      schema: {
        contentType: 'science',
        displayName: { en: 'Science & Cosmos', bn: 'বিজ্ঞান ও মহাকাশ' },
        fields: [
          { name: 'title', required: true, type: 'translated_string', description: 'Scientific Phenomenon' },
          { name: 'text', required: true, type: 'translated_string', description: 'Empirical Explanation' }
        ]
      },
      rules: [scienceDomainRule]
    });

    // 6. History
    this.registerContentType({
      type: 'history',
      displayName: {
        en: 'World History',
        bn: 'ইতিহাস'
      },
      icon: '🏛️',
      detect: (item: any) =>
        Boolean(item.category && /(history|ancient|civilization|war|dynasty|ইতিহাস)/i.test(item.category)),
      schema: {
        contentType: 'history',
        displayName: { en: 'World History', bn: 'ইতিহাস' },
        fields: [
          { name: 'title', required: true, type: 'translated_string', description: 'Historical Event/Era' },
          { name: 'text', required: true, type: 'translated_string', description: 'Chronological Narrative' }
        ]
      },
      rules: [historyDomainRule]
    });

    // 7. Philosophy
    this.registerContentType({
      type: 'philosophy',
      displayName: {
        en: 'Philosophy & Ethics',
        bn: 'দর্শন ও নীতিশাস্ত্র'
      },
      icon: '💡',
      detect: (item: any) =>
        Boolean(item.category && /(philosophy|ethics|morality|existential|দর্শন|নীতিশাস্ত্র)/i.test(item.category)),
      schema: {
        contentType: 'philosophy',
        displayName: { en: 'Philosophy & Ethics', bn: 'দর্শন ও নীতিশাস্ত্র' },
        fields: [
          { name: 'title', required: true, type: 'translated_string', description: 'Philosophical Idea' },
          { name: 'text', required: true, type: 'translated_string', description: 'Thesis and Arguments' }
        ]
      },
      rules: [philosophyDomainRule]
    });

    // 8. Technology
    this.registerContentType({
      type: 'technology',
      displayName: {
        en: 'Technology & Computing',
        bn: 'প্রযুক্তি ও কম্পিউটার'
      },
      icon: '💻',
      detect: (item: any) =>
        Boolean(
          item.category &&
          /(tech|technology|software|computing|internet|ai|robotics|প্রযুক্তি|কম্পিউটার)/i.test(
            item.category
          )
        ),
      schema: {
        contentType: 'technology',
        displayName: { en: 'Technology & Computing', bn: 'প্রযুক্তি ও কম্পিউটার' },
        fields: [
          { name: 'title', required: true, type: 'translated_string', description: 'Tech Concept/Innovation' },
          { name: 'text', required: true, type: 'translated_string', description: 'Mechanism and Impact' }
        ]
      },
      rules: [technologyDomainRule]
    });

    // 9. Place / Geography
    this.registerContentType({
      type: 'place',
      displayName: {
        en: 'Geography & Places',
        bn: 'ভূগোল ও স্থান'
      },
      icon: '🌍',
      detect: (item: any) =>
        Boolean(item.category && /(geography|place|landmarks|countries|ভূগোল|স্থান)/i.test(item.category)),
      schema: {
        contentType: 'place',
        displayName: { en: 'Geography & Places', bn: 'ভূগোল ও স্থান' },
        fields: [
          { name: 'title', required: true, type: 'translated_string', description: 'Location Name' },
          { name: 'text', required: true, type: 'translated_string', description: 'Geographical Features' }
        ]
      },
      rules: [placeDomainRule]
    });

    // 10. Concept
    this.registerContentType({
      type: 'concept',
      displayName: {
        en: 'General Concept',
        bn: 'সাধারণ ধারণা'
      },
      icon: '🧠',
      detect: (item: any) =>
        Boolean(item.category && /(concept|theory|principle|আইডিয়া|ধারণা)/i.test(item.category)),
      schema: {
        contentType: 'concept',
        displayName: { en: 'General Concept', bn: 'সাধারণ ধারণা' },
        fields: [
          { name: 'title', required: true, type: 'translated_string', description: 'Concept Title' },
          { name: 'text', required: true, type: 'translated_string', description: 'Definition & Analogy' }
        ]
      },
      rules: [conceptDomainRule]
    });

    // 11. General Topic
    this.registerContentType({
      type: 'topic',
      displayName: {
        en: 'General Topic & Fact',
        bn: 'বিষয় ও ফ্যাক্ট'
      },
      icon: '📄',
      detect: (item: any) => Boolean(item.subjectId || item.content || item.text || item.title),
      schema: {
        contentType: 'topic',
        displayName: { en: 'General Topic & Fact', bn: 'বিষয় ও ফ্যাক্ট' },
        fields: [
          { name: 'title', required: true, type: 'translated_string', description: 'Topic Title' },
          { name: 'content', required: false, type: 'translated_string', description: 'Topic Content' }
        ]
      },
      rules: [topicQualityRule]
    });
  }
}

export const qualityRegistry = new QualityRegistry();
