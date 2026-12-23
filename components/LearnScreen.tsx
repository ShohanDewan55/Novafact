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

const LEARN_SCREEN_TEXT: Record<Language, {
  subjectsTitle: string;
  subjectsSub: string;
  subjectsCardDesc: string;
  creaturesTitle: string;
  creaturesSub: string;
  creaturesCardDesc: string;
  discoverTitle: string;
  discoverSub: string;
}> = {
  en: {
    subjectsTitle: 'Subjects',
    subjectsSub: 'Select a discipline to explore detailed lessons',
    subjectsCardDesc: 'Foundational sciences, cosmos, and technology',
    creaturesTitle: 'Creatures',
    creaturesSub: 'Select a creature to view full biodata and facts',
    creaturesCardDesc: 'Fascinating wildlife, marine giants, and biodata',
    discoverTitle: 'Discover',
    discoverSub: 'Explore curated sciences and the living world',
  },
  bn: {
    subjectsTitle: 'সাবজেক্ট',
    subjectsSub: 'যেকোনো সাবজেক্টে ক্লিক করে বিস্তারিত পাঠসমূহ জানুন',
    subjectsCardDesc: 'ফিজিক্স, কেমিস্ট্রি, বায়োলজি ও স্পেসের পাঠ',
    creaturesTitle: 'ক্রিয়েচার্স',
    creaturesSub: 'যেকোনো প্রাণীর কার্ডে চাপ দিয়ে জীবনবৃত্তান্ত ও মজার তথ্য দেখুন',
    creaturesCardDesc: 'বিচিত্র জীবজগৎ ও স্তন্যপায়ী প্রাণীদের জীবনবৃত্তান্ত',
    discoverTitle: 'ডিসকভার',
    discoverSub: 'জ্ঞান ও প্রকৃতির বিস্ময় এক্সপ্লোর করুন',
  },
  ru: {
    subjectsTitle: 'Предметы',
    subjectsSub: 'Выберите дисциплину для изучения подробных уроков',
    subjectsCardDesc: 'Фундаментальные науки, космос и технологии',
    creaturesTitle: 'Животные',
    creaturesSub: 'Выберите животное, чтобы увидеть биоданные и факты',
    creaturesCardDesc: 'Удивительная дикая природа, морские гиганты и биоданные',
    discoverTitle: 'Открытия',
    discoverSub: 'Исследуйте мир науки и живой природы',
  },
  es: {
    subjectsTitle: 'Temas',
    subjectsSub: 'Selecciona una disciplina para explorar lecciones detalladas',
    subjectsCardDesc: 'Ciencias fundamentales, cosmos y tecnología',
    creaturesTitle: 'Criaturas',
    creaturesSub: 'Selecciona un animal para ver su perfil biológico y datos',
    creaturesCardDesc: 'Vida silvestre fascinante, gigantes marinos y perfil biológico',
    discoverTitle: 'Descubrir',
    discoverSub: 'Explora las ciencias y el mundo vivo',
  },
  zh: {
    subjectsTitle: '学科',
    subjectsSub: '选择一个学科以探索详细课程',
    subjectsCardDesc: '基础科学、宇宙与现代科技',
    creaturesTitle: '生物',
    creaturesSub: '点击任意动物卡片查看完整档案与趣味知识',
    creaturesCardDesc: '奇妙野生动物、海洋巨兽与生物档案',
    discoverTitle: '发现',
    discoverSub: '探索科学知识与自然界的奥秘',
  },
  hi: {
    subjectsTitle: 'विषय',
    subjectsSub: 'विस्तृत पाठ पढ़ने के लिए किसी भी विषय का चयन करें',
    subjectsCardDesc: 'भौतिकी, रसायन, जीव विज्ञान और अंतरिक्ष के पाठ',
    creaturesTitle: 'प्राणी',
    creaturesSub: 'पूरा बायोडाटा और रोचक तथ्य देखने के लिए किसी प्राणी को चुनें',
    creaturesCardDesc: 'अद्भुत वन्यजीव और स्तनधारी प्राणियों का जीवन परिचय',
    discoverTitle: 'खोज',
    discoverSub: 'ज्ञान और प्रकृति के आश्चर्यों को एक्सप्लोर करें',
  },
  ar: {
    subjectsTitle: 'المواد',
    subjectsSub: 'اختر مادة لاستكشاف الدروس التفصيلية',
    subjectsCardDesc: 'العلوم الأساسية والفضاء والتكنولوجيا',
    creaturesTitle: 'الكائنات الحية',
    creaturesSub: 'اختر كائناً لعرض البيانات الحيوية والحقائق الكاملة',
    creaturesCardDesc: 'الحياة البرية المذهلة والعماليق البحرية والبيانات الحيوية',
    discoverTitle: 'اكتشف',
    discoverSub: 'استكشف العلوم المختارة وعالم الأحياء',
  },
  fr: {
    subjectsTitle: 'Matières',
    subjectsSub: 'Sélectionnez une discipline pour explorer des leçons détaillées',
    subjectsCardDesc: 'Sciences fondamentales, cosmos et technologie',
    creaturesTitle: 'Créatures',
    creaturesSub: 'Sélectionnez un animal pour voir son profil biologique et ses faits',
    creaturesCardDesc: 'Faune fascinante, géants marins et données biologiques',
    discoverTitle: 'Découvrir',
    discoverSub: 'Explorez les sciences et le monde vivant',
  },
  pt: {
    subjectsTitle: 'Disciplinas',
    subjectsSub: 'Selecione uma disciplina para explorar lições detalhadas',
    subjectsCardDesc: 'Ciências fundamentais, cosmos e tecnologia',
    creaturesTitle: 'Criaturas',
    creaturesSub: 'Selecione um animal para ver dados biológicos e fatos completos',
    creaturesCardDesc: 'Vida selvagem fascinante, gigantes marinhos e dados biológicos',
    discoverTitle: 'Descobrir',
    discoverSub: 'Explore as ciências e o mundo vivo',
  },
  de: {
    subjectsTitle: 'Fächer',
    subjectsSub: 'Wähle ein Fachgebiet, um detaillierte Lektionen zu erkunden',
    subjectsCardDesc: 'Grundlagenwissenschaften, Kosmos und Technologie',
    creaturesTitle: 'Lebewesen',
    creaturesSub: 'Wähle ein Tier für vollständige Biodaten und Fakten',
    creaturesCardDesc: 'Faszinierende Tierwelt, Meeresriesen und Biodaten',
    discoverTitle: 'Entdecken',
    discoverSub: 'Erkunde Wissenschaften und die lebendige Natur',
  },
  ja: {
    subjectsTitle: '科目',
    subjectsSub: '分野を選択して詳しいレッスンを学ぶ',
    subjectsCardDesc: '基礎科学、宇宙、テクノロジー',
    creaturesTitle: '生き物',
    creaturesSub: '動物を選択して詳細な生態データと豆知識を見る',
    creaturesCardDesc: '魅力的な野生動物、海の巨大生物、生態データ',
    discoverTitle: '発見',
    discoverSub: '科学と自然界の驚異を探索する',
  },
  ko: {
    subjectsTitle: '과목',
    subjectsSub: '상세 강의를 탐색할 학문 분야를 선택하세요',
    subjectsCardDesc: '기초 과학, 우주 및 기술',
    creaturesTitle: '생물',
    creaturesSub: '생물을 선택하여 전체 생태 정보와 사실을 확인하세요',
    creaturesCardDesc: '흥미로운 야생 동물, 해양 거대 생물 및 생태 정보',
    discoverTitle: '발견',
    discoverSub: '엄선된 과학과 생물의 세계를 탐험하세요',
  },
};

