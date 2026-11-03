const fs = require('fs');

let content = fs.readFileSync('components/OfficialPortal.tsx', 'utf8');

const target = `<svg className="w-full h-full p-2 text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.6)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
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
              <path d="M 50 51 V 37 M 45 42 L 50 37 L 55 42" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse" />
              
              {/* Outer Glow Rays */}
              <path d="M 50 5 V 9 M 84 18 L 81 21 M 16 18 L 19 21 M 95 45 H 89 M 5 45 H 11 M 84 72 L 81 69 M 16 72 L 19 69" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
            </svg>`;

const replacement = `<svg className="w-full h-full p-2 text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.6)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Outer Gear (Think) */}
              <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />
              <circle cx="50" cy="50" r="24" stroke="currentColor" strokeWidth="2.5" strokeDasharray="8 6" />
              
              {/* Inner Coin / Mind (Rich) */}
              <circle cx="50" cy="50" r="16" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="2" />
              
              {/* Upward Growth Chart (Grow) */}
              <path d="M 40 54 L 46 47 L 52 52 L 60 42" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 53 42 H 60 V 49" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              
              {/* Outer Rays / Glow */}
              <path d="M 50 8 V 14 M 50 92 V 86 M 8 50 H 14 M 92 50 H 86" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.6" />
              <path d="M 20 20 L 25 25 M 80 80 L 75 75 M 20 80 L 25 75 M 80 20 L 75 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.4" />
            </svg>`;

fs.writeFileSync('components/OfficialPortal.tsx', content.replace(target, replacement));

let content2 = fs.readFileSync('components/BookSummariesScreen.tsx', 'utf8');

const target2 = `<svg className="w-16 h-16 sm:w-20 sm:h-20 text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.6)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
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
          <path d="M 50 51 V 37 M 45 42 L 50 37 L 55 42" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-pulse" />
          
          {/* Outer Glow Rays */}
          <path d="M 50 5 V 9 M 84 18 L 81 21 M 16 18 L 19 21 M 95 45 H 89 M 5 45 H 11 M 84 72 L 81 69 M 16 72 L 19 69" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />
        </svg>`;

const replacement2 = `<svg className="w-16 h-16 sm:w-20 sm:h-20 text-yellow-400 drop-shadow-[0_0_20px_rgba(250,204,21,0.6)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Outer Gear (Think) */}
          <circle cx="50" cy="50" r="28" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />
          <circle cx="50" cy="50" r="24" stroke="currentColor" strokeWidth="2.5" strokeDasharray="8 6" />
          
          {/* Inner Coin / Mind (Rich) */}
          <circle cx="50" cy="50" r="16" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="2" />
          
          {/* Upward Growth Chart (Grow) */}
          <path d="M 40 54 L 46 47 L 52 52 L 60 42" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 53 42 H 60 V 49" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          
          {/* Outer Rays / Glow */}
          <path d="M 50 8 V 14 M 50 92 V 86 M 8 50 H 14 M 92 50 H 86" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeOpacity="0.6" />
          <path d="M 20 20 L 25 25 M 80 80 L 75 75 M 20 80 L 25 75 M 80 20 L 75 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.4" />
        </svg>`;

fs.writeFileSync('components/BookSummariesScreen.tsx', content2.replace(target2, replacement2));

