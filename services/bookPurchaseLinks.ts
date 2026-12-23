import type { Fact, Language } from '../types';

export interface BookPurchaseConfig {
  defaultUrl: string;
  localizedUrls?: Partial<Record<Language, string>>;
  storeName?: string;
}

/**
 * Configured promotional/affiliate purchase links for all supported books in NovaFact.
 */
export const BOOK_AFFILIATE_LINKS: Record<string, BookPurchaseConfig> = {
  'book-atomic-habits': {
    defaultUrl: 'https://www.amazon.com/dp/0735211299?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/182570/atomic-habits',
      hi: 'https://www.amazon.in/dp/1847941834?tag=novafact-20',
      es: 'https://www.amazon.es/dp/8418118032?tag=novafact-20',
      de: 'https://www.amazon.de/dp/3442178589?tag=novafact-20',
      fr: 'https://www.amazon.fr/dp/2501142478?tag=novafact-20',
      ja: 'https://www.amazon.co.jp/dp/486663092X?tag=novafact-20',
    },
    storeName: 'Amazon / Bookshop',
  },
  'book-the-alchemist': {
    defaultUrl: 'https://www.amazon.com/dp/0062315005?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/15456/the-alchemist',
      hi: 'https://www.amazon.in/dp/8172234988?tag=novafact-20',
      es: 'https://www.amazon.es/dp/8408130456?tag=novafact-20',
      fr: 'https://www.amazon.fr/dp/2290004443?tag=novafact-20',
      de: 'https://www.amazon.de/dp/3257237270?tag=novafact-20',
      pt: 'https://www.amazon.com.br/dp/8543105295?tag=novafact-20',
    },
    storeName: 'Amazon / HarperOne',
  },
  'book-sapiens': {
    defaultUrl: 'https://www.amazon.com/dp/0062316095?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/178940/sapiens-a-brief-history-of-humankind',
      hi: 'https://www.amazon.in/dp/9387471184?tag=novafact-20',
      es: 'https://www.amazon.es/dp/8499926227?tag=novafact-20',
      de: 'https://www.amazon.de/dp/3570552691?tag=novafact-20',
      fr: 'https://www.amazon.fr/dp/2226257018?tag=novafact-20',
      ja: 'https://www.amazon.co.jp/dp/4309226715?tag=novafact-20',
    },
    storeName: 'Amazon / Harper',
  },
  'book-psychology-of-money': {
    defaultUrl: 'https://www.amazon.com/dp/0857197681?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/217983/the-psychology-of-money',
      hi: 'https://www.amazon.in/dp/9390166268?tag=novafact-20',
      es: 'https://www.amazon.es/dp/8423432777?tag=novafact-20',
      fr: 'https://www.amazon.fr/dp/2379352467?tag=novafact-20',
      de: 'https://www.amazon.de/dp/3959724558?tag=novafact-20',
      ja: 'https://www.amazon.co.jp/dp/4478111956?tag=novafact-20',
    },
    storeName: 'Amazon / Harriman House',
  },
  'book-think-and-grow-rich': {
    defaultUrl: 'https://www.amazon.com/dp/1585424331?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/17586/think-and-grow-rich',
      hi: 'https://www.amazon.in/dp/818322095X?tag=novafact-20',
      es: 'https://www.amazon.es/dp/8497778506?tag=novafact-20',
      de: 'https://www.amazon.de/dp/389879133X?tag=novafact-20',
      fr: 'https://www.amazon.fr/dp/2290035047?tag=novafact-20',
      ja: 'https://www.amazon.co.jp/dp/4837956041?tag=novafact-20',
    },
    storeName: 'Amazon / TarcherPerigee',
  },
  'book-ikigai': {
    defaultUrl: 'https://www.amazon.com/dp/0143130722?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/186591/ikigai-the-japanese-secret-to-a-long-and-happy-life',
      hi: 'https://www.amazon.in/dp/178633089X?tag=novafact-20',
      es: 'https://www.amazon.es/dp/847953922X?tag=novafact-20',
      de: 'https://www.amazon.de/dp/3548377457?tag=novafact-20',
      fr: 'https://www.amazon.fr/dp/2266290074?tag=novafact-20',
      ja: 'https://www.amazon.co.jp/dp/4776209520?tag=novafact-20',
    },
    storeName: 'Amazon / Penguin Life',
  },
  'book-deep-work': {
    defaultUrl: 'https://www.amazon.com/dp/1455586692?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/186641/deep-work',
      hi: 'https://www.amazon.in/dp/0349411905?tag=novafact-20',
      es: 'https://www.amazon.es/dp/8417030808?tag=novafact-20',
      de: 'https://www.amazon.de/dp/3868816568?tag=novafact-20',
      fr: 'https://www.amazon.fr/dp/2226438969?tag=novafact-20',
      ja: 'https://www.amazon.co.jp/dp/4478100520?tag=novafact-20',
    },
    storeName: 'Amazon / Grand Central',
  },
  'book-gitanjali': {
    defaultUrl: 'https://www.amazon.com/dp/1515286462?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/125/gitanjali',
      hi: 'https://www.amazon.in/dp/9350334800?tag=novafact-20',
      es: 'https://www.amazon.es/dp/8490325999?tag=novafact-20',
      de: 'https://www.amazon.de/dp/3956521508?tag=novafact-20',
      fr: 'https://www.amazon.fr/dp/207038166X?tag=novafact-20',
    },
    storeName: 'Amazon / Rokomari',
  },
  'book-mans-search-for-meaning': {
    defaultUrl: 'https://www.amazon.com/dp/0807014273?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/156603/mans-search-for-meaning',
      hi: 'https://www.amazon.in/dp/1846041244?tag=novafact-20',
      es: 'https://www.amazon.es/dp/8425432022?tag=novafact-20',
      de: 'https://www.amazon.de/dp/3466368596?tag=novafact-20',
      fr: 'https://www.amazon.fr/dp/2290071579?tag=novafact-20',
      ja: 'https://www.amazon.co.jp/dp/4622039702?tag=novafact-20',
    },
    storeName: 'Amazon / Beacon Press',
  },
  'book-meditations': {
    defaultUrl: 'https://www.amazon.com/dp/0812968255?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/205817/meditations',
      hi: 'https://www.amazon.in/dp/0140449337?tag=novafact-20',
      es: 'https://www.amazon.es/dp/8424938690?tag=novafact-20',
      de: 'https://www.amazon.de/dp/3150012414?tag=novafact-20',
      fr: 'https://www.amazon.fr/dp/2080700162?tag=novafact-20',
      ja: 'https://www.amazon.co.jp/dp/4003361016?tag=novafact-20',
    },
    storeName: 'Amazon / Modern Library',
  },
  'book-7-habits': {
    defaultUrl: 'https://www.amazon.com/dp/1982137274?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/53027/the-7-habits-of-highly-effective-people',
      hi: 'https://www.amazon.in/dp/1471195201?tag=novafact-20',
      es: 'https://www.amazon.es/dp/8408143980?tag=novafact-20',
      de: 'https://www.amazon.de/dp/3897495732?tag=novafact-20',
      fr: 'https://www.amazon.fr/dp/2290329932?tag=novafact-20',
      ja: 'https://www.amazon.co.jp/dp/4863940246?tag=novafact-20',
    },
    storeName: 'Amazon / Simon & Schuster',
  },
  'book-thinking-fast-and-slow': {
    defaultUrl: 'https://www.amazon.com/dp/0374533555?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/111457/thinking-fast-and-slow',
      hi: 'https://www.amazon.in/dp/0141033576?tag=novafact-20',
    },
    storeName: 'Amazon / Farrar, Straus and Giroux',
  },
  'book-factfulness': {
    defaultUrl: 'https://www.amazon.com/dp/1250123828?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/179112/factfulness',
      hi: 'https://www.amazon.in/dp/147363749X?tag=novafact-20',
    },
    storeName: 'Amazon / Flatiron Books',
  },
  'book-cosmos': {
    defaultUrl: 'https://www.amazon.com/dp/0345539435?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/155175/cosmos',
      hi: 'https://www.amazon.in/dp/0345539435?tag=novafact-20',
    },
    storeName: 'Amazon / Ballantine Books',
  },
  'book-the-selfish-gene': {
    defaultUrl: 'https://www.amazon.com/dp/0198788606?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/128725/the-selfish-gene',
      hi: 'https://www.amazon.in/dp/0198788606?tag=novafact-20',
    },
    storeName: 'Amazon / Oxford University Press',
  },
  'book-demon-haunted-world': {
    defaultUrl: 'https://www.amazon.com/dp/0345409469?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/205412/the-demon-haunted-world',
      hi: 'https://www.amazon.in/dp/0345409469?tag=novafact-20',
    },
    storeName: 'Amazon / Ballantine Books',
  },
  'book-the-righteous-mind': {
    defaultUrl: 'https://www.amazon.com/dp/0307455777?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/214310/the-righteous-mind',
      hi: 'https://www.amazon.in/dp/0141039167?tag=novafact-20',
    },
    storeName: 'Amazon / Vintage Books',
  },
  'book-1984': {
    defaultUrl: 'https://www.amazon.com/dp/0451524934?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/112945/1984',
      hi: 'https://www.amazon.in/dp/8129115824?tag=novafact-20',
    },
    storeName: 'Amazon / Signet Classics',
  },
  'book-wealth-of-nations': {
    defaultUrl: 'https://www.amazon.com/dp/0553585975?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/154230/the-wealth-of-nations',
      hi: 'https://www.amazon.in/dp/8175994169?tag=novafact-20',
    },
    storeName: 'Amazon / Bantam Classics',
  },
  'book-how-to-win-friends': {
    defaultUrl: 'https://www.amazon.com/dp/0671027034?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/14585/how-to-win-friends-and-influence-people',
      hi: 'https://www.amazon.in/dp/8183227899?tag=novafact-20',
    },
    storeName: 'Amazon / Simon & Schuster',
  },
  'book-rich-dad-poor-dad': {
    defaultUrl: 'https://www.amazon.com/dp/1612681131?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/13123/rich-dad-poor-dad',
      hi: 'https://www.amazon.in/dp/1612680194?tag=novafact-20',
    },
    storeName: 'Amazon / Plata Publishing',
  },
  'book-power-of-subconscious-mind': {
    defaultUrl: 'https://www.amazon.com/dp/0735204314?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/15219/the-power-of-your-subconscious-mind',
      hi: 'https://www.amazon.in/dp/8172345666?tag=novafact-20',
    },
    storeName: 'Amazon / Bantam',
  },
  'book-richest-man-in-babylon': {
    defaultUrl: 'https://www.amazon.com/dp/0451205367?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/110444/the-richest-man-in-babylon',
      hi: 'https://www.amazon.in/dp/9388144317?tag=novafact-20',
    },
    storeName: 'Amazon / Signet',
  },
  'book-brief-history-of-time': {
    defaultUrl: 'https://www.amazon.com/dp/0553380168?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/14608/a-brief-history-of-time',
      hi: 'https://www.amazon.in/dp/0553175211?tag=novafact-20',
    },
    storeName: 'Amazon / Bantam',
  },
  'book-power-of-now': {
    defaultUrl: 'https://www.amazon.com/dp/1577314808?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/book/156859/the-power-of-now',
      hi: 'https://www.amazon.in/dp/8183221831?tag=novafact-20',
    },
    storeName: 'Amazon / New World Library',
  },
  'book-power-of-habit': {
    defaultUrl: 'https://www.amazon.com/dp/081298160X?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=the+power+of+habit',
      hi: 'https://www.amazon.in/s?k=the+power+of+habit+charles+duhigg&tag=novafact-20',
    },
    storeName: 'Amazon / Random House',
  },
  'book-mindset': {
    defaultUrl: 'https://www.amazon.com/dp/0345472322?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=mindset+carol+dweck',
      hi: 'https://www.amazon.in/s?k=mindset+carol+dweck&tag=novafact-20',
    },
    storeName: 'Amazon / Ballantine Books',
  },
  'book-influence': {
    defaultUrl: 'https://www.amazon.com/dp/006124189X?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=influence+robert+cialdini',
      hi: 'https://www.amazon.in/s?k=influence+robert+cialdini&tag=novafact-20',
    },
    storeName: 'Amazon / Harper Business',
  },
  'book-outliers': {
    defaultUrl: 'https://www.amazon.com/dp/0316017930?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=outliers+malcolm+gladwell',
      hi: 'https://www.amazon.in/s?k=outliers+malcolm+gladwell&tag=novafact-20',
    },
    storeName: 'Amazon / Little, Brown',
  },
  'book-animal-farm': {
    defaultUrl: 'https://www.amazon.com/dp/0451526341?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=animal+farm+george+orwell',
      hi: 'https://www.amazon.in/s?k=animal+farm+george+orwell&tag=novafact-20',
    },
    storeName: 'Amazon / Signet Classics',
  },
  'book-art-of-war': {
    defaultUrl: 'https://www.amazon.com/dp/1590302257?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=the+art+of+war+sun+tzu',
      hi: 'https://www.amazon.in/s?k=the+art+of+war+sun+tzu&tag=novafact-20',
    },
    storeName: 'Amazon / Shambhala',
  },
  'book-homo-deus': {
    defaultUrl: 'https://www.amazon.com/dp/0062464310?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=homo+deus+yuval+noah+harari',
      hi: 'https://www.amazon.in/s?k=homo+deus+yuval+noah+harari&tag=novafact-20',
    },
    storeName: 'Amazon / Harper',
  },
  'book-the-prophet': {
    defaultUrl: 'https://www.amazon.com/dp/0394404289?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=the+prophet+kahlil+gibran',
      hi: 'https://www.amazon.in/s?k=the+prophet+kahlil+gibran&tag=novafact-20',
    },
    storeName: 'Amazon / Knopf',
  },
  'book-ego-is-the-enemy': {
    defaultUrl: 'https://www.amazon.com/dp/1591847818?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=ego+is+the+enemy+ryan+holiday',
      hi: 'https://www.amazon.in/s?k=ego+is+the+enemy+ryan+holiday&tag=novafact-20',
    },
    storeName: 'Amazon / Portfolio',
  },
  'book-zero-to-one': {
    defaultUrl: 'https://www.amazon.com/dp/0804139296?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=zero+to+one+peter+thiel',
      hi: 'https://www.amazon.in/s?k=zero+to+one+peter+thiel&tag=novafact-20',
    },
    storeName: 'Amazon / Crown Business',
  },
  'book-the-lean-startup': {
    defaultUrl: 'https://www.amazon.com/dp/0307887898?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=the+lean+startup+eric+ries',
      hi: 'https://www.amazon.in/s?k=the+lean+startup+eric+ries&tag=novafact-20',
    },
    storeName: 'Amazon / Crown Business',
  },
  'book-siddhartha': {
    defaultUrl: 'https://www.amazon.com/dp/0553208845?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=siddhartha+hermann+hesse',
      hi: 'https://www.amazon.in/s?k=siddhartha+hermann+hesse&tag=novafact-20',
    },
    storeName: 'Amazon / Bantam Classics',
  },
  'book-guns-germs-and-steel': {
    defaultUrl: 'https://www.amazon.com/dp/0393354326?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=guns+germs+and+steel+jared+diamond',
      hi: 'https://www.amazon.in/s?k=guns+germs+and+steel+jared+diamond&tag=novafact-20',
    },
    storeName: 'Amazon / W. W. Norton',
  },
  'book-flow': {
    defaultUrl: 'https://www.amazon.com/dp/0061339202?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=flow+mihaly+csikszentmihalyi',
      hi: 'https://www.amazon.in/s?k=flow+mihaly+csikszentmihalyi&tag=novafact-20',
    },
    storeName: 'Amazon / Harper Perennial',
  },
  'book-predictably-irrational': {
    defaultUrl: 'https://www.amazon.com/dp/0061353248?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=predictably+irrational+dan+ariely',
      hi: 'https://www.amazon.in/s?k=predictably+irrational+dan+ariely&tag=novafact-20',
    },
    storeName: 'Amazon / HarperCollins',
  },
  'book-letters-from-a-stoic': {
    defaultUrl: 'https://www.amazon.com/dp/0140442103?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=letters+from+a+stoic+seneca',
      hi: 'https://www.amazon.in/s?k=letters+from+a+stoic+seneca&tag=novafact-20',
    },
    storeName: 'Amazon / Penguin Classics',
  },
  'book-dopamine-nation': {
    defaultUrl: 'https://www.amazon.com/dp/152474672X?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=dopamine+nation+anna+lembke',
      hi: 'https://www.amazon.in/s?k=dopamine+nation+anna+lembke&tag=novafact-20',
    },
    storeName: 'Amazon / Dutton',
  },
  'book-the-black-swan': {
    defaultUrl: 'https://www.amazon.com/dp/081297381X?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=the+black+swan+nassim+nicholas+taleb',
      hi: 'https://www.amazon.in/s?k=the+black+swan+nassim+nicholas+taleb&tag=novafact-20',
    },
    storeName: 'Amazon / Random House',
  },
  'book-range': {
    defaultUrl: 'https://www.amazon.com/dp/0735214506?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=range+david+epstein',
      hi: 'https://www.amazon.in/s?k=range+david+epstein&tag=novafact-20',
    },
    storeName: 'Amazon / Riverhead Books',
  },
  'book-wings-of-fire': {
    defaultUrl: 'https://www.amazon.com/dp/8173711461?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=wings+of+fire+apj+abdul+kalam',
      hi: 'https://www.amazon.in/s?k=wings+of+fire+apj+abdul+kalam&tag=novafact-20',
    },
    storeName: 'Amazon / Universities Press',
  },
  'book-pather-panchali': {
    defaultUrl: 'https://www.amazon.com/dp/025320545X?tag=novafact-20',
    localizedUrls: {
      bn: 'https://www.rokomari.com/search?term=pather+panchali+bibhutibhushan+bandyopadhyay',
      hi: 'https://www.amazon.in/s?k=pather+panchali+bibhutibhushan+bandyopadhyay&tag=novafact-20',
    },
    storeName: 'Amazon / Ranjan Prakashalaya',
  },
};

