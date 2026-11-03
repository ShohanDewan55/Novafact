import React, { useContext, useMemo } from 'react';
import { AppContext } from '../context/AppContext';
import { CREATURES, getCreatureOptimalView } from '../services/learnData';
import { getCreatureSymbol } from './CreatureSymbolicIcons';
import {
  getCreatureSpecimenMetrics,
  getCreatureDynamicObservationNote,
} from '../utils/imageUtils';
import { useScrollHeader } from '../hooks/useScrollHeader';
import type { Creature, TranslatedString, Language } from '../types';

interface CreatureDetailScreenProps {
  creatureId: string;
  onBack: () => void;
}

const getTranslated = (textObj?: TranslatedString, currentLang: Language = 'en'): string => {
  if (!textObj) return '';
  return textObj[currentLang] || textObj.en || textObj.bn || Object.values(textObj)[0] || '';
};

// Common recognizable name ("যে নামে সাধারণ মানুষ তাদেরকে চিনে")
const getCommonRecognizableName = (creature: Creature, language: string = 'en'): string => {
  if (language === 'bn') {
    switch (creature.id) {
      case 'tiger':
        return 'রয়েল বেঙ্গল টাইগার';
      case 'lion':
        return 'সিংহ';
      case 'elephant':
        return 'হাতি';
      case 'cheetah':
        return 'চিতাবাঘ';
      case 'blue-whale':
      case 'whale':
        return 'নীল তিমি';
      case 'falcon':
        return 'বাজপাখি';
      case 'panda':
        return 'পান্ডা';
      case 'chimpanzee':
        return 'শিম্পাঞ্জি';
      case 'human':
        return 'মানুষ';
      default:
        return creature.name.bn || creature.name.en || '';
    }
  }

  return (
    (creature.name as Record<string, string | undefined>)[language] ||
    creature.name.en ||
    creature.name.bn ||
    ''
  );
};

// Helper for Bengali numeral formatting
const toBnNumber = (num: number): string => {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return num.toString().replace(/\d/g, d => bnDigits[parseInt(d, 10)]);
};

const BIODATA_FIELDS: Array<{
  key: 'lifespan' | 'habitat' | 'diet' | 'socialLife' | 'specialTraits';
  label: TranslatedString;
  isFullWidth?: boolean;
}> = [
  {
    key: 'lifespan',
    label: { bn: 'গড় আয়ু', en: 'Lifespan' },
  },
  {
    key: 'habitat',
    label: { bn: 'আবাসস্থল ও ভৌগোলিক বিস্তার', en: 'Habitat & Geographic Range' },
  },
  {
    key: 'diet',
    label: { bn: 'খাদ্যাভ্যাস ও পুষ্টি', en: 'Diet & Feeding' },
  },
  {
    key: 'socialLife',
    label: { bn: 'সামাজিক আচরণ ও জীবনপদ্ধতি', en: 'Social Structure & Behavior' },
  },
  {
    key: 'specialTraits',
    label: { bn: 'অনন্য অভিযোজন ও শারীরিক বৈশিষ্ট্য', en: 'Key Adaptations & Traits' },
    isFullWidth: true,
  },
];

