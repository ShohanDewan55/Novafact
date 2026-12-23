import type { Language } from '../types';

export const GLOSSARY_VERSION = '1.0.0';

export type TermPolicyType =
  | 'A_TRANSLITERATION' // (ক) উচ্চারণ-লিপি: ইংরেজি শব্দ স্থানীয় লিপিতে (যেমন: সার্চ, হিস্টরি, এআই, কোয়ান্টাম)
  | 'B_NATIVE'          // (খ) দেশীয় শব্দ: ওই ভাষার স্বাভাবিক ও প্রচলিত শব্দ (যেমন: পদার্থবিজ্ঞান, রসায়ন, ইতিহাস)
  | 'C_HYBRID';         // (গ) দ্বৈত রূপ: প্রথমবার দেশীয় শব্দ + বন্ধনীতে ইংরেজি, পরে শুধু দেশীয় শব্দ (যেমন: কৃষ্ণগহ্বর (Black Hole))

export interface LanguageTermEntry {
  display: string;
  policy: TermPolicyType;
  aliases?: string[];
  firstMentionFormat?: string;
}

export interface GlossaryTerm {
  canonicalEn: string;
  category: 'UI' | 'Subject' | 'Category' | 'Science_Concept' | 'Tech_Concept' | 'Book_Title';
  context: string;
  briefMeaning: string;
  translations: Record<Language, LanguageTermEntry>;
}

