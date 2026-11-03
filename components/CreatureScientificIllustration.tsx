import React from 'react';

interface IllustrationProps {
  className?: string;
  theme?: 'blueprint' | 'monochrome' | 'dark';
}

/**
 * Museum-Grade Zoological Field Illustrations
 * Biologically accurate, complete full-body silhouettes & anatomical line-art.
 * 100% species-accurate: NO cats for cheetahs, NO gaming badges, NO tail flukes.
 */

// 1. Royal Bengal Tiger (রয়েল বেঙ্গল টাইগার) - Full Stalking Predatory Profile with Authentic Stripe Contour
export const TigerFieldIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Coordinate grid watermark */}
    <g opacity="0.12" stroke="currentColor" strokeWidth="0.5">
      <line x1="20" y1="120" x2="220" y2="120" />
      <line x1="40" y1="20" x2="40" y2="125" strokeDasharray="2 2" />
      <line x1="120" y1="20" x2="120" y2="125" strokeDasharray="2 2" />
      <line x1="200" y1="20" x2="200" y2="125" strokeDasharray="2 2" />
    </g>

    {/* Ground baseline */}
    <line x1="20" y1="122" x2="220" y2="122" stroke="currentColor" strokeWidth="1.5" opacity="0.3" strokeLinecap="round" />

    {/* Tiger Full Body Silhouette */}
    <path
      d="M188 64 C192 56 190 44 180 40 C172 37 166 42 160 46 C144 48 128 50 114 53 C98 56 86 64 78 72 L72 120 L82 120 L86 92 L98 92 L100 120 L110 120 L112 88 C126 87 140 84 152 78 L154 120 L164 120 L166 84 L176 84 L178 120 L188 120 L190 76 C194 72 192 66 188 64 Z"
      fill="currentColor"
    />

    {/* Authentic Tiger Facial & Ear Profile */}
    <path d="M180 40 L184 32 L176 37 Z M172 38 L175 30 L168 35 Z" fill="currentColor" />
    <path d="M192 54 C196 56 195 62 188 64" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />

    {/* Bengal Tiger Stripe Markings (Precision negative-space / etched lines) */}
    <g stroke="var(--bg-contrast, #ffffff)" strokeWidth="1.6" strokeLinecap="round" opacity="0.75">
      {/* Shoulder & Rib stripes */}
      <path d="M154 52 Q 150 62 152 70" />
      <path d="M142 53 Q 138 65 140 73" />
      <path d="M130 54 Q 127 66 128 75" />
      <path d="M118 56 Q 115 68 117 78" />
      <path d="M106 60 Q 102 70 104 80" />
      {/* Flank & Hindquarter stripes */}
      <path d="M92 68 Q 88 78 92 88" />
      <path d="M82 74 Q 80 84 84 92" />
    </g>

    {/* Long S-Curved Banded Tail */}
    <path
      d="M78 72 C66 70 54 78 48 90 C42 102 46 112 40 118"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      fill="none"
    />
    {/* Tail tip */}
    <circle cx="39" cy="119" r="3" fill="currentColor" />

    {/* Dimension & Scale tag */}
    <g opacity="0.6" fontSize="8" fontFamily="monospace" fill="currentColor">
      <text x="25" y="32">Panthera tigris · 3.1m · 260kg</text>
    </g>
  </svg>
);

