import React, { useContext, useMemo } from 'react';
import { AppContext } from '../context/AppContext';
import { SUBJECTS, SUBJECT_TOPICS } from '../services/learnData';
import { getSubjectSymbol } from './SymbolicIcons';
import { useScrollHeader } from '../hooks/useScrollHeader';
import type { TranslatedString, Language } from '../types';

interface SubjectsScreenProps {
  onSelectSubject: (id: string) => void;
  onBack?: () => void;
}

const getTranslated = (textObj?: TranslatedString, currentLang: Language = 'en'): string => {
  if (!textObj) return '';
  return textObj[currentLang] || textObj.en || textObj.bn || Object.values(textObj)[0] || '';
};

const toBnNumber = (num: number): string => {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return num.toString().replace(/\d/g, d => bnDigits[parseInt(d, 10)]);
};

const SUBJECTS_SCREEN_TEXT: Record<Language, {
  heading: string;
  subheading: string;
  lessonsCount: (count: number) => string;
  comingSoon: string;
  exploreBtn: string;
}> = {
  en: {
    heading: 'Subjects',
    subheading: 'Explore core scientific disciplines, laws of nature, and fundamentals',
    lessonsCount: (n) => `${n} Lessons`,
    comingSoon: 'Coming Soon',
    exploreBtn: 'Explore Discipline',
  },
  bn: {
    heading: 'সাবজেক্ট',
    subheading: 'বিজ্ঞানের মৌলিক পাঠ ও গবেষণালব্ধ বিষয়সমূহ অন্বেষণ করুন',
    lessonsCount: (n) => `${toBnNumber(n)} টি পাঠ`,
    comingSoon: 'শীঘ্রই আসছে',
    exploreBtn: 'বিস্তারিত পাঠসমূহ পড়ুন',
  },
  ru: {
    heading: 'Предметы',
    subheading: 'Изучайте фундаментальные науки, законы природы и основы мироздания',
    lessonsCount: (n) => `Уроков: ${n}`,
    comingSoon: 'Скоро',
    exploreBtn: 'Изучить предмет',
  },
  es: {
    heading: 'Temas',
    subheading: 'Explora disciplinas científicas fundamentales, leyes de la naturaleza y conceptos básicos',
    lessonsCount: (n) => `${n} Lecciones`,
    comingSoon: 'Próximamente',
    exploreBtn: 'Explorar disciplina',
  },
  zh: {
    heading: '学科',
    subheading: '探索核心科学学科、自然法则与基础知识',
    lessonsCount: (n) => `${n} 节课`,
    comingSoon: '即将推出',
    exploreBtn: '探索学科',
  },
  hi: {
    heading: 'विषय',
    subheading: 'विज्ञान के मूल सिद्धांतों, प्रकृति के नियमों और प्रमुख विषयों को एक्सप्लोर करें',
    lessonsCount: (n) => `${n} पाठ`,
    comingSoon: 'जल्द आ रहा है',
    exploreBtn: 'विस्तार से पढ़ें',
  },
  ar: {
    heading: 'المواد العلمية',
    subheading: 'استكشف التخصصات العلمية الأساسية وقوانين الطبيعة والمبادئ العلمية',
    lessonsCount: (n) => `${n} دروس`,
    comingSoon: 'قريباً',
    exploreBtn: 'استكشف المادة',
  },
  fr: {
    heading: 'Matières',
    subheading: 'Explorez les disciplines scientifiques fondamentales et les lois de la nature',
    lessonsCount: (n) => `${n} Leçons`,
    comingSoon: 'Bientôt disponible',
    exploreBtn: 'Explorer la matière',
  },
  pt: {
    heading: 'Disciplinas',
    subheading: 'Explore as principais disciplinas científicas, leis da natureza e fundamentos',
    lessonsCount: (n) => `${n} Lições`,
    comingSoon: 'Em breve',
    exploreBtn: 'Explorar disciplina',
  },
  de: {
    heading: 'Fächer',
    subheading: 'Entdecke grundlegende wissenschaftliche Disziplinen und Naturgesetze',
    lessonsCount: (n) => `${n} Lektionen`,
    comingSoon: 'Demnächst',
    exploreBtn: 'Fachgebiet erkunden',
  },
  ja: {
    heading: '科目',
    subheading: '主要な科学分野、自然の法則、基礎知識を体系的に学ぶ',
    lessonsCount: (n) => `${n} レッスン`,
    comingSoon: '近日公開',
    exploreBtn: '詳しく学ぶ',
  },
  ko: {
    heading: '과목',
    subheading: '핵심 과학 분야, 자연의 법칙 및 기초 지식을 탐구하세요',
    lessonsCount: (n) => `${n}개 강의`,
    comingSoon: '출시 예정',
    exploreBtn: '과목 탐색하기',
  },
};

