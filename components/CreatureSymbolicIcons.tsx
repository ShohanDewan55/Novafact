import React from 'react';

// =========================================================================
// Creature Precision Symbolic Icons (48x48 Vector Logos)
// Crafted in the exact clean, non-cartoonish, scientific style as Subject logos
// =========================================================================

/**
 * Lion (সিংহ - Panthera leo)
 * Key Zoological Identifiers:
 * Full radial mane, regal symmetrical crown, feline whisker pads & noble gaze
 */
export const LionSymbol: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Outer Mane Silhouette Ring */}
    <path
      d="M24 4C19 4 14 7 11 11C8 15 7 21 8 26C9 32 12 37 17 41C21 44 27 44 31 41C36 37 39 32 40 26C41 21 40 15 37 11C34 7 29 4 24 4Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeOpacity="0.4"
      strokeDasharray="4 2"
    />
    {/* Mane Radial Strands */}
    <path
      d="M24 6L24 10M16 8L18 12M32 8L30 12M10 14L14 16M38 14L34 16M7 22L12 22M41 22L36 22M9 31L13 28M39 31L35 28M15 39L18 35M33 39L30 35"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeOpacity="0.75"
    />
    {/* Symmetrical Feline Ears */}
    <path d="M15 16C13 13 14 10 17 11C19 12 19 15 17 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M33 16C35 13 34 10 31 11C29 12 29 15 31 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    {/* Inner Lion Face Contour */}
    <path
      d="M18 19C18 16 21 15 24 15C27 15 30 16 30 19C31 24 32 29 30 33C28 36 26 37 24 37C22 37 20 36 18 33C16 29 17 24 18 19Z"
      fill="currentColor"
      fillOpacity="0.12"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Eyes */}
    <ellipse cx="20.5" cy="23" rx="1.5" ry="1" fill="currentColor" />
    <ellipse cx="27.5" cy="23" rx="1.5" ry="1" fill="currentColor" />
    {/* Brow bridge */}
    <path d="M19 21Q24 23 29 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.7" />
    {/* Triangular Nose & Muzzle */}
    <path d="M22 28H26L24 31Z" fill="currentColor" />
    <path d="M24 31V33M24 33C22.5 33 21 34 21 35M24 33C25.5 33 27 34 27 35" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/**
 * Royal Bengal Tiger (রয়্যাল বেঙ্গল টাইগার - Panthera tigris tigris)
 * Key Zoological Identifiers:
 * Signature forehead 3-tiered crown stripes, lateral cheek stripes, keen feline eyes & whisker pads
 */
export const TigerSymbol: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Head Outline */}
    <path
      d="M16 14C12 15 10 19 11 25C12 31 15 36 19 39C22 41 26 41 29 39C33 36 36 31 37 25C38 19 36 15 32 14C29 13 19 13 16 14Z"
      fill="currentColor"
      fillOpacity="0.12"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Rounded Tiger Ears with White Flash Rim */}
    <path d="M13 15C10 12 11 8 15 9C17 10 17 13 15 16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M35 15C38 12 37 8 33 9C31 10 31 13 33 16" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    {/* Forehead Tiger Stripes (Iconic 王 / Crown Pattern) */}
    <path d="M24 14V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M21 16H27" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M19 19H29" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    {/* Lateral Cheek Stripes */}
    <path d="M12 25L17 26M13 29L18 29.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M36 25L31 26M35 29L30 29.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    {/* Predator Eyes */}
    <ellipse cx="19" cy="25" rx="2" ry="1.2" fill="currentColor" />
    <ellipse cx="29" cy="25" rx="2" ry="1.2" fill="currentColor" />
    {/* Nose & Mouth */}
    <path d="M22 31H26L24 34Z" fill="currentColor" />
    <path d="M24 34V36M24 36C22 36 20.5 37 20 38M24 36C26 36 27.5 37 28 38" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/**
 * Elephant (হাতি - Elephas maximus)
 * Key Zoological Identifiers:
 * Sweeping curved trunk (proboscis), arched tusks, large ear flaps & domed cranium
 */
export const ElephantSymbol: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Large Ear Flaps */}
    <path
      d="M17 15C11 15 7 20 7 27C7 34 11 37 16 35C18 34 18 30 18 26"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeOpacity="0.8"
    />
    <path
      d="M31 15C37 15 41 20 41 27C41 34 37 37 32 35C30 34 30 30 30 26"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeOpacity="0.8"
    />
    {/* Domed Cranium & Face */}
    <path
      d="M17 20C17 13 21 10 24 10C27 10 31 13 31 20C31 25 30 29 28 33L20 33C18 29 17 25 17 20Z"
      fill="currentColor"
      fillOpacity="0.12"
      stroke="currentColor"
      strokeWidth="2"
    />
    {/* Expressive Eyes */}
    <circle cx="20" cy="22" r="1.5" fill="currentColor" />
    <circle cx="28" cy="22" r="1.5" fill="currentColor" />
    {/* Pair of Curved Ivory Tusks */}
    <path d="M19 32C17 34 14 34 13 32" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M29 32C31 34 34 34 35 32" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    {/* Iconic Sweeping Trunk (Proboscis with S-Curve) */}
    <path
      d="M22 31V38C22 41 24 43 27 43C29.5 43 31 41 30 38C29 35 26 35 25.5 37"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/**
 * Cheetah (চিতাবাঘ / চিতা - Acinonyx jubatus)
 * Key Zoological Identifiers:
 * Iconic black "tear marks" (malar stripes) from inner eye to muzzle, aerodynamic head, rounded ears & spots
 */
