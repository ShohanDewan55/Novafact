const fs = require('fs');

let content = fs.readFileSync('components/OfficialPortal.tsx', 'utf8');

content = content.replace(
  `onClick={() => {
            setActiveSection('minds');
            setSelectedMind(null);
            setSelectedBook(null);
          }}`,
  `onClick={() => {
            if (onSelectCategory) {
              onSelectCategory('Great Personalities');
            } else {
              setActiveSection('minds');
              setSelectedMind(null);
              setSelectedBook(null);
            }
          }}`
);

content = content.replace(
  `onClick={() => {
            setActiveSection('books');
            setSelectedMind(null);
            setSelectedBook(null);
          }}`,
  `onClick={() => {
            if (onSelectCategory) {
              onSelectCategory('Book Summaries');
            } else {
              setActiveSection('books');
              setSelectedMind(null);
              setSelectedBook(null);
            }
          }}`
);

fs.writeFileSync('components/OfficialPortal.tsx', content);
