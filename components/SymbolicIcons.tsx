import React from 'react';

// ==========================================
// Subject Symbolic SVG Icons (Clean, Professional, Non-childish)
// ==========================================

export const PhysicsSymbol: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Central Nucleus */}
    <circle cx="24" cy="24" r="3.5" fill="currentColor" />
    {/* Elliptical Orbital 1 */}
    <ellipse cx="24" cy="24" rx="19" ry="7" stroke="currentColor" strokeWidth="2" transform="rotate(-30 24 24)" strokeOpacity="0.85" />
    {/* Elliptical Orbital 2 */}
    <ellipse cx="24" cy="24" rx="19" ry="7" stroke="currentColor" strokeWidth="2" transform="rotate(30 24 24)" strokeOpacity="0.85" />
    {/* Elliptical Orbital 3 */}
    <ellipse cx="24" cy="24" rx="19" ry="7" stroke="currentColor" strokeWidth="2" transform="rotate(90 24 24)" strokeOpacity="0.85" />
    {/* Orbiting electrons */}
    <circle cx="39" cy="15.5" r="2" fill="currentColor" />
    <circle cx="9" cy="32.5" r="2" fill="currentColor" />
    <circle cx="24" cy="5" r="2" fill="currentColor" />
  </svg>
);

export const ChemistrySymbol: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Flask Neck & Rim */}
    <path d="M20 7H28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M22 7V17L12 36C10.8 38.2 12.4 41 15 41H33C35.6 41 37.2 38.2 36 36L26 17V7" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
    {/* Fluid Level */}
    <path d="M15 31C18 29.5 22 32.5 26 31C30 29.5 32 31.5 33 32" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.75" />
    {/* Interior Liquid subtle fill */}
    <path d="M13.5 33.5L12 36C10.8 38.2 12.4 41 15 41H33C35.6 41 37.2 38.2 36 36L34.5 33.5C32.5 33 30 31 26 32.5C22 34 18 31 15 32.5L13.5 33.5Z" fill="currentColor" fillOpacity="0.15" />
    {/* Gas/Reaction Bubbles */}
    <circle cx="21" cy="35" r="1.5" fill="currentColor" />
    <circle cx="27" cy="36.5" r="1.2" fill="currentColor" />
    <circle cx="23.5" cy="26" r="1.8" fill="currentColor" fillOpacity="0.7" />
    <circle cx="24.5" cy="20" r="1.2" fill="currentColor" fillOpacity="0.5" />
  </svg>
);

export const BiologySymbol: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* DNA Double-Helix Strands */}
    <path d="M14 6C14 16 34 14 34 24C34 34 14 32 14 42" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M34 6C34 16 14 14 14 24C14 34 34 32 34 42" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    {/* Base Pair Rungs */}
    <line x1="16" y1="10" x2="32" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.8" />
    <line x1="21" y1="17" x2="27" y2="17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.8" />
    <line x1="24" y1="24" x2="24" y2="24.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <line x1="21" y1="31" x2="27" y2="31" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.8" />
    <line x1="16" y1="38" x2="32" y2="38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.8" />
  </svg>
);

export const SpaceSymbol: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Planet Sphere */}
    <circle cx="24" cy="24" r="11" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2.2" />
    {/* Planetary Ring */}
    <ellipse cx="24" cy="24" rx="20" ry="6.5" stroke="currentColor" strokeWidth="2.2" transform="rotate(-26 24 24)" strokeLinecap="round" />
    {/* Stars in Space */}
    <path d="M10 11L11 8L12 11L15 12L12 13L11 16L10 13L7 12L10 11Z" fill="currentColor" />
    <circle cx="39" cy="11" r="1.5" fill="currentColor" />
    <circle cx="36" cy="39" r="1.5" fill="currentColor" />
    <circle cx="8" cy="35" r="1.2" fill="currentColor" />
  </svg>
);