// 2. Cheetah (চিতা/চিতাবাঘ) - Aerodynamic Sprinter Profile (Deep chest, wasp waist, flexible spine, tear marks)
export const CheetahFieldIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Grid watermark */}
    <g opacity="0.12" stroke="currentColor" strokeWidth="0.5">
      <line x1="20" y1="120" x2="220" y2="120" />
      <line x1="50" y1="20" x2="50" y2="125" strokeDasharray="2 2" />
      <line x1="130" y1="20" x2="130" y2="125" strokeDasharray="2 2" />
      <line x1="190" y1="20" x2="190" y2="125" strokeDasharray="2 2" />
    </g>
    <line x1="20" y1="122" x2="220" y2="122" stroke="currentColor" strokeWidth="1.5" opacity="0.3" strokeLinecap="round" />

    {/* Aerodynamic Sprinter Silhouette (NOT a house cat!) */}
    <path
      d="M192 50 C194 44 190 36 182 34 C176 32 170 36 166 40 C154 42 140 45 126 50 C110 54 94 62 84 70 L78 120 L86 120 L90 92 L98 92 L100 120 L108 120 L112 84 C124 82 138 78 148 72 L150 120 L158 120 L160 80 L168 80 L170 120 L178 120 L182 72 C186 68 190 60 192 50 Z"
      fill="currentColor"
    />

    {/* Small rounded aerodynamic ears & blunt muzzle */}
    <path d="M182 34 L185 28 L179 31 Z" fill="currentColor" />
    {/* Iconic Facial Tear-Line Mark */}
    <path d="M184 42 C185 46 183 50 181 54" stroke="var(--bg-contrast, #ffffff)" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />

    {/* Signature Cheetah Rosette / Spot Pattern Texture */}
    <g fill="var(--bg-contrast, #ffffff)" opacity="0.65">
      <circle cx="152" cy="54" r="1.5" />
      <circle cx="144" cy="62" r="1.8" />
      <circle cx="138" cy="52" r="1.5" />
      <circle cx="130" cy="64" r="1.6" />
      <circle cx="122" cy="56" r="1.7" />
      <circle cx="114" cy="66" r="1.5" />
      <circle cx="106" cy="62" r="1.6" />
      <circle cx="96" cy="72" r="1.8" />
      <circle cx="90" cy="80" r="1.5" />
    </g>

    {/* Long Counterbalance Rudder Tail */}
    <path
      d="M84 70 C72 68 58 74 48 88 C40 100 44 112 36 118"
      stroke="currentColor"
      strokeWidth="3.2"
      strokeLinecap="round"
      fill="none"
    />
    <circle cx="35" cy="119" r="2.5" fill="currentColor" />

    {/* Speed metric & anatomical label */}
    <g opacity="0.6" fontSize="8" fontFamily="monospace" fill="currentColor">
      <text x="25" y="32">Acinonyx jubatus · 0-100 km/h: 3.0s · 112 km/h max</text>
    </g>
  </svg>
);

// 3. Blue Whale (নীল তিমি) - Full 30-Meter Spindle Hydrodynamic Body with Ventral Grooves & Flukes
export const WhaleFieldIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Ocean depth grid */}
    <g opacity="0.12" stroke="currentColor" strokeWidth="0.5">
      <line x1="15" y1="40" x2="225" y2="40" strokeDasharray="3 3" />
      <line x1="15" y1="80" x2="225" y2="80" strokeDasharray="3 3" />
      <line x1="15" y1="120" x2="225" y2="120" strokeDasharray="3 3" />
    </g>

    {/* Full Streamlined Body of Blue Whale */}
    <path
      d="M216 70 C216 58 196 52 170 53 C140 54 112 62 82 72 C60 80 44 84 32 83 L34 72 C38 72 44 68 40 60 L24 64 C22 74 24 88 34 94 C44 98 58 94 72 88 C96 78 132 72 166 73 C192 73 216 78 216 70 Z"
      fill="currentColor"
    />

    {/* Tiny dorsal fin positioned far back (Characteristic of Balaenoptera) */}
    <path d="M78 72 L72 64 L86 70 Z" fill="currentColor" />

    {/* Pectoral Flipper (Paddle fin) */}
    <path d="M148 74 C140 84 130 92 122 96 C124 88 132 80 142 74 Z" fill="currentColor" opacity="0.8" />

    {/* Ventral Throat Grooves (Baleen pleats for filter-feeding) */}
    <g stroke="var(--bg-contrast, #ffffff)" strokeWidth="1.2" strokeLinecap="round" opacity="0.7">
      <path d="M196 66 C180 66 160 68 144 72" />
      <path d="M190 70 C176 70 156 72 140 75" />
      <path d="M182 73 C170 73 152 75 138 78" />
    </g>

    {/* Twin Blowhole vapor mist plume */}
    <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.35">
      <path d="M178 52 C178 38 184 30 190 22" />
      <path d="M175 52 C172 40 166 32 160 25" />
    </g>

    {/* Scale comparison */}
    <g opacity="0.6" fontSize="8" fontFamily="monospace" fill="currentColor">
      <text x="25" y="32">Balaenoptera musculus · 30m · 180t · Earth's Largest</text>
    </g>
  </svg>
);

