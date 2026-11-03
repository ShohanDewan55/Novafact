const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../services/bookSummaries');
const files = ['atomicHabits.ts', 'theAlchemist.ts', 'sapiens.ts', 'psychologyOfMoney.ts', 'thinkAndGrowRich.ts', 'ikigai.ts', 'deepWork.ts', 'gitanjali.ts'];
const langs = ['en', 'bn', 'hi', 'es', 'ru', 'zh', 'ar', 'fr', 'pt', 'de', 'ja', 'ko'];

files.forEach(f => {
  console.log(`\n================= ${f} =================`);
  const content = fs.readFileSync(path.join(dir, f), 'utf8');
  langs.forEach(lang => {
    // Find the language block
    const langStart = content.indexOf(`  ${lang}: \``);
    if (langStart === -1) {
      console.log(`  ${lang}: NOT FOUND`);
      return;
    }
    const nextLangIdx = langs.indexOf(lang) + 1;
    const endToken = nextLangIdx < langs.length ? `\n  ${langs[nextLangIdx]}: \`` : '\n};';
    const langEnd = content.indexOf(endToken, langStart);
    const block = content.slice(langStart, langEnd > -1 ? langEnd : content.length);
    const headings = block.split('\n').filter(l => l.startsWith('## ') && !l.startsWith('### '));
    console.log(`  ${lang}: [${headings.length} headings] -> ${headings.map(h => h.replace('## ', '')).join(' | ')}`);
  });
});
