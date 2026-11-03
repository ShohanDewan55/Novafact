const fs = require('fs');
const path = require('path');

const CANONICAL = {
  en: ['Book Introduction', 'Main Idea', 'Major Concepts and Arguments', 'Important Lessons', 'Brief Practical Application', 'Final Takeaway'],
  bn: ['বইয়ের পরিচিতি', 'মূল ভাবনা', 'প্রধান ধারণা ও যুক্তি', 'গুরুত্বপূর্ণ শিক্ষা', 'দৈনন্দিন জীবনের সংক্ষিপ্ত প্রয়োগ', 'চূড়ান্ত শিক্ষা'],
  hi: ['पुस्तक परिचय', 'मूल विचार', 'प्रमुख अवधारणाएं और तर्क', 'महत्वपूर्ण सीख', 'दैनिक जीवन में संक्षिप्त उपयोग', 'अंतिम निष्कर्ष'],
  es: ['Introducción del libro', 'Idea principal', 'Conceptos principales y argumentos', 'Lecciones importantes', 'Aplicación práctica breve', 'Conclusión final'],
  ru: ['Введение о книге', 'Главная мысль', 'Ключевые концепции и аргументы', 'Важнейшие уроки', 'Краткое практическое применение', 'Главный вывод'],
  zh: ['书籍简介', '核心主旨', '主要概念与论证', '重要启示', '简明实践应用', '终极结语'],
  ar: ['مقدمة عن الكتاب', 'الفكرة الأساسية', 'المفاهيم والحجج الرئيسية', 'دروس وعبر مهمة', 'تطبيق عملي موجز', 'الخلاصة النهائية'],
  fr: ['Présentation du livre', 'Idée centrale', 'Concepts majeurs et arguments', 'Leçons importantes', 'Brève application pratique', 'Enseignement final'],
  pt: ['Introdução do livro', 'Ideia central', 'Conceitos principais e argumentos', 'Lições importantes', 'Breve aplicação prática', 'Lição final'],
  de: ['Bucheinführung', 'Hauptidee', 'Wichtigste Konzepte und Argumente', 'Bedeutende Lehren', 'Kurze praktische Anwendung', 'Wesentliche Schlussfolgerung'],
  ja: ['本の紹介', '中心となる考え（メインアイデア）', '主要な概念と論証', '重要な教訓', '日常生活での実践法（簡潔版）', '最終的な結論'],
  ko: ['도서 소개', '핵심 아이디어', '주요 개념과 논거', '중요한 교훈', '일상에서의 간결한 실천', '최종 교훈']
};

const files = ['atomicHabits.ts', 'theAlchemist.ts', 'sapiens.ts', 'psychologyOfMoney.ts', 'thinkAndGrowRich.ts', 'ikigai.ts', 'deepWork.ts', 'gitanjali.ts'];
const langs = ['en', 'bn', 'hi', 'es', 'ru', 'zh', 'ar', 'fr', 'pt', 'de', 'ja', 'ko'];

let totalErrors = 0;
let totalChecked = 0;

files.forEach(f => {
  const content = fs.readFileSync(path.join(__dirname, '../services/bookSummaries', f), 'utf8');
  langs.forEach(lang => {
    totalChecked++;
    const startToken = `  ${lang}: \``;
    const startIdx = content.indexOf(startToken);
    if (startIdx === -1) {
      console.error(`ERROR: ${f} [${lang}] not found!`);
      totalErrors++;
      return;
    }
    const bodyStart = startIdx + startToken.length;
    const nextLangIdx = langs.indexOf(lang) + 1;
    const endToken = nextLangIdx < langs.length ? `\n  ${langs[nextLangIdx]}: \`` : '\n};';
    const endIdx = content.indexOf(endToken, bodyStart);
    const text = content.slice(bodyStart, endIdx > -1 ? endIdx : content.length);

    const h2s = text.split('\n')
      .filter(l => l.trim().startsWith('## ') && !l.trim().startsWith('### '))
      .map(l => l.trim().replace(/^##\s+/, ''));

    const expected = CANONICAL[lang];
    if (h2s.length !== 6) {
      console.error(`MISMATCH count in ${f} [${lang}]: found ${h2s.length} headings (expected 6) ->`, h2s);
      totalErrors++;
    } else {
      for (let i = 0; i < 6; i++) {
        if (h2s[i] !== expected[i]) {
          console.error(`HEADING MISMATCH in ${f} [${lang}]: index ${i} found "${h2s[i]}" expected "${expected[i]}"`);
          totalErrors++;
        }
      }
    }

    // Word count check
    // In Chinese/Japanese, word count by characters or tokens, in others by space
    const wordCount = (lang === 'zh' || lang === 'ja') ? text.replace(/\s+/g, '').length : text.trim().split(/\s+/).length;
    if (wordCount < 600) {
      console.warn(`WARNING: Low length in ${f} [${lang}]: ${wordCount} words/chars`);
    }
  });
});

console.log(`\n===========================================`);
console.log(`Audited ${totalChecked} summary blocks (8 books x 12 languages)`);
console.log(`Total Errors: ${totalErrors}`);
console.log(`===========================================\n`);

console.log('Book Word Counts (English):');
files.forEach(f => {
  const content = fs.readFileSync(path.join(__dirname, '../services/bookSummaries', f), 'utf8');
  const enStart = content.indexOf('  en: `');
  const bnStart = content.indexOf('  bn: `');
  const enText = content.slice(enStart + 7, bnStart);
  console.log(`  ${f.padEnd(25)} : ${enText.trim().split(/\s+/).length} words`);
});