export const ComputerScienceSymbol: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Main Microchip Body */}
    <rect x="13" y="13" width="22" height="22" rx="3.5" stroke="currentColor" strokeWidth="2.2" fill="currentColor" fillOpacity="0.12" />
    {/* Inner Core */}
    <rect x="19" y="19" width="10" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.8" strokeOpacity="0.85" />
    <circle cx="24" cy="24" r="1.8" fill="currentColor" />
    {/* Top Pins */}
    <path d="M18 13V7M24 13V7M30 13V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    {/* Bottom Pins */}
    <path d="M18 41V35M24 41V35M30 41V35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    {/* Left Pins */}
    <path d="M13 18H7M13 24H7M13 30H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    {/* Right Pins */}
    <path d="M41 18H35M41 24H35M41 30H35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const DefaultSubjectSymbol: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 10H36V38H12V10Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" fill="currentColor" fillOpacity="0.1" />
    <path d="M18 18H30M18 24H30M18 30H26" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const getSubjectSymbol = (subjectId: string, className = 'w-8 h-8'): React.ReactNode => {
  switch (subjectId) {
    case 'physics':
      return <PhysicsSymbol className={className} />;
    case 'chemistry':
      return <ChemistrySymbol className={className} />;
    case 'biology':
      return <BiologySymbol className={className} />;
    case 'space':
      return <SpaceSymbol className={className} />;
    case 'computer-science':
      return <ComputerScienceSymbol className={className} />;
    default:
      return <DefaultSubjectSymbol className={className} />;
  }
};

// ==========================================
// Wildlife Visual Vector Art (Sophisticated, Mature, Non-childish)
// ==========================================

export const LionGraphic: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg className={className} viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Ground subtle ridge */}
    <path d="M8 74 Q 50 71, 92 74" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" strokeLinecap="round" />
    {/* Majestic Standing African Lion Silhouette */}
    <path
      d="M78 28 C78 21, 72 17, 65 19 C61 14, 54 13, 49 17 C44 14, 38 18, 38 23 C33 24, 31 29, 33 34 C30 38, 30 45, 34 50 L35 72 L40 72 L40 55 L46 55 L47 72 L52 72 L53 52 C58 53, 64 52, 69 49 L70 72 L75 72 L75 52 L81 52 L82 72 L87 72 L86 44 C89 39, 90 32, 85 28 Z"
      fill="currentColor"
      fillOpacity="0.9"
    />
    {/* Flowing Mane & Crown Detail */}
    <path
      d="M62 20 C64 16, 73 17, 76 23 C79 27, 78 35, 73 39 C67 43, 59 43, 54 39 C51 34, 52 25, 58 21 Z"
      fill="currentColor"
      fillOpacity="0.4"
    />
    {/* Tail curving up and tuft */}
    <path d="M33 34 C25 36, 18 42, 16 52 C15 57, 18 63, 15 67" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="14" cy="68" r="3.2" fill="currentColor" />
  </svg>
);

