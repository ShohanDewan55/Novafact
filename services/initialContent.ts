import type { Fact } from '../types';
import { MULTILINGUAL_PERSONALITIES, MULTILINGUAL_BOOKS } from './multilingualOfficialData';
import { MULTILINGUAL_BOOK_DETAILS, MULTILINGUAL_BOOK_SUMMARIES } from './multilingualBookSummaries';
import { BATCH_1_IDS } from './officialPersonalitiesBatch1';
import { BATCH_2_IDS } from './officialPersonalitiesBatch2';
import { BATCH_3_IDS } from './officialPersonalitiesBatch3';
import { BATCH_4_IDS } from './officialPersonalitiesBatch4';
import { BATCH_5_IDS } from './officialPersonalitiesBatch5';
import { BATCH_6_IDS } from './officialPersonalitiesBatch6';
import { BATCH_7_IDS } from './officialPersonalitiesBatch7';
import { BATCH_8_IDS } from './officialPersonalitiesBatch8';
import { BATCH_9A_IDS } from './officialPersonalitiesBatch9a';
import { BATCH_9B_IDS } from './officialPersonalitiesBatch9b';

export const DEFAULT_CUSTOM_FACTS: Fact[] = [
  // -------------------------------------------------------------
  // Great Personalities (All 12 Languages Supported)
  // -------------------------------------------------------------
  {
    id: 'pers-kazi-nazrul',
    category: 'Great Personalities',
    title: MULTILINGUAL_PERSONALITIES['pers-kazi-nazrul'].title,
    subtitle: MULTILINGUAL_PERSONALITIES['pers-kazi-nazrul'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    personalityDetail: MULTILINGUAL_PERSONALITIES['pers-kazi-nazrul'] as any,
    text: MULTILINGUAL_PERSONALITIES['pers-kazi-nazrul'].personalityTraits
  },
  {
    id: 'pers-tagore',
    category: 'Great Personalities',
    title: MULTILINGUAL_PERSONALITIES['pers-tagore'].title,
    subtitle: MULTILINGUAL_PERSONALITIES['pers-tagore'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    personalityDetail: MULTILINGUAL_PERSONALITIES['pers-tagore'] as any,
    text: MULTILINGUAL_PERSONALITIES['pers-tagore'].personalityTraits
  },
  {
    id: 'pers-einstein',
    category: 'Great Personalities',
    title: MULTILINGUAL_PERSONALITIES['pers-einstein'].title,
    subtitle: MULTILINGUAL_PERSONALITIES['pers-einstein'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    personalityDetail: MULTILINGUAL_PERSONALITIES['pers-einstein'] as any,
    text: MULTILINGUAL_PERSONALITIES['pers-einstein'].personalityTraits
  },
  {
    id: 'pers-apjadbul',
    category: 'Great Personalities',
    title: MULTILINGUAL_PERSONALITIES['pers-apjadbul'].title,
    subtitle: MULTILINGUAL_PERSONALITIES['pers-apjadbul'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    personalityDetail: MULTILINGUAL_PERSONALITIES['pers-apjadbul'] as any,
    text: MULTILINGUAL_PERSONALITIES['pers-apjadbul'].personalityTraits
  },
  ...BATCH_1_IDS.map((id) => ({
    id,
    category: 'Great Personalities' as const,
    title: MULTILINGUAL_PERSONALITIES[id].title,
    subtitle: MULTILINGUAL_PERSONALITIES[id].subtitle,
    imageUrl: '',
    date: '2026-12-30',
    personalityDetail: MULTILINGUAL_PERSONALITIES[id] as any,
    text: MULTILINGUAL_PERSONALITIES[id].personalityTraits
  })),
  ...BATCH_2_IDS.map((id) => ({
    id,
    category: 'Great Personalities' as const,
    title: MULTILINGUAL_PERSONALITIES[id].title,
    subtitle: MULTILINGUAL_PERSONALITIES[id].subtitle,
    imageUrl: '',
    date: '2026-12-30',
    personalityDetail: MULTILINGUAL_PERSONALITIES[id] as any,
    text: MULTILINGUAL_PERSONALITIES[id].personalityTraits
  })),
  ...BATCH_3_IDS.map((id) => ({
    id,
    category: 'Great Personalities' as const,
    title: MULTILINGUAL_PERSONALITIES[id].title,
    subtitle: MULTILINGUAL_PERSONALITIES[id].subtitle,
    imageUrl: '',
    date: '2026-12-30',
    personalityDetail: MULTILINGUAL_PERSONALITIES[id] as any,
    text: MULTILINGUAL_PERSONALITIES[id].personalityTraits
  })),
  ...BATCH_4_IDS.map((id) => ({
    id,
    category: 'Great Personalities' as const,
    title: MULTILINGUAL_PERSONALITIES[id].title,
    subtitle: MULTILINGUAL_PERSONALITIES[id].subtitle,
    imageUrl: '',
    date: '2026-12-30',
    personalityDetail: MULTILINGUAL_PERSONALITIES[id] as any,
    text: MULTILINGUAL_PERSONALITIES[id].personalityTraits
  })),
  ...BATCH_5_IDS.map((id) => ({
    id,
    category: 'Great Personalities' as const,
    title: MULTILINGUAL_PERSONALITIES[id].title,
    subtitle: MULTILINGUAL_PERSONALITIES[id].subtitle,
    imageUrl: '',
    date: '2026-12-31',
    personalityDetail: MULTILINGUAL_PERSONALITIES[id] as any,
    text: MULTILINGUAL_PERSONALITIES[id].personalityTraits
  })),
  ...BATCH_6_IDS.map((id) => ({
    id,
    category: 'Great Personalities' as const,
    title: MULTILINGUAL_PERSONALITIES[id].title,
    subtitle: MULTILINGUAL_PERSONALITIES[id].subtitle,
    imageUrl: '',
    date: '2026-12-31',
    personalityDetail: MULTILINGUAL_PERSONALITIES[id] as any,
    text: MULTILINGUAL_PERSONALITIES[id].personalityTraits
  })),
  ...BATCH_7_IDS.map((id) => ({
    id,
    category: 'Great Personalities' as const,
    title: MULTILINGUAL_PERSONALITIES[id].title,
    subtitle: MULTILINGUAL_PERSONALITIES[id].subtitle,
    imageUrl: '',
    date: '2026-12-31',
    personalityDetail: MULTILINGUAL_PERSONALITIES[id] as any,
    text: MULTILINGUAL_PERSONALITIES[id].personalityTraits
  })),
  ...[...BATCH_8_IDS, ...BATCH_9A_IDS, ...BATCH_9B_IDS].map((id) => ({
    id,
    category: 'Great Personalities' as const,
    title: MULTILINGUAL_PERSONALITIES[id].title,
    subtitle: MULTILINGUAL_PERSONALITIES[id].subtitle,
    imageUrl: '',
    date: '2026-12-31',
    personalityDetail: MULTILINGUAL_PERSONALITIES[id] as any,
    text: MULTILINGUAL_PERSONALITIES[id].personalityTraits
  })),

  // -------------------------------------------------------------
  // Book Summaries (All 12 Languages Supported)
  // -------------------------------------------------------------
  {
    id: 'book-atomic-habits',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-atomic-habits'].title,
    subtitle: MULTILINGUAL_BOOKS['book-atomic-habits'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-atomic-habits'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-atomic-habits']
  },
  {
    id: 'book-gitanjali',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-gitanjali'].title,
    subtitle: MULTILINGUAL_BOOKS['book-gitanjali'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-gitanjali'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-gitanjali']
  },
  {
    id: 'book-the-alchemist',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-the-alchemist'].title,
    subtitle: MULTILINGUAL_BOOKS['book-the-alchemist'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-the-alchemist'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-the-alchemist']
  },
  {
    id: 'book-sapiens',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-sapiens'].title,
    subtitle: MULTILINGUAL_BOOKS['book-sapiens'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-sapiens'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-sapiens']
  },
  {
    id: 'book-think-and-grow-rich',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-think-and-grow-rich'].title,
    subtitle: MULTILINGUAL_BOOKS['book-think-and-grow-rich'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-think-and-grow-rich'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-think-and-grow-rich']
  },
  {
    id: 'book-psychology-of-money',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-psychology-of-money'].title,
    subtitle: MULTILINGUAL_BOOKS['book-psychology-of-money'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-psychology-of-money'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-psychology-of-money']
  },
  {
    id: 'book-ikigai',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-ikigai'].title,
    subtitle: MULTILINGUAL_BOOKS['book-ikigai'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-ikigai'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-ikigai']
  },
  {
    id: 'book-deep-work',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-deep-work'].title,
    subtitle: MULTILINGUAL_BOOKS['book-deep-work'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-deep-work'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-deep-work']
  },
  {
    id: 'book-mans-search-for-meaning',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-mans-search-for-meaning'].title,
    subtitle: MULTILINGUAL_BOOKS['book-mans-search-for-meaning'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-mans-search-for-meaning'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-mans-search-for-meaning']
  },
  {
    id: 'book-meditations',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-meditations'].title,
    subtitle: MULTILINGUAL_BOOKS['book-meditations'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-meditations'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-meditations']
  },
  {
    id: 'book-7-habits',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-7-habits'].title,
    subtitle: MULTILINGUAL_BOOKS['book-7-habits'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-7-habits'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-7-habits']
  },
  {
    id: 'book-thinking-fast-and-slow',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-thinking-fast-and-slow'].title,
    subtitle: MULTILINGUAL_BOOKS['book-thinking-fast-and-slow'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-thinking-fast-and-slow'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-thinking-fast-and-slow']
  },
  {
    id: 'book-factfulness',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-factfulness'].title,
    subtitle: MULTILINGUAL_BOOKS['book-factfulness'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-factfulness'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-factfulness']
  },
  {
    id: 'book-cosmos',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-cosmos'].title,
    subtitle: MULTILINGUAL_BOOKS['book-cosmos'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-cosmos'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-cosmos']
  },
  {
    id: 'book-the-selfish-gene',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-the-selfish-gene'].title,
    subtitle: MULTILINGUAL_BOOKS['book-the-selfish-gene'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-the-selfish-gene'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-the-selfish-gene']
  },
  {
    id: 'book-demon-haunted-world',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-demon-haunted-world'].title,
    subtitle: MULTILINGUAL_BOOKS['book-demon-haunted-world'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-demon-haunted-world'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-demon-haunted-world']
  },
  {
    id: 'book-the-righteous-mind',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-the-righteous-mind'].title,
    subtitle: MULTILINGUAL_BOOKS['book-the-righteous-mind'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-the-righteous-mind'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-the-righteous-mind']
  },
  {
    id: 'book-1984',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-1984'].title,
    subtitle: MULTILINGUAL_BOOKS['book-1984'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-1984'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-1984']
  },
  {
    id: 'book-wealth-of-nations',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-wealth-of-nations'].title,
    subtitle: MULTILINGUAL_BOOKS['book-wealth-of-nations'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-wealth-of-nations'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-wealth-of-nations']
  },
  {
    id: 'book-how-to-win-friends',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-how-to-win-friends'].title,
    subtitle: MULTILINGUAL_BOOKS['book-how-to-win-friends'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-how-to-win-friends'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-how-to-win-friends']
  },
  {
    id: 'book-rich-dad-poor-dad',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-rich-dad-poor-dad'].title,
    subtitle: MULTILINGUAL_BOOKS['book-rich-dad-poor-dad'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-rich-dad-poor-dad'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-rich-dad-poor-dad']
  },
  {
    id: 'book-power-of-subconscious-mind',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-power-of-subconscious-mind'].title,
    subtitle: MULTILINGUAL_BOOKS['book-power-of-subconscious-mind'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-power-of-subconscious-mind'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-power-of-subconscious-mind']
  },
  {
    id: 'book-richest-man-in-babylon',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-richest-man-in-babylon'].title,
    subtitle: MULTILINGUAL_BOOKS['book-richest-man-in-babylon'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-richest-man-in-babylon'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-richest-man-in-babylon']
  },
  {
    id: 'book-brief-history-of-time',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-brief-history-of-time'].title,
    subtitle: MULTILINGUAL_BOOKS['book-brief-history-of-time'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-brief-history-of-time'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-brief-history-of-time']
  },
  {
    id: 'book-power-of-now',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-power-of-now'].title,
    subtitle: MULTILINGUAL_BOOKS['book-power-of-now'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-power-of-now'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-power-of-now']
  },
  {
    id: 'book-power-of-habit',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-power-of-habit'].title,
    subtitle: MULTILINGUAL_BOOKS['book-power-of-habit'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-power-of-habit'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-power-of-habit']
  },
  {
    id: 'book-mindset',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-mindset'].title,
    subtitle: MULTILINGUAL_BOOKS['book-mindset'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-mindset'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-mindset']
  },
  {
    id: 'book-influence',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-influence'].title,
    subtitle: MULTILINGUAL_BOOKS['book-influence'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-influence'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-influence']
  },
  {
    id: 'book-outliers',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-outliers'].title,
    subtitle: MULTILINGUAL_BOOKS['book-outliers'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-outliers'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-outliers']
  },
  {
    id: 'book-animal-farm',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-animal-farm'].title,
    subtitle: MULTILINGUAL_BOOKS['book-animal-farm'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-animal-farm'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-animal-farm']
  },
  {
    id: 'book-art-of-war',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-art-of-war'].title,
    subtitle: MULTILINGUAL_BOOKS['book-art-of-war'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-art-of-war'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-art-of-war']
  },
  {
    id: 'book-homo-deus',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-homo-deus'].title,
    subtitle: MULTILINGUAL_BOOKS['book-homo-deus'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-homo-deus'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-homo-deus']
  },
  {
    id: 'book-the-prophet',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-the-prophet'].title,
    subtitle: MULTILINGUAL_BOOKS['book-the-prophet'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-the-prophet'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-the-prophet']
  },
  {
    id: 'book-ego-is-the-enemy',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-ego-is-the-enemy'].title,
    subtitle: MULTILINGUAL_BOOKS['book-ego-is-the-enemy'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-ego-is-the-enemy'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-ego-is-the-enemy']
  },
  {
    id: 'book-zero-to-one',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-zero-to-one'].title,
    subtitle: MULTILINGUAL_BOOKS['book-zero-to-one'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-zero-to-one'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-zero-to-one']
  },
  {
    id: 'book-the-lean-startup',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-the-lean-startup'].title,
    subtitle: MULTILINGUAL_BOOKS['book-the-lean-startup'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-the-lean-startup'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-the-lean-startup']
  },
  {
    id: 'book-siddhartha',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-siddhartha'].title,
    subtitle: MULTILINGUAL_BOOKS['book-siddhartha'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-siddhartha'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-siddhartha']
  },
  {
    id: 'book-guns-germs-and-steel',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-guns-germs-and-steel'].title,
    subtitle: MULTILINGUAL_BOOKS['book-guns-germs-and-steel'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-guns-germs-and-steel'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-guns-germs-and-steel']
  },
  {
    id: 'book-flow',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-flow'].title,
    subtitle: MULTILINGUAL_BOOKS['book-flow'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-flow'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-flow']
  },
  {
    id: 'book-predictably-irrational',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-predictably-irrational'].title,
    subtitle: MULTILINGUAL_BOOKS['book-predictably-irrational'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-predictably-irrational'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-predictably-irrational']
  },
  {
    id: 'book-letters-from-a-stoic',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-letters-from-a-stoic'].title,
    subtitle: MULTILINGUAL_BOOKS['book-letters-from-a-stoic'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-letters-from-a-stoic'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-letters-from-a-stoic']
  },
  {
    id: 'book-dopamine-nation',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-dopamine-nation'].title,
    subtitle: MULTILINGUAL_BOOKS['book-dopamine-nation'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-dopamine-nation'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-dopamine-nation']
  },
  {
    id: 'book-the-black-swan',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-the-black-swan'].title,
    subtitle: MULTILINGUAL_BOOKS['book-the-black-swan'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-the-black-swan'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-the-black-swan']
  },
  {
    id: 'book-range',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-range'].title,
    subtitle: MULTILINGUAL_BOOKS['book-range'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-range'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-range']
  },
  {
    id: 'book-wings-of-fire',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-wings-of-fire'].title,
    subtitle: MULTILINGUAL_BOOKS['book-wings-of-fire'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-wings-of-fire'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-wings-of-fire']
  },
  {
    id: 'book-pather-panchali',
    category: 'Book Summaries',
    title: MULTILINGUAL_BOOKS['book-pather-panchali'].title,
    subtitle: MULTILINGUAL_BOOKS['book-pather-panchali'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    bookDetail: MULTILINGUAL_BOOK_DETAILS['book-pather-panchali'] as any,
    text: MULTILINGUAL_BOOK_SUMMARIES['book-pather-panchali']
  }
];

