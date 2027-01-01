/**
 * Official Personalities — Batch 8 (4 Abrahamic Prophets)
 * - Ibrahim (A.) / Abraham (ইব্রাহিম (আ.))
 * - Nuh (A.) / Noah (নূহ (আ.))
 * - Dawud (A.) / David (দাউদ (আ.))
 * - Sulaiman (A.) / Solomon (সুলাইমান (আ.))
 *
 * Follows PERSONALITY_STYLE_GUIDE.md:
 * - Full 12-language parity across both card and deep profile layers (including timeline)
 * - Simple, everyday language, short sentences, zero hype words
 * - Respectful separation between religious belief/scripture and historical/archaeological evidence
 * - At least 3 timeline milestones and 2 clickable verified https:// source URLs each
 */

import type { MultilingualPersonality } from './multilingualOfficialData';
import type { PersonalityDeepProfile } from '../types';

export const BATCH_8_IDS = [
  'pers-abraham',
  'pers-noah',
  'pers-david',
  'pers-solomon'
] as const;

const VDATE = '2026-12-31';

export const BATCH_8_MULTILINGUAL_PERSONALITIES: Record<string, MultilingualPersonality> = {
  'pers-abraham': {
    id: 'pers-abraham',
    title: {
      bn: 'ইব্রাহিম (আ.) / আব্রাহাম',
      en: 'Abraham (Ibrahim)',
      hi: 'इब्राहीम (अब्राहम)',
      es: 'Abraham (Ibrahim)',
      ru: 'Авраам (Ибрахим)',
      zh: '亚伯拉罕（易卜拉欣）',
      ar: 'إبراهيم عليه السلام',
      fr: 'Abraham (Ibrahim)',
      pt: 'Abraão (Ibrahim)',
      de: 'Abraham (Ibrahim)',
      ja: 'アブラハム（イブラーヒーム）',
      ko: '아브라함(이브라힘)'
    },
    subtitle: {
      bn: 'ইহুদি, খ্রিস্টান ও ইসলাম—তিন ধর্মেরই শ্রদ্ধেয় আদি নবী ও একেশ্বরবাদের প্রতীক',
      en: 'Revered patriarch across Judaism, Christianity, and Islam',
      hi: 'यहूदी, ईसाई और इस्लाम—तीनों धर्मों में सम्मानित पैगंबर',
      es: 'Patriarca venerado en el judaísmo, el cristianismo y el islam',
      ru: 'Почитаемый патриарх иудаизма, христианства и ислама',
      zh: '犹太教、基督教与伊斯兰教共同尊崇的先知与族长',
      ar: 'أب الأنبياء المبجل في اليهودية والمسيحية والإسلام',
      fr: 'Patriarche vénéré dans le judaïsme, le christianisme et l’islam',
      pt: 'Patriarca reverenciado no judaísmo, cristianismo e islã',
      de: 'Verehrter Erzvater im Judentum, Christentum und Islam',
      ja: 'ユダヤ教・キリスト教・イスラームで尊ばれる預言者',
      ko: '유대교·기독교·이슬람교에서 공경하는 족장 겸 예언자'
    },
    biodata: {
      lifespan: {
        bn: 'প্রচলিত ধর্মীয় কাল: খ্রি.পূ. দ্বিতীয় সহস্রাব্দের শুরু (প্রত্নতাত্ত্বিকভাবে নিশ্চিত নয়)',
        en: 'Traditional: early 2nd millennium BCE (unconfirmed archaeologically)',
        hi: 'पारंपरिक मत: दूसरी सहस्राब्दी ई.पू. की शुरुआत (पुरातत्व से असत्यापित)',
        es: 'Tradicional: inicios del II milenio a. C. (sin prueba arqueológica directa)',
        ru: 'Традиционно: начало II тыс. до н. э. (археологически не подтверждено)',
        zh: '传统说：公元前2千纪初（缺乏直接考古证实）',
        ar: 'تقليديًا: مطلع الألفية الثانية ق.م (غير مؤكد أثريًا)',
        fr: 'Tradition : début du IIe millénaire av. J.-C. (non confirmé)',
        pt: 'Tradicional: início do 2º milênio a.C. (não confirmado)',
        de: 'Traditionell: frühes 2. Jt. v. Chr. (archäologisch unbelegt)',
        ja: '伝承：前2千年紀初頭（考古学的には未確認）',
        ko: '전승: 기원전 2천년기 초(고고학적 미확인)'
      },
      nationality: {
        bn: 'ধর্মীয় বিবরণে: মেসোপটেমিয়ার উর ও কেনান অঞ্চল',
        en: 'Scriptural setting: Ur in Mesopotamia and Canaan',
        hi: 'धार्मिक विवरण: मेसोपोटामिया का उर व कनान',
        es: 'Marco bíblico/coránico: Ur (Mesopotamia) y Canaán',
        ru: 'По писаниям: Ур в Месопотамии и Ханаан',
        zh: '经典背景：美索不达米亚的吾珥与迦南',
        ar: 'وفق النصوص: أور في بلاد الرافدين وأرض كنعان',
        fr: 'Cadre des textes : Our (Mésopotamie) et Canaan',
        pt: 'Cenário textual: Ur (Mesopotâmia) e Canaã',
        de: 'Überlieferung: Ur in Mesopotamien und Kanaan',
        ja: '経典上の舞台：メソポタミアのウルとカナン',
        ko: '경전 배경: 메소포타미아의 우르와 가나안'
      },
      profession: {
        bn: 'নবী, আদিপিতা ও একেশ্বরবাদের প্রচারক',
        en: 'Prophet, patriarch, and teacher of monotheism',
        hi: 'पैगंबर और एकेश्वरवाद के प्रचारक',
        es: 'Profeta, patriarca y defensor del monoteísmo',
        ru: 'Пророк, патриарх и проповедник единобожия',
        zh: '先知、族长与一神信仰宣讲者',
        ar: 'نبي وداعية إلى التوحيد',
        fr: 'Prophète, patriarche et figure du monothéisme',
        pt: 'Profeta, patriarca e defensor do monoteísmo',
        de: 'Prophet, Erzvater und Verkünder des Eingottglaubens',
        ja: '預言者・族長・唯一神信仰の象徴',
        ko: '예언자·족장·유일신 신앙의 상징'
      },
      keyContribution: {
        bn: 'এক ঈশ্বরের উপাসনা, আতিথেয়তা ও আল্লাহর প্রতি অটল আনুগত্যের আদর্শ',
        en: 'Moral model of monotheism, hospitality, and steadfast faith',
        hi: 'एक ईश्वर की उपासना, अतिथि-सत्कार और अटूट विश्वास का आदर्श',
        es: 'Modelo de fe en un solo Dios, hospitalidad y obediencia',
        ru: 'Образец единобожия, гостеприимства и твёрдой веры',
        zh: '一神信仰、待客之道与坚定信心的道德典范',
        ar: 'قدوة في التوحيد والضيافة والثبات على الإيمان',
        fr: 'Modèle de monothéisme, d’hospitalité et de foi ferme',
        pt: 'Modelo de monoteísmo, hospitalidade e fé firme',
        de: 'Vorbild für Monotheismus, Gastfreundschaft und festes Vertrauen',
        ja: '唯一神信仰・歓待・揺るがぬ信仰の模範',
        ko: '유일신 신앙·환대·굳은 믿음의 모범'
      }
    },
    personalityTraits: {
      bn: 'ধর্মীয় বিবরণে তিনি ছিলেন অতিথিপরায়ণ, শান্তিপ্রিয়, সাহসী ও যুক্তিশীল—যিনি মূর্তিপূজার বদলে এক স্রষ্টার খোঁজ করেছিলেন।',
      en: 'Scriptures portray him as hospitable, calm, and courageous—leaving familiar surroundings to seek one God.',
      hi: 'धार्मिक ग्रंथ उन्हें अतिथिप्रेमी, शांत और साहसी बताते हैं जिन्होंने परिचित परिवेश छोड़कर एक ईश्वर को खोजा।',
      es: 'Las escrituras lo describen hospitalario, sereno y valiente al buscar a un solo Dios.',
      ru: 'Писания рисуют его гостеприимным, спокойным и смелым искателем единого Бога.',
      zh: '经典将他刻画为好客、沉静且勇敢的追寻者，坚持信仰唯一真神。',
      ar: 'تصوره النصوص مضيافًا وهادئًا وشجاعًا، هاجر في سبيل عبادة إله واحد.',
      fr: 'Les textes le décrivent hospitalier, posé et courageux dans sa quête du Dieu unique.',
      pt: 'Os textos o retratam hospitaleiro, sereno e corajoso na busca de um só Deus.',
      de: 'Die Schriften schildern ihn als gastfreundlich, besonnen und mutig im Glauben an den einen Gott.',
      ja: '経典では、歓待を重んじ穏やかで勇気ある唯一神信仰の人として描かれる。',
      ko: '경전은 그를 손님을 잘 대접하고 차분하며 용기 있는 유일신 신앙인으로 그린다.'
    },
    mainWork: {
      bn: 'ইহুদি-খ্রিস্টান বিবরণে তিনি কেনানে গিয়ে ঈশ্বরের সাথে অঙ্গীকারে আবদ্ধ হন। ইসলামি বর্ণনায় তিনি পুত্র ইসমাইল (আ.)-এর সঙ্গে মক্কায় কাবা ঘর পুনর্নির্মাণ করেন।',
      en: 'In Jewish and Christian scripture he settles in Canaan under God’s covenant. In Islamic tradition he and his son Ismail rebuild the Kaaba in Mecca.',
      hi: 'यहूदी-ईसाई परंपरा में वे कनान में बसे। इस्लामी परंपरा में उन्होंने पुत्र इस्माईल के साथ मक्का में काबा का पुनर्निर्माण किया।',
      es: 'En la tradición judía y cristiana se establece en Canaán. En el islam reconstruye la Kaaba en La Meca con Ismail.',
      ru: 'В иудаизме и христианстве он поселяется в Ханаане; в исламе вместе с Исмаилом восстанавливает Каабу в Мекке.',
      zh: '在犹太教与基督教传统中他定居迦南；在伊斯兰传统中他与伊斯梅尔在麦加重修克尔白。',
      ar: 'في التراث اليهودي والمسيحي استقر في كنعان. وفي التراث الإسلامي رفع مع ابنه إسماعيل قواعد الكعبة في مكة.',
      fr: 'Dans les traditions juive et chrétienne, il s’établit en Canaan ; en islam, il reconstruit la Kaaba avec Ismaël.',
      pt: 'Nas tradições judaica e cristã estabelece-se em Canaã; no islã reconstrói a Caaba com Ismael.',
      de: 'In jüdischer und christlicher Überlieferung zieht er nach Kanaan; im Islam baut er mit Ismail die Kaaba wieder auf.',
      ja: 'ユダヤ教・キリスト教ではカナンに定住し、イスラームではイスマイルとメッカのカアバを再建した。',
      ko: '유대교·기독교 전승에서는 가나안에 정착하며, 이슬람 전승에서는 이스마일과 메카의 카바를 재건한다.'
    },
    achievements: {
      bn: [
        'তিনটি প্রধান একেশ্বরবাদী ধর্মের ("ইব্রাহিমি ধর্মসমূহ") সাধারণ আধ্যাত্মিক পূর্বপুরুষ হিসেবে স্বীকৃতি।',
        'ইসলামি বর্ণনায় কাবা পুনর্নির্মাণ ও হজ-কুরবানির ঐতিহ্যের সূচনা।',
        'ইহুদি ও খ্রিস্টান বিবরণে ঈশ্বরের সঙ্গে চুক্তি ও বিশ্বাসের আদর্শ স্থাপন।'
      ],
      en: [
        'Recognized as the shared patriarch of the three Abrahamic faiths.',
        'Associated in Islamic tradition with rebuilding the Kaaba and the origins of Hajj rites.',
        'Central figure of covenant and trust in Jewish and Christian scriptures.'
      ],
      hi: [
        'तीनों इब्राहीमी धर्मों के साझा आध्यात्मिक पूर्वज के रूप में सम्मान।',
        'इस्लामी परंपरा में काबा पुनर्निर्माण और हज की परंपरा से जुड़ाव।',
        'यहूदी-ईसाई परंपरा में ईश्वर की वाचा और विश्वास का मुख्य उदाहरण।'
      ],
      es: [
        'Reconocido como ancestro común de las tres religiones abrahámicas.',
        'Asociado en el islam a la reconstrucción de la Kaaba y los ritos del Hach.',
        'Figura central del pacto y la confianza en la fe judía y cristiana.'
      ],
      ru: [
        'Признан общим патриархом трёх авраамических религий.',
        'В исламе связан с восстановлением Каабы и обрядами хаджа.',
        'Центральный образ завета и веры в иудаизме и христианстве.'
      ],
      zh: [
        '被三大亚伯拉罕宗教尊为共同的精神先祖。',
        '在伊斯兰传统中与重修克尔白及朝觐礼仪相连。',
        '在犹太教与基督教中是神人立约与信心的核心人物。'
      ],
      ar: [
        'يُعد الأب المشترك للديانات الإبراهيمية الثلاث.',
        'يرتبط في التراث الإسلامي برفع قواعد الكعبة وشعائر الحج.',
        'شخصية محورية لمفهوم العهد والثقة بالله في اليهودية والمسيحية.'
      ],
      fr: [
        'Reconnu comme ancêtre commun des trois religions abrahamiques.',
        'Associé en islam à la reconstruction de la Kaaba et au pèlerinage du Hadj.',
        'Figure centrale de l’alliance et de la foi juive et chrétienne.'
      ],
      pt: [
        'Reconhecido como ancestral comum das três religiões abraâmicas.',
        'Ligado no islã à reconstrução da Caaba e aos ritos do Haje.',
        'Figura central da aliança e da fé judaica e cristã.'
      ],
      de: [
        'Gilt als gemeinsamer Stammvater der drei abrahamitischen Religionen.',
        'Im Islam mit dem Wiederaufbau der Kaaba und dem Haddsch verbunden.',
        'Zentrale Figur des Bundes und des Vertrauens in Judentum und Christentum.'
      ],
      ja: [
        '3つのアブラハムの宗教に共通する信仰の祖として尊ばれる。',
        'イスラームではカアバ再建やハッジの儀礼と結びつけられる。',
        'ユダヤ教・キリスト教では神との契約と信仰の中心人物。'
      ],
      ko: [
        '세 아브라함계 종교의 공통 신앙 선조로 존경받는다.',
        '이슬람에서는 카바 재건 및 하즈 의례와 연결된다.',
        '유대교·기독교에서는 계약과 믿음의 중심 인물이다.'
      ]
    },
    challengesAndCriticisms: {
      bn: 'আধুনিক ইতিহাসবিদ ও প্রত্নতাত্ত্বিকদের মতে, ইব্রাহিম (আ.)-এর জীবনের কোনো সরাসরি সমকালীন শিলালিপি বা প্রত্নতাত্ত্বিক প্রমাণ পাওয়া যায়নি। পাশাপাশি কোরবানি বা ত্যাগের পরীক্ষায় পুত্র ইসহাক না ইসমাইল ছিলেন—তা নিয়ে ইহুদি-খ্রিস্টান ও ইসলামি বিবরণের মধ্যে পার্থক্য রয়েছে।',
      en: 'Modern archaeologists note there is no direct contemporary inscription proving Abraham’s existence. Religious traditions also differ on details—such as whether the son in the test of sacrifice was Isaac (Jewish/Christian view) or Ishmael/Ismail (mainstream Islamic view).',
      hi: 'पुरातत्वविदों के अनुसार उनके जीवन का कोई समकालीन शिलालेख नहीं मिला है। बलिदान की परीक्षा में पुत्र इसहाक थे या इस्माईल—इस पर धार्मिक परंपराओं में अंतर है।',
      es: 'La arqueología moderna señala que no hay inscripciones contemporáneas directas de su vida. Las tradiciones también difieren sobre si el hijo de la prueba fue Isaac o Ismael.',
      ru: 'Археологи отмечают отсутствие прямых надписей его эпохи. Традиции также расходятся в том, был ли сыном испытания Исаак или Исмаил.',
      zh: '现代考古学指出尚无同期铭文直接证实其生平；各教传统对献祭考验中的儿子是以撒还是伊斯梅尔也有不同记载。',
      ar: 'يشير علماء الآثار إلى عدم وجود نقوش معاصرة مباشرة توثق حياته. كما تختلف التقاليد الدينية في تحديد الذبيح بين إسحاق وإسماعيل.',
      fr: 'Les archéologues soulignent l’absence d’inscription contemporaine directe. Les traditions diffèrent aussi sur le fils de l’épreuve : Isaac ou Ismaël.',
      pt: 'A arqueologia não encontrou inscrições contemporâneas diretas. As tradições também divergem sobre se o filho da prova foi Isaque ou Ismael.',
      de: 'Archäologen verweisen auf das Fehlen zeitgenössischer Inschriften. Die Traditionen unterscheiden sich zudem darin, ob Isaak oder Ismael geprüft wurde.',
      ja: '現代の考古学では同時代の直接碑文は見つかっていない。また試練の息子がイサクかイスマイルかでも伝統が分かれる。',
      ko: '현대 고고학은 동시대 직접 비문이 없음을 지적한다. 희생 시험의 아들이 이삭인지 이스마일인지에 대해서도 전승이 다르다.'
    },
    legacy: {
      bn: 'বিশ্বের অর্ধেকের বেশি মানুষের ধর্মীয় বিশ্বাস ও নৈতিক ঐতিহ্যে ইব্রাহিম (আ.)-এর নাম গভীরভাবে জড়িত।',
      en: 'His legacy shapes the prayers, pilgrimages, and moral heritage of billions of believers worldwide.',
      hi: 'उनकी विरासत दुनिया भर में अरबों लोगों की प्रार्थना और नैतिक परंपराओं को आकार देती है।',
      es: 'Su legado moldea la oración y la herencia moral de miles de millones de creyentes.',
      ru: 'Его наследие влияет на молитвы и нравственные традиции миллиардов верующих.',
      zh: '他的精神遗产深刻影响着全球数十亿信徒的祈祷、朝圣与道德传统。',
      ar: 'يشكّل إرثه صلوات وشعائر وتقاليد أخلاقية لدى مليارات المؤمنين حول العالم.',
      fr: 'Son héritage façonne les prières et la morale de milliards de croyants.',
      pt: 'Seu legado molda orações e tradições morais de bilhões de fiéis.',
      de: 'Sein Erbe prägt Gebete und Moralvorstellungen von Milliarden Gläubigen.',
      ja: '彼の遺産は世界中の数十億人の祈りと倫理に生きている。',
      ko: '그의 유산은 전 세계 수십억 신자의 기도와 윤리 전통에 살아 있다.'
    }
  },

  'pers-noah': {
    id: 'pers-noah',
    title: {
      bn: 'নূহ (আ.) / নোয়া',
      en: 'Noah (Nuh)',
      hi: 'नूह (नोआ)',
      es: 'Noé (Nuh)',
      ru: 'Ной (Нух)',
      zh: '诺亚（努哈）',
      ar: 'نوح عليه السلام',
      fr: 'Noé (Nouh)',
      pt: 'Noé (Nuh)',
      de: 'Noach (Noah)',
      ja: 'ノア（ヌーフ）',
      ko: '노아(누흐)'
    },
    subtitle: {
      bn: 'মহাপ্লাবনের নৌকা ও ধৈর্যের প্রতীক—ধর্মীয় ও প্রাচীন ঐতিহ্যে শ্রদ্ধেয় নবী',
      en: 'Prophet of the Ark and perseverance in scripture and tradition',
      hi: 'महाप्रलय की नौका और धैर्य के प्रतीक पैगंबर',
      es: 'Profeta del Arca y de la perseverancia en las escrituras',
      ru: 'Пророк Ковчега и терпения в священных текстах',
      zh: '经典传统中象征方舟与坚忍的先知',
      ar: 'نبي السفينة والصبر في الكتب السماوية والتراث القديم',
      fr: 'Prophète de l’Arche et de la persévérance',
      pt: 'Profeta da Arca e da perseverança nas escrituras',
      de: 'Prophet der Arche und der Standhaftigkeit',
      ja: '方舟と忍耐の象徴として語られる預言者',
      ko: '방주와 인내의 상징으로 전해지는 예언자'
    },
    biodata: {
      lifespan: {
        bn: 'ধর্মীয় বিবরণে বহু শতাব্দী আয়ু (কোরআনে ৯৫০ বছর দাওয়াতের উল্লেখ; ঐতিহাসিক তারিখ নেই)',
        en: 'Scriptural tradition cites centuries (no verifiable historical date)',
        hi: 'धार्मिक ग्रंथों में सदियों की आयु का उल्लेख (ऐतिहासिक तिथि उपलब्ध नहीं)',
        es: 'La tradición cita siglos de vida (sin fecha histórica verificable)',
        ru: 'В писаниях упоминаются столетия жизни (исторической даты нет)',
        zh: '经典记载享寿数百年（无可供核实的历史纪年）',
        ar: 'تذكر النصوص قرونًا طويلة (دون تاريخ أثري قابل للتحقق)',
        fr: 'La tradition évoque plusieurs siècles (sans date historique)',
        pt: 'A tradição cita séculos de vida (sem data histórica)',
        de: 'Überlieferung nennt Jahrhunderte (kein historisches Datum)',
        ja: '経典では数世紀の生と記される（歴史的年代は不明）',
        ko: '경전은 수 세기 삶을 전함(역사적 연대 없음)'
      },
      nationality: {
        bn: 'প্রাচীন মেসোপটেমিয়া অঞ্চলের পটভূমি (সুনির্দিষ্ট স্থান নিশ্চিত নয়)',
        en: 'Traditional Near Eastern / Mesopotamian setting',
        hi: 'पारंपरिक प्राचीन मेसोपोटामिया क्षेत्र',
        es: 'Marco tradicional de la antigua Mesopotamia',
        ru: 'Традиционный фон Древней Месопотамии',
        zh: '传统古美索不达米亚背景',
        ar: 'سياق تقليدي في بلاد الرافدين القديمة',
        fr: 'Cadre traditionnel de la Mésopotamie antique',
        pt: 'Cenário tradicional da antiga Mesopotâmia',
        de: 'Traditionelle Verortung im alten Mesopotamien',
        ja: '伝承上の舞台：古代メソポタミア',
        ko: '전승 배경: 고대 메소포타미아'
      },
      profession: {
        bn: 'নবী ও নৌকা নির্মাতা',
        en: 'Prophet and builder of the Ark',
        hi: 'पैगंबर और नौका निर्माता',
        es: 'Profeta y constructor del Arca',
        ru: 'Пророк и строитель Ковчега',
        zh: '先知与方舟建造者',
        ar: 'نبي وباني السفينة',
        fr: 'Prophète et bâtisseur de l’Arche',
        pt: 'Profeta e construtor da Arca',
        de: 'Prophet und Erbauer der Arche',
        ja: '預言者・方舟の造り手',
        ko: '예언자·방주 제작자'
      },
      keyContribution: {
        bn: 'দীর্ঘ ধৈর্য, সতর্কবার্তা ও মহাপ্লাবন থেকে নতুন সূচনার নৈতিক প্রতীক',
        en: 'Enduring symbol of patience, warning, and renewal after disaster',
        hi: 'धैर्य, चेतावनी और विपत्ति के बाद नई शुरुआत का प्रतीक',
        es: 'Símbolo de paciencia, advertencia y renovación',
        ru: 'Символ терпения, предупреждения и обновления мира',
        zh: '象征坚忍、警示与灾难后的新生',
        ar: 'رمز للصبر والإنذار وبداية جديدة بعد الكارثة',
        fr: 'Symbole de patience, d’avertissement et de renouveau',
        pt: 'Símbolo de paciência, alerta e recomeço',
        de: 'Symbol für Geduld, Warnung und Neubeginn',
        ja: '忍耐・警告・災厄後の再生の象徴',
        ko: '인내·경고·재난 뒤 새 출발의 상징'
      }
    },
    personalityTraits: {
      bn: 'উপহাস ও অবহেলার মধ্যেও তিনি বছরের পর বছর ধৈর্য ধরে নিজের দায়িত্ব পালন করেছেন।',
      en: 'Portrayed as steadfast and patient, continuing his work despite ridicule and disbelief.',
      hi: 'उपहास और अविश्वास के बीच भी धैर्यपूर्वक अपना कर्तव्य निभाने वाले व्यक्तित्व के रूप में वर्णित।',
      es: 'Descrito como paciente y firme pese a las burlas.',
      ru: 'Описан как стойкий и терпеливый человек, не сдавшийся перед насмешками.',
      zh: '在嘲讽与怀疑中依然沉着坚持、完成使命。',
      ar: 'يُصوَّر صبورًا وثابتًا رغم السخرية والتكذيب.',
      fr: 'Décrit comme patient et persévérant malgré les moqueries.',
      pt: 'Retratado como paciente e firme apesar de zombarias.',
      de: 'Als geduldig und beharrlich trotz Spott beschrieben.',
      ja: '嘲笑や不信の中でも辛抱強く務めを果たした人物とされる。',
      ko: '조롱과 불신 속에서도 묵묵히 인내한 인물로 그려진다.'
    },
    mainWork: {
      bn: 'ধর্মীয় গ্রন্থ অনুযায়ী মানুষকে ন্যায় ও এক ঈশ্বরের পথে ডাকেন এবং আসন্ন প্লাবন থেকে বিশ্বাসী ও প্রাণীদের রক্ষার জন্য বিশাল নৌকা নির্মাণ করেন।',
      en: 'According to scripture, he warned people to turn toward justice and built an ark to save believers and animals from a great flood.',
      hi: 'धर्मग्रंथों के अनुसार उन्होंने लोगों को न्याय का संदेश दिया और महाप्रलय से बचाव हेतु बड़ी नौका बनाई।',
      es: 'Según los textos, advirtió a su pueblo y construyó el Arca para salvar a fieles y animales.',
      ru: 'По писаниям, он призывал к справедливости и построил ковчег для спасения людей и животных.',
      zh: '经典记载他劝导世人行义，并建造方舟拯救信众与生灵。',
      ar: 'وفق الكتب السماوية، دعا قومه للعدل وبنى السفينة لإنقاذ المؤمنين والأحياء من الطوفان.',
      fr: 'Selon les textes, il appela à la justice et bâtit l’Arche pour sauver les siens et les animaux.',
      pt: 'Segundo as escrituras, advertiu seu povo e construiu a Arca para salvar fiéis e animais.',
      de: 'Nach den Schriften mahnte er zur Gerechtigkeit und baute die Arche zur Rettung von Mensch und Tier.',
      ja: '経典では、人々を正道へ呼びかけ、洪水に備えて方舟を造ったと語られる。',
      ko: '경전에 따르면 사람들을 의로운 길로 부르고 대홍수에 대비해 방주를 지었다.'
    },
    achievements: {
      bn: [
        'ধৈর্য ও অবিচল আহ্বানের আদর্শ হিসেবে ধর্মীয় সাহিত্যে স্থান।',
        'ইহুদি, খ্রিস্টান ও ইসলাম—তিন ধর্মেই প্লাবন থেকে মানবজাতির পুনর্জন্মের প্রতীক।',
        'প্রাচীন মেসোপটেমিয়ার (গিলগামেশ) প্লাবন কাহিনির সঙ্গে তুলনামূলক গবেষণায় গুরুত্বপূর্ণ বিষয়।'
      ],
      en: [
        'Model of long-term patience in religious literature.',
        'Shared symbol of humanity’s renewal across Judaism, Christianity, and Islam.',
        'Key figure studied alongside ancient Mesopotamian flood epics such as Gilgamesh.'
      ],
      hi: [
        'धार्मिक साहित्य में लंबे धैर्य का प्रमुख उदाहरण।',
        'तीनों इब्राहीमी धर्मों में नई शुरुआत का साझा प्रतीक।',
        'गिलगमेश जैसे प्राचीन मेसोपोटामियाई प्रलय आख्यानों के तुलनात्मक अध्ययन का विषय।'
      ],
      es: [
        'Modelo de paciencia en la literatura religiosa.',
        'Símbolo compartido de renovación en tres grandes religiones.',
        'Tema comparado con relatos mesopotámicos como Gilgamesh.'
      ],
      ru: [
        'Образец долготерпения в религиозной традиции.',
        'Общий символ возрождения в трёх религиях.',
        'Изучается рядом с древними месопотамскими мифами о потопе (Гильгамеш).'
      ],
      zh: [
        '宗教文献中象征持久坚忍的代表。',
        '三大宗教共通的人类新生符号。',
        '常与《吉尔伽美什史诗》等两河洪水叙事对比研究。'
      ],
      ar: [
        'قدوة في الصبر الطويل في الأدبيات الدينية.',
        'رمز مشترك للتجدد بعد الطوفان في الديانات الثلاث.',
        'موضوع دراسة مقارنة مع أساطير الطوفان الرافدية القديمة.'
      ],
      fr: [
        'Modèle de patience dans les textes religieux.',
        'Symbole commun de renouveau humain.',
        'Étudié en parallèle avec les récits mésopotamiens comme Gilgamesh.'
      ],
      pt: [
        'Modelo de paciência na literatura religiosa.',
        'Símbolo comum de renovação nas três religiões.',
        'Estudado junto a relatos mesopotâmicos como Gilgamesh.'
      ],
      de: [
        'Vorbild für Ausdauer in religiösen Texten.',
        'Gemeinsames Symbol des Neubeginns in drei Religionen.',
        'Verglichen mit alten Flutgeschichten wie Gilgamesch.'
      ],
      ja: [
        '宗教文学における忍耐の模範。',
        '3つの宗教に共通する再生の象徴。',
        '『ギルガメシュ叙事詩』など古代洪水伝承との比較対象。'
      ],
      ko: [
        '종교 문헌에서 오랜 인내의 본보기.',
        '세 종교에 공통된 재생의 상징.',
        '길가메시 등 고대 메소포타미아 홍수 서사와 비교 연구됨.'
      ]
    },
    challengesAndCriticisms: {
      bn: 'আধুনিক ভূতত্ত্ববিদ ও প্রত্নতাত্ত্বিকদের মতে, সমগ্র পৃথিবীজুড়ে একসাথে মহাপ্লাবন ঘটার কোনো বৈজ্ঞানিক প্রমাণ নেই; বরং প্রাচীন মেসোপটেমিয়ায় স্থানীয় বড় বন্যার স্মৃতি থেকে এই কাহিনি ছড়িয়ে থাকতে পারে বলে অনেক গবেষক মনে করেন। কোরআন ও বাইবেলের বিবরণেও (যেমন প্লাবনের বিস্তার, পুত্রের ঘটনা) পার্থক্য আছে।',
      en: 'Modern geology finds no evidence of a single simultaneous global flood; scholars often link flood narratives to major regional floods in ancient Mesopotamia. Scriptural accounts also differ in detail—for example, the Quran describes one son refusing to board, whereas Genesis says Noah’s entire immediate family survived.',
      hi: 'आधुनिक भूविज्ञान को एक साथ पूरे विश्व में महाप्रलय का प्रमाण नहीं मिला है; कई विद्वान इसे क्षेत्रीय बड़ी बाढ़ से जोड़ते हैं। कुरान और बाइबिल के विवरणों में भी कुछ अंतर हैं।',
      es: 'La geología moderna no halla prueba de un diluvio global único; muchos estudiosos lo vinculan a grandes crecidas regionales. También hay diferencias entre Génesis y el Corán.',
      ru: 'Современная геология не подтверждает одновременный всемирный потоп; учёные связывают сюжет с крупными местными наводнениями. Детали в Библии и Коране также различаются.',
      zh: '现代地质学未发现全球同时大洪水的证据；学者多将其与古代两河流域特大洪水联系。圣经与古兰经在细节上亦有所不同。',
      ar: 'لا يجد علم الجيولوجيا دليلًا على طوفان عالمي شامل واحد، ويربط كثير من الباحثين الرواية بفيضانات إقليمية كبرى. كما تختلف بعض التفاصيل بين التوراة والقرآن.',
      fr: 'La géologie moderne ne trouve pas de preuve d’un déluge mondial simultané. Les récits biblique et coranique diffèrent aussi sur certains détails (comme le sort d’un fils).',
      pt: 'A geologia moderna não confirma um dilúvio global único; estudiosos citam grandes cheias regionais. Há também diferenças entre Gênesis e o Alcorão.',
      de: 'Die Geologie findet keinen Beleg für eine weltweite gleichzeitige Flut. Auch zwischen Bibel und Koran gibt es Abweichungen im Detail.',
      ja: '現代地質学では同時期の世界的大洪水の証拠はない。また聖書とクルアーンで細部（息子の一人など）が異なる。',
      ko: '현대 지질학은 전 지구적 동시 대홍수의 증거를 찾지 못한다. 성경과 쿠란 사이에도 세부 내용에 차이가 있다.'
    },
    legacy: {
      bn: 'নৌকা, রংধনু ও নতুন সূচনার গল্প হিসেবে নূহ (আ.)-এর আখ্যান সাহিত্য, শিল্প ও ধর্মীয় চিন্তায় চিরস্থায়ী ছাপ রেখেছে।',
      en: 'Through the story of the Ark and renewal, Noah’s account remains a lasting motif in religion, literature, and art.',
      hi: 'नौका और नई शुरुआत की कहानी के रूप में यह आख्यान साहित्य, कला और धर्म में जीवित है।',
      es: 'La historia del Arca sigue viva en la religión, el arte y la literatura.',
      ru: 'Образ Ковчега и обновления остался в религии, искусстве и литературе.',
      zh: '方舟与新生的故事成为宗教、文学与艺术中持久的母题。',
      ar: 'ظلت قصة السفينة والتجدد رمزًا راسخًا في الدين والأدب والفن.',
      fr: 'Le récit de l’Arche demeure un motif majeur en religion, littérature et art.',
      pt: 'A história da Arca segue viva na religião, arte e literatura.',
      de: 'Das Motiv von Arche und Neubeginn prägt Religion, Kunst und Literatur.',
      ja: '方舟と再生の物語は宗教・文学・芸術に長く残っている。',
      ko: '방주와 새 출발 이야기는 종교와 문학, 예술에 깊이 남아 있다.'
    }
  },

  'pers-david': {
    id: 'pers-david',
    title: {
      bn: 'দাউদ (আ.) / ডেভিড',
      en: 'David (Dawud)',
      hi: 'दाऊद (डेविड)',
      es: 'David (Dawud)',
      ru: 'Давид (Дауд)',
      zh: '大卫（达乌德）',
      ar: 'داود عليه السلام',
      fr: 'David (Daoud)',
      pt: 'Davi (Dawud)',
      de: 'David (Dawud)',
      ja: 'ダビデ（ダーウード）',
      ko: '다윗(다우드)'
    },
    subtitle: {
      bn: 'রাজা, কবি ও নবী—জেরুজালেম ও যাবুর/গীতসংহিতার ঐতিহ্যে স্মরণীয়',
      en: 'King, poet, and prophet remembered for Jerusalem and sacred psalms',
      hi: 'राजा, कवि और पैगंबर—यरुशलम और भजन परंपरा में सम्मानित',
      es: 'Rey, poeta y profeta ligado a Jerusalén y a los Salmos',
      ru: 'Царь, поэт и пророк, связанный с Иерусалимом и Псалмами',
      zh: '与耶路撒冷和圣咏传统相连的君王、诗人与先知',
      ar: 'ملك وشاعر ونبي ارتبط بالقدس والزبور/المزامير',
      fr: 'Roi, poète et prophète associé à Jérusalem et aux Psaumes',
      pt: 'Rei, poeta e profeta ligado a Jerusalém e aos Salmos',
      de: 'König, Dichter und Prophet, verbunden mit Jerusalem und den Psalmen',
      ja: 'エルサレムと詩篇（ザブール）の伝統に名を残す王・預言者',
      ko: '예루살렘과 시편(자부르) 전통에 기려지는 왕·시인·예언자'
    },
    biodata: {
      lifespan: {
        bn: 'আনুমানিক খ্রি.পূ. ১০০০ অব্দ (রাজত্বের সন নিয়ে ইতিহাসবিদদের মতভেদ আছে)',
        en: 'Flourished c. 1000 BCE (exact dates debated)',
        hi: 'लगभग 1000 ई.पू. (सटीक तिथियों पर मतभेद)',
        es: 'c. 1000 a. C. (fechas exactas debatidas)',
        ru: 'Ок. 1000 г. до н. э. (точные даты спорны)',
        zh: '约公元前1000年前后（确切年代有争议）',
        ar: 'نحو 1000 ق.م (التواريخ الدقيقة محل نقاش)',
        fr: 'v. 1000 av. J.-C. (dates débattues)',
        pt: 'c. 1000 a.C. (datas exatas debatidas)',
        de: 'um 1000 v. Chr. (genaue Daten umstritten)',
        ja: '前1000年頃（正確な年代には諸説）',
        ko: '기원전 1000년경(정확한 연대 논란 있음)'
      },
      nationality: {
        bn: 'প্রাচীন ইসরায়েল ও যিহূদা রাজ্য',
        en: 'Ancient Israel and Judah',
        hi: 'प्राचीन इज़राइल और यहूदा',
        es: 'Antiguo Israel y Judá',
        ru: 'Древний Израиль и Иудея',
        zh: '古以色列与犹大',
        ar: 'إسرائيل ويهوذا القديمتان',
        fr: 'Ancien Israël et Juda',
        pt: 'Antigo Israel e Judá',
        de: 'Altes Israel und Juda',
        ja: '古代イスラエル・ユダ',
        ko: '고대 이스라엘·유다'
      },
      profession: {
        bn: 'রাখাল, যোদ্ধা, শাসক, কবি ও (ইসলামে) নবী',
        en: 'King, poet, military leader, and (in Islam) prophet',
        hi: 'राजा, कवि, सेनानायक और (इस्लाम में) पैगंबर',
        es: 'Rey, poeta, líder militar y (en el islam) profeta',
        ru: 'Царь, поэт, полководец и (в исламе) пророк',
        zh: '君王、诗人、统帅及（伊斯兰教中的）先知',
        ar: 'ملك وشاعر وقائد ونبي (في الإسلام)',
        fr: 'Roi, poète, chef militaire et (en islam) prophète',
        pt: 'Rei, poeta, líder militar e (no islã) profeta',
        de: 'König, Dichter, Heerführer und (im Islam) Prophet',
        ja: '王・詩人・指導者・（イスラームでは）預言者',
        ko: '왕·시인·군사 지도자·(이슬람에서) 예언자'
      },
      keyContribution: {
        bn: 'রাজত্বের ঐক্য ও জেরুজালেমকে কেন্দ্র হিসেবে গড়ে তোলা; যাবুর/গীতসংহিতা ঐতিহ্য',
        en: 'Centering Jerusalem and the lasting tradition of the Psalms (Zabur)',
        hi: 'यरुशलम को केंद्र बनाना और ज़बूर/भजनों की परंपरा',
        es: 'Establecer Jerusalén y la tradición de los Salmos (Zabur)',
        ru: 'Возвышение Иерусалима и традиция Псалмов (Забур)',
        zh: '确立耶路撒冷中心地位与《诗篇》（扎布尔）传统',
        ar: 'جعل القدس مركزًا وتقليد الزبور والمزامير',
        fr: 'Faire de Jérusalem le centre et la tradition des Psaumes',
        pt: 'Estabelecer Jerusalém e a tradição dos Salmos (Zabur)',
        de: 'Jerusalem als Zentrum und die Tradition der Psalmen',
        ja: 'エルサレムの中心化と詩篇（ザブール）の伝統',
        ko: '예루살렘 중심화와 시편(자부르) 전통'
      }
    },
    personalityTraits: {
      bn: 'সাহস, কবিত্ব ও ন্যায়বিচারের আকাঙ্ক্ষা তাঁর চরিত্রের মূল দিক; ধর্মীয় বিবরণে তিনি নিজের ভুল স্বীকারেও পিছপা হতেন না।',
      en: 'Remembered for courage, musical verse, and willingness to repent when corrected.',
      hi: 'साहस, काव्य-प्रतिभा और अपनी गलती स्वीकारने की विनम्रता के लिए याद किए जाते हैं।',
      es: 'Recordado por su valentía, poesía musical y disposición a corregirse.',
      ru: 'Запомнился смелостью, поэтичностью и готовностью признать ошибку.',
      zh: '以勇气、诗情及知错悔改的形象被铭记。',
      ar: 'يُذكر بشجاعته وشعره واستعداده للتوبة عند التنبيه.',
      fr: 'Connu pour son courage, sa poésie et sa capacité à reconnaître ses torts.',
      pt: 'Lembrado por coragem, poesia e disposição a se corrigir.',
      de: 'Für Mut, Dichtung und die Bereitschaft zur Umkehr erinnert.',
      ja: '勇気・詩心・過ちを認めて悔い改める姿で知られる。',
      ko: '용기와 시적 감성, 잘못을 뉘우치는 태도로 기억된다.'
    },
    mainWork: {
      bn: 'বিবরণ অনুযায়ী তিনি ইসরায়েল ও যিহূদার রাজত্ব একত্র করেন, জেরুজালেমকে রাজধানী বানান এবং ঈশ্বর-স্তুতির গীতি (যাবুর/গীতসংহিতা) রচনার সঙ্গে যুক্ত হন।',
      en: 'Tradition credits him with uniting Israel and Judah, making Jerusalem his capital, and inspiring the Psalms (Zabur).',
      hi: 'परंपरा के अनुसार उन्होंने इज़राइल व यहूदा को जोड़ा, यरुशलम को राजधानी बनाया और भजन (ज़बूर) परंपरा से जुड़े।',
      es: 'La tradición le atribuye unir Israel y Judá, fijar capital en Jerusalén y los Salmos.',
      ru: 'Традиция связывает с ним объединение Израиля и Иудеи, столицу в Иерусалиме и Псалмы.',
      zh: '传统认为他统一以色列与犹大、定都耶路撒冷，并与《诗篇》（扎布尔）相连。',
      ar: 'تنسب إليه التقاليد توحيد إسرائيل ويهوذا واتخاذ القدس عاصمة وكتاب الزبور.',
      fr: 'La tradition lui attribue l’union d’Israël et Juda, Jérusalem pour capitale et les Psaumes.',
      pt: 'A tradição atribui-lhe a união de Israel e Judá, Jerusalém como capital e os Salmos.',
      de: 'Die Überlieferung schreibt ihm die Einigung, Jerusalem als Hauptstadt und die Psalmen zu.',
      ja: '伝承ではイスラエルとユダを統一しエルサレムを都とし、詩篇と結びつけられる。',
      ko: '전승은 그를 이스라엘과 유다의 통합, 예루살렘 수도화, 시편과 연결한다.'
    },
    achievements: {
      bn: [
        'জেরুজালেমকে রাজনৈতিক ও ধর্মীয় কেন্দ্রে রূপান্তর।',
        'যাবুর/গীতসংহিতা—মানব ইতিহাসের অন্যতম প্রভাবশালী প্রার্থনা-কাব্যের সঙ্গে নাম যুক্ত।',
        'ইসলামে নবী ও ন্যায়পরায়ণ শাসক এবং ইহুদি-খ্রিস্টান ঐতিহ্যে গুরুত্বপূর্ণ রাজবংশের সূচনাকারী হিসেবে স্বীকৃত।'
      ],
      en: [
        'Established Jerusalem as a major political and religious center.',
        'Linked with the Psalms (Zabur), widely read sacred poetry.',
        'Honored as a prophet-king in Islam and dynasty founder in Jewish and Christian tradition.'
      ],
      hi: [
        'यरुशलम को राजनीतिक और धार्मिक केंद्र बनाया।',
        'प्रभावशाली प्रार्थना-काव्य ज़बूर/गीतसंग्रह से जुड़ा नाम।',
        'इस्लाम में नबी-राजा और यहूदी-ईसाई परंपरा में राजवंश के संस्थापक के रूप में सम्मान।'
      ],
      es: [
        'Consolidó Jerusalén como centro político y religioso.',
        'Asociado a los Salmos (Zabur).',
        'Honrado como rey y profeta en el islam y fundador dinástico en la tradición bíblica.'
      ],
      ru: [
        'Сделал Иерусалим крупным центром.',
        'Связал своё имя с Псалтирью (Забуром).',
        'Почитается как царь и пророк в исламе и основатель династии в Библии.'
      ],
      zh: [
        '将耶路撒冷确立为政治与宗教中心。',
        '与广为传诵的《诗篇》（扎布尔）相连。',
        '在伊斯兰教中被尊为先知兼君王，在圣经传统中开创王朝。'
      ],
      ar: [
        'ترسيخ القدس مركزًا سياسيًا ودينيًا.',
        'ارتباطه بالزبور والمزامير الشهيرة.',
        'مبجل كنبي وملك في الإسلام ومؤسس سلالة في التراث الكتابي.'
      ],
      fr: [
        'Fit de Jérusalem un grand centre politique et religieux.',
        'Lié aux Psaumes (Zabur).',
        'Honoré comme roi-prophète en islam et fondateur dynastique dans la Bible.'
      ],
      pt: [
        'Firmou Jerusalém como centro político e religioso.',
        'Ligado aos Salmos (Zabur).',
        'Honrado como rei e profeta no islã e fundador de dinastia na Bíblia.'
      ],
      de: [
        'Machte Jerusalem zum politischen und religiösen Zentrum.',
        'Mit den Psalmen (Zabur) verbunden.',
        'Im Islam als Prophet-König, in der Bibel als Dynastiegründer geehrt.'
      ],
      ja: [
        'エルサレムを政治・宗教の中心とした。',
        '広く読まれる詩篇（ザブール）と結びつけられる。',
        'イスラームでは預言者・王、聖書伝統では王朝の祖とされる。'
      ],
      ko: [
        '예루살렘을 정치·종교의 중심으로 세웠다.',
        '널리 읽히는 시편(자부르)과 연결된다.',
        '이슬람에서는 예언자 겸 왕, 성경 전통에서는 왕조의 시조로 기린다.'
      ]
    },
    challengesAndCriticisms: {
      bn: 'ঐতিহাসিক ও প্রত্নতাত্ত্বিক বিতর্ক আছে: খ্রি.পূ. ৯ম শতকের "তেল দান" শিলালিপিতে "হাউস অব ডেভিড"-এর উল্লেখ থাকলেও, তাঁর রাজ্য কতটা বড় ছিল তা নিয়ে গবেষকদের মতভেদ রয়েছে। বাইবেলের বিবরণে তাঁর ব্যক্তিগত অন্যায়ের (বাথশেবা ও ইউরিয়া) কথা এসেছে, কিন্তু ইসলামি ঐতিহ্যে নবীদের নিষ্পাপতার বিশ্বাসের কারণে এই ঘটনাটি ভিন্নভাবে ব্যাখ্যা করা হয়।',
      en: 'While the 9th-century BCE Tel Dan stele mentions the “House of David,” archaeologists debate how large David’s actual kingdom was. Scripture also differs: the Hebrew Bible criticizes David’s misconduct regarding Bathsheba and Uriah, whereas mainstream Islamic theology rejects imputing major sin to a prophet.',
      hi: 'तेल दान शिलालेख में "हाउस ऑफ़ डेविड" का उल्लेख है, पर राज्य के आकार पर विद्वानों में मतभेद है। बाइबिल में व्यक्तिगत गलतियों का वर्णन है, जबकि इस्लामी मान्यता पैगंबरों पर बड़े पाप का आरोप स्वीकार नहीं करती।',
      es: 'La estela de Tel Dan cita la «Casa de David», pero los arqueólogos debaten el tamaño real de su reino. Además, la Biblia critica sus fallos personales, mientras el islam clásico evita atribuir pecados graves a los profetas.',
      ru: 'Стела Тель-Дан упоминает «Дом Давида», но размеры его царства вызывают споры. Библия критикует его личные проступки, тогда как исламская традиция иначе трактует безгрешность пророков.',
      zh: '特丹石碑提及“大卫家”，但考古学界仍争论其王国实际规模。希伯来圣经批评其个人过失，而主流伊斯兰神学不认同将大罪归于先知。',
      ar: 'تذكر مسلة تل دان «بيت داود»، لكن حجم مملكته الفعلي محل نقاش أثري. كما يختلف النص التوراتي (الذي يروي أخطاء شخصية) عن العقيدة الإسلامية التي تنزّه الأنبياء عن الكبائر.',
      fr: 'La stèle de Tel Dan cite la « Maison de David », mais la taille du royaume fait débat. La Bible évoque ses fautes personnelles, alors que l’islam classique rejette les grands péchés chez les prophètes.',
      pt: 'A estela de Tel Dan cita a «Casa de Davi», mas o tamanho real do reino é debatido. A Bíblia aponta falhas pessoais, enquanto o islã clássico preserva a retidão dos profetas.',
      de: 'Die Tel-Dan-Stele nennt das „Haus Davids“, doch die Größe seines Reichs ist umstritten. Die Bibel schildert persönliche Fehler, während der Islam Propheten keine schweren Sünden zuschreibt.',
      ja: 'テル・ダン碑文には「ダビデの家」が見えるが、王国の規模には諸説ある。また聖書は個人的過ちを記すが、イスラームは預言者の大罪を認めない。',
      ko: '텔 단 비석에 ‘다윗의 집’이 나오지만 왕국의 실제 규모에는 논란이 있다. 성경은 개인적 잘못을 기록하지만 주류 이슬람 신학은 예언자의 중죄를 인정하지 않는다.'
    },
    legacy: {
      bn: 'শাসক হিসেবে ন্যায়বিচারের আকাঙ্ক্ষা ও গীতসংহিতার প্রার্থনা-সাহিত্য আজও বিশ্বজুড়ে পাঠক ও বিশ্বাসীদের স্পর্শ করে।',
      en: 'His legacy endures in music, poetry, and debates about accountable leadership.',
      hi: 'न्याय और भजन-साहित्य की उनकी विरासत आज भी लोगों को जोड़ती है।',
      es: 'Su legado perdura en la música, la poesía y la reflexión sobre el liderazgo.',
      ru: 'Его наследие живёт в поэзии, музыке и размышлениях о власти.',
      zh: '他的遗产在诗歌、音乐及对负责任领导力的讨论中延续。',
      ar: 'يبقى إرثه حيًا في الشعر والموسيقى وفكرة الحكم العادل.',
      fr: 'Son héritage vit dans la poésie, la musique et la réflexion sur le pouvoir.',
      pt: 'Seu legado vive na poesia, música e reflexão sobre liderança.',
      de: 'Sein Erbe lebt in Dichtung, Musik und Fragen gerechter Führung weiter.',
      ja: '彼の遺産は詩と音楽、そして責任ある統治の問いに生きている。',
      ko: '그의 유산은 시와 음악, 책임 있는 통치에 관한 물음 속에 남아 있다.'
    }
  },

  'pers-solomon': {
    id: 'pers-solomon',
    title: {
      bn: 'সুলাইমান (আ.) / সলোমন',
      en: 'Solomon (Sulaiman)',
      hi: 'सुलैमान (सोलोमन)',
      es: 'Salomón (Sulaimán)',
      ru: 'Соломон (Сулейман)',
      zh: '所罗门（苏莱曼）',
      ar: 'سليمان عليه السلام',
      fr: 'Salomon (Souleiman)',
      pt: 'Salomão (Sulaiman)',
      de: 'Salomon (Sulaiman)',
      ja: 'ソロモン（スライマーン）',
      ko: '솔로몬(술라이만)'
    },
    subtitle: {
      bn: 'প্রজ্ঞা, ন্যায়বিচার ও জেরুজালেমের প্রথম মন্দির নির্মাণের সাথে যুক্ত রাজা ও নবী',
      en: 'King and prophet linked with wisdom, justice, and the First Temple',
      hi: 'विवेक, न्याय और प्रथम मंदिर के निर्माण से जुड़े राजा व पैगंबर',
      es: 'Rey y profeta asociado a la sabiduría y al Primer Templo',
      ru: 'Царь и пророк, связанный с мудростью и Первым Храмом',
      zh: '与智慧、公正及耶路撒冷第一圣殿相连的君王与先知',
      ar: 'ملك ونبي ارتبط بالحكمة والعدل وبناء الهيكل الأول',
      fr: 'Roi et prophète associé à la sagesse et au Premier Temple',
      pt: 'Rei e profeta ligado à sabedoria e ao Primeiro Templo',
      de: 'König und Prophet, verbunden mit Weisheit und dem Ersten Tempel',
      ja: '知恵・公正・第一神殿建設で語られる王・預言者',
      ko: '지혜와 정의, 제1성전 건설로 전해지는 왕·예언자'
    },
    biodata: {
      lifespan: {
        bn: 'প্রচলিত কাল: খ্রি.পূ. ১০ম শতক (প্রত্নতাত্ত্বিক প্রমাণ সীমিত)',
        en: 'Traditional: 10th century BCE (direct archaeological evidence limited)',
        hi: 'पारंपरिक मत: 10वीं सदी ई.पू. (प्रत्यक्ष प्रमाण सीमित)',
        es: 'Tradicional: siglo X a. C. (pruebas arqueológicas limitadas)',
        ru: 'Традиционно: X в. до н. э. (прямых находок мало)',
        zh: '传统说：公元前10世纪（直接考古证据有限）',
        ar: 'تقليديًا: القرن العاشر ق.م (الأدلة الأثرية المباشرة محدودة)',
        fr: 'Tradition : Xe s. av. J.-C. (preuves limitées)',
        pt: 'Tradicional: século X a.C. (evidências limitadas)',
        de: 'Traditionell: 10. Jh. v. Chr. (Belege begrenzt)',
        ja: '伝承：前10世紀（直接的考古証拠は限定的）',
        ko: '전승: 기원전 10세기(직접 고고학 증거 제한적)'
      },
      nationality: {
        bn: 'প্রাচীন ইসরায়েল রাজ্য (জেরুজালেম)',
        en: 'Ancient Israel (Jerusalem)',
        hi: 'प्राचीन इज़राइल (यरुशलम)',
        es: 'Antiguo Israel (Jerusalén)',
        ru: 'Древний Израиль (Иерусалим)',
        zh: '古以色列（耶路撒冷）',
        ar: 'إسرائيل القديمة (القدس)',
        fr: 'Ancien Israël (Jérusalem)',
        pt: 'Antigo Israel (Jerusalém)',
        de: 'Altes Israel (Jerusalem)',
        ja: '古代イスラエル（エルサレム）',
        ko: '고대 이스라엘(예루살렘)'
      },
      profession: {
        bn: 'রাজা, বিচারক ও (ইসলামে) নবী',
        en: 'King, judge, builder, and (in Islam) prophet',
        hi: 'राजा, न्यायाधीश, निर्माता और (इस्लाम में) पैगंबर',
        es: 'Rey, juez, constructor y (en el islam) profeta',
        ru: 'Царь, судья, строитель и (в исламе) пророк',
        zh: '君王、法官、建造者及（伊斯兰教中的）先知',
        ar: 'ملك وقاضٍ وبانٍ ونبي (في الإسلام)',
        fr: 'Roi, juge, bâtisseur et (en islam) prophète',
        pt: 'Rei, juiz, construtor e (no islã) profeta',
        de: 'König, Richter, Bauherr und (im Islam) Prophet',
        ja: '王・裁判官・建設者・（イスラームでは）預言者',
        ko: '왕·재판관·건설자·(이슬람에서) 예언자'
      },
      keyContribution: {
        bn: 'প্রজ্ঞাপূর্ণ বিচার, বাণিজ্য বিস্তার ও প্রথম মন্দির নির্মাণের ঐতিহ্য',
        en: 'Symbol of wise judgment, trade diplomacy, and the First Temple',
        hi: 'विवेकपूर्ण न्याय, व्यापार और प्रथम मंदिर की परंपरा',
        es: 'Símbolo de juicio sabio, comercio y el Primer Templo',
        ru: 'Символ мудрого суда, торговли и Первого Храма',
        zh: '象征明智裁决、商贸外交与第一圣殿',
        ar: 'رمز للحكم الحكيم والتجارة وبناء الهيكل الأول',
        fr: 'Symbole de jugement sage, de commerce et du Premier Temple',
        pt: 'Símbolo de julgamento sábio, comércio e do Primeiro Templo',
        de: 'Symbol klugen Urteils, des Handels und des Ersten Tempels',
        ja: '賢明な裁き・交易・第一神殿の象徴',
        ko: '지혜로운 판결·무역·제1성전의 상징'
      }
    },
    personalityTraits: {
      bn: 'তিন ধর্মের ঐতিহ্যেই তাঁকে সম্পদের চেয়ে জ্ঞান ও ন্যায়বিচারকে প্রাধান্য দেওয়া প্রজ্ঞাবান শাসক হিসেবে স্মরণ করা হয়।',
      en: 'Celebrated across traditions for asking for wisdom and fair judgment rather than mere wealth.',
      hi: 'परंपराओं में उन्हें धन से अधिक ज्ञान और न्याय माँगने वाले शासक के रूप में याद किया जाता है।',
      es: 'Recordado por pedir sabiduría y juicio justo antes que riqueza.',
      ru: 'Запомнился тем, что просил мудрости и справедливого суда выше богатства.',
      zh: '在各传统中均以重智慧与公义胜过财富而被铭记。',
      ar: 'يُذكر في التقاليد بتفضيله الحكمة والعدل على مجرد المال.',
      fr: 'Célèbre pour avoir préféré la sagesse et la justice à la richesse.',
      pt: 'Lembrado por preferir sabedoria e justiça à riqueza.',
      de: 'Dafür erinnert, Weisheit und Gerechtigkeit höher als Reichtum zu schätzen.',
      ja: '富よりも知恵と公正な判断を求めた統治者として知られる。',
      ko: '재물보다 지혜와 공정한 판단을 구한 통치자로 기억된다.'
    },
    mainWork: {
      bn: 'বাইবেল ও ধর্মীয় ঐতিহ্য অনুযায়ী তিনি দাউদ (আ.)-এর পর রাজা হন, বাণিজ্য ও কূটনীতি বাড়ান এবং জেরুজালেমে প্রথম মন্দির নির্মাণ করেন।',
      en: 'Following David, tradition describes him expanding trade and diplomacy and constructing the First Temple in Jerusalem.',
      hi: 'परंपरा के अनुसार दाऊद के बाद राजा बनकर उन्होंने व्यापार बढ़ाया और यरुशलम में पहला मंदिर बनवाया।',
      es: 'Tras David, expandió el comercio y construyó el Primer Templo en Jerusalén.',
      ru: 'После Давида он расширил торговлю и возвёл Первый Храм в Иерусалиме.',
      zh: '继承大卫后，他拓展商贸外交并在耶路撒冷兴建第一圣殿。',
      ar: 'بعد داود، توسع في التجارة والدبلوماسية وبنى الهيكل الأول في القدس.',
      fr: 'Après David, il développa le commerce et fit bâtir le Premier Temple.',
      pt: 'Após Davi, ampliou o comércio e construiu o Primeiro Templo.',
      de: 'Nach David baute er Handel aus und errichtete den Ersten Tempel.',
      ja: 'ダビデを継ぎ、交易を広げエルサレムに第一神殿を建てたとされる。',
      ko: '다윗의 뒤를 이어 무역을 넓히고 예루살렘에 제1성전을 지었다고 전해진다.'
    },
    achievements: {
      bn: [
        'জেরুজালেমে প্রথম মন্দির নির্মাণের ঐতিহ্য।',
        'সাবার রানীর সাথে সাক্ষাৎ ও বাণিজ্যিক সম্পর্কের বিখ্যাত বিবরণ।',
        'বিচারক হিসেবে প্রজ্ঞা ও হিতোপদেশ সাহিত্যের সাথে নাম যুক্ত।'
      ],
      en: [
        'Traditional builder of the First Temple in Jerusalem.',
        'Famous diplomatic account with the Queen of Sheba.',
        'Associated with wisdom literature such as Proverbs.'
      ],
      hi: [
        'यरुशलम में प्रथम मंदिर के पारंपरिक निर्माता।',
        'शीबा की रानी के साथ प्रसिद्ध कूटनीतिक संवाद।',
        'नीतिवचन (प्रोवर्ब्स) जैसे ज्ञान-साहित्य से जुड़ा नाम।'
      ],
      es: [
        'Constructor tradicional del Primer Templo.',
        'Relato diplomático con la Reina de Saba.',
        'Asociado a libros de sabiduría como Proverbios.'
      ],
      ru: [
        'Традиционный строитель Первого Храма.',
        'Знаменитая встреча с царицей Савской.',
        'Связан с книгами мудрости (Притчи).'
      ],
      zh: [
        '传统中第一圣殿的建造者。',
        '与示巴女王交往的著名故事。',
        '与《箴言》等智慧文学相连。'
      ],
      ar: [
        'الباني التقليدي للهيكل الأول في القدس.',
        'قصة لقائه الشهيرة بملكة سبأ.',
        'ارتباطه بأدب الحكمة والأمثال.'
      ],
      fr: [
        'Bâtisseur traditionnel du Premier Temple.',
        'Récit célèbre avec la reine de Saba.',
        'Associé aux textes de sagesse comme les Proverbes.'
      ],
      pt: [
        'Construtor tradicional do Primeiro Templo.',
        'Relato célebre com a Rainha de Sabá.',
        'Ligado à literatura sapiencial como Provérbios.'
      ],
      de: [
        'Überlieferter Erbauer des Ersten Tempels.',
        'Berühmte Begegnung mit der Königin von Saba.',
        'Mit Weisheitsliteratur wie den Sprichwörtern verbunden.'
      ],
      ja: [
        '第一神殿の伝承上の建設者。',
        'シバの女王との外交物語で有名。',
        '『箴言』など知恵文学と結びつけられる。'
      ],
      ko: [
        '제1성전의 전승상 건설자.',
        '시바의 여왕과의 유명한 일화.',
        '『잠언』 등 지혜 문학과 연결됨.'
      ]
    },
    challengesAndCriticisms: {
      bn: 'প্রত্নতাত্ত্বিকদের মধ্যে বিতর্ক আছে যে ১০ম শতকের জেরুজালেম তখন কত বড় ছিল; প্রথম মন্দিরের কোনো নিশ্চিত সমকালীন ধ্বংসাবশেষ মেলেনি। বাইবেলে শেষ বয়সে ভারী কর, শ্রম ও ভিন্ন উপাসনার সমালোচনা এসেছে, কিন্তু ইসলামি ঐতিহ্যে সুলাইমান (আ.)-কে শেষ পর্যন্ত একনিষ্ঠ নবী হিসেবে দেখা হয়।',
      en: 'Archaeologists debate the size of 10th-century BCE Jerusalem and have no verified remains of the First Temple itself. The Bible criticizes heavy taxation, forced labor, and idolatry late in his reign, whereas Islamic tradition firmly views him as a faithful prophet throughout his life.',
      hi: 'पुरातत्वविद् 10वीं सदी ई.पू. में यरुशलम के आकार पर बहस करते हैं। बाइबिल में अंतिम वर्षों में भारी कर व अन्य पूजा की आलोचना है, जबकि इस्लामी परंपरा उन्हें आजीवन निष्ठावान पैगंबर मानती है।',
      es: 'La arqueología debate el tamaño de Jerusalén en el siglo X a. C. La Biblia critica tributos pesados y cultos ajenos al final de su vida, mientras el islam lo considera un profeta fiel siempre.',
      ru: 'Учёные спорят о размерах Иерусалима X в. до н. э. Библия критикует налоги и отход от веры в поздние годы, тогда как ислам видит в нём верного пророка.',
      zh: '学界对公元前10世纪耶路撒冷规模仍有争论，亦无第一圣殿确切遗迹。圣经批评其晚年重税与崇拜外神，伊斯兰传统则视其终生虔诚。',
      ar: 'يناقش علماء الآثار حجم القدس في القرن العاشر ق.م دون بقايا مؤكدة للهيكل الأول. وتنتقد التوراة الضرائب الثقيلة في أواخر عهده، بينما يعده الإسلام نبيًا صادقًا طوال حياته.',
      fr: 'Les archéologues débattent de la taille de Jérusalem au Xe s. av. J.-C. La Bible critique les impôts lourds à la fin du règne, tandis que l’islam le tient pour un prophète fidèle.',
      pt: 'A arqueologia debate o porte de Jerusalém no século X a.C. A Bíblia critica impostos altos no fim do reinado, enquanto o islã o vê como profeta fiel.',
      de: 'Archäologen streiten über Jerusalems Größe im 10. Jh. v. Chr. Die Bibel kritisiert späte Steuern und fremde Kulte, während der Islam ihn als treuen Propheten sieht.',
      ja: '前10世紀のエルサレムの規模には議論があり第一神殿の確かな遺構もない。聖書は晩年の重税や他神崇拝を批判するが、イスラームでは生涯忠実な預言者とされる。',
      ko: '기원전 10세기 예루살렘 규모는 논란이 있으며 제1성전 유적도 확인되지 않았다. 성경은 말년의 과세와 우상 숭배를 비판하지만 이슬람은 평생 신실한 예언자로 본다.'
    },
    legacy: {
      bn: 'ন্যায়বিচারের প্রজ্ঞা ও ক্ষমতার ভারসাম্যের গল্প হিসেবে সুলাইমান (আ.)-এর নাম বিশ্বসংস্কৃতিতে অম্লান হয়ে আছে।',
      en: 'He remains a worldwide reference point for wise judgment—and the fragility of wealth and power.',
      hi: 'विवेकपूर्ण न्याय और सत्ता की नश्वरता के प्रतीक के रूप में उनका नाम प्रसिद्ध है।',
      es: 'Sigue siendo símbolo de juicio sabio y de la fragilidad del poder.',
      ru: 'Он остаётся символом мудрого суда и хрупкости власти.',
      zh: '他至今象征明智裁决，也提醒人们财富与权力的脆弱。',
      ar: 'يظل رمزًا عالميًا للحكمة القضائية وتقلّب الثروة والسلطة.',
      fr: 'Il reste une référence pour le jugement sage et la fragilité du pouvoir.',
      pt: 'Permanece símbolo de julgamento sábio e da fragilidade do poder.',
      de: 'Er bleibt Inbegriff klugen Urteils und der Vergänglichkeit von Macht.',
      ja: '賢明な裁きと権力の儚さを示す象徴として広く知られる。',
      ko: '지혜로운 판결과 권력의 덧없음을 비추는 상징으로 남아 있다.'
    }
  }
};

