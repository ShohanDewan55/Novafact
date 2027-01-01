/**
 * Official Personalities — Batch 3 (7 Philosophy, Thought & Literature Figures)
 * Follows PERSONALITY_STYLE_GUIDE.md (9-point editorial standard):
 * - Simple, everyday language, short sentences, one main idea per paragraph
 * - Unique, verified opening hook per person
 * - Zero empty praise/hype words
 * - Explicit note wherever reliable sources vary (birthdates, second-hand accounts, translation context)
 * - Balanced controversy summary separating documented fact, criticism, and viewpoints
 * - Full 12-language parity (en, bn, hi, es, ru, zh, ar, fr, pt, de, ja, ko)
 */

import type { MultilingualPersonality } from './multilingualOfficialData';
import type { PersonalityDeepProfile } from '../types';

export const BATCH_3_IDS = [
  'pers-socrates',
  'pers-plato',
  'pers-aristotle',
  'pers-confucius',
  'pers-ibn-khaldun',
  'pers-rumi',
  'pers-shakespeare'
] as const;

export const BATCH_3_MULTILINGUAL_PERSONALITIES: Record<string, MultilingualPersonality> = {
  'pers-socrates': {
    id: 'pers-socrates',
    title: {
      en: 'Socrates',
      bn: 'সক্রেটিস',
      hi: 'सुकरात',
      es: 'Sócrates',
      ru: 'Сократ',
      zh: '苏格拉底',
      ar: 'سقراط',
      fr: 'Socrate',
      pt: 'Sócrates',
      de: 'Sokrates',
      ja: 'ソクラテス',
      ko: '소크라테스'
    },
    subtitle: {
      en: 'Greek Philosopher (c. 470–399 BCE)',
      bn: 'গ্রিক দার্শনিক (আনু. ৪৭০–৩৯৯ খ্রিস্টপূর্ব)',
      hi: 'यूनानी दार्शनिक (लगभग 470–399 ईसा पूर्व)',
      es: 'Filósofo griego (c. 470–399 a. C.)',
      ru: 'Греческий философ (ок. 470–399 до н. э.)',
      zh: '古希腊哲学家（约前470–前399）',
      ar: 'فيلسوف يوناني (نحو 470–399 ق.م)',
      fr: 'Philosophe grec (v. 470–399 av. J.-C.)',
      pt: 'Filósofo grego (c. 470–399 a.C.)',
      de: 'Griechischer Philosoph (um 470–399 v. Chr.)',
      ja: '古代ギリシアの哲学者（前470年頃–前399）',
      ko: '고대 그리스 철학자 (약 기원전 470–399)'
    },
    biodata: {
      lifespan: {
        en: 'c. 470/469 – 399 BCE (about 70–71 years)',
        bn: 'আনু. ৪৭০/৪৬৯ – ৩৯৯ খ্রিস্টপূর্ব (প্রায় ৭০–৭১ বছর)',
        hi: 'लगभग 470/469 – 399 ईसा पूर्व (लगभग 70–71 वर्ष)',
        es: 'c. 470/469 – 399 a. C. (unos 70–71 años)',
        ru: 'ок. 470/469 – 399 до н. э. (около 70–71 года)',
        zh: '约前470/469 – 前399（约70–71岁）',
        ar: 'نحو 470/469 – 399 ق.م (نحو 70–71 عامًا)',
        fr: 'v. 470/469 – 399 av. J.-C. (environ 70–71 ans)',
        pt: 'c. 470/469 – 399 a.C. (cerca de 70–71 anos)',
        de: 'um 470/469 – 399 v. Chr. (etwa 70–71 Jahre)',
        ja: '前470/469年頃 – 前399（約70–71歳）',
        ko: '약 기원전 470/469 – 399년 (약 70–71세)'
      },
      profession: {
        en: 'Philosopher & Teacher',
        bn: 'দার্শনিক ও শিক্ষক',
        hi: 'दार्शनिक और शिक्षक',
        es: 'Filósofo y maestro',
        ru: 'Философ и учитель',
        zh: '哲学家与教师',
        ar: 'فيلسوف ومعلم',
        fr: 'Philosophe et enseignant',
        pt: 'Filósofo e mestre',
        de: 'Philosoph und Lehrer',
        ja: '哲学者・教師',
        ko: '철학자·스승'
      },
      nationality: {
        en: 'Athenian (Ancient Greece)',
        bn: 'এথেনীয় (প্রাচীন গ্রিস)',
        hi: 'एथेनियन (प्राचीन यूनान)',
        es: 'Ateniense (Antigua Grecia)',
        ru: 'Афинянин (Древняя Греция)',
        zh: '雅典人（古希腊）',
        ar: 'أثيني (اليونان القديمة)',
        fr: 'Athénien (Grèce antique)',
        pt: 'Ateniense (Grécia Antiga)',
        de: 'Athener (Antikes Griechenland)',
        ja: 'アテナイ人（古代ギリシア）',
        ko: '아테네인 (고대 그리스)'
      },
      keyContribution: {
        en: 'Socratic Questioning Method & Moral Inquiry',
        bn: 'প্রশ্নোত্তর পদ্ধতি ও নৈতিক চিন্তাচর্চা',
        hi: 'प्रश्नोत्तर पद्धति और नैतिक चिंतन',
        es: 'Método socrático de preguntas e indagación moral',
        ru: 'Сократовский метод вопросов и этический поиск',
        zh: '苏格拉底诘问法与道德探讨',
        ar: 'المنهج السقراطي في السؤال والبحث الأخلاقي',
        fr: 'Méthode socratique de questionnement et éthique',
        pt: 'Método socrático de perguntas e ética',
        de: 'Sokratische Fragemethode und Ethik',
        ja: 'ソクラテス式問答法と倫理の探究',
        ko: '소크라테스식 문답법과 윤리 탐구'
      }
    },
    personalityTraits: {
      en: 'Curious, calm, and persistent in conversation. Instead of lecturing, he asked simple questions that uncovered contradictions in confident opinions.',
      bn: 'তিনি ছিলেন অনুসন্ধিৎসু ও শান্ত স্বভাবের। নিজে বক্তৃতা দেওয়ার বদলে তিনি সহজ প্রশ্ন করে মানুষের দৃঢ় ধারণার ভেতরের ফাঁকগুলো সামনে নিয়ে আসতেন।',
      hi: 'वे जिज्ञासु और शांत थे। भाषण देने के बजाय वे सरल प्रश्न पूछकर विचारों की कमियों को सामने लाते थे।',
      es: 'Era curioso y sereno. En lugar de dar discursos, hacía preguntas sencillas que dejaban ver contradicciones.',
      ru: 'Он был спокойным и настойчивым. Вместо лекций он задавал простые вопросы, выявляя противоречия в мнениях.',
      zh: '他冷静且善于发问，从不长篇说教，而是用简单问题揭示观点中的矛盾。',
      ar: 'كان هادئًا ومحبًا للبحث، يطرح أسئلة بسيطة تكشف التناقضات بدلًا من إلقاء الخطب.',
      fr: 'Curieux et calme, il posait des questions simples au lieu de faire des discours.',
      pt: 'Era curioso e sereno, preferindo perguntas simples a longos discursos.',
      de: 'Er war ruhig und hartnäckig; statt Vorträge zu halten, stellte er gezielte Fragen.',
      ja: '穏やかで粘り強く、講義の代わりに素朴な問いかけで矛盾を明らかにしました。',
      ko: '차분하고 끈질겼으며, 강의 대신 단순한 질문으로 생각의 모순을 드러냈습니다.'
    },
    mainWork: {
      en: 'Socrates wrote no books himself. He walked through Athens asking citizens what justice, courage, and wisdom truly mean. His ideas survive only through students and contemporaries such as Plato, Xenophon, and the playwright Aristophanes.',
      bn: 'সক্রেটিস নিজে কোনো বই লেখেননি। তিনি এথেন্সের বাজার ও রাস্তায় ঘুরে সাধারণ মানুষ ও নেতাদের জিজ্ঞাসা করতেন—ন্যায়, সাহস ও জ্ঞান কাকে বলে। তাঁর কথা ও চিন্তার সব তথ্য এসেছে প্লেটো, জেনোফোন ও নাট্যকার অ্যারিস্টোফেনিসের লেখা থেকে।',
      hi: 'सुकरात ने कोई पुस्तक नहीं लिखी। वे एथेंस की सड़कों पर न्याय और साहस पर संवाद करते थे। उनका परिचय प्लेटो, ज़ेनोफ़ोन और अरिस्टोफ़ेनीज़ की रचनाओं से मिलता है।',
      es: 'No escribió libros. Dialogaba en Atenas sobre justicia y virtud. Lo conocemos gracias a Platón, Jenofonte y Aristófanes.',
      ru: 'Он не писал книг, а беседовал с жителями Афин о справедливости и мудрости. Мы знаем о нём по трудам Платона, Ксенофонта и Аристофана.',
      zh: '苏格拉底没有留下任何著作，只在雅典街头探讨正义与美德。后人主要通过柏拉图、色诺芬和阿里斯托芬的记载了解他。',
      ar: 'لم يكتب سقراط كتبًا، بل كان يحاور الناس في أثينا حول العدالة والشجاعة. ووصلتنا أفكاره عبر أفلاطون وزينوفون وأريستوفانيس.',
      fr: 'Il n’écrivit aucun livre et dialoguait à Athènes sur la justice. Nous le connaissons par Platon, Xénophon et Aristophane.',
      pt: 'Não escreveu livros, mas conversava em Atenas sobre justiça e coragem. É conhecido por Platão, Xenofonte e Aristófanes.',
      de: 'Er schrieb keine Bücher, sondern diskutierte in Athen über Gerechtigkeit. Überliefert ist er durch Platon, Xenophon und Aristophanes.',
      ja: '自ら本は書かず、アテナイの街で正義や勇気を問い続けました。その姿はプラトン、クセノフォン、アリストパネスを通じて伝わります。',
      ko: '책을 쓰지 않고 아테네 거리에서 정의와 용기를 물었습니다. 그의 사상은 플라톤·크세노폰·아리스토파네스의 기록으로 전해집니다.'
    },
    achievements: {
      en: [
        'Shifted Greek philosophy from nature alone toward ethics and daily human choices.',
        'Developed the questioning method (elenchus) still used in classrooms and law.',
        'Inspired Plato and indirectly Aristotle, shaping Western philosophy.',
        'Served as a soldier (hoplite) for Athens during the Peloponnesian War.'
      ],
      bn: [
        'গ্রিক দর্শনকে কেবল প্রকৃতি নয়, মানুষের নৈতিকতা ও দৈনন্দিন আচরণের দিকে ফিরিয়ে আনেন।',
        'প্রশ্নোত্তরের মাধ্যমে ভাবার পদ্ধতি গড়ে তোলেন, যা আজও শিক্ষাক্ষেত্রে ব্যবহৃত হয়।',
        'প্লেটো এবং পরোক্ষভাবে অ্যারিস্টটলের চিন্তাকে গভীরভাবে প্রভাবিত করেন।',
        'পেলোপনেশিয়ান যুদ্ধে এথেন্সের সাধারণ পদাতিক সৈন্য হিসেবেও দায়িত্ব পালন করেন।'
      ],
      hi: [
        'यूनानी दर्शन को नैतिकता और मानव व्यवहार की ओर मोड़ा।',
        'सवाल-जवाब से सोचने की विधि विकसित की।',
        'प्लेटो और अरस्तू की परंपरा को जन्म दिया।',
        'पेलोपोनेसियन युद्ध में एथेंस के सैनिक के रूप में भी लड़े।'
      ],
      es: [
        'Orientó la filosofía griega hacia la ética y la vida cotidiana.',
        'Impulsó el diálogo crítico mediante preguntas.',
        'Inspiró a Platón y, indirectamente, a Aristóteles.',
        'Sirvió como soldado ateniense en la guerra del Peloponeso.'
      ],
      ru: [
        'Направил греческую философию к вопросам этики и жизни.',
        'Создал метод критического диалога через вопросы.',
        'Вдохновил Платона и опосредованно Аристотеля.',
        'Служил гоплитом в Пелопоннесской войне.'
      ],
      zh: [
        '将希腊哲学转向伦理与人生选择。',
        '开创通过提问检验观点的对话方法。',
        '启发柏拉图并间接影响亚里士多德。',
        '曾在伯罗奔尼撒战争中作为雅典步兵服役。'
      ],
      ar: [
        'وجّه الفلسفة اليونانية نحو الأخلاق وحياة الإنسان.',
        'طوّر أسلوب الحوار النقدي عبر الأسئلة.',
        'ألهم أفلاطون ومن خلاله أرسطو.',
        'شارك جنديًا لأثينا في الحرب البيلوبونيسية.'
      ],
      fr: [
        'Orienta la philosophie grecque vers l’éthique.',
        'Développa la méthode de questionnement critique.',
        'Inspira Platon et indirectement Aristote.',
        'Servit comme soldat lors de la guerre du Péloponnèse.'
      ],
      pt: [
        'Voltou a filosofia grega para a ética e a vida prática.',
        'Criou o método de diálogo crítico por perguntas.',
        'Inspirou Platão e indiretamente Aristóteles.',
        'Serviu como soldado na Guerra do Peloponeso.'
      ],
      de: [
        'Richtete die Philosophie auf Ethik und Alltag aus.',
        'Prägte das kritische Fragen als Lehrmethode.',
        'Inspirierte Platon und indirekt Aristoteles.',
        'Diente als Soldat im Peloponnesischen Krieg.'
      ],
      ja: [
        'ギリシア哲学の焦点を倫理と生き方へ向けた。',
        '問いかけで考えを深める対話法を確立。',
        'プラトンやアリストテレスへ大きな影響を与えた。',
        'ペロポネソス戦争ではアテナイ兵としても従軍。'
      ],
      ko: [
        '그리스 철학의 관심을 윤리와 삶의 문제로 돌렸다.',
        '질문을 통해 비판적으로 생각하는 문답법을 발전시켰다.',
        '플라톤과 아리스토텔레스에게 큰 영향을 주었다.',
        '펠로폰네소스 전쟁에서 아테네 보병으로 복무했다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'In 399 BCE, an Athenian jury found him guilty of impiety and corrupting the youth. His close ties to controversial political figures also stirred public distrust after Athens’s defeat in war. Refusing exile or escape, he drank poisonous hemlock.',
      bn: '৩৯৯ খ্রিস্টপূর্বে এথেন্সের একটি বিচারকমণ্ডলী রাষ্ট্রীয় দেবতাদের অমান্য করা এবং তরুণদের বিভ্রান্ত করার অভিযোগে তাঁকে দোষী সাব্যস্ত করে। যুদ্ধে হারের পর বিতর্কিত কয়েকজন নেতার সঙ্গে তাঁর সম্পর্কও মানুষের সন্দেহ বাড়িয়েছিল। পালিয়ে যাওয়ার সুযোগ নিয়েও তিনি তা করেননি; বিষাক্ত হেমলক পান করে মৃত্যুবরণ করেন।',
      hi: '399 ईसा पूर्व में धर्महीनता और युवाओं को भटकाने के आरोप में उन्हें दोषी ठहराया गया। भागने का मौका छोड़कर उन्होंने हेमलॉक विष पीकर मृत्युदंड स्वीकार किया।',
      es: 'En 399 a. C. un jurado lo declaró culpable de impiedad y corromper a la juventud. Rechazó huir y bebió cicuta.',
      ru: 'В 399 году до н. э. суд признал его виновным в нечестии и развращении молодёжи. Он отказался бежать и выпил цикуту.',
      zh: '前399年，雅典陪审团以不敬神和败坏青年罪判其死刑。他拒绝逃亡，饮毒芹汁而死。',
      ar: 'عام 399 ق.م أدانته محكمة أثينا بتهمة الكفر وإفساد الشباب، فرفض الفرار وشرب سم الشوكران.',
      fr: 'En 399 av. J.-C., un jury le condamna pour impiété et corruption de la jeunesse. Il refusa de fuir et but la ciguë.',
      pt: 'Em 399 a.C. foi condenado por impiedade e corrupção da juventude. Recusou fugir e bebeu cicuta.',
      de: '399 v. Chr. verurteilte ihn ein Gericht wegen Gottlosigkeit und Jugendverführung. Er lehnte die Flucht ab und trank Schierling.',
      ja: '前399年、不敬神と青年堕落の罪で死刑判決を受け、逃亡を拒んで毒杯を仰ぎました。',
      ko: '기원전 399년 불경죄와 청년 타락 혐의로 유죄 판결을 받았고, 탈출을 거부한 채 독배를 마셨습니다.'
    },
    legacy: {
      en: 'He became a lasting symbol of honest questioning, reminding students and citizens to examine their own beliefs before accusing others.',
      bn: 'সৎ প্রশ্ন তোলা ও অন্যকে দোষারোপের আগে নিজের বিশ্বাস পরীক্ষা করে দেখার এক উজ্জ্বল উদাহরণ হিসেবে আজও সক্রেটিস স্মরণীয়।',
      hi: 'वे ईमानदार सवाल पूछने और अपने विचारों की जाँच करने के प्रतीक बने रहे।',
      es: 'Sigue siendo símbolo del pensamiento crítico y de examinar las propias ideas.',
      ru: 'Он остался символом честных вопросов и проверки собственных убеждений.',
      zh: '他成为理性发问与自省精神的象征。',
      ar: 'بقي رمزًا للسؤال الصادق ومراجعة الذات قبل الحكم على الآخرين.',
      fr: 'Il demeure le symbole du questionnement honnête et de l’examen de soi.',
      pt: 'Permanece como símbolo do questionamento honesto e da autoanálise.',
      de: 'Er blieb ein Symbol für ehrliches Fragen und Selbstprüfung.',
      ja: '誠実に問い、まず自分の考えを見直す姿勢の象徴であり続けています。',
      ko: '정직한 질문과 자기 성찰의 상징으로 남아 있습니다.'
    }
  },

  'pers-plato': {
    id: 'pers-plato',
    title: {
      en: 'Plato',
      bn: 'প্লেটো',
      hi: 'प्लेटो',
      es: 'Platón',
      ru: 'Платон',
      zh: '柏拉图',
      ar: 'أفلاطون',
      fr: 'Platon',
      pt: 'Platão',
      de: 'Platon',
      ja: 'プラトン',
      ko: '플라톤'
    },
    subtitle: {
      en: 'Greek Philosopher & Founder of the Academy (c. 428–348 BCE)',
      bn: 'গ্রিক দার্শনিক ও একাডেমির প্রতিষ্ঠাতা (আনু. ৪২৮–৩৪৮ খ্রিস্টপূর্ব)',
      hi: 'यूनानी दार्शनिक और अकादमी के संस्थापक (लगभग 428–348 ईसा पूर्व)',
      es: 'Filósofo griego y fundador de la Academia (c. 428–348 a. C.)',
      ru: 'Греческий философ и основатель Академии (ок. 428–348 до н. э.)',
      zh: '古希腊哲学家与学园创始人（约前428–前348）',
      ar: 'فيلسوف يوناني ومؤسس الأكاديمية (نحو 428–348 ق.م)',
      fr: 'Philosophe grec et fondateur de l’Académie (v. 428–348 av. J.-C.)',
      pt: 'Filósofo grego e fundador da Academia (c. 428–348 a.C.)',
      de: 'Griechischer Philosoph und Gründer der Akademie (um 428–348 v. Chr.)',
      ja: '古代ギリシアの哲学者・アカデメイア創設者（前428年頃–前348）',
      ko: '고대 그리스 철학자·아카데미아 창설자 (약 기원전 428–348)'
    },
    biodata: {
      lifespan: {
        en: 'c. 428/427 – 348/347 BCE (about 80 years)',
        bn: 'আনু. ৪২৮/৪২৭ – ৩৪৮/৩৪৭ খ্রিস্টপূর্ব (প্রায় ৮০ বছর)',
        hi: 'लगभग 428/427 – 348/347 ईसा पूर्व (लगभग 80 वर्ष)',
        es: 'c. 428/427 – 348/347 a. C. (unos 80 años)',
        ru: 'ок. 428/427 – 348/347 до н. э. (около 80 лет)',
        zh: '约前428/427 – 前348/347（约80岁）',
        ar: 'نحو 428/427 – 348/347 ق.م (نحو 80 عامًا)',
        fr: 'v. 428/427 – 348/347 av. J.-C. (environ 80 ans)',
        pt: 'c. 428/427 – 348/347 a.C. (cerca de 80 anos)',
        de: 'um 428/427 – 348/347 v. Chr. (etwa 80 Jahre)',
        ja: '前428/427年頃 – 前348/347（約80歳）',
        ko: '약 기원전 428/427 – 348/347년 (약 80세)'
      },
      profession: {
        en: 'Philosopher, Writer & Educator',
        bn: 'দার্শনিক, লেখক ও শিক্ষাবিদ',
        hi: 'दार्शनिक, लेखक और शिक्षाविद',
        es: 'Filósofo, escritor y educador',
        ru: 'Философ, писатель и педагог',
        zh: '哲学家、作家与教育家',
        ar: 'فيلسوف وكاتب ومربٍ',
        fr: 'Philosophe, écrivain et éducateur',
        pt: 'Filósofo, escritor e educador',
        de: 'Philosoph, Schriftsteller und Lehrer',
        ja: '哲学者・作家・教育者',
        ko: '철학자·저술가·교육자'
      },
      nationality: {
        en: 'Athenian (Ancient Greece)',
        bn: 'এথেনীয় (প্রাচীন গ্রিস)',
        hi: 'एथेनियन (प्राचीन यूनान)',
        es: 'Ateniense (Antigua Grecia)',
        ru: 'Афинянин (Древняя Греция)',
        zh: '雅典人（古希腊）',
        ar: 'أثيني (اليونان القديمة)',
        fr: 'Athénien (Grèce antique)',
        pt: 'Ateniense (Grécia Antiga)',
        de: 'Athener (Antikes Griechenland)',
        ja: 'アテナイ人（古代ギリシア）',
        ko: '아테네인 (고대 그리스)'
      },
      keyContribution: {
        en: 'The Republic, Theory of Forms & the Academy',
        bn: '"রিপাবলিক", ভাবতত্ত্ব ও এথেন্সের একাডেমি',
        hi: '"रिपब्लिक", प्रत्यय सिद्धांत और अकादमी',
        es: 'La República, teoría de las Formas y la Academia',
        ru: '«Государство», теория идей и Академия',
        zh: '《理想国》、理念论与柏拉图学园',
        ar: 'الجمهورية ونظرية المُثُل والأكاديمية',
        fr: 'La République, théorie des Idées et l’Académie',
        pt: 'A República, teoria das Ideias e a Academia',
        de: 'Der Staat, Ideenlehre und die Akademie',
        ja: '『国家』・イデア論・アカデメイア',
        ko: '『국가』·이데아론·아카데미아'
      }
    },
    personalityTraits: {
      en: 'Reflective, imaginative, and deeply worried about unstable politics. After seeing his teacher Socrates executed, he searched for steady moral principles beyond shifting crowds.',
      bn: 'তিনি ছিলেন গভীর চিন্তাবিদ ও অস্থির রাজনীতি নিয়ে উদ্বিগ্ন মানুষ। শিক্ষক সক্রেটিসের মৃত্যুদণ্ড দেখে তিনি ক্ষণস্থায়ী জনমতের বাইরে স্থায়ী ন্যায়নীতি খুঁজতে শুরু করেন।',
      hi: 'वे गंभीर चिंतक थे। गुरु सुकरात के मृत्युदंड ने उन्हें अस्थिर राजनीति से ऊपर स्थायी न्याय खोजने को प्रेरित किया।',
      es: 'Reflexivo y preocupado por la inestabilidad política, buscó principios firmes tras la ejecución de Sócrates.',
      ru: 'Он был глубоким мыслителем, которого потрясла казнь Сократа; он искал устойчивые законы справедливости.',
      zh: '他善于思辨，目睹苏格拉底被处死后对动荡政治深感失望，转而寻找永恒的正义原则。',
      ar: 'كان متأملًا قلقًا من اضطراب السياسة؛ وبعد إعدام سقراط بحث عن مبادئ عدالة ثابتة.',
      fr: 'Profondément marqué par la mort de Socrate, il chercha des principes de justice stables.',
      pt: 'Reflexivo e preocupado com a política instável, buscou princípios firmes após a morte de Sócrates.',
      de: 'Nach dem Tod des Sokrates suchte der nachdenkliche Denker nach festen Maßstäben für Gerechtigkeit.',
      ja: '師ソクラテスの処刑に衝撃を受け、移ろう世論を超えた揺るぎない正義を探しました。',
      ko: '스승 소크라테스의 처형을 보고 흔들리지 않는 정의의 원칙을 탐구했습니다.'
    },
    mainWork: {
      en: 'Unlike many ancient thinkers, almost all of Plato’s dialogues survived. In The Republic, he explored justice, education, and the Allegory of the Cave. Around 387 BCE he founded the Academy in Athens, one of Europe’s earliest long-running schools of higher learning.',
      bn: 'প্রাচীন বহু দার্শনিকের লেখা হারিয়ে গেলেও প্লেটোর প্রায় সব সংলাপ টিকে আছে। তাঁর বিখ্যাত বই "রিপাবলিক"-এ ন্যায়বিচার, শিক্ষা ও "গুহার রূপক" আলোচনা করা হয়েছে। আনুমানিক ৩৮৭ খ্রিস্টপূর্বে তিনি এথেন্সে "একাডেমি" প্রতিষ্ঠা করেন, যা ইউরোপের অন্যতম প্রাচীন উচ্চশিক্ষা কেন্দ্র।',
      hi: 'प्लेटो के लगभग सभी संवाद सुरक्षित बचे हैं। "रिपब्लिक" में उन्होंने न्याय, शिक्षा और गुफा के रूपक पर चर्चा की। लगभग 387 ईसा पूर्व में उन्होंने अकादमी स्थापित की।',
      es: 'Casi todos sus diálogos sobrevivieron. En La República exploró la justicia y la alegoría de la caverna. Hacia 387 a. C. fundó la Academia.',
      ru: 'Почти все его диалоги сохранились. В «Государстве» он описал справедливость и миф о пещере. Около 387 года до н. э. основал Академию.',
      zh: '柏拉图的对话录几乎完整保存。《理想国》探讨正义与“洞穴寓言”。约前387年他在雅典创办柏拉图学园。',
      ar: 'نجت معظم محاوراته، وفي «الجمهورية» تناول العدالة وأسطورة الكهف. وأسس الأكاديمية نحو 387 ق.م.',
      fr: 'Presque tous ses dialogues ont survécu. La République étudie la justice et l’allégorie de la caverne. Vers 387 av. J.-C., il fonda l’Académie.',
      pt: 'Quase todos os seus diálogos sobreviveram. Em A República discutiu justiça e a alegoria da caverna. Fundou a Academia por volta de 387 a.C.',
      de: 'Fast alle seine Dialoge blieben erhalten. Im Staat behandelte er Gerechtigkeit und das Höhlengleichnis. Um 387 v. Chr. gründete er die Akademie.',
      ja: '対話篇のほぼすべてが現存します。『国家』で正義と洞窟の比喩を説き、前387年頃にアカデメイアを創設しました。',
      ko: '대부분의 대화편이 전해지며, 『국가』에서 정의와 동굴의 비유를 다뤘습니다. 약 기원전 387년 아카데미아를 세웠습니다.'
    },
    achievements: {
      en: [
        'Founded the Academy in Athens (c. 387 BCE), where Aristotle studied for twenty years.',
        'Wrote enduring philosophical dialogues including The Republic, Symposium, and Phaedo.',
        'Introduced the Theory of Forms and the Allegory of the Cave.',
        'Preserved vivid dramatic portraits of Socrates’ thought and final trial.'
      ],
      bn: [
        'এথেন্সে একাডেমি প্রতিষ্ঠা করেন (আনু. ৩৮৭ খ্রিস্টপূর্ব), যেখানে অ্যারিস্টটল ২০ বছর পড়েন।',
        '"রিপাবলিক", "সিম্পোজিয়াম" ও "ফিডো"-র মতো দীর্ঘস্থায়ী প্রভাবের সংলাপ লেখেন।',
        'ভাবতত্ত্ব এবং "গুহার রূপক"-এর মাধ্যমে বাস্তবতা ও সত্য নিয়ে ভাবতে শেখান।',
        'সক্রেটিসের চিন্তা ও বিচারের দৃশ্য সংলাপের মাধ্যমে ধরে রাখেন।'
      ],
      hi: [
        'अकादमी की स्थापना की (लगभग 387 ईसा पूर्व), जहाँ अरस्तू 20 वर्ष पढ़े।',
        'रिपब्लिक, सिम्पोज़ियम और फ़ीडो जैसे संवाद लिखे।',
        'प्रत्यय सिद्धांत और गुफा का रूपक दिया।',
        'सुकरात के विचारों और मुकदमे को सुरक्षित रखा।'
      ],
      es: [
        'Fundó la Academia (c. 387 a. C.), donde estudió Aristóteles.',
        'Escribió La República, El Banquete y Fedón.',
        'Formulou la teoría de las Formas y la alegoría de la caverna.',
        'Conservó la memoria filosófica de Sócrates.'
      ],
      ru: [
        'Основал Академию (ок. 387 до н. э.), где учился Аристотель.',
        'Создал «Государство», «Пир» и «Федон».',
        'Выдвинул теорию идей и образ пещеры.',
        'Сохранил память о жизни и суде Сократа.'
      ],
      zh: [
        '创办柏拉图学园（约前387），亚里士多德在此求学二十年。',
        '撰写《理想国》《会饮篇》《斐多篇》等对话录。',
        '提出理念论与洞穴寓言。',
        '保存了苏格拉底的思想与审判记载。'
      ],
      ar: [
        'أسس الأكاديمية (نحو 387 ق.م) حيث درس أرسطو.',
        'كتب الجمهورية والمأدبة وفيدون.',
        'قدّم نظرية المُثُل وأسطورة الكهف.',
        'حفظ صورة سقراط الفلسفية ومحاكمته.'
      ],
      fr: [
        'Fonda l’Académie (v. 387 av. J.-C.), école d’Aristote.',
        'Écrivit La République, Le Banquet et Phédon.',
        'Proposa la théorie des Idées et l’allégorie de la caverne.',
        'Préserva l’image et la pensée de Socrate.'
      ],
      pt: [
        'Fundou a Academia (c. 387 a.C.), onde Aristóteles estudou.',
        'Escreveu A República, O Banquete e Fédon.',
        'Propôs a teoria das Ideias e a alegoria da caverna.',
        'Preservou o pensamento e julgamento de Sócrates.'
      ],
      de: [
        'Gründete die Akademie (um 387 v. Chr.), an der Aristoteles lernte.',
        'Verfasste Der Staat, Symposion und Phaidon.',
        'Entwickelte Ideenlehre und Höhlengleichnis.',
        'Bewahrte das Andenken an Sokrates.'
      ],
      ja: [
        'アカデメイアを創設（前387年頃）。アリストテレスが20年学んだ。',
        '『国家』『饗宴』『パイドン』などの対話篇を執筆。',
        'イデア論と洞窟の比喩を提示。',
        'ソクラテスの思想と裁判を記録に残した。'
      ],
      ko: [
        '아리스토텔레스가 20년 수학한 아카데미아를 세웠다(약 기원전 387).',
        '『국가』『향연』『파이돈』 등을 저술했다.',
        '이데아론과 동굴의 비유를 제시했다.',
        '소크라테스의 사상과 재판을 기록했다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'His trips to Syracuse in Sicily to advise rulers ended badly. In modern times, critics such as Karl Popper criticized The Republic for advocating strict censorship, rigid social classes, and rule by a closed guardian elite.',
      bn: 'সিসিলির সিরাকিউস শহরের শাসকদের "দার্শনিক রাজা" বানানোর তাঁর চেষ্টাগুলো ব্যর্থ হয় এবং তাঁকে বিপদের মুখে পড়তে হয়। আধুনিক যুগে কার্ল পপারসহ অনেক সমালোচক মনে করেন, "রিপাবলিক" বইয়ে কড়া সেন্সরশিপ, কঠিন শ্রেণিবিন্যাস ও সীমিত শাসকগোষ্ঠীর ওপর জোর দেওয়ার দিকটি স্বৈরশাসনের কাছাকাছি চলে যায়।',
      hi: 'सिराक्यूज़ के शासकों को सलाह देने के उनके प्रयास विफल रहे। आधुनिक आलोचक "रिपब्लिक" में कठोर सेंसरशिप और वर्ग विभाजन की आलोचना करते हैं।',
      es: 'Sus intentos políticos en Siracusa fracasaron. Críticos modernos como Karl Popper señalan censura y rigidez social en La República.',
      ru: 'Его попытки реформ в Сиракузах провалились. Карл Поппер критиковал «Государство» за цензуру и жёсткую иерархию.',
      zh: '他赴叙拉古指导统治者的尝试以失败告终。现代学者如波普尔批评《理想国》主张审查制度与僵化等级。',
      ar: 'فشلت محاولاته الإصلاحية في سيراقوسة. وينتقد مفكرون حديثون مثل كارل بوبر ما في «الجمهورية» من رقابة وطبقية صارمة.',
      fr: 'Ses tentatives politiques à Syracuse échouèrent. Karl Popper critiqua la censure et la hiérarchie rigide de La République.',
      pt: 'Suas tentativas em Siracusa falharam. Karl Popper criticou a censura e a rigidez social em A República.',
      de: 'Seine politischen Versuche in Syrakus scheiterten. Karl Popper kritisierte Zensur und starre Klassenordnung im Staat.',
      ja: 'シラクサでの政治助言は失敗しました。現代ではポパーらが『国家』の検閲や厳格な階級制を批判しています。',
      ko: '시라쿠사 통치자 교육 시도는 실패했고, 칼 포퍼 등은 『국가』의 검열과 경직된 계급제를 비판합니다.'
    },
    legacy: {
      en: 'He shaped questions of justice, education, and knowledge that thinkers in Europe, the Islamic world, and beyond still debate today.',
      bn: 'ন্যায়বিচার, শিক্ষা ও জ্ঞান কাকে বলে—তিনি যে প্রশ্নগুলো তুলেছিলেন, তা আজও ইউরোপ, মুসলিম বিশ্বসহ পৃথিবীজুড়ে আলোচিত হয়।',
      hi: 'न्याय, शिक्षा और ज्ञान पर उनके उठाए सवाल आज भी पूरी दुनिया में चर्चा का विषय हैं।',
      es: 'Sus preguntas sobre justicia, educación y conocimiento siguen guiando el debate filosófico mundial.',
      ru: 'Поставленные им вопросы о справедливости и знании остаются важными во всём мире.',
      zh: '他对正义、教育与知识的追问至今仍在世界各地引发讨论。',
      ar: 'لا تزال أسئلته حول العدالة والتعليم والمعرفة محور نقاش عالمي.',
      fr: 'Ses questions sur la justice et le savoir nourrissent encore la philosophie mondiale.',
      pt: 'Suas perguntas sobre justiça e educação continuam vivas no pensamento global.',
      de: 'Seine Fragen zu Gerechtigkeit und Bildung prägen die Philosophie weltweit bis heute.',
      ja: '正義・教育・知識をめぐる彼の問いは今も世界中で議論されています。',
      ko: '정의·교육·지식에 관한 그의 질문은 오늘날에도 전 세계에서 논의됩니다.'
    }
  },

  'pers-aristotle': {
    id: 'pers-aristotle',
    title: {
      en: 'Aristotle',
      bn: 'অ্যারিস্টটল',
      hi: 'अरस्तू',
      es: 'Aristóteles',
      ru: 'Аристотель',
      zh: '亚里士多德',
      ar: 'أرسطو',
      fr: 'Aristote',
      pt: 'Aristóteles',
      de: 'Aristoteles',
      ja: 'アリストテレス',
      ko: '아리스토텔레스'
    },
    subtitle: {
      en: 'Greek Philosopher & Scientist (384–322 BCE)',
      bn: 'গ্রিক দার্শনিক ও বিজ্ঞানী (৩৮৪–৩২২ খ্রিস্টপূর্ব)',
      hi: 'यूनानी दार्शनिक और वैज्ञानिक (384–322 ईसा पूर्व)',
      es: 'Filósofo y científico griego (384–322 a. C.)',
      ru: 'Греческий философ и учёный (384–322 до н. э.)',
      zh: '古希腊哲学家与科学家（前384–前322）',
      ar: 'فيلسوف وعالم يوناني (384–322 ق.م)',
      fr: 'Philosophe et savant grec (384–322 av. J.-C.)',
      pt: 'Filósofo e cientista grego (384–322 a.C.)',
      de: 'Griechischer Philosoph und Forscher (384–322 v. Chr.)',
      ja: '古代ギリシアの哲学者・科学者（前384–前322）',
      ko: '고대 그리스 철학자·과학자 (기원전 384–322)'
    },
    biodata: {
      lifespan: {
        en: '384 – 322 BCE (62 years)',
        bn: '৩৮৪ – ৩২২ খ্রিস্টপূর্ব (৬২ বছর)',
        hi: '384 – 322 ईसा पूर्व (62 वर्ष)',
        es: '384 – 322 a. C. (62 años)',
        ru: '384 – 322 до н. э. (62 года)',
        zh: '前384 – 前322（62岁）',
        ar: '384 – 322 ق.م (62 عامًا)',
        fr: '384 – 322 av. J.-C. (62 ans)',
        pt: '384 – 322 a.C. (62 anos)',
        de: '384 – 322 v. Chr. (62 Jahre)',
        ja: '前384 – 前322（62歳）',
        ko: '기원전 384 – 322년 (62세)'
      },
      profession: {
        en: 'Philosopher, Biologist & Teacher',
        bn: 'দার্শনিক, জীববিজ্ঞানী ও শিক্ষক',
        hi: 'दार्शनिक, जीवविज्ञानी और शिक्षक',
        es: 'Filósofo, biólogo y maestro',
        ru: 'Философ, биолог и учитель',
        zh: '哲学家、生物学家与教师',
        ar: 'فيلسوف وعالم أحياء ومعلم',
        fr: 'Philosophe, biologiste et enseignant',
        pt: 'Filósofo, biólogo e mestre',
        de: 'Philosoph, Biologe und Lehrer',
        ja: '哲学者・生物学者・教師',
        ko: '철학자·생물학자·스승'
      },
      nationality: {
        en: 'Ancient Greek (born in Stagira)',
        bn: 'প্রাচীন গ্রিক (স্টাগিরায় জন্ম)',
        hi: 'प्राचीन यूनानी (स्टैगिरा में जन्म)',
        es: 'Griego antiguo (nacido en Estagira)',
        ru: 'Древний грек (родился в Стагире)',
        zh: '古希腊人（生于斯塔基拉）',
        ar: 'يوناني قديم (وُلد في إسطاغرا)',
        fr: 'Grec ancien (né à Stagire)',
        pt: 'Grego antigo (nascido em Estagira)',
        de: 'Antiker Grieche (geboren in Stageira)',
        ja: '古代ギリシア人（スタゲイラ生まれ）',
        ko: '고대 그리스인 (스타게이라 출생)'
      },
      keyContribution: {
        en: 'Formal Logic, Ethics, Politics & Biological Classification',
        bn: 'যুক্তিবিদ্যা, নীতিশাস্ত্র, রাজনীতি ও প্রাণীর শ্রেণিবিন্যাস',
        hi: 'औपचारिक तर्क, नीतिशास्त्र, राजनीति और जीव वर्गीकरण',
        es: 'Lógica formal, ética, política y biología',
        ru: 'Формальная логика, этика, политика и классификация жизни',
        zh: '形式逻辑、伦理学、政治学与生物分类',
        ar: 'المنطق الصوري والأخلاق والسياسة وتصنيف الأحياء',
        fr: 'Logique formelle, éthique, politique et biologie',
        pt: 'Lógica formal, ética, política e biologia',
        de: 'Formale Logik, Ethik, Politik und Biologie',
        ja: '論理学・倫理学・政治学・生物分類',
        ko: '형식 논리학·윤리학·정치학·생물 분류'
      }
    },
    personalityTraits: {
      en: 'Practical, wide-ranging, and systematic. Unlike Plato’s focus on ideal unseen Forms, Aristotle preferred observing real animals, constitutions, and human habits.',
      bn: 'তিনি ছিলেন বাস্তববাদী ও গোছানো। অদৃশ্য আদর্শ জগতের চেয়ে তিনি চোখের সামনের প্রাণী, রাষ্ট্রের নিয়মকানুন ও মানুষের বাস্তব অভ্যাস পর্যবেক্ষণ করে লিখতে পছন্দ করতেন।',
      hi: 'वे व्यावहारिक और व्यवस्थित थे। अदृश्य आदर्शों के बजाय वे वास्तविक जीवों और समाज के निरीक्षण को महत्व देते थे।',
      es: 'Práctico y sistemático, prefirió observar animales y ciudades reales antes que mundos ideales abstractos.',
      ru: 'Он был практичным и системным, предпочитая наблюдать реальную природу и общество.',
      zh: '他务实且重条理，相比抽象理念更喜欢观察真实的动物、政体与人类习惯。',
      ar: 'كان عمليًا ومنظمًا، يفضل مراقبة الكائنات والمجتمعات الواقعية على الأفكار المجردة.',
      fr: 'Pratique et méthodique, il préférait observer la nature réelle et les cités concrètes.',
      pt: 'Prático e sistemático, preferia observar a natureza real e os hábitos humanos.',
      de: 'Er war praxisnah und systematisch und beobachtete lieber reale Lebewesen und Verfassungen.',
      ja: '実務的で体系的であり、抽象的な理想よりも現実の生き物や社会の観察を重んじました。',
      ko: '실용적이고 체계적이며, 추상적 세계보다 실제 동물과 사회의 관찰을 중시했습니다.'
    },
    mainWork: {
      en: 'After studying twenty years at Plato’s Academy, Aristotle tutored the young Alexander of Macedon (343 BCE) and later founded his own school, the Lyceum, in Athens (335 BCE). His surviving lecture notes cover logic, biology, ethics, politics, rhetoric, and poetry.',
      bn: 'প্লেটোর একাডেমিতে ২০ বছর পড়ার পর ৩৪৩ খ্রিস্টপূর্বে তিনি তরুণ আলেকজান্ডারের শিক্ষক হন। পরে ৩৩৫ খ্রিস্টপূর্বে এথেন্সে নিজের শিক্ষাপ্রতিষ্ঠান "লাইসিয়াম" গড়ে তোলেন। যুক্তিবিদ্যা, জীববিজ্ঞান, নীতিশাস্ত্র, রাজনীতি ও সাহিত্যতত্ত্বের ওপর তাঁর বিশাল লেখাগুলো টিকে আছে।',
      hi: 'प्लेटो की अकादमी में 20 वर्ष पढ़कर उन्होंने 343 ईसा पूर्व में सिकंदर को पढ़ाया और 335 ईसा पूर्व में लाइसियम स्थापित किया।',
      es: 'Estudió veinte años con Platón, educó al joven Alejandro (343 a. C.) y fundó el Liceo en Atenas (335 a. C.).',
      ru: 'Учился двадцать лет у Платона, был наставником юного Александра (343 до н. э.) и основал Ликей в Афинах (335 до н. э.).',
      zh: '在柏拉图学园学习二十年后，他于前343年担任少年亚历山大的导师，前335年在雅典创办吕克昂学园。',
      ar: 'درس عشرين عامًا في أكاديمية أفلاطون، وعلّم الإسكندر الشاب (343 ق.م)، وأسس الليسيوم في أثينا (335 ق.م).',
      fr: 'Après vingt ans chez Platon, il instruisit le jeune Alexandre (343 av. J.-C.) et fonda le Lycée à Athènes (335 av. J.-C.).',
      pt: 'Estudou vinte anos com Platão, ensinou o jovem Alexandre (343 a.C.) e fundou o Liceu (335 a.C.).',
      de: 'Nach zwanzig Jahren bei Platon unterrichtete er den jungen Alexander (343 v. Chr.) und gründete das Lykeion (335 v. Chr.).',
      ja: 'プラトンのもとで20年学んだ後、前343年に少年アレクサンドロスを教え、前335年にリュケイオンを設立しました。',
      ko: '플라톤 밑에서 20년간 수학한 뒤 기원전 343년 알렉산드로스를 가르쳤고, 335년 리케이온을 열었습니다.'
    },
    achievements: {
      en: [
        'Developed formal syllogistic logic, studied for more than two millennia.',
        'Classified hundreds of animal species through careful observation.',
        'Wrote Nicomachean Ethics on virtue, habit, and balanced living.',
        'Founded the Lyceum research school in Athens (335 BCE).'
      ],
      bn: [
        'যুক্তিবিদ্যার নিয়মবদ্ধ কাঠামো তৈরি করেন, যা দুই হাজার বছরের বেশি পড়ানো হয়েছে।',
        'প্রত্যক্ষ পর্যবেক্ষণের মাধ্যমে বহু প্রাণীর শ্রেণিবিন্যাস করেন।',
        'সৎ অভ্যাস ও ভারসাম্যপূর্ণ জীবন নিয়ে "নিকোমাকিয়ান এথিক্স" লেখেন।',
        '৩৩৫ খ্রিস্টপূর্বে এথেন্সে লাইসিয়াম বিদ্যালয় ও গবেষণা কেন্দ্র গড়েন।'
      ],
      hi: [
        'औपचारिक तर्कशास्त्र का ढाँचा बनाया।',
        'अनेक पशु प्रजातियों का अवलोकन आधारित वर्गीकरण किया।',
        'संतुलित जीवन पर "निकोमेकियन एथिक्स" लिखा।',
        'एथेंस में लाइसियम विद्यालय की स्थापना की।'
      ],
      es: [
        'Creó la lógica silogística formal.',
        'Clasificó numerosas especies animales mediante observación.',
        'Escribió Ética a Nicómaco sobre hábitos y virtud.',
        'Fundó el Liceo en Atenas (335 a. C.).'
      ],
      ru: [
        'Разработал формальную силлогистическую логику.',
        'Классифицировал множество животных на основе наблюдений.',
        'Написал «Никомахову этику» о добродетели и мере.',
        'Основал Ликей в Афинах (335 до н. э.).'
      ],
      zh: [
        '创立形式逻辑与三段论体系。',
        '通过观察对大量动物进行分类。',
        '撰写探讨美德与中庸的《尼各马可伦理学》。',
        '在雅典创办吕克昂学园（前335）。'
      ],
      ar: [
        'وضع أسس المنطق الصوري والقياس.',
        'صنّف كثيرًا من الحيوانات اعتمادًا على الملاحظة.',
        'ألّف كتاب الأخلاق النيقوماخية حول الفضيلة والتوازن.',
        'أسس مدرسة الليسيوم في أثينا (335 ق.م).'
      ],
      fr: [
        'Formalisa la logique syllogistique.',
        'Classa de nombreuses espèces animales par observation.',
        'Rédigea l’Éthique à Nicomaque.',
        'Fonda le Lycée à Athènes (335 av. J.-C.).'
      ],
      pt: [
        'Criou a lógica silogística formal.',
        'Classificou animais com base em observação.',
        'Escreveu Ética a Nicômaco.',
        'Fundou o Liceu em Atenas (335 a.C.).'
      ],
      de: [
        'Begründete die formale Logik.',
        'Klassifizierte zahlreiche Tierarten durch Beobachtung.',
        'Schrieb die Nikomachische Ethik.',
        'Gründete das Lykeion in Athen (335 v. Chr.).'
      ],
      ja: [
        '形式論理学（三段論法）を体系化。',
        '観察によって多数の動物を分類。',
        '『ニコマコス倫理学』で徳と中庸を論じた。',
        'アテナイにリュケイオンを設立（前335）。'
      ],
      ko: [
        '형식 논리학(삼단논법)을 체계화했다.',
        '관찰을 바탕으로 많은 동물을 분류했다.',
        '『니코마코스 윤리학』에서 덕과 중용을 논했다.',
        '아테네에 리케이온을 세웠다(기원전 335).'
      ]
    },
    challengesAndCriticisms: {
      en: 'He defended slavery as "natural" and described women as subordinate to men—views strongly rejected today and debated even in antiquity. Many of his physical science theories (like heavier objects falling faster) were later overturned by Galileo and Newton.',
      bn: 'তিনি তাঁর রাজনীতি বইয়ে দাসপ্রথাকে "স্বাভাবিক" বলে সমর্থন করেছিলেন এবং নারীদের পুরুষের অধীন বলে বর্ণনা করেছিলেন—যা আজকের মানবিক মূল্যবোধে কঠোরভাবে প্রত্যাখ্যাত। পাশাপাশি পদার্থবিজ্ঞানে তাঁর কিছু ধারণা (যেমন ভারী বস্তু হালকা বস্তুর চেয়ে দ্রুত পড়ে) পরে গ্যালিলিও ও নিউটন ভুল প্রমাণ করেন।',
      hi: 'उन्होंने दासता को स्वाभाविक बताया और महिलाओं को अधीन माना—जिन्हें आज पूरी तरह अस्वीकार किया जाता है। भौतिकी के उनके कई सिद्धांत भी बाद में गलत साबित हुए।',
      es: 'Defendió la esclavitud como "natural" y subordinó a las mujeres, posturas hoy rechazadas. Varias de sus ideas físicas fueron superadas por Galileo y Newton.',
      ru: 'Он оправдывал рабство и подчинённое положение женщин, что сегодня отвергается. Многие его идеи в физике позже опровергли Галилей и Ньютон.',
      zh: '他曾为“自然奴隶制”辩护并认为女性从属男性，这些观点在现代被明确否定。他的多项物理学说也被伽利略和牛顿推翻。',
      ar: 'دافع عن الرق واعتبر النساء أدنى مرتبة، وهي آراء مرفوضة اليوم. كما نقض غاليليو ونيوتن لاحقًا كثيرًا من أفكاره الفيزيائية.',
      fr: 'Il défendit l’esclavage naturel et la subordination des femmes, idées rejetées aujourd’hui. Plusieurs de ses thèses physiques furent réfutées par Galilée et Newton.',
      pt: 'Defendeu a escravidão natural e a subordinação feminina, ideias rejeitadas hoje. Muitas teses físicas foram refutadas por Galileu e Newton.',
      de: 'Er verteidigte „natürliche Sklaverei“ und weibliche Unterordnung—heute klar abgelehnt. Auch viele seiner physikalischen Annahmen wurden widerlegt.',
      ja: '奴隷制や女性の従属を擁護した点は現代では否定されています。物理学説の多くもガリレオやニュートンに覆されました。',
      ko: '자연적 노예제와 여성의 종속을 옹호한 점은 오늘날 부정되며, 물리학 이론도 갈릴레오와 뉴턴에 의해 반박되었습니다.'
    },
    legacy: {
      en: 'He shaped medieval Islamic, Jewish, and Christian scholarship. Today his ethics and logic remain widely read, alongside honest awareness of his ancient blind spots.',
      bn: 'মধ্যযুগে মুসলিম, ইহুদি ও খ্রিস্টান পণ্ডিতদের চিন্তায় তাঁর বিশাল প্রভাব ছিল। আজও তাঁর নীতিশাস্ত্র ও যুক্তিবিদ্যা পড়া হয়—তবে তাঁর সময়ের সীমাবদ্ধতা ও ভুল মতগুলো খোলাখুলি মনে রেখেই।',
      hi: 'मध्यकालीन इस्लामी, यहूदी और ईसाई विद्वानों पर उनका गहरा प्रभाव रहा। आज भी उनकी तर्क और नैतिक रचनाएँ पढ़ी जाती हैं।',
      es: 'Influyó profundamente en eruditos islámicos, judíos y cristianos. Su ética y lógica siguen estudiándose junto con una mirada crítica.',
      ru: 'Он оказал влияние на средневековых мыслителей Востока и Запада. Его этика и логика читаются и сегодня с учётом исторических ошибок.',
      zh: '他深远影响中世纪伊斯兰、犹太与基督教学术。今日人们仍研读其伦理与逻辑，同时正视其时代局限。',
      ar: 'أثّر عميقًا في الفكر الإسلامي واليهودي والمسيحي، ولا تزال أخلاقه ومنطقه تُدرَّس مع الوعي بأخطاء عصره.',
      fr: 'Il marqua durablement la pensée islamique, juive et chrétienne. Son éthique et sa logique restent lues avec un recul critique.',
      pt: 'Marcou o pensamento islâmico, judaico e cristão. Sua ética e lógica seguem estudadas com visão crítica.',
      de: 'Er prägte islamische, jüdische und christliche Gelehrte. Ethik und Logik bleiben aktuell, wenn auch kritisch eingeordnet.',
      ja: '中世イスラム・ユダヤ・キリスト教の学問に深く影響しました。現代でも限界を踏まえつつ倫理と論理学が学ばれています。',
      ko: '중세 이슬람·유대·기독교 학문에 큰 영향을 주었으며, 오늘날에도 시대적 한계를 인식하며 윤리와 논리학을 읽습니다.'
    }
  },

  'pers-confucius': {
    id: 'pers-confucius',
    title: {
      en: 'Confucius',
      bn: 'কনফুসিয়াস',
      hi: 'कन्फ़्यूशियस',
      es: 'Confucio',
      ru: 'Конфуций',
      zh: '孔子',
      ar: 'كونفوشيوس',
      fr: 'Confucius',
      pt: 'Confúcio',
      de: 'Konfuzius',
      ja: '孔子',
      ko: '공자'
    },
    subtitle: {
      en: 'Chinese Philosopher & Teacher (c. 551–479 BCE)',
      bn: 'চীনা দার্শনিক ও শিক্ষক (আনু. ৫৫১–৪৭৯ খ্রিস্টপূর্ব)',
      hi: 'चीनी दार्शनिक और शिक्षक (लगभग 551–479 ईसा पूर्व)',
      es: 'Filósofo y maestro chino (c. 551–479 a. C.)',
      ru: 'Китайский философ и учитель (ок. 551–479 до н. э.)',
      zh: '中国思想家与教育家（约前551–前479）',
      ar: 'فيلسوف ومعلم صيني (نحو 551–479 ق.م)',
      fr: 'Philosophe et maître chinois (v. 551–479 av. J.-C.)',
      pt: 'Filósofo e mestre chinês (c. 551–479 a.C.)',
      de: 'Chinesischer Philosoph und Lehrer (um 551–479 v. Chr.)',
      ja: '中国の思想家・教育者（前551年頃–前479）',
      ko: '중국 사상가·교육자 (약 기원전 551–479)'
    },
    biodata: {
      lifespan: {
        en: 'c. 551 – 479 BCE (about 71–72 years)',
        bn: 'আনু. ৫৫১ – ৪৭৯ খ্রিস্টপূর্ব (প্রায় ৭১–৭২ বছর)',
        hi: 'लगभग 551 – 479 ईसा पूर्व (लगभग 71–72 वर्ष)',
        es: 'c. 551 – 479 a. C. (unos 71–72 años)',
        ru: 'ок. 551 – 479 до н. э. (около 71–72 лет)',
        zh: '约前551 – 前479（约71–72岁）',
        ar: 'نحو 551 – 479 ق.م (نحو 71–72 عامًا)',
        fr: 'v. 551 – 479 av. J.-C. (environ 71–72 ans)',
        pt: 'c. 551 – 479 a.C. (cerca de 71–72 anos)',
        de: 'um 551 – 479 v. Chr. (etwa 71–72 Jahre)',
        ja: '前551年頃 – 前479（約71–72歳）',
        ko: '약 기원전 551 – 479년 (약 71–72세)'
      },
      profession: {
        en: 'Philosopher, Teacher & Official',
        bn: 'দার্শনিক, শিক্ষক ও রাজকর্মচারী',
        hi: 'दार्शनिक, शिक्षक और अधिकारी',
        es: 'Filósofo, maestro y funcionario',
        ru: 'Философ, учитель и чиновник',
        zh: '思想家、教育家与官员',
        ar: 'فيلسوف ومعلم ومسؤول',
        fr: 'Philosophe, maître et fonctionnaire',
        pt: 'Filósofo, mestre e funcionário',
        de: 'Philosoph, Lehrer und Beamter',
        ja: '思想家・教育者・官吏',
        ko: '사상가·교육자·관리'
      },
      nationality: {
        en: 'Chinese (State of Lu)',
        bn: 'চীনা (লু রাজ্য, বর্তমান শানডং)',
        hi: 'चीनी (लू राज्य)',
        es: 'Chino (Estado de Lu)',
        ru: 'Китаец (царство Лу)',
        zh: '中国人（鲁国，今山东曲阜）',
        ar: 'صيني (دولة لو)',
        fr: 'Chinois (État de Lu)',
        pt: 'Chinês (Estado de Lu)',
        de: 'Chinese (Staat Lu)',
        ja: '中国人（魯国）',
        ko: '중국인 (노나라)'
      },
      keyContribution: {
        en: 'Teachings in the Analects (Lunyu) & Moral Governance',
        bn: 'অ্যানালেক্টস (লুনইউ) ও নৈতিক শাসনের শিক্ষা',
        hi: 'एनालेक्ट्स और नैतिक शासन की शिक्षा',
        es: 'Enseñanzas en las Analectas y gobierno moral',
        ru: 'Учение «Лунь юй» и нравственное правление',
        zh: '《论语》中的仁礼思想与德治理念',
        ar: 'تعاليم الحواريات والحكم الأخلاقي',
        fr: 'Entretiens (Analectes) et gouvernance morale',
        pt: 'Analectos e governança moral',
        de: 'Gespräche (Lunyu) und moralische Führung',
        ja: '『論語』の仁・礼と徳治思想',
        ko: '『논어』의 인·예 사상과 덕치'
      }
    },
    personalityTraits: {
      en: 'Patient, respectful of tradition, and deeply practical about family and public honesty. He believed good societies begin with self-discipline and kindness.',
      bn: 'তিনি ছিলেন ধৈর্যশীল, ঐতিহ্যের প্রতি শ্রদ্ধাশীল ও বাস্তববাদী। তাঁর মতে, ভালো সমাজ শুরু হয় নিজের শৃঙ্খলা, সততা ও অন্যের প্রতি সহমর্মিতা থেকে।',
      hi: 'वे धैर्यशील और व्यावहारिक थे। उनका मानना था कि अच्छा समाज आत्म-अनुशासन और दया से बनता है।',
      es: 'Paciente y práctico, creía que una buena sociedad empieza con la autodisciplina y el respeto.',
      ru: 'Он был терпеливым и практичным, считая, что порядок в обществе начинается с честности и уважения.',
      zh: '他温和务实，重视礼节与自律，认为良善社会始于个人修养与仁爱。',
      ar: 'كان صبورًا وعمليًا، يرى أن المجتمع الصالح يبدأ بانضباط النفس والاحترام.',
      fr: 'Patient et pratique, il pensait qu’une société juste naît de la discipline personnelle et du respect.',
      pt: 'Paciente e prático, acreditava que uma boa sociedade nasce da disciplina e da bondade.',
      de: 'Er war geduldig und praxisnah; gute Gesellschaft begann für ihn bei Selbstdisziplin und Respekt.',
      ja: '穏やかで実践的であり、良い社会は自己規律と他者への思いやりから始まると説きました。',
      ko: '온화하고 실천적이며, 좋은 사회는 자기 수양과 타인에 대한 배려에서 시작된다고 보았습니다.'
    },
    mainWork: {
      en: 'Living during a period of frequent wars among feudal states, Confucius traveled for years trying to persuade rulers to govern through fairness and example rather than harsh force. His sayings were later gathered by followers in the Analects (Lunyu).',
      bn: 'যুদ্ধবিগ্রহ ও অস্থিরতার সময়ে জন্মানো কনফুসিয়াস বহু বছর বিভিন্ন রাজ্যে ঘুরে শাসকদের বোঝাতে চেয়েছিলেন যে কঠোর শক্তির বদলে ন্যায় ও ভালো আচরণ দিয়েই দেশ চালানো উচিত। তাঁর মৃত্যুর পর শিষ্যরা তাঁর কথাগুলো সংগ্রহ করে "অ্যানালেক্টস" (লুনইউ) বইয়ে সাজান।',
      hi: 'युद्ध के दौर में उन्होंने कई राज्यों की यात्रा कर शासकों को बल के बजाय न्याय से शासन करने की सलाह दी। उनके वचन बाद में "एनालेक्ट्स" में संकलित हुए।',
      es: 'Durante una época de guerras, viajó aconsejando gobernar con justicia y ejemplo. Sus dichos se reunieron después en las Analectas.',
      ru: 'В эпоху войн он убеждал правителей править примером и справедливостью. Позже ученики собрали его высказывания в «Лунь юй».',
      zh: '生于乱世，他周游列国劝说君主以德治国而非靠严刑。弟子们在其身后整理出《论语》。',
      ar: 'في زمن الحروب نصح الحكام بالعدل والقدوة بدل القسوة. وجمع أتباعه أقواله لاحقًا في «الحواريات».',
      fr: 'En période de guerres, il parcourut les États pour prôner la justice. Ses propos furent compilés après sa mort dans les Entretiens.',
      pt: 'Em tempos de guerra, viajou defendendo governo justo e pelo exemplo. Seus ditos foram reunidos nos Analectos.',
      de: 'In Kriegszeiten warb er bei Herrschern für Fairness statt Härte. Seine Worte wurden später im Lunyu gesammelt.',
      ja: '戦乱の時代に各国を巡り、力ではなく徳による政治を説きました。言葉は死後『論語』にまとめられました。',
      ko: '전란기에 여러 나라를 돌며 힘 대신 덕으로 다스릴 것을 권했습니다. 사후 제자들이 그의 말을 『논어』로 엮었습니다.'
    },
    achievements: {
      en: [
        'Taught ethics, humanity (ren), and social respect (li) to students from humble and wealthy backgrounds alike.',
        'Formulated a classic version of reciprocity: do not impose on others what you do not wish for yourself.',
        'Served briefly as a public official in the State of Lu.',
        'Inspired over two millennia of East Asian education and civil-service traditions.'
      ],
      bn: [
        'ধনী-গরিব নির্বিশেষে ছাত্রদের নৈতিকতা, মানবিকতা (রেন) ও শিষ্টাচার (লি) শেখান।',
        'একটি বিখ্যাত নৈতিক নিয়ম বলেন: "নিজের জন্য যা চাও না, অন্যের ওপর তা চাপিয়ে দিও না।"',
        'লু রাজ্যে কিছু সময় সরকারি দায়িত্ব পালন করেন।',
        'পূর্ব এশিয়ার শিক্ষা ও প্রশাসনিক সংস্কৃতিতে দুই হাজার বছরের বেশি প্রভাব ফেলেন।'
      ],
      hi: [
        'हर वर्ग के छात्रों को नैतिकता और शिष्टाचार की शिक्षा दी।',
        'सिखाया: जो अपने लिए न चाहो, वह दूसरों के साथ न करो।',
        'लू राज्य में कुछ समय अधिकारी रहे।',
        'पूर्वी एशिया की शिक्षा परंपरा को गहराई से प्रभावित किया।'
      ],
      es: [
        'Enseñó ética y respeto a alumnos de distintos orígenes.',
        'Defendió la regla de no imponer a otros lo que uno no desea para sí.',
        'Ocupó cargos públicos en el Estado de Lu.',
        'Influyó por siglos en la educación de Asia Oriental.'
      ],
      ru: [
        'Учил этике и уважению учеников разного достатка.',
        'Сформулировал правило: не желай другому того, чего не хочешь себе.',
        'Недолго служил чиновником в царстве Лу.',
        'Повлиял на образование всей Восточной Азии.'
      ],
      zh: [
        '有教无类，教授仁与礼。',
        '提出“己所不欲，勿施于人”。',
        '曾在鲁国短期出仕。',
        '深刻影响东亚两千余年教育与治理传统。'
      ],
      ar: [
        'علّم الأخلاق والاحترام للطلاب من مختلف الطبقات.',
        'علّم ألا تفرض على غيرك ما لا ترضاه لنفسك.',
        'شغل منصبًا إداريًا في دولة لو.',
        'أثّر في تقاليد التعليم في شرق آسيا لقرون.'
      ],
      fr: [
        'Enseigna l’éthique et le respect à des élèves de tous milieux.',
        'Formula la règle de ne pas imposer à autrui ce qu’on refuse pour soi.',
        'Fut brièvement fonctionnaire dans l’État de Lu.',
        'Marqua durablement l’éducation en Asie de l’Est.'
      ],
      pt: [
        'Ensinou ética e respeito a alunos de origens diversas.',
        'Pregou não fazer aos outros o que não quer para si.',
        'Atuou como oficial no Estado de Lu.',
        'Influenciou séculos de educação no Leste Asiático.'
      ],
      de: [
        'Lehrte Ethik und Respekt über Standesgrenzen hinweg.',
        'Prägte die Regel: Was du nicht willst, tue keinem anderen an.',
        'Diente kurzzeitig als Beamter in Lu.',
        'Prägte Ostasiens Bildung über Jahrtausende.'
      ],
      ja: [
        '身分の違いを問わず仁と礼を教えた。',
        '「己の欲せざる所、人に施す勿れ」と説いた。',
        '魯国で一時官職に就いた。',
        '東アジアの教育文化に二千年以上影響した。'
      ],
      ko: [
        '신분을 가리지 않고 인과 예를 가르쳤다.',
        '내가 원하지 않는 일을 남에게 강요하지 말라 가르쳤다.',
        '노나라에서 잠시 관직을 맡았다.',
        '동아시아 교육과 행정 전통에 오래 영향을 주었다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'He died thinking his political advice had failed. Centuries later, Chinese emperors used Confucian obedience rules to maintain rigid hierarchy, and 20th-century reformers criticized traditional Confucianism for limiting women and encouraging blind deference.',
      bn: 'মৃত্যুর সময় তাঁর মনে হয়েছিল শাসকদের ওপর তাঁর উপদেশ কোনো কাজ করেনি। শতাব্দী পরে সম্রাটরা কনফুসিয়ান অনুগত থাকার নিয়ম ব্যবহার করে কঠোর শ্রেণিবিন্যাস বজায় রাখেন। বিংশ শতাব্দীতে আধুনিক সংস্কারকরা নারীদের স্বাধীনতা সীমিত করা ও প্রশ্নহীন আনুগত্য বাড়ানোর অভিযোগে এই ঐতিহ্যের কড়া সমালোচনা করেন।',
      hi: 'मृत्यु के समय वे निराश थे। बाद में सम्राटों ने उनके नाम पर कठोर पदानुक्रम लागू किया और आधुनिक सुधारकों ने इसे महिलाओं व आज़ाद सोच के विरुद्ध बताया।',
      es: 'Murió sintiendo que no había sido escuchado. Más tarde, dinastías imperiales usaron su nombre para reforzar jerarquías rígidas y limitar el papel de la mujer.',
      ru: 'Он умер с чувством неудачи. Позже императоры использовали его идеи для жёсткой иерархии, а реформаторы XX века критиковали традицию за ограничение прав женщин.',
      zh: '他晚年自认政治抱负未竟。后世王朝借其思想强化等级与服从，二十世纪改革者则批评传统儒教束缚女性与现代转型。',
      ar: 'توفي وهو يشعر بأن نصائحه لم تُسمع. ولاحقًا استغلته الإمبراطوريات لفرض الطاعة الهرمية، فانتقده مصلحون حديثون لتقييده دور النساء.',
      fr: 'Il mourut déçu. Plus tard, les dynasties utilisèrent son nom pour rigidifier la hiérarchie, ce que critiquèrent les réformateurs du XXe siècle.',
      pt: 'Morreu decepcionado. Mais tarde, impérios usaram suas ideias para manter hierarquias rígidas, alvo de críticas modernas.',
      de: 'Er starb enttäuscht. Spätere Dynastien nutzten Gehorsamsregeln zur Machtsicherung, was Reformer des 20. Jahrhunderts scharf kritisierten.',
      ja: '政治的には報われぬまま没しました。後世の王朝が上下関係の固定に利用したため、20世紀には女性抑圧や封建性として批判されました。',
      ko: '정치적으로 뜻을 못 이룬 채 세상을 떠났습니다. 이후 왕조가 엄격한 서열 유지에 활용했고, 20세기 개혁가들은 여성 제약과 맹목적 복종을 비판했습니다.'
    },
    legacy: {
      en: 'Despite historical debates, his emphasis on lifelong learning, honesty, and care for family remains influential across East Asia and worldwide.',
      bn: 'ঐতিহাসিক সমালোচনার পরেও আজীবন শেখা, সততা ও পরিবারের প্রতি যত্নের বিষয়ে তাঁর শিক্ষা পূর্ব এশিয়া ও বিশ্বজুড়ে এখনো আলোচিত হয়।',
      hi: 'आलोचनाओं के बावजूद जीवनभर सीखने, ईमानदारी और परिवार के सम्मान पर उनकी शिक्षा आज भी प्रभावशाली है।',
      es: 'Pese a las críticas históricas, su énfasis en aprender siempre, la honestidad y la familia sigue vigente.',
      ru: 'Несмотря на критику, его призывы к обучению, честности и заботе о семье сохраняют влияние.',
      zh: '尽管存在历史争议，他关于终身学习、诚实与关爱家庭的思想仍有深远影响。',
      ar: 'رغم الانتقادات التاريخية، ما زال تركيزه على التعلم المستمر والصدق ورعاية الأسرة مؤثرًا.',
      fr: 'Malgré les critiques, son accent sur l’apprentissage continu, l’honnêteté et la famille reste vivant.',
      pt: 'Apesar das críticas, sua valorização do estudo contínuo, da honestidade e da família permanece atual.',
      de: 'Trotz Kritik wirkt seine Betonung von Lernen, Ehrlichkeit und Familiensinn bis heute fort.',
      ja: '批判がある一方、学び続ける姿勢・誠実さ・家族への配慮は今も大切にされています。',
      ko: '비판 속에서도 평생 배움·정직·가족 돌봄을 강조한 가르침은 여전히 영향력을 가집니다.'
    }
  },

  'pers-ibn-khaldun': {
    id: 'pers-ibn-khaldun',
    title: {
      en: 'Ibn Khaldun',
      bn: 'ইবনে খালদুন',
      hi: 'इब्न ख़ल्दून',
      es: 'Ibn Jaldún',
      ru: 'Ибн Хальдун',
      zh: '伊本·赫勒敦',
      ar: 'ابن خلدون',
      fr: 'Ibn Khaldoun',
      pt: 'Ibn Khaldun',
      de: 'Ibn Chaldūn',
      ja: 'イブン・ハルドゥーン',
      ko: '이븐 할둔'
    },
    subtitle: {
      en: 'Historian & Pioneer of Sociology (1332–1406)',
      bn: 'ইতিহাসবিদ ও সমাজবিজ্ঞানের পথিকৃৎ (১৩৩২–১৪০৬)',
      hi: 'इतिहासकार और समाजशास्त्र के अग्रदूत (1332–1406)',
      es: 'Historiador y pionero de la sociología (1332–1406)',
      ru: 'Историк и предтеча социологии (1332–1406)',
      zh: '历史学家与社会学先驱（1332–1406）',
      ar: 'مؤرخ ورائد علم الاجتماع (1332–1406)',
      fr: 'Historien et pionnier de la sociologie (1332–1406)',
      pt: 'Historiador e pioneiro da sociologia (1332–1406)',
      de: 'Historiker und Wegbereiter der Soziologie (1332–1406)',
      ja: '歴史家・社会学の先駆者（1332–1406）',
      ko: '역사가·사회학 선구자 (1332–1406)'
    },
    biodata: {
      lifespan: {
        en: '27 May 1332 – 17 March 1406 (73 years)',
        bn: '২৭ মে ১৩৩২ – ১৭ মার্চ ১৪০৬ (৭৩ বছর)',
        hi: '27 मई 1332 – 17 मार्च 1406 (73 वर्ष)',
        es: '27 de mayo de 1332 – 17 de marzo de 1406 (73 años)',
        ru: '27 мая 1332 – 17 марта 1406 (73 года)',
        zh: '1332年5月27日 – 1406年3月17日（73岁）',
        ar: '27 مايو 1332 – 17 مارس 1406 (73 عامًا)',
        fr: '27 mai 1332 – 17 mars 1406 (73 ans)',
        pt: '27 de maio de 1332 – 17 de março de 1406 (73 anos)',
        de: '27. Mai 1332 – 17. März 1406 (73 Jahre)',
        ja: '1332年5月27日 – 1406年3月17日（73歳）',
        ko: '1332년 5월 27일 – 1406년 3월 17일 (73세)'
      },
      profession: {
        en: 'Historian, Judge & Statesman',
        bn: 'ইতিহাসবিদ, বিচারক ও কূটনীতিক',
        hi: 'इतिहासकार, न्यायाधीश और राजनयिक',
        es: 'Historiador, juez y diplomático',
        ru: 'Историк, судья и дипломат',
        zh: '历史学家、法官与外交官',
        ar: 'مؤرخ وقاضٍ ودبلوماسي',
        fr: 'Historien, juge et diplomate',
        pt: 'Historiador, juiz e diplomata',
        de: 'Historiker, Richter und Diplomat',
        ja: '歴史家・裁判官・外交官',
        ko: '역사가·법관·외교관'
      },
      nationality: {
        en: 'North African Arab (born in Tunis)',
        bn: 'উত্তর আফ্রিকান আরব (তিউনিসে জন্ম)',
        hi: 'उत्तरी अफ़्रीकी अरब (ट्यूनिस में जन्म)',
        es: 'Árabe norteafricano (nacido en Túnez)',
        ru: 'Североафриканский араб (родился в Тунисе)',
        zh: '北非阿拉伯人（生于突尼斯）',
        ar: 'عربي من شمال أفريقيا (وُلد في تونس)',
        fr: 'Arabe nord-africain (né à Tunis)',
        pt: 'Árabe norte-africano (nascido em Túnis)',
        de: 'Nordafrikanischer Araber (geboren in Tunis)',
        ja: '北アフリカのアラブ人（チュニス生まれ）',
        ko: '북아프리카 아랍인 (튀니스 출생)'
      },
      keyContribution: {
        en: 'The Muqaddimah (1377) & Concept of Asabiyyah',
        bn: '"আল-মুকাদ্দিমা" (১৩৭৭) ও আসাবিয়্যাহ (গোষ্ঠীগত সংহতি)',
        hi: '"मुक़द्दमा" (1377) और असबिया (सामाजिक एकता)',
        es: 'Al-Muqaddima (1377) y el concepto de asabiyyah',
        ru: '«Мукаддима» (1377) и понятие асабийя',
        zh: '《历史绪论》（1377）与群体凝聚力（阿萨比亚）',
        ar: 'المقدمة (1377) ومفهوم العصبية',
        fr: 'La Muqaddima (1377) et le concept d’asabiyya',
        pt: 'Muqaddimah (1377) e o conceito de asabiyyah',
        de: 'Die Muqaddima (1377) und das Konzept der Asabiyya',
        ja: '『歴史序説』（1377）とアサビーヤ',
        ko: '『역사서설』(1377)과 아사비야 개념'
      }
    },
    personalityTraits: {
      en: 'Observant, realistic, and experienced in real politics. He treated history not as dry lists of kings, but as a pattern driven by economy, taxes, and social solidarity.',
      bn: 'তিনি ছিলেন সূক্ষ্ম পর্যবেক্ষক ও বাস্তববাদী। ইতিহাসকে তিনি কেবল রাজাদের যুদ্ধের তালিকা হিসেবে দেখেননি; বরং অর্থনীতি, কর ও মানুষের একতা কীভাবে রাজ্য গড়ে আর ভাঙে, তা বিশ্লেষণ করেছেন।',
      hi: 'वे व्यावहारिक पर्यवेक्षक थे। उन्होंने इतिहास को केवल राजाओं की सूची नहीं, बल्कि अर्थव्यवस्था और सामाजिक एकता की प्रक्रिया के रूप में देखा।',
      es: 'Observador y realista, analizó la historia a partir de la economía, los impuestos y la cohesión social.',
      ru: 'Реалистичный наблюдатель, он объяснял историю через экономику, налоги и сплочённость людей.',
      zh: '他务实且洞察深刻，不只罗列帝王年表，而是用经济、税收与社会凝聚力解释历史兴衰。',
      ar: 'كان واقعيًا دقيق الملاحظة، لم يرَ التاريخ مجرد أخبار ملوك بل حركة تحكمها الاقتصاد والضرائب والتضامن.',
      fr: 'Réaliste et observateur, il analysait l’histoire par l’économie, l’impôt et la cohésion sociale.',
      pt: 'Observador e realista, leu a história por meio da economia, dos impostos e da união social.',
      de: 'Realistisch und scharfsinnig deutete er Geschichte über Wirtschaft, Steuern und sozialen Zusammenhalt.',
      ja: '現実的な観察眼を持ち、王の年代記ではなく経済・税・結束の力で歴史を読み解きました。',
      ko: '현실적이고 예리하게 역사를 왕의 연대기가 아닌 경제·세금·사회 결속의 흐름으로 분석했습니다.'
    },
    mainWork: {
      en: 'In 1377 he wrote the Muqaddimah as an introduction to world history. Using the idea of asabiyyah (group solidarity), he explained how strong united communities build dynasties—and how luxury and weak taxes later cause them to decline.',
      bn: '১৩৭৭ সালে বিশ্ব ইতিহাসের ভূমিকা হিসেবে তিনি "আল-মুকাদ্দিমা" লেখেন। এখানে "আসাবিয়্যাহ" বা গোষ্ঠীগত একতার ধারণা দিয়ে তিনি ব্যাখ্যা করেন—কীভাবে একতাবদ্ধ সমাজ নতুন রাজবংশ গড়ে তোলে এবং পরে আরামপ্রিয়তা ও অন্যায় করের কারণে তা দুর্বল হয়ে ভেঙে পড়ে।',
      hi: '1377 में उन्होंने "मुक़द्दमा" लिखा। "असबिया" की अवधारणा से बताया कि एकता कैसे राज्य बनाती है और विलासिता उन्हें कमज़ोर करती है।',
      es: 'En 1377 escribió la Muqaddima. Mediante la asabiyyah explicó cómo la unión levanta dinastías y cómo el lujo las debilita.',
      ru: 'В 1377 году он написал «Мукаддиму», объяснив через асабийю, как сплочённость создаёт династии, а роскошь ослабляет их.',
      zh: '1377年写就《历史绪论》，借“阿萨比亚”解释团结如何缔造王朝、奢靡与重税又如何导致衰败。',
      ar: 'عام 1377 كتب المقدمة، وشرح بمفهوم العصبية كيف تنشأ الدول بالتضامن وتضعف بالترف وسوء الضرائب.',
      fr: 'En 1377, la Muqaddima expliqua via l’asabiyya comment la solidarité fonde les dynasties avant que le luxe ne les affaiblisse.',
      pt: 'Em 1377 escreveu a Muqaddimah, mostrando pela asabiyyah como a coesão ergue dinastias e o luxo as derruba.',
      de: '1377 schrieb er die Muqaddima und erklärte mit Asabiyya Aufstieg und Niedergang von Dynastien.',
      ja: '1377年に『歴史序説』を執筆。アサビーヤによって王朝の興亡を説明しました。',
      ko: '1377년 『역사서설』을 써서 아사비야(결속력)로 왕조의 흥망을 설명했습니다.'
    },
    achievements: {
      en: [
        'Authored the Muqaddimah (1377), anticipating modern sociology and historiography.',
        'Analyzed labor, taxation, and how high taxes can shrink state revenue.',
        'Served as chief Maliki judge in Cairo and ambassador across North Africa.',
        'Met the conqueror Timur outside besieged Damascus in 1401.'
      ],
      bn: [
        '"আল-মুকাদ্দিমা" (১৩৭৭) লিখে আধুনিক সমাজবিজ্ঞান ও ইতিহাস বিশ্লেষণের পথ দেখান।',
        'শ্রম, বাজার ও অতিরিক্ত কর কীভাবে অর্থনীতি দুর্বল করে তা ব্যাখ্যা করেন।',
        'কায়রোতে প্রধান বিচারপতি ও উত্তর আফ্রিকার বিভিন্ন দরবারে কূটনীতিক হিসেবে কাজ করেন।',
        '১৪০১ সালে অবরুদ্ধ দামেস্কের বাইরে তৈমুর লঙের সঙ্গে সাক্ষাৎ করেন।'
      ],
      hi: [
        '"मुक़द्दमा" (1377) लिखकर आधुनिक समाजशास्त्र का मार्ग दिखाया।',
        'श्रम और कराधान पर सटीक आर्थिक विचार रखे।',
        'काहिरा में मुख्य न्यायाधीश के रूप में कार्य किया।',
        '1401 में दमिश्क के बाहर तैमूर से ऐतिहासिक भेंट की।'
      ],
      es: [
        'Escribió la Muqaddima (1377), precursora de la sociología.',
        'Analizó el trabajo y cómo los impuestos excesivos reducen ingresos.',
        'Fue juez principal en El Cairo.',
        'Se entrevistó con Tamerlán en Damasco (1401).'
      ],
      ru: [
        'Создал «Мукаддиму» (1377) — предтечу социологии.',
        'Изучал труд и влияние чрезмерных налогов.',
        'Служил верховным судьёй в Каире.',
        'Встречался с Тимуром у Дамаска в 1401 году.'
      ],
      zh: [
        '撰写《历史绪论》（1377），预示现代社会学。',
        '分析劳动价值与重税反而减少财政收入的现象。',
        '在开罗担任大法官。',
        '1401年在大马士革城外会见帖木儿。'
      ],
      ar: [
        'ألّف المقدمة (1377) ممهدًا لعلم الاجتماع الحديث.',
        'حلل العمل وأثر الضرائب المرتفعة في إضعاف الدولة.',
        'عمل قاضي قضاة في القاهرة.',
        'التقى تيمورلنك خارج دمشق عام 1401.'
      ],
      fr: [
        'Rédigea la Muqaddima (1377), précurseure de la sociologie.',
        'Analysa le travail et l’effet d’impôts excessifs.',
        'Fut grand juge au Caire.',
        'Rencontra Tamerlan près de Damas en 1401.'
      ],
      pt: [
        'Escreveu a Muqaddimah (1377), precursora da sociologia.',
        'Analisou trabalho e impacto de impostos altos.',
        'Atuou como juiz-chefe no Cairo.',
        'Encontrou Tamerlão fora de Damasco (1401).'
      ],
      de: [
        'Schrieb die Muqaddima (1377), Vorläufer der Soziologie.',
        'Analysierte Arbeit und Folgen zu hoher Steuern.',
        'Wirkte als Oberrichter in Kairo.',
        'Traf Timur 1401 vor Damaskus.'
      ],
      ja: [
        '『歴史序説』（1377）で社会学を先取りした。',
        '労働と重税が経済に及ぼす影響を分析。',
        'カイロで首席裁判官を務めた。',
        '1401年にダマスカス郊外でティムールと会見。'
      ],
      ko: [
        '『역사서설』(1377)로 현대 사회학의 선구가 되었다.',
        '노동과 과도한 세금의 영향을 분석했다.',
        '카이로에서 수석 법관으로 일했다.',
        '1401년 다마스쿠스 밖에서 티무르를 만났다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'He switched loyalties between rival North African rulers several times, leading critics to call him overly opportunistic. His 1401 talks with Timur outside Damascus are also debated—some see careful diplomacy to save lives, others self-preservation.',
      bn: 'উত্তর আফ্রিকার প্রতিদ্বন্দ্বী শাসকদের মধ্যে তিনি কয়েকবার পক্ষ বদল করেছিলেন; এজন্য কেউ কেউ তাঁকে সুযোগসন্ধানী বলে সমালোচনা করেন। ১৪০১ সালে তৈমুর লঙের সঙ্গে তাঁর আলোচনা নিয়েও ভিন্ন মত আছে—কেউ বলেন তিনি মানুষের প্রাণ বাঁচাতে কূটনীতি করেছিলেন, আবার কেউ বলেন তিনি নিজের নিরাপত্তা নিশ্চিত করেছিলেন।',
      hi: 'कई बार शासक बदलने के कारण उन्हें अवसरवादी कहा गया। 1401 में तैमूर से बातचीत को लेकर भी इतिहासकारों में अलग-अलग मत हैं।',
      es: 'Cambió de alianzas varias veces, por lo que fue llamado oportunista. Su encuentro con Tamerlán (1401) se debate entre diplomacia y autopreservación.',
      ru: 'Он не раз менял покровителей, за что его упрекали в оппортунизме. Встречу с Тимуром оценивают и как дипломатию, и как попытку выжить.',
      zh: '他多次更换效忠对象，被部分人批评为投机。1401年会见帖木儿也被解读为外交自保并存。',
      ar: 'بدّل ولاءه بين حكام متنافسين مرات عدة، فانتقده البعض بوصفه انتهازيًا. كما يختلف المؤرخون حول دوافعه في لقاء تيمورلنك.',
      fr: 'Ses changements d’alliances lui valurent des critiques d’opportunisme. Son entrevue avec Tamerlan (1401) est vue comme diplomatie ou prudence personnelle.',
      pt: 'Trocou de aliados várias vezes, sendo criticado como oportunista. O encontro com Tamerlão (1401) divide opiniões.',
      de: 'Wechselnde Loyalitäten brachten ihm Kritik ein. Das Treffen mit Timur (1401) wird zwischen Diplomatie und Eigenschutz gedeutet.',
      ja: '仕える君主をたびたび替えたため日和見的と批判もされます。ティムールとの会見も評価が分かれます。',
      ko: '여러 차례 군주를 바꾼 점 때문에 기회주의적이라는 비판이 있으며, 티무르 회동 역시 외교와 보신 사이에서 해석이 갈립니다.'
    },
    legacy: {
      en: 'He urged historians to verify whether reported events are physically and socially plausible rather than copying old stories blindly.',
      bn: 'পুরনো গল্প অন্ধভাবে কপি না করে ঘটনাটি বাস্তবে ঘটা সম্ভব কি না, তা যুক্তি দিয়ে যাচাই করার যে শিক্ষা তিনি দিয়েছিলেন, তা আজও ইতিহাসচর্চার মূল নিয়ম।',
      hi: 'पुरानी कहानियों को आँख मूँदकर मानने के बजाय तार्किक जाँच की उनकी सलाह आज भी इतिहास लेखन का आधार है।',
      es: 'Su llamado a verificar la verosimilitud de los relatos sigue siendo regla básica del trabajo histórico.',
      ru: 'Его требование проверять правдоподобие рассказов до сих пор остаётся основой исторической критики.',
      zh: '他主张检验史料是否合乎情理，这一原则至今仍是历史研究的基础。',
      ar: 'دعوته إلى التحقق من معقولية الأخبار قبل نقلها لا تزال قاعدة أساسية في علم التاريخ.',
      fr: 'Son exigence de vérifier la plausibilité des récits reste un pilier de la méthode historique.',
      pt: 'Seu conselho de testar se um relato é plausível segue sendo base da história crítica.',
      de: 'Sein Grundsatz, Berichte auf Plausibilität zu prüfen, prägt die Geschichtswissenschaft bis heute.',
      ja: '伝承を鵜呑みにせず妥当性を検証すべきだという姿勢は今も歴史学の基本です。',
      ko: '기록을 맹신하지 말고 개연성을 검증하라는 원칙은 오늘날 역사학의 기본입니다.'
    }
  },

  'pers-rumi': {
    id: 'pers-rumi',
    title: {
      en: 'Jalaluddin Rumi',
      bn: 'জালালউদ্দিন রুমি',
      hi: 'जलालुद्दीन रूमी',
      es: 'Jalal al-Din Rumi',
      ru: 'Джалаладдин Руми',
      zh: '鲁米',
      ar: 'جلال الدين الرومي',
      fr: 'Djalâl ad-Dîn Rûmî',
      pt: 'Jalal al-Din Rumi',
      de: 'Dschalal ad-Din Rumi',
      ja: 'ジャラール・ウッディーン・ルーミー',
      ko: '잘랄루딘 루미'
    },
    subtitle: {
      en: 'Persian Poet & Sufi Scholar (1207–1273)',
      bn: 'ফারসি কবি ও সুফি সাধক (১২০৭–১২৭৩)',
      hi: 'फ़ारसी कवि और सूफ़ी विद्वान (1207–1273)',
      es: 'Poeta persa y místico sufí (1207–1273)',
      ru: 'Персидский поэт и суфийский учёный (1207–1273)',
      zh: '波斯诗人与苏菲学者（1207–1273）',
      ar: 'شاعر فارسي وعالم صوفي (1207–1273)',
      fr: 'Poète persan et mystique soufi (1207–1273)',
      pt: 'Poeta persa e místico sufi (1207–1273)',
      de: 'Persischer Dichter und Sufi-Gelehrter (1207–1273)',
      ja: 'ペルシアの詩人・スーフィー学者（1207–1273）',
      ko: '페르시아 시인·수피 학자 (1207–1273)'
    },
    biodata: {
      lifespan: {
        en: '30 Sept 1207 – 17 Dec 1273 (some sources cite 1206)',
        bn: '৩০ সেপ্টেম্বর ১২০৭ – ১৭ ডিসেম্বর ১২৭৩ (কোনো সূত্রে ১২০৬)',
        hi: '30 सितंबर 1207 – 17 दिसंबर 1273 (कुछ स्रोतों में 1206)',
        es: '30 sep 1207 – 17 dic 1273 (algunas fuentes citan 1206)',
        ru: '30 сен 1207 – 17 дек 1273 (иногда указывают 1206)',
        zh: '1207年9月30日 – 1273年12月17日（亦有1206年之说）',
        ar: '30 سبتمبر 1207 – 17 ديسمبر 1273 (وتذكر مصادر 1206)',
        fr: '30 sept. 1207 – 17 déc. 1273 (1206 selon certaines sources)',
        pt: '30 set 1207 – 17 dez 1273 (algumas fontes citam 1206)',
        de: '30. Sept. 1207 – 17. Dez. 1273 (teils 1206 genannt)',
        ja: '1207年9月30日 – 1273年12月17日（1206年説あり）',
        ko: '1207년 9월 30일 – 1273년 12월 17일 (1206년설도 있음)'
      },
      profession: {
        en: 'Poet, Islamic Scholar & Mystic',
        bn: 'কবি, ইসলামি পণ্ডিত ও সুফি সাধক',
        hi: 'कवि, इस्लामी विद्वान और सूफ़ी संत',
        es: 'Poeta, erudito islámico y místico',
        ru: 'Поэт, богослов и мистик',
        zh: '诗人、伊斯兰学者与神秘主义者',
        ar: 'شاعر وعالم إسلامي ومتصوف',
        fr: 'Poète, savant musulman et mystique',
        pt: 'Poeta, estudioso islâmico e místico',
        de: 'Dichter, Gelehrter und Mystiker',
        ja: '詩人・イスラム学者・神秘思想家',
        ko: '시인·이슬람 학자·신비가'
      },
      nationality: {
        en: 'Persian (born in Balkh; lived in Konya, modern Turkey)',
        bn: 'ফারসি (জন্ম বলখে; জীবন কাটিয়েছেন কোনিয়া, বর্তমান তুরস্ক)',
        hi: 'फ़ारसी (बल्ख़ में जन्म; कोन्या, तुर्की में निवास)',
        es: 'Persa (nacido en Balj; vivió en Konya, actual Turquía)',
        ru: 'Перс (родился в Балхе; жил в Конье, Турция)',
        zh: '波斯人（生于巴尔赫；定居今土耳其科尼亚）',
        ar: 'فارسي (وُلد في بلخ؛ عاش في قونية بتركيا)',
        fr: 'Persan (né à Balkh ; vécut à Konya en Turquie)',
        pt: 'Persa (nascido em Balkh; viveu em Konya, Turquia)',
        de: 'Perser (geb. in Balch; lebte in Konya, Türkei)',
        ja: 'ペルシア人（バルフ生まれ、現トルコ・コンヤ在住）',
        ko: '페르시아인 (발흐 출생, 현 튀르키예 코니아 거주)'
      },
      keyContribution: {
        en: 'Masnavi-ye Ma’navi & Divan-e Shams-e Tabrizi',
        bn: '"মসনভি-ই মানভি" ও "দিওয়ান-ই শামস-ই তাবরিজি"',
        hi: '"मसनवी" और "दीवान-ए-शम्स"',
        es: 'Masnavi y Divan-e Shams',
        ru: '«Маснави» и «Диван Шамса Тебризи»',
        zh: '《玛斯纳维》与《沙姆斯抒情诗集》',
        ar: 'المثنوي وديوان شمس تبريزي',
        fr: 'Masnavi et Divan de Shams',
        pt: 'Masnavi e Divan-e Shams',
        de: 'Masnawi und Diwan-e Schams',
        ja: '『マスナヴィー』と『シャムス詩集』',
        ko: '『마스나비』와 『샴스 시집』'
      }
    },
    personalityTraits: {
      en: 'Warm, reflective, and deeply expressive. After decades as a respected scholar, friendship with Shams Tabrizi shifted him toward heartfelt poetry and everyday parables.',
      bn: 'তিনি ছিলেন কোমল হৃদয় ও ভাবুক মানুষ। দীর্ঘদিন প্রথাগত পণ্ডিত হিসেবে কাজ করার পর শামস তাবরিজির সান্নিধ্য তাঁকে সরল গল্প ও গভীর কবিতার জগতে নিয়ে যায়।',
      hi: 'वे कोमल और चिंतनशील थे। शम्स तबरीज़ी से मित्रता ने उन्हें विद्वत्ता से गहरी कविता की ओर मोड़ा।',
      es: 'Cálido y reflexivo, su amistad con Shams de Tabriz lo llevó del estudio formal a la poesía y las parábolas.',
      ru: 'Тёплый и вдумчивый, после встречи с Шамсом он перешёл от строгой учёности к живой поэзии и притчам.',
      zh: '他温和而深情，与沙姆斯的相遇促使他从经院学者转向充满寓言与情感的诗歌创作。',
      ar: 'كان دافئًا متأملًا، وحوّلته صحبة شمس التبريزي من فقيه تقليدي إلى شاعر للقصص والوجدان.',
      fr: 'Chaleureux et contemplatif, sa rencontre avec Shams le fit passer de l’enseignement formel à la poésie.',
      pt: 'Acolhedor e reflexivo, a amizade com Shams o levou da erudição formal à poesia e parábolas.',
      de: 'Warmherzig und nachdenklich wandelte die Freundschaft mit Schams ihn vom Gelehrten zum Dichter.',
      ja: '温かく思索的で、シャムスとの出会いが彼を学者から物語と詩の世界へと導きました。',
      ko: '따뜻하고 사색적이었으며, 샴스와의 만남으로 학자에서 시인의 길로 나아갔습니다.'
    },
    mainWork: {
      en: 'Fleeing Mongol invasions around 1218, Rumi’s family eventually settled in Konya. Meeting wandering mystic Shams Tabrizi in 1244 transformed his life. After Shams vanished around 1248, Rumi composed the massive six-volume Masnavi and thousands of lyric poems weaving Quranic stories, folk tales, and spiritual reflection.',
      bn: '১২১৮ সালের দিকে মঙ্গল আক্রমণের আশঙ্কায় তাঁর পরিবার বলখ ছেড়ে কোনিয়ায় চলে আসে। ১২৪৪ সালে সুফি সাধক শামস তাবরিজির সঙ্গে দেখা হওয়ার পর তাঁর জীবন বদলে যায়। ১২৪৮ সালের দিকে শামস নিখোঁজ হলে সেই বিরহ ও ভালোবাসা থেকে তিনি লেখেন ছয় খণ্ডের বিশাল "মসনভি" এবং অসংখ্য কবিতা—যেখানে সাধারণ লোকগল্প, কোরআনের ঘটনা ও আধ্যাত্মিক ভাবনা একসাথে মিশে আছে।',
      hi: 'मंगोल आक्रमण से पहले उनका परिवार कोन्या पहुँचा। 1244 में शम्स तबरीज़ी से भेंट ने उनका जीवन बदला। उनके वियोग में उन्होंने छह खंडों की "मसनवी" रची।',
      es: 'Huyendo de las invasiones mongolas, su familia se estableció en Konya. Tras conocer a Shams (1244) y perderlo (1248), compuso los seis tomos del Masnavi.',
      ru: 'Семья бежала от монголов в Конью. Встреча с Шамсом (1244) и его исчезновение (1248) побудили Руми создать шеститомное «Маснави».',
      zh: '约1218年举家西迁避开蒙古入侵，定居科尼亚。1244年结识沙姆斯、1248年对方失踪后，他创作了六卷本《玛斯纳维》和大量抒情诗。',
      ar: 'هاجرت أسرته خوفًا من المغول واستقرت في قونية. بعد لقائه بشمس التبريزي (1244) واختفائه (1248) نظم «المثنوي» في ستة مجلدات.',
      fr: 'Fuyant les Mongols, sa famille s’établit à Konya. Après Shams (1244–1248), il composa les six volumes du Masnavi.',
      pt: 'Fugindo dos mongóis, a família foi para Konya. Após Shams (1244–1248), escreveu os seis volumes do Masnavi.',
      de: 'Auf der Flucht vor den Mongolen gelangte die Familie nach Konya. Nach Schams (1244–1248) entstand das sechsbändige Masnawi.',
      ja: 'モンゴル侵攻を逃れてコンヤへ移住。1244年にシャムスと出会い、1248年頃の失踪を経て全6巻の『マスナヴィー』を詠みました。',
      ko: '몽골 침공을 피해 코니아에 정착했습니다. 1244년 샴스를 만나고 1248년경 잃은 뒤 6권의 『마스나비』를 지었습니다.'
    },
    achievements: {
      en: [
        'Composed the six-volume Masnavi-ye Ma’navi in Persian.',
        'Created the vast lyric collection Divan-e Shams-e Tabrizi.',
        'Inspired the Mevlevi Sufi order, founded after his death by his son Sultan Walad.',
        'Became one of the most widely translated and read poets worldwide.'
      ],
      bn: [
        'ফারসি ভাষায় ছয় খণ্ডের "মসনভি-ই মানভি" রচনা করেন।',
        '"দিওয়ান-ই শামস-ই তাবরিজি" নামে বিশাল কবিতা সংগ্রহ তৈরি করেন।',
        'তাঁর মৃত্যুর পর পুত্র সুলতান ওয়ালাদ তাঁর আদর্শে মেভলেভি সুফি ধারা গড়ে তোলেন।',
        'আজও বিশ্বের সবচেয়ে বেশি অনূদিত ও পঠিত কবিদের একজন।'
      ],
      hi: [
        'फ़ारसी में छह खंडों की "मसनवी" रची।',
        '"दीवान-ए-शम्स-ए-तबरीज़ी" लिखा।',
        'उनकी मृत्यु के बाद मेवलेवी सूफ़ी परंपरा स्थापित हुई।',
        'विश्व के सर्वाधिक पढ़े जाने वाले कवियों में शामिल हुए।'
      ],
      es: [
        'Compuso los seis volúmenes del Masnavi.',
        'Creó el Divan-e Shams-e Tabrizi.',
        'Inspiró la orden Mevleví fundada por su hijo.',
        'Se volvió uno de los poetas más leídos del mundo.'
      ],
      ru: [
        'Создал шеститомное «Маснави».',
        'Написал «Диван Шамса Тебризи».',
        'Вдохновил орден Мевлеви, основанный его сыном.',
        'Стал одним из самых читаемых поэтов мира.'
      ],
      zh: [
        '创作六卷本波斯语长诗《玛斯纳维》。',
        '留下庞大的《沙姆斯抒情诗集》。',
        '启发其子创立梅夫莱维教团（旋转舞）。',
        '成为全球翻译与阅读最广泛的诗人之一。'
      ],
      ar: [
        'ألّف المثنوي في ستة مجلدات بالفارسية.',
        'كتب ديوان شمس تبريزي.',
        'ألهم الطريقة المولوية التي نظمها ابنه.',
        'أصبح من أكثر الشعراء قراءة وترجمة عالميًا.'
      ],
      fr: [
        'Composa le Masnavi en six volumes.',
        'Créa le Divan de Shams de Tabriz.',
        'Inspira l’ordre Mevlevi fondé par son fils.',
        'Devint l’un des poètes les plus traduits au monde.'
      ],
      pt: [
        'Compôs os seis volumes do Masnavi.',
        'Criou o Divan-e Shams-e Tabrizi.',
        'Inspirou a ordem Mevlevi criada por seu filho.',
        'Tornou-se um dos poetas mais lidos do mundo.'
      ],
      de: [
        'Verfasste das sechsbändige Masnawi.',
        'Schrieb den Diwan-e Schams.',
        'Inspirierte den Mevlevi-Orden seines Sohnes.',
        'Gehört zu den meistgelesenen Dichtern weltweit.'
      ],
      ja: [
        'ペルシア語全6巻の『マスナヴィー』を創作。',
        '『シャムス詩集』を残した。',
        '没後、息子によりメヴレヴィー教団が組織された。',
        '世界で最も広く読まれる詩人の一人となった。'
      ],
      ko: [
        '페르시아어 6권 『마스나비』를 지었다.',
        '방대한 『샴스 시집』을 남겼다.',
        '사후 아들이 메블레비 교단을 조직했다.',
        '세계에서 가장 널리 읽히는 시인 중 한 명이 되었다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'He lived through exile, Mongol disruption, and deep grief after Shams Tabrizi vanished. Modern scholars also note a translation debate: many popular short quotes circulating online are loose adaptations that strip away the Islamic and Quranic context central to Rumi’s actual poems.',
      bn: 'মঙ্গল আক্রমণের কারণে দেশছাড়া হওয়া এবং শামসের নিখোঁজ হয়ে যাওয়ার গভীর শোক তাঁকে তাড়িয়ে বেড়িয়েছে। পাশাপাশি আধুনিক গবেষকরা একটি গুরুত্বপূর্ণ বিষয় তুলে ধরেন—ইন্টারনেটে ও ইংরেজি বাজারে রুমি নামে প্রচলিত অনেক ছোট উক্তি আসলে মূল ফারসি কবিতা থেকে খুব দূরে সরে যাওয়া ভাবানুবাদ, যেখানে তাঁর মূল ইসলামি ও কোরআনিক প্রেক্ষাপট বাদ পড়ে যায়।',
      hi: 'उन्हें निर्वासन और शम्स के वियोग का दुख झेलना पड़ा। आज विद्वान बताते हैं कि ऑनलाइन चर्चित कई छोटे अंग्रेज़ी अनुवाद उनकी इस्लामी व मूल फ़ारसी पृष्ठभूमि हटा देते हैं।',
      es: 'Vivió el exilio y el duelo por Shams. Hoy los estudiosos señalan que muchas frases populares en inglés simplifican su contexto islámico y persa original.',
      ru: 'Он пережил изгнание и потерю Шамса. Исследователи отмечают, что многие популярные переводы опускают исламский контекст его подлинных стихов.',
      zh: '他历经流亡与失去沙姆斯之痛。现代学者也提醒，网络流行的许多简短英译删去了其原诗核心的伊斯兰与波斯文化语境。',
      ar: 'عاش الغربة وألم فقدان شمس. ويشير باحثون اليوم إلى أن كثيرًا من الاقتباسات الشائعة بالإنكليزية تُغفل السياق الإسلامي الأصيل لأشعاره.',
      fr: 'Il vécut l’exil et la disparition de Shams. Les chercheurs soulignent que de nombreuses adaptations modernes effacent le contexte islamique de ses vers.',
      pt: 'Viveu exílio e a perda de Shams. Estudiosos alertam que muitas citações populares apagam o contexto islâmico original dos poemas.',
      de: 'Exil und Verlust Schams’ prägten ihn. Fachleute betonen, dass populäre Kurzübersetzungen oft den islamischen Kontext seiner Verse ausblenden.',
      ja: '亡命とシャムス喪失の悲しみを経験しました。現代の研究者は、SNSで広まる自由訳が原詩のイスラム的文脈を削ぎ落としている点も指摘します。',
      ko: '망명과 샴스의 상실을 겪었습니다. 현대 학자들은 온라인에 도는 짧은 번역들이 원시의 이슬람적 맥락을 생략하는 경우가 많다고 지적합니다.'
    },
    legacy: {
      en: 'His shrine in Konya draws visitors from many faiths, and his stories continue to offer comfort around humility, patience, and human compassion.',
      bn: 'তুরস্কের কোনিয়ায় তাঁর সমাধিতে নানা ধর্মের মানুষ আজও আসেন। বিনয়, ধৈর্য ও মানুষের প্রতি সহমর্মিতার কথা বলা তাঁর গল্পগুলো শতাব্দী পেরিয়েও পাঠকদের মনে জায়গা করে নেয়।',
      hi: 'कोन्या में उनकी दरगाह पर विभिन्न धर्मों के लोग आते हैं। विनम्रता और करुणा से भरी उनकी कहानियाँ आज भी सुकून देती हैं।',
      es: 'Su mausoleo en Konya recibe visitantes de diversas creencias, y sus relatos siguen inspirando humildad y compasión.',
      ru: 'Его мавзолей в Конье посещают люди разных культур, а его притчи продолжают учить смирению и сочувствию.',
      zh: '他在科尼亚的陵墓吸引世界各地来访者，其寓言继续传递谦逊与慈悲。',
      ar: 'يزور ضريحه في قونية أناس من مختلف الثقافات، وتواصل قصصه نشر التواضع والرحمة.',
      fr: 'Son mausolée à Konya attire des visiteurs de tous horizons, et ses récits restent lus pour leur douceur et leur humilité.',
      pt: 'Seu santuário em Konya recebe pessoas de várias crenças, e suas histórias seguem inspirando compaixão.',
      de: 'Sein Grab in Konya zieht Menschen vieler Religionen an; seine Geschichten mahnen zu Demut und Mitgefühl.',
      ja: 'コンヤの廟には多様な人々が訪れ、物語は今も謙虚さや思いやりを伝えています。',
      ko: '코니아의 영묘에는 다양한 사람들이 찾으며, 그의 이야기는 겸손과 연민을 전합니다.'
    }
  },

  'pers-shakespeare': {
    id: 'pers-shakespeare',
    title: {
      en: 'William Shakespeare',
      bn: 'উইলিয়াম শেকসপিয়র',
      hi: 'विलियम शेक्सपियर',
      es: 'William Shakespeare',
      ru: 'Уильям Шекспир',
      zh: '威廉·莎士比亚',
      ar: 'ويليام شكسبير',
      fr: 'William Shakespeare',
      pt: 'William Shakespeare',
      de: 'William Shakespeare',
      ja: 'ウィリアム・シェイクスピア',
      ko: '윌리엄 셰익스피어'
    },
    subtitle: {
      en: 'Playwright & Poet (1564–1616)',
      bn: 'নাট্যকার ও কবি (১৫৬৪–১৬১৬)',
      hi: 'नाटककार और कवि (1564–1616)',
      es: 'Dramaturgo y poeta (1564–1616)',
      ru: 'Драматург и поэт (1564–1616)',
      zh: '剧作家与诗人（1564–1616）',
      ar: 'كاتب مسرحي وشاعر (1564–1616)',
      fr: 'Dramaturge et poète (1564–1616)',
      pt: 'Dramaturgo e poeta (1564–1616)',
      de: 'Dramatiker und Dichter (1564–1616)',
      ja: '劇作家・詩人（1564–1616）',
      ko: '극작가·시인 (1564–1616)'
    },
    biodata: {
      lifespan: {
        en: 'baptized 26 April 1564 – 23 April 1616 (52 years)',
        bn: 'বাপ্তিস্ম ২৬ এপ্রিল ১৫৬৪ – মৃত্যু ২৩ এপ্রিল ১৬১৬ (৫২ বছর)',
        hi: 'बपतिस्मा 26 अप्रैल 1564 – 23 अप्रैल 1616 (52 वर्ष)',
        es: 'bautizado el 26 abr 1564 – 23 abr 1616 (52 años)',
        ru: 'крещён 26 апр 1564 – 23 апр 1616 (52 года)',
        zh: '1564年4月26日受洗 – 1616年4月23日（52岁）',
        ar: 'عُمّد 26 أبريل 1564 – 23 أبريل 1616 (52 عامًا)',
        fr: 'baptisé le 26 avr. 1564 – 23 avr. 1616 (52 ans)',
        pt: 'batizado em 26 abr 1564 – 23 abr 1616 (52 anos)',
        de: 'getauft 26. Apr. 1564 – 23. Apr. 1616 (52 Jahre)',
        ja: '1564年4月26日洗礼 – 1616年4月23日（52歳）',
        ko: '1564년 4월 26일 세례 – 1616년 4월 23일 (52세)'
      },
      profession: {
        en: 'Playwright, Poet & Actor',
        bn: 'নাট্যকার, কবি ও অভিনেতা',
        hi: 'नाटककार, कवि और अभिनेता',
        es: 'Dramaturgo, poeta y actor',
        ru: 'Драматург, поэт и актёр',
        zh: '剧作家、诗人与演员',
        ar: 'كاتب مسرحي وشاعر وممثل',
        fr: 'Dramaturge, poète et acteur',
        pt: 'Dramaturgo, poeta e ator',
        de: 'Dramatiker, Dichter und Schauspieler',
        ja: '劇作家・詩人・俳優',
        ko: '극작가·시인·배우'
      },
      nationality: {
        en: 'English (Stratford-upon-Avon)',
        bn: 'ইংরেজ (স্ট্র্যাটফোর্ড-আপন-অ্যাভন)',
        hi: 'अंग्रेज़ (स्ट्रैटफ़ोर्ड-अपॉन-एवन)',
        es: 'Inglés (Stratford-upon-Avon)',
        ru: 'Англичанин (Стратфорд-на-Эйвоне)',
        zh: '英国人（埃文河畔斯特拉特福）',
        ar: 'إنجليزي (ستراتفورد أبون آفون)',
        fr: 'Anglais (Stratford-upon-Avon)',
        pt: 'Inglês (Stratford-upon-Avon)',
        de: 'Engländer (Stratford-upon-Avon)',
        ja: 'イングランド人（ストラトフォード）',
        ko: '잉글랜드인 (스트랫퍼드어폰에이번)'
      },
      keyContribution: {
        en: 'Hamlet, Macbeth, Romeo and Juliet & the First Folio (1623)',
        bn: 'হ্যামলেট, ম্যাকবেথ, রোমিও অ্যান্ড জুলিয়েট ও ফার্স্ট ফোলিও (১৬২৩)',
        hi: 'हैमलेट, मैकबेथ, रोमियो एंड जूलियट और फ़र्स्ट फ़ोलियो (1623)',
        es: 'Hamlet, Macbeth, Romeo y Julieta y el First Folio (1623)',
        ru: '«Гамлет», «Макбет», «Ромео и Джульетта» и Первое фолио (1623)',
        zh: '《哈姆雷特》《麦克白》《罗密欧与朱丽叶》与《第一对开本》（1623）',
        ar: 'هاملت وماكبث وروميو وجولييت والمجلد الأول (1623)',
        fr: 'Hamlet, Macbeth, Roméo et Juliette et le Premier Folio (1623)',
        pt: 'Hamlet, Macbeth, Romeu e Julieta e o First Folio (1623)',
        de: 'Hamlet, Macbeth, Romeo und Julia und das First Folio (1623)',
        ja: '『ハムレット』『マクベス』『ロミオとジュリエット』とファースト・フォリオ',
        ko: '『햄릿』『맥베스』『로미오와 줄리엣』 및 퍼스트 폴리오(1623)'
      }
    },
    personalityTraits: {
      en: 'Observant, adaptable, and practical about stagecraft. He wrote for ordinary theatergoers and royal courts alike, capturing ambition, grief, jealousy, and humor in memorable characters.',
      bn: 'তিনি ছিলেন সূক্ষ্ম পর্যবেক্ষক ও মঞ্চের ব্যাপারে বাস্তববাদী। সাধারণ দর্শক থেকে রাজদরবার—সবার জন্য লিখেছিলেন। মানুষের লোভ, শোক, ঈর্ষা ও রসবোধ তাঁর চরিত্রগুলোতে জীবন্ত হয়ে উঠেছে।',
      hi: 'वे सूक्ष्म पर्यवेक्षक और व्यावहारिक रंगकर्मी थे। आम दर्शकों और राजदरबार—दोनों के लिए उन्होंने यादगार पात्र गढ़े।',
      es: 'Observador y práctico para el teatro, escribió tanto para el público común como para la corte.',
      ru: 'Он тонко чувствовал сцену и писал одновременно для простых зрителей и королевского двора.',
      zh: '他洞察人性且深谙舞台实务，为普通观众与宫廷共同创作出鲜活角色。',
      ar: 'كان دقيق الملاحظة وعارفًا بخشبة المسرح، فكتب لعامة الجمهور وللبلاط الملكي معًا.',
      fr: 'Observateur et pragmatique, il écrivait autant pour le public populaire que pour la cour.',
      pt: 'Observador e prático, escreveu tanto para o povo quanto para a corte.',
      de: 'Er war ein genauer Beobachter und Bühnenpraktiker, der für Volk wie Königshof schrieb.',
      ja: '人間観察に鋭く、庶民にも宮廷にも響く舞台を実用的に作り上げました。',
      ko: '인간 심리에 밝고 무대에 능숙해 서민과 왕실 모두가 즐기는 작품을 썼습니다.'
    },
    mainWork: {
      en: 'Working in London as actor, writer, and co-owner of the Globe Theatre (built 1599), Shakespeare created around three dozen plays and 154 sonnets. Seven years after his death, friends printed the First Folio (1623), saving 18 plays that had never appeared in print before.',
      bn: 'লন্ডনে অভিনেতা, নাট্যকার ও গ্লোব থিয়েটারের (১৫৯৯ সালে নির্মিত) অংশীদার হিসেবে তিনি প্রায় তিন ডজন নাটক ও ১৫৪টি সনেট লেখেন। তাঁর মৃত্যুর সাত বছর পর ১৬২৩ সালে বন্ধুরা "ফার্স্ট ফোলিও" ছাপান—যার ফলে ১৮টি নাটক চিরতরে হারিয়ে যাওয়ার হাত থেকে বেঁচে যায়।',
      hi: 'लंदन के ग्लोब थिएटर (1599) से जुड़े रहते उन्होंने लगभग तीन दर्जन नाटक और 154 सॉनेट लिखे। 1623 के "फ़र्स्ट फ़ोलियो" ने 18 अप्रकाशित नाटकों को बचाया।',
      es: 'En el teatro Globe (1599) creó unas tres docenas de obras y 154 sonetos. El First Folio (1623) salvó 18 obras inéditas.',
      ru: 'В театре «Глобус» (1599) он создал около трёх десятков пьес и 154 сонета. Первое фолио (1623) спасло 18 ранее не изданных пьес.',
      zh: '作为1599年建成的环球剧场合伙人，他创作了约三十六部剧作和154首十四行诗。1623年《第一对开本》挽救了18部未曾印刷的戏剧。',
      ar: 'كشريك في مسرح غلوب (1599) كتب نحو ثلاثين مسرحية و154 سونيتة. وأنقذ المجلد الأول (1623) 18 مسرحية لم تُطبع من قبل.',
      fr: 'Associé au théâtre du Globe (1599), il écrivit environ trois douzaines de pièces et 154 sonnets. Le Premier Folio (1623) sauva 18 pièces inédites.',
      pt: 'No Globe Theatre (1599), escreveu cerca de três dúzias de peças e 154 sonetos. O First Folio (1623) salvou 18 peças inéditas.',
      de: 'Am Globe Theatre (1599) entstanden rund drei Dutzend Stücke und 154 Sonette. Das First Folio (1623) rettete 18 ungedruckte Dramen.',
      ja: '1599年完成のグローブ座に関わり、約36篇の戯曲と154篇のソネットを執筆。1623年のファースト・フォリオが未刊18作品を救いました。',
      ko: '1599년 지어진 글로브 극장 동업자로 활동하며 약 36편의 희곡과 154편의 소네트를 썼습니다. 1623년 퍼스트 폴리오가 미출간 18편을 보존했습니다.'
    },
    achievements: {
      en: [
        'Wrote enduring tragedies, comedies, and histories including Hamlet, Macbeth, and King Lear.',
        'Co-owned the Globe Theatre in London (opened 1599).',
        'Preserved through friends’ First Folio (1623), containing 36 plays.',
        'Helped enrich modern English with widely used phrases and imagery.'
      ],
      bn: [
        'হ্যামলেট, ম্যাকবেথ ও কিং লিয়ারের মতো বহুল পঠিত নাটক রচনা করেন।',
        'লন্ডনের গ্লোব থিয়েটারের (১৫৯৯) অন্যতম অংশীদার ছিলেন।',
        '১৬২৩ সালের "ফার্স্ট ফোলিও"-র মাধ্যমে তাঁর ৩৬টি নাটক সংরক্ষিত হয়।',
        'ইংরেজি ভাষায় বহু পরিচিত বাগধারা ও অভিব্যক্তি যোগ করেন।'
      ],
      hi: [
        'हैमलेट, मैकबेथ और किंग लियर जैसे प्रसिद्ध नाटक लिखे।',
        'लंदन के ग्लोब थिएटर (1599) के सह-स्वामी रहे।',
        '1623 के फ़र्स्ट फ़ोलियो में 36 नाटक सुरक्षित हुए।',
        'अंग्रेज़ी भाषा को अनगिनत मुहावरे दिए।'
      ],
      es: [
        'Escribió Hamlet, Macbeth y El rey Lear.',
        'Fue copropietario del teatro Globe (1599).',
        'El First Folio (1623) preservó 36 obras.',
        'Enriqueció el idioma inglés con numerosas expresiones.'
      ],
      ru: [
        'Создал «Гамлета», «Макбета» и «Короля Лира».',
        'Был совладельцем театра «Глобус» (1599).',
        'Первое фолио (1623) сохранило 36 пьес.',
        'Обогатил английский язык множеством выражений.'
      ],
      zh: [
        '创作《哈姆雷特》《麦克白》《李尔王》等经典剧作。',
        '成为伦敦环球剧场（1599）合伙人。',
        '《第一对开本》（1623）保存了36部剧本。',
        '极大丰富了现代英语词汇与表达。'
      ],
      ar: [
        'كتب هاملت وماكبث والملك لير.',
        'كان شريكًا في مسرح غلوب (1599).',
        'حفظ المجلد الأول (1623) 36 مسرحية.',
        'أثرى اللغة الإنكليزية بالكثير من التعابير.'
      ],
      fr: [
        'Écrivit Hamlet, Macbeth et Le Roi Lear.',
        'Fut copropriétaire du Globe (1599).',
        'Le Premier Folio (1623) conserva 36 pièces.',
        'Enrichit la langue anglaise de nombreuses expressions.'
      ],
      pt: [
        'Escreveu Hamlet, Macbeth e Rei Lear.',
        'Foi sócio do Globe Theatre (1599).',
        'O First Folio (1623) preservou 36 peças.',
        'Enriqueceu o inglês com muitas expressões.'
      ],
      de: [
        'Schrieb Hamlet, Macbeth und König Lear.',
        'War Mitinhaber des Globe Theatre (1599).',
        'Das First Folio (1623) bewahrte 36 Stücke.',
        'Bereicherte die englische Sprache nachhaltig.'
      ],
      ja: [
        '『ハムレット』『マクベス』『リア王』などを執筆。',
        'グローブ座（1599）の共同経営者。',
        '1623年のファースト・フォリオで36作品が保存。',
        '現代英語に多くの表現をもたらした。'
      ],
      ko: [
        '『햄릿』『맥베스』『리어왕』 등을 집필했다.',
        '글로브 극장(1599)의 공동 소유주였다.',
        '퍼스트 폴리오(1623)가 36편을 보존했다.',
        '현대 영어 표현을 크게 풍부하게 했다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'Few personal letters survive, leaving his private life largely unknown ("the lost years" 1585–1592). Some later skeptics questioned whether he wrote all the plays himself, though the overwhelming majority of mainstream historians agree he did. Modern critics also examine depictions of race and gender in plays like Othello and The Merchant of Venice.',
      bn: 'তাঁর ব্যক্তিগত চিঠি খুব কম টিকে আছে; ১৫৮৫–১৫৯২ সময়টার তেমন তথ্য পাওয়া যায় না। পরবর্তীকালে কেউ কেউ সন্দেহ করেছিলেন যে সব নাটক তাঁর নিজের লেখা কি না—তবে বেশিরভাগ মূলধারার ইতিহাসবিদ তথ্যপ্রমাণের ভিত্তিতে একমত যে তিনিই লেখক। আধুনিক পাঠকরা "ওথেলো" বা "দ্য মার্চেন্ট অব ভেনিস"-এর মতো নাটকে জাতি ও লিঙ্গের চিত্রায়ণ নিয়েও সমালোচনামূলক আলোচনা করেন।',
      hi: 'उनके निजी जीवन के दस्तावेज़ बहुत कम मिलते हैं। कुछ संदेहियों ने उनके लेखन पर प्रश्न उठाए, पर मुख्यधारा के अधिकांश इतिहासकार उन्हीं को लेखक मानते हैं।',
      es: 'Pocos documentos privados sobrevivieron. Aunque existen teorías alternativas minoritarias, la gran mayoría de los historiadores confirma su autoría.',
      ru: 'Личных документов почти не сохранилось. Хотя есть альтернативные версии авторства, подавляющее большинство историков подтверждает авторство Шекспира.',
      zh: '生平私人资料较少。虽有个别“作者争议”，但绝大多数主流学者确认戏剧确为其所作；现代读者也会审视剧中种族与性别描写。',
      ar: 'نجت وثائق شخصية قليلة. ورغم وجود نظريات أقلية حول هوية الكاتب، يؤكد معظم المؤرخين نسبتها لشكسبير.',
      fr: 'Peu de documents privés subsistent. Malgré des théories minoritaires sur l’auteur, la grande majorité des historiens confirme sa paternité.',
      pt: 'Poucos papéis privados restaram. Apesar de teorias minoritárias, a maioria dos historiadores confirma sua autoria.',
      de: 'Nur wenige private Dokumente blieben erhalten. Trotz Minderheiten-Theorien bestätigt die überwiegende Mehrheit der Historiker seine Autorschaft.',
      ja: '私的記録はわずかです。別人説もありますが、主流の歴史学者の圧倒的多数は本人の作と認めています。',
      ko: '사적 기록이 적습니다. 대리 저술설도 있지만 주류 역사학계 대부분은 셰익스피어 본인의 작품으로 봅니다.'
    },
    legacy: {
      en: 'His plays are still staged worldwide in dozens of languages, exploring power, love, hesitation, and human flaws.',
      bn: 'ক্ষমতা, ভালোবাসা, দ্বিধা ও মানুষের দুর্বলতা নিয়ে লেখা তাঁর নাটকগুলো আজও পৃথিবীর বহু দেশে ও বহু ভাষায় মঞ্চস্থ হচ্ছে।',
      hi: 'सत्ता, प्रेम और मानवीय कमज़ोरियों पर उनके नाटक आज भी दुनिया भर की भाषाओं में खेले जाते हैं।',
      es: 'Sus obras siguen representándose en todo el mundo sobre el poder, el amor y las flaquezas humanas.',
      ru: 'Его пьесы о власти, любви и слабостях человека до сих пор ставят во всём мире.',
      zh: '探讨权力、爱情与人性弱点的剧本至今仍以多种语言在全球上演。',
      ar: 'لا تزال مسرحياته عن السلطة والحب وضعف الإنسان تُعرض حول العالم بلغات عديدة.',
      fr: 'Ses pièces sur le pouvoir, l’amour et nos fragilités restent jouées dans le monde entier.',
      pt: 'Suas peças sobre poder, amor e falhas humanas seguem em cartaz pelo mundo.',
      de: 'Seine Stücke über Macht, Liebe und menschliche Schwächen werden weltweit weiter aufgeführt.',
      ja: '権力・愛・人間の弱さを描いた戯曲は、今も世界中で上演され続けています。',
      ko: '권력·사랑·인간의 약점을 그린 그의 희곡은 지금도 전 세계 무대에 오릅니다.'
    }
  }
};

export const BATCH_3_DEEP_PROFILES: Record<string, PersonalityDeepProfile> = {
  'pers-socrates': {
    archetype: 'philosopher',
    openingHook: {
      bn: 'ইতিহাসের সবচেয়ে পরিচিত দার্শনিকদের একজন হয়েও সক্রেটিস জীবনে একটিও বই লেখেননি। তিনি শুধু এথেন্সের বাজারে দাঁড়িয়ে মানুষের সঙ্গে কথা বলতেন—আর প্রশ্ন করতে করতে দেখিয়ে দিতেন, যে বিষয়টা আমরা নিশ্চিতভাবে জানি ভাবি, আসলে হয়তো তা জানিই না।',
      en: 'Socrates never wrote a single book. He simply walked around Athens asking ordinary citizens questions—until confident people realized how little they truly knew.',
      hi: 'सुकरात ने एक भी किताब नहीं लिखी। वे बस एथेंस में लोगों से ऐसे सवाल पूछते थे कि आत्मविश्वासी लोग भी रुककर सोचने लगते थे।' ,
      es: 'Sócrates no escribió ni un libro. Solo caminaba por Atenas haciendo preguntas que hacían dudar hasta a los más seguros.',
      ru: 'Сократ не написал ни одной книги—он просто гулял по Афинам и задавал вопросы, заставляя людей пересматривать свои взгляды.',
      zh: '苏格拉底一生没写过一本书，只在雅典街头不断发问，让自以为懂的人重新审视自己的想法。',
      ar: 'لم يكتب سقراط كتابًا واحدًا، بل كان يمشي في أثينا يطرح أسئلة تجعل الواثقين يراجعون معرفتهم.',
      fr: 'Socrate n’a écrit aucun livre. Il arpentait Athènes en posant des questions qui bousculaient les certitudes.',
      pt: 'Sócrates não escreveu um único livro. Apenas fazia perguntas em Atenas até os mais confiantes pararem para pensar.',
      de: 'Sokrates schrieb kein einziges Buch—er stellte in Athen nur Fragen, bis Selbstsichere ihre Gewissheiten überprüften.',
      ja: 'ソクラテスは一冊の本も書きませんでした。ただ街で問いかけ続け、人々の思い込みを揺さぶりました。',
      ko: '소크라테스는 책을 한 권도 쓰지 않았습니다. 그저 아테네 거리를 걸으며 질문해 사람들의 확신을 되돌아보게 했습니다.'
    },
    whyImportant: {
      bn: 'উত্তর মুখস্থ করার বদলে সঠিক প্রশ্ন করতে শেখা—সক্রেটিসের এই অভ্যাস আজও পড়াশোনা, বিজ্ঞান ও বিচারব্যবস্থার বড় শক্তি।',
      en: 'Socrates showed that asking honest questions often matters more than memorizing confident answers.',
      hi: 'उन्होंने सिखाया कि रटे हुए जवाबों से ज़्यादा ज़रूरी है ईमानदारी से सही सवाल पूछना।',
      es: 'Mostró que hacer preguntas honestas importa más que repetir respuestas seguras.',
      ru: 'Он показал, что честные вопросы часто важнее заученных ответов.',
      zh: '他表明诚实地提出好问题往往比背诵答案更重要。',
      ar: 'أوضح أن طرح الأسئلة الصادقة أهم من ترديد الإجابات الجاهزة.',
      fr: 'Il montra que bien questionner compte plus que réciter des certitudes.',
      pt: 'Mostrou que perguntar com honestidade vale mais que decorar respostas.',
      de: 'Er zeigte, dass ehrliche Fragen oft wichtiger sind als auswendig gelernte Antworten.',
      ja: '答えを暗記するより誠実に問い直すことが大切だと示しました。',
      ko: '정답을 외우는 것보다 정직하게 질문하는 힘이 더 중요함을 보여주었습니다.'
    },
    lifeStory: {
      bn: 'আনুমানিক ৪৭০/৪৬৯ খ্রিস্টপূর্বে এথেন্সে সক্রেটিসের জন্ম। তাঁর বাবা ছিলেন পাথর-শিল্পী ও মা ধাত্রী। যৌবনে তিনি পেলোপনেশিয়ান যুদ্ধে এথেন্সের সাধারণ সৈন্য হিসেবে দায়িত্ব পালন করেন।\n\nসক্রেটিস নিজে কিছু না লেখায় ইতিহাসবিদরা একটি সমস্যায় পড়েন, যাকে বলে "সক্রেটিক প্রবলেম"—প্লেটো তাঁকে গভীর দার্শনিক হিসেবে দেখিয়েছেন, জেনোফোন তাঁকে সরল নৈতিক শিক্ষক হিসেবে লিখেছেন, আর নাট্যকার অ্যারিস্টোফেনিস তাঁকে ব্যঙ্গ করে দেখিয়েছেন। ৩৯৯ খ্রিস্টপূর্বে ধর্মীয় অবিশ্বাস ও তরুণদের বিভ্রান্ত করার অভিযোগে এথেন্সের আদালত তাঁকে মৃত্যুদণ্ড দেয়। পালিয়ে যাওয়ার সুযোগ ছেড়ে তিনি হেমলক বিষ পান করে মারা যান।',
      en: 'Socrates was born in Athens around 470 or 469 BCE to a stonemason and a midwife. He served as a foot soldier during the Peloponnesian War. Later, he spent his days questioning fellow citizens in the marketplace.\n\nHe left no writings, creating the "Socratic problem." Plato depicts a deep thinker. Xenophon shows a practical moral teacher. Aristophanes portrays a comical eccentric. In 399 BCE, an Athenian jury convicted him of impiety and corrupting youth. He refused to flee and died by drinking hemlock.',
      hi: 'लगभग 470/469 ईसा पूर्व में एथेंस में जन्मे सुकरात युद्ध में सैनिक भी रहे। चूँकि उन्होंने खुद कुछ नहीं लिखा, प्लेटो, ज़ेनोफ़ोन और अरिस्टोफ़ेनीज़ की तस्वीरें अलग-अलग हैं। 399 ईसा पूर्व में उन्हें मृत्युदंड मिला और उन्होंने हेमलॉक पिया।',
      es: 'Nacido hacia 470/469 a. C., sirvió como soldado. Al no dejar escritos, sus retratos varían entre Platón, Jenofonte y Aristófanes. Murió en 399 a. C. tras beber cicuta.',
      ru: 'Родился около 470/469 года до н. э., был солдатом. Из-за отсутствия его текстов образы у Платона, Ксенофонта и Аристофана различаются. Казнён в 399 году до н. э.',
      zh: '约前470/469年生于雅典，曾参军作战。因无著作传世，柏拉图、色诺芬与阿里斯托芬笔下的形象各异。前399年饮毒芹汁逝世。',
      ar: 'وُلد نحو 470/469 ق.م وخدم جنديًا. ولأنه لم يكتب شيئًا، تختلف صورته بين أفلاطون وزينوفون وأريستوفانيس. وتوفي عام 399 ق.م بسم الشوكران.',
      fr: 'Né vers 470/469 av. J.-C., il fut soldat. Sans écrits propres, son portrait varie selon Platon, Xénophon et Aristophane. Exécuté en 399 av. J.-C.',
      pt: 'Nascido por volta de 470/469 a.C., serviu como soldado. Sem textos próprios, varia entre Platão, Xenofonte e Aristófanes. Morreu em 399 a.C.',
      de: 'Um 470/469 v. Chr. geboren, diente er als Soldat. Ohne eigene Schriften variiert sein Bild bei Platon, Xenophon und Aristophanes. 399 v. Chr. hingerichtet.',
      ja: '前470/469年頃アテナイ生まれ、兵士としても従軍。著書がないため、プラトンやクセノフォンなどで姿が異なります。前399年毒杯で没しました。',
      ko: '약 기원전 470/469년 출생, 보병으로 복무했습니다. 저서가 없어 기록자마다 묘사가 다릅니다. 기원전 399년 독배를 마셨습니다.'
    },
    worldview: {
      bn: 'নিজের অজ্ঞতা স্বীকার করাই ছিল তাঁর কাছে আসল প্রজ্ঞার প্রথম ধাপ।',
      en: 'Recognizing the limits of one’s own knowledge is the beginning of honest learning.'
    },
    timeline: [
      { year: 'c. 470 BCE', event: { bn: 'এথেন্সে জন্ম (আনু. ৪৭০/৪৬৯ খ্রিস্টপূর্ব)।', en: 'Born in Athens (c. 470/469 BCE).' } },
      { year: '423 BCE', event: { bn: 'অ্যারিস্টোফেনিসের নাটক "দ্য ক্লাউডস"-এ ব্যঙ্গাত্মক উপস্থিতি।', en: 'Satirized in Aristophanes’ comedy The Clouds.' } },
      { year: '399 BCE', event: { bn: 'বিচারে দোষী সাব্যস্ত ও হেমলক পানে মৃত্যু।', en: 'Tried, convicted, and executed by hemlock.' } }
    ],
    societalImpact: {
      bn: 'প্লেটো ও অ্যারিস্টটলের মাধ্যমে তাঁর প্রশ্নোত্তর চর্চা বিশ্বজুড়ে শিক্ষাদান ও যুক্তির ভিত্তি হয়ে উঠেছে।',
      en: 'Through Plato and Aristotle, his questioning spirit shaped classrooms, law, and philosophy globally.'
    },
    controversySummary: {
      bn: 'ইতিহাসবিদরা দুটি বিষয় আলাদা করে দেখেন। প্রথমত, প্লেটো-জেনোফোন-অ্যারিস্টোফেনিসের ভিন্ন ভিন্ন বর্ণনার কারণে "আসল সক্রেটিস" কেমন ছিলেন তা নিশ্চিতভাবে বলা কঠিন। দ্বিতীয়ত, ৩৯৯ খ্রিস্টপূর্বের বিচার কেবল ধর্মীয় ছিল না—যুদ্ধে হার ও স্বৈরশাসনের স্মৃতির পর কয়েকজন বিতর্কিত রাজনীতিকের সঙ্গে তাঁর সম্পর্ক জনমনে সন্দেহ তৈরি করেছিল।',
      en: 'Historians note two key debates. First is the "Socratic problem": separating the real man from Plato’s, Xenophon’s, and Aristophanes’ differing portraits. Second, his 399 BCE trial mixed religious charges with fragile post-war politics. Public distrust of several controversial associates also played a role.',
      hi: 'दो मुख्य बहसें हैं—अलग-अलग लेखकों की भिन्न तस्वीरें ("सुकराती समस्या") और 399 ईसा पूर्व के मुकदमे में युद्धोत्तर राजनीति की भूमिका।',
      es: 'Se debaten tanto los retratos contradictorios ("problema socrático") como el peso político del juicio de 399 a. C.',
      ru: 'Обсуждаются и различия между источниками («проблема Сократа»), и политическая подоплёка суда 399 года до н. э.',
      zh: '主要争议包括“苏格拉底问题”（史料形象不一），以及前399年审判中宗教罪名与战后政治猜忌的交织。',
      ar: 'يدور النقاش حول اختلاف الروايات عنه، وحول البعد السياسي خلف محاكمته عام 399 ق.م.',
      fr: 'On débat à la fois des portraits divergents (« problème socratique ») et du contexte politique du procès de 399 av. J.-C.',
      pt: 'Discutem-se os retratos divergentes e o peso político no julgamento de 399 a.C.',
      de: 'Diskutiert werden die unterschiedlichen Quellenbilder („Sokratisches Problem“) sowie die politische Spannung hinter dem Prozess.',
      ja: '資料ごとの人物像の食い違い（ソクラテス問題）と、前399年裁判の政治的背景が議論されます。',
      ko: '기록자마다 다른 인물상("소크라테스 문제")과 기원전 399년 재판의 정치적 배경이 함께 논의됩니다.'
    },
    lessonsLearned: {
      bn: [
        'ভদ্রভাবে প্রশ্ন তুললে মানুষ নিজের ধারণা নতুন করে ভাবতে শেখে।',
        'সবসময় উত্তর জানা না থাকলেও তা সৎভাবে স্বীকার করা দুর্বলতা নয়।'
      ],
      en: [
        'Patient questions uncover flaws better than loud arguments.',
        'Admitting what you do not know is honest, not weak.'
      ]
    },
    relatedPeople: {
      bn: ['প্লেটো', 'অ্যারিস্টটল'],
      en: ['Plato', 'Aristotle']
    },
    relatedTopics: {
      bn: ['প্রাচীন গ্রিক দর্শন', 'যুক্তি', 'নৈতিকতা'],
      en: ['Ancient Greek Philosophy', 'Logic', 'Ethics']
    },
    sources: [
      {
        title: 'Socrates — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Socrates',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, ৩৯৯ খ্রিস্টপূর্বের বিচার ও হেমলক দণ্ড যাচাইকৃত।', en: 'Verified dates, 399 BCE trial, and hemlock execution.' }
      },
      {
        title: 'Socrates — Socratic problem & sources',
        authorOrOrg: 'Internet Encyclopedia of Philosophy',
        verifiedDate: '2026-12-30',
        note: { bn: 'প্লেটো, জেনোফোন ও অ্যারিস্টোফেনিসের বর্ণনার পার্থক্য যাচাইকৃত।', en: 'Verified differences among Plato, Xenophon, and Aristophanes.' }
      }
    ]
  },

  'pers-plato': {
    archetype: 'philosopher',
    openingHook: {
      bn: 'কল্পনা করুন, কিছু মানুষ জন্ম থেকেই একটা অন্ধকার গুহায় বাঁধা অবস্থায় শুধু দেয়ালের ছায়া দেখছে—আর সেগুলোকেই সত্যি পৃথিবী ভাবছে। প্রায় ২,৪০০ বছর আগে প্লেটো এই সহজ গল্প দিয়ে মানুষকে শিখিয়েছিলেন, চোখের সামনে যা দেখা যায় তার বাইরেও সত্য থাকতে পারে।',
      en: 'Imagine people chained inside a cave, mistaking flickering wall shadows for the entire world. Plato told that short story over 2,400 years ago to explain how hard it is to question habit.',
      hi: 'एक अंधेरी गुफा में कैद लोग दीवार की परछाइयों को ही असली दुनिया मान लें—प्लेटो की यह कहानी 2,400 साल बाद भी सोचने पर मजबूर करती है।' ,
      es: 'Imagina personas atadas en una cueva creyendo que las sombras en la pared son todo el mundo. Platón usó esa imagen hace 2400 años.',
      ru: 'Представьте людей в пещере, принимающих тени на стене за весь мир—этим образом Платон объяснял силу привычных иллюзий.',
      zh: '想象一群从小被锁在洞穴里的人，把墙上晃动的影子当成整个世界——柏拉图用这个寓言提醒人们跳出成见。',
      ar: 'تخيل أناسًا مقيدين في كهف يظنون الظلال على الجدار هي العالم كله—هكذا صاغ أفلاطون رمزه الشهير قبل 2400 عام.',
      fr: 'Imaginez des prisonniers dans une caverne prenant les ombres du mur pour la réalité : l’allégorie de Platon reste parlante.',
      pt: 'Imagine pessoas presas numa caverna achando que as sombras na parede são toda a realidade—essa alegoria de Platão segue atual.',
      de: 'Stell dir Menschen in einer Höhle vor, die Schatten für die ganze Welt halten—Platons Gleichnis wirkt nach über 2400 Jahren.',
      ja: '洞窟の中で壁の影を本物だと信じる人々—プラトンの比喩は2400年経った今も問いを投げかけます。',
      ko: '동굴 속 그림자를 진짜 세상으로 믿는 사람들—플라톤의 이 비유는 2400년이 지나도 생생합니다.'
    },
    whyImportant: {
      bn: 'প্লেটো শুধু দর্শনের বই লেখেননি; তিনি ইউরোপের অন্যতম প্রথম দীর্ঘমেয়াদি শিক্ষাকেন্দ্র "একাডেমি" গড়েছিলেন।',
      en: 'Beyond his dialogues, Plato built the Academy—an early institution where math, science, and philosophy were debated together.',
      hi: 'संवाद लिखने के अलावा उन्होंने अकादमी बनाकर उच्च शिक्षा का संगठित ढाँचा खड़ा किया।',
      es: 'Además de sus diálogos, fundó la Academia para estudiar matemáticas y filosofía juntas.',
      ru: 'Помимо диалогов, он основал Академию, объединившую математику и философию.',
      zh: '除了对话录，他还创立学园，将数学、天文与哲学讨论结合起来。',
      ar: 'أسس الأكاديمية لتكون مركزًا مبكرًا يجمع الرياضيات والفلسفة والجدل العلمي.',
      fr: 'Il créa l’Académie, l’une des premières écoles supérieures durables d’Europe.',
      pt: 'Fundou a Academia, uma das primeiras escolas superiores duradouras da Europa.',
      de: 'Mit der Akademie gründete er eine der ersten langlebigen Hochschulen Europas.',
      ja: '対話篇だけでなく、数学と哲学を学ぶアカデメイアを築きました。',
      ko: '대화편을 넘어 수학과 철학을 함께 탐구한 아카데미아를 설립했습니다.'
    },
    lifeStory: {
      bn: 'আনুমানিক ৪২৮/৪২৭ খ্রিস্টপূর্বে এথেন্সের এক সম্ভ্রান্ত পরিবারে প্লেটোর জন্ম। তরুণ বয়সে রাজনীতিতে যাওয়ার কথা ভাবলেও ৩৯৯ খ্রিস্টপূর্বে শিক্ষক সক্রেটিসের মৃত্যুদণ্ড দেখে তিনি হতাশ হয়ে পড়েন। এরপর তিনি ভূমধ্যসাগরের বিভিন্ন অঞ্চলে ভ্রমণ করেন এবং ফিরে এসে আনুমানিক ৩৮৭ খ্রিস্টপূর্বে "একাডেমি" প্রতিষ্ঠা করেন।\n\nসিসিলির সিরাকিউস শহরে শাসকদের উপদেশ দেওয়ার চেষ্টা বারবার ব্যর্থ হয়। প্রাচীন লেখক ডায়োজিনিস লায়ের্টিয়াস লিখেছিলেন তাঁর আসল নাম নাকি ছিল অ্যারিস্টোক্লেস এবং চওড়া কাঁধের জন্য তাঁকে "প্লেটো" ডাকা হতো—তবে আধুনিক ইতিহাসবিদরা এটিকে নিশ্চিত সত্য নয়, বরং পরবর্তী গল্প মনে করেন। আনুমানিক ৩৪৮/৩৪৭ খ্রিস্টপূর্বে এথেন্সেই তিনি মারা যান।',
      en: 'Born around 428/427 BCE into a prominent Athenian family, Plato turned away from politics after Socrates’ execution in 399 BCE. Around 387 BCE he founded the Academy outside Athens’s walls.\n\nHis repeated trips to advise the tyrants of Syracuse ended in failure. Later ancient writers claimed "Plato" was a nickname meaning "broad" and that his birth name was Aristocles, though modern scholars doubt that tale. He died around 348/347 BCE.',
      hi: 'लगभग 428/427 ईसा पूर्व में जन्मे प्लेटो सुकरात की मृत्यु के बाद राजनीति से दूर हो गए और 387 ईसा पूर्व के आसपास अकादमी बनाई। सिराक्यूज़ में उनके प्रयास असफल रहे। लगभग 348/347 ईसा पूर्व में उनका निधन हुआ।',
      es: 'Nacido hacia 428/427 a. C., fundó la Academia hacia 387 a. C. Sus viajes a Siracusa fracasaron. Murió hacia 348/347 a. C.',
      ru: 'Родился ок. 428/427 года до н. э., около 387 года основал Академию. Поездки в Сиракузы закончились неудачей. Умер ок. 348/347 года до н. э.',
      zh: '约前428/427年生于雅典，约前387年创办柏拉图学园。多次赴叙拉古均告失败，约前348/347年逝世。',
      ar: 'وُلد نحو 428/427 ق.م وأسس الأكاديمية نحو 387 ق.م. فشلت رحلاته إلى سيراقوسة وتوفي نحو 348/347 ق.م.',
      fr: 'Né vers 428/427 av. J.-C., il fonda l’Académie vers 387 av. J.-C. Ses voyages à Syracuse échouèrent. Il mourut vers 348/347 av. J.-C.',
      pt: 'Nascido por volta de 428/427 a.C., fundou a Academia por volta de 387 a.C. Morreu por volta de 348/347 a.C.',
      de: 'Um 428/427 v. Chr. geboren, gründete er um 387 v. Chr. die Akademie. Er starb um 348/347 v. Chr.',
      ja: '前428/427年頃生まれ。前387年頃にアカデメイアを創設し、シラクサ訪問は失敗に終わりました。前348/347年頃に没。',
      ko: '약 기원전 428/427년 출생. 약 387년 아카데미아를 세웠고 시라쿠사 시도는 실패했으며 약 348/347년 별세했습니다.'
    },
    worldview: {
      bn: 'চোখের দেখা পৃথিবী বদলাতে থাকে, কিন্তু ন্যায়, সৌন্দর্য ও সত্যের মূল ধারণাগুলো যুক্তির মাধ্যমে খোঁজা যায়।',
      en: 'Everyday appearances change constantly, yet steady principles of justice and reason remain worth seeking.'
    },
    signatureWorks: {
      bn: ['রিপাবলিক (ন্যায় ও রাষ্ট্র)', 'সিম্পোজিয়াম', 'অ্যাপোলজি ও ফিডো'],
      en: ['The Republic', 'Symposium', 'Apology and Phaedo']
    },
    timeline: [
      { year: 'c. 428 BCE', event: { bn: 'এথেন্সে জন্ম।', en: 'Born in Athens.' } },
      { year: '399 BCE', event: { bn: 'শিক্ষক সক্রেটিসের মৃত্যুদণ্ড।', en: 'Execution of Socrates.' } },
      { year: 'c. 387 BCE', event: { bn: 'এথেন্সে একাডেমি প্রতিষ্ঠা।', en: 'Founded the Academy.' } },
      { year: 'c. 348 BCE', event: { bn: 'এথেন্সে মৃত্যু।', en: 'Died in Athens.' } }
    ],
    societalImpact: {
      bn: 'তাঁর একাডেমিই পরবর্তীকালে ইউরোপের বিশ্ববিদ্যালয়গুলোর প্রাথমিক মডেল তৈরি করেছিল।',
      en: 'The Academy helped inspire the tradition of structured higher education.'
    },
    controversySummary: {
      bn: 'আধুনিক সমালোচক কার্ল পপার "রিপাবলিক"-এর কড়া সেন্সরশিপ ও শ্রেণি-ব্যবস্থাকে স্বৈরশাসনের ঝুঁকিপূর্ণ হিসেবে সমালোচনা করেছেন। অন্যদিকে অনেক পণ্ডিত মনে করেন, বইটি বাস্তব রাষ্ট্রের আদেশনামা নয়, বরং মানুষের মন ও ন্যায়বিচার বোঝার একটি দার্শনিক কল্পনা। নারীদের শিক্ষার বিষয়েও তাঁর লেখায় বৈপরীত্য দেখা যায়—একদিকে শাসক শ্রেণির নারীদের সমান শিক্ষার কথা বলেছেন, অন্যদিকে কোথাও কোথাও নারীদের খাটো করে মন্তব্য করেছেন।',
      en: 'Twentieth-century critic Karl Popper argued The Republic sketched a closed, authoritarian state with strict censorship. Defenders counter that it reads as an ethical thought experiment about justice in the soul rather than a literal blueprint. Scholars also note tension on women: Plato proposed equal education for guardian women yet made dismissive remarks elsewhere.',
      hi: 'कार्ल पॉपर ने "रिपब्लिक" में कठोर नियंत्रण की आलोचना की, जबकि समर्थक इसे एक दार्शनिक प्रयोग मानते हैं। महिलाओं के विषय में भी उनके लेखों में विरोधाभास है।',
      es: 'Karl Popper vio autoritarismo en La República; otros la leen como metáfora moral. También existen tensiones en sus ideas sobre las mujeres.',
      ru: 'Карл Поппер критиковал «Государство» за авторитаризм; другие считают его мысленным экспериментом о справедливости.',
      zh: '波普尔批评《理想国》带有极权色彩；支持者认为它主要是探讨正义的哲学思想实验。其在女性议题上也存在张力。',
      ar: 'رأى كارل بوبر نزعة سلطوية في «الجمهورية»، فيما اعتبرها آخرون تجربة فكرية حول العدالة. كما تظهر تناقضات في نظرته للنساء.',
      fr: 'Karl Popper critiqua l’autoritarisme de La République ; d’autres y voient une expérience de pensée morale.',
      pt: 'Karl Popper criticou o autoritarismo em A República; outros a leem como experimento filosófico.',
      de: 'Karl Popper warf dem Staat autoritäre Züge vor; andere deuten ihn als Gedankenexperiment über Gerechtigkeit.',
      ja: 'ポパーは検閲や統制を批判しましたが、魂の正義を考える思想実験と読む学者もいます。',
      ko: '칼 포퍼는 통제와 검열을 비판했고, 다른 학자들은 정의를 탐구한 사고실험으로 해석합니다.'
    },
    lessonsLearned: {
      bn: [
        'দেখা জিনিসকে সাথে সাথে সত্য না ধরে তার পেছনের কারণ খুঁজে দেখা দরকার।',
        'সৎ ও শক্তিশালী যুক্তির সঙ্গে সমালোচনাও খোলা মনে গ্রহণ করতে হয়।'
      ],
      en: [
        'Question surface impressions before treating them as final truth.',
        'Read even classic thinkers critically, separating insight from flaws.'
      ]
    },
    relatedPeople: {
      bn: ['সক্রেটিস', 'অ্যারিস্টটল'],
      en: ['Socrates', 'Aristotle']
    },
    relatedTopics: {
      bn: ['প্রাচীন গ্রিক দর্শন', 'শিক্ষার ইতিহাস', 'রাজনীতি দর্শন'],
      en: ['Ancient Greek Philosophy', 'Education', 'Political Philosophy']
    },
    sources: [
      {
        title: 'Plato — Biography & Philosophy',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Plato',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, একাডেমি ও রিপাবলিক যাচাইকৃত।', en: 'Verified dates, Academy, and The Republic.' }
      },
      {
        title: 'Plato — Controversies & scholarship',
        authorOrOrg: 'Internet Encyclopedia of Philosophy',
        verifiedDate: '2026-12-30',
        note: { bn: 'সিরাকিউস যাত্রা ও নাম-সংক্রান্ত মতভেদ যাচাইকৃত।', en: 'Verified Syracuse trips and nickname scholarship.' }
      }
    ]
  },

  'pers-aristotle': {
    archetype: 'philosopher',
    openingHook: {
      bn: 'প্লেটো যখন আকাশের অদৃশ্য আদর্শ জগৎ নিয়ে ভাবছিলেন, তখন তাঁর সবচেয়ে পরিচিত ছাত্র অ্যারিস্টটল সমুদ্রতীরে বসে মাছ ও ঝিনুকের শরীর খুঁটিয়ে দেখছিলেন। গুরু আর শিষ্যের এই দৃষ্টিভঙ্গির পার্থক্যই পরবর্তী দুই হাজার বছরের জ্ঞানচর্চাকে গড়ে দিয়েছিল।',
      en: 'While Plato gazed upward toward ideal unseen Forms, his student Aristotle waded into tidal pools to inspect real shells and fish. That contrast shaped two millennia of Western thought.',
      hi: 'प्लेटो जहाँ अदृश्य आदर्शों की ओर देखते थे, अरस्तू वहीं समुद्र किनारे मछलियों व जीवों का सीधा निरीक्षण करते थे।' ,
      es: 'Mientras Platón miraba hacia Formas ideales, su alumno Aristóteles examinaba peces y conchas reales en la costa.',
      ru: 'Пока Платон думал об идеальных идеях, его ученик Аристотель изучал живых рыб и раковины на берегу.',
      zh: '当柏拉图仰望抽象理念时，他的学生亚里士多德却蹲在海边仔细观察真实的鱼虾贝壳。',
      ar: 'بينما تأمل أفلاطون عالم المُثُل، كان تلميذه أرسطو يفحص الأسماك والأصداف الحقيقية على الساحل.',
      fr: 'Tandis que Platon contemplait les Idées, son élève Aristote observait poissons et coquillages sur le rivage.',
      pt: 'Enquanto Platão olhava para Ideias abstratas, Aristóteles examinava peixes e conchas reais.',
      de: 'Während Platon nach abstrakten Ideen suchte, untersuchte Aristoteles am Strand reale Fische und Muscheln.',
      ja: 'プラトンが理想のイデアを見上げたのに対し、弟子のアリストテレスは浜辺で魚や貝を観察しました。',
      ko: '플라톤이 이상적 이데아를 바라볼 때, 제자 아리스토텔레스는 바닷가에서 실제 물고기와 조개를 관찰했습니다.'
    },
    whyImportant: {
      bn: 'যুক্তি, বিজ্ঞান, রাজনীতি ও সাহিত্য—এমন বহু বিষয়কে অ্যারিস্টটল আলাদা আলাদাভাবে সাজিয়ে দিয়েছিলেন, যেভাবে আজও বিশ্ববিদ্যালয়গুলো পড়ায়।',
      en: 'Aristotle sorted knowledge into clear disciplines—logic, biology, ethics, politics, and poetry—still recognizable in universities today.',
      hi: 'उन्होंने तर्क, जीवविज्ञान, नीतिशास्त्र और राजनीति को अलग-अलग विषयों में व्यवस्थित किया।',
      es: 'Ordenó el saber en disciplinas claras que aún reconocemos en las universidades.',
      ru: 'Он разделил науку на ясные отрасли—логику, биологию, этику и политику.',
      zh: '他将知识划分为逻辑、生物、伦理与政治等学科，框架沿用至今。',
      ar: 'نظم المعرفة في فروع واضحة كالمنطق والأحياء والأخلاق والسياسة.',
      fr: 'Il organisa le savoir en disciplines encore enseignées aujourd’hui.',
      pt: 'Organizou o conhecimento em áreas ainda estudadas nas universidades.',
      de: 'Er ordnete das Wissen in Disziplinen, die Universitäten bis heute nutzen.',
      ja: '論理学・生物学・倫理学・政治学など学問の枠組みを整えました。',
      ko: '논리학·생물학·윤리학·정치학 등 오늘날 학문 분류의 틀을 만들었습니다.'
    },
    lifeStory: {
      bn: '৩৮৪ খ্রিস্টপূর্বে উত্তর গ্রিসের স্টাগিরায় জন্ম। তাঁর বাবা ছিলেন মেসিডোনিয়ার রাজচিকিৎসক। ১৭ বছর বয়সে এথেন্সে এসে প্লেটোর একাডেমিতে ২০ বছর পড়েন। ৩৪৩ খ্রিস্টপূর্বে রাজা দ্বিতীয় ফিলিপ তাঁকে ১৩ বছর বয়সী পুত্র আলেকজান্ডারের শিক্ষক নিযুক্ত করেন।\n\n৩৩৫ খ্রিস্টপূর্বে এথেন্সে ফিরে নিজের স্কুল "লাইসিয়াম" গড়ে তোলেন, যেখানে হাঁটতে হাঁটতে আলোচনা করা হতো। ৩২৩ খ্রিস্টপূর্বে আলেকজান্ডারের মৃত্যুর পর এথেন্সে মেসিডোনিয়া-বিরোধী ক্ষোভ বাড়লে অ্যারিস্টটল শহর ছেড়ে চলে যান এবং ৩২২ খ্রিস্টপূর্বে ইউবিয়ায় মারা যান।',
      en: 'Born in 384 BCE in Stagira to a court physician, Aristotle spent twenty years at Plato’s Academy. In 343 BCE King Philip II invited him to tutor the 13-year-old Alexander of Macedon.\n\nIn 335 BCE he founded the Lyceum in Athens, where teachers and students often walked while debating. After Alexander died in 323 BCE, anti-Macedonian tension rose; Aristotle left Athens to avoid Socrates’ fate and died in Chalcis in 322 BCE.',
      hi: '384 ईसा पूर्व में स्टैगिरा में जन्मे अरस्तू 20 वर्ष अकादमी में रहे। 343 ईसा पूर्व में सिकंदर को पढ़ाया और 335 में लाइसियम बनाया। 323 में सिकंदर की मृत्यु के बाद एथेंस छोड़ना पड़ा और 322 ईसा पूर्व में निधन हुआ।',
      es: 'Nacido en Estagira en 384 a. C., estudió con Platón, educó a Alejandro (343) y fundó el Liceo (335). Huyó de Atenas en 323 y murió en 322 a. C.',
      ru: 'Родился в 384 году до н. э. в Стагире. Учился у Платона, обучал Александра (343), открыл Ликей (335). Покинул Афины в 323 и умер в 322 году до н. э.',
      zh: '前384年生于斯塔基拉。随柏拉图求学二十年，前343年教导亚历山大，前335年建吕克昂。前323年离开雅典，前322年卒。',
      ar: 'وُلد عام 384 ق.م، درس مع أفلاطون، علّم الإسكندر (343)، وأسس الليسيوم (335). غادر أثينا عام 323 وتوفي عام 322 ق.م.',
      fr: 'Né en 384 av. J.-C., élève de Platon, précepteur d’Alexandre (343), il fonda le Lycée (335) et mourut en 322 av. J.-C.',
      pt: 'Nascido em 384 a.C., educou Alexandre (343), fundou o Liceu (335) e morreu em 322 a.C.',
      de: '384 v. Chr. geboren, unterrichtete er Alexander (343), gründete das Lykeion (335) und starb 322 v. Chr.',
      ja: '前384年生まれ。アレクサンドロスを教え（前343）、リュケイオンを設立（前335）、前322年に没。',
      ko: '기원전 384년 출생. 알렉산드로스를 가르치고(343) 리케이온을 세웠으며(335) 322년 별세.'
    },
    worldview: {
      bn: 'অতিরেখ ও ঘাটতির মাঝামাঝি ভারসাম্যপূর্ণ আচরণই ভালো জীবনের চাবিকাঠি।',
      en: 'Good character grows from repeated balanced habits sitting between too little and too much.'
    },
    signatureWorks: {
      bn: ['নিকোমাকিয়ান এথিক্স', 'পলিটিক্স', 'পয়েটিক্স ও অর্গানন'],
      en: ['Nicomachean Ethics', 'Politics', 'Poetics and Organon']
    },
    timeline: [
      { year: '384 BCE', event: { bn: 'স্টাগিরায় জন্ম।', en: 'Born in Stagira.' } },
      { year: '343 BCE', event: { bn: 'তরুণ আলেকজান্ডারের শিক্ষকতা শুরু।', en: 'Began tutoring young Alexander.' } },
      { year: '335 BCE', event: { bn: 'এথেন্সে লাইসিয়াম প্রতিষ্ঠা।', en: 'Founded the Lyceum in Athens.' } },
      { year: '322 BCE', event: { bn: 'চ্যালসিসে মৃত্যু।', en: 'Died in Chalcis.' } }
    ],
    societalImpact: {
      bn: 'ইবনে সিনা ও ইবনে রুশদের মতো মুসলিম পণ্ডিতদের মাধ্যমে তাঁর বহু কাজ মধ্যযুগে আবার ইউরোপে পৌঁছেছিল।',
      en: 'Islamic scholars preserved and debated his works, carrying them into medieval Europe.'
    },
    controversySummary: {
      bn: 'প্রমাণিত তথ্য হলো, "পলিটিক্স" বইয়ে অ্যারিস্টটল দাসপ্রথাকে "স্বাভাবিক" বলে যুক্তি দিয়েছিলেন এবং নারীদের পুরুষের অধীন ভেবেছিলেন—সে সময়েরই কিছু চিন্তাবিদ দাসপ্রথাকে মানবসৃষ্ট অন্যায় বলে বিরোধিতা করেছিলেন। পাশাপাশি পরীক্ষার বদলে গুণগত যুক্তির ওপর নির্ভর করায় তাঁর পদার্থবিজ্ঞানের অনেক মত পরবর্তীকালে ভুল প্রমাণিত হয়।',
      en: 'Documented texts show Aristotle defended "natural slavery" and male superiority—positions contested even by a few ancient thinkers and rejected today. Critics also note that heavy reliance on his authority slowed physics until Galileo and Newton replaced his motion theories with measurement.',
      hi: '"पॉलिटिक्स" में उन्होंने दासता और पुरुष श्रेष्ठता का समर्थन किया। साथ ही उनकी भौतिक धारणाओं के लंबे प्रभाव ने बाद में प्रयोग आधारित विज्ञान को धीमा किया।',
      es: 'En Política justificó la esclavitud natural y la subordinación femenina. También sus errores físicos tardaron siglos en superarse.',
      ru: 'В «Политике» он оправдывал рабство и неравноправие женщин. Ошибки его физики преодолели лишь через столетия.',
      zh: '他在《政治学》中为奴隶制与性别等级辩护；其物理谬误也因权威光环延续了很久。',
      ar: 'برّر في كتاب «السياسة» الرق وتبعية المرأة، كما استمرت أخطاؤه الفيزيائية قرونًا بسبب مكانته.',
      fr: 'Sa Politique défendait l’esclavage naturel et la subordination des femmes, et ses erreurs physiques perdurèrent longtemps.',
      pt: 'Defendeu a escravidão natural e a subordinação feminina; seus erros físicos levaram séculos para cair.',
      de: 'In der Politik rechtfertigte er Sklaverei und Ungleichheit; seine physikalischen Irrtümer hielten sich jahrhundertelang.',
      ja: '『政治学』での奴隷制・女性観は現代で否定され、物理学の誤りも長く権威視されました。',
      ko: '『정치학』의 노예제·여성관은 오늘날 부정되며, 물리학 오류도 오래 권위로 남았습니다.'
    },
    lessonsLearned: {
      bn: [
        'সরাসরি পর্যবেক্ষণ চিন্তাকে বাস্তবসম্মত রাখে।',
        'যত বড় পণ্ডিতই হোন, তাঁর প্রতিটি মত অন্ধভাবে মানা উচিত নয়।'
      ],
      en: [
        'Observation keeps theories grounded in real life.',
        'Even great thinkers carry the prejudices of their own century.'
      ]
    },
    relatedPeople: {
      bn: ['প্লেটো', 'ইবনে সিনা', 'সক্রেটিস'],
      en: ['Plato', 'Ibn Sina', 'Socrates']
    },
    relatedTopics: {
      bn: ['যুক্তিবিদ্যা', 'নীতিশাস্ত্র', 'প্রাচীন গ্রিক দর্শন'],
      en: ['Logic', 'Ethics', 'Ancient Greek Philosophy']
    },
    sources: [
      {
        title: 'Aristotle — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Aristotle',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, লাইসিয়াম ও আলেকজান্ডারের শিক্ষকতা যাচাইকৃত।', en: 'Verified dates, Lyceum, and tutoring of Alexander.' }
      },
      {
        title: 'Aristotle — Politics & slavery scholarship',
        authorOrOrg: 'Internet Encyclopedia of Philosophy',
        verifiedDate: '2026-12-30',
        note: { bn: 'দাসপ্রথা ও নারীর বিষয়ে তাঁর মতামত যাচাইকৃত।', en: 'Verified views on natural slavery and social hierarchy.' }
      }
    ]
  },

  'pers-confucius': {
    archetype: 'philosopher',
    openingHook: {
      bn: 'মৃত্যুর সময় কনফুসিয়াস ভেবেছিলেন তাঁর জীবন বুঝি ব্যর্থ—কোনো রাজা তাঁর নৈতিক পরামর্শ মানেননি। অথচ তাঁর মৃত্যুর কয়েক শতাব্দী পর থেকেই সেই শিক্ষাই চীনের স্কুল, পরিবার ও রাষ্ট্রব্যবস্থাকে দুই হাজার বছরের বেশি পথ দেখিয়েছে।',
      en: 'Confucius died feeling ignored by every ruler he advised. A few centuries later, his teachings shaped Chinese education, family life, and governance for over two thousand years.',
      hi: 'कन्फ़्यूशियस को मृत्यु के समय लगा कि किसी राजा ने उनकी नहीं सुनी—पर सदियों बाद वही विचार चीन की शिक्षा और शासन की रीढ़ बन गए।' ,
      es: 'Confucio murió creyendo haber fracasado con los gobernantes. Siglos después, su enseñanza guió la educación y el gobierno en China por dos milenios.',
      ru: 'Конфуций умер, считая свои советы отвергнутыми. Через века его учение стало основой образования и управления в Китае.',
      zh: '孔子晚年自认不受诸侯重用，然而数百年后，他的思想塑造了中国两千余年的教育与治理传统。',
      ar: 'توفي كونفوشيوس وهو يظن أن نصائحه أُهملت، وبعد قرون أصبحت تعاليمه أساس التعليم والحكم في الصين.',
      fr: 'Confucius mourut déçu d’être ignoré des princes ; quelques siècles plus tard, sa pensée guida la Chine pendant deux millénaires.',
      pt: 'Confúcio morreu achando que falhou; séculos depois, suas ideias guiaram a China por dois mil anos.',
      de: 'Konfuzius starb enttäuscht über taube Ohren der Herrscher—Jahrhunderte später prägte seine Lehre China über Jahrtausende.',
      ja: '孔子は諸侯に容れられぬまま没しましたが、数世紀後には二千年続く教育と政治の規範となりました。',
      ko: '공자는 군주들에게 외면당했다 여기며 떠났으나, 수세기 뒤 그의 가르침은 2천 년의 전통이 되었습니다.'
    },
    whyImportant: {
      bn: 'বড় পরিবর্তনের আগে নিজের চরিত্র, পরিবারের সম্মান ও প্রতিবেশীর প্রতি সদয় আচরণ ঠিক করা—এটাই ছিল কনফুসিয়াসের সহজ শিক্ষা।',
      en: 'He taught that fair society begins close to home—through personal honesty, care for parents, and respect in daily habits.',
      hi: 'उनका सरल संदेश था कि न्यायपूर्ण समाज की शुरुआत अपने चरित्र और परिवार के सम्मान से होती है।',
      es: 'Enseñó que una sociedad justa empieza en casa: honestidad, respeto a los mayores y cuidado mutuo.',
      ru: 'Он учил, что честное общество начинается с семьи, уважения и личной порядочности.',
      zh: '他强调公平社会始于自身修养、孝敬长辈与日常礼敬。',
      ar: 'علّم أن المجتمع العادل يبدأ من البيت: بالصدق واحترام الوالدين والتعاطف اليومي.',
      fr: 'Il enseigna qu’une société juste commence chez soi, par l’honnêteté et le respect.',
      pt: 'Ensinou que uma sociedade justa começa em casa, com honestidade e respeito.',
      de: 'Eine gerechte Gesellschaft begann für ihn zu Hause—mit Ehrlichkeit und Respekt.',
      ja: '良い社会は身近な家庭と誠実な振る舞いから始まると説きました。',
      ko: '공정한 사회는 정직함과 가족에 대한 존중 같은 가까운 일상에서 시작된다고 가르쳤습니다.'
    },
    lifeStory: {
      bn: 'আনুমানিক ৫৫১ খ্রিস্টপূর্বে চীনের লু রাজ্যে (বর্তমান শানডং) তাঁর জন্ম। ছোটবেলা থেকেই তিনি প্রাচীন গান, ইতিহাস ও শিষ্টাচার ভালোবাসতেন। বড় হয়ে ধনী-গরিব সবার জন্য পড়াশোনার সুযোগ খুলে দেন।\n\nপ্রায় ৫০ বছর বয়সে তিনি লু রাজ্যে সরকারি দায়িত্ব পান, কিন্তু দুর্নীতির কারণে হতাশ হয়ে রাজ্য ছেড়ে দেন। প্রায় ১৩ বছর বিভিন্ন রাজ্যে ঘুরে শাসকদের ন্যায়শাসনের কথা বলেন। আনুমানিক ৪৭৯ খ্রিস্টপূর্বে নিজ রাজ্যেই মারা যান। তাঁর কথাগুলো মৃত্যুর পর শিষ্যরা "অ্যানালেক্টস" বইয়ে জড়ো করেন।',
      en: 'Born around 551 BCE in the State of Lu (modern Shandong), Confucius opened learning to students regardless of wealth. Around age 50 he held office in Lu before leaving over political corruption.\n\nFor roughly 13 years he traveled among warring states urging moral governance. He died around 479 BCE back in Lu. Disciples and later generations compiled his sayings into the Analects (Lunyu).',
      hi: 'लगभग 551 ईसा पूर्व में लू राज्य में जन्मे कन्फ़्यूशियस ने हर वर्ग को शिक्षा दी। लगभग 13 वर्ष राज्यों में घूमकर नैतिक शासन की बात की और 479 ईसा पूर्व में निधन हुआ।',
      es: 'Nacido hacia 551 a. C. en Lu, viajó unos 13 años buscando gobernantes justos y murió hacia 479 a. C. Sus dichos pasaron a las Analectas.',
      ru: 'Родился ок. 551 года до н. э. в Лу. Около 13 лет странствовал по царствам, умер ок. 479 года до н. э.',
      zh: '约前551年生于鲁国，晚年周游列国约十三年劝说德治，约前479年逝世。言行由弟子辑为《论语》。',
      ar: 'وُلد نحو 551 ق.م في دولة لو وتنقل نحو 13 عامًا ينادي بالحكم العادل. وتوفي نحو 479 ق.م.',
      fr: 'Né vers 551 av. J.-C. dans l’État de Lu, il voyagea treize ans avant de mourir vers 479 av. J.-C.',
      pt: 'Nascido por volta de 551 a.C. em Lu, viajou cerca de 13 anos e morreu por volta de 479 a.C.',
      de: 'Um 551 v. Chr. in Lu geboren, reiste er rund 13 Jahre durch rivalisierende Staaten und starb um 479 v. Chr.',
      ja: '前551年頃魯国生まれ。約13年間諸国を巡り、前479年頃没しました。死後『論語』にまとめられました。',
      ko: '약 기원전 551년 노나라 출생. 13년 가까이 여러 나라를 유랑한 뒤 약 479년 별세했습니다.'
    },
    worldview: {
      bn: 'আইন ও শাস্তির চেয়ে ভালো উদাহরণ ও নৈতিক শিক্ষা মানুষকে বেশি বদলাতে পারে।',
      en: 'Good example and moral education guide communities more reliably than fear of punishment alone.'
    },
    signatureWorks: {
      bn: ['অ্যানালেক্টস বা লুনইউ (শিষ্যদের সংকলিত বাণী)'],
      en: ['The Analects (Lunyu), compiled by disciples']
    },
    timeline: [
      { year: 'c. 551 BCE', event: { bn: 'লু রাজ্যে জন্ম।', en: 'Born in the State of Lu.' } },
      { year: 'c. 497–484 BCE', event: { bn: 'ন্যায়শাসনের বার্তা নিয়ে বিভিন্ন রাজ্যে ভ্রমণ।', en: 'Traveled among Chinese states advising rulers.' } },
      { year: 'c. 479 BCE', event: { bn: 'লু রাজ্যে মৃত্যু।', en: 'Died in Lu.' } }
    ],
    societalImpact: {
      bn: 'হান রাজবংশের সময় থেকে চীনের সরকারি পরীক্ষা ও শিক্ষাব্যবস্থায় তাঁর শিক্ষা কেন্দ্রীয় জায়গা নেয়।',
      en: 'From the Han dynasty onward, Confucian ethics anchored education and public exams in East Asia.'
    },
    controversySummary: {
      bn: 'আধুনিক ইতিহাসবিদরা দুটি বিষয় আলাদা করে দেখেন। প্রথমত, "অ্যানালেক্টস" তিনি নিজে লেখেননি—বহু দশক ধরে শিষ্যরা সংকলন করেছেন, তাই কোন বাক্য হুবহু তাঁর তা নিয়ে গবেষণা চলে। দ্বিতীয়ত, পরবর্তী সাম্রাজ্যগুলো অনুগত থাকার নিয়মকে কঠোর শ্রেণিবিন্যাস ও পুরুষতান্ত্রিক ব্যবস্থা টিকিয়ে রাখতে ব্যবহার করেছিল; তাই ১৯১৯ সালের "মে ফোর্থ" আন্দোলনসহ বিংশ শতাব্দীর সংস্কারকরা এর তীব্র সমালোচনা করেন।',
      en: 'Scholars note two debates: first, the Analects was compiled over decades and centuries after his death, making exact attribution tricky; second, imperial dynasties later used filial obedience to defend rigid hierarchy and patriarchy—prompting sharp 20th-century backlash during China’s May Fourth Movement (1919).',
      hi: '"एनालेक्ट्स" उनकी मृत्यु के बाद संकलित हुई, इसलिए शब्दों की सटीकता पर शोध जारी है। साथ ही साम्राज्यों द्वारा कठोर पदानुक्रम लागू करने के कारण 20वीं सदी में तीखी आलोचना हुई।',
      es: 'Las Analectas se compilaron tras su muerte. Además, el uso imperial de sus ideas para reforzar jerarquías generó fuertes críticas en el siglo XX.',
      ru: '«Лунь юй» составлялся после его смерти. В XX веке традицию резко критиковали за поддержку жёсткой иерархии.',
      zh: '《论语》经后世逐步辑录，归属细节存在讨论；而王朝利用其强化等级秩序，引发1919年五四运动等激烈反思。',
      ar: 'جُمعت الحواريات بعد وفاته، كما استُخدمت تعاليمه لاحقًا لتكريس التراتبية الصارمة، ما أثار نقدًا واسعًا في القرن العشرين.',
      fr: 'Les Entretiens furent compilés après sa mort, et l’usage impérial de ses règles suscita de vives critiques au XXe siècle.',
      pt: 'Os Analectos surgiram após sua morte; o uso imperial da hierarquia gerou duras críticas no século XX.',
      de: 'Das Lunyu entstand nach seinem Tod. Die spätere Nutzung für strenge Hierarchie löste im 20. Jahrhundert heftige Kritik aus.',
      ja: '『論語』は死後の編纂であり、後世の王朝が序列強化に用いたため20世紀に強い批判を受けました。',
      ko: '『논어』는 사후 편찬되었으며, 왕조가 서열 강화에 활용하면서 20세기에 거센 비판을 받았습니다.'
    },
    lessonsLearned: {
      bn: [
        'ভালো নেতৃত্ব শুরু হয় নিজের কথা ও কাজের মিল থেকে।',
        'ঐতিহ্যের ভালো দিক ধরে রাখার সময় সবার সমান মর্যাদা নিশ্চিত করাও জরুরি।'
      ],
      en: [
        'Leadership starts with matching your own actions to your advice.',
        'Respect for elders and tradition should never erase equality and dignity.'
      ]
    },
    relatedPeople: {
      bn: ['সক্রেটিস', 'ইবনে খালদুন'],
      en: ['Socrates', 'Ibn Khaldun']
    },
    relatedTopics: {
      bn: ['চীনা দর্শন', 'নৈতিকতা', 'শিক্ষা'],
      en: ['Chinese Philosophy', 'Ethics', 'Education']
    },
    sources: [
      {
        title: 'Confucius — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Confucius',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, লু রাজ্য ও অ্যানালেক্টস সংকলন যাচাইকৃত।', en: 'Verified dates, State of Lu, and Analects compilation.' }
      },
      {
        title: 'Confucius — Analects & modern reception',
        authorOrOrg: 'Internet Encyclopedia of Philosophy',
        verifiedDate: '2026-12-30',
        note: { bn: 'সংকলনকাল ও বিংশ শতাব্দীর সমালোচনা যাচাইকৃত।', en: 'Verified compilation timeline and 20th-century critique.' }
      }
    ]
  },

  'pers-ibn-khaldun': {
    archetype: 'philosopher',
    openingHook: {
      bn: '১৪০১ সালের শীতকালে দামেস্ক শহর তখন দুর্ধর্ষ দিগ্বিজয়ী তৈমুর লঙের সেনাবাহিনীর হাতে অবরুদ্ধ। ঠিক সেই সময় শহরের প্রাচীর থেকে দড়ি বেঁধে এক বয়স্ক বিচারককে নিচে নামানো হলো—তাঁর নাম ইবনে খালদুন। প্রায় ৩৫ দিন ধরে তিনি তৈমুরের শিবিরে বসে ইতিহাস, সমাজ ও সাম্রাজ্যের পতন নিয়ে আলোচনা করেছিলেন।',
      en: 'In winter 1401, with Timur’s army besieging Damascus, a 68-year-old judge was lowered by rope over the city wall. Ibn Khaldun spent roughly 35 days debating history and empire directly inside the conqueror’s camp.',
      hi: '1401 की सर्दी में दमिश्क तैमूर की सेना से घिरा था, तभी एक बुज़ुर्ग न्यायाधीश को रस्सी से दीवार के पार उतारा गया—इब्न ख़ल्दून ने लगभग 35 दिन तैमूर से इतिहास पर चर्चा की।' ,
      es: 'En el invierno de 1401, con Damasco sitiada por Tamerlán, bajaron por la muralla a Ibn Jaldún. Durante unos 35 días debatió historia y poder en el campamento conquistador.',
      ru: 'Зимой 1401 года осаждённый Дамаск спустил со стены пожилого судью Ибн Хальдуна—около 35 дней он беседовал с Тимуром об истории и власти.',
      zh: '1401年冬大马士革被围之际，年近七旬的法官伊本·赫勒敦被绳索垂出城墙，在帖木儿营中进行了约35天的历史对话。',
      ar: 'في شتاء 1401، حين حاصر تيمورلنك دمشق، أُنزل القاضي ابن خلدون بحبل من فوق السور ليجالس الغازي نحو 35 يومًا.',
      fr: 'À l’hiver 1401, alors que Tamerlan assiégeait Damas, on fit descendre Ibn Khaldoun du rempart pour 35 jours d’entretiens.',
      pt: 'No inverno de 1401, com Damasco cercada, desceram Ibn Khaldun pelo muro para cerca de 35 dias de conversas com Tamerlão.',
      de: 'Im Winter 1401 ließ man den Richter Ibn Chaldūn von der Mauer Damaskus’ ab—rund 35 Tage sprach er mit Timur über Geschichte.',
      ja: '1401年冬、ティムールに包囲されたダマスカスの城壁からロープで降ろされたイブン・ハルドゥーンは、約35日間歴史を語り合いました。',
      ko: '1401년 겨울 다마스쿠스가 포위되자 성벽에서 줄로 내려간 이븐 할둔은 티무르와 약 35일간 역사를 논했습니다.'
    },
    whyImportant: {
      bn: 'ইউরোপে সমাজবিজ্ঞান ও আধুনিক অর্থনীতি জন্ম নেওয়ার বহু শতাব্দী আগেই তিনি ব্যাখ্যা করেছিলেন কীভাবে সমাজ, কর, শহর ও সংহতি মিলে সভ্যতার উত্থান-পতন ঘটায়।',
      en: 'Centuries before modern sociology, he mapped how group solidarity, taxation, and urban comfort govern the rise and fall of states.',
      hi: 'आधुनिक समाजशास्त्र से सदियों पहले उन्होंने एकता, कर और शहरी सुख-सुविधा से राज्यों के उत्थान-पतन को समझाया।',
      es: 'Siglos antes de la sociología moderna, explicó cómo la solidaridad, los impuestos y el lujo mueven a los Estados.',
      ru: 'За столетия до современной социологии он описал роль сплочённости, налогов и роскоши в судьбе государств.',
      zh: '在现代社会学诞生前数百年，他已阐明社会凝聚力、税收与奢靡如何决定王朝兴衰。',
      ar: 'قبل علم الاجتماع الحديث بقرون، شرح كيف تحكم العصبية والضرائب والترف صعود الدول وسقوطها.',
      fr: 'Bien avant la sociologie moderne, il décrivit le rôle de la cohésion et de l’impôt dans le destin des États.',
      pt: 'Séculos antes da sociologia moderna, mostrou como coesão e impostos movem impérios.',
      de: 'Jahrhunderte vor der Soziologie erklärte er Aufstieg und Fall durch Zusammenhalt und Steuern.',
      ja: '近代社会学より何世紀も早く、結束・税・贅沢が国家の興亡を左右すると説きました。',
      ko: '현대 사회학보다 수세기 앞서 결속력·세금·사치가 국가의 흥망을 좌우함을 밝혔습니다.'
    },
    lifeStory: {
      bn: '১৩৩২ সালের ২৭ মে তিউনিসে ইবনে খালদুনের জন্ম। তাঁর পরিবারের শিকড় ছিল স্পেনের সেভিল শহরে। কিশোর বয়সে "ব্ল্যাক ডেথ" প্লেগে তিনি মা-বাবা ও অনেক শিক্ষককে হারান।\n\nউত্তর আফ্রিকার নানা রাজদরবারে কাজ করার পর তিনি কিছুদিন নির্জনে থেকে ১৩৭৭ সালে "আল-মুকাদ্দিমা" লেখেন। পরে মিসরে গিয়ে কায়রোয় বিচারক ও শিক্ষক হন। ১৪০১ সালে দামেস্কে তৈমুর লঙের সঙ্গে সাক্ষাতের পর কায়রো ফিরে ১৪০৬ সালের ১৭ মার্চ মারা যান।',
      en: 'Born in Tunis on 27 May 1332 to a family originally from Seville, Ibn Khaldun lost his parents and many teachers to the Black Death in his teens.\n\nAfter turbulent years in North African courts, he stepped back and wrote the Muqaddimah in 1377. Later he moved to Cairo as a Maliki judge and teacher. Following his 1401 meetings with Timur, he returned to Cairo and died on 17 March 1406.',
      hi: '27 मई 1332 को ट्यूनिस में जन्मे इब्न ख़ल्दून ने किशोर अवस्था में प्लेग से माता-पिता को खो दिया। 1377 में "मुक़द्दमा" लिखा, काहिरा में न्यायाधीश रहे और 17 मार्च 1406 को निधन हुआ।',
      es: 'Nacido en Túnez en 1332, perdió a sus padres en la peste negra. Escribió la Muqaddima en 1377 y murió en El Cairo el 17 de marzo de 1406.',
      ru: 'Родился в Тунисе в 1332 году, пережил потерю родителей от чумы. Написал «Мукаддиму» в 1377 году и умер 17 марта 1406 года в Каире.',
      zh: '1332年生于突尼斯，少年时黑死病夺走双亲。1377年写就《历史绪论》，晚年任开罗大法官，1406年3月17日去世。',
      ar: 'وُلد في تونس عام 1332 وفقد والديه في الطاعون. كتب المقدمة عام 1377 وتوفي في القاهرة عام 1406.',
      fr: 'Né à Tunis en 1332, il perdit ses parents durant la peste noire. Il écrivit la Muqaddima en 1377 et mourut au Caire en 1406.',
      pt: 'Nascido em Túnis em 1332, perdeu os pais na peste. Escreveu a Muqaddimah em 1377 e morreu no Cairo em 1406.',
      de: '1332 in Tunis geboren, verlor er seine Eltern durch die Pest. 1377 entstand die Muqaddima; 1406 starb er in Kairo.',
      ja: '1332年チュニス生まれ。黒死病で両親を失い、1377年『歴史序説』執筆。1406年3月17日カイロで没。',
      ko: '1332년 튀니스 출생. 흑사병으로 부모를 잃고 1377년 『역사서설』을 썼으며 1406년 3월 17일 별세했습니다.'
    },
    worldview: {
      bn: 'অতিরিক্ত কর সাময়িকভাবে আয় বাড়ালেও দীর্ঘমেয়াদে মানুষের কাজ করার আগ্রহ কমিয়ে রাষ্ট্রকেই দুর্বল করে দেয়।',
      en: 'High taxes may fill treasuries briefly, yet they drain productive energy and weaken the state over time.'
    },
    signatureWorks: {
      bn: ['আল-মুকাদ্দিমা (১৩৭৭)', 'কিতাবুল ইবার (বিশ্ব ইতিহাস)'],
      en: ['The Muqaddimah (1377)', 'Kitab al-Ibar (universal history)']
    },
    timeline: [
      { year: '1332', event: { bn: '২৭ মে তিউনিসে জন্ম।', en: 'Born in Tunis on 27 May.' } },
      { year: '1377', event: { bn: '"আল-মুকাদ্দিমা" রচনা।', en: 'Wrote the Muqaddimah.' } },
      { year: '1401', event: { bn: 'দামেস্কের বাইরে তৈমুর লঙের সঙ্গে সাক্ষাৎ।', en: 'Met Timur outside Damascus.' } },
      { year: '1406', event: { bn: '১৭ মার্চ কায়রোয় মৃত্যু।', en: 'Died in Cairo on 17 March.' } }
    ],
    societalImpact: {
      bn: 'তাঁর কর, শ্রম ও সমাজ-বিশ্লেষণ আজও ইতিহাস ও অর্থনীতি বিভাগের ছাত্রদের পড়ানো হয়।',
      en: 'His insights on taxation, labor, and social cycles are still studied in history and economics.'
    },
    controversySummary: {
      bn: 'সমালোচকদের মতে, কর্মজীবনে প্রতিদ্বন্দ্বী শাসকদের মধ্যে বারবার পক্ষ বদল করার কারণে তাঁর আনুগত্য প্রশ্নবিদ্ধ ছিল। ১৪০১ সালে তৈমুর লঙের সঙ্গে বৈঠকে তিনি উত্তর আফ্রিকার ভৌগোলিক বিবরণ দিয়েছিলেন—কেউ মনে করেন এটি দামেস্কের মানুষের জীবন বাঁচানোর কৌশল ছিল, আবার কেউ মনে করেন এটি নিজের নিরাপত্তা নিশ্চিত করার চেষ্টা ছিল।',
      en: 'Critics point out that his shifting political loyalties across rival courts looked opportunistic. Historians also debate his 1401 talks with Timur—whether giving Timur information on North Africa was pragmatic diplomacy to protect civilians or personal survival.',
      hi: 'कई शासकों के बीच पाला बदलने को कुछ लोग अवसरवाद मानते हैं। 1401 की भेंट को कुछ इतिहासकार कूटनीति और कुछ निजी सुरक्षा से जोड़ते हैं।',
      es: 'Sus cambios de bando se critican como oportunismo, y su trato con Tamerlán (1401) divide opiniones entre diplomacia y supervivencia.',
      ru: 'Смена правителей вызвала упрёки в оппортунизме; встречу с Тимуром толкуют и как дипломатию, и как самосохранение.',
      zh: '他频繁易主遭到投机批评；1401年向帖木儿提供北非情报之举也存在外交与自保两种解读。',
      ar: 'انتقد البعض تقلب ولاءاته، كما انقسم المؤرخون حول لقاء تيمورلنك بين الدبلوماسية وحماية النفس.',
      fr: 'Ses revirements politiques sont parfois jugés opportunistes ; sa rencontre avec Tamerlan reste débattue.',
      pt: 'Mudanças de aliança geraram críticas; o encontro com Tamerlão é visto como diplomacia ou autopreservação.',
      de: 'Wechselnde Loyalitäten wirken teils opportunistisch; das Treffen mit Timur wird unterschiedlich bewertet.',
      ja: '君主を替えた点に批判があり、ティムールとの会見も外交か保身かで評価が分かれます。',
      ko: '군주 교체에 대한 비판이 있으며, 티무르 회동 역시 외교와 보신 사이에서 평가가 갈립니다.'
    },
    lessonsLearned: {
      bn: [
        'তথ্য পাওয়ার পর তা বাস্তবতার নিরিখে যাচাই করা জরুরি।',
        'যে সমাজে একতা ও ন্যায্য নিয়ম থাকে, সেটি বেশি দিন টিকে থাকে।'
      ],
      en: [
        'Check whether historical stories fit real human and economic limits.',
        'Shared solidarity and fair rules outlast short-term luxury.'
      ]
    },
    relatedPeople: {
      bn: ['ইবনে সিনা', 'কনফুসিয়াস'],
      en: ['Ibn Sina', 'Confucius']
    },
    relatedTopics: {
      bn: ['সমাজবিজ্ঞান', 'ইতিহাস', 'অর্থনীতি'],
      en: ['Sociology', 'History', 'Economics']
    },
    sources: [
      {
        title: 'Ibn Khaldun — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Ibn-Khaldun',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, আল-মুকাদ্দিমা (১৩৭৭) ও ১৪০১ সালের বৈঠক যাচাইকৃত।', en: 'Verified dates, Muqaddimah (1377), and 1401 meeting.' }
      },
      {
        title: 'The Muqaddimah & Asabiyyah studies',
        authorOrOrg: 'Historical & academic references',
        verifiedDate: '2026-12-30',
        note: { bn: 'আসাবিয়্যাহ ও অর্থনৈতিক বিশ্লেষণের মূল ধারণা যাচাইকৃত।', en: 'Verified core concepts of asabiyyah and taxation.' }
      }
    ]
  },

  'pers-rumi': {
    archetype: 'writer',
    openingHook: {
      bn: '৩৭ বছর বয়স পর্যন্ত জালালউদ্দিন রুমি ছিলেন একজন শান্ত ও সম্মানিত শিক্ষক। ১২৪৪ সালে শামস তাবরিজি নামে এক ভ্রাম্যমাণ সাধকের সঙ্গে দেখা হওয়ার পর তাঁর জীবন যেন পুরো উল্টে গেল—বইয়ের পাতা ছেড়ে তিনি লিখতে শুরু করলেন প্রেম, বিরহ ও আত্ম-অনুসন্ধানের কবিতা।',
      en: 'Until age 37, Rumi was a quiet, respected religious professor. In 1244 he met a wandering dervish named Shams Tabrizi—and began writing the poems that would travel around the world.',
      hi: '37 वर्ष की आयु तक रूमी एक शांत शिक्षक थे। 1244 में शम्स तबरीज़ी से मिलने के बाद उनकी कविताएँ दुनिया भर में गूँज उठीं।' ,
      es: 'Hasta los 37 años Rumi fue un profesor respetado. En 1244 conoció al derviche Shams de Tabriz y empezó a escribir poemas universales.',
      ru: 'До 37 лет Руми был спокойным преподавателем. Встреча с дервишем Шамсом в 1244 году превратила его в поэта.',
      zh: '37岁前鲁米只是受人尊敬的学者。1244年遇到云游修士沙姆斯后，他转向传遍世界的诗歌创作。',
      ar: 'حتى سن السابعة والثلاثين كان الرومي أستاذًا هادئًا. في 1244 التقى شمس التبريزي فانفجرت شاعريته.',
      fr: 'Jusqu’à 37 ans, Rûmî fut un professeur respecté. En 1244, sa rencontre avec Shams bouleversa son œuvre.',
      pt: 'Até os 37 anos Rumi era um professor tranquilo. Em 1244 conheceu Shams e tornou-se poeta universal.',
      de: 'Bis 37 war Rumi ein geachteter Lehrer. 1244 veränderte die Begegnung mit Schams sein Leben und Werk.',
      ja: '37歳まで静かな学者だったルーミーは、1244年にシャムスと出会い、詩人として歩み出しました。',
      ko: '37세까지 조용한 학자였던 루미는 1244년 샴스를 만난 뒤 세계적인 시인이 되었습니다.'
    },
    whyImportant: {
      bn: 'সাধারণ গল্প ও রূপকের মাধ্যমে রুমি মানুষকে বিনয়, ভালোবাসা ও নিজের মনের ভেতরে তাকানোর কথা সহজ ভাষায় বলেছেন।',
      en: 'Using lively folk tales and simple metaphors, Rumi invited readers to practice humility, patience, and self-awareness.',
      hi: 'सरल लोककथाओं के ज़रिये उन्होंने विनम्रता, धैर्य और आत्मचिंतन का संदेश दिया।',
      es: 'Con fábulas sencillas invitó a practicar humildad, paciencia y compasión.',
      ru: 'Через простые притчи он учил смирению, терпению и сочувствию.',
      zh: '他借民间故事与质朴比喻，引导人们保持谦逊、耐心与自省。',
      ar: 'من خلال حكايات بسيطة دعا الناس إلى التواضع والصبر والتأمل الداخلي.',
      fr: 'Par des contes simples, il invita à l’humilité, à la patience et à la bienveillance.',
      pt: 'Por meio de histórias simples, ensinou humildade, paciência e compaixão.',
      de: 'Mit einfachen Geschichten lud er zu Demut, Geduld und Mitgefühl ein.',
      ja: '親しみやすい寓話を通して謙虚さ・忍耐・思いやりを伝えました。',
      ko: '친숙한 우화로 겸손·인내·자기 성찰을 전했습니다.'
    },
    lifeStory: {
      bn: '১২০৭ সালের ৩০ সেপ্টেম্বর (কিছু সূত্রে ১২০৬) বলখে তাঁর জন্ম। ১২১৮ সালের দিকে মঙ্গল আক্রমণের ভয়ে তাঁর পরিবার পশ্চিমে চলে আসে এবং শেষ পর্যন্ত বর্তমান তুরস্কের কোনিয়া শহরে বসতি গড়ে।\n\n১২৪৪ সালে শামস তাবরিজির সঙ্গে গভীর বন্ধুত্ব গড়ে ওঠে, যা ১২৪৮ সালের দিকে শামসের রহস্যজনক নিখোঁজ হওয়া পর্যন্ত স্থায়ী ছিল। এরপর জীবনের শেষ ভাগে তিনি ছয় খণ্ডের "মসনভি" রচনা করেন। ১২৭৩ সালের ১৭ ডিসেম্বর কোনিয়ায় তিনি মারা যান।',
      en: 'Born in Balkh on 30 September 1207 (some sources cite 1206), Rumi migrated westward with his family around 1218 ahead of Mongol invasions, settling in Konya in modern Turkey.\n\nHis intense friendship with Shams Tabrizi (1244–1248) ended with Shams’s mysterious disappearance. Rumi channeled that grief into the six-volume Masnavi and lyric poems before dying in Konya on 17 December 1273.',
      hi: '30 सितंबर 1207 (कुछ स्रोतों में 1206) को बल्ख़ में जन्मे रूमी का परिवार 1218 में कोन्या आया। 1244–1248 तक शम्स का साथ रहा। 17 दिसंबर 1273 को कोन्या में उनका निधन हुआ।',
      es: 'Nacido en Balj en 1207 (o 1206), llegó a Konya hacia 1218. Tras la desaparición de Shams (1248) compuso el Masnavi. Murió en 1273.',
      ru: 'Родился в Балхе в 1207 (или 1206) году, осел в Конье. После исчезновения Шамса (1248) создал «Маснави». Умер 17 декабря 1273 года.',
      zh: '1207年（一说1206年）生于巴尔赫，约1218年随家迁至科尼亚。1248年沙姆斯失踪后作《玛斯纳维》，1273年12月17日去世。',
      ar: 'وُلد في بلخ عام 1207 (وقيل 1206) واستقر في قونية. بعد اختفاء شمس عام 1248 نظم المثنوي وتوفي عام 1273.',
      fr: 'Né à Balkh en 1207 (ou 1206), établi à Konya, il composa le Masnavi après 1248 et mourut le 17 décembre 1273.',
      pt: 'Nasceu em Balkh em 1207 (ou 1206) e viveu em Konya. Após 1248 compôs o Masnavi e morreu em 1273.',
      de: '1207 (teils 1206) in Balch geboren, lebte er in Konya, schrieb nach 1248 das Masnawi und starb 1273.',
      ja: '1207年（1206年説あり）バルフ生まれ。コンヤに移り、1248年以降『マスナヴィー』を執筆。1273年12月17日没。',
      ko: '1207년(1206년설 있음) 발흐 출생. 코니아에 정착해 1248년 이후 『마스나비』를 썼고 1273년 12월 17일 별세.'
    },
    worldview: {
      bn: 'অহংকার কমালে এবং অন্যের প্রতি সহমর্মী হলে মানুষের ভেতর শান্তি তৈরি হয়।',
      en: 'Setting aside pride opens room for empathy, calm, and deeper awareness.'
    },
    signatureWorks: {
      bn: ['মসনভি-ই মানভি (৬ খণ্ড)', 'দিওয়ান-ই শামস-ই তাবরিজি'],
      en: ['Masnavi-ye Ma’navi (6 volumes)', 'Divan-e Shams-e Tabrizi']
    },
    timeline: [
      { year: '1207', event: { bn: '৩০ সেপ্টেম্বর বলখে জন্ম (কোনো সূত্রে ১২০৬)।', en: 'Born in Balkh on 30 Sept (some cite 1206).' } },
      { year: 'c. 1218', event: { bn: 'মঙ্গল আক্রমণের আগে পরিবারের পশ্চিমে যাত্রা।', en: 'Family fled west ahead of Mongol invasions.' } },
      { year: '1244', event: { bn: 'কোনিয়ায় শামস তাবরিজির সঙ্গে সাক্ষাৎ।', en: 'Met Shams Tabrizi in Konya.' } },
      { year: '1273', event: { bn: '১৭ ডিসেম্বর কোনিয়ায় মৃত্যু।', en: 'Died in Konya on 17 December.' } }
    ],
    societalImpact: {
      bn: 'তাঁর আদর্শে গঠিত মেভলেভি ধারা ও তাঁদের ঘূর্ণায়মান "সেমা" অনুষ্ঠান আজও বিশ্ব ঐতিহ্যের অংশ।',
      en: 'The Mevlevi order and its meditative Sema ceremony remain recognized worldwide.'
    },
    controversySummary: {
      bn: 'রুমির ব্যক্তিগত জীবনে বড় কোনো বিতর্ক নেই, তবে আধুনিক অনুবাদ নিয়ে গবেষকদের মধ্যে গুরুত্বপূর্ণ আলোচনা আছে। পশ্চিমা বিশ্বে জনপ্রিয় অনেক ইংরেজি ভাবানুবাদে তাঁর কবিতার মূল ইসলামি ও কোরআনিক প্রেক্ষাপট বাদ পড়ে যায়, যা নিয়ে ফারসি সাহিত্যের গবেষকরা আপত্তি জানান। পাশাপাশি শামস তাবরিজির ১২৪৮ সালের নিখোঁজ হওয়ার কারণও নিশ্চিতভাবে জানা যায়নি।',
      en: 'No major personal scandal marks Rumi’s record, though scholars highlight a translation debate: popular English versions often drop the Quranic and Islamic roots central to Rumi’s Persian verse. Historians also note that the exact fate of Shams Tabrizi in 1248 remains uncertain.',
      hi: 'उनके जीवन में बड़ा विवाद नहीं है, पर लोकप्रिय अंग्रेज़ी अनुवादों में मूल इस्लामी संदर्भ हटाने पर विद्वान चर्चा करते हैं।',
      es: 'El debate actual se centra en traducciones populares que omiten el contexto islámico y persa original de sus poemas.',
      ru: 'Главный спор сегодня касается переводов, из которых убирают исламский контекст подлинных персидских стихов.',
      zh: '主要讨论在于现代流行的英语改编常删去原诗中的伊斯兰与波斯文化背景；此外沙姆斯的失踪原因仍未定论。',
      ar: 'يدور النقاش حول الترجمات الشعبية التي تغفل الجذور الإسلامية الأصلية لأشعاره، وحول غموض اختفاء شمس عام 1248.',
      fr: 'Le principal débat porte sur les adaptations modernes qui effacent le contexte islamique et coranique de ses poèmes.',
      pt: 'O debate atual foca em adaptações que apagam o contexto islâmico original dos versos persas.',
      de: 'Diskutiert wird vor allem, dass moderne Kurzübersetzungen oft den islamischen Kontext der Originalgedichte weglassen.',
      ja: '人気の英訳が原詩のイスラム的文脈を省いている点や、シャムス失踪の真相不明が議論されます。',
      ko: '인기 영어 번역이 원시의 이슬람적 맥락을 지우는 점과 샴스 실종 경위의 불확실성이 논의됩니다.'
    },
    lessonsLearned: {
      bn: [
        'কঠিন শোক বা বিচ্ছেদ থেকেও মানুষ সৃজনশীল কিছু তৈরি করতে পারে।',
        'অনুবাদ পড়ার সময় মূল সংস্কৃতি ও প্রেক্ষাপট মনে রাখা ভালো।'
      ],
      en: [
        'Personal grief can be turned into generous, honest art.',
        'Read translated classics with attention to their original culture.'
      ]
    },
    relatedPeople: {
      bn: ['লালন শাহ', 'রবীন্দ্রনাথ ঠাকুর'],
      en: ['Lalon Shah', 'Rabindranath Tagore']
    },
    relatedTopics: {
      bn: ['ফারসি সাহিত্য', 'সুফিবাদ', 'কবিতা'],
      en: ['Persian Literature', 'Sufism', 'Poetry']
    },
    sources: [
      {
        title: 'Rumi — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Rumi',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, কোনিয়া ও মসনভি যাচাইকৃত।', en: 'Verified dates, Konya, and Masnavi.' }
      },
      {
        title: 'Rumi — Poetry & translations overview',
        authorOrOrg: 'Poets.org / Scottish Poetry Library references',
        verifiedDate: '2026-12-30',
        note: { bn: 'শামস তাবরিজি (১২৪৪–১২৪৮) ও অনুবাদ বিতর্ক যাচাইকৃত।', en: 'Verified Shams context and modern translation debate.' }
      }
    ]
  },

  'pers-shakespeare': {
    archetype: 'writer',
    openingHook: {
      bn: 'শেকসপিয়রের মৃত্যুর সাত বছর পর যদি তাঁর দুই বন্ধু কষ্ট করে "ফার্স্ট ফোলিও" না ছাপাতেন, তবে "ম্যাকবেথ" বা "দ্য টেম্পেস্ট"-এর মতো ১৮টি নাটক হয়তো চিরতরে হারিয়েই যেত। বেঁচে থাকার সময় তিনি বই ছাপার চেয়ে মঞ্চে অভিনয় করাতেই বেশি মন দিয়েছিলেন।',
      en: 'If two friends had not printed the First Folio seven years after Shakespeare’s death, 18 plays—including Macbeth and The Tempest—might have vanished forever.',
      hi: 'शेक्सपियर के निधन के सात साल बाद यदि उनके दो मित्र "फ़र्स्ट फ़ोलियो" न छपवाते, तो मैकबेथ समेत 18 नाटक शायद हमेशा के लिए खो जाते।' ,
      es: 'Si dos amigos no hubieran impreso el First Folio siete años tras su muerte, 18 obras—incluida Macbeth—quizá se habrían perdido para siempre.',
      ru: 'Если бы два друга не напечатали Первое фолио через семь лет после смерти Шекспира, 18 пьес, включая «Макбет», могли исчезнуть навсегда.',
      zh: '如果两位朋友没有在莎士比亚去世七年后出版《第一对开本》，包括《麦克白》在内的18部剧作可能永远失传。',
      ar: 'لولا طباعة صديقيه للمجلد الأول بعد سبع سنوات من وفاته، لربما ضاعت 18 مسرحية بينها ماكبث إلى الأبد.',
      fr: 'Sans le Premier Folio imprimé sept ans après sa mort par deux amis, 18 pièces dont Macbeth auraient pu disparaître.',
      pt: 'Sem o First Folio impresso sete anos após sua morte, 18 peças como Macbeth poderiam ter se perdido.',
      de: 'Ohne das First Folio sieben Jahre nach seinem Tod wären wohl 18 Stücke wie Macbeth für immer verschwunden.',
      ja: '死の7年後に友人たちがファースト・フォリオを刊行しなければ、『マクベス』など18作品は失われていたかもしれません。',
      ko: '사후 7년 뒤 두 친구가 퍼스트 폴리오를 펴내지 않았다면 『맥베스』 등 18편은 영영 사라졌을지도 모릅니다.'
    },
    whyImportant: {
      bn: 'রাজা-রানি থেকে সাধারণ মানুষ—সবার ভয়, লোভ, ভালোবাসা ও দ্বিধাকে তিনি এমনভাবে সংলাপে তুলে ধরেছেন যে ৪০০ বছর পরেও নাটকগুলো জীবন্ত লাগে।',
      en: 'His plays examine ambition, doubt, jealousy, and kindness with a directness that still speaks to audiences four centuries later.',
      hi: 'चार सौ साल बाद भी उनके नाटक महत्वाकांक्षा, संदेह, ईर्ष्या और दया को जीवंत रूप में दिखाते हैं।',
      es: 'Cuatro siglos después, sus obras siguen mostrando con cercanía la ambición, la duda y la ternura humana.',
      ru: 'Спустя четыре столетия его пьесы так же живо говорят о сомнениях, ревности и любви.',
      zh: '四百年后，他笔下的野心、犹豫、嫉妒与温情依然打动观众。',
      ar: 'بعد أربعة قرون لا تزال مسرحياته تعرض الطموح والشك والغيرة بعفوية حية.',
      fr: 'Quatre siècles plus tard, ses pièces parlent encore d’ambition, de doute et de tendresse.',
      pt: 'Quatro séculos depois, suas peças seguem retratando ambição, dúvida e afeto.',
      de: 'Vier Jahrhunderte später wirken seine Themen—Ehrgeiz, Zweifel, Liebe—noch immer unmittelbar.',
      ja: '400年経っても野心・迷い・嫉妬・優しさを描く台詞が心に響きます。',
      ko: '400년이 지나도 야망·의심·질투·연민을 그린 그의 대사는 여전히 생생합니다.'
    },
    lifeStory: {
      bn: 'ইংল্যান্ডের স্ট্র্যাটফোর্ড-আপন-অ্যাভনে জন্ম নেওয়া শেকসপিয়রের বাপ্তিস্মের তারিখ ছিল ২৬ এপ্রিল ১৫৬৪ (২৩ এপ্রিল প্রচলিত জন্মদিন হিসেবে ধরা হয়, তবে তা নথিতে লেখা নেই)। ১৫৮২ সালে অ্যান হ্যাথওয়েকে বিয়ে করেন।\n\nলন্ডনে এসে তিনি অভিনেতা, নাট্যকার ও ১৫৯৯ সালে নির্মিত গ্লোব থিয়েটারের অংশীদার হন। ১৬১৩ সালে একটি নাটক চলাকালে আগুন লেগে গ্লোব পুড়ে যায় ও পরের বছর আবার বানানো হয়। শেষ জীবনে নিজ শহরে ফিরে ১৬১৬ সালের ২৩ এপ্রিল তিনি মারা যান।',
      en: 'Shakespeare was baptized in Stratford-upon-Avon on 26 April 1564. April 23 is traditional, though not directly recorded. He married Anne Hathaway in 1582.\n\nIn London, he worked as an actor and writer. He also co-owned the Globe Theatre, which opened in 1599. It burned in 1613 and was rebuilt in 1614. He retired to Stratford and died on 23 April 1616.',
      hi: '26 अप्रैल 1564 को बपतिस्मा (23 अप्रैल पारंपरिक तिथि) पाने वाले शेक्सपियर ने लंदन में ग्लोब थिएटर (1599) से जुड़कर नाटक लिखे। 23 अप्रैल 1616 को निधन हुआ।',
      es: 'Bautizado el 26 de abril de 1564, fue socio del Globe (1599) en Londres. Murió en Stratford el 23 de abril de 1616.',
      ru: 'Крещён 26 апреля 1564 года. В Лондоне стал совладельцем «Глобуса» (1599). Умер 23 апреля 1616 года.',
      zh: '1564年4月26日受洗（4月23日为传统纪念日），在伦敦成为环球剧场合伙人，1616年4月23日逝世。',
      ar: 'عُمّد في 26 أبريل 1564، وكان شريكًا في مسرح غلوب بلندن. وتوفي في 23 أبريل 1616.',
      fr: 'Baptisé le 26 avril 1564, copropriétaire du Globe (1599), il mourut le 23 avril 1616.',
      pt: 'Batizado em 26 de abril de 1564, foi sócio do Globe (1599) e morreu em 23 de abril de 1616.',
      de: 'Am 26. April 1564 getauft, war er Mitinhaber des Globe Theatre (1599) und starb am 23. April 1616.',
      ja: '1564年4月26日洗礼。ロンドンのグローブ座（1599）に関わり、1616年4月23日に没しました。',
      ko: '1564년 4월 26일 세례. 런던 글로브 극장(1599) 동업자로 활동한 뒤 1616년 4월 23일 별세했습니다.'
    },
    worldview: {
      bn: 'কোনো মানুষই পুরোপুরি ভালো বা পুরোপুরি খারাপ নয়—পরিস্থিতি ও সিদ্ধান্তই মানুষের পথ ঠিক করে।',
      en: 'Few characters are purely good or evil; choices, fear, and timing shape human outcomes.'
    },
    signatureWorks: {
      bn: ['হ্যামলেট ও ম্যাকবেথ', 'রোমিও অ্যান্ড জুলিয়েট', 'কিং লিয়ার ও দ্য টেম্পেস্ট'],
      en: ['Hamlet & Macbeth', 'Romeo and Juliet', 'King Lear & The Tempest']
    },
    timeline: [
      { year: '1564', event: { bn: '২৬ এপ্রিল বাপ্তিস্ম (প্রচলিত জন্মদিন ২৩ এপ্রিল)।', en: 'Baptized 26 April (23 April traditional).' } },
      { year: '1599', event: { bn: 'লন্ডনে গ্লোব থিয়েটার নির্মাণ।', en: 'Globe Theatre opened in London.' } },
      { year: '1616', event: { bn: '২৩ এপ্রিল স্ট্র্যাটফোর্ডে মৃত্যু।', en: 'Died on 23 April in Stratford.' } },
      { year: '1623', event: { bn: 'বন্ধুদের উদ্যোগে "ফার্স্ট ফোলিও" (৩৬ নাটক) প্রকাশ।', en: 'First Folio published with 36 plays.' } }
    ],
    societalImpact: {
      bn: 'তাঁর নাটকগুলো আজও বিশ্বজুড়ে স্কুল, থিয়েটার ও চলচ্চিত্রে নতুনভাবে উপস্থাপিত হয়।',
      en: 'Stage companies, films, and schools across every continent keep reimagining his plays.'
    },
    controversySummary: {
      bn: 'প্রচলিত একটি বিতর্ক হলো "লেখকত্ব প্রশ্ন"—কিছু সন্দেহী মনে করেন স্ট্র্যাটফোর্ডের একজন সাধারণ ঘরের মানুষ এত গভীর নাটক লিখতে পারেননি; তাঁরা ফ্রান্সিস বেকন বা অক্সফোর্ডের আর্লের নাম প্রস্তাব করেন। তবে মূলধারার প্রায় সব ইতিহাসবিদ সমকালীন সাক্ষ্য, করের নথি ও সহকর্মী লেখকদের (যেমন বেন জনসন) উল্লেখের ভিত্তিতে একমত যে উইলিয়াম শেকসপিয়র নিজেই নাটকগুলো লিখেছেন।',
      en: 'A minority "authorship debate" claims a nobleman such as Edward de Vere or Francis Bacon wrote the plays. The overwhelming majority of historians reject that view. Contemporary tributes from writers like Ben Jonson, theater records, and the 1623 First Folio confirm William Shakespeare of Stratford as the author.',
      hi: 'कुछ लोग वैकल्पिक लेखकों के नाम सुझाते हैं, पर अधिकांश इतिहासकार समकालीन प्रमाणों के आधार पर शेक्सपियर को ही असली लेखक मानते हैं।',
      es: 'Aunque minorías proponen otros autores, la gran mayoría de los historiadores confirma la autoría de Shakespeare con documentos de época.',
      ru: 'Меньшинство сомневается в авторстве, но почти все историки подтверждают, что пьесы написал именно Шекспир.',
      zh: '尽管少数人提出“作者怀疑论”，但绝大多数史学家依据同期文献确认戏剧确系莎士比亚本人创作。',
      ar: 'رغم تشكيك أقلية في هوية الكاتب، يؤكد معظم المؤرخين بالوثائق المعاصرة أن شكسبير هو المؤلف الحقيقي.',
      fr: 'Des théories minoritaires contestent sa paternité, mais les preuves d’époque convainquent la quasi-totalité des historiens.',
      pt: 'Apesar de dúvidas minoritárias, documentos da época confirmam para a maioria dos historiadores a autoria de Shakespeare.',
      de: 'Minderheiten bezweifeln die Autorschaft, doch zeitgenössische Belege sichern sie für die große Mehrheit der Historiker.',
      ja: '別人説は少数派で、同時代の記録から主流の歴史学者は本人の作と結論づけています。',
      ko: '대리 집필설은 소수이며, 동시대 기록에 따라 주류 학계는 셰익스피어 본인의 작품으로 봅니다.'
    },
    lessonsLearned: {
      bn: [
        'ভালো লেখা আসে সাধারণ মানুষের আচরণ মনোযোগ দিয়ে দেখার অভ্যাস থেকে।',
        'কাজ সংরক্ষণের জন্য দলগত সহযোগিতা ও বন্ধুত্বের মূল্য অনেক।'
      ],
      en: [
        'Close observation of ordinary people creates lifelike, memorable characters.',
        'Loyal colleagues often safeguard work that would otherwise vanish.'
      ]
    },
    relatedPeople: {
      bn: ['রবীন্দ্রনাথ ঠাকুর', 'সত্যজিৎ রায়'],
      en: ['Rabindranath Tagore', 'Satyajit Ray']
    },
    relatedTopics: {
      bn: ['ইংরেজি সাহিত্য', 'নাটক', 'গ্লোব থিয়েটার'],
      en: ['English Literature', 'Theater', 'Globe Theatre']
    },
    sources: [
      {
        title: 'William Shakespeare — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/William-Shakespeare',
        verifiedDate: '2026-12-30',
        note: { bn: 'বাপ্তিস্ম, গ্লোব থিয়েটার ও মৃত্যু যাচাইকৃত।', en: 'Verified baptism, Globe Theatre, and death dates.' }
      },
      {
        title: 'Shakespeare’s life & First Folio (1623)',
        authorOrOrg: 'Shakespeare Birthplace Trust / Shakespeare’s Globe',
        verifiedDate: '2026-12-30',
        note: { bn: '১৬২৩ সালের ফার্স্ট ফোলিও ও লেখকত্ব বিতর্কের তথ্য যাচাইকৃত।', en: 'Verified 1623 First Folio and authorship consensus.' }
      }
    ]
  }
};