const CreatureDetailScreen: React.FC<CreatureDetailScreenProps> = ({ creatureId, onBack }) => {
  const { language } = useContext(AppContext);
  const isBn = language === 'bn';

  const creature = useMemo(() => {
    return CREATURES.find(c => c.id === creatureId);
  }, [creatureId]);

  // Retrieve single optimal view info
  const viewData = useMemo(() => {
    return getCreatureOptimalView(creatureId);
  }, [creatureId]);

  const creatureName = creature ? getCommonRecognizableName(creature, language) : creatureId;
  const categoryTag = creature?.categoryTag
    ? getTranslated(creature.categoryTag, language)
    : creature?.taxonomicClass || '';

  const metrics = getCreatureSpecimenMetrics(creatureId, isBn);
  const dynamicNote = creature ? getCreatureDynamicObservationNote(creature, isBn) : '';
  const noteText = getTranslated(viewData.observationNote, language) || dynamicNote;

  const { isAtTop, headerClasses, headerContentClasses, floatingBackButtonClasses } = useScrollHeader({ resetTrigger: creatureId });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-24 animate-fade-in">
      {/* Dynamic Auto-Hiding Top Navigation Header on Scroll */}
      <div className={`${headerClasses} -mx-4 sm:-mx-6 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3`}>
        <div className="flex items-center gap-3 min-w-0">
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

          {/* Title - Only visible when at top */}
          <div className={`flex items-center gap-2.5 min-w-0 ${headerContentClasses}`}>
            <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white truncate">
              {creatureName}
            </h1>
            {creature?.scientificName && (
              <span className="hidden sm:inline text-xs font-serif italic text-emerald-700 dark:text-emerald-400 truncate">
                ({creature.scientificName})
              </span>
            )}
          </div>
        </div>
      </div>

      {creature ? (
        <div className="mt-6 space-y-7">
          {/* Zoological Showcase Hero */}
          <section className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900">
            {/* Visual Canvas - Pure Species Vector Identity */}
            <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] bg-slate-50/70 dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 flex items-center justify-center p-6 sm:p-10 overflow-hidden">
              {/* Subtle background circles watermark */}
              <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full border border-slate-300/40 dark:border-slate-700/40 pointer-events-none" />
              <div className="absolute -left-8 -top-8 w-32 h-32 rounded-full border border-slate-300/30 dark:border-slate-700/30 pointer-events-none" />

              {/* 100% Species-Accurate Clean Vector Symbolic Graphic */}
              <div className="relative z-10 flex flex-col items-center justify-center py-2">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-800 dark:text-slate-100 shadow-md group-hover:scale-105 transition-transform">
                  {getCreatureSymbol(creatureId, 'w-16 h-16 sm:w-20 sm:h-20 drop-shadow-xs')}
                </div>
              </div>
            </div>

            {/* Specimen Dimensions & Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-slate-100 dark:divide-slate-800 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850/50 text-xs">
              <div className="p-3.5 text-center">
                <span className="text-[10px] text-slate-400 block font-mono">{isBn ? 'শারীরিক পরিমাপ' : 'Physical Scale'}</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 font-mono mt-0.5 block">{metrics.scale}</span>
              </div>
              <div className="p-3.5 text-center">
                <span className="text-[10px] text-slate-400 block font-mono">{isBn ? 'প্রাকৃতিক ওজন' : 'Natural Weight'}</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 font-mono mt-0.5 block">{metrics.weight}</span>
              </div>
              <div className="p-3.5 text-center">
                <span className="text-[10px] text-slate-400 block font-mono">{isBn ? 'গতি / শক্তি' : 'Velocity / Force'}</span>
                <span className="font-bold text-emerald-700 dark:text-emerald-400 font-mono mt-0.5 block">{metrics.highlight}</span>
              </div>
              <div className="p-3.5 text-center">
                <span className="text-[10px] text-slate-400 block font-mono">{isBn ? 'শ্রেণীবিন্যাস' : 'Taxonomy'}</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 font-mono mt-0.5 block truncate">{creature.taxonomicClass || 'Mammalia'}</span>
              </div>
            </div>

            {/* Title & Anatomical Observation Callout */}
            <div className="p-5 sm:p-6 bg-white dark:bg-slate-900 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {creatureName}
                </h1>
                {creature.scientificName && (
                  <p className="text-sm sm:text-base italic text-emerald-700 dark:text-emerald-400 font-serif">
                    {creature.scientificName}
                  </p>
                )}
              </div>

              {/* Perspective Observation Note */}
              {noteText && (
                <div className="mt-2 p-3.5 sm:p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex items-start gap-3">
                  <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                    <span className="font-bold text-emerald-800 dark:text-emerald-400 block mb-0.5">
                      {isBn ? 'শারীরিক গঠন ও ভিউ পর্যবেক্ষণ:' : 'Anatomical Perspective Observation:'}
                    </span>
                    {noteText}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Biodata Section */}
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>📋</span>
                <span>{isBn ? 'প্রামাণ্য জীববৃত্তান্ত (Biodata)' : 'Authentic Biodata'}</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {BIODATA_FIELDS.map(({ key, label, isFullWidth }) => {
                const text = getTranslated(creature.biodata?.[key], language);
                if (!text) return null;

                return (
                  <div
                    key={key}
                    className={`p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs space-y-1.5 ${
                      isFullWidth ? 'md:col-span-2' : ''
                    }`}
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block">
                      {getTranslated(label, language)}
                    </span>
                    <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
                      {text}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Fascinating Facts Section */}
          {creature.interestingFacts && creature.interestingFacts.length > 0 && (
            <section className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span>💡</span>
                  <span>{isBn ? 'বিস্ময়কর ও চিত্তাকর্ষক তথ্য' : 'Fascinating Facts'}</span>
                </h2>
              </div>

              <div className="space-y-3">
                {creature.interestingFacts.map((fact, index) => {
                  const factText = getTranslated(fact, language);
                  return (
                    <div
                      key={index}
                      className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-xs flex items-start gap-3.5"
                    >
                      <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-800 dark:text-emerald-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {isBn ? toBnNumber(index + 1) : index + 1}
                      </span>
                      <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-normal">
                        {factText}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      ) : (
        <div className="mt-12 text-center p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <p className="text-slate-600 dark:text-slate-400">
            {isBn ? 'প্রাণীর তথ্য পাওয়া যায়নি।' : 'Creature information not found.'}
          </p>
          <button
            type="button"
            onClick={onBack}
            className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors"
          >
            {isBn ? 'ফিরে যান' : 'Go Back'}
          </button>
        </div>
      )}
    </div>
  );
};

export default CreatureDetailScreen;
