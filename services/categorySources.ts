import type { Source } from '../types';

export const CATEGORY_WEBSITE_SOURCES: Record<string, { title: string; uri: string }[]> = {
  science: [
    { title: 'Nature International Journal of Science', uri: 'https://www.nature.com' },
    { title: 'Science Magazine (AAAS)', uri: 'https://www.science.org' },
    { title: 'Scientific American', uri: 'https://www.scientificamerican.com' },
    { title: 'ScienceDaily Latest Research', uri: 'https://www.sciencedaily.com' },
    { title: 'Phys.org Science & Technology', uri: 'https://phys.org' },
    { title: 'Live Science Knowledge Portal', uri: 'https://www.livescience.com' },
    { title: 'BBC Science Focus Magazine', uri: 'https://www.sciencefocus.com' },
    { title: 'New Scientist', uri: 'https://www.newscientist.com' },
    { title: 'National Academy of Sciences', uri: 'https://www.nasonline.org' },
    { title: 'Wikipedia Science Archives', uri: 'https://en.wikipedia.org/wiki/Science' },
  ],
  space: [
    { title: 'NASA Official Portal', uri: 'https://www.nasa.gov' },
    { title: 'European Space Agency (ESA)', uri: 'https://www.esa.int' },
    { title: 'Space.com Astronomy & Flight', uri: 'https://www.space.com' },
    { title: 'Hubble Space Telescope (HubbleSite)', uri: 'https://hubblesite.org' },
    { title: 'James Webb Space Telescope (JWST)', uri: 'https://webbtelescope.org' },
    { title: 'Universe Today Space News', uri: 'https://www.universetoday.com' },
    { title: 'Sky & Telescope', uri: 'https://skyandtelescope.org' },
    { title: 'The Planetary Society', uri: 'https://www.planetary.org' },
    { title: 'Astronomy Magazine', uri: 'https://www.astronomy.com' },
    { title: 'Wikipedia Outer Space', uri: 'https://en.wikipedia.org/wiki/Outer_space' },
  ],
  history: [
    { title: 'Encyclopaedia Britannica History', uri: 'https://www.britannica.com' },
    { title: 'History Channel Official', uri: 'https://www.history.com' },
    { title: 'World History Encyclopedia', uri: 'https://www.worldhistory.org' },
    { title: 'National Geographic History', uri: 'https://www.nationalgeographic.com/history' },
    { title: 'Smithsonian Magazine History', uri: 'https://www.smithsonianmag.com/history' },
    { title: 'BBC History Archive', uri: 'https://www.bbc.co.uk/history' },
    { title: 'Ancient History Archive', uri: 'https://www.worldhistory.org' },
    { title: 'The British Museum', uri: 'https://www.britishmuseum.org' },
    { title: 'Internet History Sourcebooks', uri: 'https://sourcebooks.fordham.edu' },
    { title: 'Wikipedia World History', uri: 'https://en.wikipedia.org/wiki/World_history' },
  ],
  technology: [
    { title: 'MIT Technology Review', uri: 'https://www.technologyreview.com' },
    { title: 'IEEE Spectrum', uri: 'https://spectrum.ieee.org' },
    { title: 'Wired Magazine Tech', uri: 'https://www.wired.com' },
    { title: 'TechCrunch', uri: 'https://techcrunch.com' },
    { title: 'Ars Technica', uri: 'https://arstechnica.com' },
    { title: 'The Verge Tech & Science', uri: 'https://www.theverge.com' },
    { title: 'Computer History Museum', uri: 'https://computerhistory.org' },
    { title: 'ACM Digital Library', uri: 'https://dl.acm.org' },
    { title: 'CNET Technology Insights', uri: 'https://www.cnet.com' },
    { title: 'Wikipedia Technology Portal', uri: 'https://en.wikipedia.org/wiki/Technology' },
  ],
  animals: [
    { title: 'National Geographic Wildlife & Animals', uri: 'https://www.nationalgeographic.com/animals' },
    { title: 'World Wildlife Fund (WWF)', uri: 'https://www.worldwildlife.org' },
    { title: 'Smithsonian’s National Zoo', uri: 'https://nationalzoo.si.edu' },
    { title: 'Animal Diversity Web (ADW)', uri: 'https://animaldiversity.org' },
    { title: 'BBC Earth Wildlife', uri: 'https://www.bbcearth.com' },
    { title: 'San Diego Zoo Wildlife Alliance', uri: 'https://animals.sandiegozoo.org' },
    { title: 'IUCN Red List of Threatened Species', uri: 'https://www.iucnredlist.org' },
    { title: 'National Audubon Society', uri: 'https://www.audubon.org' },
    { title: 'The Jane Goodall Institute', uri: 'https://janegoodall.org' },
    { title: 'Wikipedia Zoology Archive', uri: 'https://en.wikipedia.org/wiki/Zoology' },
  ],
  human_body: [
    { title: 'World Health Organization (WHO)', uri: 'https://www.who.int' },
    { title: 'National Institutes of Health (NIH)', uri: 'https://www.nih.gov' },
    { title: 'Mayo Clinic Health Information', uri: 'https://www.mayoclinic.org' },
    { title: 'MedlinePlus Medical Encyclopedia', uri: 'https://medlineplus.gov' },
    { title: 'Harvard Health Publishing', uri: 'https://www.health.harvard.edu' },
    { title: 'Cleveland Clinic Health Library', uri: 'https://my.clevelandclinic.org' },
    { title: 'The Lancet Medical Journal', uri: 'https://www.thelancet.com' },
    { title: 'Centers for Disease Control and Prevention', uri: 'https://www.cdc.gov' },
    { title: 'WebMD Health Database', uri: 'https://www.webmd.com' },
    { title: 'Wikipedia Human Anatomy', uri: 'https://en.wikipedia.org/wiki/Human_body' },
  ],
  geography: [
    { title: 'National Geographic Education Encyclopedia', uri: 'https://education.nationalgeographic.org' },
    { title: 'CIA World Factbook', uri: 'https://www.cia.gov/the-world-factbook' },
    { title: 'Encyclopaedia Britannica Geography', uri: 'https://www.britannica.com/browse/Geography-Travel' },
    { title: 'U.S. Geological Survey (USGS)', uri: 'https://www.usgs.gov' },
    { title: 'World Bank Open Data', uri: 'https://data.worldbank.org' },
    { title: 'Royal Geographical Society', uri: 'https://www.rgs.org' },
    { title: 'UNESCO World Heritage Centre', uri: 'https://whc.unesco.org' },
    { title: 'Nations Online Project', uri: 'https://www.nationsonline.org' },
    { title: 'Maps of World', uri: 'https://www.mapsofworld.com' },
    { title: 'Wikipedia Geography Archive', uri: 'https://en.wikipedia.org/wiki/Geography' },
  ],
  food: [
    { title: 'USDA Nutrition.gov', uri: 'https://www.nutrition.gov' },
    { title: 'Harvard T.H. Chan Nutrition Source', uri: 'https://www.hsph.harvard.edu/nutritionsource' },
    { title: 'Food and Agriculture Organization (FAO)', uri: 'https://www.fao.org' },
    { title: 'Academy of Nutrition and Dietetics', uri: 'https://www.eatright.org' },
    { title: 'Serious Eats Food Science', uri: 'https://www.seriouseats.com' },
    { title: 'Healthline Nutrition Science', uri: 'https://www.healthline.com/nutrition' },
    { title: 'World Food Programme', uri: 'https://www.wfp.org' },
    { title: 'Wikipedia Food Science', uri: 'https://en.wikipedia.org/wiki/Food_science' },
  ],
  psychology: [
    { title: 'American Psychological Association (APA)', uri: 'https://www.apa.org' },
    { title: 'Psychology Today', uri: 'https://www.psychologytoday.com' },
    { title: 'Verywell Mind', uri: 'https://www.verywellmind.com' },
    { title: 'Simply Psychology', uri: 'https://www.simplypsychology.org' },
    { title: 'British Psychological Society', uri: 'https://www.bps.org.uk' },
    { title: 'Association for Psychological Science', uri: 'https://www.psychologicalscience.org' },
    { title: 'Wikipedia Psychology', uri: 'https://en.wikipedia.org/wiki/Psychology' },
  ],
  ocean: [
    { title: 'NOAA National Ocean Service', uri: 'https://oceanservice.noaa.gov' },
    { title: 'Smithsonian Ocean Portal', uri: 'https://ocean.si.edu' },
    { title: 'Woods Hole Oceanographic Institution', uri: 'https://www.whoi.edu' },
    { title: 'Monterey Bay Aquarium Research (MBARI)', uri: 'https://www.mbari.org' },
    { title: 'Scripps Institution of Oceanography', uri: 'https://scripps.ucsd.edu' },
    { title: 'MarineBio Conservation Society', uri: 'https://www.marinebio.org' },
    { title: 'National Geographic Oceans', uri: 'https://www.nationalgeographic.com/environment/oceans' },
    { title: 'Wikipedia Oceanography', uri: 'https://en.wikipedia.org/wiki/Oceanography' },
  ],
  general: [
    { title: 'Encyclopaedia Britannica Official', uri: 'https://www.britannica.com' },
    { title: 'National Geographic Global', uri: 'https://www.nationalgeographic.com' },
    { title: 'Scientific American Knowledge', uri: 'https://www.scientificamerican.com' },
    { title: 'Live Science Verified Facts', uri: 'https://www.livescience.com' },
    { title: 'BBC Future Science & Facts', uri: 'https://www.bbc.com/future' },
    { title: 'Smithsonian Magazine', uri: 'https://www.smithsonianmag.com' },
    { title: 'HowStuffWorks Factual Archives', uri: 'https://www.howstuffworks.com' },
    { title: 'World History Encyclopedia', uri: 'https://www.worldhistory.org' },
    { title: 'Nature Science Journal', uri: 'https://www.nature.com' },
    { title: 'Wikipedia Verified Knowledge Base', uri: 'https://en.wikipedia.org' },
  ]
};

