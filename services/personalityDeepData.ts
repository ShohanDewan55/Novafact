/**
 * Deep Knowledge Layer for Personalities / Historical Figures
 * Role-adaptive sections (Writer, Scientist, Political Leader, Philosopher, Artist, Entrepreneur)
 * Full 12-language support without repeating basic biodata or injecting English fallback.
 */

import type {
  Language,
  PersonalityArchetype,
  PersonalityDeepProfile
} from '../types';
import { MULTILINGUAL_DEEP_PROFILES } from './personalityDeepProfilesData';
import { PERSONALITY_STORY_OVERRIDES } from './personalityStoryData';
import { BATCH_1_DEEP_PROFILES } from './officialPersonalitiesBatch1';
import { BATCH_2_DEEP_PROFILES } from './officialPersonalitiesBatch2';
import { BATCH_3_DEEP_PROFILES } from './officialPersonalitiesBatch3';
import { BATCH_4_DEEP_PROFILES } from './officialPersonalitiesBatch4';
import { BATCH_5_DEEP_PROFILES } from './officialPersonalitiesBatch5';
import { BATCH_6_DEEP_PROFILES } from './officialPersonalitiesBatch6';
import { BATCH_7_DEEP_PROFILES } from './officialPersonalitiesBatch7';
import { BATCH_8_DEEP_PROFILES } from './officialPersonalitiesBatch8';
import { BATCH_9A_DEEP_PROFILES } from './officialPersonalitiesBatch9a';
import { BATCH_9B_DEEP_PROFILES } from './officialPersonalitiesBatch9b';
import { EARLY_PERSONALITY_ENRICHMENTS } from './personalityEnrichmentEarly';
import { BATCH_4_ENRICHMENTS } from './personalityEnrichmentBatch4';
import { BATCH_5_6_ENRICHMENTS } from './personalityEnrichmentBatch56';
import { MULTILINGUAL_FILL_BATCH_1, type PersonalityMultilingualFill } from './personalityMultilingualFill1';
import { MULTILINGUAL_FILL_BATCH_2 } from './personalityMultilingualFill2';
import { MULTILINGUAL_FILL_BATCH_3 } from './personalityMultilingualFill3';
import { MULTILINGUAL_FILL_BATCH_4_7 } from './personalityMultilingualFill4';

export interface DeepPersonalityUILabels {
  whyImportantTitle: string;
  flowSteps: [string, string, string, string, string];
  worldviewTitle: string;
  signatureWorksTitle: Record<PersonalityArchetype, string>;
  coreIdeasTitle: Record<PersonalityArchetype, string>;
  majorEventsTitle: string;
  timelineTitle: string;
  societalImpactTitle: string;
  relevanceTodayTitle: string;
  lessonsTitle: string;
  historicalNuanceTitle: string;
  connectionsHeading: string;
  relatedPeopleTitle: string;
  relatedBooksTitle: string;
  relatedTopicsTitle: string;
  sourcesTitle: string;
  livingAsOfPrefix: string;
  verifiedOnLabel: string;
  editorialVerificationHint: string;
}

