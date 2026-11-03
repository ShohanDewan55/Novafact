import React from 'react';
import type { Creature, Language } from '../types';
import { getCreatureSymbol } from './CreatureSymbolicIcons';

interface CreatureCardProps {
  creature: Creature;
  onSelect: (id: string) => void;
  language?: Language;
}

// Get recognizable common name ("যে নামে সাধারণ মানুষ তাদেরকে চিনে")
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

export const CreatureCard: React.FC<CreatureCardProps> = ({
  creature,
  onSelect,
  language = 'en',
}) => {
  const commonName = getCommonRecognizableName(creature, language);

  return (
    <div
      onClick={() => onSelect(creature.id)}
      className="group relative flex flex-col bg-white dark:bg-slate-850 rounded-2xl border-2 border-slate-200 dark:border-slate-700/90 shadow-[0_3px_12px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.12)] hover:border-emerald-500/70 dark:hover:border-emerald-400/70 hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer select-none"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(creature.id);
        }
      }}
    >
      {/* Visual Symbolic Chamber - Pure clean logo without clutter or overlay text */}
      <div className="relative w-full aspect-[4/3] bg-slate-50 dark:bg-slate-900/95 flex items-center justify-center p-3 sm:p-4 border-b border-slate-200 dark:border-slate-700/80 overflow-hidden">
        {/* Clean Vector Symbolic Graphic */}
        <div className="relative z-10 text-slate-700 dark:text-slate-200 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:scale-110 transition-all duration-300 drop-shadow-xs">
          {getCreatureSymbol(creature.id, 'w-14 h-14 sm:w-16 sm:h-16')}
        </div>
      </div>

      {/* Card Lower Content - Only the common recognizable name */}
      <div className="py-2.5 sm:py-3 px-2 sm:px-3 text-center bg-white dark:bg-slate-850">
        <h3 className="text-sm sm:text-base font-bold text-slate-850 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
          {commonName}
        </h3>
      </div>
    </div>
  );
};
