import type { Subject, SubjectTopic, Creature, CreatureOptimalView } from '../types';

/**
 * Learn Section Data: Subjects, Topics, and Creatures
 * Languages provided: Bengali ('bn') and English ('en')
 */

export const SUBJECTS: Subject[] = [
  {
    id: 'physics',
    title: {
      bn: 'পদার্থবিজ্ঞান',
      en: 'Physics',
    },
    icon: '⚛️',
    description: {
      bn: 'আমাদের চারপাশের জগৎ কীভাবে কাজ করে — বল, গতি, আলো, শব্দ, তাপ — এই সবকিছুর রহস্য জানার বিজ্ঞান।',
      en: 'The science of how our universe works — uncovering the mysteries of force, motion, light, sound, and energy.',
    },
  },
  {
    id: 'chemistry',
    title: {
      bn: 'রসায়ন',
      en: 'Chemistry',
    },
    icon: '🧪',
    description: {
      bn: 'পদার্থের গঠন, উপাদান এবং রূপান্তরের বিজ্ঞান। অনু-পরমাণু মিলে কীভাবে আমাদের চেনা পৃথিবী তৈরি হলো, তা জানার সহজ পাঠ।',
      en: 'The study of matter, substances, and transformations. Discover how atoms and molecules combine to build everything around us.',
    },
  },
  {
    id: 'biology',
    title: {
      bn: 'জীববিজ্ঞান',
      en: 'Biology',
    },
    icon: '🧬',
    description: {
      bn: 'জীবজগতের জীবনপ্রবাহের বিজ্ঞান। ক্ষুদ্র কোষ থেকে বিশাল তিমি আর মানবদেহের বিস্ময়কর কার্যক্রম জানার চমৎকার ক্ষেত্র।',
      en: 'The science of living organisms and life. Explore how cells, plants, animals, and the human body breathe, grow, and thrive.',
    },
  },
  {
    id: 'space',
    title: {
      bn: 'মহাকাশবিজ্ঞান',
      en: 'Space & Astronomy',
    },
    icon: '🚀',
    description: {
      bn: 'পৃথিবীর বায়ুমণ্ডলের বাইরের অপার মহাবিশ্বের সন্ধান। গ্রহ, নক্ষত্র, ব্ল্যাকহোল আর ছায়াপথের রোমাঞ্চকর সব রহস্য।',
      en: "Journey beyond Earth's atmosphere to uncover the wonders of planets, distant stars, black holes, and vast galaxies.",
    },
  },
  {
    id: 'computer-science',
    title: {
      bn: 'কম্পিউটার বিজ্ঞান',
      en: 'Computer Science',
    },
    icon: '💻',
    description: {
      bn: 'তথ্যপ্রযুক্তি, কোডিং এবং আধুনিক ডিজিটাল দুনিয়ার চালিকাশক্তি। অ্যালগরিদম কীভাবে কাজ করে আর কম্পিউটার কীভাবে চিন্তা করে তা জানার বিজ্ঞান।',
      en: 'The driving force behind modern digital life. Understand how algorithms work, how code is written, and how computers think.',
    },
  },
];

