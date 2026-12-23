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
    label: {
      bn: 'গড় আয়ু',
      en: 'Lifespan',
      ru: 'Продолжительность жизни',
      es: 'Esperanza de vida',
      zh: '平均寿命',
      hi: 'औसत आयु',
      ar: 'متوسط العمر',
      fr: 'Espérance de vie',
      pt: 'Expectativa de Vida',
      de: 'Lebenserwartung',
      ja: '平均寿命',
      ko: '평균 수명',
    },
  },
  {
    key: 'habitat',
    label: {
      bn: 'আবাসস্থল ও ভৌগোলিক বিস্তার',
      en: 'Habitat & Geographic Range',
      ru: 'Среда обитания и ареал',
      es: 'Hábitat y distribución geográfica',
      zh: '栖息地与地理分布',
      hi: 'आवास और भौगोलिक विस्तार',
      ar: 'الموطن والنطاق الجغرافي',
      fr: 'Habitat et répartition géographique',
      pt: 'Habitat e Distribuição Geográfica',
      de: 'Lebensraum & Verbreitung',
      ja: '生息地と地理的分布',
      ko: '서식지 및 지리적 분포',
    },
  },
  {
    key: 'diet',
    label: {
      bn: 'খাদ্যাভ্যাস ও পুষ্টি',
      en: 'Diet & Feeding',
      ru: 'Рацион и питание',
      es: 'Dieta y alimentación',
      zh: '饮食与习性',
      hi: 'आहार और पोषण',
      ar: 'النظام الغذائي والتغذية',
      fr: 'Régime alimentaire',
      pt: 'Dieta e Alimentação',
      de: 'Ernährung & Nahrung',
      ja: '食性と栄養',
      ko: '식성 및 영양',
    },
  },
  {
    key: 'socialLife',
    label: {
      bn: 'সামাজিক আচরণ ও জীবনপদ্ধতি',
      en: 'Social Structure & Behavior',
      ru: 'Социальная структура и поведение',
      es: 'Estructura social y comportamiento',
      zh: '社会结构与行为',
      hi: 'सामाजिक व्यवहार और जीवनशैली',
      ar: 'السلوك الاجتماعي ونمط الحياة',
      fr: 'Structure sociale et comportement',
      pt: 'Estrutura Social e Comportamento',
      de: 'Sozialverhalten & Lebensweise',
      ja: '社会構造と行動',
      ko: '사회적 행동 및 생활 방식',
    },
  },
  {
    key: 'specialTraits',
    label: {
      bn: 'অনন্য অভিযোজন ও শারীরিক বৈশিষ্ট্য',
      en: 'Key Adaptations & Traits',
      ru: 'Уникальные адаптации и особенности',
      es: 'Adaptaciones clave y rasgos físicos',
      zh: '独特适应性与身体特征',
      hi: 'अद्वितीय अनुकूलन और शारीरिक विशेषताएं',
      ar: 'التكيفات الفريدة والخصائص الجسدية',
      fr: 'Adaptations clés et caractéristiques',
      pt: 'Adaptações Principais e Características',
      de: 'Besondere Anpassungen & Merkmale',
      ja: '独自の適応と身体的特徴',
      ko: '고유한 적응 및 신체적 특징',
    },
    isFullWidth: true,
  },
];

