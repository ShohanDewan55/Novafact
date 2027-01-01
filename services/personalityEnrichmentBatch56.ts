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
 * Full 12-language deep enrichments and verified clickable source URLs for Batch 5 (4 religious figures)
 * and Batch 6 (7 innovators & wealth figures) — 11 figures total.
 */
export const BATCH_5_6_ENRICHMENTS: Record<string, Partial<PersonalityDeepProfile>> = {
  // Batch 5: Religious & Spiritual Figures (respectful separation of belief & historical record)
  'pers-muhammad': {
    worldview: {
      bn: 'ইসলামের মূল শিক্ষা অনুযায়ী এক আল্লাহর উপাসনা, ন্যায়বিচার, দুর্বল ও দরিদ্রদের অধিকার রক্ষা, সততা এবং নৈতিক জবাবদিহি ছিল তাঁর বার্তার কেন্দ্রবিন্দু।',
      en: 'In Islamic teaching, his message centered on strict monotheism, honesty, justice, care for the vulnerable, and personal moral accountability.',
      hi: 'इस्लामी शिक्षा के अनुसार एक ईश्वर की उपासना, ईमानदारी, न्याय और कमजोरों की सहायता उनके संदेश के केंद्र में थे।',
      es: 'En la enseñanza islámica, su mensaje se centró en el monoteísmo estricto, la honestidad, la justicia y el cuidado de los vulnerables.',
      ru: 'В исламской традиции его весть сосредоточена на единобожии, честности, справедливости и заботе о слабых.',
      zh: '在伊斯兰教义中，他的宣教核心是一神信仰、诚实公正、照顾弱者与道德责任。',
      ar: 'في التعاليم الإسلامية، تركّزت رسالته على التوحيد والصدق والعدالة ورعاية الضعفاء والمساءلة الأخلاقية.',
      fr: 'Dans l’enseignement islamique, son message met au centre le monothéisme, l’honnêteté, la justice et l’aide aux vulnérables.',
      pt: 'No ensinamento islâmico, sua mensagem focava monoteísmo, honestidade, justiça e cuidado com os vulneráveis.',
      de: 'In islamischer Lehre standen Monotheismus, Ehrlichkeit, Gerechtigkeit und Fürsorge für Schwache im Mittelpunkt.',
      ja: 'イスラームの教えでは、唯一神への信仰・誠実さ・公正・弱者への配慮が中心にある。',
      ko: '이슬람 가르침에서 그의 메시지는 유일신 신앙, 정직, 정의, 약자 보호를 중심으로 삼는다.'
    },
    signatureWorks: {
      bn: ['কুরআন (ইসলামে আল্লাহর প্রত্যাদেশ হিসেবে বিশ্বাস করা হয়)', 'মদিনা সনদ (বিভিন্ন সম্প্রদায়ের সহাবস্থানের চুক্তি)'],
      en: ['The Qur’an (believed by Muslims to be God’s revelation)', 'Constitution of Medina (inter-community pact)'],
      hi: ['क़ुरआन (इस्लाम में ईश्वरीय संदेश माना गया)', 'मदीना संधि (साझा समझौता)'],
      es: ['El Corán (revelación divina en el islam)', 'Constitución de Medina'],
      ru: ['Коран (откровение в исламе)', 'Мединская конституция'],
      zh: ['《古兰经》（伊斯兰教信仰的启示经典）', '麦地那宪章'],
      ar: ['القرآن الكريم (الوحي الإلهي في الإسلام)', 'صحيفة المدينة'],
      fr: ['Le Coran (révélation divine en islam)', 'Constitution de Médine'],
      pt: ['O Alcorão (revelação divina no islã)', 'Constituição de Medina'],
      de: ['Der Koran (göttliche Offenbarung im Islam)', 'Verfassung von Medina'],
      ja: ['『クルアーン』（イスラームの啓典）', 'メディナ憲章'],
      ko: ['『쿠란』(이슬람의 계시 경전)', '메디나 헌장']
    },
    societalImpact: {
      bn: 'আরবের বিচ্ছিন্ন গোত্রগুলোকে একত্র করে একটি নতুন ধর্মীয় ও সামাজিক ধারা গড়ে ওঠে, যা এক শতাব্দীর মধ্যেই মধ্যপ্রাচ্য থেকে স্পেন ও মধ্য এশিয়া পর্যন্ত ছড়িয়ে পড়ে এবং বিজ্ঞান ও সাহিত্যের সমৃদ্ধ ইতিহাস তৈরি করে।',
      en: 'He united fragmented Arabian tribes around a new community that, within a century, spanned from Spain to Central Asia and nourished rich traditions in law, literature, and science.',
      hi: 'अरब के बिखरे कबीलों को एक समुदाय में जोड़कर एक ऐसी परंपरा शुरू की जो एक सदी में स्पेन से मध्य एशिया तक फैली।',
      es: 'Unió tribus árabes en una comunidad que en un siglo se extendió desde España hasta Asia central.',
      ru: 'Объединив племена Аравии, он заложил традицию, за век охватившую земли от Испании до Центральной Азии.',
      zh: '他将分散的阿拉伯部落凝聚为统一社群，百年内传至西班牙与中亚并孕育了丰富学术文化。',
      ar: 'وحّد قبائل العرب المتفرقة في مجتمع امتد خلال قرن من الأندلس إلى آسيا الوسطى وأسهم في العلوم والآداب.',
      fr: 'Il unit les tribus d’Arabie en une communauté qui rayonna en un siècle de l’Espagne à l’Asie centrale.',
      pt: 'Uniu tribos árabes em uma comunidade que em um século alcançou da Espanha à Ásia Central.',
      de: 'Er einte zersplitterte Stämme Arabiens zu einer Gemeinschaft, die Wissenschaft, Recht und Literatur prägte.',
      ja: 'アラビアの部族を結び付け、1世紀のうちにスペインから中央アジアへ広がる文化圏を築いた。',
      ko: '아라비아 부족들을 통합해 한 세기 만에 스페인에서 중앙아시아까지 뻗은 문화와 학문의 토대를 열었다.'
    },
    relevanceToday: {
      bn: 'আজও বিশ্বের প্রায় দুইশো কোটির কাছাকাছি মুসলিমের দৈনন্দিন নৈতিকতা, প্রার্থনা ও সামাজিক জীবনে তাঁর শিক্ষা এবং মদিনা সনদের সহাবস্থানের আলোচনা প্রাসঙ্গিক।',
      en: 'Today, nearly two billion Muslims look to his ethical example in daily worship and charity, while historians still study the Constitution of Medina on pluralistic governance.',
      hi: 'आज भी विश्व के लगभग दो अरब मुसलमान अपने नैतिक जीवन और सेवा में उनकी शिक्षाओं का पालन करते हैं।',
      es: 'Hoy cerca de dos mil millones de musulmanes siguen su ejemplo ético, y el pacto de Medina sigue estudiándose.',
      ru: 'Сегодня почти два миллиарда мусульман ориентируются на его этический пример.',
      zh: '如今全球近二十亿穆斯林仍遵循其道德典范，麦地那宪章也常在多元共处研究中被提及。',
      ar: 'يستلهم قرابة ملياري مسلم اليوم قدوته الأخلاقية، ولا تزال صحيفة المدينة تُدرس في فكر التعايش.',
      fr: 'Près de deux milliards de musulmans suivent son exemple, et le pacte de Médine reste étudié.',
      pt: 'Quase dois bilhões de muçulmanos seguem seu exemplo ético e o pacto de Medina segue estudado.',
      de: 'Nahezu zwei Milliarden Muslime orientieren sich heute an seinem ethischen Vorbild.',
      ja: '今も約20億人のムスリムが日常の規範として仰ぎ、メディナ憲章は共存の史料として研究される。',
      ko: '오늘날 약 20억 무슬림이 그의 윤리적 모범을 따르며 메디나 헌장은 공존의 역사 사례로 연구된다.'
    },
    relatedPeople: { bn: ['হযরত ইব্রাহিম (আ.)', 'হযরত মুসা (আ.)', 'যীশু খ্রিষ্ট (ঈসা আ.)'], en: ['Abraham', 'Moses', 'Jesus'], hi: ['इब्राहीम', 'मूसा', 'ईसा मसीह'], es: ['Abraham', 'Moisés', 'Jesús'], ru: ['Авраам', 'Моисей', 'Иисус'], zh: ['亚伯拉罕', '摩西', '耶稣'], ar: ['إبراهيم', 'موسى', 'عيسى'], fr: ['Abraham', 'Moïse', 'Jésus'], pt: ['Abraão', 'Moisés', 'Jesus'], de: ['Abraham', 'Mose', 'Jesus'], ja: ['アブラハム', 'モーセ', 'イエス'], ko: ['아브라함', '모세', '예수'] },
    relatedBooks: { bn: ['কুরআন', 'সিরাত ইবনে ইসহাক'], en: ['The Qur’an', 'Sirat Rasul Allah'], hi: ['क़ुरआन'], es: ['El Corán'], ru: ['Коран'], zh: ['《古兰经》'], ar: ['القرآن الكريم'], fr: ['Le Coran'], pt: ['O Alcorão'], de: ['Der Koran'], ja: ['『クルアーン』'], ko: ['『쿠란』'] },
    relatedTopics: { bn: ['ইসলামের ইতিহাস', 'মদিনা সনদ'], en: ['History of Islam', 'Constitution of Medina'], hi: ['इस्लाम का इतिहास', 'मदीना संधि'], es: ['Historia del islam', 'Constitución de Medina'], ru: ['История ислама'], zh: ['伊斯兰教史'], ar: ['تاريخ الإسلام', 'صحيفة المدينة'], fr: ['Histoire de l’islam'], pt: ['História do islã'], de: ['Geschichte des Islam'], ja: ['イスラーム史'], ko: ['이슬람사'] },
    sources: [
      s('Muhammad — Prophet of Islam', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Muhammad', 'মক্কা, মদিনা ও ৬৩২ খ্রিষ্টাব্দে ইন্তেকাল যাচাইকৃত।', 'Verified Mecca, Medina, and 632 CE passing.'),
      s('Constitution of Medina', 'Encyclopædia Britannica', 'https://www.britannica.com/topic/Constitution-of-Medina', 'মদিনা সনদ ও প্রারম্ভিক সিরাত বিবরণ যাচাইকৃত।', 'Verified inter-community treaty and early context.')
    ]
  },

  'pers-moses': {
    worldview: {
      bn: 'ইহুদি, খ্রিষ্টান ও ইসলাম—তিনটি প্রধান ধর্মেই মুসা (আ.)-এর শিক্ষার মূল ভিত্তি হলো এক আল্লাহর প্রতি আনুগত্য, দাসত্ব থেকে মুক্তি এবং নৈতিক ও সামাজিক আইনের অনুসরণ।',
      en: 'Across Judaism, Christianity, and Islam, Moses symbolizes liberation from oppression, devotion to one God, and living by shared moral law.',
      hi: 'यहूदी, ईसाई और इस्लाम तीनों परंपराओं में मूसा उत्पीड़न से मुक्ति, एक ईश्वर और नैतिक नियमों के प्रतीक हैं।',
      es: 'En el judaísmo, cristianismo e islam, Moisés simboliza liberación de la opresión, fe en un solo Dios y ley moral.',
      ru: 'В иудаизме, христианстве и исламе Моисей символизирует освобождение, веру в единого Бога и нравственный закон.',
      zh: '在犹太教、基督教与伊斯兰教中，摩西象征着脱离压迫、敬畏唯一真神与遵守道德律法。',
      ar: 'في اليهودية والمسيحية والإسلام، يرمز موسى عليه السلام إلى التحرر من الظلم والتوحيد والالتزام بالشريعة الأخلاقية.',
      fr: 'Dans le judaïsme, le christianisme et l’islam, Moïse incarne la libération, le monothéisme et la loi morale.',
      pt: 'No judaísmo, cristianismo e islã, Moisés simboliza libertação, monoteísmo e lei moral compartilhada.',
      de: 'In Judentum, Christentum und Islam steht Mose für Befreiung, einen Gott und gemeinsames moralisches Gesetz.',
      ja: 'ユダヤ教・キリスト教・イスラームの三宗教で、モーセは抑圧からの解放と唯一神・道徳律の象徴である。',
      ko: '유대교·기독교·이슬람 모두에서 모세는 억압에서의 해방과 유일신 신앙, 도덕법의 상징이다.'
    },
    signatureWorks: {
      bn: ['দশ আজ্ঞা ও তওরাত ঐতিহ্য (ধর্মীয় বিশ্বাস অনুযায়ী)'],
      en: ['Ten Commandments and Torah tradition (in religious scripture)'],
      hi: ['दस आज्ञाएँ और तोराह परंपरा (धार्मिक ग्रंथों के अनुसार)'],
      es: ['Diez Mandamientos y tradición de la Torá'],
      ru: ['Десять заповедей и традиция Торы'],
      zh: ['《十诫》与《妥拉》传统（宗教经典记载）'],
      ar: ['الوصايا العشر وتقليد التوراة'],
      fr: ['Dix Commandements et tradition de la Torah'],
      pt: ['Dez Mandamentos e tradição da Torá'],
      de: ['Zehn Gebote und Tora-Tradition'],
      ja: ['十戒とトーラーの伝承'],
      ko: ['십계명과 토라 전승']
    },
    societalImpact: {
      bn: 'হত্যা, চুরি ও মিথ্যা সাক্ষ্য থেকে বিরত থাকার মতো নৈতিক নীতিগুলো হাজার বছর ধরে আইনব্যবস্থা, সাহিত্য ও মানবাধিকার ধারণাকে প্রভাবিত করেছে।',
      en: 'Core ethical principles associated with the Ten Commandments—and the Exodus story of freedom—shaped law, literature, and civil rights language worldwide.',
      hi: 'दस आज्ञाओं के नैतिक नियम और मुक्ति की कथा ने सदियों तक कानून, साहित्य और अधिकार आंदोलनों को प्रभावित किया।',
      es: 'La ética de los Diez Mandamientos y el relato de liberación influyeron en leyes, literatura y derechos civiles.',
      ru: 'Этика Десяти заповедей и рассказ об освобождении повлияли на право, литературу и борьбу за права.',
      zh: '与十诫相关的伦理准则及出埃及的自由叙事，深刻影响了法律、文学与民权思想。',
      ar: 'أثرت مبادئ الوصايا الأخلاقية وقصة التحرر من العبودية في القانون والأدب ولغة الحقوق عبر التاريخ.',
      fr: 'L’éthique des Dix Commandements et le récit de libération ont influencé le droit et la littérature.',
      pt: 'A ética dos Dez Mandamentos e a narrativa de libertação marcaram leis, literatura e direitos civis.',
      de: 'Zehn Gebote und Befreiungserzählung prägten Recht, Literatur und Freiheitsbewegungen weltweit.',
      ja: '十戒の倫理と解放の物語は、世界の法観念・文学・人権思想に長く影響を与えた。',
      ko: '십계명의 윤리와 해방 서사는 세계의 법과 문학, 인권 담론에 깊은 영향을 남겼다.'
    },
    relevanceToday: {
      bn: 'ধর্মীয় বিশ্বাস ও প্রত্নতাত্ত্বিক প্রমাণের পার্থক্য বুঝে শ্রদ্ধার সাথে ইতিহাস পড়া এবং ন্যায় ও মুক্তির মূল্যবোধকে মনে রাখা আজও জরুরি।',
      en: 'Respecting sacred narratives while being honest about limited archaeological evidence—and valuing freedom from oppression—remains meaningful today.',
      hi: 'आस्था का सम्मान करते हुए ऐतिहासिक साक्ष्यों को ईमानदारी से समझना और अन्याय से मुक्ति का महत्व याद रखना आज भी ज़रूरी है।',
      es: 'Respetar los relatos sagrados siendo claros sobre la evidencia arqueológica sigue siendo un estándar valioso.',
      ru: 'Уважение к священным текстам при честности насчет археологических данных остается важным и сегодня.',
      zh: '在尊重宗教传统的同时诚实面对考古证据局限，仍是理性阅读历史的重要态度。',
      ar: 'يظل احترام النصوص المقدسة مع الأمانة حول حدود الدليل الأثري منهجًا متوازنًا ومهمًا اليوم.',
      fr: 'Respecter les récits sacrés tout en restant honnête sur les preuves archéologiques demeure essentiel.',
      pt: 'Respeitar narrativas sagradas sendo honesto sobre a arqueologia segue um padrão valioso hoje.',
      de: 'Heilige Texte zu achten und zugleich archäologische Grenzen ehrlich zu benennen bleibt vorbildlich.',
      ja: '信仰の物語を尊重しつつ考古学的証拠の限界を誠実に示す姿勢は現代でも重要である。',
      ko: '종교적 서사를 존중하면서도 고고학적 증거의 한계를 정직하게 구분하는 태도는 오늘날에도 중요하다.'
    },
    relatedPeople: { bn: ['হযরত ইব্রাহিম (আ.)', 'যীশু খ্রিষ্ট (ঈসা আ.)', 'হযরত মুহাম্মদ (সা.)'], en: ['Abraham', 'Jesus', 'Muhammad'], hi: ['इब्राहीम', 'ईसा मसीह', 'मुहम्मद'], es: ['Abraham', 'Jesús', 'Mahoma'], ru: ['Авраам', 'Иисус', 'Мухаммед'], zh: ['亚伯拉罕', '耶稣', '穆罕默德'], ar: ['إبراهيم', 'عيسى', 'محمد'], fr: ['Abraham', 'Jésus', 'Mahomet'], pt: ['Abraão', 'Jesus', 'Maomé'], de: ['Abraham', 'Jesus', 'Mohammed'], ja: ['アブラハム', 'イエス', 'ムハンマド'], ko: ['아브라함', '예수', '무함마드'] },
    relatedBooks: { bn: ['তওরাত', 'কুরআন'], en: ['Torah / Exodus', 'The Qur’an'], hi: ['तोराह', 'क़ुरआन'], es: ['Torá / Éxodo', 'El Corán'], ru: ['Тора / Исход', 'Коран'], zh: ['《妥拉》', '《古兰经》'], ar: ['التوراة', 'القرآن الكريم'], fr: ['Torah / Exode', 'Le Coran'], pt: ['Torá / Êxodo', 'O Alcorão'], de: ['Tora / Exodus', 'Der Koran'], ja: ['トーラー', '『クルアーン』'], ko: ['토라', '『쿠란』'] },
    relatedTopics: { bn: ['ইব্রাহিমি ধর্মসমূহ', 'এক্সোডাস ও প্রত্নতত্ত্ব'], en: ['Abrahamic religions', 'Exodus & archaeology'], hi: ['इब्राहीमी धर्म', 'पुरातत्व'], es: ['Religiones abrahámicas', 'Arqueología'], ru: ['Авраамические религии'], zh: ['亚伯拉罕诸教'], ar: ['الديانات الإبراهيمية', 'الآثار'], fr: ['Religions abrahamiques'], pt: ['Religiões abraâmicas'], de: ['Abrahamitische Religionen'], ja: ['アブラハムの宗教'], ko: ['아브라함 종교'] },
    timeline: [
      { year: 'c. 13th c. BCE (trad.)', event: { bn: 'ঐতিহ্যবাহী বহু ব্যাখ্যায় মিসর ত্যাগের সম্ভাব্য সময়কাল।', en: 'Traditional estimate for the Exodus (archaeologically unconfirmed).' } },
      { year: 'c. 1208 BCE', event: { bn: 'মারনেপতাহ প্রস্তরলিপিতে প্রথমবারের মতো "ইসরায়েল" নামের উল্লেখ।', en: 'Earliest external mention of “Israel” on the Merneptah Stele.' } },
      { year: '1st millennium BCE', event: { bn: 'ধর্মগ্রন্থগুলোতে মুসা (আ.)-এর বিবরণের লিখিত সংকলন।', en: 'Scriptural accounts compiled into the Pentateuch/Torah.' } }
    ],
    sources: [
      s('Moses — Hebrew Prophet', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Moses-Hebrew-prophet', 'ধর্মীয় বিবরণ ও ঐতিহাসিক প্রমাণ-বিতর্ক যাচাইকৃত।', 'Verified scriptural account and historical debate.'),
      s('Book of Exodus', 'Encyclopædia Britannica', 'https://www.britannica.com/topic/Exodus-Old-Testament', 'এক্সোডাস ও পেন্টাটিউক গবেষণা যাচাইকৃত।', 'Verified Exodus scholarship and dating.')
    ]
  },

  'pers-jesus': {
    worldview: {
      bn: 'প্রতিবেশীকে ভালোবাসা, ক্ষমা, নম্রতা, ভণ্ডামির বিরোধিতা এবং দরিদ্র ও প্রান্তিক মানুষের প্রতি করুণা ছিল তাঁর উপদেশের মূল সুর।',
      en: 'His teachings centered on loving one’s neighbor, forgiveness, humility, questioning hypocrisy, and compassion toward the poor and marginalized.',
      hi: 'पड़ोसी से प्रेम, क्षमा, विनम्रता और गरीबों के प्रति करुणा उनकी शिक्षाओं का मूल भाव था।',
      es: 'Sus enseñanzas destacaron el amor al prójimo, el perdón, la humildad y la compasión hacia los pobres.',
      ru: 'Его учение сосредоточено на любви к ближнему, прощении, смирении и милосердии к бедным.',
      zh: '他的教导核心是爱邻舍、宽恕、谦卑、反对虚伪以及关爱弱势群体。',
      ar: 'تمحورت تعاليمه حول محبة الجار والتسامح والتواضع ورفض النفاق والرحمة بالفقراء.',
      fr: 'Son enseignement mettait l’accent sur l’amour du prochain, le pardon, l’humilité et la compassion.',
      pt: 'Seus ensinamentos enfatizavam amor ao próximo, perdão, humildade e compaixão pelos pobres.',
      de: 'Nächstenliebe, Vergebung, Demut und Mitgefühl mit Armen prägten seine Lehren.',
      ja: '隣人愛・赦し・謙遜・偽善の批判・弱者への慈悲が教えの核である。',
      ko: '이웃 사랑, 용서, 겸손, 위선 경계, 가난한 이들에 대한 자비가 가르침의 중심이다.'
    },
    signatureWorks: {
      bn: ['পাহাড়ের উপদেশ ও দৃষ্টান্তমূলক শিক্ষা (গসপেলে সংরক্ষিত)'],
      en: ['Sermon on the Mount and parables (preserved in the Gospels)'],
      hi: ['पर्वत उपदेश और दृष्टांत (सुसमाचार में संकलित)'],
      es: ['Sermón del Monte y parábolas'],
      ru: ['Нагорная проповедь и притчи'],
      zh: ['登山宝训与比喻教导'],
      ar: ['الموعظة على الجبل والأمثال'],
      fr: ['Sermon sur la montagne et paraboles'],
      pt: ['Sermão da Montanha e parábolas'],
      de: ['Bergpredigt und Gleichnisse'],
      ja: ['山上の垂訓とたとえ話'],
      ko: ['산상수훈과 비유 가르침']
    },
    societalImpact: {
      bn: 'খ্রিষ্টধর্মের মাধ্যমে তাঁর শিক্ষা বিশ্বজুড়ে শিল্প, সাহিত্য, হাসপাতাল, শিক্ষা ও মানবাধিকার ধারণায় গভীর প্রভাব ফেলেছে। ইসলামেও তিনি সম্মানিত নবী ঈসা (আ.) হিসেবে স্বীকৃত।',
      en: 'Christianity carried his influence into global art, literature, hospitals, education, and ethics, while Islam also honors him as the prophet Isa.',
      hi: 'ईसाई धर्म के माध्यम से कला, साहित्य, अस्पताल और नैतिकता पर गहरा असर पड़ा; इस्लाम में वे आदरणीय पैग़ंबर ईसा (अ.) हैं।',
      es: 'El cristianismo llevó su influencia al arte, hospitales, educación y ética global; el islam lo honra como profeta.',
      ru: 'Христианство принесло его влияние в искусство, благотворительность и этику; в исламе его чтут как пророка Ису.',
      zh: '基督教将其影响带入艺术、医疗与伦理传统，伊斯兰教也尊其为先知尔撒。',
      ar: 'نقلت المسيحية أثره إلى الفن والمستشفيات والأخلاق، كما يُكرَّم في الإسلام بوصفه النبي عيسى عليه السلام.',
      fr: 'Le christianisme diffusa son influence dans l’art, les hôpitaux et l’éthique ; l’islam l’honore comme prophète.',
      pt: 'O cristianismo levou sua influência à arte, saúde e ética; o islã também o honra como profeta.',
      de: 'Das Christentum prägte Kunst, Spitäler und Ethik; auch der Islam ehrt ihn als Propheten Isa.',
      ja: 'キリスト教を通じて美術・医療・倫理に影響し、イスラームでも預言者イーサーとして尊ばれる。',
      ko: '그리스도교를 통해 예술·의료·윤리에 영향을 주었으며 이슬람에서도 존경받는 선지자 이사(예수)로 기린다.'
    },
    relevanceToday: {
      bn: 'অন্যকে বিচার করার আগে নিজের দিকে তাকানো এবং ক্ষমা ও করুণার চর্চা করার শিক্ষাটি আজও ধর্ম-বর্ণ নির্বিশেষে মানুষের কাছে অর্থবহ।',
      en: 'Examining one’s own flaws before judging others—and choosing mercy and forgiveness—continues to speak across cultures.',
      hi: 'दूसरों को आंकने से पहले खुद को देखना और क्षमा अपनाना आज भी हर समाज में सार्थक है।',
      es: 'Mirar las propias faltas antes de juzgar y practicar la compasión sigue hablando a todas las culturas.',
      ru: 'Совет сначала видеть свои ошибки, а затем судить других, близок людям всех культур.',
      zh: '论断他人前先反观自身、践行宽恕与仁慈，在今天仍跨越文化引发共鸣。',
      ar: 'يبقى فحص أخطاء النفس قبل الحكم على الآخرين وممارسة الرحمة رسالة إنسانية مؤثرة اليوم.',
      fr: 'Regarder ses propres défauts avant de juger autrui et choisir la miséricorde restent universels.',
      pt: 'Olhar os próprios erros antes de julgar e escolher misericórdia continua ecoando em várias culturas.',
      de: 'Erst eigene Fehler zu sehen und Barmherzigkeit zu üben spricht Menschen weltweit weiter an.',
      ja: '他者を裁く前に自らを見つめ、赦しを選ぶ教えは現代でも広く響く。',
      ko: '남을 판단하기 전에 자신을 돌아보고 용서를 실천하라는 메시지는 오늘날에도 보편적 울림을 준다.'
    },
    relatedPeople: { bn: ['হযরত মুসা (আ.)', 'হযরত মুহাম্মদ (সা.)', 'মহাত্মা গান্ধী'], en: ['Moses', 'Muhammad', 'Mahatma Gandhi'], hi: ['मूसा', 'मुहम्मद', 'महात्मा गांधी'], es: ['Moisés', 'Mahoma', 'Mahatma Gandhi'], ru: ['Моисей', 'Мухаммед', 'Махатма Ганди'], zh: ['摩西', '穆罕默德', '圣雄甘地'], ar: ['موسى', 'محمد', 'غاندي'], fr: ['Moïse', 'Mahomet', 'Gandhi'], pt: ['Moisés', 'Maomé', 'Gandhi'], de: ['Mose', 'Mohammed', 'Gandhi'], ja: ['モーセ', 'ムハンマド', 'ガンディー'], ko: ['모세', '무함마드', '간디'] },
    relatedBooks: { bn: ['বাইবেল (নিউ টেস্টামেন্ট)', 'কুরআন'], en: ['New Testament Gospels', 'The Qur’an'], hi: ['बाइबिल', 'क़ुरआन'], es: ['Evangelios', 'El Corán'], ru: ['Евангелия', 'Коран'], zh: ['《福音书》', '《古兰经》'], ar: ['الأناجيل', 'القرآن الكريم'], fr: ['Évangiles', 'Le Coran'], pt: ['Evangelhos', 'O Alcorão'], de: ['Evangelien', 'Der Koran'], ja: ['福音書', '『クルアーン』'], ko: ['복음서', '『쿠란』'] },
    relatedTopics: { bn: ['খ্রিষ্টধর্ম', 'ইসলামে ঈসা (আ.)'], en: ['Christianity', 'Jesus in Islam'], hi: ['ईसाई धर्म', 'इस्लाम में ईसा'], es: ['Cristianismo', 'Jesús en el islam'], ru: ['Христианство'], zh: ['基督教'], ar: ['المسيحية', 'عيسى في الإسلام'], fr: ['Christianisme'], pt: ['Cristianismo'], de: ['Christentum'], ja: ['キリスト教'], ko: ['그리스도교'] },
    sources: [
      s('Jesus — Religious Figure', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Jesus', 'ঐতিহাসিক বিবরণ ও রোমান প্রেক্ষাপট যাচাইকৃত।', 'Verified historical context and ministry.'),
      s('Jesus in Islam — Overview', 'Encyclopædia Britannica', 'https://www.britannica.com/topic/Jesus-in-Islam', 'কুরআনের বিবরণ (৪:১৫৭) ও তুলনামূলক বিশ্বাস যাচাইকৃত।', 'Verified Islamic perspective and scriptural distinctions.')
    ]
  },

  'pers-buddha': {
    worldview: {
      bn: 'জীবনের দুঃখ আসে অতিরিক্ত তৃষ্ণা ও আসক্তি থেকে—এই উপলব্ধি নিয়ে তিনি "মধ্যম পথ" বা অতিরিক্ত ভোগ ও কঠোর আত্মনির্যাতনের মাঝামাঝি সচেতন জীবনযাপনের শিক্ষা দিয়েছেন।',
      en: 'Seeing craving and attachment as roots of suffering, he taught the “Middle Way”—avoiding both excess luxury and extreme self-denial through mindfulness and compassion.',
      hi: 'दुःख का कारण तृष्णा और आसक्ति मानकर उन्होंने भोग व कठोर तप के बीच का "मध्यम मार्ग" सिखाया।',
      es: 'Al ver el apego como raíz del sufrimiento, enseñó el «Camino Medio» con atención plena y compasión.',
      ru: 'Видя корень страданий в привязанности, он учил «Срединному пути», осознанности и состраданию.',
      zh: '他认为痛苦源于执着与贪爱，主张远离纵欲与极端苦行的“中道”，修习正念与慈悲。',
      ar: 'رأى أن التعلّق والشهوة أصل المعاناة، ودعا إلى «الطريق الأوسط» القائم على الوعي والرحمة.',
      fr: 'Voyant dans l’attachement la source de la souffrance, il enseigna la « Voie du Milieu », attention et compassion.',
      pt: 'Vendo o apego como raiz do sofrimento, ensinou o «Caminho do Meio» com atenção plena e compaixão.',
      de: 'Da Anhaften Leiden schafft, lehrte er den „Mittleren Weg“ aus Achtsamkeit und Mitgefühl.',
      ja: '苦しみの原因を執着に見いだし、快楽と極端な苦行を離れた「中道」と慈悲を説いた。',
      ko: '괴로움의 뿌리를 집착에서 보고 쾌락과 극단적 고행을 피하는 ‘중도’와 자비를 가르쳤다.'
    },
    signatureWorks: {
      bn: ['চার আর্য সত্য', 'আর্য অষ্টাঙ্গিক মার্গ (পালি ত্রিপিটকে সংরক্ষিত)'],
      en: ['Four Noble Truths', 'Noble Eightfold Path (preserved in early canons)'],
      hi: ['चार आर्य सत्य', 'आष्टांगिक मार्ग'],
      es: ['Cuatro Nobles Verdades', 'Noble Óctuple Sendero'],
      ru: ['Четыре благородные истины', 'Восьмеричный путь'],
      zh: ['四圣谛', '八正道'],
      ar: ['الحقائق النبيلة الأربع', 'الطريق الثماني النبيل'],
      fr: ['Quatre Nobles Vérités', 'Noble Sentier Octuple'],
      pt: ['Quatro Nobres Verdades', 'Nobre Caminho Óctuplo'],
      de: ['Vier Edle Wahrheiten', 'Edler Achtfacher Pfad'],
      ja: ['四諦', '八正道'],
      ko: ['사성제', '팔정도']
    },
    societalImpact: {
      bn: 'সম্রাট অশোকের পৃষ্ঠপোষকতায় বৌদ্ধধর্ম ভারত থেকে শ্রীলঙ্কা, তিব্বত, চীন, জাপান ও দক্ষিণ-পূর্ব এশিয়ায় ছড়িয়ে পড়ে এবং শিল্প, দর্শন ও মননশীলতার ধারা তৈরি করে।',
      en: 'Supported later by rulers like Ashoka, Buddhism spread across Asia—shaping art, monastic education, literature, and meditation traditions.',
      hi: 'सम्राट अशोक के समय यह धर्म पूरे एशिया में फैला और कला, शिक्षा व ध्यान की समृद्ध परंपरा बनी।',
      es: 'Difundido por Asia con apoyo de gobernantes como Aśoka, moldeó arte, educación monástica y meditación.',
      ru: 'Распространившись по Азии, буддизм сформировал богатую традицию искусства, образования и медитации.',
      zh: '在阿育王等人推动下，佛教传遍亚洲，塑造了艺术、寺院教育与禅修传统。',
      ar: 'انتشرت البوذية عبر آسيا بدعم أمثال أشوكا، فشكّلت الفنون والتعليم والتأمل.',
      fr: 'Diffusé en Asie grâce notamment à Ashoka, il façonna art, éducation et méditation.',
      pt: 'Espalhado pela Ásia com apoio de Asoka, moldou arte, educação monástica e meditação.',
      de: 'Durch Herrscher wie Ashoka verbreitet, prägte der Buddhismus Kunst, Bildung und Meditation in Asien.',
      ja: 'アショーカ王らの保護でアジア各地へ広まり、美術・学問・瞑想の伝統を育てた。',
      ko: '아소카 왕 등의 후원으로 아시아 전역에 퍼지며 예술, 교육, 명상 전통을 이루었다.'
    },
    relevanceToday: {
      bn: 'মানসিক চাপ, অস্থিরতা ও অতিরিক্ত চাহিদার আধুনিক যুগে সচেতন শ্বাসপ্রশ্বাস, শান্ত মন ও নিজের অভিজ্ঞতা থেকে যাচাই করার বুদ্ধের শিক্ষা ব্যাপকভাবে চর্চা হচ্ছে।',
      en: 'In an anxious, overstimulated world, his emphasis on calm attention, moderation, and testing ideas against lived experience is widely practiced.',
      hi: 'तनाव और भागदौड़ के दौर में मानसिक शांति, संयम और स्वयं अनुभव करके सीखने की उनकी पद्धति बेहद उपयोगी है।',
      es: 'En un mundo acelerado y ansioso, su atención plena, moderación y práctica directa siguen muy vigentes.',
      ru: 'В тревожном современном мире практика осознанности, умеренности и спокойствия особенно востребована.',
      zh: '在焦虑与喧嚣的现代社会，正念、克制与自省的方法被广泛实践。',
      ar: 'في عالم كثير القلق والتشتت، يلقى تركيزه على الهدوء والاعتدال والوعي اهتمامًا عالميًا واسعًا.',
      fr: 'Dans un monde stressant, l’attention calme, la modération et l’expérience directe restent très recherchées.',
      pt: 'Em um mundo ansioso, sua ênfase em calma, moderação e atenção plena segue amplamente praticada.',
      de: 'In einer unruhigen Welt werden Achtsamkeit, Maß und eigene Prüfung intensiv genutzt.',
      ja: 'ストレスの多い現代で、心を落ち着け自ら確かめる姿勢と中道は広く実践されている。',
      ko: '불안과 과잉 자극의 시대에 마음을 고요히 살피고 중도를 지키는 태도가 널리 실천된다.'
    },
    relatedPeople: { bn: ['সম্রাট অশোক'], en: ['Ashoka'], hi: ['सम्राट अशोक'], es: ['Aśoka'], ru: ['Ашока'], zh: ['阿育王'], ar: ['أشوكا'], fr: ['Ashoka'], pt: ['Asoka'], de: ['Ashoka'], ja: ['アショーカ王'], ko: ['아소카 대왕'] },
    relatedBooks: { bn: ['ধম্মপদ', 'পালি ত্রিপিটক'], en: ['Dhammapada', 'Pali Canon'], hi: ['धम्मपद', 'त्रिपिटक'], es: ['Dhammapada', 'Canon Pali'], ru: ['Дхаммапада', 'Палийский канон'], zh: ['《法句经》', '《巴利三藏》'], ar: ['دهامابادا'], fr: ['Dhammapada', 'Canon pali'], pt: ['Dhammapada', 'Cânone Páli'], de: ['Dhammapada', 'Pali-Kanon'], ja: ['『法句経』', 'パーリ語経典'], ko: ['『법구경』', '팔리어 경전'] },
    relatedTopics: { bn: ['বৌদ্ধধর্ম', 'মধ্যম পথ ও মননশীলতা'], en: ['Buddhism', 'Mindfulness & Middle Way'], hi: ['बौद्ध धर्म', 'मध्यम मार्ग'], es: ['Budismo', 'Atención plena'], ru: ['Буддизм', 'Срединный путь'], zh: ['佛教', '中道'], ar: ['البوذية', 'الطريق الأوسط'], fr: ['Bouddhisme', 'Voie du Milieu'], pt: ['Budismo', 'Caminho do Meio'], de: ['Buddhismus', 'Mittlerer Weg'], ja: ['仏教', '中道'], ko: ['불교', '중도'] },
    sources: [
      s('Buddha — Founder of Buddhism', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Buddha-founder-of-Buddhism', 'জীবনকালের মতভেদ ও মূল শিক্ষা যাচাইকৃত।', 'Verified dates debate and core teachings.'),
      s('Lumbini, the Birthplace of the Lord Buddha', 'UNESCO World Heritage Centre', 'https://whc.unesco.org/en/list/666/', '১৯৯৭ সালের ইউনেস্কো তালিকাভুক্তি ও অশোক স্তম্ভ যাচাইকৃত।', 'Verified 1997 UNESCO site and Ashoka Pillar.')
    ]
  },

  // Batch 6: Modern Tech & Historical Wealth (4 living with asOfDate: 2026-12-31)
  'pers-elon-musk': {
    worldview: {
      bn: 'মাস্ক মনে করেন, মানুষের দীর্ঘমেয়াদি ভবিষ্যতের জন্য জীবাশ্ম জ্বালানি থেকে সরে এসে বৈদ্যুতিক ও নবায়নযোগ্য শক্তি ব্যবহার করা এবং পৃথিবীর বাইরেও মহাকাশে যাওয়ার সক্ষমতা তৈরি করা জরুরি।',
      en: 'He argues that moving quickly to electric energy and reusable rockets is crucial for long-term human survival and technological progress.',
      hi: 'वे मानते हैं कि भविष्य के लिए इलेक्ट्रिक ऊर्जा और पुन: उपयोग होने वाले रॉकेट ज़रूरी हैं।',
      es: 'Defiende que la energía eléctrica y los cohetes reutilizables son clave para el futuro humano.',
      ru: 'Он считает электротранспорт и многоразовые ракеты важными для будущего человечества.',
      zh: '他认为向电动能源转型和可回收火箭技术对人类未来至关重要。',
      ar: 'يرى أن التحول إلى الطاقة الكهربائية والصواريخ القابلة لإعادة الاستخدام ضروري لمستقبل البشرية.',
      fr: 'Il estime que l’énergie électrique et les fusées réutilisables sont vitales pour l’avenir humain.',
      pt: 'Defende que energia elétrica e foguetes reutilizáveis são essenciais para o futuro humano.',
      de: 'Er hält Elektroenergie und wiederverwendbare Raketen für entscheidend für die Zukunft.',
      ja: '電気エネルギーへの移行と再使用ロケットが人類の将来に不可欠だと主張する。',
      ko: '전기 에너지 전환과 재사용 로켓이 인류의 장기적 미래에 핵심이라고 본다.'
    },
    signatureWorks: {
      bn: ['স্পেসএক্স (পুনর্ব্যবহারযোগ্য ফ্যালকন ৯ রকেট)', 'টেসলা (গণ-বৈদ্যুতিক গাড়ি)'],
      en: ['SpaceX (reusable Falcon 9 rockets)', 'Tesla (mass-market electric vehicles)'],
      hi: ['स्पेसएक्स (फाल्कन 9)', 'टेस्ला इलेक्ट्रिक वाहन'],
      es: ['SpaceX (cohetes Falcon 9)', 'Tesla (vehículos eléctricos)'],
      ru: ['SpaceX (ракеты Falcon 9)', 'Tesla (электромобили)'],
      zh: ['SpaceX（猎鹰9号可回收火箭）', '特斯拉电动车'],
      ar: ['سبيس إكس (فالكون 9)', 'تسلا للسيارات الكهربائية'],
      fr: ['SpaceX (Falcon 9)', 'Tesla (véhicules électriques)'],
      pt: ['SpaceX (Falcon 9)', 'Tesla (veículos elétricos)'],
      de: ['SpaceX (Falcon 9)', 'Tesla-Elektroautos'],
      ja: ['スペースX（ファルコン9）', 'テスラ電気自動車'],
      ko: ['스페이스X(팰컨 9)', '테슬라 전기차']
    },
    societalImpact: {
      bn: 'স্পেসএক্স মহাকাশে পণ্য ও নভোচারী পাঠানোর খরচ কমিয়েছে এবং টেসলা বিশ্বজুড়ে বড় গাড়ি নির্মাতাদের বৈদ্যুতিক গাড়িতে বিনিয়োগ করতে উৎসাহিত করেছে। একই সময়ে তাঁর নেতৃত্বের ধরন ও সামাজিক মাধ্যম নীতি নিয়ে তীব্র বিতর্ক চলছে।',
      en: 'SpaceX lowered launch costs and Tesla accelerated global EV adoption, while his management style and social-media decisions keep drawing sharp public debate (as of 2026-12-31).',
      hi: 'स्पेसएक्स ने प्रक्षेपण लागत घटाई और टेस्ला ने ईवी बाजार को बढ़ाया, साथ ही उनकी कार्यशैली पर बहस भी जारी है।',
      es: 'SpaceX redujo costos espaciales y Tesla aceleró el vehículo eléctrico, mientras su gestión genera fuerte debate.',
      ru: 'SpaceX снизила цену запусков, Tesla ускорила рынок электрокаров, а стиль управления вызывает споры.',
      zh: 'SpaceX降低了发射成本，特斯拉推动了电动车普及，但其管理方式也引发持续争议。',
      ar: 'خفضت سبيس إكس كلفة الإطلاق وسرّعت تسلا انتشار السيارات الكهربائية، مع استمرار الجدل حول أسلوب إدارته.',
      fr: 'SpaceX a réduit le coût des lancements et Tesla a accéléré l’électrique, malgré de vives critiques de gestion.',
      pt: 'SpaceX reduziu custos de lançamento e Tesla acelerou elétricos, em meio a debates sobre gestão.',
      de: 'SpaceX senkte Startkosten, Tesla trieb E-Autos voran—bei anhaltender Kritik am Führungsstil.',
      ja: '打ち上げ費用を下げEV普及を加速した一方、経営手法や言動には強い賛否がある。',
      ko: '발사 비용 절감과 전기차 확산을 이끌었으나 경영 방식과 행보에는 거센 논쟁이 따른다.'
    },
    relevanceToday: {
      bn: 'প্রযুক্তিগত উচ্চাকাঙ্ক্ষা ও দ্রুত ঝুঁকি নেওয়ার সুফল যেমন দেখা যায়, তেমনি একজন ব্যক্তির হাতে বড় প্রযুক্তি ও তথ্যের প্ল্যাটফর্ম থাকলে দায়িত্বশীলতার প্রশ্নটিও সামনে আসে (তথ্য: ২০২৬-১২-৩১)।',
      en: 'His career highlights both what ambitious engineering can unlock and why accountability matters when vast tech platforms sit in few hands (as of 2026-12-31).',
      hi: 'उनका सफर दिखाता है कि बड़े तकनीकी लक्ष्य क्या बदल सकते हैं और बड़ी कंपनियों में जवाबदेही क्यों ज़रूरी है।',
      es: 'Muestra tanto el alcance de la ambición técnica como la importancia de la responsabilidad pública.',
      ru: 'Его карьера показывает мощь смелой инженерии и важность ответственности владельцев крупных платформ.',
      zh: '他的经历既展示了工程野心的潜力，也凸显大型科技平台掌握在少数人手中时的责任问题。',
      ar: 'تبرز مسيرته قدرات الطموح الهندسي وأهمية المساءلة عندما تتركز المنصات الكبرى بيد قلة.',
      fr: 'Son parcours montre le potentiel de l’audace technique et l’enjeu de responsabilité des grandes plateformes.',
      pt: 'Mostra tanto o impacto da ambição técnica quanto a necessidade de responsabilidade em grandes plataformas.',
      de: 'Sein Weg zeigt die Kraft kühner Technik und die Frage nach Verantwortung großer Plattformen.',
      ja: '大胆な技術の可能性と、巨大プラットフォームに対する責任の重さの両方を映し出している。',
      ko: '야심찬 공학이 열어젖힌 성과와 거대 플랫폼 소유에 따르는 책임 문제를 동시에 보여준다.'
    },
    relatedPeople: { bn: ['জেফ বেজোস', 'বিল গেটস'], en: ['Jeff Bezos', 'Bill Gates'], hi: ['जेफ बेजोस', 'बिल गेट्स'], es: ['Jeff Bezos', 'Bill Gates'], ru: ['Джефф Безос', 'Билл Гейтс'], zh: ['杰夫·贝索斯', '比尔·盖茨'], ar: ['جيف بيزوس', 'بيل غيتس'], fr: ['Jeff Bezos', 'Bill Gates'], pt: ['Jeff Bezos', 'Bill Gates'], de: ['Jeff Bezos', 'Bill Gates'], ja: ['ジェフ・ベゾス', 'ビル・ゲイツ'], ko: ['제프 베이조스', '빌 게이츠'] },
    relatedBooks: { bn: ['স্পেসএক্স ও টেসলা সম্পর্কিত প্রতিবেদন'], en: ['NASA Commercial Crew Program records'], hi: ['नासा कमर्शियल क्रू रिकॉर्ड'], es: ['Registros del programa Commercial Crew de NASA'], ru: ['Отчеты программы NASA Commercial Crew'], zh: ['NASA商业载人计划档案'], ar: ['سجلات برنامج ناسا التجاري'], fr: ['Archives du programme Commercial Crew de la NASA'], pt: ['Registros do programa Commercial Crew da NASA'], de: ['NASA Commercial Crew Berichte'], ja: ['NASA商業乗員輸送計画記録'], ko: ['NASA 상업 유인 우주선 기록'] },
    relatedTopics: { bn: ['বেসরকারি মহাকাশ যাত্রা', 'বৈদ্যুতিক গাড়ি'], en: ['Private spaceflight', 'Electric vehicles'], hi: ['निजी अंतरिक्ष यात्रा', 'इलेक्ट्रिक वाहन'], es: ['Vuelo espacial privado', 'Vehículos eléctricos'], ru: ['Частная космонавтика', 'Электромобили'], zh: ['商业航天', '电动汽车'], ar: ['الفضاء التجاري', 'السيارات الكهربائية'], fr: ['Spatial privé', 'Véhicules électriques'], pt: ['Voo espacial privado', 'Carros elétricos'], de: ['Private Raumfahrt', 'Elektroautos'], ja: ['民間宇宙飛行', '電気自動車'], ko: ['민간 우주비행', '전기차'] },
    sources: [
      s('Elon Musk — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Elon-Musk', 'টেসলা, স্পেসএক্স ও এক্স/টুইটারের তথ্য যাচাইকৃত।', 'Verified SpaceX, Tesla, and business timeline.'),
      s('SpaceX — Company Profile & Milestones', 'Encyclopædia Britannica', 'https://www.britannica.com/topic/SpaceX', 'ফ্যালকন ৯ পুনর্ব্যবহারযোগ্য রকেট ও নাসা চুক্তি যাচাইকৃত।', 'Verified reusable rockets and NASA missions.')
    ]
  },

  'pers-bill-gates': {
    worldview: {
      bn: 'গেটস বিশ্বাস করতেন সফটওয়্যার প্রতি ঘরে কম্পিউটার পৌঁছে দিতে পারে; আর পরবর্তীকালে তিনি মনে করেন তথ্যভিত্তিক গবেষণা ও টিকাদান দিয়ে বিশ্বজুড়ে প্রতিরোধযোগ্য রোগ কমানো সম্ভব।',
      en: 'He first bet that affordable software could put a computer on every desk, then turned to data-driven philanthropy aimed at preventable diseases.',
      hi: 'पहले उन्होंने सॉफ्टवेयर से घर-घर कंप्यूटर पहुंचाने पर ज़ोर दिया, फिर टीकों और शोध से बीमारियाँ घटाने पर काम किया।',
      es: 'Primero apostó por software para cada hogar y luego por la filantropía basada en datos contra enfermedades prevenibles.',
      ru: 'Сначала он продвигал массовое ПО, а затем сосредоточился на борьбе с предотвратимыми болезнями.',
      zh: '他先推动个人电脑软件普及，后转向以数据和疫苗应对可预防疾病。',
      ar: 'راهن أولًا على وصول البرمجيات لكل منزل، ثم اتجه للعمل الخيري القائم على البيانات لمكافحة الأمراض.',
      fr: 'Il misa d’abord sur le logiciel pour tous, puis sur la philanthropie médicale guidée par les données.',
      pt: 'Primeiro apostou em software popular, depois em filantropia guiada por dados contra doenças evitáveis.',
      de: 'Zuerst setzte er auf Software für jeden Schreibtisch, dann auf datengestützte Gesundheitshilfe.',
      ja: '当初は全家庭へのPC普及を目指し、後にデータに基づくワクチン支援へと軸足を移した。',
      ko: '초기에는 보급형 소프트웨어에, 이후에는 데이터 기반의 질병 예방 자선 활동에 집중했다.'
    },
    signatureWorks: {
      bn: ['মাইক্রোসফট উইন্ডোজ ও অফিস', 'গেটস ফাউন্ডেশনের টিকাদান ও স্বাস্থ্য সহায়তা'],
      en: ['Microsoft Windows & Office', 'Global vaccine and health funding (Gates Foundation)'],
      hi: ['माइक्रोसॉफ्ट विंडोज़ और ऑफिस', 'गेट्‍स फाउंडेशन स्वास्थ्य पहल'],
      es: ['Microsoft Windows y Office', 'Programas de vacunas de la Fundación Gates'],
      ru: ['Microsoft Windows и Office', 'Программы здравоохранения Фонда Гейтса'],
      zh: ['微软Windows与Office', '盖茨基金会全球疫苗资助'],
      ar: ['ويندوز وأوفيس', 'مبادرات اللقاحات بمؤسسة غيتس'],
      fr: ['Microsoft Windows et Office', 'Soutien vaccinal de la Fondation Gates'],
      pt: ['Microsoft Windows e Office', 'Apoio a vacinas da Fundação Gates'],
      de: ['Microsoft Windows & Office', 'Impfprogramme der Gates-Stiftung'],
      ja: ['Windows・Office', 'ゲイツ財団の国際保健支援'],
      ko: ['윈도·오피스', '게이츠 재단 글로벌 보건 지원']
    },
    societalImpact: {
      bn: 'সাধারণ মানুষের কাজ ও শিক্ষায় পার্সোনাল কম্পিউটারকে সহজলভ্য করেছে মাইক্রোসফট। আর তাঁর দাতব্য সংস্থা ম্যালেরিয়া ও পোলিওর মতো রোগ প্রতিরোধে বিলিয়ন ডলার অর্থায়ন করেছে—যদিও একচেটিয়া বাজার ও দাতব্য প্রভাব নিয়ে সমালোচনাও আছে।',
      en: 'Microsoft brought desktop computing into everyday offices and schools, while his foundation helped fund global vaccines—alongside lasting antitrust and accountability debates (as of 2026-12-31).',
      hi: 'माइक्रोसॉफ्ट ने कंप्यूटर को आम जीवन से जोड़ा और फाउंडेशन ने वैश्विक स्वास्थ्य में बड़ा धन दिया, पर एकाधिकार पर बहस भी रही।',
      es: 'Microsoft acercó el PC al día a día y su fundación impulsó vacunas, en medio de debates antimonopolio y de influencia.',
      ru: 'Microsoft сделала ПК массовым, а фонд финансировал вакцины при спорах о монополиях и влиянии.',
      zh: '微软让个人电脑走进日常办公，基金会资助全球疫苗，同时也伴随反垄断与慈善影响力的讨论。',
      ar: 'قرّبت مايكروسوفت الحاسوب للجميع وموّلت مؤسسته اللقاحات، مع استمرار الجدل حول الاحتكار ونفوذ العمل الخيري.',
      fr: 'Microsoft démocratisa le PC et sa fondation finança des vaccins, malgré des débats sur les monopoles.',
      pt: 'A Microsoft popularizou o PC e sua fundação financiou vacinas, com debates sobre monopólio e influência.',
      de: 'Microsoft brachte PCs in den Alltag, die Stiftung förderte Impfstoffe—bei Kritik an Monopolmacht.',
      ja: 'PCを普及させ国際保健に巨額の資金を投じた一方、独占訴訟や財団の影響力にも議論が続く。',
      ko: 'PC 대중화와 글로벌 보건 지원을 이끌었으나 반독점 소송과 자선 재단의 영향력 논쟁도 이어진다.'
    },
    relevanceToday: {
      bn: 'প্রযুক্তি বাজারের প্রতিযোগিতা ঠিক রাখা এবং ধনী ব্যক্তিদের দানের পাশাপাশি সরকারি ও স্থানীয় জবাবদিহিতা বজায় রাখার বিষয়টি আজও খুব গুরুত্বপূর্ণ (তথ্য: ২০২৬-১২-৩১)।',
      en: 'His two chapters raise enduring questions: keeping tech markets competitive and balancing private philanthropy with public accountability (as of 2026-12-31).',
      hi: 'उनका सफर बताता है कि तकनीकी बाज़ार में प्रतिस्पर्धा और निजी दान में पारदर्शी जवाबदेही दोनों जरूरी हैं।',
      es: 'Plantea dos preguntas vigentes: cómo proteger la competencia tecnológica y equilibrar filantropía privada con control público.',
      ru: 'Его путь ставит вопросы о конкуренции на технорынке и подотчетности частной благотворительности.',
      zh: '他的人生引发两大持久议题：维护科技市场竞争，以及平衡私人慈善与公共监督。',
      ar: 'تطرح تجربته سؤالين مهمين: حماية المنافسة التقنية وموازنة العمل الخيري الخاص بالمساءلة العامة.',
      fr: 'Son parcours pose deux enjeux majeurs : la concurrence numérique et la responsabilité de la philanthropie privée.',
      pt: 'Levanta dois temas atuais: preservar a concorrência tecnológica e equilibrar filantropia com controle público.',
      de: 'Sein Weg wirft Fragen zu fairem Wettbewerb und öffentlicher Kontrolle privater Stiftungen auf.',
      ja: '技術市場の競争維持と、民間慈善と公的説明責任の両立という課題を示している。',
      ko: '기술 시장의 공정 경쟁과 민간 자선에 대한 공공의 견제라는 현대적 질문을 던진다.'
    },
    relatedPeople: { bn: ['অ্যান্ড্রু কার্নেগি', 'টিম বার্নার্স-লি'], en: ['Andrew Carnegie', 'Tim Berners-Lee'], hi: ['एंड्र्यू कार्नेगी', 'टिम बर्नर्स-ली'], es: ['Andrew Carnegie', 'Tim Berners-Lee'], ru: ['Эндрю Карнеги', 'Тим Бернерс-Ли'], zh: ['安德鲁·卡内基', '蒂姆·伯纳斯-李'], ar: ['أندرو كارنيغي', 'تيم بيرنرز لي'], fr: ['Andrew Carnegie', 'Tim Berners-Lee'], pt: ['Andrew Carnegie', 'Tim Berners-Lee'], de: ['Andrew Carnegie', 'Tim Berners-Lee'], ja: ['アンドリュー・カーネギー', 'ティム・バーナーズ＝リー'], ko: ['앤드루 카네기', '팀 버너스리'] },
    relatedBooks: { bn: ['ইউ.এস. বনাম মাইক্রোসফট মামলার নথি'], en: ['United States v. Microsoft Corp. (DOJ archive)'], hi: ['अमेरिका बनाम माइक्रोसॉफ्ट दस्तावेज़'], es: ['Archivo EE. UU. vs. Microsoft'], ru: ['Дело США против Microsoft'], zh: ['美国诉微软反垄断案档案'], ar: ['ملف قضية الولايات المتحدة ضد مايكروسوفت'], fr: ['Affaire États-Unis c. Microsoft'], pt: ['Caso EUA vs. Microsoft'], de: ['Fall USA gegen Microsoft'], ja: ['米国対マイクロソフト裁判記録'], ko: ['미국 대 마이크로소프트 소송 기록'] },
    relatedTopics: { bn: ['পার্সোনাল কম্পিউটিং', 'অ্যান্টিট্রাস্ট আইন'], en: ['Personal computing', 'Antitrust law'], hi: ['पर्सनल कंप्यूटिंग', 'एकाधिकार विरोधी कानून'], es: ['Computación personal', 'Antimonopolio'], ru: ['Персональные компьютеры', 'Антимонопольное право'], zh: ['个人电脑', '反垄断法'], ar: ['الحوسبة الشخصية', 'مكافحة الاحتكار'], fr: ['Informatique personnelle', 'Antitrust'], pt: ['Computação pessoal', 'Antitruste'], de: ['Personal Computer', 'Kartellrecht'], ja: ['パソコン', '独占禁止法'], ko: ['개인용 컴퓨터', '반독점법'] },
    sources: [
      s('Bill Gates — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Bill-Gates', 'মাইক্রোসফট ও গেটস ফাউন্ডেশনের তথ্য যাচাইকৃত।', 'Verified Microsoft career and philanthropy.'),
      s('U.S. v. Microsoft Corp. Case Archive', 'U.S. Department of Justice', 'https://www.justice.gov/atr/us-v-microsoft-corporation-browser-and-middleware', 'অ্যান্টিট্রাস্ট মামলার সরকারি নথি যাচাইকৃত।', 'Verified official DOJ antitrust case filings.')
    ]
  },

  'pers-jeff-bezos': {
    worldview: {
      bn: 'বেজোস স্বল্পমেয়াদি লাভের চেয়ে দীর্ঘমেয়াদি বিনিয়োগ, দ্রুত সরবরাহ ব্যবস্থা এবং গ্রাহক সুবিধাকে সবচেয়ে বেশি গুরুত্ব দিয়ে ব্যবসা গড়ে তুলেছেন।',
      en: 'He prioritized long-term investment, rapid logistics, and customer convenience over short-term quarterly profits.',
      hi: 'उन्होंने कम समय के लाभ के बजाय लंबी अवधि के निवेश, तेज़ डिलीवरी और ग्राहक सुविधा को प्राथमिकता दी।',
      es: 'Priorizó la inversión a largo plazo, la logística veloz y la comodidad del cliente sobre ganancias rápidas.',
      ru: 'Он ставил долгосрочные инвестиции, логистику и удобство покупателей выше быстрой прибыли.',
      zh: '他重视长期投入、高速物流与客户便利，而非短期季度利润。',
      ar: 'قدّم الاستثمار طويل الأمد والخدمات اللوجستية السريعة وراحة العملاء على الأرباح السريعة.',
      fr: 'Il privilégia l’investissement à long terme, la logistique rapide et le confort client.',
      pt: 'Priorizou investimento de longo prazo, logística rápida e conveniência ao cliente.',
      de: 'Er setzte langfristige Investitionen, schnelle Logistik und Kundenkomfort vor Kurzfristgewinne.',
      ja: '短期利益より長期投資・迅速な物流・顧客の利便性を最優先に事業を築いた。',
      ko: '단기 이익보다 장기 투자, 신속한 물류, 고객 편의를 우선해 사업을 키웠다.'
    },
    signatureWorks: {
      bn: ['অ্যামাজন (অনলাইন কেনাকাটা ও লজিস্টিকস)', 'এডব্লিউএস ক্লাউড সেবা'],
      en: ['Amazon e-commerce & logistics network', 'Amazon Web Services (AWS) cloud platform'],
      hi: ['अमेज़न ई-कॉमर्स', 'एडब्ल्यूएस क्लाउड सेवा'],
      es: ['Comercio electrónico de Amazon', 'Amazon Web Services (AWS)'],
      ru: ['Интернет-торговля Amazon', 'Облачная платформа AWS'],
      zh: ['亚马逊电商与物流', 'AWS云计算平台'],
      ar: ['تجارة أمازون الإلكترونية', 'خدمات الحوسبة السحابية AWS'],
      fr: ['E-commerce Amazon', 'Plateforme cloud AWS'],
      pt: ['Comércio eletrônico da Amazon', 'Plataforma em nuvem AWS'],
      de: ['Amazon-E-Commerce', 'Cloud-Plattform AWS'],
      ja: ['アマゾンEC・物流網', 'AWSクラウド'],
      ko: ['아마존 전자상거래', 'AWS 클라우드']
    },
    societalImpact: {
      bn: 'মানুষ কীভাবে বই ও পণ্য কেনে তা অ্যামাজন পুরোপুরি বদলে দিয়েছে, আর এডব্লিউএস বিশ্বের বড় অংশের ওয়েবসাইট ও অ্যাপের পর্দার আড়ালের সার্ভার চালায়। পাশাপাশি গুদামকর্মীদের পরিবেশ ও স্থানীয় দোকানের ওপর চাপ নিয়ে সমালোচনা রয়েছে।',
      en: 'Amazon transformed global shopping habits, and AWS quietly runs infrastructure for much of the modern web—while facing ongoing scrutiny over warehouse conditions and retail concentration (as of 2026-12-31).',
      hi: 'अमेज़न ने खरीदारी की आदत बदली और एडब्ल्यूएस इंटरनेट का बड़ा हिस्सा चलाता है, पर गोदाम कर्मियों की स्थिति पर सवाल भी उठे।',
      es: 'Cambió el comercio mundial y AWS sostiene gran parte de internet, con críticas sobre condiciones laborales.',
      ru: 'Amazon изменила торговлю, а AWS питает значительную часть интернета, при критике условий труда на складах.',
      zh: '亚马逊重塑了零售业，AWS支撑了大量网络服务，但也伴随仓储劳工与垄断争议。',
      ar: 'غيّرت أمازون عادات التسوق وتشغّل AWS جزءًا كبيرًا من الإنترنت، مع نقد متواصل لظروف العمل بالمستودعات.',
      fr: 'Amazon a transformé le commerce et AWS soutient une part majeure du web, malgré des critiques sociales.',
      pt: 'A Amazon mudou o varejo e a AWS sustenta boa parte da web, entre debates sobre condições de trabalho.',
      de: 'Amazon veränderte den Handel und AWS trägt große Teile des Webs—bei Kritik an Arbeitsbedingungen.',
      ja: '買い物の仕組みを変えAWSでネット基盤を支えた一方、倉庫労働や市場支配への批判が続く。',
      ko: '전자상거래를 혁신하고 AWS로 인터넷 기반을 떠받쳤으나 물류창고 노동 환경 논란도 이어진다.'
    },
    relevanceToday: {
      bn: 'দ্রুত ও সস্তা ডেলিভারির পেছনে কর্মীদের শ্রম ও পরিবেশগত ব্যয় কীভাবে ভারসাম্য করা যায়—বেজোসের গড়ে তোলা ব্যবস্থা আজকের বড় প্রশ্ন (তথ্য: ২০২৬-১২-৩১)।',
      en: 'The system he built highlights a daily modern tradeoff: instant, low-cost convenience versus fair labor practices and local competition (as of 2026-12-31).',
      hi: 'सस्ती व तेज़ डिलीवरी के साथ श्रमिकों के अधिकार और छोटे दुकानदारों की सुरक्षा कैसे रहे—यह आज का बड़ा सवाल है।',
      es: 'Refleja el dilema moderno entre conveniencia instantánea, condiciones laborales justas y comercio local.',
      ru: 'Его модель ставит вопрос о балансе между удобством доставки, трудом работников и малым бизнесом.',
      zh: '它折射出当代两难：即时低价的便利，与公平劳动和中小商户生存如何平衡。',
      ar: 'يوضح نموذجه مفاضلة اليوم بين الراحة الفورية وحقوق العمال والمنافسة المحلية العادلة.',
      fr: 'Son modèle illustre le dilemme entre livraison immédiate, droits des travailleurs et commerce local.',
      pt: 'Evidencia o dilema atual entre conveniência rápida, trabalho justo e comércio local.',
      de: 'Sein Modell zeigt das Spannungsfeld zwischen Bequemlichkeit, fairen Arbeitsbedingungen und lokalem Handel.',
      ja: '即時配送の利便性と、労働環境・地域商店保護とのバランスが今も問われている。',
      ko: '즉시 배송의 편리함과 공정한 노동·지역 상권 보호 사이의 균형 문제를 선명히 보여준다.'
    },
    relatedPeople: { bn: ['ইলন মাস্ক', 'জন ডি. রকফেলার'], en: ['Elon Musk', 'John D. Rockefeller'], hi: ['एलन मस्क', 'जॉन डी. रॉकफेलर'], es: ['Elon Musk', 'John D. Rockefeller'], ru: ['Илон Маск', 'Джон Д. Рокфеллер'], zh: ['埃隆·马斯克', '约翰·D·洛克菲勒'], ar: ['إيلون ماسك', 'روكفلر'], fr: ['Elon Musk', 'John D. Rockefeller'], pt: ['Elon Musk', 'John D. Rockefeller'], de: ['Elon Musk', 'John D. Rockefeller'], ja: ['イーロン・マスク', 'ロックフェラー'], ko: ['일론 머스크', '록펠러'] },
    relatedBooks: { bn: ['অ্যামাজন ও ক্লাউড অবকাঠামোর ইতিহাস'], en: ['Amazon Web Services documentation & history'], hi: ['एडब्ल्यूएस इतिहास'], es: ['Historia de AWS'], ru: ['История AWS'], zh: ['AWS发展史'], ar: ['تاريخ AWS'], fr: ['Histoire d’AWS'], pt: ['História da AWS'], de: ['Geschichte von AWS'], ja: ['AWSの歴史'], ko: ['AWS 역사'] },
    relatedTopics: { bn: ['ই-কমার্স', 'ক্লাউড কম্পিউটিং'], en: ['E-commerce', 'Cloud computing'], hi: ['ई-कॉमर्स', 'क्लाउड कंप्यूटिंग'], es: ['Comercio electrónico', 'Nube'], ru: ['Электронная торговля', 'Облачные технологии'], zh: ['电子商务', '云计算'], ar: ['التجارة الإلكترونية', 'الحوسبة السحابية'], fr: ['E-commerce', 'Cloud computing'], pt: ['E-commerce', 'Nuvem'], de: ['E-Commerce', 'Cloud-Computing'], ja: ['電子商取引', 'クラウド'], ko: ['전자상거래', '클라우드'] },
    sources: [
      s('Jeff Bezos — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Jeff-Bezos', 'অ্যামাজন প্রতিষ্ঠা, এডব্লিউএস ও ব্লু অরিজিন যাচাইকৃত।', 'Verified Amazon, AWS, and Blue Origin history.'),
      s('Amazon — Company History & Antitrust Context', 'Encyclopædia Britannica', 'https://www.britannica.com/money/Amazoncom', '১৯৯৪ সালে শুরু, লজিস্টিকস ও সমালোচনা যাচাইকৃত।', 'Verified growth, logistics, and market scrutiny.')
    ]
  },

  'pers-tim-berners-lee': {
    worldview: {
      bn: 'তিনি বিশ্বাস করেন ওয়েব হওয়া উচিত সবার জন্য উন্মুক্ত, বিনামূল্যের এবং কোনো একটি কোম্পানি বা সরকারের একচেটিয়া নিয়ন্ত্রণের বাইরে।',
      en: 'He believes the web should stay open, royalty-free, and independent of control by any single company or government.',
      hi: 'वे मानते हैं कि वेब सबके लिए खुला, निःशुल्क और किसी एक कंपनी या सरकार के नियंत्रण से मुक्त रहना चाहिए।',
      es: 'Defiende que la web debe seguir abierta, libre de regalías y fuera del control único de empresas o gobiernos.',
      ru: 'Он убежден, что веб должен оставаться открытым, бесплатным и независимым от монополий.',
      zh: '他坚持万维网应当保持开放、免版税，不受单一公司或政府垄断。',
      ar: 'يؤمن بوجوب بقاء الويب مفتوحًا ومجانيًا وبعيدًا عن سيطرة شركة واحدة أو حكومة واحدة.',
      fr: 'Il défend un web ouvert, sans redevances et libre de tout contrôle unique.',
      pt: 'Defende que a web deve seguir aberta, livre de royalties e fora de controle exclusivo.',
      de: 'Er tritt für ein offenes, lizenzfreies Web ohne Kontrolle einzelner Konzerne oder Staaten ein.',
      ja: 'ウェブは誰もが無料で使え、特定の企業や政府に独占されない開かれた仕組みであるべきだとする。',
      ko: '웹은 누구나 무료로 쓰고 특정 기업이나 정부에 독점되지 않은 열린 공간이어야 한다고 믿는다.'
    },
    signatureWorks: {
      bn: ['ওয়ার্ল্ড ওয়াইড ওয়েব—এইচটিটিপি, এইচটিএমএল ও ইউআরএল'],
      en: ['World Wide Web (HTTP, HTML, URL)'],
      hi: ['वर्ल्ड वाइड वेब (HTTP, HTML, URL)'],
      es: ['World Wide Web (HTTP, HTML, URL)'],
      ru: ['Всемирная паутина (HTTP, HTML, URL)'],
      zh: ['万维网（HTTP、HTML、URL）'],
      ar: ['الشبكة العنكبوتية العالمية (HTTP، HTML، URL)'],
      fr: ['World Wide Web (HTTP, HTML, URL)'],
      pt: ['World Wide Web (HTTP, HTML, URL)'],
      de: ['World Wide Web (HTTP, HTML, URL)'],
      ja: ['World Wide Web（HTTP・HTML・URL）'],
      ko: ['월드 와이드 웹(HTTP, HTML, URL)']
    },
    societalImpact: {
      bn: '১৯৯৩ সালে সার্ন ওয়েব প্রযুক্তি সবার জন্য বিনামূল্যে উন্মুক্ত করে দেওয়ায় শিক্ষা, সংবাদ, বিজ্ঞান, কেনাকাটা ও যোগাযোগ—সবকিছুই বিশ্বজুড়ে বদলে গেছে।',
      en: 'CERN’s 1993 decision to release the web royalty-free unlocked modern education, publishing, science collaboration, and everyday communication.',
      hi: '1993 में वेब को निःशुल्क उपलब्ध कराने से शिक्षा, विज्ञान, समाचार और संचार की दुनिया बदल गई।',
      es: 'Al liberar la web sin regalías en 1993, se transformaron la educación, la ciencia y la comunicación global.',
      ru: 'Решение сделать веб бесплатным в 1993 году преобразило образование, науку и общение.',
      zh: '1993年万维网免版税开放后，教育、新闻、科研与日常交流被彻底改变。',
      ar: 'أتاح قرار إتاحة الويب مجانًا عام 1993 تحولًا عالميًا في التعليم والصحافة والعلوم والتواصل.',
      fr: 'La mise à disposition gratuite du web en 1993 transforma l’éducation, la science et l’information.',
      pt: 'A liberação gratuita da web em 1993 transformou educação, ciência, imprensa e comunicação.',
      de: 'Die lizenzfreie Freigabe 1993 veränderte Bildung, Wissenschaft und Kommunikation grundlegend.',
      ja: '1993年の無償公開により教育・科学・報道・日常のやり取りが一変した。',
      ko: '1993년 웹의 무료 공개는 교육, 과학, 언론, 일상 소통의 방식을 근본적으로 바꾸었다.'
    },
    relevanceToday: {
      bn: 'ভুয়া তথ্য, ব্যক্তিগত তথ্যের গোপনীয়তা ও বড় প্ল্যাটফর্মের আধিপত্যের যুগে উন্মুক্ত ওয়েব ও ব্যবহারকারীর নিয়ন্ত্রণের পক্ষে তাঁর সতর্কবার্তা আজও খুব জরুরি (তথ্য: ২০২৬-১২-৩১)।',
      en: 'Amid misinformation, tracking, and platform dominance, his calls for privacy and user control over personal data remain urgent (as of 2026-12-31).',
      hi: 'गलत सूचना और डेटा गोपनीयता के दौर में खुले वेब और उपयोगकर्ता के नियंत्रण पर उनकी चेतावनी बहुत महत्वपूर्ण है।',
      es: 'Frente a la desinformación y el rastreo de datos, su defensa de la privacidad y el web abierto sigue vigente.',
      ru: 'На фоне дезинформации и слежки его призыв к открытому вебу и контролю данных особенно актуален.',
      zh: '面对虚假信息与数据隐私挑战，他对开放网络与用户数据自主权的呼吁尤为迫切。',
      ar: 'في ظل التضليل وانتهاك الخصوصية، تظل دعوته لحماية البيانات وبقاء الويب مفتوحًا ملحة للغاية.',
      fr: 'Face à la désinformation et au pistage, son plaidoyer pour la vie privée et le web ouvert demeure urgent.',
      pt: 'Diante da desinformação e coleta de dados, sua defesa da privacidade e web aberta segue urgente.',
      de: 'Angesichts von Desinformation und Datensammlung bleibt sein Ruf nach offenem Web hochaktuell.',
      ja: '誤情報や個人情報収集が進む今、利用者が自分のデータを守る開かれたウェブの理念が重い。',
      ko: '허위 정보와 데이터 수집 시대에도 열린 웹과 개인 데이터 주권을 지키자는 그의 외침은 절실하다.'
    },
    relatedPeople: { bn: ['জগদীশচন্দ্র বসু', 'বিল গেটস'], en: ['Jagadish Chandra Bose', 'Bill Gates'], hi: ['जगदीशचंद्र बोस', 'बिल गेट्स'], es: ['Jagadish Chandra Bose', 'Bill Gates'], ru: ['Джагадиш Бос', 'Билл Гейтс'], zh: ['贾格迪什·博斯', '比尔·盖茨'], ar: ['جاغاديش بوس', 'بيل غيتس'], fr: ['Jagadish Chandra Bose', 'Bill Gates'], pt: ['Jagadish Chandra Bose', 'Bill Gates'], de: ['Jagadish Chandra Bose', 'Bill Gates'], ja: ['ジャガディッシュ・ボース', 'ビル・ゲイツ'], ko: ['자가디시 보스', '빌 게이츠'] },
    relatedBooks: { bn: ['উইভিং দ্য ওয়েব'], en: ['Weaving the Web (1999)'], hi: ['वीविंग द वेब'], es: ['Tejiendo la red'], ru: ['Плетя паутину'], zh: ['《编织万维网》'], ar: ['نسج الشبكة'], fr: ['Weaving the Web'], pt: ['Tecendo a Web'], de: ['Der Web-Report'], ja: ['『Webの創成』'], ko: ['『웹의 직조』'] },
    relatedTopics: { bn: ['উন্মুক্ত ওয়েব', 'তথ্য গোপনীয়তা'], en: ['Open web', 'Digital privacy'], hi: ['ओपन वेब', 'डिजिटल गोपनीयता'], es: ['Web abierta', 'Privacidad digital'], ru: ['Открытый веб', 'Приватность'], zh: ['开放网络', '数据隐私'], ar: ['الويب المفتوح', 'الخصوصية الرقمية'], fr: ['Web ouvert', 'Vie privée'], pt: ['Web aberta', 'Privacidade'], de: ['Offenes Web', 'Datenschutz'], ja: ['オープンウェブ', 'プライバシー'], ko: ['열린 웹', '디지털 프라이버시'] },
    sources: [
      s('Tim Berners-Lee — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Tim-Berners-Lee', '১৯৮৯ সালের প্রস্তাব ও ওয়েব উদ্ভাবন যাচাইকৃত।', 'Verified 1989 proposal and web invention.'),
      s('The Birth of the Web', 'CERN', 'https://home.cern/science/computing/birth-web', '১৯৯৩ সালের বিনামূল্যে উন্মুক্ত করার ঘোষণা যাচাইকৃত।', 'Verified 1993 royalty-free CERN release.')
    ]
  },

  'pers-mansa-musa': {
    worldview: {
      bn: 'মালি সাম্রাজ্যের সম্পদকে শুধু প্রাসাদেই আটকে না রেখে শিক্ষা, স্থাপত্য, বাণিজ্য ও ধর্মীয় জ্ঞানচর্চার পৃষ্ঠপোষকতায় ব্যয় করেছিলেন তিনি।',
      en: 'He used Mali’s gold and trade wealth not only for display, but to patronize mosques, schools, libraries, and scholarship across West Africa.',
      hi: 'उन्होंने माली की संपदा को केवल विलास में नहीं, बल्कि शिक्षा, पुस्तकालयों और स्थापत्य में लगाया।',
      es: 'Usó la riqueza comercial de Malí para patrocinar mezquitas, escuelas, bibliotecas y eruditos.',
      ru: 'Он направлял богатство Мали на мечети, школы, библиотеки и поддержку ученых.',
      zh: '他将马里的黄金与贸易财富投入清真寺、学校、图书馆与学术赞助。',
      ar: 'وظّف ثروة مالي التجارية في رعاية المساجد والمدارس والمكتبات والعلماء بغرب أفريقيا.',
      fr: 'Il investit les richesses du Mali dans des mosquées, écoles, bibliothèques et savoirs.',
      pt: 'Usou a riqueza do Mali para financiar mesquitas, escolas, bibliotecas e estudiosos.',
      de: 'Er nutzte Malis Reichtum zur Förderung von Moscheen, Schulen, Bibliotheken und Gelehrten.',
      ja: 'マリ帝国の富をモスク・学校・図書館・学問の支援に注いだ。',
      ko: '말리의 부를 모스크와 학교, 도서관, 학문 후원에 적극 투자했다.'
    },
    signatureWorks: {
      bn: ['জিঙ্গুয়েরেবের মসজিদ ও টিম্বাকটুর জ্ঞানকেন্দ্রের পৃষ্ঠপোষকতা', '১৩২৪ সালের ঐতিহাসিক হজযাত্রা'],
      en: ['Patronage of Djinguereber Mosque and Timbuktu scholarship', '1324 pilgrimage to Mecca'],
      hi: ['टिंबक्टू ज्ञान केंद्र व जिंगेरेबर मस्जिद', '1324 की हज यात्रा'],
      es: ['Mezquita de Djinguereber y saber en Tombuctú', 'Peregrinación de 1324'],
      ru: ['Мечеть Джингеребер и ученость Тимбукту', 'Паломничество 1324 года'],
      zh: ['赞助津加里贝尔清真寺与廷巴克图学术', '1324年朝圣之旅'],
      ar: ['رعاية مسجد جينغريبير وعلم تمبكتو', 'رحلة الحج عام 1324'],
      fr: ['Mosquée Djingareyber et savoir de Tombouctou', 'Pèlerinage de 1324'],
      pt: ['Mesquita Djinguereber e centros de Timbuktu', 'Peregrinação de 1324'],
      de: ['Djinguereber-Moschee und Gelehrsamkeit in Timbuktu', 'Pilgerfahrt 1324'],
      ja: ['ジンゲレベル・モスクとトンブクトゥの学問支援', '1324年の巡礼'],
      ko: ['징게레베르 모스크와 팀북투 학문 후원', '1324년 성지 순례']
    },
    societalImpact: {
      bn: 'তাঁর হজযাত্রার পর ১৩৭৫ সালের ইউরোপীয় কাতালান অ্যাটলাস মানচিত্রে পশ্চিম আফ্রিকার এই সমৃদ্ধ রাজ্যের কথা ছড়িয়ে পড়ে এবং টিম্বাকটু শিক্ষা ও বাণিজ্যের বড় কেন্দ্রে পরিণত হয়।',
      en: 'His journey put West Africa prominently on European maps like the 1375 Catalan Atlas and helped turn Timbuktu into a thriving center of learning and trade.',
      hi: 'उनकी यात्रा से 1375 के कैटलन एटलस पर माली को प्रमुख स्थान मिला और टिंबक्टू ज्ञान का केंद्र बना।',
      es: 'Su viaje puso a África occidental en mapas como el Atlas Catalán (1375) e impulsó a Tombuctú.',
      ru: 'Его путь прославил Мали на картах вроде Каталанского атласа (1375) и возвысил Тимбукту.',
      zh: '他的朝圣让西非显著出现在1375年《加泰罗尼亚地图集》上，并推动廷巴克图成为学术重镇。',
      ar: 'أبرزت رحلته غرب أفريقيا في الأطلس الكتالوني (1375) وأسهمت في ازدهار تمبكتو مركزًا للعلم والتجارة.',
      fr: 'Son voyage plaça le Mali sur l’Atlas catalan (1375) et fit rayonner Tombouctou.',
      pt: 'Sua viagem destacou o Mali no Atlas Catalão (1375) e impulsionou o saber em Timbuktu.',
      de: 'Seine Reise brachte Mali prominent in den Katalanischen Atlas (1375) und stärkte Timbuktu.',
      ja: '彼の巡礼でマリは1375年のカタロニア地図帳に描かれ、トンブクトゥは学問の都となった。',
      ko: '순례 뒤 말리는 1375년 카탈로니아 지도책에 실렸고 팀북투는 학문·무역 중심지로 번성했다.'
    },
    relevanceToday: {
      bn: 'আফ্রিকার ইতিহাস যে কেবল দারিদ্র্য বা পরাধীনতার গল্প নয়—বরং প্রাচীন বাণিজ্য, জ্ঞান ও স্থাপত্যের সমৃদ্ধ ঐতিহ্য—মানসা মুসা তা স্পষ্টভাবে মনে করিয়ে দেন।',
      en: 'Mansa Musa reminds readers that Africa’s history holds powerful traditions of trade, architecture, and scholarship—though exact modern dollar rankings remain rough estimates.',
      hi: 'वे याद दिलाते हैं कि अफ्रीका का इतिहास व्यापार, ज्ञान और समृद्धि की महान परंपराओं से भरा है।',
      es: 'Recuerda la rica historia africana de comercio, arquitectura y saber, más allá de estimaciones modernas inciertas.',
      ru: 'Он напоминает о богатой истории торговли, архитектуры и учености в Африке.',
      zh: '他提醒世人非洲历史蕴含着辉煌的贸易、建筑与学术传统。',
      ar: 'يذكّرنا بأن تاريخ أفريقيا حافل بتقاليد مزدهرة من التجارة والعمارة والعلم.',
      fr: 'Il rappelle la richesse des traditions africaines de commerce, d’architecture et de savoir.',
      pt: 'Lembra que a história africana guarda ricas tradições de comércio, arquitetura e saber.',
      de: 'Er erinnert an Afrikas starke Traditionen in Handel, Architektur und Gelehrsamkeit.',
      ja: 'アフリカ史が豊かな交易・建築・学問の歴史を持つことを改めて示している。',
      ko: '아프리카 역사가 찬란한 무역·건축·학문의 전통을 품고 있음을 일깨운다.'
    },
    relatedPeople: { bn: ['ইবনে খালদুন'], en: ['Ibn Khaldun'], hi: ['इब्न खल्दून'], es: ['Ibn Jaldún'], ru: ['Ибн Хальдун'], zh: ['伊本·赫勒敦'], ar: ['ابن خلدون'], fr: ['Ibn Khaldoun'], pt: ['Ibn Khaldun'], de: ['Ibn Chaldūn'], ja: ['イブン・ハルドゥーン'], ko: ['이븐 할둔'] },
    relatedBooks: { bn: ['কাতালান অ্যাটলাস (১৩৭৫)'], en: ['Catalan Atlas (1375)'], hi: ['कैटलन एटलस (1375)'], es: ['Atlas Catalán (1375)'], ru: ['Каталанский атлас (1375)'], zh: ['《加泰罗尼亚地图集》（1375）'], ar: ['الأطلس الكتالوني (1375)'], fr: ['Atlas catalan (1375)'], pt: ['Atlas Catalão (1375)'], de: ['Katalanischer Atlas (1375)'], ja: ['カタロニア地図帳（1375）'], ko: ['카탈로니아 지도책(1375)'] },
    relatedTopics: { bn: ['মালি সাম্রাজ্য', 'টিম্বাকটু'], en: ['Mali Empire', 'Timbuktu'], hi: ['माली साम्राज्य', 'टिंबक्टू'], es: ['Imperio de Malí', 'Tombuctú'], ru: ['Империя Мали', 'Тимбукту'], zh: ['马里帝国', '廷巴克图'], ar: ['إمبراطورية مالي', 'تمبكتو'], fr: ['Empire du Mali', 'Tombouctou'], pt: ['Império do Mali', 'Timbuktu'], de: ['Malireich', 'Timbuktu'], ja: ['マリ帝国', 'トンブクトゥ'], ko: ['말리 제국', '팀북투'] },
    sources: [
      s('Musa I of Mali', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Musa-I-of-Mali', 'মালি সাম্রাজ্য ও ১৩২৪ হজযাত্রা যাচাইকৃত।', 'Verified reign and 1324 pilgrimage.'),
      s('Catalan Atlas (1375)', 'Wikipedia', 'https://en.wikipedia.org/wiki/Catalan_Atlas', '১৩৭৫ সালের মানচিত্রে মানসা মুসার উল্লেখ যাচাইকৃত।', 'Verified 1375 map depiction and legacy.')
    ]
  },

  'pers-rockefeller': {
    worldview: {
      bn: 'অপচয় কমিয়ে উৎপাদন ও পরিবহনে কঠোর দক্ষতা আনাকে তিনি ব্যবসার সাফল্যের মূল মন্ত্র মনে করতেন; আর জীবনের পরের ভাগে চিকিৎসা ও শিক্ষায় সুপরিকল্পিত দানের ওপর জোর দেন।',
      en: 'He treated strict efficiency and eliminating waste as the key to building Standard Oil—and later applied the same systematic mindset to medical philanthropy.',
      hi: 'उन्होंने खर्च कम करने और कार्यक्षमता बढ़ाने को व्यापार की कुंजी माना, और बाद में चिकित्सा व शिक्षा दान पर ध्यान दिया।',
      es: 'Buscó máxima eficiencia para levantar Standard Oil y luego aplicó el mismo método a la filantropía médica.',
      ru: 'Он делал ставку на строгую эффективность в нефти, а позже — на системную помощь медицине и образованию.',
      zh: '他以严控成本与高效整合建起标准石油，晚年又将同样的方法用于医学慈善。',
      ar: 'رأى في الكفاءة وخفض الهدر مفتاح نجاح ستاندرد أويل، ثم طبّق النهج نفسه في تمويل الطب والتعليم.',
      fr: 'Il misa sur l’efficacité rigoureuse pour Standard Oil, puis sur une philanthropie médicale structurée.',
      pt: 'Apostou em eficiência rígida na Standard Oil e depois em filantropia médica planejada.',
      de: 'Er setzte auf strikte Effizienz im Ölgeschäft und später auf geplante Medizinstiftungen.',
      ja: '徹底した効率化で石油産業を築き、晩年は計画的な医学・教育支援へ資金を投じた。',
      ko: '철저한 효율성으로 석유 사업을 키운 뒤 말년에는 체계적 의학·교육 기부에 나섰다.'
    },
    signatureWorks: {
      bn: ['স্ট্যান্ডার্ড অয়েল প্রতিষ্ঠা', 'রকফেলার ফাউন্ডেশন ও চিকিৎসা গবেষণা সহায়তা'],
      en: ['Standard Oil Company', 'Rockefeller Foundation & medical research funding'],
      hi: ['स्टैंडर्ड ऑयल', 'रॉकफेलर फाउंडेशन'],
      es: ['Standard Oil', 'Fundación Rockefeller'],
      ru: ['Standard Oil', 'Фонд Рокфеллера'],
      zh: ['标准石油公司', '洛克菲勒基金会'],
      ar: ['ستاندرد أويل', 'مؤسسة روكفلر'],
      fr: ['Standard Oil', 'Fondation Rockefeller'],
      pt: ['Standard Oil', 'Fundação Rockefeller'],
      de: ['Standard Oil', 'Rockefeller-Stiftung'],
      ja: ['スタンダード・オイル', 'ロックフェラー財団'],
      ko: ['스탠더드 오일', '록펠러 재단']
    },
    societalImpact: {
      bn: 'আধুনিক তেল ও জ্বালানি শিল্পের কাঠামো তাঁর হাতেই তৈরি হয়। তাঁর একচেটিয়া ব্যবসার বিরুদ্ধে ১৯১১ সালের মার্কিন সুপ্রিম কোর্টের রায় আধুনিক প্রতিযোগিতা আইন গড়ে তুলেছে, আর তাঁর দানে বহু চিকিৎসা গবেষণা প্রতিষ্ঠান প্রতিষ্ঠিত হয়েছে।',
      en: 'He shaped the modern oil industry, triggered the landmark 1911 antitrust breakup that defined competition law, and funded major medical institutions and universities.',
      hi: 'आधुनिक तेल उद्योग को आकार देने के साथ 1911 में उनके खिलाफ आया फैसला प्रतिस्पर्धा कानून की नींव बना।',
      es: 'Moldeó la industria petrolera, impulsó la ley antimonopolio de 1911 y financió centros médicos clave.',
      ru: 'Он сформировал нефтяную отрасль; раздел его компании в 1911 году заложил основу антимонопольного права.',
      zh: '他塑造了现代石油业，1911年的拆分案奠定了反垄断法里程碑，他也资助了重要医学机构。',
      ar: 'شكّل صناعة النفط الحديثة وأدى تفكيك شركته عام 1911 إلى ترسيخ قوانين مكافحة الاحتكار.',
      fr: 'Il façonna l’industrie pétrolière ; le démantèlement de 1911 marqua le droit antitrust.',
      pt: 'Moldou o setor petrolífero; a divisão de 1911 marcou as leis antitruste e sua fundação apoiou a medicina.',
      de: 'Er prägte die Ölindustrie; die Zerschlagung 1911 schuf modernes Kartellrecht.',
      ja: '石油産業を築き、1911年の分割判決は独占禁止法の画期となった。',
      ko: '석유 산업을 재편했고 1911년 분할 판결은 반독점법의 이정표가 됐다.'
    },
    relevanceToday: {
      bn: 'বড় কোনো কোম্পানি একচেটিয়া হয়ে পড়লে আইন কীভাবে প্রতিযোগিতা রক্ষা করে এবং বড় ধনসম্পদ সমাজে কীভাবে কাজে লাগে—রকফেলারের জীবন আজও তার সবচেয়ে পরিচিত উদাহরণ।',
      en: 'His legacy remains central whenever societies debate breaking up monopolies or judging philanthropy built on vast industrial fortunes.',
      hi: 'जब भी बड़ी कंपनियों के एकाधिकार और दान पर चर्चा होती है, रॉकफेलर का उदाहरण सबसे पहले आता है।',
      es: 'Su legado vuelve siempre que se debate frenar monopolios o evaluar grandes filantropías.',
      ru: 'Его имя всплывает всегда, когда обсуждают монополии и крупную благотворительность.',
      zh: '每当社会讨论拆分垄断巨头或评价巨富慈善时，洛克菲勒都是核心参照。',
      ar: 'يبرز اسمه دائمًا عند نقاش تفكيك الاحتكارات أو تقييم العمل الخيري الناتج عن ثروات كبرى.',
      fr: 'Son cas revient dès qu’on débat de monopole ou de philanthropie issue de grandes fortunes.',
      pt: 'Seu nome volta sempre que se discute monopólio ou filantropia de grandes fortunas.',
      de: 'Sein Erbe prägt bis heute jede Debatte über Monopole und Großstiftungen.',
      ja: '巨大企業の独占規制や巨額の慈善活動を論じる際、今も最もよく参照される。',
      ko: '거대 기업의 독점 규제와 막대한 부의 사회 환원을 논할 때 빠지지 않는 사례다.'
    },
    relatedPeople: { bn: ['অ্যান্ড্রু কার্নেগি', 'বিল গেটস'], en: ['Andrew Carnegie', 'Bill Gates'], hi: ['एंड्र्यू कार्नेगी', 'बिल गेट्स'], es: ['Andrew Carnegie', 'Bill Gates'], ru: ['Эндрю Карнеги', 'Билл Гейтс'], zh: ['安德鲁·卡内基', '比尔·盖茨'], ar: ['أندرو كارنيغي', 'بيل غيتس'], fr: ['Andrew Carnegie', 'Bill Gates'], pt: ['Andrew Carnegie', 'Bill Gates'], de: ['Andrew Carnegie', 'Bill Gates'], ja: ['アンドリュー・カーネギー', 'ビル・ゲイツ'], ko: ['앤드루 카네기', '빌 게이츠'] },
    relatedBooks: { bn: ['স্ট্যান্ডার্ড অয়েল বনাম যুক্তরাষ্ট্র (১৯১১ রায়)'], en: ['Standard Oil Co. of NJ v. United States (1911)'], hi: ['स्टैंडर्ड ऑयल मामला (1911)'], es: ['Caso Standard Oil (1911)'], ru: ['Дело Standard Oil (1911)'], zh: ['1911年标准石油反垄断案'], ar: ['قضية ستاندرد أويل (1911)'], fr: ['Affaire Standard Oil (1911)'], pt: ['Caso Standard Oil (1911)'], de: ['Standard-Oil-Urteil (1911)'], ja: ['スタンダード・オイル判決（1911）'], ko: ['스탠더드 오일 판결(1911)'] },
    relatedTopics: { bn: ['তেল শিল্প', 'প্রতিযোগিতা আইন'], en: ['Petroleum industry', 'Antitrust law'], hi: ['तेल उद्योग', 'प्रतिस्पर्धा कानून'], es: ['Industria petrolera', 'Antimonopolio'], ru: ['Нефтяная отрасль', 'Антимонопольное право'], zh: ['石油工业', '反垄断法'], ar: ['صناعة النفط', 'مكافحة الاحتكار'], fr: ['Industrie pétrolière', 'Antitrust'], pt: ['Indústria do petróleo', 'Antitruste'], de: ['Ölindustrie', 'Kartellrecht'], ja: ['石油産業', '独占禁止法'], ko: ['석유 산업', '반독점법'] },
    sources: [
      s('John D. Rockefeller — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/John-D-Rockefeller', 'স্ট্যান্ডার্ড অয়েল ও ফাউন্ডেশন যাচাইকৃত।', 'Verified Standard Oil and philanthropy.'),
      s('Standard Oil Co. of New Jersey v. United States (1911)', 'Justia U.S. Supreme Court', 'https://supreme.justia.com/cases/federal/us/221/1/', '১৯১১ সালের মার্কিন সুপ্রিম কোর্টের রায় যাচাইকৃত।', 'Verified 1911 Supreme Court breakup ruling.')
    ]
  },

  'pers-carnegie': {
    worldview: {
      bn: 'নিজের বিখ্যাত প্রবন্ধ "সম্পদের সুসমাচার"-এ কার্নেগি লিখেছিলেন—জীবনের শুরুতে সম্পদ গড়লেও শেষভাগে তা সাধারণ মানুষের শিক্ষা ও লাইব্রেরির জন্য ফিরিয়ে দেওয়া ধনীদের নৈতিক দায়িত্ব।',
      en: 'In his essay “The Gospel of Wealth,” Carnegie argued that wealthy citizens have a duty to return surplus fortunes to society through education and public libraries.',
      hi: 'अपने लेख में उन्होंने लिखा कि अमीरों का कर्तव्य है कि वे अतिरिक्त धन को शिक्षा और पुस्तकालयों के लिए समाज को लौटाएँ।',
      es: 'En «El Evangelio de la Riqueza» defendió devolver el exceso de fortuna en educación y bibliotecas públicas.',
      ru: 'В эссе «Евангелие богатства» он писал о долге возвращать излишек состояния через школы и библиотеки.',
      zh: '他在《财富的福音》中主张，富人应将多余财富回馈社会以建设学校与公共图书馆。',
      ar: 'دعا في مقاله «إنجيل الثروة» إلى إعادة الفائض من الثروات للمجتمع عبر التعليم والمكتبات العامة.',
      fr: 'Dans « L’Évangile de la richesse », il affirma le devoir de redonner sa fortune via les bibliothèques et l’éducation.',
      pt: 'Em «O Evangelho da Riqueza», defendeu devolver a fortuna excedente em educação e bibliotecas públicas.',
      de: 'In „The Gospel of Wealth“ forderte er, Vermögen durch Bildung und Bibliotheken zurückzugeben.',
      ja: '著書『富の福音』で、余剰資産を教育や公共図書館に還元する責任を説いた。',
      ko: '「부의 복음」에서 부자는 잉여 재산을 교육과 공공 도서관으로 사회에 환원해야 한다고 주장했다.'
    },
    signatureWorks: {
      bn: ['কার্নেগি স্টিল কোম্পানি', '২,৫০০-এর বেশি পাবলিক লাইব্রেরি অর্থায়ন', 'কার্নেগি হল ও দাতব্য প্রতিষ্ঠান'],
      en: ['Carnegie Steel Company', 'Funding for 2,500+ public libraries', 'Carnegie Hall & philanthropy'],
      hi: ['कार्नेगी स्टील', '2,500 से अधिक सार्वजनिक पुस्तकालय'],
      es: ['Carnegie Steel', 'Más de 2.500 bibliotecas públicas'],
      ru: ['Carnegie Steel', 'Более 2500 публичных библиотек'],
      zh: ['卡内基钢铁公司', '资助2500多座公共图书馆'],
      ar: ['كارنيغي ستيل', 'تمويل أكثر من 2500 مكتبة عامة'],
      fr: ['Carnegie Steel', 'Plus de 2 500 bibliothèques publiques'],
      pt: ['Carnegie Steel', 'Mais de 2.500 bibliotecas públicas'],
      de: ['Carnegie Steel', 'Über 2.500 öffentliche Bibliotheken'],
      ja: ['カーネギー鉄鋼', '2500以上の公共図書館建設支援'],
      ko: ['카네기 철강', '2,500곳 이상 공공 도서관 지원']
    },
    societalImpact: {
      bn: 'সস্তা ও টেকসই ইস্পাত সেতু, রেলপথ ও উঁচু ভবন নির্মাণ সহজ করেছে; আর তাঁর অর্থায়নে তৈরি হাজারো লাইব্রেরি সাধারণ ও শ্রমজীবী মানুষের জন্য পড়াশোনার দরজা খুলে দিয়েছে—যদিও ১৮৯২ সালের হোমস্টেড ধর্মঘট তাঁর ভাবমূর্তিতে বড় দাগ রেখেছে।',
      en: 'Cheaper steel enabled modern bridges, rails, and skyscrapers, and his libraries opened free reading to millions—though the violent 1892 Homestead strike remains a major stain on his labor record.',
      hi: 'सस्ते इस्पात से पुल और रेल बनीं व पुस्तकालयों से लाखों को पढ़ने का अवसर मिला, पर 1892 की होमस्टेड हड़ताल बड़ी आलोचना का विषय रही।',
      es: 'El acero barato impulsó puentes y trenes y sus bibliotecas abrieron la lectura a millones, junto a la dura huelga de Homestead (1892).',
      ru: 'Дешевая сталь позволила строить мосты и железные дороги, библиотеки открыли знания миллионам, но стачка 1892 года остается тенью.',
      zh: '廉价钢材推动了桥梁与铁路建设，图书馆惠及无数民众，但1892年宅地罢工仍是重要争议。',
      ar: 'مكّن الصلب الرخيص بناء الجسور وفتحت مكتباته باب القراءة للملايين، مع بقاء إضراب هومستيد (1892) نقطة نقد بارزة.',
      fr: 'L’acier permit ponts et rails et ses bibliothèques aidèrent des millions de lecteurs, malgré la grève de Homestead (1892).',
      pt: 'O aço viabilizou pontes e trilhos e as bibliotecas abriram acesso à leitura, apesar da greve de Homestead (1892).',
      de: 'Günstiger Stahl prägte Brücken und Bahnen, Bibliotheken bildeten Millionen—überschattet vom Homestead-Streik 1892.',
      ja: '安価な鋼鉄と2500超の図書館を残したが、1892年のホームステッド争議は厳しい批判を受ける。',
      ko: '저렴한 강철과 수많은 도서관을 남겼으나 1892년 홈스테드 파업 진압은 큰 오점으로 남았다.'
    },
    relevanceToday: {
      bn: 'জনহিতকর কাজের প্রশংসা করার সময় শ্রমিকদের ন্যায্য মজুরি ও নিরাপত্তার বিষয়টি যে বাদ দেওয়া যায় না—কার্নেগির জীবন তা স্পষ্টভাবে মনে করিয়ে দেয়।',
      en: 'His life highlights a modern question: generous philanthropy does not erase how workers were treated while the fortune was built.',
      hi: 'उनका जीवन याद दिलाता है कि बड़ा दान श्रमिकों के उचित व्यवहार और सुरक्षा की जगह नहीं ले सकता।',
      es: 'Recuerda que la gran filantropía no borra cómo se trató a los trabajadores al crear la riqueza.',
      ru: 'Его судьба напоминает, что благотворительность не отменяет вопроса об отношении к рабочим.',
      zh: '他的经历提醒后人：慷慨慈善不能掩盖财富积累过程中对待劳工的方式。',
      ar: 'تذكّرنا قصته بأن العمل الخيري السخي لا يمحو كيفية معاملة العمال أثناء بناء الثروة.',
      fr: 'Son parcours rappelle que la générosité n’efface pas la manière dont les ouvriers ont été traités.',
      pt: 'Lembra que doações generosas não apagam como os trabalhadores foram tratados ao gerar a riqueza.',
      de: 'Sein Leben zeigt: Große Spenden ersetzen keinen fairen Umgang mit Beschäftigten.',
      ja: '巨額の寄付があっても、資産を築く過程での労働環境への責任は消えないと示している。',
      ko: '후한 기부 활동이 부를 쌓는 과정에서 노동자를 대한 방식을 지우지는 못함을 일깨운다.'
    },
    relatedPeople: { bn: ['জন ডি. রকফেলার', 'বিল গেটস'], en: ['John D. Rockefeller', 'Bill Gates'], hi: ['जॉन डी. रॉकफेलर', 'बिल गेट्स'], es: ['John D. Rockefeller', 'Bill Gates'], ru: ['Джон Д. Рокфеллер', 'Билл Гейтс'], zh: ['约翰·D·洛克菲勒', '比尔·盖茨'], ar: ['روكفلر', 'بيل غيتس'], fr: ['John D. Rockefeller', 'Bill Gates'], pt: ['John D. Rockefeller', 'Bill Gates'], de: ['John D. Rockefeller', 'Bill Gates'], ja: ['ロックフェラー', 'ビル・ゲイツ'], ko: ['록펠러', '빌 게이츠'] },
    relatedBooks: { bn: ['সম্পদের সুসমাচার (১৮৮৯)'], en: ['The Gospel of Wealth (1889)'], hi: ['द गॉस्पेल ऑफ़ वेल्थ (1889)'], es: ['El Evangelio de la Riqueza'], ru: ['Евангелие богатства'], zh: ['《财富的福音》'], ar: ['إنجيل الثروة'], fr: ['L’Évangile de la richesse'], pt: ['O Evangelho da Riqueza'], de: ['The Gospel of Wealth'], ja: ['『富の福音』'], ko: ['「부의 복음」'] },
    relatedTopics: { bn: ['ইস্পাত শিল্প', 'পাবলিক লাইব্রেরি আন্দোলন'], en: ['Steel industry', 'Public libraries'], hi: ['इस्पात उद्योग', 'सार्वजनिक पुस्तकालय'], es: ['Industria del acero', 'Bibliotecas públicas'], ru: ['Стальная промышленность', 'Публичные библиотеки'], zh: ['钢铁工业', '公共图书馆'], ar: ['صناعة الصلب', 'المكتبات العامة'], fr: ['Sidérurgie', 'Bibliothèques publiques'], pt: ['Indústria do aço', 'Bibliotecas públicas'], de: ['Stahlindustrie', 'Öffentliche Bibliotheken'], ja: ['鉄鋼業', '公共図書館'], ko: ['철강 산업', '공공 도서관'] },
    sources: [
      s('Andrew Carnegie — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Andrew-Carnegie', 'ইস্পাত শিল্প ও ১৮৯২ হোমস্টেড ধর্মঘট যাচাইকৃত।', 'Verified steel career and 1892 Homestead strike.'),
      s('Our History — Carnegie Corporation', 'Carnegie Corporation of New York', 'https://www.carnegie.org/about/our-history/', 'লাইব্রেরি ও দাতব্য কর্মকাণ্ডের দাপ্তরিক ইতিহাস যাচাইকৃত।', 'Verified library grants and foundation history.')
    ]
  }
};
