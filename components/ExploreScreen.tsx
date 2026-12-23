import React, { useContext, useState, useMemo, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { CreatureCard } from './CreatureCard';
import { CREATURES } from '../services/learnData';
import { useScrollHeader } from '../hooks/useScrollHeader';
import { matchesSearchWithAliases } from '../services/terminologyGlossary';
import type { Language, Creature } from '../types';

interface ExploreScreenProps {
  selectedSubSection: 'animals' | null;
  onSelectAnimals: () => void;
  onSelectPersonalities: () => void;
  onBackToExploreHub: () => void;
  onSelectCreature: (id: string) => void;
  onBack?: () => void;
  animalSearchQuery?: string;
  onAnimalSearchChange?: (query: string) => void;
}

const EXPLORE_SCREEN_TEXT: Record<Language, {
  livingWorldTitle: string;
  livingWorldSub: string;
  livingWorldCardDesc: string;
  animalSearchPlaceholder: string;
  noAnimalsFound: (q: string) => string;
  showAllAnimals: string;
  exploreTitle: string;
  exploreSub: string;
  personalitiesTitle: string;
  personalitiesCardDesc: string;
}> = {
  en: {
    livingWorldTitle: 'Living World',
    livingWorldSub: 'Explore iconic animals and wildlife',
    livingWorldCardDesc: 'Realistic wildlife photography, species anatomy, and biodata',
    animalSearchPlaceholder: 'Search wildlife & creatures...',
    noAnimalsFound: (q) => `No animals found matching "${q}".`,
    showAllAnimals: 'Show all animals',
    exploreTitle: 'Explore',
    exploreSub: 'Explore the living wonders of wildlife and great historical personalities',
    personalitiesTitle: 'Great Personalities',
    personalitiesCardDesc: 'Biographies and lasting legacies of historic minds',
  },
  bn: {
    livingWorldTitle: 'লিভিং ওয়ার্ল্ড',
    livingWorldSub: 'বিভিন্ন পরিচিত প্রাণীদের বিস্তারিত জানুন',
    livingWorldCardDesc: 'প্রাণীদের বাস্তবসম্মত ছবি, আসল রূপ, বায়োডাটা ও চমকপ্রদ তথ্য',
    animalSearchPlaceholder: 'প্রাণী সার্চ করুন...',
    noAnimalsFound: (q) => `"${q}" এর জন্য কোনো প্রাণী পাওয়া যায়নি।`,
    showAllAnimals: 'সব প্রাণী দেখুন',
    exploreTitle: 'এক্সপ্লোর',
    exploreSub: 'প্রাণিজগতের জীবন্ত রূপ ও মহান ব্যক্তিত্বদের চমকপ্রদ তথ্য এক্সপ্লোর করুন',
    personalitiesTitle: 'গ্রেট পার্সোনালিটিজ',
    personalitiesCardDesc: 'বিশ্ববরেণ্য বিজ্ঞানী, দার্শনিক ও স্মরণীয় ব্যক্তিত্বের জীবনী',
  },
  ru: {
    livingWorldTitle: 'Живой мир',
    livingWorldSub: 'Изучайте удивительных животных и дикую природу',
    livingWorldCardDesc: 'Анатомия видов, среда обитания, биоданные и интересные факты',
    animalSearchPlaceholder: 'Поиск животных...',
    noAnimalsFound: (q) => `По запросу «${q}» животные не найдены.`,
    showAllAnimals: 'Показать всех животных',
    exploreTitle: 'Обзор',
    exploreSub: 'Исследуйте чудеса живой природы и биографии великих исторических личностей',
    personalitiesTitle: 'Великие личности',
    personalitiesCardDesc: 'Биографии и наследие выдающихся умов истории',
  },
  es: {
    livingWorldTitle: 'Mundo Vivo',
    livingWorldSub: 'Explora animales icónicos y la vida silvestre',
    livingWorldCardDesc: 'Anatomía de especies, hábitat, perfil biológico y datos fascinantes',
    animalSearchPlaceholder: 'Buscar animales...',
    noAnimalsFound: (q) => `No se encontraron animales para "${q}".`,
    showAllAnimals: 'Mostrar todos los animales',
    exploreTitle: 'Explorar',
    exploreSub: 'Explora las maravillas del mundo animal y grandes personalidades históricas',
    personalitiesTitle: 'Grandes Personalidades',
    personalitiesCardDesc: 'Biografías y legados duraderos de mentes históricas',
  },
  zh: {
    livingWorldTitle: '生物世界',
    livingWorldSub: '探索标志性野生动物与自然生灵',
    livingWorldCardDesc: '物种解剖特征、栖息地、生物档案与奇妙事实',
    animalSearchPlaceholder: '搜索动物...',
    noAnimalsFound: (q) => `未找到与“${q}”匹配的动物。`,
    showAllAnimals: '显示所有动物',
    exploreTitle: '探索',
    exploreSub: '探索野生动物的生命奇迹与伟大历史人物的传奇',
    personalitiesTitle: '伟大人物',
    personalitiesCardDesc: '历史杰出人物的生平传记与深远遗产',
  },
  hi: {
    livingWorldTitle: 'जीवजगत',
    livingWorldSub: 'प्रसिद्ध वन्यजीवों और प्राणियों के बारे में विस्तार से जानें',
    livingWorldCardDesc: 'प्राणियों की शारीरिक संरचना, बायोडाटा और रोचक तथ्य',
    animalSearchPlaceholder: 'प्राणी सर्च करें...',
    noAnimalsFound: (q) => `"${q}" के लिए कोई प्राणी नहीं मिला।`,
    showAllAnimals: 'सभी प्राणी देखें',
    exploreTitle: 'एक्सप्लोर',
    exploreSub: 'वन्यजीवों के अद्भुत संसार और महान ऐतिहासिक हस्तियों को एक्सप्लोर करें',
    personalitiesTitle: 'महान हस्तियां',
    personalitiesCardDesc: 'विश्व प्रसिद्ध वैज्ञानिकों, दार्शनिकों और महान व्यक्तित्वों की जीवनियां',
  },
  ar: {
    livingWorldTitle: 'عالم الأحياء',
    livingWorldSub: 'استكشف الحيوانات الشهيرة والحياة البرية',
    livingWorldCardDesc: 'تشريح الأنواع، الموائل، البيانات الحيوية والحقائق المذهلة',
    animalSearchPlaceholder: 'ابحث عن الحيوانات...',
    noAnimalsFound: (q) => `لم يتم العثور على حيوانات تطابق "${q}".`,
    showAllAnimals: 'عرض جميع الحيوانات',
    exploreTitle: 'استكشاف',
    exploreSub: 'استكشف عجائب الحياة البرية والشخصيات التاريخية العظيمة',
    personalitiesTitle: 'شخصيات عظيمة',
    personalitiesCardDesc: 'السير الذاتية والإرث الخالد للعقول التاريخية',
  },
  fr: {
    livingWorldTitle: 'Monde Vivant',
    livingWorldSub: 'Explorez les animaux emblématiques et la faune sauvage',
    livingWorldCardDesc: 'Anatomie des espèces, habitat, données biologiques et faits fascinants',
    animalSearchPlaceholder: 'Rechercher des animaux...',
    noAnimalsFound: (q) => `Aucun animal trouvé pour « ${q} ».`,
    showAllAnimals: 'Afficher tous les animaux',
    exploreTitle: 'Explorer',
    exploreSub: 'Explorez les merveilles de la faune et les grandes personnalités historiques',
    personalitiesTitle: 'Grandes Personnalités',
    personalitiesCardDesc: 'Biographies et héritages durables des grands esprits historiques',
  },
  pt: {
    livingWorldTitle: 'Mundo Vivo',
    livingWorldSub: 'Explore animais icônicos e a vida selvagem',
    livingWorldCardDesc: 'Anatomia das espécies, habitat, dados biológicos e fatos fascinantes',
    animalSearchPlaceholder: 'Pesquisar animais...',
    noAnimalsFound: (q) => `Nenhum animal encontrado para "${q}".`,
    showAllAnimals: 'Mostrar todos os animais',
    exploreTitle: 'Explorar',
    exploreSub: 'Explore as maravilhas da vida selvagem e grandes personalidades históricas',
    personalitiesTitle: 'Grandes Personalidades',
    personalitiesCardDesc: 'Biografias e legados duradouros de mentes históricas',
  },
  de: {
    livingWorldTitle: 'Lebewelt',
    livingWorldSub: 'Entdecke faszinierende Tiere und Wildtiere',
    livingWorldCardDesc: 'Artenanatomie, Lebensraum, Biodaten und spannende Fakten',
    animalSearchPlaceholder: 'Tiere suchen...',
    noAnimalsFound: (q) => `Keine Tiere gefunden für „${q}“.`,
    showAllAnimals: 'Alle Tiere anzeigen',
    exploreTitle: 'Entdecken',
    exploreSub: 'Entdecke die Wunder der Tierwelt und große historische Persönlichkeiten',
    personalitiesTitle: 'Große Persönlichkeiten',
    personalitiesCardDesc: 'Biografien und bleibendes Vermächtnis historischer Persönlichkeiten',
  },
  ja: {
    livingWorldTitle: '生き物の世界',
    livingWorldSub: '代表的な動物や野生生物を詳しく知る',
    livingWorldCardDesc: '種の構造、生息地、生態データ、驚きの豆知識',
    animalSearchPlaceholder: '動物を検索...',
    noAnimalsFound: (q) => `「${q}」に一致する動物は見つかりませんでした。`,
    showAllAnimals: 'すべての動物を表示',
    exploreTitle: '探索',
    exploreSub: '野生動物の驚異と歴史に名を刻む偉人たちを探索する',
    personalitiesTitle: '偉大な人物',
    personalitiesCardDesc: '歴史的偉人の伝記と後世への功績',
  },
  ko: {
    livingWorldTitle: '생물의 세계',
    livingWorldSub: '대표적인 동물과 야생 생물을 탐구하세요',
    livingWorldCardDesc: '종별 해부학적 특징, 서식지, 생태 정보 및 흥미로운 사실',
    animalSearchPlaceholder: '동물 검색...',
    noAnimalsFound: (q) => `"${q}"와 일치하는 동물을 찾을 수 없습니다.`,
    showAllAnimals: '모든 동물 보기',
    exploreTitle: '탐색',
    exploreSub: '야생 동물의 경이로움과 위대한 역사적 인물을 탐색하세요',
    personalitiesTitle: '위대한 인물',
    personalitiesCardDesc: '역사적 지성들의 전기와 위대한 유산',
  },
};

export const ExploreScreen: React.FC<ExploreScreenProps> = ({
  selectedSubSection,
  onSelectAnimals,
  onSelectPersonalities,
  onSelectCreature,
  animalSearchQuery: controlledSearchQuery,
  onAnimalSearchChange,
}) => {
  const { language, setIsSearching } = useContext(AppContext);
  const text = EXPLORE_SCREEN_TEXT[language] || EXPLORE_SCREEN_TEXT.en;
  const [internalSearchQuery, setInternalSearchQuery] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
  const animalSearchQuery = controlledSearchQuery !== undefined ? controlledSearchQuery : internalSearchQuery;
  const setAnimalSearchQuery = (q: string) => {
    if (onAnimalSearchChange) {
      onAnimalSearchChange(q);
    } else {
      setInternalSearchQuery(q);
    }
  };

  useEffect(() => {
    setIsSearching(selectedSubSection === 'animals' && isInputFocused);
    return () => {
      setIsSearching(false);
    };
  }, [selectedSubSection, isInputFocused, setIsSearching]);

  // Filter animals dynamically by search query across all 12 languages + aliases
  const filteredCreatures = useMemo(() => {
    const q = animalSearchQuery.trim();
    if (!q) return CREATURES;

    return CREATURES.filter((c: Creature) => {
      const candidateFields: Array<string | undefined> = [
        c.id,
        c.scientificName,
        ...Object.values(c.name || {}),
        ...Object.values(c.categoryTag || {}),
        ...Object.values(c.biodata?.habitat || {}),
        ...Object.values(c.biodata?.diet || {}),
      ];
      return matchesSearchWithAliases(candidateFields.filter(Boolean).join(' '), q, language);
    });
  }, [animalSearchQuery, language]);

  const { isAtTop, isVisible, headerClasses, headerContentClasses } = useScrollHeader({ resetTrigger: selectedSubSection });
  const showCompactSearch = !isAtTop && isVisible;
  const stickyAnimalHeaderClass = isAtTop
    ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-xs border-b border-slate-200/80 dark:border-slate-800 translate-y-0 opacity-100'
    : showCompactSearch
    ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-xs border-b border-slate-200/70 dark:border-slate-800/80 translate-y-0 opacity-100'
    : 'bg-transparent border-transparent shadow-none -translate-y-full opacity-0 pointer-events-none';

  // Sub-view: Animals / Living World Grid
  if (selectedSubSection === 'animals') {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-24 space-y-6 animate-fade-in">
        {/* Header and Search Bar - Full at top, compact search reveals on upward scroll */}
        <div className={`sticky top-0 z-30 transition-all duration-300 ease-in-out ${stickyAnimalHeaderClass} -mx-4 sm:-mx-6 px-4 sm:px-6 py-3.5 flex ${isAtTop ? 'flex-col sm:flex-row sm:items-center justify-between gap-4' : 'items-center justify-end'}`}>
          {isAtTop && (
            <div className="flex items-center gap-3.5">
              <div className={`min-w-0 ${headerContentClasses}`}>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                  {text.livingWorldTitle}
                </h1>
                <p className="mt-0.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  {text.livingWorldSub}
                </p>
              </div>
            </div>
          )}

          {/* Simple Clean Search Bar for Animals - Accessible at top and on upward scroll */}
          <div className={`${isAtTop ? 'w-full sm:w-64' : 'w-full sm:w-72'}`}>
            <div className="relative w-full">
              <input
                type="text"
                placeholder={text.animalSearchPlaceholder}
                value={animalSearchQuery}
                onFocus={() => setIsInputFocused(true)}
                onBlur={() => setIsInputFocused(false)}
                onChange={(e) => setAnimalSearchQuery(e.target.value)}
                className="w-full ps-10 pe-9 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs sm:text-sm focus:ring-2 focus:ring-emerald-500 text-slate-900 dark:text-white outline-none transition-shadow shadow-xs placeholder-slate-400 dark:placeholder-slate-500"
              />
              <svg className="w-4 h-4 text-slate-400 absolute start-3 top-2.5 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              {animalSearchQuery && (
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => {
                    setAnimalSearchQuery('');
                    setIsInputFocused(false);
                  }}
                  className="absolute end-2.5 top-2 p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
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
              {text.noAnimalsFound(animalSearchQuery)}
            </p>
            <button
              type="button"
              onClick={() => setAnimalSearchQuery('')}
              className="mt-3 px-4 py-1.5 text-xs font-bold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              {text.showAllAnimals}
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
        {/* Title - Only visible when at top */}
        <div className={`flex-1 ${headerContentClasses}`}>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {text.exploreTitle}
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            {text.exploreSub}
          </p>
        </div>
      </div>

      {/* Two Main Options: Clean horizontal cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 pt-2">
        {/* Option 1: জীবজগৎ (Living World / Animals) */}
        <button
          type="button"
          onClick={onSelectAnimals}
          className="w-full relative overflow-hidden flex items-center justify-between bg-white dark:bg-slate-850 border-2 border-slate-200 dark:border-slate-700/90 hover:border-emerald-500/60 dark:hover:border-emerald-400/60 rounded-2xl p-5 sm:p-6 transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.1)] group text-start focus:outline-none focus:ring-2 focus:ring-emerald-500/20 cursor-pointer"
        >
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-900/60 text-emerald-600 dark:text-emerald-400 shadow-xs group-hover:scale-105 transition-transform duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>

            <div className="flex flex-col min-w-0">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors truncate">
                {text.livingWorldTitle}
              </h2>
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium line-clamp-1 mt-1">
                {text.livingWorldCardDesc}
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
          className="w-full relative overflow-hidden flex items-center justify-between bg-white dark:bg-slate-850 border-2 border-slate-200 dark:border-slate-700/90 hover:border-amber-500/60 dark:hover:border-amber-400/60 rounded-2xl p-5 sm:p-6 transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.1)] group text-start focus:outline-none focus:ring-2 focus:ring-amber-500/20 cursor-pointer"
        >
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200/80 dark:border-amber-900/60 text-amber-600 dark:text-amber-400 shadow-xs group-hover:scale-105 transition-transform duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>

            <div className="flex flex-col min-w-0">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors truncate">
                {text.personalitiesTitle}
              </h2>
              <span className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium line-clamp-1 mt-1">
                {text.personalitiesCardDesc}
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
