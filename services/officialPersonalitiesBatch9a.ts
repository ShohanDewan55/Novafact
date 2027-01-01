/**
 * Official Personalities — Batch 9A (5 Major Historical Rulers)
 * - Hammurabi (হাম্মুরাবি)
 * - Cyrus the Great (সাইরাস দ্য গ্রেট)
 * - Qin Shi Huang (চিন শি হুয়াং)
 * - Augustus (অগাস্টাস)
 * - Umar ibn al-Khattab (RA) (উমর ইবনুল খাত্তাব (রা.))
 *
 * Follows PERSONALITY_STYLE_GUIDE.md:
 * - Full 12-language parity across card and deep profile layers (including timeline)
 * - Simple, short sentences, neutral tone, zero hype words
 * - Balanced achievements and honest criticisms / historical debates
 * - At least 3 timeline milestones and 2 clickable verified https:// source URLs each
 */

import type { MultilingualPersonality } from './multilingualOfficialData';
import type { PersonalityDeepProfile } from '../types';

export const BATCH_9A_IDS = [
  'pers-hammurabi',
  'pers-cyrus',
  'pers-qin-shi-huang',
  'pers-augustus',
  'pers-umar'
] as const;

const VDATE = '2026-12-31';

export const BATCH_9A_MULTILINGUAL_PERSONALITIES: Record<string, MultilingualPersonality> = {
  'pers-hammurabi': {
    id: 'pers-hammurabi',
    title: {
      bn: 'হাম্মুরাবি',
      en: 'Hammurabi',
      hi: 'हम्मुराबी',
      es: 'Hammurabi',
      ru: 'Хаммурапи',
      zh: '汉谟拉比',
      ar: 'حمورابي',
      fr: 'Hammourabi',
      pt: 'Hamurabi',
      de: 'Hammurapi',
      ja: 'ハンムラビ',
      ko: '함무라비'
    },
    subtitle: {
      bn: 'প্রাচীন ব্যাবিলনের রাজা ও বিশ্বের অন্যতম প্রাচীন লিখিত আইন-সংহিতার প্রণেতা',
      en: 'King of Babylon known for one of the earliest surviving written law codes',
      hi: 'बेबीलोन के राजा और प्राचीनतम लिखित कानून-संहिताओं में से एक के निर्माता',
      es: 'Rey de Babilonia famoso por uno de los primeros códigos de leyes escritos',
      ru: 'Царь Вавилона, создавший один из древнейших писаных сводов законов',
      zh: '巴比伦国王，以现存最古老的成文法典之一闻名',
      ar: 'ملك بابل صاحب إحدى أقدم الشرائع المكتوبة الباقية',
      fr: 'Roi de Babylone connu pour l’un des plus anciens codes de lois écrits',
      pt: 'Rei da Babilônia conhecido por um dos primeiros códigos de leis escritos',
      de: 'König von Babylon, bekannt für eines der ältesten erhaltenen Gesetzbücher',
      ja: '現存最古級の成文法典を残したバビロン王',
      ko: '현존하는 가장 오래된 성문 법전 중 하나를 남긴 바빌론의 왕'
    },
    biodata: {
      lifespan: {
        bn: 'আনু. খ্রি.পূ. ১৮১০ – ১৭৫০',
        en: 'c. 1810 – 1750 BCE',
        hi: 'लगभग 1810 – 1750 ई.पू.',
        es: 'c. 1810 – 1750 a. C.',
        ru: 'ок. 1810 – 1750 до н. э.',
        zh: '约公元前1810年 – 前1750年',
        ar: 'نحو 1810 – 1750 ق.م',
        fr: 'v. 1810 – 1750 av. J.-C.',
        pt: 'c. 1810 – 1750 a.C.',
        de: 'ca. 1810 – 1750 v. Chr.',
        ja: '前1810年頃 – 前1750年頃',
        ko: '기원전 1810년경 – 1750년경'
      },
      profession: {
        bn: 'রাজা ও আইনপ্রণেতা',
        en: 'King and Lawgiver',
        hi: 'राजा और कानून निर्माता',
        es: 'Rey y legislador',
        ru: 'Царь и законодатель',
        zh: '国王与立法者',
        ar: 'ملك ومشرّع',
        fr: 'Roi et législateur',
        pt: 'Rei e legislador',
        de: 'König und Gesetzgeber',
        ja: '王・立法者',
        ko: '왕이자 입법가'
      },
      nationality: {
        bn: 'ব্যাবিলন (বর্তমান ইরাক)',
        en: 'Babylonia (modern Iraq)',
        hi: 'बेबीलोनिया (आधुनिक इराक)',
        es: 'Babilonia (actual Irak)',
        ru: 'Вавилония (современный Ирак)',
        zh: '巴比伦（今伊拉克）',
        ar: 'بابل (العراق الحديث)',
        fr: 'Babylonie (Irak actuel)',
        pt: 'Babilônia (atual Iraque)',
        de: 'Babylonien (heutiger Irak)',
        ja: 'バビロニア（現イラク）',
        ko: '바빌로니아(현 이라크)'
      },
      keyContribution: {
        bn: 'প্রাচীন ব্যাবিলনকে ঐক্যবদ্ধ করা ও হাম্মুরাবির আইন-সংহিতা (প্রায় ২৮২টি নিয়ম) পাথরে খোদাই করা।',
        en: 'Unified Mesopotamia under Babylon and engraved about 282 laws onto public stone steles.',
        hi: 'मेसोपोटामिया को बेबीलोन के अधीन एक किया और लगभग 282 कानून पत्थर पर खुदवाए।',
        es: 'Unificó Mesopotamia bajo Babilonia y grabó unas 282 leyes en piedra.',
        ru: 'Объединил Месопотамию и высек около 282 законов на каменных стелах.',
        zh: '统一两河流域，并将约282条法律铭刻于石碑之上。',
        ar: 'وحّد بلاد الرافدين تحت حكم بابل ونقش نحو 282 قانونًا على الحجر.',
        fr: 'Unifia la Mésopotamie sous Babylone et grava environ 282 lois sur la pierre.',
        pt: 'Unificou a Mesopotâmia sob Babilônia e gravou cerca de 282 leis em pedra.',
        de: 'Einte Mesopotamien unter Babylon und ließ rund 282 Gesetze in Stein meißeln.',
        ja: 'メソポタミアを統一し、約282条の法を石碑に刻んだ。',
        ko: '메소포타미아를 통일하고 약 282조의 법을 석비에 새겼다.'
      }
    },
    personalityTraits: {
      bn: 'শৃঙ্খলাপরায়ণ, কৌশলী এবং প্রশাসনিক ব্যবস্থাপনায় অত্যন্ত কঠোর।',
      en: 'Methodical, strategic, and strict about public order and written rules.',
      hi: 'अनुशासित, रणनीतिक और लिखित नियमों को लेकर सख्त।',
      es: 'Metódico, estratégico y estricto con el orden y las reglas escritas.',
      ru: 'Расчётливый, стратегичный и строгий в вопросах порядка.',
      zh: '办事严谨、擅长谋略，重视秩序与成文规范。',
      ar: 'منظم وحازم ودقيق في ضبط الإدارة والقوانين المكتوبة.',
      fr: 'Méthodique, stratège et strict sur l’ordre public.',
      pt: 'Metódico, estratégico e rígido quanto à ordem e às leis.',
      de: 'Methodisch, strategisch und streng bei Ordnung und Regeln.',
      ja: '計画的で策略に長け、秩序と成文規定に厳格だった。',
      ko: '체계적이고 전략적이며 질서와 성문 규정에 엄격했다.'
    },
    mainWork: {
      bn: 'হাম্মুরাবির আইন-সংহিতা ও ব্যাবিলনের কেন্দ্রীয় শাসনব্যবস্থা।',
      en: 'The Code of Hammurabi and centralized Babylonian administration.',
      hi: 'हम्मुराबी की कानून-संहिता और बेबीलोन का केंद्रीकृत प्रशासन।',
      es: 'El Código de Hammurabi y la administración centralizada de Babilonia.',
      ru: 'Кодекс Хаммурапи и централизованное управление Вавилоном.',
      zh: '《汉谟拉比法典》与巴比伦中央集权管理。',
      ar: 'شريعة حمورابي والإدارة المركزية للدولة البابلية.',
      fr: 'Le Code d’Hammourabi et l’administration centralisée de Babylone.',
      pt: 'O Código de Hamurabi e a administração centralizada da Babilônia.',
      de: 'Der Codex Hammurapi und die zentrale Verwaltung Babylons.',
      ja: 'ハンムラビ法典とバビロンの中央集権統治。',
      ko: '함무라비 법전과 바빌론 중앙집권 행정.'
    },
    achievements: {
      bn: [
        'লিখিত আইন জনসমক্ষে খোদাই করে বিচারের মানদণ্ড সবার সামনে প্রকাশ করেন।',
        'ছোট নগর-রাজ্য ব্যাবিলনকে পুরো মেসোপটেমিয়ার শক্তিশালী সাম্রাজ্যে রূপ দেন।',
        'সেচ, কৃষি, কর ও বাণিজ্যের জন্য পরিষ্কার নিয়ম তৈরি করেন।'
      ],
      en: [
        'Displayed written laws publicly in stone so rules were no longer kept secret.',
        'Turned Babylon from a small city-state into the center of Mesopotamia.',
        'Set clear rules covering irrigation, trade, debt, and family disputes.'
      ],
      hi: [
        'कानूनों को सार्वजनिक पत्थर पर खुदवाकर सबको नियमों की जानकारी दी।',
        'बेबीलोन को एक छोटे नगर से प्रमुख साम्राज्य बना दिया।',
        'सिंचाई, व्यापार, ऋण और परिवार से जुड़े नियम तय किए।'
      ],
      es: [
        'Publicó las leyes en piedra para que todos conocieran las normas.',
        'Convirtió a Babilonia en el centro de Mesopotamia.',
        'Estableció reglas claras para riego, comercio, deudas y familia.'
      ],
      ru: [
        'Выставил писаные законы на всеобщее обозрение на каменных стелах.',
        'Превратил Вавилон из небольшого города в центр Месопотамии.',
        'Упорядочил правила торговли, орошения, долгов и семьи.'
      ],
      zh: [
        '将成文法刻于石碑公开展示，使规则不再仅靠口头传递。',
        '把巴比伦由小城邦建成两河流域的统治中心。',
        '明确了灌溉、贸易、借贷与家庭纠纷的规定。'
      ],
      ar: [
        'نشر القوانين مكتوبة على الحجر ليطّلع عليها الناس.',
        'حوّل بابل من دولة مدينة صغيرة إلى مركز لبلاد الرافدين.',
        'وضع قواعد واضحة للري والتجارة والديون وشؤون الأسرة.'
      ],
      fr: [
        'Afficha les lois écrites sur la pierre à la vue du public.',
        'Fit de Babylone le centre politique de la Mésopotamie.',
        'Fixa des règles claires pour l’irrigation, le commerce et la famille.'
      ],
      pt: [
        'Exibiu as leis por escrito em pedra para conhecimento público.',
        'Transformou a Babilônia no centro da Mesopotâmia.',
        'Definiu regras claras para irrigação, comércio, dívidas e família.'
      ],
      de: [
        'Ließ Gesetze öffentlich auf Stein einmeißeln.',
        'Machte Babylon vom kleinen Stadtstaat zum Zentrum Mesopotamiens.',
        'Regelte Bewässerung, Handel, Schulden und Familienrecht.'
      ],
      ja: [
        '成文法を石碑に刻んで公開し、規範を見える化した。',
        '小都市バビロンをメソポタミアの中心勢力に育てた。',
        '灌漑・商業・負債・家族に関する規定を整備した。'
      ],
      ko: [
        '성문법을 석비에 새겨 공개함으로써 규칙을 널리 알렸다.',
        '작은 도시국가 바빌론을 메소포타미아의 중심지로 성장시켰다.',
        '관개·무역·채무·가족 분쟁에 관한 명확한 규정을 마련했다.'
      ]
    },
    challengesAndCriticisms: {
      bn: 'তাঁর আইন সবার জন্য সমান ছিল না। একই অপরাধে ধনী ও স্বাধীন নাগরিকের তুলনায় সাধারণ মানুষ ও দাসদের শাস্তি ছিল অনেক কঠোর, এবং মৃত্যুদণ্ড ও অঙ্গহানির শাস্তি খুব বেশি ব্যবহৃত হতো। এছাড়া আগের সুমেরীয় আইনগুলোর ওপর ভিত্তি করেই এই সংহিতা তৈরি হয়েছিল—এটি একদম প্রথম আইন-সংহিতা নয়।',
      en: 'His code did not treat people equally: punishments were much harsher for commoners and enslaved people than for nobles, and relied heavily on mutilation and execution. Historians also note it drew on earlier Sumerian codes rather than inventing written law from scratch.',
      hi: 'उनका कानून सबके लिए बराबर नहीं था—आम लोगों और दासों के लिए सज़ा कहीं कठोर थी। इसमें अंग-भंग और मृत्युदंड का अधिक उपयोग था, और यह पहले के सुमेरियाई कानूनों पर आधारित था।',
      es: 'Su código era desigual: castigaba con mucha más dureza a plebeyos y esclavos que a nobles, y usaba con frecuencia la mutilación y la pena de muerte. Además, se basó en códigos sumerios anteriores.',
      ru: 'Кодекс не был равен для всех: наказания для простолюдинов и рабов были гораздо жёстче, чем для знати, часто применялись казни. Также он опирался на более ранние шумерские законы.',
      zh: '该法典并不人人平等：对平民与奴隶的刑罚远重于贵族，且频繁使用肉刑与死刑。它也并非首部成文法，而是借鉴了更早的苏美尔法典。',
      ar: 'لم تساوِ شريعته بين الناس؛ فالعقوبات على العامة والعبيد كانت أشد بكثير من عقوبات النبلاء، مع كثرة الإعدام وتشويه الأعضاء. كما استندت إلى شرائع سومرية أقدم منها.',
      fr: 'Son code était inégalitaire : les peines étaient bien plus dures pour les pauvres et les esclaves, avec de fréquentes mutilations et exécutions. Il s’appuyait aussi sur des lois sumériennes plus anciennes.',
      pt: 'O código não tratava todos igualmente: punições para plebeus e escravos eram bem mais severas, com muitas mutilações e execuções. Também se baseou em leis sumérias anteriores.',
      de: 'Der Codex behandelte Menschen ungleich: Strafen für einfache Leute und Versklavte waren deutlich härter, oft mit Verstümmelung oder Tod. Er baute zudem auf älteren sumerischen Gesetzen auf.',
      ja: '法の下の平等はなく、平民や奴隷への刑は貴族よりはるかに重く、死刑や身体刑も多かった。また最古の法ではなく先行するシュメール法を継承していた。',
      ko: '법 앞의 평등은 없었고 평민과 노예의 형벌은 귀족보다 훨씬 무거웠으며 사형과 신체형이 많았다. 또한 더 이른 수메르 법전의 영향을 받은 법전이었다.'
    },
    legacy: {
      bn: 'আইন যে লিখে রেখে জনসমক্ষে জানানো উচিত—এই মৌলিক ধারণাটি আজও আধুনিক আইনব্যবস্থার একটি বড় ভিত্তি।',
      en: 'The idea that laws should be written down and publicly known became a lasting pillar of legal history.',
      hi: 'कानून लिखित और सार्वजनिक होने चाहिए—यह विचार आज भी कानून के इतिहास की बड़ी नींव है।',
      es: 'La idea de escribir y hacer públicas las leyes sigue siendo un pilar del derecho.',
      ru: 'Идея открыто записанного закона остаётся важной опорой правовой истории.',
      zh: '“法律应成文并公开”的观念成为人类法治史的重要基石。',
      ar: 'تبقى فكرة تدوين القوانين ونشرها للناس ركيزة أساسية في تاريخ القانون.',
      fr: 'L’idée d’écrire et de rendre publiques les lois demeure un pilier du droit.',
      pt: 'A ideia de escrever e tornar públicas as leis permanece um pilar do direito.',
      de: 'Der Gedanke, Gesetze öffentlich festzuhalten, prägt die Rechtsgeschichte bis heute.',
      ja: '法を書き残して公開するという発想は、法史における重要な柱となった。',
      ko: '법을 글로 기록하고 공개한다는 발상은 법제사의 중요한 토대가 되었다.'
    }
  },

  'pers-cyrus': {
    id: 'pers-cyrus',
    title: {
      bn: 'সাইরাস দ্য গ্রেট',
      en: 'Cyrus the Great',
      hi: 'साइरस महान',
      es: 'Ciro el Grande',
      ru: 'Кир Великий',
      zh: '居鲁士大帝',
      ar: 'كورش الكبير',
      fr: 'Cyrus le Grand',
      pt: 'Ciro, o Grande',
      de: 'Kyros der Große',
      ja: 'キュロス2世（大王）',
      ko: '키루스 대왕'
    },
    subtitle: {
      bn: 'পারস্য (আখেমেনিড) সাম্রাজ্যের প্রতিষ্ঠাতা ও ভিন্ন সংস্কৃতির প্রতি তুলনামূলক সহনশীল শাসনের জন্য পরিচিত',
      en: 'Founder of the Achaemenid Persian Empire known for pragmatic tolerance',
      hi: 'फारसी हखामनी साम्राज्य के संस्थापक और धार्मिक सहिष्णुता के लिए चर्चित शासक',
      es: 'Fundador del Imperio persa aqueménida, célebre por su tolerancia práctica',
      ru: 'Основатель Персидской державы Ахеменидов, известный терпимой политикой',
      zh: '阿契美尼德波斯帝国创立者，以务实宽容的统治闻名',
      ar: 'مؤسس الإمبراطورية الفارسية الأخمينية المعروف بتسامحه العملي',
      fr: 'Fondateur de l’Empire perse achéménide, connu pour sa tolérance pragmatique',
      pt: 'Fundador do Império Persa Aquemênida, conhecido por sua tolerância prática',
      de: 'Gründer des Achämenidenreichs, bekannt für pragmatische Toleranz',
      ja: 'アケメネス朝ペルシアの建国者で、寛容な統治策で知られる',
      ko: '아케메네스 페르시아 제국을 세우고 실용적 관용 정책을 편 통치자'
    },
    biodata: {
      lifespan: {
        bn: 'আনু. খ্রি.পূ. ৬০০ – ৫৩০',
        en: 'c. 600 – 530 BCE',
        hi: 'लगभग 600 – 530 ई.पू.',
        es: 'c. 600 – 530 a. C.',
        ru: 'ок. 600 – 530 до н. э.',
        zh: '约公元前600年 – 前530年',
        ar: 'نحو 600 – 530 ق.م',
        fr: 'v. 600 – 530 av. J.-C.',
        pt: 'c. 600 – 530 a.C.',
        de: 'ca. 600 – 530 v. Chr.',
        ja: '前600年頃 – 前530年',
        ko: '기원전 600년경 – 530년'
      },
      profession: {
        bn: 'সম্রাট ও সামরিক নেতা',
        en: 'Emperor and Military Leader',
        hi: 'सम्राट और सैन्य नेता',
        es: 'Emperador y líder militar',
        ru: 'Император и полководец',
        zh: '帝国创立者与统帅',
        ar: 'إمبراطور وقائد عسكري',
        fr: 'Empereur et chef militaire',
        pt: 'Imperador e líder militar',
        de: 'Herrscher und Feldherr',
        ja: '皇帝・軍事指導者',
        ko: '황제이자 군사 지도자'
      },
      nationality: {
        bn: 'প্রাচীন পারস্য (বর্তমান ইরান)',
        en: 'Ancient Persia (modern Iran)',
        hi: 'प्राचीन फारस (आधुनिक ईरान)',
        es: 'Antigua Persia (actual Irán)',
        ru: 'Древняя Персия (современный Иран)',
        zh: '古波斯（今伊朗）',
        ar: 'بلاد فارس القديمة (إيران الحديثة)',
        fr: 'Perse antique (Iran actuel)',
        pt: 'Pérsia Antiga (atual Irã)',
        de: 'Altes Persien (heutiger Iran)',
        ja: '古代ペルシア（現イラン）',
        ko: '고대 페르시아(현 이란)'
      },
      keyContribution: {
        bn: 'নানা জাতি ও ধর্মের মানুষকে স্থানীয় প্রথা বজায় রাখতে দিয়ে বিশাল পারস্য সাম্রাজ্য পরিচালনা করা।',
        en: 'Built the first major Persian empire while allowing conquered peoples to keep local customs and religions.',
        hi: 'विशाल फारसी साम्राज्य बनाया और विजित लोगों को अपने धर्म व रीति-रिवाज निभाने की अनुमति दी।',
        es: 'Creó un vasto imperio permitiendo conservar costumbres y cultos locales.',
        ru: 'Создал обширную державу, разрешив народам сохранять свои обычаи и веру.',
        zh: '建立庞大的波斯帝国，同时允许各地保留本地习俗与信仰。',
        ar: 'أسس إمبراطورية فارسية واسعة وسمح للشعوب بالاحتفاظ بعاداتها ودياناتها.',
        fr: 'Bâtit un vaste empire tout en laissant aux peuples leurs cultes et coutumes.',
        pt: 'Ergueu um vasto império permitindo que povos mantivessem seus costumes e cultos.',
        de: 'Gründete ein Großreich und ließ Völkern weitgehend ihre Bräuche und Kulte.',
        ja: '広大な帝国を築きつつ、各地の信仰や慣習の存続を認めた。',
        ko: '광대한 제국을 세우면서 피정복민의 종교와 관습을 존중했다.'
      }
    },
    personalityTraits: {
      bn: 'কৌশলী, বাস্তববাদী এবং বিজিত জনগোষ্ঠীর প্রতি তুলনামূলক নমনীয়।',
      en: 'Strategic, pragmatic, and willing to win loyalty through local autonomy.',
      hi: 'व्यावहारिक, कुशल रणनीतिकार और स्थानीय परंपराओं के प्रति उदार।',
      es: 'Pragmático, hábil y partidario de ganar lealtad mediante respeto local.',
      ru: 'Прагматичный стратег, искавший лояльность через уважение к традициям.',
      zh: '务实克制，善于通过尊重地方习俗换取稳定。',
      ar: 'عملي واستراتيجي يسعى لكسب الولاء باحترام الخصوصيات المحلية.',
      fr: 'Pragmatique et soucieux de gagner la loyauté par le respect local.',
      pt: 'Pragmático e disposto a conquistar lealdade com autonomia local.',
      de: 'Pragmatisch, klug und offen für lokale Eigenständigkeit.',
      ja: '実務的で現実主義に立ち、自治を認めて安定を図った。',
      ko: '실용적이고 전략적이며 자치를 인정해 안정을 추구했다.'
    },
    mainWork: {
      bn: 'আখেমেনিড সাম্রাজ্য প্রতিষ্ঠা ও ব্যাবিলনের নির্বাসিত ইহুদিদের জেরুজালেমে ফেরার অনুমতি।',
      en: 'Founding the Achaemenid Empire and allowing exiled Jews to return to Jerusalem.',
      hi: 'हखामनी साम्राज्य की स्थापना और निर्वासित यहूदियों को यरुशलम लौटने की अनुमति।',
      es: 'Fundación del Imperio aqueménida y retorno de los judíos exiliados.',
      ru: 'Основание державы Ахеменидов и возвращение иудеев из вавилонского плена.',
      zh: '建立阿契美尼德帝国，并允许流亡巴比伦的犹太人返乡。',
      ar: 'تأسيس الإمبراطورية الأخمينية والسماح لليهود المنفيين بالعودة إلى القدس.',
      fr: 'Fondation de l’Empire achéménide et retour des exilés juifs à Jérusalem.',
      pt: 'Fundação do Império Aquemênida e retorno dos judeus exilados.',
      de: 'Gründung des Achämenidenreichs und Rückkehr der verbannten Juden.',
      ja: 'アケメネス朝建国とバビロン捕囚からのユダヤ人帰還許可。',
      ko: '아케메네스 제국 건국과 바빌론 유수 유대인 귀환 허용.'
    },
    achievements: {
      bn: [
        'মিডিয়া, লিডিয়া ও ব্যাবিলন জয় করে বিশাল সাম্রাজ্য গঠন করেন।',
        'ব্যাবিলনের বন্দি ইহুদিদের নিজ দেশে ফিরে উপাসনালয় গড়ার অনুমতি দেন।',
        'স্থানীয় শাসক ও ধর্মের প্রতি সম্মান রেখে দীর্ঘস্থায়ী প্রশাসন তৈরি করেন।'
      ],
      en: [
        'United Media, Lydia, and Babylon into one interconnected empire.',
        'Allowed exiled peoples—including Jews in Babylon—to return home and rebuild.',
        'Created a model of provincial administration respecting local elites.'
      ],
      hi: [
        'मीडिया, लीडिया और बेबीलोन को मिलाकर विशाल साम्राज्य खड़ा किया।',
        'बेबीलोन से निर्वासित यहूदियों को घर लौटकर मंदिर बनाने दिया।',
        'स्थानीय संस्कृतियों का सम्मान करने वाली प्रशासन प्रणाली बनाई।'
      ],
      es: [
        'Unió Media, Lidia y Babilonia en un solo gran imperio.',
        'Permitió a pueblos exiliados, incluidos los judíos, regresar a sus tierras.',
        'Estableció un gobierno provincial respetuoso con las costumbres locales.'
      ],
      ru: [
        'Объединил Мидию, Лидию и Вавилонию в единую империю.',
        'Позволил изгнанным народам, включая иудеев, вернуться домой.',
        'Выстроил систему управления с опорой на местные традиции.'
      ],
      zh: [
        '先后征服米底、吕底亚与巴比伦，统一广袤疆域。',
        '允许巴比伦的流亡族群（包括犹太人）返回故土重建家园。',
        '建立了尊重地方精英与习俗的行省管理制度。'
      ],
      ar: [
        'وحّد ميديا وليديا وبابل في إمبراطورية واحدة مترابطة.',
        'سمح للشعوب المنفية، ومنهم اليهود، بالعودة إلى ديارهم.',
        'أرسى نظام إدارة محلية يحترم الأديان والأعراف السائدة.'
      ],
      fr: [
        'Réunit la Médie, la Lydie et Babylone en un vaste empire.',
        'Autorisa les exilés, dont les Juifs, à rentrer reconstruire leurs sanctuaires.',
        'Mit en place une administration provinciale respectant les usages locaux.'
      ],
      pt: [
        'Uniu Média, Lídia e Babilônia em um grande império.',
        'Permitiu que exilados, incluindo judeus, retornassem às suas terras.',
        'Criou um governo provincial que respeitava elites e costumes locais.'
      ],
      de: [
        'Vereinte Medien, Lydien und Babylon zu einem Großreich.',
        'Erlaubte Verbannten, darunter den Juden, die Rückkehr in ihre Heimat.',
        'Schuf eine Provinzverwaltung mit Rücksicht auf lokale Traditionen.'
      ],
      ja: [
        'メディア・リュディア・バビロンを統合し大帝国を築いた。',
        'ユダヤ人ら捕囚民の帰還と神殿再建を許可した。',
        '地方の慣習を尊重する属州統治モデルを築いた。'
      ],
      ko: [
        '메디아·리디아·바빌론을 통합해 대제국을 세웠다.',
        '유대인을 비롯한 유배민의 귀환과 재건을 허용했다.',
        '지역 관습을 존중하는 속주 행정 체계를 마련했다.'
      ]
    },
    challengesAndCriticisms: {
      bn: 'সহনশীল শাসক হিসেবে প্রশংসিত হলেও সাইরাস ছিলেন একজন যুদ্ধবাজ সাম্রাজ্যবাদী শাসক; তাঁর সাম্রাজ্য গড়ে উঠেছিল রক্তক্ষয়ী অভিযানে। এছাড়া "সাইরাস সিলিন্ডার"-কে আধুনিক মানবাধিকার সনদ বলা হয়—অনেক ইতিহাসবিদ মনে করেন সেটি মূলত রাজনৈতিক প্রচারপত্র ও প্রাচীন মেসোপটেমীয় রাজকীয় রীতির অংশ।',
      en: 'Despite his reputation for clemency, Cyrus expanded his empire through violent wars of conquest. Many historians also caution that calling the Cyrus Cylinder "the first human rights charter" is a modern exaggeration; it functioned chiefly as royal Babylonian-style propaganda.',
      hi: 'उदार छवि के बावजूद उनका साम्राज्य युद्ध और विजय से ही बना था। कई इतिहासकार कहते हैं कि "साइरस सिलेंडर" को पहला मानवाधिकार चार्टर कहना बढ़ा-चढ़ाकर बताना है—वह मुख्यतः राजसी घोषणा थी।',
      es: 'Pese a su fama de clemente, expandió su poder mediante guerras de conquista. Muchos historiadores aclaran que el Cilindro de Ciro era propaganda real tradicional, no una carta moderna de derechos humanos.',
      ru: 'Несмотря на репутацию мягкого правителя, империя Кира росла благодаря войнам. Историки отмечают, что Цилиндр Кира был царской декларацией, а не современной хартией прав человека.',
      zh: '尽管以宽容著称，他的帝国依然依靠武力征服建立。学者普遍指出，将“居鲁士圆柱”称为首部人权宪章属于现代夸张，它本质上是传统的王室政治宣示。',
      ar: 'رغم سمعته في التسامح، فإن إمبراطوريته بُنيت عبر حروب وتوسع عسكري. ويؤكد مؤرخون كثر أن وصف أسطوانة كورش بأنها «أول ميثاق لحقوق الإنسان» مبالغة حديثة، إذ كانت بيانًا سياسيًا ملكيًا.',
      fr: 'Malgré sa réputation de clémence, son empire fut conquis par les armes. Les historiens rappellent que le Cylindre de Cyrus était avant tout une propagande royale, non une charte moderne des droits humains.',
      pt: 'Apesar da fama de tolerante, seu império nasceu de guerras de conquista. Historiadores alertam que chamar o Cilindro de Ciro de primeira carta de direitos humanos é um exagero moderno.',
      de: 'Trotz seines milden Rufs entstand sein Reich durch Eroberungskriege. Historiker betonen zudem, dass der Kyros-Zylinder primär königliche Propaganda war und keine moderne Menschenrechtserklärung.',
      ja: '寛容で知られる一方、帝国拡大は武力征服によるものだった。「キュロス・シリンダー」を世界初の人権宣言と呼ぶのは誇張で、実態は王権の宣伝文書とする学者が多い。',
      ko: '관용으로 유명하지만 제국은 무력 정복으로 확장되었다. 키루스 원통을 세계 최초의 인권 선언으로 부르는 것은 현대적 과장이며, 실제로는 왕실 선전물이었다는 평가가 많다.'
    },
    legacy: {
      bn: 'বহু সংস্কৃতি ও ধর্মের মানুষকে নিয়ে একটি স্থিতিশীল রাষ্ট্র চালানোর প্রাচীন উদাহরণ হিসেবে সাইরাস আজও আলোচিত হন।',
      en: 'Cyrus remains a widely studied example of governing a diverse empire without forcing uniform beliefs.',
      hi: 'विविध धर्मों और संस्कृतियों वाले साम्राज्य को चलाने के प्राचीन उदाहरण के रूप में वे याद किए जाते हैं।',
      es: 'Sigue siendo un ejemplo estudiado de gobierno en un imperio diverso.',
      ru: 'Он остаётся важным примером управления многонациональной державой.',
      zh: '他至今仍被视为统治多元文化帝国的重要历史案例。',
      ar: 'يظل نموذجًا تاريخيًا مهمًا لحكم إمبراطورية متعددة الثقافات دون فرض هوية واحدة.',
      fr: 'Il reste un exemple étudié de gouvernement d’un empire pluriel.',
      pt: 'Segue sendo um exemplo estudado de governo em um império diverso.',
      de: 'Er gilt bis heute als Beispiel dafür, wie ein vielfältiges Reich regiert werden konnte.',
      ja: '多民族・多宗教の帝国を無理に画一化せず治めた歴史的例として注目される。',
      ko: '다양한 민족과 종교가 공존하는 제국을 다스린 역사적 사례로 꾸준히 연구된다.'
    }
  },

  'pers-qin-shi-huang': {
    id: 'pers-qin-shi-huang',
    title: {
      bn: 'চিন শি হুয়াং',
      en: 'Qin Shi Huang',
      hi: 'चिन शी हुआंग',
      es: 'Qin Shi Huang',
      ru: 'Цинь Шихуанди',
      zh: '秦始皇',
      ar: 'تشين شي هوانغ',
      fr: 'Qin Shi Huang',
      pt: 'Qin Shi Huang',
      de: 'Qin Shihuangdi',
      ja: '始皇帝',
      ko: '진시황'
    },
    subtitle: {
      bn: 'ঐক্যবদ্ধ চীনের প্রথম সম্রাট ও লিপি, মুদ্রা ও ওজন-পরিমাপের মান একীভূতকারী',
      en: 'First emperor of a unified China who standardized writing, coins, and measures',
      hi: 'एकीकृत चीन के प्रथम सम्राट, जिन्होंने लिपि, मुद्रा और माप-तौल एक समान किए',
      es: 'Primer emperador de China unificada, unificador de escritura, moneda y medidas',
      ru: 'Первый император единого Китая, унифицировавший письмо, монеты и меры',
      zh: '中国首位大一统皇帝，统一文字、货币与度量衡',
      ar: 'أول إمبراطور للصين الموحّدة وموحّد الكتابة والعملة والمقاييس',
      fr: 'Premier empereur de la Chine unifiée, unificateur de l’écriture et des mesures',
      pt: 'Primeiro imperador da China unificada, padronizador de escrita, moeda e medidas',
      de: 'Erster Kaiser des geeinten Chinas, Vereinheitlicher von Schrift, Geld und Maßen',
      ja: '中国初の皇帝で、文字・貨幣・度量衡を統一した人物',
      ko: '중국 최초의 통일 황제로 문자·화폐·도량형을 통일한 인물'
    },
    biodata: {
      lifespan: {
        bn: 'খ্রি.পূ. ২৫৯ – ২১০',
        en: '259 – 210 BCE',
        hi: '259 – 210 ई.पू.',
        es: '259 – 210 a. C.',
        ru: '259 – 210 до н. э.',
        zh: '公元前259年 – 前210年',
        ar: '259 – 210 ق.م',
        fr: '259 – 210 av. J.-C.',
        pt: '259 – 210 a.C.',
        de: '259 – 210 v. Chr.',
        ja: '前259年 – 前210年',
        ko: '기원전 259년 – 210년'
      },
      profession: {
        bn: 'সম্রাট',
        en: 'Emperor',
        hi: 'सम्राट',
        es: 'Emperador',
        ru: 'Император',
        zh: '皇帝',
        ar: 'إمبراطور',
        fr: 'Empereur',
        pt: 'Imperador',
        de: 'Kaiser',
        ja: '皇帝',
        ko: '황제'
      },
      nationality: {
        bn: 'প্রাচীন চীন (চিন রাজবংশ)',
        en: 'Ancient China (Qin Dynasty)',
        hi: 'प्राचीन चीन (चिन राजवंश)',
        es: 'Antigua China (dinastía Qin)',
        ru: 'Древний Китай (династия Цинь)',
        zh: '中国（秦朝）',
        ar: 'الصين القديمة (سلالة تشين)',
        fr: 'Chine antique (dynastie Qin)',
        pt: 'China Antiga (dinastia Qin)',
        de: 'Altes China (Qin-Dynastie)',
        ja: '古代中国（秦）',
        ko: '고대 중국(진나라)'
      },
      keyContribution: {
        bn: 'বিভক্ত চীনকে একত্র করা এবং অভিন্ন লিপি, মুদ্রা, সড়ক ও মহাপ্রাচীরের ভিত্তি তৈরি করা।',
        en: 'Ended centuries of warring states and created China’s first unified imperial system.',
        hi: 'विभाजित राज्यों को जोड़कर चीन का पहला एकीकृत साम्राज्य और समान व्यवस्था बनाई।',
        es: 'Unificó los reinos combatientes y creó el primer sistema imperial chino.',
        ru: 'Завершил эпоху враждующих царств и создал первую единую империю Китая.',
        zh: '结束战国分裂局面，奠定中国两千余年中央集权帝制基础。',
        ar: 'أنهى عصر الممالك المتحاربة وأسس أول نظام إمبراطوري موحد في الصين.',
        fr: 'Mit fin aux royaumes combattants et fonda le premier système impérial chinois.',
        pt: 'Encerrou os reinos combatentes e criou o primeiro sistema imperial chinês.',
        de: 'Beendete die Zeit der Streitenden Reiche und schuf das erste chinesische Kaiserreich.',
        ja: '戦国時代を終結させ、中国初の統一帝国体制を築いた。',
        ko: '전국시대를 끝내고 중국 최초의 통일 제국 체제를 세웠다.'
      }
    },
    personalityTraits: {
      bn: 'কঠোর শৃঙ্খলাবাদী, উচ্চাকাঙ্ক্ষী এবং বিরোধীদের প্রতি অত্যন্ত নিষ্ঠুর।',
      en: 'Ambitious, tightly controlling, and unforgiving toward dissent.',
      hi: 'महत्वाकांक्षी, कठोर नियंत्रक और विरोध के प्रति बेहद सख्त।',
      es: 'Ambicioso, controlador y muy duro con la disidencia.',
      ru: 'Амбициозный, жёсткий и беспощадный к инакомыслию.',
      zh: '雄才刚毅、高度集权，对反对声音极其严厉。',
      ar: 'طموح وحازم للغاية وقاسٍ تجاه المعارضة.',
      fr: 'Ambitieux, autoritaire et impitoyable envers toute opposition.',
      pt: 'Ambicioso, controlador e severo com a oposição.',
      de: 'Ehrgeizig, streng kontrollierend und hart gegen Widerstand.',
      ja: '強い野心と統制欲を持ち、反対勢力には極めて厳しかった。',
      ko: '야심이 크고 통제가 강했으며 반대파에 매우 가혹했다.'
    },
    mainWork: {
      bn: 'চীনের ঐক্যসাধন, মানসম্মত লিপি ও মুদ্রা, প্রাথমিক মহাপ্রাচীর এবং টেরাকোটা সেনাবাহিনী।',
      en: 'Unification of China, standardized writing and currency, early Great Wall, and Terracotta Army.',
      hi: 'चीन का एकीकरण, मानक लिपि व मुद्रा, प्रारंभिक महादीवार और टेराकोटा सेना।',
      es: 'Unificación de China, estándares comunes, muralla temprana y Guerreros de Terracota.',
      ru: 'Объединение Китая, единые стандарты, ранняя Великая стена и Терракотовая армия.',
      zh: '统一六国、书同文车同轨、修筑早期长城与兵马俑陵墓。',
      ar: 'توحيد الصين، توحيد الكتابة والعملة، بدايات السور العظيم وجيش الطين.',
      fr: 'Unification, standardisation, première Grande Muraille et armée de terre cuite.',
      pt: 'Unificação, padronização, primeira Grande Muralha e Exército de Terracota.',
      de: 'Einigung Chinas, Vereinheitlichung, frühe Große Mauer und Terrakotta-Armee.',
      ja: '中華統一、文字・貨幣の統一、初期の長城建設、兵馬俑。',
      ko: '중국 통일, 문자·화폐 통일, 초기 만리장성 및 병마용.'
    },
    achievements: {
      bn: [
        'সাতটি যুদ্ধরত রাজ্যকে একত্র করে একটি অভিন্ন সাম্রাজ্য তৈরি করেন।',
        'সারা দেশে এক লিপি, মুদ্রা ও ওজন-পরিমাপ চালু করেন।',
        'উত্তরের প্রতিরক্ষা প্রাচীর সংযুক্ত করে মহাপ্রাচীরের প্রাথমিক রূপ দেন।'
      ],
      en: [
        'Unified seven warring states into a single imperial state in 221 BCE.',
        'Standardized script, coinage, axle widths, and weights across China.',
        'Connected northern defensive walls into the early Great Wall network.'
      ],
      hi: [
        '221 ई.पू. में सात राज्यों को मिलाकर एक साम्राज्य बनाया।',
        'पूरे देश में समान लिपि, सिक्के और माप-तौल लागू किए।',
        'उत्तरी रक्षा दीवारों को जोड़कर महादीवार की शुरुआत की।'
      ],
      es: [
        'Unificó siete estados en guerra en el 221 a. C.',
        'Estandarizó la escritura, la moneda, los carros y los pesos.',
        'Unió murallas defensivas formando una primera Gran Muralla.'
      ],
      ru: [
        'Объединил семь враждующих царств в 221 г. до н. э.',
        'Унифицировал письмо, монеты, колею повозок и меры веса.',
        'Соединил северные укрепления в раннюю Великую стену.'
      ],
      zh: [
        '公元前221年结束割据，建立统一王朝。',
        '推行统一的文字、货币、度量衡与车轨标准。',
        '连接北方各段边墙，形成早期长城防线。'
      ],
      ar: [
        'وحّد سبع ممالك متحاربة عام 221 ق.م.',
        'وحّد الكتابة والعملة والموازين وعرض محاور العربات.',
        'ربط الأسوار الشمالية لتشكيل بدايات سور الصين العظيم.'
      ],
      fr: [
        'Unifia sept États rivaux en 221 av. J.-C.',
        'Standardisa l’écriture, la monnaie, les essieux et les mesures.',
        'Relia les murs du nord en une première Grande Muraille.'
      ],
      pt: [
        'Unificou sete reinos em guerra em 221 a.C.',
        'Padronizou escrita, moeda, eixos de carroças e pesos.',
        'Ligou muralhas do norte na primeira Grande Muralha.'
      ],
      de: [
        'Vereinte 221 v. Chr. sieben verfeindete Reiche.',
        'Vereinheitlichte Schrift, Münzen, Wagenachsen und Maße.',
        'Verband nördliche Mauern zu einer frühen Großen Mauer.'
      ],
      ja: [
        '前221年に七国を統一した。',
        '文字・貨幣・度量衡・車軌を全国で統一した。',
        '北方の防壁をつなぎ初期の長城を築いた。'
      ],
      ko: [
        '기원전 221년 일곱 나라를 통일했다.',
        '문자·화폐·도량형·수레바퀴 폭을 통일했다.',
        '북방 성벽을 연결해 초기 만리장성을 만들었다.'
      ]
    },
    challengesAndCriticisms: {
      bn: 'তাঁর শাসন ছিল চরম কঠোর ও স্বৈরাচারী। মহাপ্রাচীর ও বিশাল সমাধি বানাতে অসংখ্য মানুষকে জোরপূর্বক শ্রম দিতে হয় এবং বহু মানুষ প্রাণ হারায়। মতের বিরুদ্ধে যাওয়ায় বই পোড়ানো ও পণ্ডিতদের ওপর দমন-পীড়নের ঘটনাও ইতিহাসে সমালোচিত। তাঁর মৃত্যুর কিছু বছর পরেই চিন রাজবংশ ভেঙে পড়ে।',
      en: 'His Legalist rule was harsh and authoritarian: forced labor for massive walls, roads, and his tomb cost enormous numbers of lives, and dissenting books were censored or burned. The Qin dynasty collapsed only a few years after his death.',
      hi: 'उनका शासन अत्यंत कठोर था। दीवारों और मकबरे के लिए जबरन श्रम में भारी जानें गईं, और किताबें जलाने व विद्वानों के दमन की आलोचना होती है। उनकी मृत्यु के कुछ साल बाद ही वंश टूट गया।',
      es: 'Su régimen fue sumamente duro: el trabajo forzado costó muchas vidas y se censuraron y quemaron libros. La dinastía Qin cayó pocos años después de su muerte.',
      ru: 'Его правление было суровым: принудительный труд на стенах и гробнице унёс множество жизней, а книги запрещали и жгли. Династия Цинь рухнула вскоре после его смерти.',
      zh: '他推行严酷法家统治，筑长城与建陵墓耗费巨大民力，伴随“焚书坑儒”的思想压制。秦朝在他死后短短数年便土崩瓦解。',
      ar: 'كان حكمه قاسيًا ومتشددًا؛ فقد أودى العمل القسري في الأسوار والضريح بحياة كثيرين، كما أُحرقت كتب معارضة. وانهارت سلالته بعد وفاته بسنوات قليلة.',
      fr: 'Son règne fut très dur : le travail forcé fit d’innombrables victimes et des livres furent brûlés. La dynastie Qin s’effondra quelques années après sa mort.',
      pt: 'Seu governo foi severo: o trabalho forçado custou muitas vidas e livros foram queimados. A dinastia Qin caiu poucos anos após sua morte.',
      de: 'Seine Herrschaft war brutal: Zwangsarbeit kostete zahllose Leben, Bücher wurden verbrannt und Gelehrte verfolgt. Die Qin-Dynastie zerbrach wenige Jahre nach seinem Tod.',
      ja: '苛酷な法治と強制労働で多くの命が失われ、焚書などの言論統制も行われた。秦王朝は彼の死後まもなく崩壊した。',
      ko: '가혹한 통치와 강제 노역으로 수많은 희생이 발생했고, 분서갱유로 대표되는 사상 탄압도 있었다. 진나라는 그의 사후 얼마 안 가 무너졌다.'
    },
    legacy: {
      bn: 'চিন রাজবংশ স্বল্পস্থায়ী হলেও চীনের ঐক্যবদ্ধ রাষ্ট্রকাঠামো ও অভিন্ন লিপি হাজার বছর ধরে টিকে ছিল।',
      en: 'Though his dynasty was brief, the unified Chinese state and shared writing system endured for millennia.',
      hi: 'चिन वंश अल्पकालिक था, पर एकीकृत चीन और समान लिपि की नींव सदियों तक टिकी रही।',
      es: 'Aunque su dinastía fue breve, la unidad y escritura común duraron milenios.',
      ru: 'Хотя династия просуществовала недолго, единое государство и письмо сохранились на тысячелетия.',
      zh: '秦朝虽短，但大一统的郡县制与统一文字延续了两千多年。',
      ar: 'رغم قِصر عمر سلالته، استمرت وحدة الصين وكتابتها المشتركة لآلاف السنين.',
      fr: 'Bien que sa dynastie fût brève, l’unité chinoise et son écriture perdurèrent des millénaires.',
      pt: 'Embora a dinastia fosse breve, a unidade chinesa e a escrita duraram milênios.',
      de: 'Obwohl seine Dynastie kurz war, hielten Chinas Einheit und gemeinsame Schrift Jahrtausende.',
      ja: '王朝は短命だったが、統一国家の枠組みと文字は二千年以上続いた。',
      ko: '왕조는 짧았지만 통일 국가의 틀과 공통 문자는 수천 년 동안 이어졌다.'
    }
  },

  'pers-augustus': {
    id: 'pers-augustus',
    title: {
      bn: 'অগাস্টাস',
      en: 'Augustus',
      hi: 'ऑगस्टस',
      es: 'Augusto',
      ru: 'Август',
      zh: '奥古斯都',
      ar: 'أغسطس',
      fr: 'Auguste',
      pt: 'Augusto',
      de: 'Augustus',
      ja: 'アウグストゥス',
      ko: '아우구스투스'
    },
    subtitle: {
      bn: 'রোমান সাম্রাজ্যের প্রথম সম্রাট ও দুই শতকের আপেক্ষিক শান্তির (প্যাক্স রোমানা) স্থপতি',
      en: 'First Roman emperor who ended civil wars and initiated two centuries of Pax Romana',
      hi: 'प्रथम रोमन सम्राट और गृहयुद्धों के अंत के बाद पैक्स रोमाना की नींव रखने वाले शासक',
      es: 'Primer emperador romano, artífice del inicio de la Pax Romana',
      ru: 'Первый римский император, положивший начало эпохе Pax Romana',
      zh: '罗马帝国首位皇帝，开启近两个世纪的“罗马和平”',
      ar: 'أول إمبراطور روماني ومؤسس حقبة «السلام الروماني»',
      fr: 'Premier empereur romain, initiateur de la Pax Romana',
      pt: 'Primeiro imperador romano, que iniciou dois séculos de Pax Romana',
      de: 'Erster römischer Kaiser und Begründer der Pax Romana',
      ja: '初代ローマ皇帝で、約200年の「ローマの平和」を開いた人物',
      ko: '초대 로마 황제로 약 200년간의 팍스 로마나를 연 인물'
    },
    biodata: {
      lifespan: {
        bn: 'খ্রি.পূ. ৬৩ – ১৪ খ্রিস্টাব্দ',
        en: '63 BCE – 14 CE',
        hi: '63 ई.पू. – 14 ई.',
        es: '63 a. C. – 14 d. C.',
        ru: '63 до н. э. – 14 н. э.',
        zh: '公元前63年 – 公元14年',
        ar: '63 ق.م – 14 م',
        fr: '63 av. J.-C. – 14 apr. J.-C.',
        pt: '63 a.C. – 14 d.C.',
        de: '63 v. Chr. – 14 n. Chr.',
        ja: '前63年 – 14年',
        ko: '기원전 63년 – 기원후 14년'
      },
      profession: {
        bn: 'রোমান সম্রাট ও রাষ্ট্রনেতা',
        en: 'Roman Emperor and Statesman',
        hi: 'रोमन सम्राट और राजनेता',
        es: 'Emperador y estadista romano',
        ru: 'Римский император и политик',
        zh: '罗马皇帝与政治家',
        ar: 'إمبراطور ورجل دولة روماني',
        fr: 'Empereur et homme d’État romain',
        pt: 'Imperador e estadista romano',
        de: 'Römischer Kaiser und Staatsmann',
        ja: 'ローマ皇帝・政治家',
        ko: '로마 황제이자 정치가'
      },
      nationality: {
        bn: 'প্রাচীন রোম',
        en: 'Ancient Rome',
        hi: 'प्राचीन रोम',
        es: 'Antigua Roma',
        ru: 'Древний Рим',
        zh: '古罗马',
        ar: 'روما القديمة',
        fr: 'Rome antique',
        pt: 'Roma Antiga',
        de: 'Antikes Rom',
        ja: '古代ローマ',
        ko: '고대 로마'
      },
      keyContribution: {
        bn: 'রক্তক্ষয়ী গৃহযুদ্ধ থামিয়ে রোমান প্রজাতন্ত্রকে স্থিতিশীল সাম্রাজ্যে রূপান্তরিত করা।',
        en: 'Ended Rome’s destructive civil wars and rebuilt stable administration, roads, and taxation.',
        hi: 'गृहयुद्ध समाप्त कर रोम को स्थिर साम्राज्य, सड़क और कर प्रणाली दी।',
        es: 'Puso fin a las guerras civiles y reorganizó la administración imperial.',
        ru: 'Остановил гражданские войны и выстроил стабильное управление империей.',
        zh: '结束长期内战，重建税收、道路与行省行政体系。',
        ar: 'أنهى الحروب الأهلية وأعاد تنظيم الإدارة والطرق والضرائب في روما.',
        fr: 'Mit fin aux guerres civiles et bâtit une administration impériale stable.',
        pt: 'Encerrou as guerras civis e reorganizou a administração, estradas e impostos.',
        de: 'Beendete die Bürgerkriege und ordnete Verwaltung, Straßen und Steuern neu.',
        ja: '内戦を終わらせ、行政・道路・税制を再編した。',
        ko: '내전을 끝내고 행정·도로·세제를 안정적으로 재편했다.'
      }
    },
    personalityTraits: {
      bn: 'অত্যন্ত ধৈর্যশীল, বিচক্ষণ ও প্রচারকৌশলে দক্ষ; প্রকাশ্যে বিনয় দেখালেও প্রকৃত ক্ষমতা নিজের হাতে রেখেছিলেন।',
      en: 'Patient, cautious, and skilled at presentation—appearing modest while holding decisive power.',
      hi: 'धैर्यवान, सावधान और छवि निर्माण में कुशल—विनम्र दिखते हुए असली सत्ता अपने पास रखी।',
      es: 'Paciente, prudente y hábil con la imagen pública; discreto, pero con el poder real.',
      ru: 'Терпеливый, расчётливый и умевший скрывать единоличную власть за традицией.',
      zh: '沉稳谨慎，善于政治包装，外表谦逊却牢牢掌握实权。',
      ar: 'صبور وحذر وماهر في إدارة صورته العامة مع الاحتفاظ بالسلطة الفعلية.',
      fr: 'Patient, prudent et habile communicateur, gardant le pouvoir réel sous un masque modeste.',
      pt: 'Paciente, cauteloso e hábil na imagem pública, mantendo o poder real.',
      de: 'Geduldig, vorsichtig und geschickt darin, Alleinherrschaft bescheiden wirken zu lassen.',
      ja: '忍耐強く慎重で、伝統を守る姿を見せながら実権を握り続けた。',
      ko: '인내심 있고 신중하며 전통을 따르는 모습 속에 실권을 쥐었다.'
    },
    mainWork: {
      bn: 'রোমান সাম্রাজ্যের প্রশাসনিক সংস্কার, স্থায়ী সেনাবাহিনী ও প্যাক্স রোমানার সূচনা।',
      en: 'Roman imperial reforms, standing army, public works, and the start of Pax Romana.',
      hi: 'रोमन प्रशासनिक सुधार, स्थायी सेना और पैक्स रोमाना की शुरुआत।',
      es: 'Reformas imperiales, ejército permanente y comienzo de la Pax Romana.',
      ru: 'Реформы управления, постоянная армия и начало Pax Romana.',
      zh: '建立罗马元首制、常备军与公共建设，开启罗马和平。',
      ar: 'إصلاحات الإدارة الرومانية، الجيش النظامي وبداية السلام الروماني.',
      fr: 'Réformes impériales, armée permanente et début de la Pax Romana.',
      pt: 'Reformas imperiais, exército permanente e início da Pax Romana.',
      de: 'Verwaltungsreformen, stehendes Heer und Beginn der Pax Romana.',
      ja: '元首政の確立、常備軍の整備、ローマの平和の開始。',
      ko: '원수정 확립, 상비군 정비, 팍스 로마나의 시작.'
    },
    achievements: {
      bn: [
        'দশকের পর দশক চলা রোমান গৃহযুদ্ধের অবসান ঘটান।',
        'ন্যায্য করব্যবস্থা, ডাক ও সড়ক যোগাযোগ ও স্থায়ী পুলিশ ব্যবস্থা চালু করেন।',
        'রোমে বহু জনসেবামূলক স্থাপনা গড়ে তোলেন ও সাহিত্য-সংস্কৃতিকে পৃষ্ঠপোষকতা দেন।'
      ],
      en: [
        'Ended decades of civil war that had exhausted Rome.',
        'Reformed taxes, roads, postal couriers, and urban fire-and-police squads.',
        'Supported major public building projects and poets like Virgil and Horace.'
      ],
      hi: [
        'दशकों से चल रहे रोमन गृहयुद्धों को समाप्त किया।',
        'सड़क, डाक, कर और शहर सुरक्षा व्यवस्था सुधारी।',
        'सार्वजनिक निर्माण और वर्जिल जैसे कवियों को संरक्षण दिया।'
      ],
      es: [
        'Acabó con décadas de guerras civiles en Roma.',
        'Reformó impuestos, calzadas, correo y seguridad urbana.',
        'Impulsó grandes obras públicas y apoyó a poetas como Virgilio.'
      ],
      ru: [
        'Завершил десятилетия гражданских войн.',
        'Реформировал налоги, дороги, почту и городскую стражу.',
        'Поддерживал строительство и литературу (Вергилия, Горация).'
      ],
      zh: [
        '终结数十年的罗马内战，恢复地中海秩序。',
        '整顿税收、道路、驿站与城市消防治安。',
        '推动公共建筑并资助维吉尔、贺拉斯等文学家。'
      ],
      ar: [
        'أنهى عقودًا من الحروب الأهلية المنهكة.',
        'أصلح الضرائب والطرق والبريد وحراسة المدينة.',
        'رعى مشروعات البناء العامة وشعراء مثل فيرجيل.'
      ],
      fr: [
        'Mit fin à des décennies de guerres civiles.',
        'Réforma les impôts, les routes, la poste et la police urbaine.',
        'Finança de grands travaux et protégea des poètes comme Virgile.'
      ],
      pt: [
        'Encerrou décadas de guerras civis em Roma.',
        'Reformou impostos, estradas, correio e segurança urbana.',
        'Promoveu obras públicas e apoiou poetas como Virgílio.'
      ],
      de: [
        'Beendete jahrzehntelange Bürgerkriege in Rom.',
        'Reformierte Steuern, Straßen, Postwesen und Stadtwache.',
        'Förderte öffentliche Bauten und Dichter wie Vergil.'
      ],
      ja: [
        '数十年続いたローマ内戦を終結させた。',
        '税制・道路網・駅伝・都市保安制度を整えた。',
        '公共建築を進め、ウェルギリウスら詩人を支援した。'
      ],
      ko: [
        '수십 년간 이어진 로마 내전을 끝냈다.',
        '세제·도로망·우편·도시 치안 제도를 정비했다.',
        '공공 건축을 추진하고 베르길리우스 같은 시인을 후원했다.'
      ]
    },
    challengesAndCriticisms: {
      bn: 'শান্তি ফিরিয়ে আনলেও অগাস্টাস কার্যত রোমান প্রজাতন্ত্রের স্বাধীনতা শেষ করে একনায়কতন্ত্র প্রতিষ্ঠা করেন। ক্ষমতায় ওঠার পথে তিনি নির্মমভাবে রাজনৈতিক প্রতিপক্ষদের হত্যা (প্রোস্ক্রিপশন) করেছিলেন এবং পরবর্তীকালে সেন্সরশিপ ও নির্বাসনের মাধ্যমে বিরোধীদের দমন করেন।',
      en: 'Though he brought peace, Augustus quietly dismantled the Roman Republic and replaced it with autocracy. His rise to power involved ruthless political purges (proscriptions), and later he used censorship and exile against critics.',
      hi: 'शांति लाने के बावजूद उन्होंने गणराज्य का अंत कर एकतंत्र स्थापित किया। सत्ता में आने के दौरान राजनीतिक हत्याएँ (प्रॉस्क्रिप्शन) हुईं और बाद में विरोधियों को निर्वासित किया गया।',
      es: 'Aunque trajo paz, puso fin a la República e instauró una autocracia. Su ascenso incluyó purgas brutales y más tarde usó la censura y el exilio.',
      ru: 'Принеся мир, он фактически ликвидировал Республику, установив единоличную власть. На пути к трону он участвовал в жестоких проскрипциях и позже подавлял критику.',
      zh: '他虽带来和平，却终结了罗马共和制，确立了实质上的君主专制。夺权途中曾发动血腥清洗，执政后亦以审查与流放打压异见。',
      ar: 'رغم تحقيقه السلام، أنهى فعليًا حرية الجمهورية الرومانية وأقام حكمًا فرديًا. وشهد صعوده تصفيات دموية لخصومه، ثم استخدم الرقابة والنفي ضد المنتقدين.',
      fr: 'Tout en ramenant la paix, il enterra la République au profit d’une autocratie. Son ascension passa par des purges sanglantes, suivies de censure et d’exils.',
      pt: 'Embora trouxesse paz, acabou com a República e instaurou uma autocracia. Sua ascensão envolveu expurgos violentos, e depois usou censura e exílio.',
      de: 'Er brachte Frieden, schaffte aber die Republik ab und errichtete eine Alleinherrschaft. Sein Aufstieg war von blutigen Säuberungen begleitet, später folgten Zensur und Verbannung.',
      ja: '平和をもたらす一方で共和政を終わらせ独裁を築いた。権力掌握の過程で政敵粛清を行い、のちには言論統制や追放も行った。',
      ko: '평화를 가져왔으나 공화정을 끝내고 독재 체제를 세웠다. 집권 과정에서 피비린내 나는 숙청을 벌였고 이후에도 검열과 추방으로 반대자를 눌렀다.'
    },
    legacy: {
      bn: 'অগাস্টাসের প্রশাসনিক কাঠামো রোমান সাম্রাজ্যকে কয়েক শতাব্দী টিকে থাকতে সাহায্য করে এবং আগস্ট মাসের নাম তাঁর নামেই রাখা হয়।',
      en: 'His governing framework sustained the Roman Empire for centuries, and the month of August bears his name.',
      hi: 'उनकी व्यवस्था ने रोमन साम्राज्य को सदियों तक संभाला और अगस्त महीने का नाम उन्हीं के नाम पर पड़ा।',
      es: 'Su modelo sostuvo el Imperio romano por siglos y el mes de agosto lleva su nombre.',
      ru: 'Его система поддерживала империю веками, а месяц август назван в его честь.',
      zh: '他的制度支撑了罗马帝国数百年，公历八月（August）亦以其名命名。',
      ar: 'حافظ نظامه على الإمبراطورية قرونًا، وحمل شهر أغسطس اسمه.',
      fr: 'Son système fit durer l’Empire des siècles, et le mois d’août porte son nom.',
      pt: 'Seu modelo sustentou o império por séculos e o mês de agosto leva seu nome.',
      de: 'Seine Ordnung trug das Reich über Jahrhunderte, und der Monat August trägt seinen Namen.',
      ja: '彼の統治基盤は数世紀にわたり帝国を支え、8月（August）は彼の名に由来する。',
      ko: '그의 통치 체제는 수 세기 동안 제국을 지탱했으며 8월(August)은 그의 이름에서 유래했다.'
    }
  },

  'pers-umar': {
    id: 'pers-umar',
    title: {
      bn: 'উমর ইবনুল খাত্তাব (রা.)',
      en: 'Umar ibn al-Khattab',
      hi: 'उमर इब्न अल-खत्ताब (रज़ि.)',
      es: 'Umar ibn al-Jattab',
      ru: 'Умар ибн аль-Хаттаб',
      zh: '欧麦尔·本·哈塔卜',
      ar: 'عمر بن الخطاب رضي الله عنه',
      fr: 'Omar ibn al-Khattâb',
      pt: 'Umar ibn al-Khattab',
      de: 'Umar ibn al-Chattab',
      ja: 'ウマル・イブン・ハッターブ',
      ko: '우마르 이븐 알카타브'
    },
    subtitle: {
      bn: 'ইসলামের দ্বিতীয় খলিফা, প্রশাসনিক সংস্কারক ও হিজরি সন প্রবর্তনের জন্য পরিচিত',
      en: 'Second caliph of early Islam known for administrative institutions and the Hijri calendar',
      hi: 'इस्लाम के दूसरे खलीफा, जो प्रशासनिक सुधारों और हिजरी कैलेंडर के लिए जाने जाते हैं',
      es: 'Segundo califa del islam, célebre por sus reformas administrativas y el calendario hiyrí',
      ru: 'Второй халиф раннего ислама, известный реформами управления и календарём хиджры',
      zh: '伊斯兰教第二任哈里发，以建立行政制度和确立伊斯兰历闻名',
      ar: 'ثاني الخلفاء الراشدين ومؤسس الدواوين والتقويم الهجري',
      fr: 'Deuxième calife de l’islam, connu pour ses réformes et le calendrier hégirien',
      pt: 'Segundo califa do islã, conhecido por reformas administrativas e o calendário islâmico',
      de: 'Zweiter Kalif des frühen Islam, bekannt für Verwaltungsreformen und Hidschra-Kalender',
      ja: 'イスラーム第2代正統カリフで、行政制度とヒジュラ暦の導入で知られる',
      ko: '이슬람 제2대 정통 칼리프로 행정 제도와 히즈라력 제정으로 알려진 인물'
    },
    biodata: {
      lifespan: {
        bn: 'আনু. ৫৮৪ – ৬৪৪ খ্রিস্টাব্দ',
        en: 'c. 584 – 644 CE',
        hi: 'लगभग 584 – 644 ई.',
        es: 'c. 584 – 644 d. C.',
        ru: 'ок. 584 – 644 н. э.',
        zh: '约584年 – 644年',
        ar: 'نحو 584 – 644 م',
        fr: 'v. 584 – 644 apr. J.-C.',
        pt: 'c. 584 – 644 d.C.',
        de: 'ca. 584 – 644 n. Chr.',
        ja: '584年頃 – 644年',
        ko: '584년경 – 644년'
      },
      profession: {
        bn: 'খলিফা ও প্রশাসক',
        en: 'Caliph and Administrator',
        hi: 'खलीफा और प्रशासक',
        es: 'Califa y administrador',
        ru: 'Халиф и администратор',
        zh: '哈里发与行政家',
        ar: 'خليفة وإداري',
        fr: 'Calife et administrateur',
        pt: 'Califa e administrador',
        de: 'Kalif und Verwalter',
        ja: 'カリフ・行政指導者',
        ko: '칼리프이자 행정가'
      },
      nationality: {
        bn: 'মক্কা/মদিনা (রাশিদুন খিলাফত)',
        en: 'Mecca / Medina (Rashidun Caliphate)',
        hi: 'मक्का/मदीना (राशिदून खिलाफत)',
        es: 'La Meca / Medina (Califato Rashidun)',
        ru: 'Мекка / Медина (Праведный халифат)',
        zh: '麦加／麦地那（正统哈里发时期）',
        ar: 'مكة / المدينة (الخلافة الراشدة)',
        fr: 'La Mecque / Médine (Califat Rachidun)',
        pt: 'Meca / Medina (Califado Ortodoxo)',
        de: 'Mekka / Medina (Rechtgeleitete Kalifen)',
        ja: 'メッカ／メディナ（正統カリフ時代）',
        ko: '메카/메디나(정통 칼리프 시대)'
      },
      keyContribution: {
        bn: 'বিশাল নতুন অঞ্চল শাসনের জন্য রাষ্ট্রীয় কোষাগার (বায়তুল মাল), দিওয়ান, হিজরি বর্ষপঞ্জি ও প্রাদেশিক বিচারব্যবস্থা গড়ে তোলা।',
        en: 'Built state registries (diwan), public treasury structures, provincial governance, and adopted the Hijri calendar.',
        hi: 'राजकोष (बैतुल माल), दीवान, प्रांतीय प्रशासन और हिजरी कैलेंडर की व्यवस्था बनाई।',
        es: 'Creó registros estatales (diwan), tesorería pública, justicia provincial y el calendario hiyrí.',
        ru: 'Создал государственные реестры (диван), казну, судебное управление и календарь хиджры.',
        zh: '建立国家登记册（迪万）、国库制度、行省治理并采用伊斯兰历。',
        ar: 'أسس الدواوين وبيت المال ونظام القضاء الإقليمي والتقويم الهجري.',
        fr: 'Instaura les registres (diwan), le trésor public, la justice provinciale et le calendrier hégirien.',
        pt: 'Criou registros estatais (diwan), tesouro público, governo provincial e o calendário islâmico.',
        de: 'Richtete Register (Diwan), Staatskasse, Provinzverwaltung und den Hidschra-Kalender ein.',
        ja: '台帳制度（ディーワーン）、国庫、属州統治、ヒジュラ暦を整備した。',
        ko: '국가 등록부(디완), 국고, 속주 행정과 히즈라력을 마련했다.'
      }
    },
    personalityTraits: {
      bn: 'সরল জীবনযাপন, কঠোর দায়িত্ববোধ ও ন্যায়বিচারের ওপর জোর দেওয়ার জন্য পরিচিত।',
      en: 'Known for plain living, direct accountability, and strict insistence on justice.',
      hi: 'सादे जीवन, जवाबदेही और न्याय पर कड़े जोर के लिए याद किए जाते हैं।',
      es: 'Recordado por su vida austera, rendición de cuentas y énfasis en la justicia.',
      ru: 'Известен скромным бытом, строгой отчётностью и требованием справедливости.',
      zh: '以生活简朴、强调问责和重视公正而著称。',
      ar: 'عُرف ببساطة العيش والشعور العالي بالمسؤولية والحزم في العدل.',
      fr: 'Connu pour sa vie simple, son sens du devoir et son exigence de justice.',
      pt: 'Conhecido pela vida simples, responsabilidade e ênfase na justiça.',
      de: 'Bekannt für schlichten Lebensstil, Rechenschaftspflicht und Sinn für Gerechtigkeit.',
      ja: '質素な生活、強い責任感、公正さへのこだわりで知られる。',
      ko: '소박한 생활, 강한 책임감, 공정함에 대한 원칙으로 알려져 있다.'
    },
    mainWork: {
      bn: 'রাশিদুন খিলাফতের প্রশাসনিক কাঠামো, বায়তুল মাল, হিজরি সন ও জেরুজালেমের শান্তিপূর্ণ সমর্পণ চুক্তি।',
      en: 'Administrative foundations of the early caliphate, Hijri calendar, and peaceful entry into Jerusalem.',
      hi: 'प्रारंभिक खिलाफत का प्रशासन, हिजरी कैलेंडर और यरुशलम में शांतिपूर्ण प्रवेश।',
      es: 'Estructuras del califato, calendario hiyrí y entrada pacífica en Jerusalén.',
      ru: 'Административная система халифата, календарь хиджры и мирный вход в Иерусалим.',
      zh: '建立哈里发行政架构、确立伊斯兰历并和平进入耶路撒冷。',
      ar: 'تنظيم إدارة الخلافة، اعتماد التقويم الهجري، ودخول القدس صلحًا.',
      fr: 'Organisation du califat, calendrier hégirien et entrée pacifique à Jérusalem.',
      pt: 'Administração do califado, calendário hiyrí e entrada pacífica em Jerusalém.',
      de: 'Verwaltung des frühen Kalifats, Hidschra-Kalender und friedlicher Einzug in Jerusalem.',
      ja: '初期カリフ政権の行政整備、ヒジュラ暦制定、エルサレム和平入城。',
      ko: '초기 칼리프 행정 정비, 히즈라력 도입, 예루살렘 평화 입성.'
    },
    achievements: {
      bn: [
        'পারস্যের সাসানীয় ও লেভান্ট/মিশরে বাইজেন্টাইন শাসনের অবসান ঘটিয়ে দ্রুত বিস্তার পরিচালনা করেন।',
        'রাষ্ট্রীয় কোষাগার, সৈনিক ও দরিদ্রদের ভাতা-তালিকা (দিওয়ান) এবং প্রাদেশিক জবাবদিহি চালু করেন।',
        'জেরুজালেমে ধর্মীয় স্থাপনাগুলোর নিরাপত্তা দিয়ে চুক্তি করেন এবং হিজরি সন শুরু করেন।'
      ],
      en: [
        'Oversaw rapid expansion across Syria, Jerusalem, Egypt, and the Sasanian Persian heartland.',
        'Established public treasury payments, provincial oversight, and organized judiciary roles.',
        'Introduced the Hijri calendar and signed a widely cited protection pact for Jerusalem.'
      ],
      hi: [
        'सीरिया, यरुशलम, मिस्र और फारस तक तेजी से फैले क्षेत्र का प्रशासन संभाला।',
        'सार्वजनिक कोष, प्रांतीय निगरानी और न्यायाधीशों की व्यवस्था बनाई।',
        'हिजरी कैलेंडर शुरू किया और यरुशलम में सुरक्षा समझौता किया।'
      ],
      es: [
        'Dirigió la expansión por Siria, Jerusalén, Egipto y Persia.',
        'Organizó pagos del tesoro público, control provincial y judicatura.',
        'Adoptó el calendario hiyrí y pactó garantías para Jerusalén.'
      ],
      ru: [
        'Руководил расширением на Сирию, Иерусалим, Египет и Персию.',
        'Организовал выплаты из казны, надзор за наместниками и судами.',
        'Ввёл календарь хиджры и заключил договор о защите Иерусалима.'
      ],
      zh: [
        '统筹叙利亚、耶路撒冷、埃及与波斯等新辖区的治理。',
        '建立财政名册、行省监督与司法任命制度。',
        '确立伊斯兰历，并与耶路撒冷居民达成和平保护协议。'
      ],
      ar: [
        'أدار توسع الدولة السريع ليشمل الشام والقدس ومصر وبلاد فارس.',
        'نظّم الدواوين والعطاء من بيت المال ومراقبة الولاة والقضاء.',
        'اعتمد التقويم الهجري وأبرم عهد الأمان لأهل القدس.'
      ],
      fr: [
        'Géra l’expansion vers la Syrie, Jérusalem, l’Égypte et la Perse.',
        'Organisa les paiements du trésor, le contrôle des gouverneurs et la justice.',
        'Adopta le calendrier hégirien et accorda un pacte de protection à Jérusalem.'
      ],
      pt: [
        'Coordenou a expansão pela Síria, Jerusalém, Egito e Pérsia.',
        'Organizou pagamentos do tesouro, fiscalização provincial e juízes.',
        'Adotou o calendário islâmico e firmou acordo de proteção em Jerusalém.'
      ],
      de: [
        'Leitete die Ausdehnung über Syrien, Jerusalem, Ägypten und Persien.',
        'Schuf Staatsregister, Provinzaufsicht und eine geordnete Rechtsprechung.',
        'Führte den Hidschra-Kalender ein und schloss einen Schutzvertrag für Jerusalem.'
      ],
      ja: [
        'シリア・エルサレム・エジプト・ペルシアの急拡大を統治した。',
        '国庫台帳、総督の監督、司法制度を整備した。',
        'ヒジュラ暦を導入し、エルサレムの安全保障協定を結んだ。'
      ],
      ko: [
        '시리아·예루살렘·이집트·페르시아로 이어진 급속한 확장을 통치했다.',
        '국고 장부, 총독 감찰, 사법 제도를 체계화했다.',
        '히즈라력을 도입하고 예루살렘 보호 협정을 체결했다.'
      ]
    },
    challengesAndCriticisms: {
      bn: 'সুন্নি ইসলামি ঐতিহ্যে তিনি অত্যন্ত শ্রদ্ধেয় ও ন্যায়পরায়ণ শাসক হিসেবে পরিচিত, কিন্তু খিলাফতের উত্তরাধিকার প্রশ্নে শিয়া ঐতিহ্যে তাঁর ভূমিকার ভিন্ন ও সমালোচনামূলক মূল্যায়ন রয়েছে। এছাড়া তাঁর নামে পরিচিত "উমরের চুক্তি" (অমুসলিমদের ওপর কিছু বিধিনিষেধ) আসলে পরবর্তী যুগে চূড়ান্ত রূপ পেয়েছিল বলে অনেক ইতিহাসবিদ মনে করেন। ৬৪৪ সালে এক পারস্যের বন্দির হাতে তিনি নিহত হন।',
      en: 'Sunni tradition deeply reveres Umar for justice and restraint, while Shia tradition holds critical views regarding succession after the Prophet. Historians also note that the strict "Pact of Umar" restrictions on non-Muslims largely took their final written form in later centuries. He was assassinated in 644 CE.',
      hi: 'सुन्नी परंपरा उन्हें न्यायप्रिय मानती है, जबकि शिया परंपरा में उत्तराधिकार को लेकर उनकी आलोचनात्मक दृष्टि है। इतिहासकार मानते हैं कि गैर-मुस्लिमों संबंधी "उमर की संधि" के कड़े नियम बाद की सदियों में जुड़े। 644 ई. में उनकी हत्या हुई।',
      es: 'La tradición suní lo venera por su justicia, mientras la chií mantiene una visión crítica sobre la sucesión. Los historiadores señalan que el llamado «Pacto de Umar» se redactó en siglos posteriores. Fue asesinado en 644.',
      ru: 'Суннитская традиция чтит его за справедливость, тогда как шиитская критически оценивает вопрос о преемственности. Историки считают, что строгий «Пакт Умара» сложился позже. Он был убит в 644 году.',
      zh: '逊尼派高度推崇其公正，什叶派则在继任问题上持批评立场。学者也指出，限制非穆斯林的《欧麦尔公约》文本多定型于后世。他于644年遇刺身亡。',
      ar: 'يُبجّل السنة عدله وحزمه، بينما لدى الشيعة قراءة ناقدة تتعلق بخلافة النبوة. ويرى كثير من المؤرخين أن «الشروط العمرية» بصيغتها المتشددة تبلورت في عصور لاحقة. واغتيل عام 644 م.',
      fr: 'La tradition sunnite salue sa justice, tandis que la tradition chiite émet des critiques sur la succession. Les historiens notent que le « Pacte d’Omar » s’est figé plus tard. Il fut assassiné en 644.',
      pt: 'A tradição sunita o reverencia pela justiça, enquanto a xiita tem visão crítica sobre a sucessão. Historiadores apontam que o «Pacto de Umar» se consolidou depois. Foi assassinado em 644.',
      de: 'Sunniten verehren seinen Gerechtigkeitssinn, Schiiten sehen seine Rolle bei der Nachfolge kritisch. Historiker betonen, dass der strenge „Pakt Umars“ überwiegend später entstand. Er wurde 644 ermordet.',
      ja: 'スンニ派は公正さを高く評価するが、シーア派は後継問題で批判的に見る。非ムスリムへの制限文書「ウマルの規約」は後世に整ったとする学者が多い。644年に暗殺された。',
      ko: '수니파는 그의 공정함을 깊이 존경하지만 시아파는 계승 문제에 비판적 시각을 갖는다. 비무슬림 규정을 담은 「우마르 협정」도 후대에 완성되었다는 연구가 많다. 644년 암살되었다.'
    },
    legacy: {
      bn: 'রাষ্ট্রীয় কোষাগার, প্রশাসনিক জবাবদিহি ও হিজরি ক্যালেন্ডারের মাধ্যমে তাঁর প্রাতিষ্ঠানিক ছাপ ইসলামি ও বিশ্ব ইতিহাসে গভীরভাবে রয়ে গেছে।',
      en: 'Through administrative registries, public treasury rules, and the Hijri calendar, his institutional mark remains enduring.',
      hi: 'प्रशासनिक रजिस्टर, राजकोष और हिजरी कैलेंडर के ज़रिये उनकी संस्थागत छाप आज भी मौजूद है।',
      es: 'Mediante registros, tesoro público y calendario hiyrí, su huella institucional perdura.',
      ru: 'Его институциональное наследие сохранилось в традициях управления и календаре хиджры.',
      zh: '通过财政登记、行政问责与伊斯兰历，他留下了持久的制度印记。',
      ar: 'بقي أثره المؤسسي حاضرًا من خلال الدواوين والتنظيم المالي والتقويم الهجري.',
      fr: 'Par les registres, le trésor et le calendrier hégirien, son empreinte institutionnelle perdure.',
      pt: 'Por meio dos registros, tesouro e calendário islâmico, sua marca institucional permanece.',
      de: 'Über Register, Staatskasse und Hidschra-Kalender wirkt sein institutionelles Erbe fort.',
      ja: '台帳・国庫制度・ヒジュラ暦を通じて、彼の制度的遺産は長く残っている。',
      ko: '장부 제도·국고·히즈라력을 통해 그의 제도적 유산이 오래 남았다.'
    }
  }
};