export const SubjectsScreen: React.FC<SubjectsScreenProps> = ({ onSelectSubject }) => {
  const { language } = useContext(AppContext);
  const text = SUBJECTS_SCREEN_TEXT[language] || SUBJECTS_SCREEN_TEXT.en;

  // Map lesson counts
  const lessonCountMap = useMemo(() => {
    const map: Record<string, number> = {};
    for (const topic of SUBJECT_TOPICS) {
      map[topic.subjectId] = (map[topic.subjectId] || 0) + 1;
    }
    return map;
  }, []);

  const { headerClasses, headerContentClasses } = useScrollHeader();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-24 space-y-6 animate-fade-in">
      {/* Auto-Hiding Sticky Top Header on Scroll */}
      <div className={`${headerClasses} -mx-4 sm:-mx-6 px-4 sm:px-6 py-3.5 flex items-center gap-3.5`}>
        {/* Title - Only visible when at top */}
        <div className={`min-w-0 ${headerContentClasses}`}>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {text.heading}
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {text.subheading}
          </p>
        </div>
      </div>

      {/* Subjects High-Contrast Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {SUBJECTS.map((subject) => {
          const title = getTranslated(subject.title, language);
          const desc = getTranslated(subject.description, language);
          const lessonCount = lessonCountMap[subject.id] || 0;

          const isComingSoon = subject.id !== 'physics' && lessonCount === 0;

          return (
            <div
              key={subject.id}
              onClick={() => onSelectSubject(subject.id)}
              className="group relative flex flex-col bg-white dark:bg-slate-850 rounded-2xl border-2 border-slate-200 dark:border-slate-700/90 shadow-[0_4px_16px_rgba(0,0,0,0.07)] hover:shadow-[0_10px_25px_rgba(0,0,0,0.12)] hover:border-blue-500/70 dark:hover:border-blue-400/70 hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer select-none"
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectSubject(subject.id);
                }
              }}
            >
              {/* Distinct Visual Symbolic Chamber (16:9 ratio with defined contrast) */}
              <div className="relative w-full aspect-[16/9] bg-slate-100 dark:bg-slate-900/95 flex items-center justify-center p-6 border-b-2 border-slate-200 dark:border-slate-700/80 overflow-hidden">
                {/* Subtle Background Watermark circles */}
                <div className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full border border-slate-300/60 dark:border-slate-700/60 pointer-events-none" />
                <div className="absolute -left-6 -top-6 w-24 h-24 rounded-full border border-slate-300/40 dark:border-slate-700/40 pointer-events-none" />

                {/* Clean Vector Symbolic Graphic */}
                <div className="relative z-10 text-slate-700 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:scale-110 transition-all duration-300 drop-shadow-xs">
                  {getSubjectSymbol(subject.id, 'w-14 h-14 sm:w-16 sm:h-16')}
                </div>

                {/* Lesson Count / Coming Soon Tag in Header */}
                <div
                  className={`absolute top-3.5 end-3.5 text-[11px] font-bold px-2.5 py-1 rounded-lg border shadow-xs ${
                    isComingSoon
                      ? 'bg-amber-50 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800/70'
                      : 'text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700'
                  }`}
                >
                  {isComingSoon ? text.comingSoon : text.lessonsCount(lessonCount)}
                </div>
              </div>

              {/* Card Lower Content */}
              <div className="p-5 flex-1 flex flex-col justify-between bg-white dark:bg-slate-850">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1">
                    {title}
                  </h2>
                  {desc && (
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                      {desc}
                    </p>
                  )}
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200/90 dark:border-slate-700/70 flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  <span>{isComingSoon ? text.comingSoon : text.exploreBtn}</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 transform group-hover:translate-x-1 transition-transform rtl:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SubjectsScreen;
