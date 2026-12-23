import type { Language } from '../../types';
import { ATOMIC_HABITS_SUMMARY } from './atomicHabits';
import { GITANJALI_SUMMARY } from './gitanjali';
import { THE_ALCHEMIST_SUMMARY } from './theAlchemist';
import { SAPIENS_SUMMARY } from './sapiens';
import { THINK_AND_GROW_RICH_SUMMARY } from './thinkAndGrowRich';
import { PSYCHOLOGY_OF_MONEY_SUMMARY } from './psychologyOfMoney';
import { IKIGAI_SUMMARY } from './ikigai';
import { DEEP_WORK_SUMMARY } from './deepWork';
import { MANS_SEARCH_FOR_MEANING_SUMMARY } from './mansSearchForMeaning';
import { MEDITATIONS_SUMMARY } from './meditations';
import { SEVEN_HABITS_SUMMARY } from './sevenHabits';
import { THINKING_FAST_AND_SLOW_SUMMARY } from './thinkingFastAndSlow';
import { FACTFULNESS_SUMMARY } from './factfulness';
import { COSMOS_SUMMARY } from './cosmos';
import { THE_SELFISH_GENE_SUMMARY } from './theSelfishGene';
import { DEMON_HAUNTED_WORLD_SUMMARY } from './demonHauntedWorld';
import { THE_RIGHTEOUS_MIND_SUMMARY } from './theRighteousMind';
import { NINETEEN_EIGHTY_FOUR_SUMMARY } from './nineteenEightyFour';
import { WEALTH_OF_NATIONS_SUMMARY } from './wealthOfNations';
import { HOW_TO_WIN_FRIENDS_SUMMARY } from './howToWinFriends';
import { RICH_DAD_POOR_DAD_SUMMARY } from './richDadPoorDad';
import { POWER_OF_SUBCONSCIOUS_MIND_SUMMARY } from './powerOfSubconsciousMind';
import { RICHEST_MAN_IN_BABYLON_SUMMARY } from './richestManInBabylon';
import { BRIEF_HISTORY_OF_TIME_SUMMARY } from './briefHistoryOfTime';
import { POWER_OF_NOW_SUMMARY } from './powerOfNow';
import { POWER_OF_HABIT_SUMMARY } from './powerOfHabit';
import { MINDSET_SUMMARY } from './mindset';
import { INFLUENCE_SUMMARY } from './influence';
import { OUTLIERS_SUMMARY } from './outliers';
import { ANIMAL_FARM_SUMMARY } from './animalFarm';
import { ART_OF_WAR_SUMMARY } from './artOfWar';
import { HOMO_DEUS_SUMMARY } from './homoDeus';
import { THE_PROPHET_SUMMARY } from './theProphet';
import { EGO_IS_THE_ENEMY_SUMMARY } from './egoIsTheEnemy';
import { ZERO_TO_ONE_SUMMARY } from './zeroToOne';
import { THE_LEAN_STARTUP_SUMMARY } from './theLeanStartup';
import { SIDDHARTHA_SUMMARY } from './siddhartha';
import { GUNS_GERMS_AND_STEEL_SUMMARY } from './gunsGermsAndSteel';
import { FLOW_SUMMARY } from './flow';
import { PREDICTABLY_IRRATIONAL_SUMMARY } from './predictablyIrrational';
import { LETTERS_FROM_A_STOIC_SUMMARY } from './lettersFromAStoic';
import { DOPAMINE_NATION_SUMMARY } from './dopamineNation';
import { THE_BLACK_SWAN_SUMMARY } from './theBlackSwan';
import { RANGE_SUMMARY } from './range';
import { WINGS_OF_FIRE_SUMMARY } from './wingsOfFire';
import { PATHER_PANCHALI_SUMMARY } from './patherPanchali';

export {
  ATOMIC_HABITS_SUMMARY,
  GITANJALI_SUMMARY,
  THE_ALCHEMIST_SUMMARY,
  SAPIENS_SUMMARY,
  THINK_AND_GROW_RICH_SUMMARY,
  PSYCHOLOGY_OF_MONEY_SUMMARY,
  IKIGAI_SUMMARY,
  DEEP_WORK_SUMMARY,
  MANS_SEARCH_FOR_MEANING_SUMMARY,
  MEDITATIONS_SUMMARY,
  SEVEN_HABITS_SUMMARY,
  THINKING_FAST_AND_SLOW_SUMMARY,
  FACTFULNESS_SUMMARY,
  COSMOS_SUMMARY,
  THE_SELFISH_GENE_SUMMARY,
  DEMON_HAUNTED_WORLD_SUMMARY,
  THE_RIGHTEOUS_MIND_SUMMARY,
  NINETEEN_EIGHTY_FOUR_SUMMARY,
  WEALTH_OF_NATIONS_SUMMARY,
  HOW_TO_WIN_FRIENDS_SUMMARY,
  RICH_DAD_POOR_DAD_SUMMARY,
  POWER_OF_SUBCONSCIOUS_MIND_SUMMARY,
  RICHEST_MAN_IN_BABYLON_SUMMARY,
  BRIEF_HISTORY_OF_TIME_SUMMARY,
  POWER_OF_NOW_SUMMARY,
  POWER_OF_HABIT_SUMMARY,
  MINDSET_SUMMARY,
  INFLUENCE_SUMMARY,
  OUTLIERS_SUMMARY,
  ANIMAL_FARM_SUMMARY,
  ART_OF_WAR_SUMMARY,
  HOMO_DEUS_SUMMARY,
  THE_PROPHET_SUMMARY,
  EGO_IS_THE_ENEMY_SUMMARY,
  ZERO_TO_ONE_SUMMARY,
  THE_LEAN_STARTUP_SUMMARY,
  SIDDHARTHA_SUMMARY,
  GUNS_GERMS_AND_STEEL_SUMMARY,
  FLOW_SUMMARY,
  PREDICTABLY_IRRATIONAL_SUMMARY,
  LETTERS_FROM_A_STOIC_SUMMARY,
  DOPAMINE_NATION_SUMMARY,
  THE_BLACK_SWAN_SUMMARY,
  RANGE_SUMMARY,
  WINGS_OF_FIRE_SUMMARY,
  PATHER_PANCHALI_SUMMARY,
};

