const fs = require('fs');
const path = require('path');

const target = process.argv[2] || 'atomicHabits.ts';
const content = fs.readFileSync(path.join(__dirname, '../services/bookSummaries', target), 'utf8');

const langs = ['en', 'bn', 'hi', 'es', 'ru', 'zh', 'ar', 'fr', 'pt', 'de', 'ja', 'ko'];
langs.forEach(lang => {
  const startIdx = content.indexOf(`  ${lang}: \``);
  if (startIdx === -1) return;
  const nextIdx = langs.indexOf(lang) + 1;
  const endToken = nextIdx < langs.length ? `\n  ${langs[nextIdx]}: \`` : '\n};';
  const endIdx = content.indexOf(endToken, startIdx);
  const block = content.slice(startIdx, endIdx > -1 ? endIdx : content.length);
  const h2s = block.split('\n').filter(l => l.startsWith('## ')).map(l => l.trim());
  const h3s = block.split('\n').filter(l => l.startsWith('### ')).map(l => l.trim());
  console.log(`${lang} (${block.split(/\s+/).length} words):`);
  console.log('  H2s:', h2s);
  console.log('  H3s count:', h3s.length);
});