export const CheetahSymbol: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Sleek Aerodynamic Head Outline */}
    <path
      d="M17 16C14 18 13 23 14 28C15 33 18 37 21 39C23 40 25 40 27 39C30 37 33 33 34 28C35 23 34 18 31 16C28 14 20 14 17 16Z"
      fill="currentColor"
      fillOpacity="0.12"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Small, Rounded, Aerodynamic Ears */}
    <path d="M15 16C12 14 13 10 17 11C18 12 18 14 16 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <path d="M33 16C36 14 35 10 31 11C30 12 30 14 32 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    {/* Keen Eyes */}
    <ellipse cx="20" cy="23" rx="1.8" ry="1.2" fill="currentColor" />
    <ellipse cx="28" cy="23" rx="1.8" ry="1.2" fill="currentColor" />
    {/* THE ICONIC CHEETAH TEAR STRIPES (Malar Markings - Essential Species Marker) */}
    <path d="M19 24C19 28 20 32 21 34" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M29 24C29 28 28 32 27 34" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    {/* Nose and Whisker Muzzle */}
    <path d="M22 30H26L24 33Z" fill="currentColor" />
    <path d="M24 33V35M24 35C22.5 35 21.5 36 21 37M24 35C25.5 35 26.5 36 27 37" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    {/* Cheetah Solid Distinctive Spots Motif */}
    <circle cx="16" cy="22" r="1.2" fill="currentColor" />
    <circle cx="32" cy="22" r="1.2" fill="currentColor" />
    <circle cx="17" cy="27" r="1.2" fill="currentColor" />
    <circle cx="31" cy="27" r="1.2" fill="currentColor" />
  </svg>
);

/**
 * Blue Whale (নীল তিমি - Balaenoptera musculus)
 * Key Zoological Identifiers:
 * Streamlined giant body, broad flat U-shaped rostrum, ventral pleats & tail fluke
 */
export const WhaleSymbol: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Streamlined Body of Earth's Largest Creature */}
    <path
      d="M42 22C41 18 35 15 26 16C17 17 11 21 6 27C9 28 12 28 15 26C18 24 23 23 28 23C34 23 39 25 42 22Z"
      fill="currentColor"
      fillOpacity="0.15"
    />
    <path
      d="M42 22C41 17 34 15 25 16C16 17 10 22 5 28C8 28.5 11 27.5 14 26C18 24 23 23 29 23C35 23 40 25 42 22Z"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinejoin="round"
      strokeLinecap="round"
    />
    {/* Whale Ventral Throat Grooves (Baleen Filter Lines) */}
    <path d="M29 26C33 26 37 27 40 25" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.7" />
    <path d="M31 29C34 29 37 29.5 39 28" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeOpacity="0.7" />
    {/* Small Dorsal Fin (set far back) */}
    <path d="M17 18L15 15L13 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    {/* Pectoral Fin */}
    <path d="M28 25L24 31C25 31.5 27 30 29 27" fill="currentColor" stroke="currentColor" strokeWidth="1.4" />
    {/* Horizontal Tail Fluke with median notch */}
    <path d="M6 27L4 21C6 23 7 25 6 27ZM6 27L4 33C6 31 7 29 6 27Z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" />
    {/* Blowhole Water Spout */}
    <path d="M33 14C33 10 35 7 37 5M33 14C32 10 30 8 28 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.8" />
  </svg>
);

/**
 * Peregrine Falcon (পেরেগ্রিন ফ্যালকন - Falco peregrinus)
 * Key Zoological Identifiers:
 * Sharp raptor beak with toothed notch, prominent dark helmet hood/malar stripe & piercing raptor eye
 */
export const FalconSymbol: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Falcon Head & Crest Profile */}
    <path
      d="M14 36C14 26 17 16 26 13C33 11 37 14 38 19C39 23 37 26 34 28C32 30 30 33 29 36"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      fill="currentColor"
      fillOpacity="0.12"
    />
    {/* Hooked Raptor Beak with Tomial Tooth */}
    <path
      d="M37 20C40 20 43 21 44 24C43 28 39 28 35 27"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Piercing Raptor Eye with Orbital Ring */}
    <circle cx="28" cy="20" r="3.2" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="28" cy="20" r="1.6" fill="currentColor" />
    {/* Signature Dark Malar "Helmet" Stripe */}
    <path d="M28 23L26 34" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    {/* Sleek Aerodynamic Primary Wing Feather Contour */}
    <path d="M12 28L22 36M8 34L17 40M6 40L13 43" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.75" />
  </svg>
);

