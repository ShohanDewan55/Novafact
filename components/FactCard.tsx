import React, { useState, useRef, useEffect, useContext, memo } from 'react';
import type { Fact } from '../types';
import { UI_TEXT, ALL_CATEGORIES_FOR_LOOKUP } from './constants';
import { AppContext } from '../context/AppContext';
import { MULTILINGUAL_PERSONALITIES, MULTILINGUAL_BOOKS } from '../services/multilingualOfficialData';
import { getMultilingualBookSummary } from '../services/multilingualBookSummaries';
import { translateText } from '../services/geminiService';
import { isTextInLanguage } from '../services/languageUtils';
import { DEFAULT_FALLBACKS_BY_LANG } from '../services/fallbackData';

import { AuthContext } from '../context/AuthContext';
import { firestoreService } from '../services/firestoreService';
import { cleanDisplayText } from '../services/formatUtils';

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
  const { user } = useContext(AuthContext);

  const [showExplanation, setShowExplanation] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [translatedText, setTranslatedText] = useState<string | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  
  const menuRef = useRef<HTMLDivElement>(null);
  const hasRecordedReadRef = useRef(false);

  useEffect(() => {
    if (user?.uid && fact.id && !hasRecordedReadRef.current) {
      hasRecordedReadRef.current = true;
      firestoreService.updateFactReadStats(user.uid, fact.id).catch((err) => {
        console.error("Error updating fact read stats:", err);
      });
    }
  }, [user?.uid, fact.id]);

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

  // Helper to get localized category name
  const getCategoryName = (catIdOrName?: string, lang: string = 'en') => {
    if (!catIdOrName) return '';
    const found = ALL_CATEGORIES_FOR_LOOKUP.find(
      c => c.id.toLowerCase() === catIdOrName.toLowerCase() ||
           c.en.toLowerCase() === catIdOrName.toLowerCase() ||
           c.bn === catIdOrName
    );
    if (found) {
      return (found as any)[lang] || found.bn || found.en;
    }
    return catIdOrName;
  };

  // Reset translated state when language or fact changes
  useEffect(() => {
    setTranslatedText(null);
  }, [language, fact.id]);

  // Determine localized title & subtitle
  let titleToDisplay = typeof fact.title === 'string' 
    ? (isTextInLanguage(fact.title, language) ? fact.title : '') 
    : (fact.title ? (fact.title[language] || '') : '');
  
  let subtitleToDisplay = typeof fact.subtitle === 'string'
    ? (isTextInLanguage(fact.subtitle, language) ? fact.subtitle : '')
    : (fact.subtitle ? (fact.subtitle[language] || '') : '');

  // Determine localized text strictly matching the selected language
  let rawText = '';
  if (fact.id && MULTILINGUAL_PERSONALITIES[fact.id]) {
    const ml = MULTILINGUAL_PERSONALITIES[fact.id];
    if (ml.title[language]) titleToDisplay = ml.title[language];
    if (ml.subtitle[language]) subtitleToDisplay = ml.subtitle[language];
    if (ml.personalityTraits[language]) rawText = ml.personalityTraits[language];
  } else if (fact.id && MULTILINGUAL_BOOKS[fact.id]) {
    const ml = MULTILINGUAL_BOOKS[fact.id];
    if (ml.title[language]) titleToDisplay = ml.title[language];
    if (ml.subtitle[language]) subtitleToDisplay = ml.subtitle[language];
    const mlBookSum = getMultilingualBookSummary(fact.id, language);
    if (mlBookSum) rawText = mlBookSum;
  } else if (typeof fact.text === 'object' && fact.text) {
    const candidate = fact.text[language];
    if (candidate && isTextInLanguage(candidate, language)) {
      rawText = candidate;
    }
  } else if (typeof fact.text === 'string') {
    if (isTextInLanguage(fact.text, language)) {
      rawText = fact.text;
    }
  }

  // Automatic background translation if rawText is missing for the active language
  useEffect(() => {
    if (!rawText && !translatedText && !isTranslating) {
      const cacheKey = `novafact_fact_tr_${fact.id}_${language}`;
      try {
        const cached = localStorage.getItem(cacheKey);
        if (cached && isTextInLanguage(cached, language)) {
          setTranslatedText(cached);
          return;
        }
      } catch (_) {}

      const srcText = typeof fact.text === 'string' 
        ? fact.text 
        : (fact.text ? (fact.text[language] || fact.text['en'] || fact.text['bn'] || Object.values(fact.text).find(v => typeof v === 'string' && v.trim()) || '') : '');

      if (srcText && typeof srcText === 'string' && srcText.trim()) {
        setIsTranslating(true);
        translateText(srcText, language)
          .then(res => {
            if (res && isTextInLanguage(res, language)) {
              const clean = res.trim();
              setTranslatedText(clean);
              try {
                localStorage.setItem(cacheKey, clean);
              } catch (_) {}
            } else {
              const fallbacks = DEFAULT_FALLBACKS_BY_LANG[language] || [];
              const fallbackChoice = fallbacks[index % fallbacks.length] || '';
              if (fallbackChoice) {
                setTranslatedText(fallbackChoice);
              }
            }
          })
          .catch(err => {
            console.warn("Auto-translate error in FactCard:", err);
            const fallbacks = DEFAULT_FALLBACKS_BY_LANG[language] || [];
            const fallbackChoice = fallbacks[index % fallbacks.length] || '';
            if (fallbackChoice) {
              setTranslatedText(fallbackChoice);
            }
          })
          .finally(() => {
            setIsTranslating(false);
          });
      } else {
        const fallbacks = DEFAULT_FALLBACKS_BY_LANG[language] || [];
        const fallbackChoice = fallbacks[index % fallbacks.length] || '';
        if (fallbackChoice) {
          setTranslatedText(fallbackChoice);
        }
      }
    }
  }, [fact.id, fact.text, language, rawText, translatedText, isTranslating, index]);

  titleToDisplay = cleanDisplayText(titleToDisplay);
  subtitleToDisplay = cleanDisplayText(subtitleToDisplay);
  const textToDisplay = cleanDisplayText(translatedText || rawText);

  const getFormattedShareText = () => {
    const isBn = language === 'bn';
    const footer = isBn ? 'আরো তথ্য জানতে ডাউনলোড করুন Novafact app' : 'Download Novafact app to learn more';
    
    const lines: string[] = [];
    if (titleToDisplay) {
      lines.push(titleToDisplay);
    }
    if (subtitleToDisplay) {
      lines.push(subtitleToDisplay);
    }
    if (textToDisplay) {
      lines.push(textToDisplay);
    }
    lines.push('');
    lines.push(footer);

    return lines.join('\n');
  };

  const handleCopy = () => {
    const textToCopy = getFormattedShareText();
    navigator.clipboard.writeText(textToCopy);
    onShowToast(language === 'bn' ? 'ফ্যাক্ট কপি করা হয়েছে!' : TEXT.copied);
  };

  const handleShare = async () => {
    setIsMenuOpen(false);
    const textToShare = getFormattedShareText();
    const shareTitle = titleToDisplay ? `Novafact - ${titleToDisplay}` : 'Novafact';
    if (navigator.share) {
      try {
        await navigator.share({ 
          title: shareTitle, 
          text: textToShare,
        });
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
    <article className="relative bg-white dark:bg-slate-800 rounded-xl shadow-md p-5 transition-all duration-300 hover:shadow-lg flex flex-col animate-fade-in-scale border border-slate-100 dark:border-slate-700/60">
      {/* Date Header (only if date is present) */}
      {fact.date && (
        <div className="flex items-center justify-end pb-2 mb-3 border-b border-slate-100 dark:border-slate-700/60">
          <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">
            {fact.date}
          </span>
        </div>
      )}

      <div className="pb-12">
        <div className="flex items-start space-x-3 sm:space-x-4">
          <div className="flex-shrink-0 w-8 h-8 sm:w-9 sm:h-9 bg-blue-600 text-white flex items-center justify-center rounded-full font-bold text-sm sm:text-base shadow-sm">
            {index + 1}
          </div>
          <div className="flex-1">
            <div className="relative pt-1 space-y-2">
              {titleToDisplay && (
                <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
                  {titleToDisplay}
                </h4>
              )}
              {subtitleToDisplay && (
                <p className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                  {subtitleToDisplay}
                </p>
              )}
              { fact.imageUrl ? (
                  <div className="my-2 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 max-h-56">
                    <img
                      src={fact.imageUrl}
                      alt={titleToDisplay || 'Image'}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  </div>
              ) : null }
              {isTranslating && !textToDisplay ? (
                <div className="animate-pulse space-y-2 py-1">
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-4/5"></div>
                </div>
              ) : (
                <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line">{textToDisplay}</p>
              )}
            </div>
          </div>
        </div>

        {(showExplanation && explanationState) && (
          <div className="mt-4 ps-14">
            {showExplanation && (
              <div className="mt-3 border-t dark:border-slate-700 pt-3">
                {explanationState?.loading && <div className="text-sm text-slate-500 dark:text-slate-400 animate-pulse">{TEXT.gettingExplanation}</div>}
                {explanationState?.error && <div className="text-sm text-red-500">{explanationState.error}</div>}
                {explanationState?.text && <p className="text-sm text-slate-600 dark:text-slate-300">{cleanDisplayText(explanationState.text)}</p>}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="absolute bottom-4 end-4 flex items-center gap-1">
        <button onClick={() => onToggleFavorite(fact)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer" aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}>
          <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${isFavorite ? 'text-yellow-400' : 'text-slate-400'}`} viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
        </button>
        <button onClick={handleCopy} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer" aria-label="Copy fact to clipboard" title="Copy fact">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
        </button>
        <div className="relative" ref={menuRef}>
            <button onClick={() => setIsMenuOpen(prev => !prev)} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer" aria-label="More options">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 12a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0-14a1 1 0 110-2 1 1 0 010 2z" />
                </svg>
            </button>
            {isMenuOpen && (
                <div className="absolute end-0 bottom-full mb-2 w-44 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-1 z-50 animate-fade-in">
                    <div className="py-0.5" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                        <button onClick={toggleExplanation} disabled={explanationState?.loading} className="w-full text-start flex items-center gap-3 px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-50" role="menuitem">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
                            <span>{TEXT.tellMeMore}</span>
                        </button>
                         <button onClick={handleDeepResearchClick} disabled={researchState?.loading} className="w-full text-start flex items-center gap-3 px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 disabled:opacity-50 cursor-pointer" role="menuitem">
                            {researchState?.loading ? (
                              <svg className="animate-spin h-5 w-5 text-blue-600 dark:text-blue-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                              </svg>
                            ) : (
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                            )}
                            <span>{researchState?.loading ? TEXT.conductingResearch : TEXT.deepResearch}</span>
                        </button>
                        <div className="border-t dark:border-slate-600 my-1"></div>
                        <button onClick={handleShare} className="w-full text-left flex items-center gap-3 px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 cursor-pointer" role="menuitem">
                           <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" /></svg>
                           <span>{language === 'bn' ? 'শেয়ার করুন' : 'Share'}</span>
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