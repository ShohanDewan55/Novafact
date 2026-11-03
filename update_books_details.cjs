const fs = require('fs');
let content = fs.readFileSync('services/initialContent.ts', 'utf8');

function injectDetail(content, id, detailsStr) {
  const parts = content.split('id: \'' + id + '\',');
  if (parts.length > 1) {
    const afterId = parts[1];
    const textIndex = afterId.indexOf('text: {');
    return parts[0] + 'id: \'' + id + '\',\n    bookDetail: ' + detailsStr + ',' + afterId;
  }
  return content;
}

const atomicHabits = `{
      originalName: { bn: 'Atomic Habits', en: 'Atomic Habits' },
      authorName: { bn: 'জেমস ক্লিয়ার (James Clear)', en: 'James Clear' },
      publishYear: { bn: '২০১৮', en: '2018' },
      publisher: { bn: 'অ্যাভেরি (Avery)', en: 'Avery' },
      originalLanguage: { bn: 'ইংরেজি', en: 'English' },
      genre: { bn: 'আত্মউন্নয়ন, মনোবিজ্ঞান', en: 'Self-help, Psychology' },
      purpose: { bn: 'মানুষকে ছোট ছোট অভ্যাসের মাধ্যমে বড় পরিবর্তন আনতে সাহায্য করা।', en: 'To help people create large changes through tiny habits.' },
      mainTheme: { bn: 'ছোট অভ্যাসের শক্তি এবং পরিচয়ের পরিবর্তন।', en: 'The power of small habits and identity change.' },
      chapterStructure: { bn: '৪টি ধাপে (ল বা সূত্র) বিভক্ত: দৃশ্যমান, আকর্ষণীয়, সহজ এবং তৃপ্তিদায়ক।', en: 'Structured around 4 Laws: Make it Obvious, Attractive, Easy, and Satisfying.' },
      targetAudience: { bn: 'যারা জীবনযাত্রার মান উন্নত করতে চান।', en: 'Anyone looking to improve their lifestyle or productivity.' },
      keyIdeas: { bn: '১% উন্নতির তত্ত্ব, সিস্টেমের গুরুত্ব।', en: '1% improvement theory, systems over goals.' },
      historicalImportance: { bn: 'একবিংশ শতাব্দীর অন্যতম সেরা আত্মউন্নয়নমূলক বই।', en: 'One of the best-selling self-help books of the 21st century.' }
    }`;

const theAlchemist = `{
      originalName: { bn: 'O Alquimista', en: 'O Alquimista' },
      authorName: { bn: 'পাওলো কোয়েলহো (Paulo Coelho)', en: 'Paulo Coelho' },
      publishYear: { bn: '১৯৮৮', en: '1988' },
      publisher: { bn: 'হার্পারকলিন্স', en: 'HarperCollins' },
      originalLanguage: { bn: 'পর্তুগিজ', en: 'Portuguese' },
      genre: { bn: 'উপন্যাস, ফ্যান্টাসি', en: 'Novel, Fantasy, Quest' },
      purpose: { bn: 'নিজের স্বপ্ন বা "Personal Legend" অনুসরণের অনুপ্রেরণা দেওয়া।', en: 'To inspire readers to pursue their dreams or "Personal Legends."' },
      mainTheme: { bn: 'নিয়তি, স্বপ্ন এবং মহাবিশ্বের ভাষা।', en: 'Destiny, dreams, and the soul of the world.' },
      chapterStructure: { bn: 'সান্তিয়াগো নামক এক রাখাল বালকের যাত্রার গল্প হিসেবে সাজানো।', en: 'Structured as a narrative journey of a shepherd boy named Santiago.' },
      targetAudience: { bn: 'যারা জীবনের উদ্দেশ্য খুঁজছেন।', en: 'Anyone searching for their life purpose.' },
      keyIdeas: { bn: '"তুমি যখন কিছু চাও, তখন পুরো মহাবিশ্ব তা মেলাতে সাহায্য করে।"', en: '"When you want something, all the universe conspires in helping you to achieve it."' },
      historicalImportance: { bn: 'বিশ্বের সবচেয়ে বেশি অনূদিত বইগুলোর একটি।', en: 'One of the most translated books in the world.' }
    }`;