export const ElephantGraphic: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg className={className} viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Ground line */}
    <path d="M10 74 Q 50 72, 90 74" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" strokeLinecap="round" />
    {/* Majestic African Elephant Silhouette */}
    <path
      d="M32 28 C34 18, 48 15, 60 17 C70 19, 78 27, 80 34 C84 38, 86 44, 85 53 C84 62, 79 66, 77 65 C75 64, 76 56, 78 52 C79 46, 76 43, 73 44 L73 72 L66 72 L66 52 L56 52 L56 72 L49 72 L49 48 C43 49, 37 47, 33 43 L32 72 L25 72 L25 50 L20 72 L14 72 L16 45 C15 38, 22 30, 32 28 Z"
      fill="currentColor"
      fillOpacity="0.9"
    />
    {/* Large Ear Contour */}
    <path
      d="M60 21 C66 22, 71 27, 71 34 C71 43, 63 49, 57 47 C53 45, 54 36, 55 30 Z"
      fill="currentColor"
      fillOpacity="0.35"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    {/* Curved Ivory Tusk */}
    <path d="M74 48 C77 50, 81 50, 83 46" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.9" />
    {/* Tail */}
    <path d="M16 45 C13 51, 14 59, 13 65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const HumanGraphic: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg className={className} viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Classical Thinker / Cognitive Anthropological Silhouette */}
    {/* Head & Cranium */}
    <circle cx="50" cy="18" r="8" fill="currentColor" fillOpacity="0.95" />
    {/* Torso & Strong Posture */}
    <path
      d="M42 29 C40 31, 36 34, 34 40 L38 52 L43 45 L43 72 L48 72 L49 53 L51 53 L52 72 L57 72 L57 45 L62 52 L66 40 C64 34, 60 31, 58 29 C54 28, 46 28, 42 29 Z"
      fill="currentColor"
      fillOpacity="0.9"
    />
    {/* Abstract Neural Orbit / Intellect Ring */}
    <ellipse cx="50" cy="18" rx="14" ry="5.5" stroke="currentColor" strokeWidth="1.4" transform="rotate(-15 50 18)" strokeOpacity="0.5" strokeDasharray="3 2" />
    {/* Base Pedestal line */}
    <line x1="36" y1="74" x2="64" y2="74" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.4" />
  </svg>
);

export const TigerGraphic: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg className={className} viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Ground line */}
    <path d="M8 74 Q 50 72, 92 74" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" strokeLinecap="round" />
    {/* Royal Bengal Tiger Prowl Silhouette */}
    <path
      d="M82 36 C84 32, 83 26, 78 24 C73 22, 69 25, 66 28 C58 29, 48 31, 40 35 C35 38, 30 43, 28 49 L27 72 L33 72 L34 56 L42 56 L43 72 L49 72 L50 54 C56 54, 62 52, 67 49 L68 72 L74 72 L74 52 L80 52 L81 72 L87 72 L86 46 C88 43, 86 38, 82 36 Z"
      fill="currentColor"
      fillOpacity="0.9"
    />
    {/* Sleek Alert Ears & Stripes Motif */}
    <path d="M78 24 L79 20 L76 22 M73 23 L74 19 L71 22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    {/* Powerful Prowling Tail with curl */}
    <path d="M28 49 C22 47, 16 51, 14 58 C12 65, 17 69, 13 72" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    {/* Tiger Stripe Accents */}
    <path d="M48 36 L47 43 M54 35 L53 43 M60 34 L59 41" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.35" />
  </svg>
);

export const WhaleGraphic: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg className={className} viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Ocean Wave Surface */}
    <path d="M6 30 Q 25 24, 45 30 T 95 30" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.25" strokeLinecap="round" strokeDasharray="4 3" />
    {/* Blue Whale Diving Silhouette */}
    <path
      d="M88 44 C88 38, 78 34, 66 35 C52 36, 40 43, 30 50 C22 56, 15 58, 10 57 L11 50 C14 50, 18 47, 16 43 L8 45 C7 52, 8 62, 14 65 C20 68, 28 65, 36 60 C48 53, 62 49, 74 49 C82 49, 88 47, 88 44 Z"
      fill="currentColor"
      fillOpacity="0.9"
    />
    {/* Pectoral Fin */}
    <path d="M60 48 C56 54, 50 59, 45 61 C47 57, 52 52, 57 48 Z" fill="currentColor" fillOpacity="0.5" />
    {/* Blowhole water vapor plume */}
    <path d="M72 34 C72 26, 75 20, 78 16 M72 34 C70 27, 66 22, 63 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.6" />
  </svg>
);

