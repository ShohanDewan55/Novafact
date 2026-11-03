import React, { useContext, useState, useMemo } from 'react';
import { AppContext } from '../context/AppContext';
import { CreatureCard } from './CreatureCard';
import { CREATURES } from '../services/learnData';
import { useScrollHeader } from '../hooks/useScrollHeader';
import type { TranslatedString, Language, Creature } from '../types';

interface ExploreScreenProps {
  selectedSubSection: 'animals' | null;
  onSelectAnimals: () => void;
  onSelectPersonalities: () => void;
  onBackToExploreHub: () => void;
  onSelectCreature: (id: string) => void;
  onBack?: () => void;
}

const getTranslated = (textObj?: TranslatedString, currentLang: Language = 'en'): string => {
  if (!textObj) return '';
  return textObj[currentLang] || textObj.en || textObj.bn || Object.values(textObj)[0] || '';
};

export const ExploreScreen: React.FC<ExploreScreenProps> = ({
  selectedSubSection,
  onSelectAnimals,
  onSelectPersonalities,
  onBackToExploreHub,
  onSelectCreature,
  onBack,
}) => {
  const { language } = useContext(AppContext);
  const isBn = language === 'bn';
  const [animalSearchQuery, setAnimalSearchQuery] = useState('');

  // Filter animals dynamically by search query
  const filteredCreatures = useMemo(() => {
    const q = animalSearchQuery.trim().toLowerCase();
    if (!q) return CREATURES;

    return CREATURES.filter((c: Creature) => {
      const bnName = (c.name.bn || '').toLowerCase();
      const enName = (c.name.en || '').toLowerCase();
      const sciName = (c.scientificName || '').toLowerCase();
      const habitatBn = (c.biodata?.habitat?.bn || '').toLowerCase();
      const habitatEn = (c.biodata?.habitat?.en || '').toLowerCase();
      const dietBn = (c.biodata?.diet?.bn || '').toLowerCase();
      const dietEn = (c.biodata?.diet?.en || '').toLowerCase();
      const tagBn = (c.categoryTag?.bn || '').toLowerCase();
      const tagEn = (c.categoryTag?.en || '').toLowerCase();

      return (
        bnName.includes(q) ||
        enName.includes(q) ||
        sciName.includes(q) ||
        habitatBn.includes(q) ||
        habitatEn.includes(q) ||
        dietBn.includes(q) ||
        dietEn.includes(q) ||
        tagBn.includes(q) ||
        tagEn.includes(q)
      );
    });
  }, [animalSearchQuery]);

  const { isAtTop, headerClasses, headerContentClasses, floatingBackButtonClasses } = useScrollHeader({ resetTrigger: selectedSubSection });

  // Sub-view: Animals / Living World Grid
  if (selectedSubSection === 'animals') {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-24 space-y-6 animate-fade-in">
        {/* Header with Back Button and Search Bar - Auto-hiding on scroll */}
        <div className={`${headerClasses} -mx-4 sm:-mx-6 px-4 sm:px-6 py-3.5 flex ${isAtTop ? 'flex-col sm:flex-row sm:items-center justify-between gap-4' : 'items-center justify-between'}`}>
          <div className="flex items-center gap-3.5">
            <button
              type="button"
              onClick={onBackToExploreHub}
              className={floatingBackButtonClasses}
              aria-label="Go back to explore hub"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            {/* Title - Only visible when at top */}
            <div className={`min-w-0 ${headerContentClasses}`}>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {isBn ? 'জীবজগৎ' : 'Living World'}
              </h1>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                {isBn
                  ? 'বিভিন্ন পরিচিত প্রাণীদের বিস্তারিত জানুন'
                  : 'Explore iconic animals and wildlife'}
              </p>
            </div>
          </div>

          {/* Simple Clean Search Bar for Animals - Only visible when at top */}
          <div className={`${isAtTop ? 'w-full sm:w-64' : 'hidden'} ${headerContentClasses}`}>
            <div className="relative w-full">
              <input
                type="text"
                placeholder={isBn ? 'প্রাণী অনুসন্ধান করুন...' : 'Search wildlife & creatures...'}
                value={animalSearchQuery}
                onChange={(e) => setAnimalSearchQuery(e.target.value)}
                className="w-full pl-10 pr-9 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-emerald-500 text-slate-900 dark:text-white outline-none transition-shadow shadow-xs placeholder-slate-400 dark:placeholder-slate-500"
              />
              <svg className="w-4 h-4 text-slate-400 absolute left-3 top-2.5 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {animalSearchQuery && (
                <button
                  type="button"
                  onClick={() => setAnimalSearchQuery('')}
                  className="absolute right-2.5 top-2 p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
                  aria-label="Clear search"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Compact Animal Cards Grid (2 cols on mobile, up to 4-5 cols on desktop) */}
        {filteredCreatures.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4.5">
            {filteredCreatures.map((creature) => (
              <CreatureCard
                key={creature.id}
                creature={creature}
                onSelect={onSelectCreature}
                language={language}
              />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center rounded-2xl bg-white dark:bg-slate-850 border-2 border-slate-200 dark:border-slate-700">
            <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">
              {isBn ? `"${animalSearchQuery}" এর জন্য কোনো প্রাণী পাওয়া যায়নি।` : `No animals found matching "${animalSearchQuery}".`}
            </p>
            <button
              type="button"
              onClick={() => setAnimalSearchQuery('')}
              className="mt-3 px-4 py-1.5 text-xs font-bold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              {isBn ? 'সব প্রাণী দেখুন' : 'Show all animals'}
            </button>
          </div>
        )}
      </div>
    );
  }

  // Main Explore Hub: Named "Explore" (এক্সপ্লোর)
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-24 space-y-6 animate-fade-in">
      {/* Top Header - Auto-hiding on scroll */}
      <div className={`${headerClasses} -mx-4 sm:-mx-6 px-4 sm:px-6 py-3.5 flex items-center gap-3.5`}>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className={floatingBackButtonClasses}
            aria-label="Go back"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}
        {/* Title - Only visible when at top */}
        <div className={`flex-1 ${headerContentClasses}`}>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isBn ? 'এক্সপ্লোর' : 'Explore'}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {isBn
              ? 'প্রাণিজগতের জীবন্ত রূপ ও মহান ব্যক্তিত্বদের চমকপ্রদ তথ্য অন্বেষণ করুন'
              : 'Explore the living wonders of wildlife and great historical personalities'}
          </p>
        </div>
      </div>

      {/* Two Main Options: Clean horizontal cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-2">
        {/* Option 1: জীবজগৎ (Living World / Animals) */}
        <button
          type="button"
          onClick={onSelectAnimals}
          className="w-full relative overflow-hidden flex items-center justify-between bg-white dark:bg-slate-850 border-2 border-slate-200 dark:border-slate-700/90 hover:border-emerald-500/60 dark:hover:border-emerald-400/60 rounded-2xl p-5 sm:p-6 transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.1)] group text-left focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer"
        >
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-900/60 text-emerald-600 dark:text-emerald-400 shadow-xs group-hover:scale-105 transition-transform duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>

            <div className="flex flex-col min-w-0">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
                {isBn ? 'জীবজগৎ' : 'Living World'}
              </h2>
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium line-clamp-1 mt-1">
                {isBn ? 'প্রাণীদের বাস্তবসম্মত ছবি, আসল রূপ, বায়োডাটা ও চমকপ্রদ তথ্য' : 'Realistic wildlife photography, species anatomy, and biodata'}
              </span>
            </div>
          </div>

          <div className="flex-shrink-0 text-slate-300 dark:text-slate-600 group-hover:text-emerald-500/80 dark:group-hover:text-emerald-400/80 transition-colors ms-3 rtl:rotate-180">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </button>

        {/* Option 2: ব্যক্তিত্ব (Personalities) */}
        <button
          type="button"
          onClick={onSelectPersonalities}
          className="w-full relative overflow-hidden flex items-center justify-between bg-white dark:bg-slate-850 border-2 border-slate-200 dark:border-slate-700/90 hover:border-amber-500/60 dark:hover:border-amber-400/60 rounded-2xl p-5 sm:p-6 transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.1)] group text-left focus:outline-none focus:ring-2 focus:ring-amber-500/20 cursor-pointer"
        >
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200/80 dark:border-amber-900/60 text-amber-600 dark:text-amber-400 shadow-xs group-hover:scale-105 transition-transform duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>

            <div className="flex flex-col min-w-0">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors truncate">
                {isBn ? 'ব্যক্তিত্ব' : 'Great Personalities'}
              </h2>
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium line-clamp-1 mt-1">
                {isBn ? 'বিশ্ববরেণ্য বিজ্ঞানী, দার্শনিক ও স্মরণীয় ব্যক্তিত্বের জীবনী' : 'Biographies and lasting legacies of historic minds'}
              </span>
            </div>
          </div>

          <div className="flex-shrink-0 text-slate-300 dark:text-slate-600 group-hover:text-amber-500/80 dark:group-hover:text-amber-400/80 transition-colors ms-3 rtl:rotate-180">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </button>
      </div>
    </div>
  );
};

export default ExploreScreen;
