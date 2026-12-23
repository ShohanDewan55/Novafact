import type {
  Language,
  Subject,
  SubjectTopic,
  TopicContentSectionItem,
  TranslatedString,
} from '../types';

export const getTranslatedText = (
  textObj?: TranslatedString | string,
  currentLang: Language = 'bn'
): string => {
  if (!textObj) return '';
  if (typeof textObj === 'string') return textObj.trim();
  return (
    textObj[currentLang] ||
    textObj.bn ||
    textObj.en ||
    Object.values(textObj).find((v): v is string => typeof v === 'string' && v.trim().length > 0) ||
    ''
  ).trim();
};

export const formatTopicNumber = (num: number | string, lang: Language): string => {
  const raw = typeof num === 'number' ? String(num).padStart(2, '0') : String(num);
  if (lang === 'bn') {
    const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return raw.replace(/\d/g, (d) => bnDigits[parseInt(d, 10)]);
  }
  return raw;
};

export const formatSimpleNumber = (num: number | string, lang: Language): string => {
  const raw = String(num);
  if (lang === 'bn') {
    const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return raw.replace(/\d/g, (d) => bnDigits[parseInt(d, 10)]);
  }
  return raw;
};

export interface NormalizedTopicSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets: string[];
  highlight?: string;
}

export interface NormalizedRelatedConcept {
  id: string;
  title: string;
  summary?: string;
  topicId?: string;
  topicOrderLabel?: string;
}

export interface NormalizedExpandableItem {
  id: string;
  title: string;
  paragraphs: string[];
  bullets: string[];
}

export interface NormalizedSourceItem {
  title: string;
  publicationOrAuthor?: string;
  url?: string;
  year?: string;
}

export interface NormalizedUniversalTopicCardData {
  id: string;
  subjectId: string;
  subjectName: string;
  subjectCategoryLabel?: string;
  levelInfo?: {
    numberLabel: string;
    name: string;
    description?: string;
  };
  topicNumberLabel: string;
  rawOrder: number;
  title: string;
  subtitle?: string;
  image?: {
    url?: string;
    alt: string;
    caption?: string;
  };
  mainExplanationParagraphs: string[];
  conceptSections: NormalizedTopicSection[];
  importantInfo?: NormalizedTopicSection;
  relatedConcepts: NormalizedRelatedConcept[];
  expandableSections: NormalizedExpandableItem[];
  sources: NormalizedSourceItem[];
}

const normalizeParagraphArray = (
  input: TranslatedString | TranslatedString[] | undefined,
  lang: Language
): string[] => {
  if (!input) return [];
  if (Array.isArray(input)) {
    return input
      .map((item) => getTranslatedText(item, lang))
      .flatMap((text) => text.split(/\n\s*\n/))
      .map((p) => p.trim())
      .filter((p) => p.length > 0);
  }
  const single = getTranslatedText(input, lang);
  if (!single) return [];
  return single
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
};

const normalizeSectionBlock = (
  id: string,
  defaultHeading: { bn: string; en: string },
  rawBlock: TopicContentSectionItem | TranslatedString | TranslatedString[] | undefined,
  lang: Language
): NormalizedTopicSection | null => {
  if (!rawBlock) return null;

  if (Array.isArray(rawBlock)) {
    const paragraphs = normalizeParagraphArray(rawBlock, lang);
    if (paragraphs.length === 0) return null;
    return {
      id,
      heading: lang === 'bn' ? defaultHeading.bn : defaultHeading.en,
      paragraphs,
      bullets: [],
    };
  }

  if (typeof rawBlock === 'object' && ('body' in rawBlock || 'bullets' in rawBlock || 'heading' in rawBlock)) {
    const item = rawBlock as TopicContentSectionItem;
    const heading =
      getTranslatedText(item.heading, lang) ||
      (lang === 'bn' ? defaultHeading.bn : defaultHeading.en);
    const paragraphs = normalizeParagraphArray(item.body, lang);
    const bullets = (item.bullets || [])
      .map((b) => getTranslatedText(b, lang))
      .filter((b) => b.length > 0);
    const highlight = getTranslatedText(item.highlight, lang) || undefined;

    if (paragraphs.length === 0 && bullets.length === 0 && !highlight) {
      return null;
    }

    return {
      id: item.id || id,
      heading,
      paragraphs,
      bullets,
      highlight,
    };
  }

  const paragraphs = normalizeParagraphArray(rawBlock as TranslatedString, lang);
  if (paragraphs.length === 0) return null;

  return {
    id,
    heading: lang === 'bn' ? defaultHeading.bn : defaultHeading.en,
    paragraphs,
    bullets: [],
  };
};

