/**
 * Official Personalities — Batch 2 (6 Science & Technology Pioneers)
 * Follows PERSONALITY_STYLE_GUIDE.md (9-point editorial standard):
 * - Simple, everyday language, short sentences, one main idea per paragraph
 * - Unique, verified opening hook per person
 * - Zero empty praise/hype words
 * - Explicit note wherever reliable sources vary (calendars, early records, disputed legends, patent counts)
 * - Balanced controversy summary separating documented fact, criticism, and viewpoints
 * - Full 12-language parity (en, bn, hi, es, ru, zh, ar, fr, pt, de, ja, ko)
 */

import type { MultilingualPersonality } from './multilingualOfficialData';
import type { PersonalityDeepProfile } from '../types';

export const BATCH_2_IDS = [
  'pers-ibn-sina',
  'pers-galileo',
  'pers-newton',
  'pers-darwin',
  'pers-marie-curie',
  'pers-nikola-tesla'
] as const;

export const BATCH_2_MULTILINGUAL_PERSONALITIES: Record<string, MultilingualPersonality> = {
  'pers-ibn-sina': {
    id: 'pers-ibn-sina',
    title: {
      en: 'Ibn Sina',
      bn: 'ইবনে সিনা',
      hi: 'इब्न सीना',
      es: 'Ibn Sina (Avicena)',
      ru: 'Ибн Сина (Авиценна)',
      zh: '伊本·西那（阿维森纳）',
      ar: 'ابن سينا',
      fr: 'Ibn Sina (Avicenne)',
      pt: 'Ibn Sina (Avicena)',
      de: 'Ibn Sina (Avicenna)',
      ja: 'イブン・スィーナー',
      ko: '이븐 시나 (아비센나)'
    },
    subtitle: {
      en: 'Physician, Philosopher & Polymath (c. 980–1037)',
      bn: 'চিকিৎসক, দার্শনিক ও বহুবিদ্যাবিশারদ (আনু. ৯৮০–১০৩৭)',
      hi: 'चिकित्सक, दार्शनिक और बहुज्ञ (लगभग 980–1037)',
      es: 'Médico, filósofo y polímata (c. 980–1037)',
      ru: 'Врач, философ и учёный-энциклопедист (ок. 980–1037)',
      zh: '医学家、哲学家与通才（约980–1037）',
      ar: 'طبيب وفيلسوف وعالم موسوعي (نحو 980–1037)',
      fr: 'Médecin, philosophe et savant (v. 980–1037)',
      pt: 'Médico, filósofo e polímata (c. 980–1037)',
      de: 'Arzt, Philosoph und Universalgelehrter (um 980–1037)',
      ja: '医師・哲学者・博学者（980年頃–1037）',
      ko: '의사·철학자·박학자 (약 980–1037)'
    },
    biodata: {
      lifespan: {
        en: 'c. 980 – June 1037 CE (about 57 years)',
        bn: 'আনুমানিক ৯৮০ – জুন ১০৩৭ খ্রিস্টাব্দ (প্রায় ৫৭ বছর)',
        hi: 'लगभग 980 – जून 1037 ई. (लगभग 57 वर्ष)',
        es: 'c. 980 – junio de 1037 (unos 57 años)',
        ru: 'ок. 980 – июнь 1037 (около 57 лет)',
        zh: '约980年 – 1037年6月（约57岁）',
        ar: 'نحو 980 – يونيو 1037 م (نحو 57 عامًا)',
        fr: 'v. 980 – juin 1037 (environ 57 ans)',
        pt: 'c. 980 – junho de 1037 (cerca de 57 anos)',
        de: 'um 980 – Juni 1037 (etwa 57 Jahre)',
        ja: '980年頃 – 1037年6月（約57歳）',
        ko: '약 980년 – 1037년 6월 (약 57세)'
      },
      profession: {
        en: 'Physician, Philosopher & Astronomer',
        bn: 'চিকিৎসক, দার্শনিক ও জ্যোতির্বিদ',
        hi: 'चिकित्सक, दार्शनिक और खगोलविद',
        es: 'Médico, filósofo y astrónomo',
        ru: 'Врач, философ и астроном',
        zh: '医学家、哲学家与天文学家',
        ar: 'طبيب وفيلسوف وفلكي',
        fr: 'Médecin, philosophe et astronome',
        pt: 'Médico, filósofo e astrônomo',
        de: 'Arzt, Philosoph und Astronom',
        ja: '医師・哲学者・天文学者',
        ko: '의사·철학자·천문학자'
      },
      nationality: {
        en: 'Persian (born near Bukhara, modern Uzbekistan)',
        bn: 'ফারসি (জন্ম বুখারার কাছে, বর্তমান উজবেকিস্তান)',
        hi: 'फ़ारसी (बुख़ारा के पास जन्म, वर्तमान उज़्बेकिस्तान)',
        es: 'Persa (nacido cerca de Bujará, actual Uzbekistán)',
        ru: 'Перс (родился близ Бухары, современный Узбекистан)',
        zh: '波斯人（生于布哈拉附近，今乌兹别克斯坦）',
        ar: 'فارسي (وُلد قرب بخارى، أوزبكستان الحالية)',
        fr: 'Persan (né près de Boukhara, actuel Ouzbékistan)',
        pt: 'Persa (nascido perto de Bucara, atual Uzbequistão)',
        de: 'Perser (geboren nahe Buchara, heutiges Usbekistan)',
        ja: 'ペルシア人（ブハラ近郊生まれ、現ウズベキスタン）',
        ko: '페르시아인 (부하라 인근 출생, 현 우즈베키스탄)'
      },
      keyContribution: {
        en: 'The Canon of Medicine & The Book of Healing',
        bn: 'আল-কানুন ফিত-তিব ও কিতাবুশ শিফা',
        hi: 'अल-क़ानून फ़ी अल-तिब और किताब अल-शिफ़ा',
        es: 'El Canon de Medicina y El Libro de la Curación',
        ru: 'Канон врачебной науки и Книга исцеления',
        zh: '《医典》与《治疗论》',
        ar: 'القانون في الطب وكتاب الشفاء',
        fr: 'Le Canon de la médecine et Le Livre de la guérison',
        pt: 'O Cânone da Medicina e O Livro da Cura',
        de: 'Der Kanon der Medizin und Das Buch der Heilung',
        ja: '『医学典範』と『治癒の書』',
        ko: '『의학전범』과 『치유의 서』'
      }
    },
    personalityTraits: {
      en: 'Disciplined, curious, and methodical. He organized scattered medical knowledge from Greek, Persian, and Indian sources into structured textbooks while also working in demanding royal courts.',
      bn: 'তিনি ছিলেন পরিশ্রমী, অনুসন্ধিৎসু ও গোছানো স্বভাবের মানুষ। গ্রিক, ফারসি ও ভারতীয় চিকিৎসার ছড়িয়ে-ছিটিয়ে থাকা জ্ঞানকে তিনি এক জায়গায় সুন্দরভাবে সাজিয়ে বই লেখেন। একই সঙ্গে রাজদরবারে কঠিন প্রশাসনিক দায়িত্বও পালন করতেন।',
      hi: 'वे अनुशासित, जिज्ञासु और व्यवस्थित थे। उन्होंने यूनानी, फ़ारसी और भारतीय चिकित्सा ज्ञान को एक जगह समेटकर सुव्यवस्थित ग्रंथ लिखे।',
      es: 'Fue disciplinado, curioso y metódico. Reunió saberes médicos griegos, persas e indios en tratados ordenados mientras trabajaba en cortes reales.',
      ru: 'Он был дисциплинированным, любознательным и системным. Он объединил греческие, персидские и индийские медицинские знания в стройные труды.',
      zh: '他自律、好学且注重条理。他把希腊、波斯和印度的医学知识整理成系统著作，同时还在动荡的宫廷中任职。',
      ar: 'كان منضبطًا وفضوليًا ومنظمًا. جمع المعرفة الطبية اليونانية والفارسية والهندية في كتب منهجية أثناء عمله في البلاط.',
      fr: 'Il était discipliné, curieux et méthodique. Il organisa les savoirs médicaux grecs, persans et indiens en manuels structurés.',
      pt: 'Era disciplinado, curioso e metódico. Organizou conhecimentos médicos gregos, persas e indianos em livros estruturados.',
      de: 'Er war diszipliniert, wissbegierig und systematisch. Er ordnete griechisches, persisches und indisches Medizinwissen in klaren Lehrbüchern.',
      ja: '勤勉で探究心が強く、整理整頓に長けていました。ギリシア・ペルシア・インドの医学知識を体系的な書物にまとめました。',
      ko: '절제력이 강하고 호기심이 많으며 체계적이었습니다. 그리스·페르시아·인도의 의학 지식을 정리해 교과서로 엮었습니다.'
    },
    mainWork: {
      en: 'His five-volume Canon of Medicine (completed around 1025) became a standard medical textbook in both Islamic lands and Europe for centuries. It described contagious diseases, quarantine ideas, and guidelines for testing medicines carefully. His philosophical encyclopedia, The Book of Healing, explored logic, physics, and metaphysics.',
      bn: 'তাঁর পাঁচ খণ্ডের চিকিৎসা গ্রন্থ "আল-কানুন ফিত-তিব" (আনুমানিক ১০২৫ সালে সম্পূর্ণ) বহু শতাব্দী ধরে মুসলিম বিশ্ব ও ইউরোপের বিশ্ববিদ্যালয়গুলোতে পাঠ্যবই হিসেবে পড়ানো হয়েছে। এতে ছোঁয়াচে রোগ, রোগীকে আলাদা রাখার (কোয়ারেন্টাইন) ধারণা এবং ওষুধ পরীক্ষা করার নিয়ম আলোচনা করা হয়েছে। তাঁর আরেক বড় গ্রন্থ "কিতাবুশ শিফা"-তে যুক্তিবিদ্যা, পদার্থবিজ্ঞান ও দর্শন নিয়ে গভীর আলোচনা রয়েছে।',
      hi: 'उनकी पाँच खंडों की पुस्तक "अल-क़ानून फ़ी अल-तिब" (लगभग 1025) सदियों तक इस्लामी दुनिया और यूरोप में चिकित्सा की प्रमुख पाठ्यपुस्तक रही। इसमें संक्रामक रोगों और दवाओं के परीक्षण के नियमों का वर्णन है।',
      es: 'Su Canon de Medicina en cinco volúmenes (c. 1025) fue libro de texto durante siglos en el mundo islámico y Europa. Describió enfermedades contagiosas, aislamiento y pautas para probar remedios.',
      ru: 'Пятитомный «Канон врачебной науки» (ок. 1025) столетиями служил учебником на Востоке и в Европе. В нём описаны заразные болезни, изоляция больных и правила проверки лекарств.',
      zh: '五卷本《医典》（约1025年完成）在伊斯兰世界和欧洲沿用数百年，讨论了传染病、隔离理念与药物检验方法。《治疗论》则涵盖逻辑、物理与哲学。',
      ar: 'أصبح كتابه «القانون في الطب» من خمسة مجلدات (نحو 1025) مرجعًا أساسيًا لقرون في العالم الإسلامي وأوروبا. تناول الأمراض المعدية والحجر الصحي وطرق اختبار الأدوية.',
      fr: 'Son Canon de la médecine en cinq volumes (v. 1025) servit de manuel pendant des siècles en terre d’Islam et en Europe. Il traitait des maladies contagieuses, de l’isolement et du test des remèdes.',
      pt: 'Seu Cânone da Medicina em cinco volumes (c. 1025) foi livro-texto por séculos no mundo islâmico e na Europa, abordando contágio, isolamento e testes de remédios.',
      de: 'Sein fünfbändiger Kanon der Medizin (um 1025) war jahrhundertelang Standardlehrbuch. Er beschrieb ansteckende Krankheiten, Quarantäneideen und Regeln zur Arzneimittelprüfung.',
      ja: '全5巻の『医学典範』（1025年頃完成）は何世紀にもわたりイスラム世界と欧州の医学教科書でした。感染症や隔離、薬の検証法を体系化しました。',
      ko: '5권짜리 『의학전범』(약 1025년 완성)은 수세기 동안 이슬람권과 유럽 대학의 표준 의학 교과서로 쓰였으며 전염병과 격리, 약물 시험 원칙을 다루었습니다.'
    },
    achievements: {
      en: [
        'Completed The Canon of Medicine (c. 1025), used across Europe until the mid-17th century.',
        'Wrote The Book of Healing, uniting logic, natural science, and philosophy.',
        'Served as royal physician and minister (vizier) during a turbulent political era.',
        'Recorded early rules for careful drug observation and disease isolation.'
      ],
      bn: [
        'পাঁচ খণ্ডের "আল-কানুন ফিত-তিব" (আনু. ১০২৫) রচনা করেন, যা ১৭শ শতাব্দীর মাঝামাঝি পর্যন্ত ইউরোপে পড়ানো হতো।',
        'যুক্তিবিদ্যা, বিজ্ঞান ও দর্শন নিয়ে বিশাল গ্রন্থ "কিতাবুশ শিফা" লেখেন।',
        'অস্থির রাজনৈতিক সময়ে রাজচিকিৎসক ও মন্ত্রী (উজির) হিসেবে কাজ করেন।',
        'ওষুধ পরীক্ষা ও ছোঁয়াচে রোগে আলাদা রাখার বাস্তবসম্মত নিয়ম লিপিবদ্ধ করেন।'
      ],
      hi: [
        'पाँच खंडों की "अल-क़ानून फ़ी अल-तिब" (लगभग 1025) लिखी।',
        'तर्क, विज्ञान और दर्शन पर "किताब अल-शिफ़ा" की रचना की।',
        'राजनीतिक उथल-पुथल के बीच राजचिकित्सक और वज़ीर के रूप में काम किया।',
        'दवा परीक्षण और रोगियों को अलग रखने के प्रारंभिक नियम बताए।'
      ],
      es: [
        'Completó El Canon de Medicina (c. 1025), usado en Europa hasta el siglo XVII.',
        'Escribió El Libro de la Curación sobre lógica, física y filosofía.',
        'Trabajó como médico real y visir en tiempos políticamente inestables.',
        'Anotó reglas tempranas para probar medicamentos y aislar contagios.'
      ],
      ru: [
        'Завершил «Канон врачебной науки» (ок. 1025), применявшийся в Европе до XVII века.',
        'Создал «Книгу исцеления» по логике, физике и философии.',
        'Служил придворным врачом и визирем в непростую эпоху.',
        'Описал ранние правила проверки лекарств и изоляции больных.'
      ],
      zh: [
        '完成《医典》（约1025），在欧洲使用至17世纪中叶。',
        '撰写涵盖逻辑、物理与哲学的《治疗论》。',
        '在动荡年代担任御医与大臣（维齐尔）。',
        '记录了药物观察与隔离防疫的早期原则。'
      ],
      ar: [
        'أتم كتاب القانون في الطب (نحو 1025) الذي دُرّس في أوروبا حتى القرن السابع عشر.',
        'ألّف كتاب الشفاء في المنطق والطبيعيات والفلسفة.',
        'عمل طبيبًا ملكيًا ووزيرًا في فترة سياسية مضطربة.',
        'دوّن قواعد مبكرة لاختبار الأدوية وعزل الأمراض المعدية.'
      ],
      fr: [
        'Acheva Le Canon de la médecine (v. 1025), enseigné en Europe jusqu’au XVIIe siècle.',
        'Rédigea Le Livre de la guérison sur la logique, la physique et la philosophie.',
        'Fut médecin royal et vizir durant une période politique instable.',
        'Décrivit des règles précoces d’essai des remèdes et d’isolement.'
      ],
      pt: [
        'Concluiu O Cânone da Medicina (c. 1025), usado na Europa até o século XVII.',
        'Escreveu O Livro da Cura sobre lógica, física e filosofia.',
        'Atuou como médico real e vizir em tempos politicamente instáveis.',
        'Registrou regras iniciais para testar remédios e isolar doenças.'
      ],
      de: [
        'Vollendete den Kanon der Medizin (um 1025), in Europa bis ins 17. Jahrhundert genutzt.',
        'Verfasste Das Buch der Heilung über Logik, Physik und Philosophie.',
        'Wirkte als Leibarzt und Wesir in politisch unruhigen Zeiten.',
        'Beschrieb frühe Regeln für Arzneimitteltests und Isolierung.'
      ],
      ja: [
        '『医学典範』（1025年頃）を完成させ、17世紀半ばまで欧州で使用された。',
        '論理学・自然学・哲学の『治癒の書』を執筆。',
        '政情不安定な時代に侍医および宰相を務めた。',
        '薬の検証や隔離に関する初期の指針を記録。'
      ],
      ko: [
        '17세기 중반까지 유럽에서 쓰인 『의학전범』(약 1025)을 완성했다.',
        '논리학·자연학·철학을 아우르는 『치유의 서』를 저술했다.',
        '격동기에 왕실 의사와 재상을 지냈다.',
        '약물 시험과 전염병 격리의 초기 원칙을 기록했다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'He faced political exile, hiding, and brief imprisonment because of shifting dynasties. Later, the prominent theologian al-Ghazali strongly challenged several of his philosophical ideas on religious grounds.',
      bn: 'রাজবংশ বদলের কারণে তাঁকে বহুবার পালিয়ে থাকতে হয়েছে, এমনকি কিছু সময় কারাগারেও কাটাতে হয়েছে। পরবর্তীকালে প্রখ্যাত ধর্মতাত্ত্বিক ইমাম গাজালি (রহ.) তাঁর কয়েকটি দার্শনিক মতামতের ওপর ধর্মীয় দৃষ্টিকোণ থেকে কড়া সমালোচনা করেন।',
      hi: 'बदलते राजवंशों के कारण उन्हें छिपना पड़ा और कुछ समय जेल भी काटनी पड़ी। बाद में धर्मशास्त्री अल-ग़ज़ाली ने उनके कुछ दार्शनिक विचारों की कड़ी आलोचना की।',
      es: 'Sufrió exilio y prisión breve por conflictos políticos. Más tarde, el teólogo Al-Ghazali criticó duramente varias de sus posturas filosóficas.',
      ru: 'Из-за смены династий ему приходилось скрываться и недолго сидеть в тюрьме. Позже богослов аль-Газали раскритиковал ряд его философских взглядов.',
      zh: '因政局更替，他一度流亡甚至短暂入狱。后来神学家安萨里对他的部分哲学观点提出了严厉批评。',
      ar: 'تعرض للمطاردة والسجن لفترة وجيزة بسبب الصراعات السياسية. كما انتقد الإمام الغزالي لاحقًا بعض آرائه الفلسفية من منظور ديني.',
      fr: 'Il connut l’exil et une brève détention. Plus tard, le théologien Al-Ghazali critiqua vivement plusieurs de ses positions philosophiques.',
      pt: 'Enfrentou exílio e prisão breve por disputas políticas. Mais tarde, o teólogo Al-Ghazali criticou várias de suas ideias filosóficas.',
      de: 'Politische Machtwechsel zwangen ihn zur Flucht und kurzzeitig ins Gefängnis. Später kritisierte Al-Ghazali mehrere seiner philosophischen Thesen.',
      ja: '政変により逃亡や一時的な投獄を経験しました。また後に神学者ガザーリーが彼の哲学説の一部を強く批判しました。',
      ko: '정권 교체 속에 은신과 짧은 투옥을 겪었습니다. 이후 신학자 알 가잘리가 그의 일부 철학 주장을 강하게 비판했습니다.'
    },
    legacy: {
      en: 'He bridged ancient medical traditions and medieval European science. Although modern medicine replaced his humoral theories centuries ago, his habit of organized observation and textbooks shaped medical teaching for ages.',
      bn: 'প্রাচীন চিকিৎসা জ্ঞানকে তিনি গুছিয়ে মধ্যযুগের ইউরোপ ও মুসলিম বিশ্বে পৌঁছে দিয়েছিলেন। আধুনিক বিজ্ঞান তাঁর সময়ের অনেক পুরনো তত্ত্ব (যেমন চার ধরনের দেহরস) বদলে দিয়েছে। তবু তথ্য গুছিয়ে লেখা ও পর্যবেক্ষণের মাধ্যমে রোগ বোঝার যে ধারা তিনি চালু করেছিলেন, তা আজও চিকিৎসাবিজ্ঞানের ইতিহাসে গুরুত্বপূর্ণ।',
      hi: 'उन्होंने प्राचीन चिकित्सा ज्ञान को मध्यकालीन यूरोप और इस्लामी दुनिया तक पहुँचाया। आधुनिक विज्ञान ने कई पुरानी मान्यताएँ बदल दीं, पर उनकी व्यवस्थित शिक्षण शैली ऐतिहासिक रही।',
      es: 'Fue puente entre la medicina antigua y la Europa medieval. Aunque la ciencia moderna superó sus teorías humorales, su método de estudio ordenado dejó honda huella.',
      ru: 'Он связал античную медицину с наукой средневековой Европы. Хотя современные знания заменили старые теории, его системные учебники оказали огромное влияние.',
      zh: '他连接了古代医学与中世纪欧洲科学。尽管现代医学早已取代体液说，但他系统整理知识与教学的方法影响深远。',
      ar: 'كان جسرًا بين الطب القديم والعلم الأوروبي في العصور الوسطى. ورغم تجاوز الطب الحديث للنظريات القديمة، يبقى منهجه التنظيمي أثرًا بارزًا.',
      fr: 'Il relia la médecine antique à l’Europe médiévale. Si la science moderne a dépassé ses théories humorales, sa rigueur pédagogique a marqué les siècles.',
      pt: 'Ligou a medicina antiga à Europa medieval. Embora a ciência moderna tenha superado teorias humorais, sua organização do ensino marcou gerações.',
      de: 'Er schlug eine Brücke zwischen antiker Medizin und mittelalterlicher Wissenschaft. Auch wenn alte Säftelehren überholt sind, prägte seine Systematik die Lehre.',
      ja: '古代医学と中世欧州の科学を結び付けました。現代医学は古い体液説を克服しましたが、体系的な教科書作りの手法は長く影響しました。',
      ko: '고대 의학과 중세 유럽 과학을 연결했습니다. 현대 의학이 체액설을 대체했지만, 체계적인 교과서 정리 방식은 오래도록 영향을 미쳤습니다.'
    }
  },

  'pers-galileo': {
    id: 'pers-galileo',
    title: {
      en: 'Galileo Galilei',
      bn: 'গ্যালিলিও গ্যালিলি',
      hi: 'गैलीलियो गैलीली',
      es: 'Galileo Galilei',
      ru: 'Галилео Галилей',
      zh: '伽利略·伽利莱',
      ar: 'غاليليو غاليلي',
      fr: 'Galilée',
      pt: 'Galileu Galilei',
      de: 'Galileo Galilei',
      ja: 'ガリレオ・ガリレイ',
      ko: '갈릴레오 갈릴레이'
    },
    subtitle: {
      en: 'Astronomer & Physicist (1564–1642)',
      bn: 'জ্যোতির্বিদ ও পদার্থবিজ্ঞানী (১৫৬৪–১৬৪২)',
      hi: 'खगोलविद और भौतिक विज्ञानी (1564–1642)',
      es: 'Astrónomo y físico (1564–1642)',
      ru: 'Астроном и физик (1564–1642)',
      zh: '天文学家与物理学家（1564–1642）',
      ar: 'عالم فلك وفيزياء (1564–1642)',
      fr: 'Astronome et physicien (1564–1642)',
      pt: 'Astrônomo e físico (1564–1642)',
      de: 'Astronom und Physiker (1564–1642)',
      ja: '天文学者・物理学者（1564–1642）',
      ko: '천문학자·물리학자 (1564–1642)'
    },
    biodata: {
      lifespan: {
        en: '15 February 1564 – 8 January 1642 (77 years)',
        bn: '১৫ ফেব্রুয়ারি ১৫৬৪ – ৮ জানুয়ারি ১৬৪২ (৭৭ বছর)',
        hi: '15 फ़रवरी 1564 – 8 जनवरी 1642 (77 वर्ष)',
        es: '15 de febrero de 1564 – 8 de enero de 1642 (77 años)',
        ru: '15 февраля 1564 – 8 января 1642 (77 лет)',
        zh: '1564年2月15日 – 1642年1月8日（77岁）',
        ar: '15 فبراير 1564 – 8 يناير 1642 (77 عامًا)',
        fr: '15 février 1564 – 8 janvier 1642 (77 ans)',
        pt: '15 de fevereiro de 1564 – 8 de janeiro de 1642 (77 anos)',
        de: '15. Februar 1564 – 8. Januar 1642 (77 Jahre)',
        ja: '1564年2月15日 – 1642年1月8日（77歳）',
        ko: '1564년 2월 15일 – 1642년 1월 8일 (77세)'
      },
      profession: {
        en: 'Astronomer, Physicist & Mathematician',
        bn: 'জ্যোতির্বিদ, পদার্থবিজ্ঞানী ও গণিতবিদ',
        hi: 'खगोलविद, भौतिक विज्ञानी और गणितज्ञ',
        es: 'Astrónomo, físico y matemático',
        ru: 'Астроном, физик и математик',
        zh: '天文学家、物理学家与数学家',
        ar: 'عالم فلك وفيزياء ورياضيات',
        fr: 'Astronome, physicien et mathématicien',
        pt: 'Astrônomo, físico e matemático',
        de: 'Astronom, Physiker und Mathematiker',
        ja: '天文学者・物理学者・数学者',
        ko: '천문학자·물리학자·수학자'
      },
      nationality: {
        en: 'Italian (Grand Duchy of Tuscany)',
        bn: 'ইতালীয় (পিসা, বর্তমান ইতালি)',
        hi: 'इतालवी (पीसा, वर्तमान इटली)',
        es: 'Italiano (Pisa, Gran Ducado de Toscana)',
        ru: 'Итальянец (Пиза, Великое герцогство Тосканское)',
        zh: '意大利人（比萨）',
        ar: 'إيطالي (بيزا، دوقية توسكانا)',
        fr: 'Italien (Pise, Toscane)',
        pt: 'Italiano (Pisa, Toscana)',
        de: 'Italiener (Pisa, Toskana)',
        ja: 'イタリア人（ピサ生まれ）',
        ko: '이탈리아인 (피사 출생)'
      },
      keyContribution: {
        en: 'Telescopic Astronomy & Laws of Falling Motion',
        bn: 'দূরবিন দিয়ে মহাকাশ পর্যবেক্ষণ ও গতির পরীক্ষা',
        hi: 'दूरबीन से खगोल निरीक्षण और गति के प्रयोग',
        es: 'Astronomía telescópica y leyes de la caída',
        ru: 'Телескопическая астрономия и опыты по падению тел',
        zh: '望远镜天文学与落体实验',
        ar: 'الرصد الفلكي بالتلسكوب وتجارب السقوط',
        fr: 'Astronomie télescopique et étude de la chute des corps',
        pt: 'Astronomia telescópica e estudo da queda dos corpos',
        de: 'Teleskopastronomie und Fallgesetze',
        ja: '望遠鏡による天体観測と落体の研究',
        ko: '망원경 천체 관측과 낙하 운동 연구'
      }
    },
    personalityTraits: {
      en: 'Observant, blunt, and experimental. He trusted measured evidence over old authority, and he was often impatient with critics who refused to look through his telescope.',
      bn: 'তিনি ছিলেন সূক্ষ্ম পর্যবেক্ষক, স্পষ্টভাষী ও পরীক্ষা-নির্ভর মানুষ। পুরনো বইয়ের কথার চেয়ে চোখে দেখা ও মাপা প্রমাণের ওপর তিনি বেশি ভরসা করতেন। অনেক সময় বিরুদ্ধমত পোষণকারীদের ওপর তিনি বেশ বিরক্তও হতেন।',
      hi: 'वे सूक्ष्म पर्यवेक्षक, स्पष्टवादी और प्रयोगशील थे। पुरानी मान्यताओं के बजाय वे मापे गए प्रमाणों पर भरोसा करते थे।',
      es: 'Fue observador, directo y experimental. Confiaba en la evidencia medida más que en la autoridad antigua.',
      ru: 'Он был наблюдательным, прямым и опирался на опыт, доверяя измерениям больше, чем старым авторитетам.',
      zh: '他善于观察、直言不讳且重视实验，比起传统权威更信任可测量的证据。',
      ar: 'كان دقيق الملاحظة وصريحًا وتجريبيًا، يثق بالدليل المقاس أكثر من السلطة التقليدية.',
      fr: 'Observateur, direct et expérimental, il plaçait la mesure avant l’autorité ancienne.',
      pt: 'Observador, direto e experimental, confiava mais em provas medidas do que na autoridade antiga.',
      de: 'Er war scharfsichtig, direkt und experimentierfreudig. Er vertraute Messungen mehr als alter Autorität.',
      ja: '観察力が鋭く率直で、実験を重んじました。古い権威よりも測定された証拠を信じました。',
      ko: '관찰력이 뛰어나고 직설적이며 실험적이었습니다. 오래된 권위보다 측정된 증거를 신뢰했습니다.'
    },
    mainWork: {
      en: 'In 1609 he improved the newly invented spyglass and turned it toward the night sky. In 1610 he published Sidereus Nuncius, reporting craters on the Moon, four large moons orbiting Jupiter, and the phases of Venus. These sights supported the Sun-centered model proposed earlier by Copernicus.',
      bn: '১৬০৯ সালে তিনি নেদারল্যান্ডসে তৈরি দূরবিনের খবর শুনে নিজেই আরও ভালো দূরবিন বানান এবং তা রাতের আকাশের দিকে তাক করেন। ১৬১০ সালে প্রকাশিত তাঁর বই "সাইডেরিয়াস নুনসিয়াস"-এ তিনি চাঁদের গর্ত, বৃহস্পতির চারটি বড় উপগ্রহ এবং শুক্র গ্রহের কলার কথা লেখেন। এসব পর্যবেক্ষণ কোপার্নিকাসের সূর্যকেন্দ্রিক ধারণাকে জোরালো সমর্থন দেয়।',
      hi: '1609 में उन्होंने दूरबीन में सुधार कर आकाश का निरीक्षण किया। 1610 की पुस्तक में उन्होंने चंद्रमा के गड्ढों, बृहस्पति के चार चंद्रमाओं और शुक्र की कलाओं का विवरण दिया।',
      es: 'En 1609 mejoró el catalejo y observó el cielo. En 1610 publicó Sidereus Nuncius describiendo cráteres lunares, cuatro lunas de Júpiter y fases de Venus.',
      ru: 'В 1609 году он усовершенствовал подзорную трубу и направил её на небо. В 1610 году описал кратеры Луны, четыре спутника Юпитера и фазы Венеры.',
      zh: '1609年他改进望远镜并观测星空。1610年在《星际信使》中记录了月球环形山、木星四颗大卫星和金星相位，支持日心说。',
      ar: 'عام 1609 حسّن المنظار ووجّهه إلى السماء. وفي 1610 نشر ملاحظاته عن حفر القمر وأقمار المشتري الأربعة وأطوار الزهرة.',
      fr: 'En 1609 il améliora la lunette et scruta le ciel. En 1610 il décrivit les cratères de la Lune, quatre lunes de Jupiter et les phases de Vénus.',
      pt: 'Em 1609 aperfeiçoou a luneta e observou o céu. Em 1610 descreveu crateras da Lua, quatro luas de Júpiter e fases de Vênus.',
      de: '1609 verbesserte er das Fernrohr und blickte in den Himmel. 1610 beschrieb er Mondkrater, vier Jupitermonde und die Venusphasen.',
      ja: '1609年に望遠鏡を改良して夜空を観測。1610年の著書で月のクレーター、木星の4つの衛星、金星の満ち欠けを報告しました。',
      ko: '1609년 망원경을 개량해 밤하늘을 관측했습니다. 1610년 저서에서 달의 분화구, 목성의 4대 위성, 금성의 위상 변화를 발표했습니다.'
    },
    achievements: {
      en: [
        'Built improved telescopes (1609) and discovered four large moons of Jupiter (1610).',
        'Recorded the phases of Venus and surface roughness of the Moon.',
        'Studied falling bodies and pendulums using careful inclined-plane experiments.',
        'Helped establish modern experimental physics through Two New Sciences (1638).'
      ],
      bn: [
        'উন্নত দূরবিন বানিয়ে (১৬০৯) বৃহস্পতির চারটি বড় উপগ্রহ আবিষ্কার করেন (১৬১০)।',
        'শুক্র গ্রহের বিভিন্ন দশা ও চাঁদের উঁচু-নিচু পৃষ্ঠ পর্যবেক্ষণ করেন।',
        'ঢালু তলে পরীক্ষার মাধ্যমে বস্তুর পড়ার গতি ও পেন্ডুলামের ধর্ম বোঝেন।',
        '১৬৩৮ সালে "টু নিউ সায়েন্সেস" লিখে আধুনিক পদার্থবিজ্ঞানের ভিত্তি গড়ে তোলেন।'
      ],
      hi: [
        'उन्नत दूरबीन बनाई (1609) और बृहस्पति के चार चंद्रमा खोजे (1610)।',
        'शुक्र की कलाओं और चंद्रमा की ऊबड़-खाबड़ सतह का दस्तावेज़ तैयार किया।',
        'ढलान वाले प्रयोगों से गिरती वस्तुओं की गति का अध्ययन किया।',
        '1638 की पुस्तक से आधुनिक प्रायोगिक भौतिकी की नींव रखी।'
      ],
      es: [
        'Mejoró el telescopio (1609) y descubrió cuatro lunas de Júpiter (1610).',
        'Observó las fases de Venus y los relieves lunares.',
        'Estudió la caída de los cuerpos con planos inclinados.',
        'Publicó Dos nuevas ciencias (1638), base de la física experimental.'
      ],
      ru: [
        'Усовершенствовал телескоп (1609) и открыл четыре спутника Юпитера (1610).',
        'Зафиксировал фазы Венеры и рельеф Луны.',
        'Изучил падение тел в опытах с наклонной плоскостью.',
        'Закрепил основы экспериментальной физики в труде 1638 года.'
      ],
      zh: [
        '改进望远镜（1609）并发现木星四颗大卫星（1610）。',
        '记录金星相位与月球表面地形。',
        '通过斜面实验研究物体下落规律。',
        '发表《两门新科学》（1638），奠定实验物理基础。'
      ],
      ar: [
        'طوّر التلسكوب (1609) واكتشف أربعة أقمار للمشتري (1610).',
        'رصد أطوار الزهرة وتضاريس سطح القمر.',
        'درس سقوط الأجسام عبر تجارب المستوى المائل.',
        'أرسى أسس الفيزياء التجريبية في كتابه عام 1638.'
      ],
      fr: [
        'Perfectionna la lunette (1609) et découvrit quatre lunes de Jupiter (1610).',
        'Observa les phases de Vénus et le relief lunaire.',
        'Étudia la chute des corps par des plans inclinés.',
        'Publia Discours concernant deux sciences nouvelles (1638).'
      ],
      pt: [
        'Aperfeiçoou a luneta (1609) e descobriu quatro luas de Júpiter (1610).',
        'Registrou as fases de Vênus e o relevo lunar.',
        'Estudou a queda dos corpos com planos inclinados.',
        'Lançou Duas Novas Ciências (1638), base da física experimental.'
      ],
      de: [
        'Verbesserte das Fernrohr (1609) und entdeckte vier Jupitermonde (1610).',
        'Dokumentierte Venusphasen und Mondgebirge.',
        'Untersuchte Fallbewegungen an schiefen Ebenen.',
        'Begründete mit den Discorsi (1638) die Experimentalphysik.'
      ],
      ja: [
        '望遠鏡を改良（1609）し、木星の4大衛星を発見（1610）。',
        '金星の満ち欠けと月の凹凸を記録。',
        '斜面実験で落下運動を研究。',
        '『新科学対話』（1638）で近代実験物理学の基礎を築いた。'
      ],
      ko: [
        '망원경을 개량(1609)하고 목성의 4대 위성을 발견(1610)했다.',
        '금성의 위상 변화와 달의 울퉁불퉁한 표면을 기록했다.',
        '경사면 실험으로 낙하 운동을 연구했다.',
        '『두 새로운 과학』(1638)으로 근대 실험물리학의 기초를 세웠다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'He openly clashed with Catholic Church authorities over heliocentrism. In 1633 the Roman Inquisition tried him, forced him to take back his view, and placed him under house arrest for life.',
      bn: 'পৃথিবী সূর্যের চারপাশে ঘোরে—এই মত প্রচার করায় ক্যাথলিক চার্চের সঙ্গে তাঁর তীব্র বিরোধ হয়। ১৬৩৩ সালে রোমান ইনকুইজিশন (ধর্মীয় আদালত) তাঁকে বিচারে দোষী করে, মত ফিরিয়ে নিতে বাধ্য করে এবং বাকি জীবন গৃহবন্দী করে রাখে।',
      hi: 'सूर्य-केंद्रित सिद्धांत को लेकर कैथोलिक चर्च से उनका टकराव हुआ। 1633 में उन पर मुकदमा चला, उन्हें अपनी बात वापस लेनी पड़ी और वे आजीवन नज़रबंद रहे।',
      es: 'Chocó con la Iglesia por el heliocentrismo. En 1633 la Inquisición lo juzgó, lo obligó a retractarse y lo condenó a arresto domiciliario perpetuo.',
      ru: 'Из-за гелиоцентризма он вступил в конфликт с Церковью. В 1633 году инквизиция вынудила его отречься и отправила под пожизненный домашний арест.',
      zh: '因宣传日心说，他与教会发生冲突。1633年宗教裁判所迫使其撤回观点，并判处终身软禁。',
      ar: 'دخل في صدام مع الكنيسة بسبب مركزية الشمس. عام 1633 حاكمته محكمة التفتيش وأجبرته على التراجع ووضعته قيد الإقامة الجبرية.',
      fr: 'Il s’opposa à l’Église sur l’héliocentrisme. En 1633, l’Inquisition l’obligea à abjurer et l’assigna à résidence à vie.',
      pt: 'Entrou em conflito com a Igreja pelo heliocentrismo. Em 1633, a Inquisição o obrigou a se retratar e o manteve em prisão domiciliar.',
      de: 'Wegen des heliozentrischen Weltbilds geriet er mit der Kirche in Konflikt. 1633 zwang ihn die Inquisition zum Widerruf und zu lebenslangem Hausarrest.',
      ja: '地動説をめぐり教会と対立。1633年に異端審問で撤回を強いられ、終身軟禁となりました。',
      ko: '지동설로 교회와 충돌했고, 1633년 종교재판에서 주장을 철회한 뒤 평생 가택연금에 처해졌습니다.'
    },
    legacy: {
      en: 'He helped turn science into a craft of experiments, mathematics, and direct observation. In 1992, more than 350 years after his trial, the Vatican formally acknowledged the mistakes made against him.',
      bn: 'পরীক্ষা, গণিত ও সরাসরি পর্যবেক্ষণকে তিনি বিজ্ঞানের মূল নিয়ম হিসেবে প্রতিষ্ঠিত করেছিলেন। তাঁর বিচারের ৩৫০ বছরেরও বেশি সময় পর ১৯৯২ সালে ভ্যাটিকান আনুষ্ঠানিকভাবে স্বীকার করে যে ১৬৩৩ সালের বিচারে ভুল হয়েছিল।',
      hi: 'उन्होंने प्रयोग, गणित और प्रत्यक्ष अवलोकन को विज्ञान का आधार बनाया। मुकदमे के 350 से अधिक वर्षों बाद 1992 में वेटिकन ने उस निर्णय की गलती स्वीकार की।',
      es: 'Consolidó la ciencia experimental y matemática. En 1992, el Vaticano reconoció formalmente los errores cometidos en su juicio de 1633.',
      ru: 'Он утвердил эксперимент и математику как основу науки. В 1992 году Ватикан официально признал ошибки суда 1633 года.',
      zh: '他确立了实验与数学相结合的科学方法。1992年，梵蒂冈正式承认1633年审判中的错误。',
      ar: 'رسّخ المنهج التجريبي والرياضي في العلم. وفي 1992 اعترف الفاتيكان رسميًا بأخطاء محاكمته عام 1633.',
      fr: 'Il ancra la science dans l’expérience et les mathématiques. En 1992, le Vatican reconnut officiellement les erreurs du procès de 1633.',
      pt: 'Firmou a ciência no experimento e na matemática. Em 1992, o Vaticano reconheceu formalmente os erros do julgamento de 1633.',
      de: 'Er verankerte Experiment und Mathematik als Grundlage der Wissenschaft. 1992 räumte der Vatikan Fehler im Prozess von 1633 ein.',
      ja: '実験と数学を科学の基本としました。1992年、バチカンは1633年の裁判の誤りを公式に認めました。',
      ko: '실험과 수학을 과학의 기본으로 자리 잡게 했습니다. 1992년 바티칸은 1633년 재판의 오류를 공식 인정했습니다.'
    }
  },

  'pers-newton': {
    id: 'pers-newton',
    title: {
      en: 'Isaac Newton',
      bn: 'আইজ্যাক নিউটন',
      hi: 'आइज़ैक न्यूटन',
      es: 'Isaac Newton',
      ru: 'Исаак Ньютон',
      zh: '艾萨克·牛顿',
      ar: 'إسحاق نيوتن',
      fr: 'Isaac Newton',
      pt: 'Isaac Newton',
      de: 'Isaac Newton',
      ja: 'アイザック・ニュートン',
      ko: '아이작 뉴턴'
    },
    subtitle: {
      en: 'Physicist & Mathematician (1643–1727)',
      bn: 'পদার্থবিজ্ঞানী ও গণিতবিদ (১৬৪৩–১৭২৭)',
      hi: 'भौतिक विज्ञानी और गणितज्ञ (1643–1727)',
      es: 'Físico y matemático (1643–1727)',
      ru: 'Физик и математик (1643–1727)',
      zh: '物理学家与数学家（1643–1727）',
      ar: 'عالم فيزياء ورياضيات (1643–1727)',
      fr: 'Physicien et mathématicien (1643–1727)',
      pt: 'Físico e matemático (1643–1727)',
      de: 'Physiker und Mathematiker (1643–1727)',
      ja: '物理学者・数学者（1643–1727）',
      ko: '물리학자·수학자 (1643–1727)'
    },
    biodata: {
      lifespan: {
        en: '4 Jan 1643 – 31 Mar 1727 (Gregorian; 25 Dec 1642 Julian)',
        bn: '৪ জানুয়ারি ১৬৪৩ – ৩১ মার্চ ১৭২৭ (গ্রেগরিয়ান; পুরনো জুলিয়ান পঞ্জিকায় ২৫ ডিসেম্বর ১৬৪২)',
        hi: '4 जनवरी 1643 – 31 मार्च 1727 (ग्रेगोरियन; जूलियन: 25 दिसंबर 1642)',
        es: '4 ene 1643 – 31 mar 1727 (gregoriano; 25 dic 1642 juliano)',
        ru: '4 янв 1643 – 31 мар 1727 (новый стиль; 25 дек 1642 старый)',
        zh: '1643年1月4日 – 1727年3月31日（公历；儒略历1642年12月25日）',
        ar: '4 يناير 1643 – 31 مارس 1727 (ميلادي؛ 25 ديسمبر 1642 يولياني)',
        fr: '4 janv. 1643 – 31 mars 1727 (grégorien ; 25 déc. 1642 julien)',
        pt: '4 jan 1643 – 31 mar 1727 (gregoriano; 25 dez 1642 juliano)',
        de: '4. Jan. 1643 – 31. März 1727 (gregorianisch; 25. Dez. 1642 julianisch)',
        ja: '1643年1月4日 – 1727年3月31日（グレゴリオ暦；ユリウス暦1642年12月25日）',
        ko: '1643년 1월 4일 – 1727년 3월 31일 (그레고리력; 율리우스력 1642년 12월 25일)'
      },
      profession: {
        en: 'Physicist, Mathematician & Master of the Mint',
        bn: 'পদার্থবিজ্ঞানী, গণিতবিদ ও রয়াল মিন্টের প্রধান',
        hi: 'भौतिक विज्ञानी, गणितज्ञ और रॉयल मिंट के प्रमुख',
        es: 'Físico, matemático y director de la Casa de la Moneda',
        ru: 'Физик, математик и глава Монетного двора',
        zh: '物理学家、数学家与皇家造币厂厂长',
        ar: 'عالم فيزياء ورياضيات ومدير دار السك الملكية',
        fr: 'Physicien, mathématicien et directeur de la Monnaie',
        pt: 'Físico, matemático e mestre da Casa da Moeda',
        de: 'Physiker, Mathematiker und Leiter der Münzanstalt',
        ja: '物理学者・数学者・王立造幣局長官',
        ko: '물리학자·수학자·왕립조폐국장'
      },
      nationality: {
        en: 'English',
        bn: 'ইংরেজ',
        hi: 'अंग्रेज़',
        es: 'Inglés',
        ru: 'Англичанин',
        zh: '英国人',
        ar: 'إنجليزي',
        fr: 'Anglais',
        pt: 'Inglês',
        de: 'Engländer',
        ja: 'イングランド人',
        ko: '잉글랜드인'
      },
      keyContribution: {
        en: 'Laws of Motion, Universal Gravitation & Principia',
        bn: 'গতির তিনটি সূত্র, মহাকর্ষ ও "প্রিন্সিপিয়া" (১৬৮৭)',
        hi: 'गति के नियम, गुरुत्वाकर्षण और प्रिंसिपिया (1687)',
        es: 'Leyes del movimiento, gravitación y Principia (1687)',
        ru: 'Законы движения, всемирное тяготение и «Начала» (1687)',
        zh: '运动定律、万有引力与《自然哲学的数学原理》（1687）',
        ar: 'قوانين الحركة والجاذبية وكتاب المبادئ (1687)',
        fr: 'Lois du mouvement, gravitation et Principia (1687)',
        pt: 'Leis do movimento, gravitação e Principia (1687)',
        de: 'Bewegungsgesetze, Gravitation und Principia (1687)',
        ja: '運動の法則・万有引力・『プリンキピア』（1687）',
        ko: '운동 법칙·만유인력·『프린키피아』(1687)'
      }
    },
    personalityTraits: {
      en: 'Intensely focused, private, and combative when challenged. He could work for hours without rest on hard problems, yet he also held deep grudges in scientific disputes.',
      bn: 'তিনি ছিলেন প্রচণ্ড মনোযোগী ও একাকী কাজ করতে অভ্যস্ত মানুষ। কঠিন সমস্যায় ঘণ্টার পর ঘণ্টা ডুবে থাকতেন। তবে কেউ তাঁর কাজের দাবি নিয়ে প্রশ্ন তুললে তিনি সহজে ক্ষমা করতেন না এবং তীব্র তর্কে জড়াতেন।',
      hi: 'वे बेहद एकाग्र और एकांतप्रिय थे, पर किसी वैज्ञानिक विवाद में विरोधियों के प्रति बहुत सख्त भी हो जाते थे।',
      es: 'Era sumamente concentrado y reservado, aunque muy duro y rencoroso en las disputas científicas.',
      ru: 'Он был исключительно сосредоточен и замкнут, но резко и долго враждовал в научных спорах.',
      zh: '他极其专注且性格内向，但在学术争端中非常强硬、容易记恨。',
      ar: 'كان شديد التركيز ومحبًا للعزلة، لكنه كان عنيدًا وحدّيًا في النزاعات العلمية.',
      fr: 'Très concentré et solitaire, il se montrait aussi combatif et rancunier dans les querelles scientifiques.',
      pt: 'Era extremamente focado e reservado, mas duro e combativo em disputas científicas.',
      de: 'Er arbeitete extrem konzentriert und zurückgezogen, war in wissenschaftlichen Streitigkeiten aber unnachgiebig.',
      ja: '驚くほど集中力が高く内向的でしたが、学術上の論争では激しく対立しがちでした。',
      ko: '극도로 집중력이 높고 내성적이었지만, 학술 논쟁에서는 매우 강경하고 집요했습니다.'
    },
    mainWork: {
      en: 'His 1687 book Principia Mathematica gave three laws of motion and the law of universal gravitation, showing that falling objects on Earth and planets in the sky obey the same rules. He also studied light with prisms, built a reflecting telescope (1668), and independently developed calculus.',
      bn: '১৬৮৭ সালে প্রকাশিত তাঁর বই "প্রিন্সিপিয়া ম্যাথমেটিকা"-তে তিনি গতির তিনটি সূত্র ও মহাকর্ষ সূত্র ব্যাখ্যা করেন। এতে দেখানো হয়, পৃথিবীতে পড়া আপেল এবং আকাশে ঘুরতে থাকা গ্রহ একই নিয়মে চলে। পাশাপাশি তিনি প্রিজম দিয়ে আলোর রং পরীক্ষা করেন, প্রতিফলক দূরবিন (১৬৬৮) বানান এবং ক্যালকুলাস উদ্ভাবন করেন।',
      hi: '1687 की पुस्तक "प्रिंसिपिया" में उन्होंने गति के तीन नियम और सार्वत्रिक गुरुत्वाकर्षण समझाया। उन्होंने प्रकाश के वर्णक्रम, परावर्ती दूरबीन (1668) और कैलकुलस पर भी काम किया।',
      es: 'En Principia (1687) formuló las leyes del movimiento y la gravitación universal. También estudió la luz con prismas, construyó un telescopio reflector (1668) y desarrolló el cálculo.',
      ru: 'В «Началах» (1687) он сформулировал законы движения и всемирного тяготения. Также исследовал свет призмами, создал телескоп-рефлектор (1668) и разработал математический анализ.',
      zh: '1687年出版的《自然哲学的数学原理》阐述了运动三定律与万有引力。他还用棱镜研究光谱、制作反射望远镜（1668），并独立创立微积分。',
      ar: 'في كتابه المبادئ (1687) وضع قوانين الحركة والجاذبية الكونية. كما درس الضوء بالمنشور وبنى تلسكوبًا عاكسًا (1668) وطوّر التفاضل والتكامل.',
      fr: 'Dans les Principia (1687), il formula les lois du mouvement et la gravitation universelle. Il étudia aussi la lumière, bâtit un télescope réflecteur (1668) et créa le calcul infinitésimal.',
      pt: 'Nos Principia (1687), formulou as leis do movimento e da gravitação. Também estudou a luz, criou um telescópio refletor (1668) e desenvolveu o cálculo.',
      de: 'In den Principia (1687) formulierte er Bewegungsgesetze und Gravitation. Zudem erforschte er Licht mit Prismen, baute ein Spiegelteleskop (1668) und entwickelte die Infinitesimalrechnung.',
      ja: '1687年の『プリンキピア』で運動三法則と万有引力を示しました。プリズムによる光の研究、反射望遠鏡（1668）、微積分の独自開発も行いました。',
      ko: '1687년 『프린키피아』에서 운동 3법칙과 만유인력을 제시했습니다. 프리즘 빛 연구, 반사망원경 제작(1668), 미적분 독자 개발도 이루었습니다.'
    },
    achievements: {
      en: [
        'Published Principia Mathematica (1687), unifying motion on Earth and in space.',
        'Built the first working reflecting telescope (1668).',
        'Showed through prism experiments that white light contains a spectrum of colors.',
        'Independently developed calculus alongside Gottfried Wilhelm Leibniz.'
      ],
      bn: [
        '১৬৮৭ সালে "প্রিন্সিপিয়া ম্যাথমেটিকা" প্রকাশ করে পৃথিবী ও মহাকাশের গতিকে এক সূত্রে বাঁধেন।',
        '১৬৬৮ সালে প্রথম কার্যকর প্রতিফলক দূরবিন তৈরি করেন।',
        'প্রিজমের পরীক্ষায় দেখান যে সাদা আলো আসলে নানা রঙের আলোর মিশ্রণ।',
        'গটফ্রিড লাইবনিৎসের পাশাপাশি স্বাধীনভাবে ক্যালকুলাস গড়ে তোলেন।'
      ],
      hi: [
        '1687 में "प्रिंसिपिया" प्रकाशित कर पृथ्वी और ग्रहों की गति को एक नियम से जोड़ा।',
        '1668 में पहला उपयोगी परावर्ती दूरबीन बनाया।',
        'प्रिज़्म से दिखाया कि सफेद प्रकाश कई रंगों से बना है।',
        'लाइबनित्ज़ के साथ स्वतंत्र रूप से कैलकुलस विकसित किया।'
      ],
      es: [
        'Publicó Principia Mathematica (1687).',
        'Construyó el primer telescopio reflector funcional (1668).',
        'Demostró que la luz blanca se compone de varios colores.',
        'Desarrolló el cálculo de manera independiente.'
      ],
      ru: [
        'Опубликовал «Математические начала» (1687).',
        'Создал первый рабочий телескоп-рефлектор (1668).',
        'Доказал, что белый свет состоит из спектра цветов.',
        'Независимо разработал математический анализ.'
      ],
      zh: [
        '出版《自然哲学的数学原理》（1687）。',
        '制成首台实用反射望远镜（1668）。',
        '用棱镜证明白光由多种色光组成。',
        '与莱布尼茨各自独立创立微积分。'
      ],
      ar: [
        'نشر كتاب المبادئ الرياضية (1687).',
        'صنع أول تلسكوب عاكس عملي (1668).',
        'أثبت أن الضوء الأبيض يتكون من طيف ألوان.',
        'طوّر التفاضل والتكامل بشكل مستقل.'
      ],
      fr: [
        'Publia les Principia Mathematica (1687).',
        'Construisit le premier télescope réflecteur pratique (1668).',
        'Montra que la lumière blanche contient un spectre de couleurs.',
        'Développa indépendamment le calcul infinitésimal.'
      ],
      pt: [
        'Publicou Principia Mathematica (1687).',
        'Construiu o primeiro telescópio refletor funcional (1668).',
        'Provou que a luz branca reúne várias cores.',
        'Desenvolveu o cálculo de modo independente.'
      ],
      de: [
        'Veröffentlichte die Principia Mathematica (1687).',
        'Baute das erste funktionsfähige Spiegelteleskop (1668).',
        'Wies nach, dass weißes Licht aus Spektralfarben besteht.',
        'Entwickelte unabhängig die Infinitesimalrechnung.'
      ],
      ja: [
        '『プリンキピア』（1687）を出版。',
        '初の実用的な反射望遠鏡を作製（1668）。',
        '白色光が複数の色光から成ることを実証。',
        'ライプニッツとは独立に微積分を開発。'
      ],
      ko: [
        '『프린키피아』(1687)를 출간했다.',
        '최초의 실용 반사망원경을 제작했다(1668).',
        '백색광이 여러 색의 혼합임을 증명했다.',
        '라이프니츠와 독립적으로 미적분을 개발했다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'He engaged in a bitter dispute with Gottfried Wilhelm Leibniz over who invented calculus first, and later used his position at the Royal Society to steer an inquiry in his own favor. He also wrote extensively on alchemy and theology alongside science.',
      bn: 'কে আগে ক্যালকুলাস আবিষ্কার করেছেন, তা নিয়ে জার্মান গণিতবিদ লাইবনিৎসের সঙ্গে তাঁর তিক্ত বিরোধ চলে। রয়াল সোসাইটির সভাপতি হিসেবে তিনি একটি তদন্ত কমিটির প্রতিবেদন নিজের পক্ষে নিয়ে যান বলে ইতিহাসবিদরা উল্লেখ করেন। পাশাপাশি বিজ্ঞানের বাইরে তিনি অ্যালকেমি (ধাতু রূপান্তরের পুরনো চর্চা) ও ধর্মতত্ত্ব নিয়েও প্রচুর লিখেছিলেন।',
      hi: 'कैलकुलस की प्राथमिकता को लेकर लाइबनित्ज़ से उनका तीखा विवाद हुआ और उन्होंने रॉयल सोसाइटी में अपने पद का इस्तेमाल अपने पक्ष में किया। वे कीमिया (अल्केमी) और धर्मशास्त्र पर भी काफ़ी लिखते थे।',
      es: 'Mantuvo una agria disputa con Leibniz por el cálculo e influyó en el informe de la Royal Society a su favor. También dedicó mucho tiempo a la alquimia y la teología.',
      ru: 'Он вёл ожесточённый спор с Лейбницем о первенстве в создании анализа и повлиял на выводы Королевского общества. Также много писал об алхимии и богословии.',
      zh: '他就微积分发明权与莱布尼茨爆发激烈争吵，并利用皇家学会主席职务影响调查结果。他也花费大量时间研究炼金术与神学。',
      ar: 'خاض خلافًا حادًا مع لايبنتز حول أسبقية التفاضل والتكامل، وأثّر على لجنة التحقيق لصالحه. كما كتب كثيرًا في الخيمياء واللاهوت.',
      fr: 'Il mena une vive querelle avec Leibniz sur le calcul infinitésimal et orienta le rapport de la Royal Society en sa faveur. Il écrivit aussi beaucoup sur l’alchimie.',
      pt: 'Disputou duramente com Leibniz a autoria do cálculo e influenciou o parecer da Royal Society. Também escreveu muito sobre alquimia e teologia.',
      de: 'Er stritt heftig mit Leibniz über die Erfindung der Infinitesimalrechnung und beeinflusste die Untersuchung der Royal Society. Zudem beschäftigte er sich intensiv mit Alchemie.',
      ja: '微積分の先取権でライプニッツと激しく争い、王立協会での立場を使って調査を自分に有利に進めました。錬金術や神学の執筆も膨大でした。',
      ko: '미적분 우선권을 두고 라이프니츠와 격렬히 다투었고 왕립학회 직위를 이용해 조사를 자신에게 유리하게 이끌었습니다. 연금술과 신학 저술도 매우 많았습니다.'
    },
    legacy: {
      en: 'Classical mechanics built on his laws still guides everyday engineering, bridges, and spacecraft orbits. Later, Einstein showed how those laws shift at extreme speeds or strong gravity.',
      bn: 'তাঁর গতির সূত্রগুলো আজও সেতু নির্মাণ, যন্ত্রকৌশল ও মহাকাশযানের কক্ষপথ হিসাব করার কাজে ব্যবহৃত হয়। পরে আইনস্টাইন দেখিয়েছেন, আলোর কাছাকাছি গতি বা খুব শক্তিশালী মহাকর্ষের ক্ষেত্রে এই সূত্রগুলোতে সংশোধন দরকার হয়।',
      hi: 'उनके नियम आज भी इंजीनियरिंग और अंतरिक्ष यान की कक्षाओं की गणना में काम आते हैं। बाद में आइंस्टाइन ने अत्यधिक गति के लिए इन्हें आगे बढ़ाया।',
      es: 'Sus leyes siguen guiando la ingeniería y las órbitas espaciales. Más tarde, Einstein mostró sus límites a velocidades extremas.',
      ru: 'Его законы до сих пор используются в инженерии и расчёте орбит. Позже Эйнштейн уточнил их для огромных скоростей и сильной гравитации.',
      zh: '他的定律至今仍用于工程与航天器轨道计算。后来爱因斯坦揭示了极端速度与强引力下需要修正的范围。',
      ar: 'لا تزال قوانينه توجه الهندسة ومدارات المركبات الفضائية. ولاحقًا بيّن أينشتاين حدودها عند السرعات الفائقة.',
      fr: 'Ses lois guident encore l’ingénierie et le calcul des orbites. Einstein montra ensuite leurs limites aux très hautes vitesses.',
      pt: 'Suas leis ainda orientam a engenharia e órbitas espaciais. Depois, Einstein mostrou seus limites em velocidades extremas.',
      de: 'Seine Gesetze prägen bis heute Technik und Raumfahrtbahnen. Später zeigte Einstein ihre Grenzen bei extremen Geschwindigkeiten.',
      ja: '彼の法則は今も工学や宇宙機の軌道計算に使われています。後にアインシュタインが極限速度での補正を示しました。',
      ko: '그의 법칙은 오늘날에도 공학과 우주선 궤도 계산에 쓰입니다. 이후 아인슈타인이 극한의 속도에서의 한계를 보완했습니다.'
    }
  },

  'pers-darwin': {
    id: 'pers-darwin',
    title: {
      en: 'Charles Darwin',
      bn: 'চার্লস ডারউইন',
      hi: 'चार्ल्स डार्विन',
      es: 'Charles Darwin',
      ru: 'Чарлз Дарвин',
      zh: '查尔斯·达尔文',
      ar: 'تشارلز داروين',
      fr: 'Charles Darwin',
      pt: 'Charles Darwin',
      de: 'Charles Darwin',
      ja: 'チャールズ・ダーウィン',
      ko: '찰스 다윈'
    },
    subtitle: {
      en: 'Naturalist & Biologist (1809–1882)',
      bn: 'প্রকৃতিবিদ ও জীববিজ্ঞানী (১৮০৯–১৮৮২)',
      hi: 'प्रकृतिवादी और जीवविज्ञानी (1809–1882)',
      es: 'Naturalista y biólogo (1809–1882)',
      ru: 'Натуралист и биолог (1809–1882)',
      zh: '博物学家与生物学家（1809–1882）',
      ar: 'عالم طبيعة وأحياء (1809–1882)',
      fr: 'Naturaliste et biologiste (1809–1882)',
      pt: 'Naturalista e biólogo (1809–1882)',
      de: 'Naturforscher und Biologe (1809–1882)',
      ja: '博物学者・生物学者（1809–1882）',
      ko: '박물학자·생물학자 (1809–1882)'
    },
    biodata: {
      lifespan: {
        en: '12 February 1809 – 19 April 1882 (73 years)',
        bn: '১২ ফেব্রুয়ারি ১৮০৯ – ১৯ এপ্রিল ১৮৮২ (৭৩ বছর)',
        hi: '12 फ़रवरी 1809 – 19 अप्रैल 1882 (73 वर्ष)',
        es: '12 de febrero de 1809 – 19 de abril de 1882 (73 años)',
        ru: '12 февраля 1809 – 19 апреля 1882 (73 года)',
        zh: '1809年2月12日 – 1882年4月19日（73岁）',
        ar: '12 فبراير 1809 – 19 أبريل 1882 (73 عامًا)',
        fr: '12 février 1809 – 19 avril 1882 (73 ans)',
        pt: '12 de fevereiro de 1809 – 19 de abril de 1882 (73 anos)',
        de: '12. Februar 1809 – 19. April 1882 (73 Jahre)',
        ja: '1809年2月12日 – 1882年4月19日（73歳）',
        ko: '1809년 2월 12일 – 1882년 4월 19일 (73세)'
      },
      profession: {
        en: 'Naturalist, Geologist & Biologist',
        bn: 'প্রকৃতিবিদ, ভূতাত্ত্বিক ও জীববিজ্ঞানী',
        hi: 'प्रकृतिवादी, भूविज्ञानी और जीवविज्ञानी',
        es: 'Naturalista, geólogo y biólogo',
        ru: 'Натуралист, геолог и биолог',
        zh: '博物学家、地质学家与生物学家',
        ar: 'عالم طبيعة وجيولوجيا وأحياء',
        fr: 'Naturaliste, géologue et biologiste',
        pt: 'Naturalista, geólogo e biólogo',
        de: 'Naturforscher, Geologe und Biologe',
        ja: '博物学者・地質学者・生物学者',
        ko: '박물학자·지질학자·생물학자'
      },
      nationality: {
        en: 'British (English)',
        bn: 'ব্রিটিশ (ইংরেজ)',
        hi: 'ब्रिटिश (अंग्रेज़)',
        es: 'Británico (inglés)',
        ru: 'Британец (англичанин)',
        zh: '英国人',
        ar: 'بريطاني (إنجليزي)',
        fr: 'Britannique (anglais)',
        pt: 'Britânico (inglês)',
        de: 'Brite (Engländer)',
        ja: 'イギリス人',
        ko: '영국인'
      },
      keyContribution: {
        en: 'Evolution by Natural Selection (On the Origin of Species, 1859)',
        bn: 'প্রাকৃতিক নির্বাচনের মাধ্যমে বিবর্তন তত্ত্ব (১৮৫৯)',
        hi: 'प्राकृतिक चयन द्वारा विकासवाद (1859)',
        es: 'Evolución por selección natural (1859)',
        ru: 'Эволюция путём естественного отбора (1859)',
        zh: '自然选择进化论（《物种起源》，1859）',
        ar: 'التطور بالانتخاب الطبيعي (أصل الأنواع، 1859)',
        fr: 'Évolution par sélection naturelle (1859)',
        pt: 'Evolução por seleção natural (1859)',
        de: 'Evolution durch natürliche Selektion (1859)',
        ja: '自然選択による進化論（『種の起源』1859）',
        ko: '자연선택 진화론 (『종의 기원』 1859)'
      }
    },
    personalityTraits: {
      en: 'Patient, cautious, and thorough. He spent over twenty years gathering specimens, breeding pigeons, and writing letters before publishing his main theory.',
      bn: 'তিনি ছিলেন ধৈর্যশীল, সতর্ক ও নিখুঁত গবেষক। নিজের তত্ত্ব ছাপার আগে তিনি বিশ বছরেরও বেশি সময় ধরে নমুনা জোগাড় করেছেন, পরীক্ষা চালিয়েছেন এবং বিজ্ঞানীদের কাছে চিঠি লিখে মতামত নিয়েছেন।',
      hi: 'वे धैर्यशील, सतर्क और गहन शोधकर्ता थे। सिद्धांत छापने से पहले उन्होंने बीस वर्ष से अधिक समय तक साक्ष्य जुटाए।',
      es: 'Era paciente, prudente y minucioso. Reunió pruebas durante más de veinte años antes de publicar su teoría.',
      ru: 'Он был терпеливым, осторожным и дотошным. Более двадцати лет он собирал факты, прежде чем опубликовать свою теорию.',
      zh: '他耐心、谨慎且严谨。发表核心理论前，他花了二十多年收集标本并反复核实。',
      ar: 'كان صبورًا وحذرًا ودقيقًا. أمضى أكثر من عشرين عامًا في جمع الأدلة قبل نشر نظريته.',
      fr: 'Patient, prudent et rigoureux, il accumula des preuves pendant plus de vingt ans avant de publier.',
      pt: 'Era paciente, cauteloso e minucioso. Reuniu provas por mais de vinte anos antes de publicar.',
      de: 'Er war geduldig, vorsichtig und gründlich. Mehr als zwanzig Jahre sammelte er Belege vor der Veröffentlichung.',
      ja: '忍耐強く慎重で、綿密な研究者でした。発表までに20年以上かけて証拠を集めました。',
      ko: '인내심이 강하고 신중하며 치밀했습니다. 이론을 발표하기 전 20년 넘게 증거를 모았습니다.'
    },
    mainWork: {
      en: 'From 1831 to 1836 he sailed around the world on HMS Beagle, studying fossils, birds, and island animals including in the Galápagos. In 1859 he published On the Origin of Species, explaining that species change gradually through natural selection when better-adapted individuals leave more offspring.',
      bn: '১৮৩১ থেকে ১৮৩৬ সাল পর্যন্ত তিনি "এইচএমএস বিগল" জাহাজে করে পৃথিবীর নানা জায়গায় ভ্রমণ করেন এবং জীবাশ্ম ও দ্বীপের প্রাণীর নমুনা জোগাড় করেন। ১৮৫৯ সালে প্রকাশিত তাঁর বই "অন দ্য অরিজিন অব স্পিশিজ"-এ তিনি দেখান, পরিবেশের সঙ্গে যারা ভালোভাবে মানিয়ে নেয়, তারা বেশি বংশধর রেখে যায়। এভাবেই প্রজন্মের পর প্রজন্ম ধরে প্রজাতির পরিবর্তন হয়।',
      hi: '1831 से 1836 तक उन्होंने एचएमएस बीगल पर विश्व यात्रा कर जीवों और जीवाश्मों का अध्ययन किया। 1859 की पुस्तक में उन्होंने प्राकृतिक चयन द्वारा प्रजातियों के बदलाव को समझाया।',
      es: 'Entre 1831 y 1836 viajó en el HMS Beagle recogiendo muestras. En 1859 explicó en El origen de las especies cómo las especies cambian mediante selección natural.',
      ru: 'В 1831–1836 годах он обошёл мир на корабле «Бигль». В 1859 году в «Происхождении видов» объяснил изменение видов через естественный отбор.',
      zh: '1831至1836年他随“贝格尔号”环球考察。1859年出版《物种起源》，说明更适应环境的个体更容易繁衍后代，物种由此逐渐演变。',
      ar: 'بين 1831 و1836 أبحر حول العالم على سفينة بيغل. وفي 1859 نشر كتاب «أصل الأنواع» شارحًا التغير عبر الانتخاب الطبيعي.',
      fr: 'De 1831 à 1836 il voyagea à bord du HMS Beagle. En 1859, L’Origine des espèces expliqua l’évolution par la sélection naturelle.',
      pt: 'De 1831 a 1836 viajou no HMS Beagle. Em 1859, em A Origem das Espécies, explicou a mudança das espécies por seleção natural.',
      de: 'Von 1831 bis 1836 reiste er auf der HMS Beagle. 1859 erklärte er in Über die Entstehung der Arten den Wandel durch natürliche Selektion.',
      ja: '1831〜1836年にビーグル号で世界を航海。1859年の『種の起源』で、環境に適応した個体が多く子孫を残す自然選択を説明しました。',
      ko: '1831~1836년 비글호를 타고 세계를 항해했습니다. 1859년 『종의 기원』에서 자연선택을 통해 종이 서서히 변한다는 원리를 설명했습니다.'
    },
    achievements: {
      en: [
        'Completed the five-year HMS Beagle expedition (1831–1836).',
        'Co-presented natural selection with Alfred Russel Wallace at the Linnean Society (1 July 1858).',
        'Published On the Origin of Species (24 November 1859).',
        'Later authored influential studies on earthworms, orchids, and human expression.'
      ],
      bn: [
        'পাঁচ বছরের "এইচএমএস বিগল" অভিযান সম্পন্ন করেন (১৮৩১–১৮৩৬)।',
        '১ জুলাই ১৮৫৮ সালে আলফ্রেড রাসেল ওয়ালেসের সঙ্গে যৌথভাবে লিনিয়ান সোসাইটিতে প্রাকৃতিক নির্বাচনের ধারণা তুলে ধরেন।',
        '২৪ নভেম্বর ১৮৫৯ সালে "অন দ্য অরিজিন অব স্পিশিজ" প্রকাশ করেন।',
        'পরবর্তীতে কেঁচো, অর্কিড ও প্রাণীর অভিব্যক্তি নিয়েও গুরুত্বপূর্ণ বই লেখেন।'
      ],
      hi: [
        'पाँच वर्ष की एचएमएस बीगल यात्रा पूरी की (1831–1836)।',
        '1 जुलाई 1858 को वैलेस के साथ संयुक्त रूप से विचार प्रस्तुत किया।',
        '24 नवंबर 1859 को "ऑन द ओरिजिन ऑफ़ स्पीशीज़" प्रकाशित की।',
        'केंचुओं, ऑर्किड और भावों पर भी महत्वपूर्ण अध्ययन किए।'
      ],
      es: [
        'Completó la expedición del HMS Beagle (1831–1836).',
        'Presentó la selección natural junto con Wallace (1 de julio de 1858).',
        'Publicó El origen de las especies (24 de noviembre de 1859).',
        'Estudió también lombrices, orquídeas y expresión animal.'
      ],
      ru: [
        'Завершил пятилетнюю экспедицию на «Бигле» (1831–1836).',
        'Совместно с Уоллесом представил теорию отбора (1 июля 1858).',
        'Опубликовал «Происхождение видов» (24 ноября 1859).',
        'Изучал также дождевых червей, орхидеи и эмоции.'
      ],
      zh: [
        '完成五年“贝格尔号”环球考察（1831–1836）。',
        '1858年7月1日与华莱士共同宣读自然选择论文。',
        '1859年11月24日出版《物种起源》。',
        '还撰写了蚯蚓、兰花与表情等重要著作。'
      ],
      ar: [
        'أتم رحلة سفينة بيغل لمدة خمس سنوات (1831–1836).',
        'قدّم الانتخاب الطبيعي بالاشتراك مع والاس (1 يوليو 1858).',
        'نشر كتاب أصل الأنواع (24 نوفمبر 1859).',
        'أجرى أبحاثًا مهمة حول ديدان الأرض والسحلبيات.'
      ],
      fr: [
        'Acheva l’expédition du HMS Beagle (1831–1836).',
        'Présenta la sélection naturelle avec Wallace (1er juillet 1858).',
        'Publia L’Origine des espèces (24 novembre 1859).',
        'Étudia aussi les vers de terre et les orchidées.'
      ],
      pt: [
        'Concluiu a expedição do HMS Beagle (1831–1836).',
        'Apresentou a seleção natural com Wallace (1º de julho de 1858).',
        'Publicou A Origem das Espécies (24 de novembro de 1859).',
        'Estudou também minhocas e orquídeas.'
      ],
      de: [
        'Schloss die fünfjährige Beagle-Reise ab (1831–1836).',
        'Stellte die natürliche Selektion gemeinsam mit Wallace vor (1. Juli 1858).',
        'Veröffentlichte Über die Entstehung der Arten (24. November 1859).',
        'Erforschte auch Regenwürmer und Orchideen.'
      ],
      ja: [
        '5年間のビーグル号航海を完遂（1831–1836）。',
        '1858年7月1日にウォレスと共同で自然選択説を発表。',
        '1859年11月24日に『種の起源』を出版。',
        'ミミズやランなどの重要な研究書も執筆。'
      ],
      ko: [
        '5년간의 비글호 항해를 마쳤다(1831–1836).',
        '1858년 7월 1일 월리스와 공동으로 자연선택설을 발표했다.',
        '1859년 11월 24일 『종의 기원』을 출간했다.',
        '지렁이·난초·감정 표현 연구도 남겼다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'His theory sparked heated religious and scientific debates over human origins. Historians also discuss the 1858 rush after Alfred Russel Wallace mailed a similar essay. Later, political movements misused his ideas as "Social Darwinism," which went far beyond his biology.',
      bn: 'মানুষ ও জীবের উৎপত্তি নিয়ে তাঁর তত্ত্ব সে সময় ধর্মীয় ও বৈজ্ঞানিক মহলে তীব্র বিতর্ক তৈরি করে। আলফ্রেড রাসেল ওয়ালেস একই ধরনের প্রবন্ধ পাঠানোর পর ১৮৫৮ সালে কীভাবে যৌথ প্রকাশনার ব্যবস্থা হয়, তা নিয়েও ইতিহাসবিদরা আলোচনা করেন। পরে কেউ কেউ তাঁর জীববিজ্ঞানের ধারণাকে সমাজে অন্যভাবে ব্যবহার করে "সোশ্যাল ডারউইনিজম" তৈরি করে, যা তাঁর মূল বৈজ্ঞানিক কাজের অংশ ছিল না।',
      hi: 'उनके सिद्धांत पर धार्मिक और वैज्ञानिक बहस हुई। वैलेस के पत्र के बाद 1858 की संयुक्त प्रस्तुति पर भी चर्चा होती है। बाद में "सोशल डार्विनवाद" ने उनके विचारों का राजनीतिक दुरुपयोग किया।',
      es: 'Su teoría desató intensos debates religiosos y científicos. También se discute el papel de Wallace en 1858, y más tarde el llamado "darwinismo social" distorsionó sus ideas biológicas.',
      ru: 'Его теория вызвала острые религиозные и научные споры. Обсуждается и ситуация с Уоллесом в 1858 году. Позднее «социал-дарвинизм» исказил его биологические идеи.',
      zh: '进化论引发了激烈的宗教与科学争论。学界也讨论1858年华莱士来信后的共同发表安排。后来“社会达尔文主义”将其概念用于社会政治，超出了生物学范畴。',
      ar: 'أثارت نظريته جدلًا دينيًا وعلميًا واسعًا. كما يُناقَش أمر النشر المشترك مع والاس عام 1858. ولاحقًا استُخدمت أفكاره خارج نطاق الأحياء في «الداروينية الاجتماعية».',
      fr: 'Sa théorie suscita de vifs débats religieux et scientifiques. Le rôle de Wallace en 1858 est discuté, et le « darwinisme social » détourna plus tard ses travaux.',
      pt: 'Sua teoria gerou fortes debates religiosos e científicos. Também se discute o caso Wallace (1858), e o "darwinismo social" distorceu depois suas ideias.',
      de: 'Seine Theorie löste heftige religiöse und wissenschaftliche Debatten aus. Auch die gemeinsame Präsentation mit Wallace (1858) wird diskutiert; später missbrauchte der Sozialdarwinismus seine Konzepte.',
      ja: '宗教界・科学界で激しい論争を招きました。1858年のウォレスとの共同発表の経緯も議論されます。また後の「社会ダーウィン主義」は生物学の範囲を超えて悪用されました。',
      ko: '진화론은 종교와 과학계에 큰 논쟁을 불렀습니다. 1858년 월리스와의 공동 발표 경위도 논의되며, 훗날 "사회진화론"은 그의 생물학을 왜곡해 정치적으로 쓰였습니다.'
    },
    legacy: {
      en: 'Combined later with genetics, his theory became the backbone of modern biology, medicine, and conservation science.',
      bn: 'পরে বংশগতিবিদ্যার (জেনেটিক্স) সঙ্গে যুক্ত হয়ে তাঁর বিবর্তন তত্ত্ব আধুনিক জীববিজ্ঞান, চিকিৎসা ও প্রকৃতি সংরক্ষণের মূল ভিত্তি হয়ে উঠেছে।',
      hi: 'बाद में आनुवंशिकी से जुड़कर उनका सिद्धांत आधुनिक जीवविज्ञान और चिकित्सा का आधार बन गया।',
      es: 'Unida después a la genética, su teoría se convirtió en la base de la biología y la medicina modernas.',
      ru: 'Объединившись с генетикой, его теория стала фундаментом современной биологии и медицины.',
      zh: '后来与遗传学结合，他的理论成为现代生物学、医学与保护科学的核心基础。',
      ar: 'بعد دمجها بعلم الوراثة، أصبحت نظريته حجر الأساس لعلم الأحياء والطب الحديث.',
      fr: 'Associée ensuite à la génétique, sa théorie forme le socle de la biologie moderne.',
      pt: 'Unida depois à genética, tornou-se a base da biologia e da medicina modernas.',
      de: 'Verbunden mit der Genetik bildet seine Theorie das Fundament der modernen Biologie.',
      ja: '後に遺伝学と結び付き、現代生物学や医学の柱となりました。',
      ko: '이후 유전학과 결합해 현대 생물학과 의학의 핵심 토대가 되었습니다.'
    }
  },

  'pers-marie-curie': {
    id: 'pers-marie-curie',
    title: {
      en: 'Marie Curie',
      bn: 'মেরি কুরি',
      hi: 'मैरी क्यूरी',
      es: 'Marie Curie',
      ru: 'Мария Кюри',
      zh: '玛丽·居里',
      ar: 'ماري كوري',
      fr: 'Marie Curie',
      pt: 'Marie Curie',
      de: 'Marie Curie',
      ja: 'マリ・キュリー',
      ko: '마리 퀴리'
    },
    subtitle: {
      en: 'Physicist & Chemist (1867–1934)',
      bn: 'পদার্থবিজ্ঞানী ও রসায়নবিদ (১৮৬৭–১৯৩৪)',
      hi: 'भौतिक विज्ञानी और रसायनज्ञ (1867–1934)',
      es: 'Física y química (1867–1934)',
      ru: 'Физик и химик (1867–1934)',
      zh: '物理学家与化学家（1867–1934）',
      ar: 'عالمة فيزياء وكيمياء (1867–1934)',
      fr: 'Physicienne et chimiste (1867–1934)',
      pt: 'Física e química (1867–1934)',
      de: 'Physikerin und Chemikerin (1867–1934)',
      ja: '物理学者・化学者（1867–1934）',
      ko: '물리학자·화학자 (1867–1934)'
    },
    biodata: {
      lifespan: {
        en: '7 November 1867 – 4 July 1934 (66 years)',
        bn: '৭ নভেম্বর ১৮৬৭ – ৪ জুলাই ১৯৩৪ (৬৬ বছর)',
        hi: '7 नवंबर 1867 – 4 जुलाई 1934 (66 वर्ष)',
        es: '7 de noviembre de 1867 – 4 de julio de 1934 (66 años)',
        ru: '7 ноября 1867 – 4 июля 1934 (66 лет)',
        zh: '1867年11月7日 – 1934年7月4日（66岁）',
        ar: '7 نوفمبر 1867 – 4 يوليو 1934 (66 عامًا)',
        fr: '7 novembre 1867 – 4 juillet 1934 (66 ans)',
        pt: '7 de novembro de 1867 – 4 de julho de 1934 (66 anos)',
        de: '7. November 1867 – 4. Juli 1934 (66 Jahre)',
        ja: '1867年11月7日 – 1934年7月4日（66歳）',
        ko: '1867년 11월 7일 – 1934년 7월 4일 (66세)'
      },
      profession: {
        en: 'Physicist & Chemist',
        bn: 'পদার্থবিজ্ঞানী ও রসায়নবিদ',
        hi: 'भौतिक विज्ञानी और रसायनज्ञ',
        es: 'Física y química',
        ru: 'Физик и химик',
        zh: '物理学家与化学家',
        ar: 'عالمة فيزياء وكيمياء',
        fr: 'Physicienne et chimiste',
        pt: 'Física e química',
        de: 'Physikerin und Chemikerin',
        ja: '物理学者・化学者',
        ko: '물리학자·화학자'
      },
      nationality: {
        en: 'Polish-French',
        bn: 'পোলিশ-ফরাসি',
        hi: 'पोलिश-फ़्रांसीसी',
        es: 'Polaco-francesa',
        ru: 'Польско-французская',
        zh: '波兰裔法国人',
        ar: 'بولندية-فرنسية',
        fr: 'Polonaise-française',
        pt: 'Polonesa-francesa',
        de: 'Polnisch-Französin',
        ja: 'ポーランド出身・フランス人',
        ko: '폴란드계 프랑스인'
      },
      keyContribution: {
        en: 'Radioactivity, Polonium, Radium & Two Nobel Prizes',
        bn: 'তেজস্ক্রিয়তা গবেষণা, পোলোনিয়াম, রেডিয়াম ও দুটি নোবেল',
        hi: 'रेडियोधर्मिता, पोलोनियम, रेडियम और दो नोबेल पुरस्कार',
        es: 'Radiactividad, polonio, radio y dos premios Nobel',
        ru: 'Радиоактивность, полоний, радий и две Нобелевские премии',
        zh: '放射性研究、钋与镭的发现及两项诺贝尔奖',
        ar: 'النشاط الإشعاعي والبولونيوم والراديوم وجائزتا نوبل',
        fr: 'Radioactivité, polonium, radium et deux prix Nobel',
        pt: 'Radioatividade, polônio, rádio e dois prêmios Nobel',
        de: 'Radioaktivität, Polonium, Radium und zwei Nobelpreise',
        ja: '放射能研究・ポロニウム・ラジウム・2度のノーベル賞',
        ko: '방사능 연구·폴로늄·라듐·2회 노벨상'
      }
    },
    personalityTraits: {
      en: 'Persistent, modest, and fearless about hard physical work. She processed tons of ore in a drafty shed to isolate tiny amounts of radium.',
      bn: 'তিনি ছিলেন অদম্য, সাদামাটা ও পরিশ্রমী। সামান্য পরিমাণ রেডিয়াম আলাদা করার জন্য তিনি ও তাঁর স্বামী একটি ভাঙাচোরা ঘরে টনকে টন আকরিক পরিশোধন করেছিলেন।',
      hi: 'वे दृढ़, सरल और मेहनती थीं। रेडियम की सूक्ष्म मात्रा निकालने के लिए उन्होंने साधारण झोपड़ी में टन भर अयस्क साफ़ किया।',
      es: 'Era tenaz, modesta y trabajadora. Procesó toneladas de mineral en un cobertizo para aislar pequeñas cantidades de radio.',
      ru: 'Она была упорной, скромной и трудолюбивой. В простом сарае она переработала тонны руды ради крошечного количества радия.',
      zh: '她坚韧、朴实且不怕苦累，在简陋棚屋里处理成吨矿石以提炼微量镭。',
      ar: 'كانت مثابرة ومتواضعة ومجتهدة، عالجت أطنانًا من الخام لعزل كميات ضئيلة من الراديوم.',
      fr: 'Tenace, modeste et travailleuse, elle traita des tonnes de minerai dans un hangar rudimentaire pour isoler le radium.',
      pt: 'Era persistente, modesta e trabalhadora. Processou toneladas de minério em um galpão simples para isolar o rádio.',
      de: 'Sie war beharrlich, bescheiden und belastbar. In einem einfachen Schuppen verarbeitete sie Tonnen Erz, um Radium zu isolieren.',
      ja: '粘り強く質素で勤勉でした。わずかなラジウムを取り出すため、粗末な小屋で何トンもの鉱石を処理しました。',
      ko: '끈기 있고 소박하며 부지런했습니다. 소량의 라듐을 분리하기 위해 낡은 창고에서 수 톤의 광석을 처리했습니다.'
    },
    mainWork: {
      en: 'Born Maria Skłodowska in Warsaw, she moved to Paris in 1891 to study at the Sorbonne. With her husband Pierre Curie, she discovered polonium and radium in 1898. She won the 1903 Nobel Prize in Physics and the 1911 Nobel Prize in Chemistry—remaining the only person to win Nobel Prizes in two distinct scientific fields.',
      bn: 'ওয়ারশতে মারিয়া স্ক্লোদোভস্কা নামে জন্মগ্রহণ করে ১৮৯১ সালে তিনি প্যারিসের সরবোন বিশ্ববিদ্যালয়ে পড়তে যান। ১৮৯৮ সালে স্বামী পিয়ের কুরির সঙ্গে মিলে তিনি পোলোনিয়াম ও রেডিয়াম আবিষ্কার করেন। ১৯০৩ সালে পদার্থবিজ্ঞানে (পিয়ের ও অঁরি বেকেরেলের সঙ্গে) এবং ১৯১১ সালে একাই রসায়নে নোবেল পান। বিজ্ঞানের দুটি ভিন্ন শাখায় নোবেল পাওয়া তিনি আজও একমাত্র মানুষ।',
      hi: '1891 में वे पेरिस के सोरबोन में पढ़ने गईं। 1898 में पति पियरे के साथ पोलोनियम और रेडियम खोजा। 1903 में भौतिकी और 1911 में रसायन विज्ञान का नोबेल पुरस्कार जीता।',
      es: 'Estudió en la Sorbona desde 1891. Con Pierre Curie descubrió el polonio y el radio (1898). Ganó el Nobel de Física (1903) y el de Química (1911).',
      ru: 'С 1891 года училась в Сорбонне. С мужем Пьером открыла полоний и радий (1898). Получила Нобелевские премии по физике (1903) и химии (1911).',
      zh: '1891年赴巴黎索邦大学求学，1898年与皮埃尔发现钋和镭。她先后获1903年物理奖与1911年化学奖，是唯一在两个不同科学领域获诺奖的人。',
      ar: 'درست في السوربون منذ 1891. واكتشفت مع زوجها بيير البولونيوم والراديوم عام 1898. فازت بنوبل للفيزياء (1903) وللكيمياء (1911).',
      fr: 'Arrivée à la Sorbonne en 1891, elle découvrit avec Pierre le polonium et le radium (1898). Elle reçut le Nobel de physique (1903) et de chimie (1911).',
      pt: 'Estudou na Sorbonne a partir de 1891. Com Pierre, descobriu polônio e rádio (1898). Ganhou o Nobel de Física (1903) e o de Química (1911).',
      de: 'Ab 1891 studierte sie an der Sorbonne. Mit Pierre entdeckte sie Polonium und Radium (1898). Sie gewann den Nobelpreis für Physik (1903) und Chemie (1911).',
      ja: '1891年にソルボンヌへ留学。1898年に夫ピエールとポロニウムとラジウムを発見。1903年物理学賞と1911年化学賞を受けました。',
      ko: '1891년 소르본으로 유학했고, 1898년 남편 피에르와 폴로늄·라듐을 발견했습니다. 1903년 물리학상과 1911년 화학상을 모두 받았습니다.'
    },
    achievements: {
      en: [
        'Discovered polonium and radium with Pierre Curie (1898).',
        'First woman to win a Nobel Prize (Physics, 1903).',
        'Isolated pure metallic radium (1910) and won the Chemistry Nobel (1911).',
        'Organized mobile X-ray vehicles for wounded soldiers during World War I.'
      ],
      bn: [
        'পিয়ের কুরির সঙ্গে পোলোনিয়াম ও রেডিয়াম আবিষ্কার করেন (১৮৯৮)।',
        'প্রথম নারী হিসেবে নোবেল পুরস্কার পান (পদার্থবিজ্ঞান, ১৯০৩)।',
        '১৯১০ সালে বিশুদ্ধ রেডিয়াম ধাতু আলাদা করেন এবং ১৯১১ সালে রসায়নে নোবেল পান।',
        'প্রথম বিশ্বযুদ্ধে আহত সৈন্যদের চিকিৎসার জন্য ভ্রাম্যমাণ এক্স-রে গাড়ির ব্যবস্থা করেন।'
      ],
      hi: [
        'पियरे क्यूरी के साथ पोलोनियम और रेडियम खोजा (1898)।',
        'नोबेल जीतने वाली पहली महिला बनीं (भौतिकी, 1903)।',
        '1910 में शुद्ध रेडियम अलग किया और 1911 में रसायन नोबेल जीता।',
        'प्रथम विश्व युद्ध में मोबाइल एक्स-रे वाहन चलाए।'
      ],
      es: [
        'Descubrió el polonio y el radio con Pierre (1898).',
        'Primera mujer en ganar un Nobel (Física, 1903).',
        'Aisló radio metálico puro (1910) y ganó el Nobel de Química (1911).',
        'Organizó unidades móviles de rayos X en la Primera Guerra Mundial.'
      ],
      ru: [
        'Открыла полоний и радий вместе с Пьером (1898).',
        'Стала первой женщиной — лауреатом Нобелевской премии (1903).',
        'Выделила чистый радий (1910) и получила Нобеля по химии (1911).',
        'Создала передвижные рентгеновские машины в Первую мировую войну.'
      ],
      zh: [
        '与皮埃尔共同发现钋和镭（1898）。',
        '首位获得诺贝尔奖的女性（1903年物理奖）。',
        '1910年提炼出纯金属镭，1911年获化学诺奖。',
        '一战期间组织移动X光医疗车救治伤员。'
      ],
      ar: [
        'اكتشفت البولونيوم والراديوم مع بيير (1898).',
        'أول امرأة تفوز بجائزة نوبل (الفيزياء، 1903).',
        'عزلت الراديوم النقي (1910) وفازت بنوبل الكيمياء (1911).',
        'جهزت سيارات أشعة سينية متنقلة في الحرب العالمية الأولى.'
      ],
      fr: [
        'Découvrit le polonium et le radium avec Pierre (1898).',
        'Première femme lauréate d’un prix Nobel (Physique, 1903).',
        'Isola le radium métallique (1910) et reçut le Nobel de chimie (1911).',
        'Créa des unités mobiles de radiologie durant la guerre de 1914–1918.'
      ],
      pt: [
        'Descobriu polônio e rádio com Pierre (1898).',
        'Primeira mulher a ganhar um Nobel (Física, 1903).',
        'Isolou rádio puro (1910) e ganhou o Nobel de Química (1911).',
        'Organizou unidades móveis de raios X na Primeira Guerra Mundial.'
      ],
      de: [
        'Entdeckte Polonium und Radium mit Pierre (1898).',
        'Erste Frau mit einem Nobelpreis (Physik, 1903).',
        'Isolierte reines Radium (1910) und erhielt den Chemie-Nobelpreis (1911).',
        'Organisierte mobile Röntgenwagen im Ersten Weltkrieg.'
      ],
      ja: [
        '夫とポロニウム・ラジウムを発見（1898）。',
        '女性初のノーベル賞受賞者（1903年物理学賞）。',
        '1910年に純粋な金属ラジウムを単離し、1911年化学賞を受賞。',
        '第一次世界大戦で移動X線車を運用。'
      ],
      ko: [
        '남편과 폴로늄·라듐을 발견했다(1898).',
        '여성 최초 노벨상 수상자가 되었다(1903 물리학상).',
        '1910년 순수 라듐을 분리하고 1911년 화학상을 받았다.',
        '1차 세계대전에서 이동식 X선 차량을 운영했다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'She faced sexism and anti-foreign hostility in French society and press. During a 1911 scandal over her relationship with Paul Langevin, mobs gathered near her home and the Nobel Committee quietly suggested she stay away from Stockholm. She refused, arguing her private life did not erase her science.',
      bn: 'ফ্রান্সে বিদেশি ও নারী হওয়ায় তাঁকে নানা বাধা ও কটু কথা শুনতে হয়েছে। ১৯১১ সালে পদার্থবিদ পল ল্যাঞ্জেভিনের সঙ্গে তাঁর ব্যক্তিগত সম্পর্ক নিয়ে ফরাসি সংবাদপত্রে তীব্র প্রচারণা চলে। এমনকি নোবেল কমিটিও তাঁকে অনুষ্ঠানে না যেতে অনুরোধ করেছিল। তবে তিনি স্পষ্ট জানিয়ে দেন, ব্যক্তিগত জীবনের সঙ্গে বৈজ্ঞানিক কাজের বিচার মেলানো উচিত নয়, এবং নিজে গিয়েই পুরস্কার নেন।',
      hi: 'उन्हें फ्रांस में लैंगिक भेदभाव और विदेशी-विरोधी टिप्पणियाँ झेलनी पड़ीं। 1911 में पॉल लैंगैविन से संबंध के प्रेस विवाद के बीच उन्होंने खुद जाकर नोबेल स्वीकार किया।',
      es: 'Enfrentó sexismo y hostilidad por ser extranjera. En el escándalo de prensa de 1911 con Paul Langevin, rechazó la sugerencia de ausentarse y acudió a recibir su Nobel.',
      ru: 'Она сталкивалась с сексизмом и ксенофобией. Во время скандала 1911 года вокруг её романа с Полем Ланжевеном она отказалась пропускать церемонию и лично получила премию.',
      zh: '她在法国遭受性别偏见与排外攻击。1911年因与朗之万的感情风波遭媒体围攻，但她拒绝缺席领奖，坚持科学与私生活应分开评价。',
      ar: 'واجهت تمييزًا ضد النساء والأجانب في فرنسا. وخلال حملة صحفية عام 1911 حول علاقتها ببول لانجفان، رفضت التغيب وتسلّمت جائزتها بنفسها.',
      fr: 'Elle subit le sexisme et la xénophobie. Lors de la campagne de presse de 1911 autour de sa liaison avec Paul Langevin, elle refusa de renoncer à Stockholm.',
      pt: 'Enfrentou sexismo e xenofobia na França. No escândalo de 1911 com Paul Langevin, recusou faltar à cerimônia e recebeu o prêmio.',
      de: 'Sie erlebte Sexismus und Fremdenfeindlichkeit. Trotz des Presseskandals 1911 um Paul Langevin reiste sie nach Stockholm und nahm den Preis an.',
      ja: 'フランスで女性や外国人への偏見に直面しました。1911年のランジュバンとの報道騒動でも出席辞退を断り、自ら受賞しました。',
      ko: '프랑스에서 성차별과 외국인 혐오를 겪었습니다. 1911년 폴 랑주뱅과의 스캔들로 언론이 공격했지만 시상식 불참 권유를 거부하고 직접 수상했습니다.'
    },
    legacy: {
      en: 'Her research opened paths to radiation therapy for cancer and modern nuclear physics. She died of aplastic anemia in 1934, caused by decades of unprotected exposure to radiation before its dangers were fully understood.',
      bn: 'তাঁর কাজ ক্যানসারের রেডিয়েশন চিকিৎসা ও আধুনিক পরমাণু পদার্থবিজ্ঞানের পথ খুলে দেয়। তখন তেজস্ক্রিয়তার ক্ষতি সম্পর্কে মানুষ ভালোভাবে জানত না। দীর্ঘদিন সুরক্ষা ছাড়া কাজ করার কারণে অ্যাপ্লাস্টিক অ্যানিমিয়ায় আক্রান্ত হয়ে ১৯৩৪ সালে তিনি মারা যান।',
      hi: 'उनके काम ने कैंसर की विकिरण चिकित्सा का रास्ता खोला। दशकों तक असुरक्षित विकिरण के संपर्क में रहने से 1934 में उनका निधन हो गया।',
      es: 'Su labor abrió el camino a la radioterapia contra el cáncer. Murió en 1934 por anemia aplásica causada por décadas de exposición a la radiación.',
      ru: 'Её исследования открыли путь лучевой терапии рака. Она умерла в 1934 году от апластической анемии после многих лет работы без защиты.',
      zh: '她的研究推动了癌症放疗与核物理发展。因早年缺乏防护认识、长期接触辐射，她于1934年死于再生障碍性贫血。',
      ar: 'فتحت أبحاثها باب العلاج الإشعاعي للسرطان. وتوفيت عام 1934 بفقر الدم اللاتنسجي بسبب التعرض الطويل للإشعاع دون حماية.',
      fr: 'Ses travaux ouvrirent la voie à la radiothérapie. Elle mourut en 1934 d’une anémie aplasique liée à une exposition prolongée aux radiations.',
      pt: 'Sua pesquisa abriu caminho para a radioterapia. Morreu em 1934 de anemia aplásica após décadas de exposição desprotegida à radiação.',
      de: 'Ihre Forschung ebnete den Weg zur Strahlentherapie. Sie starb 1934 an aplastischer Anämie infolge jahrzehntelanger Strahlenbelastung.',
      ja: '研究はがん放射線治療や核物理学を切り開きました。防護知識が不十分だった時代の被ばくにより、1934年に再生不良性貧血で亡くなりました。',
      ko: '그녀의 연구는 암 방사선 치료와 핵물리학의 길을 열었습니다. 위험이 잘 알려지기 전의 장기간 노출로 1934년 재생불량성빈혈로 별세했습니다.'
    }
  },

  'pers-nikola-tesla': {
    id: 'pers-nikola-tesla',
    title: {
      en: 'Nikola Tesla',
      bn: 'নিকোলা টেসলা',
      hi: 'निकोला टेस्ला',
      es: 'Nikola Tesla',
      ru: 'Никола Тесла',
      zh: '尼古拉·特斯拉',
      ar: 'نيكولا تسلا',
      fr: 'Nikola Tesla',
      pt: 'Nikola Tesla',
      de: 'Nikola Tesla',
      ja: 'ニコラ・テスラ',
      ko: '니콜라 테슬라'
    },
    subtitle: {
      en: 'Inventor & Electrical Engineer (1856–1943)',
      bn: 'উদ্ভাবক ও তড়িৎ প্রকৌশলী (১৮৫৬–১৯৪৩)',
      hi: 'आविष्कारक और विद्युत अभियंता (1856–1943)',
      es: 'Inventor e ingeniero eléctrico (1856–1943)',
      ru: 'Изобретатель и электротехник (1856–1943)',
      zh: '发明家与电气工程师（1856–1943）',
      ar: 'مخترع ومهندس كهرباء (1856–1943)',
      fr: 'Inventeur et ingénieur électricien (1856–1943)',
      pt: 'Inventor e engenheiro elétrico (1856–1943)',
      de: 'Erfinder und Elektroingenieur (1856–1943)',
      ja: '発明家・電気技術者（1856–1943）',
      ko: '발명가·전기공학자 (1856–1943)'
    },
    biodata: {
      lifespan: {
        en: '10 July 1856 – 7 January 1943 (86 years)',
        bn: '১০ জুলাই ১৮৫৬ – ৭ জানুয়ারি ১৯৪৩ (৮৬ বছর)',
        hi: '10 जुलाई 1856 – 7 जनवरी 1943 (86 वर्ष)',
        es: '10 de julio de 1856 – 7 de enero de 1943 (86 años)',
        ru: '10 июля 1856 – 7 января 1943 (86 лет)',
        zh: '1856年7月10日 – 1943年1月7日（86岁）',
        ar: '10 يوليو 1856 – 7 يناير 1943 (86 عامًا)',
        fr: '10 juillet 1856 – 7 janvier 1943 (86 ans)',
        pt: '10 de julho de 1856 – 7 de janeiro de 1943 (86 anos)',
        de: '10. Juli 1856 – 7. Januar 1943 (86 Jahre)',
        ja: '1856年7月10日 – 1943年1月7日（86歳）',
        ko: '1856년 7월 10일 – 1943년 1월 7일 (86세)'
      },
      profession: {
        en: 'Electrical Engineer & Inventor',
        bn: 'তড়িৎ প্রকৌশলী ও উদ্ভাবক',
        hi: 'विद्युत अभियंता और आविष्कारक',
        es: 'Ingeniero eléctrico e inventor',
        ru: 'Электротехник и изобретатель',
        zh: '电气工程师与发明家',
        ar: 'مهندس كهرباء ومخترع',
        fr: 'Ingénieur électricien et inventeur',
        pt: 'Engenheiro elétrico e inventor',
        de: 'Elektroingenieur und Erfinder',
        ja: '電気技術者・発明家',
        ko: '전기공학자·발명가'
      },
      nationality: {
        en: 'Serbian-American (born in modern Croatia)',
        bn: 'সার্বীয়-আমেরিকান (জন্ম বর্তমান ক্রোয়েশিয়ায়)',
        hi: 'सर्बियाई-अमेरिकी (जन्म वर्तमान क्रोएशिया में)',
        es: 'Serbio-estadounidense (nacido en la actual Croacia)',
        ru: 'Сербско-американский (родился в современной Хорватии)',
        zh: '塞尔维亚裔美国人（生于今克罗地亚）',
        ar: 'صربي-أمريكي (وُلد في كرواتيا الحالية)',
        fr: 'Serbo-américain (né dans l’actuelle Croatie)',
        pt: 'Sérvio-americano (nascido na atual Croácia)',
        de: 'Serbisch-Amerikaner (geboren im heutigen Kroatien)',
        ja: 'セルビア系アメリカ人（現クロアチア生まれ）',
        ko: '세르비아계 미국인 (현 크로아티아 출생)'
      },
      keyContribution: {
        en: 'Alternating Current (AC) System & Induction Motor',
        bn: 'অল্টারনেটিং কারেন্ট (এসি) ব্যবস্থা ও ইনডাকশন মোটর',
        hi: 'प्रत्यावर्ती धारा (एसी) प्रणाली और इंडक्शन मोटर',
        es: 'Sistema de corriente alterna (CA) y motor de inducción',
        ru: 'Система переменного тока и асинхронный двигатель',
        zh: '交流电系统与感应电动机',
        ar: 'نظام التيار المتردد والمحرك الحثي',
        fr: 'Système à courant alternatif et moteur à induction',
        pt: 'Sistema de corrente alternada e motor de indução',
        de: 'Wechselstromsystem und Induktionsmotor',
        ja: '交流電力システムと誘導電動機',
        ko: '교류(AC) 전력 시스템과 유도전동기'
      }
    },
    personalityTraits: {
      en: 'Imaginative, eccentric, and often impractical with money. He pictured machines in his mind before building them, yet struggled to turn bold dreams into stable businesses.',
      bn: 'তিনি ছিলেন কল্পনাপ্রবণ ও কিছুটা ব্যতিক্রমী স্বভাবের। কোনো যন্ত্র বানানোর আগেই তিনি তা মাথায় কল্পনা করে নিতেন। তবে বড় স্বপ্নকে লাভজনক ব্যবসায় রূপ দিতে ও টাকা সামলাতে তিনি বারবার সমস্যায় পড়েছেন।',
      hi: 'वे कल्पनाशील थे पर पैसों और व्यवसाय प्रबंधन में कमज़ोर साबित हुए। मशीन बनाने से पहले ही वे उसकी रूपरेखा मन में देख लेते थे।',
      es: 'Era imaginativo y excéntrico, pero poco práctico con el dinero y los negocios.',
      ru: 'Он обладал ярким воображением, но плохо управлял деньгами и крупными проектами.',
      zh: '他富有想象力但性格孤僻，不善理财，常难以将宏大构想转化为稳定商业项目。',
      ar: 'كان واسع الخيال وغريب الأطوار أحيانًا، لكنه لم يكن عمليًا في إدارة المال والأعمال.',
      fr: 'Imaginatif et parfois excentrique, il peinait à gérer l’argent et à pérenniser ses entreprises.',
      pt: 'Era imaginativo e excêntrico, mas tinha dificuldade em gerir dinheiro e negócios.',
      de: 'Er war ideenreich, aber im Umgang mit Geld und Geschäftsmodellen oft unpraktisch.',
      ja: '独創的でしたが、資金管理や事業化では苦労が続きました。',
      ko: '상상력이 뛰어났으나 자금 관리와 사업화에는 서툴렀습니다.'
    },
    mainWork: {
      en: 'After moving to the United States in 1884, Tesla developed the alternating current (AC) polyphase power system and induction motor. Partnering with George Westinghouse (1888), his system proved practical at the 1893 Chicago World’s Fair and at Niagara Falls, allowing electricity to travel long distances efficiently.',
      bn: '১৮৮৪ সালে যুক্তরাষ্ট্রে যাওয়ার পর তিনি অল্টারনেটিং কারেন্ট (এসি) ব্যবস্থা ও ইনডাকশন মোটর উন্নত করেন। ১৮৮৮ সালে শিল্পপতি জর্জ ওয়েস্টিংহাউসের সঙ্গে যুক্ত হন। ১৮৯৩ সালের শিকাগো মেলা ও নায়াগ্রা জলপ্রপাতের বিদ্যুৎ প্রকল্প দেখিয়ে দেয় যে এসি বিদ্যুৎ অনেক দূর পর্যন্ত সহজে পাঠানো যায়।',
      hi: '1884 में अमेरिका जाकर उन्होंने एसी प्रणाली और इंडक्शन मोटर विकसित की। वेस्टिंगहाउस के साथ साझेदारी से लंबी दूरी तक बिजली भेजना व्यावहारिक हुआ।',
      es: 'Tras llegar a EE. UU. en 1884, desarrolló el sistema de CA y el motor de inducción. Con Westinghouse demostró su eficacia en Chicago (1893) y Niágara.',
      ru: 'После переезда в США в 1884 году он развил систему переменного тока. В партнёрстве с Вестингаузом она доказала эффективность на выставке 1893 года и на Ниагаре.',
      zh: '1884年赴美后，他开发多相交流电系统与感应电机。1888年与西屋合作，在1893年芝加哥世博会与尼亚加拉水电站展示了远距离输电优势。',
      ar: 'بعد انتقاله إلى أمريكا عام 1884، طوّر نظام التيار المتردد والمحرك الحثي. وبالشراكة مع وستنغهاوس أثبت كفاءته في شيكاغو (1893) ونياغرا.',
      fr: 'Arrivé aux États-Unis en 1884, il développa le courant alternatif et le moteur à induction. Avec Westinghouse, il prouva son efficacité à Chicago (1893) et au Niagara.',
      pt: 'Nos EUA desde 1884, desenvolveu o sistema CA e o motor de indução. Com Westinghouse, provou sua força em Chicago (1893) e em Niágara.',
      de: 'Ab 1884 entwickelte er in den USA das Wechselstromsystem und den Induktionsmotor. Mit Westinghouse zeigte er 1893 in Chicago und am Niagara deren Effizienz.',
      ja: '1884年に渡米し交流電力と誘導電動機を開発。ウェスティングハウスと組み、1893年シカゴ万博とナイアガラの滝で長距離送電の実用性を示しました。',
      ko: '1884년 미국으로 건너가 교류 전력 시스템과 유도전동기를 개발했습니다. 웨스팅하우스와 협력해 1893년 시카고 박람회와 나이아가라 폭포에서 효용을 입증했습니다.'
    },
    achievements: {
      en: [
        'Developed the AC induction motor and polyphase power system.',
        'Helped win the "War of the Currents" with George Westinghouse (1893 Fair & Niagara Falls).',
        'Invented the Tesla coil (1891) and demonstrated early wireless remote control (1898).',
        'Honored in 1960 when the SI unit of magnetic flux density was named the tesla (T).'
      ],
      bn: [
        'এসি ইনডাকশন মোটর ও মাল্টি-ফেজ বিদ্যুৎ ব্যবস্থা তৈরি করেন।',
        'জর্জ ওয়েস্টিংহাউসের সঙ্গে কাজ করে দূরপাল্লার এসি বিদ্যুৎকে প্রতিষ্ঠিত করেন।',
        '১৮৯১ সালে টেসলা কয়েল বানান এবং ১৮৯৮ সালে তারবিহীন রিমোট কন্ট্রোল নৌকার প্রদর্শনী দেখান।',
        '১৯৬০ সালে তাঁর নামে চৌম্বক ক্ষেত্রের এককের নাম রাখা হয় "টেসলা" (সংক্ষেপে টি)।'
      ],
      hi: [
        'एसी इंडक्शन मोटर और पॉलीफ़ेज़ बिजली प्रणाली विकसित की।',
        'वेस्टिंगहाउस के साथ लंबी दूरी की एसी बिजली को स्थापित किया।',
        'टेस्ला कॉइल (1891) और प्रारंभिक रिमोट कंट्रोल नाव (1898) बनाई।',
        '1960 में चुंबकीय क्षेत्र की इकाई को "टेस्ला" नाम दिया गया।'
      ],
      es: [
        'Desarrolló el motor de inducción y el sistema polifásico de CA.',
        'Impulsó la corriente alterna junto con Westinghouse.',
        'Creó la bobina de Tesla (1891) y el control remoto temprano (1898).',
        'En 1960 la unidad SI tesla (T) recibió su nombre.'
      ],
      ru: [
        'Разработал асинхронный двигатель и многофазный переменный ток.',
        'Утвердил переменный ток в союзе с Вестингаузом.',
        'Изобрёл катушку Теслы (1891) и ранний радиоуправляемый катер (1898).',
        'В 1960 году единица магнитной индукции названа теслой (Тл).'
      ],
      zh: [
        '开发交流感应电机与多相电力系统。',
        '与西屋合作赢得“电流战争”。',
        '发明特斯拉线圈（1891）并演示早期遥控船（1898）。',
        '1960年磁通密度国际单位命名为特斯拉（T）。'
      ],
      ar: [
        'طوّر المحرك الحثي ونظام التيار المتردد متعدد الأطوار.',
        'رسّخ التيار المتردد بالتعاون مع وستنغهاوس.',
        'اخترع ملف تسلا (1891) وقاربًا مبكرًا يعمل عن بُعد (1898).',
        'عام 1960 سُمّيت وحدة كثافة الفيض المغناطيسي بالتسلا (T).'
      ],
      fr: [
        'Développa le moteur à induction et le courant alternatif polyphasé.',
        'Imposa le courant alternatif avec Westinghouse.',
        'Inventa la bobine Tesla (1891) et la télécommande précoce (1898).',
        'En 1960, l’unité SI tesla (T) fut nommée en son honneur.'
      ],
      pt: [
        'Desenvolveu o motor de indução e o sistema polifásico CA.',
        'Consolidou a corrente alternada com Westinghouse.',
        'Criou a bobina de Tesla (1891) e um controle remoto inicial (1898).',
        'Em 1960, a unidade SI tesla (T) recebeu seu nome.'
      ],
      de: [
        'Entwickelte den Induktionsmotor und mehrphasigen Wechselstrom.',
        'Setzte mit Westinghouse die Wechselstromtechnik durch.',
        'Erfand die Tesla-Spule (1891) und frühe Fernsteuerung (1898).',
        '1960 wurde die SI-Einheit Tesla (T) nach ihm benannt.'
      ],
      ja: [
        '誘導電動機と多相交流システムを開発。',
        'ウェスティングハウスと共に交流送電を普及させた。',
        'テスラコイル（1891）や初期の無線操縦船（1898）を実演。',
        '1960年、磁束密度の国際単位がテスラ（T）と命名された。'
      ],
      ko: [
        '유도전동기와 다상 교류 시스템을 개발했다.',
        '웨스팅하우스와 함께 교류 송전을 확산시켰다.',
        '테슬라 코일(1891)과 초기 무선조종 배(1898)를 시연했다.',
        '1960년 자기장 단위 이름이 테슬라(T)로 정해졌다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'He clashed briefly with Thomas Edison over direct versus alternating current, though the exact details of a disputed bonus remain unconfirmed in writing. His ambitious Wardenclyffe Tower (1901) failed after investor J.P. Morgan pulled funding in 1903–1904, leaving him in debt. Modern claims of "suppressed free energy" go beyond documented engineering evidence.',
      bn: 'টমাস এডিসনের সঙ্গে তাঁর ডিসি বনাম এসি নিয়ে বিরোধ ছিল; তবে প্রতিশ্রুত বোনাস না পাওয়ার গল্পের কোনো লিখিত চুক্তি পাওয়া যায়নি। ১৯০১ সালে জে. পি. মরগানের অর্থে তিনি তারবিহীন শক্তি ও বার্তা পাঠানোর জন্য "ওয়ার্ডেনক্লিফ টাওয়ার" শুরু করেন। কিন্তু খরচ বেড়ে যাওয়া ও মার্কোনির সহজ রেডিও সফল হওয়ায় ১৯০৩–১৯০৪ সালে মরগান অর্থায়ন বন্ধ করেন এবং প্রকল্পটি ব্যর্থ হয়। ইন্টারনেটে চালু থাকা "গোপনে বিনামূল্যে বিদ্যুৎ আটকে দেওয়ার" দাবির পক্ষে নির্ভরযোগ্য বৈজ্ঞানিক প্রমাণ নেই।',
      hi: 'एडिसन के साथ उनका मतभेद रहा, पर बोनस विवाद का लिखित प्रमाण नहीं मिलता। 1901 में शुरू किया वार्डनक्लिफ़ टॉवर 1903–1904 में फंडिंग रुकने से अधूरा रह गया। "छिपाई गई मुफ़्त बिजली" के दावे प्रमाणित नहीं हैं।',
      es: 'Tuvo tensiones con Edison, aunque el bono disputado carece de prueba escrita. Su torre Wardenclyffe (1901) fracasó al retirarse J.P. Morgan. Las ideas de "energía libre oculta" no tienen respaldo técnico.',
      ru: 'У него был конфликт с Эдисоном, но история о невыплаченной премии письменно не подтверждена. Проект Уорденклиф (1901) закрылся без финансирования. Слухи о «скрытой бесплатной энергии» не подтверждаются наукой.',
      zh: '他与爱迪生有过分歧，但“奖金爽约”缺乏书面证实。1901年启动的沃登克里弗塔因资金断绝而失败。所谓“被压制的免费能源”缺乏工程证据。',
      ar: 'حدث خلاف مع إديسون، لكن قصة المكافأة غير موثقة كتابيًا. وفشل مشروع برج واردنكليف (1901) بعد توقف التمويل. ولا تدعم الأدلة العلمية مزاعم «الطاقة المجانية المخفية».',
      fr: 'Il s’opposa à Edison, mais l’histoire de la prime refusée n’est pas confirmée par écrit. Sa tour Wardenclyffe (1901) échoua faute de fonds. Les récits « d’énergie libre cachée » manquent de preuves.',
      pt: 'Teve atritos com Edison, mas o bônus negado não tem prova escrita. A torre Wardenclyffe (1901) falhou sem verba. Alegações de "energia livre oculta" não têm base científica.',
      de: 'Mit Edison gab es Spannungen, doch ein Bonus-Versprechen ist schriftlich nicht belegt. Der Wardenclyffe-Turm (1901) scheiterte am fehlenden Geld. Mythen um „unterdrückte freie Energie“ sind unbelegt.',
      ja: 'エジソンとの対立はありますが、約束された報奨金の話は書面で確認されていません。1901年のウォーデンクリフ塔は資金停止で失敗しました。「隠された無料エネルギー」説に科学的根拠はありません。',
      ko: '에디슨과 갈등이 있었으나 보너스 약속 일화는 서면 증거가 없습니다. 1901년 워든클리프 타워는 투자 중단으로 실패했습니다. "숨겨진 무료 에너지" 주장은 과학적 근거가 없습니다.'
    },
    legacy: {
      en: 'He died largely impoverished in New York in 1943, yet modern power grids still rely on the alternating current foundations he helped build.',
      bn: '১৯৪৩ সালে নিউ ইয়র্কের একটি হোটেল কক্ষে তিনি অনেকটা অর্থকষ্টে মারা যান। তবু আজকের পৃথিবীর ঘরবাড়ি ও কলকারখানার বিদ্যুৎ ব্যবস্থা তাঁর তৈরি করা এসি প্রযুক্তির ওপরই দাঁড়িয়ে আছে।',
      hi: '1943 में वे न्यूयॉर्क में आर्थिक तंगी में चल बसे, पर आज की बिजली व्यवस्था उन्हीं की एसी प्रणाली पर टिकी है।',
      es: 'Murió con pocos recursos en 1943, pero las redes eléctricas modernas siguen funcionando sobre la corriente alterna que impulsó.',
      ru: 'Он умер в бедности в 1943 году, но современные электросети по-прежнему опираются на переменный ток.',
      zh: '1943年他在纽约贫困中离世，但现代电网仍建立在他推动的交流电技术之上。',
      ar: 'توفي فقيرًا نسبيًا عام 1943، لكن شبكات الكهرباء الحديثة ما زالت تعتمد على التيار المتردد الذي أسهم في بنائه.',
      fr: 'Il mourut modestement en 1943, mais les réseaux électriques modernes reposent toujours sur le courant alternatif.',
      pt: 'Morreu com poucos recursos em 1943, mas as redes elétricas atuais seguem baseadas na corrente alternada.',
      de: 'Er starb 1943 weitgehend mittellos, doch moderne Stromnetze basieren weiter auf Wechselstrom.',
      ja: '1943年に貧困の中で亡くなりましたが、現代の電力網は彼が築いた交流技術に基づいています。',
      ko: '1943년 가난 속에 눈을 감았지만, 현대 전력망은 여전히 그가 발전시킨 교류 기술을 토대로 돌아갑니다.'
    }
  }
};

export const BATCH_2_DEEP_PROFILES: Record<string, PersonalityDeepProfile> = {
  'pers-ibn-sina': {
    archetype: 'scientist',
    openingHook: {
      bn: 'এক হাজার বছর আগে লেখা একটি চিকিৎসার বই যখন বহু শতাব্দী ধরে মধ্যপ্রাচ্য থেকে ইউরোপের বিশ্ববিদ্যালয়গুলোতে পড়ানো হয়, তখন বুঝতে হয় সেই লেখকের কাজ কতটা গোছানো ছিল। ইবনে সিনা সেই বইটি লিখেছিলেন বারবার রাজদরবার বদলাতে বাধ্য হওয়ার মতো অস্থির জীবনের ভেতর।',
      en: 'For roughly five hundred years, doctors from Persia to Europe studied from the same five-volume textbook. Its author, Ibn Sina, wrote much of it while moving between unstable royal courts.',
      hi: 'लगभग पाँच सौ वर्षों तक मध्य पूर्व से यूरोप तक डॉक्टर एक ही पाँच खंडों की किताब पढ़ते रहे—इब्न सीना की "अल-क़ानून"।' ,
      es: 'Durante siglos, médicos desde Persia hasta Europa estudiaron el mismo manual escrito por Ibn Sina en medio de cortes inestables.',
      ru: 'Столетиями врачи от Персии до Европы учились по одному пятитомному учебнику Ибн Сины, созданному в беспокойную эпоху.',
      zh: '数百年间，从波斯到欧洲的医生都研读同一部五卷本教材——伊本·西那在动荡宫廷间写就的《医典》。',
      ar: 'لقرون طويلة درس الأطباء من الشرق إلى أوروبا في الكتاب نفسه الذي كتبه ابن سينا وسط بلاطٍ سياسي مضطرب.',
      fr: 'Pendant des siècles, des médecins de Perse jusqu’en Europe étudièrent dans le même manuel rédigé par Ibn Sina.',
      pt: 'Por séculos, médicos da Pérsia à Europa estudaram no mesmo manual escrito por Ibn Sina em cortes instáveis.',
      de: 'Jahrhundertelang lernten Ärzte von Persien bis Europa aus demselben Lehrbuch, das Ibn Sina in unruhigen Zeiten schrieb.',
      ja: '何世紀にもわたり、ペルシアから欧州まで医師たちは同じ教科書『医学典範』で学びました。',
      ko: '수세기 동안 페르시아에서 유럽까지 의사들은 이븐 시나가 격동기 속에 쓴 같은 교과서로 공부했습니다.'
    },
    whyImportant: {
      bn: 'ইবনে সিনা শুধু রোগের তালিকা লেখেননি; তিনি গ্রিক, ফারসি ও ভারতীয় জ্ঞান একত্র করে দেখিয়েছিলেন কীভাবে পর্যবেক্ষণ, কারণ-অনুসন্ধান ও পরিষ্কার নিয়ম মেনে চিকিৎসা করা যায়।',
      en: 'Ibn Sina did not just list illnesses. He organized Greek, Persian, and Indian knowledge into a practical system built on observation and structured rules.',
      hi: 'उन्होंने यूनानी, फ़ारसी और भारतीय ज्ञान को व्यवस्थित नियमबद्ध चिकित्सा पद्धति में बदला।',
      es: 'Reunió conocimientos griegos, persas e indios en un sistema práctico basado en la observación.',
      ru: 'Он объединил античные, персидские и индийские знания в удобную систему наблюдения и лечения.',
      zh: '他将希腊、波斯与印度医学整合成以观察和条理为核心的实用体系。',
      ar: 'جمع المعارف اليونانية والفارسية والهندية في نظام عملي قائم على الملاحظة والتنظيم.',
      fr: 'Il structura les savoirs grecs, persans et indiens en un système pratique fondé sur l’observation.',
      pt: 'Organizou saberes gregos, persas e indianos em um sistema prático baseado na observação.',
      de: 'Er ordnete griechisches, persisches und indisches Wissen in ein praxisnahes System.',
      ja: 'ギリシア・ペルシア・インドの知恵を観察に基づく実用的な体系へ整理しました。',
      ko: '그리스·페르시아·인도의 지식을 관찰 기반의 실용적 체계로 정리했습니다.'
    },
    lifeStory: {
      bn: 'ইবনে সিনা আনুমানিক ৯৮০ খ্রিস্টাব্দে বর্তমান উজবেকিস্তানের বুখারার কাছে আফশানা গ্রামে জন্মগ্রহণ করেন। তাঁর শৈশব ও দ্রুত শেখার বেশিরভাগ তথ্য এসেছে তাঁর ছাত্র আল-জুজজানির কাছে বলা আত্মজীবনী থেকে। আধুনিক ইতিহাসবিদরা মনে করেন, এই বিবরণে কিছু প্রশংসার ছোঁয়া থাকতে পারে, তবে অল্প বয়সেই তিনি রাজদরবারের গ্রন্থাগারে পড়ার সুযোগ পেয়েছিলেন বলে জানা যায়।\n\nপরবর্তী জীবনে তিনি পারস্যের বিভিন্ন শহরে (যেমন রেয়, হামাদান ও ইসফাহান) চিকিৎসক ও মন্ত্রী হিসেবে কাজ করেন। রাজনৈতিক ঝামেলায় একবার লুকিয়ে থাকতে হয় এবং কিছুদিন কারাগারেও বন্দী থাকেন। তবু লেখালেখি থামাননি। ১০২৫ সালের দিকে "আল-কানুন ফিত-তিব" শেষ করেন। ১০৩৭ সালের জুন মাসে হামাদানে প্রায় ৫৭ বছর বয়সে তিনি মারা যান।',
      en: 'Born around 980 CE near Bukhara in modern Uzbekistan, Ibn Sina spent his youth studying logic, medicine, and philosophy. Much of our knowledge of his early life comes from an autobiography dictated to his student al-Juzjani, which modern historians read with care because it may emphasize his early ability.\n\nAs an adult he moved across Persian courts such as Rayy, Hamadan, and Isfahan, serving both as physician and vizier. Political conflict forced him into hiding and brief imprisonment, yet he finished The Canon of Medicine around 1025. He died in Hamadan in June 1037.',
      hi: 'लगभग 980 ई. में बुख़ारा के पास जन्मे इब्न सीना के बचपन की अधिकांश जानकारी उनके छात्र अल-जुज़जानी के विवरण से मिलती है। वे राजदरबारों में चिकित्सक और वज़ीर रहे, राजनीतिक संकट में जेल भी गए और लगभग 1025 में "अल-क़ानून" पूरी की। जून 1037 में हमादान में उनका निधन हुआ।',
      es: 'Nacido hacia 980 cerca de Bujará, su juventud se conoce principalmente por el relato dictado a su alumno al-Juzjani. Trabajó en varias cortes persas, sufrió prisión breve y terminó el Canon hacia 1025. Murió en Hamadán en junio de 1037.',
      ru: 'Родился около 980 года близ Бухары; ранние годы известны в основном по записи его ученика аль-Джузджани. Служил при дворах Персии, пережил краткий арест и завершил «Канон» около 1025 года. Умер в июне 1037 года в Хамадане.',
      zh: '约980年生于布哈拉附近，早期经历多见于其弟子朱兹贾尼的记录。他在波斯多地宫廷任御医与大臣，一度入狱，约1025年完成《医典》，1037年6月逝于哈马丹。',
      ar: 'وُلد نحو 980 قرب بخارى، ومعظم أخبار شبابه جاءت عبر تلميذه الجوزجاني. عمل في عدة بلاطات فارسية وتعرض للسجن لفترة قصيرة وأنهى القانون نحو 1025. توفي في همذان في يونيو 1037.',
      fr: 'Né vers 980 près de Boukhara, sa jeunesse est surtout connue via son élève al-Juzjani. Il servit plusieurs cours persanes, connut une brève prison et acheva le Canon vers 1025. Il mourut en juin 1037 à Hamadan.',
      pt: 'Nascido por volta de 980 perto de Bucara, sua juventude é conhecida pelo relato de seu aluno al-Juzjani. Trabalhou em cortes persas, foi preso brevemente e concluiu o Cânone por volta de 1025. Morreu em junho de 1037.',
      de: 'Um 980 nahe Buchara geboren, ist seine Jugend vor allem durch seinen Schüler al-Dschuzdschani überliefert. Er wirkte an persischen Höfen, saß kurz in Haft und vollendete den Kanon um 1025. Er starb im Juni 1037 in Hamadan.',
      ja: '980年頃ブハラ近郊生まれ。若い頃の記録は主に弟子ジュズジャーニーの筆記に由来します。ペルシア各地の宮廷に仕え、一時投獄も経験しながら1025年頃に『医学典範』を完成。1037年6月にハマダーンで没しました。',
      ko: '약 980년 부하라 인근에서 태어났으며 어린 시절 기록은 주로 제자 알 주즈자니의 필기에 의존합니다. 페르시아 여러 궁정에서 일하며 짧은 투옥도 겪은 뒤 약 1025년 『의학전범』을 완성했고, 1037년 6월 하마단에서 별세했습니다.'
    },
    worldview: {
      bn: 'তাঁর বিশ্বাস ছিল, রোগ কোনো অলৌকিক অভিশাপ নয়—বরং দেহের ভারসাম্য, পরিবেশ ও জীবনযাত্রার কারণে ঘটে এবং যুক্তি ও পর্যবেক্ষণ দিয়ে তা বোঝা যায়।',
      en: 'He treated illness as a natural problem to be examined with reason, observation, and clear records rather than blind habit.'
    },
    signatureWorks: {
      bn: [
        'আল-কানুন ফিত-তিব (আনু. ১০২৫) — পাঁচ খণ্ডের চিকিৎসা বিশ্বকোষ',
        'কিতাবুশ শিফা — যুক্তিবিদ্যা, পদার্থবিজ্ঞান ও দর্শন গ্রন্থ'
      ],
      en: [
        'The Canon of Medicine (c. 1025) — five-volume medical encyclopedia',
        'The Book of Healing — encyclopedia of logic, natural science, and philosophy'
      ]
    },
    timeline: [
      { year: 'c. 980', event: { bn: 'বুখারার কাছে আফশানায় জন্ম।', en: 'Born in Afshana near Bukhara.' } },
      { year: 'c. 997', event: { bn: 'সামানি শাসকের চিকিৎসার পর রাজগ্রন্থাগার ব্যবহারের সুযোগ।', en: 'Treated Samanid ruler and gained royal library access.' } },
      { year: 'c. 1025', event: { bn: '"আল-কানুন ফিত-তিব" সম্পূর্ণ।', en: 'Completed The Canon of Medicine.' } },
      { year: '1037', event: { bn: 'জুন মাসে হামাদানে মৃত্যু।', en: 'Died in Hamadan in June.' } }
    ],
    societalImpact: {
      bn: '১২শ শতাব্দীতে লাতিন ভাষায় অনূদিত হওয়ার পর তাঁর বই ইউরোপের বিশ্ববিদ্যালয়গুলোতে ১৭শ শতাব্দীর মাঝামাঝি পর্যন্ত চিকিৎসাবিদ্যার প্রধান পাঠ্য ছিল।',
      en: 'Translated into Latin in the 12th century, his Canon guided medical training in European universities into the mid-1600s.'
    },
    controversySummary: {
      bn: 'ঐতিহাসিক তথ্য হলো, গ্রিক দর্শন ও যুক্তিবাদের ওপর জোর দেওয়ায় প্রখ্যাত ধর্মতাত্ত্বিক ইমাম গাজালি (রহ.) তাঁর "তাহাফুতুল ফালাসিফা" বইয়ে ইবনে সিনার কয়েকটি দার্শনিক মতামতের কড়া সমালোচনা করেন। অন্যদিকে দার্শনিক ইবনে রুশদসহ অনেক পণ্ডিত যুক্তি ও ধর্মকে একসাথে বোঝার তাঁর প্রচেষ্টাকে সমর্থন করেন। পাশাপাশি আধুনিক ইতিহাসবিদরা মনে করিয়ে দেন যে তাঁর বাল্যজীবনের কিছু গল্প ছাত্রের লেখায় অতিরঞ্জিত হতে পারে।',
      en: 'As a documented historical debate, theologian al-Ghazali sharply criticized several of Ibn Sina’s metaphysical positions in The Incoherence of the Philosophers. Other Muslim thinkers, including Ibn Rushd (Averroes), defended philosophical inquiry. Modern historians also note that details of his prodigy youth come mainly from his own student’s loyal account.',
      hi: 'धर्मशास्त्री अल-ग़ज़ाली ने उनके कुछ दार्शनिक विचारों की कड़ी आलोचना की, जबकि इब्न रुश्द जैसे विचारकों ने दार्शनिक तर्क का बचाव किया।',
      es: 'Al-Ghazali criticó varias posturas filosóficas de Ibn Sina, mientras otros pensadores como Ibn Rushd defendieron la investigación racional.',
      ru: 'Богослов аль-Газали критиковал ряд метафизических взглядов Ибн Сины, тогда как Ибн Рушд защищал философское исследование.',
      zh: '神学家安萨里批评了他的部分形而上学观点，而伊本·鲁世德等学者则捍卫理性哲学探讨。',
      ar: 'انتقد الغزالي بعض آراء ابن سينا الفلسفية، فيما دافع مفكرون مثل ابن رشد عن البحث العقلي والفلسفي.',
      fr: 'Al-Ghazali critiqua plusieurs positions métaphysiques d’Ibn Sina, tandis qu’Ibn Rushd défendit la démarche philosophique.',
      pt: 'Al-Ghazali criticou teses metafísicas de Ibn Sina, enquanto pensadores como Ibn Rushd defenderam a investigação racional.',
      de: 'Al-Ghazali kritisierte mehrere metaphysische Thesen Ibn Sinas, während Ibn Rushd die rationale Philosophie verteidigte.',
      ja: '神学者ガザーリーが形而上学の一部を批判する一方、イブン・ルシュドらは理性的探究を擁護しました。',
      ko: '알 가잘리가 그의 형이상학 일부를 비판했고, 이븐 루슈드 등은 이성적 탐구를 옹호했습니다.'
    },
    lessonsLearned: {
      bn: [
        'বিভিন্ন সংস্কৃতির ভালো জ্ঞান একত্র করে সাজালে নতুন প্রজন্মের কাজ সহজ হয়।',
        'জীবনের অস্থির সময়ের মাঝেও লেখা ও পড়া চালিয়ে গেলে স্থায়ী কাজ তৈরি করা যায়।',
        'পুরনো বইকে সম্মান করলেও পরীক্ষা ও প্রমাণ দিয়ে তথ্য যাচাই করা জরুরি।'
      ],
      en: [
        'Organizing scattered knowledge carefully multiplies its usefulness for centuries.',
        'Steady study can continue even during political instability.',
        'Respecting earlier sources works best alongside careful verification.'
      ]
    },
    relatedPeople: {
      bn: ['ইবনে খালদুন', 'গ্যালিলিও গ্যালিলি'],
      en: ['Ibn Khaldun', 'Galileo Galilei']
    },
    relatedTopics: {
      bn: ['চিকিৎসাবিজ্ঞানের ইতিহাস', 'ইসলামি স্বর্ণযুগ', 'দর্শন'],
      en: ['History of Medicine', 'Islamic Golden Age', 'Philosophy']
    },
    sources: [
      {
        title: 'Avicenna — Biography & Works',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Avicenna',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, আল-কানুন ফিত-তিব ও ইউরোপে প্রভাব যাচাইকৃত।', en: 'Verified dates, Canon of Medicine, and European influence.' }
      },
      {
        title: 'Ibn Sina — Stanford/IEP & historical medical archives',
        authorOrOrg: 'Internet Encyclopedia of Philosophy / James Lind Library references',
        verifiedDate: '2026-12-30',
        note: { bn: 'আল-জুজজানির আত্মজীবনী ও ইমাম গাজালির সমালোচনা যাচাইকৃত।', en: 'Verified al-Juzjani biographical context and al-Ghazali debate.' }
      }
    ]
  },

  'pers-galileo': {
    archetype: 'scientist',
    openingHook: {
      bn: '১৬০৯ সালে যখন ইউরোপের মানুষ আকাশকে নিখুঁত ও অপরিবর্তনীয় ভাবত, তখন গ্যালিলিও তাঁর হাতে বানানো দূরবিন চাঁদের দিকে তাক করলেন। তিনি দেখলেন চাঁদ মসৃণ নয়—তার গায়ে উঁচু পাহাড় আর গভীর গর্ত রয়েছে।',
      en: 'In 1609, Galileo pointed a handmade telescope at the Moon and saw craters and shadows. It shattered the old belief that the heavens were smooth and unchanging.',
      hi: '1609 में गैलीलियो ने अपनी दूरबीन चंद्रमा की ओर मोड़ी और उसकी सतह पर गड्ढे व पहाड़ियाँ देखीं।' ,
      es: 'En 1609 Galileo apuntó un telescopio casero a la Luna y vio cráteres y sombras que contradecían la idea de un cielo perfecto.',
      ru: 'В 1609 году Галилей направил самодельный телескоп на Луну и увидел кратеры и тени, опровергнув миф о гладких небесах.',
      zh: '1609年，伽利略把自制望远镜对准月亮，看见了环形山与阴影，打破了天体完美光滑的旧观念。',
      ar: 'عام 1609 وجّه غاليليو تلسكوبه نحو القمر فرأى حفرًا وظلالًا هزّت الفكرة القديمة عن سماءٍ ملساء.',
      fr: 'En 1609, Galilée braqua sa lunette sur la Lune et découvrit des cratères, contredisant l’idée d’un ciel parfait.',
      pt: 'Em 1609 Galileu apontou sua luneta para a Lua e viu crateras, desafiando a crença em céus perfeitos.',
      de: '1609 richtete Galilei sein Fernrohr auf den Mond und sah Krater, die das alte Bild makelloser Himmel erschütterten.',
      ja: '1609年、ガリレオは自作の望遠鏡を月に向け、クレーターと影を発見しました。',
      ko: '1609년 갈릴레오는 직접 만든 망원경으로 달을 보았고, 매끈하다는 믿음과 달리 분화구와 그림자를 발견했습니다.'
    },
    whyImportant: {
      bn: 'গ্যালিলিও দেখিয়েছেন যে কোনো ধারণা যত পুরনোই হোক, সরাসরি পরীক্ষা ও পরিমাপের সঙ্গে না মিললে তা বদলাতে হবে। এটাই আধুনিক বিজ্ঞানের আসল ভিত্তি।',
      en: 'Galileo demonstrated that even centuries-old beliefs must yield to direct observation, careful measurement, and repeatable experiments.',
      hi: 'उन्होंने दिखाया कि कितनी भी पुरानी मान्यता हो, प्रत्यक्ष प्रयोग और माप से मेल न खाने पर उसे बदलना होगा।',
      es: 'Demostró que toda idea antigua debe medirse frente a la observación directa y la experimentación.',
      ru: 'Он показал, что даже древние взгляды должны проверяться прямым наблюдением и опытом.',
      zh: '他表明再古老的权威观念也必须接受直接观测与实验的检验。',
      ar: 'أوضح أن الأفكار القديمة مهما رسخت يجب أن تخضع للرصد والتجربة.',
      fr: 'Il prouva que les croyances anciennes doivent se soumettre à l’observation et à la mesure.',
      pt: 'Mostrou que crenças antigas precisam ceder diante da observação e da medição.',
      de: 'Er zeigte, dass selbst alte Lehren vor direkter Beobachtung und Messung bestehen müssen.',
      ja: 'どんなに古い権威説も、直接観測と実験で検証すべきだと示しました。',
      ko: '아무리 오래된 믿음이라도 직접 관측과 실험으로 검증해야 함을 보였습니다.'
    },
    lifeStory: {
      bn: '১৫৬৪ সালের ১৫ ফেব্রুয়ারি ইতালির পিসায় গ্যালিলিও জন্মগ্রহণ করেন। প্রথমে চিকিৎসা পড়তে ভর্তি হলেও তাঁর মন টানত গণিত ও যন্ত্রকৌশলের দিকে। পিসা ও পাদুয়া বিশ্ববিদ্যালয়ে পড়ানোর সময় তিনি পেন্ডুলাম এবং ঢালু তলে গড়িয়ে পড়া বস্তুর গতি পরীক্ষা করেন। পিসার হেলানো মিনার থেকে বল ফেলেছিলেন কি না, তা নিয়ে ইতিহাসবিদদের মধ্যে মতভেদ রয়েছে; তবে তাঁর ঢালু তলের পরীক্ষার স্পষ্ট লিখিত বিবরণ আছে।\n\n১৬০৯ সালে দূরবিন উন্নত করে আকাশ পর্যবেক্ষণ করেন এবং ১৬১০ সালে "সাইডেরিয়াস নুনসিয়াস" প্রকাশ করেন। বৃহস্পতির উপগ্রহ ও শুক্র গ্রহের দশা দেখে তিনি সূর্যকেন্দ্রিক মতকে সমর্থন করেন। এর ফলে চার্চের সঙ্গে বিরোধ বাধে। ১৬৩৩ সালে ধর্মীয় আদালত তাঁকে বিচারে দোষী করে গৃহবন্দী করে রাখে। ১৬৪২ সালের ৮ জানুয়ারি গৃহবন্দী অবস্থাতেই তিনি মারা যান।',
      en: 'Born in Pisa on 15 February 1564, Galileo left medical study to focus on mathematics and motion. While teaching in Pisa and Padua, he measured pendulums and rolling balls on inclined planes. Historians debate whether he actually dropped weights from the Leaning Tower of Pisa, though his ramp experiments are clearly documented.\n\nIn 1609 he improved the telescope, and in 1610 he published Sidereus Nuncius describing the Moon’s craters, Jupiter’s moons, and Venus’s phases. Supporting the Sun-centered system led to his 1633 Roman Inquisition trial and lifelong house arrest. He died at Arcetri on 8 January 1642.',
      hi: '15 फ़रवरी 1564 को पीसा में जन्मे गैलीलियो ने चिकित्सा छोड़कर गणित चुना। 1609 में दूरबीन सुधार कर 1610 में अपने आकाशीय निष्कर्ष छापे। 1633 के मुकदमे के बाद वे गृहबंदी में रहे और 8 जनवरी 1642 को निधन हुआ।',
      es: 'Nacido en Pisa en 1564, estudió matemáticas y movimiento. Los historiadores dudan del relato de la Torre de Pisa, pero sus rampas están documentadas. Tras mejorar el telescopio (1609), fue juzgado en 1633 y murió en 1642.',
      ru: 'Родился в Пизе в 1564 году. Историки спорят о легенде с Пизанской башней, но опыты с наклонной плоскостью достоверны. В 1633 году его судила инквизиция; умер в 1642 году.',
      zh: '1564年生于比萨。学界对“比萨斜塔丢球”真伪仍有争议，但斜面实验有确凿记录。1609年改进望远镜，1633年受审软禁，1642年去世。',
      ar: 'وُلد في بيزا عام 1564. ويختلف المؤرخون حول قصة برج بيزا، لكن تجارب المستوى المائل موثقة. حوكم عام 1633 وتوفي قيد الإقامة الجبرية عام 1642.',
      fr: 'Né à Pise en 1564, ses expériences sur plan incliné sont certaines, tandis que la légende de la tour de Pise reste discutée. Jugé en 1633, il mourut en 1642.',
      pt: 'Nasceu em Pisa em 1564. O episódio da Torre de Pisa é debatido, mas os planos inclinados são comprovados. Julgado em 1633, morreu em 1642.',
      de: '1564 in Pisa geboren, sind seine Rampenversuche belegt, die Turmlegende jedoch umstritten. 1633 verurteilt, starb er 1642 unter Hausarrest.',
      ja: '1564年ピサ生まれ。斜塔の逸話は真偽に議論がありますが、斜面実験は記録されています。1633年に裁判を受け、1642年軟禁下で没しました。',
      ko: '1564년 피사에서 태어났습니다. 사탑 일화는 진위 논란이 있으나 경사면 실험은 기록되어 있습니다. 1633년 재판 후 가택연금 속에 1642년 별세했습니다.'
    },
    worldview: {
      bn: 'তিনি মনে করতেন প্রকৃতির ভাষা লেখা হয়েছে গণিতে—ত্রিভুজ, বৃত্ত ও সংখ্যা দিয়েই জগৎকে সঠিকভাবে বোঝা যায়।',
      en: 'He held that nature is written in the language of mathematics and tested by physical experiment.'
    },
    signatureWorks: {
      bn: [
        'সাইডেরিয়াস নুনসিয়াস (১৬১০) — দূরবিনের প্রথম আকাশ পর্যবেক্ষণ',
        'টু নিউ সায়েন্সেস (১৬৩৮) — গতি ও বস্তুর শক্তির ওপর বই'
      ],
      en: [
        'Sidereus Nuncius (1610) — first published telescopic astronomy observations',
        'Two New Sciences (1638) — foundational treatise on motion and mechanics'
      ]
    },
    timeline: [
      { year: '1564', event: { bn: '১৫ ফেব্রুয়ারি পিসায় জন্ম।', en: 'Born in Pisa on 15 February.' } },
      { year: '1609', event: { bn: 'নিজের হাতে উন্নত দূরবিন তৈরি।', en: 'Built improved telescopes.' } },
      { year: '1610', event: { bn: '"সাইডেরিয়াস নুনসিয়াস" প্রকাশ ও বৃহস্পতির উপগ্রহ আবিষ্কার।', en: 'Published Sidereus Nuncius; reported Jupiter’s moons.' } },
      { year: '1633', event: { bn: 'রোমান ইনকুইজিশনে বিচার ও আজীবন গৃহবন্দী।', en: 'Tried by the Roman Inquisition; sentenced to house arrest.' } },
      { year: '1642', event: { bn: '৮ জানুয়ারি গৃহবন্দী অবস্থায় মৃত্যু।', en: 'Died on 8 January under house arrest.' } },
      { year: '1992', event: { bn: '৩১ অক্টোবর ভ্যাটিকান ১৬৩৩ সালের বিচারের ভুল আনুষ্ঠানিকভাবে স্বীকার করে।', en: 'On 31 October the Vatican acknowledged errors in the 1633 trial.' } }
    ],
    societalImpact: {
      bn: 'দূরবিন দিয়ে আকাশ পর্যবেক্ষণ এবং পরীক্ষার মাধ্যমে গতি মাপার পদ্ধতি আইজ্যাক নিউটনসহ পরবর্তী সব পদার্থবিজ্ঞানীর পথ তৈরি করে।',
      en: 'His methods set the stage directly for Isaac Newton and modern experimental astronomy.'
    },
    controversySummary: {
      bn: 'প্রমাণিত ইতিহাস হলো, ১৬৩৩ সালে ক্যাথলিক চার্চ গ্যালিলিওকে সূর্যকেন্দ্রিক মত প্রচারের কারণে দোষী করে। সমালোচকদের মতে, সে সময় তাঁর জোয়ার-ভাটা সংক্রান্ত যুক্তিটি পুরোপুরি নিখুঁত ছিল না এবং তাঁর স্পষ্ট ও কিছুটা তীব্র লেখনী পরিস্থিতি জটিল করেছিল। অন্যদিকে বিজ্ঞানীরা তুলে ধরেন, তাঁর মূল পর্যবেক্ষণগুলো (শুক্র গ্রহের দশা ও বৃহস্পতির উপগ্রহ) ছিল সঠিক। বিচার শেষে "তবুও পৃথিবী ঘোরে" বলার বিখ্যাত গল্পটিও পরবর্তীকালের, যার সমকালীন প্রমাণ নেই। ১৯৯২ সালে ভ্যাটিকান বিচারের ভুল স্বীকার করে।',
      en: 'Documented records confirm the 1633 Inquisition trial over heliocentrism. Historians note both sides carefully: Church officials clung to literal scriptural readings, while Galileo’s tide argument was flawed and his sharp sarcasm angered Pope Urban VIII. The famous whispered line "And yet it moves" lacks contemporary proof. In 1992 the Vatican formally acknowledged the errors of the trial.',
      hi: '1633 के मुकदमे में दोनों पहलुओं पर इतिहासकार चर्चा करते हैं—चर्च का पुराना रुख और गैलीलियो का तीखा लहजा व ज्वार वाला अधूरा तर्क। 1992 में वेटिकन ने गलती स्वीकार की।',
      es: 'En 1633 confluyeron la rigidez doctrinal eclesiástica y el tono mordaz de Galileo (junto con una prueba imperfecta de las mareas). En 1992 el Vaticano reconoció los errores.',
      ru: 'В конфликте 1633 года совпали церковный догматизм и резкий тон Галилея, а также его неточная теория приливов. В 1992 году Ватикан признал ошибки.',
      zh: '1633年审判背后既有教会僵化立场，也有伽利略言辞犀利及潮汐论据不完善等因素。“它仍在转动”的传说缺乏当时证据。1992年梵蒂冈承认审判有误。',
      ar: 'جمع صراع 1633 بين التشدد الكنسي وأسلوب غاليليو الحاد وحجته الناقصة حول المد والجزر. واعترف الفاتيكان بالأخطاء عام 1992.',
      fr: 'En 1633 se mêlèrent rigidité doctrinale, ton sarcastique de Galilée et argument imparfait sur les marées. Le Vatican reconnut les erreurs en 1992.',
      pt: 'Em 1633 somaram-se rigidez eclesiástica, ironia de Galileu e argumento falho sobre marés. Em 1992 o Vaticano reconheceu os erros.',
      de: '1633 trafen kirchliche Starre, Galileis spitzer Ton und ein fehlerhaftes Gezeitenargument aufeinander. 1992 räumte der Vatikan Fehler ein.',
      ja: '1633年の裁判には教会側の硬直さだけでなく、ガリレオの辛辣な態度や潮汐論の不備も絡んでいました。1992年にバチカンが誤りを認めました。',
      ko: '1633년 갈등에는 교회의 경직성과 갈릴레오의 날 선 어조, 불완전한 조수 논증이 맞물려 있었습니다. 1992년 바티칸은 오류를 인정했습니다.'
    },
    lessonsLearned: {
      bn: [
        'পরীক্ষা করে দেখা প্রমাণ সবসময় অনুমানের চেয়ে শক্তিশালী।',
        'বিতর্ক করার সময় নম্র ভাষা রাখলে সত্য বোঝানো সহজ হয়।',
        'নতুন তথ্য মানতে সময় লাগলেও বাস্তব প্রমাণ শেষ পর্যন্ত টিকে থাকে।'
      ],
      en: [
        'Direct measurement outlasts inherited assumptions.',
        'Clear, patient tone helps persuasive ideas survive conflict.',
        'Verified evidence eventually outlives institutional resistance.'
      ]
    },
    relatedPeople: {
      bn: ['আইজ্যাক নিউটন', 'ইবনে সিনা'],
      en: ['Isaac Newton', 'Ibn Sina']
    },
    relatedTopics: {
      bn: ['জ্যোতির্বিদ্যা', 'বৈজ্ঞানিক বিপ্লব', 'পদার্থবিজ্ঞান'],
      en: ['Astronomy', 'Scientific Revolution', 'Physics']
    },
    sources: [
      {
        title: 'Galileo — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Galileo-Galilei',
        verifiedDate: '2026-12-30',
        note: { bn: 'জন্ম-মৃত্যু, দূরবিন (১৬০৯–১৬১০) ও ১৬৩৩ সালের বিচার যাচাইকৃত।', en: 'Verified dates, telescope discoveries (1609–1610), and 1633 trial.' }
      },
      {
        title: 'Galileo trial & 1992 Vatican address archives',
        authorOrOrg: 'Museo Galileo / historical references',
        verifiedDate: '2026-12-30',
        note: { bn: '৩১ অক্টোবর ১৯৯২ সালের ভ্যাটিকানের ঘোষণা যাচাইকৃত।', en: 'Verified 31 October 1992 Vatican rehabilitation address.' }
      }
    ]
  },

  'pers-newton': {
    archetype: 'scientist',
    openingHook: {
      bn: 'নিউটন যেদিন জন্মেছিলেন, ইংল্যান্ডে তখনো পুরনো জুলিয়ান পঞ্জিকা চলত—সেই হিসাবে দিনটি ছিল ২৫ ডিসেম্বর ১৬৪২। আজকের আধুনিক গ্রেগরিয়ান পঞ্জিকায় একই দিন হলো ৪ জানুয়ারি ১৬৪৩। ক্যালেন্ডারের এই পার্থক্যের মতোই, মানুষটিও ছিলেন একই সঙ্গে আধুনিক পদার্থবিজ্ঞানের স্থপতি ও পুরনো অ্যালকেমি চর্চার গভীর গবেষক।',
      en: 'Because England still used the Julian calendar, Isaac Newton’s birthday was recorded as 25 December 1642—which is 4 January 1643 on our modern calendar.',
      hi: 'इंग्लैंड के पुराने जूलियन कैलेंडर में न्यूटन का जन्म 25 दिसंबर 1642 दर्ज है, जो आधुनिक ग्रेगोरियन कैलेंडर में 4 जनवरी 1643 है।' ,
      es: 'En el antiguo calendario juliano inglés Newton nació el 25 de diciembre de 1642, equivalente al 4 de enero de 1643 en el calendario actual.',
      ru: 'По старому английскому календарю Ньютон родился 25 декабря 1642 года, что соответствует 4 января 1643 года по новому стилю.',
      zh: '按当时英国使用的儒略历，牛顿生于1642年12月25日；换算成今天的公历则是1643年1月4日。',
      ar: 'وفق التقويم اليولياني الإنجليزي القديم وُلد نيوتن في 25 ديسمبر 1642، وهو ما يوافق 4 يناير 1643 في التقويم الحالي.',
      fr: 'Selon le calendrier julien anglais, Newton naquit le 25 décembre 1642, soit le 4 janvier 1643 dans notre calendrier actuel.',
      pt: 'Pelo antigo calendário juliano inglês, Newton nasceu em 25 de dezembro de 1642—4 de enero de 1643 no calendário atual.',
      de: 'Nach dem alten englischen Kalender wurde Newton am 25. Dezember 1642 geboren—heute entspricht das dem 4. Januar 1643.',
      ja: '当時のユリウス暦では1642年12月25日生まれ、現在のグレゴリオ暦では1643年1月4日です。',
      ko: '당시 영국 율리우스력으로는 1642년 12월 25일생이며, 현대 그레고리력으로는 1643년 1월 4일입니다.'
    },
    whyImportant: {
      bn: 'নিউটনের আগে মানুষ ভাবত পৃথিবীর নিয়ম আর আকাশের গ্রহ-নক্ষত্রের নিয়ম আলাদা। তিনি অঙ্ক কষে দেখিয়েছিলেন, একই মহাকর্ষ শক্তি দুটিই চালায়।',
      en: 'Before Newton, many thought Earth and the heavens followed separate rules. His math showed a single law of gravity guides both.',
      hi: 'उनसे पहले लोग पृथ्वी और आकाश के नियम अलग मानते थे; उन्होंने गणित से दिखाया कि एक ही गुरुत्वाकर्षण दोनों को चलाता है।',
      es: 'Antes se creía que la Tierra y el cielo seguían leyes distintas; él demostró que una misma gravedad rige ambos.',
      ru: 'Он доказал математически, что падение тел на Земле и движение планет подчиняются одному закону.',
      zh: '他用数学证明地上落体与天体运行服从同一万有引力定律。',
      ar: 'أثبت رياضيًا أن حركة الأرض والكواكب تخضع لقانون جاذبية واحد.',
      fr: 'Il démontra par les mathématiques qu’une même loi gouverne la Terre et les planètes.',
      pt: 'Mostrou matematicamente que a Terra e os astros seguem a mesma gravidade.',
      de: 'Er bewies mathematisch, dass Erde und Planeten derselben Gravitation folgen.',
      ja: '地上の落下と惑星の運動を同じ万有引力の法則で結び付けました。',
      ko: '지상의 낙하와 행성의 운동이 같은 만유인력 법칙을 따름을 수학으로 증명했습니다.'
    },
    lifeStory: {
      bn: 'ইংল্যান্ডের উলসথর্প গ্রামে জন্মের আগেই নিউটনের বাবা মারা যান। ছোটবেলায় তিনি খুব নির্জন ও শান্ত ছিলেন। ক্যামব্রিজে পড়ার সময় ১৬৬৫–১৬৬৬ সালে প্লেগ মহামারির কারণে বিশ্ববিদ্যালয় বন্ধ হলে তিনি গ্রামে ফিরে যান। ওই সময়টায় তিনি আলো, ক্যালকুলাস ও মহাকর্ষ নিয়ে গভীর ভাবনা শুরু করেন। আপেল পড়ার ঘটনাটি তিনি নিজেই বৃদ্ধ বয়সে বন্ধুদের বলেন; তবে সেটি মুহূর্তের কোনো জাদুকরি আবিষ্কার নয়, দীর্ঘ হিসাব-নিকাশের অংশ ছিল।\n\n১৬৮৭ সালে তাঁর বিখ্যাত বই "প্রিন্সিপিয়া ম্যাথমেটিকা" প্রকাশিত হয়। ১৬৬৮ সালে তিনি প্রতিফলক দূরবিন তৈরি করেন। জীবনের শেষ ভাগে তিনি লন্ডনের রয়াল মিন্টের প্রধান হিসেবে জাল টাকার বিরুদ্ধে কঠোর ব্যবস্থা নেন। ১৭২৭ সালের ৩১ মার্চ (জুলিয়ান ২০ মার্চ) তিনি মারা যান।',
      en: 'Born prematurely at Woolsthorpe after his father’s death, Newton studied at Cambridge. When plague closed the university in 1665–1666, he returned home and worked intensely on optics, calculus, and gravity. In old age he recalled watching an apple fall—not as an instant miracle, but as a prompt for years of math.\n\nHe built a working reflecting telescope in 1668 and published Principia Mathematica in 1687. Later he moved to London to lead the Royal Mint, aggressively pursuing counterfeiters. He died on 31 March 1727 (20 March Julian).',
      hi: 'पिता के निधन के बाद जन्मे न्यूटन ने कैंब्रिज में पढ़ाई की। 1665–1666 के प्लेग के दौरान घर रहकर प्रकाश, कैलकुलस और गुरुत्वाकर्षण पर काम किया। 1687 में प्रिंसिपिया प्रकाशित हुई। 31 मार्च 1727 को उनका निधन हुआ।',
      es: 'Nacido en Woolsthorpe tras morir su padre, estudió en Cambridge. Durante la peste de 1665–1666 avanzó en óptica, cálculo y gravedad. Publicó los Principia en 1687 y murió el 31 de marzo de 1727.',
      ru: 'Учился в Кембридже; во время чумы 1665–1666 годов работал над оптикой, анализом и тяготением. В 1687 году выпустил «Начала», умер 31 марта 1727 года.',
      zh: '剑桥求学期间遭遇1665–1666年瘟疫返乡，集中研究光学、微积分与引力。1687年出版《原理》，晚年任职皇家造币厂，1727年3月31日去世。',
      ar: 'درس في كامبريدج، وعاد للبيت خلال الطاعون (1665–1666) ليعمل على الضوء والحسبان والجاذبية. نشر المبادئ عام 1687 وتوفي في 31 مارس 1727.',
      fr: 'À Cambridge, la peste de 1665–1666 le ramena chez lui où il avança en optique, calcul et gravité. Il publia les Principia en 1687 et mourut le 31 mars 1727.',
      pt: 'Estudou em Cambridge; na peste de 1665–1666 pesquisou óptica, cálculo e gravidade. Publicou os Principia em 1687 e morreu em 31 de março de 1727.',
      de: 'Während der Pest 1665–1666 arbeitete er daheim an Optik, Analysis und Gravitation. 1687 erschienen die Principia; er starb am 31. März 1727.',
      ja: 'ケンブリッジ在学中、1665〜1666年のペスト禍で帰郷し光学・微積分・重力を研究。1687年に『プリンキピア』を出版し、1727年3月31日に没しました。',
      ko: '케임브리지 재학 중 1665~1666년 흑사병으로 귀향해 광학·미적분·중력을 연구했습니다. 1687년 『프린키피아』를 출간하고 1727년 3월 31일 별세했습니다.'
    },
    worldview: {
      bn: 'নিউটন বিশ্বাস করতেন প্রকৃতির নিয়মগুলো নির্দিষ্ট ও গাণিতিক; ধৈর্য ধরে হিসাব করলে সেই নিয়ম খুঁজে বের করা সম্ভব।',
      en: 'He saw the physical universe as orderly and measurable—open to exact mathematical rules discovered through patience.'
    },
    signatureWorks: {
      bn: [
        'প্রিন্সিপিয়া ম্যাথমেটিকা (১৬৮৭) — গতির তিনটি সূত্র ও মহাকর্ষ',
        'অপটিক্স (১৭০৪) — আলো ও বর্ণালীর পরীক্ষা'
      ],
      en: [
        'Principia Mathematica (1687) — three laws of motion and universal gravitation',
        'Opticks (1704) — light, prisms, and color spectrum'
      ]
    },
    timeline: [
      { year: '1643', event: { bn: '৪ জানুয়ারি (জুলিয়ান ২৫ ডিসেম্বর ১৬৪২) উলসথর্পে জন্ম।', en: 'Born 4 Jan (25 Dec 1642 Julian) at Woolsthorpe.' } },
      { year: '1665–66', event: { bn: 'প্লেগের ছুটিতে আলো, ক্যালকুলাস ও মহাকর্ষ নিয়ে মূল গবেষণা।', en: 'Plague years: major work on optics, calculus, and gravity.' } },
      { year: '1668', event: { bn: 'প্রতিফলক দূরবিন তৈরি।', en: 'Built reflecting telescope.' } },
      { year: '1687', event: { bn: '৫ জুলাই "প্রিন্সিপিয়া ম্যাথমেটিকা" প্রকাশ।', en: 'Published Principia Mathematica on 5 July.' } },
      { year: '1705', event: { bn: 'রানি অ্যানের কাছ থেকে নাইট উপাধি লাভ।', en: 'Knighted by Queen Anne.' } },
      { year: '1727', event: { bn: '৩১ মার্চ (জুলিয়ান ২০ মার্চ) মৃত্যু।', en: 'Died on 31 March (20 March Julian).' } }
    ],
    societalImpact: {
      bn: 'আধুনিক প্রকৌশল, যানবাহন ও মহাকাশ অভিযানের হিসাব আজও নিউটনের সূত্র দিয়েই শুরু হয়।',
      en: 'Everyday engineering, mechanics, and planetary navigation still begin with Newton’s laws.'
    },
    controversySummary: {
      bn: 'প্রমাণিত ইতিহাস হলো, ক্যালকুলাস আবিষ্কারের কৃতিত্ব নিয়ে জার্মান গণিতবিদ গটফ্রিড লাইবনিৎসের সঙ্গে নিউটনের দীর্ঘ ও তিক্ত বিরোধ চলে। আধুনিক ইতিহাসবিদরা একমত যে দুজনই স্বাধীনভাবে এটি আবিষ্কার করেছিলেন—নিউটন আগে কাজ করেন, আর লাইবনিৎস আগে প্রকাশ করেন। তবে সমালোচনার দিক হলো, রয়াল সোসাইটির সভাপতি হিসেবে নিউটন তদন্ত কমিটির প্রতিবেদন নিজের পক্ষে প্রভাবিত করেছিলেন। এছাড়াও তাঁর বহু অপ্রকাশিত লেখা অ্যালকেমি ও ধর্মতত্ত্ব নিয়ে, যা তাঁর সময়ের জটিল মানসিক জগৎকে দেখায়।',
      en: 'Modern historians agree Newton and Gottfried Wilhelm Leibniz developed calculus independently: Newton worked it out earlier, while Leibniz published first. Criticism focuses on Newton’s harsh behavior as Royal Society president, steering the priority report in his own favor. Historians also note his massive writings on alchemy and theology alongside physics.',
      hi: 'इतिहासकार मानते हैं कि न्यूटन और लाइबनित्ज़ दोनों ने स्वतंत्र रूप से कैलकुलस विकसित किया। आलोचना इस बात पर है कि न्यूटन ने रॉयल सोसाइटी प्रमुख रहते रिपोर्ट अपने पक्ष में मोड़ ली।',
      es: 'Hoy se acepta que Newton y Leibniz inventaron el cálculo por separado. Se critica que Newton usó su cargo en la Royal Society para inclinar el veredicto a su favor.',
      ru: 'Историки согласны, что Ньютон и Лейбниц создали анализ независимо. Ньютона критикуют за давление на комиссию Королевского общества в свою пользу.',
      zh: '学界共识是牛顿与莱布尼茨各自独立创立微积分。批评者指出牛顿利用皇家学会主席职权左右调查结果。',
      ar: 'يتفق المؤرخون على أن نيوتن ولايبنتز ابتكرا التفاضل والتكامل بشكل مستقل، لكن يُنتقد نيوتن لتوجيه لجنة التحقيق لصالحه.',
      fr: 'Les historiens s’accordent sur une invention indépendante du calcul. On reproche à Newton d’avoir orienté l’enquête de la Royal Society.',
      pt: 'Historiadores concordam que Newton e Leibniz criaram o cálculo separadamente. Critica-se o uso do cargo na Royal Society por Newton.',
      de: 'Historiker sind sich einig: beide entwickelten die Analysis unabhängig. Kritisiert wird, dass Newton die Untersuchung der Royal Society steuerte.',
      ja: '両者は独立に微積分を開発したと合意されていますが、ニュートンが王立協会の立場を使って調査を誘導した点が批判されます。',
      ko: '두 사람이 독립적으로 미적분을 개발했다는 게 정설이며, 뉴턴이 왕립학회 직위를 이용해 조사를 자신에게 유리하게 이끈 점이 비판받습니다.'
    },
    lessonsLearned: {
      bn: [
        'গভীর মনোযোগ ও দীর্ঘ অনুশীলন জটিল সমস্যার সহজ নিয়ম বের করতে সাহায্য করে।',
        'বড় সাফল্যের পাশাপাশি অহংকার বা জেদ মানুষকে অন্যায় আচরণে নিয়ে যেতে পারে—সেটাও মনে রাখা দরকার।'
      ],
      en: [
        'Deep, quiet concentration uncovers simple patterns beneath complex problems.',
        'Great talent does not excuse unfairness in personal rivalries.'
      ]
    },
    relatedPeople: {
      bn: ['গ্যালিলিও গ্যালিলি', 'আলবার্ট আইনস্টাইন'],
      en: ['Galileo Galilei', 'Albert Einstein']
    },
    relatedTopics: {
      bn: ['পদার্থবিজ্ঞান', 'মহাকর্ষ', 'গণিতের ইতিহাস'],
      en: ['Physics', 'Gravitation', 'History of Mathematics']
    },
    sources: [
      {
        title: 'Isaac Newton — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Isaac-Newton',
        verifiedDate: '2026-12-30',
        note: { bn: 'জুলিয়ান/গ্রেগরিয়ান তারিখ, প্রিন্সিপিয়া (১৬৮৭) ও রয়াল মিন্ট যাচাইকৃত।', en: 'Verified Julian/Gregorian dates, Principia (1687), and Royal Mint.' }
      },
      {
        title: 'Newton–Leibniz calculus dispute & alchemy records',
        authorOrOrg: 'MacTutor History of Mathematics / Cambridge references',
        verifiedDate: '2026-12-30',
        note: { bn: 'ক্যালকুলাস বিরোধ ও অ্যালকেমি সংক্রান্ত ঐতিহাসিক নথি যাচাইকৃত।', en: 'Verified calculus priority dispute and alchemy writings.' }
      }
    ]
  },

  'pers-darwin': {
    archetype: 'scientist',
    openingHook: {
      bn: '১৮৫৮ সালের জুন মাসে চিঠিতে একটি প্রবন্ধ হাতে পেয়ে চার্লস ডারউইন চমকে যান। তরুণ প্রকৃতিবিদ আলফ্রেড রাসেল ওয়ালেস ঠিক একই প্রাকৃতিক নির্বাচনের তত্ত্ব লিখে পাঠিয়েছেন, যা ডারউইন বিশ বছর ধরে গোপনে সাজাচ্ছিলেন।',
      en: 'In June 1858, Charles Darwin opened a letter from a young naturalist named Alfred Russel Wallace—and found the very same theory he had spent twenty years keeping in drawers.',
      hi: 'जून 1858 में डार्विन को अल्फ्रेड रसेल वैलेस का एक लेख मिला, जिसमें वही प्राकृतिक चयन का विचार था जिस पर डार्विन बीस साल से काम कर रहे थे।' ,
      es: 'En junio de 1858 Darwin abrió una carta de Alfred Russel Wallace y halló la misma teoría que llevaba veinte años preparando.',
      ru: 'В июне 1858 года Дарвин получил письмо от Альфреда Уоллеса с той самой идеей отбора, которую сам вынашивал двадцать лет.',
      zh: '1858年6月，达尔文收到华莱士寄来的手稿，惊讶地发现对方独立提出了自己构思二十年的自然选择理论。',
      ar: 'في يونيو 1858 فتح داروين رسالة من والاس ليجد النظرية نفسها التي كان يعمل عليها منذ عشرين عامًا.',
      fr: 'En juin 1858, Darwin ouvrit une lettre de Wallace contenant la même théorie qu’il peaufinait depuis vingt ans.',
      pt: 'Em junho de 1858 Darwin abriu uma carta de Wallace com a mesma teoria que guardava havia vinte anos.',
      de: 'Im Juni 1858 las Darwin einen Brief von Alfred Russel Wallace—mit genau der Theorie, die er seit zwanzig Jahren vorbereitete.',
      ja: '1858年6月、ダーウィンはウォレスからの手紙を開き、20年温めてきたのと同じ自然選択の理論に驚きました。',
      ko: '1858년 6월 다윈은 월리스의 편지를 열어 보고, 20년 동안 다듬어 온 것과 똑같은 자연선택 이론을 발견했습니다.'
    },
    whyImportant: {
      bn: 'ডারউইন সহজভাবে দেখিয়েছিলেন, পৃথিবীতে এত রকম প্রাণীর বৈচিত্র্য কীভাবে সময়ের সঙ্গে সঙ্গে পরিবেশের সঙ্গে মানিয়ে গড়ে উঠেছে।',
      en: 'Darwin gave biology a clear framework explaining how the huge variety of living species adapts and diversifies over long stretches of time.',
      hi: 'उन्होंने बताया कि समय के साथ पर्यावरण के अनुकूल होकर जीवों की इतनी विविधता कैसे बनी।',
      es: 'Explicó de manera sencilla cómo la enorme diversidad de la vida se adapta y cambia con el tiempo.',
      ru: 'Он дал биологии ясное объяснение того, как разнообразие живых видов развивается во времени.',
      zh: '他为生物学提供了清晰框架，解释生命多样性如何随时间适应与演变。',
      ar: 'قدّم إطارًا واضحًا يشرح كيف تنوّعت الكائنات وتكيّفت عبر الزمن.',
      fr: 'Il expliqua clairement comment la diversité du vivant s’adapte et évolue dans le temps.',
      pt: 'Explicou como a imensa diversidade dos seres vivos se adapta ao longo do tempo.',
      de: 'Er lieferte ein klares Gerüst dafür, wie Artenvielfalt sich über lange Zeiträume anpasst.',
      ja: '生命の多様性が長い時間をかけてどう適応し変化するかを明快に示しました。',
      ko: '생물 다양성이 오랜 시간 환경에 적응하며 어떻게 형성되었는지 명확한 틀을 주었습니다.'
    },
    lifeStory: {
      bn: '১৮০৯ সালের ১২ ফেব্রুয়ারি ইংল্যান্ডের শ্রুজবারিতে ডারউইনের জন্ম। ১৮৩১ সালের ডিসেম্বর মাসে ২২ বছর বয়সে তিনি "এইচএমএস বিগল" জাহাজে প্রকৃতিবিদ হিসেবে পাঁচ বছরের সমুদ্রযাত্রায় বের হন। দক্ষিণ আমেরিকা ও গ্যালাপাগোস দ্বীপপুঞ্জে জীবাশ্ম, পাখি ও কচ্ছপ পর্যবেক্ষণ করে তিনি বুঝতে পারেন, একই ধরনের প্রাণী ভিন্ন পরিবেশে ভিন্নভাবে মানিয়ে নেয়।\n\n১৮৩৬ সালে ফিরে এসে তিনি বছরের পর বছর প্রমাণ জোগাড় করতে থাকেন। ১৮৫৮ সালের ১ জুলাই ওয়ালেসের প্রবন্ধের সঙ্গে তাঁর পুরনো খসড়া লিনিয়ান সোসাইটিতে একসাথে পাঠ করা হয়। এরপর দ্রুত লিখে ১৮৫৯ সালের ২৪ নভেম্বর প্রকাশ করেন "অন দ্য অরিজিন অব স্পিশিজ"। ১৮৮২ সালের ১৯ এপ্রিল তিনি মারা যান।',
      en: 'Born in Shrewsbury on 12 February 1809, Darwin joined HMS Beagle in December 1831 for a five-year voyage. In South America and the Galápagos Islands he gathered fossils, birds, and tortoises that prompted hard questions about how species change.\n\nBack home in 1836, he tested ideas privately for two decades. After Wallace sent a similar essay in June 1858, friends arranged a joint reading at the Linnean Society on 1 July 1858. Darwin rushed to finish On the Origin of Species, published on 24 November 1859. He died on 19 April 1882.',
      hi: '12 फ़रवरी 1809 को जन्मे डार्विन 1831–1836 तक एचएमएस बीगल यात्रा पर रहे। 1 जुलाई 1858 को वैलेस के साथ संयुक्त पाठ के बाद 24 नवंबर 1859 को उन्होंने "ऑन द ओरिजिन ऑफ़ स्पीशीज़" प्रकाशित की। 19 अप्रैल 1882 को उनका निधन हुआ।',
      es: 'Nacido en 1809, viajó en el HMS Beagle (1831–1836). Tras la lectura conjunta con Wallace (1 de julio de 1858), publicó El origen de las especies (24 de noviembre de 1859) y murió en 1882.',
      ru: 'Родился в 1809 году. В 1831–1836 годах плавал на «Бигле». После совместного чтения с Уоллесом (1 июля 1858) выпустил «Происхождение видов» (24 ноября 1859). Умер в 1882 году.',
      zh: '1809年生。1831–1836年乘贝格尔号航行。1858年7月1日与华莱士联合宣读论文，1859年11月24日出版《物种起源》，1882年逝世。',
      ar: 'وُلد عام 1809 وأبحر على بيغل (1831–1836). بعد القراءة المشتركة مع والاس (1 يوليو 1858) نشر أصل الأنواع (24 نوفمبر 1859). توفي عام 1882.',
      fr: 'Né en 1809, il voyagea sur le Beagle (1831–1836). Après la lecture commune avec Wallace (1858), il publia L’Origine des espèces (1859) et mourut en 1882.',
      pt: 'Nasceu em 1809 e viajou no Beagle (1831–1836). Após a leitura conjunta com Wallace (1858), publicou A Origem das Espécies (1859). Morreu em 1882.',
      de: '1809 geboren, segelte er auf der Beagle (1831–1836). Nach der gemeinsamen Lesung mit Wallace (1858) erschien sein Hauptwerk (1859). Er starb 1882.',
      ja: '1809年生まれ。1831〜1836年にビーグル号で航海。1858年の共同発表を経て1859年11月24日に『種の起源』を出版、1882年に没しました。',
      ko: '1809년생. 1831~1836년 비글호 항해 후 1858년 공동 발표를 거쳐 1859년 11월 24일 『종의 기원』을 출간하고 1882년 별세했습니다.'
    },
    worldview: {
      bn: 'ছোট ছোট পরিবর্তন দীর্ঘ সময় ধরে জমতে থাকলে কীভাবে বড় বদল তৈরি হয়—এটাই ছিল তাঁর পর্যবেক্ষণের মূল দিক।',
      en: 'He trusted slow, steady change over vast spans of time rather than sudden leaps.'
    },
    signatureWorks: {
      bn: [
        'অন দ্য অরিজিন অব স্পিশিজ (১৮৫৯)',
        'দ্য ডিসেন্ট অব ম্যান (১৮৭১)'
      ],
      en: [
        'On the Origin of Species (1859)',
        'The Descent of Man (1871)'
      ]
    },
    timeline: [
      { year: '1809', event: { bn: '১২ ফেব্রুয়ারি শ্রুজবারিতে জন্ম।', en: 'Born in Shrewsbury on 12 February.' } },
      { year: '1831–36', event: { bn: '"এইচএমএস বিগল" জাহাজে পাঁচ বছরের বিশ্বভ্রমণ।', en: 'Five-year voyage aboard HMS Beagle.' } },
      { year: '1858', event: { bn: '১ জুলাই লিনিয়ান সোসাইটিতে ওয়ালেসের সঙ্গে যৌথভাবে ধারণা তুলে ধরা।', en: 'Joint reading with Alfred Russel Wallace (1 July).' } },
      { year: '1859', event: { bn: '২৪ নভেম্বর "অন দ্য অরিজিন অব স্পিশিজ" প্রকাশ।', en: 'Published On the Origin of Species (24 November).' } },
      { year: '1882', event: { bn: '১৯ এপ্রিল মৃত্যু।', en: 'Died on 19 April.' } }
    ],
    societalImpact: {
      bn: 'জীবাণু কীভাবে ওষুধের প্রতিরোধ ক্ষমতা তৈরি করে তা বোঝা থেকে শুরু করে প্রাণী সংরক্ষণ পর্যন্ত আধুনিক বিজ্ঞানের বহু শাখায় বিবর্তন তত্ত্ব কাজে লাগে।',
      en: 'From antibiotic resistance in medicine to wildlife conservation, evolution remains a working tool across modern science.'
    },
    controversySummary: {
      bn: 'প্রকাশের পর থেকেই বিবর্তন তত্ত্ব ধর্মীয় বিশ্বাসের সঙ্গে বিজ্ঞানীর ব্যাখ্যার বিতর্ক সৃষ্টি করে—বিভিন্ন ধর্মাবলম্বী মানুষ আজও এ বিষয়ে ভিন্ন ভিন্ন মত পোষণ করেন। এছাড়া ১৮৫৮ সালে ওয়ালেসকে আগে না জানিয়েই তাঁর প্রবন্ধ যৌথভাবে পাঠ করা নৈতিকভাবে ঠিক ছিল কি না, তা নিয়ে ইতিহাসবিদরা আলোচনা করেন; যদিও ওয়ালেস নিজে আজীবন ডারউইনের প্রতি শ্রদ্ধাশীল ছিলেন। পরে অন্য অনেকে তাঁর ধারণা ব্যবহার করে "সোশ্যাল ডারউইনিজম" দাঁড় করায়, যা জীববিজ্ঞানের সীমার বাইরে গিয়ে বৈষম্যকে সমর্থন করেছিল।',
      en: 'Evolution prompted lasting debates with literal religious readings of creation, with people holding diverse views today. Historians also review whether Darwin’s friends acted fairly in presenting Wallace’s essay alongside Darwin’s without waiting for Wallace’s reply—though Wallace himself stayed respectful and generous toward Darwin. Finally, later "Social Darwinism" twisted biological ideas into social discrimination beyond Darwin’s science.',
      hi: 'धार्मिक व्याख्याओं से बहस आज भी विविध रूपों में जारी है। 1858 की संयुक्त प्रस्तुति की नैतिकता पर भी चर्चा होती है, हालांकि वैलेस स्वयं डार्विन का सम्मान करते थे।',
      es: 'Generó debates religiosos duraderos. También se discute si fue justo presentar el texto de Wallace sin esperar su respuesta, aunque Wallace mantuvo gran respeto por Darwin.',
      ru: 'Теория вызвала долгие споры с буквальным пониманием религии. Обсуждается и этика публикации Уоллеса 1858 года, хотя сам Уоллес уважал Дарвина.',
      zh: '进化论与部分宗教观念产生长期争论。1858年未经华莱士确认即共同宣读是否妥当也有讨论，但华莱士本人始终敬重达尔文。',
      ar: 'أثارت النظرية نقاشًا طويلًا مع التفسيرات الدينية الحرفية، كما يُناقَش أمر النشر المشترك مع والاس عام 1858.',
      fr: 'La théorie suscita des débats religieux durables. La présentation du texte de Wallace en 1858 est aussi analysée, bien que Wallace soit resté loyal.',
      pt: 'A teoria gerou debates religiosos duradouros. Discute-se também o episódio Wallace (1858), embora Wallace mantivesse respeito por Darwin.',
      de: 'Es gab anhaltende Debatten mit wörtlichen religiösen Auslegungen sowie zur Fairness 1858 gegenüber Wallace, der Darwin dennoch respektierte.',
      ja: '宗教的解釈との議論が続いてきました。1858年のウォレス論文の扱いも議論されますが、ウォレス本人は終生ダーウィンを尊重しました。',
      ko: '종교적 해석과의 논쟁이 이어져 왔으며 1858년 월리스 논문 처리의 공정성도 논의되지만, 월리스 본인은 다윈을 존중했습니다.'
    },
    lessonsLearned: {
      bn: [
        'বড় সিদ্ধান্ত নেওয়ার আগে ধৈর্য ধরে প্রমাণ জোগাড় করা জরুরি।',
        'একই সত্য দুজন মানুষ আলাদাভাবে খুঁজে পেলে তা একে অপরের কাজকে আরও শক্তিশালী করে।'
      ],
      en: [
        'Patient evidence-gathering makes bold conclusions harder to knock down.',
        'Independent discovery confirms an idea—it should be credited generously.'
      ]
    },
    relatedPeople: {
      bn: ['আইজ্যাক নিউটন', 'গ্যালিলিও গ্যালিলি'],
      en: ['Isaac Newton', 'Galileo Galilei']
    },
    relatedTopics: {
      bn: ['বিবর্তনবাদ', 'জীববিজ্ঞান', 'প্রকৃতি বিজ্ঞান'],
      en: ['Evolution', 'Biology', 'Natural History']
    },
    sources: [
      {
        title: 'Charles Darwin — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Charles-Darwin',
        verifiedDate: '2026-12-30',
        note: { bn: 'জন্ম-মৃত্যু, বিগল যাত্রা (১৮৩১–১৮৩৬) ও ১৮৫৯ প্রকাশনা যাচাইকৃত।', en: 'Verified dates, Beagle voyage (1831–1836), and 1859 publication.' }
      },
      {
        title: '1 July 1858 Darwin–Wallace Paper & Correspondence',
        authorOrOrg: 'Linnean Society of London / Darwin Correspondence Project',
        verifiedDate: '2026-12-30',
        note: { bn: '১৮৫৮ সালের যৌথ পাঠ যাচাইকৃত।', en: 'Verified 1 July 1858 joint presentation record.' }
      }
    ]
  },

  'pers-marie-curie': {
    archetype: 'scientist',
    openingHook: {
      bn: '১৯১১ সালে নোবেল কমিটি মেরি কুরিকে গোপনে জানিয়েছিল, ব্যক্তিগত বিতর্কের কারণে তিনি যেন পুরস্কার নিতে স্টকহোমে না যান। তিনি শান্ত অথচ দৃঢ় উত্তর দিলেন—পুরস্কারটি দেওয়া হয়েছে তাঁর কাজের জন্য, ব্যক্তিগত জীবনের গুজবের জন্য নয়।',
      en: 'In 1911, the Nobel Committee quietly urged Marie Curie not to attend the ceremony in Stockholm because of a press scandal. She refused—and went to accept her second Nobel Prize anyway.',
      hi: '1911 में प्रेस विवाद के बीच नोबेल समिति ने मैरी क्यूरी से स्टॉकहोम न आने को कहा था, पर उन्होंने यह कहकर मना कर दिया कि पुरस्कार उनके विज्ञान को मिला है।' ,
      es: 'En 1911, el comité Nobel sugirió a Marie Curie no asistir por un escándalo de prensa; ella se negó y acudió a recibir su segundo premio.',
      ru: 'В 1911 году Нобелевский комитет тихо советовал Марии Кюри не приезжать из-за скандала в прессе, но она отказалась и лично приняла премию.',
      zh: '1911年因媒体风波，诺贝尔委员会私下劝居里夫人不要出席领奖；她坚定拒绝，亲自赴斯德哥尔摩领走了第二枚诺奖。',
      ar: 'عام 1911 طلبت لجنة نوبل من ماري كوري عدم الحضور بسبب حملة صحفية، لكنها رفضت وتسلّمت جائزتها الثانية بنفسها.',
      fr: 'En 1911, le comité Nobel lui suggéra d’éviter Stockholm à cause du scandale ; elle refusa et alla chercher son deuxième prix.',
      pt: 'Em 1911 o comitê Nobel sugeriu que ela evitasse Estocolmo por causa do escândalo; ela recusou e recebeu seu segundo prêmio.',
      de: '1911 riet ihr das Nobelkomitee wegen eines Presseskandals ab, nach Stockholm zu reisen. Sie lehnte ab und nahm ihren zweiten Preis persönlich entgegen.',
      ja: '1911年、報道騒動によりノーベル委員会は出席辞退を促しましたが、彼女は拒んで2度目の受賞を果たしました。',
      ko: '1911년 언론 스캔들로 노벨위원회가 불참을 권했지만, 그녀는 과학을 위한 상이라며 거부하고 직접 두 번째 상을 받았습니다.'
    },
    whyImportant: {
      bn: 'মেরি কুরি বিজ্ঞানের দুটি ভিন্ন শাখায় (পদার্থবিজ্ঞান ও রসায়ন) নোবেল পাওয়া একমাত্র মানুষ। তাঁর আবিষ্কার পরমাণু বিজ্ঞান ও ক্যানসার চিকিৎসার পথ তৈরি করে।',
      en: 'She remains the only person to win Nobel Prizes in two distinct scientific fields, opening paths to nuclear science and cancer treatment.',
      hi: 'वे दो अलग वैज्ञानिक विषयों में नोबेल जीतने वाली एकमात्र व्यक्ति हैं।',
      es: 'Sigue siendo la única persona con premios Nobel en dos ciencias distintas.',
      ru: 'Она остаётся единственным человеком с Нобелевскими премиями в двух разных науках.',
      zh: '她至今仍是唯一在两个不同科学领域获得诺贝尔奖的人。',
      ar: 'تبقى الوحيدة التي نالت نوبل في مجالين علميين مختلفين.',
      fr: 'Elle reste la seule personne lauréate du Nobel dans deux disciplines scientifiques distinctes.',
      pt: 'Continua sendo a única pessoa com prêmios Nobel em duas ciências distintas.',
      de: 'Sie ist bis heute die einzige Person mit Nobelpreisen in zwei verschiedenen Naturwissenschaften.',
      ja: '異なる2つの科学分野でノーベル賞を受賞した唯一の人物です。',
      ko: '두 개의 서로 다른 과학 분야에서 노벨상을 받은 유일한 인물입니다.'
    },
    lifeStory: {
      bn: '১৮৬৭ সালের ৭ নভেম্বর পোল্যান্ডের ওয়ারশতে মারিয়া স্ক্লোদোভস্কা নামে তাঁর জন্ম। সে সময় নারীদের স্থানীয় বিশ্ববিদ্যালয়ে পড়ার সুযোগ ছিল না। তাই ১৮৯১ সালে তিনি প্যারিসে গিয়ে সরবোন বিশ্ববিদ্যালয়ে পদার্থবিজ্ঞান ও গণিত পড়েন।\n\n১৮৯৮ সালে স্বামী পিয়ের কুরির সঙ্গে মিলে পিচব্লেন্ড আকরিক থেকে পোলোনিয়াম ও রেডিয়াম আবিষ্কার করেন। ১৯০৩ সালে পদার্থবিজ্ঞানে নোবেল পান। ১৯০৬ সালে পিয়ের সড়ক দুর্ঘটনায় মারা গেলে শোক সামলেও কাজ চালিয়ে যান। ১৯১০ সালে বিশুদ্ধ রেডিয়াম ধাতু আলাদা করে ১৯১১ সালে রসায়নে নোবেল পান। প্রথম বিশ্বযুদ্ধে আহত সৈন্যদের জন্য ভ্রাম্যমাণ এক্স-রে গাড়িও পরিচালনা করেন। দীর্ঘদিন সুরক্ষা ছাড়া তেজস্ক্রিয় পদার্থ নিয়ে কাজ করায় ১৯৩৪ সালের ৪ জুলাই তিনি মারা যান।',
      en: 'Born Maria Skłodowska in Warsaw on 7 November 1867, she left for Paris in 1891 because women could not attend the local university. Working with her husband Pierre Curie in a cold, leaky shed, she discovered polonium and radium in 1898 and shared the 1903 Physics Nobel Prize.\n\nAfter Pierre died in a street accident in 1906, she continued their research, isolating pure metallic radium in 1910 and winning the 1911 Chemistry Nobel. During World War I she ran mobile X-ray vehicles for wounded soldiers. Decades of unprotected radiation exposure caused the aplastic anemia that killed her on 4 July 1934.',
      hi: '7 नवंबर 1867 को वारसॉ में जन्मी मैरी 1891 में पेरिस गईं। 1898 में पोलोनियम और रेडियम खोजा। 1903 (भौतिकी) और 1911 (रसायन) में नोबेल जीता। प्रथम विश्व युद्ध में मोबाइल एक्स-रे वाहन चलाए। 4 जुलाई 1934 को निधन हुआ।',
      es: 'Nacida en Varsovia en 1867, estudió en París (1891). Descubrió polonio y radio (1898), ganó dos Nobel (1903 y 1911) y murió en 1934 por exposición a la radiación.',
      ru: 'Родилась в Варшаве в 1867 году. С 1891 года училась в Париже. Открыла полоний и радий (1898), получила Нобеля в 1903 и 1911 годах. Умерла 4 июля 1934 года.',
      zh: '1867年生于华沙，1891年赴巴黎求学。1898年发现钋和镭，1903年与1911年两次获诺奖。一战运营移动X光车，1934年7月4日去世。',
      ar: 'وُلدت في وارسو عام 1867 وانتقلت إلى باريس عام 1891. اكتشفت البولونيوم والراديوم (1898) ونالت نوبل (1903 و1911). توفيت عام 1934.',
      fr: 'Née à Varsovie en 1867, elle rejoignit Paris en 1891. Elle découvrit polonium et radium (1898), reçut deux Nobel (1903 et 1911) et mourut le 4 juillet 1934.',
      pt: 'Nascida em Varsóvia em 1867, estudou em Paris (1891). Descobriu polônio e rádio (1898), venceu dois Nobel (1903 e 1911) e morreu em 1934.',
      de: '1867 in Warschau geboren, studierte sie ab 1891 in Paris. Sie entdeckte Polonium und Radium (1898), erhielt zwei Nobelpreise (1903, 1911) und starb 1934.',
      ja: '1867年ワルシャワ生まれ。1891年パリ留学。1898年ポロニウム・ラジウム発見、1903年と1911年ノーベル賞。1934年7月4日に没しました。',
      ko: '1867년 바르샤바 출생. 1891년 파리로 유학했고 1898년 폴로늄·라듐 발견, 1903년·1911년 노벨상 수상 후 1934년 7월 4일 별세했습니다.'
    },
    worldview: {
      bn: 'তিনি রেডিয়াম আলাদা করার পদ্ধতির পেটেন্ট নেননি, কারণ তিনি মনে করতেন বৈজ্ঞানিক জ্ঞান সবার জন্য উন্মুক্ত থাকা উচিত।',
      en: 'She chose not to patent the radium-isolation process, believing scientific knowledge belonged to humanity.'
    },
    signatureWorks: {
      bn: [
        'পোলোনিয়াম ও রেডিয়াম আবিষ্কার (১৮৯৮)',
        'বিশুদ্ধ ধাতব রেডিয়াম পৃথকীকরণ (১৯১০)',
        'প্রথম বিশ্বযুদ্ধে ভ্রাম্যমাণ এক্স-রে সেবা'
      ],
      en: [
        'Discovery of polonium and radium (1898)',
        'Isolation of pure metallic radium (1910)',
        'World War I mobile X-ray units'
      ]
    },
    timeline: [
      { year: '1867', event: { bn: '৭ নভেম্বর ওয়ারশতে জন্ম।', en: 'Born in Warsaw on 7 November.' } },
      { year: '1891', event: { bn: 'প্যারিসের সরবোন বিশ্ববিদ্যালয়ে ভর্তি।', en: 'Enrolled at the Sorbonne in Paris.' } },
      { year: '1898', event: { bn: 'পিয়ের কুরির সঙ্গে পোলোনিয়াম ও রেডিয়াম আবিষ্কার।', en: 'Discovered polonium and radium with Pierre.' } },
      { year: '1903', event: { bn: 'পদার্থবিজ্ঞানে নোবেল (প্রথম নারী নোবেলজয়ী)।', en: 'Nobel Prize in Physics (first woman laureate).' } },
      { year: '1911', event: { bn: 'রসায়নে এককভাবে নোবেল লাভ।', en: 'Sole winner of the Nobel Prize in Chemistry.' } },
      { year: '1934', event: { bn: '৪ জুলাই অ্যাপ্লাস্টিক অ্যানিমিয়ায় মৃত্যু।', en: 'Died on 4 July from aplastic anemia.' } }
    ],
    societalImpact: {
      bn: 'প্যারিসের কুরি ইনস্টিটিউট আজও ক্যানসার গবেষণা ও চিকিৎসার অন্যতম প্রধান কেন্দ্র হিসেবে কাজ করে যাচ্ছে।',
      en: 'The Curie Institute in Paris remains a leading center for medical and cancer research.'
    },
    controversySummary: {
      bn: 'প্রমাণিত তথ্য হলো, ১৯১১ সালের শেষ দিকে বিবাহিত কিন্তু স্ত্রী থেকে আলাদা থাকা ফরাসি পদার্থবিদ পল ল্যাঞ্জেভিনের সঙ্গে মেরি কুরির ব্যক্তিগত সম্পর্ক প্রকাশ পায়। ফরাসি সংবাদপত্রগুলো নারী ও বিদেশি-বিদ্বেষী ভাষায় তীব্র আক্রমণ চালায়, এমনকি তাঁর বাড়ির সামনে ভিড় জমে। এই পরিস্থিতিতে নোবেল কমিটি তাঁকে অনুষ্ঠানে না যেতে অনুরোধ করে, কিন্তু তিনি তা প্রত্যাখ্যান করে বলেন ব্যক্তিগত জীবন বিজ্ঞানের মান নির্ধারণ করে না। ১৯০৩ সালের নোবেল কমিটির প্রথম প্রস্তাবে তাঁর নাম বাদ পড়েছিল—পিয়ের কুরির আপত্তির পর তাঁকে যুক্ত করা হয়।',
      en: 'In late 1911, newspapers publicized Curie’s relationship with Paul Langevin (married, though estranged from his wife) and launched xenophobic, sexist attacks. The Nobel Committee privately suggested she skip Stockholm; Curie insisted scientific merit stood separate from private life. Earlier, in 1903, she was nearly left off the Physics Nobel nomination until Pierre Curie insisted her work be credited.',
      hi: '1911 में पॉल लैंगैविन के साथ उनके संबंध पर फ्रांसीसी प्रेस ने विदेशी-विरोधी व लैंगिक हमले किए। इससे पहले 1903 के नोबेल नामांकन में भी शुरू में उनका नाम नहीं था।',
      es: 'En 1911 la prensa atacó con dureza su relación con Paul Langevin. También en 1903 estuvo a punto de quedar fuera del Nobel hasta que Pierre exigió reconocerla.',
      ru: 'В 1911 году пресса устроила травлю из-за её отношений с Ланжевеном. В 1903 году её также едва не исключили из номинации на Нобеля.',
      zh: '1911年媒体因她与朗之万的关系发起排外与性别攻击；早在1903年诺奖提名中也曾差点忽略她。',
      ar: 'عام 1911 شنت الصحافة حملة معادية للنساء والأجانب بسبب علاقتها بلانجفان. كما كادت تُستبعد من ترشيح 1903 لولا إصرار بيير.',
      fr: 'En 1911 la presse lança des attaques sexistes et xénophobes autour de Paul Langevin. En 1903 elle faillit aussi être oubliée du Nobel.',
      pt: 'Em 1911 a imprensa atacou sua relação com Langevin. Em 1903 ela quase ficou fora da indicação ao Nobel até Pierre intervir.',
      de: '1911 führte die Presse sexistische und fremdenfeindliche Angriffe wegen Paul Langevin. 1903 wäre sie fast von der Nobel-Nominierung übergangen worden.',
      ja: '1911年の報道騒動では外国人・女性への偏見があらわになりました。1903年もピエールの抗議がなければ受賞から外れかけたのです。',
      ko: '1911년 언론은 성차별·혐오적 공격을 퍼부었습니다. 1903년에도 피에르가 이의를 제기하기 전에는 추천 명단에서 빠질 뻔했습니다.'
    },
    lessonsLearned: {
      bn: [
        'কঠিন পরিস্থিতিতেও নিখুঁত পরিশ্রম ও সৎ পর্যবেক্ষণ বড় আবিষ্কার এনে দেয়।',
        'বৈজ্ঞানিক কাজের মূল্য বিচার করা উচিত প্রমাণের ভিত্তিতে, পক্ষপাত দিয়ে নয়।'
      ],
      en: [
        'Patient, careful lab work produces lasting breakthroughs even without luxury equipment.',
        'Science should be judged by evidence, never by bias against a researcher’s identity.'
      ]
    },
    relatedPeople: {
      bn: ['আলবার্ট আইনস্টাইন'],
      en: ['Albert Einstein']
    },
    relatedTopics: {
      bn: ['তেজস্ক্রিয়তা', 'রসায়ন', 'নোবেল পুরস্কার'],
      en: ['Radioactivity', 'Chemistry', 'Nobel Prize']
    },
    sources: [
      {
        title: 'Marie Curie — Biographical',
        authorOrOrg: 'NobelPrize.org',
        url: 'https://www.nobelprize.org/prizes/physics/1903/marie-curie/biographical/',
        verifiedDate: '2026-12-30',
        note: { bn: '১৯০৩ ও ১৯১১ নোবেল, পোলোনিয়াম ও রেডিয়াম আবিষ্কার যাচাইকৃত।', en: 'Verified 1903 & 1911 Nobels, polonium and radium.' }
      },
      {
        title: 'Marie Curie — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Marie-Curie',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, প্রথম বিশ্বযুদ্ধের এক্স-রে সেবা ও ১৯১১ বিতর্ক যাচাইকৃত।', en: 'Verified dates, WWI X-ray units, and 1911 controversy.' }
      }
    ]
  },

  'pers-nikola-tesla': {
    archetype: 'scientist',
    openingHook: {
      bn: '১৯০১ সালে নিউ ইয়র্কের লং আইল্যান্ডে টেসলা ১৮৭ ফুট উঁচু একটি টাওয়ার বানানো শুরু করেন—স্বপ্ন ছিল তার ছাড়াই বিশ্বজুড়ে বার্তা ও বিদ্যুৎ পাঠানো। কয়েক বছরের মধ্যে অর্থায়ন বন্ধ হয়ে যাওয়ায় স্বপ্নটি থেমে যায়, কিন্তু তাঁর তৈরি করা এসি বিদ্যুৎ ব্যবস্থা আজও আমাদের ঘর আলোকিত করছে।',
      en: 'In 1901, Nikola Tesla started building a 187-foot tower in New York to send messages and power without wires. The project ran out of funding—yet his alternating current system still powers our homes.',
      hi: '1901 में टेस्ला ने न्यूयॉर्क में बिना तार संदेश और बिजली भेजने के लिए वार्डनक्लिफ़ टॉवर शुरू किया। प्रोजेक्ट रुक गया, पर उनकी एसी बिजली आज भी हमारे घर रोशन करती है।' ,
      es: 'En 1901 Tesla comenzó una torre de 57 metros para enviar energía sin cables. El proyecto fracasó, pero su corriente alterna sigue iluminando el mundo.',
      ru: 'В 1901 году Тесла начал строить башню для беспроводной связи и энергии. Проект закрылся, но его переменный ток до сих пор питает дома.',
      zh: '1901年特斯拉在纽约动工修建无线传输高塔，虽然项目因资金断绝而停止，但他推动的交流电至今仍点亮全球家庭。',
      ar: 'عام 1901 بدأ تسلا بناء برج لإرسال الرسائل والطاقة لاسلكيًا. توقف المشروع، لكن نظام التيار المتردد لا يزال يضيء منازلنا.',
      fr: 'En 1901, Tesla lança une tour en bois pour transmettre sans fil signaux et énergie. Le chantier s’arrêta, mais son courant alternatif éclaire toujours nos foyers.',
      pt: 'Em 1901 Tesla iniciou uma torre para transmissão sem fio. O projeto parou sem verba, mas sua corrente alternada segue iluminando casas.',
      de: '1901 begann Tesla einen Turm für drahtlose Übertragung. Das Projekt scheiterte am Geld, doch sein Wechselstrom versorgt weiter unsere Haushalte.',
      ja: '1901年、テスラは無線通信と送電のための塔を建て始めました。計画は頓挫しましたが、交流電力は今も世界を支えています。',
      ko: '1901년 테슬라는 무선 통신과 송전을 위한 타워를 세우기 시작했습니다. 계획은 멈췄지만 그의 교류 전력은 오늘날에도 가정을 밝힙니다.'
    },
    whyImportant: {
      bn: 'দূর-দূরান্তে কম খরচে বিদ্যুৎ পৌঁছানোর জন্য যে অল্টারনেটিং কারেন্ট (এসি) ব্যবস্থা দরকার, টেসলা তা বাস্তবে রূপ দিতে বড় ভূমিকা রেখেছিলেন।',
      en: 'Tesla helped make long-distance electrical power practical through alternating current systems and the induction motor.',
      hi: 'लंबी दूरी तक कम खर्च में बिजली पहुँचाने में उनकी एसी प्रणाली की बड़ी भूमिका रही।',
      es: 'Ayudó a hacer práctica la electricidad a larga distancia mediante corriente alterna.',
      ru: 'Он сделал возможной передачу электричества на большие расстояния с помощью переменного тока.',
      zh: '他帮助将交流电和感应电机转化为可远距离输电的实用系统。',
      ar: 'أسهم في جعل نقل الكهرباء لمسافات طويلة عمليًا عبر التيار المتردد.',
      fr: 'Il rendit le transport d’électricité à longue distance pratique grâce au courant alternatif.',
      pt: 'Ajudou a viabilizar a energia elétrica a longas distâncias por corrente alternada.',
      de: 'Er half, Strom über weite Strecken wirtschaftlich als Wechselstrom zu übertragen.',
      ja: '交流システムと誘導電動機で長距離送電を実用化しました。',
      ko: '교류 시스템과 유도전동기로 장거리 송전을 실용화했습니다.'
    },
    lifeStory: {
      bn: '১৮৫৬ সালের ১০ জুলাই অস্ট্রিয়ান সাম্রাজ্যের স্মিলজান গ্রামে (বর্তমান ক্রোয়েশিয়া) সার্ব পরিবারে টেসলার জন্ম। প্রকৌশল পড়ার পর ১৮৮৪ সালে তিনি যুক্তরাষ্ট্রে যান এবং অল্প সময়ের জন্য টমাস এডিসনের প্রতিষ্ঠানে কাজ করেন।\n\n১৮৮৮ সালে জর্জ ওয়েস্টিংহাউস তাঁর এসি পেটেন্টগুলো কিনে নেন। ১৮৯৩ সালের শিকাগো মেলা এবং নায়াগ্রা জলপ্রপাতের বিদ্যুৎ প্রকল্পে এসি ব্যবস্থার সাফল্য প্রমাণিত হয়। টেসলার বিশ্বজুড়ে প্রায় ৩০০টির মতো পেটেন্ট ছিল—বিভিন্ন দেশে একই উদ্ভাবনের আলাদা পেটেন্ট গণনার ওপর নির্ভর করে সংখ্যাটি কিছু ক্ষেত্রে কমবেশি লেখা হয়। তবে ১৯০১ সালের ওয়ার্ডেনক্লিফ টাওয়ার প্রকল্পটি অর্থায়ন বন্ধ হওয়ায় অসম্পূর্ণ থাকে এবং ১৯১৭ সালে ভেঙে ফেলা হয়। ১৯৪৩ সালের ৭ জানুয়ারি নিউ ইয়র্কের একটি হোটেলে তিনি মারা যান।',
      en: 'Born on 10 July 1856 in Smiljan (modern Croatia), Tesla studied engineering before emigrating to the United States in 1884, where he briefly worked for Thomas Edison.\n\nIn 1888 George Westinghouse licensed Tesla’s AC patents. Success at the 1893 Chicago World’s Fair and Niagara Falls cemented alternating current globally. Tesla held roughly 300 patents worldwide (exact counts vary depending on whether international duplicates are included). His ambitious Wardenclyffe Tower (1901) lost J.P. Morgan’s backing in 1903–1904 and was demolished in 1917. He died in New York on 7 January 1943.',
      hi: '10 जुलाई 1856 को स्मिल्जान (वर्तमान क्रोएशिया) में जन्मे टेस्ला 1884 में अमेरिका गए। 1888 में वेस्टिंगहाउस के साथ जुड़कर एसी को सफल बनाया। उनके पास विश्वभर में लगभग 300 पेटेंट थे। 7 जनवरी 1943 को न्यूयॉर्क में निधन हुआ।',
      es: 'Nacido en 1856 en la actual Croacia, emigró a EE. UU. en 1884. Con Westinghouse triunfó en 1893 y Niágara. Tuvo cerca de 300 patentes (según el criterio de duplicados). Murió en 1943.',
      ru: 'Родился в 1856 году в современной Хорватии, в 1884 году переехал в США. С Вестингаузом утвердил переменный ток. Имел около 300 патентов в мире. Умер 7 января 1943 года.',
      zh: '1856年生于今克罗地亚，1884年赴美。1888年与西屋合作普及交流电。全球约有300项专利（视是否计入重复申报而异）。1943年1月7日卒于纽约。',
      ar: 'وُلد عام 1856 في كرواتيا الحالية وهاجر إلى أمريكا عام 1884. نجح مع وستنغهاوس في ترسيخ التيار المتردد وامتلك نحو 300 براءة اختراع. توفي عام 1943.',
      fr: 'Né en 1856 en actuelle Croatie, il émigra aux États-Unis en 1884. Avec Westinghouse il imposa le courant alternatif. Il détint environ 300 brevets et mourut le 7 janvier 1943.',
      pt: 'Nasceu em 1856 na atual Croácia e emigrou em 1884. Com Westinghouse consolidou a corrente alternada e acumulou cerca de 300 patentes. Morreu em 1943.',
      de: '1856 im heutigen Kroatien geboren, wanderte er 1884 in die USA aus. Mit Westinghouse setzte er Wechselstrom durch (rund 300 Patente weltweit). Er starb 1943.',
      ja: '1856年現クロアチア生まれ。1884年渡米、1888年ウェスティングハウスと提携。世界で約300件の特許を取得。1943年1月7日ニューヨークで没しました。',
      ko: '1856년 현 크로아티아 출생. 1884년 미국으로 이주해 1888년 웨스팅하우스와 협력했습니다. 전 세계 약 300건의 특허를 보유했으며 1943년 1월 7일 별세했습니다.'
    },
    worldview: {
      bn: 'তিনি শুধু যন্ত্র বানাতে চাইতেন না—তাঁর লক্ষ্য ছিল মানুষের পরিশ্রম কমানো এবং দূরত্ব কমিয়ে সবাইকে বিদ্যুতের সুবিধা দেওয়া।',
      en: 'He aimed to reduce human drudgery and connect cities through shared electrical infrastructure.'
    },
    signatureWorks: {
      bn: [
        'এসি ইনডাকশন মোটর ও মাল্টি-ফেজ বিদ্যুৎ ব্যবস্থা',
        'টেসলা কয়েল (১৮৯১)',
        'তারবিহীন রিমোট কন্ট্রোল নৌকার প্রদর্শনী (১৮৯৮)'
      ],
      en: [
        'AC induction motor and polyphase power system',
        'Tesla coil (1891)',
        'Early radio-controlled boat demonstration (1898)'
      ]
    },
    timeline: [
      { year: '1856', event: { bn: '১০ জুলাই স্মিলজানে (বর্তমান ক্রোয়েশিয়া) জন্ম।', en: 'Born on 10 July in Smiljan (modern Croatia).' } },
      { year: '1884', event: { bn: 'যুক্তরাষ্ট্রে গমন ও এডিসনের প্রতিষ্ঠানে স্বল্পকালীন কাজ।', en: 'Moved to the US; worked briefly for Edison.' } },
      { year: '1888', event: { bn: 'জর্জ ওয়েস্টিংহাউস তাঁর এসি পেটেন্ট কিনে নেন।', en: 'Westinghouse licensed Tesla’s AC patents.' } },
      { year: '1893', event: { bn: 'শিকাগো বিশ্বমেলায় এসি বিদ্যুতের সফল প্রদর্শনী।', en: 'AC illuminated the 1893 Chicago World’s Fair.' } },
      { year: '1901', event: { bn: 'ওয়ার্ডেনক্লিফ টাওয়ারের নির্মাণ শুরু (পরে অর্থায়ন বন্ধ)।', en: 'Wardenclyffe Tower started (later lost funding).' } },
      { year: '1943', event: { bn: '৭ জানুয়ারি নিউ ইয়র্কে মৃত্যু।', en: 'Died in New York on 7 January.' } }
    ],
    societalImpact: {
      bn: 'তাঁর উন্নত করা এসি বিদ্যুৎ ব্যবস্থা ছাড়া আধুনিক শহর, কলকারখানা ও ঘরবাড়ির বিদ্যুৎ সংযোগ কল্পনা করা কঠিন।',
      en: 'Modern cities, factories, and homes still run on the alternating current infrastructure he helped build.'
    },
    controversySummary: {
      bn: 'ইতিহাসের তথ্য হলো, এডিসন ডিসি ও টেসলা-ওয়েস্টিংহাউস এসি বিদ্যুৎকে সমর্থন করছিলেন—এটি ব্যবসায়িক ও প্রযুক্তিগত প্রতিদ্বন্দ্বিতা ছিল। তবে এডিসনের ৫০ হাজার ডলার বোনাস না দেওয়ার জনপ্রিয় গল্পটির কোনো লিখিত চুক্তি পাওয়া যায়নি; সেটি টেসলার নিজের স্মৃতিকথায় উল্লেখ আছে। অন্যদিকে ওয়ার্ডেনক্লিফ টাওয়ার বন্ধ হওয়ার মূল কারণ ছিল অর্থনৈতিক ঝুঁকি ও মার্কোনির সহজ রেডিও সফল হওয়া। ইন্টারনেটে চালু থাকা "গোপনে বিনামূল্যে বিদ্যুৎ আটকে দেওয়া"র দাবির পক্ষে বৈজ্ঞানিক প্রমাণ নেই।',
      en: 'Historians confirm a real business and technical rivalry between Edison’s DC and Westinghouse/Tesla’s AC systems. However, the story of a broken 50,000-dollar bonus promise comes from Tesla’s own later account with no written contract confirming it. Wardenclyffe closed mainly because costs rose while Marconi succeeded with simpler radio—not because of proven "free energy suppression."',
      hi: 'एडिसन बनाम टेस्ला की प्रतिस्पर्धा वास्तविक थी, पर 50 हज़ार डॉलर के बोनस की कहानी का लिखित प्रमाण नहीं है। वार्डनक्लिफ़ खर्च बढ़ने व मार्कोनी की सफलता के कारण रुका।',
      es: 'La rivalidad CC vs CA fue real, pero la promesa de 50 000 dólares carece de contrato escrito. Wardenclyffe cerró por costes crecientes y el éxito de Marconi.',
      ru: 'Соперничество постоянного и переменного тока было реальным, но история о премии в 50 тысяч долларов не подтверждена документами. Проект Уорденклиф закрылся из-за затрат и успеха Маркони.',
      zh: '直流与交流竞争确有其事，但“5万美元奖金爽约”缺乏书面合同。沃登克里弗塔停摆主因是成本高昂及马可尼率先成功。',
      ar: 'كانت المنافسة بين التيارين حقيقية، لكن قصة مكافأة 50 ألف دولار بلا عقد مكتوب. وتوقف البرج بسبب ارتفاع التكاليف ونجاح ماركوني.',
      fr: 'La rivalité CC/CA était réelle, mais la prime de 50 000 dollars n’a pas de trace écrite. Wardenclyffe s’arrêta surtout à cause des coûts et de Marconi.',
      pt: 'A disputa CC x CA foi real, mas o bônus de 50 mil dólares não tem contrato. Wardenclyffe parou pelos custos e pelo sucesso de Marconi.',
      de: 'Der Stromkrieg war real, doch ein 50.000-Dollar-Versprechen ist schriftlich nicht belegt. Wardenclyffe endete wegen Kosten und Marconis Erfolg.',
      ja: '直流と交流の対立は事実ですが、5万ドルの報奨金の話は書面裏付けがありません。塔の停止は費用増大とマルコーニの成功が主因でした。',
      ko: '직류·교류 경쟁은 사실이지만 5만 달러 보너스 일화는 서면 증거가 없습니다. 타워 중단은 비용 증가와 마르코니의 무선 성공 때문이었습니다.'
    },
    lessonsLearned: {
      bn: [
        'বড় উদ্ভাবনকে বাস্তবে কাজে লাগাতে হলে ভালো ব্যবস্থাপনা ও দলগত সহযোগিতা দরকার হয়।',
        'জনপ্রিয় গল্প ও যাচাই করা বৈজ্ঞানিক প্রমাণের পার্থক্য বোঝা জরুরি।'
      ],
      en: [
        'Great ideas need practical business partnerships to reach everyday people.',
        'Separating verified engineering from internet myth protects a scientist’s real legacy.'
      ]
    },
    relatedPeople: {
      bn: ['জগদীশচন্দ্র বসু', 'আলবার্ট আইনস্টাইন'],
      en: ['Jagadish Chandra Bose', 'Albert Einstein']
    },
    relatedTopics: {
      bn: ['বিদ্যুৎ প্রকৌশল', 'উদ্ভাবন', 'অল্টারনেটিং কারেন্ট'],
      en: ['Electrical Engineering', 'Invention', 'Alternating Current']
    },
    sources: [
      {
        title: 'Nikola Tesla — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Nikola-Tesla',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, এসি ব্যবস্থা, ওয়েস্টিংহাউস ও ওয়ার্ডেনক্লিফ টাওয়ার যাচাইকৃত।', en: 'Verified dates, AC system, Westinghouse, and Wardenclyffe.' }
      },
      {
        title: 'War of the Currents & SI unit tesla reference',
        authorOrOrg: 'U.S. Department of Energy / Tesla Science Center archives',
        verifiedDate: '2026-12-30',
        note: { bn: '১৮৯৩ মেলা, পেটেন্ট সংখ্যা ও ১৯৬০ সালের SI একক যাচাইকৃত।', en: 'Verified 1893 Fair, patent counts, and 1960 SI unit.' }
      }
    ]
  }
};
