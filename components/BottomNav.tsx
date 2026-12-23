import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import type { Language } from '../types';
import { useScrollDirection } from '../hooks/useScrollDirection';

export type BottomNavTab = 'home' | 'books' | 'subjects' | 'explore' | 'learn' | 'discover' | 'personalities';

interface BottomNavProps {
  activeTab: BottomNavTab | null;
  onTabChange: (tab: BottomNavTab) => void;
  resetScrollTrigger?: any;
}

const NAV_LABELS: Record<string, Record<Language, string>> = {
  home: {
    bn: 'হোম',
    en: 'Home',
    ru: 'Главная',
    es: 'Inicio',
    zh: '首页',
    hi: 'होम',
    ar: 'الرئيسية',
    fr: 'Accueil',
    pt: 'Início',
    de: 'Startseite',
    ja: 'ホーム',
    ko: '홈',
  },
  books: {
    bn: 'বুকস',
    en: 'Books',
    ru: 'Книги',
    es: 'Libros',
    zh: '书籍',
    hi: 'किताबें',
    ar: 'كتب',
    fr: 'Livres',
    pt: 'Livros',
    de: 'Bücher',
    ja: '本',
    ko: '책',
  },
  subjects: {
    bn: 'সাবজেক্ট',
    en: 'Subjects',
    ru: 'Предметы',
    es: 'Temas',
    zh: '学科',
    hi: 'विषय',
    ar: 'المواد',
    fr: 'Matières',
    pt: 'Disciplinas',
    de: 'Fächer',
    ja: '科目',
    ko: '과목',
  },
  explore: {
    bn: 'এক্সপ্লোর',
    en: 'Explore',
    ru: 'Обзор',
    es: 'Explorar',
    zh: '探索',
    hi: 'एक्सप्लोर',
    ar: 'استكشاف',
    fr: 'Explorer',
    pt: 'Explorar',
    de: 'Entdecken',
    ja: '探索',
    ko: '탐색',
  },
  discover: {
    bn: 'এক্সপ্লোর',
    en: 'Explore',
    ru: 'Обзор',
    es: 'Explorar',
    zh: '探索',
    hi: 'एक्सप्लोर',
    ar: 'استكشاف',
    fr: 'Explorer',
    pt: 'Explorar',
    de: 'Entdecken',
    ja: '探索',
    ko: '탐색',
  },
  learn: {
    bn: 'এক্সপ্লোর',
    en: 'Explore',
    ru: 'Обзор',
    es: 'Explorar',
    zh: '探索',
    hi: 'एक्सप्लोर',
    ar: 'استكشاف',
    fr: 'Explorer',
    pt: 'Explorar',
    de: 'Entdecken',
    ja: '探索',
    ko: '탐색',
  },
  personalities: {
    bn: 'পার্সোনালিটিজ',
    en: 'Personalities',
    ru: 'Личности',
    es: 'Personalidades',
    zh: '名人',
    hi: 'हस्तियां',
    ar: 'شخصيات',
    fr: 'Personnalités',
    pt: 'Personalidades',
    de: 'Persönlichkeiten',
    ja: '偉人',
    ko: '인물',
  },
};

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange, resetScrollTrigger }) => {
  const { language, isSearching } = useContext(AppContext);

  const scrollDirection = useScrollDirection({
    threshold: 8,
    topThreshold: 80,
    resetTrigger: resetScrollTrigger,
  });

  const isNavVisible = !isSearching && scrollDirection === 'up';

  const getLabel = (tab: BottomNavTab): string => {
    return NAV_LABELS[tab]?.[language] || NAV_LABELS[tab]?.['en'] || tab;
  };

  const isTabActive = (tab: BottomNavTab): boolean => {
    if (tab === 'explore' || tab === 'discover' || tab === 'learn' || tab === 'personalities') {
      return activeTab === 'explore' || activeTab === 'discover' || activeTab === 'learn' || activeTab === 'personalities';
    }
    return activeTab === tab;
  };

  const navItems: { tab: BottomNavTab; icon: React.ReactNode }[] = [
    {
      tab: 'home',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={activeTab === 'home' ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={activeTab === 'home' ? 1.5 : 2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      tab: 'books',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={activeTab === 'books' ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={activeTab === 'books' ? 1.5 : 2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
    },
    {
      tab: 'subjects',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill={activeTab === 'subjects' ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={activeTab === 'subjects' ? 1.5 : 2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-5.25 6.557q0-.222.01-.443" />
        </svg>
      ),
    },
    {
      tab: 'explore',
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={isTabActive('explore') ? 2 : 1.75}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            fill={isTabActive('explore') ? 'currentColor' : 'none'}
            d="M15.5 8.5l-2.5 5.5-5.5 2.5 2.5-5.5 5.5-2.5z"
          />
        </svg>
      ),
    },
  ];

  return (
    <nav
      className={`fixed bottom-0 inset-x-0 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700/80 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] z-40 pb-[env(safe-area-inset-bottom)] transition-all duration-300 ease-in-out ${
        isNavVisible && !isSearching
          ? 'translate-y-0 opacity-100'
          : 'translate-y-full opacity-0 pointer-events-none'
      }`}
      style={isSearching ? { display: 'none', pointerEvents: 'none' } : undefined}
      aria-label="Bottom Navigation"
      aria-hidden={!isNavVisible || isSearching}
    >
      <div className="max-w-md mx-auto flex items-center justify-around h-16 px-2">
        {navItems.map(({ tab, icon }) => {
          const active = isTabActive(tab);
          return (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              type="button"
              className={`flex flex-col items-center justify-center flex-1 py-1 transition-all duration-150 select-none cursor-pointer ${
                active
                  ? 'text-blue-600 dark:text-blue-400 font-semibold scale-105'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              <div className="transition-transform duration-150">
                {icon}
              </div>
              <span className={`text-[11px] mt-0.5 tracking-tight ${active ? 'font-bold' : 'font-medium'}`}>
                {getLabel(tab)}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
