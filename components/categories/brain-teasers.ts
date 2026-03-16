import type { Category } from '../../types';

export const brainTeasersCategory: Category = {
  id: 'brain-teasers',
  en: 'Knowledge Quizzes',
  bn: 'জ্ঞানমূলক প্রশ্ন',
  ru: 'Интеллектуальные викторины',
  es: 'Cuestionarios de conocimiento',
  zh: '知识问答',
  hi: 'ज्ञान प्रश्नोत्तरी',
  ar: 'مسابقات المعرفة',
  fr: 'Quiz de connaissances',
  pt: 'Quizzes de Conhecimento',
  de: 'Wissensquiz',
  ja: '知識クイズ',
  ko: '지식 퀴즈',
  promptModifier:
    "Your goal is to generate 3 IQ-based brain teasers or riddles of varying difficulty. These should be solvable with general knowledge and logic, not specialized expertise. Format each fact string like this: 'Question: [The question text]? Answer: [The answer text]'.",
};