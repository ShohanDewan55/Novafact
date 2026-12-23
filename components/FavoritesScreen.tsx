import React, { useContext, useState, useEffect, memo } from 'react';
import FactCard from './FactCard';
import type { Fact, Language } from '../types';
import { UI_TEXT } from './constants';
import { bookSummariesCategory } from './categories/book-summaries';
import { greatPersonalitiesCategory } from './categories/great-personalities';
import { AppContext } from '../context/AppContext';
import { getBookDesign } from './BookSummariesScreen';
import { getPersonalityDesign } from './PersonalitiesScreen';
import { MULTILINGUAL_PERSONALITIES, MULTILINGUAL_BOOKS } from '../services/multilingualOfficialData';
import { getMultilingualBookSummary } from '../services/multilingualBookSummaries';
import { cleanDisplayText } from '../services/formatUtils';
import { useScrollHeader } from '../hooks/useScrollHeader';

const BOOK_CATEGORY_NAMES = new Set<string>(
  Object.values(bookSummariesCategory)
    .filter((v): v is string => typeof v === 'string')
    .map(v => v.toLowerCase())
);

const PERSONALITY_CATEGORY_NAMES = new Set<string>(
  Object.values(greatPersonalitiesCategory)
    .filter((v): v is string => typeof v === 'string')
    .map(v => v.toLowerCase())
);

export type FavoritesTabType = 'all' | 'facts' | 'books' | 'personalities';

interface FavoritesScreenProps {
  onBack: () => void;
  onClearFavorites?: () => void;
  onNavigateToBook?: (id: string) => void;
  onNavigateToPersonality?: (id: string) => void;
  activeTab?: FavoritesTabType;
  onTabChange?: (tab: FavoritesTabType) => void;
}

type TabType = FavoritesTabType;

