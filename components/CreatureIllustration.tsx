import React from 'react';

interface SilhouetteProps {
  className?: string;
}

/**
 * Premium Minimalist Monochrome Silhouettes (Outline/Shape)
 * Pure vectors with NO eyes, NO nose, NO mouth, NO cartoon smiles.
 * Designed like Apple/Wikipedia museum field guide iconography.
 */

// 1. Lion (সিংহ) - Minimalist Mane & Standing Profile Silhouette
export const LionSilhouette: React.FC<SilhouetteProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 100 80" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Ground Baseline */}
    <rect x="8" y="74" width="84" height="2" rx="1" opacity="0.3" />
    {/* Clean Standing Lion Silhouette */}
    <path
      d="M74 24 C72 16, 64 15, 58 18 C52 13, 44 14, 40 20 C34 18, 28 22, 28 28 C22 30, 20 36, 22 42 C18 48, 19 54, 24 58 L25 74 L31 74 L31 58 L38 58 L39 74 L45 74 L46 54 C52 55, 60 54, 66 50 L67 74 L73 74 L73 52 L80 52 L81 74 L87 74 L87 46 C90 40, 88 32, 82 28 C80 25, 77 24, 74 24 Z"
      fillRule="evenodd"
      clipRule="evenodd"
    />
    {/* Tail with tuft */}
    <path
      d="M23 42 C15 44, 10 50, 8 58 C6 64, 9 70, 7 74"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="6.5" cy="74.5" r="3" />
  </svg>
);

// 2. Royal Bengal Tiger (বাঘ) - Sleek Prowling Big Cat Silhouette
export const TigerSilhouette: React.FC<SilhouetteProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 100 80" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Ground Baseline */}
    <rect x="8" y="74" width="84" height="2" rx="1" opacity="0.3" />
    {/* Prowling Feline Silhouette */}
    <path
      d="M80 34 C82 28, 80 22, 74 20 C68 18, 64 22, 60 25 C50 26, 40 28, 32 33 C26 37, 22 43, 20 49 L19 74 L25 74 L26 57 L34 57 L35 74 L41 74 L42 54 C50 54, 58 52, 64 48 L65 74 L71 74 L71 50 L77 50 L78 74 L84 74 L84 45 C86 42, 84 37, 80 34 Z"
      fillRule="evenodd"
      clipRule="evenodd"
    />
    {/* Alert Ears Contour */}
    <path d="M74 20 L76 15 L71 18 Z M68 19 L70 14 L65 17 Z" />
    {/* Long S-Curved Tail */}
    <path
      d="M20 49 C14 47, 8 52, 6 60 C4 67, 9 71, 6 74"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

// 3. Elephant (হাতি) - Distinct Arched Back, Large Ear & Curved Trunk Silhouette
export const ElephantSilhouette: React.FC<SilhouetteProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 100 80" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Ground Baseline */}
    <rect x="8" y="74" width="84" height="2" rx="1" opacity="0.3" />
    {/* Elephant Body & Trunk Profile */}
    <path
      d="M26 30 C28 18, 44 14, 58 16 C70 18, 78 26, 80 32 C84 36, 87 42, 85 52 C84 62, 78 66, 75 64 C73 63, 74 54, 76 50 C77 44, 74 40, 71 42 L71 74 L63 74 L63 52 L52 52 L52 74 L44 74 L44 48 C38 49, 32 47, 28 43 L27 74 L19 74 L19 50 L14 74 L8 74 L10 44 C9 36, 17 28, 26 30 Z"
      fillRule="evenodd"
      clipRule="evenodd"
    />
    {/* Large Ear Contour Line */}
    <path
      d="M58 20 C64 21, 69 27, 69 34 C69 44, 61 50, 54 48"
      stroke="#ffffff"
      strokeWidth="1.5"
      strokeLinecap="round"
      opacity="0.4"
      fill="none"
    />
    {/* Tusk */}
    <path d="M72 46 C76 48, 80 48, 82 44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
    {/* Tail */}
    <path d="M10 44 C7 50, 8 58, 7 65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
  </svg>
);