export const SUBJECT_TOPICS: SubjectTopic[] = [
  {
    id: 'physics-what-is-physics',
    subjectId: 'physics',
    order: 1,
    title: {
      bn: 'পদার্থবিজ্ঞান কী?',
      en: 'What is Physics?',
    },
    content: {
      bn: `Physics হলো বিজ্ঞানের সেই শাখা যেখানে আমরা জানতে চাই এই বিশ্বজগৎ কীভাবে কাজ করে। পাথর ছুঁড়লে মাটিতে পড়ে কেন? আলো কীভাবে আমাদের চোখে পৌঁছায়? শব্দ কীভাবে বাতাসের মধ্য দিয়ে চলে? — এই ধরনের প্রতিদিনের অসংখ্য প্রশ্নের উত্তর খোঁজে Physics। সহজ কথায়, Physics হলো প্রকৃতির নিয়মকানুন জানার বিজ্ঞান।

চারপাশের সবকিছুই কোনো না কোনো নিয়মে বাঁধা। সকালে সূর্য ওঠে, পানি উপর থেকে নিচে গড়ায়, ফ্যান ঘুরলে বাতাস পাই — এগুলোর কোনোটিই কাকতালীয় নয়। প্রতিটি ঘটনার পেছনে রয়েছে নিখুঁত কার্যকারণ। পদার্থবিজ্ঞানী বা বিজ্ঞানীরা সেই কারণগুলো খুঁজে বের করতে পরীক্ষা-নিরীক্ষা করেন।

পদার্থবিজ্ঞানের সবচেয়ে সুন্দর দিক হলো এটি কোনো জটিল মুখস্থ বিদ্যা নয়। আপনি যখন হাঁটছেন, সাইকেল চালাচ্ছেন, কিংবা চায়ের কাপে চামচ নাড়ছেন — আপনি আসলে পদার্থবিজ্ঞানের নিয়মই ব্যবহার করছেন। আপনার চারপাশের প্রতিদিনের অভিজ্ঞতাকে একটু গভীরভাবে উপলব্ধি করাই হলো Physics।`,
      en: `Physics is the branch of science dedicated to discovering how our universe actually works. Why does a stone fall back to the ground when thrown? How does light reach our eyes? How does sound travel through the air? Physics searches for answers to these everyday wonders. In simple words, physics is the science of uncovering nature’s fundamental rules.

Everything around us follows clear principles. The sun rises each morning, water always flows downhill, and spinning fan blades produce cool breezes — none of this happens by chance. Behind every ordinary phenomenon lies an elegant cause and effect waiting to be understood.

The greatest beauty of physics is that it isn’t about rote memorization or dry formulas. When you walk down the street, ride a bicycle, or stir sugar into your morning tea, you are putting the laws of physics into action. Physics is simply the joy of seeing the world around you with deeper curiosity.`,
    },
  },
  {
    id: 'physics-what-is-motion',
    subjectId: 'physics',
    order: 2,
    title: {
      bn: 'গতি কী?',
      en: 'What is Motion?',
    },
    content: {
      bn: `সহজ কথায়, কোনো বস্তু সময়ের সাথে সাথে তার অবস্থান পরিবর্তন করলে তাকে গতি বা Motion বলে। আপনি এক জায়গা থেকে অন্য জায়গায় হেঁটে গেলেন, রাস্তা দিয়ে গাড়ি ছুটে চলল, কিংবা গাছের পাতা বাতাসে দুলল — এ সবই গতির উদাহরণ। আমরা যা কিছু নড়াচড়া করতে দেখি, তার মধ্যেই গতি রয়েছে।

তবে মজার ব্যাপার হলো, কোনো কিছু গতিশীল নাকি স্থির — তা নির্ভর করে আপনি কোথা থেকে দেখছেন তার উপর। ধরুন আপনি চলন্ত ট্রেনে বসে আছেন। ট্রেনের ভেতরের সহযাত্রীর চোখে আপনি একদম স্থির বসে আছেন। কিন্তু ট্রেনের বাইরে স্টেশনে দাঁড়িয়ে থাকা একজন মানুষের চোখে আপনি ট্রেনের সাথে প্রচণ্ড গতিতে ছুটে যাচ্ছেন! এই ধারণাকে বলা হয় আপেক্ষিক গতি।

মহাবিশ্বে কোনো কিছুই পুরোপুরি স্থির নয়। আপনি এখন শান্ত হয়ে বসে এই লেখাটি পড়ছেন, অথচ পৃথিবী নিজেই কিন্তু প্রচণ্ড গতিতে নিজের অক্ষে ঘুরছে এবং সূর্যের চারপাশে দৌড়াচ্ছে! তাই গতি হলো প্রকৃতির সবচেয়ে সার্বজনীন ও অবিচ্ছেদ্য এক সত্য।`,
      en: `In simple terms, motion happens whenever an object changes its position over time. When you walk from one room to another, when cars glide down the highway, or when leaves sway in the wind — all of these are everyday examples of motion. Anything that moves possesses motion.

A fascinating thing about motion is that whether something is moving depends entirely on your point of view. Imagine sitting inside a moving train. To the person sitting right beside you, you look completely still. But to someone standing on the platform outside, you and the train are zooming past at remarkable speed! This concept is known as relative motion.

In fact, nothing in the universe is truly standing still. Even as you sit quietly reading these words, our Earth is spinning on its axis and racing around the sun at tremendous speed! Motion is one of nature’s most universal and inescapable realities.`,
    },
  },
  {
    id: 'physics-what-is-force',
    subjectId: 'physics',
    order: 3,
    title: {
      bn: 'বল কী?',
      en: 'What is Force?',
    },
    content: {
      bn: `সহজ কথায়, কোনো কিছুকে ধাক্কা দেওয়া (Push) কিংবা টেনে ধরা (Pull)-কেই বলে বল বা Force। দরজার হাতল টেনে আপনি দরজা খোলেন, কিংবা ফুটবলকে লাথি দিয়ে বল এগিয়ে দেন — এই প্রতিটি কাজেই আপনি বল প্রয়োগ করছেন। বল ছাড়া কোনো স্থির জিনিসকে নড়ানো যায় না, আবার কোনো চলন্ত জিনিসকে থামানোও যায় না।

বল চোখে দেখা যায় না, কিন্তু বলের প্রভাব আমরা প্রতি মুহূর্তে অনুভব করতে পারি। বল কোনো বস্তুর গতি বাড়িয়ে দিতে পারে, গতি কমিয়ে শূন্যে নামিয়ে আনতে পারে, কিংবা তার গতির দিক বদলে দিতে পারে। এমনকি কোনো বস্তুর আকারও বদলে দিতে পারে — যেমন রাবারের বল হাত দিয়ে চেপে চ্যাপ্টা করা।

প্রকৃতিতে নানা ধরনের বল কাজ করে। যেমন পৃথিবীর অভিকর্ষ বল সবকিছুকে নিচের দিকে টানে, মেঝে ও জুতোর মাঝের ঘর্ষণ বল আমাদের পিছলে না পড়ে নিরাপদে হাঁটতে সাহায্য করে, আর চুম্বকের আকর্ষণ বল লোহাকে টেনে কাছে নিয়ে আসে। বলের কারণেই পুরো মহাবিশ্ব নিয়মের মধ্যে সুশৃঙ্খলভাবে চলছে।`,
      en: `In everyday terms, a force is simply a push or a pull applied to an object. When you pull open a door or kick a soccer ball across a field, you are applying force. Without force, a still object cannot start moving, and a moving object cannot come to a stop.

We cannot see force directly, but we experience its effects every single second. A force can speed things up, slow things down, change their direction, or even alter an object’s shape — like squeezing a soft rubber ball in your hand.

Nature operates through several remarkable forces. Gravity pulls us gently toward Earth’s center, friction between your shoes and the floor prevents you from slipping, and magnetic forces snap metal clips together. Forces are the invisible hands that keep the cosmos organized and moving.`,
    },
  },
  {
    id: 'physics-what-is-energy',
    subjectId: 'physics',
    order: 4,
    title: {
      bn: 'শক্তি কী?',
      en: 'What is Energy?',
    },
    content: {
      bn: `শক্তি বা Energy হলো কোনো কাজ করার সামর্থ্য। যখন আপনি দৌড়ান, বই পড়েন, কিংবা সাইকেল চালান — আপনার শরীর শক্তি ব্যবহার করে। একইভাবে একটি গাড়ির চলার জন্য পেট্রোল বা ব্যাটারির শক্তি লাগে, আর একটি বাল্ব জ্বালানোর জন্য লাগে বিদ্যুৎ শক্তি। শক্তি ছাড়া মহাবিশ্বের কোনো কিছুই এক চুলও নড়তে পারে না।

শক্তির সবচেয়ে জাদুকরী নিয়মটি হলো: শক্তি কখনো নতুন করে তৈরি করা যায় না, আবার একে কখনো পুরোপুরি ধ্বংসও করা যায় না! শক্তি কেবল এক রূপ থেকে অন্য রূপে রূপান্তরিত হয়। যেমন ফ্যানের সুইচ দিলে বিদ্যুৎ শক্তি বাতাস তৈরি করতে গতি শক্তিতে বদলে যায়; কাঠ পোড়ালে সঞ্চিত রাসায়নিক শক্তি তাপ আর আলো শক্তিতে রূপ নেয়।

আমাদের পৃথিবীর প্রায় সব শক্তির মূল উৎস হলো সূর্য। সূর্য থেকে আসা আলোকশক্তি গ্রহণ করে গাছপালা খাদ্য তৈরি করে, সেই খাবার খেয়ে প্রাণীরা বেঁচে থাকে ও শক্তি পায়। শক্তি এভাবেই জীবনের এক রূপ থেকে অন্য রূপে নিরন্তর বয়ে চলেছে।`,
      en: `Energy is the ability or capacity to do work. When you run, read, or ride a bicycle, your body consumes energy. In the exact same way, a car needs chemical or electrical energy from fuel or batteries to drive, and a lightbulb requires electrical energy to glow. Without energy, not a single process in the universe can take place.

The most magical law of energy is that it can neither be created out of nothing nor completely destroyed! It simply transforms from one form into another. When you switch on a ceiling fan, electrical energy transforms into motion; when wood burns in a campfire, stored chemical energy transforms into heat and glowing light.

Nearly all energy on Earth traces its origin back to the sun. Plants capture sunlight to grow food, which in turn nourishes animals and humans. Energy is a ceaseless, flowing river that powers every heartbeat and every galaxy.`,
    },
  },
  {
    id: 'physics-what-is-light',
    subjectId: 'physics',
    order: 5,
    title: {
      bn: 'আলো কী?',
      en: 'What is Light?',
    },
    content: {
      bn: `আলো হলো এমন এক ধরনের শক্তি যা আমাদের চোখকে দেখতে সাহায্য করে। অন্ধকার ঘরে চোখ খোলা থাকলেও আমরা কিছুই দেখতে পাই না, কারণ দেখার জন্য আলো অপরিহার্য। কোনো বস্তু থেকে আলো প্রতিফলিত হয়ে যখন আমাদের চোখের রেটিনায় এসে পড়ে, তখনই আমাদের মস্তিষ্ক সেই বস্তুটির ছবি দেখতে পায়।

আলো মহাবিশ্বের সবচেয়ে দ্রুতগতির দূত! শূন্যস্থানে আলোর গতি প্রতি সেকেন্ডে প্রায় ৩ লাখ কিলোমিটার। এই অবিশ্বাস্য গতিতে আলো মাত্র ১ সেকেন্ডে পৃথিবীর চারপাশে সাতবারেরও বেশি ঘুরে আসতে পারে। সূর্য থেকে পৃথিবীর দূরত্ব প্রায় ১৫ কোটি কিলোমিটার, তবুও সূর্যের আলো আমাদের কাছে পৌঁছাতে সময় নেয় মাত্র সোয়া আট মিনিট।

সূর্যের যে আলোকে আমরা সাদা দেখি, তার ভেতরে লুকিয়ে আছে রংধনুর সাতটি অপূর্ব রং — বেগুনি, নীল, আসমানি, সবুজ, হলুদ, কমলা ও লাল। প্রিজম কিংবা বৃষ্টির ফোঁটার ভেতর দিয়ে যাওয়ার সময় এই রংগুলো আলাদা হয়ে ছড়িয়ে পড়ে। আলো শুধু অন্ধকার দূর করে না, এটি আমাদের পৃথিবীকে রঙিন ও জীবন্ত করে তোলে।`,
      en: `Light is a brilliant form of energy that makes sight possible. In a pitch-black room, your eyes are fully functional yet you see nothing, because vision requires light. When light bounces off an object and enters your eyes, your brain turns those signals into vivid pictures.

Light is the ultimate speed champion of the cosmos! Traveling through empty space at roughly 300,000 kilometers per second, a ray of light could circle the entire Earth more than seven times in the blink of an eye. Even though the sun is 150 million kilometers away, its sunlight reaches your face in just about eight minutes.

The sunlight that looks clear or white to us actually carries all seven colors of the rainbow — red, orange, yellow, green, blue, indigo, and violet. When light passes through raindrops or glass prisms, it splits apart into this magical spectrum. Light doesn't just banish darkness; it paints the world in glorious color.`,
    },
  },
];