const FAV_SCREEN_TEXT: Record<Language, {
  savedCount: (n: number) => string;
  allTab: string;
  factsTab: string;
  booksTab: string;
  personalitiesTab: string;
  emptyHint: string;
  clickToReadBook: string;
  bookSummaryBadge: string;
  openBookBtn: string;
  clickToViewBio: string;
  personalityBadge: string;
  openBioBtn: string;
}> = {
  en: {
    savedCount: (n) => `${n} items saved in favorites`,
    allTab: 'All',
    factsTab: 'Facts',
    booksTab: 'Books',
    personalitiesTab: 'Personalities',
    emptyHint: 'Add facts, books, or personalities to favorites from their cards.',
    clickToReadBook: 'Click to read book',
    bookSummaryBadge: 'Book Summary',
    openBookBtn: 'Read',
    clickToViewBio: 'Click to view biography',
    personalityBadge: 'Great Personality',
    openBioBtn: 'Bio',
  },
  bn: {
    savedCount: (n) => `ফেভারিটে সংরক্ষিত মোট ${n}টি বিষয়`,
    allTab: 'সব',
    factsTab: 'ফ্যাক্টস',
    booksTab: 'বই',
    personalitiesTab: 'ব্যক্তিত্ব',
    emptyHint: 'যেকোনো ফ্যাক্ট, বই বা ব্যক্তিত্বের ৩ ডট মেনু থেকে ফেভারিটে যোগ করতে পারেন।',
    clickToReadBook: 'বইটি পড়তে ক্লিক করুন',
    bookSummaryBadge: 'বইয়ের সারসংক্ষেপ',
    openBookBtn: 'পড়ুন',
    clickToViewBio: 'জীবনীর বিবরণ দেখতে ক্লিক করুন',
    personalityBadge: 'মহৎ ব্যক্তিত্ব',
    openBioBtn: 'জীবনী',
  },
  ru: {
    savedCount: (n) => `Сохранено в избранном: ${n}`,
    allTab: 'Все',
    factsTab: 'Факты',
    booksTab: 'Книги',
    personalitiesTab: 'Личности',
    emptyHint: 'Добавляйте факты, книги или личностей в избранное из их карточек.',
    clickToReadBook: 'Нажмите, чтобы прочитать книгу',
    bookSummaryBadge: 'Краткое содержание',
    openBookBtn: 'Читать',
    clickToViewBio: 'Нажмите, чтобы открыть биографию',
    personalityBadge: 'Великая личность',
    openBioBtn: 'Биография',
  },
  es: {
    savedCount: (n) => `${n} elementos guardados en favoritos`,
    allTab: 'Todos',
    factsTab: 'Datos',
    booksTab: 'Libros',
    personalitiesTab: 'Personalidades',
    emptyHint: 'Añade datos, libros o personalidades a favoritos desde sus tarjetas.',
    clickToReadBook: 'Haz clic para leer el libro',
    bookSummaryBadge: 'Resumen de Libro',
    openBookBtn: 'Leer',
    clickToViewBio: 'Haz clic para ver la biografía',
    personalityBadge: 'Gran Personalidad',
    openBioBtn: 'Bio',
  },
  zh: {
    savedCount: (n) => `已收藏 ${n} 项内容`,
    allTab: '全部',
    factsTab: '知识',
    booksTab: '书籍',
    personalitiesTab: '人物',
    emptyHint: '可从知识、书籍或人物卡片菜单中添加到收藏。',
    clickToReadBook: '点击阅读书籍',
    bookSummaryBadge: '书籍精华',
    openBookBtn: '阅读',
    clickToViewBio: '点击查看传记',
    personalityBadge: '伟大人物',
    openBioBtn: '传记',
  },
  hi: {
    savedCount: (n) => `फेवरेट में कुल ${n} विषय सहेजे गए`,
    allTab: 'सभी',
    factsTab: 'तथ्य',
    booksTab: 'किताबें',
    personalitiesTab: 'हस्तियां',
    emptyHint: 'किसी भी तथ्य, किताब या व्यक्तित्व के कार्ड से फेवरेट में जोड़ें।',
    clickToReadBook: 'किताब पढ़ने के लिए क्लिक करें',
    bookSummaryBadge: 'पुस्तक सारांश',
    openBookBtn: 'पढ़ें',
    clickToViewBio: 'जीवनी देखने के लिए क्लिक करें',
    personalityBadge: 'महान हस्ती',
    openBioBtn: 'जीवनी',
  },
  ar: {
    savedCount: (n) => `تم حفظ ${n} عناصر في المفضلة`,
    allTab: 'الكل',
    factsTab: 'حقائق',
    booksTab: 'كتب',
    personalitiesTab: 'شخصيات',
    emptyHint: 'أضف الحقائق أو الكتب أو الشخصيات إلى المفضلة من بطاقاتها.',
    clickToReadBook: 'انقر لقراءة الكتاب',
    bookSummaryBadge: 'ملخص كتاب',
    openBookBtn: 'اقرأ',
    clickToViewBio: 'انقر لعرض السيرة الذاتية',
    personalityBadge: 'شخصية عظيمة',
    openBioBtn: 'السيرة',
  },
  fr: {
    savedCount: (n) => `${n} éléments enregistrés dans les favoris`,
    allTab: 'Tout',
    factsTab: 'Faits',
    booksTab: 'Livres',
    personalitiesTab: 'Personnalités',
    emptyHint: 'Ajoutez des faits, des livres ou des personnalités aux favoris depuis leurs cartes.',
    clickToReadBook: 'Cliquez pour lire le livre',
    bookSummaryBadge: 'Résumé de Livre',
    openBookBtn: 'Lire',
    clickToViewBio: 'Cliquez pour voir la biographie',
    personalityBadge: 'Grande Personnalité',
    openBioBtn: 'Bio',
  },
  pt: {
    savedCount: (n) => `${n} itens salvos nos favoritos`,
    allTab: 'Todos',
    factsTab: 'Fatos',
    booksTab: 'Livros',
    personalitiesTab: 'Personalidades',
    emptyHint: 'Adicione fatos, livros ou personalidades aos favoritos a partir de seus cartões.',
    clickToReadBook: 'Clique para ler o livro',
    bookSummaryBadge: 'Resumo de Livro',
    openBookBtn: 'Ler',
    clickToViewBio: 'Clique para ver a biografia',
    personalityBadge: 'Grande Personalidade',
    openBioBtn: 'Bio',
  },
  de: {
    savedCount: (n) => `${n} Elemente in Favoriten gespeichert`,
    allTab: 'Alle',
    factsTab: 'Fakten',
    booksTab: 'Bücher',
    personalitiesTab: 'Persönlichkeiten',
    emptyHint: 'Füge Fakten, Bücher oder Persönlichkeiten über deren Karten zu den Favoriten hinzu.',
    clickToReadBook: 'Klicken, um das Buch zu lesen',
    bookSummaryBadge: 'Buchzusammenfassung',
    openBookBtn: 'Lesen',
    clickToViewBio: 'Klicken, um die Biografie anzuzeigen',
    personalityBadge: 'Große Persönlichkeit',
    openBioBtn: 'Bio',
  },
  ja: {
    savedCount: (n) => `お気に入りに ${n} 件保存済み`,
    allTab: 'すべて',
    factsTab: '豆知識',
    booksTab: '本',
    personalitiesTab: '偉人',
    emptyHint: '豆知識、本、または偉人のカードからお気に入りに追加できます。',
    clickToReadBook: 'クリックして本を読む',
    bookSummaryBadge: '本の要約',
    openBookBtn: '読む',
    clickToViewBio: 'クリックして伝記を表示',
    personalityBadge: '偉大な人物',
    openBioBtn: '伝記',
  },
  ko: {
    savedCount: (n) => `즐겨찾기에 ${n}개 항목 저장됨`,
    allTab: '전체',
    factsTab: '팩트',
    booksTab: '책',
    personalitiesTab: '인물',
    emptyHint: '팩트, 책 또는 인물 카드의 메뉴에서 즐겨찾기에 추가할 수 있습니다.',
    clickToReadBook: '클릭하여 책 읽기',
    bookSummaryBadge: '책 요약',
    openBookBtn: '읽기',
    clickToViewBio: '클릭하여 전기 보기',
    personalityBadge: '위대한 인물',
    openBioBtn: '전기',
  },
};

