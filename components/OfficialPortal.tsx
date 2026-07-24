import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

interface GreatMind {
  id: string;
  name: { en: string; bn: string };
  title: { en: string; bn: string };
  imageColor: string; // Tailwind gradient for beautiful background pattern representation
  imageUrl?: string;
  quote: { en: string; bn: string };
  lifeLesson: { en: string; bn: string };
  keyContribution: { en: string; bn: string };
  biodata: {
    born: { en: string; bn: string };
    died: { en: string; bn: string };
    nationality: { en: string; bn: string };
    knownFor: { en: string; bn: string };
    brief: { en: string; bn: string };
  };
}

interface BookSummary {
  id: string;
  title: { en: string; bn: string };
  author: { en: string; bn: string };
  category: { en: string; bn: string };
  imageColor: string;
  keyTakeaway: { en: string; bn: string };
  chapters: Array<{
    title: { en: string; bn: string };
    desc: { en: string; bn: string };
  }>;
}

const GREAT_MINDS_DATA: GreatMind[] = [
  {
    id: 'prophet-muhammad',
    name: { en: 'Prophet Muhammad (PBUH)', bn: 'হযরত মুহাম্মদ (সাঃ)' },
    title: { en: 'Beacon of Mercy & Ultimate Leader', bn: 'মানবতার মুক্তির দূত ও সর্বকালের সেরা নেতা' },
    imageColor: 'from-emerald-500 to-teal-600',
    quote: {
      en: '"The best among you are those who have the best manners and character."',
      bn: '"তোমাদের মধ্যে সর্বোত্তম ব্যক্তি সে, যার চরিত্র সবচেয়ে সুন্দর।"'
    },
    lifeLesson: {
      en: 'Honesty, supreme patience, empathy for the poor, and absolute truthfulness under any circumstances are the ultimate traits of perfect leadership.',
      bn: 'যেকোনো পরিস্থিতিতে সততা, চরম ধৈর্য, দরিদ্রদের প্রতি সহানুভূতি এবং পরম বিশ্বস্ততা হলো একজন আদর্শ নেতার মূল বৈশিষ্ট্য।'
    },
    keyContribution: {
      en: 'Unified Arabia, established unparalleled social justice, eliminated discrimination, and laid the permanent foundation of universal human rights and global brotherhood.',
      bn: 'সমগ্র আরব বিশ্বকে ঐক্যবদ্ধ করা, অতুলনীয় সামাজিক ন্যায়বিচার প্রতিষ্ঠা করা, বর্ণ ও জাতিগত বৈষম্য দূর করা এবং সার্বজনীন মানবাধিকারের স্থায়ী ভিত্তি স্থাপন করা।'
    },
    biodata: {
      born: { en: '570 AD, Mecca, Saudi Arabia', bn: '৫৭০ খ্রিষ্টাব্দ, মক্কা, সৌদি আরব' },
      died: { en: '632 AD, Medina, Saudi Arabia', bn: '৬৩২ খ্রিষ্টাব্দ, মদিনা, সৌদি আরব' },
      nationality: { en: 'Arabian', bn: 'আরবীয়' },
      knownFor: { en: 'Final Prophet of Islam & Beacon of Universal Mercy', bn: 'ইসলাম ধর্মের প্রবর্তক ও মানবতার মুক্তির দূত' },
      brief: {
        en: 'The final prophet of Islam who transformed human history, established moral codes, and united the Arabian peninsula under unparalleled justice.',
        bn: 'ইসলামের শেষ নবী ও রাসূল, যিনি সমগ্র মানব ইতিহাসের গতিপথ পরিবর্তন করেছিলেন, সুন্দর নৈতিকতার বিকাশ ঘটিয়েছিলেন এবং অতুলনীয় সামাজিক ন্যায়বিচারের মাধ্যমে আরব উপদ্বীপকে ঐক্যবদ্ধ করেছিলেন।'
      }
    }
  },
  {
    id: 'apj-abdul-kalam',
    name: { en: 'Dr. A.P.J. Abdul Kalam', bn: 'ড. এ পি জে আব্দুল কালাম' },
    title: { en: 'The Missile Man & Peoples President', bn: 'মিসাইল ম্যান ও দূরदर्शी বিজ্ঞানী' },
    imageColor: 'from-blue-500 to-indigo-600',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/b/b0/A._P._J._Abdul_Kalam_in_2008.jpg',
    quote: {
      en: '"Dream is not that which you see while sleeping it is something that does not let you sleep."',
      bn: '"স্বপ্ন সেটা নয় যা আমরা ঘুমিয়ে দেখি, স্বপ্ন হলো সেটাই যা আমাদের ঘুমাতে দেয় না।"'
    },
    lifeLesson: {
      en: 'Humility and continuous curiosity. Your simple background can never limit the height of your achievements if you possess unyielding determination.',
      bn: 'অসাধারণ বিনয় এবং ক্রমাগত কৌতুহল। আপনার সাদামাটা অতীত কখনোই আপনার অর্জনের উচ্চতাকে সীমাবদ্ধ করতে পারে না যদি আপনার মধ্যে অবিচল সংকল্প থাকে।'
    },
    keyContribution: {
      en: 'Championed India’s premier space and missile development programs, inspired millions of students globally, and served as the highly beloved president.',
      bn: 'ভারতের প্রধান মহাকাশ ও ক্ষেপণাস্ত্র উন্নয়ন কর্মসূচির নেতৃত্ব দেওয়া, বিশ্বজুড়ে কোটি কোটি শিক্ষার্থীকে অনুপ্রাণিত করা এবং ভারতের রাষ্ট্রপতি হিসেবে দায়িত্ব পালন করা।'
    },
    biodata: {
      born: { en: '15 October 1931, Rameswaram, India', bn: '১৫ অক্টোবর ১৯৩১, রামেশ্বরম, ভারত' },
      died: { en: '27 July 2015, Shillong, India', bn: '২৭ জুলাই ২০১৫, শিলং, ভারত' },
      nationality: { en: 'Indian', bn: 'ভারতীয়' },
      knownFor: { en: 'Aerospace Scientist & 11th President of India', bn: 'মহাকাশ বিজ্ঞানী ও ভারতের ১১তম রাষ্ট্রপতি' },
      brief: {
        en: 'Renowned aerospace scientist who led Indias missile development, fondly known as the "Peoples President" for his wisdom, extreme humility, and devotion to students.',
        bn: 'খ্যাতমন মহাকাশ ও প্রতিরক্ষা বিজ্ঞানী যিনি ভারতের ক্ষেপণাস্ত্র ও মহাকাশ কর্মসূচির সফল নেতৃত্ব দেন। অসাধারণ বিনয় এবং ছাত্রসমাজের প্রতি অনুপ্রেরণার জন্য তিনি "জনগণের রাষ্ট্রপতি" হিসেবে জনপ্রিয়।'
      }
    }
  },
  {
    id: 'albert-einstein',
    name: { en: 'Albert Einstein', bn: 'আলবার্ট আইনস্টাইন' },
    title: { en: 'Architect of Modern Physics', bn: 'আধুনিক পদার্থবিজ্ঞানের মহান স্থপতি' },
    imageColor: 'from-amber-500 to-orange-600',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/3e/Einstein_1921_by_F_Schmutzer_-_restoration.jpg',
    quote: {
      en: '"Imagination is more important than knowledge. Knowledge is limited. Imagination encircles the world."',
      bn: '"কল্পনাশক্তি জ্ঞানের চেয়েও গুরুত্বপূর্ণ। জ্ঞান সীমাবদ্ধ, কিন্তু কল্পনাশক্তি সমগ্র মহাবিশ্বকে ধারণ করে।"'
    },
    lifeLesson: {
      en: 'Never stop questioning standard assumptions. Great progress arises when we dare to look at everyday simple natural phenomena with childlike wonder.',
      bn: 'প্রচলিত ধারণাগুলোকে প্রশ্ন করা কখনোই বন্ধ করবেন না। প্রতিদিনের সহজ প্রাকৃতিক ঘটনাগুলোকে শিশুর মতো বিস্ময় নিয়ে দেখার মাধ্যমেই বড় বড় আবিষ্কারের জন্ম হয়।'
    },
    keyContribution: {
      en: 'Developed the General and Special Theory of Relativity, mathematically explained the photoelectric effect, and redefined our perception of space, time, and gravity.',
      bn: 'আপেক্ষিকতার সাধারণ ও বিশেষ তত্ত্ব (Relativity) আবিষ্কার, ফটোইলেকট্রিক ইফেক্টের গাণিতিক ব্যাখ্যা দেওয়া এবং সময়, স্থান ও মহাকর্ষের ধারণা পুনর্নির্ধারণ করা।'
    },
    biodata: {
      born: { en: '14 March 1879, Ulm, Germany', bn: '১৪ মার্চ ১৮৭৯, উলম, জার্মানি' },
      died: { en: '18 April 1955, New Jersey, USA', bn: '১৮ এপ্রিল ১৯৫৫, নিউ জার্সি, মার্কিন যুক্তরাষ্ট্র' },
      nationality: { en: 'German / Swiss / American', bn: 'জার্মান / সুইস / আমেরিকান' },
      knownFor: { en: 'General Theory of Relativity, Photoelectric Effect', bn: 'আপেক্ষিকতার তত্ত্ব, ফটোইলেকট্রিক প্রভাব' },
      brief: {
        en: 'Widely recognized as one of the greatest physicists in human history, whose theories redefined our understanding of space, time, matter, and gravity.',
        bn: 'মানব ইতিহাসের সর্বকালের অন্যতম সেরা পদার্থবিজ্ঞানী, যাঁর যুগান্তকারী আবিষ্কারগুলো মহাবিশ্বের স্থান, কাল, ভর এবং মহাকর্ষের ধারণা পুরোপুরি পরিবর্তন করেছে।'
      }
    }
  },
  {
    id: 'rabindranath-tagore',
    name: { en: 'Rabindranath Tagore', bn: 'রবীন্দ্রনাথ ঠাকুর' },
    title: { en: 'The Bard of Bengal & Polymath', bn: 'বিশ্বকবি ও আধুনিক বাংলা সাহিত্যের জনক' },
    imageColor: 'from-purple-500 to-pink-600',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Rabindranath_Tagore_photograph_by_Sukumar_Ray.jpg',
    quote: {
      en: '"Clouds come floating into my life, no longer to carry rain or usher storm, but to add color to my sunset sky."',
      bn: '"মেঘেরা ভেসে আসে আমার জীবনে, কোনো বৃষ্টি বা ঝড় বয়ে আনতে নয়, বরং আমার গোধূলি আকাশকে রাঙিয়ে দিতে।"'
    },
    lifeLesson: {
      en: 'Aesthetic sensitivity and love for humanity. True education is not merely collecting facts, but harmonizing our entire life with all cosmic existence.',
      bn: 'নান্দনিক চেতনা এবং মানবতার প্রতি গভীর ভালোবাসা। প্রকৃত শিক্ষা কেবল তথ্য সংগ্রহ করা নয়, বরং মহাবিশ্বের সকল অস্তিত্বের সাথে আমাদের জীবনের সামঞ্জস্য গড়ে তোলা।'
    },
    keyContribution: {
      en: 'First non-European to win the Nobel Prize in Literature (1913), reshaped Bengali literature and music, and founded Visva-Bharati University.',
      bn: 'প্রথম অ-ইউরোপীয় হিসেবে সাহিত্যে নোবেল পুরস্কার অর্জন (১৯১৩), বাংলা সাহিত্য ও সংগীতকে বিশ্ব দরবারে তুলে ধরা এবং বিশ্বভারতী বিশ্ববিদ্যালয় প্রতিষ্ঠা করা।'
    },
    biodata: {
      born: { en: '7 May 1861, Kolkata, India', bn: '৭ মে ১৮৬১, কলকাতা, ভারত' },
      died: { en: '7 August 1941, Kolkata, India', bn: '৭ আগস্ট ১৯৪১, কলকাতা, ভারত' },
      nationality: { en: 'Indian', bn: 'ভারতীয়' },
      knownFor: { en: 'Nobel Prize in Literature, Gitanjali, Shantiniketan', bn: 'সাহিত্যে নোবেল পুরস্কার, গীতাঞ্জলি কাব্যগ্রন্থ' },
      brief: {
        en: 'A legendary polymath who reshaped Bengali literature, music, and art, and became the first non-European to win the Nobel Prize in Literature in 1913.',
        bn: 'অনন্য প্রতিভাধর বিশ্বকবি, ঔপন্যাসিক, সংগীতস্রষ্টা ও দার্শনিক যিনি বাংলা ভাষা, সাহিত্য ও সংস্কৃতিকে অনন্য উচ্চতায় নিয়ে যান এবং ১৯১৩ সালে প্রথম অ-ইউরোপীয় হিসেবে সাহিত্যে নোবেল লাভ করেন।'
      }
    }
  }
];