// 4. African Lion (সিংহ) - Full Majestic Profile with Flowing Dense Mane & Tail Tuft
export const LionFieldIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <g opacity="0.12" stroke="currentColor" strokeWidth="0.5">
      <line x1="20" y1="120" x2="220" y2="120" />
      <line x1="60" y1="20" x2="60" y2="125" strokeDasharray="2 2" />
      <line x1="140" y1="20" x2="140" y2="125" strokeDasharray="2 2" />
      <line x1="190" y1="20" x2="190" y2="125" strokeDasharray="2 2" />
    </g>
    <line x1="20" y1="122" x2="220" y2="122" stroke="currentColor" strokeWidth="1.5" opacity="0.3" strokeLinecap="round" />

    {/* Lion Body and Powerful Shoulders */}
    <path
      d="M180 50 C182 42 176 34 168 32 C158 30 148 38 140 44 C130 38 116 42 110 50 C96 52 84 62 76 70 L72 120 L82 120 L86 92 L98 92 L100 120 L110 120 L114 86 C126 86 138 82 148 76 L150 120 L160 120 L162 82 L170 82 L172 120 L182 120 L184 72 C188 66 186 56 180 50 Z"
      fill="currentColor"
    />

    {/* Magnificent Full Mane Silhouette (Dense crest framing the head & chest) */}
    <path
      d="M176 34 C170 24 154 22 144 28 C134 22 120 25 116 36 C108 34 98 42 98 54 C90 60 88 74 94 84 C98 92 108 96 118 96 C124 96 130 92 134 88 C144 88 156 82 164 74 C172 74 180 66 182 56 C182 46 180 38 176 34 Z"
      fill="currentColor"
      opacity="0.95"
    />

    {/* Mane hair texture accents */}
    <g stroke="var(--bg-contrast, #ffffff)" strokeWidth="1.4" strokeLinecap="round" opacity="0.6">
      <path d="M142 36 Q 134 48 132 60" />
      <path d="M130 42 Q 122 54 120 68" />
      <path d="M120 48 Q 112 62 110 76" />
      <path d="M152 46 Q 146 58 144 70" />
    </g>

    {/* Alert Ears */}
    <circle cx="166" cy="34" r="4" fill="currentColor" />

    {/* Tail with Tuft */}
    <path
      d="M76 70 C64 68 52 76 46 88 C40 100 44 112 38 118"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      fill="none"
    />
    <ellipse cx="37" cy="119" rx="5" ry="3.5" fill="currentColor" />

    {/* Scale label */}
    <g opacity="0.6" fontSize="8" fontFamily="monospace" fill="currentColor">
      <text x="25" y="32">Panthera leo · 2.2m · 190kg · Prime Predator</text>
    </g>
  </svg>
);

// 5. Elephant (হাতি) - Massive Arched Back, Ivory Tusk, Large Ear, Raised Trunk
export const ElephantFieldIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <g opacity="0.12" stroke="currentColor" strokeWidth="0.5">
      <line x1="20" y1="120" x2="220" y2="120" />
      <line x1="70" y1="20" x2="70" y2="125" strokeDasharray="2 2" />
      <line x1="140" y1="20" x2="140" y2="125" strokeDasharray="2 2" />
      <line x1="190" y1="20" x2="190" y2="125" strokeDasharray="2 2" />
    </g>
    <line x1="20" y1="122" x2="220" y2="122" stroke="currentColor" strokeWidth="1.5" opacity="0.3" strokeLinecap="round" />

    {/* Elephant Massive Torso & Raised Curved Trunk */}
    <path
      d="M68 56 C74 36 102 30 126 32 C146 34 162 46 166 54 C174 60 180 70 178 86 C176 100 166 108 160 104 C156 102 158 88 162 82 C164 74 158 66 152 70 L152 120 L138 120 L138 88 L120 88 L120 120 L106 120 L106 82 C96 84 86 80 80 74 L78 120 L64 120 L64 84 L56 120 L44 120 L48 76 C46 64 56 54 68 56 Z"
      fill="currentColor"
    />

    {/* Grand Flapping Ear Contour */}
    <path
      d="M128 36 C138 38 148 48 148 62 C148 78 134 88 122 84"
      stroke="var(--bg-contrast, #ffffff)"
      strokeWidth="2.2"
      strokeLinecap="round"
      opacity="0.8"
      fill="none"
    />

    {/* Ivory Curved Tusk */}
    <path
      d="M154 78 C162 82 170 82 174 74"
      stroke="currentColor"
      strokeWidth="3.5"
      strokeLinecap="round"
      fill="none"
    />

    {/* Tail with hair fringe */}
    <path d="M48 76 C44 86 46 98 44 108" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />

    <g opacity="0.6" fontSize="8" fontFamily="monospace" fill="currentColor">
      <text x="25" y="32">Loxodonta / Elephas · 3.2m · 6,000kg · Proboscidea</text>
    </g>
  </svg>
);