export const CREATURES: Creature[] = [
  {
    id: 'lion',
    name: {
      bn: 'সিংহ',
      en: 'Lion',
    },
    scientificName: 'Panthera leo',
    icon: '🦁',
    animalType: 'quadruped',
    imageUrl: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Mammalia · Carnivora',
    categoryTag: { bn: 'স্তন্যপায়ী • প্রাইম শিকারী', en: 'Mammalia · Prime Predator' },
    biodata: {
      lifespan: {
        bn: 'বুনো পরিবেশে ১০-১৪ বছর, চিড়িয়াখানায় প্রায় ২০ বছর পর্যন্ত',
        en: '10-14 years in the wild, up to 20 years in captivity',
      },
      habitat: {
        bn: 'আফ্রিকার উন্মুক্ত সাভানা ও তৃণভূমি, এবং ভারতের গির জাতীয় উদ্যান',
        en: "African savannas and grasslands, and India's Gir National Park",
      },
      diet: {
        bn: 'মাংসাশী — প্রধানত জেব্রা, হরিণ, বুনো শুয়োর ও মহিষ শিকার করে',
        en: 'Carnivorous — primarily hunts zebras, antelopes, wildebeest, and buffalo',
      },
      socialLife: {
        bn: "দলবদ্ধ প্রাণী; এরা 'প্রাইড' (Pride) নামক বড় সামাজিক দলে বসবাস করে",
        en: 'Highly social; lives in family groups known as prides',
      },
      specialTraits: {
        bn: 'একমাত্র বিড়াল প্রজাতি যারা দলবেঁধে শিকার করে এবং পুরুষদের মাথায় বিশাল কেশর থাকে',
        en: 'The only cat species that hunts cooperatively in groups and features males with magnificent manes',
      },
    },
    interestingFacts: [
      {
        bn: 'একটি প্রাপ্তবয়স্ক সিংহের গর্জন এতটাই তীব্র যে তা প্রায় ৮ কিলোমিটার দূর থেকেও পরিষ্কার শোনা যায়।',
        en: "A lion's roar is so powerful that it can be clearly heard up to 8 kilometers (5 miles) away.",
      },
      {
        bn: 'সিংহ সারাদিনে প্রায় ১৮ থেকে ২০ ঘণ্টা ঘুমিয়ে বা বিশ্রাম নিয়ে শক্তি সঞ্চয় করে কাটায়।',
        en: 'Lions spend 18 to 20 hours a day resting and sleeping to conserve hunting energy.',
      },
      {
        bn: 'একটি প্রাইডের সিংহীরাই প্রায় ৯০ শতাংশ শিকারের মূল দায়িত্ব পালন করে থাকে।',
        en: 'Female lions (lionesses) do roughly 90% of the hunting for the entire pride.',
      },
      {
        bn: 'সিংহের চোখের বিশেষ পর্দা স্বল্প আলোতেও অত্যন্ত পরিষ্কার দেখতে সাহায্য করে, তাই এরা রাতে শিকার করতে বেশি পছন্দ করে।',
        en: 'Lions possess a reflective layer in their eyes that grants superb night vision for nocturnal hunting.',
      },
    ],
  },
  {
    id: 'human',
    name: {
      bn: 'মানুষ',
      en: 'Human',
    },
    scientificName: 'Homo sapiens',
    icon: '👤',
    animalType: 'human',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Mammalia · Primates',
    categoryTag: { bn: 'হোমিনিডি • বুদ্ধিমান প্রজাতি', en: 'Hominidae · Sapient Species' },
    biodata: {
      lifespan: {
        bn: 'গড়ে ৭০-৭৫ বছর (উন্নত স্বাস্থ্যসেবায় ৮০ বছরেরও বেশি)',
        en: 'Average 70-75 years (exceeding 80+ years with modern healthcare)',
      },
      habitat: {
        bn: 'পৃথিবীর প্রায় সব মহাদেশের বৈচিত্র্যময় পরিবেশ ও শহরে বিস্তার',
        en: 'Adaptable across virtually all global habitats, ecosystems, and urban centers',
      },
      diet: {
        bn: 'সর্বভুক (Omnivore) — শস্যদানা, শাকসবজি, ফলমূল, মাছ, মাংস ও দুগ্ধজাত খাদ্য',
        en: 'Omnivorous — grains, vegetables, fruits, meat, fish, and dairy',
      },
      socialLife: {
        bn: 'অত্যন্ত সামাজিক ও সহযোগিতাপরায়ণ; পরিবার, সমাজ, ভাষা ও সংস্কৃতির বন্ধনে আবদ্ধ',
        en: 'Deeply social and collaborative; organized into families, languages, and cultures',
      },
      specialTraits: {
        bn: 'উন্নত মস্তিষ্ক, জটিল ভাষা ব্যবহার, বিমূর্ত চিন্তা এবং উদ্ভাবনী যন্ত্র তৈরির অসাধারণ ক্ষমতা',
        en: 'Advanced brain capacity, complex spoken language, abstract reasoning, and tool creation',
      },
    },
    interestingFacts: [
      {
        bn: 'মানুষের মস্তিষ্কে প্রায় ৮৬ বিলিয়ন নিউরন রয়েছে, যা পৃথিবীর যেকোনো সুপারকম্পিউটারের চেয়েও বিস্ময়কর।',
        en: 'The human brain contains approximately 86 billion neurons, forming an unimaginably complex neural network.',
      },
      {
        bn: 'প্রতিটি মানুষের আঙুলের ছাপ (ফিঙ্গারপ্রিন্ট) এবং জিহ্বার ছাপ সম্পূর্ণ অনন্য; পৃথিবীতে কারও সাথে কারও হুবহু মেলে না।',
        en: 'Every human possesses a completely unique fingerprint and tongue print unmatched by anyone else on Earth.',
      },
      {
        bn: 'মানবদেহের সব রক্তনালী একসাথে জোড়া দিলে তা প্রায় ১ লাখ কিলোমিটার লম্বা হবে, যা দিয়ে পুরো পৃথিবীকে আড়াই বার জড়িয়ে ফেলা সম্ভব!',
        en: 'If all blood vessels in a human body were laid end to end, they would stretch nearly 100,000 km — wrapping Earth twice!',
      },
      {
        bn: 'মানুষ একমাত্র প্রাণী যারা আবেগ বা আনন্দ-বেদনার কারণে চোখের জল ফেলে কাঁদতে পারে।',
        en: 'Humans are the only known animal species whose emotional states trigger tearful crying.',
      },
    ],
  },
  {
    id: 'elephant',
    name: {
      bn: 'হাতি',
      en: 'Elephant',
    },
    scientificName: 'Loxodonta africana / Elephas maximus',
    icon: '🐘',
    animalType: 'quadruped',
    imageUrl: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Mammalia · Proboscidea',
    categoryTag: { bn: 'স্তন্যপায়ী • তৃণভোজী', en: 'Mammalia · Herbivore' },
    biodata: {
      lifespan: {
        bn: 'বুনো পরিবেশে ৬০ থেকে ৭০ বছর',
        en: '60 to 70 years in the wild',
      },
      habitat: {
        bn: 'আফ্রিকা ও এশিয়ার ঘন বনাঞ্চল, সাভানা এবং তৃণভূমি',
        en: 'Dense tropical forests, savannas, and river valleys across Africa and Asia',
      },
      diet: {
        bn: 'তৃণভোজী — ঘাস, গাছের পাতা, ডালপালা, গাছের ছাল ও বিভিন্ন ফলমূল',
        en: 'Herbivorous — grasses, leaves, branches, tree bark, and fruits',
      },
      socialLife: {
        bn: 'মাতৃতান্ত্রিক দল; সবচেয়ে অভিজ্ঞ ও বয়োজ্যেষ্ঠ মাদি হাতির নেতৃত্বে দলবদ্ধভাবে থাকে',
        en: 'Matriarchal society; led by the oldest and wisest female elephant',
      },
      specialTraits: {
        bn: 'বিশাল শুঁড় যাতে প্রায় ৪০,০০০ পেশী থাকে, যা দিয়ে যেমন গাছের ডাল উপড়ে ফেলতে পারে তেমনি একটি ছোট পিনও কুড়িয়ে নিতে পারে',
        en: 'A versatile trunk containing around 40,000 muscles, capable of uprooting trees or picking up a tiny peanut',
      },
    },
    interestingFacts: [
      {
        bn: 'হাতির স্মৃতিশক্তি প্রবাদপ্রতিম; এরা বহু বছর আগের পথঘাট, পানির উৎস এবং পুরনো সঙ্গীদের নিখুঁতভাবে মনে রাখতে পারে।',
        en: 'Elephants possess legendary long-term memory, accurately remembering watering holes and companions across decades.',
      },
      {
        bn: 'একটি প্রাপ্তবয়স্ক হাতি প্রতিদিন প্রায় ১৫০ কেজি খাবার এবং প্রায় ১০০ লিটার পানি পান করে।',
        en: 'An adult elephant can consume up to 150 kg (330 lbs) of vegetation and 100 liters of water in a single day.',
      },
      {
        bn: 'হাতি একমাত্র স্তন্যপায়ী প্রাণী যারা কখনও লাফাতে পারে না, তবে এরা পানিতে খুব সুন্দরভাবে ঘণ্টার পর ঘণ্টা সাঁতার কাটতে পারে।',
        en: 'Elephants are the only land mammals incapable of jumping, yet they are exceptional endurance swimmers.',
      },
      {
        bn: 'হাতিরা পায়ের পাতার মাধ্যমে মাটির অতি সূক্ষ্ম কম্পন অনুভব করে বহুদূরের অন্য হাতির বার্তা বুঝতে পারে।',
        en: 'Elephants communicate over miles by sensing deep seismic ground vibrations through specialized sensors in their feet.',
      },
    ],
  },
  {
    id: 'tiger',
    name: {
      bn: 'রয়েল বেঙ্গল টাইগার',
      en: 'Royal Bengal Tiger',
    },
    scientificName: 'Panthera tigris tigris',
    icon: '🐅',
    animalType: 'quadruped',
    imageUrl: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Mammalia · Carnivora',
    categoryTag: { bn: 'স্তন্যপায়ী • শীর্ষ শিকারী', en: 'Mammalia · Apex Predator' },
    biodata: {
      lifespan: {
        bn: 'বুনো পরিবেশে ১০-১২ বছর, আশ্রমে ১৫ বছর পর্যন্ত',
        en: '10-12 years in the wild, up to 15 years in protected reserves',
      },
      habitat: {
        bn: 'বাংলাদেশ ও ভারতের সুন্দরবনের ম্যানগ্রোভ বন, এবং উষ্ণমণ্ডলীয় চিরহরিৎ অরণ্য',
        en: 'Sundarbans mangrove forests of Bangladesh and India, tropical wet evergreen forests',
      },
      diet: {
        bn: 'মাংসাশী — চিত্রা হরিণ, বুনো শুয়োর, বানর ও মহিষ',
        en: 'Carnivorous — chital deer, wild boar, monkeys, and water buffalo',
      },
      socialLife: {
        bn: 'একাকী বসবাসকারী প্রাণী; নিজস্ব সীমানা কঠোরভাবে পাহারা দেয়',
        en: 'Solitary by nature; aggressively patrols large individual territories',
      },
      specialTraits: {
        bn: 'অন্যান্য মার্জার প্রজাতির মতো পানিকে ভয় না পেয়ে চমৎকার সাঁতার কাটে এবং নোনা পানিতেও শিকার ধরতে সক্ষম',
        en: 'Unlike most felids, tigers love water, swim effortlessly, and actively hunt across rivers and mangroves',
      },
    },
    interestingFacts: [
      {
        bn: 'প্রতিটি বাঘের চামড়ার ডোরাকাটা দাগ মানুষের আঙুলের ছাপের মতোই সম্পূর্ণ অনন্য; কোনো দুটি বাঘের দাগ এক নয়।',
        en: 'Every tiger has a unique stripe pattern as distinct as human fingerprints; no two tigers share the same coat.',
      },
      {
        bn: 'বাঘ রাতের অন্ধকারে মানুষের চেয়ে প্রায় ৬ গুণ বেশি ভালো দেখতে পায়।',
        en: 'Tigers boast night vision roughly six times sharper than human eyes.',
      },
      {
        bn: 'একটি রয়েল বেঙ্গল বাঘ এক লাফে প্রায় ৩০ থেকে ৩৫ ফুট দূরত্ব অতিক্রম করতে পারে।',
        en: 'A single leap of a Bengal tiger can cover up to 30 to 35 feet forward.',
      },
    ],
  },
  {
    id: 'blue-whale',
    name: {
      bn: 'নীল তিমি',
      en: 'Blue Whale',
    },
    scientificName: 'Balaenoptera musculus',
    icon: '🐋',
    animalType: 'marine',
    imageUrl: 'https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Mammalia · Cetacea',
    categoryTag: { bn: 'সামুদ্রিক স্তন্যপায়ী • বৃহত্তম প্রাণী', en: 'Marine Mammal · Largest Animal' },
    biodata: {
      lifespan: {
        bn: '৮০ থেকে ৯০ বছর (কিছু ক্ষেত্রে ১০০ বছরেরও বেশি)',
        en: '80 to 90 years (some individuals exceed 100 years)',
      },
      habitat: {
        bn: 'আর্কটিক ও অ্যান্টার্কটিকাসহ পৃথিবীর সকল উন্মুক্ত মহাসাগরে বিচরণ',
        en: 'Open oceanic pelagic waters worldwide, from polar waters to the tropics',
      },
      diet: {
        bn: 'ফিল্টার ফিডার — প্রতিদিন প্রায় ৪ টন ক্ষুদ্র ক্রিল (Krill) গ্রহণ করে',
        en: 'Filter feeder — consumes roughly 4 metric tons of tiny krill each day',
      },
      socialLife: {
        bn: 'একা বা ছোট জোড়ায় চলাচল করে; সমুদ্রজুড়ে গভীর নিম্ন কম্পাঙ্কের গানে যোগাযোগ করে',
        en: 'Travels alone or in loose pairs; communicates across ocean basins via deep infrasonic songs',
      },
      specialTraits: {
        bn: 'পৃথিবীর ইতিহাসের সর্বকালের বৃহত্তম প্রাণী; এর হৃদপিণ্ড একটি ছোট গাড়ির সমান এবং ওজন প্রায় ১৮০ টন',
        en: 'Largest known animal ever to exist; its heart is roughly the size of a compact car and its weight reaches 180 tonnes',
      },
    },
    interestingFacts: [
      {
        bn: 'নীল তিমির জিহ্বার ওজন একটি পূর্ণবয়স্ক হাতির সমান!',
        en: "A blue whale's tongue alone weighs as much as an entire adult elephant!",
      },
      {
        bn: 'নীল তিমির ডাক ১৮৮ ডেসিবেল পর্যন্ত পৌঁছায়, যা জেট ইঞ্জিনের চেয়েও তীব্র এবং শত শত মাইল দূর থেকে শোনা যায়।',
        en: 'Blue whale calls reach 188 decibels — louder than a jet engine — carrying for hundreds of ocean miles.',
      },
    ],
  },
  {
    id: 'falcon',
    name: {
      bn: 'পেরিগ্রিন বাজপাখি',
      en: 'Peregrine Falcon',
    },
    scientificName: 'Falco peregrinus',
    icon: '🦅',
    animalType: 'bird',
    imageUrl: 'https://images.unsplash.com/photo-1611689342806-0863700ce1e4?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Aves · Falconiformes',
    categoryTag: { bn: 'পাখি • দ্রুততম শিকারী', en: 'Aves · Fastest Predator' },
    biodata: {
      lifespan: {
        bn: 'বুনো পরিবেশে ১৫ থেকে ১৭ বছর',
        en: '15 to 17 years in wild conditions',
      },
      habitat: {
        bn: 'পর্বতমালা, উপকূলীয় খাঁড়া পাহাড় এবং আধুনিক শহরের সুউচ্চ আকাশচুম্বী দালানকোঠা',
        en: 'Mountain cliffs, coastal gorges, river valleys, and modern city skyscrapers',
      },
      diet: {
        bn: 'মাঝারি আকারের পাখি (কবুতর, হাঁস ও পরিযায়ী পাখি) আকাশে উড়ন্ত অবস্থায় শিকার',
        en: 'Medium-sized avian prey captured directly in mid-flight',
      },
      socialLife: {
        bn: 'আজীবন একসঙ্গী (Monogamous) জোড়ায় বাঁচে এবং একই বাসা বংশ পরম্পরায় ব্যবহার করে',
        en: 'Monogamous pairs that mate for life and return to identical nesting ledges',
      },
      specialTraits: {
        bn: 'পৃথিবীর দ্রুততম গতিসম্পন্ন জীব; শিকার ধরতে আকাশ থেকে তীব্র ডাইভ (Stoop) দেওয়ার সময় গতিবেগ ঘণ্টায় ৩৯০ কিমি ছাড়িয়ে যায়',
        en: 'Fastest living creature on planet Earth; diving stoops reach speeds exceeding 390 km/h (240 mph)',
      },
    },
    interestingFacts: [
      {
        bn: 'উচ্চগতির ডাইভের সময় তীব্র বাতাসের চাপে যাতে ফুসফুস ফেটে না যায় সেজন্য এদের নাসারন্ধ্রে বিশেষ খাঁজকাটা টিউবারকল বা বাতাস নিয়ন্ত্রক খাঁচা থাকে।',
        en: "Its nostrils feature specialized baffling tubercles to regulate airflow and protect lungs from pressure during 390 km/h dives.",
      },
      {
        bn: 'বাজপাখি এক সেকেন্ডে চোখ প্রায় ১২৯ বার রিফ্রেশ করতে পারে, যা মানুষের দৃষ্টিশক্তির গতির তুলনায় বহুগুণ বেশি।',
        en: 'A falcon processes visual input at 129 frames per second, allowing pinpoint targeting during supersonic dives.',
      },
    ],
  },
  {
    id: 'panda',
    name: {
      bn: 'দৈত্যাকার পান্ডা',
      en: 'Giant Panda',
    },
    scientificName: 'Ailuropoda melanoleuca',
    icon: '🐼',
    animalType: 'quadruped',
    imageUrl: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Mammalia · Carnivora',
    categoryTag: { bn: 'স্তন্যপায়ী • বাঁশভোজী ভল্লুক', en: 'Mammalia · Folivore Bear' },
    biodata: {
      lifespan: {
        bn: 'বুনো পরিবেশে ২০ বছর, সংরক্ষিত আশ্রমে ৩০ বছর পর্যন্ত',
        en: 'Around 20 years in nature, up to 30+ years in conservation sanctuaries',
      },
      habitat: {
        bn: 'দক্ষিণ-পশ্চিম চীনের উঁচু পাহাড়ি অঞ্চলের বাঁশবন ও নাতিশীতোষ্ণ বনভূমি',
        en: 'Bamboo-rich mountain ranges of southwestern China (Sichuan, Shaanxi, and Gansu)',
      },
      diet: {
        bn: 'নিরামিষভোজী ভল্লুক — এদের খাদ্যের ৯৯% অংশই হলো তাজা বাঁশ ও বাঁশের কচি পাতা',
        en: 'Herbivorous bear — 99% of its dietary intake consists of fresh bamboo culms and shoots',
      },
      socialLife: {
        bn: 'শান্ত ও একাকী স্বভাবের; গন্ধ এবং বৃক্ষে চিহ্ন এঁকে নিজেদের উপস্থিতি প্রকাশ করে',
        en: 'Solitary and peaceful; communicates through scent markings and vocal chirps',
      },
      specialTraits: {
        bn: 'হাতের কব্জিতে একটি অতিরিক্ত পরিবর্তিত হাড় থাকে যা "ছদ্ম বুড়ো আঙুল" (Pseudo-thumb) হিসেবে কাজ করে এবং বাঁশের কঞ্চি ধরে রাখতে সাহায্য করে',
        en: 'An elongated radial sesamoid wrist bone functions as an opposable pseudo-thumb for gripping bamboo stalks',
      },
    },
    interestingFacts: [
      {
        bn: 'একটি পূর্ণবয়স্ক পান্ডা তার প্রতিদিনের পুষ্টির চাহিদা মেটাতে দিনে প্রায় ১২ থেকে ৩৮ কেজি বাঁশ চিবিয়ে খায়!',
        en: 'An adult panda spends up to 12 hours a day chewing through 12 to 38 kilograms of fresh bamboo.',
      },
      {
        bn: 'জন্মের সময় একটি পান্ডার বাচ্চা এতটাই ক্ষুদ্র হয় যে তার ওজন থাকে মাত্র ১০০ গ্রাম — একটি মাখনের লাঠির সমান!',
        en: 'Newborn panda cubs weigh only about 100 grams (1/900th the weight of their mothers) — roughly the size of a stick of butter.',
      },
    ],
  },
  {
    id: 'cheetah',
    name: {
      bn: 'চিতাবাঘ (চিতা)',
      en: 'Cheetah',
    },
    scientificName: 'Acinonyx jubatus',
    icon: '🐆',
    animalType: 'quadruped',
    imageUrl: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Mammalia · Felidae',
    categoryTag: { bn: 'স্তন্যপায়ী • স্থলভাগের দ্রুততম প্রাণী', en: 'Mammalia · Land Speed Record' },
    biodata: {
      lifespan: {
        bn: 'বুনো পরিবেশে ১০-১২ বছর',
        en: '10 to 12 years in wild habitats',
      },
      habitat: {
        bn: 'পূর্ব ও দক্ষিণ আফ্রিকার উন্মুক্ত সাভানা তৃণভূমি ও অর্ধ-মরুভূমি',
        en: 'Open savannas, grasslands, and semi-arid terrain across eastern and southern Africa',
      },
      diet: {
        bn: 'মাংসাশী — ছোট ও মাঝারি আকারের কৃষ্ণসার হরিণ, থমসন গজেল ও বুনো খরগোশ',
        en: 'Carnivorous — Thomson gazelles, impalas, springboks, and hares',
      },
      socialLife: {
        bn: 'মাদি চিতা একা থাকে, তবে পুরুষ চিতারা ভাইদের সাথে দল (Coalition) গড়ে থাকে',
        en: 'Females are solitary; male brothers often form long-lasting lifelong coalitions',
      },
      specialTraits: {
        bn: 'মাত্র ৩ সেকেন্ডে ০ থেকে ১০০ কিমি/ঘণ্টা গতি তুলতে পারে — কোনো স্পোর্টস কারের চেয়েও দ্রুত ত্বরণ!',
        en: 'Accelerates from 0 to 100 km/h (62 mph) in just 3 seconds — faster than most modern supercars',
      },
    },
    interestingFacts: [
      {
        bn: 'দৌড়ের সময় চোখের নিচে থাকা কালো "অশ্রু রেখা" সূর্যের চোখ ধাঁধানো আলো প্রতিফলিত হতে বাধা দেয় এবং লক্ষ্য ঠিক রাখতে সাহায্য করে।',
        en: 'Iconic black tear-line facial markings absorb sunlight and reduce glare while hunting in broad daylight.',
      },
      {
        bn: 'অন্যান্য বিড়াল প্রজাতির নখ যেমন পুরোপুরি ভেতরে ঢোকানো যায়, চিতার নখ দৌড়ের সময় ট্র্যাক অ্যান্ড ফিল্ডের স্পাইক জুতোর মতো মাটিতে গ্রিপ তৈরি করে।',
        en: 'Cheetah claws are semi-retractable, functioning like athletic running spikes to maintain extreme grip at high speed.',
      },
    ],
  },
  {
    id: 'chimpanzee',
    name: {
      bn: 'শিম্পাঞ্জি (প্রাইমেট)',
      en: 'Chimpanzee',
    },
    scientificName: 'Pan troglodytes',
    icon: '🐒',
    animalType: 'human',
    imageUrl: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Mammalia · Primates',
    categoryTag: { bn: 'হোমিনিডি • বুদ্ধিমান প্রাইমেট', en: 'Hominidae · Intelligent Primate' },
    biodata: {
      lifespan: {
        bn: 'বুনো পরিবেশে ৩৩-৪০ বছর, সংরক্ষিত আশ্রমে ৬০ বছর পর্যন্ত',
        en: '33 to 40 years in the wild, up to 60 years in sanctuaries',
      },
      habitat: {
        bn: 'মধ্য ও পশ্চিম আফ্রিকার গ্রীষ্মমণ্ডলীয় আর্দ্র চিরহরিৎ বন ও সাভানা বনাঞ্চল',
        en: 'Tropical rainforests and savanna woodlands of Central and West Africa',
      },
      diet: {
        bn: 'সর্বভুক — ফলমূল, পাতা, বাকল, মধু, বীজ এবং মাঝে মাঝে ছোট প্রাণী',
        en: 'Omnivorous — fruits, leaves, bark, honey, seeds, and small animals',
      },
      socialLife: {
        bn: 'উচ্চমাত্রায় সামাজিক ও সম্প্রদায়ভিত্তিক দলে (Community) একত্রে বাস করে',
        en: 'Fission-fusion communities with intricate social hierarchies and alliances',
      },
      specialTraits: {
        bn: 'মানুষের সাথে প্রায় ৯৮.৭% ডিএনএ মিল রয়েছে; কাঠি দিয়ে উইপোকা শিকার ও পাথরের হাতুড়ি দিয়ে বাদাম ভাঙার মতো জটিল যন্ত্র উদ্ভাবন করতে সক্ষম',
        en: 'Shares ~98.7% DNA with humans; capable of tool making, empathy, and sign language learning',
      },
    },
    interestingFacts: [
      {
        bn: 'শিম্পাঞ্জিরা চিকিৎসার জন্য জঙ্গলের নির্দিষ্ট ভেষজ পাতা চিবিয়ে নিজেদের পেটের পরজীবী নিরাময় করতে পারে।',
        en: 'Chimpanzees practice self-medication by selectively ingesting medicinal bitter leaves to expel intestinal parasites.',
      },
      {
        bn: 'মানুষের মতো শিম্পাঞ্জিদেরও মুখে হাসি, সুড়সুড়ি লাগা এবং গভীর দুঃখ-বেদনার অনুভূতি প্রকাশ পায়।',
        en: 'Chimpanzees display laughter when tickled, mourn loss, and smile to convey peace and friendship.',
      },
    ],
  },
];