export const DEEP_PERSONALITY_LABELS: Record<Language, DeepPersonalityUILabels> = {
  en: {
    whyImportantTitle: 'Why Are They Important?',
    flowSteps: ['Who They Were', 'What They Did', 'Why Important', 'Lasting Impact', 'What We Learn'],
    worldviewTitle: 'Worldview & Philosophy of Life',
    signatureWorksTitle: {
      writer: 'Masterpieces, Literary Works & Writing Style',
      scientist: 'Groundbreaking Research, Discoveries & Inventions',
      political_leader: 'Defining Movements, Statecraft & Key Decisions',
      philosopher: 'Major Philosophical Treatises & Schools of Thought',
      artist: 'Iconic Artworks, Creative Medium & Aesthetic Style',
      entrepreneur: 'Landmark Ventures, Innovations & Business Journey',
      general: 'Most Important Works & Creations'
    },
    coreIdeasTitle: {
      writer: 'Central Literary Themes & Humanist Ideas',
      scientist: 'Core Scientific Theories & Concepts (Simply Explained)',
      political_leader: 'Core Political Vision & Foundational Principles',
      philosopher: 'Central Arguments, Ethics & Philosophical Ideas',
      artist: 'Artistic Vision & Creative Philosophy',
      entrepreneur: 'Leadership Principles & Innovation Philosophy',
      general: 'Key Ideas & Guiding Principles'
    },
    majorEventsTitle: 'Turning Points & Defining Life Moments',
    timelineTitle: 'Timeline of Key Historical Events',
    societalImpactTitle: 'Impact on Society, Nation & the World',
    relevanceTodayTitle: 'Why Do They Still Matter Today?',
    lessonsTitle: 'What Can We Learn From Their Life?',
    historicalNuanceTitle: 'Historical Context & Evidence Note',
    connectionsHeading: 'Explore Connected Knowledge',
    relatedPeopleTitle: 'Related Figures',
    relatedBooksTitle: 'Related Books',
    relatedTopicsTitle: 'Related Topics',
    sourcesTitle: 'Sources',
    livingAsOfPrefix: 'Information verified as of',
    verifiedOnLabel: 'Checked',
    editorialVerificationHint: 'Facts below are cross-checked against the listed sources.'
  },
  bn: {
    whyImportantTitle: 'কেন তিনি স্মরণীয়',
    flowSteps: ['কে ছিলেন', 'কী করেছেন', 'কেন গুরুত্বপূর্ণ', 'কী প্রভাব ফেলেছেন', 'কী শেখা যায়'],
    worldviewTitle: 'তাঁর চিন্তাধারা ও জীবনদর্শন',
    signatureWorksTitle: {
      writer: 'প্রধান সাহিত্যকর্ম ও সঙ্গীত সৃষ্টি',
      scientist: 'মৌলিক গবেষণা ও বৈজ্ঞানিক আবিষ্কার',
      political_leader: 'ঐতিহাসিক আন্দোলন ও রাষ্ট্রচিন্তা',
      philosopher: 'প্রধান দার্শনিক রচনা ও চিন্তাপদ্ধতি',
      artist: 'শ্রেষ্ঠ শিল্পকর্ম, শিল্পরীতি ও সৃজনশীল ধারা',
      entrepreneur: 'উদ্যোক্তা যাত্রা, প্রতিষ্ঠান ও উদ্ভাবনসমূহ',
      general: 'তাঁর সবচেয়ে গুরুত্বপূর্ণ কাজ ও সৃষ্টি'
    },
    coreIdeasTitle: {
      writer: 'সাহিত্যিক ভাবধারা ও মানবিক মতবাদ',
      scientist: 'প্রধান বৈজ্ঞানিক তত্ত্ব ও সহজ ভাষায় মূল ধারণা',
      political_leader: 'রাজনৈতিক দর্শন ও রাষ্ট্রচিন্তার মূলনীতি',
      philosopher: 'প্রধান দার্শনিক যুক্তি, নৈতিকতা ও মতবাদ',
      artist: 'শিল্পাদর্শ ও নান্দনিক দর্শন',
      entrepreneur: 'নেতৃত্বের কৌশল ও উদ্ভাবনী দর্শন',
      general: 'তাঁর গুরুত্বপূর্ণ ধারণা বা মতবাদ'
    },
    majorEventsTitle: 'জীবনের মোড় ঘোরানো গুরুত্বপূর্ণ ঘটনা',
    timelineTitle: 'জীবনের প্রধান ঘটনাক্রম',
    societalImpactTitle: 'তাঁর কাজের সমাজ, দেশ ও বিশ্বের ওপর প্রভাব',
    relevanceTodayTitle: 'কেন তিনি আজও সমানভাবে গুরুত্বপূর্ণ?',
    lessonsTitle: 'তাঁর জীবন ও সংগ্রাম থেকে কী শেখা যায়?',
    historicalNuanceTitle: 'ঐতিহাসিক প্রেক্ষাপট ও প্রামাণ্য নোট',
    connectionsHeading: 'সম্পর্কিত জ্ঞান ও অনুসন্ধান',
    relatedPeopleTitle: 'সম্পর্কিত ব্যক্তিত্ব',
    relatedBooksTitle: 'সম্পর্কিত বইসমূহ',
    relatedTopicsTitle: 'সম্পর্কিত বিষয়',
    sourcesTitle: 'সূত্র',
    livingAsOfPrefix: 'এই তথ্য সর্বশেষ যাচাই করা হয়েছে:',
    verifiedOnLabel: 'যাচাই',
    editorialVerificationHint: 'নিচের তথ্যগুলো প্রদত্ত সূত্রগুলোর সাথে মিলিয়ে নেওয়া হয়েছে।'
  },
  hi: {
    whyImportantTitle: 'वे क्यों महत्वपूर्ण हैं?',
    flowSteps: ['कौन थे', 'क्या किया', 'क्यों महत्वपूर्ण', 'क्या प्रभाव डाला', 'क्या सीख मिलती है'],
    worldviewTitle: 'विचारधारा और जीवन-दर्शन',
    signatureWorksTitle: {
      writer: 'प्रमुख साहित्यिक कृतियाँ और लेखन शैली',
      scientist: 'प्रमुख शोध, वैज्ञानिक खोजें और आविष्कार',
      political_leader: 'ऐतिहासिक आंदोलन और महत्वपूर्ण राजनीतिक निर्णय',
      philosopher: 'प्रमुख दार्শনিক ग्रंथ और विचार प्रणाली',
      artist: 'प्रमुख कलाकृतियाँ और कलात्मक शैली',
      entrepreneur: 'व्यावसायिक यात्रा, संस्थाएं और नवाचार',
      general: 'सबसे महत्वपूर्ण कार्य और सृजन'
    },
    coreIdeasTitle: {
      writer: 'प्रमुख साहित्यिक विचार और मानवतावादी दृष्टिकोण',
      scientist: 'प्रमुख वैज्ञानिक सिद्धांत (सरल भाषा में)',
      political_leader: 'राजनीतिक सिद्धांत और राष्ट्र-निर्माण के विचार',
      philosopher: 'प्रमुख दार्शनिक तर्क और सिद्धांत',
      artist: 'कलात्मक दृष्टिकोण और दर्शन',
      entrepreneur: 'नेतृत्व और नवाचार के सिद्धांत',
      general: 'प्रमुख विचार और सिद्धांत'
    },
    majorEventsTitle: 'जीवन की निर्णायक घटनाएँ',
    timelineTitle: 'महत्वपूर्ण घटनाओं की समयरेखा',
    societalImpactTitle: 'समाज, देश और विश्व पर प्रभाव',
    relevanceTodayTitle: 'वे आज भी क्यों प्रासंगिक हैं?',
    lessonsTitle: 'उनके जीवन से हम क्या सीख सकते हैं?',
    historicalNuanceTitle: 'ऐतिहासिक संदर्भ और साक्ष्य टिप्पणी',
    connectionsHeading: 'संबंधित विषय और व्यक्तित्व',
    relatedPeopleTitle: 'संबंधित व्यक्तित्व',
    relatedBooksTitle: 'संबंधित पुस्तकें',
    relatedTopicsTitle: 'संबंधित विषय',
    sourcesTitle: 'स्रोत',
    livingAsOfPrefix: 'यह जानकारी इस तिथि तक की है:',
    verifiedOnLabel: 'जांच',
    editorialVerificationHint: 'नीचे दिए गए तथ्य सूचीबद्ध स्रोतों से मिलाए गए हैं।'
  },
  es: {
    whyImportantTitle: '¿Por qué es importante?',
    flowSteps: ['Quién fue', 'Qué hizo', 'Por qué importa', 'Impacto global', 'Qué aprendemos'],
    worldviewTitle: 'Cosmovisión y Filosofía de Vida',
    signatureWorksTitle: {
      writer: 'Obras Maestras, Estilo Literario y Creaciones',
      scientist: 'Investigaciones, Descubrimientos e Invenciones',
      political_leader: 'Movimientos Históricos y Decisiones Clave',
      philosopher: 'Obras Filosóficas y Escuelas de Pensamiento',
      artist: 'Obras de Arte y Estilo Estético',
      entrepreneur: 'Trayectoria Empresarial e Innovaciones',
      general: 'Obras y Creaciones Más Importantes'
    },
    coreIdeasTitle: {
      writer: 'Ideas Literarias y Pensamiento Humanista',
      scientist: 'Conceptos y Teorías Científicas (Explicación Sencilla)',
      political_leader: 'Visión Política y Principios Fundamentales',
      philosopher: 'Argumentos Centrales e Ideas Filosóficas',
      artist: 'Visión Artística y Creativa',
      entrepreneur: 'Principios de Liderazgo e Innovación',
      general: 'Ideas y Principios Clave'
    },
    majorEventsTitle: 'Momentos Decisivos de su Vida',
    timelineTitle: 'Cronología de Eventos Importantes',
    societalImpactTitle: 'Impacto en la Sociedad, el País y el Mundo',
    relevanceTodayTitle: '¿Por qué sigue siendo importante hoy?',
    lessonsTitle: '¿Qué podemos aprender de su vida?',
    historicalNuanceTitle: 'Nota sobre Contexto y Evidencia Histórica',
    connectionsHeading: 'Conocimiento Relacionado',
    relatedPeopleTitle: 'Personas Relacionadas',
    relatedBooksTitle: 'Libros Relacionados',
    relatedTopicsTitle: 'Temas Relacionados',
    sourcesTitle: 'Fuentes',
    livingAsOfPrefix: 'Información actualizada al',
    verifiedOnLabel: 'Verificado',
    editorialVerificationHint: 'Los datos se contrastaron con las fuentes indicadas.'
  },
  ru: {
    whyImportantTitle: 'Почему эта личность важна?',
    flowSteps: ['Кто это', 'Что сделал', 'Почему важен', 'Влияние на мир', 'Чему учит'],
    worldviewTitle: 'Мировоззрение и жизненная философия',
    signatureWorksTitle: {
      writer: 'Главные литературные труды и авторский стиль',
      scientist: 'Фундаментальные исследования и научные открытия',
      political_leader: 'Исторические движения и ключевые решения',
      philosopher: 'Философские труды и школы мысли',
      artist: 'Выдающиеся произведения и художественный стиль',
      entrepreneur: 'Предпринимательский путь и инновации',
      general: 'Важнейшие труды и творения'
    },
    coreIdeasTitle: {
      writer: 'Ключевые литературные и гуманистические идеи',
      scientist: 'Научные теории и концепции простыми словами',
      political_leader: 'Политическое видение и государственные принципы',
      philosopher: 'Основные философские идеи и аргументы',
      artist: 'Творческая концепция и эстетика',
      entrepreneur: 'Принципы лидерства и созидания',
      general: 'Ключевые идеи и убеждения'
    },
    majorEventsTitle: 'Поворотные события жизни',
    timelineTitle: 'Хронология ключевых событий',
    societalImpactTitle: 'Влияние на общество, страну и мир',
    relevanceTodayTitle: 'Почему наследие актуально сегодня?',
    lessonsTitle: 'Чему можно научиться на примере этой жизни?',
    historicalNuanceTitle: 'Исторический контекст и источники',
    connectionsHeading: 'Связанные знания',
    relatedPeopleTitle: 'Связанные личности',
    relatedBooksTitle: 'Связанные книги',
    relatedTopicsTitle: 'Связанные темы',
    sourcesTitle: 'Источники',
    livingAsOfPrefix: 'Данные актуальны на',
    verifiedOnLabel: 'Проверено',
    editorialVerificationHint: 'Сведения сверены с указанными источниками.'
  },
  zh: {
    whyImportantTitle: '为什么他如此重要？',
    flowSteps: ['人物身份', '核心作为', '重要意义', '深远影响', '人生启示'],
    worldviewTitle: '思想体系与世界观',
    signatureWorksTitle: {
      writer: '代表作、文学风格与艺术创作',
      scientist: '重大科学研究、发现与发明',
      political_leader: '历史性运动与关键政治决策',
      philosopher: '主要哲学著作与思想流派',
      artist: '代表艺术作品与美学风格',
      entrepreneur: '创业历程、企业与创新成果',
      general: '最重要的作品与成就'
    },
    coreIdeasTitle: {
      writer: '核心文学理念与人道主义精神',
      scientist: '核心科学理论与通俗解析',
      political_leader: '政治纲领与建国核心原则',
      philosopher: '核心哲学命题与论证',
      artist: '艺术理念与创作哲学',
      entrepreneur: '领导力法则与创新思维',
      general: '核心观念与理论'
    },
    majorEventsTitle: '人生重大转折事件',
    timelineTitle: '重要历史事件时间线',
    societalImpactTitle: '对社会、国家与世界的影响',
    relevanceTodayTitle: '为什么今天依然重要？',
    lessonsTitle: '我们能从他身上学到什么？',
    historicalNuanceTitle: '历史背景与考证说明',
    connectionsHeading: '相关知识拓展',
    relatedPeopleTitle: '相关人物',
    relatedBooksTitle: '相关书籍',
    relatedTopicsTitle: '相关主题',
    sourcesTitle: '资料来源',
    livingAsOfPrefix: '信息更新至',
    verifiedOnLabel: '核对',
    editorialVerificationHint: '以下事实已与所列来源核对。'
  },
  ar: {
    whyImportantTitle: 'لماذا تُعد هذه الشخصية مهمة؟',
    flowSteps: ['من هو', 'ماذا قدم', 'سر الأهمية', 'الأثر العالمي', 'الدروس المستفادة'],
    worldviewTitle: 'الفكر والرؤية الفلسفية للحياة',
    signatureWorksTitle: {
      writer: 'أبرز المؤلفات الأدبية والأسلوب الإبداعي',
      scientist: 'الأبحاث الرائدة والاكتشافات العلمية',
      political_leader: 'الحركات التاريخية والقرارات المصيرية',
      philosopher: 'المؤلفات الفلسفية ومدارس الفكر',
      artist: 'الروائع الفنية والأسلوب الجمالي',
      entrepreneur: 'المسيرة الريادية والابتكارات الكبرى',
      general: 'أهم الأعمال والإبداعات'
    },
    coreIdeasTitle: {
      writer: 'الأفكار الأدبية والرسالة الإنسانية',
      scientist: 'النظريات والمفاهيم العلمية بلغة مبسطة',
      political_leader: 'الرؤية السياسية والمبادئ التأسيسية',
      philosopher: 'الحجج الفلسفية والمفاهيم الأخلاقية',
      artist: 'الفلسفة الفنية والإبداعية',
      entrepreneur: 'مبادئ القيادة والابتكار',
      general: 'الأفكار والمبادئ الأساسية'
    },
    majorEventsTitle: 'محطات مفصلية في حياته',
    timelineTitle: 'الخط الزمني للأحداث المهمة',
    societalImpactTitle: 'الأثر على المجتمع والوطن والعالم',
    relevanceTodayTitle: 'لماذا يظل مهمًا حتى يومنا هذا؟',
    lessonsTitle: 'ماذا نتعلم من مسيرته وحياته؟',
    historicalNuanceTitle: 'سياق تاريخي وملاحظات توثيقية',
    connectionsHeading: 'معارف وموضوعات ذات صلة',
    relatedPeopleTitle: 'شخصيات ذات صلة',
    relatedBooksTitle: 'كتب ذات صلة',
    relatedTopicsTitle: 'موضوعات ذات صلة',
    sourcesTitle: 'المصادر',
    livingAsOfPrefix: 'المعلومات محدثة حتى',
    verifiedOnLabel: 'تم التحقق',
    editorialVerificationHint: 'تمت مراجعة المعلومات وفق المصادر المذكورة.'
  },
  fr: {
    whyImportantTitle: 'Pourquoi est-il important ?',
    flowSteps: ['Qui il était', 'Ses actes', 'Importance', 'Impact mondial', 'Leçons de vie'],
    worldviewTitle: 'Vision du monde et philosophie de vie',
    signatureWorksTitle: {
      writer: 'Chefs-d\'œuvre littéraires et style d\'écriture',
      scientist: 'Recherches pionnières et découvertes scientifiques',
      political_leader: 'Mouvements historiques et décisions majeures',
      philosopher: 'Traités philosophiques et écoles de pensée',
      artist: 'Œuvres majeures et style artistique',
      entrepreneur: 'Parcours entrepreneurial et innovations',
      general: 'Œuvres et créations majeures'
    },
    coreIdeasTitle: {
      writer: 'Thèmes littéraires et idées humanistes',
      scientist: 'Théories scientifiques expliquées simplement',
      political_leader: 'Vision politique et principes fondateurs',
      philosopher: 'Arguments clés et concepts philosophiques',
      artist: 'Vision esthétique et créative',
      entrepreneur: 'Principes de leadership et d\'innovation',
      general: 'Idées et principes fondamentaux'
    },
    majorEventsTitle: 'Événements marquants et tournants décisifs',
    timelineTitle: 'Chronologie des événements clés',
    societalImpactTitle: 'Impact sur la société, la nation et le monde',
    relevanceTodayTitle: 'Pourquoi est-il encore pertinent aujourd\'hui ?',
    lessonsTitle: 'Que peut-on apprendre de sa vie ?',
    historicalNuanceTitle: 'Contexte historique et note documentaire',
    connectionsHeading: 'Connexions et approfondissements',
    relatedPeopleTitle: 'Personnalités liées',
    relatedBooksTitle: 'Livres liés',
    relatedTopicsTitle: 'Sujets liés',
    sourcesTitle: 'Sources',
    livingAsOfPrefix: 'Informations à jour au',
    verifiedOnLabel: 'Vérifié',
    editorialVerificationHint: 'Les faits ci-dessous ont été recoupés avec les sources indiquées.'
  },
  pt: {
    whyImportantTitle: 'Por que ele é importante?',
    flowSteps: ['Quem foi', 'O que fez', 'Por que importa', 'Impacto gerado', 'O que aprendemos'],
    worldviewTitle: 'Visão de Mundo e Filosofia de Vida',
    signatureWorksTitle: {
      writer: 'Obras-primas Literárias e Estilo de Escrita',
      scientist: 'Pesquisas Pioneiras e Descobertas Científicas',
      political_leader: 'Movimentos Históricos e Decisões Decisivas',
      philosopher: 'Obras Filosóficas e Escolas de Pensamento',
      artist: 'Obras de Arte e Estilo Estético',
      entrepreneur: 'Jornada Empreendedora e Inovações',
      general: 'Principais Obras e Criações'
    },
    coreIdeasTitle: {
      writer: 'Temas Literários e Ideias Humanistas',
      scientist: 'Teorias Científicas Explicadas de Forma Simples',
      political_leader: 'Visão Política e Princípios Fundamentais',
      philosopher: 'Argumentos Centrais e Ideias Filosóficas',
      artist: 'Visão Artística e Criativa',
      entrepreneur: 'Princípios de Liderança e Inovação',
      general: 'Ideias e Princípios Essenciais'
    },
    majorEventsTitle: 'Momentos Decisivos da Vida',
    timelineTitle: 'Linha do Tempo de Eventos Importantes',
    societalImpactTitle: 'Impacto na Sociedade, no País e no Mundo',
    relevanceTodayTitle: 'Por que ainda é relevante hoje?',
    lessonsTitle: 'O que podemos aprender com sua vida?',
    historicalNuanceTitle: 'Nota de Contexto e Evidência Histórica',
    connectionsHeading: 'Conhecimento Relacionado',
    relatedPeopleTitle: 'Pessoas Relacionadas',
    relatedBooksTitle: 'Livros Relacionados',
    relatedTopicsTitle: 'Tópicos Relacionados',
    sourcesTitle: 'Fontes',
    livingAsOfPrefix: 'Informações atualizadas até',
    verifiedOnLabel: 'Verificado',
    editorialVerificationHint: 'Os fatos abaixo foram conferidos nas fontes listadas.'
  },
  de: {
    whyImportantTitle: 'Warum ist diese Persönlichkeit wichtig?',
    flowSteps: ['Wer er war', 'Was er tat', 'Bedeutung', 'Weltweiter Einfluss', 'Lebenslehren'],
    worldviewTitle: 'Weltanschauung und Lebensphilosophie',
    signatureWorksTitle: {
      writer: 'Meisterwerke, Schriften und literarischer Stil',
      scientist: 'Bahnbrechende Forschung und wissenschaftliche Entdeckungen',
      political_leader: 'Historische Bewegungen und Staatskunst',
      philosopher: 'Philosophische Hauptwerke und Denkschulen',
      artist: 'Bedeutende Kunstwerke und Stilrichtung',
      entrepreneur: 'Unternehmerischer Weg und Innovationen',
      general: 'Wichtigste Werke und Schöpfungen'
    },
    coreIdeasTitle: {
      writer: 'Literarische Leitideen und Humanismus',
      scientist: 'Wissenschaftliche Theorien einfach erklärt',
      political_leader: 'Politische Vision und Grundprinzipien',
      philosopher: 'Zentrale Argumente und philosophische Konzepte',
      artist: 'Künstlerische Vision und Ästhetik',
      entrepreneur: 'Führungsprinzipien und Innovationsgeist',
      general: 'Zentrale Ideen und Grundsätze'
    },
    majorEventsTitle: 'Wendepunkte und prägende Lebensereignisse',
    timelineTitle: 'Zeitleiste wichtiger Ereignisse',
    societalImpactTitle: 'Einfluss auf Gesellschaft, Nation und Welt',
    relevanceTodayTitle: 'Warum ist er heute noch bedeutend?',
    lessonsTitle: 'Was können wir aus seinem Leben lernen?',
    historicalNuanceTitle: 'Historischer Kontext und Quellenhinweis',
    connectionsHeading: 'Verwandte Wissensgebiete',
    relatedPeopleTitle: 'Verwandte Persönlichkeiten',
    relatedBooksTitle: 'Verwandte Bücher',
    relatedTopicsTitle: 'Verwandte Themen',
    sourcesTitle: 'Quellen',
    livingAsOfPrefix: 'Informationen auf dem Stand vom',
    verifiedOnLabel: 'Geprüft',
    editorialVerificationHint: 'Die Angaben wurden mit den genannten Quellen abgeglichen.'
  },
  ja: {
    whyImportantTitle: 'なぜこの人物は重要なのか？',
    flowSteps: ['人物像', '成し遂げたこと', '重要な理由', '社会への影響', '人生の教訓'],
    worldviewTitle: '思想と世界観',
    signatureWorksTitle: {
      writer: '代表作・文学スタイル・創作活動',
      scientist: '画期的な研究・科学的発見・発明',
      political_leader: '歴史的運動と重要な政治的決断',
      philosopher: '主要な哲学書と思想体系',
      artist: '代表的な芸術作品と表現スタイル',
      entrepreneur: '起業の軌跡とイノベーション',
      general: '最も重要な業績と創造'
    },
    coreIdeasTitle: {
      writer: '文学的テーマと人道主義の思想',
      scientist: '主要な科学理論とわかりやすい解説',
      political_leader: '政治的ビジョンと建国の理念',
      philosopher: '中心的な哲学的主張と倫理観',
      artist: '芸術的ビジョンと美学',
      entrepreneur: 'リーダーシップと革新の原則',
      general: '主要な思想と理念'
    },
    majorEventsTitle: '人生の重大な転機と出来事',
    timelineTitle: '重要出来事の年表',
    societalImpactTitle: '社会・国家・世界への影響',
    relevanceTodayTitle: 'なぜ今日でも重要なのか？',
    lessonsTitle: '彼の生涯から何を学べるか？',
    historicalNuanceTitle: '歴史的背景と史料に関する注記',
    connectionsHeading: '関連する人物・書籍・テーマ',
    relatedPeopleTitle: '関連する人物',
    relatedBooksTitle: '関連する書籍',
    relatedTopicsTitle: '関連するトピック',
    sourcesTitle: '出典',
    livingAsOfPrefix: '情報確認日:',
    verifiedOnLabel: '確認',
    editorialVerificationHint: '以下の事実は記載された出典と照合されています。'
  },
  ko: {
    whyImportantTitle: '왜 이 인물이 중요한가?',
    flowSteps: ['누구인가', '무엇을 했는가', '중요한 이유', '미친 영향', '배울 점'],
    worldviewTitle: '사상과 세계관',
    signatureWorksTitle: {
      writer: '대표 문학 작품과 창작 스타일',
      scientist: '획기적인 연구, 과학적 발견 및 발명',
      political_leader: '역사적 운동과 중대한 정치적 결단',
      philosopher: '주요 철학 저서와 사상 체계',
      artist: '대표 예술 작품과 미학적 스타일',
      entrepreneur: '기업가 여정과 혁신 성과',
      general: '가장 중요한 업적과 창조물'
    },
    coreIdeasTitle: {
      writer: '핵심 문학 사상과 인본주의 정신',
      scientist: '핵심 과학 이론과 쉬운 해설',
      political_leader: '정치적 비전과 건국 이념',
      philosopher: '핵심 철학적 논증과 사상',
      artist: '예술적 비전과 철학',
      entrepreneur: '리더십 원칙과 혁신 철학',
      general: '핵심 아이디어와 신념'
    },
    majorEventsTitle: '인생의 중대한 전환점',
    timelineTitle: '주요 사건 연표',
    societalImpactTitle: '사회, 국가, 세계에 미친 영향',
    relevanceTodayTitle: '왜 오늘날에도 여전히 중요한가?',
    lessonsTitle: '그의 삶에서 무엇을 배울 수 있는가?',
    historicalNuanceTitle: '역사적 맥락 및 사료 참고사항',
    connectionsHeading: '연결된 지식 탐색',
    relatedPeopleTitle: '관련 인물',
    relatedBooksTitle: '관련 도서',
    relatedTopicsTitle: '관련 주제',
    sourcesTitle: '출처',
    livingAsOfPrefix: '정보 기준일:',
    verifiedOnLabel: '확인',
    editorialVerificationHint: '아래 사실은 기재된 출처와 교차 확인되었습니다.'
  }
};

