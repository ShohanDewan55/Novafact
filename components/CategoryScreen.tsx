import React, { useContext, memo } from 'react';
import FactCard from './FactCard';
import LoadingSpinner from './LoadingSpinner';
import type { Fact, Source } from '../types';
import { CATEGORY_DATA, UI_TEXT } from './constants';
import { AppContext } from '../context/AppContext';

interface CategoryScreenProps {
  category: string;
  facts: Fact[];
  sources: Source[];
  isLoading: boolean;
  error: string | null;
  isMedical: boolean;
  onBack: () => void;
  onRefresh: () => void;
}

const CategoryScreen: React.FC<CategoryScreenProps> = ({ category, facts, sources, isLoading, error, isMedical, onBack, onRefresh }) => {
  const { language } = useContext(AppContext);
  const TEXT = UI_TEXT[language];
  const categoryLabel = CATEGORY_DATA.find(c => c.en === category)?.[language] || category;
  
  return (
    <div>
      <div className="flex items-center mb-6">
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
          {TEXT.factsAbout} <span className="text-blue-600 dark:text-blue-400">{categoryLabel}</span>
        </h2>
        <button
            onClick={onRefresh}
            disabled={isLoading}
            className="ml-auto p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={TEXT.refreshFacts}
        >
            <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 text-slate-500 dark:text-slate-400 ${isLoading ? 'animate-spin' : ''}`} viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-8 3.58-8 8s3.58 8 8 8c4.08 0 7.44-3.05 7.93-7h-2.08c-.46 2.84-2.89 5-5.85 5-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/>
            </svg>
        </button>
      </div>

      {isMedical && (
        <div className="p-4 mb-4 bg-yellow-100 dark:bg-yellow-900/30 border-l-4 border-yellow-500 text-yellow-800 dark:text-yellow-300 rounded-r-lg" role="alert">
          <p className="font-bold">{TEXT.medicalDisclaimerTitle}</p>
          <p className="text-sm">{TEXT.medicalDisclaimerBody}</p>
        </div>
      )}

      {isLoading && <LoadingSpinner text={TEXT.generatingFacts} />}
      
      {error && <div className="text-center p-8 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg">{error}</div>}

      {!isLoading && !error && facts.length > 0 && (
        <>
          <div className="space-y-4">
            {facts.map((fact, index) => (
              <FactCard 
                key={fact.id} 
                fact={fact} 
                index={index}
              />
            ))}
          </div>

          {sources && sources.length > 0 && (
            <div className="mt-8 pt-6 border-t dark:border-slate-700">
              <h3 className="text-xl font-bold text-slate-700 dark:text-slate-200 mb-4">{TEXT.sources}</h3>
              <ul className="space-y-2 list-disc list-inside">
                {sources.map((source, index) => (
                  <li key={index} className="text-slate-600 dark:text-slate-400">
                    <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                      {source.title || source.uri}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </>
      )}

      {!isLoading && !error && facts.length === 0 && (
        <div className="text-center p-8 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg shadow-md">
          <p className="text-lg">{TEXT.noFactsFound}</p>
        </div>
      )}
    </div>
  );
};

export default memo(CategoryScreen);