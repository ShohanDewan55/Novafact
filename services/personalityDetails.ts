import { MULTILINGUAL_PERSONALITIES } from './multilingualOfficialData';
import { getPersonalityDeepProfile } from './personalityDeepData';
import type { PersonalityDeepProfile } from '../types';

export interface PersonalityDetail {
  biodata: {
    lifespan: Record<string, string>;
    profession: Record<string, string>;
    nationality: Record<string, string>;
    keyContribution: Record<string, string>;
  };
  personalityTraits: Record<string, string>;
  mainWork: Record<string, string>;
  achievements: Record<string, string[]>;
  challengesAndCriticisms: Record<string, string>;
  legacy: Record<string, string>;
  deepProfile?: PersonalityDeepProfile;
}

export const PERSONALITY_DETAILS: Record<string, PersonalityDetail> = {
  'pers-kazi-nazrul': {
    biodata: {
      lifespan: { bn: '২৪ মে ১৮৯৯ – ২৯ আগস্ট ১৯৭৬ (৭৭ বছর)', en: '24 May 1899 – 29 August 1976 (77 Years)' },
      profession: { bn: 'কবি, গীতিকার, সুরকার ও সাংবাদিক', en: 'Poet, Lyricist, Composer & Journalist' },
      nationality: { bn: 'বাঙালি (বাংলাদেশ ও ভারত)', en: 'Bengali (Bangladesh & India)' },
      keyContribution: { bn: 'বিদ্রোহী কবিতা, ৩,০০০+ গান ও ঔপনিবেশিক শাসনবিরোধী প্রতিবাদ', en: 'Rebel Poetry, 3,000+ Songs & Anti-Colonial Resistance' }
    },
    personalityTraits: {
      bn: 'তিনি ছিলেন সাহসী, খোলা মনের ও দরদি মানুষ। প্রথম বিশ্বযুদ্ধে সৈনিক হিসেবে কাজ করার অভিজ্ঞতা তাঁর মনে গভীর ছাপ ফেলেছিল। কোনো অন্যায় দেখলে তিনি চুপ থাকতেন না এবং সব ধর্মের মানুষকে সমান চোখে দেখতেন।',
      en: 'Fearless, open-hearted, and deeply empathetic. Shaped by his service in the British Indian Army (49th Bengalee Regiment) during World War I, he stood firmly against injustice and treated people of all faiths as equals.'
    },
    mainWork: {
      bn: 'মাত্র বাইশ বছরের সক্রিয় সাহিত্যজীবনে তিনি কবিতা, গান, উপন্যাস, নাটক ও সাংবাদিকতায় অসাধারণ প্রতিভার স্বাক্ষর রাখেন। বিশেষ করে "ধূমকেতু" (১৯২২) ও "লাঙল" (১৯২৫) পত্রিকা পরিচালনার মাধ্যমে তিনি সাধারণ মানুষের মনে স্বাধীনতার আকাঙ্ক্ষা জাগিয়ে তোলেন।',
      en: 'Led anti-colonial resistance through poetry and fearless journalism ("Dhumketu", "Langal") while transforming Bengali music by composing over 3,000 songs ("Nazrul Geeti").'
    },
    achievements: {
      bn: [
        '১৯২১ সালের ডিসেম্বরে বিখ্যাত "বিদ্রোহী" কবিতা রচনা',
        'বাংলা গজল এবং ইসলামি ও শ্যামাসঙ্গীতের সমৃদ্ধ ধারা সৃষ্টি',
        'ভারতের "পদ্মভূষণ" (১৯৬০) এবং বাংলাদেশের "একুশে পদক" (১৯৭৬) লাভ',
        'স্বাধীন বাংলাদেশে রাষ্ট্রীয় মর্যাদায় "জাতীয় কবি" হিসেবে স্বীকৃতি'
      ],
      en: [
        'Composed the iconic poem "Bidrohi" (The Rebel) in December 1921',
        'Pioneered Bengali Ghazals and enriched both Islamic devotional songs and Shyama Sangeet',
        'Awarded India\'s Padma Bhushan (1960) and Bangladesh\'s Ekushey Padak (1976)',
        'Honored as the National Poet of Bangladesh after independence in 1972'
      ]
    },
    challengesAndCriticisms: {
      bn: 'শৈশবে বাবাকে হারিয়ে চরম দারিদ্র্যের কারণে তাঁকে লেটো গানের দলে এবং রুটির দোকানে কাজ করে জীবিকা চালাতে হয়। পরবর্তীতে বিদ্রোহী লেখার কারণে ব্রিটিশ সরকার তাঁর পাঁচটি বই নিষিদ্ধ করে এবং তাঁকে কারাবরণ করতে হয়। পাশাপাশি অসাম্প্রদায়িক ও প্রথাবিরোধী লেখার কারণে হিন্দু ও মুসলিম উভয় সম্প্রদায়ের রক্ষণশীলদের তীব্র সমালোচনার মুখে তাঁকে পড়তে হয় এবং প্রিয় শিশুপুত্র বুলবুলের অকালমৃত্যু ও আজীবন আর্থিক অনটন তাঁর ব্যক্তিগত জীবনকে গভীর বেদনায় ভরে তোলে।',
      en: 'Losing his father early, he worked in a folk theater troupe and a bakery to survive. British authorities banned five of his books and imprisoned him for sedition, during which he held a 40-day hunger strike. He also faced criticism from orthodox groups for his non-sectarian writings, endured severe poverty, and suffered the tragic death of his young son Bulbul.'
    },
    legacy: {
      bn: 'অন্যায়ের প্রতিবাদ এবং সব ধর্মের মানুষের মিলনের প্রতীক হিসেবে তিনি সবসময় মানুষের হৃদয়ে বেঁচে থাকবেন। তাঁর লেখা বিখ্যাত "চল্‌ চল্‌ চল্‌" (১৯২৮) গানটি বাংলাদেশের জাতীয় রণসঙ্গীত।',
      en: 'Remembered worldwide as a timeless voice against injustice and religious division. His famous song "Chol Chol Chol" (1928) is the official military marching song of Bangladesh.'
    }
  },

  'pers-bangabandhu': {
    biodata: {
      lifespan: { bn: '১৭ মার্চ ১৯২০ – ১৫ আগস্ট ১৯৭৫ (৫৫ বছর)', en: '17 March 1920 – 15 August 1975 (55 Years)' },
      profession: { bn: 'রাজনৈতিক নেতা ও প্রধান স্থপতি', en: 'Political Leader & Founding Father' },
      nationality: { bn: 'বাংলাদেশী', en: 'Bangladeshi' },
      keyContribution: { bn: 'স্বাধীন বাংলাদেশ গঠনে নেতৃত্ব ও ঐতিহাসিক ৭ই মার্চের ভাষণ', en: 'Independence of Bangladesh & Historic 7th March Speech' }
    },
    personalityTraits: {
      bn: 'তিনি ছিলেন অত্যন্ত সাহসী, দরদি ও সাধারণ মানুষের খুব কাছের একজন নেতা। গ্রামের সাধারণ কর্মীদেরও তিনি নাম ধরে ডাকতেন, দুর্ভিক্ষের সময় নিজের খাবার ক্ষুধার্তদের ভাগ করে দিতেন এবং তাঁর বজ্রকণ্ঠের বক্তৃতা মুহূর্তেই লাখো মানুষকে ঐক্যবদ্ধ করতে পারত।',
      en: 'Deeply compassionate, fearless, and intimately connected to ordinary people. He remembered grassroots workers by name, shared his own food during famines, and spoke in a warm, resonant voice that moved millions.'
    },
    mainWork: {
      bn: 'ছাত্রজীবন থেকেই তিনি সাধারণ মানুষের অধিকার ও গণতান্ত্রিক রাজনীতির পক্ষে সোচ্চার ছিলেন। নিয়মতান্ত্রিক রাজনীতির পথ ধরে ধাপে ধাপে জনমত গঠন করে তিনি পূর্ব বাংলার স্বাধিকার আন্দোলনকে চূড়ান্ত স্বাধীনতার লক্ষ্যে পৌঁছে দেন।',
      en: 'Dedicated his entire life to the democratic and economic rights of Bengalis—from the 1952 Language Movement and the 1966 Six-Point Charter of Autonomy to leading the 1970 election landslide and the 1971 Liberation War.'
    },
    achievements: {
      bn: [
        '১৯৬৬ সালে বাঙালির অর্থনৈতিক ও রাজনৈতিক মুক্তির সনদ "ছয় দফা" দাবি পেশ করেন',
        '১৯৭১ সালের ৭ই মার্চ রেসকোর্স ময়দানে ঐতিহাসিক ভাষণ দেন, যা ২০১৭ সালে ইউনেস্কোর বিশ্ব প্রামাণ্য ঐতিহ্য হিসেবে স্বীকৃতি পায়',
        'স্বদেশ প্রত্যাবর্তনের মাত্র দশ মাসের মাথায় ১৯৭২ সালে স্বাধীন দেশের সংবিধান প্রণয়ন করেন',
        '১৯৭৩ সালে জুলিও কুরি শান্তি পদক লাভ করেন এবং ১৯৭৪ সালে জাতিসংঘের সাধারণ পরিষদে প্রথম বাংলায় ভাষণ দেন'
      ],
      en: [
        'Formulated the 1966 Six-Point Movement, the "Magna Carta" of Bengali economic and political autonomy',
        'Delivered the historic 7th March 1971 Speech (inscribed in UNESCO\'s Memory of the World Register in 2017)',
        'Enacted Bangladesh\'s secular, democratic Constitution in 1972 within just ten months of return',
        'Awarded the Joliot-Curie Medal of Peace in 1973 and delivered the first Bengali speech at the UN General Assembly in 1974'
      ]
    },
    challengesAndCriticisms: {
      bn: 'জনগণের অধিকারের জন্য লড়াই করতে গিয়ে তিনি জীবনের ৪,৬৮২ দিন (প্রায় ১৩ বছর) পাকিস্তানের কারাগারে কাটিয়েছেন এবং ১৯৬৮ সালের আগরতলা মামলা ও ১৯৭১ সালে সামরিক আদালতে দুবার ফাঁসির আদেশের মুখোমুখি হয়েছেন। তবুও কোনো ভয়ভীতি বা প্রলোভনের কাছে তিনি কখনো মাথানত করেননি। ১৯৭৫ সালের ১৫ আগস্ট এক সামরিক অভ্যুত্থানে তিনি সপরিবারে নিহত হন।',
      en: 'Spent 4,682 days (nearly 13 years) in Pakistani prisons and faced death sentences in the 1968 Agartala case and 1971 treason trial. After independence, he confronted a war-ruined economy, the 1974 famine, and political criticism over the 1975 Fourth Amendment (BAKSHAL) before his assassination on 15 August 1975.'
    },
    legacy: {
      bn: 'স্বাধীন বাংলাদেশের প্রতিষ্ঠাতা এবং মানুষের আত্মমর্যাদা ও স্বাধীনতার প্রতীক হিসেবে তিনি বিশ্বে সমাদৃত। ২০০৪ সালে বিবিসির এক জরিপে তিনি "সর্বকালের সর্বশ্রেষ্ঠ বাঙালি" নির্বাচিত হন।',
      en: 'Honored across world history as the Founding Father of Bangladesh and an enduring global symbol of national self-determination. In a 2004 BBC listener poll, he was voted the "Greatest Bengali of All Time".'
    }
  },

  'pers-tagore': {
    biodata: {
      lifespan: { bn: '৭ মে ১৮৬১ – ৭ আগস্ট ১৯৪১ (৮০ বছর)', en: '7 May 1861 – 7 August 1941 (80 Years)' },
      profession: { bn: 'কবি, সাহিত্যিক, শিক্ষক, সুরকার ও দার্শনিক', en: 'Poet, Novelist, Educator, Composer & Philosopher' },
      nationality: { bn: 'বাঙালি (ভারত)', en: 'Bengali (India)' },
      keyContribution: { bn: 'নোবেল বিজয়ী "গীতাঞ্জলি", বিশ্বভারতী প্রতিষ্ঠা ও ২,০০০+ গান', en: 'Nobel Prize in Literature, Visva-Bharati & 2,000+ Songs' }
    },
    personalityTraits: {
      bn: 'তিনি ছিলেন শান্ত, প্রকৃতিপ্রেমী এবং উদার মনের মানুষ। চার দেয়ালের ভেতর মুখস্থ পড়াশোনা তাঁর একেবারেই পছন্দ ছিল না; তিনি বিশ্বাস করতেন প্রকৃতি ও আনন্দের মাঝেই মানুষের মনের প্রকৃত বিকাশ ঘটে।',
      en: 'A deeply reflective, nature-loving humanist who disliked rigid classroom walls, valued creative freedom, and believed in uniting Eastern spiritual wisdom with Western scientific inquiry.'
    },
    mainWork: {
      bn: 'কবিতা, উপন্যাস, ছোটগল্প, নাটক, প্রবন্ধ ও সঙ্গীত—সাহিত্যের প্রতিটি শাখাকেই তিনি একক প্রতিভায় আধুনিক রূপ দিয়েছেন। এমনকি জীবনের শেষ ভাগে ষাট বছর বয়সের পর তিনি দুই হাজারেরও বেশি আধুনিক চিত্রকর্ম আঁকেন।',
      en: 'Modernized Bengali poetry, novels, and short stories; composed over 2,200 songs; created over 2,000 paintings in his sixties; and founded Visva-Bharati University and rural reconstruction banks for farmers.'
    },
    achievements: {
      bn: [
        '১৯১৩ সালে "গীতাঞ্জলি" কাব্যগ্রন্থের জন্য এশিয়ার প্রথম ব্যক্তি হিসেবে সাহিত্যে নোবেল পুরস্কার অর্জন',
        'ইতিহাসের একমাত্র ব্যক্তি যাঁর লেখা গান দুটি স্বাধীন দেশের জাতীয় সঙ্গীত (বাংলাদেশের "আমার সোনার বাংলা" ও ভারতের "জনগণমন")',
        '১৯১৯ সালে জালিয়ানওয়ালাবাগ হত্যাকাণ্ডের প্রতিবাদে ব্রিটিশ সরকারের দেওয়া "নাইটহুড" উপাধি বর্জন',
        'নোবেল পুরস্কারের অর্থ দিয়ে নওগাঁর পতিসরে দরিদ্র কৃষকদের মহাজনি ঋণের হাত থেকে বাঁচাতে কৃষি ব্যাংক স্থাপন'
      ],
      en: [
        'First non-European and first Asian to win the Nobel Prize in Literature (1913) for "Gitanjali"',
        'Only person in history to compose the national anthems of two sovereign countries (Bangladesh and India)',
        'Renounced his British Knighthood in May 1919 in protest against the Jallianwala Bagh massacre',
        'Endowed his Nobel Prize money into an agricultural cooperative bank in Patisar to free poor farmers from loan sharks'
      ]
    },
    challengesAndCriticisms: {
      bn: 'ব্যক্তিগত জীবনে ১৯০২ থেকে ১৯০৭ সালের মধ্যে স্ত্রী মৃণালিনী দেবী, দুই কন্যা, ছোট ছেলে শমীন্দ্রনাথ ও পিতাকে হারিয়ে তিনি গভীর শোকের মুখোমুখি হন। রাজনৈতিক ক্ষেত্রে উগ্র জাতীয়তাবাদ এবং দরিদ্র তাঁতিদের ক্ষতিকর জবরদস্তিমূলক বয়কটের বিরোধিতা করায় চরমপন্থীদের সমালোচনার শিকার হন। এছাড়া সরকারি নিয়ন্ত্রণমুক্ত রেখে বিশ্বভারতী চালাতে গিয়ে বৃদ্ধ বয়সেও তাঁকে অর্থ সংগ্রহের জন্য দেশ-বিদেশে ঘুরতে হয়েছে।',
      en: 'Endured devastating personal losses—losing his wife Mrinalini Devi, two daughters, his youngest son Samindranath, and his father within a few years (1902–1907). Politically, his warnings against violent nationalism and uncritical Boycott hurt poor weavers drew criticism from extremists, while running Visva-Bharati without government strings forced him to fundraise into his seventies.'
    },
    legacy: {
      bn: '"বিশ্বকবি" ও "গুরুদেব" হিসেবে তিনি বিশ্বজুড়ে সমাদৃত। তাঁর গান, সাহিত্য এবং বিশ্বমানবতার দর্শন আজও বাংলা ভাষা ও বিশ্বসংস্কৃতিকে সমৃদ্ধ করে চলেছে।',
      en: 'Revered worldwide as "Biswakabi" (World Poet) and "Gurudev". His songs, stories, and philosophy of universal humanity continue to shape South Asian culture and global literature.'
    }
  },

  'pers-einstein': {
    biodata: {
      lifespan: { bn: '১৪ মার্চ ১৮৭৯ – ১৮ এপ্রিল ১৯৫৫ (৭৬ বছর)', en: '14 March 1879 – 18 April 1955 (76 Years)' },
      profession: { bn: 'তাত্ত্বিক পদার্থবিজ্ঞানী ও গবেষক', en: 'Theoretical Physicist & Scientist' },
      nationality: { bn: 'জার্মান, সুইস ও আমেরিকান', en: 'German, Swiss & American' },
      keyContribution: { bn: 'আপেক্ষিকতার তত্ত্ব (E=mc²) ও আলোকতড়িৎ ক্রিয়া আবিষ্কার', en: 'Theory of Relativity (E=mc²) & Photoelectric Effect' }
    },
    personalityTraits: {
      bn: 'তিনি ছিলেন ভীষণ কৌতূহলী, বিনয়ী ও সাদাসিধে মানুষ। জটিল অঙ্কে আটকে গেলে নিজের প্রিয় বেহালা বাজিয়ে চিন্তা করতেন, কোনো অন্ধ কর্তৃত্ব মানতেন না এবং ১৯৫২ সালে ইসরায়েলের রাষ্ট্রপতি হওয়ার প্রস্তাব বিনয়ের সাথে ফিরিয়ে দিয়েছিলেন।',
      en: 'Endlessly curious, humble, anti-authoritarian, and witty. Whenever stuck on a hard equation, he played Mozart on his beloved violin "Lina", and he famously declined the presidency of Israel in 1952.'
    },
    mainWork: {
      bn: 'বিশ শতকের শুরুতে চিরায়ত পদার্থবিজ্ঞানের সীমাবদ্ধতা দূর করে তিনি কোয়ান্টাম তত্ত্ব ও আপেক্ষিকতার নতুন দিগন্ত উন্মোচন করেন। পাশাপাশি বাঙালি বিজ্ঞানী সত্যেন্দ্রনাথ বসুর সাথে মিলে তিনি "বোস-আইনস্টাইন কনডেনসেট" ও কোয়ান্টাম পরিসংখ্যানের তাত্ত্বিক ভিত্তি গড়ে তোলেন।',
      en: 'Transformed physics through his 1905 "Miracle Year" papers (photoelectric effect, Brownian motion, Special Relativity, and E=mc²), his 1915 General Theory of Relativity, and Bose-Einstein quantum statistics.'
    },
    achievements: {
      bn: [
        'সুইজারল্যান্ডের পেটেন্ট অফিসে সাধারণ কেরানি হিসেবে কাজের ফাঁকে ১৯০৫ সালে ৪টি ঐতিহাসিক গবেষণাপত্র প্রকাশ করেন',
        '১৯১৫ সালে সাধারণ আপেক্ষিকতা তত্ত্ব দেন, যা ১৯১৯ সালের সূর্যগ্রহণের সময় তারার আলোর বাঁক পর্যবেক্ষণে প্রমাণিত হয়',
        'ফটোইলেকট্রিক ইফেক্ট বা আলোক-তড়িৎ ক্রিয়ার সূত্র আবিষ্কারের জন্য ১৯২১ সালে পদার্থবিজ্ঞানে নোবেল পুরস্কার লাভ করেন',
        'মহাকর্ষীয় তরঙ্গ ও ব্ল্যাকহোলের যে ভবিষ্যদ্বাণী তিনি করেছিলেন, তা ১০০ বছর পর ২০১৫ ও ২০১৯ সালে প্রমাণিত হয়'
      ],
      en: [
        'Published four groundbreaking papers in 1905 while working as a technical clerk at the Swiss Patent Office',
        'Formulated General Relativity (1915), confirmed globally during the 1919 solar eclipse',
        'Awarded the 1921 Nobel Prize in Physics for discovering the law of the photoelectric effect',
        'Predicted gravitational waves and black holes (confirmed a century later in 2015 and 2019)'
      ]
    },
    challengesAndCriticisms: {
      bn: '১৯৩৩ সালে জার্মানিতে হিটলার ক্ষমতায় এলে নাৎসি বাহিনী তাঁর বাড়িঘর বাজেয়াপ্ত করে ও বই পুড়িয়ে দেয়, ফলে তিনি দেশ ছাড়তে বাধ্য হন। নাৎসিরা পারমাণবিক বোমা তৈরি করতে পারে—এই আশঙ্কায় ১৯৩৯ সালে মার্কিন প্রেসিডেন্ট রুজভেল্টকে চিঠি লিখেছিলেন, যা হিরোশিমার ট্র্যাজেডির পর তাঁর জীবনের "সবচেয়ে বড় আক্ষেপ" হয়ে ওঠে। জীবনের শেষ দিন পর্যন্ত তিনি পরমাণু অস্ত্র নিষিদ্ধ করার আন্দোলনে যুক্ত ছিলেন।',
      en: 'Forced into exile in 1933 when the Nazi regime confiscated his property and burned his books. Fearing Nazi Germany would build an atomic bomb, he signed the 1939 letter to President Roosevelt—a decision he later called his "one great mistake" after Hiroshima, dedicating his final years to nuclear disarmament and the 1955 Russell-Einstein Manifesto.'
    },
    legacy: {
      bn: 'আজকের সোলার প্যানেল, লেজার প্রযুক্তি ও জিপিএস নেভিগেশন সরাসরি তাঁর আবিষ্কারের ওপর দাঁড়িয়ে আছে। মেধা, কৌতূহল ও বিশ্বশান্তির প্রতীক হিসেবে তিনি বিশ্বে সমাদৃত।',
      en: 'His equations power modern solar panels, lasers, and GPS satellites, while his name remains the universal symbol of human curiosity, scientific genius, and moral conscience.'
    }
  },

  'pers-apjadbul': {
    biodata: {
      lifespan: { bn: '১৫ অক্টোবর ১৯৩১ – ২৭ জুলাই ২০১৫ (৮৩ বছর)', en: '15 October 1931 – 27 July 2015 (83 Years)' },
      profession: { bn: 'মহাকাশ বিজ্ঞানী ও ভারতের ১১তম রাষ্ট্রপতি', en: 'Aerospace Scientist & 11th President of India' },
      nationality: { bn: 'ভারতীয়', en: 'Indian' },
      keyContribution: { bn: 'রকেট ও ক্ষেপণাস্ত্র প্রযুক্তি বিকাশ এবং তরুণ সমাজকে অনুপ্রাণিত করা', en: 'Satellite Launch Vehicles, Missile Technology & Youth Inspiration' }
    },
    personalityTraits: {
      bn: 'তিনি ছিলেন অত্যন্ত বিনয়ী, সাদাসিধে ও শিক্ষার্থীদের প্রতি নিবেদিতপ্রাণ মানুষ। ভারতের রাষ্ট্রপতি হয়েও তিনি খুবই সাধারণ জীবনযাপন করতেন; তাঁর নিজস্ব কোনো বাড়ি বা বিলাসবহুল সম্পত্তি ছিল না এবং আজীবন তিনি নিজেকে একজন শিক্ষক হিসেবে পরিচয় দিতেই সবচেয়ে বেশি ভালোবাসতেন।',
      en: 'Extraordinarily humble, disciplined, and devoted to students. Even as President of India, he lived austerely, owned no property or television, and left the presidential palace with just two suitcases of clothes and his books.'
    },
    mainWork: {
      bn: 'ভারতের মহাকাশ গবেষণা ও প্রতিরক্ষা প্রযুক্তিকে পরনির্ভরশীলতা থেকে মুক্ত করে নিজস্ব ভিত্তির ওপর দাঁড় করানোয় তিনি মূল নেতৃত্ব দেন। পাশাপাশি মহাকাশ গবেষণার উন্নত প্রযুক্তিকে তিনি সাধারণ মানুষের স্বল্পমূল্যের চিকিৎসা ও গ্রামীণ উন্নয়নে প্রয়োগ করেন।',
      en: 'Directed India\'s first indigenous satellite launch vehicle (SLV-III), led national aerospace and defense programs, co-invented low-cost heart stents and 400g carbon leg braces for polio-affected children, and served as the 11th President of India.'
    },
    achievements: {
      bn: [
        '১৯৮০ সালের ১৮ জুলাই ভারতের নিজস্ব রকেটের মাধ্যমে মহাকাশে সফলভাবে "রোহিণী" উপগ্রহ স্থাপন করেন',
        'হৃদরোগীদের জন্য স্বল্পমূল্যের "কালাম-রাজু স্টেন্ট" (১৯৯৪) এবং প্রতিবন্ধী শিশুদের জন্য মাত্র ৪০০ গ্রাম ওজনের হালকা কৃত্রিম পায়ের ব্রেস তৈরি করেন',
        'বিজ্ঞান ও প্রযুক্তিতে অবদানের জন্য ১৯৯৭ সালে ভারতের সর্বোচ্চ বেসামরিক সম্মাননা "ভারত রত্ন" অর্জন করেন',
        '২০০২ থেকে ২০০৭ সাল পর্যন্ত ভারতের ১১তম রাষ্ট্রপতি ("জনগণের রাষ্ট্রপতি") ছিলেন এবং দুই কোটিরও বেশি শিক্ষার্থীর সাথে সরাসরি কথা বলে তাদের অনুপ্রাণিত করেন'
      ],
      en: [
        'Placed the Rohini satellite into orbit on 18 July 1980 as Project Director of SLV-III',
        'Developed the Kalam-Raju low-cost coronary stent (1994) and 400-gram carbon prosthetic calipers for disabled children',
        'Conferred India\'s highest civilian honor, the Bharat Ratna, in 1997',
        'Served as the 11th President of India (2002–2007) and personally interacted with over 20 million students'
      ]
    },
    challengesAndCriticisms: {
      bn: 'আর্থিক অনটনের কারণে শৈশবে পড়াশোনার খরচ চালাতে তাঁকে কঠোর পরিশ্রম করতে হয়েছিল এবং মাত্র ১টি আসনের ব্যবধানে (৮টি আসনের বিপরীতে ৯ম হওয়ায়) তাঁর বৈমানিক হওয়ার স্বপ্ন ভেঙে যায়। ১৯৭৯ সালে তাঁর নেতৃত্বে প্রথম রকেট উৎক্ষেপণ ব্যর্থ হয়ে বঙ্গোপসাগরে পড়ে যায়, তবে হতাশ না হয়ে এক বছর পরই তিনি সফল হন। এছাড়া ১৯৯৮ সালের পোখরান পারমাণবিক পরীক্ষায় সমন্বয়কের ভূমিকা পালন করায় আন্তর্জাতিক শান্তিবাদী মহলে বিতর্ক হয়েছিল।',
      en: 'Born into poverty in Rameswaram, he sold newspapers as a boy to support his family and had his childhood dream of becoming a fighter pilot crushed when he placed 9th for 8 seats. In August 1979, his first SLV-3 launch failed and crashed into the Bay of Bengal before his triumph a year later, and his coordination of the 1998 Pokhran-II nuclear tests drew debate from international peace advocates.'
    },
    legacy: {
      bn: '"জনগণের রাষ্ট্রপতি" এবং তরুণ প্রজন্মের প্রিয় শিক্ষক ও আদর্শ হিসেবে তিনি সবার হৃদয়ে জায়গা করে নিয়েছেন। ২০১৫ সালের ২৭ জুলাই শিলংয়ে শিক্ষার্থীদের ক্লাস নেওয়ার সময়ই তিনি শেষ নিঃশ্বাস ত্যাগ করেন।',
      en: 'Beloved worldwide as "The People\'s President" and an incorruptible mentor to youth. He passed away on 27 July 2015 while doing what he loved most—delivering a lecture to students at IIM Shillong.'
    }
  }
};