export const CENTRAL_GLOSSARY: GlossaryTerm[] = [
  // ==========================================
  // 1. UI & NAVIGATION TERMS
  // ==========================================
  {
    canonicalEn: 'Search',
    category: 'UI',
    context: 'UI Search button and search bar action',
    briefMeaning: 'Searching for facts, books, personalities, or topics in the app',
    translations: {
      en: { display: 'Search', policy: 'B_NATIVE', aliases: ['find', 'lookup'] },
      bn: { display: 'সার্চ', policy: 'A_TRANSLITERATION', aliases: ['অনুসন্ধান', 'খুঁজুন', 'সার্চ করুন', 'খোঁজ'] },
      ru: { display: 'Поиск', policy: 'B_NATIVE', aliases: ['Найти', 'Искать'] },
      es: { display: 'Buscar', policy: 'B_NATIVE', aliases: ['Búsqueda'] },
      zh: { display: '搜索', policy: 'B_NATIVE', aliases: ['查找', '检索'] },
      hi: { display: 'खोजें', policy: 'B_NATIVE', aliases: ['सर्च', 'सर्च करें', 'खोज'] },
      ar: { display: 'بحث', policy: 'B_NATIVE', aliases: ['ابحث'] },
      fr: { display: 'Rechercher', policy: 'B_NATIVE', aliases: ['Recherche', 'Chercher'] },
      pt: { display: 'Pesquisar', policy: 'B_NATIVE', aliases: ['Buscar', 'Procurar'] },
      de: { display: 'Suchen', policy: 'B_NATIVE', aliases: ['Suche', 'Finden'] },
      ja: { display: '検索', policy: 'B_NATIVE', aliases: ['サーチ', '探す'] },
      ko: { display: '검색', policy: 'B_NATIVE', aliases: ['찾기', '서치'] },
    },
  },
  {
    canonicalEn: 'Explore',
    category: 'UI',
    context: 'Bottom navigation tab & discovery section',
    briefMeaning: 'Browsing and discovering categories, subjects, and creatures',
    translations: {
      en: { display: 'Explore', policy: 'B_NATIVE', aliases: ['Discover', 'Browse'] },
      bn: { display: 'এক্সপ্লোর', policy: 'A_TRANSLITERATION', aliases: ['অন্বেষণ', 'আবিষ্কার', 'ঘুরে দেখুন'] },
      ru: { display: 'Обзор', policy: 'B_NATIVE', aliases: ['Исследовать', 'Открытия'] },
      es: { display: 'Explorar', policy: 'B_NATIVE', aliases: ['Descubrir'] },
      zh: { display: '探索', policy: 'B_NATIVE', aliases: ['发现', '浏览'] },
      hi: { display: 'एक्सप्लोर', policy: 'A_TRANSLITERATION', aliases: ['अन्वेषण', 'खोजें'] },
      ar: { display: 'استكشاف', policy: 'B_NATIVE', aliases: ['اكتشف'] },
      fr: { display: 'Explorer', policy: 'B_NATIVE', aliases: ['Découvrir'] },
      pt: { display: 'Explorar', policy: 'B_NATIVE', aliases: ['Descobrir'] },
      de: { display: 'Entdecken', policy: 'B_NATIVE', aliases: ['Erkunden'] },
      ja: { display: '探索', policy: 'B_NATIVE', aliases: ['見つける', 'エクスプローラー'] },
      ko: { display: '탐색', policy: 'B_NATIVE', aliases: ['발견', '둘러보기'] },
    },
  },
  {
    canonicalEn: 'History (Browsing)',
    category: 'UI',
    context: 'User activity log of previously viewed facts',
    briefMeaning: 'User reading/browsing history log (NOT historical events)',
    translations: {
      en: { display: 'History', policy: 'B_NATIVE', aliases: ['Reading History', 'Activity Log'] },
      bn: { display: 'হিস্টরি', policy: 'A_TRANSLITERATION', aliases: ['আমার হিস্টরি', 'হিস্ট্রি', 'পড়ার তালিকা'] },
      ru: { display: 'История', policy: 'B_NATIVE', aliases: ['Журнал', 'История просмотров'] },
      es: { display: 'Historial', policy: 'B_NATIVE', aliases: ['Mi Historial'] },
      zh: { display: '历史记录', policy: 'B_NATIVE', aliases: ['浏览记录', '足迹'] },
      hi: { display: 'हिस्ट्री', policy: 'A_TRANSLITERATION', aliases: ['मेरी हिस्ट्री', 'इतिहास'] },
      ar: { display: 'السجل', policy: 'B_NATIVE', aliases: ['سجل القراءة', 'سجلي'] },
      fr: { display: 'Historique', policy: 'B_NATIVE', aliases: ['Mon Historique'] },
      pt: { display: 'Histórico', policy: 'B_NATIVE', aliases: ['Meu Histórico'] },
      de: { display: 'Verlauf', policy: 'B_NATIVE', aliases: ['Mein Verlauf', 'Chronik'] },
      ja: { display: '履歴', policy: 'B_NATIVE', aliases: ['閲覧履歴', 'ヒストリー'] },
      ko: { display: '기록', policy: 'B_NATIVE', aliases: ['내 기록', '열람 기록', '히스토리'] },
    },
  },
  {
    canonicalEn: 'Favorites',
    category: 'UI',
    context: 'Saved or bookmarked facts, books, and personalities',
    briefMeaning: 'User saved items collection',
    translations: {
      en: { display: 'Favorites', policy: 'B_NATIVE', aliases: ['Bookmarks', 'Saved'] },
      bn: { display: 'ফেভারিট', policy: 'A_TRANSLITERATION', aliases: ['প্রিয়', 'আমার প্রিয়', 'বুকমার্ক', 'সংরক্ষিত'] },
      ru: { display: 'Избранное', policy: 'B_NATIVE', aliases: ['Закладки', 'Сохраненное'] },
      es: { display: 'Favoritos', policy: 'B_NATIVE', aliases: ['Guardados', 'Marcadores'] },
      zh: { display: '收藏', policy: 'B_NATIVE', aliases: ['我的收藏', '书签'] },
      hi: { display: 'पसंदीदा', policy: 'B_NATIVE', aliases: ['फेवरेट', 'बुकमार्क', 'सेव किए गए'] },
      ar: { display: 'المفضلة', policy: 'B_NATIVE', aliases: ['المحفوظات', 'الإشارات المرجعية'] },
      fr: { display: 'Favoris', policy: 'B_NATIVE', aliases: ['Enregistrés', 'Marque-pages'] },
      pt: { display: 'Favoritos', policy: 'B_NATIVE', aliases: ['Salvos', 'Marcadores'] },
      de: { display: 'Favoriten', policy: 'B_NATIVE', aliases: ['Lesezeichen', 'Gespeichert'] },
      ja: { display: 'お気に入り', policy: 'B_NATIVE', aliases: ['ブックマーク', '保存済み'] },
      ko: { display: '즐겨찾기', policy: 'B_NATIVE', aliases: ['북마크', '저장됨'] },
    },
  },
  {
    canonicalEn: 'Settings',
    category: 'UI',
    context: 'App preferences, theme, and language controls',
    briefMeaning: 'Application configuration menu',
    translations: {
      en: { display: 'Settings', policy: 'B_NATIVE', aliases: ['Preferences'] },
      bn: { display: 'সেটিংস', policy: 'A_TRANSLITERATION', aliases: ['সেটিং', 'পছন্দসমূহ'] },
      ru: { display: 'Настройки', policy: 'B_NATIVE', aliases: ['Параметры'] },
      es: { display: 'Ajustes', policy: 'B_NATIVE', aliases: ['Configuración'] },
      zh: { display: '设置', policy: 'B_NATIVE', aliases: ['设定'] },
      hi: { display: 'सेटिंग्स', policy: 'A_TRANSLITERATION', aliases: ['सेटिंग'] },
      ar: { display: 'الإعدادات', policy: 'B_NATIVE', aliases: ['الضبط'] },
      fr: { display: 'Paramètres', policy: 'B_NATIVE', aliases: ['Réglages'] },
      pt: { display: 'Configurações', policy: 'B_NATIVE', aliases: ['Ajustes', 'Definições'] },
      de: { display: 'Einstellungen', policy: 'B_NATIVE', aliases: ['Optionen'] },
      ja: { display: '設定', policy: 'B_NATIVE', aliases: ['セッティング'] },
      ko: { display: '설정', policy: 'B_NATIVE', aliases: ['세팅', '환경설정'] },
    },
  },
  {
    canonicalEn: 'Profile',
    category: 'UI',
    context: 'User account profile menu and page',
    briefMeaning: 'User account identity and preferences screen',
    translations: {
      en: { display: 'Profile', policy: 'B_NATIVE', aliases: ['Account'] },
      bn: { display: 'প্রোফাইল', policy: 'A_TRANSLITERATION', aliases: ['অ্যাকাউন্ট'] },
      ru: { display: 'Профиль', policy: 'B_NATIVE', aliases: ['Аккаунт'] },
      es: { display: 'Perfil', policy: 'B_NATIVE', aliases: ['Cuenta'] },
      zh: { display: '个人资料', policy: 'B_NATIVE', aliases: ['我的', '账户'] },
      hi: { display: 'प्रोफ़ाइल', policy: 'A_TRANSLITERATION', aliases: ['प्रोफाइल', 'खाता'] },
      ar: { display: 'الملف الشخصي', policy: 'B_NATIVE', aliases: ['حسابي'] },
      fr: { display: 'Profil', policy: 'B_NATIVE', aliases: ['Compte'] },
      pt: { display: 'Perfil', policy: 'B_NATIVE', aliases: ['Conta'] },
      de: { display: 'Profil', policy: 'B_NATIVE', aliases: ['Konto'] },
      ja: { display: 'プロフィール', policy: 'A_TRANSLITERATION', aliases: ['アカウント'] },
      ko: { display: '프로필', policy: 'A_TRANSLITERATION', aliases: ['계정'] },
    },
  },

  // ==========================================
  // 2. ACADEMIC SUBJECTS & CORE CATEGORIES
  // ==========================================
  {
    canonicalEn: 'Physics',
    category: 'Subject',
    context: 'Academic discipline & Subject card',
    briefMeaning: 'Natural science of matter, energy, force, and motion',
    translations: {
      en: { display: 'Physics', policy: 'B_NATIVE', aliases: ['Physical Science'] },
      bn: { display: 'ফিজিক্স', policy: 'A_TRANSLITERATION', aliases: ['পদার্থবিজ্ঞান', 'পদার্থবিদ্যা', 'Physics'] },
      ru: { display: 'Физика', policy: 'B_NATIVE', aliases: ['Physics'] },
      es: { display: 'Física', policy: 'B_NATIVE', aliases: ['Physics'] },
      zh: { display: '物理学', policy: 'B_NATIVE', aliases: ['物理', 'Physics'] },
      hi: { display: 'भौतिकी', policy: 'B_NATIVE', aliases: ['भौतिक विज्ञान', 'फिजिक्स', 'Physics'] },
      ar: { display: 'الفيزياء', policy: 'B_NATIVE', aliases: ['علم الفيزياء', 'Physics'] },
      fr: { display: 'Physique', policy: 'B_NATIVE', aliases: ['Physics'] },
      pt: { display: 'Física', policy: 'B_NATIVE', aliases: ['Physics'] },
      de: { display: 'Physik', policy: 'B_NATIVE', aliases: ['Physics'] },
      ja: { display: '物理学', policy: 'B_NATIVE', aliases: ['物理', 'フィジックス', 'Physics'] },
      ko: { display: '물리학', policy: 'B_NATIVE', aliases: ['물리', '피직스', 'Physics'] },
    },
  },
  {
    canonicalEn: 'Chemistry',
    category: 'Subject',
    context: 'Academic discipline & Subject card',
    briefMeaning: 'Scientific study of elements, compounds, atoms, and chemical reactions',
    translations: {
      en: { display: 'Chemistry', policy: 'B_NATIVE', aliases: ['Chemical Science'] },
      bn: { display: 'কেমিস্ট্রি', policy: 'A_TRANSLITERATION', aliases: ['রসায়ন', 'রসায়নবিদ্যা', 'Chemistry'] },
      ru: { display: 'Химия', policy: 'B_NATIVE', aliases: ['Chemistry'] },
      es: { display: 'Química', policy: 'B_NATIVE', aliases: ['Chemistry'] },
      zh: { display: '化学', policy: 'B_NATIVE', aliases: ['Chemistry'] },
      hi: { display: 'रसायन विज्ञान', policy: 'B_NATIVE', aliases: ['केमिस्ट्री', 'रसायन', 'Chemistry'] },
      ar: { display: 'الكيمياء', policy: 'B_NATIVE', aliases: ['علم الكيمياء', 'Chemistry'] },
      fr: { display: 'Chimie', policy: 'B_NATIVE', aliases: ['Chemistry'] },
      pt: { display: 'Química', policy: 'B_NATIVE', aliases: ['Chemistry'] },
      de: { display: 'Chemie', policy: 'B_NATIVE', aliases: ['Chemistry'] },
      ja: { display: '化学', policy: 'B_NATIVE', aliases: ['ケミストリー', 'Chemistry'] },
      ko: { display: '화학', policy: 'B_NATIVE', aliases: ['케미스트리', 'Chemistry'] },
    },
  },
  {
    canonicalEn: 'Biology',
    category: 'Subject',
    context: 'Academic discipline & Subject card',
    briefMeaning: 'Scientific study of life and living organisms',
    translations: {
      en: { display: 'Biology', policy: 'B_NATIVE', aliases: ['Life Science'] },
      bn: { display: 'বায়োলজি', policy: 'A_TRANSLITERATION', aliases: ['জীববিজ্ঞান', 'জীববিদ্যা', 'Biology'] },
      ru: { display: 'Биология', policy: 'B_NATIVE', aliases: ['Biology'] },
      es: { display: 'Biología', policy: 'B_NATIVE', aliases: ['Biology'] },
      zh: { display: '生物学', policy: 'B_NATIVE', aliases: ['生物', 'Biology'] },
      hi: { display: 'जीव विज्ञान', policy: 'B_NATIVE', aliases: ['बायोलॉजी', 'जीवविज्ञान', 'Biology'] },
      ar: { display: 'علم الأحياء', policy: 'B_NATIVE', aliases: ['البيولوجيا', 'الأحياء', 'Biology'] },
      fr: { display: 'Biologie', policy: 'B_NATIVE', aliases: ['Biology'] },
      pt: { display: 'Biologia', policy: 'B_NATIVE', aliases: ['Biology'] },
      de: { display: 'Biologie', policy: 'B_NATIVE', aliases: ['Biology'] },
      ja: { display: '生物学', policy: 'B_NATIVE', aliases: ['生物', 'バイオロジー', 'Biology'] },
      ko: { display: '생물학', policy: 'B_NATIVE', aliases: ['생물', '바이올로지', 'Biology'] },
    },
  },
  {
    canonicalEn: 'Mathematics',
    category: 'Subject',
    context: 'Academic discipline & Category card',
    briefMeaning: 'Study of numbers, quantities, shapes, and patterns',
    translations: {
      en: { display: 'Mathematics', policy: 'B_NATIVE', aliases: ['Math', 'Maths'] },
      bn: { display: 'ম্যাথমেটিক্স', policy: 'A_TRANSLITERATION', aliases: ['গণিত', 'ম্যাথ', 'অঙ্ক', 'Mathematics', 'Math'] },
      ru: { display: 'Математика', policy: 'B_NATIVE', aliases: ['Мат'] },
      es: { display: 'Matemáticas', policy: 'B_NATIVE', aliases: ['Mate'] },
      zh: { display: '数学', policy: 'B_NATIVE', aliases: ['算术'] },
      hi: { display: 'गणित', policy: 'B_NATIVE', aliases: ['मैथ्स', 'मैथमेटिक्स'] },
      ar: { display: 'الرياضيات', policy: 'B_NATIVE', aliases: ['حساب'] },
      fr: { display: 'Mathématiques', policy: 'B_NATIVE', aliases: ['Maths'] },
      pt: { display: 'Matemática', policy: 'B_NATIVE', aliases: ['Mat'] },
      de: { display: 'Mathematik', policy: 'B_NATIVE', aliases: ['Mathe'] },
      ja: { display: '数学', policy: 'B_NATIVE', aliases: ['算数'] },
      ko: { display: '수학', policy: 'B_NATIVE', aliases: ['매스'] },
    },
  },
  {
    canonicalEn: 'Astronomy',
    category: 'Subject',
    context: 'Academic discipline & Space/Universe section',
    briefMeaning: 'Study of celestial objects, space, and the physical universe',
    translations: {
      en: { display: 'Astronomy', policy: 'B_NATIVE', aliases: ['Space', 'Cosmology', 'The Universe'] },
      bn: { display: 'অ্যাস্ট্রোনমি', policy: 'A_TRANSLITERATION', aliases: ['জ্যোতির্বিজ্ঞান', 'স্পেস অ্যান্ড অ্যাস্ট্রোনমি', 'মহাকাশ ও জ্যোতির্বিজ্ঞান', 'মহাকাশবিজ্ঞান', 'মহাবিশ্ব', 'কসমস', 'Astronomy'] },
      ru: { display: 'Астрономия', policy: 'B_NATIVE', aliases: ['Космос', 'Вселенная'] },
      es: { display: 'Astronomía', policy: 'B_NATIVE', aliases: ['Espacio', 'Universo'] },
      zh: { display: '天文学', policy: 'B_NATIVE', aliases: ['天文', '宇宙', '太空'] },
      hi: { display: 'खगोल विज्ञान', policy: 'B_NATIVE', aliases: ['एस्ट्रोनॉमी', 'अंतरिक्ष', 'ब्रह्मांड'] },
      ar: { display: 'علم الفلك', policy: 'B_NATIVE', aliases: ['الفضاء', 'الكون'] },
      fr: { display: 'Astronomie', policy: 'B_NATIVE', aliases: ['Espace', 'Univers'] },
      pt: { display: 'Astronomia', policy: 'B_NATIVE', aliases: ['Espaço', 'Universo'] },
      de: { display: 'Astronomie', policy: 'B_NATIVE', aliases: ['Weltraum', 'Universum'] },
      ja: { display: '天文学', policy: 'B_NATIVE', aliases: ['宇宙', 'アストロノミー'] },
      ko: { display: '천문학', policy: 'B_NATIVE', aliases: ['우주', '천문'] },
    },
  },
  {
    canonicalEn: 'Computer Science',
    category: 'Subject',
    context: 'Academic discipline & Subject card',
    briefMeaning: 'Study of computation, algorithms, software, and information systems',
    translations: {
      en: { display: 'Computer Science', policy: 'B_NATIVE', aliases: ['CS', 'Computing', 'Informatics'] },
      bn: { display: 'কম্পিউটার সায়েন্স', policy: 'A_TRANSLITERATION', aliases: ['কম্পিউটার বিজ্ঞান', 'সিএস', 'কম্পিউটার', 'Computer Science'] },
      ru: { display: 'Информатика', policy: 'B_NATIVE', aliases: ['Компьютерные науки'] },
      es: { display: 'Ciencias de la Computación', policy: 'B_NATIVE', aliases: ['Informática'] },
      zh: { display: '计算机科学', policy: 'B_NATIVE', aliases: ['电脑科学', '计算机'] },
      hi: { display: 'कंप्यूटर विज्ञान', policy: 'B_NATIVE', aliases: ['कंप्यूटर साइंस', 'सीएस'] },
      ar: { display: 'علوم الحاسوب', policy: 'B_NATIVE', aliases: ['علوم الكمبيوتر'] },
      fr: { display: 'Informatique', policy: 'B_NATIVE', aliases: ['Science informatique'] },
      pt: { display: 'Ciência da Computação', policy: 'B_NATIVE', aliases: ['Informática'] },
      de: { display: 'Informatik', policy: 'B_NATIVE', aliases: ['Computerwissenschaft'] },
      ja: { display: 'コンピュータ科学', policy: 'B_NATIVE', aliases: ['情報科学', 'コンピュータサイエンス'] },
      ko: { display: '컴퓨터 과학', policy: 'B_NATIVE', aliases: ['컴퓨터 공학', '컴퓨터 사이언스'] },
    },
  },
  {
    canonicalEn: 'History (Subject)',
    category: 'Category',
    context: 'Historical events, civilizations, and past eras category',
    briefMeaning: 'Study of past events and human civilization (NOT user browsing history)',
    translations: {
      en: { display: 'History', policy: 'B_NATIVE', aliases: ['World History', 'Ancient History'] },
      bn: { display: 'হিস্ট্রি', policy: 'A_TRANSLITERATION', aliases: ['ইতিহাস', 'হিস্টরি', 'বিশ্ব ইতিহাস'] },
      ru: { display: 'История', policy: 'B_NATIVE', aliases: ['Всемирная история'] },
      es: { display: 'Historia', policy: 'B_NATIVE', aliases: ['Historia universal'] },
      zh: { display: '历史', policy: 'B_NATIVE', aliases: ['世界历史'] },
      hi: { display: 'इतिहास', policy: 'B_NATIVE', aliases: ['हिस्ट्री', 'विश्व इतिहास'] },
      ar: { display: 'التاريخ', policy: 'B_NATIVE', aliases: ['تاريخ العالم'] },
      fr: { display: 'Histoire', policy: 'B_NATIVE', aliases: ['Histoire du monde'] },
      pt: { display: 'História', policy: 'B_NATIVE', aliases: ['História mundial'] },
      de: { display: 'Geschichte', policy: 'B_NATIVE', aliases: ['Weltgeschichte'] },
      ja: { display: '歴史', policy: 'B_NATIVE', aliases: ['世界史'] },
      ko: { display: '역사', policy: 'B_NATIVE', aliases: ['세계사'] },
    },
  },
  {
    canonicalEn: 'Science',
    category: 'Category',
    context: 'Main Science category',
    briefMeaning: 'Systematic study of the structure and behavior of the physical and natural world',
    translations: {
      en: { display: 'Science', policy: 'B_NATIVE', aliases: ['Natural Science'] },
      bn: { display: 'সায়েন্স', policy: 'A_TRANSLITERATION', aliases: ['বিজ্ঞান', 'Science'] },
      ru: { display: 'Наука', policy: 'B_NATIVE', aliases: ['Естествознание'] },
      es: { display: 'Ciencia', policy: 'B_NATIVE', aliases: ['Ciencias'] },
      zh: { display: '科学', policy: 'B_NATIVE', aliases: ['自然科学'] },
      hi: { display: 'विज्ञान', policy: 'B_NATIVE', aliases: ['साइंस'] },
      ar: { display: 'العلوم', policy: 'B_NATIVE', aliases: ['علم'] },
      fr: { display: 'Science', policy: 'B_NATIVE', aliases: ['Sciences'] },
      pt: { display: 'Ciência', policy: 'B_NATIVE', aliases: ['Ciências'] },
      de: { display: 'Wissenschaft', policy: 'B_NATIVE', aliases: ['Naturwissenschaft'] },
      ja: { display: '科学', policy: 'B_NATIVE', aliases: ['サイエンス'] },
      ko: { display: '과학', policy: 'B_NATIVE', aliases: ['사이언스'] },
    },
  },
  {
    canonicalEn: 'Technology',
    category: 'Category',
    context: 'Main Technology category',
    briefMeaning: 'Application of scientific knowledge for practical purposes and modern engineering',
    translations: {
      en: { display: 'Technology', policy: 'B_NATIVE', aliases: ['Tech'] },
      bn: { display: 'টেকনোলজি', policy: 'A_TRANSLITERATION', aliases: ['প্রযুক্তি', 'টেক', 'Technology'] },
      ru: { display: 'Технологии', policy: 'B_NATIVE', aliases: ['Техника'] },
      es: { display: 'Tecnología', policy: 'B_NATIVE', aliases: ['Tecno'] },
      zh: { display: '科技', policy: 'B_NATIVE', aliases: ['技术'] },
      hi: { display: 'प्रौद्योगिकी', policy: 'B_NATIVE', aliases: ['टेक्नोलॉजी', 'तकनीक'] },
      ar: { display: 'التكنولوجيا', policy: 'B_NATIVE', aliases: ['التقنية'] },
      fr: { display: 'Technologie', policy: 'B_NATIVE', aliases: ['Tech'] },
      pt: { display: 'Tecnologia', policy: 'B_NATIVE', aliases: ['Tech'] },
      de: { display: 'Technologie', policy: 'B_NATIVE', aliases: ['Technik'] },
      ja: { display: 'テクノロジー', policy: 'A_TRANSLITERATION', aliases: ['技術', '科学技術'] },
      ko: { display: '기술', policy: 'B_NATIVE', aliases: ['테크놀로지', '테크'] },
    },
  },

  // ==========================================
  // 3. SCIENTIFIC & TECHNICAL CONCEPTS
  // ==========================================
  {
    canonicalEn: 'Black Hole',
    category: 'Science_Concept',
    context: 'Astrophysics & Space facts',
    briefMeaning: 'Region of spacetime where gravity is so strong that nothing, including light, can escape',
    translations: {
      en: { display: 'Black Hole', policy: 'B_NATIVE', aliases: ['Singularity'] },
      bn: {
        display: 'ব্ল্যাক হোল',
        policy: 'A_TRANSLITERATION',
        firstMentionFormat: 'ব্ল্যাক হোল (Black Hole)',
        aliases: ['ব্ল্যাকহোল', 'কৃষ্ণগহ্বর', 'কৃষ্ণ বিবর', 'Black Hole'],
      },
      ru: { display: 'Чёрная дыра', policy: 'B_NATIVE', aliases: ['Черная дыра'] },
      es: { display: 'Agujero negro', policy: 'B_NATIVE', aliases: ['Hoyo negro'] },
      zh: { display: '黑洞', policy: 'B_NATIVE', aliases: ['Black Hole'] },
      hi: {
        display: 'ब्लैक होल',
        policy: 'A_TRANSLITERATION',
        firstMentionFormat: 'ब्लैक होल (Black Hole)',
        aliases: ['कृष्ण विवर', 'Black Hole'],
      },
      ar: { display: 'الثقب الأسود', policy: 'B_NATIVE', aliases: ['ثقب أسود'] },
      fr: { display: 'Trou noir', policy: 'B_NATIVE', aliases: ['Black Hole'] },
      pt: { display: 'Buraco negro', policy: 'B_NATIVE', aliases: ['Black Hole'] },
      de: { display: 'Schwarzes Loch', policy: 'B_NATIVE', aliases: ['Black Hole'] },
      ja: { display: 'ブラックホール', policy: 'A_TRANSLITERATION', aliases: ['黒体', 'Black Hole'] },
      ko: { display: '블랙홀', policy: 'A_TRANSLITERATION', aliases: ['검은 구멍', 'Black Hole'] },
    },
  },
  {
    canonicalEn: 'Gravity',
    category: 'Science_Concept',
    context: 'Physics & Astronomy',
    briefMeaning: 'Universal force of attraction acting between all matter and energy',
    translations: {
      en: { display: 'Gravity', policy: 'B_NATIVE', aliases: ['Gravitation'] },
      bn: {
        display: 'মহাকর্ষ',
        policy: 'C_HYBRID',
        firstMentionFormat: 'মহাকর্ষ (Gravity)',
        aliases: ['গ্র্যাভিটি', 'অভিকর্ষ', 'মাধ্যাকর্ষণ', 'Gravity'],
      },
      ru: { display: 'Гравитация', policy: 'B_NATIVE', aliases: ['Тяготение'] },
      es: { display: 'Gravedad', policy: 'B_NATIVE', aliases: ['Gravitación'] },
      zh: { display: '引力', policy: 'B_NATIVE', aliases: ['重力', '万有引力'] },
      hi: {
        display: 'गुरुत्वाकर्षण',
        policy: 'C_HYBRID',
        firstMentionFormat: 'गुरुत्वाकर्षण (Gravity)',
        aliases: ['ग्रैविटी', 'गुरुत्व'],
      },
      ar: { display: 'الجاذبية', policy: 'B_NATIVE', aliases: ['قوة الجاذبية'] },
      fr: { display: 'Gravité', policy: 'B_NATIVE', aliases: ['Gravitation'] },
      pt: { display: 'Gravidade', policy: 'B_NATIVE', aliases: ['Gravitação'] },
      de: { display: 'Gravitation', policy: 'B_NATIVE', aliases: ['Schwerkraft'] },
      ja: { display: '重力', policy: 'B_NATIVE', aliases: ['引力', 'グラビティ'] },
      ko: { display: '중력', policy: 'B_NATIVE', aliases: ['인력', '그래비티'] },
    },
  },
  {
    canonicalEn: 'Theory of Relativity',
    category: 'Science_Concept',
    context: 'Physics & Einstein discoveries',
    briefMeaning: 'Einstein’s special and general theories describing spacetime and gravity',
    translations: {
      en: { display: 'Theory of Relativity', policy: 'B_NATIVE', aliases: ['Relativity', 'General Relativity', 'Special Relativity'] },
      bn: {
        display: 'আপেক্ষিকতা তত্ত্ব',
        policy: 'C_HYBRID',
        firstMentionFormat: 'আপেক্ষিকতা তত্ত্ব (Theory of Relativity)',
        aliases: ['রিলেটিভিটি', 'আপেক্ষিকতাবাদ', 'Relativity'],
      },
      ru: { display: 'Теория относительности', policy: 'B_NATIVE', aliases: ['Относительность'] },
      es: { display: 'Teoría de la relatividad', policy: 'B_NATIVE', aliases: ['Relatividad'] },
      zh: { display: '相对论', policy: 'B_NATIVE', aliases: ['广义相对论', '狭义相对论'] },
      hi: {
        display: 'सापेक्षता का सिद्धांत',
        policy: 'C_HYBRID',
        firstMentionFormat: 'सापेक्षता का सिद्धांत (Theory of Relativity)',
        aliases: ['रिलेटिविटी', 'सापेक्षता'],
      },
      ar: { display: 'النظرية النسبية', policy: 'B_NATIVE', aliases: ['النسبية'] },
      fr: { display: 'Théorie de la relativité', policy: 'B_NATIVE', aliases: ['Relativité'] },
      pt: { display: 'Teoria da relatividade', policy: 'B_NATIVE', aliases: ['Relatividade'] },
      de: { display: 'Relativitätstheorie', policy: 'B_NATIVE', aliases: ['Relativität'] },
      ja: { display: '相対性理論', policy: 'B_NATIVE', aliases: ['相対論'] },
      ko: { display: '상대성 이론', policy: 'B_NATIVE', aliases: ['상대성이론'] },
    },
  },
  {
    canonicalEn: 'Quantum Mechanics',
    category: 'Science_Concept',
    context: 'Subatomic physics & modern science',
    briefMeaning: 'Fundamental theory in physics describing nature at atomic and subatomic scales',
    translations: {
      en: { display: 'Quantum Mechanics', policy: 'B_NATIVE', aliases: ['Quantum Physics', 'Quantum'] },
      bn: {
        display: 'কোয়ান্টাম বলবিদ্যা',
        policy: 'C_HYBRID',
        firstMentionFormat: 'কোয়ান্টাম বলবিদ্যা (Quantum Mechanics)',
        aliases: ['কোয়ান্টাম মেকানিক্স', 'কোয়ান্টাম ফিজিক্স', 'কোয়ান্টাম', 'Quantum'],
      },
      ru: { display: 'Квантовая механика', policy: 'B_NATIVE', aliases: ['Квантовая физика'] },
      es: { display: 'Mecánica cuántica', policy: 'B_NATIVE', aliases: ['Física cuántica'] },
      zh: { display: '量子力学', policy: 'B_NATIVE', aliases: ['量子物理', '量子'] },
      hi: {
        display: 'क्वांटम यांत्रिकी',
        policy: 'C_HYBRID',
        firstMentionFormat: 'क्वांटम यांत्रिकी (Quantum Mechanics)',
        aliases: ['क्वांटम मैकेनिक्स', 'क्वांटम फिजिक्स', 'क्वांटम'],
      },
      ar: { display: 'ميكانيكا الكم', policy: 'B_NATIVE', aliases: ['فيزياء الكم'] },
      fr: { display: 'Mécanique quantique', policy: 'B_NATIVE', aliases: ['Physique quantique'] },
      pt: { display: 'Mecânica quântica', policy: 'B_NATIVE', aliases: ['Física quântica'] },
      de: { display: 'Quantenmechanik', policy: 'B_NATIVE', aliases: ['Quantenphysik'] },
      ja: { display: '量子力学', policy: 'B_NATIVE', aliases: ['量子物理'] },
      ko: { display: '양자역학', policy: 'B_NATIVE', aliases: ['양자물리학'] },
    },
  },
  {
    canonicalEn: 'Thermodynamics',
    category: 'Science_Concept',
    context: 'Physics of heat, work, temperature, and energy',
    briefMeaning: 'Branch of physics dealing with heat, work, temperature, and entropy',
    translations: {
      en: { display: 'Thermodynamics', policy: 'B_NATIVE', aliases: ['Heat Physics'] },
      bn: {
        display: 'তাপগতিবিদ্যা',
        policy: 'C_HYBRID',
        firstMentionFormat: 'তাপগতিবিদ্যা (Thermodynamics)',
        aliases: ['থার্মোডাইনামিক্স', 'Thermodynamics'],
      },
      ru: { display: 'Термодинамика', policy: 'B_NATIVE', aliases: [] },
      es: { display: 'Termodinámica', policy: 'B_NATIVE', aliases: [] },
      zh: { display: '热力学', policy: 'B_NATIVE', aliases: [] },
      hi: {
        display: 'ऊष्मागतिकी',
        policy: 'C_HYBRID',
        firstMentionFormat: 'ऊष्मागतिकी (Thermodynamics)',
        aliases: ['थर्मोडायनामिक्स'],
      },
      ar: { display: 'الديناميكا الحرارية', policy: 'B_NATIVE', aliases: ['الترموديناميك'] },
      fr: { display: 'Thermodynamique', policy: 'B_NATIVE', aliases: [] },
      pt: { display: 'Termodinâmica', policy: 'B_NATIVE', aliases: [] },
      de: { display: 'Thermodynamik', policy: 'B_NATIVE', aliases: ['Wärmelehre'] },
      ja: { display: '熱力学', policy: 'B_NATIVE', aliases: [] },
      ko: { display: '열역학', policy: 'B_NATIVE', aliases: [] },
    },
  },
  {
    canonicalEn: 'DNA',
    category: 'Science_Concept',
    context: 'Biology & Genetics',
    briefMeaning: 'Deoxyribonucleic acid, the molecule carrying genetic instructions',
    translations: {
      en: { display: 'DNA', policy: 'A_TRANSLITERATION', aliases: ['Deoxyribonucleic acid'] },
      bn: {
        display: 'ডিএনএ (DNA)',
        policy: 'A_TRANSLITERATION',
        firstMentionFormat: 'ডিএনএ (DNA)',
        aliases: ['ডিএনএ', 'DNA'],
      },
      ru: { display: 'ДНК', policy: 'B_NATIVE', aliases: ['DNA'] },
      es: { display: 'ADN', policy: 'B_NATIVE', aliases: ['DNA'] },
      zh: { display: 'DNA (脱氧核糖核酸)', policy: 'C_HYBRID', aliases: ['DNA', '基因'] },
      hi: { display: 'डीएनए (DNA)', policy: 'A_TRANSLITERATION', aliases: ['डीएनए', 'DNA'] },
      ar: { display: 'الحمض النووي (DNA)', policy: 'C_HYBRID', aliases: ['دي إن إيه', 'DNA'] },
      fr: { display: 'ADN', policy: 'B_NATIVE', aliases: ['DNA'] },
      pt: { display: 'DNA', policy: 'A_TRANSLITERATION', aliases: ['ADN'] },
      de: { display: 'DNA', policy: 'A_TRANSLITERATION', aliases: ['DNS'] },
      ja: { display: 'DNA（デオキシリボ核酸）', policy: 'C_HYBRID', aliases: ['DNA', '遺伝子'] },
      ko: { display: 'DNA(디옥시리보핵산)', policy: 'C_HYBRID', aliases: ['DNA', '유전자'] },
    },
  },
  {
    canonicalEn: 'Photosynthesis',
    category: 'Science_Concept',
    context: 'Biology & Plants',
    briefMeaning: 'Process by which green plants convert sunlight into chemical energy',
    translations: {
      en: { display: 'Photosynthesis', policy: 'B_NATIVE', aliases: [] },
      bn: {
        display: 'সালোকসংশ্লেষণ',
        policy: 'C_HYBRID',
        firstMentionFormat: 'সালোকসংশ্লেষণ (Photosynthesis)',
        aliases: ['ফটোসিন্থেসিস', 'Photosynthesis'],
      },
      ru: { display: 'Фотосинтез', policy: 'B_NATIVE', aliases: [] },
      es: { display: 'Fotosíntesis', policy: 'B_NATIVE', aliases: [] },
      zh: { display: '光合作用', policy: 'B_NATIVE', aliases: [] },
      hi: {
        display: 'प्रकाश संश्लेषण',
        policy: 'C_HYBRID',
        firstMentionFormat: 'प्रकाश संश्लेषण (Photosynthesis)',
        aliases: ['फोटोसिंथेसिस'],
      },
      ar: { display: 'البناء الضوئي', policy: 'B_NATIVE', aliases: ['التمثيل الضوئي'] },
      fr: { display: 'Photosynthèse', policy: 'B_NATIVE', aliases: [] },
      pt: { display: 'Fotossíntese', policy: 'B_NATIVE', aliases: [] },
      de: { display: 'Photosynthese', policy: 'B_NATIVE', aliases: ['Fotosynthese'] },
      ja: { display: '光合成', policy: 'B_NATIVE', aliases: [] },
      ko: { display: '광합성', policy: 'B_NATIVE', aliases: [] },
    },
  },
  {
    canonicalEn: 'Artificial Intelligence',
    category: 'Tech_Concept',
    context: 'Technology & Computer Science',
    briefMeaning: 'Intelligence demonstrated by machines and software systems (AI)',
    translations: {
      en: { display: 'Artificial Intelligence (AI)', policy: 'B_NATIVE', aliases: ['AI'] },
      bn: {
        display: 'কৃত্রিম বুদ্ধিমত্তা (AI)',
        policy: 'C_HYBRID',
        firstMentionFormat: 'কৃত্রিম বুদ্ধিমত্তা (AI)',
        aliases: ['এআই', 'AI', 'আর্টিফিশিয়াল ইন্টেলিজেন্স'],
      },
      ru: { display: 'Искусственный интеллект (ИИ)', policy: 'C_HYBRID', aliases: ['ИИ', 'AI'] },
      es: { display: 'Inteligencia Artificial (IA)', policy: 'C_HYBRID', aliases: ['IA', 'AI'] },
      zh: { display: '人工智能 (AI)', policy: 'C_HYBRID', aliases: ['AI', '人工智能'] },
      hi: {
        display: 'आर्टिफिशियल इंटेलिजेंस (AI)',
        policy: 'C_HYBRID',
        firstMentionFormat: 'कृत्रिम बुद्धिमत्ता / आर्टिफिशियल इंटेलिजेंस (AI)',
        aliases: ['एआई', 'AI', 'कृत्रिम बुद्धिमत्ता'],
      },
      ar: { display: 'الذكاء الاصطناعي (AI)', policy: 'C_HYBRID', aliases: ['AI'] },
      fr: { display: 'Intelligence Artificielle (IA)', policy: 'C_HYBRID', aliases: ['IA', 'AI'] },
      pt: { display: 'Inteligência Artificial (IA)', policy: 'C_HYBRID', aliases: ['IA', 'AI'] },
      de: { display: 'Künstliche Intelligenz (KI)', policy: 'C_HYBRID', aliases: ['KI', 'AI'] },
      ja: { display: '人工知能（AI）', policy: 'C_HYBRID', aliases: ['AI', 'エーアイ'] },
      ko: { display: '인공지능(AI)', policy: 'C_HYBRID', aliases: ['AI', '에이아이'] },
    },
  },
];

