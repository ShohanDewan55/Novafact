const fs = require('fs');
const path = require('path');

const CANONICAL = {
  en: {
    intro: '## Book Introduction',
    mainIdea: '## Main Idea',
    concepts: '## Major Concepts and Arguments',
    lessons: '## Important Lessons',
    app: '## Brief Practical Application',
    takeaway: '## Final Takeaway'
  },
  bn: {
    intro: '## বইয়ের পরিচিতি',
    mainIdea: '## মূল ভাবনা',
    concepts: '## প্রধান ধারণা ও যুক্তি',
    lessons: '## গুরুত্বপূর্ণ শিক্ষা',
    app: '## দৈনন্দিন জীবনের সংক্ষিপ্ত প্রয়োগ',
    takeaway: '## চূড়ান্ত শিক্ষা'
  },
  hi: {
    intro: '## पुस्तक परिचय',
    mainIdea: '## मूल विचार',
    concepts: '## प्रमुख अवधारणाएं और तर्क',
    lessons: '## महत्वपूर्ण सीख',
    app: '## दैनिक जीवन में संक्षिप्त उपयोग',
    takeaway: '## अंतिम निष्कर्ष'
  },
  es: {
    intro: '## Introducción del libro',
    mainIdea: '## Idea principal',
    concepts: '## Conceptos principales y argumentos',
    lessons: '## Lecciones importantes',
    app: '## Aplicación práctica breve',
    takeaway: '## Conclusión final'
  },
  ru: {
    intro: '## Введение о книге',
    mainIdea: '## Главная мысль',
    concepts: '## Ключевые концепции и аргументы',
    lessons: '## Важнейшие уроки',
    app: '## Краткое практическое применение',
    takeaway: '## Главный вывод'
  },
  zh: {
    intro: '## 书籍简介',
    mainIdea: '## 核心主旨',
    concepts: '## 主要概念与论证',
    lessons: '## 重要启示',
    app: '## 简明实践应用',
    takeaway: '## 终极结语'
  },
  ar: {
    intro: '## مقدمة عن الكتاب',
    mainIdea: '## الفكرة الأساسية',
    concepts: '## المفاهيم والحজج الرئيسية',
    lessons: '## دروس وعبر مهمة',
    app: '## تطبيق عملي موجز',
    takeaway: '## الخلاصة النهائية'
  },
  fr: {
    intro: '## Présentation du livre',
    mainIdea: '## Idée centrale',
    concepts: '## Concepts majeurs et arguments',
    lessons: '## Leçons importantes',
    app: '## Brève application pratique',
    takeaway: '## Enseignement final'
  },
  pt: {
    intro: '## Introdução do livro',
    mainIdea: '## Ideia central',
    concepts: '## Conceitos principais e argumentos',
    lessons: '## Lições importantes',
    app: '## Breve aplicação prática',
    takeaway: '## Lição final'
  },
  de: {
    intro: '## Bucheinführung',
    mainIdea: '## Hauptidee',
    concepts: '## Wichtigste Konzepte und Argumente',
    lessons: '## Bedeutende Lehren',
    app: '## Kurze praktische Anwendung',
    takeaway: '## Wesentliche Schlussfolgerung'
  },
  ja: {
    intro: '## 本の紹介',
    mainIdea: '## 中心となる考え（メインアイデア）',
    concepts: '## 主要な概念と論証',
    lessons: '## 重要な教訓',
    app: '## 日常生活での実践法（簡潔版）',
    takeaway: '## 最終的な結論'
  },
  ko: {
    intro: '## 도서 소개',
    mainIdea: '## 핵심 아이디어',
    concepts: '## 주요 개념과 논거',
    lessons: '## 중요한 교훈',
    app: '## 일상에서의 간결한 실천',
    takeaway: '## 최종 교훈'
  }
};

const langs = ['en', 'bn', 'hi', 'es', 'ru', 'zh', 'ar', 'fr', 'pt', 'de', 'ja', 'ko'];
const files = ['atomicHabits.ts', 'theAlchemist.ts', 'sapiens.ts', 'psychologyOfMoney.ts'];