export const getCategorySourceKey = (category: string): string => {
  const c = (category || '').toLowerCase();
  if (c.includes('sci') || c.includes('বিজ্ঞান')) return 'science';
  if (c.includes('space') || c.includes('মহাকাশ') || c.includes('নক্ষত্র')) return 'space';
  if (c.includes('hist') || c.includes('ইতিহাস') || c.includes('অতীত')) return 'history';
  if (c.includes('tech') || c.includes('প্রযুক্তি') || c.includes('কম্পিউটার')) return 'technology';
  if (c.includes('anim') || c.includes('প্রাণী') || c.includes('nature') || c.includes('প্রকৃতি') || c.includes('পাখি')) return 'animals';
  if (c.includes('body') || c.includes('health') || c.includes('দেহ') || c.includes('স্বাস্থ্য') || c.includes('চিকিৎসা')) return 'human_body';
  if (c.includes('geog') || c.includes('ভূগোল') || c.includes('দেশ') || c.includes('ম্যাপ')) return 'geography';
  if (c.includes('food') || c.includes('খাদ্য') || c.includes('পুষ্টি')) return 'food';
  if (c.includes('psych') || c.includes('মনোবিজ্ঞান') || c.includes('মন')) return 'psychology';
  if (c.includes('ocean') || c.includes('sea') || c.includes('সমুদ্র') || c.includes('জলজ')) return 'ocean';
  return 'general';
};

export const getCategorySources = (category: string, count: number, startIndex: number = 0): Source[] => {
  const key = getCategorySourceKey(category);
  const pool = CATEGORY_WEBSITE_SOURCES[key] || CATEGORY_WEBSITE_SOURCES.general;
  const result: Source[] = [];

  for (let i = 0; i < count; i++) {
    const factNumber = startIndex + i + 1;
    const item = pool[(startIndex + i) % pool.length];
    result.push({
      title: item.title,
      uri: item.uri,
      factNumber,
    });
  }

  return result;
};

export const toBnNumber = (num: number | string): string => {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num).replace(/\d/g, (d) => bnDigits[Number(d)]);
};

export const getDomain = (url: string): string => {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, '');
  } catch (_) {
    return url;
  }
};
