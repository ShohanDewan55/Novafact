
import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import type { Language } from '../types';

interface OfficialPortalProps {
  onSelectCategory?: (category: string) => void;
}

const PORTAL_TEXT: Record<Language, {
  title: string;
  personalitiesTitle: string;
  personalitiesSub: string;
  booksTitle: string;
  booksSub: string;
}> = {
  en: {
    title: 'Official Collection',
    personalitiesTitle: 'Great Personalities',
    personalitiesSub: 'Biographies and contributions',
    booksTitle: 'Book Summaries',
    booksSub: 'Key insights from famous books',
  },
  bn: {
    title: 'অফিসিয়াল সংগ্রহ',
    personalitiesTitle: 'মহান ব্যক্তিত্ব',
    personalitiesSub: 'বিশ্ববরেণ্য ব্যক্তিদের জীবনী ও অবদান',
    booksTitle: 'বইয়ের সারসংক্ষেপ',
    booksSub: 'বিশ্ববিখ্যাত বইয়ের মূল শিক্ষা',
  },
  hi: {
    title: 'आधिकारिक संग्रह',
    personalitiesTitle: 'महान हस्तियां',
    personalitiesSub: 'महान व्यक्तित्वों की जीवनियां और योगदान',
    booksTitle: 'पुस्तक सारांश',
    booksSub: 'प्रसिद्ध पुस्तकों की मुख्य सीख',
  },
  es: {
    title: 'Colección Oficial',
    personalitiesTitle: 'Grandes Personalidades',
    personalitiesSub: 'Biografías y contribuciones de figuras históricas',
    booksTitle: 'Resúmenes de Libros',
    booksSub: 'Ideas clave de libros famosos',
  },
  ru: {
    title: 'Официальная коллекция',
    personalitiesTitle: 'Великие личности',
    personalitiesSub: 'Биографии и вклад исторических деятелей',
    booksTitle: 'Краткое содержание книг',
    booksSub: 'Ключевые идеи из всемирно известных книг',
  },
  zh: {
    title: '官方精选',
    personalitiesTitle: '伟大人物',
    personalitiesSub: '历史巨匠的生平与重大贡献',
    booksTitle: '书籍精粹',
    booksSub: '世界名著的核心要点与见解',
  },
  ar: {
    title: 'المجموعة الرسمية',
    personalitiesTitle: 'شخصيات عظيمة',
    personalitiesSub: 'السير الذاتية وإسهامات الشخصيات التاريخية',
    booksTitle: 'ملخصات الكتب',
    booksSub: 'الدروس الرئيسية من أشهر الكتب',
  },
  fr: {
    title: 'Collection Officielle',
    personalitiesTitle: 'Grandes Personnalités',
    personalitiesSub: 'Biographies et contributions des grandes figures',
    booksTitle: 'Résumés de Livres',
    booksSub: 'Enseignements clés des livres célèbres',
  },
  pt: {
    title: 'Coleção Oficial',
    personalitiesTitle: 'Grandes Personalidades',
    personalitiesSub: 'Biografias e contribuições de figuras históricas',
    booksTitle: 'Resumos de Livros',
    booksSub: 'Principais lições de livros famosos',
  },
  de: {
    title: 'Offizielle Sammlung',
    personalitiesTitle: 'Große Persönlichkeiten',
    personalitiesSub: 'Biografien und Beiträge bedeutender Persönlichkeiten',
    booksTitle: 'Buchzusammenfassungen',
    booksSub: 'Wichtige Erkenntnisse aus weltbekannten Büchern',
  },
  ja: {
    title: '公式コレクション',
    personalitiesTitle: '偉大な人物',
    personalitiesSub: '歴史的偉人の伝記と偉業',
    booksTitle: '本の要約',
    booksSub: '名著から学ぶ重要インサイト',
  },
  ko: {
    title: '공식 컬렉션',
    personalitiesTitle: '위대한 인물들',
    personalitiesSub: '역사적 위인들의 전기와 업적',
    booksTitle: '책 요약',
    booksSub: '유명 도서의 핵심 인사이트',
  },
};