/**
 * Checks whether a cached translation entry matches the current glossary version.
 */
export function isCacheGlossaryValid(cachedVersion?: string): boolean {
  return cachedVersion === GLOSSARY_VERSION;
}

/**
 * Given a user search query, returns an array of normalized search terms
 * including the original query plus any matching canonical terms, localized display forms,
 * and aliases across the glossary.
 */
export function resolveSearchAliases(query: string, language?: Language): string[] {
  const clean = query.trim().toLowerCase();
  if (!clean) return [];

  const matchedTerms = new Set<string>([clean]);

  for (const item of CENTRAL_GLOSSARY) {
    const allFormsForTerm = new Set<string>();
    allFormsForTerm.add(item.canonicalEn.toLowerCase());

    const langsToCheck: Language[] = language
      ? [language, 'en', 'bn']
      : (Object.keys(item.translations) as Language[]);

    for (const lang of langsToCheck) {
      const entry = item.translations[lang];
      if (!entry) continue;
      allFormsForTerm.add(entry.display.toLowerCase());
      if (entry.firstMentionFormat) {
        allFormsForTerm.add(entry.firstMentionFormat.toLowerCase());
      }
      if (entry.aliases) {
        for (const a of entry.aliases) {
          allFormsForTerm.add(a.toLowerCase());
        }
      }
    }

    // Check if the query matches or is contained within any form of this glossary term
    let isMatch = false;
    for (const form of allFormsForTerm) {
      if (form === clean || form.includes(clean) || clean.includes(form)) {
        isMatch = true;
        break;
      }
    }

    if (isMatch) {
      for (const form of allFormsForTerm) {
        matchedTerms.add(form);
      }
    }
  }

  return Array.from(matchedTerms);
}

