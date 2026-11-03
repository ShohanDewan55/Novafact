import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { AuthContext } from '../context/AuthContext';
import type { Fact, Language } from '../types';
import MarkdownRenderer from './MarkdownRenderer';
import { translateText } from '../services/geminiService';
import { MULTILINGUAL_BOOKS } from '../services/multilingualOfficialData';
import { getMultilingualBookDetail, getMultilingualBookSummary } from '../services/multilingualBookSummaries';
import { useScrollHeader } from '../hooks/useScrollHeader';
import { BookPurchaseRecommendationBox } from './BookPurchaseRecommendationBox';
import { cleanDisplayText } from '../services/formatUtils';

interface Props {
  onBack: () => void;
  customFacts: Fact[];
  isLoading?: boolean;
  onSignInClick?: () => void;
  selectedBookId?: string | null;
}

const BOOK_TEXT: Record<Language, {
  back: string;
  heading: string;
  subheading: string;
  searchPlaceholder: string;
  notFound: string;
  introBtn: string;
  introModalTitle: string;
  translateBtn: string;
  translatingBtn: string;
  showOriginal: string;
  labels: {
    originalName: string;
    authorName: string;
    publishYear: string;
    publisher: string;
    originalLanguage: string;
    genre: string;
    purpose: string;
    mainTheme: string;
    chapterStructure: string;
    targetAudience: string;
    keyIdeas: string;
    historicalImportance: string;
  };
}> = {
  en: {
    back: 'Back',
    heading: 'Book Summaries',
    subheading: 'Key insights from famous books',
    searchPlaceholder: 'Search books...',
    notFound: 'No books found.',
    introBtn: 'Book Intro',
    introModalTitle: 'Book Overview & Details',
    translateBtn: 'Translate with AI',
    translatingBtn: 'Translating...',
    showOriginal: 'Show Original',
    labels: {
      originalName: 'Book Name',
      authorName: 'Author Name',
      publishYear: 'Publication Year',
      publisher: 'Publisher',
      originalLanguage: 'Original Language',
      genre: 'Genre',
      purpose: 'Purpose',
      mainTheme: 'Core Theme',
      chapterStructure: 'Chapters & Structure',
      targetAudience: 'Target Audience',
      keyIdeas: 'Key Ideas',
      historicalImportance: 'Historical Importance',
    },
  },
  bn: {
    back: 'ফিরে যান',
    heading: 'বইয়ের সারসংক্ষেপ',
    subheading: 'বিশ্ববিখ্যাত বইয়ের মূল শিক্ষা ও সারসংক্ষেপ',
    searchPlaceholder: 'বই অনুসন্ধান করুন...',
    notFound: 'কিছু পাওয়া যায়নি।',
    introBtn: 'বইয়ের পরিচিতি',
    introModalTitle: 'বইয়ের পূর্ণাঙ্গ পরিচিতি',
    translateBtn: 'AI দিয়ে অনুবাদ করুন',
    translatingBtn: 'অনুবাদ হচ্ছে...',
    showOriginal: 'আসল লেখা দেখুন',
    labels: {
      originalName: 'বইয়ের নাম',
      authorName: 'লেখকের নাম',
      publishYear: 'প্রকাশের বছর',
      publisher: 'প্রকাশক',
      originalLanguage: 'মূল ভাষা',
      genre: 'বইয়ের ধরন',
      purpose: 'বইটি কেন লেখা হয়েছে',
      mainTheme: 'মূল বিষয়বস্তু',
      chapterStructure: 'অধ্যায় সংখ্যা ও কাঠামো',
      targetAudience: 'লক্ষ্য পাঠক',
      keyIdeas: 'প্রধান ধারণা বা থিম',
      historicalImportance: 'ঐতিহাসিক বা প্রাসঙ্গিক গুরুত্ব',
    },
  },
  hi: {
    back: 'वापस जाएं',
    heading: 'पुस्तक सारांश',
    subheading: 'प्रसिद्ध पुस्तकों की मुख्य सीख और अंतर्दृष्टि',
    searchPlaceholder: 'पुस्तकें खोजें...',
    notFound: 'कोई पुस्तक नहीं मिली।',
    introBtn: 'पुस्तक परिचय',
    introModalTitle: 'पुस्तक विवरण व परिचय',
    translateBtn: 'हिंदी में अनुवाद करें (AI)',
    translatingBtn: 'अनुवाद हो रहा है...',
    showOriginal: 'मूल पाठ देखें',
    labels: {
      originalName: 'पुस्तक का नाम',
      authorName: 'लेखक का नाम',
      publishYear: 'प्रकाशन वर्ष',
      publisher: 'प्रकाशक',
      originalLanguage: 'मूल भाषा',
      genre: 'शैली (Genre)',
      purpose: 'लिखने का उद्देश्य',
      mainTheme: 'मुख्य विषय',
      chapterStructure: 'अध्याय और संरचना',
      targetAudience: 'लक्षित पाठक',
      keyIdeas: 'मुख्य विचार',
      historicalImportance: 'ऐतिहासिक महत्व',
    },
  },
  es: {
    back: 'Volver',
    heading: 'Resúmenes de Libros',
    subheading: 'Ideas clave y aprendizajes de libros famosos',
    searchPlaceholder: 'Buscar libros...',
    notFound: 'No se encontraron libros.',
    introBtn: 'Detalles del libro',
    introModalTitle: 'Descripción del libro',
    translateBtn: 'Traducir al español (AI)',
    translatingBtn: 'Traduciendo...',
    showOriginal: 'Ver original',
    labels: {
      originalName: 'Nombre del libro',
      authorName: 'Autor',
      publishYear: 'Año de publicación',
      publisher: 'Editorial',
      originalLanguage: 'Idioma original',
      genre: 'Género',
      purpose: 'Propósito',
      mainTheme: 'Tema principal',
      chapterStructure: 'Estructura de capítulos',
      targetAudience: 'Público objetivo',
      keyIdeas: 'Ideas clave',
      historicalImportance: 'Importancia histórica',
    },
  },
  ru: {
    back: 'Назад',
    heading: 'Краткое содержание книг',
    subheading: 'Ключевые идеи и выводы из мировых бестселлеров',
    searchPlaceholder: 'Поиск книг...',
    notFound: 'Книги не найдены.',
    introBtn: 'О книге',
    introModalTitle: 'Обзор и детали книги',
    translateBtn: 'Перевести на русский (AI)',
    translatingBtn: 'Перевод...',
    showOriginal: 'Показать оригинал',
    labels: {
      originalName: 'Название книги',
      authorName: 'Автор',
      publishYear: 'Год издания',
      publisher: 'Издатель',
      originalLanguage: 'Язык оригинала',
      genre: 'Жанр',
      purpose: 'Цель книги',
      mainTheme: 'Главная тема',
      chapterStructure: 'Главы и структура',
      targetAudience: 'Целевая аудитория',
      keyIdeas: 'Ключевые мысли',
      historicalImportance: 'Историческое значение',
    },
  },
  zh: {
    back: '返回',
    heading: '书籍精华',
    subheading: '世界名著的核心要点与精华解读',
    searchPlaceholder: '搜索书籍...',
    notFound: '未找到相关书籍。',
    introBtn: '书籍简介',
    introModalTitle: '书籍概述与详情',
    translateBtn: '翻译为中文 (AI)',
    translatingBtn: '正在翻译...',
    showOriginal: '查看原文',
    labels: {
      originalName: '书名',
      authorName: '作者',
      publishYear: '出版年份',
      publisher: '出版社',
      originalLanguage: '原著语言',
      genre: '题材分类',
      purpose: '创作宗旨',
      mainTheme: '核心主题',
      chapterStructure: '章节与架构',
      targetAudience: '目标读者',
      keyIdeas: '核心观点',
      historicalImportance: '历史与时代意义',
    },
  },
  ar: {
    back: 'رجوع',
    heading: 'ملخصات الكتب',
    subheading: 'أهم الأفكار والعبر من أشهر الكتب العالمية',
    searchPlaceholder: 'بحث عن الكتب...',
    notFound: 'لم يتم العثور على أي كتاب.',
    introBtn: 'نبذة عن الكتاب',
    introModalTitle: 'تفاصيل ونظرة عامة',
    translateBtn: 'ترجمة إلى العربية (AI)',
    translatingBtn: 'جارٍ الترجمة...',
    showOriginal: 'عرض النص الأصلي',
    labels: {
      originalName: 'اسم الكتاب',
      authorName: 'اسم المؤلف',
      publishYear: 'سنة النشر',
      publisher: 'دار النشر',
      originalLanguage: 'اللغة الأصلية',
      genre: 'نوع الكتاب',
      purpose: 'الهدف من الكتاب',
      mainTheme: 'الموضوع الرئيسي',
      chapterStructure: 'الفصول والهيكل',
      targetAudience: 'الجمهور المستهدف',
      keyIdeas: 'الأفكار الجوهرية',
      historicalImportance: 'الأهمية التاريخية',
    },
  },
  fr: {
    back: 'Retour',
    heading: 'Résumés de Livres',
    subheading: 'Enseignements clés des livres de référence',
    searchPlaceholder: 'Rechercher des livres...',
    notFound: 'Aucun livre trouvé.',
    introBtn: 'Fiche du livre',
    introModalTitle: 'Présentation et détails',
    translateBtn: 'Traduire en français (AI)',
    translatingBtn: 'Traduction...',
    showOriginal: 'Afficher l\'original',
    labels: {
      originalName: 'Titre du livre',
      authorName: 'Auteur',
      publishYear: 'Année de publication',
      publisher: 'Éditeur',
      originalLanguage: 'Langue originale',
      genre: 'Genre',
      purpose: 'Objectif',
      mainTheme: 'Thème central',
      chapterStructure: 'Structure des chapitres',
      targetAudience: 'Public cible',
      keyIdeas: 'Idées maîtresses',
      historicalImportance: 'Importance historique',
    },
  },
  pt: {
    back: 'Voltar',
    heading: 'Resumos de Livros',
    subheading: 'Principais lições e ideias de livros famosos',
    searchPlaceholder: 'Pesquisar livros...',
    notFound: 'Nenhum livro encontrado.',
    introBtn: 'Sobre o Livro',
    introModalTitle: 'Detalhes e Visão Geral',
    translateBtn: 'Traduzir para português (AI)',
    translatingBtn: 'Traduzindo...',
    showOriginal: 'Ver original',
    labels: {
      originalName: 'Nome do Livro',
      authorName: 'Autor',
      publishYear: 'Ano de Publicação',
      publisher: 'Editora',
      originalLanguage: 'Idioma Original',
      genre: 'Gênero',
      purpose: 'Objetivo',
      mainTheme: 'Tema Central',
      chapterStructure: 'Capítulos e Estrutura',
      targetAudience: 'Público-alvo',
      keyIdeas: 'Ideias Centrais',
      historicalImportance: 'Importância Histórica',
    },
  },
  de: {
    back: 'Zurück',
    heading: 'Buchzusammenfassungen',
    subheading: 'Wesentliche Einblicke und Kernaussagen bekannter Bücher',
    searchPlaceholder: 'Bücher suchen...',
    notFound: 'Keine Bücher gefunden.',
    introBtn: 'Buchübersicht',
    introModalTitle: 'Buchdetails & Überblick',
    translateBtn: 'Auf Deutsch übersetzen (AI)',
    translatingBtn: 'Übersetzen...',
    showOriginal: 'Original anzeigen',
    labels: {
      originalName: 'Buchtitel',
      authorName: 'Autor',
      publishYear: 'Erscheinungsjahr',
      publisher: 'Verlag',
      originalLanguage: 'Originalsprache',
      genre: 'Genre',
      purpose: 'Zweck',
      mainTheme: 'Hauptthema',
      chapterStructure: 'Kapitelstruktur',
      targetAudience: 'Zielgruppe',
      keyIdeas: 'Kernaussagen',
      historicalImportance: 'Historische Bedeutung',
    },
  },
  ja: {
    back: '戻る',
    heading: '本の要約',
    subheading: '世界的ベストセラーから学ぶ重要エッセンス',
    searchPlaceholder: '本を検索...',
    notFound: '本が見つかりませんでした。',
    introBtn: '本の概要',
    introModalTitle: '本の詳細とデータ',
    translateBtn: '日本語に翻訳 (AI)',
    translatingBtn: '翻訳中...',
    showOriginal: '原文を表示',
    labels: {
      originalName: '書名',
      authorName: '著者名',
      publishYear: '出版年',
      publisher: '出版社',
      originalLanguage: '原語',
      genre: 'ジャンル',
      purpose: '執筆の目的',
      mainTheme: '中心テーマ',
      chapterStructure: '章構成',
      targetAudience: '対象読者',
      keyIdeas: '重要コンセプト',
      historicalImportance: '歴史的・現代的意義',
    },
  },
  ko: {
    back: '돌아가기',
    heading: '책 요약',
    subheading: '유명 베스트셀러의 핵심 인사이트',
    searchPlaceholder: '도서 검색...',
    notFound: '도서를 찾을 수 없습니다.',
    introBtn: '도서 소개',
    introModalTitle: '도서 상세 정보',
    translateBtn: '한국어로 번역 (AI)',
    translatingBtn: '번역 중...',
    showOriginal: '원문 보기',
    labels: {
      originalName: '도서명',
      authorName: '저자명',
      publishYear: '출판 연도',
      publisher: '출판사',
      originalLanguage: '원어',
      genre: '장르',
      purpose: '집필 목적',
      mainTheme: '핵심 주제',
      chapterStructure: '목차 및 구성',
      targetAudience: '권장 독자',
      keyIdeas: '주요 아이디어',
      historicalImportance: '역사적 의의',
    },
  },
};