const thinkAndGrowRich = `{
      originalName: { bn: 'Think and Grow Rich', en: 'Think and Grow Rich' },
      authorName: { bn: 'নেপোলিয়ন হিল (Napoleon Hill)', en: 'Napoleon Hill' },
      publishYear: { bn: '১৯৩৭', en: '1937' },
      publisher: { bn: 'দ্য রালস্টন সোসাইটি', en: 'The Ralston Society' },
      originalLanguage: { bn: 'ইংরেজি', en: 'English' },
      genre: { bn: 'আত্মউন্নয়ন, ব্যবসা ও অর্থনীতি', en: 'Self-help, Business & Economics' },
      purpose: { bn: 'সফল মানুষদের সাফল্যের রহস্য সাধারণ মানুষের কাছে তুলে ধরা।', en: 'To reveal the secrets of successful people to the general public.' },
      mainTheme: { bn: 'চিন্তার শক্তি এবং সাফল্যের মনস্তত্ত্ব।', en: 'The power of thought and the psychology of success.' },
      chapterStructure: { bn: 'সাফল্যের ১৩টি নীতির ওপর ভিত্তি করে ১৩টি অধ্যায়।', en: '13 chapters based on the 13 principles of success.' },
      targetAudience: { bn: 'উদ্যোক্তা, ব্যবসায়ী এবং উচ্চাকাঙ্ক্ষী ব্যক্তিরা।', en: 'Entrepreneurs, business people, and ambitious individuals.' },
      keyIdeas: { bn: 'তীব্র আকাঙ্ক্ষা, বিশ্বাস, এবং মাস্টারমাইন্ড গ্রুপ।', en: 'Burning desire, faith, and the mastermind group.' },
      historicalImportance: { bn: 'আধুনিক আত্মউন্নয়ন সাহিত্যের ভিত্তি হিসেবে বিবেচিত।', en: 'Considered the foundation of modern personal development literature.' }
    }`;

const gitanjali = `{
      originalName: { bn: 'গীতাঞ্জলি', en: 'Gitanjali' },
      authorName: { bn: 'রবীন্দ্রনাথ ঠাকুর (Rabindranath Tagore)', en: 'Rabindranath Tagore' },
      publishYear: { bn: '১৯১০ (বাংলা), ১৯১২ (ইংরেজি)', en: '1910 (Bengali), 1912 (English)' },
      publisher: { bn: 'ইন্ডিয়া সোসাইটি অফ লন্ডন', en: 'India Society of London' },
      originalLanguage: { bn: 'বাংলা', en: 'Bengali' },
      genre: { bn: 'কবিতা, আধ্যাত্মিকতা', en: 'Poetry, Spirituality' },
      purpose: { bn: 'স্রষ্টার প্রতি ভক্তি ও প্রেম নিবেদন।', en: 'To offer devotion and love to the Creator.' },
      mainTheme: { bn: 'ঈশ্বর, প্রকৃতি এবং মানুষের আত্মিক সম্পর্ক।', en: 'The spiritual relationship between God, nature, and humanity.' },
      chapterStructure: { bn: '১৫৭টি (বাংলা) এবং ১০৩টি (ইংরেজি) গানের সংকলন।', en: 'A collection of 157 (Bengali) and 103 (English) songs/poems.' },
      targetAudience: { bn: 'সাহিত্যপ্রেমী এবং আধ্যাত্মিক চিন্তার অনুসারীরা।', en: 'Literature lovers and spiritual seekers.' },
      keyIdeas: { bn: 'অহংকার মুক্তি, স্রষ্টার কাছে আত্মসমর্পণ এবং প্রকৃতির মাঝে ঈশ্বর দর্শন।', en: 'Ego release, surrender to the Creator, and seeing God in nature.' },
      historicalImportance: { bn: 'প্রথম এশীয় হিসেবে নোবেল পুরস্কার অর্জন।', en: 'Led to the first Nobel Prize for an Asian.' }
    }`;