const BOOK_SUMMARIES_DATA: BookSummary[] = [
  {
    id: 'atomic-habits',
    title: { en: 'Atomic Habits', bn: 'অ্যাটমিক হ্যাবিটস' },
    author: { en: 'James Clear', bn: 'জেমস ক্লিয়ার' },
    category: { en: 'Self-Improvement', bn: 'ব্যক্তিগত উন্নয়ন' },
    imageColor: 'from-violet-600 to-indigo-700',
    keyTakeaway: {
      en: 'Tiny 1% daily improvements compound over time into massive life-altering results. Focus on your systems rather than setting goals.',
      bn: 'প্রতিদিন মাত্র ১% উন্নতি দীর্ঘমেয়াদে আপনার জীবনে বিশাল এবং অবিশ্বাস্য পরিবর্তন নিয়ে আসে। সরাসরি লক্ষ্যের চেয়ে আপনার কাজ করার পদ্ধতির (System) ওপর জোর দিন।'
    },
    chapters: [
      {
        title: { en: 'The Power of 1% Compounding', bn: '১% পরিবর্তনের জাদুকরী ক্ষমতা' },
        desc: {
          en: 'If you get 1% better each day for one year, you will end up thirty-seven times better by the time you are done.',
          bn: 'আপনি যদি প্রতিদিন মাত্র ১% করে নিজেকে উন্নত করতে পারেন, তবে এক বছর পর আপনি আগের চেয়ে প্রায় ৩৭ গুণ বেশি দক্ষ হয়ে উঠবেন।'
        }
      },
      {
        title: { en: 'Identity-Based Habits', bn: 'পরিচয়-ভিত্তিক অভ্যাস গঠন' },
        desc: {
          en: 'Do not focus on what you want to achieve. Instead, focus on the type of person you wish to become.',
          bn: 'আপনি কী অর্জন করতে চান তার চেয়েও বেশি গুরুত্ব দিন আপনি আসলে কেমন মানুষ হয়ে উঠতে চান তার ওপরে।'
        }
      },
      {
        title: { en: 'The 4 Laws of Behavior Change', bn: 'আচরণ পরিবর্তনের ৪টি সুবর্ণ নিয়ম' },
        desc: {
          en: 'To build a good habit: Make it Obvious, Make it Attractive, Make it Easy, and Make it Satisfying.',
          bn: 'ভালো অভ্যাস তৈরি করতে হলে বিষয়টিকে: স্পষ্ট করুন, আকর্ষণীয় করুন, সহজ করুন এবং এটি সম্পন্ন করার পর নিজেকে পুরস্কৃত করুন।'
        }
      }
    ]
  },
  {
    id: 'the-alchemist',
    title: { en: 'The Alchemist', bn: 'দি আলকেমিস্ট' },
    author: { en: 'Paulo Coelho', bn: 'পাওলো কোয়েলহো' },
    category: { en: 'Inspirational Fiction', bn: 'অনুপ্রেরণামূলক উপন্যাস' },
    imageColor: 'from-amber-600 to-yellow-700',
    keyTakeaway: {
      en: 'When you genuinely want something, the entire universe conspires in helping you to achieve your personal legend.',
      bn: 'যখন আপনি কোনো কিছু পাওয়ার জন্য মন থেকে তীব্র আকাঙ্ক্ষা করেন, তখন সমগ্র মহাবিশ্ব আপনাকে সেটি অর্জনে সহায়তা করার জন্য ব্যাকুল হয়ে ওঠে।'
    },
    chapters: [
      {
        title: { en: 'Listen to Your Heart', bn: 'নিজের হৃদয়ের আওয়াজ শুনুন' },
        desc: {
          en: 'Your heart is alive, and it knows your deepest treasures. You must listen closely to its quiet guidance.',
          bn: 'আপনার হৃদয় সর্বদা সজীব এবং এটি আপনার আসল গুপ্তধনের খোঁজ জানে। তাই আপনার হৃদয়ের মৃদু পথনির্দেশ মনোযোগ দিয়ে শুনুন।'
        }
      },
      {
        title: { en: 'Recognizing Omens', bn: 'প্রকৃতির সংকেত চেনা' },
        desc: {
          en: 'The universe speaks a silent, non-verbal language. Learn to observe and interpret the daily signs guiding your path.',
          bn: 'মহাবিশ্ব তার নিজস্ব নীরব ভাষায় কথা বলে। আপনার চলার পথে প্রতিদিনের সংকেতগুলো খেয়াল করতে এবং বুঝতে শিখুন।'
        }
      },
      {
        title: { en: 'The Value of the Journey', bn: 'অভিযাত্রার প্রকৃত মূল্য' },
        desc: {
          en: 'The ultimate treasure is not just the gold at the end, but the wisdom, love, and transformation you acquire along the journey.',
          bn: 'আসল অমূল্য ধন কেবল যাত্রাশেষের সোনা নয়, বরং পুরো যাত্রাপথে আপনি যে গভীর জ্ঞান, ভালোবাসা ও রূপান্তর অর্জন করেছেন তা-ই।'
        }
      }
    ]
  },
  {
    id: 'think-and-grow-rich',
    title: { en: 'Think and Grow Rich', bn: 'থিঙ্ক অ্যান্ড গ্রো রিচ' },
    author: { en: 'Napoleon Hill', bn: 'নেপোলিয়ন হিল' },
    category: { en: 'Wealth & Psychology', bn: 'সাফল্যের মনোবিজ্ঞান' },
    imageColor: 'from-rose-600 to-pink-700',
    keyTakeaway: {
      en: 'Wealth starts with a state of mind, clear definitive desire, absolute faith, and persistent action towards your major purpose.',
      bn: 'প্রকৃত সমৃদ্ধি ও সাফল্য শুরু হয় মনের সদিচ্ছা, সুনির্দিষ্ট কাজের পরিকল্পনা, নিজের ওপর পরম বিশ্বাস এবং লক্ষ্য অর্জনে অবিরাম পরিশ্রমের মাধ্যমে।'
    },
    chapters: [
      {
        title: { en: 'Burning Desire is the Starting Point', bn: 'তীব্র আকাঙ্ক্ষাই হলো শুরুর বিন্দু' },
        desc: {
          en: 'A vague hope of wealth yields nothing. You must possess a burning, definite, and obsessive desire for your goal.',
          bn: 'শুধু পাওয়ার অবাস্তব আশা কোনো ফল আনে না। আপনার লক্ষ্য অর্জনের জন্য আপনার মধ্যে একটি তীব্র ও জ্বলন্ত সংকল্প থাকতে হবে।'
        }
      },
      {
        title: { en: 'The Power of Autosuggestion', bn: 'আত্ম-পরামর্শের জাদুকরী শক্তি' },
        desc: {
          en: 'Consistently feeding your subconscious mind with positive, powerful thoughts of success trains your brain to notice opportunities.',
          bn: 'আপনার অবচেতন মনকে অবিরত ইতিবাচক ও শক্তিশালী চিন্তা দিয়ে অনুপ্রাণিত করার মাধ্যমে মস্তিস্ক স্বয়ংক্রিয়ভাবে সাফল্যের সুযোগ খুঁজে নেয়।'
        }
      },
      {
        title: { en: 'Persistence & Overcoming Fear', bn: 'অধ্যবসায় ও ভয়কে জয় করা' },
        desc: {
          en: 'Failure is merely a temporary setup for victory. Absolute persistence is the ultimate deciding factor for greatness.',
          bn: 'ব্যর্থতা মূলত বিজয়ের জন্য একটি সাময়িক পরীক্ষা মাত্র। চূড়ান্ত অধ্যবসায়ই হলো যেকোনো মহান অর্জনের প্রধান চালিকাশক্তি।'
        }
      }
    ]
  }
];