export interface BookRecommendationText {
  badge: string;
  title: string;
  description: string;
  buyButton: string;
  disclosure: string;
  originalWorkNotice: string;
}

export const BOOK_RECOMMENDATION_I18N: Record<Language, BookRecommendationText> = {
  en: {
    badge: 'Recommended Reading',
    title: 'Enjoyed this summary? Read the complete book.',
    description: 'This summary provides a concise overview of the core ideas. To fully appreciate the author\'s stories, research, and nuance, we warmly encourage reading the full book.',
    buyButton: 'Buy the Book',
    disclosure: 'Affiliate Disclosure: NovaFact may earn a small commission from qualifying purchases through this link at no additional cost to you. This does not influence our editorial recommendations.',
    originalWorkNotice: 'Full Edition • Paperback & Hardcover Available',
  },
  bn: {
    badge: 'বইটি পড়ার সুপারিশ',
    title: 'সারসংক্ষেপটি ভালো লেগেছে? সম্পূর্ণ বইটি পড়ুন।',
    description: 'এই সারসংক্ষেপটি বইটির মূল চিন্তাভাবনার একটি স্পষ্ট রূপরেখা দেয়। লেখকের পুরো গল্প, গবেষণা ও অনন্য গভীরতা উপভোগ করতে মূল বইটি সংগ্রহ করার পরামর্শ দিচ্ছি।',
    buyButton: 'বইটি কিনুন',
    disclosure: 'অ্যাফিলিয়েট তথ্য: এই লিংকের মাধ্যমে বইটি কিনলে নোভাফ্যাক্ট একটি ক্ষুদ্র কমিশন পেতে পারে, যা আমাদের অ্যাপ পরিচালনায় সহায়তা করে। এতে আপনার কোনো বাড়তি খরচ হবে না এবং এটি আমাদের সুপারিশকে পক্ষপাতদুষ্ট করে না।',
    originalWorkNotice: 'মূল সংস্করণ • পেপারব্যাক ও হার্ডকভার কপি সহজলভ্য',
  },
  hi: {
    badge: 'पूरी किताब पढ़ने की सिफारिश',
    title: 'क्या सारांश पसंद आया? पूरी किताब पढ़ें।',
    description: 'यह सारांश पुस्तक के मूल विचारों की एक संक्षिप्त रूपरेखा प्रदान करता है। लेखक के शोध, प्रेरक कहानियों और गहन ज्ञान का पूरा आनंद लेने के लिए पूरी पुस्तक पढ़ने की सलाह दी जाती है।',
    buyButton: 'किताब खरीदें',
    disclosure: 'एफिलिएट प्रकटीकरण: इस लिंक से किताब खरीदने पर नोवाफैक्ट को बिना किसी अतिरिक्त लागत के एक छोटा कमीशन मिल सकता है। इससे हमारी निष्पक्षता पर कोई असर नहीं पड़ता।',
    originalWorkNotice: 'मूल संस्करण • पेपरबैक और हार्डकवर उपलब्ध',
  },
  es: {
    badge: 'Lectura recomendada',
    title: '¿Te ha gustado el resumen? Lee el libro completo.',
    description: 'Este resumen condensa las ideas fundamentales. Para sumergirte en los relatos, las investigaciones y los detalles del autor, te animamos a leer la obra completa.',
    buyButton: 'Comprar el libro',
    disclosure: 'Aviso de afiliados: NovaFact puede recibir una pequeña comisión por compras realizadas a través de este enlace, sin ningún coste adicional para ti. Esto no influye en la imparcialidad de nuestras recomendaciones.',
    originalWorkNotice: 'Edición completa • Tapa blanda y dura disponible',
  },
  ru: {
    badge: 'Рекомендуем прочесть',
    title: 'Понравилось краткое содержание? Прочтите книгу целиком.',
    description: 'Этот обзор передает главные идеи произведения. Чтобы полностью прочувствовать авторский слог, примеры и глубокие исследования, рекомендуем приобрести полную версию книги.',
    buyButton: 'Купить книгу',
    disclosure: 'Партнерское уведомление: NovaFact может получать небольшую комиссию за покупки по этой ссылке без дополнительных расходов для вас. Это не влияет на объективность рекомендаций.',
    originalWorkNotice: 'Полное издание • В мягком и твердом переплете',
  },
  zh: {
    badge: '推荐阅读原著',
    title: '喜欢这篇精读吗？阅读完整原著体验更深。',
    description: '本精简导读梳理了全书的核心要义。如想深入品读作者生动的案例、细致的研究与丰富的情感，我们诚挚推荐您阅读完整原版书籍。',
    buyButton: '购买正版书籍',
    disclosure: '推广合作声明：通过此链接购买书籍，NovaFact 可能会获得微薄佣金，您无需承担任何额外支出。这绝不会影响我们的客观推荐，我们仅分享值得信赖的好书。',
    originalWorkNotice: '完整正版 • 平装与精装均有售',
  },
  ar: {
    badge: 'قراءة موصى بها',
    title: 'هل أعجبك هذا الملخص؟ اقرأ الكتاب كاملاً.',
    description: 'يقدم هذا الملخص فكرة شاملة وموجزة عن المبادئ الأساسية. ولمعايشة أسلوب المؤلف وقصصه الكاملة وأبحاثه الثرية، نشجعك على اقتناء الكتاب كاملاً.',
    buyButton: 'شراء الكتاب',
    disclosure: 'إفصاح الشراكة: قد تتلقى نوفافاكت عمولة صغيرة عند الشراء من خلال هذا الرابط دون أي تكلفة إضافية عليك. هذا لا يؤثر إطلاقاً على موضوعية ونزاهة ترشيحاتنا.',
    originalWorkNotice: 'الطبعة الكاملة • متوفر بغلاف ورقي ومقوى',
  },
  fr: {
    badge: 'Lecture recommandée',
    title: 'Ce résumé vous a plu ? Lisez l\'ouvrage complet.',
    description: 'Cette synthèse présente les concepts essentiels. Pour apprécier la richesse des anecdotes de l\'auteur et la finesse de son analyse, nous vous invitons à découvrir le livre intégral.',
    buyButton: 'Acheter le livre',
    disclosure: 'Transparence affiliation : NovaFact peut percevoir une modeste commission sur les achats éligibles via ce lien, sans aucun surcoût pour vous. Nos recommandations restent totalement indépendantes.',
    originalWorkNotice: 'Édition intégrale • Disponible en relié et broché',
  },
  pt: {
    badge: 'Leitura recomendada',
    title: 'Gostou deste resumo? Leia a obra completa.',
    description: 'Este resumo sintetiza os pontos centrais. Para vivenciar toda a riqueza dos relatos, pesquisas e reflexões do autor, sugerimos a leitura da obra original na íntegra.',
    buyButton: 'Comprar o livro',
    disclosure: 'Aviso de afiliados: O NovaFact pode receber uma pequena comissão por compras qualificadas através deste link, sem nenhum custo extra para você. Isso não interfere em nossas recomendações.',
    originalWorkNotice: 'Edição completa • Capa comum e dura disponível',
  },
  de: {
    badge: 'Leseempfehlung',
    title: 'Hat dir die Zusammenfassung gefallen? Lies das ganze Buch.',
    description: 'Dieser Überblick bündelt die wichtigsten Kernaussagen. Um die lebendigen Geschichten und tiefgehenden Einblicke des Autors ganz auszukosten, legen wir dir das vollständige Buch ans Herz.',
    buyButton: 'Buch kaufen',
    disclosure: 'Transparenzhinweis: NovaFact erhält möglicherweise eine kleine Vergütung bei qualifizierten Verkäufen über diesen Link – für dich entstehen keinerlei Mehrkosten. Unsere Empfehlungen bleiben unvoreingenommen.',
    originalWorkNotice: 'Vollständige Ausgabe • Taschenbuch & Hardcover',
  },
  ja: {
    badge: 'おすすめの原著',
    title: '要約はお楽しみいただけましたか？ ぜひ原著もお読みください。',
    description: 'この要約は本の骨子を簡潔にまとめたものです。著者の細やかな考察や心に残るエピソードを存分に味わうためにも、ぜひ書籍を一冊手に取ってみることをおすすめします。',
    buyButton: '書籍を購入する',
    disclosure: 'アフィリエイト開示：本リンク経由でご購入いただいた場合、NovaFactは紹介手数料を受け取ることがありますが、お客様に追加の負担が生じることは一切ありません。推薦の公平性にも影響いたしません。',
    originalWorkNotice: '完全版 • 単行本・文庫本取り扱い中',
  },
  ko: {
    badge: '원서 추천',
    title: '요약본이 유익하셨나요? 책 전체를 읽어보세요.',
    description: '이 요약본은 핵심 원리를 명쾌하게 전합니다. 저자의 생생한 목소리와 깊이 있는 연구 사례를 깊이 체감하려면 원서 전체를 직접 읽어보시길 권합니다.',
    buyButton: '도서 구매하기',
    disclosure: '제휴 안내: 이 링크를 통해 도서를 구매하시면 NovaFact가 소정의 수수료를 지급받을 수 있으나, 고객님께 추가 비용은 전혀 발생하지 않습니다. 이는 추천의 진정성에 영향을 주지 않습니다.',
    originalWorkNotice: '완역본 • 종이책 및 양장본 구매 가능',
  },
};