/**
 * Extracts a concise first-sentence preview from an existing topic's content
 * without altering or inventing any content.
 */
const extractFirstSentencePreview = (fullText: string): string => {
  const firstParagraph = fullText.split(/\n\s*\n/)[0]?.trim() || '';
  if (!firstParagraph) return '';
  // Match up to the first Bengali dari (।), question mark (?), exclamation (!), or English period (.)
  const sentenceMatch = firstParagraph.match(/^[^।?!.]+[।?!.]/);
  if (sentenceMatch && sentenceMatch[0].trim().length >= 20) {
    return sentenceMatch[0].trim();
  }
  return firstParagraph.length > 140 ? `${firstParagraph.slice(0, 140).trim()}…` : firstParagraph;
};

/**
 * Curated pedagogical relationship map for existing Physics topics so Related Concepts
 * reflect genuine conceptual connections (Part 2.4 & Part 5.G).
 */
const PHYSICS_RELATED_MAP: Record<string, string[]> = {
  'physics-what-is-physics': ['physics-what-is-motion', 'physics-what-is-force', 'physics-what-is-energy'],
  'physics-what-is-motion': ['physics-what-is-force', 'physics-what-is-energy', 'physics-what-is-physics'],
  'physics-what-is-force': ['physics-what-is-motion', 'physics-what-is-energy', 'physics-what-is-physics'],
  'physics-what-is-energy': ['physics-what-is-force', 'physics-what-is-light', 'physics-what-is-motion'],
  'physics-what-is-light': ['physics-what-is-energy', 'physics-what-is-physics', 'physics-what-is-motion'],
};