export const OfficialPortal: React.FC<OfficialPortalProps> = ({ onSelectCategory }) => {
  const { language } = useContext(AppContext);
  const text = PORTAL_TEXT[language] || PORTAL_TEXT.en;

  return (
    <div className="mb-14">
      <div className="flex items-center gap-3 mb-6">
        <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight">
          {text.title}
        </h2>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-slate-200 to-transparent dark:from-slate-800"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 1. Great Personalities Card */}
        <button 
          type="button"
          onClick={() => onSelectCategory && onSelectCategory('Great Personalities')}
          id="personalities-strip"
          className="w-full relative overflow-hidden flex items-center justify-between bg-white dark:bg-slate-900/60 border border-slate-150 dark:border-slate-800 hover:border-amber-500/40 dark:hover:border-amber-500/30 rounded-xl px-4 py-3.5 transition-all duration-300 shadow-sm hover:shadow-md group text-left focus:outline-none focus:ring-2 focus:ring-amber-500/20"
        >
          {/* Subtle Premium Background Waves (SVG Vector Graphics) */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.06] transition-opacity duration-300 group-hover:opacity-[0.07] dark:group-hover:opacity-[0.12]">
            <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M-20 20C40 60 110 -20 190 20C270 60 360 0 430 30" stroke="currentColor" strokeWidth={2} className="text-amber-500" />
              <path d="M-10 40C60 70 130 0 210 40C290 80 380 20 450 50" stroke="currentColor" strokeWidth={1.5} className="text-amber-400" />
            </svg>
          </div>

          <div className="flex items-center gap-4 flex-1 min-w-0">
            {/* Visual Icon Badge */}
            <div className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500/10 to-amber-600/5 dark:from-amber-500/15 dark:to-amber-600/10 text-amber-600 dark:text-amber-400 border border-amber-500/10 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors truncate">
                {text.personalitiesTitle}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate mt-0.5">
                {text.personalitiesSub}
              </span>
            </div>
          </div>
          
          <div className="flex-shrink-0 text-slate-300 dark:text-slate-600 group-hover:text-amber-500/50 dark:group-hover:text-amber-400/50 transition-colors ms-2 rtl:rotate-180">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </button>

        {/* 2. Book Summaries Card */}
        <button 
          type="button"
          onClick={() => onSelectCategory && onSelectCategory('Book Summaries')}
          id="books-strip"
          className="w-full relative overflow-hidden flex items-center justify-between bg-white dark:bg-slate-900/60 border border-slate-150 dark:border-slate-800 hover:border-blue-500/40 dark:hover:border-blue-500/30 rounded-xl px-4 py-3.5 transition-all duration-300 shadow-sm hover:shadow-md group text-left focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          {/* Subtle Premium Background Waves (SVG Vector Graphics) */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.06] transition-opacity duration-300 group-hover:opacity-[0.07] dark:group-hover:opacity-[0.12]">
            <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M-20 20C40 60 110 -20 190 20C270 60 360 0 430 30" stroke="currentColor" strokeWidth={2} className="text-blue-500" />
              <path d="M-10 40C60 70 130 0 210 40C290 80 380 20 450 50" stroke="currentColor" strokeWidth={1.5} className="text-blue-400" />
            </svg>
          </div>

          <div className="flex items-center gap-4 flex-1 min-w-0">
            {/* Visual Icon Badge */}
            <div className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500/10 to-blue-600/5 dark:from-blue-500/15 dark:to-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-500/10 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            
            <div className="flex flex-col min-w-0">
              <span className="text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">
                {text.booksTitle}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate mt-0.5">
                {text.booksSub}
              </span>
            </div>
          </div>
          
          <div className="flex-shrink-0 text-slate-300 dark:text-slate-600 group-hover:text-blue-500/50 dark:group-hover:text-blue-400/50 transition-colors ms-2 rtl:rotate-180">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </button>
      </div>
    </div>
  );
};

