import type { Fact } from '../types';
import { MULTILINGUAL_PERSONALITIES, MULTILINGUAL_BOOKS } from './multilingualOfficialData';
import { MULTILINGUAL_BOOK_DETAILS, MULTILINGUAL_BOOK_SUMMARIES } from './multilingualBookSummaries';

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
    id: 'pers-bangabandhu',
    category: 'Great Personalities',
    title: MULTILINGUAL_PERSONALITIES['pers-bangabandhu'].title,
    subtitle: MULTILINGUAL_PERSONALITIES['pers-bangabandhu'].subtitle,
    imageUrl: '',
    date: '2026-01-01',
    personalityDetail: MULTILINGUAL_PERSONALITIES['pers-bangabandhu'] as any,
    text: MULTILINGUAL_PERSONALITIES['pers-bangabandhu'].personalityTraits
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
  }
];
