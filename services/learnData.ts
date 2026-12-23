import type { Subject, SubjectTopic, Creature, CreatureOptimalView } from '../types';
import { PHYSICS_TOPICS, PHYSICS_LEVELS } from './physicsCurriculumData';

export { PHYSICS_LEVELS };

/**
 * Learn Section Data: Subjects, Topics, and Creatures
 * Languages provided: Bengali ('bn') and English ('en')
 */

export const SUBJECTS: Subject[] = [
  {
    id: 'physics',
    title: {
      bn: 'ফিজিক্স',
      en: 'Physics',
      ru: 'Физика',
      es: 'Física',
      zh: '物理学',
      hi: 'भौतिकी',
      ar: 'الفيزياء',
      fr: 'Physique',
      pt: 'Física',
      de: 'Physik',
      ja: '物理学',
      ko: '물리학',
    },
    icon: '⚛️',
    description: {
      bn: 'আমাদের চারপাশের জগৎ কীভাবে কাজ করে — বল, গতি, আলো, শব্দ, তাপ — এই সবকিছুর রহস্য জানার বিজ্ঞান।',
      en: 'The science of how our universe works — uncovering the mysteries of force, motion, light, sound, and energy.',
      ru: 'Наука о том, как устроена наша Вселенная — раскрытие тайн силы, движения, света, звука и энергии.',
      es: 'La ciencia de cómo funciona nuestro universo: descubriendo los misterios de la fuerza, el movimiento, la luz, el sonido y la energía.',
      zh: '探索宇宙如何运作的科学——揭开力、运动、光、声音和能量的奥秘。',
      hi: 'हमारा ब्रह्मांड कैसे काम करता है इसका विज्ञान — बल, गति, प्रकाश, ध्वनि और ऊर्जा के रहस्यों को उजागर करना।',
      ar: 'علم كيف يعمل كوننا — كشف أسرار القوة والحركة والضوء والصوت والطاقة.',
      fr: 'La science du fonctionnement de notre univers — percer les mystères de la force, du mouvement, de la lumière, du son et de l’énergie.',
      pt: 'A ciência de como nosso universo funciona — desvendando os mistérios da força, movimento, luz, som e energia.',
      de: 'Die Wissenschaft davon, wie unser Universum funktioniert — die Geheimnisse von Kraft, Bewegung, Licht, Schall und Energie entschlüsseln.',
      ja: '私たちの宇宙がどのように機能するかを解明する科学 — 力、運動、光、音、エネルギーの謎を解き明かします。',
      ko: '우주가 어떻게 작동하는지 밝히는 과학 — 힘, 운동, 빛, 소리, 에너지의 신비를 탐구합니다.',
    },
  },
  {
    id: 'chemistry',
    title: {
      bn: 'কেমিস্ট্রি',
      en: 'Chemistry',
      ru: 'Химия',
      es: 'Química',
      zh: '化学',
      hi: 'रसायन विज्ञान',
      ar: 'الكيمياء',
      fr: 'Chimie',
      pt: 'Química',
      de: 'Chemie',
      ja: '化学',
      ko: '화학',
    },
    icon: '🧪',
    description: {
      bn: 'পদার্থের গঠন, উপাদান এবং রূপান্তরের বিজ্ঞান। অনু-পরমাণু মিলে কীভাবে আমাদের চেনা পৃথিবী তৈরি হলো, তা জানার সহজ পাঠ।',
      en: 'The study of matter, substances, and transformations. Discover how atoms and molecules combine to build everything around us.',
      ru: 'Изучение материи, веществ и их превращений. Узнайте, как атомы и молекулы соединяются, создавая всё вокруг нас.',
      es: 'El estudio de la materia, las sustancias y sus transformaciones. Descubre cómo los átomos y moléculas forman todo lo que nos rodea.',
      zh: '研究物质、成分及其转化的科学。探索原子和分子如何结合并构建我们周围的一切。',
      hi: 'पदार्थ, तत्वों और उनके रूपांतरण का विज्ञान। जानें कि परमाणु और अणु मिलकर हमारे चारों ओर की दुनिया का निर्माण कैसे करते हैं।',
      ar: 'دراسة المادة والعناصر وتحولاتها. اكتشف كيف تتحد الذرات والجزيئات لبناء كل شيء حولنا.',
      fr: 'L’étude de la matière, des substances et de leurs transformations. Découvrez comment les atomes et les molécules s’assemblent.',
      pt: 'O estudo da matéria, substâncias e transformações. Descubra como átomos e moléculas se combinam para formar tudo ao nosso redor.',
      de: 'Die Lehre von Materie, Stoffen und Umwandlungen. Entdecken Sie, wie Atome und Moleküle alles um uns herum aufbauen.',
      ja: '物質、成分、そしてその変化を研究する科学。原子や分子がどのように結びついて世界を作っているのかを学びます。',
      ko: '물질, 성분 및 변환에 대한 과학. 원자와 분자가 결합하여 우리 주변의 모든 것을 만드는 과정을 알아봅니다.',
    },
  },
  {
    id: 'biology',
    title: {
      bn: 'বায়োলজি',
      en: 'Biology',
      ru: 'Биология',
      es: 'Biología',
      zh: '生物学',
      hi: 'जीव विज्ञान',
      ar: 'علم الأحياء',
      fr: 'Biologie',
      pt: 'Biologia',
      de: 'Biologie',
      ja: '生物学',
      ko: '생물학',
    },
    icon: '🧬',
    description: {
      bn: 'জীবজগতের জীবনপ্রবাহের বিজ্ঞান। ক্ষুদ্র কোষ থেকে বিশাল তিমি আর মানবদেহের বিস্ময়কর কার্যক্রম জানার চমৎকার ক্ষেত্র।',
      en: 'The science of living organisms and life. Explore how cells, plants, animals, and the human body breathe, grow, and thrive.',
      ru: 'Наука о живых организмах и жизни. Исследуйте, как клетки, растения, животные и тело человека дышат, растут и развиваются.',
      es: 'La ciencia de los seres vivos y la vida. Explora cómo las células, plantas, animales y el cuerpo humano crecen y prosperan.',
      zh: '研究生命与生物体的科学。探索细胞、植物、动物和人体如何呼吸、生长与繁衍。',
      hi: 'जीवित जीवों और जीवन का विज्ञान। जानें कि कोशिकाएं, पौधे, जानवर और मानव शरीर कैसे सांस लेते हैं, बढ़ते हैं और फलते-फूलते हैं।',
      ar: 'علم الكائنات الحية والحياة. استكشف كيف تتنفس الخلايا والنباتات والحيوانات وجسم الإنسان وتنمو وتزدهر.',
      fr: 'La science des organismes vivants et de la vie. Explorez comment les cellules, les plantes, les animaux et le corps humain évoluent.',
      pt: 'A ciência dos organismos vivos e da vida. Explore como células, plantas, animais e o corpo humano respiram, crescem e prosperam.',
      de: 'Die Wissenschaft der lebenden Organismen. Erforschen Sie, wie Zellen, Pflanzen, Tiere und der menschliche Körper wachsen und gedeihen.',
      ja: '生命と生物の科学。細胞、植物、動物、そして人体がどのように呼吸し、成長し、生きているのかを探求します。',
      ko: '생명체와 생명의 과학. 세포, 식물, 동물, 인체가 어떻게 호흡하고 성장하며 살아가는지 탐구합니다.',
    },
  },
  {
    id: 'space',
    title: {
      bn: 'স্পেস অ্যান্ড অ্যাস্ট্রোনমি',
      en: 'Space & Astronomy',
      ru: 'Космос и астрономия',
      es: 'Espacio y Astronomía',
      zh: '太空与天文学',
      hi: 'अंतरिक्ष और खगोल विज्ञान',
      ar: 'الفضاء وعلم الفلك',
      fr: 'Espace et Astronomie',
      pt: 'Espaço e Astronomia',
      de: 'Weltraum & Astronomie',
      ja: '宇宙と天文学',
      ko: '우주 및 천문학',
    },
    icon: '🚀',
    description: {
      bn: 'পৃথিবীর বায়ুমণ্ডলের বাইরের অপার মহাবিশ্বের সন্ধান। গ্রহ, নক্ষত্র, ব্ল্যাক হোল আর ছায়াপথের রোমাঞ্চকর সব রহস্য।',
      en: "Journey beyond Earth's atmosphere to uncover the wonders of planets, distant stars, black holes, and vast galaxies.",
      ru: 'Путешествие за пределы атмосферы Земли к чудесам планет, далёких звёзд, чёрных дыр и необъятных галактик.',
      es: 'Viaja más allá de la atmósfera terrestre para descubrir las maravillas de los planetas, estrellas lejanas, agujeros negros y galaxias.',
      zh: '超越地球大气层的探索之旅，揭开行星、遥远恒星、黑洞和浩瀚星系的奇妙奥秘。',
      hi: 'पृथ्वी के वायुमंडल से परे ग्रहों, दूर के तारों, ब्लैक होल और विशाल आकाशगंगाओं के रहस्यों की रोमांचक खोज।',
      ar: 'رحلة خارج الغلاف الجوي للأرض لاكتشاف عجائب الكواكب والنجوم البعيدة والثقوب السوداء والمجرات الشاسعة.',
      fr: 'Voyagez au-delà de l’atmosphère terrestre pour découvrir les merveilles des planètes, des étoiles lointaines, des trous noirs et des galaxies.',
      pt: 'Viaje além da atmosfera da Terra para descobrir as maravilhas dos planetas, estrelas distantes, buracos negros e vastas galáxias.',
      de: 'Reisen Sie über die Erdatmosphäre hinaus, um die Wunder von Planeten, fernen Sternen, Schwarzen Löchern und Galaxien zu entdecken.',
      ja: '地球の大気圏を越えて、惑星、遠い恒星、ブラックホール、そして広大な銀河の驚異を解き明かす旅。',
      ko: '지구 대기권을 넘어 행성, 머나먼 별, 블랙홀, 광활한 은하계의 경이로움을 발견하는 여정.',
    },
  },
  {
    id: 'computer-science',
    title: {
      bn: 'কম্পিউটার সায়েন্স',
      en: 'Computer Science',
      ru: 'Информатика',
      es: 'Ciencias de la Computación',
      zh: '计算机科学',
      hi: 'कंप्यूटर विज्ञान',
      ar: 'علوم الحاسوب',
      fr: 'Informatique',
      pt: 'Ciência da Computação',
      de: 'Informatik',
      ja: 'コンピュータ科学',
      ko: '컴퓨터 과학',
    },
    icon: '💻',
    description: {
      bn: 'তথ্যপ্রযুক্তি, কোডিং এবং আধুনিক ডিজিটাল দুনিয়ার চালিকাশক্তি। অ্যালগরিদম কীভাবে কাজ করে আর কম্পিউটার কীভাবে চিন্তা করে তা জানার বিজ্ঞান।',
      en: 'The driving force behind modern digital life. Understand how algorithms work, how code is written, and how computers think.',
      ru: 'Движущая сила современного цифрового мира. Узнайте, как работают алгоритмы, пишется код и мыслят компьютеры.',
      es: 'La fuerza impulsora detrás de la vida digital moderna. Comprende cómo funcionan los algoritmos, el código y las computadoras.',
      zh: '现代数字生活的核心驱动力。了解算法如何运作、代码如何编写以及计算机如何思考。',
      hi: 'आधुनिक डिजिटल दुनिया की प्रेरक शक्ति। समझें कि एल्गोरिदम कैसे काम करते हैं, कोडिंग कैसे होती है और कंप्यूटर कैसे सोचते हैं।',
      ar: 'القوة الدافعة وراء الحياة الرقمية الحديثة. افهم كيف تعمل الخوارزميات وكيف تُكتب البرمجيات وكيف تفكر الحواسيب.',
      fr: 'Le moteur de la vie numérique moderne. Comprenez comment fonctionnent les algorithmes, le code et la pensée informatique.',
      pt: 'A força motriz por trás da vida digital moderna. Entenda como os algoritmos funcionam, como o código é escrito e como os computadores pensam.',
      de: 'Die treibende Kraft hinter der modernen digitalen Welt. Verstehen Sie, wie Algorithmen funktionieren und Computer denken.',
      ja: '現代のデジタル社会を支える原動力。アルゴリズムの仕組み、コードの書き方、コンピュータの思考法を理解します。',
      ko: '현대 디지털 세상을 이끄는 원동력. 알고리즘의 작동 원리, 코딩 방식, 컴퓨터의 사고 과정을 이해합니다.',
    },
  },
];

