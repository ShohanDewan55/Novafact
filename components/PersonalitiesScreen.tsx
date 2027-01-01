import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { AuthContext } from '../context/AuthContext';
import type { Fact, Language } from '../types';
import { getPersonalityDetail } from '../services/personalityDetails';
import {
  DEEP_PERSONALITY_LABELS,
  getPersonalityDeepProfile,
  buildPersonalityArticleMarkdown
} from '../services/personalityDeepData';
import { translateText } from '../services/geminiService';
import { MULTILINGUAL_PERSONALITIES, type MultilingualBiodata } from '../services/multilingualOfficialData';
import { useScrollHeader } from '../hooks/useScrollHeader';
import MarkdownRenderer from './MarkdownRenderer';
import { cleanDisplayText } from '../services/formatUtils';
import { UI_TEXT } from './constants';
import { GLOSSARY_VERSION, matchesSearchWithAliases } from '../services/terminologyGlossary';

interface Props {
  onBack: () => void;
  customFacts: Fact[];
  isLoading?: boolean;
  onSignInClick?: () => void;
  selectedPersonalityId?: string | null;
  onSelectPersonality?: (personId: string) => void;
  onClosePersonality?: () => void;
}

const PERSONALITY_TEXT: Record<Language, {
  back: string;
  badge: string;
  biodata: string;
  quickBiodata: string;
  lifespan: string;
  profession: string;
  country: string;
  mainWork: string;
  traitsTitle: string;
  workTitle: string;
  achievementsTitle: string;
  challengesTitle: string;
  legacyTitle: string;
  heading: string;
  subheading: string;
  searchPlaceholder: string;
  notFound: string;
  translateBtn: string;
  translatingBtn: string;
  showOriginal: string;
}> = {
  en: {
    back: 'Back',
    badge: 'Great Personality',
    biodata: 'Biodata',
    quickBiodata: 'Quick Biodata',
    lifespan: 'Lifespan',
    profession: 'Profession',
    country: 'Country',
    mainWork: 'Main Work',
    traitsTitle: 'What Kind of Person Were They?',
    workTitle: 'What Did They Do?',
    achievementsTitle: 'Major Life Achievements',
    challengesTitle: 'Controversies, Policy Criticisms & Opposition',
    legacyTitle: 'Why Are They Famous & Remembered?',
    heading: 'Great Personalities',
    subheading: 'Biographies and contributions of historical figures',
    searchPlaceholder: 'Search personalities...',
    notFound: 'No personalities found.',
    translateBtn: 'Translate with AI',
    translatingBtn: 'Translating...',
    showOriginal: 'Show Original',
  },
  bn: {
    back: 'ফিরে যান',
    badge: 'গ্রেট পার্সোনালিটি',
    biodata: 'বায়োডাটা',
    quickBiodata: 'এক নজরে বায়োডাটা',
    lifespan: 'কত বছর বেঁচে ছিলেন',
    profession: 'পেশা ও পরিচয়',
    country: 'দেশ',
    mainWork: 'প্রধান কাজ',
    traitsTitle: 'মানুষ হিসেবে তিনি কেমন ছিলেন?',
    workTitle: 'তিনি কী কাজ করেছিলেন?',
    achievementsTitle: 'জীবনের বড় বড় সফলতা ও অর্জন',
    challengesTitle: 'বিতর্কিত পদক্ষেপ, নীতিগত সমালোচনা ও বৈরী দৃষ্টিভঙ্গি',
    legacyTitle: 'কেন তিনি বিখ্যাত এবং মানুষ কেন মনে রাখে?',
    heading: 'গ্রেট পার্সোনালিটিজ',
    subheading: 'ইতিহাসের মহান মানুষদের জীবনী ও অবদান',
    searchPlaceholder: 'পার্সোনালিটি সার্চ করুন...',
    notFound: 'কিছু পাওয়া যায়নি।',
    translateBtn: 'AI দিয়ে অনুবাদ করুন',
    translatingBtn: 'অনুবাদ হচ্ছে...',
    showOriginal: 'আসল লেখা দেখুন',
  },
  hi: {
    back: 'वापस जाएं',
    badge: 'महान हस्ती',
    biodata: 'बायोडाटा',
    quickBiodata: 'एक नज़र में बायोडाटा',
    lifespan: 'जीवनकाल',
    profession: 'पेशा व पहचान',
    country: 'देश',
    mainWork: 'मुख्य कार्य',
    traitsTitle: 'व्यक्ति के रूप में वे कैसे थे?',
    workTitle: 'उन्होंने क्या किया?',
    achievementsTitle: 'जीवन की प्रमुख उपलब्धियां',
    challengesTitle: 'विवाद और आलोचनाएं',
    legacyTitle: 'वे क्यों प्रसिद्ध और स्मरणीय हैं?',
    heading: 'महान हस्तियां',
    subheading: 'ऐतिहासिक हस्तियों की जीवनियां और योगदान',
    searchPlaceholder: 'हस्तियां सर्च करें...',
    notFound: 'कोई व्यक्तित्व नहीं मिला।',
    translateBtn: 'हिंदी में अनुवाद करें (AI)',
    translatingBtn: 'अनुवाद हो रहा है...',
    showOriginal: 'मूल पाठ देखें',
  },
  es: {
    back: 'Volver',
    badge: 'Gran Personalidad',
    biodata: 'Perfil',
    quickBiodata: 'Perfil Rápido',
    lifespan: 'Años de vida',
    profession: 'Profesión',
    country: 'País',
    mainWork: 'Obra Principal',
    traitsTitle: '¿Cómo eran como persona?',
    workTitle: '¿Qué hicieron?',
    achievementsTitle: 'Grandes Logros',
    challengesTitle: 'Controversias y Críticas',
    legacyTitle: '¿Por qué son recordados?',
    heading: 'Grandes Personalidades',
    subheading: 'Biografías y contribuciones históricas',
    searchPlaceholder: 'Buscar personalidades...',
    notFound: 'No se encontraron personalidades.',
    translateBtn: 'Traducir al español (AI)',
    translatingBtn: 'Traduciendo...',
    showOriginal: 'Ver original',
  },
  ru: {
    back: 'Назад',
    badge: 'Великая личность',
    biodata: 'Биография',
    quickBiodata: 'Краткие данные',
    lifespan: 'Годы жизни',
    profession: 'Профессия',
    country: 'Страна',
    mainWork: 'Главный труд',
    traitsTitle: 'Каким человеком он был?',
    workTitle: 'Что он сделал?',
    achievementsTitle: 'Главные достижения',
    challengesTitle: 'Споры и критика',
    legacyTitle: 'Почему его помнят?',
    heading: 'Великие личности',
    subheading: 'Биографии и вклад исторических деятелей',
    searchPlaceholder: 'Поиск личностей...',
    notFound: 'Личности не найдены.',
    translateBtn: 'Перевести на русский (AI)',
    translatingBtn: 'Перевод...',
    showOriginal: 'Показать оригинал',
  },
  zh: {
    back: '返回',
    badge: '伟大人物',
    biodata: '个人档案',
    quickBiodata: '档案速览',
    lifespan: '生卒年',
    profession: '职业与身份',
    country: '国家',
    mainWork: '主要工作',
    traitsTitle: '为人特质',
    workTitle: '主要贡献',
    achievementsTitle: '重大成就',
    challengesTitle: '争议与批评',
    legacyTitle: '为何被铭记？',
    heading: '伟大人物',
    subheading: '历史名人的生平与贡献',
    searchPlaceholder: '搜索人物...',
    notFound: '未找到相关人物。',
    translateBtn: '翻译为中文 (AI)',
    translatingBtn: '正在翻译...',
    showOriginal: '查看原文',
  },
  ar: {
    back: 'رجوع',
    badge: 'شخصية عظيمة',
    biodata: 'بيانات شخصية',
    quickBiodata: 'لمحة سريعة',
    lifespan: 'فترة الحياة',
    profession: 'المهنة',
    country: 'البلد',
    mainWork: 'العمل الرئيسي',
    traitsTitle: 'كيف كانت شخصيته؟',
    workTitle: 'ماذا قدّم؟',
    achievementsTitle: 'أبرز الإنجازات',
    challengesTitle: 'الانتقادات والجدل',
    legacyTitle: 'لماذا يُذكر إلى اليوم؟',
    heading: 'شخصيات عظيمة',
    subheading: 'السير الذاتية وإسهامات الشخصيات',
    searchPlaceholder: 'ابحث عن الشخصيات...',
    notFound: 'لم يتم العثور على أي شخصية.',
    translateBtn: 'ترجمة إلى العربية (AI)',
    translatingBtn: 'جارٍ الترجمة...',
    showOriginal: 'عرض النص الأصلي',
  },
  fr: {
    back: 'Retour',
    badge: 'Grande Personnalité',
    biodata: 'Profil',
    quickBiodata: 'Aperçu du profil',
    lifespan: 'Longévité',
    profession: 'Profession',
    country: 'Pays',
    mainWork: 'Œuvre Principale',
    traitsTitle: 'Quel genre de personne était-il ?',
    workTitle: 'Qu\'a-t-il accompli ?',
    achievementsTitle: 'Grandes Réalisations',
    challengesTitle: 'Controverses et Critiques',
    legacyTitle: 'Pourquoi est-il célèbre ?',
    heading: 'Grandes Personnalités',
    subheading: 'Biographies et contributions des grandes figures',
    searchPlaceholder: 'Rechercher des personnalités...',
    notFound: 'Aucune personnalité trouvée.',
    translateBtn: 'Traduire en français (AI)',
    translatingBtn: 'Traduction en cours...',
    showOriginal: 'Afficher l\'original',
  },
  pt: {
    back: 'Voltar',
    badge: 'Grande Personalidade',
    biodata: 'Perfil',
    quickBiodata: 'Perfil Rápido',
    lifespan: 'Período de vida',
    profession: 'Profissão',
    country: 'País',
    mainWork: 'Obra Principal',
    traitsTitle: 'Como eram como pessoa?',
    workTitle: 'O que realizaram?',
    achievementsTitle: 'Maiores Conquistas',
    challengesTitle: 'Controvérsias e Críticas',
    legacyTitle: 'Por que são lembrados?',
    heading: 'Grandes Personalidades',
    subheading: 'Biografias e contribuições de figuras históricas',
    searchPlaceholder: 'Pesquisar personalidades...',
    notFound: 'Nenhuma personalidade encontrada.',
    translateBtn: 'Traduzir para português (AI)',
    translatingBtn: 'Traduzindo...',
    showOriginal: 'Ver original',
  },
  de: {
    back: 'Zurück',
    badge: 'Große Persönlichkeit',
    biodata: 'Profil',
    quickBiodata: 'Kurzprofil',
    lifespan: 'Lebensspanne',
    profession: 'Beruf',
    country: 'Land',
    mainWork: 'Hauptwerk',
    traitsTitle: 'Was für ein Mensch war er?',
    workTitle: 'Was hat er getan?',
    achievementsTitle: 'Bedeutende Leistungen',
    challengesTitle: 'Kontroversen und Kritik',
    legacyTitle: 'Warum ist er unvergessen?',
    heading: 'Große Persönlichkeiten',
    subheading: 'Biografien und Beiträge historischer Persönlichkeiten',
    searchPlaceholder: 'Persönlichkeiten suchen...',
    notFound: 'Keine Persönlichkeiten gefunden.',
    translateBtn: 'Auf Deutsch übersetzen (AI)',
    translatingBtn: 'Übersetzen...',
    showOriginal: 'Original anzeigen',
  },
  ja: {
    back: '戻る',
    badge: '偉大な人物',
    biodata: '基本情報',
    quickBiodata: '概要',
    lifespan: '生没年',
    profession: '職業',
    country: '出身国',
    mainWork: '主な業績',
    traitsTitle: '人物像・性格',
    workTitle: '何を成し遂げたのか？',
    achievementsTitle: '生涯の主な功績',
    challengesTitle: '批判や論争',
    legacyTitle: 'なぜ今も記憶されるのか？',
    heading: '偉大な人物',
    subheading: '歴史的偉人の伝記と功績',
    searchPlaceholder: '人物を検索...',
    notFound: '人物が見つかりませんでした。',
    translateBtn: '日本語に翻訳 (AI)',
    translatingBtn: '翻訳中...',
    showOriginal: '原文を表示',
  },
  ko: {
    back: '돌아가기',
    badge: '위대한 인물',
    biodata: '프로필',
    quickBiodata: '한눈에 보기',
    lifespan: '생몰 연도',
    profession: '직업',
    country: '국가',
    mainWork: '주요 업적',
    traitsTitle: '어떤 인물이었는가?',
    workTitle: '어떤 일을 하였는가?',
    achievementsTitle: '생애 주요 업적',
    challengesTitle: '논란 및 비판',
    legacyTitle: '왜 기억되는가?',
    heading: '위대한 인물들',
    subheading: '역사적 위인들의 전기와 업적',
    searchPlaceholder: '인물 검색...',
    notFound: '인물을 찾을 수 없습니다.',
    translateBtn: '한국어로 번역 (AI)',
    translatingBtn: '번역 중...',
    showOriginal: '원문 보기',
  },
};


