const fs = require('fs');
const files = ['atomicHabits.ts', 'theAlchemist.ts', 'sapiens.ts', 'psychologyOfMoney.ts'];
const langs = ['en', 'bn', 'hi', 'es'];

files.forEach(f => {
  console.log(`\n=================== ${f} ===================`);
  const content = fs.readFileSync('services/bookSummaries/' + f, 'utf8');
  langs.forEach(lang => {
    const startIdx = content.indexOf('  ' + lang + ': `');
    if (startIdx === -1) return;
    const nextIdx = langs.indexOf(lang) + 1;
    const endToken = nextIdx < langs.length ? '\n  ' + langs[nextIdx] + ': `' : '\n};';
    const endIdx = content.indexOf(endToken, startIdx);
    const block = content.slice(startIdx, endIdx > -1 ? endIdx : content.length);
    const lines = block.split('\n');
    const h2Lines = lines.filter(l => l.startsWith('## ') || l.match(/^  [a-z]{2}: `## /)).map(l => l.replace(/^  [a-z]{2}: `/, ''));
    console.log(`  ${lang}:`, h2Lines);
  });
});
