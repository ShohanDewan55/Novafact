const fs = require('fs');

let content1 = fs.readFileSync('components/BookSummariesScreen.tsx', 'utf8');
content1 = content1.replace(/className="animate-pulse"/g, '');
fs.writeFileSync('components/BookSummariesScreen.tsx', content1);

let content2 = fs.readFileSync('components/OfficialPortal.tsx', 'utf8');
content2 = content2.replace(/className="fill-current text-amber-200 animate-pulse"/g, 'className="fill-current text-amber-200"');
content2 = content2.replace(/className="animate-pulse"/g, '');
fs.writeFileSync('components/OfficialPortal.tsx', content2);