const sapiens = `{
      originalName: { bn: 'Sapiens: A Brief History of Humankind', en: 'Sapiens: A Brief History of Humankind' },
      authorName: { bn: 'ইউভাল নোয়াহ হারারি (Yuval Noah Harari)', en: 'Yuval Noah Harari' },
      publishYear: { bn: '২০১১ (হিব্রু), ২০১৪ (ইংরেজি)', en: '2011 (Hebrew), 2014 (English)' },
      publisher: { bn: 'দ্বির (হিব্রু), হার্ভিল সিকার (ইংরেজি)', en: 'Dvir (Hebrew), Harvill Secker (English)' },
      originalLanguage: { bn: 'হিব্রু', en: 'Hebrew' },
      genre: { bn: 'ইতিহাস, নৃবিজ্ঞান', en: 'History, Anthropology' },
      purpose: { bn: 'মানবজাতির উৎপত্তি এবং বিবর্তনের ইতিহাস বিশ্লেষণ করা।', en: 'To analyze the history and evolution of humankind.' },
      mainTheme: { bn: 'কীভাবে হোমো স্যাপিয়েন্স পৃথিবীর শাসক হয়ে উঠল।', en: 'How Homo sapiens became the dominant species on Earth.' },
      chapterStructure: { bn: 'চারটি বিপ্লবে বিভক্ত: জ্ঞানীয়, কৃষি, মানবজাতির একত্রীকরণ এবং বৈজ্ঞানিক।', en: 'Divided into four revolutions: Cognitive, Agricultural, Unification of Humankind, and Scientific.' },
      targetAudience: { bn: 'ইতিহাস, বিজ্ঞান ও দর্শনে আগ্রহীরা।', en: 'Those interested in history, science, and philosophy.' },
      keyIdeas: { bn: 'কল্পকাহিনি বিশ্বাস করার ক্ষমতাই মানুষের সবচেয়ে বড় শক্তি।', en: 'The ability to believe in fictions is humanity\\'s greatest strength.' },
      historicalImportance: { bn: 'মানব ইতিহাস নিয়ে প্রচলিত ধারণাকে চ্যালেঞ্জ করেছে।', en: 'Challenged conventional wisdom about human history.' }
    }`;

const psychologyOfMoney = `{
      originalName: { bn: 'The Psychology of Money', en: 'The Psychology of Money' },
      authorName: { bn: 'মরগান হাউজেল (Morgan Housel)', en: 'Morgan Housel' },
      publishYear: { bn: '২০২০', en: '2020' },
      publisher: { bn: 'হ্যারিম্যান হাউস', en: 'Harriman House' },
      originalLanguage: { bn: 'ইংরেজি', en: 'English' },
      genre: { bn: 'ব্যক্তিগত অর্থায়ন, মনোবিজ্ঞান', en: 'Personal Finance, Psychology' },
      purpose: { bn: 'অর্থের সাথে মানুষের মনস্তাত্ত্বিক সম্পর্ক ব্যাখ্যা করা।', en: 'To explain the psychological relationship people have with money.' },
      mainTheme: { bn: 'আর্থিক সাফল্য বুদ্ধিমত্তার চেয়ে আচরণের ওপর বেশি নির্ভরশীল।', en: 'Financial success is more about behavior than intelligence.' },
      chapterStructure: { bn: '২০টি ছোট ছোট গল্প ও অধ্যায়ে বিভক্ত।', en: 'Divided into 20 short stories and chapters.' },
      targetAudience: { bn: 'সবাই, বিশেষ করে যারা আর্থিক স্বাধীনতা চান।', en: 'Everyone, especially those seeking financial freedom.' },
      keyIdeas: { bn: 'কম্পাউন্ডিং, ঝুঁকি বনাম অনিশ্চয়তা, এবং "পর্যাপ্ততা" বোঝা।', en: 'Compounding, risk vs. uncertainty, and knowing what is "enough".' },
      historicalImportance: { bn: 'অর্থায়নকে মনস্তাত্ত্বিক দৃষ্টিকোণ থেকে সহজভাবে উপস্থাপন করেছে।', en: 'Presented finance simply from a psychological perspective.' }
    }`;