export const getBookDesign = (id: string, titleEn: string = '', titleBn: string = '') => {
  const text = (id + ' ' + titleEn + ' ' + titleBn).toLowerCase();
  
  if (text.includes('atomic') || text.includes('এটমিক')) {
    return {
      bg: 'from-slate-900 via-indigo-950 to-slate-950',
      svg: (
        <svg className="w-full h-full text-indigo-400 drop-shadow-[0_0_24px_rgba(99,102,241,0.55)]" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Editorial Cover Frame */}
          <rect x="10" y="10" width="180" height="260" rx="12" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.22" />
          <path d="M 20 18 H 34 M 18 20 V 34 M 166 18 H 180 M 182 20 V 34" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.4" strokeLinecap="round" />

          {/* Upper Focal Illustration: Precision Atomic System */}
          <circle cx="100" cy="90" r="68" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.22" strokeDasharray="3 5" />
          <circle cx="100" cy="90" r="52" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.18" />

          {/* Three Symmetrical Intersecting Atomic Orbits */}
          <ellipse cx="100" cy="90" rx="62" ry="20" stroke="currentColor" strokeWidth="2" transform="rotate(30 100 90)" strokeOpacity="0.88" />
          <ellipse cx="100" cy="90" rx="62" ry="20" stroke="currentColor" strokeWidth="2" transform="rotate(90 100 90)" strokeOpacity="0.88" />
          <ellipse cx="100" cy="90" rx="62" ry="20" stroke="currentColor" strokeWidth="2" transform="rotate(150 100 90)" strokeOpacity="0.88" />

          {/* Orbiting Habit Electrons with Subtle Halos */}
          <circle cx="100" cy="28" r="4.5" fill="#ffffff" />
          <circle cx="100" cy="28" r="8" stroke="#c7d2fe" strokeWidth="1" strokeOpacity="0.5" />
          <circle cx="153" cy="121" r="4" fill="#c7d2fe" />
          <circle cx="47" cy="121" r="4" fill="#c7d2fe" />
          <circle cx="153" cy="59" r="3.5" fill="#818cf8" />
          <circle cx="47" cy="59" r="3.5" fill="#818cf8" />
          <circle cx="100" cy="152" r="4" fill="#a5b4fc" />

          {/* Glowing Central Nucleus & 1% Core Emblem */}
          <circle cx="100" cy="90" r="20" fill="url(#atomic-glow-book)" />
          <circle cx="100" cy="90" r="24" stroke="#a5b4fc" strokeWidth="1.2" strokeOpacity="0.55" />
          <path d="M 86 100 H 95 V 91 H 104 V 81 H 113" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 108 77 L 114 81 L 108 85" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Four Habit Loop Nodes (Cue -> Craving -> Response -> Reward) */}
          <line x1="48" y1="172" x2="152" y2="172" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="3 3" />
          <circle cx="52" cy="172" r="3.5" fill="#818cf8" />
          <circle cx="84" cy="172" r="3.5" fill="#a5b4fc" />
          <circle cx="116" cy="172" r="3.5" fill="#c7d2fe" />
          <circle cx="148" cy="172" r="4" fill="#ffffff" />

          {/* Lower Cover Composition: 1% Daily Compounding Growth Chart & 3D Steps */}
          <path d="M 34 246 H 166" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.35" strokeLinecap="round" />
          <rect x="42" y="236" width="12" height="10" rx="2" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.4" />
          <rect x="62" y="230" width="12" height="16" rx="2" fill="currentColor" fillOpacity="0.32" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.5" />
          <rect x="82" y="222" width="12" height="24" rx="2" fill="currentColor" fillOpacity="0.45" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
          <rect x="102" y="211" width="12" height="35" rx="2" fill="currentColor" fillOpacity="0.6" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.7" />
          <rect x="122" y="197" width="12" height="49" rx="2" fill="currentColor" fillOpacity="0.78" stroke="#a5b4fc" strokeWidth="1" />
          <rect x="142" y="180" width="12" height="66" rx="2" fill="#a5b4fc" fillOpacity="0.92" stroke="#ffffff" strokeWidth="1" />

          {/* Exponential Trajectory Curve */}
          <path d="M 38 232 Q 92 228 122 200 T 156 172" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <circle cx="156" cy="172" r="3.5" fill="#ffffff" />

          <defs>
            <radialGradient id="atomic-glow-book" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#1e1b4b" />
            </radialGradient>
          </defs>
        </svg>
      )
    };
  }

  if (text.includes('gitanjali') || text.includes('গীতাঞ্জলি')) {
    return {
      bg: 'from-emerald-950 via-teal-950 to-slate-950',
      svg: (
        <svg className="w-full h-full text-emerald-400 drop-shadow-[0_0_24px_rgba(52,211,153,0.55)]" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Editorial Cover Frame & Classic Shantiniketan Arch */}
          <rect x="10" y="10" width="180" height="260" rx="12" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.22" />
          <path d="M 24 252 V 82 A 76 76 0 0 1 176 82 V 252" stroke="currentColor" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="3 3" />

          {/* Divine Rising Sun & Spiritual Halo */}
          <circle cx="100" cy="84" r="52" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.25" strokeDasharray="2 4" />
          <circle cx="100" cy="84" r="36" fill="#34d399" fillOpacity="0.08" stroke="#6ee7b7" strokeWidth="1" strokeOpacity="0.35" />
          <path d="M 100 18 V 30 M 68 26 L 75 37 M 132 26 L 125 37 M 44 46 L 55 53 M 156 46 L 145 53" stroke="#a7f3d0" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />

          {/* Lyrical Veena / Ektara Strings of Offering */}
          <line x1="96" y1="32" x2="96" y2="118" stroke="#a7f3d0" strokeWidth="0.9" strokeOpacity="0.5" />
          <line x1="100" y1="26" x2="100" y2="122" stroke="#ffffff" strokeWidth="1.4" strokeOpacity="0.8" />
          <line x1="104" y1="32" x2="104" y2="118" stroke="#a7f3d0" strokeWidth="0.9" strokeOpacity="0.5" />
          <circle cx="100" cy="26" r="3.2" fill="#ffffff" />

          {/* Symmetrical Sacred Blooming Lotus */}
          {/* Outer Petals */}
          <path d="M 100 144 C 64 144, 38 122, 34 94 C 54 96, 76 110, 100 144 Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          <path d="M 100 144 C 136 144, 162 122, 166 94 C 146 96, 124 110, 100 144 Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
          {/* Middle Petals */}
          <path d="M 100 144 C 70 135, 52 106, 56 72 C 76 82, 90 108, 100 144 Z" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M 100 144 C 130 135, 148 106, 144 72 C 124 82, 110 108, 100 144 Z" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          {/* Center Petal & Soul Flame */}
          <path d="M 100 48 C 120 74, 124 112, 100 144 C 76 112, 80 74, 100 48 Z" fill="#065f46" fillOpacity="0.78" stroke="#6ee7b7" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M 100 72 C 108 88, 109 112, 100 130 C 91 112, 92 88, 100 72 Z" fill="#34d399" fillOpacity="0.4" stroke="#ecfdf5" strokeWidth="1.4" />
          <circle cx="100" cy="92" r="3.5" fill="#ffffff" />

          {/* Lower Cover Scenery: Serene Bengal River & Iconic Country Boat (নৌকা) */}
          <path d="M 26 164 Q 63 156 100 164 T 174 164" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.8" />
          <path d="M 36 182 Q 68 175 100 182 T 164 182" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.5" />

          {/* Iconic Bengal Sailboat Silhouette on the River */}
          <path d="M 74 210 L 126 210 L 116 220 H 84 Z" fill="#6ee7b7" fillOpacity="0.75" stroke="#ecfdf5" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M 98 208 V 184 L 114 204 Z" fill="#a7f3d0" fillOpacity="0.65" stroke="#ecfdf5" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M 95 208 V 190 L 84 204 Z" fill="currentColor" fillOpacity="0.4" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />

          {/* Gentle Water Ripples Below the Boat */}
          <path d="M 52 228 Q 76 223 100 228 T 148 228" stroke="#a7f3d0" strokeWidth="1.2" strokeLinecap="round" strokeOpacity="0.55" />
          <path d="M 68 240 Q 84 237 100 240 T 132 240" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.35" />
        </svg>
      )
    };
  }

  if (text.includes('alchemist') || text.includes('অ্যালকেমিস্ট')) {
    return {
      bg: 'from-amber-950 via-orange-950 to-stone-950',
      svg: (
        <svg className="w-full h-full text-amber-400 drop-shadow-[0_0_24px_rgba(251,191,36,0.55)]" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Editorial Cover Frame */}
          <rect x="10" y="10" width="180" height="260" rx="12" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.22" />

          {/* Upper Desert Sky: Alchemical Sun, Crescent Moon, Compass Rose & Stars */}
          <circle cx="100" cy="54" r="32" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.28" strokeDasharray="3 4" />
          <circle cx="100" cy="54" r="22" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.22" />
          <path d="M 100 14 V 94 M 60 54 H 140 M 74 28 L 126 80 M 126 28 L 74 80" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.32" />

          {/* 8-Pointed Star of Destiny */}
          <polygon points="100,22 105,48 132,54 105,60 100,86 95,60 68,54 95,48" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.6" />

          {/* Glowing Desert Sun & Crescent Moon */}
          <circle cx="100" cy="54" r="10.5" fill="#fde68a" />
          <path d="M 104 45 A 9 9 0 1 0 104 63 A 7.5 7.5 0 1 1 104 45 Z" fill="#f59e0b" fillOpacity="0.5" />

          {/* Iconic Desert Stars & Constellations in Upper Sky */}
          <path d="M 42 32 L 44 37 L 49 39 L 44 41 L 42 46 L 40 41 L 35 39 L 40 37 Z" fill="#fde68a" fillOpacity="0.85" />
          <path d="M 158 30 L 159.5 34 L 163.5 35.5 L 159.5 37 L 158 41 L 156.5 37 L 152.5 35.5 L 156.5 34 Z" fill="#fde68a" fillOpacity="0.85" />
          <circle cx="32" cy="64" r="1.5" fill="#fde68a" fillOpacity="0.7" />
          <circle cx="56" cy="58" r="1.2" fill="currentColor" fillOpacity="0.6" />
          <circle cx="146" cy="60" r="1.2" fill="currentColor" fillOpacity="0.6" />
          <circle cx="168" cy="62" r="1.5" fill="#fde68a" fillOpacity="0.7" />

          {/* Distant Horizon Pyramids (Compact, Iconic Giza Trio on the Horizon y=138) */}
          {/* Left Smaller Pyramid */}
          <polygon points="56,116 36,138 76,138" fill="#292524" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <polygon points="56,116 56,138 76,138" fill="currentColor" fillOpacity="0.22" />

          {/* Right Smaller Pyramid */}
          <polygon points="142,114 120,138 164,138" fill="#292524" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <polygon points="142,114 142,138 164,138" fill="currentColor" fillOpacity="0.22" />

          {/* Center Main Pyramid (Proportionate & Iconic on the Horizon) */}
          <polygon points="98,98 70,138 126,138" fill="#1c1917" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="98,98 98,138 126,138" fill="currentColor" fillOpacity="0.3" />
          {/* Glowing Golden Capstone at the Peak */}
          <polygon points="98,98 91,108 105,108" fill="#fde68a" fillOpacity="0.9" />
          <line x1="98" y1="98" x2="98" y2="138" stroke="#fde68a" strokeWidth="0.9" strokeOpacity="0.6" />

          {/* Layered Desert Sand Dunes Around the Road */}
          {/* Horizon Line */}
          <path d="M 14 138 Q 56 134 98 138 T 186 138" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.75" />
          {/* Midground Left & Right Sweeping Dunes */}
          <path d="M 14 168 Q 52 152 88 168" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.65" strokeLinecap="round" />
          <path d="M 106 168 Q 146 150 186 168" fill="currentColor" fillOpacity="0.08" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.65" strokeLinecap="round" />
          {/* Foreground Left & Right Dunes */}
          <path d="M 14 208 Q 48 192 78 210" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.5" strokeLinecap="round" />
          <path d="M 116 210 Q 152 192 186 208" fill="currentColor" fillOpacity="0.06" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.5" strokeLinecap="round" />

          {/* True Perspective Winding Desert Road (Widening from Horizon y=138 to Foreground y=264) */}
          <path
            d="M 95 138 C 91 148, 76 158, 84 172 C 108 204, 48 232, 70 264 L 130 264 C 90 232, 138 204, 106 172 C 94 158, 102 148, 101 138 Z"
            fill="currentColor"
            fillOpacity="0.18"
          />
          {/* Left Road Edge */}
          <path
            d="M 95 138 C 91 148, 76 158, 84 172 C 108 204, 48 232, 70 264"
            stroke="#fde68a"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Right Road Edge */}
          <path
            d="M 101 138 C 102 148, 94 158, 106 172 C 138 204, 90 232, 130 264"
            stroke="#fde68a"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Road Center Guide Line */}
          <path
            d="M 98 140 C 96 148, 85 158, 95 172 C 123 204, 69 232, 100 262"
            stroke="#fde68a"
            strokeWidth="1.1"
            strokeDasharray="3 4"
            strokeOpacity="0.75"
            strokeLinecap="round"
          />

          {/* Iconic Desert Scenery Along the Road */}
          {/* 1. Left Oasis Palm Tree on the Dune (x=38, y=162) */}
          <path d="M 38 162 Q 41 148 44 138" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" />
          <path d="M 44 138 Q 34 134 28 140 M 44 138 Q 36 130 32 132 M 44 138 Q 44 128 48 130 M 44 138 Q 52 132 56 136 M 44 138 Q 52 138 54 143" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          {/* Second smaller palm beside it */}
          <path d="M 46 163 Q 49 154 52 147" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 52 147 Q 46 144 43 148 M 52 147 Q 54 142 58 145 M 52 147 Q 57 147 59 151" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />

          {/* 2. Right Midground Camel Silhouette Walking Toward the Horizon (x=148, y=158) */}
          <path d="M 142 158 L 143 151 Q 146 145 150 150 L 154 150 L 156 145 L 159 145" stroke="#fde68a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="148" cy="150" rx="5.5" ry="3.5" fill="#fde68a" />
          <line x1="144" y1="152" x2="144" y2="159" stroke="#fde68a" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="151" y1="152" x2="152" y2="159" stroke="#fde68a" strokeWidth="1.3" strokeLinecap="round" />

          {/* 3. Foreground Iconic Desert Cactus Silhouette on Right Dune (x=156, y=200) */}
          <line x1="156" y1="202" x2="156" y2="180" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 150 192 H 156 M 150 192 V 185" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 162 189 H 156 M 162 189 V 182" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

          {/* 4. Subtle Desert Shrubs / Stones on Left Foreground Dune */}
          <path d="M 32 204 L 29 198 M 32 204 L 32 197 M 32 204 L 35 199" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeOpacity="0.7" />
        </svg>
      )
    };
  }

  if (text.includes('sapiens') || text.includes('স্যাপিয়েন্স')) {
    return {
      bg: 'from-slate-900 via-zinc-900 to-black',
      svg: (
        <svg className="w-full h-full text-sky-400 drop-shadow-[0_0_24px_rgba(56,189,248,0.55)]" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Editorial Cover Frame */}
          <rect x="10" y="10" width="180" height="260" rx="12" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.22" />

          {/* Background Earth Globe & Planetary Meridian Grid */}
          <circle cx="100" cy="98" r="68" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.22" strokeDasharray="3 5" />
          <circle cx="100" cy="98" r="56" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.35" fill="currentColor" fillOpacity="0.04" />
          <ellipse cx="100" cy="98" rx="32" ry="56" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.2" />
          <ellipse cx="100" cy="98" rx="56" ry="20" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.2" />
          <line x1="44" y1="98" x2="156" y2="98" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.2" />

          {/* Mathematically Accurate, Symmetrical 3-Loop DNA Double Helix (y=26 to y=170) */}
          {/* Two-Tone Horizontal Base-Pair Rungs (A-T / C-G Pairs) */}
          {/* Half-Turn 1 (y=26 to 50) */}
          <line x1="76" y1="31" x2="100" y2="31" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
          <line x1="100" y1="31" x2="124" y2="31" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" />
          <line x1="83" y1="40" x2="100" y2="40" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" />
          <line x1="100" y1="40" x2="117" y2="40" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />

          {/* Half-Turn 2 (y=50 to 98, widest at y=74) */}
          <line x1="83" y1="60" x2="100" y2="60" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
          <line x1="100" y1="60" x2="117" y2="60" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" />
          <line x1="75" y1="69" x2="100" y2="69" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="100" y1="69" x2="125" y2="69" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="75" y1="79" x2="100" y2="79" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="100" y1="79" x2="125" y2="79" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="83" y1="88" x2="100" y2="88" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" />
          <line x1="100" y1="88" x2="117" y2="88" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />

          {/* Half-Turn 3 (y=98 to 146, widest at y=122) */}
          <line x1="83" y1="108" x2="100" y2="108" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
          <line x1="100" y1="108" x2="117" y2="108" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" />
          <line x1="75" y1="117" x2="100" y2="117" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="100" y1="117" x2="125" y2="117" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="75" y1="127" x2="100" y2="127" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="100" y1="127" x2="125" y2="127" stroke="#bae6fd" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="83" y1="136" x2="100" y2="136" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" />
          <line x1="100" y1="136" x2="117" y2="136" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />

          {/* Half-Turn 4 (y=146 to 170) */}
          <line x1="83" y1="156" x2="100" y2="156" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />
          <line x1="100" y1="156" x2="117" y2="156" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" />
          <line x1="76" y1="165" x2="100" y2="165" stroke="#bae6fd" strokeWidth="2" strokeLinecap="round" />
          <line x1="100" y1="165" x2="124" y2="165" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" />

          {/* Secondary DNA Backbone Strand (Smooth Sinusoidal Wave) */}
          <path
            d="M 126 26 C 126 48, 74 52, 74 74 C 74 96, 126 100, 126 122 C 126 144, 74 148, 74 170"
            stroke="#bae6fd"
            strokeWidth="3.4"
            strokeLinecap="round"
            fill="none"
          />

          {/* Primary DNA Backbone Strand (Exact Mirror Sinusoidal Wave) */}
          <path
            d="M 74 26 C 74 48, 126 52, 126 74 C 126 96, 74 100, 74 122 C 74 144, 126 148, 126 170"
            stroke="#38bdf8"
            strokeWidth="3.8"
            strokeLinecap="round"
            fill="none"
          />

          {/* Nucleotide Backbone Nodes at Helix Peaks & Crossings */}
          <circle cx="74" cy="26" r="3" fill="#ffffff" />
          <circle cx="126" cy="26" r="3" fill="#bae6fd" />
          <circle cx="126" cy="74" r="3.2" fill="#ffffff" />
          <circle cx="74" cy="74" r="3" fill="#bae6fd" />
          <circle cx="74" cy="122" r="3.2" fill="#ffffff" />
          <circle cx="126" cy="122" r="3" fill="#bae6fd" />
          <circle cx="126" cy="170" r="3" fill="#ffffff" />
          <circle cx="74" cy="170" r="3" fill="#bae6fd" />

          {/* 4 Orbiting Nodes of Human Revolutions Around the Globe */}
          <circle cx="32" cy="98" r="3.5" fill="#38bdf8" />
          <circle cx="168" cy="98" r="3.5" fill="#38bdf8" />

          {/* Lower Cover Composition: Human Evolution & Civilizational Ascent */}
          <path d="M 28 238 Q 100 222 172 238" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.55" strokeLinecap="round" />

          {/* 5 Evolutionary Stages (Rising Silhouette Bars & Connected Nodes) */}
          <line x1="48" y1="233" x2="48" y2="221" stroke="currentColor" strokeWidth="2.2" strokeOpacity="0.45" strokeLinecap="round" />
          <circle cx="48" cy="216" r="2.5" fill="currentColor" fillOpacity="0.5" />

          <line x1="74" y1="229" x2="74" y2="213" stroke="currentColor" strokeWidth="2.4" strokeOpacity="0.6" strokeLinecap="round" />
          <circle cx="74" cy="208" r="2.8" fill="currentColor" fillOpacity="0.65" />

          <line x1="100" y1="227" x2="100" y2="207" stroke="currentColor" strokeWidth="2.6" strokeOpacity="0.75" strokeLinecap="round" />
          <circle cx="100" cy="201" r="3" fill="#7dd3fc" />

          <line x1="126" y1="229" x2="126" y2="203" stroke="#7dd3fc" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="126" cy="197" r="3.2" fill="#bae6fd" />

          <line x1="152" y1="233" x2="152" y2="199" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
          <circle cx="152" cy="192" r="3.8" fill="#ffffff" />

          {/* Trajectory Line of Cognitive Progress */}
          <path d="M 48 216 L 74 208 L 100 201 L 126 197 L 152 192" stroke="#7dd3fc" strokeWidth="1.2" strokeDasharray="2 3" strokeOpacity="0.7" />
        </svg>
      )
    };
  }

  if (text.includes('think') || text.includes('থিঙ্ক')) {
    return {
      bg: 'from-yellow-950 via-amber-950 to-slate-950',
      svg: (
        <svg className="w-full h-full text-yellow-400 drop-shadow-[0_0_24px_rgba(250,204,21,0.55)]" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Editorial Cover Frame */}
          <rect x="10" y="10" width="180" height="260" rx="12" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.22" />

          {/* Upper Focal Illustration: Radiant Lightbulb of Vision, Golden Crown & 13 Rays */}
          <circle cx="100" cy="90" r="66" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.24" strokeDasharray="4 4" />
          <circle cx="100" cy="90" r="52" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.2" />

          {/* Sunburst Rays of Idea & Burning Desire */}
          <path d="M 100 16 V 26 M 136 24 L 130 34 M 64 24 L 70 34 M 164 50 L 154 56 M 36 50 L 46 56 M 174 88 H 162 M 26 88 H 38 M 162 124 L 152 118 M 38 124 L 48 118" stroke="#fef08a" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.8" />

          {/* Lightbulb Glass Chamber */}
          <path d="M 78 136 L 70 104 A 38 38 0 1 1 130 104 L 122 136 Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />

          {/* Bulb Screw Base */}
          <rect x="78" y="140" width="44" height="6" rx="3" fill="currentColor" fillOpacity="0.6" />
          <rect x="82" y="149" width="36" height="6" rx="3" fill="currentColor" fillOpacity="0.5" />
          <path d="M 90 158 H 110 L 105 165 H 95 Z" fill="#fef08a" />

          {/* Golden Crown / Diamond Filament Inside the Bulb */}
          <polygon points="100,54 120,80 100,108 80,80" fill="currentColor" fillOpacity="0.2" stroke="#fef08a" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M 86 86 L 91 70 L 100 79 L 109 70 L 114 86 Z" fill="#fef08a" fillOpacity="0.85" stroke="#ffffff" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M 90 136 V 114 L 96 104 M 110 136 V 114 L 104 104" stroke="#fef08a" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

          {/* Classical Laurel Wreath Framing the Bulb */}
          <path d="M 52 128 C 36 100, 40 66, 62 44" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.55" strokeLinecap="round" strokeDasharray="5 4" />
          <path d="M 148 128 C 164 100, 160 66, 138 44" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.55" strokeLinecap="round" strokeDasharray="5 4" />

          {/* Lower Cover Composition: Monumental 3D Pyramid Steps of Riches */}
          <path d="M 78 190 H 122 L 128 204 H 72 Z" fill="#fef08a" fillOpacity="0.45" stroke="#fef08a" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M 62 210 H 138 L 146 226 H 54 Z" fill="currentColor" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M 46 232 H 154 L 164 248 H 36 Z" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="100" cy="178" r="3.5" fill="#ffffff" />
        </svg>
      )
    };
  }

  if (text.includes('psychology of money') || text.includes('সাইকোলজি অফ মানি')) {
    return {
      bg: 'from-emerald-900 via-green-950 to-slate-950',
      svg: (
        <svg className="w-full h-full text-emerald-400 drop-shadow-[0_0_24px_rgba(52,211,153,0.55)]" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="180" height="260" rx="12" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.22" />
          {/* Upper Focal: Mind vs. Market Behavior — Dual Balance of Human Psychology & Time Compounding */}
          <circle cx="100" cy="88" r="62" stroke="currentColor" strokeWidth="1" strokeOpacity="0.25" strokeDasharray="4 4" />
          <circle cx="100" cy="88" r="46" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.45" fill="currentColor" fillOpacity="0.07" />
          {/* Clock Marks Around the Ring (Time is the Ultimate Force of Compounding) */}
          <path d="M 100 30 V 38 M 100 138 V 146 M 42 88 H 50 M 150 88 H 158 M 59 47 L 65 53 M 141 47 L 135 53 M 59 129 L 65 123 M 141 129 L 135 123" stroke="#a7f3d0" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.65" />
          {/* Iconic Balance Scale of Greed/Fear vs. Patience/Enough */}
          <line x1="100" y1="46" x2="100" y2="124" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="60" y1="72" x2="140" y2="72" stroke="#6ee7b7" strokeWidth="2" strokeLinecap="round" />
          {/* Left Pan: Time / Hourglass */}
          <path d="M 60 72 L 50 94 H 70 Z" stroke="currentColor" strokeWidth="1.3" fill="currentColor" fillOpacity="0.15" />
          <path d="M 48 94 Q 60 104 72 94 Z" fill="#6ee7b7" fillOpacity="0.6" />
          {/* Right Pan: Golden Coin of "Enough" */}
          <path d="M 140 72 L 130 94 H 150 Z" stroke="currentColor" strokeWidth="1.3" fill="currentColor" fillOpacity="0.15" />
          <circle cx="140" cy="88" r="7" fill="#fef08a" fillOpacity="0.85" stroke="#ffffff" strokeWidth="1.2" />
          {/* Central Currency & Mind Emblem */}
          <circle cx="100" cy="72" r="9" fill="#064e3b" stroke="#ffffff" strokeWidth="2" />
          <path d="M 100 66 V 78 M 96 69 H 103 C 105 69 105 72 100 72 C 95 72 95 75 97 75 H 104" stroke="#fef08a" strokeWidth="1.6" strokeLinecap="round" />
          {/* Lower Scene: Snowball of Compounding Growth & Oak Tree Sprout Over Decades */}
          <line x1="28" y1="246" x2="172" y2="246" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.45" strokeLinecap="round" />
          <rect x="38" y="232" width="12" height="14" rx="2" fill="currentColor" fillOpacity="0.25" />
          <rect x="60" y="224" width="12" height="22" rx="2" fill="currentColor" fillOpacity="0.35" />
          <rect x="82" y="212" width="12" height="34" rx="2" fill="currentColor" fillOpacity="0.5" />
          <rect x="104" y="194" width="12" height="52" rx="2" fill="currentColor" fillOpacity="0.65" />
          <rect x="126" y="170" width="12" height="76" rx="2" fill="#6ee7b7" fillOpacity="0.8" />
          <rect x="148" y="140" width="14" height="106" rx="2.5" fill="#ffffff" fillOpacity="0.92" />
          {/* Exponential Compounding Trajectory Curve */}
          <path d="M 36 226 Q 96 220 128 166 T 155 130" stroke="#fef08a" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="155" cy="130" r="4" fill="#fef08a" stroke="#ffffff" strokeWidth="1.2" />
        </svg>
      )
    };
  }

  if (text.includes('ikigai') || text.includes('ইকিগাই')) {
    return {
      bg: 'from-rose-950 via-pink-950 to-slate-950',
      svg: (
        <svg className="w-full h-full text-rose-400 drop-shadow-[0_0_24px_rgba(251,113,133,0.55)]" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="180" height="260" rx="12" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.22" />
          {/* Outer Zen Enso Brush Circle */}
          <path d="M 156 68 A 64 64 0 1 0 162 104" stroke="currentColor" strokeWidth="2.2" strokeOpacity="0.35" strokeLinecap="round" />
          {/* 4 Intersecting Ikigai Circles (What You Love, What You Are Good At, What the World Needs, What You Can Get Paid For) */}
          <circle cx="100" cy="64" r="32" stroke="#fda4af" strokeWidth="1.8" strokeOpacity="0.85" fill="currentColor" fillOpacity="0.12" />
          <circle cx="100" cy="116" r="32" stroke="#fda4af" strokeWidth="1.8" strokeOpacity="0.85" fill="currentColor" fillOpacity="0.12" />
          <circle cx="74" cy="90" r="32" stroke="#fda4af" strokeWidth="1.8" strokeOpacity="0.85" fill="currentColor" fillOpacity="0.12" />
          <circle cx="126" cy="90" r="32" stroke="#fda4af" strokeWidth="1.8" strokeOpacity="0.85" fill="currentColor" fillOpacity="0.12" />
          {/* 4 Outer Petal Symbols */}
          <circle cx="100" cy="46" r="2.5" fill="#fef08a" />
          <circle cx="100" cy="134" r="2.5" fill="#fef08a" />
          <circle cx="56" cy="90" r="2.5" fill="#fef08a" />
          <circle cx="144" cy="90" r="2.5" fill="#fef08a" />
          {/* Glowing Center Ikigai Blossom & Life Purpose Spark */}
          <polygon points="100,76 104,86 114,90 104,94 100,104 96,94 86,90 96,86" fill="#ffffff" stroke="#fef08a" strokeWidth="1" />
          <circle cx="100" cy="90" r="3" fill="#f43f5e" />
          {/* Lower Scene: Okinawa Sunrise, Mount Fuji Silhouette, Sacred Torii Gate & Sakura Branch */}
          <path d="M 22 242 L 66 196 L 86 214 L 116 184 L 178 242 Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.4" strokeLinejoin="round" />
          {/* Sacred Torii Gate */}
          <path d="M 54 192 Q 100 182 146 192" stroke="#fda4af" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="64" y1="202" x2="136" y2="202" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="76" y1="190" x2="73" y2="242" stroke="#fda4af" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="124" y1="190" x2="127" y2="242" stroke="#fda4af" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="100" y1="188" x2="100" y2="202" stroke="#fda4af" strokeWidth="2" />
          {/* Tranquil Water Ripples of Flow State */}
          <line x1="28" y1="242" x2="172" y2="242" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.55" strokeLinecap="round" />
          <line x1="56" y1="250" x2="144" y2="250" stroke="#fda4af" strokeWidth="1.2" strokeOpacity="0.45" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('deep work') || text.includes('ডিপ ওয়ার্ক')) {
    return {
      bg: 'from-indigo-950 via-blue-950 to-slate-950',
      svg: (
        <svg className="w-full h-full text-blue-400 drop-shadow-[0_0_24px_rgba(96,165,250,0.55)]" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="10" width="180" height="260" rx="12" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.22" />
          {/* Outer Distraction Noise Deflected by Deep Focus Shield */}
          <path d="M 26 52 L 42 64 M 30 116 L 44 106 M 174 52 L 158 64 M 170 116 L 156 106" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.35" strokeLinecap="round" strokeDasharray="2 3" />
          {/* Concentric Laser-Focus Shield & Prism Lens */}
          <circle cx="100" cy="86" r="58" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.3" strokeDasharray="4 4" />
          <circle cx="100" cy="86" r="44" stroke="#93c5fd" strokeWidth="1.8" strokeOpacity="0.55" fill="currentColor" fillOpacity="0.08" />
          <circle cx="100" cy="86" r="28" stroke="currentColor" strokeWidth="2.4" strokeOpacity="0.8" fill="currentColor" fillOpacity="0.15" />
          {/* Laser Beam Converging Into Single Diamond Point of Cognitive Mastery */}
          <polygon points="100,66 116,86 100,106 84,86" fill="#93c5fd" fillOpacity="0.35" stroke="#ffffff" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="100" cy="86" r="6" fill="#ffffff" />
          {/* Precision Crosshairs */}
          <line x1="100" y1="20" x2="100" y2="38" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="100" y1="134" x2="100" y2="152" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="34" y1="86" x2="52" y2="86" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="148" y1="86" x2="166" y2="86" stroke="#93c5fd" strokeWidth="2.2" strokeLinecap="round" />
          {/* Vertical Laser Beam Connecting Focus Lens to Deep Time Hourglass */}
          <line x1="100" y1="106" x2="100" y2="176" stroke="#ffffff" strokeWidth="1.6" strokeDasharray="3 3" strokeOpacity="0.8" />
          {/* Lower Deep Time Hourglass & Focused Study Sanctuary */}
          <polygon points="74,176 126,176 100,210" fill="currentColor" fillOpacity="0.2" stroke="#93c5fd" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="100,210 126,244 74,244" fill="#93c5fd" fillOpacity="0.3" stroke="#93c5fd" strokeWidth="1.8" strokeLinejoin="round" />
          {/* Falling Sand of Uninterrupted Deep Work Hours */}
          <polygon points="86,188 114,188 100,206" fill="#ffffff" fillOpacity="0.6" />
          <line x1="100" y1="208" x2="100" y2="234" stroke="#ffffff" strokeWidth="1.8" strokeDasharray="2 2" />
          <path d="M 80 242 Q 100 226 120 242 Z" fill="#ffffff" fillOpacity="0.85" />
          <line x1="66" y1="176" x2="134" y2="176" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="66" y1="244" x2="134" y2="244" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('search for meaning') || text.includes('mans-search') || text.includes('ম্যানস সার্চ')) {
    return {
      bg: 'from-slate-950 via-amber-950 to-stone-950',
      svg: (
        <svg className="w-full h-full text-amber-300 drop-shadow-[0_0_24px_rgba(252,211,77,0.5)]" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Editorial Cover Frame */}
          <rect x="10" y="10" width="180" height="260" rx="12" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.22" />

          {/* Upper Sky: The 3 Guiding Stars of Logotherapy (1. Creative Work, 2. Love & Experience, 3. Courage in Suffering) */}
          <path d="M 52 38 L 54 44 L 60 46 L 54 48 L 52 54 L 50 48 L 44 46 L 50 44 Z" fill="#fef08a" fillOpacity="0.9" />
          <path d="M 100 20 L 103 28 L 111 31 L 103 34 L 100 42 L 97 34 L 89 31 L 97 28 Z" fill="#ffffff" />
          <path d="M 148 38 L 150 44 L 156 46 L 150 48 L 148 54 L 146 48 L 140 46 L 146 44 Z" fill="#fef08a" fillOpacity="0.9" />
          <path d="M 56 46 Q 100 26 144 46" stroke="#fde68a" strokeWidth="0.9" strokeDasharray="3 3" strokeOpacity="0.55" />

          {/* Radiant Halo & Sunbeams of Tragic Optimism Piercing the Dark Night */}
          <circle cx="100" cy="88" r="52" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.25" strokeDasharray="4 4" />
          <circle cx="100" cy="88" r="36" fill="currentColor" fillOpacity="0.09" stroke="#fde68a" strokeWidth="1" strokeOpacity="0.35" />
          <path d="M 100 46 V 54 M 64 56 L 71 63 M 136 56 L 129 63 M 44 88 H 54 M 156 88 H 146 M 58 118 L 66 112 M 142 118 L 134 112" stroke="#fef08a" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.75" />

          {/* Iconic Beacon Lantern of Meaning & Ascending Dove of Inner Freedom */}
          {/* Lantern Top Ring & Cap */}
          <circle cx="100" cy="56" r="3.5" stroke="#fef08a" strokeWidth="1.4" />
          <path d="M 86 64 L 100 58 L 114 64 Z" fill="currentColor" fillOpacity="0.45" stroke="#fde68a" strokeWidth="1.4" strokeLinejoin="round" />
          {/* Lantern Glass Body */}
          <path d="M 88 64 H 112 L 108 96 H 92 Z" fill="currentColor" fillOpacity="0.16" stroke="#fde68a" strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="86" y="96" width="28" height="5" rx="2" fill="#fde68a" fillOpacity="0.75" />
          {/* Living Flame of Purpose Inside the Lantern */}
          <path d="M 100 69 C 107 78, 108 88, 100 94 C 92 88, 93 78, 100 69 Z" fill="#fef08a" />
          <circle cx="100" cy="86" r="2.8" fill="#ffffff" />

          {/* Rising Wings of the Unfettered Human Spirit Embracing the Lantern */}
          <path d="M 88 94 C 62 90, 48 74, 48 56 C 60 68, 72 78, 88 84 Z" fill="currentColor" fillOpacity="0.2" stroke="#fde68a" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M 112 94 C 138 90, 152 74, 152 56 C 140 68, 128 78, 112 84 Z" fill="currentColor" fillOpacity="0.2" stroke="#fde68a" strokeWidth="1.5" strokeLinejoin="round" />

          {/* Midground: Oppressive Camp Fence Posts & Double Barbed Wire — Snapped & Broken Open in the Center */}
          {/* Left & Right Dark Fence Posts */}
          <path d="M 24 128 V 182 L 32 174 M 176 128 V 182 L 168 174" stroke="currentColor" strokeWidth="2.4" strokeOpacity="0.55" strokeLinecap="round" strokeLinejoin="round" />
          {/* Upper & Lower Barbed Wire Strands (Broken in Center from x=72 to x=128) */}
          <path d="M 24 142 H 68 L 75 137 M 176 142 H 132 L 125 137" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.65" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 24 162 H 64 L 72 167 M 176 162 H 136 L 128 167" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.65" strokeLinecap="round" strokeLinejoin="round" />
          {/* Barbs on Left & Right Wire */}
          <path d="M 38 138 L 44 146 M 44 138 L 38 146 M 54 138 L 60 146 M 60 138 L 54 146" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.7" strokeLinecap="round" />
          <path d="M 140 138 L 146 146 M 146 138 L 140 146 M 156 138 L 162 146 M 162 138 L 156 146" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.7" strokeLinecap="round" />
          <path d="M 42 158 L 48 166 M 48 158 L 42 166 M 152 158 L 158 166 M 158 158 L 152 166" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.7" strokeLinecap="round" />
          {/* Glowing Sparks Where the Chains/Wire Break Open */}
          <circle cx="77" cy="148" r="2" fill="#fef08a" />
          <circle cx="123" cy="148" r="2" fill="#fef08a" />

          {/* Center Foreground: Silhouette of a Human Standing Tall in Inner Freedom Looking Up at the Light */}
          <circle cx="100" cy="138" r="6.5" fill="#fef08a" stroke="#ffffff" strokeWidth="1.2" />
          {/* Uplifted Arms & Dignified Posture */}
          <path d="M 78 130 Q 90 144 100 146 Q 110 144 122 130" stroke="#fef08a" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 94 146 H 106 L 109 178 H 91 Z" fill="#fde68a" fillOpacity="0.85" />
          {/* Glowing Heart of Inner Choice Inside the Figure */}
          <circle cx="100" cy="156" r="2.6" fill="#ffffff" />
          <path d="M 95 178 L 92 202 M 105 178 L 108 202" stroke="#fde68a" strokeWidth="2.4" strokeLinecap="round" />

          {/* Lower Landscape: Dark Valley Mountains & The Golden Path of Meaning Leading to Dawn */}
          <polygon points="16,252 46,204 82,252" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.5" strokeLinejoin="round" />
          <polygon points="118,252 154,202 184,252" fill="currentColor" fillOpacity="0.16" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.5" strokeLinejoin="round" />
          {/* Rising Dawn Arc Behind the Valley */}
          <path d="M 76 226 A 26 26 0 0 1 124 226" stroke="#fef08a" strokeWidth="1.4" strokeOpacity="0.65" fill="#fef08a" fillOpacity="0.12" />
          {/* Golden Perspective Road of Purpose */}
          <path d="M 68 252 L 92 202 H 108 L 132 252 Z" fill="#fef08a" fillOpacity="0.18" />
          <path d="M 68 252 L 92 202 M 132 252 L 108 202" stroke="#fde68a" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="100" y1="250" x2="100" y2="206" stroke="#ffffff" strokeWidth="1.3" strokeDasharray="4 4" strokeOpacity="0.85" />
          <line x1="16" y1="252" x2="184" y2="252" stroke="currentColor" strokeWidth="1.6" strokeOpacity="0.55" strokeLinecap="round" />
        </svg>
      )
    };
  }

  if (text.includes('meditations') || text.includes('মেডিটেশনস') || text.includes('marcus') || text.includes('মার্কাস')) {
    return {
      bg: 'from-[#1a1625] via-[#2d243b] to-[#110e18]',
      svg: (
        <svg className="w-full h-full text-amber-300 drop-shadow-[0_0_24px_rgba(251,191,36,0.42)]" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer Imperial Frame */}
          <rect x="8" y="8" width="184" height="264" rx="12" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.26" />
          <rect x="14" y="14" width="172" height="252" rx="8" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.16" strokeDasharray="4 4" />

          {/* External Chaos Waves Outside the Circle of Control (Swirling Storms That Cannot Touch the Inner Mind) */}
          <path d="M 22 64 Q 30 50 40 56 M 178 64 Q 170 50 160 56 M 20 104 Q 28 118 38 112 M 180 104 Q 172 118 162 112" stroke="currentColor" strokeWidth="1.3" strokeOpacity="0.32" strokeLinecap="round" />

          {/* The Stoic "Circle of Control" & Inner Citadel Boundary (দুর্ভেদ্য মনের দুর্গ) */}
          <circle cx="100" cy="86" r="58" stroke="currentColor" strokeWidth="1" strokeOpacity="0.28" strokeDasharray="4 4" />
          <circle cx="100" cy="86" r="46" stroke="#fde68a" strokeWidth="2" strokeOpacity="0.7" fill="currentColor" fillOpacity="0.08" />
          <circle cx="100" cy="86" r="38" stroke="#fef3c7" strokeWidth="0.8" strokeOpacity="0.35" />

          {/* Classical Sculpted Bust / Profile of Philosopher-Emperor Marcus Aurelius Inside the Inner Citadel */}
          {/* Emperor Draped Shoulders & Tunic */}
          <path d="M 72 122 C 76 108, 124 108, 128 122 Z" fill="currentColor" fillOpacity="0.28" stroke="#fde68a" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M 80 112 Q 100 122 120 112" stroke="#fde68a" strokeWidth="1.2" strokeOpacity="0.7" />
          {/* Classical Sculpted Head & Stoic Beard Silhouette */}
          <path d="M 88 108 V 98 C 84 94, 84 82, 86 72 C 88 60, 112 60, 114 72 C 117 82, 116 94, 112 98 V 108 Z" fill="currentColor" fillOpacity="0.22" stroke="#fef3c7" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Glowing Hegemonikon (Ruling Center of Reason & Calm Mind) at the Emperor's Forehead/Mind */}
          <circle cx="100" cy="76" r="10" fill="#fbbf24" fillOpacity="0.25" />
          <path d="M 100 64 L 103 73 L 112 76 L 103 79 L 100 88 L 97 79 L 88 76 L 97 73 Z" fill="#ffffff" stroke="#fbbf24" strokeWidth="1" />
          <circle cx="100" cy="76" r="2.5" fill="#d97706" />

          {/* Imperial Golden Laurel Wreath Framing the Inner Citadel */}
          <path d="M 100 134 C 66 130 50 104 54 72 C 56 56 66 44 78 38" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
          <path d="M 100 134 C 134 130 150 104 146 72 C 144 56 134 44 122 38" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
          {/* Laurel Leaves Left & Right */}
          <path d="M 64 116 Q 52 112 56 104 Q 64 108 64 116 Z" fill="currentColor" fillOpacity="0.75" />
          <path d="M 56 98 Q 44 92 50 84 Q 58 90 56 98 Z" fill="currentColor" fillOpacity="0.75" />
          <path d="M 55 78 Q 45 70 53 62 Q 60 70 55 78 Z" fill="currentColor" fillOpacity="0.75" />
          <path d="M 62 58 Q 56 48 65 43 Q 69 52 62 58 Z" fill="currentColor" fillOpacity="0.75" />
          <path d="M 136 116 Q 148 112 144 104 Q 136 108 136 116 Z" fill="currentColor" fillOpacity="0.75" />
          <path d="M 144 98 Q 156 92 150 84 Q 142 90 144 98 Z" fill="currentColor" fillOpacity="0.75" />
          <path d="M 145 78 Q 155 70 147 62 Q 140 70 145 78 Z" fill="currentColor" fillOpacity="0.75" />
          <path d="M 138 58 Q 144 48 135 43 Q 131 52 138 58 Z" fill="currentColor" fillOpacity="0.75" />

          {/* Lower Architectural Scene: The 4 Pillars of Stoic Virtue + Scales of Justice + Memento Mori Hourglass */}
          {/* Roman Stoa Pediment with Amor Fati Flame Emblem Inside */}
          <polygon points="32,172 100,146 168,172" fill="currentColor" fillOpacity="0.16" stroke="#fde68a" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="46,169 100,151 154,169" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.45" />
          <circle cx="100" cy="161" r="4.5" fill="#fef08a" />
          <rect x="30" y="172" width="140" height="6" rx="1.5" fill="currentColor" fillOpacity="0.28" stroke="#fde68a" strokeWidth="1.2" />

          {/* 4 Fluted Marble Columns (Wisdom, Justice, Courage, Temperance) Framing the Center Sanctuary */}
          <g stroke="#fde68a" strokeWidth="1.3">
            {/* Column 1 - Wisdom (প্রজ্ঞা) */}
            <rect x="36" y="178" width="13" height="66" fill="currentColor" fillOpacity="0.16" />
            <line x1="40.5" y1="181" x2="40.5" y2="241" strokeOpacity="0.45" strokeWidth="0.8" />
            <line x1="44.5" y1="181" x2="44.5" y2="241" strokeOpacity="0.45" strokeWidth="0.8" />
            {/* Column 2 - Justice (ন্যায়বিচার) */}
            <rect x="60" y="178" width="13" height="66" fill="currentColor" fillOpacity="0.16" />
            <line x1="64.5" y1="181" x2="64.5" y2="241" strokeOpacity="0.45" strokeWidth="0.8" />
            <line x1="68.5" y1="181" x2="68.5" y2="241" strokeOpacity="0.45" strokeWidth="0.8" />
            {/* Column 3 - Courage (সাহস) */}
            <rect x="127" y="178" width="13" height="66" fill="currentColor" fillOpacity="0.16" />
            <line x1="131.5" y1="181" x2="131.5" y2="241" strokeOpacity="0.45" strokeWidth="0.8" />
            <line x1="135.5" y1="181" x2="135.5" y2="241" strokeOpacity="0.45" strokeWidth="0.8" />
            {/* Column 4 - Temperance (আত্মসংযম) */}
            <rect x="151" y="178" width="13" height="66" fill="currentColor" fillOpacity="0.16" />
            <line x1="155.5" y1="181" x2="155.5" y2="241" strokeOpacity="0.45" strokeWidth="0.8" />
            <line x1="159.5" y1="181" x2="159.5" y2="241" strokeOpacity="0.45" strokeWidth="0.8" />
          </g>

          {/* Center Sanctuary Between Columns: Memento Mori Hourglass & Scales of Equanimity */}
          <line x1="84" y1="190" x2="116" y2="190" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <line x1="84" y1="234" x2="116" y2="234" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <polygon points="88,190 112,190 100,212" fill="currentColor" fillOpacity="0.25" stroke="#fde68a" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="100,212 112,234 88,234" fill="#fef08a" fillOpacity="0.35" stroke="#fde68a" strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="100" cy="212" r="2" fill="#ffffff" />
          <path d="M 92 232 Q 100 222 108 232 Z" fill="#fef08a" />

          {/* Temple Steps / Unshakeable Stoic Foundation */}
          <rect x="28" y="244" width="144" height="6" rx="1.5" fill="currentColor" fillOpacity="0.28" stroke="#fde68a" strokeWidth="1.3" />
          <rect x="22" y="250" width="156" height="7" rx="2" fill="currentColor" fillOpacity="0.38" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      )
    };
  }

  if (text.includes('7 habits') || text.includes('7-habits') || text.includes('৭ হ্যাবিটস') || text.includes('covey') || text.includes('কোভি')) {
    return {
      bg: 'from-[#071f29] via-[#0d3b4c] to-[#05151d]',
      svg: (
        <svg className="w-full h-full text-cyan-300 drop-shadow-[0_0_24px_rgba(34,211,238,0.45)]" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer Editorial Frame */}
          <rect x="8" y="8" width="184" height="264" rx="12" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.26" />

          {/* Habit 7: Outer Continuous Renewal Halo ("Sharpen the Saw" — Physical, Spiritual, Mental, Social) */}
          <circle cx="100" cy="98" r="70" stroke="#fbbf24" strokeWidth="1.6" strokeOpacity="0.6" strokeDasharray="6 4" />
          <circle cx="100" cy="98" r="60" stroke="currentColor" strokeWidth="1" strokeOpacity="0.28" />
          {/* 4 Renewal Dimension Diamonds on the Outer Ring */}
          <polygon points="100,23 104,28 100,33 96,28" fill="#fef08a" />
          <polygon points="175,98 170,102 165,98 170,94" fill="#67e8f9" />
          <polygon points="25,98 30,102 35,98 30,94" fill="#67e8f9" />

          {/* The Iconic "Tree of the 7 Habits" (Growing Inside-Out from Deep Roots of Character to Synergy Canopy) */}
          {/* Lush Canopy Outline (Public Victory & Synergy) */}
          <path d="M 100 38 C 134 38, 156 60, 150 90 C 146 110, 130 122, 112 126 H 88 C 70 122, 54 110, 50 90 C 44 60, 66 38, 100 38 Z" fill="currentColor" fillOpacity="0.14" stroke="#67e8f9" strokeWidth="1.8" strokeLinejoin="round" />

          {/* Tree Trunk & Spreading Branches Connecting the 7 Habits */}
          <path d="M 92 184 C 95 162, 96 142, 96 116 H 104 C 104 142, 105 162, 108 184 Z" fill="#fde68a" fillOpacity="0.35" stroke="#fde68a" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Inner Branches Reaching to the 7 Habit Nodes */}
          <path d="M 100 122 V 50 M 100 112 L 68 94 M 100 112 L 132 94 M 100 90 L 66 66 M 100 90 L 134 66" stroke="#fde68a" strokeWidth="1.6" strokeLinecap="round" />

          {/* Embedded Compass of Vision & First Things First on the Trunk Core (Inside-Out Principle Center) */}
          <circle cx="100" cy="122" r="11" fill="#071f29" stroke="#fef08a" strokeWidth="1.6" />
          <polygon points="100,113 103,120 110,122 103,124 100,131 97,124 90,122 97,120" fill="#ffffff" />

          {/* Exactly 7 Glowing Golden Fruits / Beacons of the 7 Habits in the Canopy */}
          {/* Habits 1, 2, 3 (Private Victory — Lower Canopy Trio: Be Proactive, Begin with the End in Mind, Put First Things First) */}
          <circle cx="68" cy="94" r="6.5" fill="#fef08a" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="100" cy="88" r="7" fill="#ffffff" stroke="#22d3ee" strokeWidth="1.8" />
          <circle cx="132" cy="94" r="6.5" fill="#fef08a" stroke="#ffffff" strokeWidth="1.5" />
          {/* Habits 4, 5, 6 (Public Victory — Upper Canopy Trio: Think Win-Win, Seek First to Understand, Synergize) */}
          <circle cx="66" cy="66" r="6.5" fill="#67e8f9" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="100" cy="68" r="6.5" fill="#67e8f9" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="134" cy="66" r="6.5" fill="#67e8f9" stroke="#ffffff" strokeWidth="1.5" />
          {/* Habit 7 (Zenith Crown — Sharpen the Saw / Continuous Renewal) */}
          <circle cx="100" cy="48" r="8" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.8" />
          <circle cx="100" cy="48" r="3" fill="#ffffff" />

          {/* Ground Line Separating Visible Success ("Above Ground") from Character Ethic Roots ("Inside-Out Foundation") */}
          <path d="M 24 184 Q 100 178 176 184" stroke="#67e8f9" strokeWidth="2" strokeLinecap="round" />

          {/* Deep Underground Roots of Character Ethic & Timeless Principles (সততা ও নীতির গভীর শিকড়) */}
          <path d="M 96 184 C 88 200, 70 212, 48 220 M 98 184 C 92 204, 82 222, 70 234 M 100 184 V 236 M 102 184 C 108 204, 118 222, 130 234 M 104 184 C 112 200, 130 212, 152 220" stroke="#fde68a" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.8" />

          {/* Lower Foundation: The 3-Step Maturity Continuum Staircase (Dependence -> Independence -> Interdependence) */}
          <rect x="34" y="246" width="132" height="7" rx="2" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.2" />
          <rect x="52" y="238" width="96" height="7" rx="2" fill="currentColor" fillOpacity="0.32" stroke="#67e8f9" strokeWidth="1.2" />
          <rect x="72" y="230" width="56" height="7" rx="2" fill="#fbbf24" fillOpacity="0.3" stroke="#fde68a" strokeWidth="1.3" />
        </svg>
      )
    };
  }

  return {
    bg: 'from-slate-900 via-slate-800 to-black',
    svg: (
      <svg className="w-full h-full text-slate-300 drop-shadow-[0_0_20px_rgba(203,213,225,0.45)]" viewBox="0 0 200 280" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="10" width="180" height="260" rx="12" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.22" />
        <path d="M 40 52 Q 70 40 100 52 Q 130 40 160 52 V 156 Q 130 144 100 156 Q 70 144 40 156 Z" stroke="currentColor" strokeWidth="2.2" fill="currentColor" fillOpacity="0.1" />
        <path d="M 100 46 V 156" stroke="currentColor" strokeWidth="2.2" strokeOpacity="0.65" />
        <path d="M 52 72 Q 75 64 88 70 M 52 92 Q 75 84 88 90 M 52 112 Q 75 104 88 110 M 52 132 Q 75 124 88 130" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M 148 72 Q 125 64 112 70 M 148 92 Q 125 84 112 90 M 148 112 Q 125 104 112 110 M 148 132 Q 125 124 112 130" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="100" cy="208" r="18" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
        <polygon points="100,196 108,216 92,216" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    )
  };
};

