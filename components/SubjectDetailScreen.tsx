import React, { useContext, useMemo } from 'react';
import { AppContext } from '../context/AppContext';
import { SUBJECTS, PHYSICS_LEVELS } from '../services/learnData';
import { getSubjectSymbol } from './SymbolicIcons';
import { useScrollHeader } from '../hooks/useScrollHeader';
import type { Language, TranslatedString } from '../types';

interface SubjectDetailScreenProps {
  subjectId: string;
  onBack: () => void;
  onSelectTopic: (id: string) => void;
}

const getTranslated = (textObj?: TranslatedString, currentLang: Language = 'bn'): string => {
  if (!textObj) return '';
  return textObj[currentLang] || textObj.bn || textObj.en || Object.values(textObj)[0] || '';
};

const toBnNumber = (num: number | string): string => {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num).replace(/\d/g, (d) => bnDigits[parseInt(d, 10)]);
};

const PHYSICS_UI_TEXT: Record<
  Language,
  {
    backLabel: string;
    introSummary: string;
    levelTab: (num: number) => string;
  }
> = {
  bn: {
    backLabel: 'ফিরে যান',
    introSummary:
      'আমাদের চারপাশের প্রকৃতি ও মহাবিশ্ব কীভাবে কাজ করে — বস্তু, স্থান, সময়, গতি, বল, আলো, শব্দ ও শক্তির সহজ ও পরিষ্কার ধারণা। এখানে কোনো জটিল অঙ্ক বা মুখস্থ করার চাপ নেই; একদম শুরু থেকে পর্যায়ক্রমে ফিজিক্সের আসল রূপটি অনুভব করুন।',
    levelTab: (n) => `লেভেল ${toBnNumber(n)}`,
  },
  en: {
    backLabel: 'Go back',
    introSummary:
      'Discover how nature and our universe work — clear, everyday explanations of matter, space, time, motion, force, light, sound, and energy. Built for curious minds of all ages without heavy equations or rote memorization.',
    levelTab: (n) => `Level ${n}`,
  },
  ru: {
    backLabel: 'Назад',
    introSummary:
      'Узнайте, как устроены природа и Вселенная — простые и понятные объяснения материи, пространства, времени, движения, силы, света, звука и энергии без сложных формул.',
    levelTab: (n) => `Уровень ${n}`,
  },
  es: {
    backLabel: 'Volver',
    introSummary:
      'Descubre cómo funcionan la naturaleza y el universo: explicaciones claras y cotidianas sobre materia, espacio, tiempo, movimiento, fuerza, luz, sonido y energía.',
    levelTab: (n) => `Nivel ${n}`,
  },
  zh: {
    backLabel: '返回',
    introSummary:
      '探索自然与宇宙的运作方式——用通俗易懂的语言认识物质、空间、时间、运动、力、光、声音与能量，无需死记硬背复杂公式。',
    levelTab: (n) => `级别 ${n}`,
  },
  hi: {
    backLabel: 'वापस जाएं',
    introSummary:
      'जानें कि हमारे चारों ओर की प्रकृति और ब्रह्मांड कैसे काम करते हैं — पदार्थ, स्थान, समय, गति, बल, प्रकाश, ध्वनि और ऊर्जा की सरल और स्पष्ट समझ।',
    levelTab: (n) => `लेवल ${n}`,
  },
  ar: {
    backLabel: 'رجوع',
    introSummary:
      'اكتشف كيف تعمل الطبيعة والكون من حولنا — شرح واضح ومبسط للمادة والمكان والزمان والحركة والقوة والضوء والصوت والطاقة.',
    levelTab: (n) => `المستوى ${n}`,
  },
  fr: {
    backLabel: 'Retour',
    introSummary:
      'Découvrez comment fonctionnent la nature et l’univers — des explications claires sur la matière, l’espace, le temps, le mouvement, la force, la lumière et l’énergie.',
    levelTab: (n) => `Niveau ${n}`,
  },
  pt: {
    backLabel: 'Voltar',
    introSummary:
      'Descubra como a natureza e o universo funcionam — explicações claras sobre matéria, espaço, tempo, movimento, força, luz, som e energia.',
    levelTab: (n) => `Nível ${n}`,
  },
  de: {
    backLabel: 'Zurück',
    introSummary:
      'Verstehen Sie, wie Natur und Universum funktionieren — klare Erklärungen zu Materie, Raum, Zeit, Bewegung, Kraft, Licht, Schall und Energie.',
    levelTab: (n) => `Level ${n}`,
  },
  ja: {
    backLabel: '戻る',
    introSummary:
      '自然と宇宙の仕組みをやさしく理解する — 物質、空間、時間、運動、力、光、音、エネルギーの基本をわかりやすく解説します。',
    levelTab: (n) => `レベル ${n}`,
  },
  ko: {
    backLabel: '뒤로 가기',
    introSummary:
      '자연과 우주가 어떻게 작동하는지 쉽고 명확하게 이해하세요 — 물질, 공간, 시간, 운동, 힘, 빛, 소리, 에너지의 핵심 개념을 차근차근 알아봅니다.',
    levelTab: (n) => `레벨 ${n}`,
  },
};

