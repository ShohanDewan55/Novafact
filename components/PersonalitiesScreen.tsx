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

interface Props {
  onBack: () => void;
  customFacts: Fact[];
  isLoading?: boolean;
  onSignInClick?: () => void;
  selectedPersonalityId?: string | null;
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
    badge: 'মহৎ ব্যক্তিত্ব',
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
    heading: 'মহৎ ব্যক্তিত্ব',
    subheading: 'ইতিহাসের মহান মানুষদের জীবনী ও অবদান',
    searchPlaceholder: 'ব্যক্তিদের অনুসন্ধান করুন',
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
    searchPlaceholder: 'हस्तियों को खोजें...',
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
    searchPlaceholder: 'بحث عن الشخصيات...',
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
    subheading: '歴史的偉人の伝记と功績',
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

  if (text.includes('bangabandhu') || text.includes('বঙ্গবন্ধু') || text.includes('mujib') || text.includes('মুজিব')) {
    return {
      bg: 'from-emerald-800 via-green-900 to-red-950',
      label: 'জাতির জনক',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-emerald-200 drop-shadow-lg" viewBox="0 0 64 64" fill="none">
          {/* Red Sun in background */}
          <circle cx="32" cy="24" r="14" fill="#EF4444" fillOpacity="0.75" />
          {/* Jatiya Smriti Soudho (7 Overlapping Triangles) - Iconic National Smriti Soudho */}
          <polygon points="32,6 29,48 35,48" fill="currentColor" fillOpacity="0.9" stroke="currentColor" strokeWidth="1" />
          <polygon points="32,12 25,48 39,48" fill="currentColor" fillOpacity="0.7" stroke="currentColor" strokeWidth="1" />
          <polygon points="32,18 21,48 43,48" fill="currentColor" fillOpacity="0.5" stroke="currentColor" strokeWidth="1" />
          <polygon points="32,24 17,48 47,48" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1" />
          <polygon points="32,30 13,48 51,48" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1" />
          <polygon points="32,36 9,48 55,48" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1" />
          {/* Base structure */}
          <rect x="8" y="48" width="48" height="4" rx="1" fill="currentColor" fillOpacity="0.8" />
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
  onBack, 
  customFacts, 
  isLoading,
  onSignInClick,
  selectedPersonalityId,
}) => {
  const { language, favorites, onToggleFavorite, readItemIds, onToggleRead, setIsSearching, onShowToast } = useContext(AppContext);
  const { user } = useContext(AuthContext);
  const isBn = language === 'bn';
  const text = PERSONALITY_TEXT[language] || PERSONALITY_TEXT.en;
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [selectedMind, setSelectedMind] = useState<Fact | null>(null);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [showBiodata, setShowBiodata] = useState(false);
  const [translatedMap, setTranslatedMap] = useState<Record<string, Record<string, string>>>({});
  const [isTranslating, setIsTranslating] = useState(false);
  const [showTranslated, setShowTranslated] = useState(true);

  useEffect(() => {
    if (!activeMenuId) return;
    const handleClickOutside = () => setActiveMenuId(null);
    window.addEventListener('click', handleClickOutside);
    return () => window.removeEventListener('click', handleClickOutside);
  }, [activeMenuId]);

  useEffect(() => {
    const isActivelySearching = searchQuery.trim().length > 0 || isInputFocused;
    setIsSearching(isActivelySearching);
    return () => {
      setIsSearching(false);
    };
  }, [searchQuery, isInputFocused, setIsSearching]);

  const handleOpenMind = (person: Fact) => {
    setSelectedMind(person);
  };

  useEffect(() => {
    if (selectedPersonalityId && customFacts.length > 0) {
      const found = customFacts.find(f => f.id === selectedPersonalityId);
      if (found) {
        handleOpenMind(found);
      }
    }
  }, [selectedPersonalityId, customFacts]);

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
    return titleEn.includes(q) || titleBn.includes(q) || titleLoc.includes(q) || subtitleLoc.includes(q);
  });

  const handleSharePersonality = (person: Fact, name?: string, subtitle?: string, bioText?: string) => {
    const isBn = language === 'bn';
    const personName = cleanDisplayText(name || getVal(person.title, person.id, 'title') || person.id);
    const profession = cleanDisplayText(subtitle || getVal(person.subtitle, person.id, 'subtitle') || '');
    const rawDesc = bioText || (typeof person.text === 'object' ? getVal(person.text) : (person.text || ''));
    const desc = typeof rawDesc === 'string' ? cleanDisplayText(rawDesc) : '';
    const footer = isBn ? 'আরো তথ্য জানতে ডাউনলোড করুন Novafact app' : 'Download Novafact app to learn more';
    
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
      onShowToast(isBn ? 'তথ্য কপি করা হয়েছে!' : 'Copied to clipboard!');
    }
  };

  const activeMind = selectedMind ? (personalities.find(p => p.id === selectedMind.id) || selectedMind) : null;
  const { 
    headerClasses: detailHeaderClasses, 
    headerContentClasses: detailContentClasses, 
    floatingBackButtonClasses: detailBackButtonClasses 
  } = useScrollHeader({ resetTrigger: activeMind?.id });
  const { 
    headerClasses: listHeaderClasses, 
    headerContentClasses: listContentClasses, 
    floatingBackButtonClasses: listBackButtonClasses 
  } = useScrollHeader({ resetTrigger: 'personality_list' });

  // Restore cached translation from localStorage
  useEffect(() => {
    if (activeMind && language !== 'bn' && language !== 'en') {
      const cacheKey = `${activeMind.id}_${language}`;
      if (!translatedMap[cacheKey]) {
        try {
          const cached = localStorage.getItem(`novafact_pers_${cacheKey}`);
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
          localStorage.setItem(`novafact_pers_${cacheKey}`, JSON.stringify(trObj));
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

    const whyImportantText = getStrictDeepText(deepProfile.whyImportant, 'whyImportant');
    const worldviewText = getStrictDeepText(deepProfile.worldview, 'worldview');
    const signatureWorksList = getStrictDeepList(deepProfile.signatureWorks);
    const coreIdeasList = getStrictDeepList(deepProfile.coreIdeas);
    const societalImpactText = getStrictDeepText(deepProfile.societalImpact, 'societalImpact');
    const relevanceTodayText = getStrictDeepText(deepProfile.relevanceToday, 'relevanceToday');
    const lessonsLearnedList = getStrictDeepList(deepProfile.lessonsLearned);
    const historicalNuanceText = getStrictDeepText(deepProfile.historicalNuance, 'historicalNuance');
    const relatedPeopleList = getStrictDeepList(deepProfile.relatedPeople);
    const relatedBooksList = getStrictDeepList(deepProfile.relatedBooks);
    const relatedTopicsList = getStrictDeepList(deepProfile.relatedTopics);
    const timelineEvents = (deepProfile.timeline || [])
      .map(item => ({
        year: item.year,
        text: item.event?.[language]?.trim() || ''
      }))
      .filter(item => item.year && item.text);
    const verifiedSources = deepProfile.sources || [];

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
      whyImportantText,
      traitsText: getDetailVal(detail.personalityTraits, 'traits', 'personalityTraits'),
      worldviewText,
      workText: getDetailVal(detail.mainWork, 'work', 'mainWork'),
      signatureWorksList,
      coreIdeasList,
      achievementsList,
      timelineEvents,
      societalImpactText,
      relevanceTodayText,
      challengesText: getDetailVal(detail.challengesAndCriticisms, 'challenges', 'challengesAndCriticisms'),
      historicalNuanceText,
      lessonsLearnedList,
      legacyText: getDetailVal(detail.legacy, 'legacy', 'legacy')
    });

    const findMatchedPersonality = (personLabel: string): Fact | undefined => {
      const cleanLabel = personLabel.replace(/\(.*?\)/g, '').trim().toLowerCase();
      if (!cleanLabel) return undefined;

      return personalities.find(p => {
        if (p.id === activeMind.id) return false;
        const tEn = (typeof p.title === 'string' ? p.title : (p.title?.en || '')).toLowerCase();
        const tBn = (typeof p.title === 'string' ? p.title : (p.title?.bn || '')).toLowerCase();
        const tLoc = (MULTILINGUAL_PERSONALITIES[p.id]?.title?.[language] || '').toLowerCase();

        if ((tEn && (cleanLabel.includes(tEn) || tEn.includes(cleanLabel))) ||
            (tBn && (cleanLabel.includes(tBn) || tBn.includes(cleanLabel))) ||
            (tLoc && (cleanLabel.includes(tLoc) || tLoc.includes(cleanLabel)))) {
          return true;
        }

        if (p.id === 'pers-tagore' && /(tagore|রবীন্দ্রনাথ|ঠাকুর|тагор|泰戈尔|طاغور|タゴール|타고르)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-kazi-nazrul' && /(nazrul|নজরুল|назрул|纳兹鲁尔|نذر الإسلام|ナズルル|나즈룰)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-bangabandhu' && /(mujib|bangabandhu|বঙ্গবন্ধু|মুজিব|муджибур|穆吉布|مجيب الرحمن|ムジブル|무지부르)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-einstein' && /(einstein|আইনস্টাইন|эйнштейн|爱因斯坦|أينشتاين|アインシュタイン|아인슈타인)/i.test(cleanLabel)) return true;
        if (p.id === 'pers-apjadbul' && /(kalam|কালাম|калам|卡拉姆|كلام|カラム|칼람)/i.test(cleanLabel)) return true;

        return false;
      });
    };

    return (
      <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 animate-fade-in">
        {/* Auto-Hiding Sticky Top Header on Scroll */}
        <div className={`${detailHeaderClasses} -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-3.5 mb-6 flex items-center justify-between`}>
          <button
            type="button"
            onClick={() => setSelectedMind(null)}
            className={detailBackButtonClasses}
            aria-label="Go back"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* 3-dot menu button in detail view - only visible when at the very top */}
          <div className={`relative ${detailContentClasses}`}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveMenuId(activeMenuId === 'detail_' + activeMind.id ? null : 'detail_' + activeMind.id);
              }}
              className="p-2 rounded-full text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Options"
              title={isBn ? "বিকল্প মেনু" : "Options"}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 12a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0-14a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>

            {activeMenuId === 'detail_' + activeMind.id && (
              <div 
                onClick={(e) => e.stopPropagation()}
                className="absolute right-0 top-full mt-1.5 w-36 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-1 z-50 animate-fade-in text-[11px] font-medium"
              >
                {/* Toggle Read */}
                <button
                  type="button"
                  onClick={() => {
                    onToggleRead(activeMind.id);
                    setActiveMenuId(null);
                  }}
                  className="w-full px-2.5 py-1.5 text-left flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <svg className={`w-3.5 h-3.5 shrink-0 ${readItemIds?.includes(activeMind.id) ? 'text-emerald-500' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="truncate">
                    {readItemIds?.includes(activeMind.id) 
                      ? (isBn ? 'পড়া বাকি' : 'Mark Unread')
                      : (isBn ? 'পড়া হয়েছে' : 'Mark as Read')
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
                  className="w-full px-2.5 py-1.5 text-left flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <span className={`text-xs shrink-0 leading-none ${favorites.some(f => f.id === activeMind.id) ? 'text-amber-500' : 'text-slate-400'}`}>
                    {favorites.some(f => f.id === activeMind.id) ? '★' : '☆'}
                  </span>
                  <span className="truncate">
                    {favorites.some(f => f.id === activeMind.id) 
                      ? (isBn ? 'ফেভারিট সরান' : 'Remove Fav')
                      : (isBn ? 'ফেভারিটে যোগ' : 'Add to Fav')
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
                  className="w-full px-2.5 py-1.5 text-left flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                  </svg>
                  <span className="truncate">{isBn ? 'শেয়ার করুন' : 'Share'}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-700 space-y-0">
          {/* Top Banner Header */}
          <div className={`p-6 sm:p-8 w-full bg-gradient-to-r ${design.bg} text-white relative flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left`}>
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

            {/* Book-Summary Style Flowing Essay Body with Topic Headings (## ...) */}
            <div className="pt-2">
              <MarkdownRenderer text={articleMarkdown} cleanEditorial />
            </div>

            {/* Footer: Clickable Related Personalities, Related Topics & Verified Sources */}
            {(relatedPeopleList.length > 0 || relatedTopicsList.length > 0 || verifiedSources.length > 0) && (
              <div className="pt-8 mt-8 border-t border-slate-200 dark:border-slate-700/80 space-y-6">
                {(relatedPeopleList.length > 0 || relatedTopicsList.length > 0) && (
                  <div className="space-y-4">
                    <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                      <span>{deepLabels.connectionsHeading}</span>
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                                    onClick={() => {
                                      handleOpenMind(matchedPerson);
                                      window.scrollTo({ top: 0, behavior: 'smooth' });
                                    }}
                                    className="px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-900 dark:text-amber-300 border border-amber-500/30 text-xs font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                                    title={isBn ? 'ট্যাপ করে প্রোফাইল দেখুন' : 'Tap to open profile'}
                                  >
                                    <span>{personName}</span>
                                    <span className="text-[10px]">↗</span>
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

                {verifiedSources.length > 0 && (
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2 mb-3">
                      <span>{deepLabels.sourcesTitle}</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {(isBn
                        ? (() => {
                            const bnSourcesMap: Record<string, Array<{ title: string; authorOrOrg?: string; year?: string }>> = {
                              'pers-kazi-nazrul': [
                                {
                                  title: 'কাজী নজরুল ইসলাম: জীবন ও সাহিত্য',
                                  authorOrOrg: 'রফিকুল ইসলাম (বাংলা একাডেমি ও কবি নজরুল ইনস্টিটিউট)',
                                },
                                {
                                  title: 'নজরুল-রচনাবলী (খণ্ড ১–১২)',
                                  authorOrOrg: 'বাংলা একাডেমি, ঢাকা',
                                  year: '১৯৯৩',
                                },
                                {
                                  title: 'কাজী নজরুল ইসলাম (জীবনী ও বিশ্বকোষীয় নিবন্ধ)',
                                  authorOrOrg: 'বাংলাপিডিয়া ও এনসাইক্লোপিডিয়া ব্রিটানিকা',
                                },
                              ],
                              'pers-bangabandhu': [
                                {
                                  title: 'অসমাপ্ত আত্মজীবনী ও কারাগারের রোজনামচা',
                                  authorOrOrg: 'শেখ মুজিবুর রহমান (দি ইউনিভার্সিটি প্রেস লিমিটেড ও বাংলা একাডেমি)',
                                  year: '২০১২, ২০১৭',
                                },
                                {
                                  title: 'বাংলাদেশের স্বাধীনতা যুদ্ধ: দলিলপত্র (খণ্ড ১–১৫)',
                                  authorOrOrg: 'গণপ্রজাতন্ত্রী বাংলাদেশ সরকার',
                                  year: '১৯৮২',
                                },
                                {
                                  title: 'শেখ মুজিবুর রহমান (জীবনী ও বিশ্বকোষীয় নিবন্ধ)',
                                  authorOrOrg: 'বাংলাপিডিয়া ও এনসাইক্লোপিডিয়া ব্রিটানিকা',
                                },
                              ],
                              'pers-tagore': [
                                {
                                  title: 'রবীন্দ্রজীবনী (খণ্ড ১–৪)',
                                  authorOrOrg: 'প্রভাতকুমার মুখোপাধ্যায় (বিশ্বভারতী গ্রন্থনবিভাগ)',
                                },
                                {
                                  title: 'সাহিত্যে নোবেল পুরস্কার ১৯১৩ (আর্কাইভ ও সাইটেশন)',
                                  authorOrOrg: 'দ্য নোবেল ফাউন্ডেশন, স্টকহোম',
                                  year: '১৯১৩',
                                },
                                {
                                  title: 'রবীন্দ্রনাথ ঠাকুর (জীবনী ও বিশ্বকোষীয় নিবন্ধ)',
                                  authorOrOrg: 'বাংলাপিডিয়া ও এনসাইক্লোপিডিয়া ব্রিটানিকা',
                                },
                              ],
                              'pers-einstein': [
                                {
                                  title: 'আলবার্ট আইনস্টাইন: পদার্থবিজ্ঞানে নোবেল পুরস্কার ১৯২১',
                                  authorOrOrg: 'দ্য নোবেল ফাউন্ডেশন ও রয়্যাল সুইডিশ একাডেমি অব সায়েন্সেস',
                                  year: '১৯২১',
                                },
                                {
                                  title: 'দ্য কালেক্টেড পেপারস অব আলবার্ট আইনস্টাইন',
                                  authorOrOrg: 'প্রিন্সটন ইউনিভার্সিটি প্রেস ও হিব্রু ইউনিভার্সিটি আর্কাইভস',
                                },
                                {
                                  title: 'আইনস্টাইন: হিজ লাইফ অ্যান্ড ইউনিভার্স',
                                  authorOrOrg: 'ওয়াল্টার আইজ্যাকসন (সাইমন অ্যান্ড শুস্টার)',
                                  year: '২০০৭',
                                },
                              ],
                              'pers-apjadbul': [
                                {
                                  title: 'উইংস অব ফায়ার (অগ্নিপক্ষ: আত্মজীবনী)',
                                  authorOrOrg: 'এ. পি. জে. আব্দুল কালাম ও অরুণ তিওয়ারি (ইউনিভার্সিটিজ প্রেস)',
                                  year: '১৯৯৯',
                                },
                                {
                                  title: 'ড. এ. পি. জে. আব্দুল কালাম: প্রাক্তন রাষ্ট্রপতিদের আর্কাইভ',
                                  authorOrOrg: 'রাষ্ট্রপতি ভবন ও ইসরো আর্কাইভ, ভারত সরকার',
                                },
                                {
                                  title: 'এ. পি. জে. আব্দুল কালাম (জীবনী ও বিশ্বকোষীয় নিবন্ধ)',
                                  authorOrOrg: 'এনসাইক্লোপিডিয়া ব্রিটানিকা',
                                },
                              ],
                            };
                            return bnSourcesMap[activeMind.id] || verifiedSources;
                          })()
                        : verifiedSources
                      ).map((src, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-700/60 text-xs"
                        >
                          <div className="font-bold text-slate-800 dark:text-slate-200 leading-snug">
                            {src.title}
                          </div>
                          {(src.authorOrOrg || src.year) && (
                            <div className="text-slate-500 dark:text-slate-400 mt-1">
                              {src.authorOrOrg}
                              {src.authorOrOrg && src.year ? ` (${src.year})` : src.year || ''}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 animate-fade-in pb-20 sm:pb-28">
      {/* Auto-Hiding Sticky Top Header on Scroll */}
      <div className={`${listHeaderClasses} -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-3.5 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4`}>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className={listBackButtonClasses}
            aria-label="Go back"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className={listContentClasses}>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
              {text.heading}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {text.subheading}
            </p>
          </div>
        </div>

        <div className={`relative w-full sm:w-64 md:w-64 ${listContentClasses}`}>
          <input
            type="text"
            placeholder={text.searchPlaceholder}
            value={searchQuery}
            onFocus={() => setIsInputFocused(true)}
            onBlur={() => setIsInputFocused(false)}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-9 py-2.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-sm focus:ring-2 focus:ring-amber-500 dark:text-white outline-none transition-shadow shadow-sm"
          />
          <svg className="w-5 h-5 text-slate-400 absolute left-3 top-3 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setIsInputFocused(false);
              }}
              className="absolute right-2.5 top-2.5 p-0.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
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
              className="group relative flex flex-col text-left"
            >
              {/* Full portrait/editorial cover card */}
              <div 
                onClick={() => handleOpenMind(person)}
                className={`w-full aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br ${design.bg} shadow-lg border border-white/10 group-hover:border-amber-500 group-hover:shadow-2xl group-hover:-translate-y-1.5 transition-all duration-300 relative flex flex-col items-center justify-center p-4 text-white cursor-pointer select-none`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-black/30"></div>
                
                {/* Mark on cover when marked as read */}
                {isRead && (
                  <div className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1 bg-emerald-600/95 text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full shadow-md border border-emerald-300/40 backdrop-blur-xs">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span>{isBn ? 'পড়া হয়েছে' : 'Read'}</span>
                  </div>
                )}

                {/* Mark when in favorites */}
                {isFav && (
                  <div className="absolute top-2.5 left-3 z-20 flex items-center justify-center w-5 h-5 rounded-full bg-amber-500/90 text-white text-[11px] font-bold shadow-md">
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
                    aria-label="Options"
                    title={isBn ? "বিকল্প মেনু" : "Options"}
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 12a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0-14a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </button>

                  {activeMenuId === person.id && (
                    <div 
                      onClick={(e) => e.stopPropagation()}
                      className="absolute right-0 bottom-full mb-1.5 w-36 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-1 z-50 animate-fade-in text-[11px] font-medium"
                    >
                      {/* Toggle Read */}
                      <button
                        type="button"
                        onClick={() => {
                          onToggleRead(person.id);
                          setActiveMenuId(null);
                        }}
                        className="w-full px-2.5 py-1.5 text-left flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                      >
                        <svg className={`w-3.5 h-3.5 shrink-0 ${isRead ? 'text-emerald-500' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="truncate">
                          {isRead 
                            ? (isBn ? 'পড়া বাকি' : 'Mark Unread')
                            : (isBn ? 'পড়া হয়েছে' : 'Mark as Read')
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
                        className="w-full px-2.5 py-1.5 text-left flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                      >
                        <span className={`text-xs shrink-0 leading-none ${isFav ? 'text-amber-500' : 'text-slate-400'}`}>
                          {isFav ? '★' : '☆'}
                        </span>
                        <span className="truncate">
                          {isFav 
                            ? (isBn ? 'ফেভারিট সরান' : 'Remove Fav')
                            : (isBn ? 'ফেভারিটে যোগ' : 'Add to Fav')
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
                        className="w-full px-2.5 py-1.5 text-left flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                        </svg>
                        <span className="truncate">{isBn ? 'শেয়ার করুন' : 'Share'}</span>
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