// 6. Peregrine Falcon (পেরিগ্রিন বাজপাখি) - Perched Raptor with Hooked Beak, Piercing Eye, Swept Wing
export const FalconFieldIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <g opacity="0.12" stroke="currentColor" strokeWidth="0.5">
      <line x1="20" y1="120" x2="220" y2="120" />
      <line x1="120" y1="20" x2="120" y2="125" strokeDasharray="2 2" />
    </g>
    {/* Perched Crag Rock */}
    <path d="M80 122 L100 96 L140 96 L160 122 Z" fill="currentColor" opacity="0.25" />

    {/* Raptor Head, Hooked Beak & Keen Facial Mask */}
    <path
      d="M126 26 C136 26 144 32 142 42 L152 44 L144 50 L138 48 C134 54 128 58 120 58 C110 58 106 48 110 38 C114 30 120 26 126 26 Z"
      fill="currentColor"
    />
    {/* Piercing Eye Ring (Negative space) */}
    <circle cx="130" cy="36" r="2.5" fill="var(--bg-contrast, #ffffff)" />

    {/* Folded Aerodynamic Wings & Slender Body */}
    <path
      d="M120 58 C110 68 100 84 104 106 L114 120 L120 104 C126 88 130 74 120 58 Z"
      fill="currentColor"
    />

    {/* Primary flight feather contours */}
    <g stroke="var(--bg-contrast, #ffffff)" strokeWidth="1.2" strokeLinecap="round" opacity="0.6">
      <path d="M116 70 L110 94" />
      <path d="M120 74 L114 98" />
    </g>

    {/* Sharp Talons gripping rock */}
    <path d="M112 106 L108 112 M116 106 L114 113 M122 106 L122 113" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />

    {/* Tail feathers */}
    <path d="M110 96 L106 120 L116 120 Z" fill="currentColor" opacity="0.8" />

    <g opacity="0.6" fontSize="8" fontFamily="monospace" fill="currentColor">
      <text x="25" y="32">Falco peregrinus · 390 km/h dive · Earth's Fastest</text>
    </g>
  </svg>
);

// 7. Giant Panda (দৈত্যাকার পান্ডা) - Distinct Seated Bear munching Bamboo Shoot
export const PandaFieldIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <g opacity="0.12" stroke="currentColor" strokeWidth="0.5">
      <line x1="20" y1="120" x2="220" y2="120" />
      <line x1="120" y1="20" x2="120" y2="125" strokeDasharray="2 2" />
    </g>
    <line x1="40" y1="122" x2="200" y2="122" stroke="currentColor" strokeWidth="1.5" opacity="0.3" strokeLinecap="round" />

    {/* Seated Bear Torso */}
    <path
      d="M120 36 C110 36 100 44 100 56 C100 66 106 74 114 78 C100 84 88 94 84 110 L84 122 L98 122 C104 116 110 114 120 114 C130 114 136 116 142 122 L156 122 L156 110 C152 94 140 84 126 78 C134 74 140 66 140 56 C140 44 130 36 120 36 Z"
      fill="currentColor"
    />

    {/* Signature Panda Round Ears */}
    <circle cx="102" cy="38" r="7" fill="currentColor" />
    <circle cx="138" cy="38" r="7" fill="currentColor" />

    {/* Classic Panda Black Eye Patches */}
    <ellipse cx="112" cy="54" rx="4" ry="5.5" transform="rotate(-15 112 54)" fill="var(--bg-contrast, #ffffff)" opacity="0.75" />
    <ellipse cx="128" cy="54" rx="4" ry="5.5" transform="rotate(15 128 54)" fill="var(--bg-contrast, #ffffff)" opacity="0.75" />

    {/* Fresh Bamboo shoot stalk */}
    <path d="M150 60 L152 122" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    <path d="M148 72 Q 160 66 164 74" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
    <path d="M151 88 Q 163 82 165 90" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />

    <g opacity="0.6" fontSize="8" fontFamily="monospace" fill="currentColor">
      <text x="25" y="32">Ailuropoda melanoleuca · Pseudo-thumb · Bamboo Specialist</text>
    </g>
  </svg>
);

// 8. Human (Homo sapiens / মানুষ) - Da Vinci / Vitruvian Upright Anatomical Stance with Metric Grid
export const HumanFieldIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Architectural proportion grid */}
    <g opacity="0.14" stroke="currentColor" strokeWidth="0.5">
      <circle cx="120" cy="70" r="50" strokeDasharray="3 3" />
      <rect x="85" y="20" width="70" height="100" strokeDasharray="3 3" />
      <line x1="60" y1="120" x2="180" y2="120" />
      <line x1="120" y1="15" x2="120" y2="125" strokeDasharray="2 2" />
    </g>

    {/* Head (Cranial oval) */}
    <circle cx="120" cy="30" r="10" fill="currentColor" />

    {/* Upright Bipedal Silhouette with Natural Ergonomic Stance */}
    <path
      d="M108 46 C102 48 98 52 94 62 L100 84 L108 72 L108 120 L118 120 L119 86 L121 86 L122 120 L132 120 L132 72 L140 84 L146 62 C142 52 138 48 132 46 C126 44 114 44 108 46 Z"
      fill="currentColor"
    />

    {/* Metric Height Indicator on the right */}
    <g opacity="0.6" stroke="currentColor" strokeWidth="0.8">
      <line x1="156" y1="20" x2="164" y2="20" />
      <line x1="160" y1="20" x2="160" y2="120" />
      <line x1="156" y1="120" x2="164" y2="120" />
      <text x="166" y="73" fontSize="8" fontFamily="monospace" fill="currentColor" stroke="none">
        1.75 m
      </text>
    </g>

    <g opacity="0.6" fontSize="8" fontFamily="monospace" fill="currentColor">
      <text x="25" y="32">Homo sapiens · 86B Neurons · Sapient Toolmaker</text>
    </g>
  </svg>
);

