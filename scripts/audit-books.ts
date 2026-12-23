import { ALL_MODULAR_BOOK_SUMMARIES } from '../services/bookSummaries/index';
import type { Language } from '../types';

const LANGS: Language[] = ['en', 'bn', 'hi', 'es', 'ru', 'zh', 'ar', 'fr', 'pt', 'de', 'ja', 'ko'];

interface BookMetrics {
  id: string;
  wordsBn: number;
  wordsEn: number;
  missingLangs: string[];
  unmatchedH2: string[];
  h2CountErrors: string[];
  bracketsBn: number;
  midParaBoldsBn: number;
  midParaBoldsEn: number;
  mechH3Bn: number;
  mechH3En: number;
  longBulletsBn: number;
  longBulletsEn: number;
  academicSignalsBn: number;
  katexRiskLangs: string[];
}

function matchesRendererIcon(title: string): boolean {
  const t = title.toLowerCase();
  const patterns = [
    'practical application', 'সংক্ষিপ্ত প্রয়োগ', 'বাস্তবিক প্রয়োগ', 'বাস্তব জীবনে প্রয়োগ',
    'संक्षिप्त उपयोग', 'संक्षिप्त अनुप्रयोग', 'व्यावहारिक अनुप्रयोग', 'संक्षिप्त प्रयोग',
    'aplicación práctica', 'практическое применение', '实践应用', '简明实践', '简明应用',
    'تطبيق عملي', 'brève application', 'application pratique', 'breve aplicação',
    'aplicação prática', 'praktische anwendung', '実践法', '簡潔な実践', '간결한 실천', '간단한 실천',
    'deep reflection', 'literary reflection', 'জীবনবোধ ও প্রতিফলন', 'গভীর উপলব্ধি ও প্রতিফলন',
    'गहन चिंतन', 'साहित्यिक चिंतन', 'reflexión profunda', 'глубокое осмысление',
    '深度思考', '文学沉思', 'تأمل عميق', 'réflexion profonde', 'reflexão profunda',
    'tiefe reflexion', '深い省察', '깊은 성찰',
    'book introduction', 'about the book', 'পরিচিতি', 'পটভূমি', 'परिचय', 'पृष्ठभूमि',
    'introducción', 'введение', '简介', 'مقدمة', 'présentation', 'introduction au livre',
    'introduction du livre', 'introdução', 'bucheinführung', '紹介', '소개',
    'story and themes', 'narrative and symbolism', 'poetic themes', 'কাহিনি', 'গল্পের প্রবাহ',
    'কবিতার', 'कथा और', 'काव्य और', 'historia y temas', 'narrativa y', 'сюжет и',
    '故事与', '诗歌与', 'القصة و', 'السرد و', 'récit et', 'história e', 'handlung und',
    '物語と', '이야기와',
    'main idea', 'central thesis', 'central question', 'core vision',
    'মূল ভাবনা', 'মূল প্রশ্ন', 'মূল দৃষ্টিভঙ্গি', 'মূল দর্শন', 'মূল বিচার',
    'मूल विचार', 'मूल प्रश्न', 'मुख्य विचार', 'idea principal', 'tesis central',
    'главная мысль', 'главная идея', '核心主旨', '核心思想', 'الفكرة الأساسية',
    'الفكرة الرئيسية', 'idée centrale', 'idée principale', 'ideia central', 'ideia principal',
    'hauptidee', 'hauptgedanke', 'メインアイデア', '中心的な考え', '中心となる考え', '핵심 아이디어',
    'evidence and analysis', 'scientific exploration', 'historical analysis', 'economic foundations',
    'economic analysis', 'প্রমাণ ও বিশ্লেষণ', 'বৈজ্ঞানিক অনুসন্ধান', 'ঐতিহাসিক বিশ্লেষণ', 'অর্থনৈতিক',
    'वैज्ञानिक प्रमाण', 'ऐतिहासिक विश्लेषण', 'आर्थिक', 'evidencia y análisis', 'exploración científica',
    'análisis histórico', 'fundamentos económicos', 'научные доказательства', 'научное исследование',
    'исторический анализ', 'экономические основы', '科学探索', '证据与分析', '历史分析', '经济原理',
    'الأدلة والتحليل', 'الاستكشاف العلمي', 'التحليل التاريخي', 'الأسس الاقتصادية',
    'preuves et analyse', 'exploration scientifique', 'analyse historique', 'fondements économiques',
    'evidências e análise', 'exploração científica', 'análise histórica', 'fundamentos econômicos',
    'wissenschaftliche analyse', 'wissenschaftliche erforschung', 'historische analyse',
    'wirtschaftliche grundlagen', '科学的探求', '歴史と分析', '経済の原理',
    '과학적 탐구', '역사와 분석', '경제 원리',
    'philosophical teachings', 'life journey', 'strategic principles',
    'দার্শনিক শিক্ষা', 'জীবনযাত্রা', 'রণনীতি', 'दार्शनिक', 'जीवन यात्रा', 'रणनीतिक',
    'enseñanzas filosóficas', 'camino de vida', 'principios estratégicos',
    'философские', 'жизненный путь', 'стратегические принципы', '哲学', '人生历程', '战略原则',
    'الفلسفية', 'مسيرة الحياة', 'المبادئ الاستراتيجية', 'enseignements philosophiques',
    'parcours de vie', 'principes stratégiques', 'ensinamentos filosóficos', 'jornada de vida',
    'princípios estratégicos', 'philosophische', 'lebensweg', 'strategische prinzipien',
    '哲学の教え', '人生の歩み', '戦略の原則', '철학적 가르침', '삶의 여정', '전략 원칙',
    'limits and', 'সীমাবদ্ধতা', 'सीमा', 'límites y', 'ограничения', '局限与',
    'الحدود و', 'limites et', 'limites e', 'grenzen und', '限界と', '한계와',
    'major concepts', 'প্রধান ধারণা', 'মতবাদ', 'তত্ত্ব', 'प्रमुख अवधारणाएं', 'प्रमुख अवधारणाएँ',
    'conceptos principales', 'conceptos y argumentos', 'ключевые концепции', 'основные концепции',
    '主要概念', 'المفاهيم', 'concepts majeurs', 'concepts et arguments', 'conceitos principais',
    'principais conceitos', 'conceitos e argumentos principais', 'wichtigste konzepte',
    'wichtige konzepte', '主要な概念', '주요 개념',
    'important lessons', 'key insights', 'গুরুত্বপূর্ণ শিক্ষা', 'মূল উপলব্ধি', 'কী শেখা যায়',
    'महत्वपूर्ण सीख', 'महत्वपूर्ण शिक्षाएं', 'मुख्य अंतर्दृष्टि', 'क्या सीख', 'lecciones importantes',
    'ideas clave', 'важнейшие уроки', 'важные уроки', 'ключевые выводы', '重要启示', '深刻洞见',
    'دروس وعبر', 'دروس هامة', 'أهم الرؤى', 'الدروس المستفادة', 'leçons importantes', 'idées clés',
    'lições importantes', 'lições essenciais', 'bedeutende lehren', 'wichtige lehren',
    'zentrale erkenntnisse', '重要な教訓', '重要な洞察', '중요한 교훈', '핵심 통찰',
    'takeaway', 'enduring legacy', 'lasting reflection', 'চূড়ান্ত শিক্ষা', 'চূড়ান্ত শিক্ষা',
    'চূড়ান্ত বার্তা', 'চিরন্তন আবেদন', 'अंतिम निष्कर्ष', 'शाश्वत संदेश', 'conclusión final',
    'legado', 'главный вывод', 'итоговый вывод', '终极结语', '最终总结', '最终结语',
    'الخلاصة النهائية', 'enseignement final', 'conclusion finale', 'lição final', 'conclusão final',
    'schlussfolgerung', 'abschließendes fazit', '最終的な結論', '最終的なまとめ',
    '최종 교훈', '최종 요약', '최종 결론',
  ];
  return patterns.some((p) => t.includes(p));
}

