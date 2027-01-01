import type { PersonalityDeepProfile, PersonalitySourceRef } from '../types';

const VERIFIED_DATE = '2026-12-31';

const s = (
  title: string,
  authorOrOrg: string,
  url: string,
  bnNote: string,
  enNote: string
): PersonalitySourceRef => ({
  title,
  authorOrOrg,
  url,
  verifiedDate: VERIFIED_DATE,
  note: { bn: bnNote, en: enNote }
});

/**
 * Adds missing relevanceToday, signatureWorks, timeline milestones, and verified clickable
 * source URLs for the original 4 personalities and Batches 1–3 (23 figures total).
 */
export const EARLY_PERSONALITY_ENRICHMENTS: Record<string, Partial<PersonalityDeepProfile>> = {
  'pers-kazi-nazrul': {
    sources: [
      s('Kazi Nazrul Islam — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Kazi-Nazrul-Islam', 'জীবনকাল, সাহিত্যকর্ম, কারাদণ্ড ও অসুস্থতা যাচাইকৃত।', 'Verified lifespan, literary works, imprisonment, and illness timeline.'),
      s('Islam, Kazi Nazrul', 'Banglapedia', 'https://en.banglapedia.org/index.php/Islam,_Kazi_Nazrul', '৪৯তম বেঙ্গল রেজিমেন্ট, বিদ্রোহী কবিতা, অগ্নিবীণা ও বিতর্ক যাচাইকৃত।', 'Verified 49th Bengal Regiment, Bidrohi, Agnibeena, and historical context.')
    ]
  },
  'pers-tagore': {
    sources: [
      s('Rabindranath Tagore — Facts & Nobel Prize', 'NobelPrize.org', 'https://www.nobelprize.org/prizes/literature/1913/tagore/facts/', '১৯১৩ সালের সাহিত্যে নোবেল পুরস্কার যাচাইকৃত।', 'Verified 1913 Nobel Prize in Literature.'),
      s('Rabindranath Tagore — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Rabindranath-Tagore', 'গীতাঞ্জলি, শান্তিনিকেতন, নাইটহুড ত্যাগ ও বিতর্ক যাচাইকৃত।', 'Verified Gitanjali, Santiniketan, renounced knighthood, and public debates.')
    ]
  },
  'pers-einstein': {
    sources: [
      s('Albert Einstein — Facts & Nobel Prize', 'NobelPrize.org', 'https://www.nobelprize.org/prizes/physics/1921/einstein/facts/', 'আলোক-তড়িৎ ক্রিয়ার জন্য ১৯২১ সালের নোবেল পুরস্কার যাচাইকৃত।', 'Verified 1921 Nobel Prize in Physics.'),
      s('Albert Einstein — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Albert-Einstein', 'শৈশবের কম্পাস, আপেক্ষিকতা তত্ত্ব, পরিবার ও জীবনকাল যাচাইকৃত।', 'Verified childhood compass, relativity theory, family, and biography.')
    ]
  },
  'pers-apjadbul': {
    sources: [
      s('A. P. J. Abdul Kalam — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/A-P-J-Abdul-Kalam', 'বিজ্ঞান, অগ্নি-পৃথ্বী প্রকল্প ও রাষ্ট্রপতিত্বের তথ্য যাচাইকৃত।', 'Verified scientific career, missile programs, and presidency.'),
      s('A. P. J. Abdul Kalam — Former President Profile', 'Wikipedia / Official Archives', 'https://en.wikipedia.org/wiki/A._P._J._Abdul_Kalam', 'এসএলভি-৩, পোখরান ও ২০০২–২০০৭ রাষ্ট্রপতিত্ব যাচাইকৃত।', 'Verified SLV-III, 1998 tests, and 2002–2007 presidency.')
    ]
  },
  'pers-begum-rokeya': {
    relevanceToday: {
      bn: 'মেয়েদের সমান শিক্ষা, আত্মনির্ভরশীলতা এবং বিজ্ঞানচর্চার যে স্বপ্ন তিনি এক শতাব্দী আগে দেখেছিলেন, তা আজও দক্ষিণ এশিয়ায় নারী শিক্ষা ও সমতার মূল ভিত্তি।',
      en: 'Her century-old case for equal schooling, self-reliance, and women in science remains central to gender equality and education across South Asia today.',
      hi: 'समान शिक्षा, आत्मनिर्भरता और विज्ञान में महिलाओं की भागीदारी का उनका सपना आज भी दक्षिण एशिया में प्रासंगिक है।',
      es: 'Su defensa de la educación igualitaria, la autonomía y la ciencia para las mujeres sigue vigente en el sur de Asia.',
      ru: 'Её защита равного образования, самостоятельности и доступа женщин к науке актуальна в Южной Азии и сегодня.',
      zh: '她百年前倡导的女童平等教育、自立与科学参与，至今仍是南亚教育平等的重要基石。',
      ar: 'ما تزال دعوتها قبل قرن إلى التعليم المتكافئ والاستقلال ومشاركة النساء في العلم حاضرة في جنوب آسيا.',
      fr: 'Son plaidoyer pour l’éducation égale, l’autonomie et les femmes en science demeure central en Asie du Sud.',
      pt: 'Sua defesa de educação igualitária, autonomia e ciência para mulheres segue atual no sul da Ásia.',
      de: 'Ihr Einsatz für gleiche Bildung, Eigenständigkeit und Frauen in der Wissenschaft bleibt in Südasien hochaktuell.',
      ja: '女子教育の平等・自立・科学への参加を説いた彼女の主張は、今も南アジアで重要な指針です。',
      ko: '평등한 교육과 자립, 여성의 과학 참여를 외친 그녀의 뜻은 오늘날 남아시아에서도 여전히 중요합니다.'
    },
    sources: [
      s('Roquiah Sakhawat Hossain', 'Banglapedia', 'https://en.banglapedia.org/index.php/Hossain,_Roquiah_Sakhawat', 'পায়রাবন্দ জন্ম, স্কুল প্রতিষ্ঠা ও রচনাবলি যাচাইকৃত।', 'Verified birthplace, school founding, and writings.'),
      s('Begum Rokeya — Overview & Works', 'Wikipedia', 'https://en.wikipedia.org/wiki/Begum_Rokeya', 'সুলতানার স্বপ্ন (১৯০৫) ও অবরোধবাসিনী (১৯৩১) যাচাইকৃত।', 'Verified Sultana’s Dream (1905) and Abarodhbasini (1931).')
    ]
  },
  'pers-vidyasagar': {
    relevanceToday: {
      bn: 'মেয়েদের শিক্ষা, বিধবাদের সম্মান ও যুক্তিবাদী সমাজ সংস্কারে তাঁর সাহস আজও দক্ষিণ এশিয়ায় সমতা ও শিক্ষার আন্দোলনে প্রেরণা দেয়।',
      en: 'His courage in expanding girls’ schooling, widow rights, and rational social reform continues to inspire equal-education efforts across South Asia.',
      hi: 'बालिका शिक्षा, विधवा सम्मान और तर्कसंगत सुधार में उनका साहस आज भी समान शिक्षा के प्रयासों को दिशा देता है।',
      es: 'Su valentía por la educación de niñas y reformas racionales sigue inspirando luchas por la igualdad educativa en el sur de Asia.',
      ru: 'Его смелость в защите женского образования и прав вдов продолжает вдохновлять реформы в Южной Азии.',
      zh: '他推动女学、寡妇权益与理性改革的勇气，至今仍激励着南亚教育平等事业。',
      ar: 'تظل شجاعته في دعم تعليم الفتيات وحقوق الأرامل والإصلاح العقلاني ملهمة لمساعي المساواة التعليمية.',
      fr: 'Son combat pour l’éducation des filles et les réformes sociales reste inspirant en Asie du Sud.',
      pt: 'Sua luta pela educação feminina e reformas sociais segue inspirando iniciativas de igualdade no sul da Ásia.',
      de: 'Sein Einsatz für Mädchenbildung und Reformen prägt Bildungsdebatten in Südasien bis heute.',
      ja: '女子教育と社会改革を貫いた姿勢は、今も南アジアの教育平等の取り組みを励ましている。',
      ko: '여성 교육과 합리적 사회 개혁에 헌신한 태도는 오늘날에도 남아시아 교육 평등 운동의 귀감이 된다.'
    },
    sources: [
      s('Ishwar Chandra Vidyasagar — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Ishwar-Chandra-Vidyasagar', 'শিক্ষা ও বিধবা বিবাহ আন্দোলন যাচাইকৃত।', 'Verified education and widow remarriage reforms.'),
      s('Vidyasagar, Ishwar Chandra', 'Banglapedia', 'https://en.banglapedia.org/index.php/Vidyasagar,_Ishwar_Chandra', 'বর্ণপরিচয়, ৩৫টি বালিকা বিদ্যালয় ও ১৮৫৬ সালের আইন যাচাইকৃত।', 'Verified Barnaparichay, 35 girls’ schools, and 1856 act.')
    ]
  },
  'pers-jc-bose': {
    relevanceToday: {
      bn: 'মৌলিক গবেষণায় পেটেন্ট না করে জ্ঞান সবার জন্য উন্মুক্ত রাখার তাঁর দৃষ্টিভঙ্গি আজকের ওপেন-সায়েন্স আলোচনায় খুব প্রাসঙ্গিক।',
      en: 'His choice to share foundational wireless discoveries openly instead of locking them behind patents resonates strongly with today’s open-science movement.',
      hi: 'मूल शोध को पेटेंट से बांधने के बजाय सबके लिए खुला रखने की उनकी सोच आज के ओपन-साइंस युग में बेहद प्रासंगिक है।',
      es: 'Su decisión de compartir descubrimientos clave sin patentes restrictivas conecta con el movimiento actual de ciencia abierta.',
      ru: 'Его отказ от жестких патентов ради открытой науки созвучен современному движению open science.',
      zh: '他倾向公开基础研究成果而非垄断专利，与当代“开放科学”精神高度契合。',
      ar: 'يتقاطع اختياره لمشاركة الاكتشافات الأساسية علنًا مع حركة العلم المفتوح اليوم.',
      fr: 'Son choix de partager ses découvertes sans brevets fermés fait écho à la science ouverte moderne.',
      pt: 'Sua escolha de compartilhar descobertas sem patentes restritivas dialoga com a ciência aberta atual.',
      de: 'Sein offener Umgang mit Grundlagenforschung passt stark zur heutigen Open-Science-Bewegung.',
      ja: '基礎研究を特許で囲い込まず公開した姿勢は現代のオープンサイエンスに通じる。',
      ko: '기초 연구를 특허로 묶지 않고 공유한 선택은 오늘날 오픈 사이언스 정신과 맞닿아 있다.'
    },
    sources: [
      s('Jagadish Chandra Bose — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Jagadish-Chandra-Bose', 'মাইক্রোওয়েভ ও উদ্ভিদ-শরীরতত্ত্ব গবেষণা যাচাইকৃত।', 'Verified microwave and plant physiology research.'),
      s('Bose, Sir Jagadish Chandra', 'Banglapedia', 'https://en.banglapedia.org/index.php/Bose,_Sir_Jagadish_Chandra', 'বসু বিজ্ঞান মন্দির ও গবেষণা ইতিহাস যাচাইকৃত।', 'Verified Bose Institute and early wireless demonstrations.')
    ]
  },
  'pers-lalon': {
    relevanceToday: {
      bn: 'জাত, ধর্ম ও সম্প্রদায়ের বিভাজন নিয়ে আজকের অস্থির সময়ে লালনের সহজ মানবতাবাদী গান মানুষকে পরস্পরকে বুঝতে ও শ্রদ্ধা করতে শেখায়।',
      en: 'In a world still divided by identity and belief, Lalon’s plain-spoken songs continue to invite empathy and questioning of rigid boundaries.',
      hi: 'जाति और धर्म के भेदभाव के दौर में लालन के सरल गीत आज भी इंसान को इंसान से जोड़ने का काम करते हैं।',
      es: 'En un mundo marcado por divisiones, las canciones sencillas de Lalon siguen invitando al respeto y la empatía.',
      ru: 'В мире, разделенном границами, простые песни Лалона по-прежнему учат уважать человека.',
      zh: '在族群与信仰分歧依然存在的今天，拉隆朴素的歌谣仍启发人们跨越隔阂。',
      ar: 'في عالم لا تزال تمزّقه الانقسامات، تدعو أغاني لالون البسيطة إلى التعاطف وتجاوز الحدود الضيقة.',
      fr: 'Face aux divisions identitaires, les chants simples de Lalon invitent toujours à l’empathie.',
      pt: 'Em um mundo ainda dividido, as canções simples de Lalon seguem convidando ao respeito humano.',
      de: 'In einer gespaltenen Welt laden Lalons schlichte Lieder weiter zu Mitgefühl und Offenheit ein.',
      ja: '分断が続く現代でも、ラロンの素朴な歌は人と人の壁を問い直す力を持つ。',
      ko: '갈등이 남은 현대에도 랄론의 소박한 노래는 인간에 대한 공감과 경계 넘기를 일깨운다.'
    },
    timeline: [
      { year: 'c. 1774', event: { bn: 'প্রচলিত বিবরণে আনুমানিক জন্ম (নিশ্চিত নথি নেই)।', en: 'Traditional approximate birth (exact record unavailable).' } },
      { year: '19th c. (exact year unknown)', event: { bn: 'কুষ্টিয়ার ছেঁউড়িয়ায় আখড়া স্থাপন ও বাউল গানের ধারা গড়ে তোলা (বাংলাপিডিয়ায় নিশ্চিত সাল উল্লেখ নেই)।', en: 'Established the akhra at Chheunriya, Kushtia and composed mystic songs (exact year not recorded in Banglapedia).' } },
      { year: '1890', event: { bn: 'ছেঁউড়িয়ায় দেহত্যাগ; পরে রবীন্দ্রনাথসহ অনেকে তাঁর গান সংগ্রহ করেন।', en: 'Passed away at Chheunriya; Tagore later helped collect and share his songs.' } }
    ],
    sources: [
      s('Lalon Shah', 'Banglapedia', 'https://en.banglapedia.org/index.php/Lalon_Shah', 'ছেঁউড়িয়ার আখড়া, জীবনকালের মতভেদ, শিষ্য ও গানের তথ্য যাচাইকৃত।', 'Verified Chheunriya akhra, disciples, song transmission, and biographical uncertainties.'),
      s('Lalon — Life and Songs', 'Wikipedia', 'https://en.wikipedia.org/wiki/Lalon', 'রবীন্দ্রনাথের সংগ্রহ ও লালন স্মরণোৎসব যাচাইকৃত।', 'Verified song preservation and cultural legacy.')
    ]
  },
  'pers-sn-bose': {
    relevanceToday: {
      bn: 'কোয়ান্টাম কম্পিউটিং, লেজার ও সুপারকন্ডাক্টিভিটির মতো আধুনিক প্রযুক্তির গোড়ায় আজও বোস-আইনস্টাইন পরিসংখ্যান কাজ করছে।',
      en: 'Bose–Einstein statistics still underpins modern lasers, superconductors, and emerging quantum technologies.',
      hi: 'लेज़र, सुपरकंडक्टर और क्वांटम तकनीक की नींव में आज भी बोस-आइंस्टीन सांख्यिकी काम करती है।',
      es: 'La estadística de Bose-Einstein sigue siendo base de láseres, superconductores y tecnologías cuánticas.',
      ru: 'Статистика Бозе — Эйнштейна лежит в основе лазеров, сверхпроводников и квантовых технологий.',
      zh: '玻色—爱因斯坦统计至今仍是激光、超导与量子技术的基础。',
      ar: 'ما تزال إحصاءات بوز-آينشتاين أساس الليزر والموصلات الفائقة وتقنيات الكم الحديثة.',
      fr: 'La statistique de Bose-Einstein reste au cœur des lasers, supraconducteurs et technologies quantiques.',
      pt: 'A estatística de Bose-Einstein sustenta lasers, supercondutores e tecnologias quânticas atuais.',
      de: 'Die Bose-Einstein-Statistik trägt bis heute Laser, Supraleiter und Quantentechnologien.',
      ja: 'ボース＝アインシュタイン統計は今もレーザーや超伝導、量子技術の基礎である。',
      ko: '보스-아인슈타인 통계는 오늘날 레이저, 초전도체, 양자 기술의 핵심 기반이다.'
    },
    sources: [
      s('Satyendra Nath Bose — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Satyendra-Nath-Bose', 'বোস-আইনস্টাইন পরিসংখ্যান ও বোসন কণা যাচাইকৃত।', 'Verified Bose–Einstein statistics and boson naming.'),
      s('Satyendra Nath Bose — Profile & Works', 'Wikipedia', 'https://en.wikipedia.org/wiki/Satyendra_Nath_Bose', 'ঢাকা বিশ্ববিদ্যালয়, বঙ্গীয় বিজ্ঞান পরিষদ ও ১৯২৪ সালের গবেষণাপত্র যাচাইকৃত।', 'Verified University of Dhaka work, Bangiya Bijnan Parishad, and 1924 paper.')
    ]
  },
  'pers-satyajit-ray': {
    relevanceToday: {
      bn: 'অল্প বাজেটে, সাধারণ মানুষের সূক্ষ্ম অনুভূতি ও সংযমী অভিনয় দিয়ে যে বিশ্বমানের সিনেমা বানানো যায়—তা নতুন নির্মাতাদের আজও পথ দেখায়।',
      en: 'Ray’s proof that quiet, deeply human storytelling on modest budgets can reach audiences worldwide remains a guide for independent filmmakers.',
      hi: 'कम बजट में आम लोगों की सच्ची कहानी से विश्वस्तरीय सिनेमा बनाने की उनकी कला आज भी नए फिल्मकारों को प्रेरित करती है।',
      es: 'Su cine humano y sobrio con presupuestos modestos sigue guiando a cineastas independientes de todo el mundo.',
      ru: 'Его умение снимать глубокое кино о простых людях при скромном бюджете служит примером режиссерам.',
      zh: '他以有限预算拍出细腻动人作品的能力，至今激励着全球独立电影人。',
      ar: 'ما يزال نجاحه في صناعة سينما إنسانية رفيعة بميزانية محدودة دليلًا لصنّاع الأفلام المستقلين.',
      fr: 'Son cinéma sobre et humain à budget modeste inspire toujours les réalisateurs indépendants.',
      pt: 'Seu cinema humano e contido com orçamentos modestos continua guiando cineastas independentes.',
      de: 'Sein Beweis, dass ruhiges, menschliches Kino mit kleinem Budget weltweit wirkt, inspiriert bis heute.',
      ja: '限られた予算で市井の人間を描いた彼の映画術は今も世界の独立系監督の手本である。',
      ko: '적은 예산으로 평범한 인간의 감정을 섬세하게 담은 그의 연출은 오늘날 독립영화인의 귀감이다.'
    },
    sources: [
      s('Satyajit Ray — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Satyajit-Ray', 'শান্তিনিকেতন শিক্ষা, পথের পাঁচালী ও অপু ত্রয়ী যাচাইকৃত।', 'Verified Santiniketan studies, Pather Panchali, and Apu Trilogy.'),
      s('Satyajit Ray — Academy Honorary Award & Works', 'Wikipedia', 'https://en.wikipedia.org/wiki/Satyajit_Ray', '১৯৯২ অস্কার, জাপানি সিনেমার প্রভাব ও বহুমুখী শিল্পকর্ম যাচাইকৃত।', 'Verified 1992 Honorary Oscar, Japanese cinema appreciation, and literary works.')
    ]
  },
  'pers-ibn-sina': {
    relatedBooks: {
      bn: ['আল-কানুন ফিত-তিব (দ্য ক্যানন অব মেডিসিন)', 'কিতাব আল-শিফা'],
      en: ['The Canon of Medicine', 'The Book of Healing'],
      hi: ['अल-क़ानून फ़ित-तिब', 'किताब अल-शिफ़ा'],
      es: ['El canon de medicina', 'El libro de la curación'],
      ru: ['Канон врачебной науки', 'Книга исцеления'],
      zh: ['《医典》', '《治疗论》'],
      ar: ['القانون في الطب', 'كتاب الشفاء'],
      fr: ['Le Canon de la médecine', 'Le Livre de la guérison'],
      pt: ['O Cânone da Medicina', 'O Livro da Cura'],
      de: ['Kanon der Medizin', 'Buch der Heilung'],
      ja: ['『医学典範』', '『治癒の書』'],
      ko: ['『의학전범』', '『치유의 서』']
    },
    relevanceToday: {
      bn: 'রোগীর লক্ষণ পর্যবেক্ষণ, তথ্যভিত্তিক চিকিৎসা এবং মন ও শরীরের সম্পর্ক বোঝার তাঁর পদ্ধতি আধুনিক চিকিৎসাবিজ্ঞানেও গুরুত্বপূর্ণ।',
      en: 'Observing symptoms systematically, testing treatments carefully, and connecting mental and physical health remain central to modern medicine.',
      hi: 'लक्षणों की व्यवस्थित जाँच, परीक्षण और मन-शरीर के संबंध पर उनका जोर आज की चिकित्सा में भी अहम है।',
      es: 'Observar síntomas con método y cuidar tanto la mente como el cuerpo sigue siendo esencial en medicina.',
      ru: 'Систематическое наблюдение симптомов и связь тела с психикой важны и в современной медицине.',
      zh: '他强调观察症状、验证疗效及身心关联，这与现代医学精神相通。',
      ar: 'تبقى الملاحظة المنهجية للأعراض والربط بين صحة النفس والجسد من ركائز الطب الحديث.',
      fr: 'Observer méthodiquement les symptômes et lier corps et esprit reste essentiel en médecine.',
      pt: 'Observar sintomas com método e relacionar mente e corpo segue vital na medicina moderna.',
      de: 'Systematische Beobachtung und der Blick auf Körper und Psyche prägen die Medizin bis heute.',
      ja: '症状の体系的観察や心身のつながりへの注目は現代医療でも基本である。',
      ko: '증상의 체계적 관찰과 심신의 연결을 중시한 태도는 현대 의학의 기본이다.'
    },
    sources: [
      s('Avicenna — Biography & Works', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Avicenna', 'চিকিৎসার কানুন ও দর্শনকর্ম যাচাইকৃত।', 'Verified Canon of Medicine and philosophy.'),
      s('Ibn Sina [Avicenna]', 'Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/ibn-sina/', 'দার্শনিক অবদান ও জীবনী যাচাইকৃত।', 'Verified philosophical treatise and scholarship.')
    ]
  },
  'pers-galileo': {
    relatedBooks: {
      bn: ['সিডারিয়াস নুনসিয়াস (তারকা বার্তাবাহক)', 'ডায়ালগ কনসার্নিং দ্য টু চিফ ওয়ার্ল্ড সিস্টেমস'],
      en: ['Sidereus Nuncius (Starry Messenger)', 'Dialogue Concerning the Two Chief World Systems'],
      hi: ['साइडरियस नुनसियस', 'टू चीफ वर्ल्ड सिस्टम्स पर संवाद'],
      es: ['Sidereus Nuncius', 'Diálogo sobre los dos máximos sistemas del mundo'],
      ru: ['Звёздный вестник', 'Диалог о двух главнейших системах мира'],
      zh: ['《星际信使》', '《关于托勒密和哥白尼两大世界体系的对话》'],
      ar: ['رسول النجوم', 'حوار حول النظامين الرئيسيين للعالم'],
      fr: ['Le Messager céleste', 'Dialogue sur les deux grands systèmes du monde'],
      pt: ['Sidereus Nuncius', 'Diálogo sobre os Dois Principais Sistemas do Mundo'],
      de: ['Sidereus Nuncius', 'Dialog über die zwei wichtigsten Weltsysteme'],
      ja: ['『星界の報告』', '『天文対話』'],
      ko: ['『별의 전령』', '『두 주요 세계 체계에 관한 대화』']
    },
    relevanceToday: {
      bn: 'প্রচলিত বিশ্বাসের চেয়ে চোখে দেখা প্রমাণ ও পরীক্ষাকে প্রাধান্য দেওয়ার তাঁর সাহস আজও বিজ্ঞান ও তথ্য যাচাইয়ের মূল ভিত্তি।',
      en: 'Putting careful observation and repeatable tests ahead of authority remains the bedrock of science and fact-checking.',
      hi: 'मान्यता से ऊपर प्रमाण और प्रयोग को रखने का उनका साहस आज भी विज्ञान और तथ्य-जाँच की आधारशिला है।',
      es: 'Priorizar la observación y la prueba sobre la autoridad sigue siendo la base de la ciencia y la verificación.',
      ru: 'Приоритет наблюдений и опытов над авторитетом остается основой науки и проверки фактов.',
      zh: '把观测和实验置于权威之上，至今仍是科学与事实核查的基石。',
      ar: 'يبقى تقديم الدليل والتجربة على السلطة التقليدية أساس العلم والتحقق من الحقائق.',
      fr: 'Faire passer l’observation et l’expérience avant l’autorité demeure le socle de la science.',
      pt: 'Colocar observação e teste acima da autoridade segue sendo a base da ciência moderna.',
      de: 'Beobachtung und Experiment über Autorität zu stellen bleibt das Fundament der Wissenschaft.',
      ja: '権威より観察と実験を重視した姿勢は現代科学とファクトチェックの土台である。',
      ko: '권위보다 관찰과 실험을 앞세운 용기는 오늘날 과학과 사실 검증의 토대다.'
    },
    sources: [
      s('Galileo — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Galileo-Galilei', 'দূরবীক্ষণ আবিষ্কার ও বিচার যাচাইকৃত।', 'Verified telescope observations and trial.'),
      s('Galileo Galilei', 'Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/galileo/', 'বৈজ্ঞানিক পদ্ধতি ও ঐতিহাসিক বিতর্ক যাচাইকৃত।', 'Verified scientific method and Church conflict.')
    ]
  },
  'pers-newton': {
    relatedBooks: {
      bn: ['প্রিন্সিপিয়া ম্যাথমেটিকা (১৬৮৭)', 'অপটিক্স (১৭০৪)'],
      en: ['Philosophiæ Naturalis Principia Mathematica (1687)', 'Opticks (1704)'],
      hi: ['प्रिंसिपिया मैथेमैटिका (1687)', 'ऑप्टिक्स (1704)'],
      es: ['Principia Mathematica (1687)', 'Óptica (1704)'],
      ru: ['Математические начала натуральной философии (1687)', 'Оптика (1704)'],
      zh: ['《自然哲学的数学原理》（1687）', '《光学》（1704）'],
      ar: ['الأصول الرياضية للفلسفة الطبيعية (1687)', 'البصريات (1704)'],
      fr: ['Principia Mathematica (1687)', 'Optique (1704)'],
      pt: ['Principia Mathematica (1687)', 'Óptica (1704)'],
      de: ['Principia Mathematica (1687)', 'Opticks (1704)'],
      ja: ['『プリンキピア』（1687年）', '『光学』（1704年）'],
      ko: ['『프린키피아』(1687)', '『광학』(1704)']
    },
    relevanceToday: {
      bn: 'মহাকাশযান পাঠানো থেকে সেতু নির্মাণ—প্রায় সব দৈনন্দিন প্রকৌশল ও গতির হিসাবেই নিউটনের সূত্র আজও অপরিহার্য।',
      en: 'From launching spacecraft to designing bridges, Newton’s laws still guide everyday engineering and motion calculations.',
      hi: 'पुल बनाने से लेकर अंतरिक्ष यान भेजने तक, न्यूटन के नियम आज भी रोज़मर्रा के इंजीनियरिंग कार्यों में काम आते हैं।',
      es: 'Desde diseñar puentes hasta lanzar naves espaciales, las leyes de Newton siguen siendo indispensables.',
      ru: 'От строительства мостов до запуска ракет — законы Ньютона до сих пор необходимы инженерам.',
      zh: '从桥梁工程到航天发射，牛顿定律至今仍在日常科技计算中发挥基础作用。',
      ar: 'من بناء الجسور إلى إطلاق المركبات الفضائية، ما تزال قوانين نيوتن أساسية في الهندسة اليوم.',
      fr: 'Des ponts aux fusées, les lois de Newton restent indispensables à l’ingénierie quotidienne.',
      pt: 'De pontes a foguetes, as leis de Newton continuam essenciais na engenharia cotidiana.',
      de: 'Von Brückenbau bis Raumfahrt bleiben Newtons Gesetze unverzichtbar.',
      ja: '橋の設計からロケット打ち上げまで、ニュートンの法則は今も工学の基礎を支える。',
      ko: '교량 설계부터 우주선 발사까지 뉴턴의 법칙은 여전히 일상 공학의 핵심이다.'
    },
    sources: [
      s('Isaac Newton — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Isaac-Newton', 'প্রিন্সিপিয়া ও গতিসূত্র যাচাইকৃত।', 'Verified Principia and laws of motion.'),
      s('Newton’s Philosophy & Life', 'Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/newton/', 'ক্যালকুলাস বিতর্ক ও আলোকবিজ্ঞান যাচাইকৃত।', 'Verified optics, calculus dispute, and scholarship.')
    ]
  },
  'pers-darwin': {
    relatedBooks: {
      bn: ['অন দ্য অরিজিন অব স্পিসিস (১৮৫৯)', 'দ্য ডিসেন্ট অব ম্যান (১৮৭১)'],
      en: ['On the Origin of Species (1859)', 'The Descent of Man (1871)'],
      hi: ['ऑन द ओरिजिन ऑफ स्पीशीज़ (1859)', 'द डिसेंट ऑफ मैन (1871)'],
      es: ['El origen de las especies (1859)', 'El origen del hombre (1871)'],
      ru: ['Происхождение видов (1859)', 'Происхождение человека (1871)'],
      zh: ['《物种起源》（1859）', '《人类的由来》（1871）'],
      ar: ['أصل الأنواع (1859)', 'نشوء الإنسان (1871)'],
      fr: ['L’Origine des espèces (1859)', 'La Filiation de l’homme (1871)'],
      pt: ['A Origem das Espécies (1859)', 'A Descendência do Homem (1871)'],
      de: ['Über die Entstehung der Arten (1859)', 'Die Abstammung des Menschen (1871)'],
      ja: ['『種の起源』（1859年）', '『人間の由来』（1871年）'],
      ko: ['『종의 기원』(1859)', '『인간의 유래』(1871)']
    },
    relevanceToday: {
      bn: 'ওষুধ প্রতিরোধী জীবাণু বোঝা, ফসল সংরক্ষণ ও বন্যপ্রাণী রক্ষায় বিবর্তন তত্ত্ব আজও জীববিজ্ঞানের সবচেয়ে কার্যকর কাঠামো।',
      en: 'Understanding antibiotic resistance, protecting endangered species, and improving crops all rely on Darwin’s framework of evolution.',
      hi: 'दवा-प्रतिरोधी बैक्टीरिया को समझने से लेकर वन्यजीव संरक्षण तक, विकासवाद आज भी जीवविज्ञान का मुख्य आधार है।',
      es: 'Comprender la resistencia a antibióticos y proteger especies depende hoy del marco evolutivo de Darwin.',
      ru: 'Понимание устойчивости бактерий и охрана природы опираются на теорию эволюции Дарвина.',
      zh: '理解耐药菌、保护生物多样性与改良作物，至今都依赖达尔文演化论框架。',
      ar: 'يعتمد فهم مقاومة المضادات الحيوية وحماية الأنواع المهددة على إطار داروين التطوري.',
      fr: 'Comprendre la résistance aux antibiotiques et protéger la biodiversité reposent sur la théorie de l’évolution.',
      pt: 'Entender resistência a antibióticos e proteger espécies depende da teoria evolutiva de Darwin.',
      de: 'Antibiotikaresistenzen und Artenschutz lassen sich heute nur mit der Evolutionstheorie verstehen.',
      ja: '薬剤耐性菌の理解から絶滅危惧種の保護まで、進化論は現代生物学の土台である。',
      ko: '항생제 내성 이해부터 생물다양성 보호까지 진화론은 여전히 현대 생물학의 중심이다.'
    },
    sources: [
      s('Charles Darwin — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Charles-Darwin', 'বিগল যাত্রা ও অরিজিন অব স্পিসিজ যাচাইকৃত।', 'Verified Beagle voyage and On the Origin of Species.'),
      s('Darwin–Wallace 1858 Paper', 'Linnean Society / Wikipedia', 'https://en.wikipedia.org/wiki/On_the_Tendency_of_Species_to_form_Varieties', '১৮৫৮ সালের যৌথ গবেষণাপত্র যাচাইকৃত।', 'Verified 1 July 1858 joint presentation.')
    ]
  },
  'pers-marie-curie': {
    relatedBooks: {
      bn: ['পিয়েরে কুরি — জীবনী (মেরি কুরি)', 'রেডিওঅ্যাক্টিভ সাবস্ট্যান্সেস (গবেষণাপত্র)'],
      en: ['Pierre Curie (1923)', 'Radioactive Substances (Thesis, 1903)'],
      hi: ['पियरे क्यूरी (1923)', 'रेडियोधर्मी पदार्थ (शोध प्रबंध, 1903)'],
      es: ['Pierre Curie (1923)', 'Sustancias radiactivas (1903)'],
      ru: ['Пьер Кюри (1923)', 'Радиоактивные вещества (1903)'],
      zh: ['《皮埃尔·居里》（1923）', '《放射性物质研究》（1903）'],
      ar: ['بيير كوري (1923)', 'المواد المشعة (1903)'],
      fr: ['Pierre Curie (1923)', 'Recherches sur les substances radioactives (1903)'],
      pt: ['Pierre Curie (1923)', 'Substâncias Radioativas (1903)'],
      de: ['Pierre Curie (1923)', 'Radioaktive Substanzen (1903)'],
      ja: ['『ピエール・キュリー』（1923年）', '『放射性物質に関する研究』（1903年）'],
      ko: ['『피에르 퀴리』(1923)', '『방사성 물질 연구』(1903)']
    },
    relevanceToday: {
      bn: 'ক্যানসার চিকিৎসা, এক্স-রে প্রযুক্তি ও বিজ্ঞানে নারীদের সমান সুযোগ তৈরির লড়াইয়ে মেরি কুরির কাজ আজও প্রভাবশালী।',
      en: 'Her discoveries remain central to cancer therapy and medical imaging, and her path still encourages women across science.',
      hi: 'कैंसर उपचार, मेडिकल इमेजिंग और विज्ञान में महिलाओं के अवसरों के लिए उनका योगदान आज भी अहम है।',
      es: 'Sus descubrimientos siguen siendo clave en radioterapia y diagnóstico médico, y su ejemplo impulsa a mujeres en la ciencia.',
      ru: 'Ее открытия по-прежнему важны для лечения рака и вдохновляют женщин в науке.',
      zh: '她的发现至今服务于癌症治疗与医学影像，并激励更多女性投身科学。',
      ar: 'ما تزال اكتشافاتها أساسية في علاج السرطان والتصوير الطبي وتلهم النساء في العلوم.',
      fr: 'Ses découvertes restent centrales en cancérologie et inspirent toujours les femmes scientifiques.',
      pt: 'Suas descobertas seguem centrais no tratamento do câncer e inspiram mulheres na ciência.',
      de: 'Ihre Entdeckungen tragen bis heute Krebsmedizin und ermutigen Frauen in der Forschung.',
      ja: '放射線医療や画像診断への貢献、そして科学界で女性が道を開く象徴としての意義は今も大きい。',
      ko: '방사선 치료와 의료 영상의 기반이자 과학계 여성의 상징으로서 오늘날에도 큰 의미를 지닌다.'
    },
    sources: [
      s('Marie Curie — Biographical', 'NobelPrize.org', 'https://www.nobelprize.org/prizes/physics/1903/marie-curie/biographical/', '১৯০৩ ও ১৯১১ সালের দুটি নোবেল পুরস্কার যাচাইকৃত।', 'Verified 1903 and 1911 Nobel Prizes.'),
      s('Marie Curie — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Marie-Curie', 'রেডিয়াম, পোলোনিয়াম ও প্রথম বিশ্বযুদ্ধের সেবা যাচাইকৃত।', 'Verified radium, polonium, and wartime X-ray units.')
    ]
  },
  'pers-nikola-tesla': {
    relatedBooks: {
      bn: ['মাই ইনভেনশনস (আত্মজীবনী, ১৯১৯)'],
      en: ['My Inventions: The Autobiography of Nikola Tesla (1919)'],
      hi: ['माई इन्वेंशन्स (आत्मकथा, 1919)'],
      es: ['Mis inventos: Autobiografía (1919)'],
      ru: ['Мои изобретения (1919)'],
      zh: ['《我的发明》（自传，1919）'],
      ar: ['اختراعاتي (سيرة ذاتية، 1919)'],
      fr: ['Mes inventions (1919)'],
      pt: ['Minhas Invenções (1919)'],
      de: ['Meine Erfindungen (1919)'],
      ja: ['『わが発明』（1919年）'],
      ko: ['『나의 발명』(1919)']
    },
    relevanceToday: {
      bn: 'ঘরের বিদ্যুৎ সরবরাহ থেকে মোটর ও তারবিহীন প্রযুক্তি—আধুনিক বৈদ্যুতিক অবকাঠামোর মূল কাঠামোতেই টেসলার এসি-ব্যবস্থা কাজ করছে।',
      en: 'From household power grids to induction motors, modern electricity distribution still relies heavily on AC engineering he championed.',
      hi: 'घरेलू बिजली ग्रिड से लेकर इंडक्शन मोटर तक, आज की बिजली प्रणाली में टेस्ला के एसी सिद्धांत मौजूद हैं।',
      es: 'Desde redes eléctricas domésticas hasta motores de inducción, el sistema de corriente alterna sigue siendo clave hoy.',
      ru: 'От городских электросетей до двигателей — современная энергетика опирается на переменный ток, который он продвигал.',
      zh: '从电网输电到感应电机，现代电力系统至今广泛依托交流电技术。',
      ar: 'من شبكات الكهرباء المنزلية إلى المحركات، ما يزال التيار المتردد أساس الطاقة الحديثة.',
      fr: 'Des réseaux électriques aux moteurs, le courant alternatif qu’il défendit demeure essentiel.',
      pt: 'De redes elétricas a motores, a corrente alternada defendida por ele segue vital hoje.',
      de: 'Vom Stromnetz bis zum Elektromotor prägt die Wechselstromtechnik bis heute den Alltag.',
      ja: '家庭の送電網からモーターまで、彼が推進した交流システムは現代社会の基盤である。',
      ko: '가정용 전력망에서 모터까지 그가 밀었던 교류 시스템은 오늘날 전력 인프라의 핵심이다.'
    },
    sources: [
      s('Nikola Tesla — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Nikola-Tesla', 'এসি মোটর, রেডিও ও জীবনকাল যাচাইকৃত।', 'Verified AC system and inventions.'),
      s('War of the Currents', 'Wikipedia', 'https://en.wikipedia.org/wiki/War_of_the_currents', 'এসি বনাম ডিসি বিতর্ক ও এসআই একক যাচাইকৃত।', 'Verified AC/DC rivalry and SI unit context.')
    ]
  },
  'pers-socrates': {
    relatedBooks: {
      bn: ['অ্যাপোলজি (প্লেটো)', 'ক্রিটো (প্লেটো)'],
      en: ['Apology (by Plato)', 'Crito (by Plato)'],
      hi: ['अपोलॉजी (प्लेटो)', 'क्रिटो (प्लेटो)'],
      es: ['Apología de Sócrates (Platón)', 'Critón (Platón)'],
      ru: ['Апология Сократа (Платон)', 'Критон (Платон)'],
      zh: ['《申辩篇》（柏拉图）', '《克力同篇》（柏拉图）'],
      ar: ['الدفاع (أفلاطون)', 'كريتون (أفلاطون)'],
      fr: ['Apologie de Socrate (Platon)', 'Criton (Platon)'],
      pt: ['Apologia de Sócrates (Platão)', 'Críton (Platão)'],
      de: ['Apologie des Sokrates (Platon)', 'Kriton (Platon)'],
      ja: ['『ソクラテスの弁明』（プラトン）', '『クリトン』（プラトン）'],
      ko: ['『소크라테스의 변명』(플라톤)', '『크리톤』(플라톤)']
    },
    signatureWorks: {
      bn: ['নিজের কোনো লিখিত বই নেই (শিক্ষা সংরক্ষিত হয়েছে প্লেটো ও জেনোফোনের লেখায়)'],
      en: ['No surviving writings of his own (preserved via Plato and Xenophon)'],
      hi: ['स्वयं की कोई लिखित पुस्तक नहीं (विचार प्लेटो और ज़ेनोफ़ोन के ग्रंथों में सुरक्षित)'],
      es: ['Sin escritos propios (su pensamiento se conserva en Platón y Jenofonte)'],
      ru: ['Собственных сочинений не оставил (известен по трудам Платона и Ксенофонта)'],
      zh: ['本人无存世著作（思想见于柏拉图与色诺芬记录）'],
      ar: ['لا مؤلفات مكتوبة بخطه (حُفظت أفكاره عبر أفلاطون وزينوفون)'],
      fr: ['Aucun écrit personnel (connu grâce à Platon et Xénophon)'],
      pt: ['Não deixou obras escritas (registrado por Platão e Xenofonte)'],
      de: ['Keine eigenen Schriften (überliefert durch Platon und Xenophon)'],
      ja: ['自身の著作はない（プラトンやクセノフォンの記録で伝わる）'],
      ko: ['직접 쓴 저서 없음(플라톤과 크세노폰의 기록으로 전해짐)']
    },
    relevanceToday: {
      bn: 'কোনো কথা অন্ধভাবে মেনে না নিয়ে শান্তভাবে প্রশ্ন করে সত্য খোঁজার "সক্রেটিক পদ্ধতি" আজও শিক্ষা, আইন ও সাংবাদিকতার বড় হাতিয়ার।',
      en: 'Asking calm, probing questions before accepting a claim—the Socratic method—remains vital in classrooms, law, and journalism.',
      hi: 'किसी बात को आँख मूंदकर मानने के बजाय तर्कपूर्ण सवाल पूछने की सुकराती पद्धति आज भी शिक्षा और कानून में अहम है।',
      es: 'El método socrático de preguntar con calma antes de aceptar una afirmación sigue siendo clave en educación y derecho.',
      ru: 'Сократический метод — спокойно проверять утверждения вопросами — важен в учебе, праве и журналистике.',
      zh: '不盲信结论、以理性提问逼近真相的苏格拉底式对话，至今仍是教育与法律的重要方法。',
      ar: 'يبقى المنهج السقراطي في طرح الأسئلة الهادئة للوصول إلى الحقيقة أداة أساسية في التعليم والقانون.',
      fr: 'La méthode socratique de questionnement reste essentielle à l’école, au tribunal et dans la presse.',
      pt: 'O método socrático de questionar com calma segue essencial na educação, no direito e no jornalismo.',
      de: 'Die sokratische Frage-Methode bleibt in Bildung, Recht und Journalismus unverzichtbar.',
      ja: '結論をうのみにせず問い続けるソクラテス式問答法は教育・法学・報道で今も生きる。',
      ko: '무조건 믿지 않고 차분히 질문해 진실에 다가가는 소크라테스식 문답법은 오늘날에도 필수다.'
    },
    sources: [
      s('Socrates — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Socrates', 'এথেন্সের জীবন, প্রশ্নোত্তর পদ্ধতি ও বিচার যাচাইকৃত।', 'Verified life, method, and trial.'),
      s('Socrates', 'Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/socrates/', 'সক্রেটিক সমস্যা ও প্রাথমিক উৎস যাচাইকৃত।', 'Verified Socratic problem and sources.')
    ]
  },
  'pers-plato': {
    relatedBooks: {
      bn: ['দ্য রিপাবলিক', 'সিম্পোজিয়াম'],
      en: ['The Republic', 'Symposium'],
      hi: ['द रिपब्लिक', 'सिंपोज़ियम'],
      es: ['La República', 'El Banquete'],
      ru: ['Государство', 'Пир'],
      zh: ['《理想国》', '《会饮篇》'],
      ar: ['الجمهورية', 'المأدبة'],
      fr: ['La République', 'Le Banquet'],
      pt: ['A República', 'O Banquete'],
      de: ['Der Staat (Politeia)', 'Symposion'],
      ja: ['『国家』', '『饗宴』'],
      ko: ['『국가』', '『향연』']
    },
    relevanceToday: {
      bn: 'ন্যায়বিচার কী, ভালো নেতৃত্ব কেমন হওয়া উচিত এবং সত্যিকারের শিক্ষা কাকে বলে—প্লেটোর এই প্রশ্নগুলো আজও রাজনীতি ও দর্শনে আলোচিত হয়।',
      en: 'Plato’s questions about what makes a just society, a responsible leader, and real education still anchor debates in politics and philosophy.',
      hi: 'न्यायपूर्ण समाज, अच्छे नेतृत्व और सच्ची शिक्षा पर प्लेटो के सवाल आज भी राजनीति और दर्शन के केंद्र में हैं।',
      es: 'Sus preguntas sobre justicia, buen liderazgo y educación siguen guiando debates políticos y filosóficos.',
      ru: 'Вопросы Платона о справедливости, власти и образовании до сих пор остаются в центре общественных споров.',
      zh: '柏拉图关于正义、良治与教育的追问，至今仍是政治与哲学的核心议题。',
      ar: 'ما تزال أسئلة أفلاطون حول العدالة والقيادة الرشيدة والتعليم الحقيقي محور النقاش الفلسفي والسياسي.',
      fr: 'Ses questions sur la justice, le pouvoir et l’éducation structurent toujours nos débats contemporains.',
      pt: 'Suas perguntas sobre justiça, liderança e educação ainda estruturam debates atuais.',
      de: 'Platons Fragen nach Gerechtigkeit, guter Führung und Bildung prägen Debatten bis heute.',
      ja: '正義・良い統治・本当の教育とは何かという問いは今も議論の中心にある。',
      ko: '정의, 좋은 지도력, 참된 교육에 대한 플라톤의 질문은 오늘날에도 여전히 유효하다.'
    },
    sources: [
      s('Plato — Biography & Philosophy', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Plato', 'একাডেমি প্রতিষ্ঠা ও রিপাবলিক যাচাইকৃত।', 'Verified Academy and Republic.'),
      s('Plato', 'Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/plato/', 'প্রধান সংলাপ ও রাজনৈতিক বিতর্ক যাচাইকৃত।', 'Verified dialogues and critical debates.')
    ]
  },
  'pers-aristotle': {
    relatedBooks: {
      bn: ['নিকোম্যাকিয়ান এথিক্স', 'পলিটিক্স'],
      en: ['Nicomachean Ethics', 'Politics'],
      hi: ['निकोमैकियन एथिक्स', 'पॉलिटिक्स'],
      es: ['Ética a Nicómaco', 'Política'],
      ru: ['Никомахова этика', 'Политика'],
      zh: ['《尼各马可伦理学》', '《政治学》'],
      ar: ['الأخلاق النيقوماخية', 'السياسة'],
      fr: ['Éthique à Nicomaque', 'Politique'],
      pt: ['Ética a Nicômaco', 'Política'],
      de: ['Nikomachische Ethik', 'Politik'],
      ja: ['『ニコマコス倫理学』', '『政治学』'],
      ko: ['『니코마코스 윤리학』', '『정치학』']
    },
    relevanceToday: {
      bn: 'যুক্তিবিদ্যা, নীতিশাস্ত্র, জীববিজ্ঞান ও রাষ্ট্রবিজ্ঞানে তথ্য শ্রেণিবদ্ধ করার তাঁর অভ্যাস আধুনিক একাডেমিক গবেষণায় আজও ব্যবহৃত হয়।',
      en: 'His habit of classifying evidence carefully across logic, ethics, biology, and politics still shapes how research subjects are organized.',
      hi: 'तर्क, नीतिशास्त्र, जीवविज्ञान और राजनीति में जानकारी को क्रमबद्ध करने की उनकी विधि आज भी शोध में उपयोगी है।',
      es: 'Su método de clasificar observaciones en lógica, ética y biología aún estructura la investigación moderna.',
      ru: 'Его подход к систематизации знаний в логике, этике и биологии по-прежнему формирует науку.',
      zh: '他在逻辑、伦理、生物与政治中分门别类梳理证据的方法，至今影响着现代学术。',
      ar: 'ما يزال منهجه في تصنيف المعرفة بين المنطق والأخلاق والسياسة والأحياء أساسًا في البحث الحديث.',
      fr: 'Sa façon de classer les savoirs en logique, éthique et biologie structure encore la recherche.',
      pt: 'Seu hábito de organizar dados em lógica, ética e biologia segue guiando a pesquisa atual.',
      de: 'Seine systematische Gliederung von Logik, Ethik, Biologie und Politik wirkt bis heute fort.',
      ja: '論理学・倫理学・生物学・政治学を整理した手法は現代の学問体系の基礎にある。',
      ko: '논리, 윤리, 생물, 정치로 지식을 체계화한 방식은 오늘날 학문 분류의 토대다.'
    },
    sources: [
      s('Aristotle — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Aristotle', 'লাইসিয়াম, যুক্তিবিদ্যা ও নীতিশাস্ত্র যাচাইকৃত।', 'Verified Lyceum, logic, and ethics.'),
      s('Aristotle’s Political Theory', 'Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/aristotle-politics/', 'রাজনীতি ও দাসপ্রথা সংক্রান্ত সমালোচনা যাচাইকৃত।', 'Verified political theory and slavery critique.')
    ]
  },
  'pers-confucius': {
    relatedBooks: {
      bn: ['দ্য অ্যানালেক্টস (লুনইউ)'],
      en: ['The Analects (Lunyu)'],
      hi: ['द एनालेक्ट्स (लुन्यू)'],
      es: ['Las Analectas (Lunyu)'],
      ru: ['Лунь юй (Беседы и суждения)'],
      zh: ['《论语》'],
      ar: ['محاورات كونفوشيوس (لونيو)'],
      fr: ['Les Entretiens (Lunyu)'],
      pt: ['Os Analectos (Lunyu)'],
      de: ['Analekten (Gespräche)'],
      ja: ['『論語』'],
      ko: ['『논어』']
    },
    relevanceToday: {
      bn: 'শিক্ষার গুরুত্ব, পারিবারিক শ্রদ্ধা এবং নেতৃত্বের নৈতিক দায়িত্ব নিয়ে কনফুসিয়াসের শিক্ষা আজও পূর্ব এশিয়ার সমাজে ও বৈশ্বিক নীতিচিন্তায় প্রভাবশালী।',
      en: 'His stress on lifelong learning, family respect, and moral responsibility in leadership remains influential across East Asia and beyond.',
      hi: 'शिक्षा के महत्व, पारिवारिक सम्मान और नेतृत्व में नैतिक जिम्मेदारी की उनकी सीख आज भी बेहद प्रभावशाली है।',
      es: 'Su énfasis en el aprendizaje continuo, el respeto familiar y la ética del liderazgo sigue muy vigente.',
      ru: 'Его акцент на образовании, уважении к семье и моральной ответственности лидеров по-прежнему актуален.',
      zh: '他关于终身学习、家庭伦理与为政以德的教导，至今深刻影响东亚与世界。',
      ar: 'يظل تأكيده على التعلم واحترام الأسرة والمسؤولية الأخلاقية للقادة مؤثرًا بقوة اليوم.',
      fr: 'Son appel à l’éducation, au respect familial et à l’éthique politique reste très influent.',
      pt: 'Sua ênfase na educação, respeito familiar e ética na liderança continua influente.',
      de: 'Betonung auf Bildung, Respekt und verantwortungsvolle Führung bleibt bis heute prägend.',
      ja: '学びの重視・家族の敬意・指導者の道徳責任という教えは今も東アジアに生きている。',
      ko: '배움의 중요성, 가족 존중, 지도자의 도덕적 책임 강조는 오늘날에도 널리 이어진다.'
    },
    sources: [
      s('Confucius — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Confucius', 'জীবনকাল ও কনফুসীয় দর্শন যাচাইকৃত।', 'Verified lifespan and ethical teachings.'),
      s('Confucius', 'Stanford Encyclopedia of Philosophy', 'https://plato.stanford.edu/entries/confucius/', 'অ্যানালেক্টস ও আধুনিক আলোচনা যাচাইকৃত।', 'Verified Analects and contemporary scholarship.')
    ]
  },
  'pers-ibn-khaldun': {
    relatedBooks: {
      bn: ['মুকাদ্দিমা (১৩৭৭)', 'কিতাব আল-ইবার'],
      en: ['The Muqaddimah (1377)', 'Kitab al-Ibar'],
      hi: ['मुक़द्दिमा (1377)', 'किताब अल-इबर'],
      es: ['La Muqaddimah (1377)', 'Kitab al-Ibar'],
      ru: ['Мукаддима (1377)', 'Китаб аль-ибар'],
      zh: ['《历史绪论》（1377）', '《世界通史》'],
      ar: ['المقدمة (1377)', 'كتاب العبر'],
      fr: ['La Muqaddima (1377)', 'Kitab al-Ibar'],
      pt: ['A Muqaddimah (1377)', 'Kitab al-Ibar'],
      de: ['Die Muqaddima (1377)', 'Kitab al-Ibar'],
      ja: ['『歴史序説』（1377年）', '『実例集』'],
      ko: ['『역사서설』(1377)', '『교훈의 서』']
    },
    relevanceToday: {
      bn: 'অর্থনীতি, করব্যবস্থা ও সামাজিক সংহতি কীভাবে রাষ্ট্রের উত্থান-পতন ঘটায়—তাঁর এই বিশ্লেষণ আধুনিক ইতিহাস ও সমাজবিজ্ঞানে আজও পড়ানো হয়।',
      en: 'His look at how taxes, economy, and social cohesion make states rise or fall remains staple reading in history and sociology.',
      hi: 'कर, अर्थव्यवस्था और सामाजिक एकता से राज्यों के उत्थान-पतन का उनका विश्लेषण आज भी इतिहास और समाजशास्त्र में पढ़ा जाता है।',
      es: 'Su análisis de impuestos, economía y cohesión social sigue siendo lectura clave en historia y sociología.',
      ru: 'Его анализ налогов, экономики и сплоченности общества остается важным для истории и социологии.',
      zh: '他关于税收、经济与社会凝聚力决定朝代兴衰的分析，至今仍是史学与社会学经典。',
      ar: 'يبقى تحليله لدور الضرائب والاقتصاد والعصبية الاجتماعية في نهوض الدول وسقوطها ركيزة في علم الاجتماع.',
      fr: 'Son analyse des impôts, de l’économie et de la cohésion sociale reste centrale en sociologie.',
      pt: 'Sua análise sobre tributos, economia e coesão social segue essencial na história e sociologia.',
      de: 'Seine Analyse von Steuern, Wirtschaft und sozialem Zusammenhalt bleibt zentral in der Geschichtswissenschaft.',
      ja: '税制・経済・社会的連帯が国家の興亡を左右するという分析は今も重要である。',
      ko: '조세, 경제, 사회적 결속이 국가 흥망을 좌우한다는 분석은 오늘날에도 사회학의 고전이다.'
    },
    sources: [
      s('Ibn Khaldun — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Ibn-Khaldun', 'জীবনী, মুকাদ্দিমা ও আসাবিয়া যাচাইকৃত।', 'Verified biography and Muqaddimah.'),
      s('Ibn Khaldun — Muqaddimah Overview', 'Wikipedia', 'https://en.wikipedia.org/wiki/Muqaddimah', 'সমাজবিজ্ঞান ও অর্থনৈতিক বিশ্লেষণ যাচাইকৃত।', 'Verified historical method and economic ideas.')
    ]
  },
  'pers-rumi': {
    relatedBooks: {
      bn: ['মসনবি-ই-মানাভি', 'দিওয়ান-ই-শামস-ই-তাবরিজি'],
      en: ['Masnavi-ye Ma’navi', 'Divan-e Shams-e Tabrizi'],
      hi: ['मसनवी-ए-मानवी', 'दीवान-ए-शम्स-ए-तबरीज़ी'],
      es: ['Masnavi', 'Diván de Shams de Tabriz'],
      ru: ['Маснави-йи манави', 'Диван Шамса Тебризи'],
      zh: ['《玛斯纳维》', '《沙姆斯诗集》'],
      ar: ['المثنوي المعنوي', 'ديوان شمس تبريزي'],
      fr: ['Masnavi', 'Divan de Shams de Tabriz'],
      pt: ['Masnavi', 'Divã de Shams de Tabriz'],
      de: ['Masnawi', 'Diwan-e Schams-e Tabrizi'],
      ja: ['『精神的マスナヴィー』', '『シャムス詩集』'],
      ko: ['『마스나비』', '『샴스 시집』']
    },
    relevanceToday: {
      bn: 'অস্থির ও বিভক্ত বিশ্বে সহমর্মিতা, নম্রতা ও ভালোবাসার মাধ্যমে মানুষকে এক করার রুমির কবিতা আজও নানা ধর্ম ও সংস্কৃতির পাঠকদের কাছে জনপ্রিয়।',
      en: 'In a noisy, divided world, Rumi’s poems about humility, compassion, and love still speak to readers across faiths and cultures.',
      hi: 'तनाव और भेदभाव भरी दुनिया में करुणा, विनम्रता और प्रेम पर रूमी की कविताएँ आज भी हर संस्कृति के लोगों को छूती हैं।',
      es: 'En un mundo dividido, los poemas de Rumi sobre compasión, humildad y amor siguen tocando a lectores de todas las culturas.',
      ru: 'Стихи Руми о сострадании, скромности и любви по-прежнему близки читателям разных культур.',
      zh: '在分歧与喧嚣并存的今天，鲁米关于谦卑、慈悲与爱的诗行仍跨越文化打动读者。',
      ar: 'ما تزال قصائد الرومي عن التواضع والرحمة والمحبة تلامس القرّاء من مختلف الثقافات اليوم.',
      fr: 'Les poèmes de Rûmî sur la compassion, l’humilité et l’amour parlent encore à toutes les cultures.',
      pt: 'Os poemas de Rumi sobre compaixão, humildade e amor continuam tocando leitores de várias culturas.',
      de: 'Rumis Gedichte über Mitgefühl, Demut und Liebe erreichen bis heute Menschen aller Kulturen.',
      ja: '分断の時代に慈悲・謙虚・愛を歌うルーミーの詩は宗教や文化を超えて読まれ続けている。',
      ko: '갈등이 많은 시대에 겸손과 자비, 사랑을 노래한 루미의 시는 국적과 종교를 넘어 사랑받는다.'
    },
    sources: [
      s('Rumi — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Rumi', 'মসনবি ও কোনিয়ার জীবনকাল যাচাইকৃত।', 'Verified Masnavi and Konya biography.'),
      s('Rumi — Poetry & Translations', 'Wikipedia', 'https://en.wikipedia.org/wiki/Rumi', 'ফারসি কবিতা ও আধুনিক অনুবাদের প্রসঙ্গ যাচাইকৃত।', 'Verified Persian poetry and translation discussions.')
    ]
  },
  'pers-shakespeare': {
    relatedBooks: {
      bn: ['ফার্স্ট ফোলিও (১৬২৩)', 'হ্যামলেট', 'ম্যাকবেথ'],
      en: ['First Folio (1623)', 'Hamlet', 'Macbeth'],
      hi: ['फ़र्स्ट फ़ोलियो (1623)', 'हैमलेट', 'मैकबेथ'],
      es: ['First Folio (1623)', 'Hamlet', 'Macbeth'],
      ru: ['Первое фолио (1623)', 'Гамлет', 'Макбет'],
      zh: ['《第一对开本》（1623）', '《哈姆雷特》', '《麦克白》'],
      ar: ['المطوية الأولى (1623)', 'هاملت', 'ماكبث'],
      fr: ['First Folio (1623)', 'Hamlet', 'Macbeth'],
      pt: ['First Folio (1623)', 'Hamlet', 'Macbeth'],
      de: ['First Folio (1623)', 'Hamlet', 'Macbeth'],
      ja: ['『ファースト・フォリオ』（1623年）', '『ハムレット』', '『マクベス』'],
      ko: ['『퍼스트 폴리오』(1623)', '『햄릿』', '『맥베스』']
    },
    relevanceToday: {
      bn: 'ঈর্ষা, ক্ষমতা, ভালোবাসা ও বিশ্বাসঘাতকতার মতো মানবিক অনুভূতিগুলো তিনি এত নিখুঁতভাবে দেখিয়েছেন যে তাঁর নাটক আজও মঞ্চ, সিনেমা ও শিক্ষায় নতুনভাবে ফিরে আসে।',
      en: 'His sharp portraits of ambition, jealousy, love, and betrayal keep returning on stages, in films, and in classrooms worldwide.',
      hi: 'महत्वाकांक्षा, ईर्ष्या, प्रेम और विश्वासघात का उनका सटीक चित्रण आज भी मंच, सिनेमा और कक्षाओं में जीवंत है।',
      es: 'Sus retratos de ambición, celos, amor y traición siguen volviendo al teatro, al cine y a las aulas.',
      ru: 'Его образы амбиций, ревности, любви и предательства по-прежнему живут в театре, кино и школах.',
      zh: '他对野心、嫉妒、爱与背叛的深刻描摹，至今仍活跃于全球舞台、电影与课堂。',
      ar: 'ما يزال تصويره الدقيق للطموح والغيرة والحب والخيانة حيًا في المسرح والسينما والفصول الدراسية.',
      fr: 'Ses portraits de l’ambition, de la jalousie, de l’amour et de la trahison vivent toujours au théâtre et au cinéma.',
      pt: 'Seus retratos de ambição, ciúme, amor e traição seguem vivos no teatro, no cinema e nas escolas.',
      de: 'Seine Zeichnung von Ehrgeiz, Eifersucht, Liebe und Verrat bleibt auf Bühnen und in Schulen lebendig.',
      ja: '野心・嫉妬・愛・裏切りを描いた彼の戯曲は今も舞台・映画・教育で生き続けている。',
      ko: '야망, 질투, 사랑, 배신을 그린 그의 희곡은 오늘날에도 무대와 영화, 교실에서 살아 숨 쉰다.'
    },
    sources: [
      s('William Shakespeare — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/William-Shakespeare', 'স্ট্রাটফোর্ড, গ্লোব থিয়েটার ও নাটক যাচাইকৃত।', 'Verified life, Globe Theatre, and plays.'),
      s('First Folio (1623)', 'Folger Shakespeare Library', 'https://www.folger.edu/explore/shakespeares-works/first-folio/', '১৬২৩ সালের ফার্স্ট ফোলিও প্রকাশনা যাচাইকৃত।', 'Verified 1623 First Folio archive.')
    ]
  }
};