const ADAPTER_LABELS: Record<Language, {
  levelPrefix: string;
  topicPrefix: string;
  coreFoundations: string;
  observations: string;
  realWorldExamples: string;
  howDoesItWork: string;
  measurements: string;
  keyTakeaway: string;
  exploreFurther: string;
  moreExamples: string;
  interestingFacts: string;
}> = {
  en: {
    levelPrefix: 'Level',
    topicPrefix: 'Topic',
    coreFoundations: 'Core Foundations',
    observations: 'How Can We Observe It?',
    realWorldExamples: 'Where Do We See It in Real Life?',
    howDoesItWork: 'How Does It Work?',
    measurements: 'How Is It Measured & Compared?',
    keyTakeaway: 'Key Takeaway',
    exploreFurther: 'Explore Further',
    moreExamples: 'More Everyday Examples',
    interestingFacts: 'Interesting Facts',
  },
  bn: {
    levelPrefix: 'স্তর',
    topicPrefix: 'পাঠ',
    coreFoundations: 'মৌলিক ধারণা',
    observations: 'কীভাবে পর্যবেক্ষণ করা যায়?',
    realWorldExamples: 'বাস্তবে কোথায় দেখা যায়?',
    howDoesItWork: 'কীভাবে ঘটে?',
    measurements: 'কীভাবে পরিমাপ ও তুলনা করা যায়?',
    keyTakeaway: 'মনে রাখার মূল কথা',
    exploreFurther: 'আরও একটু জানি',
    moreExamples: 'আরও কিছু উদাহরণ',
    interestingFacts: 'আকর্ষণীয় তথ্য',
  },
  ru: {
    levelPrefix: 'Уровень',
    topicPrefix: 'Тема',
    coreFoundations: 'Базовые основы',
    observations: 'Как это можно наблюдать?',
    realWorldExamples: 'Где это встречается в жизни?',
    howDoesItWork: 'Как это работает?',
    measurements: 'Как это измеряется и сравнивается?',
    keyTakeaway: 'Главный вывод',
    exploreFurther: 'Узнать больше',
    moreExamples: 'Ещё примеры из жизни',
    interestingFacts: 'Интересные факты',
  },
  es: {
    levelPrefix: 'Nivel',
    topicPrefix: 'Tema',
    coreFoundations: 'Fundamentos básicos',
    observations: '¿Cómo podemos observarlo?',
    realWorldExamples: '¿Dónde lo vemos en la vida real?',
    howDoesItWork: '¿Cómo funciona?',
    measurements: '¿Cómo se mide y compara?',
    keyTakeaway: 'Idea clave',
    exploreFurther: 'Explorar más',
    moreExamples: 'Más ejemplos cotidianos',
    interestingFacts: 'Datos interesantes',
  },
  zh: {
    levelPrefix: '阶段',
    topicPrefix: '课题',
    coreFoundations: '核心基础',
    observations: '如何观察它？',
    realWorldExamples: '现实生活中哪里能看到？',
    howDoesItWork: '它是如何运作的？',
    measurements: '如何测量与比较？',
    keyTakeaway: '核心要点',
    exploreFurther: '深入了解',
    moreExamples: '更多日常示例',
    interestingFacts: '有趣事实',
  },
  hi: {
    levelPrefix: 'स्तर',
    topicPrefix: 'पाठ',
    coreFoundations: 'मौलिक अवधारणाएं',
    observations: 'इसे कैसे देखा जा सकता है?',
    realWorldExamples: 'वास्तविक जीवन में यह कहाँ दिखता है?',
    howDoesItWork: 'यह कैसे काम करता है?',
    measurements: 'इसे कैसे मापा और तुलना किया जाता है?',
    keyTakeaway: 'याद रखने योग्य मुख्य बात',
    exploreFurther: 'और अधिक जानें',
    moreExamples: 'कुछ और दैनिक उदाहरण',
    interestingFacts: 'रोचक तथ्य',
  },
  ar: {
    levelPrefix: 'المستوى',
    topicPrefix: 'الدرس',
    coreFoundations: 'الأسس الجوهرية',
    observations: 'كيف يمكننا ملاحظته؟',
    realWorldExamples: 'أين نراه في الحياة الواقعية؟',
    howDoesItWork: 'كيف يعمل؟',
    measurements: 'كيف يُقاس ويُقارن؟',
    keyTakeaway: 'الفكرة الأساسية',
    exploreFurther: 'استكشف المزيد',
    moreExamples: 'المزيد من الأمثلة اليومية',
    interestingFacts: 'حقائق مثيرة للاهتمام',
  },
  fr: {
    levelPrefix: 'Niveau',
    topicPrefix: 'Sujet',
    coreFoundations: 'Fondements de base',
    observations: 'Comment peut-on l’observer ?',
    realWorldExamples: 'Où le voit-on dans la vie réelle ?',
    howDoesItWork: 'Comment ça marche ?',
    measurements: 'Comment le mesurer et le comparer ?',
    keyTakeaway: 'Point essentiel',
    exploreFurther: 'Pour aller plus loin',
    moreExamples: 'Autres exemples du quotidien',
    interestingFacts: 'Faits intéressants',
  },
  pt: {
    levelPrefix: 'Nível',
    topicPrefix: 'Tópico',
    coreFoundations: 'Fundamentos Essenciais',
    observations: 'Como podemos observar isso?',
    realWorldExamples: 'Onde vemos isso na vida real?',
    howDoesItWork: 'Como funciona?',
    measurements: 'Como é medido e comparado?',
    keyTakeaway: 'Ponto Principal',
    exploreFurther: 'Explorar Mais',
    moreExamples: 'Mais Exemplos do Dia a Dia',
    interestingFacts: 'Fatos Interessantes',
  },
  de: {
    levelPrefix: 'Stufe',
    topicPrefix: 'Thema',
    coreFoundations: 'Grundlagen',
    observations: 'Wie können wir es beobachten?',
    realWorldExamples: 'Wo sehen wir es im Alltag?',
    howDoesItWork: 'Wie funktioniert es?',
    measurements: 'Wie wird es gemessen und verglichen?',
    keyTakeaway: 'Wichtigste Erkenntnis',
    exploreFurther: 'Weiterführende Infos',
    moreExamples: 'Weitere Alltagsbeispiele',
    interestingFacts: 'Interessante Fakten',
  },
  ja: {
    levelPrefix: 'レベル',
    topicPrefix: 'トピック',
    coreFoundations: '基礎概念',
    observations: 'どのように観察できるか？',
    realWorldExamples: '実生活のどこで見られるか？',
    howDoesItWork: 'どのような仕組みか？',
    measurements: 'どのように測定・比較するか？',
    keyTakeaway: '重要ポイント',
    exploreFurther: 'さらに詳しく',
    moreExamples: '日常のその他の例',
    interestingFacts: '興味深い事実',
  },
  ko: {
    levelPrefix: '단계',
    topicPrefix: '주제',
    coreFoundations: '핵심 기초',
    observations: '어떻게 관찰할 수 있을까?',
    realWorldExamples: '실생활 어디에서 볼 수 있을까?',
    howDoesItWork: '어떻게 작동할까?',
    measurements: '어떻게 측정하고 비교할까?',
    keyTakeaway: '핵심 요약',
    exploreFurther: '더 알아보기',
    moreExamples: '더 많은 일상 예시',
    interestingFacts: '흥미로운 사실',
  },
};

