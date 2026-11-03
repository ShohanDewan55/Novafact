import type { Category } from '../../types';

import { generalKnowledgeCategory } from './general-knowledge';
import { worldNewsCategory } from './world-news';
import { politicsCategory } from './politics';
import { historyCategory } from './history';
import { geographyCategory } from './geography';
import { theUniverseCategory } from './the-universe';
import { planetEarthCategory } from './planet-earth';
import { scienceCategory } from './science';
import { technologyCategory } from './technology';
import { animalsCategory } from './animals';
import { plantsCategory } from './plants';
import { humanMindBodyCategory } from './human-mind-body';
import { artCultureCategory } from './art-culture';
import { mythologyLegendsCategory } from './mythology-legends';
import { philosophyCategory } from './philosophy';
import { religionCategory } from './religion';
import { languageLinguisticsCategory } from './language-linguistics';
import { sportsWorldCategory } from './sports-world';
import { rightsResponsibilitiesCategory } from './rights-responsibilities';
import { happyLifeCategory } from './happy-life';
import { smartLivingCategory } from './smart-living';
import { brainTeasersCategory } from './brain-teasers';
import { mathematicsCategory } from './mathematics';
import { unsolvedMysteriesCategory } from './unsolved-mysteries';

import { greatPersonalitiesCategory } from './great-personalities';
import { bookSummariesCategory } from './book-summaries';

export const CATEGORY_DATA: Category[] = [
  // Group 1: World & Knowledge
  generalKnowledgeCategory,
  worldNewsCategory,
  politicsCategory,
  historyCategory,
  geographyCategory,

  // Group 2: Science & Nature
  theUniverseCategory,
  planetEarthCategory,
  scienceCategory,
  technologyCategory,
  animalsCategory,
  plantsCategory,
  humanMindBodyCategory,

  // Group 3: Culture & Society
  artCultureCategory,
  mythologyLegendsCategory,
  philosophyCategory,
  religionCategory,
  languageLinguisticsCategory,
  sportsWorldCategory,
  rightsResponsibilitiesCategory,

  // Group 4: Life & Puzzles
  happyLifeCategory,
  smartLivingCategory,
  brainTeasersCategory,
  mathematicsCategory,
  unsolvedMysteriesCategory,
];