const LearnScreen: React.FC<LearnScreenProps> = ({
  selectedSection,
  onSelectSection,
  onSelectSubject,
  onSelectCreature,
}) => {
  const { language } = useContext(AppContext);
  const text = LEARN_SCREEN_TEXT[language] || LEARN_SCREEN_TEXT.en;

  const { headerClasses, headerContentClasses } = useScrollHeader({ resetTrigger: selectedSection });

  // 1. Subjects Sub-page View
  if (selectedSection === 'subjects') {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6">
        {/* Sticky Header */}
        <div className={`${headerClasses} -mx-4 sm:-mx-6 px-4 sm:px-6 py-3.5 flex items-center gap-3.5`}>
          <div className={`flex-1 min-w-0 ${headerContentClasses}`}>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
              {text.subjectsTitle}
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {text.subjectsSub}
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
        {/* Sticky Header */}
        <div className={`${headerClasses} -mx-4 sm:-mx-6 px-4 sm:px-6 py-3.5 flex items-center gap-3.5`}>
          <div className={`flex-1 min-w-0 ${headerContentClasses}`}>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight truncate">
              {text.creaturesTitle}
            </h1>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {text.creaturesSub}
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

  // 3. Primary Hub
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-6">
      {/* Top Header */}
      <div className={`${headerClasses} -mx-4 sm:-mx-6 px-4 sm:px-6 py-3.5 flex items-center gap-3.5`}>
        <div className={`flex-1 ${headerContentClasses}`}>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {text.discoverTitle}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {text.discoverSub}
          </p>
        </div>
      </div>

      {/* Two Main Options */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-2">
        {/* Option 1: সাবজেক্ট */}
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
                {text.subjectsTitle}
              </h2>
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium line-clamp-1 mt-1">
                {text.subjectsCardDesc}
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
                {text.creaturesTitle}
              </h2>
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium line-clamp-1 mt-1">
                {text.creaturesCardDesc}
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
