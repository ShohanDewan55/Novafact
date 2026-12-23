export interface SubjectThemePalette {
  subjectId: string;
  label: string;
  // Base Editorial Surface & Typography Tokens (Part 4)
  cardBackground: string;
  appBackground: string;
  primaryText: string;
  secondaryText: string;
  sectionBackground: string;
  divider: string;
  // Subject-Specific Accent Tokens
  accent: string;
  accentBackground: string;
  accentBorder: string;
  accentSubtleText: string;
}

export const BASE_EDITORIAL_TOKENS = {
  cardBackground: '#FFFFFF',
  appBackground: '#F4F6F9',
  primaryText: '#172638',
  secondaryText: '#64748B',
  sectionBackground: '#F1F5F9',
  divider: '#E7EBF0',
} as const;

/**
 * Central Subject-based Accent Configuration (Part 4 & Part 10)
 * - Physics: Blue (#285A9E / #EAF1F9)
 * - Chemistry: Teal
 * - Biology: Botanical Green
 * - Astronomy / Space: Indigo
 * - Computer Science: Cool Cyan
 */
export const SUBJECT_THEME_CONFIG: Record<string, SubjectThemePalette> = {
  physics: {
    subjectId: 'physics',
    label: 'Physics — Blue',
    ...BASE_EDITORIAL_TOKENS,
    accent: '#285A9E',
    accentBackground: '#EAF1F9',
    accentBorder: '#D2E2F4',
    accentSubtleText: '#1E467D',
  },
  chemistry: {
    subjectId: 'chemistry',
    label: 'Chemistry — Teal',
    ...BASE_EDITORIAL_TOKENS,
    accent: '#0F766E',
    accentBackground: '#E6F4F1',
    accentBorder: '#C5E6DF',
    accentSubtleText: '#115E59',
  },
  biology: {
    subjectId: 'biology',
    label: 'Biology — Botanical Green',
    ...BASE_EDITORIAL_TOKENS,
    accent: '#2E6F40',
    accentBackground: '#EAF4EC',
    accentBorder: '#CBE4D0',
    accentSubtleText: '#235631',
  },
  space: {
    subjectId: 'space',
    label: 'Astronomy — Indigo',
    ...BASE_EDITORIAL_TOKENS,
    accent: '#3730A3',
    accentBackground: '#ECEEFE',
    accentBorder: '#D4D8FA',
    accentSubtleText: '#2B2582',
  },
  astronomy: {
    subjectId: 'astronomy',
    label: 'Astronomy — Indigo',
    ...BASE_EDITORIAL_TOKENS,
    accent: '#3730A3',
    accentBackground: '#ECEEFE',
    accentBorder: '#D4D8FA',
    accentSubtleText: '#2B2582',
  },
  'computer-science': {
    subjectId: 'computer-science',
    label: 'Computer Science — Cool Cyan',
    ...BASE_EDITORIAL_TOKENS,
    accent: '#0E7490',
    accentBackground: '#E8F5F8',
    accentBorder: '#C6E7F0',
    accentSubtleText: '#0B5B72',
  },
};

/**
 * Scope control (Part 11):
 * Currently applies the Universal Topic Card to Physics ('physics') first,
 * while keeping the architecture ready for all other subjects.
 */
export const UNIVERSAL_CARD_ENABLED_SUBJECTS = new Set<string>(['physics']);

export const isUniversalTopicCardEnabled = (subjectId?: string): boolean => {
  if (!subjectId) return false;
  return UNIVERSAL_CARD_ENABLED_SUBJECTS.has(subjectId);
};

export const getSubjectTheme = (subjectId?: string): SubjectThemePalette => {
  if (subjectId && SUBJECT_THEME_CONFIG[subjectId]) {
    return SUBJECT_THEME_CONFIG[subjectId];
  }
  return SUBJECT_THEME_CONFIG.physics;
};