/**
 * Returns the resolved purchase/affiliate link for a book.
 * Checks for custom link on bookDetail, falls back to pre-configured affiliate links,
 * or builds an Amazon search link with the affiliate tag.
 */
export function getBookPurchaseLink(book: Fact, language: Language = 'en'): string {
  // 1. Direct link on bookDetail or book root
  if (book.bookDetail?.purchaseLink && typeof book.bookDetail.purchaseLink === 'string' && book.bookDetail.purchaseLink.trim()) {
    return book.bookDetail.purchaseLink.trim();
  }
  if (book.purchaseLink && typeof book.purchaseLink === 'string' && book.purchaseLink.trim()) {
    return book.purchaseLink.trim();
  }

  // 2. Pre-configured affiliate link by ID
  const config = BOOK_AFFILIATE_LINKS[book.id];
  if (config) {
    if (config.localizedUrls && config.localizedUrls[language]) {
      return config.localizedUrls[language]!;
    }
    return config.defaultUrl;
  }

  // 3. Fallback: Amazon search with affiliate tag
  const title = typeof book.title === 'string' 
    ? book.title 
    : (book.title?.en || book.title?.bn || book.bookDetail?.originalName?.en || book.id);
  const author = typeof book.subtitle === 'string'
    ? book.subtitle
    : (book.subtitle?.en || book.subtitle?.bn || book.bookDetail?.authorName?.en || '');

  const query = `${title} ${author}`.trim();
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=novafact-20`;
}
