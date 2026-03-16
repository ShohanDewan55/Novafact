import React, { useState, useRef, useEffect, useContext, memo } from 'react';
import type { Fact } from '../types';
import { UI_TEXT } from './constants';
import { AppContext } from '../context/AppContext';

interface FactCardProps {
  fact: Fact;
  index: number;
}

const FactCard: React.FC<FactCardProps> = ({ fact, index }) => {
  const { 
    language, 
    favorites,
    onToggleFavorite,
    explanations,
    researchData,
    onGetExplanation,
    onGetDeepResearch,
    onShowToast,
  } = useContext(AppContext);

  const [showExplanation, setShowExplanation] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const menuRef = useRef<HTMLDivElement>(null);

  const TEXT = UI_TEXT[language];
  const explanationState = explanations[fact.id];
  const researchState = researchData[fact.id];
  const isFavorite = favorites.some(f => f.id === fact.id);
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuRef]);

  const textToDisplay = fact.text[language] || fact.text['en'] || Object.values(fact.text)[0];

  if (!textToDisplay) {
    return (
       <article className="relative bg-white dark:bg-slate-800 rounded-lg shadow-md p-5 transition-shadow duration-300 hover:shadow-lg flex items-center justify-center min-h-[100px] opacity-50">
        <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-slate-400 dark:border-slate-500"></div>
       </article>
    );
  }


  const handleCopy = () => {
    navigator.clipboard.writeText(textToDisplay);
    onShowToast(TEXT.copied);
  };

  const handleShare = async () => {
    setIsMenuOpen(false);
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Novafact', text: textToDisplay });
      } catch (error) {
        if ((error as Error).name !== 'AbortError') {
           console.error('Error sharing:', error);
        }
      }
    } else {
      handleCopy();
    }
  };
  
  const toggleExplanation = () => {
    if (!explanationState?.text && !explanationState?.loading) {
      onGetExplanation(fact);
    }
    setShowExplanation(!showExplanation);
    setIsMenuOpen(false);
  }
  
  const handleDeepResearchClick = () => {
      onGetDeepResearch(fact);
      setIsMenuOpen(false);
  }

  return (
    <article className="relative bg-white dark:bg-slate-800 rounded-lg shadow-md p-5 transition-shadow duration-300 hover:shadow-lg flex flex-col animate-fade-in-scale">
      <div className="pb-12">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 w-10 h-10 bg-blue-500 text-white flex items-center justify-center rounded-full font-bold text-lg">
            {index + 1}
          </div>
          <div className="flex-1">
            {fact.date && (
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>{fact.date}</span>
              </div>
            )}
            <div className="relative pt-1.5">
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{textToDisplay}</p>
            </div>
          </div>
        </div>

        {(showExplanation && explanationState) && (
          <div className="mt-4 pl-14">
            {showExplanation && (
              <div className="mt-3 border-t dark:border-slate-700 pt-3">
                {explanationState?.loading && <div className="text-sm text-slate-500 dark:text-slate-400 animate-pulse">{TEXT.gettingExplanation}</div>}
                {explanationState?.error && <div className="text-sm text-red-500">{explanationState.error}</div>}
                {explanationState?.text && <p className="text-sm text-slate-600 dark:text-slate-300">{explanationState.text}</p>}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="absolute bottom-4 right-4 flex items-center gap-1">
        <button onClick={() => onToggleFavorite(fact)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors" aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
          <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${isFavorite ? 'text-yellow-400' : 'text-slate-400'}`} viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
        </button>
        <button onClick={handleCopy} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors" aria-label="Copy fact to clipboard">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
        </button>
        <div className="relative" ref={menuRef}>
            <button onClick={() => setIsMenuOpen(prev => !prev)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors" aria-label="More options">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 12a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0-14a1 1 0 110-2 1 1 0 010 2z" /></svg>
            </button>
            {isMenuOpen && (
                <div className="absolute right-0 bottom-full mb-2 w-48 bg-white dark:bg-slate-700 rounded-md shadow-lg z-20 ring-1 ring-black ring-opacity-5">
                    <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                        <button onClick={toggleExplanation} disabled={explanationState?.loading} className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-50" role="menuitem">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                            <span>{TEXT.tellMeMore}</span>
                        </button>
                         <button onClick={handleDeepResearchClick} disabled={researchState?.loading} className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-50" role="menuitem">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                            <span>{TEXT.deepResearch}</span>
                        </button>
                        <div className="border-t dark:border-slate-600 my-1"></div>
                        <button onClick={handleShare} className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600" role="menuitem">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" /></svg>
                           <span>Share</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
      </div>
    </article>
  );
};

export default memo(FactCard);