export const BATCH_8_DEEP_PROFILES: Record<string, PersonalityDeepProfile> = {
  'pers-abraham': {
    archetype: 'general',
    isLiving: false,
    openingHook: {
      bn: 'ইহুদি, খ্রিস্টান ও মুসলিম—ভিন্ন প্রার্থনা, ভিন্ন ভাষা ও ভিন্ন দেশ, তবু তিন ধর্মের কোটি কোটি মানুষ প্রতিদিন তাঁদের প্রার্থনায় একজনই মানুষের নাম শ্রদ্ধার সঙ্গে স্মরণ করেন। তিনি হলেন ইব্রাহিম (আ.) বা আব্রাহাম।',
      en: 'Jews, Christians, and Muslims pray in different languages and traditions—yet billions remember the same patriarch by name. That shared figure is Abraham, known in Islam as Ibrahim.',
      hi: 'यहूदी, ईसाई और मुस्लिम—अलग भाषाएँ और अलग प्रार्थनाएँ, फिर भी अरबों लोग एक ही नाम को सम्मान से याद करते हैं: इब्राहीम।',
      es: 'Judíos, cristianos y musulmanes oran de modos distintos, pero miles de millones recuerdan al mismo patriarca: Abraham (Ibrahim).',
      ru: 'Иудеи, христиане и мусульмане молятся по-разному, но миллиарды с почтением вспоминают одного патриарха — Авраама (Ибрахима).',
      zh: '犹太人、基督徒与穆斯林祈祷方式不同，但数十亿人共同敬仰同一位先祖：亚伯拉罕（易卜拉欣）。',
      ar: 'تختلف لغات وصلوات اليهود والمسيحيين والمسلمين، لكن المليارات يذكرون اسم أب واحد بإجلال: إبراهيم عليه السلام.',
      fr: 'Juifs, chrétiens et musulmans prient différemment, mais des milliards honorent le même patriarche : Abraham (Ibrahim).',
      pt: 'Judeus, cristãos e muçulmanos oram de modos distintos, mas bilhões lembram do mesmo patriarca: Abraão (Ibrahim).',
      de: 'Juden, Christen und Muslime beten verschieden — doch Milliarden erinnern denselben Stammvater: Abraham (Ibrahim).',
      ja: 'ユダヤ教徒・キリスト教徒・ムスリムは祈りの形が違っても、同じ一人の族長アブラハムを敬っている。',
      ko: '유대교도·기독교도·무슬림은 기도 방식이 달라도 같은 한 인물 아브라함을 공경한다.'
    },
    whyImportant: {
      bn: 'তিনটি প্রধান একেশ্বরবাদী ধর্মের সাধারণ আধ্যাত্মিক পূর্বপুরুষ হিসেবে ইব্রাহিম (আ.) এক ঈশ্বরের প্রতি বিশ্বাস, আতিথেয়তা এবং আত্মত্যাগের আদর্শের প্রতিনিধিত্ব করেন।',
      en: 'As the common ancestor figure of Judaism, Christianity, and Islam, Abraham anchors shared ideals of monotheism, hospitality, and trust.',
      hi: 'तीनों प्रमुख एकेश्वरवादी धर्मों के साझा पूर्वज के रूप में वे एक ईश्वर, अतिथि-सत्कार और विश्वास के आदर्श का प्रतिनिधित्व करते हैं।',
      es: 'Como ancestro común de judaísmo, cristianismo e islam, representa el monoteísmo, la hospitalidad y la fe.',
      ru: 'Как общий предок трёх религий, он олицетворяет единобожие, гостеприимство и веру.',
      zh: '作为三大一神教共同的先祖，他承载了一神信仰、待客之道与信赖的理想。',
      ar: 'بصفته الأب المشترك للديانات السماوية الثلاث، يمثّل التوحيد والضيافة والتوكل.',
      fr: 'Ancêtre commun des trois religions monothéistes, il incarne la foi unique et l’hospitalité.',
      pt: 'Como ancestral comum das três religiões, representa monoteísmo, hospitalidade e confiança.',
      de: 'Als gemeinsamer Stammvater der drei Religionen steht er für Eingottglauben und Gastfreundschaft.',
      ja: '三大一神教の共通の祖として、唯一神信仰・歓待・信頼を象徴する。',
      ko: '세 유일신 종교의 공통 선조로서 유일신 신앙과 환대, 신뢰를 상징한다.'
    },
    lifeStory: {
      bn: 'ধর্মীয় বিবরণে তাঁর জন্ম মেসোপটেমিয়ার উর শহরে (প্রচলিত মতে খ্রি.পূ. দ্বিতীয় সহস্রাব্দের শুরুতে)। মূর্তিপূজার পরিবেশ ছেড়ে তিনি এক ঈশ্বরের ডাকে পরিবারসহ কেনানে চলে যান।\n\nইহুদি ও খ্রিস্টান বিবরণে ঈশ্বর তাঁর সাথে অঙ্গীকার করেন যে তাঁর বংশধরেরা একটি বড় জাতি হবে। ইসলামি বর্ণনায় তিনি পুত্র ইসমাইল (আ.)-এর সঙ্গে মক্কায় কাবা ঘর পুনর্নির্মাণ করেন এবং হজের রীতিনীতি শুরু করেন।',
      en: 'Religious texts describe his birth in Ur of Mesopotamia (traditionally placed in the early 2nd millennium BCE). Leaving familiar polytheism behind, he journeyed to Canaan to worship one God.\n\nJewish and Christian scripture emphasize God’s covenant promising many descendants, while Islamic tradition highlights his role with his son Ismail in rebuilding the Kaaba in Mecca and founding Hajj rites.',
      hi: 'धार्मिक ग्रंथों के अनुसार उनका जन्म मेसोपोटामिया के उर में हुआ और एक ईश्वर की पुकार पर वे कनान गए।\n\nयहूदी-ईसाई परंपरा वाचा पर बल देती है, जबकि इस्लामी परंपरा मक्का में इस्माईल के साथ काबा के पुनर्निर्माण और हज को प्रमुख मानती है।',
      es: 'Los textos sitúan su origen en Ur, desde donde viajó a Canaán para adorar a un solo Dios.\n\nEl judaísmo y el cristianismo destacan el pacto divino; el islam resalta la reconstrucción de la Kaaba junto a Ismail.',
      ru: 'Согласно писаниям, он вышел из Ура и направился в Ханаан ради веры в единого Бога.\n\nИудаизм и христианство подчёркивают завет, а ислам — восстановление Каабы с Исмаилом.',
      zh: '经典记载他生于美索不达米亚的吾珥，响应独一真神之召迁往迦南。\n\n犹太教与基督教强调神人立约，伊斯兰传统强调他与伊斯梅尔重修克尔白。',
      ar: 'تذكر النصوص نشأته في أور وهجرته إلى كنعان لعبادة إله واحد.\n\nتركز اليهودية والمسيحية على العهد الإلهي، بينما يبرز الإسلام بناءه الكعبة مع إسماعيل.',
      fr: 'Les textes le font naître à Our avant son départ vers Canaan pour un seul Dieu.\n\nLe judaïsme et le christianisme soulignent l’alliance ; l’islam met en avant la reconstruction de la Kaaba avec Ismaël.',
      pt: 'Os textos situam sua origem em Ur, seguindo para Canaã por um só Deus.\n\nJudaísmo e cristianismo destacam a aliança; o islã ressalta a reconstrução da Caaba com Ismael.',
      de: 'Nach den Schriften zog er von Ur nach Kanaan, um dem einen Gott zu folgen.\n\nJudentum und Christentum betonen den Bund, der Islam den Wiederaufbau der Kaaba mit Ismail.',
      ja: '経典ではウルからカナンへ旅立ち唯一神に従ったと語られる。\n\nユダヤ教・キリスト教は神との契約を、イスラームはイスマイルとのカアバ再建を重視する。',
      ko: '경전은 그가 우르를 떠나 가나안으로 가서 유일신을 따랐다고 전한다.\n\n유대교·기독교는 계약을, 이슬람은 이스마일과의 카바 재건을 강조한다.'
    },
    worldview: {
      bn: 'সব কিছু ছেড়ে সত্য বলে জানা এক স্রষ্টার ওপর আস্থা রাখা এবং অচেনা অতিথিকেও সম্মান জানানো ছিল তাঁর মূল শিক্ষা।',
      en: 'Centering life on one Creator, honesty, and generous welcome for strangers.',
      hi: 'एक स्रष्टा पर अटूट भरोसा और अपरिचित अतिथि का सम्मान उनके मुख्य आदर्श हैं।',
      es: 'Centrar la vida en un solo Creador, la honestidad y acoger al extraño.',
      ru: 'Доверие единому Творцу, честность и радушие к путнику.',
      zh: '以独一造物主为核心、诚实待人并善待陌生来客。',
      ar: 'جعل الحياة حول خالق واحد مع الصدق وإكرام الغريب.',
      fr: 'Placer le Dieu unique au centre, agir avec droiture et accueillir l’étranger.',
      pt: 'Viver centrado em um só Criador, com honestidade e acolhimento.',
      de: 'Vertrauen auf einen Schöpfer, Ehrlichkeit und Gastfreundschaft.',
      ja: '唯一の創造主への信頼・誠実さ・見知らぬ人への歓待。',
      ko: '유일한 창조주에 대한 신뢰, 정직, 낯선 이에 대한 환대.'
    },
    signatureWorks: {
      bn: ['ইসলামি বর্ণনায় কাবা ঘর পুনর্নির্মাণ', 'তিন ধর্মে আতিথেয়তা ও একেশ্বরবাদের আদর্শ'],
      en: ['Rebuilding of the Kaaba (Islamic tradition)', 'Shared tradition of Abrahamic hospitality and covenant'],
      hi: ['काबा पुनर्निर्माण (इस्लामी परंपरा)', 'अतिथि-सत्कार व एकेश्वरवादी परंपरा'],
      es: ['Reconstrucción de la Kaaba (tradición islámica)', 'Tradición abrahámica de hospitalidad y alianza'],
      ru: ['Восстановление Каабы (ислам)', 'Традиция завета и гостеприимства'],
      zh: ['重修克尔白（伊斯兰传统）', '待客与立约的共同传统'],
      ar: ['رفع قواعد الكعبة (التراث الإسلامي)', 'سنة الضيافة والعهد والتوحيد'],
      fr: ['Reconstruction de la Kaaba (islam)', 'Tradition d’hospitalité et d’alliance'],
      pt: ['Reconstrução da Caaba (islã)', 'Tradição de hospitalidade e aliança'],
      de: ['Wiederaufbau der Kaaba (Islam)', 'Tradition von Bund und Gastfreundschaft'],
      ja: ['カアバ再建（イスラーム伝承）', '歓待と契約の伝統'],
      ko: ['카바 재건(이슬람 전승)', '환대와 계약의 전통']
    },
    societalImpact: {
      bn: 'জেরুজালেম ও মক্কা—উভয় ঐতিহাসিক পবিত্র শহরের আধ্যাত্মিক পরিচয় ইব্রাহিম (আ.)-এর স্মৃতির সঙ্গে জড়িত।',
      en: 'Both Mecca and Jerusalem carry deep religious meaning rooted in stories of Abraham.',
      hi: 'मक्का और यरुशलम—दोनों पवित्र नगरों की पहचान उनसे जुड़ी है।',
      es: 'Tanto La Meca como Jerusalén guardan vínculos profundos con su historia.',
      ru: 'И Мекка, и Иерусалим глубоко связаны с памятью об Аврааме.',
      zh: '麦加与耶路撒冷两座圣城都深深铭刻着亚伯拉罕的记忆。',
      ar: 'ترتبط مكانة مكة والقدس الروحية العميقة بقصة إبراهيم.',
      fr: 'La Mecque et Jérusalem portent toutes deux un lien profond avec Abraham.',
      pt: 'Meca e Jerusalém guardam forte ligação espiritual com Abraão.',
      de: 'Sowohl Mekka als auch Jerusalem sind tief mit Abrahams Geschichte verknüpft.',
      ja: 'メッカとエルサレムの双方にアブラハムの記憶が深く刻まれている。',
      ko: '메카와 예루살렘 두 성지 모두 아브라함의 기억과 깊이 이어져 있다.'
    },
    relevanceToday: {
      bn: 'ভিন্ন ধর্মের মানুষের মধ্যে পারস্পরিক সম্মান ও সংলাপের সেতু গড়তে আজও "ইব্রাহিমি ঐতিহ্য" সবচেয়ে বড় সাধারণ ভিত্তি হিসেবে ব্যবহৃত হয়।',
      en: 'Today, shared Abrahamic heritage remains a key bridge for interfaith dialogue and mutual respect.',
      hi: 'आज भी विभिन्न धर्मों के बीच संवाद और सम्मान बढ़ाने में इब्राहीमी विरासत महत्वपूर्ण सेतु है।',
      es: 'Hoy, la herencia abrahámica sirve como puente clave para el diálogo interreligioso.',
      ru: 'Сегодня общее авраамическое наследие служит мостом для межрелигиозного диалога.',
      zh: '今天，共同的亚伯拉罕传统仍是跨宗教对话与互相尊重的重要桥梁。',
      ar: 'لا يزال الإرث الإبراهيمي اليوم جسرًا مهمًا للحوار والاحترام بين الأديان.',
      fr: 'Cet héritage commun demeure aujourd’hui un pont essentiel pour le dialogue interreligieux.',
      pt: 'Hoje, essa herança comum serve de ponte para o diálogo entre religiões.',
      de: 'Das gemeinsame Erbe dient heute als Brücke für den interreligiösen Dialog.',
      ja: '今日も共通のアブラハム的遺産は宗教間対話の架け橋となっている。',
      ko: '오늘날에도 공통의 아브라함 유산은 종교 간 대화의 다리 역할을 한다.'
    },
    controversySummary: {
      bn: 'তাঁর অস্তিত্বের কোনো সরাসরি সমকালীন প্রত্নতাত্ত্বিক প্রমাণ নেই। ত্যাগের পরীক্ষায় পুত্র ইসহাক নাকি ইসমাইল ছিলেন—এ নিয়েও ইহুদি-খ্রিস্টান ও ইসলামি বিবরণের মধ্যে পার্থক্য রয়েছে।',
      en: 'No direct contemporary inscription confirms Abraham historically, and traditions differ on whether the son in the sacrifice test was Isaac or Ishmael (Ismail).',
      hi: 'समकालीन पुरातात्विक प्रमाण उपलब्ध नहीं हैं, और बलिदान की परीक्षा के पुत्र (इसहाक/इस्माईल) पर परंपराएँ अलग हैं।',
      es: 'No hay inscripciones contemporáneas directas, y las tradiciones difieren sobre Isaac o Ismael en la prueba.',
      ru: 'Нет прямых надписей эпохи; традиции расходятся в вопросе об Исааке и Исмаиле.',
      zh: '无同期考古铭文实证；各传统对献祭考验之子是以撒还是伊斯梅尔记载不同。',
      ar: 'لا توجد نقوش معاصرة مباشرة، وتختلف الروايات في تحديد الذبيح بين إسحاق وإسماعيل.',
      fr: 'Aucune inscription contemporaine directe ; les traditions divergent entre Isaac et Ismaël.',
      pt: 'Não há inscrição contemporânea direta; há divergência entre Isaque e Ismael.',
      de: 'Keine zeitgenössische Inschrift vorhanden; die Überlieferung trennt Isaak und Ismael.',
      ja: '同時代の直接碑文はなく、試練の息子がイサクかイスマイルかも伝統により異なる。',
      ko: '동시대 직접 비문이 없으며, 시험의 아들이 이삭인지 이스마일인지도 전승마다 다르다.'
    },
    timeline: [
      { year: 'c. 2nd millennium BCE', event: { bn: 'ধর্মীয় বিবরণে উর ও কেনানে বসবাসের প্রচলিত সময়।', en: 'Traditional dating of patriarch setting in Ur and Canaan.', hi: 'उर और कनान से जुड़ा पारंपरिक काल।', es: 'Datación tradicional en Ur y Canaán.', ru: 'Традиционный период в Уре и Ханаане.', zh: '经典中的吾珥与迦南传统时期。', ar: 'التأريخ التقليدي لمرحلة أور وكنعان.', fr: 'Période traditionnelle à Our et Canaan.', pt: 'Período tradicional em Ur e Canaã.', de: 'Traditionelle Zeit in Ur und Kanaan.', ja: 'ウル・カナンの伝承時代。', ko: '우르·가나안 전승 시기.' } },
      { year: '1st millennium BCE', event: { bn: 'ইহুদি ধর্মগ্রন্থ আদিপুস্তকে তাঁর কাহিনি লিখিত আকারে সংকলিত।', en: 'Narratives compiled into the Book of Genesis.', hi: 'उत्पत्ति पुस्तक (जेनेसिस) में कथाओं का संकलन।', es: 'Relatos compilados en el Génesis.', ru: 'Предания собраны в Книге Бытия.', zh: '故事编入《创世记》。', ar: 'تدوين الروايات في سفر التكوين.', fr: 'Récits compilés dans la Genèse.', pt: 'Relatos reunidos no Gênesis.', de: 'Erzählungen im Buch Genesis gesammelt.', ja: '『創世記』に物語が編纂。', ko: '『창세기』에 이야기 편찬.' } },
      { year: '7th century CE', event: { bn: 'কোরআনে ইব্রাহিম (আ.)-এর কাহিনি ও কাবা নির্মাণের বর্ণনা অবতীর্ণ।', en: 'Quranic accounts highlight Ibrahim and the Kaaba.', hi: 'कुरान में इब्राहीम और काबा का वर्णन।', es: 'El Corán destaca a Ibrahim y la Kaaba.', ru: 'В Коране описаны Ибрахим и Кааба.', zh: '《古兰经》记述易卜拉欣与克尔白。', ar: 'ورود قصة إبراهيم ورفع الكعبة في القرآن الكريم.', fr: 'Le Coran rappelle Ibrahim et la Kaaba.', pt: 'O Alcorão destaca Ibrahim e a Caaba.', de: 'Der Koran betont Ibrahim und die Kaaba.', ja: 'クルアーンにイブラーヒームとカアバの記述。', ko: '쿠란에 이브라힘과 카바 기록.' } }
    ],
    lessonsLearned: {
      bn: ['ভিন্ন মতের মানুষের প্রতিও আতিথেয়তা ও সম্মান দেখানো যায়।', 'ধর্মীয় বিবরণ ও ঐতিহাসিক প্রমাণকে আলাদা করে শ্রদ্ধার সাথে বোঝা জরুরি।'],
      en: ['Hospitality and respect cross religious boundaries.', 'Belief and archaeology answer different questions—keep both clear.'],
      hi: ['अतिथि-सत्कार और सम्मान धर्म की सीमाओं से ऊपर हैं।', 'आस्था और पुरातत्व को सम्मानपूर्वक अलग समझना चाहिए।'],
      es: ['La hospitalidad une a personas de creencias distintas.', 'La fe y la arqueología responden preguntas diferentes.'],
      ru: ['Гостеприимство выше границ веры.', 'Важно бережно различать веру и археологию.'],
      zh: ['待客与尊重能够跨越信仰界限。', '信仰与考古回答不同问题，应清晰区分。'],
      ar: ['الضيافة والاحترام يتجاوزان الحدود.', 'من المهم التمييز بين الإيمان والدليل الأثري باحترام.'],
      fr: ['L’hospitalité traverse les frontières religieuses.', 'Foi et archéologie répondent à des questions distinctes.'],
      pt: ['Hospitalidade e respeito superam fronteiras.', 'Fé e arqueologia tratam de perguntas distintas.'],
      de: ['Gastfreundschaft verbindet über Glaubensgrenzen hinweg.', 'Glaube und Archäologie beantworten verschiedene Fragen.'],
      ja: ['歓待と敬意は宗教の枠を越える。', '信仰と考古学は役割が違うと理解したい。'],
      ko: ['환대와 존중은 종교의 경계를 넘는다.', '신앙과 고고학은 서로 다른 질문에 답한다.']
    },
    relatedPeople: {
      bn: ['নূহ (আ.)', 'মুসা (আ.)', 'হযরত মুহাম্মদ (সা.)'],
      en: ['Noah', 'Moses', 'Prophet Muhammad'],
      hi: ['नूह', 'मूसा', 'पैगंबर मुहम्मद'],
      es: ['Noé', 'Moisés', 'Mahoma'],
      ru: ['Ной', 'Моисей', 'Мухаммед'],
      zh: ['诺亚', '摩西', '穆罕默德'],
      ar: ['نوح عليه السلام', 'موسى عليه السلام', 'النبي محمد'],
      fr: ['Noé', 'Moïse', 'Mahomet'],
      pt: ['Noé', 'Moisés', 'Maomé'],
      de: ['Noach', 'Mose', 'Mohammed'],
      ja: ['ノア', 'モーセ', 'ムハンマド'],
      ko: ['노아', '모세', '무함마드']
    },
    relatedBooks: {
      bn: ['তাওরাত/আদিপুস্তক', 'পবিত্র কোরআন'],
      en: ['Book of Genesis (Torah/Bible)', 'The Quran'],
      hi: ['उत्पत्ति (तौरात/बाइबिल)', 'क़ुरआन'],
      es: ['Génesis (Torá/Biblia)', 'El Corán'],
      ru: ['Книга Бытия (Тора/Библия)', 'Коран'],
      zh: ['《创世记》（圣经）', '《古兰经》'],
      ar: ['سفر التكوين (التوراة)', 'القرآن الكريم'],
      fr: ['Genèse (Torah/Bible)', 'Le Coran'],
      pt: ['Gênesis (Torá/Bíblia)', 'O Alcorão'],
      de: ['Genesis (Tora/Bibel)', 'Der Koran'],
      ja: ['『創世記』', '『クルアーン』'],
      ko: ['『창세기』', '『쿠란』']
    },
    relatedTopics: {
      bn: ['ইব্রাহিমি ধর্ম', 'একেশ্বরবাদ', 'কাবা ও হজ'],
      en: ['Abrahamic Religions', 'Monotheism', 'Kaaba & Hajj'],
      hi: ['इब्राहीमी धर्म', 'एकेश्वरवाद', 'काबा और हज'],
      es: ['Religiones abrahámicas', 'Monoteísmo', 'Kaaba y Hach'],
      ru: ['Авраамические религии', 'Единобожие', 'Кааба и хадж'],
      zh: ['亚伯拉罕宗教', '一神教', '克尔白与朝觐'],
      ar: ['الديانات الإبراهيمية', 'التوحيد', 'الكعبة والحج'],
      fr: ['Religions abrahamiques', 'Monothéisme', 'Kaaba et Hadj'],
      pt: ['Religiões abraâmicas', 'Monoteísmo', 'Caaba e Haje'],
      de: ['Abrahamitische Religionen', 'Monotheismus', 'Kaaba und Haddsch'],
      ja: ['アブラハムの宗教', '一神教', 'カアバとハッジ'],
      ko: ['아브라함계 종교', '유일신교', '카바와 하즈']
    },
    sources: [
      { title: 'Abraham — Patriarch', authorOrOrg: 'Encyclopædia Britannica', url: 'https://www.britannica.com/biography/Abraham', verifiedDate: VDATE, note: { bn: 'তিন ধর্মে অবস্থান ও ঐতিহাসিক প্রসঙ্গ যাচাইকৃত।', en: 'Verified across Jewish, Christian, and Islamic traditions.' } },
      { title: 'Abraham — Overview', authorOrOrg: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Abraham', verifiedDate: VDATE, note: { bn: 'ইসহাক ও ইসমাইল সংক্রান্ত বিবরণের পার্থক্য ও প্রত্নতাত্ত্বিক নোট যাচাইকৃত।', en: 'Cross-checked scriptural differences and archaeological context.' } }
    ]
  },

  'pers-noah': {
    archetype: 'general',
    isLiving: false,
    openingHook: {
      bn: 'মরুভূমির মতো শুষ্ক জায়গায় বিশাল একটি কাঠের নৌকা বানানো—চারপাশের মানুষের কাছে কাজটি ছিল হাস্যকর। কিন্তু ধর্মীয় আখ্যান বলে, সেই ধৈর্যই মহাপ্লাবন থেকে প্রাণের নতুন সূচনা এনে দিয়েছিল।',
      en: 'Building a huge wooden vessel far from the sea looked absurd to onlookers—yet in sacred narratives, that quiet patience saved life when the floodwaters came.',
      hi: 'सूखी ज़मीन पर बड़ी नाव बनाना लोगों को मज़ाक लगा—पर धर्मग्रंथों में वही धैर्य महाप्रलय से नए जीवन का आधार बना।',
      es: 'Construir un gran barco lejos del mar parecía absurdo, pero en las escrituras esa paciencia salvó la vida ante el diluvio.',
      ru: 'Строить огромный корабль вдали от моря казалось смешным, но по писаниям именно это терпение спасло жизнь в потопе.',
      zh: '在远离大海之处建造巨舟看似荒唐，但在经典叙述中，这份坚持却在洪水来临时留住了生机。',
      ar: 'بناء سفينة ضخمة بعيدًا عن البحر بدا سخيفًا للناظرين، لكن الصبر أنقذ الحياة حين جاء الطوفان.',
      fr: 'Construire un immense navire loin de la mer semblait absurde, mais cette patience sauva la vie lors du déluge.',
      pt: 'Construir um grande barco longe do mar parecia absurdo, mas essa paciência salvou vidas no dilúvio.',
      de: 'Ein riesiges Schiff fern vom Meer zu bauen wirkte absurd — doch Ausdauer rettete in der Flut das Leben.',
      ja: '海から離れた地で巨大な船を造る姿は笑われたが、経典ではその忍耐が洪水から命を守った。',
      ko: '바다에서 먼 땅에 큰 배를 짓는 일은 우스워 보였으나, 경전에서는 그 인내가 홍수 속에서 생명을 지켰다.'
    },
    whyImportant: {
      bn: 'ইহুদি, খ্রিস্টান ও ইসলাম—তিন ধর্মেই নূহ (আ.) ধৈর্য, সতর্কতা ও বিপর্যয়ের পর নতুন সূচনার প্রতীক।',
      en: 'Across Judaism, Christianity, and Islam, Noah represents patience, warning, and a fresh start after catastrophe.',
      hi: 'तीनों धर्मों में वे धैर्य, चेतावनी और विपत्ति के बाद नई शुरुआत के प्रतीक हैं।',
      es: 'En las tres tradiciones representa paciencia, aviso y un nuevo comienzo.',
      ru: 'В трёх религиях Ной символизирует терпение, предупреждение и новое начало.',
      zh: '在三大宗教中，诺亚象征坚忍、警示与灾后新生。',
      ar: 'يمثّل نوح في الديانات الثلاث الصبر والإنذار وبداية جديدة بعد المحنة.',
      fr: 'Dans les trois traditions, Noé incarne patience, alerte et renouveau.',
      pt: 'Nas três tradições, representa paciência, alerta e recomeço.',
      de: 'In allen drei Religionen steht Noach für Geduld, Warnung und Neubeginn.',
      ja: '3つの宗教でノアは忍耐・警告・災後の新たな始まりを象徴する。',
      ko: '세 종교 모두에서 노아는 인내와 경고, 재난 뒤 새 출발을 상징한다.'
    },
    lifeStory: {
      bn: 'ধর্মীয় বিবরণে মানুষ যখন অন্যায় ও মূর্তিপূজায় জড়িয়ে পড়ে, তখন নূহ (আ.) তাদের সতর্ক করেন। কোরআনে উল্লেখ আছে তিনি ৯৫০ বছর তাঁর জাতিকে ডাক দেন।\n\nঅবশেষে প্লাবন শুরু হলে তিনি বিশ্বাসীদের ও প্রতিটি প্রাণীর জোড়া নৌকায় তুলে রক্ষা করেন। প্লাবন থামলে জীবন নতুন করে শুরু হয়।',
      en: 'Scriptures tell that Noah urged a corrupt society to turn toward justice—the Quran notes he preached for 950 years.\n\nWhen the flood arrived, his ark carried believers and pairs of animals until the waters receded and life began again.',
      hi: 'धर्मग्रंथ बताते हैं कि उन्होंने भ्रष्ट समाज को न्याय की राह दिखाई; कुरान में 950 वर्ष के प्रचार का उल्लेख है।\n\nप्रलय आने पर नाव से विश्वासियों और प्राणियों की रक्षा हुई और जीवन फिर से शुरू हुआ।',
      es: 'Las escrituras narran que llamó a la justicia —el Corán menciona 950 años de prédica—.\n\nAl llegar el diluvio, su arca preservó a creyentes y animales hasta el nuevo comienzo.',
      ru: 'Писания говорят, что он призывал людей к правде (Коран называет 950 лет).\n\nКогда пришёл потоп, ковчег сохранил верующих и животных до отступления вод.',
      zh: '经典记载他劝导世人回归公义（古兰经提及九百五十年的宣教）。\n\n洪水来临时，方舟载着信众与成对生灵渡过灾难，迎来新生。',
      ar: 'تذكر النصوص أنه دعا قومه للعدل، ويذكر القرآن أنه لبث فيهم 950 سنة.\n\nوحين وقع الطوفان، حملت السفينة المؤمنين وأزواج الكائنات حتى انحسرت المياه.',
      fr: 'Les textes racontent son appel à la justice (950 ans selon le Coran).\n\nLors du déluge, l’arche protégea les siens et les animaux jusqu’au renouveau.',
      pt: 'As escrituras narram seu chamado à justiça (950 anos segundo o Alcorão).\n\nNo dilúvio, a arca abrigou fiéis e animais até as águas baixarem.',
      de: 'Nach den Schriften mahnte er zur Gerechtigkeit (im Koran 950 Jahre lang).\n\nIn der Flut trug die Arche Gläubige und Tiere bis zum Neubeginn.',
      ja: '経典では正道への呼びかけ（クルアーンでは950年）を続けたと記される。\n\n洪水が来ると方舟が信徒と動物を守り、再び命が始まった。',
      ko: '경전은 그가 의로운 길을 외쳤다고 전하며(쿠란은 950년을 언급한다),\n\n홍수가 닥치자 방주가 신자들과 동물들을 지켜 새 시작을 열었다.'
    },
    worldview: {
      bn: 'পরিবেশ, প্রাণ ও নৈতিক দায়িত্বের প্রতি যত্নশীল থাকা—এবং উপহাস শুনেও সঠিক কাজ চালিয়ে যাওয়া।',
      en: 'Protecting life and staying honest even when others mock your effort.',
      hi: 'जीवन की रक्षा करना और उपहास के बावजूद सही काम जारी रखना।',
      es: 'Proteger la vida y mantener la rectitud pese a las burlas.',
      ru: 'Беречь жизнь и оставаться верным добру несмотря на насмешки.',
      zh: '珍爱生灵，即便遭嘲笑仍坚持正当之事。',
      ar: 'حماية الحياة والثبات على الحق رغم السخرية.',
      fr: 'Protéger la vie et rester droit malgré les moqueries.',
      pt: 'Proteger a vida e seguir correto mesmo sob zombaria.',
      de: 'Leben bewahren und trotz Spott das Richtige tun.',
      ja: '命を守り、嘲笑されても正しい行いを続けること。',
      ko: '생명을 지키고 조롱 속에서도 옳은 일을 이어가는 것.'
    },
    signatureWorks: {
      bn: ['নূহ (আ.)-এর নৌকা (মহাপ্লাবনের বিবরণ)'],
      en: ['Noah’s Ark narrative in scripture'],
      hi: ['नूह की नौका का आख्यान'],
      es: ['Relato del Arca de Noé'],
      ru: ['Предание о Ноевом ковчеге'],
      zh: ['诺亚方舟叙事'],
      ar: ['قصة سفينة نوح في الكتب السماوية'],
      fr: ['Récit de l’Arche de Noé'],
      pt: ['Narrativa da Arca de Noé'],
      de: ['Erzählung von der Arche Noah'],
      ja: ['ノアの方舟の物語'],
      ko: ['노아의 방주 이야기']
    },
    societalImpact: {
      bn: 'প্রাচীন মেসোপটেমিয়ার (যেমন গিলগামেশ মহাকাব্য) প্লাবন গল্পের সঙ্গে মিল থাকার কারণে এটি ধর্মতত্ত্ব ও বিশ্বসাহিত্যে বহু আলোচিত।',
      en: 'Compared alongside ancient Mesopotamian flood epics like Gilgamesh, it remains widely studied in religion and literature.',
      hi: 'गिलगमेश जैसे प्राचीन आख्यानों से तुलना के कारण यह साहित्य और धर्म में प्रमुख है।',
      es: 'Estudiado junto a relatos mesopotámicos como Gilgamesh en religión y literatura.',
      ru: 'Сравнивается с эпосом о Гильгамеше и занимает важное место в культуре.',
      zh: '常与《吉尔伽美什史诗》比较，在宗教学与文学中影响深远。',
      ar: 'تُدرس قصته بجانب ملاحم الطوفان الرافدية مثل جلجامش.',
      fr: 'Comparé à Gilgamesh, ce récit reste majeur en religion et littérature.',
      pt: 'Estudado junto a Gilgamesh em religião e literatura.',
      de: 'Im Vergleich mit Gilgamesch bleibt die Geschichte literarisch bedeutsam.',
      ja: '『ギルガメシュ叙事詩』と比較され、宗教と文学で広く論じられる。',
      ko: '『길가메시 서사시』와 비교되며 종교와 문학에서 널리 다뤄진다.'
    },
    relevanceToday: {
      bn: 'জলবায়ু পরিবর্তন, দুর্যোগ প্রস্তুতি ও পরিবেশ রক্ষার যুগে "নূহ (আ.)-এর নৌকা" আজও সতর্কতা ও দায়িত্বের শক্তিশালী রূপক।',
      en: 'In an era of extreme weather and biodiversity loss, the Ark endures as a metaphor for preparation and care for living species.',
      hi: 'जलवायु संकट के दौर में यह नौका तैयारी और जीव-रक्षा का सशक्त रूपक है।',
      es: 'Ante el cambio climático, el Arca sigue siendo metáfora de prevención y cuidado de la vida.',
      ru: 'В эпоху климатических вызовов Ковчег остаётся метафорой заботы о живой природе.',
      zh: '在气候变化与物种保护的今天，方舟仍是未雨绸缪与守护生命的隐喻。',
      ar: 'في زمن التغيرات المناخية، تظل السفينة رمزًا للاستعداد وحماية الحياة.',
      fr: 'Face au climat, l’Arche reste une métaphore de prévoyance et de protection du vivant.',
      pt: 'Diante das mudanças climáticas, a Arca segue metáfora de prevenção e cuidado ambiental.',
      de: 'Im Klimawandel bleibt die Arche ein Bild für Vorsorge und Artenschutz.',
      ja: '気候変動の時代、方舟は備えと生物多様性保護の比喩として生きている。',
      ko: '기후 변화 시대에도 방주는 대비와 생태 보전의 은유로 쓰인다.'
    },
    controversySummary: {
      bn: 'আধুনিক ভূতত্ত্ব সমগ্র পৃথিবীজুড়ে একসাথে মহাপ্লাবনের প্রমাণ পায়নি। বাইবেল ও কোরআনের বিবরণেও পার্থক্য আছে—কোরআনে তাঁর এক পুত্র নৌকায় উঠতে অস্বীকৃতি জানানোর কথা বলা হয়েছে।',
      en: 'Geology finds no evidence of a single global flood; scholars often connect flood stories to regional Mesopotamian floods. Quranic and biblical details also differ (such as the son refusing to board in the Quran).',
      hi: 'भूविज्ञान विश्वव्यापी एक साथ महाप्रलय की पुष्टि नहीं करता। कुरान और बाइबिल में भी कुछ अंतर हैं।',
      es: 'La geología no confirma un diluvio global único, y el Corán y la Biblia difieren en detalles.',
      ru: 'Геология не подтверждает всемирный потоп; детали в Библии и Коране различаются.',
      zh: '地质学不支持全球同时大洪水；圣经与古兰经细节也有不同。',
      ar: 'لا يثبت العلم طوفانًا عالميًا واحدًا، كما تختلف بعض تفاصيل القصة بين التوراة والقرآن.',
      fr: 'La géologie ne confirme pas de déluge mondial unique ; Bible et Coran divergent sur des détails.',
      pt: 'A geologia não confirma dilúvio global único; Bíblia e Alcorão diferem em detalhes.',
      de: 'Geologisch ist keine globale Flut belegt; Bibel und Koran unterscheiden sich im Detail.',
      ja: '地質学では世界同時大洪水は裏付けられておらず、聖書とクルアーンにも細部の違いがある。',
      ko: '지질학적으로 전 지구적 동시 홍수는 입증되지 않았고 성경·쿠란의 세부 내용도 다르다.'
    },
    timeline: [
      { year: 'Ancient Mesopotamia', event: { bn: 'গিলগামেশসহ প্রাচীন প্লাবন কাহিনিগুলোর প্রচলন।', en: 'Ancient Mesopotamian flood epics circulated.', hi: 'प्राचीन मेसोपोटामियाई प्रलय कथाएँ प्रचलित थीं।', es: 'Circulan relatos mesopotámicos de inundaciones.', ru: 'Появляются месопотамские сказания о потопе.', zh: '两河流域流传古老洪水史诗。', ar: 'تداول ملاحم الطوفان في بلاد الرافدين.', fr: 'Circulation des récits mésopotamiens du déluge.', pt: 'Circulam épicos mesopotâmicos do dilúvio.', de: 'Mesopotamische Flutgeschichten verbreiten sich.', ja: 'メソポタミアで古代洪水伝承が広まる。', ko: '메소포타미아 홍수 서사 전승.' } },
      { year: '1st millennium BCE', event: { bn: 'আদিপুস্তকে নোয়া ও প্লাবনের কাহিনি সংকলন।', en: 'Flood account compiled in the Book of Genesis.', hi: 'उत्पत्ति पुस्तक में प्रलय कथा का संकलन।', es: 'El relato se compila en el Génesis.', ru: 'Предание включено в Книгу Бытия.', zh: '洪水故事编入《创世记》。', ar: 'تدوين قصة الطوفان في سفر التكوين.', fr: 'Récit compilé dans la Genèse.', pt: 'Relato compilado no Gênesis.', de: 'Fluterzählung im Buch Genesis gesammelt.', ja: '『創世記』に洪水物語が編纂。', ko: '『창세기』에 홍수 이야기 편찬.' } },
      { year: '7th century CE', event: { bn: 'কোরআনে সূরা নূহসহ নূহ (আ.)-এর কাহিনি অবতীর্ণ।', en: 'Quranic narrative including Surah Nuh revealed.', hi: 'कुरान में सूरह नूह सहित वर्णन।', es: 'Relato coránico incluida la sura Nuh.', ru: 'В Коране ниспослана сура Нух.', zh: '《古兰经》包含努哈章记载。', ar: 'نزول قصة نوح بما فيها سورة نوح في القرآن.', fr: 'Récit coranique incluant la sourate Nouh.', pt: 'Narrativa corânica incluindo a sura Nuh.', de: 'Koranische Darstellung inkl. Sure Nuh.', ja: 'クルアーンにヌーフ章の記述。', ko: '쿠란에 누흐장 기록.' } }
    ],
    lessonsLearned: {
      bn: ['দুর্যোগ আসার আগেই প্রস্তুতি নেওয়া বুদ্ধিমানের কাজ।', 'ধৈর্য ও প্রাণীদের প্রতি যত্ন মানবিকতার পরিচয়।'],
      en: ['Prepare before disaster strikes, not after.', 'Patience and care for all living things endure.'],
      hi: ['विपत्ति से पहले तैयारी करना समझदारी है।', 'धैर्य और जीव-दया मानवीय गुण हैं।'],
      es: ['Prepararse antes del desastre es sabio.', 'La paciencia y el cuidado de la vida perduran.'],
      ru: ['К бедам лучше готовиться заранее.', 'Терпение и забота о живом важны всегда.'],
      zh: ['未雨绸缪胜于灾后补救。', '坚忍与爱护生命历久弥新。'],
      ar: ['الاستعداد قبل الكارثة حكمة.', 'الصبر والرفق بالكائنات قيمة إنسانية.'],
      fr: ['Mieux vaut prévenir la crise que la subir.', 'Patience et soin du vivant durent.'],
      pt: ['Preparar-se antes da crise é sabedoria.', 'Paciência e cuidado com a vida permanecem.'],
      de: ['Vorsorge vor der Krise ist klug.', 'Geduld und Fürsorge für Lebewesen bleiben wichtig.'],
      ja: ['災厄の前に備えることが賢明だ。', '忍耐と命への思いやりは変わらない価値。'],
      ko: ['재난이 오기 전에 대비하는 것이 지혜다.', '인내와 생명 존중은 오래가는 가치다.']
    },
    relatedPeople: {
      bn: ['ইব্রাহিম (আ.)', 'মুসা (আ.)'],
      en: ['Abraham', 'Moses'],
      hi: ['इब्राहीम', 'मूसा'],
      es: ['Abraham', 'Moisés'],
      ru: ['Авраам', 'Моисей'],
      zh: ['亚伯拉罕', '摩西'],
      ar: ['إبراهيم عليه السلام', 'موسى عليه السلام'],
      fr: ['Abraham', 'Moïse'],
      pt: ['Abraão', 'Moisés'],
      de: ['Abraham', 'Mose'],
      ja: ['アブラハム', 'モーセ'],
      ko: ['아브라함', '모세']
    },
    relatedBooks: {
      bn: ['আদিপুস্তক', 'পবিত্র কোরআন (সূরা নূহ)'],
      en: ['Book of Genesis', 'The Quran (Surah Nuh)'],
      hi: ['उत्पत्ति पुस्तक', 'क़ुरआन (सूरह नूह)'],
      es: ['Génesis', 'El Corán (Sura Nuh)'],
      ru: ['Книга Бытия', 'Коран (сура Нух)'],
      zh: ['《创世记》', '《古兰经》（努哈章）'],
      ar: ['سفر التكوين', 'القرآن الكريم (سورة نوح)'],
      fr: ['Genèse', 'Le Coran (sourate Nouh)'],
      pt: ['Gênesis', 'Alcorão (Sura Nuh)'],
      de: ['Genesis', 'Koran (Sure Nuh)'],
      ja: ['『創世記』', '『クルアーン』（ヌーフ章）'],
      ko: ['『창세기』', '『쿠란』(누흐장)']
    },
    relatedTopics: {
      bn: ['মহাপ্লাবনের আখ্যান', 'প্রাচীন মেসোপটেমিয়া', 'নবীগণের ইতিহাস'],
      en: ['Flood Narratives', 'Ancient Mesopotamia', 'Abrahamic Tradition'],
      hi: ['महाप्रलय आख्यान', 'प्राचीन मेसोपोटामिया', 'इब्राहीमी परंपरा'],
      es: ['Relatos del diluvio', 'Antigua Mesopotamia', 'Tradición abrahámica'],
      ru: ['Сказания о потопе', 'Древняя Месопотамия', 'Авраамическая традиция'],
      zh: ['洪水叙事', '古美索不达米亚', '亚伯拉罕传统'],
      ar: ['روايات الطوفان', 'بلاد الرافدين القديمة', 'التراث الإبراهيمي'],
      fr: ['Récits du déluge', 'Mésopotamie antique', 'Tradition abrahamique'],
      pt: ['Narrativas do dilúvio', 'Antiga Mesopotâmia', 'Tradição abraâmica'],
      de: ['Flutgeschichten', 'Altes Mesopotamien', 'Abrahamitische Tradition'],
      ja: ['洪水伝承', '古代メソポタミア', 'アブラハムの伝統'],
      ko: ['홍수 설화', '고대 메소포타미아', '아브라함 전통']
    },
    sources: [
      { title: 'Noah — Biblical Figure', authorOrOrg: 'Encyclopædia Britannica', url: 'https://www.britannica.com/topic/Noah', verifiedDate: VDATE, note: { bn: 'আদিপুস্তক ও প্রাচীন প্লাবন কাহিনির পটভূমি যাচাইকৃত।', en: 'Verified biblical and comparative flood context.' } },
      { title: 'Noah — Overview', authorOrOrg: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Noah', verifiedDate: VDATE, note: { bn: 'ইহুদি, খ্রিস্টান ও ইসলামি বিবরণের পার্থক্য যাচাইকৃত।', en: 'Cross-checked scriptural differences and geology notes.' } }
    ]
  },

  'pers-david': {
    archetype: 'political_leader',
    isLiving: false,
    openingHook: {
      bn: 'একজন তরুণ রাখাল, হাতে শুধু একটি পাথর-নিক্ষেপের ফিতা, অথচ তাঁকে মনে রাখা হয়েছে একই সঙ্গে যোদ্ধা, জেরুজালেমের রাজা এবং হাজারো প্রার্থনা-কবিতার প্রেরণা হিসেবে। তিনি দাউদ (আ.) বা ডেভিড।',
      en: 'Remembered as a young shepherd facing a giant with a sling, David also became a king, a city-builder, and a voice behind enduring sacred poetry.',
      hi: 'गोफन लिए युवा चरवाहे से लेकर राजा और भजन-कवि तक—दाऊद को साहस और काव्य दोनों के लिए याद किया जाता है।',
      es: 'Recordado como joven pastor con una honda, David llegó a ser rey, constructor de Jerusalén y voz de los Salmos.',
      ru: 'Запомнившись пастухом с пращой, Давид стал царём, основателем столицы в Иерусалиме и поэтом Псалмов.',
      zh: '从手执机弦的牧羊少年到定都耶路撒冷的君王与诗人，大卫以勇气与圣咏留名。',
      ar: 'من راعٍ شاب إلى ملك وقائد وشاعر للزبور والمزامير—ذلك هو داود عليه السلام.',
      fr: 'D’abord jeune berger muni d’une fronde, David devint roi, fondateur de Jérusalem et poète des Psaumes.',
      pt: 'Lembrado como jovem pastor com funda, Davi tornou-se rei, líder de Jerusalém e poeta dos Salmos.',
      de: 'Vom jungen Hirten mit Schleuder wurde David König, Gründer der Hauptstadt Jerusalem und Dichter der Psalmen.',
      ja: '石投げ紐を持つ羊飼いから王・エルサレムの建設者・詩篇の詩人として記憶されるのがダビデである。',
      ko: '물매를 든 목동에서 왕과 예루살렘의 중심을 세운 시인으로 기억되는 인물이 다윗이다.'
    },
    whyImportant: {
      bn: 'জেরুজালেমকে কেন্দ্র হিসেবে গড়ে তোলা এবং যাবুর/গীতসংহিতা প্রার্থনা-কাব্যের সঙ্গে জড়িত থাকায় তিনি ধর্ম, সাহিত্য ও ইতিহাসে গুরুত্বপূর্ণ।',
      en: 'His link to Jerusalem and the Psalms gives him lasting weight across religion, poetry, and Near Eastern history.',
      hi: 'यरुशलम और भजन-परंपरा (ज़बूर) से जुड़ाव उन्हें धर्म और साहित्य में महत्वपूर्ण बनाता है।',
      es: 'Su vínculo con Jerusalén y los Salmos le da peso en religión, poesía e historia.',
      ru: 'Связь с Иерусалимом и Псалмами делает его значимым для религии и культуры.',
      zh: '他与耶路撒冷及《诗篇》的关联使其在宗教、文学与史上影响深远。',
      ar: 'يمنحه ارتباطه بالقدس والزبور مكانة بارزة في الدين والشعر والتاريخ.',
      fr: 'Son lien avec Jérusalem et les Psaumes marque la religion, la poésie et l’histoire.',
      pt: 'Seu vínculo com Jerusalém e os Salmos marca religião, poesia e história.',
      de: 'Seine Verbindung zu Jerusalem und den Psalmen prägt Religion, Lyrik und Geschichte.',
      ja: 'エルサレムと詩篇との結びつきが宗教・文学・歴史に大きな重みを与える。',
      ko: '예루살렘과 시편의 연결이 종교·문학·역사에 깊은 비중을 남겼다.'
    },
    lifeStory: {
      bn: 'ধর্মীয় বিবরণ অনুযায়ী তিনি বেথলেহেমের এক তরুণ রাখাল ছিলেন। গোলিয়াথ (জালুত)-কে পরাজিত করে তিনি খ্যাতি পান এবং পরে রাজা হন।\n\nতিনি জেরুজালেমকে রাজধানী করেন এবং ইসরায়েল ও যিহূদাকে একত্র করেন। তাঁর নামে যাবুর বা গীতসংহিতার অনেক প্রার্থনা-গীত পরিচিত।',
      en: 'Scripture introduces him as a young shepherd from Bethlehem who gained fame after defeating Goliath (Jalut) and later became king.\n\nHe established Jerusalem as his capital and united Israel and Judah, while tradition links him with the Psalms (Zabur).',
      hi: 'धार्मिक विवरणों के अनुसार बेथलेहम के इस चरवाहे ने गोलियाथ (जालूत) को हराया और बाद में राजा बने।\n\nउन्होंने यरुशलम को राजधानी बनाया और भजन (ज़बूर) परंपरा से जुड़े।',
      es: 'Según los textos, era un pastor de Belén que venció a Goliat y llegó a ser rey.\n\nFijó la capital en Jerusalén y quedó unido a la tradición de los Salmos.',
      ru: 'По писаниям, пастух из Вифлеема победил Голиафа и стал царём.\n\nОн сделал Иерусалим столицей и связан с Псалмами (Забуром).',
      zh: '经典记载这位伯利恒牧羊人击败歌利亚后成为君王。\n\n他定都耶路撒冷，统一以色列与犹大，并与《诗篇》传统相连。',
      ar: 'تذكر النصوص أنه هزم جالوت ثم أصبح ملكًا.\n\nاتخذ القدس عاصمة وارتبط بالزبور والمزامير.',
      fr: 'D’après les textes, le berger de Bethléem vainquit Goliath et devint roi.\n\nIl fit de Jérusalem sa capitale et fut associé aux Psaumes.',
      pt: 'Segundo os textos, o pastor de Belém venceu Golias e virou rei.\n\nFez de Jerusalém capital e ligou-se aos Salmos.',
      de: 'Nach den Texten besiegte der Hirte aus Bethlehem Goliat und wurde König.\n\nEr machte Jerusalem zur Hauptstadt und ist mit den Psalmen verbunden.',
      ja: '経典ではゴリアテを倒して王になったベツレヘムの羊飼いとして語られる。\n\nエルサレムを都とし、詩篇（ザブール）の伝統と結びつく。',
      ko: '경전은 베들레헴의 목동이 골리앗을 이기고 왕이 되었다고 전한다.\n\n예루살렘을 수도로 삼고 시편(자부르) 전통과 연결된다.'
    },
    worldview: {
      bn: 'ক্ষমতার মাঝেও বিনয় ও কৃতজ্ঞতা বজায় রাখা—এবং ভুল হলে স্রষ্টার কাছে ফিরে আসা।',
      en: 'Holding gratitude and humility inside authority—and turning back when wrong.',
      hi: 'सत्ता में भी विनम्रता व कृतज्ञता बनाए रखना और गलती पर लौट आना।',
      es: 'Mantener gratitud y humildad en el poder y corregirse ante el error.',
      ru: 'Сохранять благодарность и смирение во власти и исправлять ошибки.',
      zh: '身处高位仍怀感恩与谦卑，有错便及时悔改。',
      ar: 'الحفاظ على الشكر والتواضع في السلطة والرجوع إلى الحق عند الخطأ.',
      fr: 'Garder humilité et gratitude dans le pouvoir et se corriger.',
      pt: 'Manter gratidão e humildade no poder e reconhecer erros.',
      de: 'In der Macht dankbar und demütig bleiben und Fehler korrigieren.',
      ja: '権力にあっても感謝と謙虚さを保ち、過ちから立ち返ること。',
      ko: '권력 속에서도 감사와 겸손을 지키고 잘못에서 돌이키는 것.'
    },
    signatureWorks: {
      bn: ['যাবুর / গীতসংহিতা (প্রার্থনা-গীতির ঐতিহ্য)', 'জেরুজালেমকে রাজধানী হিসেবে প্রতিষ্ঠা'],
      en: ['Association with the Psalms (Zabur)', 'Establishing Jerusalem as royal capital'],
      hi: ['ज़बूर / भजन परंपरा', 'यरुशलम को राजधानी बनाना'],
      es: ['Tradición de los Salmos (Zabur)', 'Jerusalén como capital'],
      ru: ['Традиция Псалмов (Забур)', 'Иерусалим как столица'],
      zh: ['《诗篇》（扎布尔）传统', '定都耶路撒冷'],
      ar: ['الزبور / المزامير', 'اتخاذ القدس عاصمة'],
      fr: ['Tradition des Psaumes', 'Jérusalem comme capitale'],
      pt: ['Tradição dos Salmos', 'Jerusalém como capital'],
      de: ['Tradition der Psalmen', 'Jerusalem als Hauptstadt'],
      ja: ['詩篇（ザブール）の伝統', 'エルサレムの都化'],
      ko: ['시편(자부르) 전통', '예루살렘 수도화']
    },
    societalImpact: {
      bn: 'প্রার্থনা, শোক ও আশার গান হিসেবে গীতসংহিতা আজও বিশ্বের কোটি কোটি মানুষের ধর্মীয় জীবনে পঠিত হয়।',
      en: 'The Psalms remain among the most read and sung devotional texts worldwide.',
      hi: 'भजन-साहित्य (ज़बूर) आज भी विश्वभर में प्रार्थना व गायन में पढ़ा जाता है।',
      es: 'Los Salmos siguen siendo de los textos devocionales más leídos y cantados.',
      ru: 'Псалмы остаются одними из самых читаемых молитвенных текстов мира.',
      zh: '《诗篇》至今仍是全球诵读最广的宗教诗歌之一。',
      ar: 'تظل المزامير من أكثر النصوص التعبدية قراءة وإنشادًا.',
      fr: 'Les Psaumes figurent parmi les textes les plus lus et chantés.',
      pt: 'Os Salmos seguem entre os textos devocionais mais lidos.',
      de: 'Die Psalmen zählen zu den meistgelesenen Gebetstexten weltweit.',
      ja: '詩篇は今日も世界で最も広く読まれ歌われる祈りの詩の一つ。',
      ko: '시편은 지금도 세계에서 가장 널리 읽히고 불리는 기도 시 중 하나다.'
    },
    relevanceToday: {
      bn: 'শাসক হলেও জবাবদিহি ও আত্মসমালোচনার প্রয়োজন আছে—দাউদ (আ.)-এর কাহিনি আজও নেতৃত্বের সেই নীতি মনে করিয়ে দেয়।',
      en: 'His story still frames debates about humility, music, and accountable leadership.',
      hi: 'उनकी कथा आज भी सत्ता में जवाबदेही और विनम्रता की याद दिलाती है।',
      es: 'Su historia sigue recordando la humildad y la rendición de cuentas en el liderazgo.',
      ru: 'Его история напоминает об ответственности и смирении правителя.',
      zh: '他的故事至今提醒人们：领袖也需要谦卑与问责。',
      ar: 'تذكّر قصته بأهمية المساءلة والتواضع في القيادة.',
      fr: 'Son récit rappelle l’importance de l’humilité et de la responsabilité chez un chef.',
      pt: 'Sua história lembra humildade e responsabilidade na liderança.',
      de: 'Seine Geschichte erinnert an Demut und Verantwortung in der Führung.',
      ja: '彼の物語は今も指導者の謙虚さと説明責任を思い起こさせる。',
      ko: '그의 이야기는 지금도 지도자의 겸손과 책임을 일깨운다.'
    },
    controversySummary: {
      bn: 'তেল দান শিলালিপিতে "হাউস অব ডেভিড"-এর উল্লেখ থাকলেও রাজ্যের আকার নিয়ে প্রত্নতাত্ত্বিক বিতর্ক আছে। এছাড়া বাইবেলে তাঁর ব্যক্তিগত ভুলের বিবরণ থাকলেও ইসলামি ঐতিহ্যে নবীদের নিষ্পাপতার কারণে সেটি ভিন্নভাবে দেখা হয়।',
      en: 'The Tel Dan stele confirms the “House of David” existed, though archaeologists debate his kingdom’s scale. Traditions also differ over biblical accounts of personal wrongdoing versus Islamic views on prophetic integrity.',
      hi: 'तेल दान शिलालेख से वंश की पुष्टि होती है, पर राज्य के आकार और बाइबिल-इस्लाम विवरणों पर अंतर है।',
      es: 'La estela de Tel Dan confirma la dinastía, pero se debate el tamaño del reino y los relatos morales.',
      ru: 'Стела Тель-Дан подтверждает династию, но размеры царства и моральные эпизоды трактуются по-разному.',
      zh: '特丹石碑印证“大卫家”，但王国规模及圣经与伊斯兰教对个人过失的观点不同。',
      ar: 'تثبت مسلة تل دان «بيت داود»، لكن حجم المملكة وتفسير الروايات يختلف بين التقاليد.',
      fr: 'La stèle de Tel Dan confirme la dynastie ; la taille du royaume et l’interprétation morale varient.',
      pt: 'A estela confirma a dinastia, mas o porte do reino e os relatos morais variam.',
      de: 'Die Stele bestätigt die Dynastie, doch Reichsgröße und moralische Deutung unterscheiden sich.',
      ja: '碑文は王朝の存在を示すが規模には諸説あり、道徳的記述の解釈も宗教間で異なる。',
      ko: '비석은 왕조를 뒷받침하나 규모와 도덕적 일화 해석은 전통별로 다르다.'
    },
    timeline: [
      { year: 'c. 1000 BCE', event: { bn: 'প্রচলিত বিবরণে দাউদ (আ.)-এর রাজত্বকাল।', en: 'Traditional reign of King David.', hi: 'पारंपरिक शासनकाल।', es: 'Reinado tradicional de David.', ru: 'Традиционное правление Давида.', zh: '传统记载的大卫统治时期。', ar: 'العهد التقليدي لحكم داود.', fr: 'Règne traditionnel de David.', pt: 'Reinado tradicional de Davi.', de: 'Traditionelle Regierungszeit Davids.', ja: 'ダビデの伝承上の治世。', ko: '다윗의 전승상 통치기.' } },
      { year: 'c. 9th c. BCE', event: { bn: 'তেল দান শিলালিপিতে "হাউস অব ডেভিড"-এর প্রাচীনতম বহিঃস্থ উল্লেখ।', en: 'Earliest external mention (“House of David”) on Tel Dan stele.', hi: 'तेल दान शिलालेख पर "हाउस ऑफ़ डेविड" का उल्लेख।', es: 'Mención de la «Casa de David» en la estela de Tel Dan.', ru: 'Упоминание «Дома Давида» на стеле Тель-Дан.', zh: '特丹石碑出现“大卫家”外部记载。', ar: 'أول ذكر خارجي لـ«بيت داود» على مسلة تل دان.', fr: 'Mention de la « Maison de David » sur la stèle de Tel Dan.', pt: 'Menção à «Casa de Davi» na estela de Tel Dan.', de: 'Erwähnung „Haus Davids“ auf der Tel-Dan-Stele.', ja: 'テル・ダン碑文に「ダビデの家」が登場。', ko: '텔 단 비석에 ‘다윗의 집’ 기록.' } },
      { year: '7th century CE', event: { bn: 'কোরআনে দাউদ (আ.) ও যাবুরের উল্লেখ।', en: 'Quranic references to Dawud and the Zabur.', hi: 'कुरान में दाऊद और ज़बूर का उल्लेख।', es: 'Referencias coránicas a Dawud y el Zabur.', ru: 'Упоминания Дауда и Забура в Коране.', zh: '《古兰经》提及达乌德与《扎布尔》。', ar: 'ذكر داود والزبور في القرآن الكريم.', fr: 'Mentions de Daoud et du Zabur dans le Coran.', pt: 'Menções a Dawud e Zabur no Alcorão.', de: 'Erwähnung Dawuds und des Zabur im Koran.', ja: 'クルアーンにダーウードとザブールの記述。', ko: '쿠란에 다우드와 자부르 언급.' } }
    ],
    lessonsLearned: {
      bn: ['সাহস শুধু শারীরিক শক্তিতে নয়, স্থির মনে ও বিচক্ষণতায়ও থাকে।', 'কৃতজ্ঞতা ও বিনয় ক্ষমতার সবচেয়ে বড় ভারসাম্য।'],
      en: ['Courage rests on composure as well as strength.', 'Gratitude and humility keep authority grounded.'],
      hi: ['साहस केवल बल में नहीं, शांत विवेक में भी है।', 'कृतज्ञता और विनम्रता सत्ता को संतुलित रखती हैं।'],
      es: ['La valentía nace tanto de la calma como de la fuerza.', 'La gratitud equilibra el poder.'],
      ru: ['Смелость — это и выдержка, а не только сила.', 'Благодарность и смирение удерживают власть в рамках.'],
      zh: ['勇气不仅在于力量，更在于沉着。', '感恩与谦卑使权力保持平衡。'],
      ar: ['الشجاعة في الثبات والحكمة لا القوة وحدها.', 'الشكر والتواضع يضبطان السلطة.'],
      fr: ['Le courage repose sur le sang-froid autant que la force.', 'Gratitude et humilité équilibrent le pouvoir.'],
      pt: ['Coragem vem de calma e força.', 'Gratidão e humildade equilibram o poder.'],
      de: ['Mut braucht Ruhe ebenso wie Kraft.', 'Dankbarkeit und Demut halten Macht im Gleichgewicht.'],
      ja: ['勇気は力だけでなく冷静さにも宿る。', '感謝と謙虚さが権力を整える。'],
      ko: ['용기는 힘뿐 아니라 침착함에서도 나온다.', '감사와 겸손이 권력의 균형을 잡는다.']
    },
    relatedPeople: {
      bn: ['সুলাইমান (আ.)', 'মুসা (আ.)'],
      en: ['Solomon', 'Moses'],
      hi: ['सुलैमान', 'मूसा'],
      es: ['Salomón', 'Moisés'],
      ru: ['Соломон', 'Моисей'],
      zh: ['所罗门', '摩西'],
      ar: ['سليمان عليه السلام', 'موسى عليه السلام'],
      fr: ['Salomon', 'Moïse'],
      pt: ['Salomão', 'Moisés'],
      de: ['Salomon', 'Mose'],
      ja: ['ソロモン', 'モーセ'],
      ko: ['솔로몬', '모세']
    },
    relatedBooks: {
      bn: ['যাবুর ও সামসংগীত', 'পবিত্র কোরআন'],
      en: ['Book of Psalms', 'The Quran'],
      hi: ['भजन संहिता (ज़बूर)', 'क़ुरआन'],
      es: ['Salmos', 'El Corán'],
      ru: ['Псалтирь', 'Коран'],
      zh: ['《诗篇》', '《古兰经》'],
      ar: ['المزامير / الزبور', 'القرآن الكريم'],
      fr: ['Psaumes', 'Le Coran'],
      pt: ['Salmos', 'Alcorão'],
      de: ['Psalmen', 'Koran'],
      ja: ['『詩篇』', '『クルアーン』'],
      ko: ['『시편』', '『쿠란』']
    },
    relatedTopics: {
      bn: ['জেরুজালেম', 'যাবুর ও প্রার্থনা-সাহিত্য', 'নবীগণের ইতিহাস'],
      en: ['Jerusalem', 'Psalms', 'Biblical & Quranic History'],
      hi: ['यरुशलम', 'ज़बूर', 'प्राचीन इज़राइल'],
      es: ['Jerusalén', 'Salmos', 'Antiguo Israel'],
      ru: ['Иерусалим', 'Псалмы', 'Древний Израиль'],
      zh: ['耶路撒冷', '诗篇', '古以色列'],
      ar: ['القدس', 'الزبور والمزامير', 'تاريخ الأنبياء'],
      fr: ['Jérusalem', 'Psaumes', 'Israël antique'],
      pt: ['Jerusalém', 'Salmos', 'Antigo Israel'],
      de: ['Jerusalem', 'Psalmen', 'Altes Israel'],
      ja: ['エルサレム', '詩篇', '古代イスラエル'],
      ko: ['예루살렘', '시편', '고대 이스라엘']
    },
    sources: [
      { title: 'David — King of Israel', authorOrOrg: 'Encyclopædia Britannica', url: 'https://www.britannica.com/biography/David', verifiedDate: VDATE, note: { bn: 'জেরুজালেম, তেল দান শিলালিপি ও ঐতিহাসিক প্রেক্ষাপট যাচাইকৃত।', en: 'Verified historical overview and Tel Dan context.' } },
      { title: 'David — Overview', authorOrOrg: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/David', verifiedDate: VDATE, note: { bn: 'বাইবেল ও ইসলামি বিবরণের পার্থক্য যাচাইকৃত।', en: 'Cross-checked scriptural differences.' } }
    ]
  },

  'pers-solomon': {
    archetype: 'political_leader',
    isLiving: false,
    openingHook: {
      bn: 'প্রচলিত কাহিনি বলে, তরুণ রাজা সুলাইমানকে যখন যা ইচ্ছা চাওয়ার সুযোগ দেওয়া হলো, তখন তিনি সোনা বা দীর্ঘায়ু চাননি—চেয়েছিলেন ন্যায়বিচার করার প্রজ্ঞা। সেই গল্পই তাঁকে বিশ্বজুড়ে সুবিচারের প্রতীক বানিয়েছে।',
      en: 'In sacred tradition, when young King Solomon could ask for anything, he asked neither for gold nor long life—he asked for wisdom to judge fairly.',
      hi: 'परंपरा के अनुसार युवा सुलैमान ने धन या लंबी आयु नहीं, बल्कि निष्पक्ष न्याय का विवेक माँगा।',
      es: 'En la tradición, cuando Salomón pudo pedir cualquier cosa, eligió sabiduría para juzgar con justicia.',
      ru: 'По преданию, молодой Соломон попросил не богатства и долголетия, а мудрости для справедливого суда.',
      zh: '传统记载，年轻的所罗门不求财富或长寿，而求公正裁决的智慧。',
      ar: 'في التراث، حين خُيّر سليمان الشاب طلب الحكمة للحكم بالعدل لا مجرد المال.',
      fr: 'Selon la tradition, Salomon demanda la sagesse pour juger avec justice plutôt que l’or.',
      pt: 'Na tradição, Salomão pediu sabedoria para julgar com justiça em vez de riqueza.',
      de: 'Der Überlieferung nach bat Salomon um Weisheit für gerechtes Urteil statt um Gold.',
      ja: '伝承では、若きソロモンは富や長寿ではなく公正に裁く知恵を求めた。',
      ko: '전승에서 젊은 솔로몬은 황금이나 장수 대신 공정하게 판결할 지혜를 구했다.'
    },
    whyImportant: {
      bn: 'জেরুজালেমের প্রথম মন্দির নির্মাণের ঐতিহ্য এবং প্রজ্ঞাময় বিচারের আদর্শ হিসেবে তিনি ইহুদি, খ্রিস্টান ও ইসলামি ঐতিহ্যে গভীরভাবে সম্মানিত।',
      en: 'Remembered for the First Temple tradition, trade diplomacy, and wise judgment across three major faiths.',
      hi: 'प्रथम मंदिर, व्यापार और विवेकपूर्ण न्याय के आदर्श के रूप में वे तीनों धर्मों में सम्मानित हैं।',
      es: 'Venerado por el Primer Templo, el comercio y su fama de sabio juez.',
      ru: 'Почитается за Первый Храм, торговлю и образ мудрого судьи.',
      zh: '因第一圣殿传统、商贸外交与明智裁决在三大宗教中备受尊崇。',
      ar: 'يحظى بمكانة رفيعة لبناء الهيكل الأول والتجارة وسمعة الحكم العادل.',
      fr: 'Honoré pour le Premier Temple, le commerce et la sagesse judiciaire.',
      pt: 'Reverenciado pelo Primeiro Templo, comércio e sabedoria no julgar.',
      de: 'Für den Ersten Tempel, Handel und kluge Rechtsprechung hochgeachtet.',
      ja: '第一神殿・交易・賢明な裁きの象徴として3つの宗教で敬われる。',
      ko: '제1성전·무역·지혜로운 판결의 상징으로 세 종교에서 존경받는다.'
    },
    lifeStory: {
      bn: 'দাউদ (আ.)-এর পুত্র হিসেবে তিনি খ্রি.পূ. ১০ম শতকে রাজা হন বলে প্রচলিত বিবরণে এসেছে। তিনি বাণিজ্য পথ প্রসারিত করেন এবং জেরুজালেমে প্রথম মন্দির নির্মাণ করেন।\n\nসাবার রানীর সাথে তাঁর সাক্ষাতের গল্পটি বহু সংস্কৃতিতে ছড়িয়ে পড়েছে। তাঁর মৃত্যুর পরই রাজ্য উত্তর (ইসরায়েল) ও দক্ষিণ (যিহূদা)—এই দুই ভাগে বিভক্ত হয়ে যায়।',
      en: 'Son of David, Solomon traditionally reigned in the 10th century BCE, expanding regional trade and building the First Temple in Jerusalem.\n\nHis encounter with the Queen of Sheba became famous across cultures. After his death, tensions divided the realm into Israel and Judah.',
      hi: 'दाऊद के पुत्र सुलैमान ने 10वीं सदी ई.पू. में व्यापार बढ़ाया और पहला मंदिर बनवाया।\n\nशीबा की रानी से भेंट प्रसिद्ध हुई। उनके निधन के बाद राज्य दो हिस्सों में बँट गया।',
      es: 'Hijo de David, reinó tradicionalmente en el siglo X a. C., impulsó el comercio y edificó el Primer Templo.\n\nTras su muerte el reino se dividió en Israel y Judá.',
      ru: 'Сын Давида, он по традиции правил в X в. до н. э., развивал торговлю и возвёл Первый Храм.\n\nПосле его смерти царство разделилось на Израиль и Иудею.',
      zh: '作为大卫之子，他传统上于公元前10世纪在位，拓展贸易并建第一圣殿。\n\n他逝世后王国分裂为以色列与犹大。',
      ar: 'خلف داود في القرن العاشر ق.م وفق التقاليد، ونمّى التجارة وبنى الهيكل الأول.\n\nوبعد وفاته انقسمت المملكة إلى إسرائيل ويهوذا.',
      fr: 'Fils de David, il régna au Xe s. av. J.-C., étendit le commerce et bâtit le Premier Temple.\n\nÀ sa mort, le royaume se divisa en Israël et Juda.',
      pt: 'Filho de Davi, expandiu o comércio e ergueu o Primeiro Templo.\n\nApós sua morte, o reino dividiu-se em Israel e Judá.',
      de: 'Als Sohn Davids baute er Handel aus und errichtete den Ersten Tempel.\n\nNach seinem Tod zerfiel das Reich in Israel und Juda.',
      ja: 'ダビデの子として交易を広げ第一神殿を建てたとされる。\n\n死後、王国はイスラエルとユダに分かれた。',
      ko: '다윗의 아들로서 무역을 넓히고 제1성전을 세웠다고 전해진다.\n\n사후 왕국은 이스라엘과 유다로 갈라졌다.'
    },
    worldview: {
      bn: 'ক্ষমতার চেয়ে প্রজ্ঞা ও ন্যায়বিচারকে বড় মনে করা এবং মানুষের সমস্যা মনোযোগ দিয়ে শোনা।',
      en: 'Placing wisdom and fair hearing above raw wealth or force.',
      hi: 'धन या बल से ऊपर विवेक और निष्पक्ष सुनवाई को रखना।',
      es: 'Anteponer la sabiduría y el juicio justo al poder bruto.',
      ru: 'Ставить мудрость и справедливый суд выше богатства.',
      zh: '重智慧与公正倾听，胜过财富与强权。',
      ar: 'تقديم الحكمة والعدل والاستماع على الثروة والقوة.',
      fr: 'Placer sagesse et écoute juste au-dessus des richesses.',
      pt: 'Colocar sabedoria e escuta justa acima da riqueza.',
      de: 'Weisheit und faires Zuhören über Reichtum und Gewalt stellen.',
      ja: '富や力より知恵と公正な耳を重んじること。',
      ko: '재물이나 힘보다 지혜와 공정한 경청을 앞세우는 것.'
    },
    signatureWorks: {
      bn: ['জেরুজালেমে প্রথম মন্দির (প্রচলিত বিবরণ)', 'হিতোপদেশ ধারার প্রজ্ঞা-সাহিত্য'],
      en: ['First Temple in Jerusalem (traditional account)', 'Association with Proverbs and wisdom texts'],
      hi: ['यरुशलम का प्रथम मंदिर', 'नीतिवचन (प्रोवर्ब्स) परंपरा'],
      es: ['Primer Templo de Jerusalén', 'Literatura sapiencial (Proverbios)'],
      ru: ['Первый Храм в Иерусалиме', 'Книга Притчей и традиция мудрости'],
      zh: ['耶路撒冷第一圣殿（传统记述）', '《箴言》智慧文学'],
      ar: ['الهيكل الأول في القدس', 'أدب الحكمة والأمثال'],
      fr: ['Premier Temple de Jérusalem', 'Textes de sagesse (Proverbes)'],
      pt: ['Primeiro Templo de Jerusalém', 'Literatura de sabedoria (Provérbios)'],
      de: ['Erster Tempel in Jerusalem', 'Weisheitsliteratur (Sprichwörter)'],
      ja: ['エルサレム第一神殿（伝承）', '『箴言』の知恵文学'],
      ko: ['예루살렘 제1성전(전승)', '『잠언』 지혜 문학']
    },
    societalImpact: {
      bn: 'আইন ও বিচারে "সলোমনিক প্রজ্ঞা" শব্দবন্ধটি আজও নিরপেক্ষ মীমাংসার উদাহরণ হিসেবে ব্যবহৃত হয়।',
      en: 'Even today, “Solomonic wisdom” describes thoughtful, fair resolution of tough disputes.',
      hi: 'आज भी कठिन विवाद सुलझाने में उनके विवेक का उदाहरण दिया जाता है।',
      es: 'La expresión «sabiduría salomónica» sigue usándose para resolver disputas con justicia.',
      ru: 'Выражение «соломоново решение» до сих пор означает мудрый компромисс.',
      zh: '“所罗门式的智慧”至今仍用以形容公平妥善化解难题。',
      ar: 'ما تزال «حكمة سليمان» مضرب مثل للفصل العادل في النزاعات.',
      fr: 'Un « jugement de Salomon » désigne encore une solution équitable.',
      pt: 'A «sabedoria salomônica» ainda descreve decisões justas.',
      de: 'Ein „salomonisches Urteil“ steht bis heute für faire Klugheit.',
      ja: '「ソロモンの知恵」は今も難しい紛争の公正な解決を指す言葉である。',
      ko: '‘솔로몬의 지혜’는 지금도 어려운 갈등을 공정히 푸는 비유로 쓰인다.'
    },
    relevanceToday: {
      bn: 'সমৃদ্ধি টিকিয়ে রাখতে ন্যায্য করব্যবস্থা ও ঐক্য জরুরি— তাঁর মৃত্যুর পর রাজ্যের বিভাজন সেই ঐতিহাসিক শিক্ষা মনে করিয়ে দেয়।',
      en: 'The division after his reign reminds leaders that unity depends on fair taxation and shared trust.',
      hi: 'उनके बाद राज्य का बँटना सिखाता है कि एकता के लिए न्यायपूर्ण कर और भरोसा ज़रूरी है।',
      es: 'La división posterior recuerda que la unidad exige tributos justos y confianza.',
      ru: 'Раскол после его смерти напоминает: единство держится на справедливых налогах и доверии.',
      zh: '他身后的分裂提醒后世：长久团结有赖公平赋税与彼此信任。',
      ar: 'يذكّر انقسام المملكة بعده بأن الوحدة تحتاج عدلًا ضريبيًا وثقة مشتركة.',
      fr: 'La division qui suivit rappelle que l’unité repose sur des impôts justes.',
      pt: 'A divisão após sua morte lembra que união exige tributos justos.',
      de: 'Die Teilung danach zeigt: Einheit braucht faire Lasten und Vertrauen.',
      ja: '死後の分裂は、統一には公正な税と信頼が不可欠だと教える。',
      ko: '사후 분열은 통합에 공정한 조세와 신뢰가 필요함을 보여 준다.'
    },
    controversySummary: {
      bn: 'খ্রি.পূ. ১০ম শতকের জেরুজালেমের আকার ও প্রথম মন্দিরের ধ্বংসাবশেষ নিয়ে প্রত্নতাত্ত্বিক বিতর্ক রয়েছে। বাইবেল তাঁর শেষ জীবনের করভার ও ভিন্ন উপাসনার সমালোচনা করে, তবে ইসলামি ঐতিহ্য তাঁকে আজীবন বিশ্বস্ত নবী হিসেবে দেখে।',
      en: 'No verified remains of the First Temple survive from the 10th century BCE. The Bible criticizes heavy taxes and late-life idolatry, whereas Islamic tradition views Solomon (Sulaiman) as faithful throughout.',
      hi: 'प्रथम मंदिर के प्रमाण सीमित हैं; बाइबिल और इस्लामी विवरणों में अंतिम वर्षों को लेकर अंतर है।',
      es: 'No quedan restos confirmados del Primer Templo, y Biblia e islam difieren sobre sus últimos años.',
      ru: 'Подтверждённых остатков Первого Храма нет; Библия и ислам расходятся в оценке поздних лет.',
      zh: '第一圣殿尚无确证遗迹；圣经与伊斯兰教对其晚年评价不同。',
      ar: 'لا توجد بقايا مؤكدة للهيكل الأول، وتختلف التوراة والإسلام في وصف أواخر أيامه.',
      fr: 'Aucun vestige confirmé du Premier Temple ; Bible et islam divergent sur la fin de son règne.',
      pt: 'Sem vestígios confirmados do templo; Bíblia e islã diferem sobre seus últimos anos.',
      de: 'Keine gesicherten Reste des Tempels; Bibel und Islam bewerten späte Jahre unterschiedlich.',
      ja: '第一神殿の確かな遺構はなく、晩年の評価も聖書とイスラームで分かれる。',
      ko: '확인된 성전 유적은 없으며, 말년 평가도 성경과 이슬람이 다르다.'
    },
    timeline: [
      { year: 'c. 10th c. BCE', event: { bn: 'প্রচলিত বিবরণে জেরুজালেমে রাজত্ব ও প্রথম মন্দির নির্মাণ।', en: 'Traditional reign and construction of the First Temple.', hi: 'पारंपरिक शासन और प्रथम मंदिर निर्माण।', es: 'Reinado tradicional y construcción del Primer Templo.', ru: 'Традиционное правление и Первый Храм.', zh: '传统记载在位并建第一圣殿。', ar: 'العهد التقليدي وبناء الهيكل الأول.', fr: 'Règne traditionnel et Premier Temple.', pt: 'Reinado tradicional e Primeiro Templo.', de: 'Traditionelle Herrschaft und Erster Tempel.', ja: '伝承上の治世と第一神殿建設。', ko: '전승상 통치와 제1성전 건립.' } },
      { year: 'c. 930 BCE', event: { bn: 'মৃত্যুর পর ইসরায়েল ও যিহূদা রাজ্যে বিভাজন।', en: 'Division into northern Israel and southern Judah.', hi: 'निधन के बाद इज़राइल और यहूदा में विभाजन।', es: 'División en Israel y Judá tras su muerte.', ru: 'Раздел на Израиль и Иудею.', zh: '死后分裂为以色列与犹大两国。', ar: 'انقسام المملكة إلى إسرائيل ويهوذا.', fr: 'Division en Israël et Juda.', pt: 'Divisão em Israel e Judá.', de: 'Teilung in Israel und Juda.', ja: 'イスラエルとユダへ分裂。', ko: '이스라엘과 유다로 분열.' } },
      { year: '7th century CE', event: { bn: 'কোরআনে সুলাইমান (আ.) ও সাবার রানীর বিবরণ।', en: 'Quranic accounts of Sulaiman and the Queen of Sheba.', hi: 'कुरान में सुलैमान और शीबा की रानी का वर्णन।', es: 'Relato coránico sobre Sulaimán y la Reina de Saba.', ru: 'Кораническое повествование о Сулеймане и царице Савской.', zh: '《古兰经》记述苏莱曼与示巴女王。', ar: 'ورود قصة سليمان وملكة سبأ في القرآن.', fr: 'Récit coranique sur Souleiman et la reine de Saba.', pt: 'Relato corânico sobre Sulaiman e a Rainha de Sabá.', de: 'Koranische Darstellung Sulaimans und der Königin von Saba.', ja: 'クルアーンにスライマーンとシバの女王の記述。', ko: '쿠란에 술라이만과 시바 여왕 기록.' } }
    ],
    lessonsLearned: {
      bn: ['ক্ষমতা ও সম্পদের চেয়ে ন্যায়বিচার করার প্রজ্ঞা বেশি মূল্যবান।', 'দীর্ঘমেয়াদি ঐক্য ধরে রাখতে ভারসাম্যপূর্ণ শাসন দরকার।'],
      en: ['Judgment matters more than splendor.', 'Unity lasts when burdens are shared fairly.'],
      hi: ['वैभव से अधिक महत्व निष्पक्ष विवेक का है।', 'एकता न्यायपूर्ण शासन से टिकती है।'],
      es: ['El buen juicio importa más que el lujo.', 'La unidad dura cuando las cargas son justas.'],
      ru: ['Мудрый суд важнее роскоши.', 'Единство держится на справедливости.'],
      zh: ['公正判断比奢华更珍贵。', '公平治理才能维持团结。'],
      ar: ['الحكمة في القضاء أغلى من الزينة.', 'الوحدة تدوم بعدالة توزيع الأعباء.'],
      fr: ['La sagesse vaut mieux que le faste.', 'L’unité tient grâce à l’équité.'],
      pt: ['Discernimento vale mais que luxo.', 'A união dura com justiça.'],
      de: ['Kluges Urteil zählt mehr als Prunk.', 'Einheit hält durch Fairness.'],
      ja: ['豪華さより公正な判断が大切だ。', '公平な統治が統一を保つ。'],
      ko: ['화려함보다 공정한 판단이 소중하다.', '공정함이 있어야 통합이 유지된다.']
    },
    relatedPeople: {
      bn: ['দাউদ (আ.)', 'হযরত মুহাম্মদ (সা.)'],
      en: ['David', 'Prophet Muhammad'],
      hi: ['दाऊद', 'पैगंबर मुहम्मद'],
      es: ['David', 'Mahoma'],
      ru: ['Давид', 'Мухаммед'],
      zh: ['大卫', '穆罕默德'],
      ar: ['داود عليه السلام', 'النبي محمد'],
      fr: ['David', 'Mahomet'],
      pt: ['Davi', 'Maomé'],
      de: ['David', 'Mohammed'],
      ja: ['ダビデ', 'ムハンマド'],
      ko: ['다윗', '무함마드']
    },
    relatedBooks: {
      bn: ['হিতোপদেশ', 'পবিত্র কোরআন'],
      en: ['Book of Proverbs', 'The Quran'],
      hi: ['नीतिवचन', 'क़ुरआन'],
      es: ['Proverbios', 'El Corán'],
      ru: ['Книга Притчей', 'Коран'],
      zh: ['《箴言》', '《古兰经》'],
      ar: ['سفر الأمثال', 'القرآن الكريم'],
      fr: ['Proverbes', 'Le Coran'],
      pt: ['Provérbios', 'Alcorão'],
      de: ['Sprichwörter', 'Koran'],
      ja: ['『箴言』', '『クルアーン』'],
      ko: ['『잠언』', '『쿠란』']
    },
    relatedTopics: {
      bn: ['প্রজ্ঞা ও বিচার', 'জেরুজালেমের প্রথম মন্দির', 'নবীগণের ইতিহাস'],
      en: ['Wisdom Literature', 'First Temple', 'Ancient Israel'],
      hi: ['ज्ञान साहित्य', 'प्रथम मंदिर', 'प्राचीन इज़राइल'],
      es: ['Literatura sapiencial', 'Primer Templo', 'Antiguo Israel'],
      ru: ['Мудрость', 'Первый Храм', 'Древний Израиль'],
      zh: ['智慧文学', '第一圣殿', '古以色列'],
      ar: ['أدب الحكمة', 'الهيكل الأول', 'تاريخ الأنبياء'],
      fr: ['Littérature de sagesse', 'Premier Temple', 'Israël antique'],
      pt: ['Literatura sapiencial', 'Primeiro Templo', 'Antigo Israel'],
      de: ['Weisheitsliteratur', 'Erster Tempel', 'Altes Israel'],
      ja: ['知恵文学', '第一神殿', '古代イスラエル'],
      ko: ['지혜 문학', '제1성전', '고대 이스라엘']
    },
    sources: [
      { title: 'Solomon — King of Israel', authorOrOrg: 'Encyclopædia Britannica', url: 'https://www.britannica.com/biography/Solomon', verifiedDate: VDATE, note: { bn: 'প্রথম মন্দির, সাবার রানী ও ঐতিহাসিক প্রেক্ষাপট যাচাইকৃত।', en: 'Verified First Temple and reign overview.' } },
      { title: 'Solomon — Overview', authorOrOrg: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Solomon', verifiedDate: VDATE, note: { bn: 'বাইবেল ও ইসলামি বিবরণের পার্থক্য যাচাইকৃত।', en: 'Cross-checked scriptural and archaeological notes.' } }
    ]
  }
};
