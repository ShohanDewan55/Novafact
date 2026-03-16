import React, { useState, useContext, memo } from 'react';
import type { TranslatedString, Source } from '../types';
import { UI_TEXT, CATEGORY_DATA } from './constants';
import { AppContext } from '../context/AppContext';

interface HomeScreenProps {
  onSelectCategory: (category: string) => void;
  factOfTheDay: TranslatedString | null;
  fotdSources: Source[];
  isFotdLoading: boolean;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onSelectCategory, factOfTheDay, fotdSources, isFotdLoading }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const { language } = useContext(AppContext);
  const [showFotdSources, setShowFotdSources] = useState(false);
  
  const TEXT = UI_TEXT[language];

  const textToDisplay = factOfTheDay?.[language] || null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSelectCategory(searchTerm.trim());
    }
  };

  return (
    <div className="text-center">

      {/* Fact of the Day Section */}
      <div id="fotd-section" className="mb-12">
        <h2 className="text-2xl font-bold text-slate-700 dark:text-slate-200 mb-4">{TEXT.factOfTheDay}</h2>
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg p-6 max-w-2xl mx-auto min-h-[120px] flex items-center justify-center">
          {isFotdLoading ? (
            <div className="flex items-center text-slate-500 dark:text-slate-400">
               <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-slate-400 dark:border-slate-500 mr-3"></div>
               {TEXT.fetchingFact}
            </div>
          ) : textToDisplay ? (
            <div className="relative w-full text-center">
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed animate-fade-in-scale">
                <span className="text-3xl font-serif text-blue-600 dark:text-blue-500 absolute left-4 top-4 opacity-30">“</span>
                {textToDisplay}
                <span className="text-3xl font-serif text-blue-600 dark:text-blue-500 absolute right-4 bottom-2 opacity-30">”</span>
              </p>
            </div>
          ) : null}
        </div>
        {!isFotdLoading && fotdSources && fotdSources.length > 0 && (
          <div className="max-w-2xl mx-auto mt-3 text-sm">
            <button 
              onClick={() => setShowFotdSources(!showFotdSources)} 
              className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 font-semibold flex items-center gap-1 mx-auto px-3 py-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              aria-expanded={showFotdSources}
            >
              <span>{TEXT.sources}</span>
              <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 transition-transform duration-300 ${showFotdSources ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {showFotdSources && (
                <div className="mt-2 text-left space-y-1 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg animate-fade-in-scale" style={{animationDuration: '200ms'}}>
                  <ul className="space-y-2 list-disc list-inside">
                    {fotdSources.map((source, index) => (
                      <li key={index} className="text-slate-600 dark:text-slate-400 truncate">
                        <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                          {source.title || source.uri}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
            )}
          </div>
        )}
      </div>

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