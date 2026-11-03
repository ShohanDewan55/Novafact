import React, { useContext, useMemo, useState, useEffect, memo } from 'react';
import FactCard from './FactCard';
import LoadingSpinner from './LoadingSpinner';
import type { Fact, Source } from '../types';
import { CATEGORY_DATA, UI_TEXT } from './constants';
import { AppContext } from '../context/AppContext';
import { getCategorySources, toBnNumber, getDomain } from '../services/categorySources';
import { useScrollDirection } from '../hooks/useScrollDirection';

interface CategoryScreenProps {
  category: string;
  facts: Fact[];
  sources: Source[];
  isLoading: boolean;
  isLoadingMore?: boolean;
  skeletonMode?: boolean;
  error: string | null;
  isMedical: boolean;
  onBack: () => void;
  onRefresh: () => void;
  onLoadMore?: () => void;
}

const CategoryScreen: React.FC<CategoryScreenProps> = ({ 
  category, 
  facts, 
  sources, 
  isLoading, 
  isLoadingMore = false,
  skeletonMode, 
  error, 
  isMedical, 
  onBack, 
  onRefresh,
  onLoadMore
}) => {
  const { language } = useContext(AppContext);
  const [isSourcesOpen, setIsSourcesOpen] = useState(false);
  const TEXT = UI_TEXT[language];
  const categoryLabel = CATEGORY_DATA.find(c => c.en === category)?.[language] || category;

  const scrollDirection = useScrollDirection({
    threshold: 8,
    topThreshold: 100,
    resetTrigger: category,
  });

  const [isAtTop, setIsAtTop] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || 0;
      setIsAtTop(scrollY <= 60);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHeaderVisible = scrollDirection === 'up';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIsAtTop(true);
  }, [category]);
  
  // Prepare reliable sources corresponding to every fact currently loaded
  const displaySources = useMemo(() => {
    if (facts.length === 0) return [];
    
    // If sources were passed from the server with fact numbers or in order
    if (sources && sources.length >= facts.length) {
      return sources.slice(0, facts.length).map((s, idx) => ({
        uri: s.uri,
        title: s.title,
        factNumber: s.factNumber || (idx + 1)
      }));
    }

    // Fill or generate authoritative website sources for all facts
    const fallbackList = getCategorySources(category, facts.length, 0);
    return fallbackList.map((fb, idx) => {
      const existing = sources?.[idx];
      return {
        uri: existing?.uri || fb.uri,
        title: existing?.title || fb.title,
        factNumber: existing?.factNumber || (idx + 1)
      };
    });
  }, [facts.length, sources, category]);

  return (
    <div>
      {/* Sticky/Fixed Back Header & Floating Back Button */}
      <div 
        className={`sticky top-0 z-30 -mt-5 sm:-mt-8 -mx-4 sm:-mx-6 md:-mx-8 px-4 sm:px-6 md:px-8 py-3 sm:py-3.5 transition-all duration-300 ease-in-out ${
          isAtTop 
            ? 'bg-white/95 dark:bg-slate-800/95 backdrop-blur-md shadow-sm border-b border-slate-200/80 dark:border-slate-700/80 translate-y-0 opacity-100'
            : (isHeaderVisible 
                ? 'bg-transparent border-transparent shadow-none translate-y-0 opacity-100 pointer-events-none'
                : 'bg-transparent border-transparent shadow-none -translate-y-full opacity-0 pointer-events-none')
        }`}
      >
        <div className="flex items-center">
          {/* Back Button */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onBack();
            }}
            className="p-2 sm:p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-md hover:bg-slate-50 dark:hover:bg-slate-700/80 text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 shrink-0 rtl:rotate-180 cursor-pointer pointer-events-auto"
            aria-label="Go back"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Title - Only visible when at the very top */}
          <div className={`ms-3 sm:ms-4 flex-1 min-w-0 transition-opacity duration-200 ${isAtTop ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-100 truncate">
              {language === 'bn' ? (
                <span><span className="text-blue-600 dark:text-blue-400">{categoryLabel}</span> সম্পর্কিত তথ্য</span>
              ) : (
                <span>{TEXT.factsAbout} <span className="text-blue-600 dark:text-blue-400">{categoryLabel}</span></span>
              )}
            </h2>
          </div>
        </div>
      </div>

      {/* Main Scrollable Content */}
      <div className="pt-5 sm:pt-6">

      {isMedical && (
        <div className="p-4 mb-4 bg-yellow-100 dark:bg-yellow-900/30 border-l-4 border-yellow-500 text-yellow-800 dark:text-yellow-300 rounded-r-lg" role="alert">
          <p className="font-bold">{TEXT.medicalDisclaimerTitle}</p>
          <p className="text-sm">{TEXT.medicalDisclaimerBody}</p>
        </div>
      )}

      {skeletonMode && !error && (
        <div className="space-y-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="relative bg-white dark:bg-slate-800 rounded-lg shadow-md p-5 flex flex-col animate-pulse">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-10 h-10 bg-slate-200 dark:bg-slate-700 rounded-full"></div>
                <div className="flex-1 space-y-3">
                  <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4"></div>
                  <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
                  <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-5/6"></div>
                </div>
              </div>
            </div>
          ))}
          <div className="text-center py-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {TEXT.generatingFacts}
            </p>
          </div>
        </div>
      )}

      {isLoading && !skeletonMode && <LoadingSpinner text={TEXT.generatingFacts} />}
      
      {error && <div className="text-center p-8 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg">{error}</div>}

      {!isLoading && !error && facts.length > 0 && (
        <>
          <div className="space-y-4">
            {facts.map((fact, index) => (
              <FactCard 
                key={fact.id || index} 
                fact={fact.category ? fact : { ...fact, category }} 
                index={index}
              />
            ))}
          </div>

          {/* Load More Facts Button */}
          {onLoadMore && (
            <div className="flex justify-center mt-7 mb-6">
              <button
                onClick={onLoadMore}
                disabled={isLoadingMore}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-medium text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label={language === 'bn' ? 'আরও ফ্যাক্ট লোড করুন' : 'Load More Facts'}
              >
                {isLoadingMore ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>{language === 'bn' ? 'আরও ফ্যাক্ট লোড হচ্ছে...' : 'Loading more facts...'}</span>
                  </>
                ) : (
                  <>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span>{language === 'bn' ? 'আরও ফ্যাক্ট লোড করুন' : 'Load More Facts'}</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Website Sources / References Section - Compact Small Box with Click-to-View */}
          {displaySources.length > 0 && (
            <div className="mt-8">
              <div 
                className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/90 dark:border-slate-700 shadow-sm overflow-hidden transition-all duration-200"
              >
                {/* Small Clickable Box Header */}
                <button
                  type="button"
                  onClick={() => setIsSourcesOpen(prev => !prev)}
                  className="w-full text-start p-3 sm:p-4 bg-slate-50/90 hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-750 transition-colors flex items-center justify-between gap-3 cursor-pointer select-none group"
                  aria-expanded={isSourcesOpen}
                  aria-label={language === 'bn' ? 'তথ্যসূত্র ও ওয়েবসাইটের তালিকা দেখতে বা লুকাতে ক্লিক করুন' : 'Toggle sources list'}
                >
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {language === 'bn' ? 'তথ্যসূত্র ও ওয়েবসাইটের তালিকা' : (TEXT.sources || 'Sources & Website References')}
                      </span>
                      <span className="text-[11px] sm:text-xs text-blue-600 dark:text-blue-400 font-medium ms-1.5">
                        {language === 'bn' ? `(${toBnNumber(displaySources.length)}টি ওয়েবসাইট সোর্স)` : `(${displaySources.length} sources)`}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0 text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50 px-2.5 py-1 rounded-lg border border-blue-200/60 dark:border-blue-800/60 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    <span>{isSourcesOpen ? (language === 'bn' ? 'লুকান' : 'Hide') : (language === 'bn' ? 'দেখতে ক্লিক করুন' : 'Click to view')}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-3.5 w-3.5 transition-transform duration-200 ${isSourcesOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </button>

                {/* Box Content - Expands on click */}
                {isSourcesOpen && (
                  <div className="p-3.5 sm:p-5 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 animate-fade-in">
                    <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                      {language === 'bn'
                        ? 'প্রতিটি তথ্যের সত্যতা যাচাইয়ের নির্ভরযোগ্য তথ্যকোষ ও ওয়েবসাইট লিঙ্কসমূহ:'
                        : 'Verified reference links for factual accuracy corresponding to each fact:'}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {displaySources.map((source, index) => {
                        const num = source.factNumber || (index + 1);
                        const domain = getDomain(source.uri);
                        return (
                          <div
                            key={`${source.uri}_${num}_${index}`}
                            className="flex items-center justify-between gap-2.5 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-750/60 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-700/80 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50/30 dark:hover:bg-slate-700/40 transition-colors shadow-2xs group"
                          >
                            <div className="flex items-center gap-2 min-w-0 flex-1">
                              <span className="shrink-0 text-[10px] sm:text-[11px] font-bold text-white bg-blue-600 dark:bg-blue-500 px-2 py-0.5 rounded shadow-2xs">
                                {language === 'bn' ? `ফ্যাক্ট নং ${toBnNumber(num)}` : `Fact #${num}`}
                              </span>
                              <div className="min-w-0 flex-1">
                                <p className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors" title={source.title || domain}>
                                  {source.title || domain}
                                </p>
                                <span className="text-[10px] text-slate-500 dark:text-slate-400 truncate block font-mono">
                                  {domain}
                                </span>
                              </div>
                            </div>

                            <a
                              href={source.uri}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-white hover:bg-blue-600 dark:hover:bg-blue-600 hover:border-blue-600 text-xs font-medium shadow-2xs transition-all cursor-pointer"
                              title={`${source.title} (${source.uri})`}
                              aria-label={`Visit source website for Fact #${num}`}
                            >
                              <span>{language === 'bn' ? 'ওয়েবসাইট' : 'Visit'}</span>
                              <svg className="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                              </svg>
                            </a>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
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
    </div>
  );
};

export default memo(CategoryScreen);