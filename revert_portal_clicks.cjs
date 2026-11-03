const fs = require('fs');

let portal = fs.readFileSync('components/OfficialPortal.tsx', 'utf8');

portal = portal.replace(
  `onClick={() => {
            if (onSelectCategory) {
              onSelectCategory('Great Personalities');
            } else {
              setActiveSection('minds');
              setSelectedMind(null);
              setSelectedBook(null);
            }
          }}`,
  `onClick={() => {
            setActiveSection('minds');
            setSelectedMind(null);
            setSelectedBook(null);
          }}`
);

portal = portal.replace(
  `onClick={() => {
            if (onSelectCategory) {
              onSelectCategory('Book Summaries');
            } else {
              setActiveSection('books');
              setSelectedMind(null);
              setSelectedBook(null);
            }
          }}`,
  `onClick={() => {
            setActiveSection('books');
            setSelectedMind(null);
            setSelectedBook(null);
          }}`
);

fs.writeFileSync('components/OfficialPortal.tsx', portal);
