import type { Creature } from '../types';

export interface CreatureSpecimenMetrics {
  scale: string;
  weight: string;
  highlight: string;
  superpower: string;
}

/**
 * Zoological Specimen Scientific Metrics
 * Real encyclopedic dimensions, physical weight, and anatomical superpower.
 */
export const getCreatureSpecimenMetrics = (
  creatureId: string,
  isBn: boolean
): CreatureSpecimenMetrics => {
  const id = (creatureId || '').toLowerCase().trim();

  switch (id) {
    case 'tiger':
    case 'royal-bengal-tiger':
      return {
        scale: isBn ? 'দৈর্ঘ্য ৩.১ মিটার' : 'Length: 3.1 m',
        weight: isBn ? 'ওজন ২৬০ কেজি' : 'Weight: 260 kg',
        highlight: isBn ? '৩৫ ফুট উল্লম্ফন' : '35 ft Forward Leap',
        superpower: isBn ? 'অনন্য স্ট্রাইপ প্যাটার্ন ও অসাধারণ সাঁতারু' : 'Unique stripe fingerprint & master swimmer',
      };
    case 'cheetah':
      return {
        scale: isBn ? 'দৈর্ঘ্য ১.৫ মিটার' : 'Length: 1.5 m',
        weight: isBn ? 'ওজন ৫০ কেজি' : 'Weight: 50 kg',
        highlight: isBn ? '০-১০০ কিমি মাত্র ৩ সে.' : '0-100 km/h in 3.0s',
        superpower: isBn ? 'অ্যারোডাইনামিক মেরুদণ্ড ও নন-রিট্র্যাক্টেবল নখ' : 'Flexible aerodynamic spine & sprint spikes',
      };
    case 'blue-whale':
    case 'whale':
      return {
        scale: isBn ? 'দৈর্ঘ্য ৩০ মিটার' : 'Length: 30 m',
        weight: isBn ? 'ওজন ১৮০ টন' : 'Weight: 180 tonnes',
        highlight: isBn ? '১৮৮ ডেসিবেল গান' : '188 dB Deep Call',
        superpower: isBn ? 'পৃথিবীর ইতিহাসের সর্বকালের বৃহত্তম প্রাণী' : "Earth's largest known animal ever",
      };
    case 'lion':
      return {
        scale: isBn ? 'দৈর্ঘ্য ২.২ মিটার' : 'Length: 2.2 m',
        weight: isBn ? 'ওজন ১৯০ কেজি' : 'Weight: 190 kg',
        highlight: isBn ? '৮ কিমি দূর গর্জন' : '8 km Roar Distance',
        superpower: isBn ? 'ঘন রাজকীয় কেশর ও সমবায় শিকার প্রথা' : 'Majestic mane & pride cooperative hunting',
      };
    case 'elephant':
      return {
        scale: isBn ? 'উচ্চতা ৩.২ মিটার' : 'Height: 3.2 m',
        weight: isBn ? 'ওজন ৬,০০০ কেজি' : 'Weight: 6,000 kg',
        highlight: isBn ? '৪০,০০০ পেশীর শুঁড়' : '40,000-Muscle Trunk',
        superpower: isBn ? 'প্রবাদপ্রতিম স্মৃতি ও মাটির কম্পন যোগাযোগ' : 'Seismic wave sensing & legendary memory',
      };
    case 'falcon':
    case 'peregrine-falcon':
      return {
        scale: isBn ? 'দৈর্ঘ্য ৪৫ সেমি' : 'Length: 45 cm',
        weight: isBn ? 'ওজন ১.০ কেজি' : 'Weight: 1.0 kg',
        highlight: isBn ? '৩৯০ কিমি/ঘণ্টা ডাইভ' : '390 km/h Dive Stoop',
        superpower: isBn ? 'বায়ুগতিশীল নোজল ও ১২৯ fps চোখের দৃষ্টি' : 'Specialized air baffles & 129 fps vision',
      };
    case 'panda':
    case 'giant-panda':
      return {
        scale: isBn ? 'দৈর্ঘ্য ১.৬ মিটার' : 'Length: 1.6 m',
        weight: isBn ? 'ওজন ১২০ কেজি' : 'Weight: 120 kg',
        highlight: isBn ? '১২-৩৮ কেজি বাঁশ/দিন' : '12-38 kg Bamboo/Day',
        superpower: isBn ? 'ছদ্ম বুড়ো আঙুল (Pseudo-thumb) অভিযোজন' : 'Opposable pseudo-thumb bone adaptation',
      };
    case 'human':
      return {
        scale: isBn ? 'উচ্চতা ১.৭৫ মিটার' : 'Height: 1.75 m',
        weight: isBn ? 'গড় ওজন ৭০ কেজি' : 'Weight: 70 kg',
        highlight: isBn ? '৮৬ বিলিয়ন নিউরন' : '86 Billion Neurons',
        superpower: isBn ? 'বিমূর্ত চিন্তা, জটিল ভাষা ও উদ্ভাবন' : 'Abstract reasoning, speech & technological craft',
      };
    case 'chimpanzee':
    case 'monkey':
      return {
        scale: isBn ? 'উচ্চতা ১.৩ মিটার' : 'Height: 1.3 m',
        weight: isBn ? 'ওজন ৫৫ কেজি' : 'Weight: 55 kg',
        highlight: isBn ? '৯৮.৭% ডিএনএ মিল' : '98.7% DNA Similarity',
        superpower: isBn ? 'যন্ত্র তৈরি ও সামাজিক রাজনৈতিক বুদ্ধিমত্তা' : 'Tool construction & social empathy',
      };
    default:
      return {
        scale: isBn ? 'প্রামাণ্য আকার' : 'Standard Scale',
        weight: isBn ? 'প্রাকৃতিক ওজন' : 'Natural Weight',
        highlight: isBn ? 'অনন্য অভিযোজন' : 'Unique Adaptation',
        superpower: isBn ? 'প্রাকৃতিক বাস্তুতন্ত্রে গুরুত্বপূর্ণ ভূমিকা' : 'Ecological evolutionary adaptation',
      };
  }
};

