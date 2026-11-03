import React, { useContext, useState, memo } from 'react';
import FactCard from './FactCard';
import type { Fact } from '../types';
import { UI_TEXT } from './constants';
import { AppContext } from '../context/AppContext';
import { getBookDesign } from './BookSummariesScreen';
import { getPersonalityDesign } from './PersonalitiesScreen';
import { MULTILINGUAL_PERSONALITIES, MULTILINGUAL_BOOKS } from '../services/multilingualOfficialData';
import { getMultilingualBookSummary } from '../services/multilingualBookSummaries';
import { useScrollHeader } from '../hooks/useScrollHeader';

interface FavoritesScreenProps {
  onBack: () => void;
  onClearFavorites?: () => void;
  onNavigateToBook?: (id: string) => void;
  onNavigateToPersonality?: (id: string) => void;
}

type TabType = 'all' | 'facts' | 'books' | 'personalities';

const FavoritesScreen: React.FC<FavoritesScreenProps> = ({ 
  onBack, 
  onClearFavorites,
  onNavigateToBook,
  onNavigateToPersonality,
}) => {
  const { language, favorites, onToggleFavorite, readItemIds, onToggleRead } = useContext(AppContext);
  const TEXT = UI_TEXT[language] || UI_TEXT.en;
  const isBn = language === 'bn';

  const [activeTab, setActiveTab] = useState<TabType>('all');

  const isBook = (f: Fact) => {
    if (f.bookDetail) return true;
    if (!f.category || typeof f.category !== 'string') return false;
    const cat = f.category.toLowerCase();
    return cat === 'book summaries' || cat === 'বইয়ের সারসংক্ষেপ' || cat.includes('book') || cat.includes('বই');
  };

  const isPersonality = (f: Fact) => {
    if (f.personalityDetail) return true;
    if (!f.category || typeof f.category !== 'string') return false;
    const cat = f.category.toLowerCase();
    return cat === 'great personalities' || cat === 'মহৎ ব্যক্তিত্ব' || cat.includes('personalit') || cat.includes('ব্যক্তিত্ব') || cat.includes('minds');
  };

  const books = favorites.filter(isBook);
  const personalities = favorites.filter(isPersonality);
  const generalFacts = favorites.filter(f => !isBook(f) && !isPersonality(f));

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

  const { headerClasses, headerContentClasses, floatingBackButtonClasses } = useScrollHeader();

  return (
    <div className="animate-fade-in pb-16 sm:pb-24">
      {/* Auto-Hiding Sticky Header with Back Button on Scroll */}
      <div className={`${headerClasses} -mx-4 sm:-mx-6 md:-mx-8 px-4 sm:px-6 md:px-8 py-3.5 mb-6 flex items-center justify-between flex-wrap gap-4`}>
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={onBack}
            className={floatingBackButtonClasses}
            aria-label="Go back"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className={headerContentClasses}>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100">
              {TEXT.favoritesTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              {isBn 
                ? `সংরক্ষিত মোট ${favorites.length}টি বিষয়` 
                : `${favorites.length} items saved in favorites`}
            </p>
          </div>
        </div>

        {favorites.length > 0 && onClearFavorites && (
          <div className={headerContentClasses}>
            <button
              type="button"
              onClick={onClearFavorites}
              className="p-2 sm:p-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl shadow-sm transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 shrink-0 ml-auto cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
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
            {isBn ? 'সব' : 'All'} ({favorites.length})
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
              {isBn ? 'ফ্যাক্টস' : 'Facts'} ({generalFacts.length})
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
              📚 {isBn ? 'বই' : 'Books'} ({books.length})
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
              👑 {isBn ? 'ব্যক্তিত্ব' : 'Personalities'} ({personalities.length})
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
            {isBn 
              ? 'যেকোনো ফ্যাক্ট, বই বা ব্যক্তিত্বের ৩ ডট মেনু থেকে ফেভারিটে যোগ করতে পারেন।' 
              : 'Add facts, books, or personalities to favorites from their cards.'}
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
              const textSnippet = getMultilingualBookSummary(item.id, language) || getVal(item.text);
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
                      title={isBn ? "বইটি পড়তে ক্লিক করুন" : "Click to read book"}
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
                          📚 {isBn ? 'বইয়ের সারসংক্ষেপ' : 'Book Summary'}
                        </span>
                        {isRead && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            {isBn ? 'পড়া হয়েছে' : 'Read'}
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
                      title={isRead ? (isBn ? 'পড়া বাকি হিসেবে চিহ্নিত করুন' : 'Mark as Unread') : (isBn ? 'পড়া হয়েছে চিহ্নিত করুন' : 'Mark as Read')}
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="hidden md:inline">{isRead ? (isBn ? 'পড়া শেষ' : 'Read') : (isBn ? 'চিহ্নিত করুন' : 'Mark')}</span>
                    </button>

                    <button
                      onClick={() => onNavigateToBook && onNavigateToBook(item.id)}
                      className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer flex items-center gap-1.5"
                    >
                      <span>{isBn ? 'পড়ুন' : 'Read'}</span>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>

                    <button
                      onClick={() => onToggleFavorite(item)}
                      className="p-2 rounded-xl text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 transition-colors cursor-pointer"
                      title={isBn ? 'ফেভারিট থেকে সরান' : 'Remove from favorites'}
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
                      title={isBn ? "জীবনীর বিবরণ দেখতে ক্লিক করুন" : "Click to view biography"}
                    >
                      <div className="scale-75">
                        {design.svg}
                      </div>
                    </div>

                    {/* Personality Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200/80 dark:border-purple-800/60">
                          👑 {isBn ? 'মহৎ ব্যক্তিত্ব' : 'Great Personality'}
                        </span>
                        {isRead && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                            {isBn ? 'পড়া হয়েছে' : 'Read'}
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
                      title={isRead ? (isBn ? 'পড়া বাকি হিসেবে চিহ্নিত করুন' : 'Mark as Unread') : (isBn ? 'পড়া হয়েছে চিহ্নিত করুন' : 'Mark as Read')}
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="hidden md:inline">{isRead ? (isBn ? 'পড়া শেষ' : 'Read') : (isBn ? 'চিহ্নিত করুন' : 'Mark')}</span>
                    </button>

                    <button
                      onClick={() => onNavigateToPersonality && onNavigateToPersonality(item.id)}
                      className="px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer flex items-center gap-1.5"
                    >
                      <span>{isBn ? 'জীবনী' : 'Bio'}</span>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>

                    <button
                      onClick={() => onToggleFavorite(item)}
                      className="p-2 rounded-xl text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 transition-colors cursor-pointer"
                      title={isBn ? 'ফেভারিট থেকে সরান' : 'Remove from favorites'}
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