const SubjectDetailScreen: React.FC<SubjectDetailScreenProps> = ({
  subjectId,
  onSelectTopic,
}) => {
  const { language } = useContext(AppContext);

  const subject = useMemo(
    () => SUBJECTS.find((s) => s.id === subjectId),
    [subjectId]
  );

  const { headerClasses, headerContentClasses } =
    useScrollHeader({ resetTrigger: subjectId });

  // Experimental Stage: Only Physics ('physics') has the newly designed interface right now;
  // other subjects remain clean until Physics is reviewed and finalized.
  const COMING_SOON_NOTE: Record<Language, { badge: string; desc: string }> = {
    bn: {
      badge: 'শীঘ্রই আসছে',
      desc: 'এই বিষয়ের সহজ ও ধাপে ধাপে সাজানো পাঠ্যক্রম বর্তমানে প্রস্তুত করা হচ্ছে। খুব শীঘ্রই এটি সবার জন্য উন্মুক্ত করা হবে।',
    },
    en: {
      badge: 'Coming Soon',
      desc: 'Structured step-by-step lessons for this subject are currently under preparation and will be available soon.',
    },
    ru: {
      badge: 'Скоро',
      desc: 'Пошаговые уроки по этому предмету сейчас готовятся и скоро станут доступны.',
    },
    es: {
      badge: 'Próximamente',
      desc: 'Las lecciones paso a paso para esta materia están en preparación y estarán disponibles pronto.',
    },
    zh: {
      badge: '即将推出',
      desc: '该学科的分步课程正在精心编写中，不久后即将开放。',
    },
    hi: {
      badge: 'जल्द आ रहा है',
      desc: 'इस विषय के चरणबद्ध पाठ अभी तैयार किए जा रहे हैं और जल्द ही उपलब्ध होंगे।',
    },
    ar: {
      badge: 'قريباً',
      desc: 'يجري حالياً إعداد الدروس المتدرجة لهذا الموضوع وستتوفر قريباً.',
    },
    fr: {
      badge: 'Bientôt disponible',
      desc: 'Les leçons progressives pour cette matière sont en cours de préparation et seront bientôt disponibles.',
    },
    pt: {
      badge: 'Em breve',
      desc: 'As lições passo a passo desta disciplina estão sendo preparadas e estarão disponíveis em breve.',
    },
    de: {
      badge: 'Demnächst',
      desc: 'Die schrittweisen Lektionen für dieses Fach werden derzeit vorbereitet und bald veröffentlicht.',
    },
    ja: {
      badge: '近日公開',
      desc: 'この科目の段階的なレッスンは現在準備中であり、まもなく公開されます。',
    },
    ko: {
      badge: '출시 예정',
      desc: '이 과목의 단계별 학습 콘텐츠가 현재 준비 중이며 곧 제공될 예정입니다.',
    },
  };

  if (subjectId !== 'physics') {
    const notice = COMING_SOON_NOTE[language] || COMING_SOON_NOTE.en;
    const fallbackTitle = subject ? getTranslated(subject.title, language) : subjectId;
    const fallbackDesc = subject ? getTranslated(subject.description, language) : '';

    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-24 animate-fade-in">
        <div
          className={`${headerClasses} -mx-4 sm:-mx-6 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className={`flex items-center gap-2.5 min-w-0 ${headerContentClasses}`}>
              <span className="text-base sm:text-lg font-bold text-[#172638] dark:text-slate-100 truncate">
                {fallbackTitle}
              </span>
            </div>
          </div>
        </div>

        <section className="mt-4 sm:mt-6 rounded-2xl border border-[#D8E6F6] dark:border-slate-700 bg-gradient-to-br from-[#EEF5FD] via-[#F5F9FE] to-[#E8F1FC] dark:from-slate-800/95 dark:via-slate-800/90 dark:to-slate-800 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">
            <div
              className="w-14 h-14 rounded-2xl bg-[#E1EDFA] dark:bg-blue-950/70 border border-[#C8DDF5] dark:border-blue-800/60 flex items-center justify-center text-[#255899] dark:text-blue-300 shrink-0"
              aria-hidden="true"
            >
              {getSubjectSymbol(subjectId, 'w-8 h-8')}
            </div>
            <div className="flex-1 min-w-0 space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-xl sm:text-2xl font-bold text-[#172638] dark:text-white tracking-tight">
                  {fallbackTitle}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/50">
                  {notice.badge}
                </span>
              </div>
              {fallbackDesc && (
                <p className="text-sm sm:text-[15px] text-[#334155] dark:text-slate-300 leading-relaxed">
                  {fallbackDesc}
                </p>
              )}
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-1 border-t border-slate-200/70 dark:border-slate-700/70">
                {notice.desc}
              </p>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const ui = PHYSICS_UI_TEXT[language] || PHYSICS_UI_TEXT.en;
  const subjectTitle = subject
    ? getTranslated(subject.title, language)
    : language === 'bn'
    ? 'ফিজিক্স'
    : 'Physics';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-24 animate-fade-in">
      {/* ================================================================
          1. TOP BAR — Subject title bar (Back button handled at bottom-left)
         ================================================================ */}
      <div
        className={`${headerClasses} -mx-4 sm:-mx-6 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3`}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className={`flex items-center gap-2.5 min-w-0 ${headerContentClasses}`}>
            <span className="text-base sm:text-lg font-bold text-[#172638] dark:text-slate-100 truncate">
              {subjectTitle}
            </span>
          </div>
        </div>
      </div>

      {/* ================================================================
          2. HERO / INTRO CARD — Soft Watercolor Blue Wash
         ================================================================ */}
      <section
        aria-labelledby="physics-hero-heading"
        className="mt-4 sm:mt-6 rounded-2xl border border-[#D8E6F6] dark:border-blue-900/50 bg-gradient-to-br from-[#EEF5FD] via-[#F5F9FE] to-[#E8F1FC] dark:from-slate-800/95 dark:via-slate-800/90 dark:to-slate-800 p-5 sm:p-7 shadow-[0_2px_10px_rgba(37,88,153,0.04)]"
      >
        <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">
          {/* Soft Watercolor Icon Frame */}
          <div
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#E1EDFA] dark:bg-blue-950/70 border border-[#C8DDF5] dark:border-blue-800/60 flex items-center justify-center text-[#255899] dark:text-blue-300 shrink-0"
            aria-hidden="true"
          >
            {getSubjectSymbol('physics', 'w-7 h-7 sm:w-8 sm:h-8')}
          </div>

          <div className="flex-1 min-w-0 space-y-2">
            {/* Main Subject Title */}
            <h1
              id="physics-hero-heading"
              className="text-xl sm:text-2xl font-bold text-[#172638] dark:text-white tracking-tight leading-snug"
            >
              {subjectTitle}
            </h1>

            {/* Clear, Calm Subject Introduction */}
            <p className="text-sm sm:text-[15px] text-[#334155] dark:text-slate-300 leading-[1.75] font-normal max-w-3xl">
              {ui.introSummary}
            </p>
          </div>
        </div>
      </section>

      {/* ================================================================
          3. SERIAL LEVEL CARDS — Attached Small "লেভেল" Box on Top of Each Card
         ================================================================ */}
      <div className="mt-6 sm:mt-8 space-y-5">
        {PHYSICS_LEVELS.map((lvl) => {
          const levelTitle = getTranslated(lvl.title, language);

          return (
            <div key={lvl.levelNumber} className="flex flex-col items-start">
              {/* Small Attached "লেভেল" Box on Top of the Card */}
              <div className="ms-4 px-3 py-1 rounded-t-lg bg-[#E4EFFC] dark:bg-slate-800 border border-b-0 border-[#CFE0F5] dark:border-slate-700 text-[11.5px] sm:text-xs font-bold text-[#255899] dark:text-blue-300 select-none">
                {ui.levelTab(lvl.levelNumber)}
              </div>

              {/* Whole-Card Clickable Level Card (No Extra Inner Button) */}
              <button
                type="button"
                onClick={() => onSelectTopic(lvl.topicId)}
                className="w-full text-start rounded-2xl border border-[#D5E4F5] dark:border-slate-700/80 bg-[#F2F7FD] dark:bg-slate-800/90 hover:bg-[#E8F1FC] dark:hover:bg-slate-800 hover:border-[#B8D3F2] dark:hover:border-blue-500/40 px-5 sm:px-6 py-4 sm:py-5 transition-all duration-150 cursor-pointer shadow-[0_1px_5px_rgba(37,88,153,0.03)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#255899]"
              >
                <h2 className="text-base sm:text-lg font-bold text-[#172638] dark:text-slate-100 leading-snug">
                  {levelTitle}
                </h2>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SubjectDetailScreen;