const ikigai = `{
      originalName: { bn: 'Ikigai: The Japanese Secret to a Long and Happy Life', en: 'Ikigai: The Japanese Secret to a Long and Happy Life' },
      authorName: { bn: 'হেক্টর গার্সিয়া ও ফ্রান্সেস মিরালেস', en: 'Héctor García & Francesc Miralles' },
      publishYear: { bn: '২০১৬', en: '2016' },
      publisher: { bn: 'পেঙ্গুইন বুকস', en: 'Penguin Books' },
      originalLanguage: { bn: 'ইংরেজি', en: 'English' },
      genre: { bn: 'জীবনদর্শন, স্বাস্থ্য ও ফিটনেস', en: 'Philosophy, Health & Fitness' },
      purpose: { bn: 'সুখী ও দীর্ঘ জীবনের জাপানি রহস্য উন্মোচন করা।', en: 'To reveal the Japanese secret to a long and happy life.' },
      mainTheme: { bn: 'নিজের জীবনের উদ্দেশ্য বা "ইকিগাই" খুঁজে বের করা।', en: 'Finding one\\'s purpose in life or "Ikigai".' },
      chapterStructure: { bn: 'জাপানের ওকিনাওয়া দ্বীপের শতায়ু মানুষদের সাক্ষাৎকার ও জীবনধারার বিশ্লেষণ।', en: 'Analysis of the lifestyle and interviews with centenarians in Okinawa, Japan.' },
      targetAudience: { bn: 'যারা জীবনে মানসিক শান্তি ও দীর্ঘায়ু চান।', en: 'Those seeking mental peace and longevity.' },
      keyIdeas: { bn: 'কাজ, প্যাশন এবং পৃথিবীর প্রয়োজনের মাঝে ভারসাম্য রাখা, প্রবাহে থাকা।', en: 'Balancing work, passion, and the world\\'s needs; staying in flow.' },
      historicalImportance: { bn: 'জাপানি জীবনদর্শনকে বিশ্বজুড়ে জনপ্রিয় করেছে।', en: 'Popularized Japanese life philosophy globally.' }
    }`;

const deepWork = `{
      originalName: { bn: 'Deep Work', en: 'Deep Work' },
      authorName: { bn: 'ক্যাল নিউপোর্ট (Cal Newport)', en: 'Cal Newport' },
      publishYear: { bn: '২০১৬', en: '2016' },
      publisher: { bn: 'গ্র্যান্ড সেন্ট্রাল পাবলিশিং', en: 'Grand Central Publishing' },
      originalLanguage: { bn: 'ইংরেজি', en: 'English' },
      genre: { bn: 'কর্মক্ষমতা, মনোবিজ্ঞান', en: 'Productivity, Psychology' },
      purpose: { bn: 'মনোযোগ বিক্ষিপ্ত হওয়ার যুগে ফোকাস ধরে রাখার কৌশল শেখানো।', en: 'To teach strategies for maintaining focus in an age of distraction.' },
      mainTheme: { bn: 'গভীর মনোযোগে কাজ করার ক্ষমতাই বর্তমান বিশ্বের সবচেয়ে মূল্যবান দক্ষতা।', en: 'The ability to perform deep work is the most valuable skill in today\\'s world.' },
      chapterStructure: { bn: 'দুটি অংশে বিভক্ত: আইডিয়া (কেন এটি গুরুত্বপূর্ণ) এবং রুলস (কীভাবে অর্জন করবেন)।', en: 'Divided into two parts: The Idea (why it matters) and The Rules (how to achieve it).' },
      targetAudience: { bn: 'ছাত্র, পেশাজীবী এবং সৃজনশীল কর্মীরা।', en: 'Students, professionals, and creatives.' },
      keyIdeas: { bn: 'ডিপ ওয়ার্ক বনাম শ্যালো ওয়ার্ক, একঘেয়েমি গ্রহণ করা, সোশ্যাল মিডিয়া ত্যাগ করা।', en: 'Deep work vs. shallow work, embracing boredom, quitting social media.' },
      historicalImportance: { bn: 'আধুনিক যুগের প্রোডাক্টিভিটি ধারনার পরিবর্তন এনেছে।', en: 'Changed the paradigm of modern productivity.' }
    }`;

content = injectDetail(content, 'book-atomic-habits', atomicHabits);
content = injectDetail(content, 'book-the-alchemist', theAlchemist);
content = injectDetail(content, 'book-think-and-grow-rich', thinkAndGrowRich);
content = injectDetail(content, 'book-gitanjali', gitanjali);
content = injectDetail(content, 'book-sapiens', sapiens);
content = injectDetail(content, 'book-psychology-of-money', psychologyOfMoney);
content = injectDetail(content, 'book-ikigai', ikigai);
content = injectDetail(content, 'book-deep-work', deepWork);

fs.writeFileSync('services/initialContent.ts', content);