export const BATCH_9A_DEEP_PROFILES: Record<string, PersonalityDeepProfile> = {
  'pers-hammurabi': {
    archetype: 'political_leader',
    isLiving: false,
    openingHook: {
      bn: 'প্রায় চার হাজার বছর আগে, যখন অধিকাংশ সমাজে নিয়ম ছিল কেবল মুখের কথা—তখন ব্যাবিলনের এক রাজা প্রায় ২৮২টি আইন কালো পাথরে খোদাই করে জনসমক্ষে রেখেছিলেন। তাঁর নাম হাম্মুরাবি।',
      en: 'Nearly 4,000 years ago, when most rules existed only by word of mouth, a king of Babylon carved about 282 laws onto tall stone pillars in public view. His name was Hammurabi.',
      hi: 'लगभग 4,000 साल पहले, जब अधिकतर नियम केवल मौखिक थे, बेबीलोन के एक राजा ने लगभग 282 कानून पत्थर पर खुदवाकर सामने रखे—वे थे हम्मुराबी।',
      es: 'Hace casi 4.000 años, cuando las normas solían ser orales, un rey de Babilonia grabó unas 282 leyes en piedra a la vista pública: Hammurabi.',
      ru: 'Почти 4000 лет назад, когда правила чаще передавались устно, царь Вавилона высек около 282 законов на каменных стелах. Это был Хаммурапи.',
      zh: '近四千年前，当大多数规则仍靠口耳相传时，一位巴比伦国王将约282条法律刻在高耸的石碑上公之于众。他就是汉谟拉比。',
      ar: 'قبل نحو 4000 عام، حين كانت القواعد شفوية في الغالب، نقش ملك بابل قرابة 282 قانونًا على مسلة حجرية أمام الناس: إنه حمورابي.',
      fr: 'Il y a près de 4 000 ans, un roi de Babylone fit graver environ 282 lois sur une stèle visible de tous : Hammourabi.',
      pt: 'Há quase 4.000 anos, um rei da Babilônia mandou gravar cerca de 282 leis em pedra diante do público: Hamurabi.',
      de: 'Vor fast 4.000 Jahren ließ ein König von Babylon rund 282 Gesetze öffentlich in Stein meißeln: Hammurapi.',
      ja: '約4000年前、慣習が口伝えだった時代に、約282条の法を石碑に刻んで公開したバビロン王がいた。ハンムラビである。',
      ko: '약 4,000년 전, 규칙이 주로 구전되던 시절에 약 282조의 법을 석비에 새겨 공개한 바빌론 왕이 있었다. 함무라비다.'
    },
    whyImportant: {
      bn: 'লিখিত আইন প্রকাশের মাধ্যমে শাসকের ইচ্ছার বদলে একটি নির্দিষ্ট নিয়মের আওতায় সমাজ চালানোর প্রাচীনতম নিদর্শনগুলোর একটি তৈরি করেছিলেন তিনি।',
      en: 'By publishing written rules in stone, his reign produced one of the clearest surviving records of ancient law and daily life.',
      hi: 'लिखित कानूनों के कारण उनका शासन प्राचीन न्याय और रोज़मर्रा के जीवन का महत्वपूर्ण दस्तावेज़ बन गया।',
      es: 'Al publicar leyes escritas, dejó uno de los testimonios más claros del derecho antiguo.',
      ru: 'Записав законы на камне, он оставил один из важнейших памятников древнего права.',
      zh: '他的石碑法典为研究古代法律、贸易与家庭生活留下了珍贵记录。',
      ar: 'قدّمت مسلته أحد أوضح الوثائق الباقية عن القانون والحياة اليومية في العالم القديم.',
      fr: 'Sa stèle offre l’un des plus clairs témoignages du droit et de la vie antique.',
      pt: 'Sua estela preserva um dos registros mais claros do direito e do cotidiano antigos.',
      de: 'Seine Stele zählt zu den wichtigsten erhaltenen Zeugnissen antiken Rechts.',
      ja: '彼の石碑は、古代の法や日常生活を知る最も明確な資料のひとつとなった。',
      ko: '그의 석비는 고대 법과 일상을 보여주는 가장 뚜렷한 기록 중 하나다.'
    },
    lifeStory: {
      bn: 'খ্রি.পূ. ১৭৯২ সালে ব্যাবিলনের সিংহাসনে বসার সময় তাঁর রাজ্য ছিল ছোট একটি নগর-রাজ্য। কূটনীতি, মিত্রতা ও ধারাবাহিক যুদ্ধের মাধ্যমে তিনি খ্রি.পূ. ১৭৫৫ সালের মধ্যে প্রায় পুরো মেসোপটেমিয়া একত্র করেন।\n\nশাসনব্যবস্থায় তিনি সেচ-খাল সংস্কার করেন, কর ও বাণিজ্য নিয়ন্ত্রণ করেন এবং প্রজাদের বিবাদ মীমাংসার জন্য আইনগুলো খোদাই করে স্তম্ভে স্থাপন করেন।',
      en: 'When Hammurabi took Babylon’s throne in 1792 BCE, it was a modest city-state. Through patient alliances and military campaigns, he united much of Mesopotamia by around 1755 BCE.\n\nHe repaired canals, managed trade and taxation closely, and inscribed his famous law collection onto diorite steles placed in key cities.',
      hi: '1792 ई.पू. में गद्दी संभालते समय बेबीलोन एक छोटा नगर था। कूटनीति और युद्धों से उन्होंने 1755 ई.पू. तक मेसोपोटामिया को एक किया।\n\nउन्होंने नहरें सुधारीं, कर व व्यापार को नियंत्रित किया और काले पत्थर के स्तंभों पर कानून खुदवाए।',
      es: 'Al subir al trono en 1792 a. C., Babilonia era pequeña. Con alianzas y guerras unificó gran parte de Mesopotamia hacia 1755 a. C.\n\nReparó canales, reguló el comercio y grabó sus leyes en estelas de diorita.',
      ru: 'В 1792 г. до н. э. Вавилон был небольшим городом. К 1755 г. до н. э. Хаммурапи объединил большую часть Месопотамии.\n\nОн чинил каналы, упорядочил налоги и высек свод законов на базальтовых стелах.',
      zh: '公元前1792年即位时，巴比伦只是小城邦。通过外交与征战，他于前1755年左右统一了大片两河流域。\n\n他修缮水渠、整顿贸易税收，并将法典刻在玄武岩石碑上立于各城。',
      ar: 'عندما تولى الحكم عام 1792 ق.م كانت بابل دولة مدينة صغيرة، ثم وحّد معظم بلاد الرافدين نحو عام 1755 ق.م.\n\nأصلح القنوات ونظّم التجارة والضرائب ونقش شريعته على مسلات حجرية.',
      fr: 'En 1792 av. J.-C., Babylone était modeste. Par alliances et campagnes, il unifia la Mésopotamie vers 1755 av. J.-C.\n\nIl entretint les canaux, régula le commerce et fit graver ses lois sur des stèles.',
      pt: 'Em 1792 a.C., a Babilônia era pequena. Com alianças e campanhas, ele unificou boa parte da Mesopotâmia por volta de 1755 a.C.\n\nCuidou dos canais, regulou impostos e gravou suas leis em pedra.',
      de: '1792 v. Chr. war Babylon ein kleiner Stadtstaat. Durch Bündnisse und Kriege einte er bis 1755 v. Chr. weite Teile Mesopotamiens.\n\nEr pflegte Kanäle, regelte Abgaben und ließ Gesetze auf Stelen einmeißeln.',
      ja: '前1792年の即位時、バビロンは小都市だった。外交と遠征を重ね、前1755年頃にメソポタミアを統合した。\n\n運河を整備し商業を管理し、有名な法典を石碑に刻んで各地に立てた。',
      ko: '기원전 1792년 즉위 당시 바빌론은 작은 도시국가였으나 동맹과 전쟁을 거쳐 기원전 1755년경 메소포타미아 대부분을 통합했다.\n\n수로를 정비하고 무역을 관리했으며 법전을 석비에 새겨 세웠다.'
    },
    worldview: {
      bn: 'সমাজে শক্তিশালী যেন দুর্বলকে ইচ্ছেমতো শোষণ করতে না পারে, তাই পরিষ্কার লিখিত নিয়ম ও কঠোর শাস্তি থাকা দরকার—যদিও সেই নিয়ম শ্রেণিভেদে সমান ছিল না।',
      en: 'Publicly written rules and stern penalties should maintain order—though within a strict social hierarchy.',
      hi: 'लिखित नियम और कड़े दंड समाज में व्यवस्था बनाए रखते हैं, भले ही सामाजिक स्तर के अनुसार नियम अलग थे।',
      es: 'Las reglas escritas y penas firmes sostienen el orden, aunque dentro de una jerarquía social estricta.',
      ru: 'Писаный закон и суровое наказание держат порядок, хотя и в рамках жёсткой иерархии.',
      zh: '通过公开成文法与严厉刑罚维持社会秩序，但仍严格遵循等级制度。',
      ar: 'القانون المكتوب والعقوبة الحازمة يحفظان النظام، وإن كان ذلك ضمن تدرج طبقي واضح.',
      fr: 'Des règles écrites et des peines strictes maintiennent l’ordre, au sein d’une hiérarchie sociale.',
      pt: 'Leis escritas e penas firmes mantêm a ordem, embora dentro de uma hierarquia rígida.',
      de: 'Öffentliche Gesetze und harte Strafen sichern Ordnung — jedoch in einer strengen Ständegesellschaft.',
      ja: '成文法と厳罰で秩序を保つ発想だが、身分秩序が前提にあった。',
      ko: '성문법과 엄격한 처벌로 질서를 유지하되 신분 질서를 전제로 했다.'
    },
    signatureWorks: {
      bn: ['হাম্মুরাবির আইন-সংহিতা (লুভর জাদুঘরে সংরক্ষিত স্তম্ভ)', 'ব্যাবিলনের সেচ ও প্রশাসনিক নেটওয়ার্ক'],
      en: ['Stele of the Code of Hammurabi (now in the Louvre)', 'Babylonian canal and tax administration'],
      hi: ['हम्मुराबी की कानून-संहिता (लूव्र संग्रहालय)', 'बेबीलोन की सिंचाई व कर व्यवस्था'],
      es: ['Estela del Código de Hammurabi (Museo del Louvre)', 'Red de canales y tributos babilónicos'],
      ru: ['Стела с Кодексом Хаммурапи (Лувр)', 'Система каналов и налогов Вавилона'],
      zh: ['《汉谟拉比法典》石碑（现藏卢浮宫）', '巴比伦运河与税收管理体系'],
      ar: ['مسلة شريعة حمورابي (متحف اللوفر)', 'شبكة الري والإدارة البابلية'],
      fr: ['Stèle du Code d’Hammourabi (Louvre)', 'Réseau d’irrigation et fiscalité babyloniens'],
      pt: ['Estela do Código de Hamurabi (Louvre)', 'Rede de canais e tributos babilônicos'],
      de: ['Stele des Codex Hammurapi (Louvre)', 'Babylonisches Kanal- und Steuersystem'],
      ja: ['ハンムラビ法典碑（ルーヴル美術館蔵）', 'バビロンの灌漑・税制網'],
      ko: ['함무라비 법전 석비(루브르 박물관 소장)', '바빌론 운하 및 조세 행정망']
    },
    societalImpact: {
      bn: 'চুক্তি, ঋণ, ক্ষতিপূরণ, পারিবারিক অধিকার ও দায়বদ্ধতার ধারণাগুলো কীভাবে লিখিতভাবে সংরক্ষণ করা যায়, তার প্রথম দিকের বড় উদাহরণ এই সংহিতা।',
      en: 'It gave later historians an unprecedented view of contracts, family law, medical liability, and trade in Bronze Age cities.',
      hi: 'इस संहिता ने अनुबंध, परिवार कानून और व्यापार के शुरुआती लिखित नियमों को समझने में बड़ी मदद की।',
      es: 'Mostró cómo se regulaban contratos, familia, deudas y comercio en la Edad del Bronce.',
      ru: 'Он показал устройство договоров, семьи и торговли в городах бронзового века.',
      zh: '它系统展现了青铜时代城市的契约、借贷、婚姻与商业规范。',
      ar: 'أبرزت كيف نُظّمت العقود والأسرة والديون والتجارة في مدن العصر البرونزي.',
      fr: 'Il éclaire la gestion des contrats, des dettes et de la famille à l’âge du bronze.',
      pt: 'Mostrou como funcionavam contratos, família, dívidas e comércio na Idade do Bronze.',
      de: 'Er zeigt Verträge, Schulden, Familienrecht und Handel in der Bronzezeit.',
      ja: '青銅器時代の契約・負債・家族・商業規範を具体的に今へ伝えた。',
      ko: '청동기 시대 도시의 계약·채무·가족·무역 규범을 선명하게 보여 준다.'
    },
    relevanceToday: {
      bn: 'লিখিত আইন থাকাই যথেষ্ট নয়—সেই আইন সবার জন্য সমান ও মানবিক কি না, আজও সেটাই ন্যায়বিচারের আসল পরীক্ষা।',
      en: 'Today it reminds us that publishing laws is only the first step; real justice also requires equality before the law.',
      hi: 'आज यह याद दिलाता है कि कानून लिखना पहला कदम है—असली न्याय के लिए सबके लिए समानता ज़रूरी है।',
      es: 'Hoy recuerda que escribir leyes no basta: la justicia exige igualdad ante la ley.',
      ru: 'Сегодня он напоминает: одного текста закона мало — нужно равенство перед ним.',
      zh: '今天它提醒我们：有法可依只是第一步，真正的公正还需要法律面前人人平等。',
      ar: 'يذكّرنا اليوم بأن نشر القوانين وحده لا يكفي، بل لا بد من المساواة أمامها.',
      fr: 'Il rappelle qu’écrire la loi ne suffit pas : la justice exige l’égalité devant elle.',
      pt: 'Hoje lembra que escrever leis não basta: justiça exige igualdade perante a lei.',
      de: 'Er erinnert daran, dass geschriebene Gesetze erst der Anfang sind — Gerechtigkeit braucht Gleichheit.',
      ja: '法を文字にすること以上に、法の下の平等こそが公正の鍵だと考えさせる。',
      ko: '법을 기록하는 것만으로는 충분하지 않으며, 법 앞의 평등이 진짜 정의임을 일깨운다.'
    },
    controversySummary: {
      bn: 'আইনে ধনী ও দাসের মধ্যে বড় বৈষম্য ছিল, আর "চোখের বদলে চোখ" নীতি মূলত সমান সামাজিক শ্রেণির ক্ষেত্রেই প্রযোজ্য হতো। তাছাড়া এটি আগের সুমেরীয় আইনগুলোর চেয়ে পুরোনো নয়।',
      en: 'Penalties favored elites over commoners and enslaved people, and the famous "eye for an eye" rule mainly applied between social equals. It was also preceded by earlier Sumerian codes.',
      hi: 'सज़ाएँ कुलीन और आम लोगों में भेद करती थीं, और यह संहिता पहले के सुमेरियाई कानूनों पर आधारित थी।',
      es: 'Las penas discriminaban por clase social y el código seguía ejemplos sumerios previos.',
      ru: 'Наказания различались по сословиям, а сам свод опирался на ранние шумерские законы.',
      zh: '刑罚存在明显阶级差异，“以眼还眼”主要适用于同阶层之间，且并非最早的成文法。',
      ar: 'تفاوتت العقوبات حسب الطبقة الاجتماعية، ولم تكن أول شريعة مكتوبة بل سبقتها شرائع سومرية.',
      fr: 'Les peines variaient selon la classe sociale et des codes sumériens plus anciens existaient déjà.',
      pt: 'As punições variavam conforme a classe social, e códigos sumérios já existiam antes.',
      de: 'Strafen hingen vom Stand ab, und ältere sumerische Gesetzbücher gingen dem Codex voraus.',
      ja: '身分差のある刑罰で、より古いシュメール法典がすでに存在していた。',
      ko: '신분에 따라 형벌이 달랐으며, 더 이른 수메르 법전이 이미 존재했다.'
    },
    timeline: [
      { year: '1792 BCE', event: { bn: 'হাম্মুরাবি ব্যাবিলনের সিংহাসনে আরোহণ করেন।', en: 'Hammurabi becomes King of Babylon.', hi: 'हम्मुराबी बेबीलोन के राजा बने।', es: 'Hammurabi sube al trono de Babilonia.', ru: 'Хаммурапи становится царём Вавилона.', zh: '汉谟拉比即位巴比伦王。', ar: 'تولى حمورابي عرش بابل.', fr: 'Hammourabi monte sur le trône de Babylone.', pt: 'Hamurabi assume o trono da Babilônia.', de: 'Hammurapi wird König von Babylon.', ja: 'ハンムラビがバビロン王に即位。', ko: '함무라비가 바빌론 왕으로 즉위.' } },
      { year: 'c. 1755 BCE', event: { bn: 'মেসোপটেমিয়ার অধিকাংশ অঞ্চল ঐক্যবদ্ধ করেন ও আইন-সংহিতা খোদাই করান।', en: 'Unifies Mesopotamia and sets up inscribed law steles.', hi: 'मेसोपोटामिया को एक किया और कानून स्तंभ बनवाए।', es: 'Unifica Mesopotamia y levanta las estelas legales.', ru: 'Объединяет Месопотамию и ставит стелы законов.', zh: '统一两河流域并立下法典石碑。', ar: 'يوحد بلاد الرافدين وينقش مسلة الشريعة.', fr: 'Unifie la Mésopotamie et érige la stèle.', pt: 'Unifica a Mesopotâmia e ergue a estela.', de: 'Eint Mesopotamien und errichtet Gesetzesstelen.', ja: 'メソポタミアを統合し法典碑を建立。', ko: '메소포타미아를 통합하고 법전 석비를 세움.' } },
      { year: '1901 CE', event: { bn: 'সুসা (বর্তমান ইরান) থেকে ফরাসি প্রত্নতাত্ত্বিকেরা মূল কালো স্তম্ভটি উদ্ধার করেন।', en: 'Main black diorite stele rediscovered at Susa (modern Iran).', hi: 'सूसा (ईरान) से मुख्य पत्थर स्तंभ की पुनः खोज।', es: 'Hallazgo de la estela principal en Susa (Irán).', ru: 'В Сузах (Иран) найдена главная стела.', zh: '法国考古队在伊朗苏萨出土法典主石碑。', ar: 'العثور على المسلة الرئيسة في سوسة بإيران.', fr: 'Redécouverte de la stèle principale à Suse.', pt: 'Redescoberta da estela principal em Susa.', de: 'Wiederentdeckung der Hauptstele in Susa.', ja: 'イランのスサ遺跡で法典碑が発掘される。', ko: '이란 수사 유적에서 주요 법전 석비 발견.' } }
    ],
    lessonsLearned: {
      bn: ['নিয়ম পরিষ্কারভাবে লিখে রাখলে সমাজে স্বচ্ছতা বাড়ে।', 'শুধু কঠোর শাস্তি নয়, সবার জন্য সমান বিচারই প্রকৃত ন্যায়।'],
      en: ['Written rules reduce confusion and arbitrary judgment.', 'True fairness requires equal treatment, not just harsh penalties.'],
      hi: ['लिखित नियम भ्रम और मनमाने निर्णयों को कम करते हैं।', 'असली न्याय के लिए कठोर दंड से ज़्यादा समानता ज़रूरी है।'],
      es: ['Las reglas escritas reducen el arbitrio.', 'La justicia real requiere igualdad, no solo castigo severo.'],
      ru: ['Писаные правила уменьшают произвол.', 'Справедливость требует равенства, а не лишь суровости.'],
      zh: ['公开规则能减少随意裁断。', '真正的公平依靠平等，而非单靠严刑。'],
      ar: ['القواعد المكتوبة تقلل العشوائية.', 'العدل الحقيقي يقوم على المساواة لا القسوة وحدها.'],
      fr: ['Des règles écrites limitent l’arbitraire.', 'La vraie justice exige l’égalité, pas seulement la sévérité.'],
      pt: ['Leis escritas reduzem o arbítrio.', 'Justiça real exige igualdade, não só punição dura.'],
      de: ['Schriftliche Regeln mindern Willkür.', 'Gerechtigkeit braucht Gleichheit, nicht nur Härte.'],
      ja: ['成文の決まりは恣意的な判断を減らす。', '厳罰よりも平等こそが真の公正につながる。'],
      ko: ['성문 규칙은 자의적 판단을 줄여 준다.', '진짜 정의는 엄벌보다 평등을 필요로 한다.']
    },
    relatedPeople: {
      bn: ['সাইরাস দ্য গ্রেট', 'নেপোলিয়ন বোনাপার্ট'],
      en: ['Cyrus the Great', 'Napoleon Bonaparte'],
      hi: ['साइरस महान', 'नेपोलियन बोनापार्ट'],
      es: ['Ciro el Grande', 'Napoleón Bonaparte'],
      ru: ['Кир Великий', 'Наполеон Бонапарт'],
      zh: ['居鲁士大帝', '拿破仑'],
      ar: ['كورش الكبير', 'نابليون بونابرت'],
      fr: ['Cyrus le Grand', 'Napoléon Bonaparte'],
      pt: ['Ciro, o Grande', 'Napoleão Bonaparte'],
      de: ['Kyros der Große', 'Napoleon Bonaparte'],
      ja: ['キュロス2世', 'ナポレオン'],
      ko: ['키루스 대왕', '나폴레옹']
    },
    relatedBooks: {
      bn: ['হাম্মুরাবির আইন-সংহিতা (অনুবাদ)'],
      en: ['The Code of Hammurabi (Translations)'],
      hi: ['हम्मुराबी की संहिता'],
      es: ['El Código de Hammurabi'],
      ru: ['Законы Хаммурапи'],
      zh: ['《汉谟拉比法典》'],
      ar: ['شريعة حمورابي'],
      fr: ['Le Code d’Hammourabi'],
      pt: ['O Código de Hamurabi'],
      de: ['Der Codex Hammurapi'],
      ja: ['『ハンムラビ法典』'],
      ko: ['『함무라비 법전』']
    },
    relatedTopics: {
      bn: ['প্রাচীন আইনব্যবস্থা', 'মেসোপটেমিয়া', 'ব্যাবিলন'],
      en: ['Ancient Law', 'Mesopotamia', 'Babylon'],
      hi: ['प्राचीन कानून', 'मेसोपोटामिया', 'बेबीलोन'],
      es: ['Derecho antiguo', 'Mesopotamia', 'Babilonia'],
      ru: ['Древнее право', 'Месопотамия', 'Вавилон'],
      zh: ['古代法制', '两河流域', '巴比伦'],
      ar: ['القانون القديم', 'بلاد الرافدين', 'بابل'],
      fr: ['Droit antique', 'Mésopotamie', 'Babylone'],
      pt: ['Direito antigo', 'Mesopotâmia', 'Babilônia'],
      de: ['Antikes Recht', 'Mesopotamien', 'Babylon'],
      ja: ['古代法', 'メソポタミア', 'バビロン'],
      ko: ['고대 법', '메소포타미아', '바빌론']
    },
    sources: [
      { title: 'Hammurabi — King of Babylon', authorOrOrg: 'Encyclopædia Britannica', url: 'https://www.britannica.com/biography/Hammurabi', verifiedDate: VDATE, note: { bn: 'শাসনকাল ও আইন-সংহিতার ঐতিহাসিক তথ্য যাচাইকৃত।', en: 'Verified reign and law code facts.' } },
      { title: 'Hammurabi — Overview', authorOrOrg: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Hammurabi', verifiedDate: VDATE, note: { bn: 'শ্রেণিভিত্তিক শাস্তি ও পূর্ববর্তী সুমেরীয় আইনের উল্লেখ যাচাইকৃত।', en: 'Cross-checked social hierarchy and earlier codes.' } }
    ]
  },

  'pers-cyrus': {
    archetype: 'political_leader',
    isLiving: false,
    openingHook: {
      bn: 'খ্রি.পূ. ৫৩৯ সালে ব্যাবিলন জয় করে নতুন সম্রাট ধ্বংসের বদলে স্থানীয় দেবালয় ও নির্বাসিত মানুষদের নিজ দেশে ফেরার অনুমতি দিলেন। তিনি সাইরাস দ্য গ্রেট—যাঁর বাস্তব কৌশল ও প্রশংসিত ভাবমূর্তি দুই-ই ইতিহাসে আলোচিত।',
      en: 'When Cyrus entered Babylon in 539 BCE, he chose to restore local temples and allow exiled communities to return home. That pragmatic decision shaped how empires thought about governing diverse peoples.',
      hi: '539 ई.पू. में बेबीलोन जीतने के बाद साइरस ने विनाश की जगह स्थानीय मंदिर बहाल किए और निर्वासित लोगों को घर लौटने दिया।',
      es: 'Al entrar en Babilonia en 539 a. C., Ciro restauró templos locales y permitió regresar a pueblos exiliados.',
      ru: 'Заняв Вавилон в 539 г. до н. э., Кир сохранил храмы и отпустил изгнанников домой.',
      zh: '公元前539年攻占巴比伦后，居鲁士没有毁城，反而修缮神庙并放流亡族群返乡。',
      ar: 'عند دخوله بابل عام 539 ق.م، أعاد كورش المعابد المحلية وسمح للمنفيين بالعودة إلى أوطانهم.',
      fr: 'En entrant à Babylone en 539 av. J.-C., Cyrus restaura les temples et laissa les exilés rentrer chez eux.',
      pt: 'Ao entrar na Babilônia em 539 a.C., Ciro restaurou templos e permitiu o retorno de exilados.',
      de: 'Als Kyros 539 v. Chr. Babylon einnahm, stellte er Tempel wieder her und ließ Verbannte heimkehren.',
      ja: '前539年にバビロンへ入城した際、キュロスは神殿を守り捕囚民の帰還を認めた。',
      ko: '기원전 539년 바빌론에 입성한 키루스는 신전을 보존하고 유배민의 귀환을 허락했다.'
    },
    whyImportant: {
      bn: 'বিভিন্ন ভাষা ও ধর্মের বিশাল এলাকা জোর করে একরকম করার চেষ্টা না করে স্থানীয় শাসকদের মাধ্যমে পরিচালনা করার একটি কার্যকর মডেল দেখিয়েছিলেন তিনি।',
      en: 'He pioneered an empire model built on local autonomy and cooperation rather than forced cultural erasure.',
      hi: 'उन्होंने विविध धर्मों वाले विशाल साम्राज्य को स्थानीय स्वायत्तता के साथ चलाने का मॉडल दिखाया।',
      es: 'Mostró un modelo imperial basado en autonomía local y cooperación.',
      ru: 'Он показал модель империи, опиравшейся на местные обычаи и автономию.',
      zh: '他开创了依靠地方自治而非强行同化来治理多民族帝国的模式。',
      ar: 'قدّم نموذجًا لإمبراطورية تقوم على الحكم المحلي والتعايش بدل الطمس القسري.',
      fr: 'Il inventa un modèle impérial fondé sur l’autonomie locale plutôt que l’assimilation forcée.',
      pt: 'Criou um modelo imperial baseado em autonomia local em vez de assimilação forçada.',
      de: 'Er zeigte ein Reichsmodell mit lokaler Autonomie statt erzwungener Vereinheitlichung.',
      ja: '画一的な同化を強いるのではなく、地方の自治を生かす帝国運営を示した。',
      ko: '강제 동화 대신 지역 자치에 기대어 다민족 제국을 다스리는 본보기를 보였다.'
    },
    lifeStory: {
      bn: 'খ্রি.পূ. ৫৫০ সালে মিডিয়া জয় করে তিনি পারস্যের আখেমেনিড সাম্রাজ্যের ভিত্তি গড়েন। এরপর একে একে লিডিয়া ও ব্যাবিলন জয় করেন।\n\nব্যাবিলন জয়ের পর তিনি নির্বাসিত ইহুদিদের জেরুজালেমে ফিরে যেতে দেন। খ্রি.পূ. ৫৩০ সালে মধ্য এশিয়ার অভিযানে তিনি নিহত হন।',
      en: 'After conquering Media around 550 BCE, Cyrus absorbed Lydia and then Babylon in 539 BCE—forming the largest empire the ancient Near East had yet seen.\n\nHe is remembered in Jewish scripture for allowing exiled Jews to rebuild Jerusalem’s temple. He died on campaign in Central Asia around 530 BCE.',
      hi: 'लगभग 550 ई.पू. में मीडिया पर विजय के बाद उन्होंने लीडिया और 539 ई.पू. में बेबीलोन जीता।\n\nयहूदी ग्रंथों में उन्हें यरुशलम लौटने की अनुमति के लिए याद किया जाता है। 530 ई.पू. में वे युद्ध अभियान के दौरान मारे गए।',
      es: 'Tras someter Media (550 a. C.), conquistó Lidia y Babilonia (539 a. C.).\n\nLos textos judíos destacan que permitió volver a Jerusalén. Murió en campaña hacia 530 a. C.',
      ru: 'Победив Мидию (550 г. до н. э.), он присоединил Лидию и Вавилон (539 г. до н. э.).\n\nОн позволил иудеям вернуться в Иерусалим и погиб в походе около 530 г. до н. э.',
      zh: '约公元前550年征服米底后，他又相继灭吕底亚与巴比伦。\n\n他允许犹太人重返耶路撒冷重建圣殿，约公元前530年死于中亚远征。',
      ar: 'بعد هزيمة ميديا نحو 550 ق.م، ضمّ ليديا وبابل عام 539 ق.م.\n\nسمح لليهود بالعودة إلى القدس، وتوفي أثناء حملة عسكرية نحو 530 ق.م.',
      fr: 'Après la Médie (550 av. J.-C.), il conquit la Lydie puis Babylone (539 av. J.-C.).\n\nIl autorisa les Juifs à rentrer à Jérusalem et mourut en campagne vers 530 av. J.-C.',
      pt: 'Após vencer a Média (550 a.C.), anexou Lídia e Babilônia (539 a.C.).\n\nPermitiu o retorno dos judeus a Jerusalém e morreu em campanha por volta de 530 a.C.',
      de: 'Nach dem Sieg über Medien (550 v. Chr.) unterwarf er Lydien und Babylon (539 v. Chr.).\n\nEr erlaubte Juden die Rückkehr nach Jerusalem und starb um 530 v. Chr. auf einem Feldzug.',
      ja: '前550年頃にメディアを破り、リュディアとバビロンを併合した。\n\nユダヤ人のエルサレム帰還を許し、前530年頃に中央アジア遠征で没した。',
      ko: '기원전 550년경 메디아를 제압한 뒤 리디아와 바빌론을 병합했다.\n\n유대인의 예루살렘 귀환을 허용했고 기원전 530년경 원정 중 사망했다.'
    },
    worldview: {
      bn: 'মানুষকে নিজস্ব ধর্ম ও সংস্কৃতি পালনের সুযোগ দিলে শাসন ব্যবস্থা অনেক বেশি স্থিতিশীল ও গ্রহণযোগ্য হয়।',
      en: 'A diverse realm stays stronger when subjects keep their customs and dignity.',
      hi: 'लोगों को अपने रीति-रिवाज निभाने देने से शासन अधिक स्थिर रहता है।',
      es: 'Un imperio diverso es más estable si respeta las costumbres locales.',
      ru: 'Империя устойчивее, когда народы сохраняют свои обычаи.',
      zh: '尊重各族信仰与习俗，比强行镇压更能维持长久稳定。',
      ar: 'تزداد الدولة استقرارًا حين تحترم أديان الناس وتقاليدهم المحلية.',
      fr: 'Un empire dure davantage lorsqu’il respecte les coutumes de ses peuples.',
      pt: 'Um império é mais estável quando respeita tradições locais.',
      de: 'Vielfalt zu respektieren sichert Herrschaft besser als Zwang.',
      ja: '各地の信仰や慣習を尊重した方が統治は安定する。',
      ko: '지역의 신앙과 관습을 존중할 때 통치가 더 안정된다.'
    },
    signatureWorks: {
      bn: ['আখেমেনিড পারস্য সাম্রাজ্য', 'সাইরাস সিলিন্ডার (ব্রিটিশ মিউজিয়ামে সংরক্ষিত)'],
      en: ['Achaemenid Persian Empire', 'The Cyrus Cylinder (British Museum)'],
      hi: ['हखामनी फारसी साम्राज्य', 'साइरस सिलेंडर (ब्रिटिश म्यूज़ियम)'],
      es: ['Imperio persa aqueménida', 'Cilindro de Ciro (Museo Británico)'],
      ru: ['Держава Ахеменидов', 'Цилиндр Кира (Британский музей)'],
      zh: ['阿契美尼德波斯帝国', '居鲁士圆柱（大英博物馆藏）'],
      ar: ['الإمبراطورية الأخمينية', 'أسطوانة كورش (المتحف البريطاني)'],
      fr: ['Empire achéménide', 'Cylindre de Cyrus (British Museum)'],
      pt: ['Império Aquemênida', 'Cilindro de Ciro (Museu Britânico)'],
      de: ['Achämenidenreich', 'Kyros-Zylinder (Britisches Museum)'],
      ja: ['アケメネス朝ペルシア帝国', 'キュロス・シリンダー（大英博物館蔵）'],
      ko: ['아케메네스 페르시아 제국', '키루스 원통(대영박물관 소장)']
    },
    societalImpact: {
      bn: 'পরবর্তী অনেক সাম্রাজ্য—এমনকি আলেকজান্ডারও—তাঁর প্রশাসনিক রীতি ও পাসারগাদাইয়ের সমাধির প্রতি সম্মান দেখিয়েছিলেন।',
      en: 'His governance influenced later empires across Persia, Greece, and the Mediterranean—even Alexander honored his tomb.',
      hi: 'उनकी नीति ने बाद के कई साम्राज्यों को प्रभावित किया; सिकंदर ने भी उनकी कब्र का सम्मान किया।',
      es: 'Su modelo influyó en imperios posteriores; incluso Alejandro respetó su tumba.',
      ru: 'Его опыт повлиял на поздние империи; даже Александр почтил его гробницу.',
      zh: '他的治理理念影响后世诸多帝国，连亚历山大大帝也曾凭吊其陵墓。',
      ar: 'أثّر أسلوبه في إمبراطوريات لاحقة، حتى إن الإسكندر أبدى احترامًا لضريحه.',
      fr: 'Son modèle influença les empires suivants ; même Alexandre honora sa tombe.',
      pt: 'Seu modelo influenciou impérios futuros; até Alexandre respeitou seu túmulo.',
      de: 'Sein Stil prägte spätere Reiche; sogar Alexander ehrte sein Grab.',
      ja: '後の諸帝国に影響を与え、アレクサンドロス大王も彼の墓に敬意を示した。',
      ko: '그의 통치 방식은 후대 제국에 영향을 주었고 알렉산드로스도 그의 무덤에 경의를 표했다.'
    },
    relevanceToday: {
      bn: 'বহু ধর্ম ও সংস্কৃতির সমাজে পারস্পরিক সহাবস্থান যে বাস্তবসম্মত ও উপকারী—সাইরাসের ইতিহাস আজও সেদিকে ইঙ্গিত করে, তবে বাড়তি অতিরঞ্জন ছাড়াই।',
      en: 'His record offers practical lessons on pluralism—best appreciated honestly, without turning ancient decrees into modern slogans.',
      hi: 'उनका इतिहास बहुसंस्कृतिवाद पर व्यावहारिक सबक देता है—अतिरंजना से बचकर।',
      es: 'Su historia aporta lecciones sobre pluralismo, sin exagerar su carácter moderno.',
      ru: 'Его опыт учит уважению к многообразию без лишней идеализации.',
      zh: '他的历史为多元共处提供启示，但也提醒我们避免以现代口号过度拔高古人。',
      ar: 'يقدم تجربته درسًا واقعيًا في التعددية دون مبالغة أو إسقاط عصري.',
      fr: 'Son exemple nourrit la réflexion sur le pluralisme, sans anachronique idéalisation.',
      pt: 'Seu exemplo traz lições de pluralismo sem exageros modernos.',
      de: 'Er lehrt praktischen Umgang mit Vielfalt — ohne unhistorische Überhöhung.',
      ja: '過度な美化を避けつつも、多様性との向き合い方を示す好例となる。',
      ko: '지나친 미화를 피하면서도 다문화 공존을 고민하게 하는 사례다.'
    },
    controversySummary: {
      bn: 'সাম্রাজ্যটি শান্তিপূর্ণভাবে নয়, যুদ্ধের মাধ্যমেই গড়ে উঠেছিল; আর "সাইরাস সিলিন্ডার" প্রথম মানবাধিকার সনদ—এ দাবিটি অনেক ইতিহাসবিদের কাছে অতিরঞ্জিত।',
      en: 'Conquest drove his empire’s growth, and calling the Cyrus Cylinder a modern "human rights charter" is rejected by many specialists as anachronistic.',
      hi: 'उनका विस्तार युद्धों से हुआ था, और साइरस सिलेंडर को पहला मानवाधिकार घोषणापत्र कहना विवादित है।',
      es: 'Expandió el poder por guerra y el Cilindro no era una carta moderna de derechos.',
      ru: 'Империя росла войнами, а Цилиндр Кира не был современной хартией прав.',
      zh: '帝国仍靠征服扩张；将居鲁士圆柱视作首部人权宪章在学界存在明显争议。',
      ar: 'قام التوسع على الحروب، ووصف الأسطوانة بأول وثيقة حقوق إنسان يراه كثيرون مبالغة.',
      fr: 'L’empire s’agrandit par la guerre et le Cylindre n’était pas une charte des droits humains.',
      pt: 'A expansão se deu por guerras, e o Cilindro não era uma carta de direitos moderna.',
      de: 'Eroberungen prägten den Aufstieg; der Zylinder war keine Menschenrechtserklärung.',
      ja: '拡大は武力征服によるもので、円筒印章を人権宣言と呼ぶ説には批判が多い。',
      ko: '제국은 정복 전쟁으로 확장되었고, 원통을 인권 선언으로 보는 시각에는 반론이 많다.'
    },
    timeline: [
      { year: 'c. 550 BCE', event: { bn: 'মিডিয়া জয় করে আখেমেনিড সাম্রাজ্যের সূচনা করেন।', en: 'Defeats Media and launches the Achaemenid Empire.', hi: 'मीडिया को हराकर हखामनी साम्राज्य की नींव रखी।', es: 'Vence a Media y funda el Imperio aqueménida.', ru: 'Побеждает Мидию и основывает державу.', zh: '击败米底，创立阿契美尼德帝国。', ar: 'ينتصر على ميديا ويؤسس الإمبراطورية الأخمينية.', fr: 'Bat les Mèdes et fonde l’Empire achéménide.', pt: 'Vence a Média e inicia o Império Aquemênida.', de: 'Besiegt Medien und gründet das Achämenidenreich.', ja: 'メディアを破りアケメネス朝を樹立。', ko: '메디아를 격파하고 아케메네스 제국을 세움.' } },
      { year: '539 BCE', event: { bn: 'ব্যাবিলন জয় করে নির্বাসিতদের নিজ দেশে ফেরার অনুমতি দেন।', en: 'Takes Babylon and issues decrees allowing exiles to return.', hi: 'बेबीलोन जीता और निर्वासितों की वापसी की अनुमति दी।', es: 'Conquista Babilonia y permite el retorno de exiliados.', ru: 'Занимает Вавилон и отпускает изгнанников.', zh: '攻占巴比伦并允流亡者返乡。', ar: 'يدخل بابل ويسمح بعودة المنفيين.', fr: 'Prend Babylone et autorise le retour des exilés.', pt: 'Toma a Babilônia e permite o retorno de exilados.', de: 'Nimmt Babylon ein und erlaubt Verbannten die Rückkehr.', ja: 'バビロンを征服し捕囚民の帰還を許可。', ko: '바빌론을 점령하고 유배민 귀환을 허락.' } },
      { year: 'c. 530 BCE', event: { bn: 'মধ্য এশিয়ার অভিযানে নিহত হন এবং পাসারগাদাইয়ে সমাহিত হন।', en: 'Dies on campaign in Central Asia; buried at Pasargadae.', hi: 'मध्य एशिया अभियान में मृत्यु और पसारगाडे में दफन।', es: 'Muere en Asia Central y es sepultado en Pasargada.', ru: 'Погибает в походе в Средней Азии.', zh: '死于中亚远征，葬于帕萨尔加德。', ar: 'توفي في حملة بآسيا الوسطى ودُفن في باسارغاد.', fr: 'Meurt en Asie centrale, inhumé à Pasargades.', pt: 'Morre em campanha na Ásia Central.', de: 'Fällt in Zentralasien und wird in Pasargadae bestattet.', ja: '中央アジア遠征で死去しパサルガダエに埋葬。', ko: '중앙아시아 원정 중 사망해 파사르가다에에 묻힘.' } }
    ],
    lessonsLearned: {
      bn: ['ভিন্ন মানুষের সম্মান রক্ষা করলে দীর্ঘমেয়াদি শান্তি সহজ হয়।', 'ইতিহাস পড়ার সময় প্রশংসা ও বাস্তব সমালোচনা—দুটিই দেখা উচিত।'],
      en: ['Respecting local identity builds steadier rule than fear alone.', 'Admiring a leader does not mean ignoring their wars or propaganda.'],
      hi: ['स्थानीय पहचान का सम्मान डर से अधिक स्थिरता देता है।', 'प्रशंसा के साथ-साथ ऐतिहासिक सच्चाई और युद्धों को भी देखना चाहिए।'],
      es: ['Respetar identidades locales da estabilidad.', 'Hay que valorar logros sin ocultar guerras ni propaganda.'],
      ru: ['Уважение к местным традициям устойчивее страха.', 'Важно видеть и заслуги, и реальную цену завоеваний.'],
      zh: ['尊重地方文化比单纯威吓更稳固。', '评价历史人物需兼顾政绩与征服现实。'],
      ar: ['احترام الهوية المحلية أكثر استقرارًا من الخوف.', 'القراءة المنصفة تجمع بين الإنجاز ونقد الحروب.'],
      fr: ['Le respect local stabilise mieux que la peur.', 'Il faut distinguer mérites réels et propagande.'],
      pt: ['Respeitar culturas locais traz mais estabilidade.', 'Avaliar líderes exige ver conquistas e limites.'],
      de: ['Respekt vor lokalen Traditionen schafft Halt.', 'Ehrliche Geschichte sieht Leistung und Krieg gleichermaßen.'],
      ja: ['恐怖よりも地域への敬意の方が統治は安定する。', '功績と征服の現実の両方を見る姿勢が大切だ。'],
      ko: ['두려움보다 지역에 대한 존중이 더 안정적인 통치를 만든다.', '업적과 정복의 현실을 함께 바라보아야 한다.']
    },
    relatedPeople: {
      bn: ['হাম্মুরাবি', 'নেপোলিয়ন বোনাপার্ট'],
      en: ['Hammurabi', 'Napoleon Bonaparte'],
      hi: ['हम्मुराबी', 'नेपोलियन बोनापार्ट'],
      es: ['Hammurabi', 'Napoleón Bonaparte'],
      ru: ['Хаммурапи', 'Наполеон Бонапарт'],
      zh: ['汉谟拉比', '拿破仑'],
      ar: ['حمورابي', 'نابليون بونابرت'],
      fr: ['Hammourabi', 'Napoléon Bonaparte'],
      pt: ['Hamurabi', 'Napoleão Bonaparte'],
      de: ['Hammurapi', 'Napoleon Bonaparte'],
      ja: ['ハンムラビ', 'ナポレオン'],
      ko: ['함무라비', '나폴레옹']
    },
    relatedBooks: {
      bn: ['Cyropaedia — জেনোফন'],
      en: ['Cyropaedia by Xenophon'],
      hi: ['साइरोपीडिया — ज़ेनोफोन'],
      es: ['Ciropedia — Jenofonte'],
      ru: ['Киропедия — Ксенофонт'],
      zh: ['《居鲁士的教育》——色诺芬'],
      ar: ['سيرة كورش — زينوفون'],
      fr: ['Cyropédie — Xénophon'],
      pt: ['Ciropédia — Xenofonte'],
      de: ['Kyrupädie — Xenophon'],
      ja: ['『キュロスの教育』クセノフォン'],
      ko: ['『키루스의 교육』 크세노폰']
    },
    relatedTopics: {
      bn: ['পারস্য সাম্রাজ্য', 'সাইরাস সিলিন্ডার', 'ধর্মীয় সহনশীলতা'],
      en: ['Persian Empire', 'Cyrus Cylinder', 'Religious Tolerance'],
      hi: ['फारसी साम्राज्य', 'साइरस सिलेंडर', 'धार्मिक सहिष्णुता'],
      es: ['Imperio persa', 'Cilindro de Ciro', 'Tolerancia religiosa'],
      ru: ['Персидская империя', 'Цилиндр Кира', 'Веротерпимость'],
      zh: ['波斯帝国', '居鲁士圆柱', '宗教宽容'],
      ar: ['الإمبراطورية الفارسية', 'أسطوانة كورش', 'التسامح الديني'],
      fr: ['Empire perse', 'Cylindre de Cyrus', 'Tolérance religieuse'],
      pt: ['Império Persa', 'Cilindro de Ciro', 'Tolerância religiosa'],
      de: ['Perserreich', 'Kyros-Zylinder', 'Religiöse Toleranz'],
      ja: ['ペルシア帝国', 'キュロス・シリンダー', '宗教的寛容'],
      ko: ['페르시아 제국', '키루스 원통', '종교적 관용']
    },
    sources: [
      { title: 'Cyrus the Great — King of Persia', authorOrOrg: 'Encyclopædia Britannica', url: 'https://www.britannica.com/biography/Cyrus-the-Great', verifiedDate: VDATE, note: { bn: 'সাম্রাজ্য বিস্তার ও ব্যাবিলন জয়ের বিবরণ যাচাইকৃত।', en: 'Verified empire founding and Babylon decree.' } },
      { title: 'Cyrus the Great — Overview', authorOrOrg: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Cyrus_the_Great', verifiedDate: VDATE, note: { bn: 'সাইরাস সিলিন্ডার নিয়ে ঐতিহাসিক আলোচনা যাচাইকৃত।', en: 'Cross-checked Cyrus Cylinder historiography.' } }
    ]
  },

  'pers-qin-shi-huang': {
    archetype: 'political_leader',
    isLiving: false,
    openingHook: {
      bn: 'শত শত বছর ধরে যুদ্ধে বিভক্ত সাতটি রাজ্যকে মাত্র এক দশকের মধ্যে এক করে যিনি চীনের প্রথম সম্রাট হলেন, তিনি চিন শি হুয়াং। একই হাতে তিনি অভিন্ন লিপি যেমন দিলেন, তেমনি রেখে গেলেন কঠোর শ্রম আর দমনের কঠিন ইতিহাস।',
      en: 'In less than a decade, Qin Shi Huang merged seven warring kingdoms into one empire. He left behind both China’s enduring standards and a heavy toll of forced labor.',
      hi: 'लगभग एक दशक में सात युद्धरत राज्यों को एक करके चिन शी हुआंग पहले चीनी सम्राट बने—वे एकता और कठोर दमन, दोनों के लिए याद किए जाते हैं।',
      es: 'En menos de diez años unificó siete reinos en guerra, dejando estándares duraderos y un alto costo humano.',
      ru: 'Менее чем за десятилетие он объединил семь воюющих царств, оставив единые стандарты и тяжёлую цену принуждения.',
      zh: '在不到十年间，他灭六国成一统，既奠定文字度量衡统一，也留下严刑酷役的历史。',
      ar: 'في أقل من عقد وحّد سبع ممالك متحاربة، تاركًا معايير باقية وثمنًا باهظًا من العمل القسري.',
      fr: 'En moins de dix ans, il unit sept royaumes rivaux, laissant des normes durables et un lourd bilan humain.',
      pt: 'Em menos de dez anos uniu sete reinos rivais, deixando padrões duradouros e alto custo humano.',
      de: 'In unter zehn Jahren einte er sieben verfeindete Reiche — mit dauerhaften Standards und hohem Blutzoll.',
      ja: 'わずか十年足らずで七国を統一し、永続する標準と苛酷な統治の双方を残した。',
      ko: '10년도 안 되어 일곱 나라를 통합하며 오래갈 표준과 가혹한 노역의 역사를 함께 남겼다.'
    },
    whyImportant: {
      bn: 'আধুনিক চীনের ভৌগোলিক ও প্রশাসনিক ঐক্য, অভিন্ন লিপি এবং কেন্দ্রীভূত শাসনকাঠামোর সূচনা তাঁরই হাত ধরে হয়েছিল।',
      en: 'He created the administrative and linguistic blueprint that kept China connected as a single state for over two millennia.',
      hi: 'उन्होंने वह प्रशासनिक और भाषायी ढांचा बनाया जिसने चीन को सदियों तक जोड़े रखा।',
      es: 'Creó el marco administrativo y escrito que mantuvo unida a China por milenios.',
      ru: 'Он заложил основу государства и письма, объединявших Китай более двух тысяч лет.',
      zh: '他确立的郡县制与统一文字成为维系中国两千多年的基础框架。',
      ar: 'وضع الإطار الإداري واللغوي الذي حافظ على تماسك الصين لأكثر من ألفي عام.',
      fr: 'Il posa le cadre administratif et scripturaire qui unit la Chine durant deux millénaires.',
      pt: 'Criou o modelo administrativo e escrito que manteve a China unida por milênios.',
      de: 'Er schuf das Verwaltungs- und Schriftsystem, das China zwei Jahrtausende zusammenhielt.',
      ja: '二千年以上にわたり中国を一つに結ぶ行政・文字の基盤を作った。',
      ko: '2천 년 넘게 중국을 하나로 묶은 행정과 문자의 틀을 마련했다.'
    },
    lifeStory: {
      bn: 'খ্রি.পূ. ২৪৬ সালে মাত্র ১৩ বছর বয়সে তিনি চিন রাজ্যের রাজা হন। খ্রি.পূ. ২২১ সালে বাকি ছয়টি রাজ্য পরাজিত করে তিনি নিজেকে প্রথম সম্রাট ("শি হুয়াংদি") ঘোষণা করেন।\n\nএরপর তিনি অভিন্ন মুদ্রা, লিপি ও সড়ক তৈরি করেন, উত্তরের দেয়ালগুলো জোড়া লাগান এবং নিজের বিশাল সমাধির পাহারায় হাজারো মাটির সেনা (টেরাকোটা আর্মি) বানান। খ্রি.পূ. ২১০ সালে তাঁর মৃত্যু হয়।',
      en: 'He became king of Qin at age thirteen in 246 BCE. By 221 BCE, he defeated six rival states and took the title "First Emperor."\n\nHe standardized coins, script, and roads, and linked northern walls. He also ordered a huge tomb guarded by thousands of terracotta soldiers. He died in 210 BCE.',
      hi: '246 ई.पू. में 13 वर्ष की उम्र में राजा बने और 221 ई.पू. तक बाकी छह राज्यों को जीतकर प्रथम सम्राट कहलाए।\n\nउन्होंने मानक मुद्रा व सड़कें बनाईं और अपने मकबरे के लिए टेराकोटा सेना तैयार करवाई। 210 ई.पू. में उनका निधन हुआ।',
      es: 'Fue rey a los trece años (246 a. C.) y en 221 a. C. se proclamó Primer Emperador.\n\nUnificó moneda y escritura, enlazó murallas y mandó construir los Guerreros de Terracota. Murió en 210 a. C.',
      ru: 'Стал царём в 13 лет (246 г. до н. э.), а к 221 г. до н. э. объединил Китай.\n\nУнифицировал монеты и письмо, соединил стены и создал Терракотовую армию. Умер в 210 г. до н. э.',
      zh: '公元前246年十三岁即位秦王，前221年完成统一并称“始皇帝”。\n\n此后推行统一度量衡、修驰道、连长城并修建兵马俑陵墓，前210年去世。',
      ar: 'تولى عرش تشين عام 246 ق.م في سن الثالثة عشرة، ووحد الصين عام 221 ق.م.\n\nوحّد العملة والطرق وربط الأسوار وبنى جيش الطين لحراسة ضريحه حتى وفاته عام 210 ق.م.',
      fr: 'Roi à 13 ans en 246 av. J.-C., il devint Premier Empereur en 221 av. J.-C.\n\nIl unifia monnaie et écriture, relia les murailles et commanda l’armée de terre cuite. Mort en 210 av. J.-C.',
      pt: 'Rei aos treze anos em 246 a.C., tornou-se Primeiro Imperador em 221 a.C.\n\nPadronizou moeda e escrita, uniu muralhas e ergueu o Exército de Terracota. Morreu em 210 a.C.',
      de: 'Mit 13 Jahren König (246 v. Chr.), wurde er 221 v. Chr. Erster Kaiser.\n\nEr vereinheitlichte Geld und Schrift, verband Mauern und ließ die Terrakotta-Armee fertigen. Starb 210 v. Chr.',
      ja: '前246年に13歳で秦王となり、前221年に中華を統一して始皇帝と称した。\n\n貨幣や文字を整え、長城をつなぎ、兵馬俑を築かせた。前210年没。',
      ko: '기원전 246년 13세에 왕이 되었고, 기원전 221년 통일 후 시황제라 칭했다.\n\n화폐와 문자를 통일하고 성벽을 연결했으며 병마용을 조성했다. 기원전 210년 사망.'
    },
    worldview: {
      bn: 'লিগ্যালিজম (আইনবাদ) অনুসারে কঠোর নিয়ম, কেন্দ্রীয় নিয়ন্ত্রণ ও সবার প্রতি এক শাস্তিই রাষ্ট্রকে শৃঙ্খলাবদ্ধ রাখতে পারে।',
      en: 'Rooted in Legalism: strong central authority, uniform rules, and harsh penalties keep order.',
      hi: 'लीगलिज़्म विचार के अनुसार कड़े नियम और केंद्रीकृत सत्ता ही व्यवस्था कायम रखती है।',
      es: 'Basado en el legalismo: autoridad central firme, reglas iguales y penas duras.',
      ru: 'Опирался на легизм: жёсткая централизация, единые правила и суровые наказания.',
      zh: '奉行法家思想：唯有强力中央集权、严明法度与重刑才能维持秩序。',
      ar: 'استند إلى «الشرعوية»: سلطة مركزية صارمة وقوانين موحدة وعقوبات رادعة.',
      fr: 'Fondé sur le légisme : pouvoir central fort, règles uniformes et peines sévères.',
      pt: 'Baseado no legalismo: poder central rígido, regras únicas e punições severas.',
      de: 'Geprägt vom Legalismus: strenge Zentralmacht, einheitliche Gesetze und harte Strafen.',
      ja: '法家の思想に立ち、強力な中央集権と厳格な法で秩序を保とうとした。',
      ko: '법가 사상에 따라 강력한 중앙집권과 엄격한 법으로 질서를 유지하려 했다.'
    },
    signatureWorks: {
      bn: ['টেরাকোটা সেনাবাহিনী ও সমাধি (UNESCO বিশ্ব ঐতিহ্য)', 'অভিন্ন লিপি ও প্রাথমিক মহাপ্রাচীর'],
      en: ['Terracotta Army and Mausoleum (UNESCO World Heritage)', 'Standardized script and early Great Wall'],
      hi: ['टेराकोटा सेना व मकबरा (UNESCO)', 'मानक लिपि और प्रारंभिक महादीवार'],
      es: ['Guerreros de Terracota (UNESCO)', 'Escritura unificada y Gran Muralla temprana'],
      ru: ['Терракотовая армия (ЮНЕСКО)', 'Единое письмо и ранняя Великая стена'],
      zh: ['秦始皇陵兵马俑（世界遗产）', '小篆统一文字与早期长城'],
      ar: ['جيش الطين والضريح (يونسكو)', 'الكتابة الموحدة وبدايات السور العظيم'],
      fr: ['Armée de terre cuite (UNESCO)', 'Écriture unifiée et première Grande Muraille'],
      pt: ['Exército de Terracota (UNESCO)', 'Escrita unificada e primeira Grande Muralha'],
      de: ['Terrakotta-Armee (UNESCO)', 'Einheitliche Schrift und frühe Große Mauer'],
      ja: ['兵馬俑と始皇帝陵（世界遺産）', '文字統一と初期の長城'],
      ko: ['병마용과 진시황릉(유네스코)', '문자 통일과 초기 만리장성']
    },
    societalImpact: {
      bn: 'অভিন্ন লিপি থাকার ফলে ভিন্ন উপভাষা বললেও চীনের মানুষ আজও একই লিখিত ভাষা পড়তে পারে।',
      en: 'A single standardized writing system allowed speakers of many Chinese dialects to read the same texts across centuries.',
      hi: 'मानक लिपि के कारण अलग बोलियों वाले लोग भी सदियों तक एक ही लिखित भाषा पढ़ सके।',
      es: 'La escritura unificada permitió leer los mismos textos pese a dialectos distintos.',
      ru: 'Единое письмо позволило носителям разных диалектов понимать друг друга.',
      zh: '统一文字使各地虽方言不同，仍能共用同一套书面交流体系。',
      ar: 'أتاح توحيد الكتابة تواصل متحدثي اللهجات المختلفة عبر نص مشترك لقرون.',
      fr: 'L’écriture unifiée permit à des dialectes variés de partager les mêmes textes.',
      pt: 'A escrita unificada permitiu compartilhar textos mesmo com dialetos distintos.',
      de: 'Die gemeinsame Schrift verband Sprecher vieler Dialekte über Jahrhunderte.',
      ja: '文字統一により、異なる方言の話者も同じ文書を読み合えた。',
      ko: '문자 통일 덕분에 방언이 달라도 같은 기록을 읽고 공유할 수 있었다.'
    },
    relevanceToday: {
      bn: 'মানসম্মত নিয়ম ও অবকাঠামো দেশকে কতটা এগিয়ে নেয়—এবং মতপ্রকাশের স্বাধীনতা ও মানবিক মূল্য উপেক্ষা করলে কী ক্ষতি হয়—উভয়ই তাঁর ইতিহাস দেখায়।',
      en: 'His legacy shows both how shared standards connect a nation and how quickly rule collapses when built on fear alone.',
      hi: 'उनका इतिहास बताता है कि समान मानक देश जोड़ते हैं, पर केवल भय से शासन टिकता नहीं।',
      es: 'Muestra el valor de los estándares comunes y los límites del miedo como gobierno.',
      ru: 'Показывает силу единых стандартов и хрупкость власти, построенной на страхе.',
      zh: '既展示了统一标准带来的凝聚力，也警示仅靠高压恐惧难以长久。',
      ar: 'يُظهر أثر المعايير الموحدة في الترابط، وهشاشة الحكم القائم على الخوف وحده.',
      fr: 'Il montre la force des normes communes et la fragilité d’un pouvoir fondé sur la peur.',
      pt: 'Mostra o poder de padrões comuns e a fragilidade de governar só pelo medo.',
      de: 'Zeigt die Stärke einheitlicher Standards und die Kurzlebigkeit reiner Angstherrschaft.',
      ja: '共通基準の力と、恐怖だけでは統治が長続きしない現実の両方を示す。',
      ko: '공통 표준의 힘과 공포만으로 유지되는 통치의 한계를 함께 보여 준다.'
    },
    controversySummary: {
      bn: 'বই পোড়ানো, পণ্ডিত নিপীড়ন এবং বিশাল নির্মাণে জোরপূর্বক শ্রম ব্যবহারের কারণে তিনি ইতিহাসে অত্যন্ত কঠোর ও স্বৈরাচারী সম্রাট হিসেবে সমালোচিত।',
      en: 'Widely criticized for burning rival texts, persecuting scholars, and forcing huge populations into lethal construction projects.',
      hi: 'किताबें जलाने, विद्वानों के दमन और जानलेवा जबरन श्रम के कारण कड़ी आलोचना होती है।',
      es: 'Criticados por quemar libros, reprimir sabios y usar trabajo forzado mortal.',
      ru: 'Критикуется за сожжение книг, репрессии и гибель людей на стройках.',
      zh: '因“焚书坑儒”及沉重劳役导致大量死亡，后世对其暴政批评颇多。',
      ar: 'يُنتقد بشدة لإحراق الكتب وقمع العلماء وإجبار الناس على أعمال بناء مميتة.',
      fr: 'Fortement critiqué pour les livres brûlés, la répression et le travail forcé meurtrier.',
      pt: 'Criticado pela queima de livros, perseguição a sábios e trabalho forçado fatal.',
      de: 'Wegen Bücherverbrennungen, Gelehrtenverfolgung und tödlicher Zwangsarbeit stark kritisiert.',
      ja: '焚書や学者への弾圧、多くの犠牲を生んだ強制労働で厳しく批判される。',
      ko: '분서와 학자 탄압, 수많은 희생을 낸 강제 노역 때문에 강하게 비판받는다.'
    },
    timeline: [
      { year: '246 BCE', event: { bn: '১৩ বছর বয়সে চিন রাজ্যের সিংহাসনে বসেন।', en: 'Becomes King of Qin at age thirteen.', hi: '13 वर्ष की उम्र में चिन के राजा बने।', es: 'Sube al trono de Qin a los trece años.', ru: 'Становится царём Цинь в 13 лет.', zh: '十三岁即位秦王。', ar: 'يصبح ملك تشين في سن الثالثة عشرة.', fr: 'Roi de Qin à treize ans.', pt: 'Torna-se rei de Qin aos treze anos.', de: 'Mit 13 Jahren König von Qin.', ja: '13歳で秦王に即位。', ko: '13세에 진나라 왕으로 즉위.' } },
      { year: '221 BCE', event: { bn: 'বাকি ছয়টি রাজ্য জয় করে ঐক্যবদ্ধ চীনের প্রথম সম্রাট হন।', en: 'Completes unification and becomes First Emperor of China.', hi: 'एकीकरण पूरा कर चीन के प्रथम सम्राट बने।', es: 'Unifica China y se proclama Primer Emperador.', ru: 'Объединяет Китай и становится Первым императором.', zh: '灭六国，成为中国首位皇帝。', ar: 'يكمل توحيد الصين ويصبح أول إمبراطور.', fr: 'Achève l’unification et devient Premier Empereur.', pt: 'Conclui a unificação e vira Primeiro Imperador.', de: 'Vollendet die Einigung als Erster Kaiser.', ja: '六国を滅ぼし初代皇帝となる。', ko: '통일을 완성하고 초대 황제가 됨.' } },
      { year: '210 BCE', event: { bn: 'মৃত্যু এবং টেরাকোটা সেনাবাহিনীসমৃদ্ধ সমাধিতে সমাহিত।', en: 'Dies and is buried near the Terracotta Army mausoleum.', hi: 'निधन और टेराकोटा सेना वाले मकबरे में दफन।', es: 'Muere y es enterrado junto al Ejército de Terracota.', ru: 'Умирает и похоронен рядом с Терракотовой армией.', zh: '去世，葬于兵马俑守护的秦始皇陵。', ar: 'توفي ودُفن قرب جيش الطين.', fr: 'Meurt et est inhumé près de l’armée de terre cuite.', pt: 'Morre e é sepultado junto ao Exército de Terracota.', de: 'Stirbt und wird bei der Terrakotta-Armee bestattet.', ja: '死去し兵馬俑のそばに埋葬される。', ko: '사망하여 병마용 곁에 묻힘.' } }
    ],
    lessonsLearned: {
      bn: ['অভিন্ন মানদণ্ড বড় সমাজকে দক্ষভাবে চালাতে সাহায্য করে।', 'জনগণের কষ্ট উপেক্ষা করলে শক্তিশালী সাম্রাজ্যও দ্রুত ভেঙে পড়ে।'],
      en: ['Shared standards help complex societies work together.', 'Power built on unbearable hardship rarely outlives its ruler.'],
      hi: ['समान मानक बड़े समाज को जोड़ते हैं।', 'अधिक कष्ट पर टिका शासन लंबे समय नहीं चलता।'],
      es: ['Los estándares comunes unen sociedades complejas.', 'El poder basado en sufrimiento cae pronto.'],
      ru: ['Единые стандарты связывают большие страны.', 'Власть, построенная на страданиях, недолговечна.'],
      zh: ['统一标准能提升大国的协作效率。', '透支民力的统治往往难以长久。'],
      ar: ['المعايير المشتركة تسهّل ترابط المجتمعات الكبرى.', 'الحكم القائم على المعاناة لا يدوم طويلًا.'],
      fr: ['Des normes communes unissent un grand pays.', 'Un pouvoir fondé sur la souffrance s’effondre vite.'],
      pt: ['Padrões comuns ajudam grandes sociedades.', 'Poder baseado em opressão dura pouco.'],
      de: ['Gemeinsame Standards verbinden große Reiche.', 'Herrschaft durch Härte allein ist kurzlebig.'],
      ja: ['共通基準は大きな社会の連携を助ける。', '過度な負担を強いる政権は長続きしない。'],
      ko: ['공통 표준은 큰 사회의 협력을 돕는다.', '지나친 희생을 강요하는 권력은 오래가지 못한다.']
    },
    relatedPeople: {
      bn: ['সান জু', 'অগাস্টাস'],
      en: ['Sun Tzu', 'Augustus'],
      hi: ['सुन त्ज़ु', 'ऑगस्टस'],
      es: ['Sun Tzu', 'Augusto'],
      ru: ['Сунь-цзы', 'Август'],
      zh: ['孙子', '奥古斯都'],
      ar: ['سون تزو', 'أغسطس'],
      fr: ['Sun Tzu', 'Auguste'],
      pt: ['Sun Tzu', 'Augusto'],
      de: ['Sunzi', 'Augustus'],
      ja: ['孫子', 'アウグストゥス'],
      ko: ['손자', '아우구스투스']
    },
    relatedBooks: {
      bn: ['Records of the Grand Historian (শিজি) — সিমা চিয়ান'],
      en: ['Records of the Grand Historian (Shiji) by Sima Qian'],
      hi: ['शिजी — सिमा चियान'],
      es: ['Memorias históricas (Shiji) — Sima Qian'],
      ru: ['Исторические записки — Сыма Цянь'],
      zh: ['《史记》——司马迁'],
      ar: ['سجلات المؤرخ الكبير — سيما تشيان'],
      fr: ['Mémoires historiques (Shiji) — Sima Qian'],
      pt: ['Registros do Grande Historiador — Sima Qian'],
      de: ['Shiji — Sima Qian'],
      ja: ['『史記』司馬遷'],
      ko: ['『사기』 사마천']
    },
    relatedTopics: {
      bn: ['চীনের মহাপ্রাচীর', 'টেরাকোটা সেনাবাহিনী', 'আইনবাদ'],
      en: ['Great Wall of China', 'Terracotta Army', 'Legalism'],
      hi: ['चीन की महादीवार', 'टेराकोटा सेना', 'लीगलिज़्म'],
      es: ['Gran Muralla', 'Guerreros de Terracota', 'Legalismo'],
      ru: ['Великая стена', 'Терракотовая армия', 'Легизм'],
      zh: ['长城', '兵马俑', '法家'],
      ar: ['سور الصين العظيم', 'جيش الطين', 'الشرعوية'],
      fr: ['Grande Muraille', 'Armée de terre cuite', 'Légisme'],
      pt: ['Grande Muralha', 'Exército de Terracota', 'Legalismo'],
      de: ['Chinesische Mauer', 'Terrakotta-Armee', 'Legalismus'],
      ja: ['万里の長城', '兵馬俑', '法家'],
      ko: ['만리장성', '병마용', '법가']
    },
    sources: [
      { title: 'Qin Shi Huang — Emperor of Qin Dynasty', authorOrOrg: 'Encyclopædia Britannica', url: 'https://www.britannica.com/biography/Qin-Shi-Huang', verifiedDate: VDATE, note: { bn: 'ঐক্যসাধন, লিপি-মুদ্রা সংস্কার ও সমাধির তথ্য যাচাইকৃত।', en: 'Verified unification and standardization facts.' } },
      { title: 'Qin Shi Huang — Overview', authorOrOrg: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Qin_Shi_Huang', verifiedDate: VDATE, note: { bn: 'আইনবাদ, বই পোড়ানো ও চিন রাজবংশের পতন যাচাইকৃত।', en: 'Cross-checked Legalism, censorship, and collapse.' } }
    ]
  },

  'pers-augustus': {
    archetype: 'political_leader',
    isLiving: false,
    openingHook: {
      bn: 'জুলিয়াস সিজারের হত্যাকাণ্ডের পর রোম যখন রক্তক্ষয়ী গৃহযুদ্ধে ডুবে গিয়েছিল, তখন মাত্র ১৯ বছর বয়সী তাঁর দত্তক-পুত্র অক্টাভিয়ান ধীরে ধীরে সবার ওপর উঠে এলেন। ইতিহাসে তিনি পরিচিত হলেন অগাস্টাস নামে।',
      en: 'After Julius Caesar’s assassination plunged Rome into civil war, his nineteen-year-old adopted heir stepped forward and outmaneuvered every rival. History knows him as Augustus.',
      hi: 'जूलियस सीज़र की हत्या के बाद गृहयुद्ध में फंसे रोम को उनके 19 वर्षीय दत्तक पुत्र ऑक्टेवियन ने संभाला—इतिहास उन्हें ऑगस्टस के नाम से जानता है।',
      es: 'Tras el asesinato de Julio César, su heredero adoptivo de diecinueve años superó a todos sus rivales y pasó a la historia como Augusto.',
      ru: 'После гибели Юлия Цезаря его 19-летний приёмный сын обошёл всех соперников и вошёл в историю как Август.',
      zh: '凯撒遇刺、罗马陷入内战后，他年仅十九岁的养子屋大维最终胜出，史称奥古斯都。',
      ar: 'بعد اغتيال يوليوس قيصر، تغلب ابنه بالتبني ذو التسعة عشر عامًا على خصومه، وعُرف تاريخيًا باسم أغسطس.',
      fr: 'Après l’assassinat de Jules César, son fils adoptif de dix-neuf ans prit l’ascendant sous le nom d’Auguste.',
      pt: 'Após o assassinato de Júlio César, seu filho adotivo de dezenove anos superou os rivais e ficou conhecido como Augusto.',
      de: 'Nach Caesars Ermordung setzte sich sein 19-jähriger Adoptivsohn gegen alle Rivalen durch — als Augustus.',
      ja: 'カエサル暗殺後の内乱で、19歳の養子オクタウィアヌスが勝ち抜き、アウグストゥスと名乗った。',
      ko: '카이사르 암살 뒤 19세 양자 옥타비아누스가 모든 경쟁자를 제치고 아우구스투스로 기록되었다.'
    },
    whyImportant: {
      bn: 'প্রায় দুই শতকের আপেক্ষিক শান্তি (প্যাক্স রোমানা), সুশৃঙ্খল করব্যবস্থা ও রাস্তাঘাট গড়ে তিনি ইউরোপ ও ভূমধ্যসাগরের ইতিহাসে গভীর ছাপ রেখে যান।',
      en: 'He ended Rome’s cycle of civil war and built administrative systems that supported nearly two centuries of Mediterranean stability.',
      hi: 'उन्होंने गृहयुद्ध समाप्त कर लगभग दो सदियों की स्थिरता (पैक्स रोमाना) की नींव रखी।',
      es: 'Puso fin a décadas de guerra civil y sentó las bases de dos siglos de estabilidad.',
      ru: 'Он остановил гражданские войны и заложил основу почти двух веков стабильности.',
      zh: '他终结内战，建立起支撑地中海世界近两百年稳定的行政与军事体系。',
      ar: 'أنهى دوامة الحروب الأهلية وأرسى أسس قرابة قرنين من الاستقرار المتوسطي.',
      fr: 'Il mit fin aux guerres civiles et lança près de deux siècles de stabilité méditerranéenne.',
      pt: 'Encerrou as guerras civis e abriu quase dois séculos de estabilidade no Mediterrâneo.',
      de: 'Er beendete die Bürgerkriege und schuf Grundlagen für fast zwei Jahrhunderte Stabilität.',
      ja: '内戦の連鎖を断ち、地中海世界に約二百年の安定をもたらす基盤を築いた。',
      ko: '내전의 악순환을 끊고 지중해 세계의 약 200년 안정을 뒷받침할 토대를 세웠다.'
    },
    lifeStory: {
      bn: 'খ্রি.পূ. ৩১ সালে অ্যাক্টিয়ামের নৌযুদ্ধে মার্ক অ্যান্টনি ও ক্লিওপেট্রাকে পরাজিত করার পর তিনি রোমের একক কর্তৃত্বে আসেন। খ্রি.পূ. ২৭ সালে সেনেট তাঁকে "অগাস্টাস" উপাধি দেয়।\n\nপরবর্তী ৪০ বছরের বেশি সময় তিনি প্রজাতন্ত্রের পুরোনো পদগুলোর আড়ালে থেকেই পুরো সাম্রাজ্য পরিচালনা করেন এবং রোমে বিপুল নির্মাণকাজ করান।',
      en: 'After defeating Mark Antony and Cleopatra at Actium in 31 BCE, he held dominant authority. In 27 BCE the Senate granted him the title "Augustus."\n\nFor over forty years he governed using traditional republican titles while concentrating real command of the army and provinces in his hands.',
      hi: '31 ई.पू. में एक्टियम की लड़ाई में मार्क एंटनी और क्लियोपैट्रा को हराकर वे शीर्ष पर पहुँचे और 27 ई.पू. में "ऑगस्टस" कहलाए।\n\n40 वर्ष से अधिक समय तक उन्होंने गणराज्य के पुराने पदों के बीच वास्तविक सत्ता अपने पास रखी।',
      es: 'Tras vencer en Accio (31 a. C.), el Senado lo nombró Augusto en 27 a. C.\n\nDurante más de cuarenta años gobernó usando formas republicanas mientras concentraba el mando real.',
      ru: 'Победив при Акции (31 г. до н. э.), в 27 г. до н. э. он получил титул Августа.\n\nБолее сорока лет он правил, сохраняя внешние формы республики, но удерживая реальную власть.',
      zh: '公元前31年阿克兴海战击败安东尼与克利奥帕特拉后，前27年元老院尊其为“奥古斯都”。\n\n他统治四十余年，保留共和头衔外壳，实则掌控军队与核心行省。',
      ar: 'بعد انتصاره في أكتيوم عام 31 ق.م، منحه مجلس الشيوخ لقب أغسطس عام 27 ق.م.\n\nحكم أكثر من أربعين عامًا محتفظًا بمسميات الجمهورية مع تركيز السلطة الفعلية بيده.',
      fr: 'Vainqueur à Actium en 31 av. J.-C., il reçut le titre d’Auguste en 27 av. J.-C.\n\nPendant plus de quarante ans, il garda l’apparence républicaine tout en concentrant le pouvoir réel.',
      pt: 'Vencedor em Áccio (31 a.C.), recebeu o título de Augusto em 27 a.C.\n\nPor mais de quarenta anos governou sob formas republicanas concentrando o poder real.',
      de: 'Nach dem Sieg bei Actium (31 v. Chr.) verlieh ihm der Senat 27 v. Chr. den Titel Augustus.\n\nÜber vierzig Jahre hielt er die Fassade der Republik aufrecht und bündelte alle Macht.',
      ja: '前31年のアクティウムの海戦後、前27年に元老院からアウグストゥスの称号を得た。\n\n40年以上にわたり共和政の体裁を保ちながら、軍と属州の実権を握り続けた。',
      ko: '기원전 31년 악티움 해전 승리 뒤 기원전 27년 원로원에서 아우구스투스 칭호를 받았다.\n\n40년 넘게 공화정의 겉모습을 유지한 채 군대와 속주의 실권을 쥐었다.'
    },
    worldview: {
      bn: 'প্রকাশ্যে প্রজাতন্ত্রের ঐতিহ্য ধরে রেখে আড়ালে স্থিতিশীল ও কেন্দ্রীভূত নেতৃত্ব বজায় রাখা—এটাই ছিল তাঁর রাষ্ট্রচিন্তা।',
      en: 'Keep familiar traditions on the surface so lasting political change feels calm and inevitable.',
      hi: 'पुरानी परंपराओं का सम्मान दिखाते हुए स्थिर और केंद्रीकृत शासन बनाए रखना।',
      es: 'Conservar formas tradicionales para estabilizar cambios políticos profundos.',
      ru: 'Сохранять привычные традиции, чтобы укрепить новую власть без потрясений.',
      zh: '保留传统外衣来化解阻力，使权力集中显得自然而稳固。',
      ar: 'الحفاظ على الشكل التقليدي لإضفاء هدوء وشرعية على التحول السياسي العميق.',
      fr: 'Maintenir les formes anciennes afin de stabiliser un pouvoir neuf.',
      pt: 'Manter formas tradicionais para dar estabilidade a mudanças profundas.',
      de: 'Vertraute Formen wahren, damit neue Macht ruhig und legitim wirkt.',
      ja: '伝統の形を残しながら変化を進めることで、政治的安定を保つ考え方。',
      ko: '익숙한 전통의 틀을 유지해 정치적 변화의 충격을 줄이고 안정을 지키는 사고.'
    },
    signatureWorks: {
      bn: ['প্যাক্স রোমানার সূচনা', 'রোমান সড়ক, ডাক ও কর-সংস্কার'],
      en: ['Founding of the Pax Romana', 'Imperial road, tax, and postal systems'],
      hi: ['पैक्स रोमाना की शुरुआत', 'सड़क, डाक व कर सुधार'],
      es: ['Inicio de la Pax Romana', 'Red imperial de calzadas, correo e impuestos'],
      ru: ['Начало Pax Romana', 'Дороги, почта и налоговая реформа'],
      zh: ['开启罗马和平时期', '帝国道路、驿传与税制改革'],
      ar: ['بداية السلام الروماني', 'شبكة الطرق والبريد وإصلاح الضرائب'],
      fr: ['Début de la Pax Romana', 'Réseau routier, postal et fiscal'],
      pt: ['Início da Pax Romana', 'Rede de estradas, correio e impostos'],
      de: ['Beginn der Pax Romana', 'Straßen-, Post- und Steuerreformen'],
      ja: ['ローマの平和の開始', '道路・駅伝・税制改革'],
      ko: ['팍스 로마나 개시', '도로·우편·조세 개혁']
    },
    societalImpact: {
      bn: 'রোমের অবকাঠামো ও আইনি স্থিতিশীলতার ওপর ভর করেই বাণিজ্য ও সাহিত্য বহু দূর পর্যন্ত ছড়িয়ে পড়ে।',
      en: 'Stable borders and roads enabled trade, urban growth, and Latin literature to flourish across the empire.',
      hi: 'स्थिर सीमाओं और सड़कों से व्यापार, शहर और साहित्य का तेज़ी से विकास हुआ।',
      es: 'La estabilidad impulsó el comercio, las ciudades y la literatura latina.',
      ru: 'Стабильность дала рост торговле, городам и латинской литературе.',
      zh: '稳定的边界与道路推动了商业、城市发展与拉丁文学繁荣。',
      ar: 'أسهم الاستقرار والطرق في ازدهار التجارة والمدن والأدب اللاتيني.',
      fr: 'La stabilité favorisa le commerce, les villes et la littérature latine.',
      pt: 'A estabilidade impulsionou comércio, cidades e literatura latina.',
      de: 'Sichere Grenzen und Straßen förderten Handel, Städte und Literatur.',
      ja: '安定した国境と道路が、商業・都市・ラテン文学の発展を支えた。',
      ko: '안정된 국경과 도로망이 무역·도시·라틴 문학의 발전을 이끌었다.'
    },
    relevanceToday: {
      bn: 'শান্তির বিনিময়ে নাগরিক স্বাধীনতা ছেড়ে দেওয়ার প্রশ্নটি—অগাস্টাসের সময় থেকেই রাজনীতির একটি চিরন্তন বিতর্ক।',
      en: 'His rule still sparks a classic question: how much political freedom should citizens trade for peace and order?',
      hi: 'शांति और व्यवस्था के बदले राजनीतिक आज़ादी की कीमत कितनी हो—यह बहस आज भी प्रासंगिक है।',
      es: 'Su época plantea una pregunta vigente: cuánta libertad se sacrifica por el orden.',
      ru: 'Его правление напоминает о вечном выборе между свободой и порядком.',
      zh: '他的统治至今引发思考：为了和平与秩序，社会应让渡多少政治自由？',
      ar: 'يطرح عهده سؤالًا باقيًا: كم من الحرية السياسية يُتنازل عنه مقابل الأمن والنظام؟',
      fr: 'Son règne pose une question durable : quelle liberté céder pour obtenir l’ordre ?',
      pt: 'Seu governo provoca a pergunta: quanta liberdade trocar por paz e ordem?',
      de: 'Seine Zeit stellt die bleibende Frage: Wie viel Freiheit darf Ordnung kosten?',
      ja: '平和と秩序のためにどれだけの自由を手放すのかという問いを今に残す。',
      ko: '평화와 질서를 위해 얼마나 많은 자유를 양보할 것인가라는 질문을 남긴다.'
    },
    controversySummary: {
      bn: 'ক্ষমতা অর্জনের সময় রক্তক্ষয়ী প্রোস্ক্রিপশন (হত্যা-তালিকা) এবং প্রজাতন্ত্রের অবসান ঘটিয়ে একনায়কতন্ত্র প্রতিষ্ঠার কারণে তিনি সমালোচিত।',
      en: 'Criticized for ruthless proscriptions during the civil wars and for ending the Roman Republic in favor of autocracy.',
      hi: 'गृहयुद्ध के दौरान राजनीतिक हत्याओं और गणराज्य समाप्त कर एकतंत्र लाने पर आलोचना होती है।',
      es: 'Criticado por las purgas en la guerra civil y por acabar con la República.',
      ru: 'Критикуется за жестокие чистки в гражданской войне и отказ от Республики.',
      zh: '因内战中的血腥清洗及终结罗马共和制而受到批评。',
      ar: 'يُنتقد لتصفياته الدموية خلال الحروب الأهلية وإنهائه الجمهورية الرومانية.',
      fr: 'Critiqué pour les purges civiles et la fin de la République.',
      pt: 'Criticado pelos expurgos na guerra civil e pelo fim da República.',
      de: 'Wegen blutiger Säuberungen und dem Ende der Republik kritisiert.',
      ja: '内戦時の粛清や共和政の終焉をもたらした点で批判される。',
      ko: '내전기 숙청과 공화정을 끝낸 독재 체제 수립으로 비판받는다.'
    },
    timeline: [
      { year: '31 BCE', event: { bn: 'অ্যাক্টিয়ামের যুদ্ধে মার্ক অ্যান্টনি ও ক্লিওপেট্রাকে পরাজিত করেন।', en: 'Defeats Mark Antony and Cleopatra at Actium.', hi: 'एक्टियम के युद्ध में मार्क एंटनी व क्लियोपैट्रा को हराया।', es: 'Vence a Marco Antonio y Cleopatra en Accio.', ru: 'Побеждает Антония и Клеопатру при Акции.', zh: '在阿克兴海战击败安东尼与克利奥帕特拉。', ar: 'ينتصر في معركة أكتيوم البحرية.', fr: 'Vainc Antoine et Cléopâtre à Actium.', pt: 'Derrota Marco Antônio e Cleópatra em Áccio.', de: 'Siegt bei Actium über Antonius und Kleopatra.', ja: 'アクティウムの海戦で勝利。', ko: '악티움 해전에서 승리.' } },
      { year: '27 BCE', event: { bn: 'সেনেট তাঁকে "অগাস্টাস" উপাধি দেয়; রোমান সাম্রাজ্যের শুরু।', en: 'Senate grants title "Augustus," marking the early Empire.', hi: 'सीनेट ने "ऑगस्टस" उपाधि दी; साम्राज्य की शुरुआत।', es: 'Recibe el título de Augusto; inicia el Imperio.', ru: 'Получает титул Августа; начало империи.', zh: '获“奥古斯都”尊号，罗马帝国开始。', ar: 'نال لقب أغسطس وبدأت مرحلة الإمبراطورية.', fr: 'Reçoit le titre d’Auguste ; début de l’Empire.', pt: 'Recebe o título de Augusto; nasce o Império.', de: 'Erhält den Titel Augustus; Beginn des Kaiserreichs.', ja: 'アウグストゥスの称号を受け帝政が始まる。', ko: '아우구스투스 칭호를 받고 제정 시작.' } },
      { year: '14 CE', event: { bn: '৭৫ বছর বয়সে নোলায় মৃত্যুবরণ করেন।', en: 'Dies at Nola at age seventy-five.', hi: '75 वर्ष की उम्र में नोला में निधन।', es: 'Muere en Nola a los setenta y cinco años.', ru: 'Умирает в Ноле в возрасте 75 лет.', zh: '七十五岁卒于诺拉。', ar: 'توفي في نولا عن 75 عامًا.', fr: 'Meurt à Nole à soixante-quinze ans.', pt: 'Morre em Nola aos 75 anos.', de: 'Stirbt mit 75 Jahren in Nola.', ja: '75歳でノラにて死去。', ko: '75세에 놀라에서 사망.' } }
    ],
    lessonsLearned: {
      bn: ['বড় পরিবর্তন ধীরে ও পরিচিত কাঠামোর ভেতর দিয়ে করলে স্থায়িত্ব বাড়ে।', 'শান্তি ও নাগরিক স্বাধীনতা—দুটির ভারসাম্য সব সময় পরীক্ষা করা দরকার।'],
      en: ['Gradual framing helps major institutional reforms endure.', 'Peace without accountability still carries long-term risks.'],
      hi: ['परिचित ढांचे में किए गए सुधार अधिक टिकाऊ होते हैं।', 'जवाबदेही के बिना शांति में भी जोखिम रहते हैं।'],
      es: ['Los cambios graduales duran más.', 'La paz sin contrapesos entraña riesgos.'],
      ru: ['Постепенные реформы устойчивее.', 'Мир без контроля над властью несёт риски.'],
      zh: ['渐进式改革更容易落地持久。', '缺乏制衡的稳定仍潜藏风险。'],
      ar: ['التغيير المتدرج أكثر قابلية للاستمرار.', 'السلام بلا مساءلة يحمل مخاطر بعيدة المدى.'],
      fr: ['Les réformes progressives tiennent mieux.', 'La paix sans contre-pouvoir comporte des risques.'],
      pt: ['Mudanças graduais duram mais.', 'Paz sem controle do poder traz riscos.'],
      de: ['Behutsame Reformen halten länger.', 'Frieden ohne Kontrolle birgt Risiken.'],
      ja: ['急激な破壊より漸進的な改革の方が定着しやすい。', '牽制のない平和には長期的な危うさが伴う。'],
      ko: ['점진적 개혁이 더 오래 유지된다.', '견제 없는 평화에도 장기적 위험이 따른다.']
    },
    relatedPeople: {
      bn: ['নেপোলিয়ন বোনাপার্ট', 'চিন শি হুয়াং'],
      en: ['Napoleon Bonaparte', 'Qin Shi Huang'],
      hi: ['नेपोलियन बोनापार्ट', 'चिन शी हुआंग'],
      es: ['Napoleón Bonaparte', 'Qin Shi Huang'],
      ru: ['Наполеон Бонапарт', 'Цинь Шихуанди'],
      zh: ['拿破仑', '秦始皇'],
      ar: ['نابليون بونابرت', 'تشين شي هوانغ'],
      fr: ['Napoléon Bonaparte', 'Qin Shi Huang'],
      pt: ['Napoleão Bonaparte', 'Qin Shi Huang'],
      de: ['Napoleon Bonaparte', 'Qin Shihuangdi'],
      ja: ['ナポレオン', '始皇帝'],
      ko: ['나폴레옹', '진시황']
    },
    relatedBooks: {
      bn: ['Res Gestae Divi Augusti'],
      en: ['Res Gestae Divi Augusti'],
      hi: ['रेस गेस्टे दिवी ऑगस्टी'],
      es: ['Res Gestae Divi Augusti'],
      ru: ['Деяния божественного Августа'],
      zh: ['《神圣奥古斯都功德录》'],
      ar: ['أعمال أغسطس'],
      fr: ['Res Gestae Divi Augusti'],
      pt: ['Res Gestae Divi Augusti'],
      de: ['Res Gestae Divi Augusti'],
      ja: ['『神君アウグストゥスの業績録』'],
      ko: ['『신격 아우구스투스의 업적록』']
    },
    relatedTopics: {
      bn: ['প্যাক্স রোমানা', 'রোমান সাম্রাজ্য', 'প্রাচীন রাজনীতি'],
      en: ['Pax Romana', 'Roman Empire', 'Ancient Statecraft'],
      hi: ['पैक्स रोमाना', 'रोमन साम्राज्य', 'प्राचीन राजनीति'],
      es: ['Pax Romana', 'Imperio romano', 'Política antigua'],
      ru: ['Pax Romana', 'Римская империя', 'Древняя политика'],
      zh: ['罗马和平', '罗马帝国', '古代政治'],
      ar: ['السلام الروماني', 'الإمبراطورية الرومانية', 'السياسة القديمة'],
      fr: ['Pax Romana', 'Empire romain', 'Politique antique'],
      pt: ['Pax Romana', 'Império Romano', 'Política antiga'],
      de: ['Pax Romana', 'Römisches Reich', 'Antike Staatskunst'],
      ja: ['ローマの平和', 'ローマ帝国', '古代政治'],
      ko: ['팍스 로마나', '로마 제국', '고대 정치']
    },
    sources: [
      { title: 'Augustus — Roman Emperor', authorOrOrg: 'Encyclopædia Britannica', url: 'https://www.britannica.com/biography/Augustus-Roman-emperor', verifiedDate: VDATE, note: { bn: 'অ্যাক্টিয়াম, প্রজাতন্ত্র থেকে সাম্রাজ্যে রূপান্তর ও সংস্কার যাচাইকৃত।', en: 'Verified rise, reforms, and Pax Romana.' } },
      { title: 'Augustus — Overview', authorOrOrg: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Augustus', verifiedDate: VDATE, note: { bn: 'প্রোস্ক্রিপশন ও শাসনকালের বিস্তারিত যাচাইকৃত।', en: 'Cross-checked proscriptions and legacy.' } }
    ]
  },

  'pers-umar': {
    archetype: 'political_leader',
    isLiving: false,
    openingHook: {
      bn: 'মাত্র দশ বছরের শাসনকালে (৬৩৪–৬৪৪) এক নতুন রাষ্ট্রের সীমানা মরুভূমি পেরিয়ে মিশর, জেরুজালেম ও পারস্য পর্যন্ত ছড়িয়ে গেল—আর তা সামলাতে যিনি সাধারণ জীবনযাপন ধরে রেখে প্রশাসনিক প্রতিষ্ঠান গড়লেন, তিনি উমর ইবনুল খাত্তাব (রা.)।',
      en: 'In just ten years (634–644 CE), early Islamic governance expanded across Syria, Jerusalem, Egypt, and Persia—while Caliph Umar set up registries, treasury rules, and provincial oversight.',
      hi: 'सिर्फ दस वर्षों (634–644 ई.) में मिस्र, यरुशलम और फारस तक फैले राज्य के लिए प्रशासनिक संस्थान बनाने वाले दूसरे खलीफा उमर इब्न अल-खत्ताब थे।',
      es: 'En solo diez años (634–644), el califato se extendió por Siria, Jerusalén, Egipto y Persia bajo la administración organizada de Umar.',
      ru: 'Всего за десять лет (634–644) управление охватило Сирию, Иерусалим, Египет и Персию — и Умар выстроил для него систему учёта и контроля.',
      zh: '短短十年间（634—644年），版图扩展至叙利亚、耶路撒冷、埃及与波斯，欧麦尔为此建立起财政登记与行省监督制度。',
      ar: 'في عشر سنوات فقط (634–644 م)، اتسعت الدولة إلى الشام والقدس ومصر وفارس، فأنشأ عمر الدواوين وبيت المال لضبطها.',
      fr: 'En dix ans (634–644), l’autorité s’étendit jusqu’à l’Égypte et la Perse ; Omar mit en place registres et trésor public.',
      pt: 'Em apenas dez anos (634–644), o governo alcançou Egito e Pérsia, e Umar criou registros e tesouro público.',
      de: 'In nur zehn Jahren (634–644) reichte der Herrschaftsraum bis Ägypten und Persien — Umar baute Register und Staatskasse auf.',
      ja: 'わずか10年（634–644年）でシリア・エジプト・ペルシアへ拡大し、ウマルは台帳と国庫制度で統治を整えた。',
      ko: '불과 10년(634–644) 만에 시리아·이집트·페르시아로 확장된 영토를 위해 우마르는 장부와 국고 제도를 세웠다.'
    },
    whyImportant: {
      bn: 'একটি আঞ্চলিক সম্প্রদায়কে দ্রুত সুসংগঠিত রাষ্ট্রব্যবস্থায় রূপান্তর করার ক্ষেত্রে তাঁর প্রশাসনিক কাঠামো ও জবাবদিহির ধারণা ইতিহাসে বিশেষভাবে আলোচিত।',
      en: 'He helped turn a rapid expansion into durable institutions: public payrolls, judicial appointments, taxation structures, and the Hijri calendar.',
      hi: 'उन्होंने तीव्र विस्तार को राजकोष, न्याय प्रणाली और हिजरी कैलेंडर जैसे स्थायी संस्थानों में बदला।',
      es: 'Convirtió una expansión rápida en instituciones duraderas de hacienda, justicia y calendario.',
      ru: 'Он превратил стремительное расширение в устойчивые институты казны, суда и календаря.',
      zh: '他将迅速扩张转化为长期运转的财政、司法与历法制度。',
      ar: 'حوّل التوسع السريع إلى مؤسسات مستقرة للخزينة والقضاء والتقويم.',
      fr: 'Il transforma une expansion rapide en institutions durables (trésor, justice, calendrier).',
      pt: 'Transformou a rápida expansão em instituições duráveis de tesouro, justiça e calendário.',
      de: 'Er formte aus rascher Expansion dauerhafte Strukturen für Kasse, Justiz und Kalender.',
      ja: '急速な拡大を国庫・司法・暦といった持続可能な制度へ結びつけた。',
      ko: '급속한 확장을 국고·사법·역법 같은 지속 가능한 제도로 정착시켰다.'
    },
    lifeStory: {
      bn: 'নবী মুহাম্মদ (সা.)-এর অন্যতম ঘনিষ্ঠ সাহাবি ছিলেন উমর (রা.)। ৬৩৪ সালে আবু বকর (রা.)-এর পর তিনি দ্বিতীয় খলিফা নির্বাচিত হন।\n\nতাঁর সময়েই দামেস্ক, জেরুজালেম, মিশর ও পারস্যের বড় অংশ মুসলিম শাসনের অধীনে আসে। তিনি প্রশাসনিক দিওয়ান, বায়তুল মাল এবং হিজরি সন প্রবর্তন করেন। ৬৪৪ সালে মসজিদে নামাজের সময় আবু লুলুয়া ফিরোজের হামলায় তিনি নিহত হন।',
      en: 'A close companion of Prophet Muhammad, Umar became the second caliph in 634 CE after Abu Bakr.\n\nUnder his leadership, Damascus, Jerusalem, Egypt, and much of Persia came under caliphal rule. He introduced the diwan registry and the Hijri calendar before being assassinated in 644 CE.',
      hi: 'वे पैगंबर मुहम्मद के करीबी साथी थे और 634 ई. में अबू बक्र के बाद दूसरे खलीफा बने।\n\nउनके समय दमिश्क, यरुशलम, मिस्र और फारस जुड़े। उन्होंने दीवान व हिजरी कैलेंडर शुरू किए। 644 ई. में उनकी हत्या हुई।',
      es: 'Compañero cercano de Mahoma, fue elegido segundo califa en 634.\n\nBajo su gobierno se integraron Damasco, Jerusalén, Egipto y gran parte de Persia. Murió asesinado en 644.',
      ru: 'Близкий сподвижник Мухаммеда, стал вторым халифом в 634 г.\n\nПри нём вошли Дамаск, Иерусалим, Египет и большая часть Персии. Убит в 644 г.',
      zh: '他曾是穆罕默德的亲近同伴，634年继阿布·伯克尔之后任第二任哈里发。\n\n任内大马士革、耶路撒冷、埃及与波斯纳入版图，644年遇刺身亡。',
      ar: 'كان من أقرب صحابة النبي محمد، وتولى الخلافة الثانية عام 634 م بعد أبي بكر.\n\nفي عهده دخلت دمشق والقدس ومصر ومعظم فارس، وأسس الدواوين والتقويم الهجري، واغتيل عام 644 م.',
      fr: 'Compagnon proche de Mahomet, il devint deuxième calife en 634.\n\nSous son autorité entrèrent Damas, Jérusalem, l’Égypte et la Perse. Il fut assassiné en 644.',
      pt: 'Companheiro próximo de Maomé, tornou-se segundo califa em 634.\n\nSob sua liderança entraram Damasco, Jerusalém, Egito e grande parte da Pérsia. Foi assassinado em 644.',
      de: 'Als enger Gefährte Mohammeds wurde er 634 zweiter Kalif.\n\nUnter ihm kamen Damaskus, Jerusalem, Ägypten und Teile Persiens hinzu. 644 wurde er ermordet.',
      ja: 'ムハンマドの近侍として仕え、634年に第2代カリフとなった。\n\nダマスカス・エルサレム・エジプト・ペルシアを統治下に置き、644年に暗殺された。',
      ko: '무함마드의 가까운 동료로 634년 제2대 칼리프가 되었다.\n\n재임 중 다마스쿠스·예루살렘·이집트·페르시아를 편입했고 644년 암살되었다.'
    },
    worldview: {
      bn: 'শাসক জনগণের প্রভু নন, বরং সেবক—প্রত্যেক কর্মকর্তার কাজের হিসাব রাষ্ট্রের ও স্রষ্টার কাছে দিতে হবে।',
      en: 'A ruler is a steward accountable to the public and to God, not a privileged master.',
      hi: 'शासक जनता का सेवक है और हर अधिकारी को अपने काम का हिसाब देना होगा।',
      es: 'El gobernante es un servidor sujeto a rendición de cuentas.',
      ru: 'Правитель — не господин, а ответственный служитель народа.',
      zh: '统治者是肩负责任的受托者，须对民众与信仰交账。',
      ar: 'الحاكم أمين مسؤول أمام الناس وأمام الله، لا سيد متسلط.',
      fr: 'Le dirigeant est un serviteur redevable envers le peuple.',
      pt: 'O governante é um servidor sujeito à prestação de contas.',
      de: 'Ein Herrscher ist Verwalter mit Rechenschaftspflicht gegenüber dem Volk.',
      ja: '統治者は民の上に立つ主ではなく、責任を負う奉仕者である。',
      ko: '통치자는 특권적 주인이 아니라 책임지는 봉사자다.'
    },
    signatureWorks: {
      bn: ['হিজরি সন প্রবর্তন', 'বায়তুল মাল ও দিওয়ান (প্রশাসনিক রেজিস্টার)'],
      en: ['Adoption of the Hijri calendar', 'Diwan public registries and treasury system'],
      hi: ['हिजरी कैलेंडर की शुरुआत', 'दीवान रजिस्टर व बैतुल माल व्यवस्था'],
      es: ['Calendario hiyrí', 'Registros diwan y tesorería pública'],
      ru: ['Календарь хиджры', 'Реестры диван и казначейство'],
      zh: ['确立伊斯兰历（希吉来历）', '迪万财政名册与国库'],
      ar: ['اعتماد التقويم الهجري', 'الدواوين ونظام بيت المال'],
      fr: ['Calendrier hégirien', 'Registres diwan et trésor public'],
      pt: ['Calendário islâmico', 'Registros diwan e tesouro público'],
      de: ['Hidschra-Kalender', 'Diwan-Register und Staatskasse'],
      ja: ['ヒジュラ暦の導入', 'ディーワーン台帳と国庫'],
      ko: ['히즈라력 도입', '디완 장부 및 국고 제도']
    },
    societalImpact: {
      bn: 'মসজিদ, আদালত, প্রাদেশিক গভর্নরের হিসাবরক্ষণ ও হিজরি ক্যালেন্ডার মুসলিম সমাজে শতাব্দীর পর শতাব্দী টিকে ছিল।',
      en: 'His administrative practices and the Hijri calendar shaped Islamic states across Asia, Africa, and the Middle East for centuries.',
      hi: 'उनकी प्रशासनिक पद्धति और हिजरी कैलेंडर सदियों तक इस्लामी राज्यों का आधार रहे।',
      es: 'Sus prácticas administrativas y el calendario hiyrí perduraron siglos.',
      ru: 'Его административные практики и календарь веками влияли на исламский мир.',
      zh: '其行政制度与伊斯兰历在亚非与中东延续了数个世纪。',
      ar: 'شكّلت ممارساته الإدارية والتقويم الهجري مؤسسات الدول الإسلامية لقرون.',
      fr: 'Ses pratiques administratives et le calendrier marquèrent durablement le monde musulman.',
      pt: 'Suas práticas administrativas e o calendário moldaram Estados islâmicos por séculos.',
      de: 'Seine Verwaltung und der Kalender prägten islamische Reiche über Jahrhunderte.',
      ja: '彼の行政慣行とヒジュラ暦は長きにわたり各地の統治に影響した。',
      ko: '그의 행정 관행과 히즈라력은 오랜 세월 이슬람 세계의 제도에 영향을 주었다.'
    },
    relevanceToday: {
      bn: 'ক্ষমতায় থেকেও ব্যক্তিগত সম্পদ বাড়ানো থেকে বিরত থাকা ও সাধারণ মানুষের অভাব সরাসরি খোঁজ নেওয়া—জনসেবার এই আদর্শ আজও মানুষকে প্রেরণা দেয়।',
      en: 'His reputation for separating personal wealth from state funds remains a widely cited standard of public ethics.',
      hi: 'निजी संपत्ति और सरकारी धन को अलग रखने की उनकी मिसाल आज भी सार्वजनिक नैतिकता में याद की जाती है।',
      es: 'Separar fortuna personal y fondos públicos sigue siendo un ideal ético vigente.',
      ru: 'Разделение личных средств и казны остаётся значимым ориентиром честности.',
      zh: '严格区分个人财产与公共财政的做法至今仍被视为公德典范。',
      ar: 'لا يزال الفصل بين المال الخاص والمال العام معيارًا أخلاقيًا يُستشهد به حتى اليوم.',
      fr: 'Séparer fortune privée et trésor public reste un idéal éthique fort.',
      pt: 'Separar bens pessoais e verba pública segue como padrão ético.',
      de: 'Die Trennung von Privatvermögen und Staatskasse gilt weiter als Maßstab.',
      ja: '私財と公金を分けた姿勢は、公職の倫理として今も語られている。',
      ko: '사유재산과 공적 자금을 엄격히 나눈 태도는 오늘날에도 공직 윤리로 언급된다.'
    },
    controversySummary: {
      bn: 'উত্তরাধিকার প্রশ্নে সুন্নি ও শিয়া ঐতিহ্যে উমর (রা.)-কে নিয়ে ভিন্ন ও বিপরীত মূল্যায়ন রয়েছে। এছাড়া "উমরের চুক্তি"-র কঠোর ধারাগুলো অনেক ইতিহাসবিদের মতে পরবর্তী যুগে লিখিত রূপ পায়।',
      en: 'Sunni and Shia traditions hold sharply differing views on his role in succession after the Prophet. Historians also note that stricter clauses of the "Pact of Umar" likely evolved after his lifetime.',
      hi: 'उत्तराधिकार पर सुन्नी और शिया दृष्टिकोण भिन्न हैं, और "उमर की संधि" के कड़े नियम बाद की सदियों में बने माने जाते हैं।',
      es: 'Suníes y chiíes difieren sobre la sucesión; además, el «Pacto de Umar» se consolidó en épocas posteriores.',
      ru: 'Сунниты и шииты по-разному оценивают вопрос преемственности, а строгий «Пакт Умара» сложился позже.',
      zh: '逊尼派与什叶派在继任问题上评价分歧明显；《欧麦尔公约》的严苛条款多被认为成文于后世。',
      ar: 'يختلف السُنّة والشيعة حول دوره في الخلافة، ويرجّح مؤرخون أن صيغة «الشروط العمرية» المتشددة تبلورت لاحقًا.',
      fr: 'Sunnites et chiites divergent sur la succession ; le « Pacte d’Omar » fut surtout rédigé plus tard.',
      pt: 'Sunitas e xiitas divergem sobre a sucessão; o «Pacto de Umar» se firmou posteriormente.',
      de: 'Sunniten und Schiiten bewerten die Nachfolge unterschiedlich; der strenge „Pakt Umars“ entstand wohl später.',
      ja: '後継問題でスンニ派とシーア派の見解が分かれ、「ウマルの規約」も後世の成立とする説が有力。',
      ko: '계승 문제를 두고 수니파와 시아파의 시각이 다르며 「우마르 협정」도 후대에 정리된 것으로 본다.'
    },
    timeline: [
      { year: '634 CE', event: { bn: 'আবু বকর (রা.)-এর পর দ্বিতীয় খলিফা নির্বাচিত হন।', en: 'Succeeds Abu Bakr as the second caliph.', hi: 'अबू बक्र के बाद दूसरे खलीफा बने।', es: 'Sucede a Abu Bakr como segundo califa.', ru: 'Сменяет Абу Бакра на посту халифа.', zh: '继任第二任哈里发。', ar: 'خلف أبا بكر ثانيَ الخلفاء الراشدين.', fr: 'Succède à Abou Bakr comme deuxième calife.', pt: 'Sucede Abu Bakr como segundo califa.', de: 'Wird nach Abu Bakr zweiter Kalif.', ja: 'アブー・バクルを継ぎ第2代カリフに就任。', ko: '아부 바크르의 뒤를 이어 제2대 칼리프가 됨.' } },
      { year: 'c. 637–638 CE', event: { bn: 'জেরুজালেমে শান্তিপূর্ণ প্রবেশ ও হিজরি সনের প্রচলন।', en: 'Peaceful entry into Jerusalem and adoption of Hijri calendar.', hi: 'यरुशलम में शांतिपूर्ण प्रवेश और हिजरी कैलेंडर की शुरुआत।', es: 'Entrada pacífica en Jerusalén e inicio del calendario hiyrí.', ru: 'Мирный вход в Иерусалим и введение календаря хиджры.', zh: '和平进入耶路撒冷并启用伊斯兰历。', ar: 'دخول القدس صلحًا واعتماد التقويم الهجري.', fr: 'Entrée à Jérusalem et adoption du calendrier hégirien.', pt: 'Entrada em Jerusalém e calendário islâmico.', de: 'Einzug in Jerusalem und Einführung des Hidschra-Kalenders.', ja: 'エルサレム和平入城とヒジュラ暦導入。', ko: '예루살렘 평화 입성 및 히즈라력 도입.' } },
      { year: '644 CE', event: { bn: 'মদিনায় ফজরের নামাজের সময় আততায়ীর হামলায় নিহত।', en: 'Assassinated in Medina during morning prayer.', hi: 'मदीना में नमाज़ के दौरान हत्या।', es: 'Asesinado en Medina durante la oración.', ru: 'Убит в Медине во время молитвы.', zh: '在麦地那礼拜时遇刺身亡。', ar: 'اغتيل في المدينة أثناء صلاة الفجر.', fr: 'Assassiné à Médine pendant la prière.', pt: 'Assassinado em Medina durante a oração.', de: 'In Medina während des Gebets ermordet.', ja: 'メディナの礼拝中に暗殺される。', ko: '메디나에서 기도 중 암살됨.' } }
    ],
    lessonsLearned: {
      bn: ['বড় দায়িত্ব এলে সুশৃঙ্খল প্রতিষ্ঠান গড়ে তোলা অপরিহার্য।', 'ভিন্ন ধর্মীয় ঐতিহ্যের দৃষ্টিভঙ্গিকে শ্রদ্ধার সঙ্গে বোঝা জরুরি।'],
      en: ['Rapid growth requires fair, accountable institutions.', 'Respecting differing historical views builds honest understanding.'],
      hi: ['तेज़ विस्तार को संभालने के लिए पारदर्शी संस्थाएँ ज़रूरी हैं।', 'अलग धार्मिक दृष्टिकोणों को सम्मानपूर्वक समझना चाहिए।'],
      es: ['El crecimiento rápido exige instituciones justas.', 'Comprender visiones distintas enriquece la historia.'],
      ru: ['Быстрый рост требует прозрачных институтов.', 'Важно уважительно учитывать разные взгляды.'],
      zh: ['迅速扩张需要制度化与问责机制。', '应理性尊重不同宗教传统的多元视角。'],
      ar: ['التوسع السريع يحتاج إلى مؤسسات عادلة وخاضعة للمساءلة.', 'احترام تعدد وجهات النظر التاريخية يعزز الإنصاف.'],
      fr: ['Une croissance rapide exige des institutions responsables.', 'Respecter la pluralité des regards enrichit l’histoire.'],
      pt: ['Crescimento rápido exige instituições transparentes.', 'Respeitar visões históricas distintas traz equilíbrio.'],
      de: ['Rasches Wachstum braucht faire, prüfbare Institutionen.', 'Unterschiedliche Sichtweisen respektvoll einzuordnen stärkt Ehrlichkeit.'],
      ja: ['急成長には透明で責任ある制度が欠かせない。', '異なる歴史観を丁寧に扱うことが理解を深める。'],
      ko: ['급속한 성장에는 공정하고 책임 있는 제도가 필요하다.', '서로 다른 역사적 시각을 존중하며 보는 태도가 중요하다.']
    },
    relatedPeople: {
      bn: ['হযরত মুহাম্মদ (সা.)', 'সালাহউদ্দিন আইয়ুবি'],
      en: ['Prophet Muhammad', 'Saladin'],
      hi: ['पैगंबर मुहम्मद', 'सलाउद्दीन'],
      es: ['Mahoma', 'Saladino'],
      ru: ['Мухаммед', 'Саладин'],
      zh: ['穆罕默德', '萨拉丁'],
      ar: ['النبي محمد', 'صلاح الدين الأيوبي'],
      fr: ['Mahomet', 'Saladin'],
      pt: ['Maomé', 'Saladino'],
      de: ['Mohammed', 'Saladin'],
      ja: ['ムハンマド', 'サラディン'],
      ko: ['무함마드', '살라딘']
    },
    relatedBooks: {
      bn: ['Tarikh al-Tabari (ইতিহাস গ্রন্থ)'],
      en: ['History of al-Tabari'],
      hi: ['तारीख़ अल-तबरी'],
      es: ['Historia de al-Tabari'],
      ru: ['История ат-Табари'],
      zh: ['《泰伯里史》'],
      ar: ['تاريخ الطبري'],
      fr: ['Histoire d’al-Tabari'],
      pt: ['História de al-Tabari'],
      de: ['Geschichte des at-Tabari'],
      ja: ['『タバリーの歴史』'],
      ko: ['『타바리의 역사』']
    },
    relatedTopics: {
      bn: ['রাশিদুন খিলাফত', 'হিজরি সন', 'বায়তুল মাল'],
      en: ['Rashidun Caliphate', 'Hijri Calendar', 'Public Treasury'],
      hi: ['राशिदून खिलाफत', 'हिजरी कैलेंडर', 'बैतुल माल'],
      es: ['Califato Rashidun', 'Calendario hiyrí', 'Tesoro público'],
      ru: ['Праведный халифат', 'Календарь хиджры', 'Государственная казна'],
      zh: ['正统哈里发', '伊斯兰历', '国库制度'],
      ar: ['الخلافة الراشدة', 'التقويم الهجري', 'بيت المال'],
      fr: ['Califat Rachidun', 'Calendrier hégirien', 'Trésor public'],
      pt: ['Califado Ortodoxo', 'Calendário islâmico', 'Tesouro público'],
      de: ['Rechtgeleitete Kalifen', 'Hidschra-Kalender', 'Staatskasse'],
      ja: ['正統カリフ時代', 'ヒジュラ暦', '国庫制度'],
      ko: ['정통 칼리프 시대', '히즈라력', '국고 제도']
    },
    sources: [
      { title: 'Umar I — Second Caliph', authorOrOrg: 'Encyclopædia Britannica', url: 'https://www.britannica.com/biography/Umar-I', verifiedDate: VDATE, note: { bn: 'খিলাফতকাল, প্রশাসনিক সংস্কার ও মৃত্যু যাচাইকৃত।', en: 'Verified caliphate reforms and dates.' } },
      { title: 'Umar — Overview', authorOrOrg: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Umar', verifiedDate: VDATE, note: { bn: 'সুন্নি-শিয়া দৃষ্টিভঙ্গি ও উমরের চুক্তির ঐতিহাসিক তথ্য যাচাইকৃত।', en: 'Cross-checked Sunni-Shia views and Pact of Umar notes.' } }
    ]
  }
};
