import React, { useState, useContext, memo } from 'react';
import { UI_TEXT, CATEGORY_DATA } from './constants';
import { AppContext } from '../context/AppContext';

interface HomeScreenProps {
  onSelectCategory: (category: string) => void;
  systemNotice?: string | null;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onSelectCategory, systemNotice }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
  const { language, setIsSearching } = useContext(AppContext);
  
  const TEXT = UI_TEXT[language];

  React.useEffect(() => {
    const isActivelySearching = searchTerm.trim().length > 0 || isInputFocused;
    setIsSearching(isActivelySearching);
    return () => {
      setIsSearching(false);
    };
  }, [searchTerm, isInputFocused, setIsSearching]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setIsSearching(false);
      onSelectCategory(searchTerm.trim());
    }
  };

  return (
    <div className="text-center">
      {/* Search Section */}
       <div id="search-section" className="mb-12 max-w-xl mx-auto">
        <form onSubmit={handleSearch} className="flex gap-2 relative">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchTerm}
              onFocus={() => setIsInputFocused(true)}
              onBlur={() => setIsInputFocused(false)}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={language === 'bn' ? 'ফ্যাক্ট অনুসন্ধান করুন' : TEXT.searchPlaceholder}
              className="w-full px-4 py-3 pr-10 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200"
            />
            {searchTerm && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setIsInputFocused(false);
                }}
                className="absolute right-3 top-3.5 p-0.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
                aria-label="Clear search"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 cursor-pointer"
          >
            {TEXT.searchButton}
          </button>
        </form>
      </div>

      <div id="categories-section">
        <h2 className="text-2xl font-bold mb-8 text-slate-700 dark:text-slate-200">{TEXT.exploreByCategory}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {CATEGORY_DATA.map((category) => (
            <button
              type="button"
              key={category.id}
              onClick={() => onSelectCategory(category.en)}
              className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-lg dark:hover:bg-slate-700 hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 cursor-pointer"
            >
              <span className="text-lg font-semibold text-slate-700 dark:text-slate-200">{category[language]}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => onSelectCategory('Random')}
            className="p-6 bg-blue-600 text-white rounded-lg shadow-md hover:shadow-lg hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300 ease-in-out col-span-2 md:col-span-1 lg:col-span-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 cursor-pointer"
          >
            <span className="text-lg font-semibold">{TEXT.randomFacts}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default memo(HomeScreen);