export const SUBJECT_TOPICS: SubjectTopic[] = [...PHYSICS_TOPICS];

export const CREATURES: Creature[] = [
  {
    id: 'lion',
    name: {
      bn: 'সিংহ',
      en: 'Lion',
      ru: 'Лев',
      es: 'León',
      zh: '狮子',
      hi: 'शेर',
      ar: 'أسد',
      fr: 'Lion',
      pt: 'Leão',
      de: 'Löwe',
      ja: 'ライオン',
      ko: '사자',
    },
    scientificName: 'Panthera leo',
    icon: '🦁',
    animalType: 'quadruped',
    imageUrl: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Mammalia · Carnivora',
    categoryTag: {
      bn: 'স্তন্যপায়ী • প্রাইম শিকারী',
      en: 'Mammalia · Prime Predator',
      ru: 'Млекопитающие • Главный хищник',
      es: 'Mamífero • Depredador principal',
      zh: '哺乳动物 • 顶级掠食者',
      hi: 'स्तनधारी • प्रमुख शिकारी',
      ar: 'ثدييات • مفترس رئيسي',
      fr: 'Mammifère • Prédateur majeur',
      pt: 'Mamífero • Predador Principal',
      de: 'Säugetier • Spitzenprädator',
      ja: '哺乳類 • 頂点捕食者',
      ko: '포유류 • 최상위 포식자',
    },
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
        bn: "দলবদ্ধ প্রাণী; এরা 'প্রাইড' নামক বড় সামাজিক দলে বসবাস করে",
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
      ru: 'Человек',
      es: 'Ser humano',
      zh: '人类',
      hi: 'मनुष्य',
      ar: 'إنسان',
      fr: 'Être humain',
      pt: 'Ser humano',
      de: 'Mensch',
      ja: '人間',
      ko: '인간',
    },
    scientificName: 'Homo sapiens',
    icon: '👤',
    animalType: 'human',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Mammalia · Primates',
    categoryTag: {
      bn: 'হোমিনিডি • বুদ্ধিমান প্রজাতি',
      en: 'Hominidae · Sapient Species',
      ru: 'Гоминиды • Разумный вид',
      es: 'Homínidos • Especie sapiens',
      zh: '人科 • 智慧物种',
      hi: 'होमिनिडी • बुद्धिमान प्रजाति',
      ar: 'القردة العليا • نوع عاقل',
      fr: 'Hominidés • Espèce sapience',
      pt: 'Hominídeos • Espécie Sapiens',
      de: 'Hominiden • Vernunftbegabte Art',
      ja: 'ヒト科 • 知的生命体',
      ko: '인류 • 지성종',
    },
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
        bn: 'সর্বভুক — শস্যদানা, শাকসবজি, ফলমূল, মাছ, মাংস ও দুগ্ধজাত খাদ্য',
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
      ru: 'Слон',
      es: 'Elefante',
      zh: '大象',
      hi: 'हाथी',
      ar: 'فيل',
      fr: 'Éléphant',
      pt: 'Elefante',
      de: 'Elefant',
      ja: 'ゾウ',
      ko: '코끼리',
    },
    scientificName: 'Loxodonta africana / Elephas maximus',
    icon: '🐘',
    animalType: 'quadruped',
    imageUrl: 'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Mammalia · Proboscidea',
    categoryTag: {
      bn: 'স্তন্যপায়ী • তৃণভোজী',
      en: 'Mammalia · Herbivore',
      ru: 'Млекопитающие • Травоядное',
      es: 'Mamífero • Herbívoro',
      zh: '哺乳动物 • 食草动物',
      hi: 'स्तनधारी • शाकाहारी',
      ar: 'ثدييات • عاشب',
      fr: 'Mammifère • Herbivore',
      pt: 'Mamífero • Herbívoro',
      de: 'Säugetier • Pflanzenfresser',
      ja: '哺乳類 • 草食動物',
      ko: '포유류 • 초식동물',
    },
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
      ru: 'Королевский бенгальский тигр',
      es: 'Tigre de Bengala Real',
      zh: '孟加拉虎',
      hi: 'रॉयल बंगाल टाइगर',
      ar: 'نمر البنغال الملكي',
      fr: 'Tigre royal du Bengale',
      pt: 'Tigre-de-bengala-real',
      de: 'Königstiger (Bengaltiger)',
      ja: 'ベンガルトラ',
      ko: '로열 벵골 호랑이',
    },
    scientificName: 'Panthera tigris tigris',
    icon: '🐅',
    animalType: 'quadruped',
    imageUrl: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Mammalia · Carnivora',
    categoryTag: {
      bn: 'স্তন্যপায়ী • শীর্ষ শিকারী',
      en: 'Mammalia · Apex Predator',
      ru: 'Млекопитающие • Высший хищник',
      es: 'Mamífero • Superdepredador',
      zh: '哺乳动物 • 顶级掠食者',
      hi: 'स्तनधारी • शीर्ष शिकारी',
      ar: 'ثدييات • مفترس قمة',
      fr: 'Mammifère • Superprédateur',
      pt: 'Mamífero • Predador de Topo',
      de: 'Säugetier • Spitzenprädator',
      ja: '哺乳類 • 頂点捕食者',
      ko: '포유류 • 최상위 포식자',
    },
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
      ru: 'Синий кит',
      es: 'Ballena azul',
      zh: '蓝鲸',
      hi: 'ब्लू व्हेल (नीली व्हेल)',
      ar: 'الحوت الأزرق',
      fr: 'Baleine bleue',
      pt: 'Baleia-azul',
      de: 'Blauwal',
      ja: 'シロナガスクジラ',
      ko: '대왕고래 (흰수염고래)',
    },
    scientificName: 'Balaenoptera musculus',
    icon: '🐋',
    animalType: 'marine',
    imageUrl: 'https://images.unsplash.com/photo-1568430462989-44163eb1752f?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Mammalia · Cetacea',
    categoryTag: {
      bn: 'সামুদ্রিক স্তন্যপায়ী • বৃহত্তম প্রাণী',
      en: 'Marine Mammal · Largest Animal',
      ru: 'Морское млекопитающее • Крупнейшее животное',
      es: 'Mamífero marino • Animal más grande',
      zh: '海洋哺乳动物 • 最大动物',
      hi: 'समुद्री स्तनधारी • सबसे बड़ा प्राणी',
      ar: 'ثديي بحري • أضخم حيوان',
      fr: 'Mammifère marin • Plus grand animal',
      pt: 'Mamífero Marinho • Maior Animal',
      de: 'Meeressäuger • Größtes Tier',
      ja: '海洋哺乳類 • 最大の動物',
      ko: '해양 포유류 • 지구 최대 동물',
    },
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
        bn: 'ফিল্টার ফিডার — প্রতিদিন প্রায় ৪ টন ক্ষুদ্র ক্রিল গ্রহণ করে',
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
      ru: 'Сапсан (Сокол)',
      es: 'Halcón peregrino',
      zh: '游隼',
      hi: 'पेरेग्रिन बाज',
      ar: 'الصقر الشاهين',
      fr: 'Faucon pèlerin',
      pt: 'Falcão-peregrino',
      de: 'Wanderfalke',
      ja: 'ハヤブサ',
      ko: '매 (송골매)',
    },
    scientificName: 'Falco peregrinus',
    icon: '🦅',
    animalType: 'bird',
    imageUrl: 'https://images.unsplash.com/photo-1611689342806-0863700ce1e4?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Aves · Falconiformes',
    categoryTag: {
      bn: 'পাখি • দ্রুততম শিকারী',
      en: 'Aves · Fastest Predator',
      ru: 'Птицы • Самый быстрый хищник',
      es: 'Aves • Depredador más veloz',
      zh: '鸟纲 • 最快掠食者',
      hi: 'पक्षी • सबसे तेज़ शिकारी',
      ar: 'طيور • أسرع مفترس',
      fr: 'Oiseau • Prédateur le plus rapide',
      pt: 'Ave • Predador Mais Rápido',
      de: 'Vögel • Schnellster Jäger',
      ja: '鳥類 • 最速の捕食者',
      ko: '조류 • 가장 빠른 포식자',
    },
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
        bn: 'আজীবন একসঙ্গী জোড়ায় বাঁচে এবং একই বাসা বংশ পরম্পরায় ব্যবহার করে',
        en: 'Monogamous pairs that mate for life and return to identical nesting ledges',
      },
      specialTraits: {
        bn: 'পৃথিবীর দ্রুততম গতিসম্পন্ন জীব; শিকার ধরতে আকাশ থেকে তীব্র ডাইভ দেওয়ার সময় গতিবেগ ঘণ্টায় ৩৯০ কিমি ছাড়িয়ে যায়',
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
      ru: 'Большая панда',
      es: 'Panda gigante',
      zh: '大熊猫',
      hi: 'विशाल पांडा',
      ar: 'الباندا العملاقة',
      fr: 'Panda géant',
      pt: 'Panda-gigante',
      de: 'Großer Panda',
      ja: 'ジャイアントパンダ',
      ko: '자이언트 판다',
    },
    scientificName: 'Ailuropoda melanoleuca',
    icon: '🐼',
    animalType: 'quadruped',
    imageUrl: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Mammalia · Carnivora',
    categoryTag: {
      bn: 'স্তন্যপায়ী • বাঁশভোজী ভল্লুক',
      en: 'Mammalia · Folivore Bear',
      ru: 'Млекопитающие • Бамбуковый медведь',
      es: 'Mamífero • Oso folívoro',
      zh: '哺乳动物 • 食竹熊类',
      hi: 'स्तनधारी • बांस खाने वाला भालू',
      ar: 'ثدييات • دب آكل الخيزران',
      fr: 'Mammifère • Ours folivore',
      pt: 'Mamífero • Urso Folívoro',
      de: 'Säugetier • Bambusbär',
      ja: '哺乳類 • 竹食のクマ',
      ko: '포유류 • 대나무 초식 곰',
    },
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
        bn: 'হাতের কব্জিতে একটি অতিরিক্ত পরিবর্তিত হাড় থাকে যা "ছদ্ম বুড়ো আঙুল" হিসেবে কাজ করে এবং বাঁশের কঞ্চি ধরে রাখতে সাহায্য করে',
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
      ru: 'Гепард',
      es: 'Guepardo',
      zh: '猎豹',
      hi: 'चीता',
      ar: 'الفهد الصياد (الشيتا)',
      fr: 'Guépard',
      pt: 'Guepardo (Chita)',
      de: 'Gepard',
      ja: 'チーター',
      ko: '치타',
    },
    scientificName: 'Acinonyx jubatus',
    icon: '🐆',
    animalType: 'quadruped',
    imageUrl: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Mammalia · Felidae',
    categoryTag: {
      bn: 'স্তন্যপায়ী • স্থলভাগের দ্রুততম প্রাণী',
      en: 'Mammalia · Land Speed Record',
      ru: 'Млекопитающие • Самое быстрое на суше',
      es: 'Mamífero • Récord de velocidad terrestre',
      zh: '哺乳动物 • 陆地速度最快',
      hi: 'स्तनधारी • ज़मीन का सबसे तेज़ प्राणी',
      ar: 'ثدييات • أسرع حيوان بري',
      fr: 'Mammifère • Record de vitesse terrestre',
      pt: 'Mamífero • Mais Rápido em Terra',
      de: 'Säugetier • Schnellstes Landtier',
      ja: '哺乳類 • 陸上最速の動物',
      ko: '포유류 • 육상 최고 속도 동물',
    },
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
        bn: 'মাদি চিতা একা থাকে, তবে পুরুষ চিতারা ভাইদের সাথে দল গড়ে থাকে',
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
      ru: 'Шимпанзе',
      es: 'Chimpancé',
      zh: '黑猩猩',
      hi: 'चिंपांज़ी',
      ar: 'الشمبانزي',
      fr: 'Chimpanzé',
      pt: 'Chimpanzé',
      de: 'Schimpanse',
      ja: 'チンパンジー',
      ko: '침팬지',
    },
    scientificName: 'Pan troglodytes',
    icon: '🐒',
    animalType: 'human',
    imageUrl: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?auto=format&fit=crop&q=80&w=800',
    taxonomicClass: 'Mammalia · Primates',
    categoryTag: {
      bn: 'হোমিনিডি • বুদ্ধিমান প্রাইমেট',
      en: 'Hominidae · Intelligent Primate',
      ru: 'Гоминиды • Разумный примат',
      es: 'Homínidos • Primate inteligente',
      zh: '人科 • 高智商灵长类',
      hi: 'होमिनिडी • बुद्धिमान प्राइमेट',
      ar: 'القردة العليا • رئيسي ذكي',
      fr: 'Hominidés • Primate intelligent',
      pt: 'Hominídeos • Primata Inteligente',
      de: 'Hominiden • Intelligenter Primat',
      ja: 'ヒト科 • 知能の高い霊長類',
      ko: '인류과 • 지능형 영장류',
    },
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
        bn: 'উচ্চমাত্রায় সামাজিক ও সম্প্রদায়ভিত্তিক দলে একত্রে বাস করে',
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
    imageUrl: '/assets/aistudio/human_inner_transparent.png',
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