export function getPersonalityDetail(
  id: string,
  factText?: Record<string, string>,
  title?: Record<string, string>,
  customDetail?: PersonalityDetail
): PersonalityDetail {
  if (MULTILINGUAL_PERSONALITIES[id]) {
    const ml = MULTILINGUAL_PERSONALITIES[id] as unknown as PersonalityDetail;
    const profStr = `${ml.biodata?.profession?.en || ''} ${ml.biodata?.profession?.bn || ''}`;
    const workStr = `${ml.mainWork?.en || ''} ${ml.mainWork?.bn || ''}`;
    const deepProfile = getPersonalityDeepProfile(id, profStr, workStr, customDetail?.deepProfile);

    if (!customDetail) {
      return { ...ml, deepProfile };
    }
    return {
      biodata: {
        lifespan: { ...(ml.biodata?.lifespan || {}), ...(customDetail.biodata?.lifespan || {}) },
        profession: { ...(ml.biodata?.profession || {}), ...(customDetail.biodata?.profession || {}) },
        nationality: { ...(ml.biodata?.nationality || {}), ...(customDetail.biodata?.nationality || {}) },
        keyContribution: { ...(ml.biodata?.keyContribution || {}), ...(customDetail.biodata?.keyContribution || {}) },
      },
      personalityTraits: { ...(ml.personalityTraits || {}), ...(customDetail.personalityTraits || {}) },
      mainWork: { ...(ml.mainWork || {}), ...(customDetail.mainWork || {}) },
      achievements: { ...(ml.achievements || {}), ...(customDetail.achievements || {}) },
      challengesAndCriticisms: { ...(ml.challengesAndCriticisms || {}), ...(customDetail.challengesAndCriticisms || {}) },
      legacy: { ...(ml.legacy || {}), ...(customDetail.legacy || {}) },
      deepProfile,
    };
  }

  if (customDetail && (customDetail.personalityTraits || customDetail.mainWork)) {
    const profStr = `${customDetail.biodata?.profession?.en || ''} ${customDetail.biodata?.profession?.bn || ''}`;
    const workStr = `${customDetail.mainWork?.en || ''} ${customDetail.mainWork?.bn || ''}`;
    return {
      ...customDetail,
      deepProfile: getPersonalityDeepProfile(id, profStr, workStr, customDetail.deepProfile)
    };
  }

  if (PERSONALITY_DETAILS[id]) {
    const p = PERSONALITY_DETAILS[id];
    const profStr = `${p.biodata?.profession?.en || ''} ${p.biodata?.profession?.bn || ''}`;
    const workStr = `${p.mainWork?.en || ''} ${p.mainWork?.bn || ''}`;
    return {
      ...p,
      deepProfile: getPersonalityDeepProfile(id, profStr, workStr, p.deepProfile)
    };
  }

  // Generic fallback generator with simple everyday words
  const textBn = factText?.bn || '';
  const textEn = factText?.en || '';
  const titleBn = title?.bn || 'ঐতিহাসিক ব্যক্তিত্ব';
  const titleEn = title?.en || 'Historical Figure';

  return {
    biodata: {
      lifespan: { bn: 'ঐতিহাসিক ব্যক্তিত্ব', en: 'Historical Figure' },
      profession: { bn: 'নেতা / চিন্তাবিদ / বিখ্যাত ব্যক্তিত্ব', en: 'Prominent Leader / Thinker' },
      nationality: { bn: 'আন্তর্জাতিক / আঞ্চলিক', en: 'Global / Regional' },
      keyContribution: { bn: `${titleBn}-এর গুরুত্বপূর্ণ কর্মপ্রচেষ্টা`, en: `Notable historical acts of ${titleEn}` }
    },
    personalityTraits: {
      bn: `${titleBn} ছিলেন অত্যন্ত প্রভাবশালী ব্যক্তিত্ব। তাঁর চরিত্র ও আদর্শ বিভিন্ন দৃষ্টিকোণ থেকে বিশ্লেষিত হয়।`,
      en: `${titleEn} was an influential historical figure whose personality and choices are analyzed through diverse perspectives.`
    },
    mainWork: {
      bn: textBn || `${titleBn} ইতিহাসের গতিপথে বড় প্রভাব ফেলে গেছেন যা আজও আলোচিত ও পর্যালোচিত হয়।`,
      en: textEn || `${titleEn} left a significant historical mark that continues to be analyzed and debated today.`
    },
    achievements: {
      bn: [
        `${titleBn} হিসেবে স্থান লাভ`,
        'সামাজিক ও রাজনৈতিক প্রেক্ষাপটে স্থায়ী প্রভাব ফেলা',
        'ইতিহাসের গুরুত্বপূর্ণ বাঁকে ঐতিহাসিক ভূমিকা পালন'
      ],
      en: [
        `Gained historic prominence as ${titleEn}`,
        'Exerted lasting impact on socio-political history',
        'Played key roles at crucial historical junctures'
      ]
    },
    challengesAndCriticisms: {
      bn: 'প্রতিটি ঐতিহাসিক চরিত্রেরই ইতিবাচক দিকের পাশাপাশি অনেক বিতর্কিত সিদ্ধান্ত, কঠোর রাজনৈতিক বা প্রশাসনিক পদক্ষেপ এবং বিরুদ্ধ রাজনৈতিক বা সামাজিক গোষ্ঠীর ক্ষোভ ও কঠোর সমালোচনা বিদ্যমান থাকে। নিরপেক্ষভাবে সত্য জানতে এ সকল দিকই সমান গুরুত্বের সাথে দেখা প্রয়োজন।',
      en: 'Alongside major achievements, historical figures often made controversial decisions, harsh policy choices, or actions that drew intense hostility and criticism from opposing groups. Examining these aspects objectively is essential for true historical understanding.'
    },
    legacy: {
      bn: 'তাঁর জীবনের অর্জন ও বিতর্কসমূহ সার্বিক ইতিহাস চর্চায় মূল্যায়িত হয়।',
      en: 'Their life, accomplishments, and controversies are continuously evaluated in historical discourse.'
    }
  };
}