/**
 * Automatically detects the archetype of a person from their profession or work description
 * so that only relevant deep-knowledge sections and role-specific headings are used.
 */
export function detectPersonalityArchetype(
  professionText: string = '',
  workText: string = '',
  explicitArchetype?: PersonalityArchetype
): PersonalityArchetype {
  if (explicitArchetype) return explicitArchetype;
  const combined = `${professionText} ${workText}`.toLowerCase();

  if (/(physicist|scientist|rocket|chemist|biologist|astronomer|mathematician|বিজ্ঞানী|পদার্থবিদ|রকেট|গণিতবিদ)/.test(combined)) {
    return 'scientist';
  }
  if (/(poet|writer|novelist|lyricist|author|literature|কবি|সাহিত্যিক|গীতিকার|লেখক)/.test(combined)) {
    return 'writer';
  }
  if (/(political|president|prime minister|founding father|statesman|leader|রাজনৈতিক|রাষ্ট্রপতি|স্থপতি|নেতা)/.test(combined)) {
    return 'political_leader';
  }
  if (/(philosopher|thinker|ethics|দার্শনিক|চিন্তাবিদ)/.test(combined)) {
    return 'philosopher';
  }
  if (/(painter|sculptor|artist|musician|composer|চিত্রশিল্পী|শিল্পী|সুরকার)/.test(combined)) {
    return 'artist';
  }
  if (/(entrepreneur|founder|businessman|industrialist|উদ্যোক্তা|শিল্পপতি)/.test(combined)) {
    return 'entrepreneur';
  }
  return 'general';
}