files.forEach(fileName => {
  const filePath = path.join(__dirname, '../services/bookSummaries', fileName);
  let content = fs.readFileSync(filePath, 'utf8');

  langs.forEach(lang => {
    const canon = CANONICAL[lang];
    const startToken = `  ${lang}: \``;
    const startIdx = content.indexOf(startToken);
    if (startIdx === -1) return;
    const bodyStart = startIdx + startToken.length;

    const nextLangIdx = langs.indexOf(lang) + 1;
    const endToken = nextLangIdx < langs.length ? `\n  ${langs[nextLangIdx]}: \`` : '\n};';
    const endIdx = content.indexOf(endToken, bodyStart);
    if (endIdx === -1) return;

    let text = content.slice(bodyStart, endIdx);

    // Split text by lines
    const lines = text.split('\n');

    // Find all H2 indices
    const h2Indices = [];
    lines.forEach((l, idx) => {
      if (l.trim().startsWith('## ')) {
        h2Indices.push(idx);
      }
    });

    // We expect 5 H2 headings originally in these 4 books:
    // [0]: What This Book Is About
    // [1]: Major Concepts and Arguments
    // [2]: Important Principles... (intermediate)
    // [3]: How the Ideas Connect...
    // [4]: Practical Application...
    // [5]: Final Takeaway (if already 6) or [4]: Final Takeaway if 5.
    
    // Let's verify and reconstruct cleanly.
    // 1. Initial section (from line 0 to line before h2Indices[1])
    const introSectionLines = lines.slice(0, h2Indices[1]);
    // The first line might be `## ...`
    const bodyIntroLines = introSectionLines.filter(l => !l.trim().startsWith('## '));
    // Split into paragraphs (separated by empty lines or ---)
    const rawParagraphs = [];
    let curPara = [];
    bodyIntroLines.forEach(l => {
      if (l.trim() === '' || l.trim() === '---') {
        if (curPara.length > 0) {
          rawParagraphs.push(curPara.join('\n').trim());
          curPara = [];
        }
      } else {
        curPara.push(l);
      }
    });
    if (curPara.length > 0) {
      rawParagraphs.push(curPara.join('\n').trim());
    }

    let p1 = rawParagraphs[0] || '';
    let p2 = rawParagraphs.slice(1).join('\n\n') || '';

    // If there's only 1 paragraph, split in half by sentences or double newline
    if (!p2 && p1.includes('\n\n')) {
      const parts = p1.split('\n\n');
      p1 = parts[0];
      p2 = parts.slice(1).join('\n\n');
    }

    const newIntroBlock = `${canon.intro}\n${p1}\n\n${canon.mainIdea}\n${p2}`;

    // Now look at the remaining H2 sections
    // Section 1: h2Indices[1] -> h2Indices[2]
    // Section 2: h2Indices[2] -> h2Indices[3]
    // Section 3: h2Indices[3] -> h2Indices[4]
    // Section 4: h2Indices[4] -> h2Indices[5] (if 6 total)
    // Section 5: h2Indices[5] -> end
    
    let conceptsLines = [];
    let lessonsLines = [];
    let appLines = [];
    let takeawayLines = [];

    if (h2Indices.length >= 6) {
      // 6 original H2s:
      // [1] Concepts
      // [2] Intermediate principles -> demote to ###
      // [3] Lessons
      // [4] Application
      // [5] Takeaway
      const sec1 = lines.slice(h2Indices[1] + 1, h2Indices[2]).join('\n').trim();
      const intermediateTitle = lines[h2Indices[2]].trim().replace(/^##\s+/, '');
      const sec2 = lines.slice(h2Indices[2] + 1, h2Indices[3]).join('\n').trim();
      const combinedConcepts = `${sec1}\n\n### ${intermediateTitle}\n${sec2}`;
      conceptsLines = [canon.concepts, combinedConcepts];

      lessonsLines = [canon.lessons, lines.slice(h2Indices[3] + 1, h2Indices[4]).join('\n').trim()];
      appLines = [canon.app, lines.slice(h2Indices[4] + 1, h2Indices[5]).join('\n').trim()];
      takeawayLines = [canon.takeaway, lines.slice(h2Indices[5] + 1).join('\n').trim()];
    } else if (h2Indices.length === 5) {
      // 5 original H2s:
      // [1] Concepts
      // [2] Lessons
      // [3] Application
      // [4] Takeaway
      // (or [2] is intermediate)
      // Let's check title of [2]:
      const t2 = lines[h2Indices[2]].toLowerCase();
      if (t2.includes('lesson') || t2.includes('connect') || t2.includes('শিক্ষা') || t2.includes('सीख') || t2.includes('lecciones') || t2.includes('уроки') || t2.includes('启示') || t2.includes('دروس') || t2.includes('lehren') || t2.includes('教訓') || t2.includes('교훈')) {
        conceptsLines = [canon.concepts, lines.slice(h2Indices[1] + 1, h2Indices[2]).join('\n').trim()];
        lessonsLines = [canon.lessons, lines.slice(h2Indices[2] + 1, h2Indices[3]).join('\n').trim()];
        appLines = [canon.app, lines.slice(h2Indices[3] + 1, h2Indices[4]).join('\n').trim()];
        takeawayLines = [canon.takeaway, lines.slice(h2Indices[4] + 1).join('\n').trim()];
      } else {
        // [2] is intermediate, [3] is lessons or app? Let's check h2Indices[3]
        const t3 = lines[h2Indices[3]].toLowerCase();
        if (t3.includes('application') || t3.includes('প্রয়োগ') || t3.includes('उपयोग') || t3.includes('aplicación') || t3.includes('применение') || t3.includes('实践') || t3.includes('تطبيق') || t3.includes('anwendung') || t3.includes('実')) {
          // [2] is lessons/intermediate
          conceptsLines = [canon.concepts, lines.slice(h2Indices[1] + 1, h2Indices[2]).join('\n').trim()];
          lessonsLines = [canon.lessons, lines.slice(h2Indices[2] + 1, h2Indices[3]).join('\n').trim()];
          appLines = [canon.app, lines.slice(h2Indices[3] + 1, h2Indices[4]).join('\n').trim()];
          takeawayLines = [canon.takeaway, lines.slice(h2Indices[4] + 1).join('\n').trim()];
        }
      }
    }

    const updatedText = [
      newIntroBlock,
      '',
      conceptsLines.join('\n\n'),
      '',
      lessonsLines.join('\n\n'),
      '',
      appLines.join('\n\n'),
      '',
      takeawayLines.join('\n\n')
    ].join('\n');

    content = content.slice(0, bodyStart) + updatedText + content.slice(endIdx);
  });

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${fileName}`);
});
