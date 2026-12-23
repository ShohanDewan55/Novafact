import React, { useState, useContext, memo } from 'react';
import { UI_TEXT, CATEGORY_DATA } from './constants';
import { AppContext } from '../context/AppContext';
import { resolveSearchAliases } from '../services/terminologyGlossary';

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
    setIsSearching(isInputFocused);
    return () => {
      setIsSearching(false);
    };
  }, [isInputFocused, setIsSearching]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = searchTerm.trim();
    if (raw) {
      setIsSearching(false);
      const aliases = resolveSearchAliases(raw, language);
      const matchedCat = CATEGORY_DATA.find((cat) => {
        const catEn = cat.en.toLowerCase();
        const catLocal = (cat[language] || '').toLowerCase();
        const rawLower = raw.toLowerCase();
        if (catEn === rawLower || catLocal === rawLower) return true;
        return aliases.includes(catEn) || (catLocal && aliases.includes(catLocal));
      });
      onSelectCategory(matchedCat ? matchedCat.en : raw);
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
              placeholder={TEXT.searchPlaceholder}
              className="w-full px-4 py-3 pe-10 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200"
            />
            {searchTerm && (
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  setSearchTerm('');
                  setIsInputFocused(false);
                }}
                className="absolute end-3 top-3.5 p-0.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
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