import type { Language } from '../../types';
import { ATOMIC_HABITS_SUMMARY } from './atomicHabits';
import { GITANJALI_SUMMARY } from './gitanjali';
import { THE_ALCHEMIST_SUMMARY } from './theAlchemist';
import { SAPIENS_SUMMARY } from './sapiens';
import { THINK_AND_GROW_RICH_SUMMARY } from './thinkAndGrowRich';
import { PSYCHOLOGY_OF_MONEY_SUMMARY } from './psychologyOfMoney';
import { IKIGAI_SUMMARY } from './ikigai';
import { DEEP_WORK_SUMMARY } from './deepWork';
import { MANS_SEARCH_FOR_MEANING_SUMMARY } from './mansSearchForMeaning';
import { MEDITATIONS_SUMMARY } from './meditations';
import { SEVEN_HABITS_SUMMARY } from './sevenHabits';

export {
  ATOMIC_HABITS_SUMMARY,
  GITANJALI_SUMMARY,
  THE_ALCHEMIST_SUMMARY,
  SAPIENS_SUMMARY,
  THINK_AND_GROW_RICH_SUMMARY,
  PSYCHOLOGY_OF_MONEY_SUMMARY,
  IKIGAI_SUMMARY,
  DEEP_WORK_SUMMARY,
  MANS_SEARCH_FOR_MEANING_SUMMARY,
  MEDITATIONS_SUMMARY,
  SEVEN_HABITS_SUMMARY,
};

export const ALL_MODULAR_BOOK_SUMMARIES: Record<string, Record<Language, string>> = {
  'book-atomic-habits': ATOMIC_HABITS_SUMMARY,
  'book-gitanjali': GITANJALI_SUMMARY,
  'book-the-alchemist': THE_ALCHEMIST_SUMMARY,
  'book-sapiens': SAPIENS_SUMMARY,
  'book-think-and-grow-rich': THINK_AND_GROW_RICH_SUMMARY,
  'book-psychology-of-money': PSYCHOLOGY_OF_MONEY_SUMMARY,
  'book-ikigai': IKIGAI_SUMMARY,
  'book-deep-work': DEEP_WORK_SUMMARY,
  'book-mans-search-for-meaning': MANS_SEARCH_FOR_MEANING_SUMMARY,
  'book-meditations': MEDITATIONS_SUMMARY,
  'book-7-habits': SEVEN_HABITS_SUMMARY,
};