export const getPersonalityDesign = (id: string, titleEn: string = '', titleBn: string = '') => {
  const text = (id + ' ' + titleEn + ' ' + titleBn).toLowerCase();
  
  if (text.includes('nazrul') || text.includes('নজরুল')) {
    return {
      bg: 'from-rose-800 via-red-900 to-stone-950',
      label: 'জাতীয় কবি',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-rose-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Feather Quill / Fountain Pen & Ink / Music Notes for Rebel Poet */}
          <path d="M48 8 C36 12, 22 28, 16 52 C 24 46, 36 40, 48 36 C 42 30, 38 20, 48 8 Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M48 8 Q 32 32, 16 52" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          {/* Musical Treble Clef / Note icon beside pen */}
          <circle cx="48" cy="22" r="3" fill="currentColor" />
          <path d="M51 22 V 12 L 58 10 V 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" fillOpacity="0.3" />
          {/* Ink stroke curve */}
          <path d="M10 54 Q 24 48, 38 54" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('tagore') || text.includes('রবীন্দ্রনাথ')) {
    return {
      bg: 'from-amber-800 via-yellow-900 to-stone-950',
      label: 'বিশ্বকবি',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Ektara (Bengali Musical Instrument) + Lotus Petals */}
          {/* Ektara Sound Bowl */}
          <path d="M22 36 C22 46, 42 46, 42 36 C42 30, 22 30, 22 36 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="2.5" />
          {/* Ektara Neck arms */}
          <path d="M25 31 L 30 10 L 34 10 L 39 31" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Tuning Peg & String */}
          <line x1="32" y1="10" x2="32" y2="38" stroke="currentColor" strokeWidth="1.8" strokeDasharray="2 1" />
          <circle cx="32" cy="10" r="3" fill="currentColor" />
          {/* Lotus Flowers at base */}
          <path d="M14 50 C20 44, 28 44, 32 50 C36 44, 44 44, 50 50 C40 54, 24 54, 14 50 Z" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="2" />
        </svg>
      )
    };
  }

  if (text.includes('einstein') || text.includes('আইনস্টাইন')) {
    return {
      bg: 'from-indigo-800 via-blue-900 to-slate-950',
      label: 'পদার্থবিজ্ঞানী',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-indigo-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Atomic Structure with Nucleus */}
          <circle cx="32" cy="32" r="6" fill="currentColor" />
          <ellipse cx="32" cy="32" rx="22" ry="8" stroke="currentColor" strokeWidth="2.5" transform="rotate(30 32 32)" strokeOpacity="0.9" />
          <ellipse cx="32" cy="32" rx="22" ry="8" stroke="currentColor" strokeWidth="2.5" transform="rotate(90 32 32)" strokeOpacity="0.9" />
          <ellipse cx="32" cy="32" rx="22" ry="8" stroke="currentColor" strokeWidth="2.5" transform="rotate(150 32 32)" strokeOpacity="0.9" />
          <circle cx="48" cy="24" r="2.5" fill="currentColor" />
          <circle cx="16" cy="40" r="2.5" fill="currentColor" />
        </svg>
      )
    };
  }

  if (text.includes('kalam') || text.includes('কালাম') || text.includes('apjadbul')) {
    return {
      bg: 'from-sky-800 via-blue-900 to-slate-950',
      label: 'মহাকাশ বিজ্ঞানী',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-sky-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Space Rocket Launching Upwards with Stars */}
          <path d="M32 8 C 42 20, 44 34, 44 44 L 32 40 L 20 44 C 20 34, 22 20, 32 8 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M20 34 L 10 42 L 20 42" fill="currentColor" fillOpacity="0.5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M44 34 L 54 42 L 44 42" fill="currentColor" fillOpacity="0.5" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="32" cy="24" r="4" fill="currentColor" />
          {/* Rocket Fire Exhaust */}
          <path d="M27 45 L 32 58 L 37 45" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" fillOpacity="0.5" />
          {/* Orbit Stars */}
          <circle cx="12" cy="16" r="1.5" fill="currentColor" />
          <circle cx="52" cy="18" r="1.5" fill="currentColor" />
          <circle cx="48" cy="30" r="1" fill="currentColor" />
        </svg>
      )
    };
  }

  if (text.includes('rokeya') || text.includes('রোকেয়া') || text.includes('রোকেয়া')) {
    return {
      bg: 'from-teal-800 via-cyan-900 to-slate-950',
      label: 'নারীশিক্ষার পথিকৃৎ',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-teal-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Open Book & Rising Lamp / Sun symbolizing education */}
          <path d="M12 22 C20 18, 28 20, 32 24 C36 20, 44 18, 52 22 V46 C44 42, 36 44, 32 48 C28 44, 20 42, 12 46 Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="32" y1="24" x2="32" y2="48" stroke="currentColor" strokeWidth="2" />
          <circle cx="32" cy="14" r="4" fill="currentColor" />
          <path d="M32 6 V8 M24 10 L26 11 M40 10 L38 11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('vidyasagar') || text.includes('বিদ্যাসাগর')) {
    return {
      bg: 'from-orange-800 via-amber-900 to-stone-950',
      label: 'শিক্ষাবিদ ও সংস্কারক',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-orange-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Lamp + Pen Nib symbolizing knowledge and reform */}
          <path d="M32 10 L44 30 L36 46 H28 L20 30 Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="32" y1="10" x2="32" y2="28" stroke="currentColor" strokeWidth="2" />
          <circle cx="32" cy="31" r="3" fill="currentColor" />
          <rect x="24" y="46" width="16" height="6" rx="2" fill="currentColor" fillOpacity="0.6" />
        </svg>
      )
    };
  }

  if (text.includes('jc-bose') || text.includes('jagadish') || text.includes('জগদীশচন্দ্র')) {
    return {
      bg: 'from-emerald-800 via-teal-900 to-slate-950',
      label: 'বিজ্ঞানী',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-emerald-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Radio Waves + Plant Leaf symbolizing microwave & plant biophysics */}
          <path d="M18 46 C18 30, 30 18, 46 18 C46 34, 34 46, 18 46 Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M18 46 L38 26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M14 26 A14 14 0 0 1 28 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.8" />
          <path d="M10 22 A20 20 0 0 1 24 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.5" />
        </svg>
      )
    };
  }

  if (text.includes('lalon') || text.includes('লালন')) {
    return {
      bg: 'from-amber-900 via-orange-950 to-stone-950',
      label: 'বাউল সাধক',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Minimal Ektara (iconic Baul instrument) */}
          <circle cx="32" cy="40" r="11" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2.5" />
          <path d="M25 32 L29 10 H35 L39 32" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="32" y1="10" x2="32" y2="48" stroke="currentColor" strokeWidth="2" />
          <circle cx="32" cy="9" r="3" fill="currentColor" />
        </svg>
      )
    };
  }

  if (text.includes('sn-bose') || text.includes('satyendra') || text.includes('সত্যেন্দ্রনাথ')) {
    return {
      bg: 'from-violet-800 via-indigo-900 to-slate-950',
      label: 'পদার্থবিজ্ঞানী',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-violet-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Quantum wave + boson particles */}
          <path d="M8 32 Q16 14, 24 32 T40 32 T56 32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="20" cy="24" r="4" fill="currentColor" fillOpacity="0.85" />
          <circle cx="32" cy="32" r="5" fill="currentColor" />
          <circle cx="44" cy="40" r="4" fill="currentColor" fillOpacity="0.85" />
          <circle cx="32" cy="32" r="18" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" strokeOpacity="0.7" />
        </svg>
      )
    };
  }

  if (text.includes('satyajit') || text.includes('সত্যজিৎ')) {
    return {
      bg: 'from-slate-800 via-zinc-900 to-black',
      label: 'চলচ্চিত্র নির্মাতা',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Classic Film Reel & Camera Frame */}
          <rect x="10" y="18" width="32" height="28" rx="4" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.5" />
          <polygon points="42,26 56,19 56,45 42,38" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="20" cy="28" r="3" fill="currentColor" />
          <circle cx="32" cy="28" r="3" fill="currentColor" />
          <line x1="16" y1="38" x2="36" y2="38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('ibn sina') || text.includes('avicenna') || text.includes('ইবনে সিনা')) {
    return {
      bg: 'from-emerald-800 via-teal-900 to-slate-950',
      label: 'চিকিৎসক ও দার্শনিক',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-emerald-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Medical Scroll & Mortar */}
          <path d="M16 14 H44 A4 4 0 0 1 48 18 V46 A4 4 0 0 1 44 50 H16 Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2.5" />
          <path d="M32 23 V39 M24 31 H40" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="20" y1="14" x2="20" y2="50" stroke="currentColor" strokeWidth="2" opacity="0.6" />
        </svg>
      )
    };
  }

  if (text.includes('galileo') || text.includes('গ্যালিলিও')) {
    return {
      bg: 'from-indigo-800 via-blue-900 to-slate-950',
      label: 'জ্যোতির্বিদ',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-sky-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Refracting Telescope & Star */}
          <line x1="16" y1="42" x2="46" y2="18" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
          <line x1="14" y1="44" x2="48" y2="16" stroke="currentColor" strokeWidth="2" opacity="0.5" />
          <path d="M32 30 L24 52 M32 30 L40 52" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="51" cy="13" r="3" fill="currentColor" />
        </svg>
      )
    };
  }

  if (text.includes('newton') || text.includes('নিউটন')) {
    return {
      bg: 'from-violet-900 via-indigo-950 to-slate-950',
      label: 'পদার্থবিজ্ঞানী',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-violet-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Optical Prism & Light Rays */}
          <line x1="8" y1="34" x2="24" y2="30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <polygon points="32,14 48,46 16,46" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="40" y1="30" x2="56" y2="24" stroke="#fca5a5" strokeWidth="2" strokeLinecap="round" />
          <line x1="41" y1="33" x2="56" y2="33" stroke="#fde047" strokeWidth="2" strokeLinecap="round" />
          <line x1="42" y1="36" x2="56" y2="42" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('darwin') || text.includes('ডারউইন')) {
    return {
      bg: 'from-green-800 via-emerald-900 to-stone-950',
      label: 'প্রকৃতিবিদ',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-lime-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Branching Tree of Life */}
          <path d="M32 52 V28" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M32 36 C24 34 18 28 16 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M32 34 C40 32 46 26 48 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M32 28 C28 22 26 16 32 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="16" cy="16" r="4" fill="currentColor" fillOpacity="0.45" />
          <circle cx="48" cy="16" r="4" fill="currentColor" fillOpacity="0.45" />
          <circle cx="32" cy="12" r="4" fill="currentColor" fillOpacity="0.45" />
        </svg>
      )
    };
  }

  if (text.includes('curie') || text.includes('কুরি')) {
    return {
      bg: 'from-cyan-800 via-teal-900 to-slate-950',
      label: 'পদার্থ ও রসায়নবিদ',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-cyan-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Laboratory Flask & Glow */}
          <path d="M26 14 H38 M28 14 V26 L16 46 A4 4 0 0 0 19.5 52 H44.5 A4 4 0 0 0 48 46 L36 26 V14" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="32" cy="40" r="5" fill="currentColor" fillOpacity="0.55" />
          <circle cx="28" cy="34" r="2" fill="currentColor" />
          <circle cx="37" cy="32" r="1.5" fill="currentColor" />
        </svg>
      )
    };
  }

  if (text.includes('tesla') || text.includes('টেসলা')) {
    return {
      bg: 'from-sky-800 via-indigo-900 to-slate-950',
      label: 'উদ্ভাবক ও প্রকৌশলী',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-sky-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Tesla Coil & Electric Arc */}
          <rect x="24" y="42" width="16" height="8" rx="2" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="2" />
          <rect x="28" y="24" width="8" height="18" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2" />
          <ellipse cx="32" cy="20" rx="12" ry="5" fill="currentColor" fillOpacity="0.35" stroke="currentColor" strokeWidth="2" />
          <path d="M20 18 L12 12 L16 20 L8 22 M44 18 L52 12 L48 20 L56 22" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    };
  }

  if (text.includes('socrates') || text.includes('সক্রেটিস')) {
    return {
      bg: 'from-stone-700 via-slate-800 to-zinc-950',
      label: 'গ্রিক দার্শনিক',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Question Mark & Greek Pillar Base */}
          <path d="M24 24 C24 16 40 16 40 24 C40 30 32 30 32 37" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="32" cy="45" r="2.8" fill="currentColor" />
          <line x1="18" y1="53" x2="46" y2="53" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
        </svg>
      )
    };
  }

  if (text.includes('plato') || text.includes('প্লেটো')) {
    return {
      bg: 'from-blue-900 via-slate-900 to-zinc-950',
      label: 'দার্শনিক ও শিক্ষাবিদ',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-blue-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Classical Academy Temple */}
          <polygon points="32,12 52,24 12,24" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="20" y1="24" x2="20" y2="46" stroke="currentColor" strokeWidth="3" />
          <line x1="32" y1="24" x2="32" y2="46" stroke="currentColor" strokeWidth="3" />
          <line x1="44" y1="24" x2="44" y2="46" stroke="currentColor" strokeWidth="3" />
          <line x1="12" y1="48" x2="52" y2="48" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('aristotle') || text.includes('অ্যারিস্টটল')) {
    return {
      bg: 'from-amber-900 via-stone-900 to-slate-950',
      label: 'দার্শনিক ও বিজ্ঞানী',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Owl of Wisdom / Logic Scrolls */}
          <rect x="14" y="16" width="36" height="32" rx="4" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2.5" />
          <line x1="32" y1="16" x2="32" y2="48" stroke="currentColor" strokeWidth="2" />
          <line x1="20" y1="26" x2="27" y2="26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="20" y1="33" x2="27" y2="33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="37" y1="26" x2="44" y2="26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="37" y1="33" x2="44" y2="33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('confucius') || text.includes('কনফুসিয়াস')) {
    return {
      bg: 'from-red-900 via-rose-950 to-stone-950',
      label: 'চীনা দার্শনিক',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Bamboo Scroll */}
          <rect x="18" y="14" width="6" height="36" rx="2" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="2" />
          <rect x="29" y="14" width="6" height="36" rx="2" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="2" />
          <rect x="40" y="14" width="6" height="36" rx="2" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="2" />
          <line x1="14" y1="24" x2="50" y2="24" stroke="currentColor" strokeWidth="2" />
          <line x1="14" y1="40" x2="50" y2="40" stroke="currentColor" strokeWidth="2" />
        </svg>
      )
    };
  }

  if (text.includes('ibn khaldun') || text.includes('khaldun') || text.includes('ইবনে খালদুন')) {
    return {
      bg: 'from-teal-900 via-emerald-950 to-slate-950',
      label: 'ইতিহাস ও সমাজবিদ',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-teal-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Cycle & Compass (Rise/Fall of Societies) */}
          <circle cx="32" cy="32" r="18" stroke="currentColor" strokeWidth="2.5" strokeDasharray="5 3" />
          <polygon points="32,16 38,32 32,48 26,32" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2" />
          <circle cx="32" cy="32" r="3" fill="currentColor" />
        </svg>
      )
    };
  }

  if (text.includes('rumi') || text.includes('রুমি')) {
    return {
      bg: 'from-amber-800 via-orange-950 to-stone-950',
      label: 'কবি ও সুফি সাধক',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Stylized Ney Reed Flute & Swirl */}
          <line x1="16" y1="48" x2="48" y2="16" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
          <path d="M22 24 C22 14 40 12 42 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          <circle cx="26" cy="38" r="1.8" fill="#451a03" />
          <circle cx="32" cy="32" r="1.8" fill="#451a03" />
          <circle cx="38" cy="26" r="1.8" fill="#451a03" />
        </svg>
      )
    };
  }

  if (text.includes('shakespeare') || text.includes('শেকসপিয়র')) {
    return {
      bg: 'from-rose-900 via-purple-950 to-slate-950',
      label: 'নাট্যকার ও কবি',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-rose-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Quill Pen & Stage Mask */}
          <path d="M46 14 C36 16 24 28 18 46 L26 42 C36 36 46 26 46 14 Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <line x1="16" y1="50" x2="46" y2="14" stroke="currentColor" strokeWidth="2" />
          <line x1="14" y1="50" x2="48" y2="50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
        </svg>
      )
    };
  }

  if (text.includes('ashoka') || text.includes('অশোক')) {
    return {
      bg: 'from-amber-800 via-orange-950 to-stone-950',
      label: 'মৌর্য সম্রাট ও শাসক',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Ashoka Dharma Chakra */}
          <circle cx="32" cy="32" r="20" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="32" cy="32" r="5" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="2" />
          <line x1="32" y1="12" x2="32" y2="52" stroke="currentColor" strokeWidth="1.8" />
          <line x1="12" y1="32" x2="52" y2="32" stroke="currentColor" strokeWidth="1.8" />
          <line x1="18" y1="18" x2="46" y2="46" stroke="currentColor" strokeWidth="1.8" />
          <line x1="46" y1="18" x2="18" y2="46" stroke="currentColor" strokeWidth="1.8" />
          <line x1="24" y1="13.5" x2="40" y2="50.5" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
          <line x1="40" y1="13.5" x2="24" y2="50.5" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
          <line x1="13.5" y1="24" x2="50.5" y2="40" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
          <line x1="13.5" y1="40" x2="50.5" y2="24" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
        </svg>
      )
    };
  }

  if (text.includes('alexander') || text.includes('আলেকজান্ডার')) {
    return {
      bg: 'from-yellow-800 via-red-950 to-slate-950',
      label: 'মেসিডোনিয়ার শাসক ও সেনাপতি',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-yellow-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Macedonian Sunburst & Spear */}
          <circle cx="32" cy="32" r="8" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="2.2" />
          <line x1="32" y1="8" x2="32" y2="20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="32" y1="44" x2="32" y2="56" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="8" y1="32" x2="20" y2="32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="44" y1="32" x2="56" y2="32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="15" y1="15" x2="23" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="41" y1="41" x2="49" y2="49" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="49" y1="15" x2="41" y2="23" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="23" y1="41" x2="15" y2="49" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('julius caesar') || text.includes('সিজার')) {
    return {
      bg: 'from-red-900 via-rose-950 to-stone-950',
      label: 'রোমান সেনাপতি ও রাষ্ট্রনায়ক',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-red-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Roman Laurel Wreath */}
          <path d="M22 48 C14 40 12 24 22 14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M42 48 C50 40 52 24 42 14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M18 38 L12 34 M16 28 L10 24 M20 20 L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M46 38 L52 34 M48 28 L54 24 M44 20 L49 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M24 50 L32 46 L40 50" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="28" r="6" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      )
    };
  }

  if (text.includes('genghis khan') || text.includes('চেঙ্গিস খান')) {
    return {
      bg: 'from-slate-800 via-zinc-900 to-amber-950',
      label: 'মঙ্গোল সাম্রাজ্যের প্রতিষ্ঠাতা',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Composite Bow & Arrow */}
          <path d="M18 14 C28 18 28 24 24 32 C28 40 28 46 18 50" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="18" y1="14" x2="18" y2="50" stroke="currentColor" strokeWidth="1.5" opacity="0.65" />
          <line x1="18" y1="32" x2="48" y2="32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <polyline points="42,26 50,32 42,38" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )
    };
  }

  if (text.includes('lincoln') || text.includes('লিংকন')) {
    return {
      bg: 'from-blue-900 via-slate-900 to-neutral-950',
      label: 'মার্কিন রাষ্ট্রপতি ও আইনজীবী',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-sky-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Classic Stovepipe Hat Silhouette */}
          <rect x="20" y="14" width="24" height="30" rx="2" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="2.5" />
          <line x1="20" y1="38" x2="44" y2="38" stroke="currentColor" strokeWidth="2" opacity="0.7" />
          <line x1="10" y1="45" x2="54" y2="45" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('gandhi') || text.includes('গান্ধী')) {
    return {
      bg: 'from-orange-800 via-amber-950 to-stone-950',
      label: 'স্বাধীনতা আন্দোলনের নেতা',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-orange-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Minimalist Charkha Wheel */}
          <circle cx="28" cy="34" r="14" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2.4" />
          <circle cx="28" cy="34" r="3" fill="currentColor" />
          <line x1="28" y1="20" x2="28" y2="48" stroke="currentColor" strokeWidth="1.6" />
          <line x1="14" y1="34" x2="42" y2="34" stroke="currentColor" strokeWidth="1.6" />
          <line x1="18" y1="24" x2="38" y2="44" stroke="currentColor" strokeWidth="1.6" />
          <line x1="38" y1="24" x2="18" y2="44" stroke="currentColor" strokeWidth="1.6" />
          <path d="M40 24 L52 30 L52 44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('mandela') || text.includes('ম্যান্ডেলা')) {
    return {
      bg: 'from-emerald-800 via-teal-950 to-slate-950',
      label: 'দক্ষিণ আফ্রিকার রাষ্ট্রপতি ও নেতা',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-emerald-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Rising Sun of Freedom */}
          <path d="M12 42 H52" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M18 42 A14 14 0 0 1 46 42" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2.5" />
          <line x1="32" y1="14" x2="32" y2="22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="18" y1="22" x2="23" y2="27" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="46" y1="22" x2="41" y2="27" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="20" y1="49" x2="44" y2="49" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
        </svg>
      )
    };
  }

  if (text.includes('mother teresa') || text.includes('মাদার তেরেসা')) {
    return {
      bg: 'from-sky-800 via-blue-950 to-slate-950',
      label: 'মানবসেবিকা ও মিশনারি',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-sky-100 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Heart Held in Two Simple Lines */}
          <path d="M32 42 C20 34 18 24 24 20 C28 18 31 20 32 23 C33 20 36 18 40 20 C46 24 44 34 32 42 Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M12 40 C16 48 24 52 32 52 C40 52 48 48 52 40" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
        </svg>
      )
    };
  }

  if (text.includes('da vinci') || text.includes('দা ভিঞ্চি')) {
    return {
      bg: 'from-stone-800 via-amber-950 to-slate-950',
      label: 'চিত্রশিল্পী, বিজ্ঞানী ও উদ্ভাবক',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-100 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Vitruvian Circle & Square */}
          <circle cx="32" cy="32" r="20" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2.2" />
          <rect x="16" y="19" width="32" height="32" stroke="currentColor" strokeWidth="2" opacity="0.78" />
          <circle cx="32" cy="24" r="3" fill="currentColor" />
          <line x1="20" y1="30" x2="44" y2="30" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="32" y1="27" x2="32" y2="40" stroke="currentColor" strokeWidth="2" />
          <line x1="32" y1="40" x2="24" y2="50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="32" y1="40" x2="40" y2="50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('muhammad') || text.includes('মুহাম্মদ')) {
    return {
      bg: 'from-emerald-900 via-teal-950 to-slate-950',
      label: 'নবী ও সমাজসংস্কারক',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-emerald-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Respectful Geometric Rub el Hizb (8-pointed star) & Crescent */}
          <rect x="20" y="20" width="24" height="24" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2.2" />
          <rect x="20" y="20" width="24" height="24" transform="rotate(45 32 32)" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="5" fill="currentColor" fillOpacity="0.5" />
        </svg>
      )
    };
  }

  if ((text.includes('moses') || text.includes('মুসা')) && !text.includes('mansa') && !text.includes('মানসা')) {
    return {
      bg: 'from-indigo-900 via-slate-900 to-amber-950',
      label: 'নবী ও আইনদাতা',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Symbolic Stone Tablets of Law */}
          <path d="M16 48 V22 A8 8 0 0 1 32 22 V48 Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.2" />
          <path d="M32 48 V22 A8 8 0 0 1 48 22 V48 Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.2" />
          <line x1="20" y1="28" x2="28" y2="28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="20" y1="34" x2="28" y2="34" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="20" y1="40" x2="28" y2="40" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="36" y1="28" x2="44" y2="28" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="36" y1="34" x2="44" y2="34" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="36" y1="40" x2="44" y2="40" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('jesus') || text.includes('যীশু') || text.includes('ঈসা')) {
    return {
      bg: 'from-sky-900 via-indigo-950 to-slate-950',
      label: 'আধ্যাত্মিক শিক্ষক ও নবী',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-sky-100 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Symbolic Radiating Light & Olive Arc */}
          <circle cx="32" cy="32" r="8" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="2.2" />
          <line x1="32" y1="10" x2="32" y2="19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="32" y1="45" x2="32" y2="54" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="10" y1="32" x2="19" y2="32" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="45" y1="32" x2="54" y2="32" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M16 48 C22 44 42 44 48 48" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
        </svg>
      )
    };
  }

  if (text.includes('buddha') || text.includes('বুদ্ধ')) {
    return {
      bg: 'from-amber-800 via-purple-950 to-slate-950',
      label: 'আধ্যাত্মিক শিক্ষক ও দার্শনিক',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Symbolic Lotus Blossom */}
          <path d="M32 16 C37 24 38 34 32 44 C26 34 27 24 32 16 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="2.2" />
          <path d="M32 44 C22 40 16 32 14 24 C22 25 28 31 32 44 Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2" />
          <path d="M32 44 C42 40 48 32 50 24 C42 25 36 31 32 44 Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2" />
          <line x1="14" y1="48" x2="50" y2="48" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
        </svg>
      )
    };
  }

  if (text.includes('elon musk') || text.includes('ইলন মাস্ক')) {
    return {
      bg: 'from-slate-900 via-cyan-950 to-indigo-950',
      label: 'উদ্যোক্তা ও মহাকাশ প্রযুক্তি',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-cyan-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Minimalist Rocket */}
          <path d="M32 10 C38 18 40 30 39 42 H25 C24 30 26 18 32 10 Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="32" cy="26" r="4" fill="currentColor" fillOpacity="0.45" stroke="currentColor" strokeWidth="1.8" />
          <path d="M25 38 L18 46 L26 44 M39 38 L46 46 L38 44" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 48 L32 55 L36 48" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.75" />
        </svg>
      )
    };
  }

  if (text.includes('bill gates') || text.includes('বিল গেটস')) {
    return {
      bg: 'from-blue-900 via-sky-950 to-slate-950',
      label: 'সফটওয়্যার ও বিশ্ব-স্বাস্থ্য',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-sky-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Clean Four-Pane Grid */}
          <rect x="14" y="14" width="16" height="16" rx="2" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="2.2" />
          <rect x="34" y="14" width="16" height="16" rx="2" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.2" />
          <rect x="14" y="34" width="16" height="16" rx="2" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.2" />
          <rect x="34" y="34" width="16" height="16" rx="2" fill="currentColor" fillOpacity="0.28" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      )
    };
  }

  if (text.includes('jeff bezos') || text.includes('জেফ বেজোস')) {
    return {
      bg: 'from-amber-900 via-orange-950 to-slate-950',
      label: 'ই-কমার্স ও ক্লাউড সেবা',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Parcel Box & Cloud Arc */}
          <path d="M16 26 L32 16 L48 26 V44 L32 54 L16 44 Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M16 26 L32 35 L48 26" stroke="currentColor" strokeWidth="2.2" />
          <line x1="32" y1="35" x2="32" y2="54" stroke="currentColor" strokeWidth="2.2" />
        </svg>
      )
    };
  }

  if (text.includes('berners-lee') || text.includes('বার্নার্স')) {
    return {
      bg: 'from-teal-900 via-cyan-950 to-slate-950',
      label: 'ওয়ার্ল্ড ওয়াইড ওয়েব উদ্ভাবক',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-teal-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Connected Globe / Web */}
          <circle cx="32" cy="32" r="20" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2.4" />
          <ellipse cx="32" cy="32" rx="9" ry="20" stroke="currentColor" strokeWidth="2" />
          <line x1="12" y1="32" x2="52" y2="32" stroke="currentColor" strokeWidth="2" />
          <line x1="15" y1="22" x2="49" y2="22" stroke="currentColor" strokeWidth="1.6" opacity="0.7" />
          <line x1="15" y1="42" x2="49" y2="42" stroke="currentColor" strokeWidth="1.6" opacity="0.7" />
        </svg>
      )
    };
  }

  if (text.includes('mansa musa') || text.includes('মানসা মুসা')) {
    return {
      bg: 'from-yellow-800 via-amber-950 to-stone-950',
      label: 'মালি সাম্রাজ্যের শাসক',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-yellow-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Stylized Crown & Gold Disc */}
          <path d="M14 44 L18 22 L32 33 L46 22 L50 44 Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          <circle cx="32" cy="17" r="4" fill="currentColor" fillOpacity="0.5" stroke="currentColor" strokeWidth="1.8" />
          <line x1="14" y1="49" x2="50" y2="49" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('rockefeller') || text.includes('রকফেলার')) {
    return {
      bg: 'from-zinc-800 via-slate-900 to-amber-950',
      label: 'শিল্পপতি ও চিকিৎসা দাতা',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Stylized Oil Drop */}
          <path d="M32 10 C32 10 48 28 48 39 C48 48 40.8 54 32 54 C23.2 54 16 48 16 39 C16 28 32 10 32 10 Z" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M26 42 C26 38 28 34 30 31" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        </svg>
      )
    };
  }

  if (text.includes('carnegie') || text.includes('কার্নেগি')) {
    return {
      bg: 'from-emerald-900 via-slate-900 to-stone-950',
      label: 'ইস্পাত শিল্প ও লাইব্রেরি',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-emerald-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Classical Library Pediment & Columns */}
          <polygon points="10,24 32,12 54,24" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
          <line x1="18" y1="24" x2="18" y2="46" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <line x1="32" y1="24" x2="32" y2="46" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <line x1="46" y1="24" x2="46" y2="46" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <line x1="12" y1="48" x2="52" y2="48" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('laozi') || text.includes('lao tzu') || text.includes('লাওৎসে')) {
    return {
      bg: 'from-cyan-900 via-teal-950 to-slate-950',
      label: 'তাও দর্শন',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-cyan-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Flowing water & balance circle */}
          <circle cx="32" cy="32" r="21" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="2.5" />
          <path d="M32 11a10.5 10.5 0 0 1 0 21 10.5 10.5 0 0 0 0 21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="32" cy="21.5" r="3" fill="currentColor" />
          <circle cx="32" cy="42.5" r="3" stroke="currentColor" strokeWidth="2" />
        </svg>
      )
    };
  }

  if (text.includes('sun tzu') || text.includes('সান জু')) {
    return {
      bg: 'from-amber-900 via-stone-900 to-slate-950',
      label: 'রণকৌশল ও প্রজ্ঞা',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Bamboo scroll slips bound together */}
          <rect x="13" y="14" width="7" height="36" rx="2" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="2.2" />
          <rect x="24" y="14" width="7" height="36" rx="2" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="2.2" />
          <rect x="35" y="14" width="7" height="36" rx="2" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="2.2" />
          <rect x="46" y="14" width="7" height="36" rx="2" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="2.2" />
          <line x1="11" y1="23" x2="55" y2="23" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="11" y1="41" x2="55" y2="41" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('zoroaster') || text.includes('zarathustra') || text.includes('জরথুস্ত্র')) {
    return {
      bg: 'from-orange-900 via-amber-950 to-slate-950',
      label: 'প্রাচীন ইরানি দর্শন',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-orange-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Non-figural radiant flame & chalice */}
          <path d="M32 10c7 9 11 15 11 22a11 11 0 1 1-22 0c0-7 4-13 11-22Z" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M32 23c3 4 4.5 6.5 4.5 9.5a4.5 4.5 0 1 1-9 0c0-3 1.5-5.5 4.5-9.5Z" fill="currentColor" fillOpacity="0.55" />
          <path d="M18 48h28" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M24 53h16" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('chanakya') || text.includes('kautilya') || text.includes('চাণক্য')) {
    return {
      bg: 'from-rose-950 via-stone-900 to-slate-950',
      label: 'রাষ্ট্রনীতি ও অর্থশাস্ত্র',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-rose-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Balanced scales of statecraft */}
          <line x1="32" y1="12" x2="32" y2="50" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="14" y1="20" x2="50" y2="20" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M14 20l-6 14h12l-6-14Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M50 20l-6 14h12l-6-14Z" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <line x1="21" y1="50" x2="43" y2="50" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )
    };
  }

  // Batch 8: 4 Prophets (respectful non-figural geometric/architectural symbols)
  if (text.includes('abraham') || text.includes('ibrahim') || text.includes('ইব্রাহিম')) {
    return {
      bg: 'from-emerald-950 via-teal-950 to-slate-950',
      label: 'একেশ্বরবাদের ঐতিহ্য',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          <rect x="20" y="20" width="24" height="24" rx="2" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2.6" />
          <line x1="20" y1="27" x2="44" y2="27" stroke="currentColor" strokeWidth="2.2" />
          <path d="M32 9v5M14 14l4 4M50 14l-4 4M32 50v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('noah') || text.includes('nuh') || text.includes('নূহ')) {
    return {
      bg: 'from-sky-950 via-blue-950 to-slate-950',
      label: 'প্রাচীন নবী ও ঐতিহ্য',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-sky-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          <path d="M12 34h40l-7 10H19l-7-10Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="21" y="24" width="22" height="10" rx="1.5" stroke="currentColor" strokeWidth="2.2" />
          <path d="M10 50c6-4 12-4 18 0s12 4 18 0 6-4 8-2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('david') || text.includes('dawud') || text.includes('দাউদ')) {
    return {
      bg: 'from-indigo-950 via-slate-900 to-amber-950',
      label: 'নবী, রাজা ও কাব্য',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          <polygon points="32,12 48,40 16,40" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
          <polygon points="32,52 16,24 48,24" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
        </svg>
      )
    };
  }

  if (text.includes('solomon') || text.includes('sulaiman') || text.includes('সুলাইমান')) {
    return {
      bg: 'from-amber-950 via-yellow-950 to-slate-950',
      label: 'প্রজ্ঞা ও ন্যায়বিচার',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-yellow-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          <path d="M14 44h36l-3-20-9 9-6-13-6 13-9-9-3 20Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="14" y1="50" x2="50" y2="50" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      )
    };
  }

  // Batch 9A & 9B: 10 Major Rulers
  if (text.includes('hammurabi') || text.includes('হাম্মুরাবি')) {
    return {
      bg: 'from-stone-900 via-amber-950 to-slate-950',
      label: 'প্রাচীন আইন-সংহিতা',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-stone-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          <path d="M20 52V20a12 12 0 0 1 24 0v32H20Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.4" />
          <line x1="25" y1="28" x2="39" y2="28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="25" y1="35" x2="39" y2="35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="25" y1="42" x2="35" y2="42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('cyrus') || text.includes('সাইরাস')) {
    return {
      bg: 'from-amber-900 via-orange-950 to-slate-950',
      label: 'পারস্য সাম্রাজ্য',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          <rect x="14" y="23" width="36" height="18" rx="9" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.4" />
          <line x1="22" y1="29" x2="42" y2="29" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="22" y1="35" x2="42" y2="35" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('qin shi huang') || text.includes('চিন শি')) {
    return {
      bg: 'from-slate-900 via-stone-900 to-red-950',
      label: 'প্রথম চীনা সম্রাট',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-red-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          <path d="M10 46V26h8v6h10v-6h8v6h10v-6h8v20H10Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" />
          <rect x="27" y="37" width="10" height="9" fill="currentColor" fillOpacity="0.35" />
        </svg>
      )
    };
  }

  if (text.includes('augustus') || text.includes('অগাস্টাস')) {
    return {
      bg: 'from-purple-950 via-rose-950 to-slate-950',
      label: 'রোমান সাম্রাজ্য',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-rose-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          <path d="M16 18h32M18 24h28M22 24v22M32 24v22M42 24v22M14 48h36" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('umar') || text.includes('উমর')) {
    return {
      bg: 'from-emerald-950 via-teal-950 to-slate-950',
      label: 'প্রশাসন ও ন্যায়বিচার',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-emerald-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          <line x1="32" y1="14" x2="32" y2="50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="16" y1="22" x2="48" y2="22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="16" cy="34" r="5" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="2" />
          <circle cx="48" cy="34" r="5" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="2" />
          <line x1="22" y1="50" x2="42" y2="50" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('charlemagne') || text.includes('শার্লামেন')) {
    return {
      bg: 'from-blue-950 via-indigo-950 to-slate-950',
      label: 'ইউরোপীয় সম্রাট',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-blue-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          <path d="M18 46V26l14-12 14 12v20H18Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M32 14v32M24 32h16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('saladin') || text.includes('সালাহউদ্দিন')) {
    return {
      bg: 'from-teal-950 via-emerald-950 to-slate-950',
      label: 'জেরুজালেম ও কূটনীতি',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-teal-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          <path d="M32 11l16 7v14c0 10-7 17-16 21-9-4-16-11-16-21V18l16-7Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M32 22l2.6 5.5L41 28l-4.5 4.2 1.2 6-5.7-3-5.7 3 1.2-6L23 28l6.4-.5L32 22Z" fill="currentColor" fillOpacity="0.45" />
        </svg>
      )
    };
  }

  if (text.includes('akbar') || text.includes('আকবর')) {
    return {
      bg: 'from-red-950 via-amber-950 to-slate-950',
      label: 'মুঘল সম্রাট',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          <path d="M16 48V24a16 16 0 0 1 32 0v24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M23 48V34a9 9 0 0 1 18 0v14" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.2" />
          <line x1="12" y1="48" x2="52" y2="48" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('suleiman') || text.includes('সুলেমান')) {
    return {
      bg: 'from-emerald-950 via-slate-900 to-amber-950',
      label: 'অটোমান সুলতান',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-amber-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          <path d="M16 44c0-11 7-20 16-20s16 9 16 20H16Z" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M32 14v10M12 44h40M14 50h36" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('napoleon') || text.includes('নেপোলিয়ন')) {
    return {
      bg: 'from-blue-950 via-slate-900 to-rose-950',
      label: 'ফরাসি সম্রাট ও আইন',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-sky-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          <rect x="18" y="14" width="28" height="36" rx="3" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2.4" />
          <line x1="25" y1="24" x2="39" y2="24" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="25" y1="32" x2="39" y2="32" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="25" y1="40" x2="34" y2="40" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )
    };
  }

  return {
    bg: 'from-purple-800 via-indigo-900 to-slate-950',
    label: 'মহৎ ব্যক্তিত্ব',
    svg: (
      <svg className="w-16 h-16 sm:w-20 sm:h-20 text-purple-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
        <polygon points="32,8 39,24 56,24 42,34 47,50 32,40 17,50 22,34 8,24 25,24" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    )
  };
};

export const PersonalitiesScreen: React.FC<Props> = ({ 
  customFacts, 
  isLoading,
  onSignInClick,
  selectedPersonalityId,
  onSelectPersonality,
}) => {
  const { language, favorites, onToggleFavorite, readItemIds, onToggleRead, setIsSearching, onShowToast } = useContext(AppContext);
  const { user } = useContext(AuthContext);
  const isBn = language === 'bn';
  const text = PERSONALITY_TEXT[language] || PERSONALITY_TEXT.en;
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [localSelectedMindId, setLocalSelectedMindId] = useState<string | null>(null);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [showBiodata, setShowBiodata] = useState(false);
  const [translatedMap, setTranslatedMap] = useState<Record<string, Record<string, string>>>({});
  const [isTranslating, setIsTranslating] = useState(false);
  const [showTranslated, setShowTranslated] = useState(true);

  const effectivePersonId = selectedPersonalityId !== undefined ? selectedPersonalityId : localSelectedMindId;

  useEffect(() => {
    if (!activeMenuId) return;
    const handleClickOutside = () => setActiveMenuId(null);
    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, [activeMenuId]);

  useEffect(() => {
    const isActivelySearching = !effectivePersonId && isInputFocused;
    setIsSearching(isActivelySearching);
    return () => {
      setIsSearching(false);
    };
  }, [effectivePersonId, isInputFocused, setIsSearching]);

  const handleOpenMind = (person: Fact) => {
    setShowBiodata(false);
    setActiveMenuId(null);
    if (onSelectPersonality) {
      onSelectPersonality(person.id);
    } else {
      setLocalSelectedMindId(person.id);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      window.dispatchEvent(new CustomEvent('novafact:programmatic-scroll', { detail: { y: 0 } }));
    }
  };

  useEffect(() => {
    setShowBiodata(false);
    setActiveMenuId(null);
  }, [selectedPersonalityId]);

  const personalities = customFacts.filter(f => {
    if (!f.category || typeof f.category !== 'string') return false;
    const cat = f.category.toLowerCase();
    const isMatch = cat === 'great personalities' || 
           cat === 'মহৎ ব্যক্তিত্ব' ||
           cat.includes('personalit') ||
           cat.includes('ব্যক্তিত্ব');
    
    return isMatch && 
           f.id !== 'pers-prophet-muhammad' &&
           !f.title?.en?.toLowerCase().includes('muhammad') &&
           !f.title?.bn?.includes('মুহাম্মদ') &&
           !f.id.toLowerCase().includes('muhammad');
  });

  const getVal = (valueObj: any, personId?: string, field?: 'title' | 'subtitle') => {
    if (personId && field && MULTILINGUAL_PERSONALITIES[personId]) {
      const ml = MULTILINGUAL_PERSONALITIES[personId][field];
      if (ml && ml[language]) return ml[language];
    }
    if (!valueObj) return '';
    if (typeof valueObj === 'string') return valueObj;
    if (valueObj[language]) return valueObj[language];
    return valueObj.en || valueObj.bn || Object.values(valueObj).find((v: any) => typeof v === 'string' && v.trim()) || '';
  };

  const filtered = personalities.filter(p => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    const titleEn = typeof p.title === 'string' ? p.title.toLowerCase() : (p.title?.en?.toLowerCase() || '');
    const titleBn = typeof p.title === 'string' ? p.title.toLowerCase() : (p.title?.bn?.toLowerCase() || '');
    const titleLoc = getVal(p.title, p.id, 'title').toLowerCase();
    const subtitleLoc = getVal(p.subtitle, p.id, 'subtitle').toLowerCase();
    return (
      matchesSearchWithAliases(titleEn, q, language) ||
      matchesSearchWithAliases(titleBn, q, language) ||
      matchesSearchWithAliases(titleLoc, q, language) ||
      matchesSearchWithAliases(subtitleLoc, q, language)
    );
  });

  const handleSharePersonality = (person: Fact, name?: string, subtitle?: string, bioText?: string) => {
    const uiText = UI_TEXT[language] || UI_TEXT.en;
    const personName = cleanDisplayText(name || getVal(person.title, person.id, 'title') || person.id);
    const profession = cleanDisplayText(subtitle || getVal(person.subtitle, person.id, 'subtitle') || '');
    const rawDesc = bioText || (typeof person.text === 'object' ? getVal(person.text) : (person.text || ''));
    const desc = typeof rawDesc === 'string' ? cleanDisplayText(rawDesc) : '';
    const footer = uiText.downloadAppFooter;
    
    const lines: string[] = [personName];
    if (profession) lines.push(profession);
    if (desc) lines.push(desc.slice(0, 300) + '...');
    lines.push('');
    lines.push(footer);
    
    const shareText = lines.join('\n');
    if (navigator.share) {
      navigator.share({ title: `Novafact - ${personName}`, text: shareText }).catch(() => {});
    } else {
      navigator.clipboard.writeText(shareText);
      onShowToast(uiText.copied);
    }
  };

  const activeMind = effectivePersonId
    ? (personalities.find(p => p.id === effectivePersonId) || customFacts.find(f => f.id === effectivePersonId) || null)
    : null;
  const { 
    isAtTop: isDetailAtTop,
    isVisible: isDetailVisible,
  } = useScrollHeader({ resetTrigger: activeMind?.id || 'none' });
  const { 
    isAtTop: isListAtTop,
    isVisible: isListVisible,
    headerContentClasses: listContentClasses 
  } = useScrollHeader({ resetTrigger: activeMind ? 'personality_detail' : 'personality_list' });

  // Restore cached translation from localStorage
  useEffect(() => {
    if (activeMind && language !== 'bn' && language !== 'en') {
      const cacheKey = `${activeMind.id}_${language}`;
      if (!translatedMap[cacheKey]) {
        try {
          const cached = localStorage.getItem(`novafact_pers_v${GLOSSARY_VERSION}_${cacheKey}`);
          if (cached) {
            setTranslatedMap(prev => ({ ...prev, [cacheKey]: JSON.parse(cached) }));
          }
        } catch {}
      }
    }
  }, [activeMind, language, translatedMap]);

  if (activeMind) {
    const name = getVal(activeMind.title, activeMind.id, 'title');
    const subtitle = getVal(activeMind.subtitle, activeMind.id, 'subtitle');
    const design = getPersonalityDesign(activeMind.id, activeMind.title?.en, activeMind.title?.bn);
    const detail = getPersonalityDetail(activeMind.id, activeMind.text as any, activeMind.title as any, activeMind.personalityDetail);
    const cacheKey = `${activeMind.id}_${language}`;
    const activeTranslations = translatedMap[cacheKey];
    const hasTranslation = !!activeTranslations;

    const handleTranslatePersonality = async () => {
      if (hasTranslation) {
        setShowTranslated(!showTranslated);
        return;
      }
      setIsTranslating(true);
      try {
        const traitsSrc = (detail.personalityTraits as any)?.[language] || (detail.personalityTraits as any)?.en || (detail.personalityTraits as any)?.bn || '';
        const workSrc = (detail.mainWork as any)?.[language] || (detail.mainWork as any)?.en || (detail.mainWork as any)?.bn || '';
        const legacySrc = (detail.legacy as any)?.[language] || (detail.legacy as any)?.en || (detail.legacy as any)?.bn || '';
        const challengesSrc = (detail.challengesAndCriticisms as any)?.[language] || (detail.challengesAndCriticisms as any)?.en || (detail.challengesAndCriticisms as any)?.bn || '';

        const whyImpSrc = (detail.deepProfile?.whyImportant as any)?.[language] || (detail.deepProfile?.whyImportant as any)?.en || (detail.deepProfile?.whyImportant as any)?.bn || '';
        const worldviewSrc = (detail.deepProfile?.worldview as any)?.[language] || (detail.deepProfile?.worldview as any)?.en || (detail.deepProfile?.worldview as any)?.bn || '';
        const impactSrc = (detail.deepProfile?.societalImpact as any)?.[language] || (detail.deepProfile?.societalImpact as any)?.en || (detail.deepProfile?.societalImpact as any)?.bn || '';
        const relevanceSrc = (detail.deepProfile?.relevanceToday as any)?.[language] || (detail.deepProfile?.relevanceToday as any)?.en || (detail.deepProfile?.relevanceToday as any)?.bn || '';

        const [trTraits, trWork, trLegacy, trChallenges, trWhyImp, trWorldview, trImpact, trRelevance] = await Promise.all([
          traitsSrc ? translateText(traitsSrc, language) : Promise.resolve(''),
          workSrc ? translateText(workSrc, language) : Promise.resolve(''),
          legacySrc ? translateText(legacySrc, language) : Promise.resolve(''),
          challengesSrc ? translateText(challengesSrc, language) : Promise.resolve(''),
          whyImpSrc ? translateText(whyImpSrc, language) : Promise.resolve(''),
          worldviewSrc ? translateText(worldviewSrc, language) : Promise.resolve(''),
          impactSrc ? translateText(impactSrc, language) : Promise.resolve(''),
          relevanceSrc ? translateText(relevanceSrc, language) : Promise.resolve(''),
        ]);

        const trObj = {
          traits: trTraits,
          work: trWork,
          legacy: trLegacy,
          challenges: trChallenges,
          whyImportant: trWhyImp,
          worldview: trWorldview,
          societalImpact: trImpact,
          relevanceToday: trRelevance,
        };

        setTranslatedMap(prev => ({
          ...prev,
          [cacheKey]: trObj
        }));
        try {
          localStorage.setItem(`novafact_pers_v${GLOSSARY_VERSION}_${cacheKey}`, JSON.stringify(trObj));
        } catch {}
        setShowTranslated(true);
      } catch (err) {
        console.error("Failed to translate personality:", err);
      } finally {
        setIsTranslating(false);
      }
    };

    const getDetailVal = (fieldObj: any, transKey?: string, mlField?: keyof MultilingualBiodata | 'personalityTraits' | 'mainWork' | 'challengesAndCriticisms' | 'legacy') => {
      if (activeMind?.id && mlField && MULTILINGUAL_PERSONALITIES[activeMind.id]) {
        const ml = MULTILINGUAL_PERSONALITIES[activeMind.id];
        if (mlField in ml.biodata) {
          const val = ml.biodata[mlField as keyof MultilingualBiodata][language];
          if (val) return val;
        }
        if (mlField in ml) {
          const val = (ml as any)[mlField]?.[language];
          if (val) return val;
        }
      }
      if (hasTranslation && showTranslated && transKey && activeTranslations[transKey]) {
        return activeTranslations[transKey];
      }
      if (!fieldObj) return '';
      if (typeof fieldObj === 'string') return fieldObj;
      if (fieldObj[language]) return fieldObj[language];
      return fieldObj.en || fieldObj.bn || Object.values(fieldObj).find((v: any) => typeof v === 'string' && v.trim()) || '';
    };

    const professionRaw = getDetailVal(detail.biodata?.profession, undefined, 'profession');
    const workRaw = getDetailVal(detail.mainWork, 'work', 'mainWork');
    const deepProfile = getPersonalityDeepProfile(
      activeMind.id,
      professionRaw || subtitle,
      workRaw,
      detail.deepProfile
    );
    const deepLabels = DEEP_PERSONALITY_LABELS[language] || DEEP_PERSONALITY_LABELS.en;
    const archetype = deepProfile.archetype || 'general';

    // Strict language getters for Deep Profile fields:
    // Never leak English fallback when viewing in non-English languages.
    const getStrictDeepText = (fieldObj?: Partial<Record<Language, string>>, transKey?: string): string => {
      if (hasTranslation && showTranslated && transKey && activeTranslations?.[transKey]) {
        return activeTranslations[transKey];
      }
      if (!fieldObj) return '';
      return fieldObj[language]?.trim() || '';
    };

    const getStrictDeepList = (fieldObj?: Partial<Record<Language, string[]>>): string[] => {
      if (!fieldObj) return [];
      const arr = fieldObj[language];
      return Array.isArray(arr) ? arr.filter(item => typeof item === 'string' && item.trim().length > 0) : [];
    };

    const openingHookText = getStrictDeepText(deepProfile.openingHook, 'openingHook');
    const whyImportantText = getStrictDeepText(deepProfile.whyImportant, 'whyImportant');
    const lifeStoryText = getStrictDeepText(deepProfile.lifeStory, 'lifeStory');
    const worldviewText = getStrictDeepText(deepProfile.worldview, 'worldview');
    const signatureWorksList = getStrictDeepList(deepProfile.signatureWorks);
    const coreIdeasList = getStrictDeepList(deepProfile.coreIdeas);
    const societalImpactText = getStrictDeepText(deepProfile.societalImpact, 'societalImpact');
    const relevanceTodayText = getStrictDeepText(deepProfile.relevanceToday, 'relevanceToday');
    const controversyText = getStrictDeepText(deepProfile.controversySummary, 'controversySummary');
    const lessonsLearnedList = getStrictDeepList(deepProfile.lessonsLearned);
    const historicalNuanceText = getStrictDeepText(deepProfile.historicalNuance, 'historicalNuance');
    const relatedPeopleList = getStrictDeepList(deepProfile.relatedPeople);
    const relatedBooksList = getStrictDeepList(deepProfile.relatedBooks);
    const relatedTopicsList = getStrictDeepList(deepProfile.relatedTopics);
    const sourcesList = Array.isArray(deepProfile.sources)
      ? deepProfile.sources.filter(src => src && typeof src.title === 'string' && src.title.trim().length > 0)
      : [];
    const timelineEvents = (deepProfile.timeline || [])
      .map(item => ({
        year: item.year,
        text: item.event?.[language]?.trim() || ''
      }))
      .filter(item => item.year && item.text);

    const rawMindText = typeof activeMind.text === 'string'
      ? activeMind.text
      : (activeMind.text?.[language] || activeMind.text?.bn || activeMind.text?.en || '');

    const achievementsList: string[] =
      (activeMind?.id && MULTILINGUAL_PERSONALITIES[activeMind.id]?.achievements?.[language]) ||
      detail.achievements?.[language] ||
      (isBn ? (detail.achievements?.bn || detail.achievements?.en) : (detail.achievements?.en || detail.achievements?.bn)) ||
      [];

    const articleMarkdown = buildPersonalityArticleMarkdown({
      language,
      archetype,
      cleanEditorial: true,
      customEssayMarkdown: rawMindText,
      traitsTitle: text.traitsTitle,
      workTitle: text.workTitle,
      achievementsTitle: text.achievementsTitle,
      challengesTitle: text.challengesTitle,
      legacyTitle: text.legacyTitle,
      openingHookText,
      whyImportantText,
      lifeStoryText,
      traitsText: getDetailVal(detail.personalityTraits, 'traits', 'personalityTraits'),
      worldviewText,
      workText: getDetailVal(detail.mainWork, 'work', 'mainWork'),
      signatureWorksList,
      coreIdeasList,
      achievementsList,
      timelineEvents,
      societalImpactText,
      relevanceTodayText,
      controversyText,
      challengesText: getDetailVal(detail.challengesAndCriticisms, 'challenges', 'challengesAndCriticisms'),
      historicalNuanceText,
      lessonsLearnedList,
      legacyText: getDetailVal(detail.legacy, 'legacy', 'legacy')
    });

    const findMatchedPersonality = (personLabel: string): Fact | undefined => {
      const cleanLabel = personLabel.replace(/\(.*?\)/g, '').trim().normalize('NFC').toLowerCase();
      if (!cleanLabel) return undefined;

      return personalities.find(p => {
        if (p.id === activeMind.id) return false;

        const candidateTitles: string[] = [];
        if (typeof p.title === 'string') {
          candidateTitles.push(p.title);
        } else if (p.title && typeof p.title === 'object') {
          Object.values(p.title).forEach(t => {
            if (typeof t === 'string' && t.trim()) candidateTitles.push(t);
          });
        }
        const mlTitles = MULTILINGUAL_PERSONALITIES[p.id]?.title;
        if (mlTitles) {
          Object.values(mlTitles).forEach(t => {
            if (typeof t === 'string' && t.trim()) candidateTitles.push(t);
          });
        }

        const matchedByTitle = candidateTitles.some(rawTitle => {
          const normTitle = rawTitle.normalize('NFC').toLowerCase().trim();
          if (!normTitle) return false;
          if (cleanLabel.includes(normTitle) || normTitle.includes(cleanLabel)) return true;
          return matchesSearchWithAliases(normTitle, cleanLabel, language);
        });
        if (matchedByTitle) return true;

        if (p.id === 'pers-tagore' && /(tagore|রবীন্দ্রনাথ|ঠাকুর|тагор|泰戈尔|طاغور|タゴール|타고르)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-kazi-nazrul' && /(nazrul|নজরুল|назрул|纳兹鲁尔|نذر الإسلام|ナズルル|나즈룰)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-einstein' && /(einstein|আইনস্টাইন|эйнштейн|爱因斯坦|أينشتاين|アインシュタイン|아인슈타인)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-apjadbul' && /(kalam|কালাম|калам|卡拉姆|كلام|カラム|칼람)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-begum-rokeya' && /(rokeya|roquiah|রোকেয়া|রোকেয়া)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-vidyasagar' && /(vidyasagar|বিদ্যাসাগর)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-jc-bose' && /(jagadish|জগদীশচন্দ্র)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-lalon' && /(lalon|লালন)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-sn-bose' && /(satyendra|সত্যেন্দ্রনাথ)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-satyajit-ray' && /(satyajit|সত্যজিৎ)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-ibn-sina' && /(ibn sina|avicenna|ইবনে সিনা|ابن سينا|アヴィセンナ|이븐 시나)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-galileo' && /(galileo|galilée|galileu|গ্যালিলিও|ガリレオ|갈릴레오)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-newton' && /(newton|নিউটন|ньютон|牛顿|نيوتن|ニュートン|뉴턴)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-darwin' && /(darwin|ডারউইন|дарвин|达尔文|داروين|ダーウィン|다윈)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-marie-curie' && /(curie|কুরি|кюри|居里|كوري|キュリー|퀴리)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-nikola-tesla' && /(tesla|টেসলা|тесла|特斯拉|تسلا|テスラ|테슬라)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-socrates' && /(socrates|সক্রেটিস|сократ|苏格拉底|سقراط|ソクラテス|소크라테스)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-plato' && /(plato|প্লেটো|платон|柏拉图|أفلاطون|プラトン|플라톤)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-aristotle' && /(aristotle|অ্যারিস্টটল|аристотель|亚里士多德|أرسطو|アリストテレス|아리스토텔레스)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-confucius' && /(confucius|কনফুসিয়াস|конфуций|孔子|كونفوشيوس|공자)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-ibn-khaldun' && /(khaldun|ইবনে খালদুন|хальдун|赫勒敦|خلدون|ハルドゥーン|할둔)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-rumi' && /(rumi|rûmî|রুমি|руми|鲁米|الرومي|ルーミー|루미)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-shakespeare' && /(shakespeare|শেকসপিয়র|шекспир|莎士比亚|شكسبير|シェイクスピア|셰익스피어)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-ashoka' && /(ashoka|অশোক|अशोक|ашока|阿育王|أشوكا|アショーカ|아소카)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-alexander' && /(alexander|আলেকজান্ডার|सिकंदर|александр|亚历山大|الإسكندر|アレクサンドロス|알렉산드로스)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-julius-caesar' && /(julius caesar|caesar|সিজার|सीज़र|цезарь|凯撒|قيصر|カエサル|카이사르)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-genghis-khan' && /(genghis|chinggis|চেঙ্গিস|चंगेज़|чингисхан|成吉思汗|جنكيز|チンギス|칭기즈)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-lincoln' && /(lincoln|লিংকন|लिंकन|линкольн|林肯|لينكولن|リンカーン|링컨)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-gandhi' && /(gandhi|গান্ধী|गांधी|ганди|甘地|غاندي|ガンディー|간디)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-mandela' && /(mandela|ম্যান্ডেলা|मंडेला|мандела|曼德拉|مانديلا|マンデラ|만델라)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-mother-teresa' && /(mother teresa|teresa|তেরেসা|टेरेसा|тереза|特蕾莎|تيريزا|テレサ|테레사)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-da-vinci' && /(da vinci|davinci|দা ভিঞ্চি|दा विंची|да винчи|达芬奇|دا فينشي|ダ・ヴィンチ|다빈치)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-muhammad' && /(muhammad|mohammed|মুহাম্মদ|মুহাম্মাদ|मुहम्मद|мухаммед|穆罕默德|محمد|ムハンマド|무함마드)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-moses' && !/(mansa|মানসা|मंसा|манса|曼萨|مانسا|マンサ|만사)/i.test(cleanLabel) && /(moses|musa|মুসা|मूसा|моисей|摩西|موسى|モーセ|모세)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-jesus' && /(jesus|christ|isa|যীশু|যিশু|ঈসা|यीशु|ईसा|иисус|耶稣|يسوع|عيسى|イエス|예수)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-buddha' && /(buddha|siddhartha|gautama|বুদ্ধ|সিদ্ধার্থ|बुद्ध|будда|佛陀|بوذا|ブッダ|붓다)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-elon-musk' && /(elon musk|musk|ইলন মাস্ক|মাস্ক|मस्क|маск|马斯克|ماسك|マスク|머스크)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-bill-gates' && /(bill gates|gates|বিল গেটস|গেটস|गेट्स|гейтс|盖茨|غيتس|ゲイツ|게이츠)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-jeff-bezos' && /(jeff bezos|bezos|জেফ বেজোস|বেজোস|बेजोस|безос|贝索斯|بيزوس|ベゾス|베이조스)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-tim-berners-lee' && /(berners-lee|berners lee|বার্নার্স|बर्नर्स|бернерс|伯纳斯|بيرنرز|バーナーズ|버너스리)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-mansa-musa' && /(mansa musa|মানসা মুসা|मंसा मूसा|манса муса|曼萨|مانسا موسى|マンサ|만사)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-rockefeller' && /(rockefeller|রকফেলার|रॉकफेलर|рокфеллер|洛克菲勒|روكفلر|ロックフェラー|록펠러)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-carnegie' && /(carnegie|কার্নেগি|कार्नेगी|карнеги|卡内基|كارنيغي|カーネギー|카네기)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-laozi' && /(laozi|lao tzu|লাওৎসে|लाओत्से|лао-цзы|老子|لاوتسي|老子|노자)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-sun-tzu' && /(sun tzu|sunzi|সান জু|सुन त्ज़ु|сунь-цзы|孙子|سون تزو|孫子|손자)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-zoroaster' && /(zoroaster|zarathustra|জরথুস্ত্র|ज़रथुष्ट्र|заратуштра|琐罗亚斯德|زرادشت|ゾロアスター|조로아스터)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-chanakya' && /(chanakya|kautilya|চাণক্য|चाणक्य|чанакья|考底利耶|تشاناكيا|チャーナキヤ|차나키야)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-abraham' && /(abraham|ibrahim|ইব্রাহিম|इब्राहीम|अब्राहम|авраам|ибрахим|亚伯拉罕|إبراهيم|アブラハム|아브라함)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-noah' && /(noah|nuh|নূহ|নোয়া|नूह|ной|нух|诺亚|نوح|ノア|노아)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-david' && /(david|dawud|দাউদ|ডেভিড|दाऊद|давид|大卫|داود|ダビデ|다윗)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-solomon' && /(solomon|sulaiman|সুলাইমান|সলোমন|सुलैमान|соломон|所罗门|سليمان|ソロモン|솔로몬)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-hammurabi' && /(hammurabi|হাম্মুরাবি|हम्मुराबी|хаммурапи|汉谟拉比|حمورابي|ハンムラビ|함무라비)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-cyrus' && /(cyrus|সাইরাস|साइरस|кир|居鲁士|كورش|キュロス|키루스)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-qin-shi-huang' && /(qin shi huang|চিন শি|चिन शी|цинь шихуанди|秦始皇|تشين شي|始皇帝|진시황)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-augustus' && /(augustus|অগাস্টাস|ऑगस्टस|август|奥古斯都|أغسطس|アウグストゥス|아우구스투스)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-umar' && /(umar|omar|উমর|उमर|умар|欧麦尔|عمر|ウマル|우마르)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-charlemagne' && /(charlemagne|carlomagno|শার্লামেন|शारलेमेन|карл великий|查理曼|شارلمان|カール大帝|샤를마뉴)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-saladin' && /(saladin|সালাহউদ্দিন|सलाउद्दीन|саладин|萨拉丁|صلاح الدين|サラディン|살라딘)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-akbar' && /(akbar|আকবর|अकबर|акбар|阿克巴|أكبر|アクバル|악바르)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-suleiman' && /(suleiman|süleyman|soliman|সুলেমান|सुलेमान|сулейман|苏莱曼|سليمان القانوني|スレイマン|쉴레이만)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-napoleon' && /(napoleon|napoleón|নেপোলিয়ন|नेपोलियन|наполеон|拿破仑|نابليون|ナポレオン|나폴레옹)/i.test(cleanLabel)) return true;

        return false;
      });
    };

    const isDetailMenuOpen = activeMenuId === 'detail_' + activeMind.id;
    const showDetailMenuControl = isDetailAtTop || isDetailVisible || isDetailMenuOpen;

    return (
      <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 animate-fade-in">
        {/* Sticky Top Header: Solid bar at top, compact floating 3-dot control on upward scroll */}
        <div
          className={`sticky top-0 z-30 transition-all duration-300 ease-in-out -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-3.5 mb-6 flex items-center justify-end ${
            isDetailAtTop
              ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-xs border-b border-slate-200/80 dark:border-slate-800 translate-y-0 opacity-100'
              : showDetailMenuControl
              ? 'bg-transparent border-transparent shadow-none translate-y-0 opacity-100 pointer-events-none'
              : 'bg-transparent border-transparent shadow-none -translate-y-full opacity-0 pointer-events-none'
          }`}
        >
          <div className="relative pointer-events-auto">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveMenuId(isDetailMenuOpen ? null : 'detail_' + activeMind.id);
              }}
              className={`p-2 rounded-full transition-colors cursor-pointer ${
                isDetailAtTop
                  ? 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                  : 'bg-white/90 dark:bg-slate-800/90 backdrop-blur-md text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200/80 dark:border-slate-700/80 shadow-md'
              }`}
              aria-label={(UI_TEXT[language] || UI_TEXT.en).optionsMenu}
              title={(UI_TEXT[language] || UI_TEXT.en).optionsMenu}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 12a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0-14a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>

            {isDetailMenuOpen && (
              <div 
                onClick={(e) => e.stopPropagation()}
                className="absolute end-0 top-full mt-1.5 w-36 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-1 z-50 animate-fade-in text-[11px] font-medium"
              >
                {/* Toggle Read */}
                <button
                  type="button"
                  onClick={() => {
                    onToggleRead(activeMind.id);
                    setActiveMenuId(null);
                  }}
                  className="w-full px-2.5 py-1.5 text-start flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <svg className={`w-3.5 h-3.5 shrink-0 ${readItemIds?.includes(activeMind.id) ? 'text-emerald-500' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="truncate">
                    {readItemIds?.includes(activeMind.id) 
                      ? (UI_TEXT[language] || UI_TEXT.en).markUnread
                      : (UI_TEXT[language] || UI_TEXT.en).markAsRead
                    }
                  </span>
                </button>

                {/* Toggle Favorite */}
                <button
                  type="button"
                  onClick={() => {
                    onToggleFavorite(activeMind);
                    setActiveMenuId(null);
                  }}
                  className="w-full px-2.5 py-1.5 text-start flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <span className={`text-xs shrink-0 leading-none ${favorites.some(f => f.id === activeMind.id) ? 'text-amber-500' : 'text-slate-400'}`}>
                    {favorites.some(f => f.id === activeMind.id) ? '★' : '☆'}
                  </span>
                  <span className="truncate">
                    {favorites.some(f => f.id === activeMind.id) 
                      ? (UI_TEXT[language] || UI_TEXT.en).removeFav
                      : (UI_TEXT[language] || UI_TEXT.en).addToFav
                    }
                  </span>
                </button>

                {/* Share */}
                <button
                  type="button"
                  onClick={() => {
                    handleSharePersonality(activeMind, name, subtitle, articleMarkdown);
                    setActiveMenuId(null);
                  }}
                  className="w-full px-2.5 py-1.5 text-start flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                  </svg>
                  <span className="truncate">{(UI_TEXT[language] || UI_TEXT.en).share}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-700 space-y-0">
          {/* Top Banner Header */}
          <div className={`p-6 sm:p-8 w-full bg-gradient-to-r ${design.bg} text-white relative flex flex-col sm:flex-row items-center gap-6 text-center sm:text-start`}>
            <div className="w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center shrink-0">
              {design.svg}
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{name}</h1>
              <p className="text-sm sm:text-base font-medium text-amber-100/90 mt-1">{subtitle}</p>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            {/* Action Buttons: Biodata & AI Translation */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setShowBiodata(!showBiodata)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-700/70 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-600 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer"
              >
                <svg className="w-4 h-4 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>{text.biodata}</span>
                <svg className={`w-4 h-4 text-slate-500 dark:text-slate-400 transition-transform duration-200 ${showBiodata ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {language !== 'bn' && language !== 'en' && (
                <button
                  onClick={handleTranslatePersonality}
                  disabled={isTranslating}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 hover:bg-blue-500/20 dark:bg-blue-500/20 dark:hover:bg-blue-500/30 text-blue-900 dark:text-blue-200 border border-blue-500/30 rounded-xl text-xs sm:text-sm font-semibold transition-all shadow-sm active:scale-95 cursor-pointer disabled:opacity-50"
                >
                  <svg className="w-4 h-4 text-blue-700 dark:text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                  </svg>
                  <span>
                    {isTranslating
                      ? text.translatingBtn
                      : hasTranslation && showTranslated
                      ? text.showOriginal
                      : text.translateBtn}
                  </span>
                </button>
              )}
            </div>

            {showBiodata && (
              <div className="bg-slate-50/90 dark:bg-slate-900/60 rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-slate-700/80 animate-fade-in">
                <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-200/80 dark:border-slate-700/60">
                  <h3 className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">
                    {text.quickBiodata}
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60">
                    <span className="block text-[11px] font-medium text-slate-400 dark:text-slate-500 mb-1">
                      {text.lifespan}
                    </span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {getDetailVal(detail.biodata?.lifespan, undefined, 'lifespan')}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60">
                    <span className="block text-[11px] font-medium text-slate-400 dark:text-slate-500 mb-1">
                      {text.profession}
                    </span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {getDetailVal(detail.biodata?.profession, undefined, 'profession')}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60">
                    <span className="block text-[11px] font-medium text-slate-400 dark:text-slate-500 mb-1">
                      {text.country}
                    </span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {getDetailVal(detail.biodata?.nationality, undefined, 'nationality')}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60">
                    <span className="block text-[11px] font-medium text-slate-400 dark:text-slate-500 mb-1">
                      {text.mainWork}
                    </span>
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {getDetailVal(detail.biodata?.keyContribution, undefined, 'keyContribution')}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Living-person verification date notice */}
            {deepProfile.isLiving && deepProfile.asOfDate && (
              <div className="px-4 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2">
                <svg className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>
                  {deepLabels.livingAsOfPrefix} <strong className="font-semibold">{deepProfile.asOfDate}</strong>
                </span>
              </div>
            )}

            {/* Story-First Flowing Essay Body with Topic Headings (## ...) */}
            <div className="pt-2">
              <MarkdownRenderer text={articleMarkdown} cleanEditorial />
            </div>

            {/* Footer: Clickable Related Personalities, Related Books & Related Topics */}
            {(relatedPeopleList.length > 0 || relatedBooksList.length > 0 || relatedTopicsList.length > 0) && (
              <div className="pt-8 mt-8 border-t border-slate-200 dark:border-slate-700/80 space-y-4">
                <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  <span>{deepLabels.connectionsHeading}</span>
                </h3>

                <div className={`grid grid-cols-1 gap-4 ${
                  [relatedPeopleList.length > 0, relatedBooksList.length > 0, relatedTopicsList.length > 0].filter(Boolean).length >= 3
                    ? 'sm:grid-cols-2 lg:grid-cols-3'
                    : 'sm:grid-cols-2'
                }`}>
                  {relatedPeopleList.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                        {deepLabels.relatedPeopleTitle}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {relatedPeopleList.map((personName, idx) => {
                          const matchedPerson = findMatchedPersonality(personName);
                          if (matchedPerson) {
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => handleOpenMind(matchedPerson)}
                                className="px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-900 dark:text-amber-300 border border-amber-500/30 text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                                title={(UI_TEXT[language] || UI_TEXT.en).clickToView}
                              >
                                <span>{personName}</span>
                                <span className="text-[10px] inline-block rtl:-scale-x-100">↗</span>
                              </button>
                            );
                          }
                          return (
                            <span
                              key={idx}
                              className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium"
                            >
                              {personName}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {relatedBooksList.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                        {deepLabels.relatedBooksTitle}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {relatedBooksList.map((bookName, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium"
                          >
                            {bookName}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {relatedTopicsList.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700/70">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                        {deepLabels.relatedTopicsTitle}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {relatedTopicsList.map((topicName, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium"
                          >
                            {topicName}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Visible Sources (সূত্র) Section for Readers */}
            {sourcesList.length > 0 && (
              <div className="pt-6 mt-6 border-t border-slate-200 dark:border-slate-700/80 space-y-3">
                <h3 className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  <svg className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{deepLabels.sourcesTitle}</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {deepLabels.editorialVerificationHint}
                </p>
                <ul className="space-y-2.5">
                  {sourcesList.map((src, idx) => {
                    const safeUrl = src.url && /^https?:\/\/\S+\.\S+/i.test(src.url.trim()) ? src.url.trim() : '';
                    const localizedNote = src.note?.[language]?.trim() || src.note?.en?.trim() || src.note?.bn?.trim() || '';
                    return (
                      <li
                        key={idx}
                        className="p-3 rounded-xl bg-slate-50/80 dark:bg-slate-900/50 border border-slate-200/70 dark:border-slate-700/60 text-xs sm:text-sm"
                      >
                        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                          {safeUrl ? (
                            <a
                              href={safeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold text-blue-700 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                            >
                              <span>{src.title}</span>
                              <span className="text-[11px] inline-block rtl:-scale-x-100" aria-hidden="true">↗</span>
                            </a>
                          ) : (
                            <span className="font-semibold text-slate-800 dark:text-slate-100">
                              {src.title}
                            </span>
                          )}
                          {src.authorOrOrg && (
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                              — {src.authorOrOrg}
                            </span>
                          )}
                          {src.year && (
                            <span className="text-xs text-slate-400 dark:text-slate-500">
                              ({src.year})
                            </span>
                          )}
                        </div>
                        {localizedNote && (
                          <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                            {localizedNote}
                          </p>
                        )}
                        {src.verifiedDate && (
                          <span className="inline-block text-[11px] text-slate-400 dark:text-slate-500 mt-1">
                            {deepLabels.verifiedOnLabel}: {src.verifiedDate}
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  const showCompactSearch = !isListAtTop && (isListVisible || isInputFocused);
  const stickyListHeaderClass = isListAtTop
    ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md shadow-xs border-b border-slate-200/80 dark:border-slate-800 translate-y-0 opacity-100'
    : showCompactSearch
    ? 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-xs border-b border-slate-200/70 dark:border-slate-800/80 translate-y-0 opacity-100'
    : 'bg-transparent border-transparent shadow-none -translate-y-full opacity-0 pointer-events-none';

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 animate-fade-in pb-20 sm:pb-28">
      {/* Sticky Top Header: Full at top, compact search reveals on upward scroll */}
      <div className={`sticky top-0 z-30 transition-all duration-300 ease-in-out ${stickyListHeaderClass} -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-3.5 mb-8 flex flex-col md:flex-row md:items-center ${isListAtTop ? 'justify-between gap-4' : 'justify-end'}`}>
        {isListAtTop && (
          <div className="flex items-center gap-4">
            <div className={listContentClasses}>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
                {text.heading}
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {text.subheading}
              </p>
            </div>
          </div>
        )}

        <div className={`relative w-full ${isListAtTop ? 'sm:w-64 md:w-64' : 'sm:w-72'}`}>
          <input
            type="text"
            placeholder={text.searchPlaceholder}
            value={searchQuery}
            onFocus={() => setIsInputFocused(true)}
            onBlur={() => setIsInputFocused(false)}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full ps-10 pe-9 py-2.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-amber-500 dark:text-white outline-none transition-shadow shadow-sm"
          />
          <svg className="w-5 h-5 text-slate-400 absolute start-3 top-3 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          {searchQuery && (
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                setSearchQuery('');
                setIsInputFocused(false);
              }}
              className="absolute end-2.5 top-2.5 p-0.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
              aria-label="Clear search"
              title="Clear search"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 sm:gap-6">
        {filtered.map((person) => {
          const name = getVal(person.title, person.id, 'title');
          const subtitle = getVal(person.subtitle, person.id, 'subtitle');
          const design = getPersonalityDesign(person.id, person.title?.en, person.title?.bn);
          const isRead = readItemIds?.includes(person.id);
          const isFav = favorites?.some(f => f.id === person.id);
          
          return (
            <div
              key={person.id}
              className="group relative flex flex-col text-start"
            >
              {/* Full portrait/editorial cover card */}
              <div 
                onClick={() => handleOpenMind(person)}
                className={`w-full aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br ${design.bg} shadow-lg border border-white/10 group-hover:border-amber-500 group-hover:shadow-2xl group-hover:-translate-y-1.5 transition-all duration-300 relative flex flex-col items-center justify-center p-4 text-white cursor-pointer select-none`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-black/30"></div>
                
                {/* Mark on cover when marked as read */}
                {isRead && (
                  <div className="absolute top-2.5 end-2.5 z-20 flex items-center gap-1 bg-emerald-600/95 text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full shadow-md border border-emerald-300/40 backdrop-blur-xs">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{(UI_TEXT[language] || UI_TEXT.en).readBadge}</span>
                  </div>
                )}

                {/* Mark when in favorites */}
                {isFav && (
                  <div className="absolute top-2.5 start-3 z-20 flex items-center justify-center w-5 h-5 rounded-full bg-amber-500/90 text-white text-[11px] font-bold shadow-md">
                    ★
                  </div>
                )}

                {/* Central Symbolic SVG Graphic */}
                <div className="relative z-10 flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300">
                  {design.svg}
                </div>
                
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              {/* Title & Subtitle + 3-dot Menu sitting cleanly BELOW the card */}
              <div className="mt-2 flex items-start justify-between gap-1 w-full px-0.5">
                <div 
                  onClick={() => handleOpenMind(person)}
                  className="flex-1 min-w-0 cursor-pointer"
                >
                  <h3 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-1 leading-snug">
                    {name}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 line-clamp-1">
                    {subtitle}
                  </p>
                </div>

                {/* 3-dot Menu Container */}
                <div className="relative shrink-0">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveMenuId(activeMenuId === person.id ? null : person.id);
                    }}
                    className="p-1 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors cursor-pointer"
                    aria-label={(UI_TEXT[language] || UI_TEXT.en).optionsMenu}
                    title={(UI_TEXT[language] || UI_TEXT.en).optionsMenu}
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 12a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0-14a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </button>

                  {activeMenuId === person.id && (
                    <div 
                      onClick={(e) => e.stopPropagation()}
                      className="absolute end-0 bottom-full mb-1.5 w-36 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-1 z-50 animate-fade-in text-[11px] font-medium"
                    >
                      {/* Toggle Read */}
                      <button
                        type="button"
                        onClick={() => {
                          onToggleRead(person.id);
                          setActiveMenuId(null);
                        }}
                        className="w-full px-2.5 py-1.5 text-start flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                      >
                        <svg className={`w-3.5 h-3.5 shrink-0 ${isRead ? 'text-emerald-500' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="truncate">
                          {isRead 
                            ? (UI_TEXT[language] || UI_TEXT.en).markUnread
                            : (UI_TEXT[language] || UI_TEXT.en).markAsRead
                          }
                        </span>
                      </button>

                      {/* Toggle Favorite */}
                      <button
                        type="button"
                        onClick={() => {
                          onToggleFavorite(person);
                          setActiveMenuId(null);
                        }}
                        className="w-full px-2.5 py-1.5 text-start flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                      >
                        <span className={`text-xs shrink-0 leading-none ${isFav ? 'text-amber-500' : 'text-slate-400'}`}>
                          {isFav ? '★' : '☆'}
                        </span>
                        <span className="truncate">
                          {isFav 
                            ? (UI_TEXT[language] || UI_TEXT.en).removeFav
                            : (UI_TEXT[language] || UI_TEXT.en).addToFav
                          }
                        </span>
                      </button>

                      {/* Share */}
                      <button
                        type="button"
                        onClick={() => {
                          handleSharePersonality(person, name, subtitle);
                          setActiveMenuId(null);
                        }}
                        className="w-full px-2.5 py-1.5 text-start flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                        <span className="truncate">{(UI_TEXT[language] || UI_TEXT.en).share}</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {isLoading && filtered.length === 0 && (
        <div className="flex justify-center items-center py-16">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-amber-500"></div>
        </div>
      )}
      
      {!isLoading && filtered.length === 0 && (
        <div className="text-center py-12 text-slate-500 dark:text-slate-400">
          {text.notFound}
        </div>
      )}
    </div>
  );
};