export const FalconGraphic: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg className={className} viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Peregrine Falcon in High-Speed Dive / Glide */}
    <path
      d="M50 20 C48 24, 45 30, 42 36 L10 26 C16 34, 25 39, 36 41 L40 58 L46 68 L54 68 L60 58 L64 41 C75 39, 84 34, 90 26 L58 36 C55 30, 52 24, 50 20 Z"
      fill="currentColor"
      fillOpacity="0.9"
    />
    {/* Falcon Head & Hooked Beak */}
    <path d="M50 16 C53 16, 55 19, 53 23 L47 23 C45 19, 47 16, 50 16 Z" fill="currentColor" />
    <path d="M53 21 L56 22 L53 24 Z" fill="currentColor" />
    {/* Tail Feathers */}
    <path d="M46 64 L50 74 L54 64 Z" fill="currentColor" fillOpacity="0.8" />
  </svg>
);

export const PandaGraphic: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg className={className} viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Ground line */}
    <path d="M12 74 Q 50 72, 88 74" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" strokeLinecap="round" />
    {/* Giant Panda Silhouette Sitting Peaceful */}
    <path
      d="M50 22 C44 22, 38 27, 38 34 C38 40, 42 45, 46 47 C38 50, 30 56, 28 66 L28 72 L36 72 C40 68, 44 67, 50 67 C56 67, 60 68, 64 72 L72 72 L72 66 C70 56, 62 50, 54 47 C58 45, 62 40, 62 34 C62 27, 56 22, 50 22 Z"
      fill="currentColor"
      fillOpacity="0.9"
    />
    {/* Iconic Panda Ears */}
    <circle cx="39" cy="24" r="5" fill="currentColor" />
    <circle cx="61" cy="24" r="5" fill="currentColor" />
    {/* Bamboo Shoot */}
    <path d="M68 40 L69 72 M67 48 Q 74 44, 76 50 M69 58 Q 76 54, 77 60" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.65" />
  </svg>
);

export const CheetahGraphic: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg className={className} viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Ground line */}
    <path d="M6 74 Q 50 72, 94 74" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" strokeLinecap="round" />
    {/* Aerodynamic Sprinting Cheetah Silhouette */}
    <path
      d="M84 32 C85 27, 83 23, 78 22 C73 21, 68 25, 64 28 C56 30, 46 32, 38 36 C32 40, 27 46, 25 52 L24 72 L29 72 L31 58 L38 58 L40 72 L45 72 L46 55 C52 55, 60 52, 65 48 L67 72 L72 72 L73 52 L78 52 L80 72 L85 72 L86 44 C88 40, 87 35, 84 32 Z"
      fill="currentColor"
      fillOpacity="0.9"
    />
    {/* Long Rudder Tail for Balance at 100 km/h */}
    <path d="M25 52 C18 50, 12 55, 10 63 C9 69, 13 73, 10 75" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

export const DefaultCreatureGraphic: React.FC<{ className?: string }> = ({ className = 'w-24 h-24' }) => (
  <svg className={className} viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="40" r="24" stroke="currentColor" strokeWidth="2" strokeOpacity="0.4" />
    <path d="M42 36 C42 32, 58 32, 58 36 C58 44, 46 42, 46 48" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="46" cy="54" r="2" fill="currentColor" />
  </svg>
);

export const getCreatureGraphic = (creatureId: string, className = 'w-20 h-20'): React.ReactNode => {
  switch (creatureId) {
    case 'lion':
      return <LionGraphic className={className} />;
    case 'elephant':
      return <ElephantGraphic className={className} />;
    case 'human':
      return <HumanGraphic className={className} />;
    case 'tiger':
      return <TigerGraphic className={className} />;
    case 'blue-whale':
    case 'whale':
      return <WhaleGraphic className={className} />;
    case 'falcon':
      return <FalconGraphic className={className} />;
    case 'panda':
      return <PandaGraphic className={className} />;
    case 'cheetah':
      return <CheetahGraphic className={className} />;
    default:
      return <DefaultCreatureGraphic className={className} />;
  }
};
