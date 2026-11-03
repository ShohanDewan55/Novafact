const fs = require('fs');

const crookedBulb = `<svg className="w-full h-full p-2 text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.6)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Lightbulb Glass */}
              <path d="M50 15 C 25 15, 20 35, 20 50 C 20 65, 32 72, 35 80 L 36 84 H 64 L 65 80 C 68 72, 80 65, 80 50 C 80 35, 75 15, 50 15 Z" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="M50 15 C 25 15, 20 35, 20 50 C 20 65, 32 72, 35 80 L 36 84 H 64 L 65 80 C 68 72, 80 65, 80 50 C 80 35, 75 15, 50 15 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              
              {/* Bulb Base */}
              <path d="M 38 88 H 62 M 40 93 H 60 M 45 98 H 55" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              
              {/* Filament Wires */}
              <path d="M 42 84 V 65 L 46 56 M 58 84 V 65 L 54 56" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              
              {/* Core Idea (Think) */}
              <circle cx="50" cy="46" r="12" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="50" cy="46" r="16" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.4" />
              
              {/* Growth Arrow (Grow) */}
              <path d="M 50 53 V 39 M 45 44 L 50 39 L 55 44" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              
              {/* Outer Glow Rays */}
              <path d="M 50 4 V 8 M 82 18 L 78 22 M 18 18 L 22 22 M 95 50 H 88 M 5 50 H 12 M 82 82 L 78 78 M 18 82 L 22 78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
            </svg>`;

const crookedBulb2 = `<svg className="w-16 h-16 sm:w-20 sm:h-20 text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.6)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Lightbulb Glass */}
          <path d="M50 15 C 25 15, 20 35, 20 50 C 20 65, 32 72, 35 80 L 36 84 H 64 L 65 80 C 68 72, 80 65, 80 50 C 80 35, 75 15, 50 15 Z" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M50 15 C 25 15, 20 35, 20 50 C 20 65, 32 72, 35 80 L 36 84 H 64 L 65 80 C 68 72, 80 65, 80 50 C 80 35, 75 15, 50 15 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          
          {/* Bulb Base */}
          <path d="M 38 88 H 62 M 40 93 H 60 M 45 98 H 55" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          
          {/* Filament Wires */}
          <path d="M 42 84 V 65 L 46 56 M 58 84 V 65 L 54 56" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          
          {/* Core Idea (Think) */}
          <circle cx="50" cy="46" r="12" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="50" cy="46" r="16" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.4" />
          
          {/* Growth Arrow (Grow) */}
          <path d="M 50 53 V 39 M 45 44 L 50 39 L 55 44" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Outer Glow Rays */}
          <path d="M 50 4 V 8 M 82 18 L 78 22 M 18 18 L 22 22 M 95 50 H 88 M 5 50 H 12 M 82 82 L 78 78 M 18 82 L 22 78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
        </svg>`;

const straightBulb = `<svg className="w-full h-full p-2 text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.6)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Lightbulb Glass */}
              <path d="M 36 80 L 31 56 A 26 26 0 1 1 69 56 L 64 80 Z" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="M 36 80 L 31 56 A 26 26 0 1 1 69 56 L 64 80 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              
              {/* Bulb Base */}
              <path d="M 38 84 H 62 M 40 89 H 60 M 45 94 H 55" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              
              {/* Filament Wires */}
              <path d="M 42 80 V 62 L 46 54 M 58 80 V 62 L 54 54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              
              {/* Core Idea (Think) */}
              <circle cx="50" cy="44" r="10" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="50" cy="44" r="14" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.4" />
              
              {/* Growth Arrow (Grow) */}
              <path d="M 50 51 V 37 M 45 42 L 50 37 L 55 42" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              
              {/* Outer Glow Rays */}
              <path d="M 50 5 V 9 M 84 18 L 81 21 M 16 18 L 19 21 M 95 45 H 89 M 5 45 H 11 M 84 72 L 81 69 M 16 72 L 19 69" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
            </svg>`;

const straightBulb2 = `<svg className="w-16 h-16 sm:w-20 sm:h-20 text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.6)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Lightbulb Glass */}
          <path d="M 36 80 L 31 56 A 26 26 0 1 1 69 56 L 64 80 Z" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path d="M 36 80 L 31 56 A 26 26 0 1 1 69 56 L 64 80 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          
          {/* Bulb Base */}
          <path d="M 38 84 H 62 M 40 89 H 60 M 45 94 H 55" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          
          {/* Filament Wires */}
          <path d="M 42 80 V 62 L 46 54 M 58 80 V 62 L 54 54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Core Idea (Think) */}
          <circle cx="50" cy="44" r="10" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="50" cy="44" r="14" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.4" />
          
          {/* Growth Arrow (Grow) */}
          <path d="M 50 51 V 37 M 45 42 L 50 37 L 55 42" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Outer Glow Rays */}
          <path d="M 50 5 V 9 M 84 18 L 81 21 M 16 18 L 19 21 M 95 45 H 89 M 5 45 H 11 M 84 72 L 81 69 M 16 72 L 19 69" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
        </svg>`;

let file1 = 'components/OfficialPortal.tsx';
let content1 = fs.readFileSync(file1, 'utf8');
content1 = content1.replace(crookedBulb, straightBulb);
fs.writeFileSync(file1, content1);

let file2 = 'components/BookSummariesScreen.tsx';
let content2 = fs.readFileSync(file2, 'utf8');
content2 = content2.replace(crookedBulb2, straightBulb2);
fs.writeFileSync(file2, content2);