export const ALL_MODULAR_BOOK_SUMMARIES: Record<string, Record<Language, string>> = {
  'book-atomic-habits': ATOMIC_HABITS_SUMMARY,
  'book-gitanjali': GITANJALI_SUMMARY,
  'book-the-alchemist': THE_ALCHEMIST_SUMMARY,
  'book-sapiens': SAPIENS_SUMMARY,
  'book-think-and-grow-rich': THINK_AND_GROW_RICH_SUMMARY,
  'book-psychology-of-money': PSYCHOLOGY_OF_MONEY_SUMMARY,
  'book-ikigai': IKIGAI_SUMMARY,
  'book-deep-work': DEEP_WORK_SUMMARY,
  'book-mans-search-for-meaning': MANS_SEARCH_FOR_MEANING_SUMMARY,
  'book-meditations': MEDITATIONS_SUMMARY,
  'book-7-habits': SEVEN_HABITS_SUMMARY,
  'book-thinking-fast-and-slow': THINKING_FAST_AND_SLOW_SUMMARY,
  'book-factfulness': FACTFULNESS_SUMMARY,
  'book-cosmos': COSMOS_SUMMARY,
  'book-the-selfish-gene': THE_SELFISH_GENE_SUMMARY,
  'book-demon-haunted-world': DEMON_HAUNTED_WORLD_SUMMARY,
  'book-the-righteous-mind': THE_RIGHTEOUS_MIND_SUMMARY,
  'book-1984': NINETEEN_EIGHTY_FOUR_SUMMARY,
  'book-wealth-of-nations': WEALTH_OF_NATIONS_SUMMARY,
  'book-how-to-win-friends': HOW_TO_WIN_FRIENDS_SUMMARY,
  'book-rich-dad-poor-dad': RICH_DAD_POOR_DAD_SUMMARY,
  'book-power-of-subconscious-mind': POWER_OF_SUBCONSCIOUS_MIND_SUMMARY,
  'book-richest-man-in-babylon': RICHEST_MAN_IN_BABYLON_SUMMARY,
  'book-brief-history-of-time': BRIEF_HISTORY_OF_TIME_SUMMARY,
  'book-power-of-now': POWER_OF_NOW_SUMMARY,
  'book-power-of-habit': POWER_OF_HABIT_SUMMARY,
  'book-mindset': MINDSET_SUMMARY,
  'book-influence': INFLUENCE_SUMMARY,
  'book-outliers': OUTLIERS_SUMMARY,
  'book-animal-farm': ANIMAL_FARM_SUMMARY,
  'book-art-of-war': ART_OF_WAR_SUMMARY,
  'book-homo-deus': HOMO_DEUS_SUMMARY,
  'book-the-prophet': THE_PROPHET_SUMMARY,
  'book-ego-is-the-enemy': EGO_IS_THE_ENEMY_SUMMARY,
  'book-zero-to-one': ZERO_TO_ONE_SUMMARY,
  'book-the-lean-startup': THE_LEAN_STARTUP_SUMMARY,
  'book-siddhartha': SIDDHARTHA_SUMMARY,
  'book-guns-germs-and-steel': GUNS_GERMS_AND_STEEL_SUMMARY,
  'book-flow': FLOW_SUMMARY,
  'book-predictably-irrational': PREDICTABLY_IRRATIONAL_SUMMARY,
  'book-letters-from-a-stoic': LETTERS_FROM_A_STOIC_SUMMARY,
  'book-dopamine-nation': DOPAMINE_NATION_SUMMARY,
  'book-the-black-swan': THE_BLACK_SWAN_SUMMARY,
  'book-range': RANGE_SUMMARY,
  'book-wings-of-fire': WINGS_OF_FIRE_SUMMARY,
  'book-pather-panchali': PATHER_PANCHALI_SUMMARY,
};

