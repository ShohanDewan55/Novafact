import { MULTILINGUAL_PERSONALITIES } from '../services/multilingualOfficialData';
import { getPersonalityDetail } from '../services/personalityDetails';
import { personIdentityAndBiodataRule } from '../services/qualityControl/rules/personRules';
import type { Language } from '../types';

const LANGS: Language[] = ['en', 'bn', 'hi', 'es', 'ru', 'zh', 'ar', 'fr', 'pt', 'de', 'ja', 'ko'];

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function getAvgSentenceWordsEn(text: string): number {
  const cleaned = text
    .replace(/\b(c|ca|vs|Dr|Mr|Mrs|St|Jr|Sr|e\.g|i\.e|U\.S|U\.K|A\.D|B\.C|No|approx)\./gi, '$1')
    .replace(/\n+/g, '. ');
  const sentences = cleaned
    .split(/[.!?]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0 && /[A-Za-z]/.test(s));
  if (sentences.length === 0) return 0;
  const totalWords = sentences.reduce((sum, s) => sum + countWords(s), 0);
  return totalWords / sentences.length;
}

function findDuplicateSentences(texts: string[], minLen = 40): string[] {
  const seen = new Map<string, number>();
  const dups: string[] = [];
  for (const t of texts) {
    if (!t) continue;
    const parts = t
      .replace(/\((আ|রা|রহ|সা)\.\)/g, '($1)')
      .split(/[।.!?\n]+/)
      .map((s) => s.trim().toLowerCase().replace(/\s+/g, ' '))
      .filter((s) => s.length >= minLen);
    const localSet = new Set(parts);
    for (const s of localSet) {
      const prev = seen.get(s) || 0;
      seen.set(s, prev + 1);
      if (prev === 1) dups.push(s);
    }
  }
  return dups;
}

const entries = Object.values(MULTILINGUAL_PERSONALITIES);

let criticalCount = 0;
let warningCount = 0;
let infoCount = 0;
let cleanCount = 0;
let livingCount = 0;
let deceasedCount = 0;
let missingLangItems = 0;

console.log('=== NOVAFACT GREAT PERSONALITIES AUDIT ===\n');

