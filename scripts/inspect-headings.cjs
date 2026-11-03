const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '../services/bookSummaries');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.ts') && f !== 'index.ts');

files.forEach(file => {
  console.log(`\n=================== FILE: ${file} ===================`);
  const content = fs.readFileSync(path.join(dir, file), 'utf8');
  const lines = content.split('\n');
  let currentLang = 'unknown';
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const langMatch = line.match(/^\s*([a-z]{2}):\s*`/);
    if (langMatch) {
      currentLang = langMatch[1];
      console.log(`--- [${currentLang}] ---`);
    }
    if (line.startsWith('## ') && !line.startsWith('### ')) {
      console.log(`  L${i + 1}: ${line}`);
    }
  }
});