const FavoritesScreen: React.FC<FavoritesScreenProps> = ({ 
  onClearFavorites,
  onNavigateToBook,
  onNavigateToPersonality,
  activeTab: controlledActiveTab,
  onTabChange,
}) => {
  const { language, favorites, onToggleFavorite, readItemIds, onToggleRead } = useContext(AppContext);
  const TEXT = UI_TEXT[language] || UI_TEXT.en;
  const favText = FAV_SCREEN_TEXT[language] || FAV_SCREEN_TEXT.en;

  const [internalActiveTab, setInternalActiveTab] = useState<TabType>('all');
  const activeTab = controlledActiveTab !== undefined ? controlledActiveTab : internalActiveTab;
  const setActiveTab = (tab: TabType) => {
    if (onTabChange) {
      onTabChange(tab);
    } else {
      setInternalActiveTab(tab);
    }
  };

  const isBook = (f: Fact) => {
    if (f.bookDetail || (f.id && MULTILINGUAL_BOOKS[f.id])) return true;
    if (!f.category || typeof f.category !== 'string') return false;
    const cat = f.category.toLowerCase().trim();
    return (
      BOOK_CATEGORY_NAMES.has(cat) ||
      cat === 'book summaries' ||
      cat === 'বইয়ের সারসংক্ষেপ' ||
      cat.includes('book') ||
      cat.includes('বই')
    );
  };

  const isPersonality = (f: Fact) => {
    if (f.personalityDetail || (f.id && MULTILINGUAL_PERSONALITIES[f.id])) return true;
    if (!f.category || typeof f.category !== 'string') return false;
    const cat = f.category.toLowerCase().trim();
    return (
      PERSONALITY_CATEGORY_NAMES.has(cat) ||
      cat === 'great personalities' ||
      cat === 'মহৎ ব্যক্তিত্ব' ||
      cat.includes('personalit') ||
      cat.includes('ব্যক্তিত্ব') ||
      cat.includes('minds')
    );
  };

  const books = favorites.filter(isBook);
  const personalities = favorites.filter(isPersonality);
  const generalFacts = favorites.filter(f => !isBook(f) && !isPersonality(f));

  useEffect(() => {
    if (favorites.length === 0) return;
    if (activeTab === 'books' && books.length === 0) {
      setActiveTab('all');
    } else if (activeTab === 'personalities' && personalities.length === 0) {
      setActiveTab('all');
    } else if (activeTab === 'facts' && generalFacts.length === 0) {
      setActiveTab('all');
    }
  }, [favorites.length, books.length, personalities.length, generalFacts.length, activeTab]);

  const filteredItems = () => {
    switch (activeTab) {
      case 'facts':
        return generalFacts;
      case 'books':
        return books;
      case 'personalities':
        return personalities;
      default:
        return favorites;
    }
  };

  const currentList = filteredItems();

  const getVal = (val: any) => {
    if (!val) return '';
    if (typeof val === 'string') return val;
    return val[language] || val.en || val.bn || Object.values(val)[0] || '';
  };

  const { headerClasses, headerContentClasses } = useScrollHeader();

  return (
    <div className="animate-fade-in pb-16 sm:pb-24">
      {/* Auto-Hiding Sticky Header on Scroll */}
      <div className={`${headerClasses} -mx-4 sm:-mx-6 md:-mx-8 px-4 sm:px-6 md:px-8 py-3.5 mb-6 flex items-center justify-between flex-wrap gap-4`}>
        <div className="flex items-center gap-3 sm:gap-4">
          <div className={headerContentClasses}>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100">
              {TEXT.favoritesTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              {favText.savedCount(favorites.length)}
            </p>
          </div>
        </div>

        {favorites.length > 0 && onClearFavorites && (
          <div className={headerContentClasses}>
            <button
              type="button"
              onClick={onClearFavorites}
              className="p-2 sm:p-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl shadow-sm transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 shrink-0 ms-auto cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              aria-label={TEXT.clearFavorites}
              title={TEXT.clearFavorites}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              <span className="hidden sm:inline">{TEXT.clearFavorites}</span>
            </button>
          </div>
        )}
      </div>

      {/* Filter Tabs if multiple categories exist */}
      {favorites.length > 0 && (books.length > 0 || personalities.length > 0) && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
              activeTab === 'all'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
            }`}
          >
            {favText.allTab} ({favorites.length})
          </button>

          {generalFacts.length > 0 && (
            <button
              onClick={() => setActiveTab('facts')}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                activeTab === 'facts'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
              }`}
            >
              {favText.factsTab} ({generalFacts.length})
            </button>
          )}

          {books.length > 0 && (
            <button
              onClick={() => setActiveTab('books')}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                activeTab === 'books'
                  ? 'bg-amber-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
              }`}
            >
              📚 {favText.booksTab} ({books.length})
            </button>
          )}

          {personalities.length > 0 && (
            <button
              onClick={() => setActiveTab('personalities')}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all shrink-0 cursor-pointer ${
                activeTab === 'personalities'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
              }`}
            >
              👑 {favText.personalitiesTab} ({personalities.length})
            </button>
          )}
        </div>
      )}

      {/* Main Content Area */}
      {currentList.length === 0 ? (
        <div className="text-center p-12 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700/60">
          <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-slate-100 dark:bg-slate-700/60 flex items-center justify-center text-slate-400 text-2xl">
            ☆
          </div>
          <p className="text-base sm:text-lg font-medium">{TEXT.favoritesEmpty}</p>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            {favText.emptyHint}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {currentList.map((item, index) => {
            const itemIsBook = isBook(item);
            const itemIsPersonality = isPersonality(item);
            const isRead = readItemIds?.includes(item.id);

            // 1. RENDER BOOK CARD
            if (itemIsBook) {
              const mlBook = item.id && MULTILINGUAL_BOOKS[item.id];
              const name = mlBook?.title[language] || getVal(item.title) || item.id;
              const subtitle = mlBook?.subtitle[language] || getVal(item.subtitle) || getVal(item.bookDetail?.authorName);
              const textSnippet = cleanDisplayText(getMultilingualBookSummary(item.id, language) || getVal(item.text));
              const design = getBookDesign(item.id, item.title?.en, item.title?.bn);

              return (
                <div 
                  key={item.id}
                  className="bg-white dark:bg-slate-800 rounded-2xl shadow-md border border-slate-200/80 dark:border-slate-700/70 p-4 sm:p-5 hover:shadow-lg transition-all flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
                >
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    {/* Book Cover Preview Thumbnail */}
                    <div 
                      onClick={() => onNavigateToBook && onNavigateToBook(item.id)}
                      className={`w-16 sm:w-20 aspect-[2/3] rounded-xl overflow-hidden shadow-md shrink-0 bg-gradient-to-br ${design.bg} p-1 flex items-center justify-center text-white relative cursor-pointer hover:scale-105 transition-transform`}
                      title={favText.clickToReadBook}
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-black/40 border-r border-white/20"></div>
                      <div className="w-full h-full flex items-center justify-center">
                        {design.svg}
                      </div>
                    </div>

                    {/* Book Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60">
                          📚 {favText.bookSummaryBadge}
                        </span>
                        {isRead && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            {TEXT.readBadge}
                          </span>
                        )}
                      </div>

                      <h3 
                        onClick={() => onNavigateToBook && onNavigateToBook(item.id)}
                        className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 hover:text-amber-600 dark:hover:text-amber-400 cursor-pointer transition-colors line-clamp-1"
                      >
                        {name}
                      </h3>
                      {subtitle && (
                        <p className="text-xs sm:text-sm font-medium text-amber-600 dark:text-amber-400 line-clamp-1 mt-0.5">
                          {subtitle}
                        </p>
                      )}
                      {textSnippet && (
                        <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-1 leading-relaxed">
                          {textSnippet}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    <button
                      onClick={() => onToggleRead(item.id)}
                      className={`p-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                        isRead 
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800' 
                          : 'bg-slate-50 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                      }`}
                      title={isRead ? TEXT.markUnread : TEXT.markAsRead}
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="hidden md:inline">{isRead ? TEXT.readBadge : TEXT.markAsRead}</span>
                    </button>

                    <button
                      onClick={() => onNavigateToBook && onNavigateToBook(item.id)}
                      className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer flex items-center gap-1.5"
                    >
                      <span>{favText.openBookBtn}</span>
                      <svg className="w-3.5 h-3.5 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>

                    <button
                      onClick={() => onToggleFavorite(item)}
                      className="p-2 rounded-xl text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 transition-colors cursor-pointer"
                      title={TEXT.removeFav}
                    >
                      <span className="text-base">★</span>
                    </button>
                  </div>
                </div>
              );
            }

            // 2. RENDER PERSONALITY CARD
            if (itemIsPersonality) {
              const mlPerson = item.id && MULTILINGUAL_PERSONALITIES[item.id];
              const name = mlPerson?.title[language] || getVal(item.title) || item.id;
              const subtitle = mlPerson?.subtitle[language] || getVal(item.subtitle);
              const design = getPersonalityDesign(item.id, item.title?.en, item.title?.bn);
              const traits = mlPerson?.personalityTraits[language] || (item.personalityDetail?.personalityTraits ? getVal(item.personalityDetail.personalityTraits) : getVal(item.text));

              return (
                <div 
                  key={item.id}
                  className="bg-white dark:bg-slate-800 rounded-2xl shadow-md border border-slate-200/80 dark:border-slate-700/70 p-4 sm:p-5 hover:shadow-lg transition-all flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between"
                >
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    {/* Personality Portrait Preview Thumbnail */}
                    <div 
                      onClick={() => onNavigateToPersonality && onNavigateToPersonality(item.id)}
                      className={`w-16 sm:w-20 aspect-[4/5] rounded-xl overflow-hidden shadow-md shrink-0 bg-gradient-to-br ${design.bg} p-2 flex items-center justify-center text-white relative cursor-pointer hover:scale-105 transition-transform`}
                      title={favText.clickToViewBio}
                    >
                      <div className="scale-75">
                        {design.svg}
                      </div>
                    </div>

                    {/* Personality Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200/80 dark:border-purple-800/60">
                          👑 {favText.personalityBadge}
                        </span>
                        {isRead && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            {TEXT.readBadge}
                          </span>
                        )}
                      </div>

                      <h3 
                        onClick={() => onNavigateToPersonality && onNavigateToPersonality(item.id)}
                        className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 hover:text-purple-600 dark:hover:text-purple-400 cursor-pointer transition-colors line-clamp-1"
                      >
                        {name}
                      </h3>
                      {subtitle && (
                        <p className="text-xs sm:text-sm font-medium text-purple-600 dark:text-purple-400 line-clamp-1 mt-0.5">
                          {subtitle}
                        </p>
                      )}
                      {traits && (
                        <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mt-1 leading-relaxed">
                          {traits}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                    <button
                      onClick={() => onToggleRead(item.id)}
                      className={`p-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                        isRead 
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800' 
                          : 'bg-slate-50 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100'
                      }`}
                      title={isRead ? TEXT.markUnread : TEXT.markAsRead}
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="hidden md:inline">{isRead ? TEXT.readBadge : TEXT.markAsRead}</span>
                    </button>

                    <button
                      onClick={() => onNavigateToPersonality && onNavigateToPersonality(item.id)}
                      className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer flex items-center gap-1.5"
                    >
                      <span>{favText.openBioBtn}</span>
                      <svg className="w-3.5 h-3.5 rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>

                    <button
                      onClick={() => onToggleFavorite(item)}
                      className="p-2 rounded-xl text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 transition-colors cursor-pointer"
                      title={TEXT.removeFav}
                    >
                      <span className="text-base">★</span>
                    </button>
                  </div>
                </div>
              );
            }

            // 3. RENDER GENERAL FACT CARD
            return (
              <FactCard
                key={item.id}
                fact={item}
                index={index}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default memo(FavoritesScreen);