export const BookSummariesScreen: React.FC<Props> = ({ 
  onBack, 
  customFacts, 
  isLoading,
  onSignInClick,
  selectedBookId,
}) => {
  const { language, favorites, onToggleFavorite, readItemIds, onToggleRead, setIsSearching, onShowToast } = useContext(AppContext);
  const { user } = useContext(AuthContext);
  const isBn = language === 'bn';
  const text = BOOK_TEXT[language] || BOOK_TEXT.en;

  const [searchQuery, setSearchQuery] = useState('');
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [selectedBook, setSelectedBook] = useState<Fact | null>(null);
  const [activeMenuId, setActiveMenuId] = useState<string | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [translatedTextMap, setTranslatedTextMap] = useState<Record<string, string>>({});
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

  const handleOpenBook = (book: Fact) => {
    setSelectedBook(book);
  };

  const handleShareBook = (book: Fact, name?: string, subtitle?: string, summaryText?: string) => {
    const isBn = language === 'bn';
    const bookName = cleanDisplayText(name || getVal(book.title, book.id, 'title') || book.id);
    const author = cleanDisplayText(subtitle || getVal(book.subtitle, book.id, 'subtitle') || getVal(book.bookDetail?.authorName, book.id, 'author'));
    const desc = cleanDisplayText(summaryText || getVal(book.text));
    const footer = isBn ? 'আরো তথ্য জানতে ডাউনলোড করুন Novafact app' : 'Download Novafact app to learn more';
    
    const lines: string[] = [bookName];
    if (author) lines.push(author);
    if (desc) lines.push(desc.slice(0, 300) + '...');
    lines.push('');
    lines.push(footer);
    
    const shareText = lines.join('\n');
    if (navigator.share) {
      navigator.share({ title: `Novafact - ${bookName}`, text: shareText }).catch(() => {});
    } else {
      navigator.clipboard.writeText(shareText);
      onShowToast(isBn ? 'বইয়ের সারসংক্ষেপ কপি করা হয়েছে!' : 'Book summary copied!');
    }
  };

  useEffect(() => {
    if (selectedBookId && customFacts.length > 0) {
      const found = customFacts.find(f => f.id === selectedBookId);
      if (found) {
        handleOpenBook(found);
      }
    }
  }, [selectedBookId, customFacts]);

  const books = customFacts.filter(f => {
    if (!f.category || typeof f.category !== 'string') return false;
    const cat = f.category.toLowerCase();
    return cat === 'book summaries' || 
           cat === 'বইয়ের সারসংক্ষেপ' ||
           cat.includes('book') ||
           cat.includes('বই');
  });

  const getVal = (valueObj: any, bookId?: string, field?: string) => {
    if (bookId && field) {
      const mlDetailVal = getMultilingualBookDetail(bookId, field as any, language);
      if (mlDetailVal) return mlDetailVal;
      if (MULTILINGUAL_BOOKS[bookId]) {
        const ml = (MULTILINGUAL_BOOKS[bookId] as any)[field];
        if (ml && ml[language]) return ml[language];
      }
    }
    if (!valueObj) return '';
    if (typeof valueObj === 'string') return valueObj;
    if (valueObj[language]) return valueObj[language];
    return valueObj.en || valueObj.bn || Object.values(valueObj).find((v: any) => typeof v === 'string' && v.trim()) || '';
  };

  const filtered = books.filter(b => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    const titleEn = typeof b.title === 'string' ? b.title.toLowerCase() : (b.title?.en?.toLowerCase() || '');
    const titleBn = typeof b.title === 'string' ? b.title.toLowerCase() : (b.title?.bn?.toLowerCase() || '');
    const titleLoc = getVal(b.title, b.id, 'title').toLowerCase();
    const subtitleLoc = (getVal(b.subtitle, b.id, 'subtitle') || getVal(b.bookDetail?.authorName, b.id, 'author')).toLowerCase();
    return titleEn.includes(q) || titleBn.includes(q) || titleLoc.includes(q) || subtitleLoc.includes(q);
  });

  const renderDetailRow = (label: string, valueObj: any, fieldKey?: string) => {
    const val = cleanDisplayText(getVal(valueObj, activeBook?.id, fieldKey));
    if (!val) return null;
    return (
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-2 border-b border-slate-50 dark:border-slate-800/50 last:border-0">
        <dt className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</dt>
        <dd className="text-sm font-medium text-slate-800 dark:text-slate-200 sm:col-span-2">{val}</dd>
      </div>
    );
  };

  const activeBook = selectedBook ? (books.find(b => b.id === selectedBook.id) || selectedBook) : null;
  const { 
    headerClasses: detailHeaderClasses, 
    headerContentClasses: detailContentClasses, 
    floatingBackButtonClasses: detailBackButtonClasses 
  } = useScrollHeader({ resetTrigger: activeBook?.id });
  const { 
    headerClasses: listHeaderClasses, 
    headerContentClasses: listContentClasses, 
    floatingBackButtonClasses: listBackButtonClasses 
  } = useScrollHeader({ resetTrigger: 'book_list' });

  // Restore cached translation from localStorage if available
  useEffect(() => {
    if (activeBook && language !== 'bn' && language !== 'en') {
      const cacheKey = `${activeBook.id}_${language}`;
      if (!translatedTextMap[cacheKey]) {
        try {
          const cached = localStorage.getItem(`novafact_tr_${cacheKey}`);
          if (cached) {
            setTranslatedTextMap(prev => ({ ...prev, [cacheKey]: cached }));
          }
        } catch {
          // ignore localStorage error
        }
      }
    }
  }, [activeBook, language, translatedTextMap]);

  if (activeBook) {
    const name = getVal(activeBook.title, activeBook.id, 'title') || getVal(activeBook.title, activeBook.id, 'originalName');
    const subtitle = getVal(activeBook.subtitle, activeBook.id, 'subtitle') || getVal(activeBook.bookDetail?.authorName, activeBook.id, 'author') || getVal(activeBook.bookDetail?.authorName, activeBook.id, 'authorName');
    const mlSummary = getMultilingualBookSummary(activeBook.id, language);
    const textVal = getVal(activeBook.text);
    const design = getBookDesign(activeBook.id, activeBook.title?.en, activeBook.title?.bn);
    const cacheKey = `${activeBook.id}_${language}`;
    const activeTranslation = translatedTextMap[cacheKey];
    const hasTranslation = !!activeTranslation;

    const handleTranslateBook = async () => {
      if (hasTranslation) {
        setShowTranslated(!showTranslated);
        return;
      }
      setIsTranslating(true);
      try {
        const raw = mlSummary || activeBook.text?.[language] || activeBook.text?.en || activeBook.text?.bn || '';
        const res = await translateText(raw, language);
        setTranslatedTextMap(prev => ({ ...prev, [cacheKey]: res }));
        try {
          localStorage.setItem(`novafact_tr_${cacheKey}`, res);
        } catch {}
        setShowTranslated(true);
      } catch (err) {
        console.error("Failed to translate book summary:", err);
      } finally {
        setIsTranslating(false);
      }
    };

    const finalSummaryText = (hasTranslation && showTranslated ? activeTranslation : null) || mlSummary || textVal || '';

    return (
      <div className="max-w-4xl mx-auto p-4 sm:p-6 lg:p-8 animate-fade-in">
        {/* Auto-Hiding Sticky Top Header on Scroll */}
        <div className={`${detailHeaderClasses} -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-3.5 mb-6 flex items-center justify-between`}>
          <button
            type="button"
            onClick={() => { setSelectedBook(null); setShowDetailsModal(false); }}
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
                setActiveMenuId(activeMenuId === 'detail_' + activeBook.id ? null : 'detail_' + activeBook.id);
              }}
              className="p-2 rounded-full text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Options"
              title={isBn ? "বিকল্প মেনু" : "Options"}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 12a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0-14a1 1 0 110-2 1 1 0 010 2z" />
              </svg>
            </button>

            {activeMenuId === 'detail_' + activeBook.id && (
              <div 
                onClick={(e) => e.stopPropagation()}
                className="absolute right-0 top-full mt-1 min-w-[140px] max-w-[165px] bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-1 z-50 animate-fade-in text-[11px] sm:text-xs font-medium"
              >
                {/* Toggle Read */}
                <button
                  type="button"
                  onClick={() => {
                    onToggleRead(activeBook.id);
                    setActiveMenuId(null);
                  }}
                  className="w-full px-2.5 py-1.5 text-left flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700/70 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <svg className={`w-3.5 h-3.5 shrink-0 ${readItemIds?.includes(activeBook.id) ? 'text-emerald-500' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="truncate">
                    {readItemIds?.includes(activeBook.id) 
                      ? (isBn ? 'পড়া বাকি' : 'Mark Unread')
                      : (isBn ? 'পড়া হয়েছে' : 'Mark as Read')
                    }
                  </span>
                </button>

                {/* Toggle Favorite */}
                <button
                  type="button"
                  onClick={() => {
                    onToggleFavorite(activeBook);
                    setActiveMenuId(null);
                  }}
                  className="w-full px-2.5 py-1.5 text-left flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700/70 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <span className={`text-sm shrink-0 leading-none ${favorites.some(f => f.id === activeBook.id) ? 'text-amber-500' : 'text-slate-400'}`}>
                    {favorites.some(f => f.id === activeBook.id) ? '★' : '☆'}
                  </span>
                  <span className="truncate">
                    {favorites.some(f => f.id === activeBook.id) 
                      ? (isBn ? 'ফেভারিট সরান' : 'Remove Fav')
                      : (isBn ? 'ফেভারিটে যোগ' : 'Add to Fav')
                    }
                  </span>
                </button>

                {/* Share */}
                <button
                  type="button"
                  onClick={() => {
                    handleShareBook(activeBook, name, subtitle, finalSummaryText);
                    setActiveMenuId(null);
                  }}
                  className="w-full px-2.5 py-1.5 text-left flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-700/70 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12s-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                  </svg>
                  <span className="truncate">{isBn ? 'শেয়ার করুন' : 'Share'}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-48 sm:w-56 md:w-64 shrink-0 mx-auto md:mx-0">
            <div className={`rounded-2xl overflow-hidden shadow-2xl border border-white/10 aspect-[2/3] relative bg-gradient-to-br ${design.bg} flex items-center justify-center text-white border-l-4 border-l-white/30 p-2.5 sm:p-3`}>
              {/* 3D Book Spine Effect */}
              <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/40 via-white/10 to-transparent border-r border-white/20"></div>
              
              <div className="relative z-10 w-full h-full flex items-center justify-center">
                {design.svg}
              </div>
            </div>
          </div>
          <div className="w-full flex-1">
            
            {(activeBook.bookDetail || (language !== 'bn' && language !== 'en')) && (
              <div className="flex flex-wrap items-center gap-3 mb-4">
                {activeBook.bookDetail && (
                  <button
                    onClick={() => setShowDetailsModal(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-500/10 hover:bg-amber-500/20 dark:bg-amber-500/20 dark:hover:bg-amber-500/30 text-amber-900 dark:text-amber-200 border border-amber-500/30 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
                  >
                    <svg className="w-4 h-4 text-amber-700 dark:text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <span>{text.introBtn}</span>
                    <svg className="w-4 h-4 text-amber-700 dark:text-amber-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </button>
                )}

                {language !== 'bn' && language !== 'en' && (
                  <button
                    onClick={handleTranslateBook}
                    disabled={isTranslating}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-500/10 hover:bg-blue-500/20 dark:bg-blue-500/20 dark:hover:bg-blue-500/30 text-blue-900 dark:text-blue-200 border border-blue-500/30 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-sm active:scale-95 cursor-pointer disabled:opacity-50"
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
            )}



            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-tight mb-2">
              {name}
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 font-medium mb-6">
              {subtitle}
            </p>
            <div className="mt-4">
              <MarkdownRenderer
                text={finalSummaryText}
                atomicHabitsRefinement={true}
              />
            </div>

            {/* Book Recommendation & Purchase Box at the END of the summary */}
            <BookPurchaseRecommendationBox
              book={activeBook}
              language={language}
              bookTitle={name}
              authorName={subtitle}
            />
          </div>

        </div>

        {showDetailsModal && activeBook.bookDetail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm" onClick={() => setShowDetailsModal(false)}>
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                  {text.introModalTitle}
                </h3>
                <button onClick={() => setShowDetailsModal(false)} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 rounded-full transition-colors cursor-pointer">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
                {renderDetailRow(text.labels.originalName, activeBook.bookDetail.originalName, 'originalName')}
                {renderDetailRow(text.labels.authorName, activeBook.bookDetail.authorName, 'authorName')}
                {renderDetailRow(text.labels.publishYear, activeBook.bookDetail.publishYear, 'publishYear')}
                {renderDetailRow(text.labels.publisher, activeBook.bookDetail.publisher, 'publisher')}
                {renderDetailRow(text.labels.originalLanguage, activeBook.bookDetail.originalLanguage, 'originalLanguage')}
                {renderDetailRow(text.labels.genre, activeBook.bookDetail.genre, 'genre')}
                {renderDetailRow(text.labels.purpose, activeBook.bookDetail.purpose, 'purpose')}
                {renderDetailRow(text.labels.mainTheme, activeBook.bookDetail.mainTheme, 'mainTheme')}
                {renderDetailRow(text.labels.chapterStructure, activeBook.bookDetail.chapterStructure, 'chapterStructure')}
                {renderDetailRow(text.labels.targetAudience, activeBook.bookDetail.targetAudience, 'targetAudience')}
                {renderDetailRow(text.labels.keyIdeas, activeBook.bookDetail.keyIdeas, 'keyIdeas')}
                {renderDetailRow(text.labels.historicalImportance, activeBook.bookDetail.historicalImportance, 'historicalImportance')}
              </div>
            </div>
          </div>
        )}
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

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {filtered.map(book => {
          const name = getVal(book.title, book.id, 'title');
          const subtitle = getVal(book.subtitle, book.id, 'subtitle') || getVal(book.bookDetail?.authorName, book.id, 'author');
          const design = getBookDesign(book.id, book.title?.en, book.title?.bn);
          const isRead = readItemIds?.includes(book.id);
          const isFav = favorites?.some(f => f.id === book.id);
          
          return (
            <div
              key={book.id}
              className="group relative flex flex-col text-left"
            >
              {/* Full colorful book cover card */}
              <div 
                onClick={() => handleOpenBook(book)}
                className={`w-full aspect-[2/3] rounded-2xl overflow-hidden shadow-lg border border-white/10 group-hover:border-amber-500 group-hover:shadow-2xl group-hover:-translate-y-1.5 transition-all duration-300 relative bg-gradient-to-br ${design.bg} p-2 sm:p-2.5 flex items-center justify-center text-white cursor-pointer select-none`}
              >
                {/* 3D Book Spine Effect */}
                <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-black/35 via-white/15 to-transparent border-r border-white/15"></div>
                
                {/* Mark on book cover when marked as read */}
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

                {/* Full-Cover Symbolic SVG Illustration */}
                <div className="relative z-10 w-full h-full flex items-center justify-center transform group-hover:scale-105 transition-transform duration-300">
                  {design.svg}
                </div>
                
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              {/* Book Title + 3-dot Menu sitting cleanly BELOW the card */}
              <div className="mt-2.5 flex items-start justify-between gap-0.5 w-full">
                <div 
                  onClick={() => handleOpenBook(book)}
                  className="flex-1 min-w-0 min-h-[2.5rem] cursor-pointer"
                >
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors leading-snug break-words">
                    {name}
                  </h3>
                </div>

                {/* 3-dot Menu Container aligned flush with the right edge of the book cover */}
                <div className="relative shrink-0 -mr-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveMenuId(activeMenuId === book.id ? null : book.id);
                    }}
                    className="py-0.5 pl-1 pr-0.5 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700/60 transition-colors cursor-pointer"
                    aria-label="Options"
                    title={isBn ? "বিকল্প মেনু" : "Options"}
                  >
                    <svg className="w-3 h-5" fill="none" viewBox="8 0 8 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 12a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0-14a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </button>

                  {activeMenuId === book.id && (
                    <div 
                      onClick={(e) => e.stopPropagation()}
                      className="absolute right-0 bottom-full mb-1.5 w-36 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 py-1 z-50 animate-fade-in text-[11px] font-medium"
                    >
                      {/* Toggle Read */}
                      <button
                        type="button"
                        onClick={() => {
                          onToggleRead(book.id);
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
                          onToggleFavorite(book);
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
                          handleShareBook(book, name, subtitle);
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

