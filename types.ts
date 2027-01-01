export type View = 'home' | 'category' | 'history' | 'favorites' | 'admin' | 'learn' | 'subjects' | 'explore' | 'subject-detail' | 'topic-detail' | 'creature-detail';
export type Theme = 'light' | 'dark';

export interface FactReadStats {
  total: number;
  dailyLog: {
    [date: string]: string[];
  };
}

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role?: 'admin' | 'user';
  status?: 'active' | 'blocked';
  credits?: number;
  factReadStats?: FactReadStats;
}

export type PersonalityArchetype =
  | 'writer'
  | 'scientist'
  | 'political_leader'
  | 'philosopher'
  | 'artist'
  | 'entrepreneur'
  | 'general';

export interface PersonalityTimelineMilestone {
  year: string;
  event: TranslatedString;
}

export interface PersonalitySourceRef {
  title: string;
  authorOrOrg?: string;
  year?: string;
  url?: string;
  verifiedDate?: string;
  note?: TranslatedString;
}

export interface PersonalityDeepProfile {
  archetype?: PersonalityArchetype;
  isLiving?: boolean;
  asOfDate?: string;
  openingHook?: TranslatedString;
  whyImportant?: TranslatedString;
  lifeStory?: TranslatedString;
  worldview?: TranslatedString;
  signatureWorks?: Record<string, string[] | undefined>;
  coreIdeas?: Record<string, string[] | undefined>;
  majorEvents?: TranslatedString;
  timeline?: PersonalityTimelineMilestone[];
  societalImpact?: TranslatedString;
  relevanceToday?: TranslatedString;
  lessonsLearned?: Record<string, string[] | undefined>;
  controversySummary?: TranslatedString;
  historicalNuance?: TranslatedString;
  relatedPeople?: Record<string, string[] | undefined>;
  relatedBooks?: Record<string, string[] | undefined>;
  relatedTopics?: Record<string, string[] | undefined>;
  sources?: PersonalitySourceRef[];
}

export interface PersonalityDetail {
  biodata: {
    lifespan: TranslatedString;
    profession: TranslatedString;
    nationality: TranslatedString;
    keyContribution: TranslatedString;
  };
  personalityTraits: TranslatedString;
  mainWork: TranslatedString;
  achievements: {
    en?: string[];
    bn?: string[];
    ru?: string[];
    es?: string[];
    zh?: string[];
    hi?: string[];
    ar?: string[];
    fr?: string[];
    pt?: string[];
    de?: string[];
    ja?: string[];
    ko?: string[];
    [key: string]: string[] | undefined;
  };
  challengesAndCriticisms: TranslatedString;
  legacy: TranslatedString;
  deepProfile?: PersonalityDeepProfile;
}


export interface BookDetail {
  originalName?: TranslatedString;
  authorName?: TranslatedString;
  publishYear?: TranslatedString;
  publisher?: TranslatedString;
  originalLanguage?: TranslatedString;
  genre?: TranslatedString;
  purpose?: TranslatedString;
  mainTheme?: TranslatedString;
  chapterStructure?: TranslatedString;
  targetAudience?: TranslatedString;
  keyIdeas?: TranslatedString;
  historicalImportance?: TranslatedString;
  purchaseLink?: string;
}

export interface Fact {
  id: string;
  text: TranslatedString;
  category: string; // The English name of the category
  date?: string; // Optional: For news facts, format YYY--MM-DD
  imageUrl?: string;
  title?: TranslatedString;
  subtitle?: TranslatedString;
  personalityDetail?: PersonalityDetail;
  bookDetail?: BookDetail;
  purchaseLink?: string;
  createdAt?: string;
}


export type Language = 'en' | 'bn' | 'ru' | 'es' | 'zh' | 'hi' | 'ar' | 'fr' | 'pt' | 'de' | 'ja' | 'ko';

export interface Category {
  id: string;
  en: string;
  bn: string;
  ru: string;
  es: string;
  zh: string;
  hi: string;
  ar: string;
  fr: string;
  pt: string;
  de: string;
  ja: string;
  ko: string;
  promptModifier?: string;
}