const MECH_H3_BN_REGEX =
  /(অধ্যায়|অধ্যায়|পর্ব|খণ্ড|পত্র|প্রস্তাবনা|ভূমিকা|অংশ|স্তবক|গীত|১\.|২\.|৩\.|৪\.|৫\.|৬\.|৭\.|৮\.|৯\.|^\s*###\s+\d+\.|Chapter|Part)/i;

const MECH_H3_EN_REGEX =
  /(^###\s+(?:\d+\.|Chapter|Part|Book|Letter|Section|Prologue|Introduction)\b|Chapters?\s+\d+|Parts?\s+[IVX\d]+)/i;

const ACADEMIC_SIGNAL_BN_REGEX =
  /(বিশ্ববিদ্যালয়|অধ্যাপক|গবেষণাগার|পরীক্ষাগার|জার্নাল|\bESM\b|\bfMRI\b|ড\.\s|১৯\d\d–[১২০৯]\d\d)/g;

function countMidParaBolds(text: string): number {
  return text
    .split('\n')
    .filter((l) => !l.trim().startsWith('#'))
    .reduce((acc, l) => {
      const cleaned = l.replace(/^\s*[-*•\d.]+\s*\*\*[^*]+\*\*[:：]?/, '');
      return acc + (cleaned.match(/\*\*[^*\n]+\*\*/g) || []).length;
    }, 0);
}

function countLongBullets(text: string, maxWords: number): number {
  return text
    .split('\n')
    .filter((l) => (/^\s*[-*•]\s+/.test(l) || /^\s*\d+\.\s+/.test(l)) && l.split(/\s+/).filter(Boolean).length > maxWords)
    .length;
}

const results: BookMetrics[] = [];

for (const [id, langs] of Object.entries(ALL_MODULAR_BOOK_SUMMARIES)) {
  const missingLangs: string[] = [];
  const unmatchedH2: string[] = [];
  const h2CountErrors: string[] = [];
  const katexRiskLangs: string[] = [];

  for (const lang of LANGS) {
    const text = langs[lang];
    if (!text || text.trim().length < 200) {
      missingLangs.push(lang);
      continue;
    }

    const h2s = (text.match(/^##\s+.+$/gm) || []).map((h) => h.replace(/^##\s+/, '').replace(/\*/g, '').trim());
    if (h2s.length !== 6) {
      h2CountErrors.push(`${lang}:${h2s.length}`);
    }
    for (const h2 of h2s) {
      if (!matchesRendererIcon(h2)) {
        unmatchedH2.push(`${lang}:"${h2}"`);
      }
    }

    if (/(?<!\d)\$[^\s$\n][^$\n]*\$(?!\d)/.test(text)) {
      katexRiskLangs.push(lang);
    }
  }

  const bn = langs.bn || '';
  const en = langs.en || '';

  results.push({
    id,
    wordsBn: bn.split(/\s+/).filter(Boolean).length,
    wordsEn: en.split(/\s+/).filter(Boolean).length,
    missingLangs,
    unmatchedH2,
    h2CountErrors,
    bracketsBn: (bn.match(/\([^()\n]*[A-Za-z][^()\n]*\)/g) || []).length,
    midParaBoldsBn: countMidParaBolds(bn),
    midParaBoldsEn: countMidParaBolds(en),
    mechH3Bn: (bn.match(/^###\s+.+$/gm) || []).filter((h) => MECH_H3_BN_REGEX.test(h)).length,
    mechH3En: (en.match(/^###\s+.+$/gm) || []).filter((h) => MECH_H3_EN_REGEX.test(h)).length,
    longBulletsBn: countLongBullets(bn, 55),
    longBulletsEn: countLongBullets(en, 65),
    academicSignalsBn: (bn.match(ACADEMIC_SIGNAL_BN_REGEX) || []).length,
    katexRiskLangs,
  });
}

let structuralFail = 0;
let editorialNeedsPolish = 0;

console.log('=== NOVAFACT BOOK SUMMARY AUDIT (BN + EN QUALITY + 12-LANG STRUCTURE) ===\n');

for (const r of results) {
  const hasStructIssue =
    r.missingLangs.length > 0 ||
    r.unmatchedH2.length > 0 ||
    r.h2CountErrors.length > 0 ||
    r.katexRiskLangs.length > 0;

  const hasEditorialIssue =
    r.bracketsBn > 0 ||
    r.midParaBoldsBn > 2 ||
    r.midParaBoldsEn > 2 ||
    r.mechH3Bn > 0 ||
    r.mechH3En > 0 ||
    r.longBulletsBn > 0 ||
    r.longBulletsEn > 0 ||
    r.academicSignalsBn >= 5 ||
    r.wordsBn < 850 ||
    r.wordsEn < 850;

  if (hasStructIssue) structuralFail++;
  if (hasEditorialIssue) editorialNeedsPolish++;

  if (hasStructIssue || hasEditorialIssue) {
    const flags: string[] = [];
    if (r.missingLangs.length) flags.push(`missing:[${r.missingLangs.join(',')}]`);
    if (r.h2CountErrors.length) flags.push(`h2Count:[${r.h2CountErrors.join(',')}]`);
    if (r.unmatchedH2.length) flags.push(`unmatchedH2:[${r.unmatchedH2.join('; ')}]`);
    if (r.bracketsBn) flags.push(`bnBrk:${r.bracketsBn}`);
    if (r.midParaBoldsBn > 2) flags.push(`bnBold:${r.midParaBoldsBn}`);
    if (r.midParaBoldsEn > 2) flags.push(`enBold:${r.midParaBoldsEn}`);
    if (r.mechH3Bn) flags.push(`bnMechH3:${r.mechH3Bn}`);
    if (r.mechH3En) flags.push(`enMechH3:${r.mechH3En}`);
    if (r.longBulletsBn) flags.push(`bnLongBul:${r.longBulletsBn}`);
    if (r.longBulletsEn) flags.push(`enLongBul:${r.longBulletsEn}`);
    if (r.academicSignalsBn >= 5) flags.push(`bnAcad:${r.academicSignalsBn}`);
    if (r.katexRiskLangs.length) flags.push(`katex:[${r.katexRiskLangs.join(',')}]`);
    if (r.wordsBn < 850) flags.push(`bnShort:${r.wordsBn}w`);
    if (r.wordsEn < 850) flags.push(`enShort:${r.wordsEn}w`);

    console.log(`[POLISH] ${r.id.padEnd(32)} (bn:${String(r.wordsBn).padStart(4)}w | en:${String(r.wordsEn).padStart(4)}w) -> ${flags.join(' | ')}`);
  } else {
    console.log(`[PASS]   ${r.id.padEnd(32)} (bn:${String(r.wordsBn).padStart(4)}w | en:${String(r.wordsEn).padStart(4)}w)`);
  }
}

console.log('\n=== SUMMARY ===');
console.log(`Total Books Audited       : ${results.length} (${results.length * LANGS.length} language entries)`);
console.log(`Structural/Renderer Fails : ${structuralFail}`);
console.log(`Editorial Polish Needed   : ${editorialNeedsPolish} / ${results.length}`);
console.log(`Fully Clean (BN + EN)     : ${results.length - editorialNeedsPolish} / ${results.length}`);
