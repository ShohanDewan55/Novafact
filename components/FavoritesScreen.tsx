import React, { useContext, memo } from 'react';
import FactCard from './FactCard';
import type { Fact } from '../types';
import { UI_TEXT } from './constants';
import { AppContext } from '../context/AppContext';


interface FavoritesScreenProps {
  onBack: () => void;
}

const FavoritesScreen: React.FC<FavoritesScreenProps> = ({ onBack }) => {
  const { language, favorites } = useContext(AppContext);
  const TEXT = UI_TEXT[language];

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
        <div className='flex items-center'>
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
            {TEXT.favoritesTitle}
          </h2>
        </div>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center p-8 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg shadow-md">
          <p className="text-lg">{TEXT.favoritesEmpty}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {favorites.map((fact, index) => (
            <FactCard
              key={fact.id}
              fact={fact}
              index={index}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default memo(FavoritesScreen);