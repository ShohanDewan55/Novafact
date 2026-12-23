import React, { useContext } from 'react';
import HistoryAccordionItem from './HistoryAccordionItem';
import type { HistoryData, FactReadStats } from '../types';
import { UI_TEXT, ALL_CATEGORIES_FOR_LOOKUP } from './constants';
import { bookSummariesCategory } from './categories/book-summaries';
import { greatPersonalitiesCategory } from './categories/great-personalities';
import { AppContext } from '../context/AppContext';
import { formatBigNumber } from '../services/formatUtils';
import { useScrollHeader } from '../hooks/useScrollHeader';

const EXCLUDED_HISTORY_CATS = new Set<string>(
  [
    ...Object.values(bookSummariesCategory),
    ...Object.values(greatPersonalitiesCategory),
  ]
    .filter((v): v is string => typeof v === 'string')
    .map(v => v.toLowerCase())
);

interface HistoryScreenProps {
  history: HistoryData;
  onBack: () => void;
  onClearHistory: () => void;
  factReadStats?: FactReadStats | null;
  isLoadingStats?: boolean;
  isLoggedIn?: boolean;
}

const HistoryScreen: React.FC<HistoryScreenProps> = ({ 
  history, 
  onClearHistory,
  factReadStats,
  isLoadingStats = false,
  isLoggedIn = false,
}) => {
  const { language } = useContext(AppContext);

  const TEXT = UI_TEXT[language];

  const isBookOrPersonalityCat = (catName: string) => {
    const c = catName.toLowerCase().trim();
    return (
      EXCLUDED_HISTORY_CATS.has(c) ||
      c.includes('book') ||
      c.includes('বই') ||
      c.includes('personalit') ||
      c.includes('ব্যক্তিত্ব') ||
      c.includes('minds')
    );
  };

  const historyCategories = Object.keys(history).filter(cat => !isBookOrPersonalityCat(cat) && Array.isArray(history[cat]) && history[cat].length > 0);

  const getTranslatedCategory = (englishCategory: string) => {
    return ALL_CATEGORIES_FOR_LOOKUP.find(c => c.en === englishCategory)?.[language] || englishCategory;
  };

  const today = new Date().toLocaleDateString('en-CA');
  const todayList = (factReadStats?.dailyLog && Array.isArray(factReadStats.dailyLog[today])) 
    ? factReadStats.dailyLog[today] 
    : [];
  const todayCount = todayList.length;
  const totalCount = factReadStats?.total ?? 0;

  const formatNumber = (num: number) => {
    if (language === 'bn') {
      return num.toLocaleString('bn-BD');
    }
    return num.toLocaleString();
  };

  const { headerClasses, headerContentClasses } = useScrollHeader();

  return (
    <div>
      {/* Auto-Hiding Sticky Header on Scroll */}
      <div className={`${headerClasses} -mx-4 sm:-mx-6 md:-mx-8 px-4 sm:px-6 md:px-8 py-3.5 mb-6 flex items-center justify-between gap-3 sm:gap-4 flex-wrap`}>
        <div className="flex items-center gap-2.5 sm:gap-3 flex-wrap">
          {/* Title and stats - Only visible when at top */}
          <div className={`flex items-center gap-2.5 sm:gap-3 flex-wrap ${headerContentClasses}`}>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 dark:text-slate-100">
              {TEXT.historyTitle}
            </h2>
            {isLoggedIn && (
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs sm:text-sm font-bold bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 border border-blue-200 dark:border-blue-800 shadow-xs">
                  {TEXT.totalLabel} {isLoadingStats && !factReadStats ? '...' : formatBigNumber(totalCount, language)}
                </span>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs sm:text-sm font-bold bg-amber-50 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800 shadow-xs">
                  {TEXT.todayLabel} {isLoadingStats && !factReadStats ? '...' : formatNumber(todayCount)}
                </span>
              </div>
            )}
          </div>
        </div>
        {historyCategories.length > 0 && (
          <div className={headerContentClasses}>
            <button
              onClick={onClearHistory}
              className="p-2 sm:p-2.5 bg-red-500 hover:bg-red-600 text-white rounded-xl shadow-sm transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1 shrink-0 ms-auto cursor-pointer flex items-center gap-1 text-xs font-semibold"
              aria-label={TEXT.clearHistory}
              title={TEXT.clearHistory}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              <span className="hidden sm:inline">{TEXT.clearHistory}</span>
            </button>
          </div>
        )}
      </div>

      {historyCategories.length === 0 ? (
        <div className="text-center p-8 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg shadow-md">
          <p className="text-lg">{TEXT.historyEmpty}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {historyCategories.map((category) => (
            <HistoryAccordionItem
              key={category}
              title={getTranslatedCategory(category)}
              facts={history[category]}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default HistoryScreen;