const ALL_PERSONALITY_ENRICHMENTS: Record<string, Partial<PersonalityDeepProfile>> = {
  ...EARLY_PERSONALITY_ENRICHMENTS,
  ...BATCH_4_ENRICHMENTS,
  ...BATCH_5_6_ENRICHMENTS
};

const hasFullUrls = (sources?: PersonalityDeepProfile['sources']): boolean =>
  Boolean(
    sources &&
      sources.filter((src) => typeof src.url === 'string' && /^https:\/\//.test(src.url.trim())).length >= 2
  );

const ALL_12_LANGS: Language[] = ['en', 'bn', 'hi', 'es', 'ru', 'zh', 'ar', 'fr', 'pt', 'de', 'ja', 'ko'];

const hasAll12Langs = (obj: unknown): boolean => {
  if (!obj || typeof obj !== 'object') return false;
  const rec = obj as Record<string, unknown>;
  return ALL_12_LANGS.every((l) => {
    const v = rec[l];
    return typeof v === 'string' ? v.trim().length > 0 : Array.isArray(v) && v.length > 0;
  });
};

function applyPersonalityEnrichment(
  base?: PersonalityDeepProfile,
  enrichment?: Partial<PersonalityDeepProfile>
): PersonalityDeepProfile | undefined {
  if (!base && !enrichment) return undefined;
  const merged: PersonalityDeepProfile = { ...(base || {}) };
  if (!enrichment) return merged;

  const mergeField = <K extends keyof PersonalityDeepProfile>(key: K) => {
    const enrichVal = enrichment[key];
    if (!enrichVal) return;
    if (!merged[key] || (!hasAll12Langs(merged[key]) && hasAll12Langs(enrichVal))) {
      merged[key] = enrichVal;
    }
  };

  mergeField('worldview');
  mergeField('signatureWorks');
  mergeField('societalImpact');
  mergeField('relevanceToday');
  mergeField('relatedPeople');
  mergeField('relatedBooks');
  mergeField('relatedTopics');

  if (enrichment.timeline && (!merged.timeline || merged.timeline.length < 3)) {
    merged.timeline = enrichment.timeline;
  }
  if (enrichment.sources && hasFullUrls(enrichment.sources) && !hasFullUrls(merged.sources)) {
    merged.sources = enrichment.sources;
  } else if (enrichment.sources && !merged.sources?.length) {
    merged.sources = enrichment.sources;
  }

  return merged;
}

const ALL_MULTILINGUAL_FILLS: Record<string, PersonalityMultilingualFill> = {
  ...MULTILINGUAL_FILL_BATCH_1,
  ...MULTILINGUAL_FILL_BATCH_2,
  ...MULTILINGUAL_FILL_BATCH_3,
  ...MULTILINGUAL_FILL_BATCH_4_7
};

function mergeLocalizedTextFill(
  existing?: Partial<Record<Language, string>>,
  fill?: Record<Exclude<Language, 'en' | 'bn'>, string>
): Partial<Record<Language, string>> | undefined {
  if (!fill) return existing;
  const out: Partial<Record<Language, string>> = { ...(existing || {}) };
  for (const [lang, val] of Object.entries(fill) as Array<[Exclude<Language, 'en' | 'bn'>, string]>) {
    if (!out[lang] || !out[lang]!.trim()) out[lang] = val;
  }
  return out;
}

function mergeLocalizedListFill(
  existing?: Partial<Record<Language, string[]>>,
  fill?: Record<Exclude<Language, 'en' | 'bn'>, string[]>
): Partial<Record<Language, string[]>> | undefined {
  if (!fill) return existing;
  const out: Partial<Record<Language, string[]>> = { ...(existing || {}) };
  for (const [lang, val] of Object.entries(fill) as Array<[Exclude<Language, 'en' | 'bn'>, string[]]>) {
    if (!Array.isArray(out[lang]) || out[lang]!.length === 0) out[lang] = val;
  }
  return out;
}

function applyMultilingualFill(
  profile: PersonalityDeepProfile,
  fill?: PersonalityMultilingualFill
): PersonalityDeepProfile {
  if (!fill) return profile;
  const out: PersonalityDeepProfile = { ...profile };
  if (fill.worldview) out.worldview = mergeLocalizedTextFill(out.worldview, fill.worldview);
  if (fill.societalImpact) out.societalImpact = mergeLocalizedTextFill(out.societalImpact, fill.societalImpact);
  if (fill.signatureWorks) out.signatureWorks = mergeLocalizedListFill(out.signatureWorks, fill.signatureWorks);
  if (fill.lessonsLearned) out.lessonsLearned = mergeLocalizedListFill(out.lessonsLearned, fill.lessonsLearned);
  if (fill.relatedPeople) out.relatedPeople = mergeLocalizedListFill(out.relatedPeople, fill.relatedPeople);
  if (fill.relatedBooks) out.relatedBooks = mergeLocalizedListFill(out.relatedBooks, fill.relatedBooks);
  if (fill.relatedTopics) out.relatedTopics = mergeLocalizedListFill(out.relatedTopics, fill.relatedTopics);
  if (fill.timelineEvents && Array.isArray(out.timeline)) {
    out.timeline = out.timeline.map((item, idx) => {
      const evFill = fill.timelineEvents?.[idx];
      if (!evFill) return item;
      return {
        ...item,
        event: mergeLocalizedTextFill(item.event, evFill) as Record<Language, string>
      };
    });
  }
  return out;
}

const RAW_OFFICIAL_DEEP_PERSONALITY_PROFILES: Record<string, PersonalityDeepProfile> = {
  ...MULTILINGUAL_DEEP_PROFILES,
  ...BATCH_1_DEEP_PROFILES,
  ...BATCH_2_DEEP_PROFILES,
  ...BATCH_3_DEEP_PROFILES,
  ...BATCH_4_DEEP_PROFILES,
  ...BATCH_5_DEEP_PROFILES,
  ...BATCH_6_DEEP_PROFILES,
  ...BATCH_7_DEEP_PROFILES,
  ...BATCH_8_DEEP_PROFILES,
  ...BATCH_9A_DEEP_PROFILES,
  ...BATCH_9B_DEEP_PROFILES
};

export const OFFICIAL_DEEP_PERSONALITY_PROFILES: Record<string, PersonalityDeepProfile> = Object.fromEntries(
  Object.entries(RAW_OFFICIAL_DEEP_PERSONALITY_PROFILES).map(([id, profile]) => {
    const enriched = applyPersonalityEnrichment(profile, ALL_PERSONALITY_ENRICHMENTS[id]) || profile;
    return [id, applyMultilingualFill(enriched, ALL_MULTILINGUAL_FILLS[id])];
  })
);

/**
 * Retrieves or dynamically synthesizes a clean, non-duplicative deep profile for a personality.
 * Never fabricates unverified facts; for custom personalities without explicit deep fields,
 * it only populates what is reliably present in customDetail.deepProfile.
 */
export function getPersonalityDeepProfile(
  id: string,
  professionText: string = '',
  workText: string = '',
  customDeepProfile?: PersonalityDeepProfile
): PersonalityDeepProfile {
  const baseOfficial = OFFICIAL_DEEP_PERSONALITY_PROFILES[id];
  const storyOverride = PERSONALITY_STORY_OVERRIDES[id];
  const enrichment = ALL_PERSONALITY_ENRICHMENTS[id];
  const mergedBase: PersonalityDeepProfile | undefined = baseOfficial || storyOverride
    ? {
        ...(baseOfficial || {}),
        ...(storyOverride || {})
      }
    : undefined;
  const official = applyPersonalityEnrichment(mergedBase, enrichment);

  const detectedArchetype = detectPersonalityArchetype(
    professionText,
    workText,
    customDeepProfile?.archetype || official?.archetype
  );

  if (official && !customDeepProfile) {
    return {
      ...official,
      archetype: detectedArchetype
    };
  }

  if (official && customDeepProfile) {
    return {
      ...official,
      ...customDeepProfile,
      archetype: detectedArchetype
    };
  }

  return {
    archetype: detectedArchetype,
    ...(customDeepProfile || {})
  };
}

export interface BuildPersonalityArticleInput {
  language: Language;
  archetype: PersonalityArchetype;
  cleanEditorial?: boolean;
  customEssayMarkdown?: string;
  traitsTitle: string;
  workTitle: string;
  achievementsTitle: string;
  challengesTitle: string;
  legacyTitle: string;
  openingHookText?: string;
  whyImportantText?: string;
  lifeStoryText?: string;
  traitsText?: string;
  worldviewText?: string;
  workText?: string;
  signatureWorksList?: string[];
  coreIdeasList?: string[];
  achievementsList?: string[];
  timelineEvents?: Array<{ year: string; text: string }>;
  societalImpactText?: string;
  relevanceTodayText?: string;
  controversyText?: string;
  challengesText?: string;
  historicalNuanceText?: string;
  lessonsLearnedList?: string[];
  legacyText?: string;
}

const CLEAN_EDITORIAL_HEADINGS: Record<Language, {
  whyImportant: string;
  lifeStory: string;
  characterAndWorldview: string;
  worksByArchetype: Record<PersonalityArchetype, string>;
  ideasAndAchievements: string;
  timeline: string;
  impactAndRelevance: string;
  criticismAndContext: string;
  lessons: string;
}> = {
  bn: {
    whyImportant: 'পরিচয়',
    lifeStory: 'জীবনের গল্প',
    characterAndWorldview: 'চিন্তা ও দর্শন',
    worksByArchetype: {
      writer: 'প্রধান কাজ ও অবদান',
      scientist: 'প্রধান কাজ ও অবদান',
      political_leader: 'প্রধান কাজ ও অবদান',
      philosopher: 'প্রধান কাজ ও অবদান',
      artist: 'প্রধান কাজ ও অবদান',
      entrepreneur: 'প্রধান কাজ ও অবদান',
      general: 'প্রধান কাজ ও অবদান'
    },
    ideasAndAchievements: 'মূল ধারণা ও উল্লেখযোগ্য অর্জন',
    timeline: 'সময়রেখা',
    impactAndRelevance: 'প্রভাব ও আজকের প্রাসঙ্গিকতা',
    criticismAndContext: 'বিতর্ক ও সমালোচনা',
    lessons: 'শিক্ষা'
  },
  en: {
    whyImportant: 'Introduction',
    lifeStory: 'Life Story',
    characterAndWorldview: 'Ideas & Worldview',
    worksByArchetype: {
      writer: 'Major Literary & Musical Works',
      scientist: 'Key Research & Scientific Discoveries',
      political_leader: 'Defining Movements & Statecraft',
      philosopher: 'Major Philosophical Works',
      artist: 'Major Artworks & Creative Style',
      entrepreneur: 'Ventures & Innovations',
      general: 'Major Works & Contributions'
    },
    ideasAndAchievements: 'Core Ideas & Major Honors',
    timeline: 'Chronology of Key Events',
    impactAndRelevance: 'Societal Impact & Contemporary Relevance',
    criticismAndContext: 'Controversies & Criticism',
    lessons: 'Lessons'
  },
  hi: {
    whyImportant: 'परिचय',
    lifeStory: 'जीवन की कहानी',
    characterAndWorldview: 'विचार और दृष्टिकोण',
    worksByArchetype: {
      writer: 'प्रमुख साहित्यिक और संगीत कृतियाँ',
      scientist: 'प्रमुख शोध और वैज्ञानिक खोजें',
      political_leader: 'ऐतिहासिक आंदोलन और राष्ट्र-चिंतन',
      philosopher: 'प्रमुख दार्शनिक रचनाएँ',
      artist: 'प्रमुख कलाकृतियाँ और सृजन शैली',
      entrepreneur: 'उद्यम और नवाचार',
      general: 'प्रमुख कार्य और योगदान'
    },
    ideasAndAchievements: 'मूल विचार और प्रमुख सम्मान',
    timeline: 'जीवन की प्रमुख घटनाएँ',
    impactAndRelevance: 'सामाजिक प्रभाव और प्रासंगिकता',
    criticismAndContext: 'विवाद और आलोचना',
    lessons: 'सीख'
  },
  es: {
    whyImportant: 'Introducción',
    lifeStory: 'Historia de vida',
    characterAndWorldview: 'Ideas y cosmovisión',
    worksByArchetype: {
      writer: 'Principales Obras Literarias y Musicales',
      scientist: 'Investigaciones y Descubrimientos Clave',
      political_leader: 'Movimientos Históricos y Liderazgo',
      philosopher: 'Principales Obras Filosóficas',
      artist: 'Obras Maestras y Estilo Artístico',
      entrepreneur: 'Empresas e Innovaciones',
      general: 'Obras y Contribuciones Principales'
    },
    ideasAndAchievements: 'Ideas Centrales y Reconocimientos',
    timeline: 'Cronología de Hechos Clave',
    impactAndRelevance: 'Impacto Social y Vigencia Actual',
    criticismAndContext: 'Controversias y críticas',
    lessons: 'Lecciones'
  },
  ru: {
    whyImportant: 'Введение',
    lifeStory: 'История жизни',
    characterAndWorldview: 'Идеи и мировоззрение',
    worksByArchetype: {
      writer: 'Главные литературные и музыкальные труды',
      scientist: 'Ключевые исследования и открытия',
      political_leader: 'Исторические движения и политика',
      philosopher: 'Основные философские труды',
      artist: 'Главные произведения и творческий стиль',
      entrepreneur: 'Проекты и инновации',
      general: 'Основные труды и вклад'
    },
    ideasAndAchievements: 'Ключевые идеи и награды',
    timeline: 'Хронология ключевых событий',
    impactAndRelevance: 'Влияние на общество и актуальность',
    criticismAndContext: 'Споры и критика',
    lessons: 'Уроки'
  },
  zh: {
    whyImportant: '简介',
    lifeStory: '生平故事',
    characterAndWorldview: '思想与观念',
    worksByArchetype: {
      writer: '代表性文学与音乐作品',
      scientist: '核心研究与科学发现',
      political_leader: '历史运动与治国思想',
      philosopher: '主要哲学著作与思想体系',
      artist: '代表艺术作品与创作风格',
      entrepreneur: '创业历程与技术创新',
      general: '主要著作与重要贡献'
    },
    ideasAndAchievements: '核心思想与重要荣誉',
    timeline: '生平重要大事记',
    impactAndRelevance: '社会影响与当代价值',
    criticismAndContext: '争议与批评',
    lessons: '启发'
  },
  ar: {
    whyImportant: 'مقدمة',
    lifeStory: 'قصة الحياة',
    characterAndWorldview: 'الأفكار والرؤية',
    worksByArchetype: {
      writer: 'أبرز الأعمال الأدبية والموسيقية',
      scientist: 'الأبحاث والاكتشافات العلمية الرائدة',
      political_leader: 'الحركات التاريخية والفكر السياسي',
      philosopher: 'المؤلفات والمذاهب الفلسفية',
      artist: 'أهم الأعمال الفنية والأسلوب الإبداعي',
      entrepreneur: 'المشاريع والابتكارات الرائدة',
      general: 'الأعمال والإسهامات الرئيسية'
    },
    ideasAndAchievements: 'الأفكار الجوهرية وأبرز الأوسمة',
    timeline: 'التسلسل الزمني لأهم الأحداث',
    impactAndRelevance: 'الأثر المجتمعي والأهمية المعاصرة',
    criticismAndContext: 'الجدل والانتقادات',
    lessons: 'دروس'
  },
  fr: {
    whyImportant: 'Introduction',
    lifeStory: 'Histoire de vie',
    characterAndWorldview: 'Idées et vision du monde',
    worksByArchetype: {
      writer: 'Œuvres Littéraires et Musicales Majeures',
      scientist: 'Recherches et Découvertes Scientifiques',
      political_leader: 'Mouvements Historiques et Pensée Politique',
      philosopher: 'Œuvres Philosophiques Majeures',
      artist: 'Chefs-d\'œuvre et Style Artistique',
      entrepreneur: 'Entreprises et Innovations',
      general: 'Travaux et Contributions Majeures'
    },
    ideasAndAchievements: 'Idées Clés et Distinctions',
    timeline: 'Chronologie des Événements Clés',
    impactAndRelevance: 'Impact Social et Pertinence Actuelle',
    criticismAndContext: 'Controverses et critiques',
    lessons: 'Leçons'
  },
  pt: {
    whyImportant: 'Introdução',
    lifeStory: 'História de vida',
    characterAndWorldview: 'Ideias e visão de mundo',
    worksByArchetype: {
      writer: 'Principais Obras Literárias e Musicais',
      scientist: 'Pesquisas e Descobertas Científicas',
      political_leader: 'Movimentos Históricos e Liderança',
      philosopher: 'Principais Obras Filosóficas',
      artist: 'Obras de Arte e Estilo Criativo',
      entrepreneur: 'Empreendimentos e Inovações',
      general: 'Principais Obras e Contribuições'
    },
    ideasAndAchievements: 'Ideias Centrais e Reconhecimentos',
    timeline: 'Cronologia dos Principais Eventos',
    impactAndRelevance: 'Impacto Social e Relevância Atual',
    criticismAndContext: 'Controvérsias e críticas',
    lessons: 'Lições'
  },
  de: {
    whyImportant: 'Einleitung',
    lifeStory: 'Lebensgeschichte',
    characterAndWorldview: 'Ideen und Weltbild',
    worksByArchetype: {
      writer: 'Bedeutende literarische und musikalische Werke',
      scientist: 'Forschung und wissenschaftliche Entdeckungen',
      political_leader: 'Historische Bewegungen und Staatskunst',
      philosopher: 'Philosophische Hauptwerke',
      artist: 'Meisterwerke und künstlerischer Stil',
      entrepreneur: 'Unternehmungen und Innovationen',
      general: 'Hauptwerke und Beiträge'
    },
    ideasAndAchievements: 'Kernideen und Auszeichnungen',
    timeline: 'Chronologie wichtiger Lebensstationen',
    impactAndRelevance: 'Gesellschaftlicher Einfluss und Aktualität',
    criticismAndContext: 'Kontroversen und Kritik',
    lessons: 'Lehren'
  },
  ja: {
    whyImportant: '紹介',
    lifeStory: '生涯の物語',
    characterAndWorldview: '思想と考え方',
    worksByArchetype: {
      writer: '主要な文学・音楽作品',
      scientist: '主な研究と科学的発見',
      political_leader: '歴史的運動と政治思想',
      philosopher: '主要な哲学著作と思想',
      artist: '代表作と芸術スタイル',
      entrepreneur: '事業とイノベーション',
      general: '主な業績と貢献'
    },
    ideasAndAchievements: '中心思想と主な栄誉',
    timeline: '生涯の主な出来事',
    impactAndRelevance: '社会的影響と現代的意義',
    criticismAndContext: '論争と批判',
    lessons: '学び'
  },
  ko: {
    whyImportant: '소개',
    lifeStory: '삶의 이야기',
    characterAndWorldview: '사상과 관점',
    worksByArchetype: {
      writer: '주요 문학 및 음악 작품',
      scientist: '핵심 연구와 과학적 발견',
      political_leader: '역사적 운동과 정치 사상',
      philosopher: '주요 철학 저서와 사상',
      artist: '대표 예술 작품과 창작 스타일',
      entrepreneur: '창업 여정과 기술 혁신',
      general: '주요 업적과 공헌'
    },
    ideasAndAchievements: '핵심 사상과 주요 영예',
    timeline: '생애 주요 연표',
    impactAndRelevance: '사회적 영향과 현대적 가치',
    criticismAndContext: '논쟁과 비판',
    lessons: '교훈'
  }
};

/**
 * Builds a clean, cohesive, story-first Markdown essay (~600–1200 words scale in Bengali)
 * following the 9-point editorial standard with zero cross-section repetition.
 * Optional sections (ideas, timeline, impact, controversy, lessons) render only when present.
 */
export function buildPersonalityArticleMarkdown(input: BuildPersonalityArticleInput): string {
  const {
    language,
    archetype,
    cleanEditorial = true,
    customEssayMarkdown,
    traitsTitle,
    workTitle,
    achievementsTitle,
    challengesTitle,
    legacyTitle,
    openingHookText = '',
    whyImportantText = '',
    lifeStoryText = '',
    traitsText = '',
    worldviewText = '',
    workText = '',
    signatureWorksList = [],
    coreIdeasList = [],
    achievementsList = [],
    timelineEvents = [],
    societalImpactText = '',
    relevanceTodayText = '',
    controversyText = '',
    challengesText = '',
    historicalNuanceText = '',
    lessonsLearnedList = [],
    legacyText = ''
  } = input;

  // If the personality has a full Markdown essay with topic headings (`## `), render it directly
  if (customEssayMarkdown && /(?:^|\n)##\s+\S/.test(customEssayMarkdown.trim())) {
    return customEssayMarkdown.trim();
  }

  const labels = DEEP_PERSONALITY_LABELS[language] || DEEP_PERSONALITY_LABELS.en;
  const cleanH = cleanEditorial ? (CLEAN_EDITORIAL_HEADINGS[language] || CLEAN_EDITORIAL_HEADINGS.en) : undefined;
  const stripParens = (s: string) => s.replace(/\s*\([^)]*\)/g, '').replace(/[?？]$/g, '').trim();

  const localizeTimelineYear = (yearStr: string): string => {
    const trimmed = yearStr.trim();
    if (language !== 'bn') return trimmed;
    const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return trimmed.replace(/[0-9]/g, d => bnDigits[Number(d)]);
  };

  const formatEditorialBullet = (raw: string): string => {
    const cleaned = raw.trim().replace(/^[*•-]\s*/, '').trim();
    if (!cleaned) return '';
    if (cleaned.startsWith('**')) return `* ${cleaned}`;
    const dashIdx = cleaned.indexOf(' — ');
    const asciiColonIdx = cleaned.indexOf(':');
    const fullColonIdx = cleaned.indexOf('：');
    const colonIdx = asciiColonIdx > 0 && (fullColonIdx === -1 || asciiColonIdx < fullColonIdx)
      ? asciiColonIdx
      : fullColonIdx;
    if (dashIdx > 0 && (colonIdx === -1 || dashIdx < colonIdx)) {
      const head = cleaned.slice(0, dashIdx).trim();
      const tail = cleaned.slice(dashIdx + 3).trim();
      return `* **${head}** — ${tail}`;
    }
    if (colonIdx > 0 && colonIdx < 80) {
      const head = cleaned.slice(0, colonIdx).trim();
      const colonChar = cleaned[colonIdx];
      const tail = cleaned.slice(colonIdx + 1).trim();
      return `* **${head}${colonChar}** ${tail}`;
    }
    return `* ${cleaned}`;
  };

  // Deduplicate exact normalized paragraphs/sentences across sections
  const seenBlocks = new Set<string>();
  const claimUniqueParagraph = (raw: string): string => {
    const trimmed = raw.trim();
    if (!trimmed) return '';
    const norm = trimmed.toLowerCase().replace(/[\s।.,!?;:'"“”()—-]+/g, ' ').trim();
    if (norm.length > 20 && seenBlocks.has(norm)) return '';
    if (norm.length > 20) seenBlocks.add(norm);
    return trimmed;
  };

  const sections: string[] = [];

  // 1. Introduction (পরিচয়)
  const openingSummary = claimUniqueParagraph(whyImportantText.trim() || legacyText.trim());
  if (openingSummary) {
    const h1 = cleanH ? cleanH.whyImportant : (cleanEditorial ? stripParens(labels.whyImportantTitle) : labels.whyImportantTitle);
    sections.push(`## ${h1}\n\n${openingSummary}`);
  }

  // 2. Life Story (জীবনের গল্প): Unique opening hook + flowing chronological narrative
  const storyParagraphs: string[] = [];
  if (lifeStoryText.trim()) {
    const hook = claimUniqueParagraph(openingHookText);
    if (hook) storyParagraphs.push(hook);
    lifeStoryText
      .split(/\n{2,}/)
      .map(claimUniqueParagraph)
      .filter(Boolean)
      .forEach(p => storyParagraphs.push(p));

    if (storyParagraphs.length > 0) {
      const hStory = cleanH ? cleanH.lifeStory : (language === 'bn' ? 'জীবনের গল্প' : 'Life Story');
      sections.push(`## ${hStory}\n\n${storyParagraphs.join('\n\n')}`);
    }
  } else {
    // Legacy custom profiles without lifeStoryText fall back to traits + hook
    const hook = claimUniqueParagraph(openingHookText);
    if (hook) storyParagraphs.push(hook);
    const t = claimUniqueParagraph(traitsText);
    if (t) storyParagraphs.push(t);
    if (storyParagraphs.length > 0) {
      const hFallback = cleanH ? cleanH.lifeStory : traitsTitle;
      sections.push(`## ${hFallback}\n\n${storyParagraphs.join('\n\n')}`);
    }
  }

  // 3. Major Works & Contributions (প্রধান কাজ ও অবদান)
  const workHeading = cleanH
    ? (cleanH.worksByArchetype[archetype] || cleanH.worksByArchetype.general)
    : signatureWorksList.length > 0
    ? (labels.signatureWorksTitle[archetype] || labels.signatureWorksTitle.general)
    : workTitle;
  const workParts: string[] = [];
  const wText = claimUniqueParagraph(workText);
  if (wText) {
    workParts.push(wText);
  }
  if (signatureWorksList.length > 0) {
    workParts.push(signatureWorksList.map(formatEditorialBullet).filter(Boolean).join('\n'));
  }
  if (workParts.length > 0) {
    sections.push(`## ${workHeading}\n\n${workParts.join('\n\n')}`);
  }

  // 4. Optional Ideas & Worldview (চিন্তা ও দর্শন)
  const ideaParts: string[] = [];
  const wView = claimUniqueParagraph(worldviewText);
  if (wView) {
    ideaParts.push(wView);
  }
  const combinedIdeasAndHonors: string[] = [];
  const seenNormalized = new Set<string>();
  const addUniqueBullet = (text: string) => {
    const cleaned = text.trim();
    if (!cleaned) return;
    const norm = cleaned.toLowerCase().slice(0, 36);
    if (!seenNormalized.has(norm)) {
      seenNormalized.add(norm);
      combinedIdeasAndHonors.push(formatEditorialBullet(cleaned));
    }
  };
  if (coreIdeasList.length > 0) {
    coreIdeasList.forEach(addUniqueBullet);
  } else {
    achievementsList.forEach(addUniqueBullet);
  }
  if (combinedIdeasAndHonors.length > 0) {
    ideaParts.push(combinedIdeasAndHonors.join('\n'));
  }
  if (ideaParts.length > 0) {
    const ideasHeading = cleanH
      ? cleanH.characterAndWorldview
      : coreIdeasList.length > 0
      ? stripParens(labels.coreIdeasTitle[archetype] || labels.coreIdeasTitle.general)
      : achievementsTitle;
    sections.push(`## ${ideasHeading}\n\n${ideaParts.join('\n\n')}`);
  }

  // 5. Optional Chronological Timeline (সময়রেখা)
  if (timelineEvents.length > 0) {
    const timelineLines = timelineEvents.map(ev => `* **${localizeTimelineYear(ev.year)}:** ${ev.text.trim()}`);
    const h5 = cleanH ? cleanH.timeline : (cleanEditorial ? stripParens(labels.timelineTitle) : labels.timelineTitle);
    sections.push(`## ${h5}\n\n${timelineLines.join('\n')}`);
  }

  // 6. Optional Impact & Relevance Today (প্রভাব ও আজকের প্রাসঙ্গিকতা)
  const impactParagraphs: string[] = [];
  const sImpact = claimUniqueParagraph(societalImpactText);
  if (sImpact) impactParagraphs.push(sImpact);
  const rToday = claimUniqueParagraph(relevanceTodayText);
  if (rToday) impactParagraphs.push(rToday);
  if (
    impactParagraphs.length === 0 &&
    legacyText.trim() &&
    legacyText.trim() !== whyImportantText.trim()
  ) {
    const leg = claimUniqueParagraph(legacyText);
    if (leg) impactParagraphs.push(leg);
  }
  if (impactParagraphs.length > 0) {
    const impactHeading = cleanH
      ? cleanH.impactAndRelevance
      : societalImpactText.trim()
      ? labels.societalImpactTitle
      : legacyTitle;
    sections.push(`## ${impactHeading}\n\n${impactParagraphs.join('\n\n')}`);
  }

  // 7. Optional Controversies & Criticism (বিতর্ক ও সমালোচনা)
  // Prefer dedicated balanced controversySummary; do not force empty/personal-grief blocks.
  const nuanceParagraphs: string[] = [];
  if (controversyText.trim()) {
    const c = claimUniqueParagraph(controversyText);
    if (c) nuanceParagraphs.push(c);
  } else {
    const hn = claimUniqueParagraph(historicalNuanceText);
    if (hn) nuanceParagraphs.push(hn);
    else if (!lifeStoryText.trim()) {
      // Only include legacy challengesText for older custom profiles without rewritten lifeStory
      const ch = claimUniqueParagraph(challengesText);
      if (ch) nuanceParagraphs.push(ch);
    }
  }
  if (nuanceParagraphs.length > 0) {
    const h7 = cleanH ? cleanH.criticismAndContext : challengesTitle;
    sections.push(`## ${h7}\n\n${nuanceParagraphs.join('\n\n')}`);
  }

  // 8. Optional Lessons (শিক্ষা)
  if (lessonsLearnedList.length > 0) {
    const lessonBullets = lessonsLearnedList.map(formatEditorialBullet).filter(Boolean).join('\n');
    const h8 = cleanH ? cleanH.lessons : (cleanEditorial ? stripParens(labels.lessonsTitle) : labels.lessonsTitle);
    sections.push(`## ${h8}\n\n${lessonBullets}`);
  }

  return sections.join('\n\n');
}


