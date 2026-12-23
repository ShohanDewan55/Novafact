import type { SubjectTopic, TranslatedString } from '../types';

export interface SubjectLevelMeta {
  levelNumber: number;
  topicId: string;
  title: TranslatedString;
  description: TranslatedString;
}

export const PHYSICS_LEVELS: SubjectLevelMeta[] = [
  {
    levelNumber: 1,
    topicId: 'physics-level-1',
    title: {
      bn: 'ফিজিক্সের সাথে পরিচয়',
      en: 'Introduction to Physics',
    },
    description: {
      bn: 'ফিজিক্স আসলে কী, প্রকৃতি কীভাবে নিয়ম মেনে চলে এবং কেন এই বিষয়টি আমাদের চারপাশের জগৎ বোঝার প্রথম চাবিকাঠি।',
      en: 'What physics truly is, how nature follows order, and why it is the key to understanding the world around us.',
    },
  },
  {
    levelNumber: 2,
    topicId: 'physics-level-2',
    title: {
      bn: 'মহাবিশ্বের মৌলিক উপাদান',
      en: 'Foundations of the Physical World',
    },
    description: {
      bn: 'আমাদের চারপাশের সবকিছু যে তিনটি মূল ভিত্তির ওপর দাঁড়িয়ে আছে — বস্তু (পদার্থ), স্থান এবং সময়।',
      en: 'The three fundamental pillars upon which everything around us exists — matter, space, and time.',
    },
  },
  {
    levelNumber: 3,
    topicId: 'physics-level-3',
    title: {
      bn: 'গতি, বল ও শক্তি',
      en: 'Motion, Force & Energy',
    },
    description: {
      bn: 'বস্তু কেন নড়াচড়া করে, কীভাবে থামে এবং দৈনন্দিন জীবনে বল ও শক্তি কীভাবে কাজ করে তার সহজ ধারণা।',
      en: 'Why objects move or stop, and how force, gravity, friction, and energy work in everyday life.',
    },
  },
  {
    levelNumber: 4,
    topicId: 'physics-level-4',
    title: {
      bn: 'শব্দ, আলো, তাপ ও বিদ্যুৎ',
      en: 'Sound, Light, Heat & Electricity',
    },
    description: {
      bn: 'আমরা কীভাবে শুনি, কীভাবে দেখি, গরম-ঠান্ডা অনুভব করি এবং ঘরের বিদ্যুৎ কীভাবে কাজ করে।',
      en: 'How we hear sound, see light, feel heat, and use electricity and magnetism in daily life.',
    },
  },
  {
    levelNumber: 5,
    topicId: 'physics-level-5',
    title: {
      bn: 'পরিমাপ পদ্ধতি ও ফিজিক্সের দিগন্ত',
      en: 'Measurement & The Horizon of Physics',
    },
    description: {
      bn: 'জটিল অঙ্ক বা সমীকরণ ছাড়াই পরিমাপ, একক ও সূত্রের মূল ধারণা এবং আধুনিক প্রযুক্তিতে ফিজিক্সের ভূমিকা।',
      en: 'Understanding measurement, units, and the role of formulas without complex math, plus modern applications.',
    },
  },
];

export const PHYSICS_TOPICS: SubjectTopic[] = PHYSICS_LEVELS.map((lvl) => ({
  id: lvl.topicId,
  subjectId: 'physics',
  order: lvl.levelNumber,
  topicNumber: lvl.levelNumber,
  level: {
    number: lvl.levelNumber,
    name: lvl.title,
    description: lvl.description,
  },
  title: lvl.title,
  subtitle: lvl.description,
  content: {
    bn: 'এই লেভেলের বিস্তারিত বিষয়বস্তু পরবর্তী পর্যায়ে সংযোজন করা হবে।',
    en: 'Detailed content for this level will be added in the next stage.',
  },
}));