const CREATURE_UI_TEXT: Record<Language, {
  physicalScale: string;
  naturalWeight: string;
  velocityForce: string;
  taxonomy: string;
  anatomicalObs: string;
  authenticBiodata: string;
  fascinatingFacts: string;
  notFound: string;
  goBack: string;
}> = {
  en: {
    physicalScale: 'Physical Scale',
    naturalWeight: 'Natural Weight',
    velocityForce: 'Velocity / Force',
    taxonomy: 'Taxonomy',
    anatomicalObs: 'Anatomical Perspective Observation:',
    authenticBiodata: 'Authentic Biodata',
    fascinatingFacts: 'Fascinating Facts',
    notFound: 'Creature information not found.',
    goBack: 'Go Back',
  },
  bn: {
    physicalScale: 'শারীরিক পরিমাপ',
    naturalWeight: 'প্রাকৃতিক ওজন',
    velocityForce: 'গতি / শক্তি',
    taxonomy: 'শ্রেণীবিন্যাস',
    anatomicalObs: 'শারীরিক গঠন ও ভিউ পর্যবেক্ষণ:',
    authenticBiodata: 'প্রামাণ্য জীববৃত্তান্ত',
    fascinatingFacts: 'বিস্ময়কর ও চিত্তাকর্ষক তথ্য',
    notFound: 'প্রাণীর তথ্য পাওয়া যায়নি।',
    goBack: 'ফিরে যান',
  },
  ru: {
    physicalScale: 'Размеры тела',
    naturalWeight: 'Естественный вес',
    velocityForce: 'Скорость / Сила',
    taxonomy: 'Таксономия',
    anatomicalObs: 'Анатомическое наблюдение:',
    authenticBiodata: 'Биологические данные',
    fascinatingFacts: 'Удивительные факты',
    notFound: 'Информация о существе не найдена.',
    goBack: 'Назад',
  },
  es: {
    physicalScale: 'Escala física',
    naturalWeight: 'Peso natural',
    velocityForce: 'Velocidad / Fuerza',
    taxonomy: 'Taxonomía',
    anatomicalObs: 'Observación anatómica:',
    authenticBiodata: 'Biodatos auténticos',
    fascinatingFacts: 'Datos fascinantes',
    notFound: 'No se encontró información de la criatura.',
    goBack: 'Volver',
  },
  zh: {
    physicalScale: '体型尺寸',
    naturalWeight: '自然体重',
    velocityForce: '速度 / 力量',
    taxonomy: '生物分类',
    anatomicalObs: '解剖视角观察：',
    authenticBiodata: '权威生物档案',
    fascinatingFacts: '奇妙事实',
    notFound: '未找到该生物的信息。',
    goBack: '返回',
  },
  hi: {
    physicalScale: 'शारीरिक माप',
    naturalWeight: 'प्राकृतिक वज़न',
    velocityForce: 'गति / शक्ति',
    taxonomy: 'वर्गीकरण',
    anatomicalObs: 'शारीरिक संरचना और दृश्य अवलोकन:',
    authenticBiodata: 'प्रामाणिक जीवन-विवरण',
    fascinatingFacts: 'रोचक और अद्भुत तथ्य',
    notFound: 'प्राणी की जानकारी नहीं मिली।',
    goBack: 'वापस जाएं',
  },
  ar: {
    physicalScale: 'المقياس الجسدي',
    naturalWeight: 'الوزن الطبيعي',
    velocityForce: 'السرعة / القوة',
    taxonomy: 'التصنيف العلمي',
    anatomicalObs: 'ملاحظة المنظور التشريحي:',
    authenticBiodata: 'البيانات الحيوية الموثقة',
    fascinatingFacts: 'حقائق مذهلة',
    notFound: 'لم يتم العثور على معلومات الكائن.',
    goBack: 'رجوع',
  },
  fr: {
    physicalScale: 'Échelle physique',
    naturalWeight: 'Poids naturel',
    velocityForce: 'Vitesse / Force',
    taxonomy: 'Taxonomie',
    anatomicalObs: 'Observation anatomique :',
    authenticBiodata: 'Biodonnées authentiques',
    fascinatingFacts: 'Faits fascinants',
    notFound: 'Informations sur la créature introuvables.',
    goBack: 'Retour',
  },
  pt: {
    physicalScale: 'Escala Física',
    naturalWeight: 'Peso Natural',
    velocityForce: 'Velocidade / Força',
    taxonomy: 'Taxonomia',
    anatomicalObs: 'Observação Anatômica:',
    authenticBiodata: 'Biodados Autênticos',
    fascinatingFacts: 'Fatos Fascinantes',
    notFound: 'Informações da criatura não encontradas.',
    goBack: 'Voltar',
  },
  de: {
    physicalScale: 'Körpermaße',
    naturalWeight: 'Natürliches Gewicht',
    velocityForce: 'Geschwindigkeit / Kraft',
    taxonomy: 'Taxonomie',
    anatomicalObs: 'Anatomische Beobachtung:',
    authenticBiodata: 'Authentische Biodaten',
    fascinatingFacts: 'Faszinierende Fakten',
    notFound: 'Informationen zum Lebewesen nicht gefunden.',
    goBack: 'Zurück',
  },
  ja: {
    physicalScale: '身体スケール',
    naturalWeight: '自然体重',
    velocityForce: '速度 / 威力',
    taxonomy: '分類',
    anatomicalObs: '解剖学的観察：',
    authenticBiodata: '公式バイオデータ',
    fascinatingFacts: '興味深い事実',
    notFound: '生物の情報が見つかりませんでした。',
    goBack: '戻る',
  },
  ko: {
    physicalScale: '신체 크기',
    naturalWeight: '자연 체중',
    velocityForce: '속도 / 힘',
    taxonomy: '분류학',
    anatomicalObs: '해부학적 관찰:',
    authenticBiodata: '생물학적 데이터',
    fascinatingFacts: '흥미로운 사실',
    notFound: '생물 정보를 찾을 수 없습니다.',
    goBack: '뒤로 가기',
  },
};

const CreatureDetailScreen: React.FC<CreatureDetailScreenProps> = ({ creatureId, onBack }) => {
  const { language } = useContext(AppContext);
  const isBn = language === 'bn';
  const ui = CREATURE_UI_TEXT[language] || CREATURE_UI_TEXT.en;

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

  const { headerClasses, headerContentClasses } = useScrollHeader({ resetTrigger: creatureId });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-24 animate-fade-in">
      {/* Dynamic Auto-Hiding Top Navigation Header on Scroll */}
      <div className={`${headerClasses} -mx-4 sm:-mx-6 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3`}>
        <div className="flex items-center gap-3 min-w-0">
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
                <span className="text-[10px] text-slate-400 block font-mono">{ui.physicalScale}</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 font-mono mt-0.5 block">{metrics.scale}</span>
              </div>
              <div className="p-3.5 text-center">
                <span className="text-[10px] text-slate-400 block font-mono">{ui.naturalWeight}</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 font-mono mt-0.5 block">{metrics.weight}</span>
              </div>
              <div className="p-3.5 text-center">
                <span className="text-[10px] text-slate-400 block font-mono">{ui.velocityForce}</span>
                <span className="font-bold text-emerald-700 dark:text-emerald-400 font-mono mt-0.5 block">{metrics.highlight}</span>
              </div>
              <div className="p-3.5 text-center">
                <span className="text-[10px] text-slate-400 block font-mono">{ui.taxonomy}</span>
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
                      {ui.anatomicalObs}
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
                <span>{ui.authenticBiodata}</span>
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
                  <span>{ui.fascinatingFacts}</span>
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
            {ui.notFound}
          </p>
          <button
            type="button"
            onClick={onBack}
            className="mt-4 px-4 py-2 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors"
          >
            {ui.goBack}
          </button>
        </div>
      )}
    </div>
  );
};

export default CreatureDetailScreen;