/**
 * Optimal single-angle visual data for each creature.
 * Animals use full side profile for anatomical silhouette visibility;
 * Humans use frontal portrait for facial and upright bipedal recognition.
 */
export const CREATURE_OPTIMAL_VIEWS: Record<string, CreatureOptimalView> = {
  lion: {
    angleType: 'side',
    angleLabel: { bn: 'পার্শ্ব দৃশ্য (Side Profile)', en: 'Side Profile' },
    imageUrl: 'https://images.unsplash.com/photo-1534188753412-3e26d0d618d6?auto=format&fit=crop&q=80&w=800',
    observationNote: {
      bn: 'পার্শ্ব দৃশ্য: কেশরের পূর্ণ বিস্তৃতি, পেশীবহুল বক্ষপিঞ্জর, শক্তিশালী মেরুদণ্ড ও লেজের গুচ্ছ এক নজরে স্পষ্ট ফুটে ওঠে।',
      en: 'Side Profile: Full mane cascade, muscular thoracic frame, feline vertebral posture, and tail tuft clearly visible.',
    },
  },
  human: {
    angleType: 'front',
    angleLabel: { bn: 'সম্মুখ দৃশ্য (Front View)', en: 'Front View' },
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
    observationNote: {
      bn: 'সম্মুখ দৃশ্য: মানুষের ক্ষেত্রে মুখের অভিব্যক্তি, দ্বিনেত্র দৃষ্টি এবং স্বাভাবিক ভারসাম্যের শারীরিক গঠন সামনে থেকেই নিখুঁতভাবে বোঝা যায়।',
      en: 'Front View: Human expressive facial symmetry, binocular gaze, and upright bipedal posture are best recognized from the front.',
    },
  },
  elephant: {
    angleType: 'side',
    angleLabel: { bn: 'পার্শ্ব দৃশ্য (Side Profile)', en: 'Side Profile' },
    imageUrl: 'https://images.unsplash.com/photo-1564760055775-d63b17a55c44?auto=format&fit=crop&q=80&w=800',
    observationNote: {
      bn: 'পার্শ্ব দৃশ্য: হাতির সুবিশাল দেহকাঠামো, চার স্তম্ভের মতো শক্তিশালী পা, দাঁত এবং দীর্ঘ শুঁড়ের পূর্ণ গঠন এক নজরে স্পষ্ট দেখা যায়।',
      en: 'Side Profile: Massive skeletal frame, four columnar weight-bearing limbs, ivory tusk, and prehensile trunk in full relief.',
    },
  },
  tiger: {
    angleType: 'side',
    angleLabel: { bn: 'পার্শ্ব দৃশ্য (Side Profile)', en: 'Side Profile' },
    imageUrl: 'https://images.unsplash.com/photo-1552410260-0fd9b577afa6?auto=format&fit=crop&q=80&w=800',
    observationNote: {
      bn: 'পার্শ্ব দৃশ্য: প্রতিটি অনন্য ডোরাকাটা প্যাটার্ন, দীর্ঘ নমনীয় দেহ এবং ৩৫ ফুট লাফ দেওয়ার পেশীবহুল শারীরিক গঠন পূর্ণাঙ্গভাবে দৃশ্যমান।',
      en: 'Side Profile: Disruptive stripe cadence, elongated agile body, and powerful leap biomechanics in full display.',
    },
  },
  'royal-bengal-tiger': {
    angleType: 'side',
    angleLabel: { bn: 'পার্শ্ব দৃশ্য (Side Profile)', en: 'Side Profile' },
    imageUrl: 'https://images.unsplash.com/photo-1552410260-0fd9b577afa6?auto=format&fit=crop&q=80&w=800',
    observationNote: {
      bn: 'পার্শ্ব দৃশ্য: প্রতিটি অনন্য ডোরাকাটা প্যাটার্ন, দীর্ঘ নমনীয় দেহ এবং ৩৫ ফুট লাফ দেওয়ার পেশীবহুল শারীরিক গঠন পূর্ণাঙ্গভাবে দৃশ্যমান।',
      en: 'Side Profile: Disruptive stripe cadence, elongated agile body, and powerful leap biomechanics in full display.',
    },
  },
  'blue-whale': {
    angleType: 'side',
    angleLabel: { bn: 'পার্শ্ব দৃশ্য (Side Profile)', en: 'Side Profile' },
    imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800',
    observationNote: {
      bn: 'পার্শ্ব দৃশ্য: ১০০ ফুট দীর্ঘ হাইড্রোডাইনামিক মসৃণ দেহরেখা ও শক্তি সঞ্চালনকারী শক্তিশালী লেজের ফ্লুক পূর্ণাকারে দৃশ্যমান।',
      en: 'Side Profile: Entire 100-foot hydrodynamic spindle silhouette and powerful horizontal fluke propulsion visible.',
    },
  },
  whale: {
    angleType: 'side',
    angleLabel: { bn: 'পার্শ্ব দৃশ্য (Side Profile)', en: 'Side Profile' },
    imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&q=80&w=800',
    observationNote: {
      bn: 'পার্শ্ব দৃশ্য: ১০০ ফুট দীর্ঘ হাইড্রোডাইনামিক মসৃণ দেহরেখা ও শক্তি সঞ্চালনকারী শক্তিশালী লেজের ফ্লুক পূর্ণাকারে দৃশ্যমান।',
      en: 'Side Profile: Entire 100-foot hydrodynamic spindle silhouette and powerful horizontal fluke propulsion visible.',
    },
  },
  falcon: {
    angleType: 'side',
    angleLabel: { bn: 'পার্শ্ব দৃশ্য (Side Profile)', en: 'Side Profile' },
    imageUrl: 'https://images.unsplash.com/photo-1582845512747-e42001c95638?auto=format&fit=crop&q=80&w=800',
    observationNote: {
      bn: 'পার্শ্ব দৃশ্য: শিকারী বাঁকানো ঠোঁট, গভীর দৃষ্টি, ডানার পালকের স্তর এবং ক্ষিপ্রতার প্রতীক টিয়ার-ড্রপ শারীরিক গঠন।',
      en: 'Side Profile: Hooked raptorial beak, acute predatory eye, layered flight feathers, and teardrop aerodynamic contour.',
    },
  },
  panda: {
    angleType: 'side',
    angleLabel: { bn: 'পার্শ্ব দৃশ্য (Side Profile)', en: 'Side Profile' },
    imageUrl: 'https://images.unsplash.com/photo-1527118732049-c88155f2107c?auto=format&fit=crop&q=80&w=800',
    observationNote: {
      bn: 'পার্শ্ব দৃশ্য: স্বতন্ত্র সাদা-কালো রঙের বিন্যাস, নিচু মাধ্যাকর্ষণ দেহের ভারসাম্য এবং স্বাভাবিক অঙ্গভঙ্গি স্পষ্ট দেখা যায়।',
      en: 'Side Profile: Iconic black-and-white coat pattern distribution, sturdy low-slung body, and natural relaxed posture.',
    },
  },
  cheetah: {
    angleType: 'side',
    angleLabel: { bn: 'পার্শ্ব দৃশ্য (Side Profile)', en: 'Side Profile' },
    imageUrl: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=800',
    observationNote: {
      bn: 'পার্শ্ব দৃশ্য: পৃথিবীর দ্রুততম স্থলপ্রাণীর অ্যারোডাইনামিক শরীর, ডিপ রিবকেজ, সরু কোমর এবং ভারসাম্য রক্ষাকারী লম্বা লেজ।',
      en: 'Side Profile: Aerodynamic sprinter build, deep oxygenating ribcage, narrow waist, and long counterbalancing tail.',
    },
  },
  chimpanzee: {
    angleType: 'front',
    angleLabel: { bn: 'সম্মুখ দৃশ্য (Front View)', en: 'Front View' },
    imageUrl: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&q=80&w=800',
    observationNote: {
      bn: 'সম্মুখ দৃশ্য: বানর ও শিম্পাঞ্জির মতো প্রাইমেটদের ক্ষেত্রে মানুষের মতোই মুখের অভিব্যক্তি, বুদ্ধিদীপ্ত চোখ এবং বসার স্বাভাবিক রূপ সামনে থেকেই নিখুঁতভাবে বোঝা যায়।',
      en: 'Front View: Primates and chimpanzees are best recognized from the front, clearly displaying expressive faces, ocular focus, and seated posture.',
    },
  },
  monkey: {
    angleType: 'front',
    angleLabel: { bn: 'সম্মুখ দৃশ্য (Front View)', en: 'Front View' },
    imageUrl: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&q=80&w=800',
    observationNote: {
      bn: 'সম্মুখ দৃশ্য: বানর ও শিম্পাঞ্জির মতো প্রাইমেটদের ক্ষেত্রে মানুষের মতোই মুখের অভিব্যক্তি, বুদ্ধিদীপ্ত চোখ এবং বসার স্বাভাবিক রূপ সামনে থেকেই নিখুঁতভাবে বোঝা যায়।',
      en: 'Front View: Primates and chimpanzees are best recognized from the front, clearly displaying expressive faces, ocular focus, and seated posture.',
    },
  },
};