export const OfficialPortal: React.FC = () => {
  const { language } = useContext(AppContext);
  const [activeSection, setActiveSection] = useState<'minds' | 'books' | null>(null);
  const [selectedMind, setSelectedMind] = useState<GreatMind | null>(null);
  const [selectedBook, setSelectedBook] = useState<BookSummary | null>(null);
  const [showBiodata, setShowBiodata] = useState<boolean>(false);

  const isBn = language === 'bn';

  const sectionTitle = {
    en: 'Insights & Wisdom Hub',
    bn: 'জ্ঞানের আলো ও অনুপ্রেরণা',
  };

  const backText = isBn ? 'পিছনে যান' : 'Back';

  // Custom vector illustrations renderer for persons and books
  const renderIllustration = (id: string, type: 'mind' | 'book') => {
    if (type === 'mind') {
      switch (id) {
        case 'prophet-muhammad':
          return (
            <svg className="w-full h-full p-4 text-emerald-100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="opacity-40" />
              <path d="M40 30 H60 V35 C60 45 55 50 50 55 C45 50 40 45 40 35 Z" fill="currentColor" className="opacity-20" />
              <path d="M50 15 V25 M50 25 L45 30 H55 L50 25 Z" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <rect x="42" y="30" width="16" height="15" rx="3" stroke="currentColor" strokeWidth="2.5" />
              <path d="M42 37.5 H58" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="50" cy="37.5" r="4" className="text-amber-300 fill-current" />
              <path d="M44 45 L40 58 C38 64 42 70 50 70 C58 70 62 64 60 58 L56 45" stroke="currentColor" strokeWidth="2.5" />
              <path d="M50 70 V82 M40 82 H60" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="25" y1="37" x2="33" y2="37" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-85" />
              <line x1="67" y1="37" x2="75" y2="37" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-85" />
              <line x1="32" y1="22" x2="38" y2="28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-85" />
              <line x1="68" y1="22" x2="62" y2="28" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-85" />
              <line x1="32" y1="52" x2="38" y2="46" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-85" />
              <line x1="68" y1="52" x2="62" y2="46" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="opacity-85" />
            </svg>
          );
        case 'apj-abdul-kalam':
          return (
            <svg className="w-full h-full p-4 text-blue-100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="32" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="opacity-30" />
              <circle cx="28" cy="30" r="1.5" className="fill-current text-white" />
              <circle cx="72" cy="40" r="2" className="fill-current text-amber-200 animate-pulse" />
              <circle cx="35" cy="70" r="1" className="fill-current text-white" />
              <circle cx="68" cy="75" r="1.5" className="fill-current text-white" />
              <path d="M50 20 C52 30 55 45 55 60 H45 C45 45 48 30 50 20 Z" fill="currentColor" className="opacity-20" />
              <path d="M50 18 L54 30 V58 H46 V30 L50 18 Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M46 50 L41 58 H46 Z M54 50 L59 58 H54 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="M48 62 L50 72 L52 62 Z" fill="currentColor" className="text-amber-400 fill-current" />
              <path d="M49 62 L50 67 L51 62 Z" fill="currentColor" className="text-orange-500 fill-current" />
              <circle cx="50" cy="40" r="3" stroke="currentColor" strokeWidth="1.5" />
              <path d="M50 58 V62" stroke="currentColor" strokeWidth="2" />
            </svg>
          );
        case 'albert-einstein':
          return (
            <svg className="w-full h-full p-4 text-amber-100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="8" className="text-orange-400 fill-current" />
              <ellipse cx="50" cy="50" rx="35" ry="12" stroke="currentColor" strokeWidth="2" transform="rotate(30 50 50)" />
              <circle cx="22" cy="34" r="3" className="fill-current text-white" />
              <ellipse cx="50" cy="50" rx="35" ry="12" stroke="currentColor" strokeWidth="2" transform="rotate(110 50 50)" />
              <circle cx="65" cy="22" r="3" className="fill-current text-white" />
              <ellipse cx="50" cy="50" rx="35" ry="12" stroke="currentColor" strokeWidth="2" transform="rotate(-40 50 50)" />
              <circle cx="78" cy="65" r="3" className="fill-current text-white" />
              <path d="M20 70 Q30 75 40 70 T60 70" stroke="currentColor" strokeWidth="1" className="opacity-40" />
              <text x="12" y="24" fill="currentColor" className="text-[10px] font-mono opacity-80 font-bold">E=mc²</text>
            </svg>
          );
        case 'rabindranath-tagore':
          return (
            <svg className="w-full h-full p-4 text-purple-100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4" className="opacity-35" />
              <path d="M68 22 C55 35 48 50 45 65 L43 73 L51 71 C66 68 81 61 94 48 C85 45 72 38 68 22 Z" fill="currentColor" className="opacity-20" />
              <path d="M30 78 H70" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M34 72 H66" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="opacity-70" />
              <path d="M45 73 C49 60 58 45 70 30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M53 58 C58 56 62 55 65 55" stroke="currentColor" strokeWidth="1.5" />
              <path d="M49 65 C54 62 58 61 61 62" stroke="currentColor" strokeWidth="1.5" />
              <path d="M58 50 C63 47 68 45 72 44" stroke="currentColor" strokeWidth="1.5" />
              <path d="M43 73 L38 78" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M36 82 C36 80 38 78 40 82 C41 84 39 86 37 85 C36 84 36 83 36 82 Z" fill="currentColor" className="text-pink-300 fill-current" />
            </svg>
          );
        default:
          return null;
      }
    } else {
      switch (id) {
        case 'atomic-habits':
          return (
            <svg className="w-full h-full p-4 text-violet-100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="25" y="15" width="50" height="70" rx="4" stroke="currentColor" strokeWidth="2.5" />
              <path d="M35 15 V85 M65 15 V85" stroke="currentColor" strokeWidth="1" className="opacity-30" />
              <ellipse cx="50" cy="45" rx="16" ry="6" stroke="currentColor" strokeWidth="1.5" transform="rotate(30 50 45)" />
              <ellipse cx="50" cy="45" rx="16" ry="6" stroke="currentColor" strokeWidth="1.5" transform="rotate(-30 50 45)" />
              <circle cx="50" cy="45" r="3" className="fill-current text-white" />
              <line x1="35" y1="75" x2="65" y2="75" stroke="currentColor" strokeWidth="2" />
              <rect x="38" y="65" width="4" height="10" fill="currentColor" className="opacity-50" />
              <rect x="44" y="60" width="4" height="15" fill="currentColor" className="opacity-70" />
              <rect x="50" y="54" width="4" height="21" fill="currentColor" className="opacity-90" />
              <rect x="56" y="47" width="4" height="28" fill="currentColor" className="text-amber-300 fill-current" />
              <path d="M38 65 L44 60 L50 54 L56 47 L62 40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          );
        case 'the-alchemist':
          return (
            <svg className="w-full h-full p-4 text-amber-100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="25" y="15" width="50" height="70" rx="4" stroke="currentColor" strokeWidth="2.5" />
              <path d="M30 65 L48 40 L62 65 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="currentColor" className="opacity-20" />
              <path d="M48 65 L58 50 L70 65 Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
              <line x1="48" y1="40" x2="48" y2="65" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
              <path d="M62 26 C62 29 59 32 55 32 C58 32 60 30 60 27" fill="currentColor" className="text-yellow-200 fill-current" />
              <circle cx="38" cy="28" r="1" className="fill-current text-white" />
              <circle cx="48" cy="22" r="1.5" className="fill-current text-white animate-pulse" />
              <path d="M25 65 Q50 72 75 65" stroke="currentColor" strokeWidth="2" />
              <path d="M25 72 Q50 78 75 72" stroke="currentColor" strokeWidth="1" className="opacity-60" />
            </svg>
          );
        case 'think-and-grow-rich':
          return (
            <svg className="w-full h-full p-4 text-rose-100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="25" y="15" width="50" height="70" rx="4" stroke="currentColor" strokeWidth="2.5" />
              <circle cx="50" cy="38" r="8" stroke="currentColor" strokeWidth="2" />
              <circle cx="50" cy="38" r="3" className="fill-current text-white" />
              <path d="M50 46 V65" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M50 54 H56 M50 60 H56" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M38 75 L42 68 L50 72 L58 68 L62 75 Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="currentColor" className="opacity-25" />
              <path d="M33 28 L37 32 M37 28 L33 32" stroke="currentColor" strokeWidth="1" />
              <path d="M63 28 L67 32 M67 28 L63 32" stroke="currentColor" strokeWidth="1" />
            </svg>
          );
        default:
          return null;
      }
    }
  };

  // SCREEN 1: MIND DETAIL VIEW
  if (selectedMind) {
    return (
      <div id="mind-detail-page" className="max-w-4xl mx-auto bg-white dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm animate-fade-in mb-14 text-left">
        {/* Navigation / Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80 mb-6">
          <button
            type="button"
            onClick={() => { setSelectedMind(null); setShowBiodata(false); }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-50 dark:bg-slate-800 hover:bg-amber-500/10 dark:hover:bg-amber-500/20 text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 text-xs font-bold rounded-lg border border-slate-200/60 dark:border-slate-700/80 transition-all focus:outline-none"
          >
            &larr; {backText}
          </button>
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 font-mono uppercase tracking-widest">
            {isBn ? 'জীবনী বিস্তারিত' : 'BIOGRAPHY DETAIL'}
          </span>
        </div>

        {/* Banner Illustration */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-8">
          <div className="md:col-span-4 flex justify-center">
            <div className={`w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-gradient-to-br ${selectedMind.imageColor} shadow-md flex items-center justify-center overflow-hidden border border-white/10`}>
              {selectedMind.imageUrl ? (
                <img
                  src={selectedMind.imageUrl}
                  alt={isBn ? selectedMind.name.bn : selectedMind.name.en}
                  className="w-full h-full object-cover grayscale contrast-120 brightness-95 shadow-inner"
                  referrerPolicy="no-referrer"
                />
              ) : (
                renderIllustration(selectedMind.id, 'mind')
              )}
            </div>
          </div>
          <div className="md:col-span-8">
            <span className="inline-flex items-center justify-center bg-amber-500/10 text-amber-700 dark:text-amber-400 font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-amber-500/20 mb-3">
              {isBn ? 'অনন্য ব্যক্তিত্ব' : 'HISTORICAL FIGURE'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100 font-sans tracking-tight">
              {isBn ? selectedMind.name.bn : selectedMind.name.en}
            </h3>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-2">
              {isBn ? selectedMind.title.bn : selectedMind.title.en}
            </p>
            
            {/* Biodata Toggle Button */}
            <div className="mt-4">
              <button
                type="button"
                onClick={() => setShowBiodata(!showBiodata)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-extrabold rounded-lg border transition-all shadow-sm ${
                  showBiodata 
                    ? 'bg-amber-500 hover:bg-amber-600 border-amber-500 text-white' 
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-amber-500/40 dark:hover:border-amber-500/40 text-slate-700 dark:text-slate-300 hover:text-amber-650 dark:hover:text-amber-400'
                }`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.333 0 4 .667 4 2v1H5v-1c0-1.333 2.667-2 4-2z" />
                </svg>
                {isBn ? 'বায়োডাটা' : 'Biodata'}
              </button>
            </div>
          </div>
        </div>

        {/* Beautiful collapsible Biodata details card */}
        {showBiodata && (
          <div className="bg-slate-50/70 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 rounded-xl p-5 mb-6 animate-fade-in">
            <h4 className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {isBn ? 'ব্যক্তিগত তথ্য ও পরিচিতি' : 'Personal Biography & Details'}
            </h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-1 p-3 bg-white dark:bg-slate-900/20 border border-slate-100/50 dark:border-slate-800/40 rounded-lg">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase font-mono tracking-wider">
                  {isBn ? 'জন্ম (Born)' : 'Born'}
                </span>
                <p className="font-semibold text-slate-700 dark:text-slate-300">
                  {isBn ? selectedMind.biodata.born.bn : selectedMind.biodata.born.en}
                </p>
              </div>

              <div className="space-y-1 p-3 bg-white dark:bg-slate-900/20 border border-slate-100/50 dark:border-slate-800/40 rounded-lg">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase font-mono tracking-wider">
                  {isBn ? 'মৃত্যু / ওফাত (Died)' : 'Died'}
                </span>
                <p className="font-semibold text-slate-700 dark:text-slate-300">
                  {isBn ? selectedMind.biodata.died.bn : selectedMind.biodata.died.en}
                </p>
              </div>

              <div className="space-y-1 p-3 bg-white dark:bg-slate-900/20 border border-slate-100/50 dark:border-slate-800/40 rounded-lg">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase font-mono tracking-wider">
                  {isBn ? 'জাতীয়তা (Nationality)' : 'Nationality'}
                </span>
                <p className="font-semibold text-slate-700 dark:text-slate-300">
                  {isBn ? selectedMind.biodata.nationality.bn : selectedMind.biodata.nationality.en}
                </p>
              </div>

              <div className="space-y-1 p-3 bg-white dark:bg-slate-900/20 border border-slate-100/50 dark:border-slate-800/40 rounded-lg">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase font-mono tracking-wider">
                  {isBn ? 'বিশেষ পরিচিতি (Known For)' : 'Known For'}
                </span>
                <p className="font-semibold text-slate-700 dark:text-slate-300">
                  {isBn ? selectedMind.biodata.knownFor.bn : selectedMind.biodata.knownFor.en}
                </p>
              </div>
            </div>

            <div className="mt-4 p-4 bg-amber-500/5 dark:bg-amber-500/10 border border-amber-500/10 rounded-lg text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-sans">
              <span className="block text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-1.5 font-mono">
                {isBn ? 'সংক্ষিপ্ত পরিচিতি (Overview)' : 'Brief Overview'}
              </span>
              {isBn ? selectedMind.biodata.brief.bn : selectedMind.biodata.brief.en}
            </div>
          </div>
        )}

        {/* Famous Quote Card */}
        <div className="relative p-6 bg-amber-500/5 dark:bg-amber-500/10 border-l-4 border-amber-500 rounded-r-xl mb-6">
          <span className="absolute right-5 top-2 text-6xl font-serif text-amber-500/15 select-none">“</span>
          <p className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-200 italic leading-relaxed">
            {isBn ? selectedMind.quote.bn : selectedMind.quote.en}
          </p>
        </div>

        {/* Detailed Sections */}
        <div className="space-y-5">
          <div className="p-5 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/20">
            <h4 className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2.5">
              {isBn ? 'জীবনমুখী শিক্ষা ও দর্শন' : 'Core Life Philosophy & Lesson'}
            </h4>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
              {isBn ? selectedMind.lifeLesson.bn : selectedMind.lifeLesson.en}
            </p>
          </div>

          <div className="p-5 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/20">
            <h4 className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2.5">
              {isBn ? 'অবদান ও ঐতিহাসিক সাফল্য' : 'Key Contribution & Significance'}
            </h4>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-sans">
              {isBn ? selectedMind.keyContribution.bn : selectedMind.keyContribution.en}
            </p>
          </div>
        </div>

        {/* Secondary Back Button */}
        <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-800/80 flex justify-end">
          <button
            type="button"
            onClick={() => { setSelectedMind(null); setShowBiodata(false); }}
            className="px-5 py-2 bg-slate-800 dark:bg-slate-200 hover:bg-slate-900 dark:hover:bg-white text-white dark:text-slate-900 font-bold text-xs rounded-lg shadow-sm transition-all focus:outline-none"
          >
            {isBn ? 'তালিকায় ফিরুন' : 'Back to List'}
          </button>
        </div>
      </div>
    );
  }

  // SCREEN 2: BOOK DETAIL VIEW
  if (selectedBook) {
    return (
      <div id="book-detail-page" className="max-w-4xl mx-auto bg-white dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm animate-fade-in mb-14 text-left">
        {/* Navigation / Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/80 mb-6">
          <button
            type="button"
            onClick={() => setSelectedBook(null)}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-50 dark:bg-slate-800 hover:bg-blue-500/10 dark:hover:bg-blue-500/20 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 text-xs font-bold rounded-lg border border-slate-200/60 dark:border-slate-700/80 transition-all focus:outline-none"
          >
            &larr; {backText}
          </button>
          <span className="text-xs font-bold text-slate-400 dark:text-slate-500 font-mono uppercase tracking-widest">
            {isBn ? 'বইয়ের সারসংক্ষেপ বিস্তারিত' : 'BOOK SUMMARY DETAIL'}
          </span>
        </div>

        {/* Banner Illustration */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center mb-8">
          <div className="md:col-span-4 flex justify-center">
            <div className={`w-36 h-36 sm:w-44 sm:h-44 rounded-2xl bg-gradient-to-br ${selectedBook.imageColor} shadow-md flex items-center justify-center overflow-hidden border border-white/10`}>
              {renderIllustration(selectedBook.id, 'book')}
            </div>
          </div>
          <div className="md:col-span-8">
            <span className="inline-flex items-center justify-center bg-blue-500/10 text-blue-700 dark:text-blue-400 font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-blue-500/20 mb-3">
              {isBn ? selectedBook.category.bn : selectedBook.category.en}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-slate-100 font-sans tracking-tight">
              {isBn ? selectedBook.title.bn : selectedBook.title.en}
            </h3>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mt-2">
              {isBn ? `লেখক: ${selectedBook.author.bn}` : `Author: ${selectedBook.author.en}`}
            </p>
          </div>
        </div>

        {/* Core Takeaway */}
        <div className="p-5 bg-blue-500/5 dark:bg-blue-500/10 border-l-4 border-blue-500 rounded-r-xl mb-8">
          <h4 className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
            {isBn ? 'মূল সারকথা' : 'Core Takeaway'}
          </h4>
          <p className="text-sm sm:text-base font-semibold text-slate-800 dark:text-slate-200 leading-relaxed font-sans">
            {isBn ? selectedBook.keyTakeaway.bn : selectedBook.keyTakeaway.en}
          </p>
        </div>

        {/* Chapters Summaries */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider pl-1 mb-2">
            {isBn ? 'প্রধান অধ্যায়সমূহ ও আলোকপাত' : 'Key Chapter Summaries'}
          </h4>
          
          <div className="space-y-4">
            {selectedBook.chapters.map((chapter, index) => (
              <div key={index} className="p-5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <span className="w-5.5 h-5.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-mono font-bold text-xs flex-shrink-0 border border-blue-500/20">
                    {index + 1}
                  </span>
                  <h5 className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-200">
                    {isBn ? chapter.title.bn : chapter.title.en}
                  </h5>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pl-8">
                  {isBn ? chapter.desc.bn : chapter.desc.en}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Secondary Back Button */}
        <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-800/80 flex justify-end">
          <button
            type="button"
            onClick={() => setSelectedBook(null)}
            className="px-5 py-2 bg-slate-800 dark:bg-slate-200 hover:bg-slate-900 dark:hover:bg-white text-white dark:text-slate-900 font-bold text-xs rounded-lg shadow-sm transition-all focus:outline-none"
          >
            {isBn ? 'তালিকায় ফিরুন' : 'Back to List'}
          </button>
        </div>
      </div>
    );
  }

  // SCREEN 3: GREAT MINDS GRID LIST VIEW
  if (activeSection === 'minds') {
    return (
      <div id="great-minds-list-page" className="max-w-4xl mx-auto bg-white dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm animate-fade-in mb-14 text-left">
        {/* Header Section with Icon and Back Button */}
        <div className="flex flex-col gap-4 mb-8">
          <div>
            <button
              type="button"
              onClick={() => {
                setActiveSection(null);
                setSelectedMind(null);
                setSelectedBook(null);
              }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-50 dark:bg-slate-800 hover:bg-amber-500/10 dark:hover:bg-amber-500/20 text-slate-600 dark:text-slate-300 hover:text-amber-600 dark:hover:text-amber-400 text-xs font-bold rounded-lg border border-slate-200/60 dark:border-slate-700/80 transition-all focus:outline-none"
            >
              &larr; {backText}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500/10 to-amber-600/5 dark:from-amber-500/20 dark:to-amber-600/10 text-amber-600 dark:text-amber-400 border border-amber-500/10 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-sans">
              {isBn ? 'ইতিহাসের মহান ব্যক্তি ও তাদের সম্পর্কে তথ্য' : 'Great Minds & Their History'}
            </h2>
          </div>
        </div>

        {/* Perfect Visual Grid of Small Boxes (Cards) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 justify-items-center">
          {GREAT_MINDS_DATA.map((mind) => (
            <button
              type="button"
              key={mind.id}
              onClick={() => setSelectedMind(mind)}
              className="flex flex-col items-center group cursor-pointer focus:outline-none"
            >
              {/* Perfectly sized visual box (Card) with real image or vector illustration inside */}
              <div className={`w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-gradient-to-br ${mind.imageColor} flex items-center justify-center shadow-sm border border-slate-100 dark:border-slate-800/80 group-hover:shadow-md group-hover:scale-[1.04] transition-all duration-300 relative`}>
                {mind.imageUrl ? (
                  <img
                    src={mind.imageUrl}
                    alt={isBn ? mind.name.bn : mind.name.en}
                    className="w-full h-full object-cover grayscale contrast-120 brightness-95"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  renderIllustration(mind.id, 'mind')
                )}
                
                {/* Subtle Hover Overlay */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Name written underneath the box */}
              <span className="mt-3 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-250 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors text-center line-clamp-2 max-w-[110px] sm:max-w-[140px] leading-tight font-sans">
                {isBn ? mind.name.bn : mind.name.en}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // SCREEN 4: BOOK SUMMARIES GRID LIST VIEW
  if (activeSection === 'books') {
    return (
      <div id="book-summaries-list-page" className="max-w-4xl mx-auto bg-white dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800 rounded-2xl p-6 shadow-sm animate-fade-in mb-14 text-left">
        {/* Header Section with Icon and Back Button */}
        <div className="flex flex-col gap-4 mb-8">
          <div>
            <button
              type="button"
              onClick={() => {
                setActiveSection(null);
                setSelectedMind(null);
                setSelectedBook(null);
              }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-50 dark:bg-slate-800 hover:bg-blue-500/10 dark:hover:bg-blue-500/20 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 text-xs font-bold rounded-lg border border-slate-200/60 dark:border-slate-700/80 transition-all focus:outline-none"
            >
              &larr; {backText}
            </button>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/10 to-blue-600/5 dark:from-blue-500/20 dark:to-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-500/10 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800 dark:text-slate-100 tracking-tight font-sans">
              {isBn ? 'সেরা বইসমূহের মূল সারসংক্ষেপ' : 'Life-Changing Book Summaries'}
            </h2>
          </div>
        </div>

        {/* Perfect Visual Grid of Small Boxes (Cards) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 justify-items-center">
          {BOOK_SUMMARIES_DATA.map((book) => (
            <button
              type="button"
              key={book.id}
              onClick={() => setSelectedBook(book)}
              className="flex flex-col items-center group cursor-pointer focus:outline-none"
            >
              {/* Perfectly sized visual box (Card) with vector book identity inside */}
              <div className={`w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden bg-gradient-to-br ${book.imageColor} flex items-center justify-center shadow-sm border border-slate-100 dark:border-slate-800/80 group-hover:shadow-md group-hover:scale-[1.04] transition-all duration-300 relative`}>
                {renderIllustration(book.id, 'book')}
                
                {/* Subtle Hover Overlay */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>

              {/* Title written underneath the box */}
              <span className="mt-3 text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-250 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors text-center line-clamp-2 max-w-[110px] sm:max-w-[140px] leading-tight font-sans">
                {isBn ? book.title.bn : book.title.en}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  // SCREEN 5: DEFAULT HUB VIEW (THE TWO STRIPS)
  return (
    <div id="insights-wisdom-section" className="mb-14 text-left max-w-4xl mx-auto">
      {/* Header of the Wisdom Section */}
      <div className="border-b border-slate-100 dark:border-slate-800/80 pb-4 mb-6 relative">
        <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 font-sans tracking-tight">
          {sectionTitle[isBn ? 'bn' : 'en']}
        </h2>
      </div>

      {/* Thin & Long Horizontal Premium Clickable Cards */}
      <div className="flex flex-col gap-3.5">
        
        {/* 1. Great Minds Card (Clickable to open section) */}
        <button 
          type="button"
          onClick={() => {
            setActiveSection('minds');
            setSelectedMind(null);
            setSelectedBook(null);
          }}
          id="personalities-strip"
          className="w-full relative overflow-hidden flex items-center justify-between bg-white dark:bg-slate-900/60 border border-slate-150 dark:border-slate-800 hover:border-amber-500/40 dark:hover:border-amber-500/30 rounded-xl px-4 py-3.5 transition-all duration-300 shadow-sm hover:shadow-md group text-left focus:outline-none focus:ring-2 focus:ring-amber-500/20"
        >
          {/* Subtle Premium Background Waves (SVG Vector Graphics) */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.06] transition-opacity duration-300 group-hover:opacity-[0.07] dark:group-hover:opacity-[0.12]">
            <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M-20 40C30 80 120 -10 200 30C280 70 380 10 450 40" stroke="currentColor" strokeWidth="2" className="text-amber-500" />
              <path d="M-10 60C50 90 140 10 220 50C300 90 400 30 470 60" stroke="currentColor" strokeWidth="1.5" className="text-amber-400" />
            </svg>
          </div>

          <div className="flex items-center gap-4 flex-1 min-w-0">
            {/* Visual Icon Badge */}
            <div className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500/10 to-amber-600/5 dark:from-amber-500/15 dark:to-amber-600/10 text-amber-600 dark:text-amber-400 border border-amber-500/10 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            
            {/* Horizontal Name & Description */}
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 whitespace-nowrap">
                {isBn ? 'মহৎ ব্যক্তিত্ব:' : 'Great Minds:'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate flex-1">
                {isBn 
                  ? 'ইতিহাস কাঁপানো মানুষদের জীবনী, দর্শন ও তাদের সোনালী উপদেশসমূহ।' 
                  : 'Life philosophy, teachings, and golden advice of history’s greatest people.'
                }
              </p>
            </div>
          </div>
          
          {/* Explore / Arrow badge */}
          <div className="ml-4 flex-shrink-0 flex items-center gap-2">
            <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
              {isBn ? 'দেখুন' : 'Explore'} &rarr;
            </span>
          </div>
        </button>

        {/* 2. Book Summaries Card (Clickable to open section) */}
        <button 
          type="button"
          onClick={() => {
            setActiveSection('books');
            setSelectedMind(null);
            setSelectedBook(null);
          }}
          id="books-strip"
          className="w-full relative overflow-hidden flex items-center justify-between bg-white dark:bg-slate-900/60 border border-slate-150 dark:border-slate-800 hover:border-blue-500/40 dark:hover:border-blue-500/30 rounded-xl px-4 py-3.5 transition-all duration-300 shadow-sm hover:shadow-md group text-left focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          {/* Subtle Premium Background Waves (SVG Vector Graphics) */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.06] transition-opacity duration-300 group-hover:opacity-[0.07] dark:group-hover:opacity-[0.12]">
            <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M-20 20C40 60 110 -20 190 20C270 60 360 0 430 30" stroke="currentColor" strokeWidth={2} className="text-blue-500" />
              <path d="M-10 40C60 70 130 0 210 40C290 80 380 20 450 50" stroke="currentColor" strokeWidth={1.5} className="text-blue-400" />
            </svg>
          </div>

          <div className="flex items-center gap-4 flex-1 min-w-0">
            {/* Visual Icon Badge */}
            <div className="flex-shrink-0 flex items-center justify-center w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500/10 to-blue-600/5 dark:from-blue-500/15 dark:to-blue-600/10 text-blue-600 dark:text-blue-400 border border-blue-500/10 shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4.5 w-4.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            
            {/* Horizontal Name & Description */}
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 whitespace-nowrap">
                {isBn ? 'বইয়ের সারসংক্ষেপ:' : 'Book Summaries:'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate flex-1">
                {isBn 
                  ? 'পৃথিবীর সেরা বইগুলোর জীবন বদলে দেওয়ার মতো মূল জ্ঞান ও সারকথা।' 
                  : 'Life-changing core knowledge and high-impact summaries of world-class books.'
                }
              </p>
            </div>
          </div>
          
          {/* Explore / Arrow badge */}
          <div className="ml-4 flex-shrink-0 flex items-center gap-2">
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
              {isBn ? 'দেখুন' : 'Explore'} &rarr;
            </span>
          </div>
        </button>

      </div>
    </div>
  );
};
