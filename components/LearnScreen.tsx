import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { SUBJECTS, CREATURES } from '../services/learnData';
import { useScrollHeader } from '../hooks/useScrollHeader';
import { CreatureCard } from './CreatureCard';
import type { TranslatedString, Language } from '../types';

interface LearnScreenProps {
  selectedSection: 'subjects' | 'creatures' | null;
  onSelectSection: (section: 'subjects' | 'creatures') => void;
  onBackToMain: () => void;
  onSelectSubject: (id: string) => void;
  onSelectCreature: (id: string) => void;
  onBack?: () => void;
}

const getTranslated = (textObj?: TranslatedString, currentLang: Language = 'en'): string => {
  if (!textObj) return '';
  return textObj[currentLang] || textObj.en || textObj.bn || Object.values(textObj)[0] || '';
};

const LearnScreen: React.FC<LearnScreenProps> = ({
  selectedSection,
  onSelectSection,
  onBackToMain,
  onSelectSubject,
  onSelectCreature,
  onBack,
}) => {
  const { language } = useContext(AppContext);
  const isBn = language === 'bn';

  const { headerClasses, headerContentClasses, floatingBackButtonClasses } = useScrollHeader({ resetTrigger: selectedSection });

  // 1. Subjects Sub-page View
  if (selectedSection === 'subjects') {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6">
        {/* Sticky Header with Back Button */}
        <div className={`${headerClasses} -mx-4 sm:-mx-6 px-4 sm:px-6 py-3.5 flex items-center gap-3.5`}>
          <button
            type="button"
            onClick={onBackToMain}
            className={floatingBackButtonClasses}
            aria-label="Go back to discovery hub"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className={`flex-1 min-w-0 ${headerContentClasses}`}>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
              {isBn ? 'বিষয়' : 'Subjects'}
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {isBn ? 'যেকোনো বিষয়ে ক্লিক করে বিস্তারিত পাঠসমূহ জানুন' : 'Select a discipline to explore detailed lessons'}
            </p>
          </div>
        </div>

        {/* Subjects Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {SUBJECTS.map((subject) => {
            const title = getTranslated(subject.title, language);
            const desc = getTranslated(subject.description, language);

            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onSelectSubject(subject.id)}
                className="w-full text-left p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700/80 shadow-sm hover:shadow-md hover:border-blue-500/40 dark:hover:border-blue-400/30 transition-all duration-200 flex items-start gap-3.5 group cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                aria-label={title}
              >
                <div className="w-11 h-11 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-100/80 dark:border-blue-900/40 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform duration-200 shadow-xs">
                  <span className="select-none">{subject.icon}</span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                      {title}
                    </h2>
                    <div className="text-slate-300 dark:text-slate-600 group-hover:text-blue-500 group-hover:translate-x-0.5 transition-all shrink-0 rtl:rotate-180">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                  {desc && (
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {desc}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. Creatures Sub-page View
  if (selectedSection === 'creatures') {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6">
        {/* Sticky Header with Back Button */}
        <div className={`${headerClasses} -mx-4 sm:-mx-6 px-4 sm:px-6 py-3.5 flex items-center gap-3.5`}>
          <button
            type="button"
            onClick={onBackToMain}
            className={floatingBackButtonClasses}
            aria-label="Go back to discovery hub"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className={`flex-1 min-w-0 ${headerContentClasses}`}>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
              {isBn ? 'প্রাণী' : 'Creatures'}
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {isBn ? 'যেকোনো প্রাণীর কার্ডে চাপ দিয়ে জীবনবৃত্তান্ত ও মজার তথ্য দেখুন' : 'Select a creature to view full biodata and facts'}
            </p>
          </div>
        </div>

        {/* Creatures Responsive Compact Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-4.5">
          {CREATURES.map((creature) => (
            <CreatureCard
              key={creature.id}
              creature={creature}
              onSelect={onSelectCreature}
              language={language}
            />
          ))}
        </div>
      </div>
    );
  }

  // 3. Primary "আবিষ্কার" Hub with Exactly Two Distinct Cards: বিষয় & প্রাণী
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6">
      {/* Top Header */}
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
        <div className={`flex-1 ${headerContentClasses}`}>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isBn ? 'আবিষ্কার' : 'Discover'}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {isBn
              ? 'জ্ঞান ও প্রকৃতির বিস্ময় অন্বেষণ করুন'
              : 'Explore curated sciences and the living world'}
          </p>
        </div>
      </div>

      {/* Two Main Options: বিষয় ও প্রাণী (Styled consistently with the app's card design) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-2">
        {/* Option 1: বিষয় */}
        <button
          type="button"
          onClick={() => onSelectSection('subjects')}
          className="w-full relative overflow-hidden flex items-center justify-between bg-white dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700/80 hover:border-blue-500/40 dark:hover:border-blue-400/30 rounded-2xl p-5 sm:p-6 transition-all duration-300 shadow-sm hover:shadow-md group text-left focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
        >
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/40 text-blue-600 dark:text-blue-400 shadow-xs group-hover:scale-105 transition-transform duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>

            <div className="flex flex-col min-w-0">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                {isBn ? 'বিষয়' : 'Subjects'}
              </h2>
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium line-clamp-1 mt-1">
                {isBn ? 'পদার্থ, রসায়ন, জীববিজ্ঞান ও মহাকাশের পাঠ' : 'Foundational sciences, cosmos, and technology'}
              </span>
            </div>
          </div>

          <div className="flex-shrink-0 text-slate-300 dark:text-slate-600 group-hover:text-blue-500/70 dark:group-hover:text-blue-400/70 transition-colors ms-3 rtl:rotate-180">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </button>

        {/* Option 2: প্রাণী */}
        <button
          type="button"
          onClick={() => onSelectSection('creatures')}
          className="w-full relative overflow-hidden flex items-center justify-between bg-white dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700/80 hover:border-emerald-500/40 dark:hover:border-emerald-400/30 rounded-2xl p-5 sm:p-6 transition-all duration-300 shadow-sm hover:shadow-md group text-left focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer"
        >
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/40 text-emerald-600 dark:text-emerald-400 shadow-xs group-hover:scale-105 transition-transform duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>

            <div className="flex flex-col min-w-0">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
                {isBn ? 'প্রাণী' : 'Creatures'}
              </h2>
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium line-clamp-1 mt-1">
                {isBn ? 'বিচিত্র জীবজগৎ ও স্তন্যপায়ী প্রাণীদের জীবনবৃত্তান্ত' : 'Fascinating wildlife, marine giants, and biodata'}
              </span>
            </div>
          </div>

          <div className="flex-shrink-0 text-slate-300 dark:text-slate-600 group-hover:text-emerald-500/70 dark:group-hover:text-emerald-400/70 transition-colors ms-3 rtl:rotate-180">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </button>
      </div>
    </div>
  );
};

export default LearnScreen;