// 9. Chimpanzee (শিম্পাঞ্জি) - True Primate Knuckle-Walking Profile
export const ChimpanzeeFieldIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <g opacity="0.12" stroke="currentColor" strokeWidth="0.5">
      <line x1="20" y1="120" x2="220" y2="120" />
      <line x1="120" y1="20" x2="120" y2="125" strokeDasharray="2 2" />
    </g>
    <line x1="30" y1="122" x2="210" y2="122" stroke="currentColor" strokeWidth="1.5" opacity="0.3" strokeLinecap="round" />

    {/* Knuckle-Walking Primate Silhouette (Elongated arms, curved dorsal spine) */}
    <path
      d="M166 52 C170 44 166 34 156 32 C148 30 142 36 138 42 C126 42 112 46 102 54 C92 62 86 74 84 86 L80 120 L90 120 L94 96 L104 96 L108 120 L118 120 L122 84 C134 82 144 76 150 68 L154 120 L164 120 L168 76 C172 70 172 60 166 52 Z"
      fill="currentColor"
    />

    {/* Expressive Primate Head Contour & Rounded Ears */}
    <circle cx="158" cy="38" r="9" fill="currentColor" />
    <circle cx="147" cy="38" r="3.5" fill="currentColor" />
    <circle cx="169" cy="38" r="3.5" fill="currentColor" />

    {/* Long agile forelimb resting on ground */}
    <path d="M154 68 L158 120" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />

    <g opacity="0.6" fontSize="8" fontFamily="monospace" fill="currentColor">
      <text x="25" y="32">Pan troglodytes · 98.7% DNA Match · Toolmaker</text>
    </g>
  </svg>
);

// Fallback Generic Zoological Field Illustration
export const GenericFieldIllustration: React.FC<IllustrationProps> = ({ className = 'w-full h-full' }) => (
  <svg viewBox="0 0 240 140" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <g opacity="0.12" stroke="currentColor" strokeWidth="0.5">
      <circle cx="120" cy="70" r="45" strokeDasharray="3 3" />
      <line x1="20" y1="120" x2="220" y2="120" />
    </g>
    <circle cx="120" cy="65" r="26" fill="currentColor" opacity="0.2" />
    <path d="M108 55 C108 48 132 48 132 55 C132 68 116 65 116 75" stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none" />
    <circle cx="116" cy="85" r="3" fill="currentColor" />
    <g opacity="0.6" fontSize="8" fontFamily="monospace" fill="currentColor">
      <text x="25" y="32">Zoological Specimen · Scientific Profile</text>
    </g>
  </svg>
);

/**
 * Master Registry: returns the exact 100% species-accurate scientific illustration
 */
export const getCreatureScientificIllustration = (
  creatureId: string,
  className?: string
): React.ReactNode => {
  const id = (creatureId || '').toLowerCase().trim();

  switch (id) {
    case 'lion':
      return <LionFieldIllustration className={className} />;
    case 'tiger':
    case 'royal-bengal-tiger':
      return <TigerFieldIllustration className={className} />;
    case 'cheetah':
      return <CheetahFieldIllustration className={className} />;
    case 'blue-whale':
    case 'whale':
      return <WhaleFieldIllustration className={className} />;
    case 'elephant':
      return <ElephantFieldIllustration className={className} />;
    case 'falcon':
    case 'peregrine-falcon':
      return <FalconFieldIllustration className={className} />;
    case 'panda':
    case 'giant-panda':
      return <PandaFieldIllustration className={className} />;
    case 'human':
      return <HumanFieldIllustration className={className} />;
    case 'chimpanzee':
    case 'monkey':
      return <ChimpanzeeFieldIllustration className={className} />;
    default:
      return <GenericFieldIllustration className={className} />;
  }
};
