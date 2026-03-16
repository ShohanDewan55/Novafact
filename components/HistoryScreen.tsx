import React, { useContext } from 'react';
import HistoryAccordionItem from './HistoryAccordionItem';
import type { HistoryData } from '../types';
import { UI_TEXT, ALL_CATEGORIES_FOR_LOOKUP } from './constants';
import { AppContext } from '../context/AppContext';

interface HistoryScreenProps {
  history: HistoryData;
  onBack: () => void;
  onClearHistory: () => void;
}

const HistoryScreen: React.FC<HistoryScreenProps> = ({ history, onBack, onClearHistory }) => {
  const { language } = useContext(AppContext);

  const TEXT = UI_TEXT[language];
  const historyCategories = Object.keys(history);

  const getTranslatedCategory = (englishCategory: string) => {
    return ALL_CATEGORIES_FOR_LOOKUP.find(c => c.en === englishCategory)?.[language] || englishCategory;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
            <button
            onClick={onBack}
            className="mr-4 p-2 rounded-full bg-white dark:bg-slate-700 shadow-md hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Go back"
            >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-600 dark:text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            </button>
            <h2 className="text-3xl font-bold text-slate-700 dark:text-slate-200">
            {TEXT.historyTitle}
            </h2>
        </div>
        {historyCategories.length > 0 && (
            <button
                onClick={onClearHistory}
                className="px-4 py-2 bg-red-500 text-white text-sm font-semibold rounded-lg shadow-md hover:bg-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
            >
                {TEXT.clearHistory}
            </button>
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