// 4. Human (মানুষ) - Pure Minimalist Geometric Figure (Modern Museum Signage Style)
export const HumanSilhouette: React.FC<SilhouetteProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 100 80" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Ground Baseline */}
    <rect x="25" y="74" width="50" height="2" rx="1" opacity="0.3" />
    {/* Circular Head (No Face) */}
    <circle cx="50" cy="18" r="7.5" />
    {/* Minimalist Torso, Arms and Stance */}
    <path
      d="M42 30 C38 31, 35 34, 33 40 L37 54 L42 46 L42 74 L48 74 L49 53 L51 53 L52 74 L58 74 L58 46 L63 54 L67 40 C65 34, 62 31, 58 30 C54 29, 46 29, 42 30 Z"
      fillRule="evenodd"
      clipRule="evenodd"
    />
  </svg>
);

// 5. Chimpanzee / Primate (শিম্পাঞ্জি) - Seated Primate Silhouette
export const ChimpanzeeSilhouette: React.FC<SilhouetteProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 100 80" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Ground Baseline */}
    <rect x="15" y="74" width="70" height="2" rx="1" opacity="0.3" />
    {/* Head Contour with Rounded Ears */}
    <circle cx="50" cy="22" r="9" />
    <circle cx="41" cy="22" r="3" />
    <circle cx="59" cy="22" r="3" />
    {/* Seated Body Torso with Long Arms */}
    <path
      d="M40 33 C34 36, 28 46, 26 58 L28 74 L35 74 L36 62 L40 62 L42 74 L58 74 L60 62 L64 62 L65 74 L72 74 L74 58 C72 46, 66 36, 60 33 C56 31, 44 31, 40 33 Z"
      fillRule="evenodd"
      clipRule="evenodd"
    />
  </svg>
);

// 6. Blue Whale (নীল তিমি) - Streamlined Horizontal Ocean Silhouette
export const WhaleSilhouette: React.FC<SilhouetteProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 100 80" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Horizontal Ocean Waterline */}
    <path d="M5 28 Q 25 24, 45 28 T 95 28" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.25" strokeDasharray="3 3" />
    {/* Whale Body Contour */}
    <path
      d="M88 42 C88 36, 78 32, 66 33 C52 34, 40 41, 30 48 C22 54, 15 56, 10 55 L11 48 C14 48, 18 45, 16 41 L8 43 C7 50, 8 60, 14 63 C20 66, 28 63, 36 58 C48 51, 62 47, 74 47 C82 47, 88 45, 88 42 Z"
      fillRule="evenodd"
      clipRule="evenodd"
    />
    {/* Pectoral Fin */}
    <path d="M60 46 C56 52, 50 57, 45 59 C47 55, 52 50, 57 46 Z" opacity="0.6" />
    {/* Small Water Plume */}
    <path d="M72 32 C72 24, 75 19, 78 15 M72 32 C70 25, 66 21, 63 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.4" />
  </svg>
);

// 7. Peregrine Falcon (বাজপাখি) - Perched Raptor Silhouette
export const FalconSilhouette: React.FC<SilhouetteProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 100 80" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Perch Rock */}
    <path d="M30 74 L42 58 L58 58 L70 74 Z" opacity="0.3" />
    {/* Raptor Head with Hooked Beak */}
    <path d="M52 14 C58 14, 62 18, 60 24 L66 26 L62 29 L58 28 C56 32, 52 34, 48 34 C42 34, 40 28, 42 22 C44 17, 48 14, 52 14 Z" />
    {/* Sleek Perched Wing & Body */}
    <path
      d="M48 34 C42 40, 36 50, 38 65 L44 74 L48 64 C52 54, 54 44, 48 34 Z"
      fillRule="evenodd"
      clipRule="evenodd"
    />
    {/* Tail Feathers */}
    <path d="M42 60 L40 74 L46 74 Z" opacity="0.7" />
  </svg>
);