export const adaptTopicToUniversalCard = (
  topic: SubjectTopic,
  subject: Subject | undefined,
  allSubjectTopics: SubjectTopic[],
  language: Language
): NormalizedUniversalTopicCardData => {
  const lbl = ADAPTER_LABELS[language] || ADAPTER_LABELS.en;
  const subjectName = subject ? getTranslatedText(subject.title, language) : topic.subjectId;
  const subjectCategoryLabel =
    getTranslatedText(topic.categoryLabel, language) ||
    (subject?.categoryLabel ? getTranslatedText(subject.categoryLabel, language) : undefined);

  // Level Information (Part 5.B)
  const levelNumberRaw = topic.level?.number ?? 1;
  const levelName =
    getTranslatedText(topic.level?.name, language) ||
    lbl.coreFoundations;
  const levelDescription = getTranslatedText(topic.level?.description, language) || undefined;

  const levelInfo = {
    numberLabel: `${lbl.levelPrefix} ${formatSimpleNumber(levelNumberRaw, language)}`,
    name: levelName,
    description: levelDescription,
  };

  // Topic Header (Part 5.C)
  const rawNum = topic.topicNumber ?? topic.order;
  const topicNumberLabel = `${lbl.topicPrefix} ${formatTopicNumber(rawNum, language)}`;
  const title = getTranslatedText(topic.title, language);
  const subtitle = getTranslatedText(topic.subtitle, language) || undefined;

  // Image Area (Part 5.D)
  const imageUrl = topic.image?.url?.trim() || undefined;
  const imageAlt = getTranslatedText(topic.image?.alt, language) || title;
  const imageCaption = getTranslatedText(topic.image?.caption, language) || undefined;

  // Main Explanation (Part 5.E) — preserves 100% of existing topic.content
  const mainExplanationParagraphs = topic.mainExplanation
    ? normalizeParagraphArray(topic.mainExplanation, language)
    : normalizeParagraphArray(topic.content, language);

  // Optional Concept Explanation Sections (Part 5.F) — only included when present
  const conceptSections: NormalizedTopicSection[] = [];

  const obsSection = normalizeSectionBlock(
    'observations',
    { bn: ADAPTER_LABELS.bn.observations, en: lbl.observations },
    topic.observations,
    language
  );
  if (obsSection) conceptSections.push(obsSection);

  const examplesSection = normalizeSectionBlock(
    'real-world-examples',
    { bn: ADAPTER_LABELS.bn.realWorldExamples, en: lbl.realWorldExamples },
    topic.realWorldExamples,
    language
  );
  if (examplesSection) conceptSections.push(examplesSection);

  if (Array.isArray(topic.conceptExplanation)) {
    topic.conceptExplanation.forEach((item, idx) => {
      const normalized = normalizeSectionBlock(
        `concept-${idx}`,
        { bn: ADAPTER_LABELS.bn.howDoesItWork, en: lbl.howDoesItWork },
        item,
        language
      );
      if (normalized) conceptSections.push(normalized);
    });
  } else if (topic.conceptExplanation) {
    const normalized = normalizeSectionBlock(
      'concept-explanation',
      { bn: ADAPTER_LABELS.bn.howDoesItWork, en: lbl.howDoesItWork },
      topic.conceptExplanation,
      language
    );
    if (normalized) conceptSections.push(normalized);
  }

  const measurementSection = normalizeSectionBlock(
    'simple-measurements',
    { bn: ADAPTER_LABELS.bn.measurements, en: lbl.measurements },
    topic.simpleMeasurements,
    language
  );
  if (measurementSection) conceptSections.push(measurementSection);

  // Important Info Block
  const importantInfo =
    normalizeSectionBlock(
      'important-info',
      { bn: ADAPTER_LABELS.bn.keyTakeaway, en: lbl.keyTakeaway },
      topic.importantInformation,
      language
    ) || undefined;

  // Related Concepts (Part 5.G)
  const existingTopicIds = new Set(allSubjectTopics.map((t) => t.id));
  let relatedConcepts: NormalizedRelatedConcept[] = [];

  if (topic.relatedConcepts && topic.relatedConcepts.length > 0) {
    relatedConcepts = topic.relatedConcepts
      .map((rc) => {
        const rcTitle = getTranslatedText(rc.title, language);
        if (!rcTitle) return null;
        const validTopicId = rc.topicId && existingTopicIds.has(rc.topicId) ? rc.topicId : undefined;
        const linkedTopic = validTopicId ? allSubjectTopics.find((t) => t.id === validTopicId) : undefined;
        const summary =
          getTranslatedText(rc.summary, language) ||
          (linkedTopic ? extractFirstSentencePreview(getTranslatedText(linkedTopic.content, language)) : undefined);
        const topicOrderLabel = linkedTopic
          ? `${lbl.topicPrefix} ${formatTopicNumber(linkedTopic.order, language)}`
          : undefined;

        return {
          id: rc.id,
          title: rcTitle,
          summary,
          topicId: validTopicId,
          topicOrderLabel,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  } else {
    // Automatically connect to related existing topics in the same subject
    const preferredIds = PHYSICS_RELATED_MAP[topic.id];
    const siblingTopics = preferredIds
      ? preferredIds
          .map((id) => allSubjectTopics.find((t) => t.id === id))
          .filter((t): t is SubjectTopic => Boolean(t && t.id !== topic.id))
      : allSubjectTopics.filter((t) => t.id !== topic.id).slice(0, 3);

    relatedConcepts = siblingTopics.map((sibling) => {
      const siblingTitle = getTranslatedText(sibling.title, language);
      const siblingContent = getTranslatedText(sibling.content, language);
      return {
        id: sibling.id,
        title: siblingTitle,
        summary: extractFirstSentencePreview(siblingContent),
        topicId: sibling.id,
        topicOrderLabel: `${lbl.topicPrefix} ${formatTopicNumber(sibling.order, language)}`,
      };
    });
  }

  // Expandable Information System (Part 6) — ONLY rendered when non-empty data exists
  const expandableSections: NormalizedExpandableItem[] = [];

  const additionalInfo = normalizeSectionBlock(
    'additional-info',
    { bn: ADAPTER_LABELS.bn.exploreFurther, en: lbl.exploreFurther },
    topic.additionalInformation,
    language
  );
  if (additionalInfo) {
    expandableSections.push({
      id: 'additional-info',
      title: additionalInfo.heading,
      paragraphs: additionalInfo.paragraphs,
      bullets: additionalInfo.bullets,
    });
  }

  const moreExamples = normalizeSectionBlock(
    'more-examples',
    { bn: ADAPTER_LABELS.bn.moreExamples, en: lbl.moreExamples },
    topic.moreExamples,
    language
  );
  if (moreExamples) {
    expandableSections.push({
      id: 'more-examples',
      title: moreExamples.heading,
      paragraphs: moreExamples.paragraphs,
      bullets: moreExamples.bullets,
    });
  }

  if (topic.interestingFacts && topic.interestingFacts.length > 0) {
    const factsList = topic.interestingFacts
      .map((f) => getTranslatedText(f, language))
      .filter((f) => f.length > 0);
    if (factsList.length > 0) {
      expandableSections.push({
        id: 'interesting-facts',
        title: lbl.interestingFacts,
        paragraphs: [],
        bullets: factsList,
      });
    }
  }

  // Sources and References (Part 5.H & Part 6.D) — never fabricate references
  const sources: NormalizedSourceItem[] = (topic.sources || [])
    .map((src) => {
      const srcTitle = getTranslatedText(src.title, language);
      if (!srcTitle) return null;
      const pub = src.publicationOrAuthor
        ? getTranslatedText(src.publicationOrAuthor, language)
        : undefined;
      return {
        title: srcTitle,
        publicationOrAuthor: pub || undefined,
        url: src.url?.trim() || undefined,
        year: src.year?.trim() || undefined,
      };
    })
    .filter((s): s is NonNullable<typeof s> => s !== null);

  return {
    id: topic.id,
    subjectId: topic.subjectId,
    subjectName,
    subjectCategoryLabel,
    levelInfo,
    topicNumberLabel,
    rawOrder: topic.order,
    title,
    subtitle,
    image: {
      url: imageUrl,
      alt: imageAlt,
      caption: imageCaption,
    },
    mainExplanationParagraphs,
    conceptSections,
    importantInfo,
    relatedConcepts,
    expandableSections,
    sources,
  };
};
