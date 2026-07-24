import React, { useState, useContext, memo } from 'react';
import { UI_TEXT, CATEGORY_DATA } from './constants';
import { AppContext } from '../context/AppContext';
import { OfficialPortal } from './OfficialPortal';

interface HomeScreenProps {
  onSelectCategory: (category: string) => void;
  systemNotice?: string | null;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onSelectCategory, systemNotice }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { language } = useContext(AppContext);
  
  const TEXT = UI_TEXT[language];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSelectCategory(searchTerm.trim());
    }
  };

  return (
    <div className="text-center">

      {/* System Announcement Notice */}
      {systemNotice && (
        <div className="mb-8 max-w-2xl mx-auto bg-amber-50 dark:bg-amber-950/20 border-l-4 border-amber-500 dark:border-amber-600 p-4 rounded-r-lg shadow-sm text-left animate-fade-in-scale">
          <div className="flex gap-3">
            <div className="flex-shrink-0 text-amber-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="text-xs font-bold text-amber-800 dark:text-amber-400 uppercase tracking-wider">Announcement / ঘোষণা</p>
              <p className="text-sm text-amber-700 dark:text-amber-300 mt-1 font-medium">{systemNotice}</p>
            </div>
          </div>
        </div>
      )}

      {/* Official Resources & Categories Directory */}
      <OfficialPortal />

      {/* Search Section */}
       <div id="search-section" className="mb-12 max-w-xl mx-auto">
         <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-200 mb-4">{TEXT.searchTopic}</h2>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={TEXT.searchPlaceholder}
            className="w-full px-4 py-3 border border-slate-300 dark:border-slate-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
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
              key={category.id}
              onClick={() => onSelectCategory(category.en)}
              className="p-6 bg-white dark:bg-slate-800 rounded-lg shadow-md hover:shadow-lg dark:hover:bg-slate-700 hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
              <span className="text-lg font-semibold text-slate-700 dark:text-slate-200">{category[language]}</span>
            </button>
          ))}
          <button
              onClick={() => onSelectCategory('Random')}
              className="p-6 bg-blue-600 text-white rounded-lg shadow-md hover:shadow-lg hover:bg-blue-700 hover:-translate-y-1 transition-all duration-300 ease-in-out col-span-2 md:col-span-1 lg:col-span-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            >
              <span className="text-lg font-semibold">{TEXT.randomFacts}</span>
            </button>
        </div>
      </div>

    </div>
  );
};

export default memo(HomeScreen);