// 8. Giant Panda (পান্ডা) - Seated Bear Silhouette
export const PandaSilhouette: React.FC<SilhouetteProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 100 80" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Ground Baseline */}
    <rect x="15" y="74" width="70" height="2" rx="1" opacity="0.3" />
    {/* Seated Bear Torso */}
    <path
      d="M50 20 C44 20, 38 25, 38 32 C38 38, 42 43, 46 45 C38 48, 30 54, 28 64 L28 74 L36 74 C40 70, 44 69, 50 69 C56 69, 60 70, 64 74 L72 74 L72 64 C70 54, 62 48, 54 45 C58 43, 62 38, 62 32 C62 25, 56 20, 50 20 Z"
      fillRule="evenodd"
      clipRule="evenodd"
    />
    {/* Panda Ears */}
    <circle cx="39" cy="22" r="5" />
    <circle cx="61" cy="22" r="5" />
    {/* Bamboo Shoot */}
    <path d="M68 36 L69 74 M67 44 Q 74 40, 76 46 M69 54 Q 76 50, 77 56" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.5" fill="none" />
  </svg>
);

// 9. Cheetah (চিতাবাঘ) - Aerodynamic Sprinter Silhouette
export const CheetahSilhouette: React.FC<SilhouetteProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 100 80" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Ground Baseline */}
    <rect x="8" y="74" width="84" height="2" rx="1" opacity="0.3" />
    {/* Cheetah Aerodynamic Body Contour */}
    <path
      d="M84 32 C85 27, 83 23, 78 22 C73 21, 68 25, 64 28 C56 30, 46 32, 38 36 C32 40, 27 46, 25 52 L24 74 L29 74 L31 58 L38 58 L40 74 L45 74 L46 55 C52 55, 60 52, 65 48 L67 74 L72 74 L73 52 L78 52 L80 74 L85 74 L86 44 C88 40, 87 35, 84 32 Z"
      fillRule="evenodd"
      clipRule="evenodd"
    />
    {/* Long Rudder Tail for Balance */}
    <path d="M25 52 C18 50, 12 55, 10 63 C9 69, 13 72, 10 74" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
  </svg>
);

// Generic Geometric Fallback Silhouette
export const DefaultSilhouette: React.FC<SilhouetteProps> = ({ className = 'w-24 h-24' }) => (
  <svg viewBox="0 0 100 80" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    <circle cx="50" cy="40" r="22" opacity="0.3" />
    <path d="M42 34 C42 30, 58 30, 58 34 C58 42, 46 40, 46 46" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <circle cx="46" cy="52" r="2" />
  </svg>
);

/**
 * Master Renderer: returns the appropriate minimalist monochrome silhouette
 * for any given creature ID.
 */
export const getCreatureIllustration = (creatureId: string, className?: string): React.ReactNode => {
  const normalized = (creatureId || '').toLowerCase().trim();

  if (normalized === 'lion') return <LionSilhouette className={className} />;
  if (normalized === 'tiger' || normalized === 'royal-bengal-tiger') return <TigerSilhouette className={className} />;
  if (normalized === 'elephant') return <ElephantSilhouette className={className} />;
  if (normalized === 'human') return <HumanSilhouette className={className} />;
  if (normalized === 'chimpanzee' || normalized === 'monkey') return <ChimpanzeeSilhouette className={className} />;
  if (normalized === 'blue-whale' || normalized === 'whale') return <WhaleSilhouette className={className} />;
  if (normalized === 'falcon') return <FalconSilhouette className={className} />;
  if (normalized === 'panda') return <PandaSilhouette className={className} />;
  if (normalized === 'cheetah') return <CheetahSilhouette className={className} />;

  return <DefaultSilhouette className={className} />;
};

// Aliased export for clarity
export const getCreatureSilhouette = getCreatureIllustration;