/**
 * Giant Panda (দৈত্যাকার পান্ডা - Ailuropoda melanoleuca)
 * Key Zoological Identifiers:
 * Iconic angled black eye patches, prominent round black ears & peaceful bear muzzle
 */
export const PandaSymbol: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Round Head Contour */}
    <circle cx="24" cy="26" r="14" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="2" />
    {/* Signature Black Rounded Ears */}
    <circle cx="13" cy="14" r="5" fill="currentColor" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="35" cy="14" r="5" fill="currentColor" stroke="currentColor" strokeWidth="1.5" />
    {/* Signature Angled Panda Eye Patches */}
    <ellipse cx="18" cy="24" rx="4" ry="3" transform="rotate(-20 18 24)" fill="currentColor" />
    <ellipse cx="30" cy="24" rx="4" ry="3" transform="rotate(20 30 24)" fill="currentColor" />
    {/* White Eye Pupils inside patches */}
    <circle cx="18" cy="24" r="1.2" fill="#FFFFFF" />
    <circle cx="30" cy="24" r="1.2" fill="#FFFFFF" />
    {/* Heart-Shaped Black Nose */}
    <path d="M22 30C22 29 26 29 26 30C26 32 24 33 24 33C24 33 22 32 22 30Z" fill="currentColor" />
    {/* Gentle Smiling Muzzle */}
    <path d="M24 33V35M24 35C22 35 21 36 20 37M24 35C26 35 27 36 28 37" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

/**
 * Chimpanzee (শিম্পাঞ্জি - Pan troglodytes)
 * Key Zoological Identifiers:
 * Distinctive prominent C-shaped lateral ears, heavy supraorbital brow ridge, intelligent cranium & muzzle
 */
export const ChimpanzeeSymbol: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Large, Iconic Primate Ears */}
    <path d="M14 20C10 20 7 24 8 30C9 35 13 37 15 34" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.9" />
    <path d="M34 20C38 20 41 24 40 30C39 35 35 37 33 34" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.9" />
    {/* Cranium & Head */}
    <path
      d="M17 19C17 13 20 10 24 10C28 10 31 13 31 19C31 23 30 25 29 27C31 31 31 37 29 40C27 42 21 42 19 40C17 37 17 31 19 27C18 25 17 23 17 19Z"
      fill="currentColor"
      fillOpacity="0.12"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Supraorbital Brow Ridge */}
    <path d="M19 19Q24 21 29 19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    {/* Deep Intelligent Eyes */}
    <circle cx="21" cy="22" r="1.4" fill="currentColor" />
    <circle cx="27" cy="22" r="1.4" fill="currentColor" />
    {/* Primate Muzzle & Nostril Slits */}
    <path d="M22 28L23 29M26 28L25 29" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    {/* Wide Intelligent Mouth */}
    <path d="M21 34Q24 36 27 34" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/**
 * Human (হোমো সেপিয়েন্স / মানুষ - Homo sapiens)
 * Key Zoological / Anthropological Identifiers:
 * Cerebral cranium, thinking posture / Vitruvian cognitive orbit
 */
export const HumanSymbol: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Cerebral Cranium (High Cognitive Forehead & Neural Vault) */}
    <circle cx="24" cy="18" r="8" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="2.2" />
    {/* Cognitive / Abstract Thought Orbit */}
    <ellipse cx="24" cy="18" rx="14" ry="5.5" stroke="currentColor" strokeWidth="1.6" transform="rotate(-20 24 18)" strokeDasharray="3 2" strokeOpacity="0.75" />
    {/* Neck and Symmetrical Torso Posture */}
    <path d="M20 28L15 32L17 42H31L33 32L28 28" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round" fill="currentColor" fillOpacity="0.1" />
    {/* Central Spine / Consciousness Pillar */}
    <line x1="24" y1="26" x2="24" y2="40" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.8" />
  </svg>
);

/**
 * Fallback Generic Wildlife Symbol
 */
export const DefaultCreatureSymbol: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg className={className} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="2" strokeOpacity="0.4" />
    <path d="M24 15V22M24 26V33M15 24H22M26 24H33" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

/**
 * Dynamic Resolver: Returns the accurate, species-specific 48x48 vector symbol
 */
export const getCreatureSymbol = (creatureId: string, className = 'w-10 h-10'): React.ReactNode => {
  switch (creatureId) {
    case 'lion':
      return <LionSymbol className={className} />;
    case 'tiger':
      return <TigerSymbol className={className} />;
    case 'elephant':
      return <ElephantSymbol className={className} />;
    case 'cheetah':
      return <CheetahSymbol className={className} />;
    case 'blue-whale':
    case 'whale':
      return <WhaleSymbol className={className} />;
    case 'falcon':
      return <FalconSymbol className={className} />;
    case 'panda':
      return <PandaSymbol className={className} />;
    case 'chimpanzee':
      return <ChimpanzeeSymbol className={className} />;
    case 'human':
      return <HumanSymbol className={className} />;
    default:
      return <DefaultCreatureSymbol className={className} />;
  }
};