/**
 * Checks whether `targetText` matches `query` directly or via any glossary alias.
 */
export function matchesSearchWithAliases(
  targetText: string | undefined | null,
  query: string,
  language?: Language
): boolean {
  if (!targetText) return false;
  const cleanQuery = query.trim().toLowerCase();
  if (!cleanQuery) return true;

  const normalizedTarget = targetText.toLowerCase();
  if (normalizedTarget.includes(cleanQuery)) return true;

  const expandedAliases = resolveSearchAliases(cleanQuery, language);
  return expandedAliases.some((alias) => normalizedTarget.includes(alias));
}

/**
 * Builds a concise, context-aware terminology policy instruction block for AI prompts.
 * Injects ONLY relevant glossary entries for the given language, category/domain, and source text.
 */
export function buildTerminologyInstruction(
  language: Language,
  domainContext?: string,
  sourceText?: string
): string {
  if (language === 'en') {
    return `TERMINOLOGY POLICY (English): Use clear, accurate international scientific and academic terminology. Keep book titles and proper nouns in their canonical recognizable forms.`;
  }

  const contextLower = `${domainContext || ''} ${sourceText || ''}`.toLowerCase();

  // Select relevant glossary terms (always include matching terms, or core science/subject terms)
  const relevantEntries = CENTRAL_GLOSSARY.filter((item) => {
    if (item.category === 'UI') return false; // AI content generation doesn't need UI button glossary unless translating UI
    const canonicalLower = item.canonicalEn.toLowerCase();
    if (contextLower.includes(canonicalLower)) return true;

    const entry = item.translations[language];
    if (entry?.display && contextLower.includes(entry.display.toLowerCase())) return true;
    if (entry?.aliases?.some((a) => contextLower.includes(a.toLowerCase()))) return true;

    // Include core Science_Concept & Subject terms when domainContext is science/physics/universe/biology/tech
    if (
      /science|physics|universe|astronomy|space|biology|chemistry|technology|research|fact/i.test(
        contextLower
      ) &&
      (item.category === 'Science_Concept' || item.category === 'Tech_Concept' || item.category === 'Subject')
    ) {
      return true;
    }
    return false;
  }).slice(0, 12);

  const termRules = relevantEntries
    .map((item) => {
      const entry = item.translations[language];
      if (!entry) return '';
      if (entry.policy === 'C_HYBRID' && entry.firstMentionFormat) {
        return `- "${item.canonicalEn}" -> First mention: "${entry.firstMentionFormat}", subsequent mentions: "${entry.display}"`;
      }
      return `- "${item.canonicalEn}" -> "${entry.display}"`;
    })
    .filter(Boolean)
    .join('\n');

  const scriptPurityRule =
    language === 'bn'
      ? 'STRICT SCRIPT & TERMINOLOGY POLICY (Bengali): Write in natural, fluent Bengali without mixing Hindi/Devanagari or other foreign scripts. Keep popular international terms like "ব্ল্যাক হোল", "ডিএনএ (DNA)", "কৃত্রিম বুদ্ধিমত্তা (AI)", "কোয়ান্টাম" in natural Bengali usage instead of archaic/unnatural literal translations. Never literally translate book titles (keep titles like "Atomic Habits" or "Thinking, Fast and Slow" recognizable).'
      : language === 'hi'
      ? 'STRICT SCRIPT & TERMINOLOGY POLICY (Hindi): Write in pure Devanagari script (plus English in parentheses for technical clarity) — NEVER mix Bengali characters (like র, বা, ্যা) or Urdu/Arabic characters. Introduce major scientific terms with their English equivalent in parentheses on first mention, and keep international acronyms (DNA, AI) recognizable.'
      : `STRICT TERMINOLOGY POLICY (${language}): Write in natural, authentic ${language} without mixing unrelated character scripts (never mix Cyrillic, Hebrew, Katakana, or Bengali characters into another language). Retain international acronyms (DNA, RNA, AI) or pair native scientific terms with their recognizable international term where helpful. Do not literally translate well-known book titles.`;

  return `${scriptPurityRule}${termRules ? `\nApproved Glossary Mappings for ${language}:\n${termRules}` : ''}`;
}