export type TranslatedString = Partial<{
  en: string; // English
  bn: string; // Bengali
  ru: string; // Russian
  es: string; // Spanish
  zh: string; // Mandarin Chinese
  hi: string; // Hindi
  ar: string; // Arabic
  fr: string; // French
  pt: string; // Portuguese
  de: string; // German
  ja: string; // Japanese
  ko: string; // Korean
}>;

export type HistoryData = Record<string, Fact[]>;

export interface Source {
  uri: string;
  title: string;
  factNumber?: number;
}

export interface TimelineItem {
  period: string;
  description: string;
}

export interface ViewpointItem {
  title: string;
  explanation: string;
  description?: string;
}

export interface DeepResearchData {
  topic?: string;
  summary?: string;
  detailedAnalysis?: string;
  keyFacts?: string[];
  context?: string;
  timeline?: TimelineItem[];
  viewpoints?: ViewpointItem[];
  sources: Source[];
}

export type ExplanationState = { text: string; loading: boolean; error: string | null };
export type ResearchState = { 
  content: string; 
  sources: Source[]; 
  loading: boolean; 
  error: string | null;
  structured?: DeepResearchData;
};

// Learn Section Data Models
export interface Subject {
  id: string;
  title: TranslatedString;
  icon: string;
  description: TranslatedString;
  categoryLabel?: TranslatedString;
}

export interface TopicLevelInfo {
  number?: number | string;
  name?: TranslatedString;
  description?: TranslatedString;
}

export interface TopicImageData {
  url?: string;
  alt?: TranslatedString;
  caption?: TranslatedString;
}

export interface TopicContentSectionItem {
  id?: string;
  heading?: TranslatedString;
  body: TranslatedString | TranslatedString[];
  bullets?: TranslatedString[];
  highlight?: TranslatedString;
}

export interface TopicRelatedConcept {
  id: string;
  title: TranslatedString;
  summary?: TranslatedString;
  topicId?: string; // Only set if an actual topic exists in the app
}

export interface TopicSourceReference {
  title: TranslatedString | string;
  publicationOrAuthor?: TranslatedString | string;
  url?: string;
  year?: string;
}

export interface SubjectTopic {
  id: string;
  subjectId: string;
  title: TranslatedString;
  content: TranslatedString;
  order: number;
  // Optional Universal Topic Card fields for flexible content architecture
  topicNumber?: number | string;
  subtitle?: TranslatedString;
  categoryLabel?: TranslatedString;
  level?: TopicLevelInfo;
  image?: TopicImageData;
  mainExplanation?: TranslatedString | TranslatedString[];
  observations?: TopicContentSectionItem | TranslatedString;
  realWorldExamples?: TopicContentSectionItem | TranslatedString | TranslatedString[];
  conceptExplanation?: TopicContentSectionItem | TopicContentSectionItem[] | TranslatedString;
  simpleMeasurements?: TopicContentSectionItem | TranslatedString;
  importantInformation?: TopicContentSectionItem | TranslatedString;
  relatedConcepts?: TopicRelatedConcept[];
  additionalInformation?: TopicContentSectionItem | TranslatedString;
  moreExamples?: TopicContentSectionItem | TranslatedString | TranslatedString[];
  interestingFacts?: TranslatedString[];
  sources?: TopicSourceReference[];
}

export interface CreatureBiodata {
  lifespan: TranslatedString;
  habitat: TranslatedString;
  diet: TranslatedString;
  socialLife: TranslatedString;
  specialTraits: TranslatedString;
}

export interface CreatureOptimalView {
  angleType: 'side' | 'front';
  angleLabel: TranslatedString;
  imageUrl: string;
  observationNote: TranslatedString;
}

export type AnimalType = 'quadruped' | 'human' | 'bird' | 'marine' | 'reptile' | 'auto' | 'default';

export interface Creature {
  id: string;
  name: TranslatedString;
  scientificName: string;
  icon: string;
  animalType?: AnimalType;
  imageUrl?: string;
  taxonomicClass?: string;
  categoryTag?: TranslatedString;
  optimalView?: CreatureOptimalView;
  biodata: CreatureBiodata;
  interestingFacts: TranslatedString[];
}