/**
 * Retrieve optimal view data for a creature ID
 */
export const getCreatureOptimalView = (id: string): CreatureOptimalView => {
  if (!id) return CREATURE_OPTIMAL_VIEWS.lion;
  const direct = CREATURE_OPTIMAL_VIEWS[id];
  if (direct) return direct;

  const normalized = id.toLowerCase().trim();
  if (CREATURE_OPTIMAL_VIEWS[normalized]) return CREATURE_OPTIMAL_VIEWS[normalized];

  const matchedKey = Object.keys(CREATURE_OPTIMAL_VIEWS).find(
    k => normalized.includes(k) || k.includes(normalized)
  );
  if (matchedKey) return CREATURE_OPTIMAL_VIEWS[matchedKey];

  return CREATURE_OPTIMAL_VIEWS.lion;
};

/**
 * Retrieve optimal angle image URL for a creature ID
 */
export const getCreatureImage = (id: string): string => {
  return getCreatureOptimalView(id).imageUrl;
};

export const CREATURE_IMAGES: Record<string, string> = {
  lion: CREATURE_OPTIMAL_VIEWS.lion.imageUrl,
  human: CREATURE_OPTIMAL_VIEWS.human.imageUrl,
  elephant: CREATURE_OPTIMAL_VIEWS.elephant.imageUrl,
  tiger: CREATURE_OPTIMAL_VIEWS.tiger.imageUrl,
  'royal-bengal-tiger': CREATURE_OPTIMAL_VIEWS['royal-bengal-tiger'].imageUrl,
  'blue-whale': CREATURE_OPTIMAL_VIEWS['blue-whale'].imageUrl,
  whale: CREATURE_OPTIMAL_VIEWS.whale.imageUrl,
  falcon: CREATURE_OPTIMAL_VIEWS.falcon.imageUrl,
  panda: CREATURE_OPTIMAL_VIEWS.panda.imageUrl,
  cheetah: CREATURE_OPTIMAL_VIEWS.cheetah.imageUrl,
};

