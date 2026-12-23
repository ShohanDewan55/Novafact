/**
 * Formats large numbers compactly for badges, counters, and statistics across Novafact.
 *
 * Rules:
 * - Up to 999: shows full integer (e.g., 5, 150, 999)
 * - 1,000 to 999,999: appends 'K' (e.g., 1,000 -> 1K, 1,825 -> 1.8K, 12,500 -> 12.5K, 100,000 -> 100K)
 * - 1,000,000 to 999,999,999: appends 'M' (e.g., 1,000,000 -> 1M, 2,500,000 -> 2.5M)
 * - 1,000,000,000+: appends 'B' (e.g., 1,000,000,000 -> 1B)
 *
 * Decimal formatting:
 * - Whole numbers do not show trailing decimals (e.g., "2K", never "2.0K")
 * - Fractional numbers keep at most 1 decimal place (e.g., "1.8K", "12.5K")
 * - Strips trailing zeros (e.g., 1000 -> "1K", not "1.0K")
 *
 * Language support:
 * - When language is 'bn', translates digits (0-9) to Bengali numerals (০-৯).
 */
export const formatBigNumber = (num: number, language?: string): string => {
  if (typeof num !== 'number' || isNaN(num)) return '0';
  if (num < 0) return `-${formatBigNumber(-num, language)}`;

  let formatted: string;

  if (num < 1000) {
    formatted = Math.round(num).toString();
  } else if (num < 1_000_000) {
    const val = parseFloat((num / 1000).toFixed(1));
    formatted = `${val}K`;
  } else if (num < 1_000_000_000) {
    const val = parseFloat((num / 1_000_000).toFixed(1));
    formatted = `${val}M`;
  } else {
    const val = parseFloat((num / 1_000_000_000).toFixed(1));
    formatted = `${val}B`;
  }

  if (language === 'bn') {
    const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return formatted.replace(/[0-9]/g, (d) => bnDigits[parseInt(d, 10)]);
  }

  return formatted;
};

/**
 * Strips raw Markdown asterisks (*, **, ***), heading markers (##), blockquote markers (>),
 * and inline LaTeX dollar wrappers ($...$) so literal * symbols never clutter rendered UI text.
 */
export const cleanDisplayText = (text?: string | null): string => {
  if (!text || typeof text !== 'string') return '';
  return text
    .split('\n')
    .map((line) =>
      line
        .replace(/^\s*#{1,6}\s+/, '')
        .replace(/^\s*>\s*/, '')
        .replace(/^(\s*)[\*\-]\s+/, '$1• ')
        .replace(/(?<!\d)\$([^\s$\n](?:[^$\n]*[^\s$\n])?)\$(?!\d)/g, '$1')
        .replace(/\*/g, '')
    )
    .join('\n')
    .trim();
};