for (const ml of entries) {
  const detail = getPersonalityDetail(ml.id, ml.personalityTraits as any, ml.title as any);
  const deep = detail?.deepProfile;

  if (deep?.isLiving === true) livingCount++;
  else if (deep?.isLiving === false) deceasedCount++;

  const item = {
    id: ml.id,
    title: ml.title,
    subtitle: ml.subtitle,
    text: ml.personalityTraits,
    personalityDetail: detail
  };

  const ruleIssues = personIdentityAndBiodataRule.check(item, { contentType: 'personality' });
  const extraWarnings: string[] = [];

  // 1. 12-language completeness check on core card fields + deep profile fields
  const cardTextFields: Array<{ name: string; obj: any }> = [
    { name: 'title', obj: ml.title },
    { name: 'subtitle', obj: ml.subtitle },
    { name: 'personalityTraits', obj: ml.personalityTraits },
    { name: 'mainWork', obj: ml.mainWork },
    { name: 'challengesAndCriticisms', obj: ml.challengesAndCriticisms },
    { name: 'legacy', obj: ml.legacy }
  ];

  const missingCard: string[] = [];
  for (const f of cardTextFields) {
    const miss = LANGS.filter((l) => !f.obj?.[l] || !String(f.obj[l]).trim());
    if (miss.length > 0) missingCard.push(`${f.name}:[${miss.join(',')}]`);
  }

  const deepTextFields: Array<{ name: string; obj: any }> = deep
    ? [
        { name: 'openingHook', obj: deep.openingHook },
        { name: 'whyImportant', obj: deep.whyImportant },
        { name: 'lifeStory', obj: deep.lifeStory },
        { name: 'worldview', obj: deep.worldview },
        { name: 'societalImpact', obj: deep.societalImpact },
        { name: 'relevanceToday', obj: deep.relevanceToday },
        { name: 'controversySummary', obj: deep.controversySummary }
      ]
    : [];

  const missingDeep: string[] = [];
  for (const f of deepTextFields) {
    const miss = LANGS.filter((l) => !f.obj?.[l] || !String(f.obj[l]).trim());
    if (miss.length > 0) missingDeep.push(`${f.name}:[${miss.join(',')}]`);
  }

  if (missingCard.length > 0 || missingDeep.length > 0) {
    missingLangItems++;
    extraWarnings.push(
      `missingLang(${[...missingCard, ...missingDeep].join('; ')})`
    );
  }

  // 2. Non-EN fields accidentally identical to EN (only for descriptive prose > 35 chars)
  const sameAsEn: string[] = [];
  for (const f of [...cardTextFields, ...deepTextFields]) {
    if (f.name === 'title') continue;
    const enVal = typeof f.obj?.en === 'string' ? f.obj.en.trim() : '';
    if (enVal.length <= 35) continue;
    for (const l of LANGS) {
      if (l === 'en') continue;
      const val = typeof f.obj?.[l] === 'string' ? f.obj[l].trim() : '';
      if (val && val === enVal) sameAsEn.push(`${f.name}.${l}`);
    }
  }
  if (sameAsEn.length > 0) {
    extraWarnings.push(`untranslatedSameAsEn:[${sameAsEn.join(',')}]`);
  }

  // 3. EN avg sentence length (> 20 words warning)
  const enProse = [
    deep?.openingHook?.en,
    deep?.whyImportant?.en,
    deep?.lifeStory?.en,
    deep?.controversySummary?.en
  ]
    .filter(Boolean)
    .join('\n');
  const avgEn = getAvgSentenceWordsEn(enProse);
  if (avgEn > 20) {
    extraWarnings.push(`enAvgSent:${avgEn.toFixed(1)}w (>20w)`);
  }

  // 4. Cross-section duplicate sentences (BN & EN)
  const bnSecs = [
    detail?.personalityTraits?.bn,
    detail?.mainWork?.bn,
    detail?.challengesAndCriticisms?.bn,
    detail?.legacy?.bn,
    deep?.openingHook?.bn,
    deep?.whyImportant?.bn,
    deep?.lifeStory?.bn,
    deep?.worldview?.bn,
    deep?.societalImpact?.bn,
    deep?.relevanceToday?.bn,
    deep?.controversySummary?.bn
  ].filter(Boolean) as string[];
  const enSecs = [
    detail?.personalityTraits?.en,
    detail?.mainWork?.en,
    detail?.challengesAndCriticisms?.en,
    detail?.legacy?.en,
    deep?.openingHook?.en,
    deep?.whyImportant?.en,
    deep?.lifeStory?.en,
    deep?.worldview?.en,
    deep?.societalImpact?.en,
    deep?.relevanceToday?.en,
    deep?.controversySummary?.en
  ].filter(Boolean) as string[];

  const dupBn = findDuplicateSentences(bnSecs, 35);
  const dupEn = findDuplicateSentences(enSecs, 45);
  if (dupBn.length > 0) extraWarnings.push(`dupSentBn:${dupBn.length}`);
  if (dupEn.length > 0) extraWarnings.push(`dupSentEn:${dupEn.length}`);

  const crits = ruleIssues.filter((i) => i.severity === 'critical');
  const warns = ruleIssues.filter((i) => i.severity === 'warning');
  const infos = ruleIssues.filter((i) => i.severity === 'info');

  criticalCount += crits.length;
  warningCount += warns.length + extraWarnings.length;
  infoCount += infos.length;

  const bnWords = [
    detail?.personalityTraits?.bn,
    detail?.mainWork?.bn,
    detail?.challengesAndCriticisms?.bn,
    detail?.legacy?.bn,
    ...(detail?.achievements?.bn || []),
    deep?.openingHook?.bn,
    deep?.whyImportant?.bn,
    deep?.lifeStory?.bn,
    deep?.worldview?.bn,
    deep?.societalImpact?.bn,
    deep?.relevanceToday?.bn,
    deep?.controversySummary?.bn,
    ...(deep?.signatureWorks?.bn || []),
    ...(deep?.coreIdeas?.bn || []),
    ...(deep?.lessonsLearned?.bn || []),
    ...(deep?.timeline || []).map((t: any) => t?.event?.bn)
  ]
    .filter(Boolean)
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  if (crits.length > 0 || warns.length > 0 || extraWarnings.length > 0) {
    const tag = crits.length > 0 ? '[ERROR]' : '[WARN] ';
    const msgs: string[] = [
      ...crits.map((i) => `CRIT:${i.id} (${i.message})`),
      ...warns.map((i) => `WARN:${i.id}${i.id === 'person_soft_hype_warning' ? ' (মহান)' : i.id === 'person_bn_word_count_short' ? ` (${bnWords}w)` : `: ${i.message}`}`),
      ...extraWarnings
    ];
    console.log(`${tag} ${ml.id.padEnd(26)} (bn:${String(bnWords).padStart(4)}w | enAvg:${avgEn.toFixed(1).padStart(4)}w) -> ${msgs.join(' | ')}`);
  } else {
    cleanCount++;
  }
}

console.log('\n=== SUMMARY ===');
console.log(`Total Personalities Audited : ${entries.length}`);
console.log(`Living / Non-Living Flags   : ${livingCount} living / ${deceasedCount} non-living (${entries.length - livingCount - deceasedCount} missing)`);
console.log(`Clean (no errors/warnings)  : ${cleanCount} / ${entries.length}`);
console.log(`Profiles w/ missing langs   : ${missingLangItems}`);
console.log(`Critical Errors             : ${criticalCount}`);
console.log(`Warnings                    : ${warningCount}`);
console.log(`Info Notes                  : ${infoCount}`);

if (criticalCount > 0) {
  process.exit(1);
}