/**
 * Dynamic perspective angle label helper based on animalType and creature.
 */
export const getCreatureAngleBadgeInfo = (
  creature: Creature,
  isBn: boolean
): { label: string; angleType: string } => {
  const type = creature.animalType || 'default';

  switch (type) {
    case 'human':
      return {
        label: isBn ? 'সম্মুখ অ্যানাটমি' : 'Frontal Anatomy',
        angleType: 'front',
      };
    case 'bird':
      return {
        label: isBn ? '৩/৪ কোণ পার্চড ভিউ' : '3/4 Perched Profile',
        angleType: 'three-quarter',
      };
    case 'marine':
      return {
        label: isBn ? 'জলজ হাইড্রোডাইনামিক ভিউ' : 'Hydrodynamic Profile',
        angleType: 'marine',
      };
    case 'quadruped':
      return {
        label: isBn ? 'পূর্ণ পার্শ্ব প্রোফাইল' : 'Full Side Profile',
        angleType: 'side',
      };
    default:
      return {
        label: isBn ? 'সায়েন্টিফিক ভিউ' : 'Scientific Profile',
        angleType: 'default',
      };
  }
};

/**
 * Dynamic anatomical observation note fallback based on animalType.
 */
export const getCreatureDynamicObservationNote = (
  creature: Creature,
  isBn: boolean
): string => {
  const type = creature.animalType || 'default';
  const nameEn = creature.name?.en || creature.id;
  const nameBn = creature.name?.bn || creature.id;

  switch (type) {
    case 'human':
      return isBn
        ? 'সম্মুখ দৃশ্য: দ্বিনেত্র দৃষ্টি, অভিব্যক্তি ও স্বাভাবিক ভারসাম্যের শারীরিক গঠন সামনে থেকেই নিখুঁতভাবে বোঝা যায়।'
        : 'Front View: Human expressive facial symmetry, binocular gaze, and upright bipedal posture are best recognized from the front.';
    case 'bird':
      return isBn
        ? `৩/৪ কোণ দৃশ্য: ${nameBn}-এর চঞ্চু, ডানা এবং বায়ুগতিশীল (aerodynamic) শারীরিক গঠন নিখুঁতভাবে দৃশ্যমান।`
        : `3/4 Angle View: ${nameEn}'s beak, plumage structure, and aerodynamic profile in full natural relief.`;
    case 'quadruped':
      return isBn
        ? `পার্শ্ব দৃশ্য: চার পায়ের ভারসাম্য, পেশীবহুল মেরুদণ্ড, বক্ষপিঞ্জর ও সামগ্রিক শারীরিক গঠন এক নজরে স্পষ্ট ফুটে ওঠে।`
        : `Side Profile: Four-limbed skeletal balance, muscular dorsal spine, thoracic frame, and full anatomical profile.`;
    case 'marine':
      return isBn
        ? `পার্শ্ব দৃশ্য: জলজ মসৃণ হাইড্রোডাইনামিক দেহরেখা, পৃষ্ঠীয় ও পুচ্ছ পাখনার গঠন এক নজরে স্পষ্ট।`
        : `Side Profile: Streamlined hydrodynamic spindle silhouette, dorsal curvature, and caudal propulsion fins.`;
    case 'reptile':
      return isBn
        ? `পার্শ্ব দৃশ্য: আঁশযুক্ত বহিরাবরণ, নমনীয় মেরুদণ্ডের বক্ররেখা ও শিকার ধরার শারীরিক গঠন স্পষ্টভাবে দৃশ্যমান।`
        : `Side Profile: Scaled integument, flexible serpentine curvature, and predatory anatomical posture.`;
    default:
      return isBn
        ? `শারীরিক গঠন ও ভিউ পর্যবেক্ষণ: ${nameBn}-এর গুরুত্বপূর্ণ শারীরিক বৈশিষ্ট্যসমূহ নিখুঁতভাবে উপস্থাপিত।`
        : `Anatomical Observation: Key identifiable physical adaptations and structural contours of ${nameEn}.`;
  }
};
