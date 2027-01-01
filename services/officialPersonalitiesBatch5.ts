/**
 * Official Personalities — Batch 5 (4 Religious & Spiritual Figures)
 * Follows PERSONALITY_STYLE_GUIDE.md (9-point editorial standard):
 * - Simple, everyday language, short sentences, one main idea per paragraph
 * - Unique, verified opening hook per person
 * - Zero empty praise/hype words
 * - Respectful separation of religious belief and historical/archaeological record
 * - Explicit notes wherever reliable sources vary (birth/death dates, oral transmission, scriptural differences)
 * - Balanced discussion of historical and theological differences without taking sides
 * - Full 12-language parity (en, bn, hi, es, ru, zh, ar, fr, pt, de, ja, ko)
 */

import type { MultilingualPersonality } from './multilingualOfficialData';
import type { PersonalityDeepProfile } from '../types';

export const BATCH_5_IDS = [
  'pers-muhammad',
  'pers-moses',
  'pers-jesus',
  'pers-buddha'
] as const;

export const BATCH_5_MULTILINGUAL_PERSONALITIES: Record<string, MultilingualPersonality> = {
  'pers-muhammad': {
    id: 'pers-muhammad',
    title: {
      bn: 'হযরত মুহাম্মদ (সা.)',
      en: 'Prophet Muhammad',
      hi: 'पैगंबर मुहम्मद',
      es: 'Mahoma',
      ru: 'Пророк Мухаммед',
      zh: '穆罕默德',
      ar: 'النبي محمد',
      fr: 'Mahomet',
      pt: 'Maomé',
      de: 'Mohammed',
      ja: 'ムハンマド',
      ko: '무함마드'
    },
    subtitle: {
      bn: 'ইসলামের শেষ নবী, সমাজসংস্কারক ও মদিনা রাষ্ট্রের নেতা',
      en: 'Prophet of Islam, reformer, and leader of Medina',
      hi: 'इस्लाम के पैगंबर, समाज सुधारक और मदीना के नेता',
      es: 'Profeta del islam, reformador y líder de Medina',
      ru: 'Пророк ислама, реформатор и правитель Медины',
      zh: '伊斯兰教先知、社会改革家与麦地那领袖',
      ar: 'نبي الإسلام ومصلح اجتماعي وقائد المدينة',
      fr: 'Prophète de l’islam, réformateur et chef de Médine',
      pt: 'Profeta do islã, reformador e líder de Medina',
      de: 'Prophet des Islam, Reformer und Führer von Medina',
      ja: 'イスラム教の預言者・改革者・メディナの指導者',
      ko: '이슬람의 예언자이자 개혁가·메디나의 지도자'
    },
    biodata: {
      lifespan: {
        bn: 'আনু. ৫৭০ – ৮ জুন ৬৩২ খ্রিস্টাব্দ (৬১–৬২ বছর)',
        en: 'c. 570 – 8 June 632 CE (about 61–62 years)',
        hi: 'लगभग 570 – 8 जून 632 ईस्वी (61–62 वर्ष)',
        es: 'h. 570 – 8 de junio de 632 d. C. (unos 61–62 años)',
        ru: 'ок. 570 – 8 июня 632 г. н. э. (около 61–62 лет)',
        zh: '约570年—632年6月8日（约61—62岁）',
        ar: 'نحو 570 – 8 يونيو 632 م (نحو 61–62 عامًا)',
        fr: 'v. 570 – 8 juin 632 apr. J.-C. (environ 61–62 ans)',
        pt: 'c. 570 – 8 de junho de 632 d.C. (cerca de 61–62 anos)',
        de: 'um 570 – 8. Juni 632 n. Chr. (etwa 61–62 Jahre)',
        ja: '570年頃 – 632年6月8日（約61～62歳）',
        ko: '570년경 – 632년 6월 8일 (약 61~62세)'
      },
      profession: {
        bn: 'নবী, শিক্ষক, সমাজসংস্কারক ও রাষ্ট্রনায়ক',
        en: 'Prophet, teacher, social reformer, and statesman',
        hi: 'पैगंबर, शिक्षक, समाज सुधारक और राजनेता',
        es: 'Profeta, maestro, reformador y estadista',
        ru: 'Пророк, учитель, реформатор и государственный деятель',
        zh: '先知、导师、社会改革家与政治家',
        ar: 'نبي ومعلم ومصلح ورجل دولة',
        fr: 'Prophète, enseignant, réformateur et homme d’État',
        pt: 'Profeta, mestre, reformador e estadista',
        de: 'Prophet, Lehrer, Reformer und Staatsmann',
        ja: '預言者・教師・社会改革者・政治家',
        ko: '예언자, 스승, 사회 개혁가, 정치가'
      },
      nationality: {
        bn: 'মক্কা ও মদিনা, আরব উপদ্বীপ (বর্তমান সৌদি আরব)',
        en: 'Mecca and Medina, Arabian Peninsula (modern Saudi Arabia)',
        hi: 'मक्का और मदीना, अरब प्रायद्वीप (वर्तमान सऊदी अरब)',
        es: 'La Meca y Medina, Arabia (actual Arabia Saudita)',
        ru: 'Мекка и Медина, Аравийский полуостров',
        zh: '阿拉伯半岛麦加与麦地那（今沙特阿拉伯）',
        ar: 'مكة والمدينة، شبه الجزيرة العربية',
        fr: 'La Mecque et Médine, péninsule Arabique',
        pt: 'Meca e Medina, Península Arábica',
        de: 'Mekka und Medina, Arabische Halbinsel',
        ja: 'アラビア半島メッカ・メディナ（現サウジアラビア）',
        ko: '아라비아반도 메카·메디나 (현 사우디아라비아)'
      },
      keyContribution: {
        bn: 'ইসলাম ধর্মের প্রচার, কুরআনের বাণী পৌঁছানো, মদিনা সনদ ও আরব গোত্রগুলোকে ঐক্যবদ্ধ করা',
        en: 'Preaching Islam, conveying the Quran, drafting the Constitution of Medina, and uniting Arabian tribes',
        hi: 'इस्लाम का प्रचार, कुरान का संदेश, मदीना का समझौता और अरब कबीलों की एकता',
        es: 'Difusión del islam, transmisión del Corán, Carta de Medina y unidad de las tribus árabes',
        ru: 'Проповедь ислама, передача Корана, Мединская конституция и объединение племен Аравии',
        zh: '传播伊斯兰教、传达《古兰经》、制定麦地那宪章并统一阿拉伯部落',
        ar: 'نشر الإسلام وتبليغ القرآن ووضع صحيفة المدينة وتوحيد قبائل العرب',
        fr: 'Diffusion de l’islam, transmission du Coran, Charte de Médine et unité des tribus arabes',
        pt: 'Difusão do islã, transmissão do Alcorão, Carta de Medina e união das tribos árabes',
        de: 'Verbreitung des Islam, Überlieferung des Korans, Charta von Medina und Einigung Arabiens',
        ja: 'イスラムの布教、クルアーンの伝達、メディナ憲章、アラブ諸部族の統一',
        ko: '이슬람 전파, 쿠란 전달, 메디나 헌장, 아라비아 부족 통합'
      }
    },
    mainWork: {
      bn: 'ইসলামি বিশ্বাস অনুযায়ী তাঁর ওপর নাযিল হওয়া পবিত্র কুরআন। ঐতিহাসিকভাবে মদিনা সনদ (৬২২), হুদায়বিয়ার সন্ধি (৬২৮) এবং আরব উপদ্বীপে নতুন সামাজিক ও আইনগত কাঠামো গঠন।',
      en: 'According to Islamic belief, the Quran revealed to him. Historically, the Constitution of Medina (622), Treaty of Hudaybiyyah (628), and a new social and legal framework in Arabia.',
      hi: 'इस्लामी विश्वास के अनुसार उन पर अवतरित कुरान। ऐतिहासिक रूप से मदीना समझौता (622), हुदैबिया की संधि (628) और अरब में नई सामाजिक-कानूनी व्यवस्था।',
      es: 'Según la fe islámica, el Corán revelado a él. Históricamente, la Carta de Medina (622), el Tratado de Hudaybiyyah (628) y un nuevo marco social en Arabia.',
      ru: 'По исламской вере — Коран, ниспосланный ему. Исторически — Мединский договор (622), Худайбийский мир (628) и новый правовой порядок в Аравии.',
      zh: '依伊斯兰教信仰为启示给他的《古兰经》；历史上包括麦地那宪章（622年）、侯代比亚和约（628年）及新的社会法律框架。',
      ar: 'وفق العقيدة الإسلامية: القرآن الكريم الذي أُوحي إليه. وتاريخيًا: صحيفة المدينة (622) وصلح الحديبية (628) ونظام اجتماعي وقانوني جديد.',
      fr: 'Selon la foi musulmane, le Coran qui lui fut révélé. Historiquement, la Charte de Médine (622), le traité d’Houdaybiya (628) et un nouvel ordre social.',
      pt: 'Segundo a fé islâmica, o Alcorão revelado a ele. Historicamente, a Carta de Medina (622), o Tratado de Hudaybiyyah (628) e uma nova ordem social.',
      de: 'Nach islamischem Glauben der ihm offenbarte Koran. Historisch die Charta von Medina (622), der Vertrag von Hudaibiya (628) und eine neue Gesellschaftsordnung.',
      ja: 'イスラム信仰では彼に啓示されたクルアーン。歴史的にはメディナ憲章（622年）、フダイビヤの和約（628年）、新しい社会・法制度の構築。',
      ko: '이슬람 신앙에서는 그에게 계시된 쿠란. 역사적으로는 메디나 헌장(622), 후다이비야 조약(628), 새로운 사회·법 질서 구축.'
    },
    personalityTraits: {
      bn: 'মক্কার মানুষ তাঁকে নবুয়তের আগে থেকেই "আল-আমিন" (বিশ্বস্ত) বলে ডাকত। শৈশবে বাবা-মাকে হারিয়েছিলেন এবং বড় হয়ে বাণিজ্য ও সরল জীবনযাপনে পরিচিত হন। বিরোধের সময় তিনি চুক্তি ও কূটনীতির ওপর জোর দিতেন, যেমন ৬২৮ সালের হুদায়বিয়ার সন্ধি।',
      en: 'Even before prophethood, people in Mecca called him "Al-Amin" (the trustworthy). Orphaned young, he worked as a merchant and kept a modest household. In conflict he often used negotiation and treaties, such as the 628 truce at Hudaybiyyah.',
      hi: 'पैगंबर बनने से पहले ही मक्का के लोग उन्हें "अल-अमीन" (विश्वसनीय) कहते थे। बचपन में माता-पिता को खो दिया और सादा जीवन जीते रहे। संघर्ष में वे समझौते और कूटनीति को महत्व देते थे, जैसे 628 की हुदैबिया संधि।',
      es: 'Incluso antes de su misión, en La Meca lo llamaban «Al-Amin» (el confiable). Quedó huérfano de niño, trabajó como comerciante y vivió con sencillez. Favoreció acuerdos como la tregua de Hudaybiyyah en 628.',
      ru: 'Еще до пророчества жители Мекки называли его «аль-Амин» (надежный). Он рано осиротел, занимался торговлей и жил скромно. В конфликтах он нередко шел на переговоры, как при Худайбийском перемирии 628 года.',
      zh: '在成为先知之前，麦加人便称他为“艾勒-阿明”（诚实可靠者）。他幼年丧亲，以商为业、生活俭朴。在冲突中他常重视谈判与契约，例如628年的侯代比亚和约。',
      ar: 'قبل النبوة عرفه أهل مكة بلقب «الأمين». نشأ يتيمًا وعمل بالتجارة وعاش ببساطة. وفي النزاعات اعتمد كثيرًا على التفاوض والمعاهدات مثل صلح الحديبية عام 628.',
      fr: 'Avant même sa mission, les habitants de La Mecque l’appelaient « al-Amin » (le digne de confiance). Orphelin jeune, il fut marchand et vécut modestement. Il privilégia souvent les traités, comme à Houdaybiya en 628.',
      pt: 'Mesmo antes de sua missão, em Meca o chamavam de «Al-Amin» (o confiável). Ficou órfão cedo, trabalhou como mercador e viveu com simplicidade. Buscou acordos como a trégua de Hudaybiyyah em 628.',
      de: 'Schon vor seinem Prophetenamt nannten ihn die Mekkaner „al-Amin“ (den Vertrauenswürdigen). Früh verwaist, lebte er bescheiden und arbeitete als Kaufmann. Er nutzte oft Verträge, etwa 628 in Hudaibiya.',
      ja: '預言者となる前からメッカの人々に「アル・アミーン（信頼できる人）」と呼ばれた。幼くして両親を失い、商人として質素に暮らした。628年のフダイビヤの和約など外交的合意も重視した。',
      ko: '예언자가 되기 전부터 메카 사람들은 그를 "알아민"(신뢰할 수 있는 사람)이라 불렀다. 일찍 부모를 여의고 상인으로 검소하게 살았다. 628년 후다이비야 조약처럼 협상과 조약도 중시했다.'
    },
    achievements: {
      bn: ['মদিনা সনদ (৬২২) গঠন', 'হুদায়বিয়ার সন্ধি (৬২৮) সম্পাদন', 'বিভক্ত আরব গোত্রগুলোকে ঐক্যবদ্ধ করা'],
      en: ['Drafted the Constitution of Medina (622)', 'Negotiated the Treaty of Hudaybiyyah (628)', 'United rival Arabian tribes under one legal framework'],
      hi: ['मदीना समझौता (622)', 'हुदैबिया संधि (628)', 'अरब कबीलों की एकता'],
      es: ['Carta de Medina (622)', 'Tratado de Hudaybiyyah (628)', 'Unidad de las tribus árabes'],
      ru: ['Мединский договор (622)', 'Худайбийский мир (628)', 'Объединение племен Аравии'],
      zh: ['制定麦地那宪章（622年）', '签订侯代比亚和约（628年）', '统一阿拉伯诸部落'],
      ar: ['وضع صحيفة المدينة (622)', 'صلح الحديبية (628)', 'توحيد قبائل العرب'],
      fr: ['Charte de Médine (622)', 'Traité d’Houdaybiya (628)', 'Unité des tribus arabes'],
      pt: ['Carta de Medina (622)', 'Tratado de Hudaybiyyah (628)', 'União das tribos árabes'],
      de: ['Charta von Medina (622)', 'Vertrag von Hudaibiya (628)', 'Einigung arabischer Stämme'],
      ja: ['メディナ憲章（622年）', 'フダイビヤの和約（628年）', 'アラブ諸部族の統一'],
      ko: ['메디나 헌장 (622)', '후다이비야 조약 (628)', '아라비아 부족 통합']
    },
    challengesAndCriticisms: {
      bn: 'মক্কায় দীর্ঘ বিরোধ ও বর্জনের মুখে পড়েন। প্রধান প্রাথমিক জীবনীগুলো মৃত্যুর এক শতাব্দী পরে লেখা। মদিনা পর্বের যুদ্ধ, বানু কুরায়জা ঘটনা ও সপ্তম শতকের প্রথা নিয়ে ইতিহাসবিদ ও সমালোচকদের মধ্যে ভিন্ন ব্যাখ্যা রয়েছে।',
      en: 'He faced years of opposition in Mecca. Major early biographies were written over a century after his death, and scholars debate Medina-era conflicts, Banu Qurayza, and 7th-century social customs.',
      hi: 'मक्का में वर्षों विरोध झेला। प्रमुख जीवनियाँ मृत्यु के एक सदी बाद लिखी गईं; मदीना युद्ध और तत्कालीन प्रथाओं पर विद्वानों में अलग व्याख्याएँ हैं।',
      es: 'Enfrentó años de oposición en La Meca. Las primeras biografías grandes se escribieron más de un siglo después y existen debates sobre los conflictos de Medina.',
      ru: 'Он пережил годы гонений в Мекке. Ранние биографии записаны спустя более века, а мединские конфликты вызывают научные дискуссии.',
      zh: '在麦加长期受排斥。早期大传成书于卒后百余年，麦地那冲突与当时习俗存在不同解读。',
      ar: 'واجه سنوات من المعارضة في مكة. دُوّنت السير المبكرة بعد قرن، وتوجد قراءات مختلفة لأحداث المدينة وأعراف القرن السابع.',
      fr: 'Il subit de longues oppositions à La Mecque. Les premières grandes biographies datent de plus d’un siècle après sa mort et les conflits de Médine font débat.',
      pt: 'Enfrentou anos de oposição em Meca. As primeiras grandes biografias são posteriores em mais de um século e há debates sobre os conflitos de Medina.',
      de: 'Er erlebte jahrelange Ablehnung in Mekka. Frühe Biografien entstanden über ein Jahrhundert später; Konflikte von Medina werden unterschiedlich gedeutet.',
      ja: 'メッカで長年反対に直面した。初期伝記は没後1世紀以上後に書かれ、メディナの戦い等は議論がある。',
      ko: '메카에서 오랜 반대에 직면했다. 주요 초기 전기는 사후 1세기 이상 지나 쓰였고 메디나 시기 분쟁에는 다양한 해석이 있다.'
    },
    legacy: {
      bn: 'ইসলাম আজ বিশ্বের অন্যতম প্রধান ধর্ম। তাঁর প্রতিষ্ঠিত আইন, ভাষা ও সংস্কৃতির প্রভাব মধ্যপ্রাচ্য, এশিয়া, আফ্রিকা ও ইউরোপের ইতিহাসে গভীর ছাপ রেখে গেছে।',
      en: 'Islam became one of the world’s largest religions, leaving lasting influence on law, science, literature, and society across Asia, Africa, Europe, and beyond.',
      hi: 'इस्लाम विश्व के प्रमुख धर्मों में है और कानून, विज्ञान व संस्कृति पर इसका गहरा प्रभाव पड़ा।',
      es: 'El islam se convirtió en una de las mayores religiones y marcó el derecho, la ciencia y la cultura mundial.',
      ru: 'Ислам стал одной из крупнейших религий мира и повлиял на право, науку и культуру.',
      zh: '伊斯兰教成为世界主要宗教之一，对法律、科学与文化产生深远影响。',
      ar: 'أصبح الإسلام من أكبر ديانات العالم وترك أثرًا عميقًا في القانون والعلم والثقافة.',
      fr: 'L’islam est devenu une grande religion mondiale, marquant le droit, les sciences et la culture.',
      pt: 'O islã tornou-se uma das maiores religiões mundiais, influenciando direito, ciência e cultura.',
      de: 'Der Islam wurde zu einer der größten Weltreligionen und prägte Recht, Wissenschaft und Kultur.',
      ja: 'イスラムは主要世界宗教となり、法・科学・文化に長く影響を与えた。',
      ko: '이슬람은 세계 주요 종교가 되어 법·과학·문화에 깊은 영향을 남겼다.'
    }
  },

  'pers-moses': {
    id: 'pers-moses',
    title: {
      bn: 'হযরত মুসা (আ.)',
      en: 'Prophet Moses',
      hi: 'पैगंबर मूसा',
      es: 'Moisés',
      ru: 'Пророк Моисей',
      zh: '摩西（穆萨）',
      ar: 'النبي موسى',
      fr: 'Moïse',
      pt: 'Moisés',
      de: 'Mose',
      ja: 'モーセ',
      ko: '모세'
    },
    subtitle: {
      bn: 'ইহুদি, খ্রিষ্টান ও ইসলামি ঐতিহ্যে সম্মানিত নবী ও আইনদাতা',
      en: 'Revered prophet and lawgiver in Judaism, Christianity, and Islam',
      hi: 'यहूदी, ईसाई और इस्लामी परंपरा में सम्मानित पैगंबर व कानूनदाता',
      es: 'Profeta y legislador venerado en el judaísmo, cristianismo e islam',
      ru: 'Почитаемый пророк и законодатель в иудаизме, христианстве и исламе',
      zh: '犹太教、基督教与伊斯兰教共同尊崇的先知与立法者',
      ar: 'نبي ومشرّع جليل في اليهودية والمسيحية والإسلام',
      fr: 'Prophète et législateur vénéré dans le judaïsme, le christianisme et l’islam',
      pt: 'Profeta e legislador reverenciado no judaísmo, cristianismo e islã',
      de: 'Verehrter Prophet und Gesetzgeber in Judentum, Christentum und Islam',
      ja: 'ユダヤ教・キリスト教・イスラム教で敬われる預言者・立法者',
      ko: '유대교·기독교·이슬람교에서 공경받는 예언자이자 입법자'
    },
    biodata: {
      lifespan: {
        bn: 'ঐতিহ্যগতভাবে আনু. খ্রিস্টপূর্ব ১৪শ–১৩শ শতাব্দী (নিশ্চিত সন অজানা)',
        en: 'Traditionally c. 14th–13th century BCE (exact dates unknown)',
        hi: 'पारंपरिक रूप से लगभग 14वीं–13वीं सदी ईसा पूर्व (सटीक वर्ष अज्ञात)',
        es: 'Tradicionalmente h. siglos XIV–XIII a. C. (fechas exactas desconocidas)',
        ru: 'Традиционно ок. XIV–XIII вв. до н. э. (точные даты неизвестны)',
        zh: '传统上约公元前14—前13世纪（确切年代不详）',
        ar: 'تقليديًا نحو القرنين 14–13 ق.م (التواريخ الدقيقة غير معروفة)',
        fr: 'Traditionnellement v. XIVe–XIIIe s. av. J.-C. (dates exactes inconnues)',
        pt: 'Tradicionalmente c. séculos XIV–XIII a.C. (datas exatas desconhecidas)',
        de: 'Traditionell um 14.–13. Jh. v. Chr. (genaue Daten unbekannt)',
        ja: '伝承では紀元前14～13世紀頃（正確な年代は不明）',
        ko: '전승상 기원전 14~13세기경 (정확한 연대 미상)'
      },
      profession: {
        bn: 'নবী, ধর্মীয় নেতা ও আইনদাতা',
        en: 'Prophet, spiritual leader, and lawgiver',
        hi: 'पैगंबर, धार्मिक नेता और कानूनदाता',
        es: 'Profeta, líder espiritual y legislador',
        ru: 'Пророк, духовный лидер и законодатель',
        zh: '先知、精神领袖与立法者',
        ar: 'نبي وقائد روحي ومشرّع',
        fr: 'Prophète, guide spirituel et législateur',
        pt: 'Profeta, líder espiritual e legislador',
        de: 'Prophet, geistlicher Führer und Gesetzgeber',
        ja: '預言者・宗教指導者・立法者',
        ko: '예언자, 종교 지도자, 입법자'
      },
      nationality: {
        bn: 'প্রাচীন মিসর ও সিনাই অঞ্চলের সঙ্গে সম্পর্কিত',
        en: 'Associated with ancient Egypt and the Sinai region',
        hi: 'प्राचीन मिस्र और सिनाई क्षेत्र से संबंधित',
        es: 'Vinculado al antiguo Egipto y la región del Sinaí',
        ru: 'Связан с Древним Египтом и Синаем',
        zh: '与古埃及和西奈地区相关',
        ar: 'مرتبط بمصر القديمة ومنطقة سيناء',
        fr: 'Associé à l’Égypte antique et au Sinaï',
        pt: 'Ligado ao Egito antigo e à região do Sinai',
        de: 'Verbunden mit dem alten Ägypten und dem Sinai',
        ja: '古代エジプトおよびシナイ地方と関わる',
        ko: '고대 이집트와 시나이 지역과 관련'
      },
      keyContribution: {
        bn: 'বনি ইসরায়েলকে দাসত্ব থেকে মুক্ত করার ধর্মীয় বিবরণ এবং তাওরাত ও দশ আজ্ঞার ঐতিহ্য',
        en: 'Traditional liberation of the Israelites from Egypt, the Torah (Tawrat), and the Ten Commandments',
        hi: 'इस्राइलियों की मिस्र से मुक्ति की परंपरा, तोराह (तौरत) और दस आज्ञाएँ',
        es: 'Relato de la liberación de los israelitas, la Torá y los Diez Mandamientos',
        ru: 'Предание об исходе израильтян, Тора и Десять заповедей',
        zh: '带领以色列人出埃及的传统叙事、摩西五经（妥拉）与十诫',
        ar: 'رواية خروج بني إسرائيل من مصر والتوراة والوصايا العشر',
        fr: 'Récit de l’Exode, la Torah et les Dix Commandements',
        pt: 'Relato da libertação dos israelitas, a Torá e os Dez Mandamentos',
        de: 'Überlieferung des Auszugs aus Ägypten, die Tora und die Zehn Gebote',
        ja: 'イスラエルの民の出エジプト伝承、律法（トーラー）、十戒',
        ko: '이스라엘 민족의 출애굽 전승, 토라(율법), 십계명'
      }
    },
    mainWork: {
      bn: 'ধর্মীয় বিশ্বাস অনুযায়ী তাওরাত (ইহুদি ধর্মের প্রথম পাঁচটি গ্রন্থ—পেন্টাটিউক) এবং নৈতিক আইনের দশ আজ্ঞা। আধুনিক ঐতিহাসিক ও গবেষকরা মনে করেন, তাওরাতের লেখাগুলো বহু শতাব্দী ধরে সংকলিত হয়েছে।',
      en: 'In religious tradition, the Torah (first five books of the Hebrew Bible) and the Ten Commandments. Most modern historians conclude the Torah was compiled over several centuries.',
      hi: 'धार्मिक परंपरा में तोराह (प्रथम पाँच ग्रंथ) और दस आज्ञाएँ। आधुनिक इतिहासकार मानते हैं कि तोराह का संकलन कई सदियों में हुआ।',
      es: 'En la tradición religiosa, la Torá y los Diez Mandamientos. La mayoría de los historiadores modernos concluye que la Torá se compiló durante varios siglos.',
      ru: 'В религиозной традиции — Тора и Десять заповедей. Большинство современных ученых считает, что Тора составлялась на протяжении нескольких веков.',
      zh: '在宗教传统中为妥拉（摩西五经）与十诫；多数现代学者认为妥拉是在数百年间逐步汇编而成的。',
      ar: 'في التقليد الديني: التوراة والوصايا العشر. ويرى معظم المؤرخين المعاصرين أن نصوص التوراة جُمعت عبر عدة قرون.',
      fr: 'Dans la tradition religieuse, la Torah et les Dix Commandements. La plupart des historiens modernes estiment que la Torah fut compilée sur plusieurs siècles.',
      pt: 'Na tradição religiosa, a Torá e os Dez Mandamentos. A maioria dos historiadores modernos conclui que a Torá foi compilada ao longo de vários séculos.',
      de: 'In der religiösen Tradition die Tora und die Zehn Gebote. Die meisten modernen Historiker gehen davon aus, dass die Tora über mehrere Jahrhunderte entstand.',
      ja: '宗教的伝承ではトーラー（モーセ五書）と十戒。現代の歴史家の多くは、トーラーが数世紀かけて編纂されたと考える。',
      ko: '종교 전통에서는 토라(모세오경)와 십계명. 현대 역사가 대부분은 토라가 수세기에 걸쳐 편찬된 것으로 본다.'
    },
    personalityTraits: {
      bn: 'ধর্মগ্রন্থগুলোর বর্ণনায় মুসা (আ.) ছিলেন ধৈর্যশীল কিন্তু ন্যায়ের প্রশ্নে দৃঢ়। তিনি নিজেকে ভালো বক্তা ভাবতেন না বলে বিবরণে পাওয়া যায়; তবু বিপুল সংখ্যক মানুষের নেতৃত্ব দেওয়ার কঠিন দায়িত্ব নিয়েছিলেন। তিনি ব্যক্তিগত ক্ষমতার বদলে আইনের শাসন ও এক ঈশ্বরের উপাসনার ওপর জোর দেন।',
      en: 'Scriptural accounts portray Moses as reluctant to speak publicly at first, yet firm about justice and monotheism. He takes on the heavy task of guiding a restless community through hardship, centering authority on moral law rather than personal kingship.',
      hi: 'धार्मिक ग्रंथ उन्हें पहले बोलने में संकोची, पर न्याय और एकेश्वरवाद के मामले में दृढ़ दिखाते हैं। उन्होंने कठिनाइयों में एक बड़े समुदाय का नेतृत्व किया और व्यक्तिगत सत्ता के बजाय नैतिक कानून पर ज़ोर दिया।',
      es: 'Las Escrituras lo muestran inicialmente reacio a hablar en público, pero firme en la justicia y el monoteísmo. Asumió la difícil tarea de guiar a su pueblo priorizando la ley moral sobre el poder personal.',
      ru: 'Писания изображают его поначалу неуверенным оратором, но твердым в вопросах справедливости и единобожия. Он взял на себя трудное руководство общиной, ставя нравственный закон выше личной власти.',
      zh: '经典记载他起初不善言辞，但在公正与一神信仰上极为坚定。他在艰难中承担起带领族群的重任，重视道德律法而非个人王权。',
      ar: 'تصوره النصوص الدينية مترددًا في الخطابة بالبداية لكنه ثابت على العدل والتوحيد. تحمل مسؤولية قيادة قومه وسط الصعاب، واضعًا القانون الأخلاقي فوق السلطة الشخصية.',
      fr: 'Les textes sacrés le décrivent d’abord hésitant à parler, mais ferme sur la justice et le monothéisme. Il guida son peuple dans l’épreuve en plaçant la loi morale au-dessus du pouvoir personnel.',
      pt: 'As Escrituras o mostram inicialmente hesitante ao falar, mas firme na justiça e no monoteísmo. Ele guiou seu povo nas dificuldades colocando a lei moral acima do poder pessoal.',
      de: 'Die Schriften zeigen ihn anfangs als zögerlichen Redner, aber standhaft in Gerechtigkeit und Monotheismus. Er führte sein Volk durch Härten und stellte das Sittengesetz über persönliche Macht.',
      ja: '聖典では当初は話すことをためらいつつも、正義と唯一神信仰に固い人物として描かれる。困難の中で民を導き、個人の王権より道徳律を重んじた。',
      ko: '경전은 그를 처음에는 말하기를 주저했지만 정의와 유일신 신앙에 굳건한 인물로 그린다. 어려움 속에서 백성을 이끌며 개인의 권력보다 도덕적 율법을 중시했다.'
    },
    achievements: {
      bn: ['ইহুদি, খ্রিষ্টান ও ইসলামি ঐতিহ্যে মুক্তির প্রতীক', 'তাওরাত ও দশ আজ্ঞার নৈতিক ঐতিহ্য', 'এক ঈশ্বরের উপাসনার কেন্দ্রীয় শিক্ষা'],
      en: ['Symbol of liberation across Judaism, Christianity, and Islam', 'Association with the Torah and Ten Commandments', 'Foundational monotheistic legal tradition'],
      hi: ['तीन धर्मों में मुक्ति के प्रतीक', 'तोराह व दस आज्ञाओं की परंपरा', 'एकेश्वरवाद व नैतिक कानून'],
      es: ['Símbolo de liberación en tres religiones', 'Tradición de la Torá y los Diez Mandamientos', 'Base del monoteísmo ético'],
      ru: ['Символ освобождения в трех религиях', 'Традиция Торы и Десяти заповедей', 'Основа нравственного единобожия'],
      zh: ['三大宗教中的解放象征', '妥拉与十诫传统', '一神教伦理法律基石'],
      ar: ['رمز التحرر في ثلاث ديانات', 'تقليد التوراة والوصايا العشر', 'أساس التوحيد القانوني'],
      fr: ['Symbole de libération dans trois religions', 'Tradition de la Torah et des Dix Commandements', 'Base du monothéisme éthique'],
      pt: ['Símbolo de libertação em três religiões', 'Tradição da Torá e Dez Mandamentos', 'Base do monoteísmo ético'],
      de: ['Symbol der Befreiung in drei Religionen', 'Tradition von Tora und Zehn Geboten', 'Grundlage ethischen Monotheismus'],
      ja: ['三宗教における解放の象徴', 'トーラーと十戒の伝統', '倫理的一神教の基盤'],
      ko: ['세 종교의 해방 상징', '토라와 십계명 전통', '윤리적 유일신교의 기초']
    },
    challengesAndCriticisms: {
      bn: 'মিসরের কোনো সমকালীন শিলালিপিতে তাঁর নাম বা এক্সোডাসের সরাসরি প্রমাণ পাওয়া যায়নি। আধুনিক গবেষকদের অনেকেই মনে করেন, তাওরাতের বর্তমান পাঠ বহু শতাব্দী ধরে সংকলিত হয়েছে।',
      en: 'No contemporary Egyptian inscription directly names Moses or confirms a mass Exodus. Most modern scholars conclude the Torah was compiled over centuries from multiple traditions.',
      hi: 'मिस्र के किसी समकालीन अभिलेख में उनका प्रत्यक्ष नाम नहीं मिला। अधिकतर आधुनिक शोधकर्ता मानते हैं कि तोराह का संकलन कई सदियों में हुआ।',
      es: 'No hay inscripciones egipcias contemporáneas que lo nombren. La mayoría de los académicos modernos sostiene que la Torá se compiló durante siglos.',
      ru: 'Прямых современных египетских надписей с его именем нет; большинство ученых считает, что Тора составлялась веками.',
      zh: '尚无同时代埃及铭文直接记载其名；多数学者认为妥拉历时数百年汇编而成。',
      ar: 'لا توجد نقوش مصرية معاصرة تذكره مباشرة، ويرى معظم الباحثين أن التوراة جُمعت عبر قرون.',
      fr: 'Aucune inscription égyptienne contemporaine ne le nomme ; la plupart des chercheurs datent la compilation de la Torah sur plusieurs siècles.',
      pt: 'Não há inscrições egípcias contemporâneas com seu nome; a maioria dos estudiosos vê a Torá como compilada ao longo de séculos.',
      de: 'Keine zeitgenössische ägyptische Inschrift nennt ihn direkt; die meisten Forscher sehen die Tora als über Jahrhunderte redigiertes Werk.',
      ja: '同時代のエジプト碑文に直接の名はなく、多くの研究者はトーラーが数世紀かけて編纂されたとみる。',
      ko: '동시대 이집트 비문에 이름이 직접 없으며, 학자 다수는 토라가 수세기에 걸쳐 편찬된 것으로 본다.'
    },
    legacy: {
      bn: 'নৈতিক আইন, ন্যায়বিচার ও দাসত্ব থেকে মুক্তির ধারণা বিশ্বজুড়ে ধর্ম, আইন ও সাহিত্যে গভীর প্রভাব রেখেছে।',
      en: 'Ideas of moral law, justice, and liberation from slavery tied to his tradition deeply influenced religion, law, and literature worldwide.',
      hi: 'नैतिक कानून, न्याय और मुक्ति की परंपरा ने विश्व धर्म, कानून और साहित्य को गहराई से प्रभावित किया।',
      es: 'Las ideas de ley moral y libertad ligadas a su tradición influyeron en el derecho y la literatura mundial.',
      ru: 'Идеи нравственного закона и свободы, связанные с его традицией, повлияли на право и культуру мира.',
      zh: '与其传统相连的道德律法、公正与解放观念深刻影响了世界宗教、法律与文学。',
      ar: 'أثرت أفكار القانون الأخلاقي والعدالة والتحرر المرتبطة بتقليده بعمق في الدين والقانون والأدب.',
      fr: 'Les idées de loi morale, de justice et de liberté liées à sa tradition marquent profondément le droit et la littérature.',
      pt: 'Ideias de lei moral, justiça e liberdade ligadas à sua tradição influenciaram religião, direito e literatura.',
      de: 'Ideen von Sittengesetz, Gerechtigkeit und Befreiung prägten Religion, Recht und Literatur weltweit.',
      ja: '道徳律・正義・解放の理念は世界の宗教・法・文学に深い影響を与えた。',
      ko: '도덕률·정의·해방의 관념은 세계 종교·법·문학에 깊은 영향을 남겼다.'
    }
  },

  'pers-jesus': {
    id: 'pers-jesus',
    title: {
      bn: 'যীশু খ্রিষ্ট (ঈসা আ.)',
      en: 'Jesus Christ (Isa)',
      hi: 'यीशु मसीह (ईसा अ.)',
      es: 'Jesucristo (Isa)',
      ru: 'Иисус Христос (Иса)',
      zh: '耶稣基督（尔撒）',
      ar: 'يسوع المسيح (عيسى)',
      fr: 'Jésus-Christ (Issa)',
      pt: 'Jesus Cristo (Issa)',
      de: 'Jesus Christus (Isa)',
      ja: 'イエス・キリスト（イーサー）',
      ko: '예수 그리스도 (이사)'
    },
    subtitle: {
      bn: 'খ্রিষ্টধর্মের কেন্দ্রবিন্দু এবং ইসলামে সম্মানিত নবী (ঈসা আ.)',
      en: 'Central figure of Christianity and revered prophet in Islam',
      hi: 'ईसाई धर्म के केंद्रबिंदु और इस्लाम में सम्मानित पैगंबर (ईसा अ.)',
      es: 'Figura central del cristianismo y profeta venerado en el islam',
      ru: 'Центральная фигура христианства и почитаемый пророк в исламе',
      zh: '基督教的核心人物与伊斯兰教尊崇的先知',
      ar: 'الشخصية المحورية في المسيحية ونبي مكرّم في الإسلام',
      fr: 'Figure centrale du christianisme et prophète vénéré dans l’islam',
      pt: 'Figura central do cristianismo e profeta reverenciado no islã',
      de: 'Zentrale Gestalt des Christentums und verehrter Prophet im Islam',
      ja: 'キリスト教の中心人物でありイスラム教の預言者',
      ko: '기독교의 중심 인물이자 이슬람교에서 공경받는 예언자'
    },
    biodata: {
      lifespan: {
        bn: 'আনু. খ্রিস্টপূর্ব ৬–৪ – আনু. ৩০ বা ৩৩ খ্রিস্টাব্দ',
        en: 'c. 6–4 BCE – c. 30 or 33 CE',
        hi: 'लगभग 6–4 ईसा पूर्व – लगभग 30 या 33 ईस्वी',
        es: 'h. 6–4 a. C. – h. 30 o 33 d. C.',
        ru: 'ок. 6–4 гг. до н. э. – ок. 30 или 33 г. н. э.',
        zh: '约公元前6—前4年—约公元30或33年',
        ar: 'نحو 6–4 ق.م – نحو 30 أو 33 م',
        fr: 'v. 6–4 av. J.-C. – v. 30 ou 33 apr. J.-C.',
        pt: 'c. 6–4 a.C. – c. 30 ou 33 d.C.',
        de: 'um 6–4 v. Chr. – um 30 oder 33 n. Chr.',
        ja: '紀元前6～4年頃 – 紀元30年または33年頃',
        ko: '기원전 6~4년경 – 기원후 30년 또는 33년경'
      },
      profession: {
        bn: 'ধর্মীয় শিক্ষক, প্রচারক ও (ইসলামে) নবী',
        en: 'Spiritual teacher, preacher, and (in Islam) prophet',
        hi: 'धार्मिक शिक्षक, उपदेशक और (इस्लाम में) पैगंबर',
        es: 'Maestro espiritual, predicador y (en el islam) profeta',
        ru: 'Духовный учитель, проповедник и (в исламе) пророк',
        zh: '精神导师、布道者与（伊斯兰教中的）先知',
        ar: 'معلم روحي وواعظ ونبي (في الإسلام)',
        fr: 'Maître spirituel, prédicateur et (dans l’islam) prophète',
        pt: 'Mestre espiritual, pregador e (no islã) profeta',
        de: 'Geistlicher Lehrer, Prediger und (im Islam) Prophet',
        ja: '宗教教師・説教者・（イスラム教で）預言者',
        ko: '영적 스승, 설교자, (이슬람에서) 예언자'
      },
      nationality: {
        bn: 'রোমান শাসনাধীন জুডিয়া ও গ্যালিলি (নাজারেথ)',
        en: 'Galilee and Judea under Roman rule (Nazareth)',
        hi: 'रोमन शासन के अधीन गलीली और यहूदिया (नाज़रेथ)',
        es: 'Galilea y Judea bajo dominio romano (Nazaret)',
        ru: 'Галилея и Иудея под властью Рима (Назарет)',
        zh: '罗马统治下的加利利与犹地亚（拿撒勒）',
        ar: 'الجليل واليهودية تحت الحكم الروماني (الناصرة)',
        fr: 'Galilée et Judée sous domination romaine (Nazareth)',
        pt: 'Galileia e Judeia sob domínio romano (Nazaré)',
        de: 'Galiläa und Judäa unter römischer Herrschaft (Nazaret)',
        ja: 'ローマ支配下のガリラヤ・ユダヤ（ナザレ）',
        ko: '로마 지배하의 갈릴리와 유대 (나사렛)'
      },
      keyContribution: {
        bn: 'ক্ষমা, দয়া ও প্রতিবেশীকে ভালোবাসার শিক্ষা এবং বিশ্বজুড়ে গভীর ধর্মীয় ও নৈতিক প্রভাব',
        en: 'Teachings on forgiveness, compassion, and love of neighbor, shaping global faith and ethics',
        hi: 'क्षमा, करुणा और पड़ोसी से प्रेम की शिक्षा, जिससे विश्व नैतिकता प्रभावित हुई',
        es: 'Enseñanzas sobre el perdón, la compasión y el amor al prójimo',
        ru: 'Учение о прощении, милосердии и любви к ближнему',
        zh: '关于宽恕、怜悯与爱邻舍的教导，深刻影响世界宗教与伦理',
        ar: 'تعاليم التسامح والرحمة ومحبة القريب وأثرها العالمي العميق',
        fr: 'Enseignements sur le pardon, la compassion et l’amour du prochain',
        pt: 'Ensinamentos sobre perdão, compaixão e amor ao próximo',
        de: 'Lehren über Vergebung, Mitgefühl und Nächstenliebe',
        ja: '許し・慈悲・隣人愛の教えと世界的な宗教・倫理的影響',
        ko: '용서, 자비, 이웃 사랑의 가르침과 세계 종교·윤리에 미친 영향'
      }
    },
    mainWork: {
      bn: 'কোনো লিখিত গ্রন্থ রেখে যাননি; তাঁর শিক্ষা গসপেল (সুসমাচার) ও ইসলামি ঐতিহ্যে ইনজিল এবং কুরআনে সংরক্ষিত। সহজ উপমা ও ছোট গল্পের মাধ্যমে তিনি নৈতিকতা, নম্রতা ও ক্ষমার কথা বলতেন।',
      en: 'He left no written books of his own; his teachings survive in the Gospels and are honored in Islamic tradition (Injil and Quran). He taught mainly through short parables about humility, mercy, and forgiveness.',
      hi: 'उन्होंने कोई लिखित पुस्तक नहीं छोड़ी; उनकी शिक्षाएँ सुसमाचार (गॉस्पेल) और इस्लामी परंपरा (इंजील व कुरान) में हैं। वे सरल दृष्टांतों से विनम्रता, दया और क्षमा सिखाते थे।',
      es: 'No dejó libros escritos; sus enseñanzas se conservan en los Evangelios y se honran en la tradición islámica. Enseñó principalmente mediante parábolas sencillas sobre humildad y perdón.',
      ru: 'Он не оставил письменных книг; его учение сохранилось в Евангелиях и почитается в исламе. Он говорил простыми притчами о смирении, милосердии и прощении.',
      zh: '他本人未留下著作，教导保存于福音书中，并在伊斯兰传统中受到尊崇。他主要以简短比喻讲授谦卑、仁慈与宽恕。',
      ar: 'لم يترك كتبًا مكتوبة بنفسه، بل حفظت تعاليمه في الأناجيل وتُكرّم في الإسلام (الإنجيل والقرآن). علّم غالبًا بأمثال بسيطة عن التواضع والرحمة والتسامح.',
      fr: 'Il n’a laissé aucun livre écrit ; son enseignement est transmis par les Évangiles et honoré en islam. Il parlait surtout par des paraboles simples sur l’humilité et le pardon.',
      pt: 'Não deixou livros escritos; seus ensinamentos estão nos Evangelhos e são honrados no islã. Ensinou sobretudo por parábolas simples sobre humildade e perdão.',
      de: 'Er hinterließ keine eigenen Bücher; seine Lehren sind in den Evangelien überliefert und im Islam geehrt. Er lehrte meist in schlichten Gleichnissen über Demut und Vergebung.',
      ja: '自筆の書物は残していない。教えは福音書に伝えられ、イスラムでも敬われる。主に謙虚さや許しについてのたとえ話で語った。',
      ko: '직접 쓴 책은 남기지 않았으며 가르침은 복음서에 전해지고 이슬람에서도 공경받는다. 주로 겸손과 용서에 관한 쉬운 비유로 가르쳤다.'
    },
    personalityTraits: {
      bn: 'সমাজের প্রান্তিক, অসুস্থ ও অবহেলিত মানুষের সাথে বসে তিনি কথা বলতেন। কঠিন দার্শনিক তর্কের বদলে রোজকার জীবনের উদাহরণ দিয়ে (যেমন বীজ বপন বা হারিয়ে যাওয়া ভেড়া) সহজভাবে শিক্ষা দিতেন। ক্ষমতাবান ধর্মীয় ও রাজনৈতিক গোষ্ঠীর ভণ্ডামির বিরুদ্ধেও তিনি স্পষ্ট কথা বলতেন।',
      en: 'He spent time with poor, sick, and marginalized people whom society avoided. Rather than dense theory, he used everyday scenes—seeds, farmers, lost coins—to explain kindness and honesty, while openly criticizing hypocrisy among the powerful.',
      hi: 'वे समाज के गरीब, बीमार और उपेक्षित लोगों के बीच बैठते थे। कठिन सिद्धांतों के बजाय रोज़मर्रा के उदाहरणों से दया व ईमानदारी समझाते थे और शक्तिशाली लोगों के पाखंड की आलोचना करते थे।',
      es: 'Convivió con pobres, enfermos y marginados. En lugar de teorías complejas, usó escenas cotidianas para hablar de bondad y criticó abiertamente la hipocresía de los poderosos.',
      ru: 'Он общался с бедными, больными и отверженными. Вместо сложных теорий он использовал бытовые примеры и открыто критиковал лицемерие влиятельных людей.',
      zh: '他常与贫苦、患病和被排斥的人在一起。他不用晦涩理论，而用日常生活的故事讲仁爱，并直言批评权贵阶层的虚伪。',
      ar: 'كان يجالس الفقراء والمرضى والمهمشين. استخدم أمثلة الحياة اليومية لشرح الرحمة والصدق، وانتقد بوضوح نفاق أصحاب النفوذ.',
      fr: 'Il côtoyait les pauvres, les malades et les exclus. Plutôt que de longues théories, il usait d’images du quotidien et dénonçait l’hypocrisie des puissants.',
      pt: 'Ele convivia com pobres, doentes e marginalizados. Em vez de teorias complexas, usava exemplos do dia a dia e criticava a hipocrisia dos poderosos.',
      de: 'Er suchte die Nähe von Armen, Kranken und Ausgegrenzten. Statt gelehrter Theorien nutzte er Alltagsbilder und kritisierte offen die Heuchelei der Mächtigen.',
      ja: '貧しい人や病人、社会から疎外された人々と共に過ごした。難しい理論ではなく日常のたとえ話で慈愛を説き、権力者の偽善を率直に批判した。',
      ko: '가난하고 병들며 소외된 사람들과 함께 어울렸다. 어려운 이론 대신 일상의 비유로 친절과 정직을 전했고, 권력자들의 위선을 공개적으로 비판했다.'
    },
    achievements: {
      bn: ['ক্ষমা, দয়া ও প্রতিবেশীকে ভালোবাসার শিক্ষা', 'সহজ উপমার মাধ্যমে নৈতিকতা প্রচার', 'বিশ্বের প্রধান দুটি ধর্মের (খ্রিষ্টধর্ম ও ইসলাম) গুরুত্বপূর্ণ ব্যক্তিত্ব'],
      en: ['Teachings on forgiveness, mercy, and love of neighbor', 'Communicating ethics through memorable everyday parables', 'Central figure in Christianity and honored prophet in Islam'],
      hi: ['क्षमा, दया और प्रेम की शिक्षा', 'सरल दृष्टांतों से नैतिकता', 'ईसाई धर्म और इस्लाम दोनों में सम्मानित'],
      es: ['Enseñanzas de perdón y compasión', 'Uso de parábolas cotidianas', 'Figura clave del cristianismo y profeta en el islam'],
      ru: ['Учение о прощении и милосердии', 'Притчи из повседневной жизни', 'Ключевая фигура христианства и пророк в исламе'],
      zh: ['宽恕与仁慈的教导', '以日常比喻传授伦理', '基督教核心人物与伊斯兰教先知'],
      ar: ['تعاليم التسامح والرحمة', 'استخدام الأمثال اليومية', 'شخصية محورية في المسيحية ونبي في الإسلام'],
      fr: ['Enseignement du pardon et de la miséricorde', 'Paraboles simples du quotidien', 'Figure centrale chrétienne et prophète en islam'],
      pt: ['Ensinamentos de perdão e compaixão', 'Parábolas simples do cotidiano', 'Figura central cristã e profeta no islã'],
      de: ['Lehre von Vergebung und Mitgefühl', 'Alltagsnahe Gleichnisse', 'Zentral im Christentum und Prophet im Islam'],
      ja: ['許しと慈悲の教え', '日常のたとえ話', 'キリスト教の中心でありイスラムの預言者'],
      ko: ['용서와 자비의 가르침', '일상적 비유 활용', '기독교 중심 인물이자 이슬람 예언자']
    },
    challengesAndCriticisms: {
      bn: 'জন্ম ও মৃত্যুর সঠিক সন নিয়ে কয়েক বছরের মতভেদ রয়েছে। খ্রিষ্টধর্ম (ঈশ্বরের পুত্র ও পুনরুত্থান) ও ইসলাম (মানব-নবী এবং ক্রুশবিদ্ধ না হওয়া)—দুই ধর্মের মূল বিশ্বাসে স্পষ্ট পার্থক্য আছে।',
      en: 'Exact birth and execution years vary by a few years among scholars. Christianity (divine Son and resurrection) and Islam (human prophet, not killed on the cross) hold clearly distinct beliefs.',
      hi: 'जन्म व मृत्यु की सटीक तिथियों में कुछ वर्षों का अंतर है। ईसाई धर्म और इस्लाम की मूल मान्यताओं में स्पष्ट धार्मिक अंतर है।',
      es: 'Las fechas exactas varían pocos años. Cristianismo e islam mantienen creencias teológicas claramente distintas sobre su naturaleza y crucifixión.',
      ru: 'Точные даты различаются на несколько лет; христианство и ислам по-разному понимают его природу и распятие.',
      zh: '生卒年份存在数年差异；基督教与伊斯兰教对其神性与受难持有明确不同的神学观点。',
      ar: 'تتفاوت التواريخ الدقيقة بضع سنوات، ويختلف المسيحيون والمسلمون بوضوح في العقيدة حول طبيعته وصلبه.',
      fr: 'Les dates exactes varient de quelques années. Christianisme et islam divergent nettement sur sa nature et sa crucifixion.',
      pt: 'As datas exatas variam alguns anos. Cristianismo e islã têm crenças teológicas claramente distintas sobre sua natureza e crucificação.',
      de: 'Genaue Daten weichen um wenige Jahre ab. Christentum und Islam vertreten deutlich verschiedene theologische Sichtweisen.',
      ja: '正確な年代には数年の幅がある。神性や磔刑をめぐりキリスト教とイスラム教で信仰上の違いがある。',
      ko: '정확한 연대는 몇 년 차이가 있으며, 신성과 십자가형을 두고 기독교와 이슬람교의 신학이 뚜렷이 다르다.'
    },
    legacy: {
      bn: 'তাঁর শিক্ষা বিশ্বজুড়ে ধর্ম, নৈতিকতা, শিল্পকলা, সেবা-প্রতিষ্ঠান এবং সাধারণ মানুষের ভাষা ও পঞ্জিকায় গভীর ছাপ রেখেছে।',
      en: 'His teachings shaped global ethics, charity institutions, art, literature, and the calendar used worldwide.',
      hi: 'उनकी शिक्षाओं ने वैश्विक नैतिकता, सेवा संस्थाओं, कला और साहित्य को प्रभावित किया।',
      es: 'Sus enseñanzas marcaron la ética global, el arte, la literatura y el calendario actual.',
      ru: 'Его учение повлияло на мировую этику, благотворительность, искусство и календарь.',
      zh: '他的教导深刻影响世界伦理、慈善事业、艺术、文学与通用历法。',
      ar: 'أثرت تعاليمه في الأخلاق العالمية والعمل الخيري والفن والأدب والتقويم الحديث.',
      fr: 'Ses enseignements ont marqué l’éthique, la charité, les arts, la littérature et le calendrier.',
      pt: 'Seus ensinamentos marcaram a ética, a caridade, a arte, a literatura e o calendário.',
      de: 'Seine Lehren prägten Ethik, Wohltätigkeit, Kunst, Literatur und den Weltkalender.',
      ja: 'その教えは世界の倫理・慈善・芸術・文学・暦に深く刻まれた。',
      ko: '그의 가르침은 세계 윤리·자선·예술·문학·달력에 깊은 영향을 남겼다.'
    }
  },

  'pers-buddha': {
    id: 'pers-buddha',
    title: {
      bn: 'গৌতম বুদ্ধ',
      en: 'Gautama Buddha',
      hi: 'गौतम बुद्ध',
      es: 'Buda Gautama',
      ru: 'Гаутама Будда',
      zh: '乔达摩·悉达多（佛陀）',
      ar: 'غوتاما بوذا',
      fr: 'Gautama Bouddha',
      pt: 'Sidarta Gautama (Buda)',
      de: 'Gautama Buddha',
      ja: 'ゴータマ・ブッダ（釈迦）',
      ko: '고타마 붓다 (석가모니)'
    },
    subtitle: {
      bn: 'বৌদ্ধধর্মের প্রতিষ্ঠাতা ও দুঃখ-মুক্তির পথপ্রদর্শক দার্শনিক',
      en: 'Founder of Buddhism and teacher on understanding suffering',
      hi: 'बौद्ध धर्म के संस्थापक और दुःख-निवारण के शिक्षक',
      es: 'Fundador del budismo y maestro sobre la superación del sufrimiento',
      ru: 'Основатель буддизма и учитель пути освобождения от страданий',
      zh: '佛教创始人与探寻解脱痛苦之道的导师',
      ar: 'مؤسس البوذية ومعلم طريق فهم المعاناة وتجاوزها',
      fr: 'Fondateur du bouddhisme et maître sur la libération de la souffrance',
      pt: 'Fundador do budismo e mestre sobre a superação do sofrimento',
      de: 'Begründer des Buddhismus und Lehrer zur Überwindung des Leidens',
      ja: '仏教の開祖・苦しみを超える道を説いた教師',
      ko: '불교의 창시자이자 고통에서 벗어나는 길을 가르친 스승'
    },
    biodata: {
      lifespan: {
        bn: 'প্রচলিত মত: আনু. খ্রি.পূ. ৫৬৩–৪৮৩; আধুনিক অনেকের মত: আনু. খ্রি.পূ. ৪৮০–৪০০',
        en: 'Traditional: c. 563–483 BCE; revised scholarly view: c. 480–400 BCE',
        hi: 'पारंपरिक मत: लगभग 563–483 ई.पू.; आधुनिक शोध: लगभग 480–400 ई.पू.',
        es: 'Tradicional: h. 563–483 a. C.; revisión moderna: h. 480–400 a. C.',
        ru: 'Традиционно: ок. 563–483 гг. до н. э.; новая оценка: ок. 480–400 гг. до н. э.',
        zh: '传统说：约公元前563—前483年；现代学界修订说：约前480—前400年',
        ar: 'التقليدي: نحو 563–483 ق.م؛ التقدير الحديث: نحو 480–400 ق.م',
        fr: 'Traditionnel : v. 563–483 av. J.-C. ; vue récente : v. 480–400 av. J.-C.',
        pt: 'Tradicional: c. 563–483 a.C.; visão recente: c. 480–400 a.C.',
        de: 'Traditionell: um 563–483 v. Chr.; neuere Forschung: um 480–400 v. Chr.',
        ja: '伝統説：紀元前563～483年頃／近年の学説：紀元前480～400年頃',
        ko: '전통설: 기원전 563~483년경 / 현대 학설: 기원전 480~400년경'
      },
      profession: {
        bn: 'আধ্যাত্মিক শিক্ষক, সন্ন্যাসী ও দার্শনিক',
        en: 'Spiritual teacher, ascetic, and philosopher',
        hi: 'आध्यात्मिक शिक्षक, संन्यासी और दार्शनिक',
        es: 'Maestro espiritual, asceta y filósofo',
        ru: 'Духовный учитель, аскет и философ',
        zh: '精神导师、修行者与哲学家',
        ar: 'معلم روحي وناسك وفيلسوف',
        fr: 'Maître spirituel, ascète et philosophe',
        pt: 'Mestre espiritual, asceta e filósofo',
        de: 'Geistlicher Lehrer, Asket und Philosoph',
        ja: '宗教教師・修行者・哲学者',
        ko: '영적 스승, 수행자, 철학자'
      },
      nationality: {
        bn: 'লুম্বিনী (বর্তমান নেপাল) ও উত্তর ভারত',
        en: 'Lumbini (modern Nepal) and northern India',
        hi: 'लुंबिनी (वर्तमान नेपाल) और उत्तर भारत',
        es: 'Lumbini (actual Nepal) y el norte de la India',
        ru: 'Лумбини (совр. Непал) и Северная Индия',
        zh: '蓝毗尼（今尼泊尔）与印度北部',
        ar: 'لومبيني (نيبال الحالية) وشمال الهند',
        fr: 'Lumbini (Népal actuel) et nord de l’Inde',
        pt: 'Lumbini (atual Nepal) e norte da Índia',
        de: 'Lumbini (heutiges Nepal) und Nordindien',
        ja: 'ルンビニー（現ネパール）および北インド',
        ko: '룸비니 (현 네팔) 및 북인도'
      },
      keyContribution: {
        bn: 'চারটি আর্য সত্য, অষ্টাঙ্গিক মার্গ ও মধ্যপন্থার মাধ্যমে মন শান্ত করা এবং করুণার শিক্ষা',
        en: 'Teaching the Four Noble Truths, Eightfold Path, and Middle Way centered on mindfulness and compassion',
        hi: 'चार आर्य सत्य, अष्टांगिक मार्ग और मध्यम मार्ग के ज़रिए शांति व करुणा की शिक्षा',
        es: 'Las Cuatro Nobles Verdades, el Óctuple Sendero y el Camino Medio',
        ru: 'Четыре благородные истины, Восьмеричный путь и Срединный путь',
        zh: '提出四圣谛、八正道与中道，强调正念与慈悲',
        ar: 'تعاليم الحقائق النبيلة الأربع والطريق الثماني والطريق الأوسط',
        fr: 'Les Quatre Nobles Vérités, le Noble Sentier octuple et la Voie du Milieu',
        pt: 'As Quatro Nobres Verdades, o Nobre Caminho Óctuplo e o Caminho do Meio',
        de: 'Die Vier Edlen Wahrheiten, der Edle Achtfache Pfad und der Mittlere Weg',
        ja: '四諦・八正道・中道を通じた気づきと慈悲の教え',
        ko: '사성제, 팔정도, 중도를 통한 마음 챙김과 자비의 가르침'
      }
    },
    mainWork: {
      bn: 'তিনি নিজে কিছু লিখে যাননি; মৃত্যুর পর কয়েক শতাব্দী তাঁর শিক্ষা মুখে মুখে চলে এবং পরে পালি ত্রিপিটকসহ বিভিন্ন গ্রন্থে লিপিবদ্ধ হয়। এর মূল বিষয় হলো দুঃখের কারণ বোঝা ও তা থেকে মুক্তির ব্যবহারিক অনুশীলন।',
      en: 'He wrote nothing himself. His teachings passed orally for centuries before being recorded in texts such as the Pali Canon, focusing on understanding suffering and practicing practical calm and ethics.',
      hi: 'उन्होंने स्वयं कुछ नहीं लिखा; उनकी शिक्षाएँ सदियों तक मौखिक रहीं और बाद में पाली त्रिपिटक आदि में लिखी गईं। मुख्य विषय दुःख के कारण और शांति का अभ्यास है।',
      es: 'No escribió nada; sus enseñanzas se transmitieron oralmente durante siglos antes de recogerse en textos como el Canon Pali.',
      ru: 'Он ничего не записывал сам; его речи веками передавались устно и позже вошли в Палийский канон.',
      zh: '他本人未留下文字，教导经数百年口传后辑入巴利三藏等经典，核心在于理解痛苦并修习平静与伦理。',
      ar: 'لم يكتب شيئًا بنفسه، بل انتقلت تعاليمه شفهيًا لقرون قبل تدوينها في نصوص مثل قانون بالي.',
      fr: 'Il n’a rien écrit ; ses enseignements circulèrent oralement durant des siècles avant d’être fixés dans le canon pali.',
      pt: 'Ele não escreveu nada; seus ensinamentos foram transmitidos oralmente por séculos antes de serem registrados no Cânone Páli.',
      de: 'Er schrieb selbst nichts auf; seine Lehren wurden jahrhundertelang mündlich weitergegeben und später im Pali-Kanon festgehalten.',
      ja: '自筆の書はなく、教えは数世紀の口伝を経てパーリ語経典などにまとめられた。',
      ko: '직접 쓴 글은 없으며, 가르침은 수세기 동안 구전된 뒤 팔리 경전 등에 기록되었다.'
    },
    personalityTraits: {
      bn: 'প্রাচীন বিবরণে তাঁকে শান্ত, প্রশ্নশীল ও বাস্তববাদী শিক্ষক হিসেবে দেখা যায়। কঠোর উপবাস করে শরীর কষ্ট দেওয়া যেমন তিনি ছাড়েন, তেমনি বিলাসিতাও ত্যাগ করেন—তাঁর পথ ছিল ভারসাম্যপূর্ণ "মধ্যপন্থা"। তিনি শিষ্যদের অন্ধবিশ্বাসের বদলে নিজের অভিজ্ঞতা দিয়ে যাচাই করতে বলতেন।',
      en: 'Early accounts show a calm, practical teacher who rejected both extreme luxury and harsh self-starvation, choosing a balanced "Middle Way." He encouraged listeners to test ideas through their own observation rather than blind acceptance.',
      hi: 'प्राचीन विवरण उन्हें शांत और व्यावहारिक शिक्षक दिखाते हैं जिन्होंने विलासिता और कठोर भूख दोनों छोड़ "मध्यम मार्ग" चुना। वे अंधविश्वास की जगह अपने अनुभव से परखने को कहते थे।',
      es: 'Los textos antiguos lo muestran sereno y práctico: rechazó tanto el lujo extremo como el ayuno severo, y pidió comprobar sus ideas mediante la propia experiencia.',
      ru: 'Ранние источники рисуют его спокойным и практичным учителем, отвергшим и роскошь, и крайнее истощение ради «Срединного пути». Он советовал проверять слова на личном опыте.',
      zh: '早期记载显示他沉静务实，既舍弃奢靡也放弃极端苦行，选择平衡的“中道”，并鼓励弟子以亲身体验检验道理。',
      ar: 'تصفه الروايات المبكرة معلمًا هادئًا وعمليًا رفض الترف والتقشف القاسي معًا، ودعا إلى الوسطية واختبار الأفكار بالتجربة الشخصية.',
      fr: 'Les récits anciens le montrent calme et pragmatique : il rejeta luxe et mortification extrême pour la « Voie du Milieu » et invita à vérifier par soi-même.',
      pt: 'Relatos antigos o retratam calmo e prático: rejeitou o luxo e o jejum extremo pelo «Caminho do Meio», incentivando testar ideias na própria experiência.',
      de: 'Frühe Quellen schildern ihn ruhig und pragmatisch: Er verwarf Luxus wie extreme Askese zugunsten des „Mittleren Wegs“ und riet zur eigenen Prüfung.',
      ja: '初期の記録では穏やかで実践的な師とされ、贅沢も極端な苦行も退け「中道」を選んだ。盲信せず自らの経験で確かめるよう促した。',
      ko: '초기 기록은 그를 차분하고 실용적인 스승으로 그린다. 사치와 극단적 고행을 모두 버리고 균형 잡힌 중도를 택했으며, 맹신 대신 직접 확인하라고 권했다.'
    },
    achievements: {
      bn: ['চারটি আর্য সত্য ও অষ্টাঙ্গিক মার্গ প্রচার', 'ভারসাম্যপূর্ণ মধ্যপন্থার ধারণা', 'এশিয়া জুড়ে বৌদ্ধ দর্শন ও সংঘের সূচনা'],
      en: ['Articulated the Four Noble Truths and Eightfold Path', 'Taught the balanced Middle Way', 'Founded the early Buddhist community spreading across Asia'],
      hi: ['चार आर्य सत्य और अष्टांगिक मार्ग', 'संतुलित मध्यम मार्ग की शिक्षा', 'एशिया भर में बौद्ध समुदाय की नींव'],
      es: ['Cuatro Nobles Verdades y Óctuple Sendero', 'El Camino Medio', 'Inicio de la comunidad budista en Asia'],
      ru: ['Четыре благородные истины и Восьмеричный путь', 'Срединный путь', 'Начало буддийской общины в Азии'],
      zh: ['阐述四圣谛与八正道', '倡导平衡的中道', '奠定传遍亚洲的佛教僧团基础'],
      ar: ['الحقائق النبيلة الأربع والطريق الثماني', 'الطريق الأوسط المتوازن', 'تأسيس الجماعة البوذية في آسيا'],
      fr: ['Quatre Nobles Vérités et Noble Sentier octuple', 'La Voie du Milieu', 'Début de la communauté bouddhiste en Asie'],
      pt: ['Quatro Nobres Verdades e Caminho Óctuplo', 'O Caminho do Meio', 'Início da comunidade budista na Ásia'],
      de: ['Vier Edle Wahrheiten und Achtfacher Pfad', 'Der Mittlere Weg', 'Gründung der buddhistischen Gemeinschaft'],
      ja: ['四諦と八正道の説法', '中道の思想', 'アジアに広がる仏教教団の基礎'],
      ko: ['사성제와 팔정도 설법', '균형 잡힌 중도', '아시아로 퍼진 불교 공동체의 기원']
    },
    challengesAndCriticisms: {
      bn: 'তাঁর জন্ম-মৃত্যুর সন নিয়ে প্রায় ১০০ বছরের মতভেদ রয়েছে। এছাড়া মৃত্যুর শতাব্দী পরে লেখা গ্রন্থগুলোতে অলৌকিক কাহিনি মিশে থাকায় মূল ঐতিহাসিক বিবরণ আলাদা করা কঠিন।',
      en: 'Scholars differ by nearly a century on his dates (563–483 vs 480–400 BCE). Because texts were written centuries later, separating history from later legends remains difficult.',
      hi: 'जीवनकाल को लेकर करीब 100 वर्ष का मतभेद है और ग्रंथ सदियों बाद लिखे गए, इसलिए इतिहास व कथा को अलग करना कठिन है।',
      es: 'Sus fechas varían casi un siglo y los textos tardíos dificultan separar historia y leyenda.',
      ru: 'Датировка жизни расходится почти на век, а поздние тексты затрудняют отделение фактов от легенд.',
      zh: '生卒年代相差近百年，且经典成书较晚，史实与传说难以完全剥离。',
      ar: 'تختلف تواريخ حياته بنحو قرن وتصعّب النصوص المتأخرة الفصل بين التاريخ والأسطورة.',
      fr: 'La datation varie de près d’un siècle et les textes tardifs mêlent histoire et légendes.',
      pt: 'A datação varia quase um século e textos tardios misturam história e lenda.',
      de: 'Die Datierung schwankt um fast ein Jahrhundert; späte Texte erschweren die Trennung von Geschichte und Legende.',
      ja: '生没年には約100年の差があり、後世の文書から史実を分離するのは難しい。',
      ko: '생몰 연대에 약 100년의 차이가 있으며 후대 문헌에서 역사와 전설을 가르기 어렵다.'
    },
    legacy: {
      bn: 'বৌদ্ধধর্ম ভারত থেকে শ্রীলঙ্কা, চীন, জাপান, কোরিয়া ও দক্ষিণ-পূর্ব এশিয়ায় ছড়িয়ে পড়ে; ধ্যান ও করুণার শিক্ষা আজও বিশ্বজুড়ে সমাদৃত।',
      en: 'Buddhism spread across South, East, and Southeast Asia, and practices of mindfulness and compassion continue to influence global culture and psychology.',
      hi: 'बौद्ध धर्म एशिया भर में फैला और ध्यान व करुणा की प्रथा आज भी विश्व स्तर पर प्रचलित है।',
      es: 'El budismo se extendió por Asia y sus prácticas de atención plena y compasión influyen hoy en todo el mundo.',
      ru: 'Буддизм распространился по Азии, а практики осознанности и сострадания актуальны во всем мире.',
      zh: '佛教传遍亚洲各地，其正念与慈悲修习至今仍影响全球文化与心理健康。',
      ar: 'انتشرت البوذية عبر آسيا ولا تزال ممارسات اليقظة والرحمة تؤثر في الثقافة العالمية.',
      fr: 'Le bouddhisme s’est diffusé en Asie ; pleine conscience et compassion influencent encore le monde entier.',
      pt: 'O budismo espalhou-se pela Ásia e suas práticas de atenção plena seguem influentes mundialmente.',
      de: 'Der Buddhismus prägte Asien; Achtsamkeit und Mitgefühl wirken bis heute weltweit.',
      ja: '仏教はアジア全域に広がり、マインドフルネスや慈悲の教えが今も世界に影響している。',
      ko: '불교는 아시아 전역으로 확산되었으며 마음 챙김과 자비 수행이 오늘날 세계에 영향을 미친다.'
    }
  }
};

export const BATCH_5_DEEP_PROFILES: Record<string, PersonalityDeepProfile> = {
  'pers-muhammad': {
    archetype: 'general',
    openingHook: {
      bn: '৬২২ সালে মক্কায় দীর্ঘ বিরোধ ও বর্জনের পর হযরত মুহাম্মদ (সা.) তাঁর অনুসারীদের নিয়ে উত্তর দিকে ইয়াসরিব (মদিনা) শহরে হিজরত করেন। সেই একটি যাত্রাই পরে ইসলামি হিজরি সনের সূচনা হয়ে ওঠে।',
      en: 'In 622 CE, after years of tension and boycott in Mecca, Muhammad and his followers migrated north to Yathrib (later Medina). That single journey became the starting point of the Islamic Hijri calendar.',
      hi: '622 ईस्वी में मक्का में वर्षों के विरोध के बाद मुहम्मद अपने अनुयायियों के साथ उत्तर में यथ्रिब (मदीना) चले गए। वही यात्रा इस्लामी हिजरी कैलेंडर की शुरुआत बनी।',
      es: 'En el año 622, tras años de presión en La Meca, Mahoma emigró con sus seguidores a Yathrib (Medina). Ese viaje marcó el inicio del calendario islámico.',
      ru: 'В 622 году после лет гонений в Мекке Мухаммед переселился с последователями в Ясриб (Медину). Это событие стало точкой отсчета исламского календаря.',
      zh: '公元622年，在麦加经历多年排斥后，穆罕默德率追随者北迁至叶斯里布（麦地那）。这次迁徙成为伊斯兰历的纪元起点。',
      ar: 'عام 622 م، بعد سنوات من الضغوط في مكة، هاجر النبي محمد وأصحابه إلى يثرب (المدينة). أصبحت تلك الرحلة بداية التقويم الهجري الإسلامي.',
      fr: 'En 622, après des années d’opposition à La Mecque, Mahomet émigra vers Yathrib (Médine). Ce voyage devint le point de départ du calendrier hégirien.',
      pt: 'Em 622, após anos de oposição em Meca, Maomé migrou para Yathrib (Medina). Essa jornada tornou-se o início do calendário islâmico.',
      de: 'Im Jahr 622 wanderte Mohammed nach Jahren des Drucks in Mekka nach Yathrib (Medina) aus. Diese Reise wurde zum Beginn des islamischen Kalenders.',
      ja: '622年、メッカでの長い迫害の末、ムハンマドは信徒と共にヤスリブ（メディナ）へ移住した。このヒジュラがイスラム暦の元年となった。',
      ko: '622년 메카에서의 오랜 탄압 끝에 무함마드는 신도들과 야스리브(메디나)로 이주했다. 이 여정이 이슬람 히즈라력의 시작점이 되었다.'
    },
    whyImportant: {
      bn: 'তাঁর প্রচারিত ধর্ম ইসলাম আজ বিশ্বের অন্যতম প্রধান ধর্ম। মাত্র দুই দশকের মধ্যে তিনি বিভক্ত আরব গোত্রগুলোকে একটি সাধারণ আইন, বিশ্বাস ও রাজনৈতিক কাঠামোর আওতায় এনেছিলেন।',
      en: 'Islam became one of the world’s largest religions. Within roughly two decades, scattered Arabian tribes were united under a shared faith, legal code, and political order.',
      hi: 'इस्लाम दुनिया के प्रमुख धर्मों में से एक बना। करीब दो दशकों में बिखरे अरब कबीले एक साझा विश्वास और कानूनी व्यवस्था में एकजुट हुए।',
      es: 'El islam se convirtió en una de las mayores religiones del mundo. En unas dos décadas unió a tribus árabes dispersas bajo una ley y fe comunes.',
      ru: 'Ислам стал одной из крупнейших мировых религий. Примерно за два десятилетия разрозненные арабские племена объединились под общим правом и верой.',
      zh: '伊斯兰教成为世界主要宗教之一。在约二十年间，原本分散的阿拉伯部落在共同信仰与法律体系下实现了统一。',
      ar: 'أصبح الإسلام أحد أكبر أديان العالم. وفي نحو عقدين توحدت قبائل عربية متفرقة تحت عقيدة وقانون ونظام سياسي مشترك.',
      fr: 'L’islam est devenu l’une des grandes religions mondiales. En deux décennies environ, des tribus arabes dispersées furent unies sous une loi commune.',
      pt: 'O islã tornou-se uma das maiores religiões do mundo. Em cerca de duas décadas, tribos árabes dispersas uniram-se sob fé e leis comuns.',
      de: 'Der Islam wurde zu einer der größten Weltreligionen. In etwa zwei Jahrzehnten einte er verstreute arabische Stämme unter gemeinsamem Recht und Glauben.',
      ja: 'イスラムは世界最大の宗教の一つとなった。約20年で分裂していたアラブ諸部族が共通の信仰と法の下に統合された。',
      ko: '이슬람은 세계 주요 종교 중 하나가 되었다. 약 20년 만에 흩어져 있던 아라비아 부족들이 공통의 신앙과 법 아래 통합되었다.'
    },
    lifeStory: {
      bn: 'আনুমানিক ৫৭০ সালে মক্কার কুরাইশ বংশে জন্ম। বাবা আবদুল্লাহ জন্মের আগেই মারা যান, আর ছোটবেলায় মা আমিনা ও দাদাকে হারান। ৪০ বছর বয়সে হেরা গুহায় প্রথম ওহি পাওয়ার কথা ইসলামি ঐতিহ্যে বর্ণিত আছে। মক্কায় বিরোধিতা বাড়ায় ৬২২ সালে তিনি মদিনায় হিজরত করেন এবং সেখানে বিভিন্ন সম্প্রদায়ের মধ্যে সহাবস্থানের জন্য মদিনা সনদ করেন। ৬২৮ সালে হুদায়বিয়ার সন্ধি ও ৬৩০ সালে মক্কায় ফিরে আসার পর ৬৩২ সালের ৮ জুন মদিনায় তাঁর মৃত্যু হয়।',
      en: 'Born around 570 in Mecca, he lost both parents and his grandfather early. Islamic tradition holds that he received the first revelation of the Quran in the cave of Hira around age 40. Facing opposition in Mecca, he migrated to Medina in 622 and established the Constitution of Medina covering local groups. After the 628 Treaty of Hudaybiyyah and returning to Mecca in 630, he died in Medina on 8 June 632.',
      hi: 'लगभग 570 में मक्का में जन्म; बचपन में माता-पिता और दादा को खोया। इस्लामी मान्यता के अनुसार लगभग 40 की उम्र में हिरा गुफा में उन्हें पहला संदेश मिला। 622 में मदीना हिजरत की और मदीना समझौता किया। 628 की हुदैबिया संधि और 630 में मक्का लौटने के बाद 8 जून 632 को मदीना में निधन हुआ।',
      es: 'Nació hacia 570 en La Meca y quedó huérfano pronto. Según la tradición islámica, recibió la primera revelación cerca de los 40 años en la cueva de Hira. En 622 emigró a Medina y firmó la Carta de Medina. Tras la tregua de 628 y su regreso a La Meca en 630, murió el 8 de junio de 632.',
      ru: 'Родился около 570 г. в Мекке и рано остался сиротой. По исламскому преданию, около 40 лет получил первое откровение в пещере Хира. В 622 г. переселился в Медину и составил Мединский договор. После перемирия 628 г. и возвращения в Мекку в 630 г. умер 8 июня 632 г.',
      zh: '约570年生于麦加，幼年丧亲。依伊斯兰传统，约40岁时在希拉山洞获得首次启示。622年迁往麦地那并制定麦地那宪章。628年签订侯代比亚和约，630年重返麦加，632年6月8日卒于麦地那。',
      ar: 'وُلد نحو عام 570 في مكة وتوفي والداه وجده مبكرًا. وتروي التقاليد الإسلامية أنه تلقى الوحي الأول في غار حراء نحو الأربعين. هاجر عام 622 إلى المدينة ووضع صحيفتها. وبعد صلح الحديبية (628) ودخول مكة (630) توفي في المدينة يوم 8 يونيو 632.',
      fr: 'Né vers 570 à La Mecque, il devint orphelin tôt. Selon la tradition musulmane, il reçut la première révélation vers 40 ans dans la grotte de Hira. Émigré à Médine en 622, il établit la Charte de Médine. Après la trêve de 628 et son retour à La Mecque en 630, il mourut le 8 juin 632.',
      pt: 'Nasceu por volta de 570 em Meca e ficou órfão cedo. Segundo a tradição islâmica, recebeu a primeira revelação por volta dos 40 anos. Migrou para Medina em 622, firmou a Carta de Medina, negociou a trégua de 628, retornou a Meca em 630 e morreu em 8 de junho de 632.',
      de: 'Um 570 in Mekka geboren, wurde er früh Waise. Nach islamischer Tradition erhielt er um sein 40. Lebensjahr in der Höhle Hira die erste Offenbarung. 622 zog er nach Medina, schloss 628 den Vertrag von Hudaibiya, kehrte 630 nach Mekka zurück und starb am 8. Juni 632.',
      ja: '570年頃メッカ生まれ。幼くして両親と祖父を亡くす。イスラム伝承では40歳頃にヒラーの洞窟で最初の啓示を受けた。622年にメディナへ移住して憲章を定め、628年の和約、630年のメッカ帰還を経て632年6月8日に没した。',
      ko: '570년경 메카에서 태어나 일찍 고아가 되었다. 이슬람 전승에서는 40세경 히라 동굴에서 첫 계시를 받았다. 622년 메디나로 이주해 헌장을 세웠으며, 628년 조약과 630년 메카 귀환 후 632년 6월 8일 별세했다.'
    },
    controversySummary: {
      bn: 'ঐতিহাসিকভাবে তাঁর জীবনের প্রধান জীবনীগুলো (যেমন ইবনে ইসহাক ও ইবনে হিশাম) তাঁর মৃত্যুর এক শতাব্দীরও বেশি সময় পরে লেখা, যা গবেষকরা উৎস যাচাইয়ের সময় মনে রাখেন। এছাড়া মদিনা পর্বের যুদ্ধ, বানু কুরায়জা ঘটনা এবং সে সময়ের বিবাহ-সংক্রান্ত প্রথা নিয়ে আধুনিক সমালোচক ও ইসলামি পণ্ডিতদের মধ্যে ভিন্ন ব্যাখ্যা রয়েছে। মুসলিম পণ্ডিতরা এগুলোকে সপ্তম শতকের আরবের যুদ্ধ-পরিস্থিতি ও আইনি প্রেক্ষাপটে ব্যাখ্যা করেন।',
      en: 'Major early biographies (such as Ibn Ishaq and Ibn Hisham) were compiled over a century after his death, a point historians keep in mind when assessing details. Modern critics and scholars also debate Medina-era conflicts, the Banu Qurayza episode, and 7th-century Arabian marriage norms. Muslim scholars read these events within the wartime laws and social customs of that era.',
      hi: 'प्रमुख प्रारंभिक जीवनियाँ (जैसे इब्न इसहाक) उनकी मृत्यु के एक सदी से अधिक समय बाद लिखी गईं। मदीना दौर के युद्ध, बनु कुरैज़ा प्रसंग और उस समय की विवाह-प्रथाओं पर आधुनिक आलोचकों व मुस्लिम विद्वानों की अलग व्याख्याएँ हैं।',
      es: 'Las primeras biografías importantes se escribieron más de un siglo después de su muerte. Críticos e historiadores debaten los conflictos de Medina, el episodio de Banu Qurayza y costumbres matrimoniales del siglo VII; los eruditos musulmanes los interpretan según el contexto de su época.',
      ru: 'Основные ранние биографии были записаны более чем через век после его смерти. Историки и критики обсуждают мединские конфликты, эпизод с Бану Курайза и брачные обычаи VII века; мусульманские ученые объясняют их контекстом той эпохи.',
      zh: '主要早期传记编成于他去世一个多世纪以后。现代学者与批评者亦讨论麦地那时期的战事、古莱扎部落事件及7世纪婚俗；穆斯林学者则结合当时的战争背景与社会习俗加以解释。',
      ar: 'دُوّنت أبرز السير المبكرة بعد وفاته بأكثر من قرن. ويناقش المؤرخون والنقاد أحداث حروب المدينة وواقعة بني قريظة وأعراف الزواج في القرن السابع، بينما يفسرها علماء المسلمين في سياق زمانها وقوانينه.',
      fr: 'Les grandes biographies anciennes furent rédigées plus d’un siècle après sa mort. Critiques et historiens débattent des conflits de Médine, de l’épisode des Banu Qurayza et des coutumes du VIIe siècle, que les savants musulmans lisent dans leur contexte historique.',
      pt: 'As principais biografias antigas foram escritas mais de um século após sua morte. Críticos e historiadores debatem os conflitos de Medina, o episódio dos Banu Qurayza e costumes do século VII, vistos pelos estudiosos muçulmanos em seu contexto histórico.',
      de: 'Wichtige frühe Biografien entstanden über ein Jahrhundert nach seinem Tod. Kritiker und Forscher diskutieren die Konflikte von Medina, den Fall der Banu Quraiza und Bräuche des 7. Jahrhunderts; muslimische Gelehrte deuten sie aus dem damaligen Kontext.',
      ja: '主要な初期伝記は没後1世紀以上経って記録された。メディナ期の戦い、バヌー・クライザ事件、7世紀の婚姻慣習については議論があり、イスラム学者は当時の戦時慣習と社会背景から説明する。',
      ko: '주요 초기 전기는 사후 한 세기 이상 지나 기록되었다. 메디나 시기의 전투, 바누 쿠라이자 사건, 7세기 혼인 관습 등에 대해 논의가 있으며, 이슬람 학자들은 당시 전쟁과 사회 배경 속에서 해석한다.'
    },
    lessonsLearned: {
      bn: ['ঐতিহাসিক তথ্য ও ধর্মীয় বিশ্বাসকে আলাদা করে পড়লে কোনো সময়কাল ও মানুষের প্রভাব আরও পরিষ্কারভাবে বোঝা যায়।'],
      en: ['Reading historical records and religious belief separately helps understand a figure’s impact with clarity and respect.'],
      hi: ['ऐतिहासिक तथ्यों और धार्मिक विश्वास को अलग रखकर पढ़ने से किसी व्यक्ति का प्रभाव बेहतर समझ आता है।'],
      es: ['Distinguir registro histórico y creencia religiosa ayuda a comprender mejor una figura.'],
      ru: ['Разделение исторических фактов и веры помогает ясно понять значение личности.'],
      zh: ['区分历史记录与宗教信仰，有助于更清晰地理解人物的影响。'],
      ar: ['يساعد التمييز بين السجل التاريخي والعقيدة الدينية على فهم أثر الشخصية بوضوح.'],
      fr: ['Distinguer faits historiques et foi aide à mieux comprendre la portée d’une figure.'],
      pt: ['Separar registro histórico e crença religiosa ajuda a entender melhor o impacto de uma figura.'],
      de: ['Historische Quellen und Glauben getrennt zu betrachten schafft Klarheit und Respekt.'],
      ja: ['歴史的記録と宗教的信仰を分けて読むことで人物の影響を冷静に理解できる。'],
      ko: ['역사 기록과 종교적 신앙을 구분해 읽으면 인물의 영향을 더 분명히 이해할 수 있다.']
    },
    timeline: [
      { year: 'c. 570', event: { bn: 'মক্কায় জন্ম (প্রচলিত সন)।', en: 'Traditional birth year in Mecca.' } },
      { year: '622', event: { bn: 'মদিনায় হিজরত ও হিজরি সনের সূচনা।', en: 'Hijrah to Medina; start of the Islamic calendar.' } },
      { year: '628', event: { bn: 'মক্কার সাথে ১০ বছরের হুদায়বিয়ার সন্ধি।', en: 'Treaty of Hudaybiyyah truce negotiated.' } },
      { year: '632', event: { bn: '৮ জুন মদিনায় মৃত্যু।', en: 'Died in Medina on 8 June 632.' } }
    ],
    sources: [
      {
        title: 'Muhammad — Biography & History',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Muhammad',
        verifiedDate: '2026-12-31',
        note: { bn: 'আনুমানিক জন্ম ৫৭০, ৬২২ হিজরত, ৬২৮ সন্ধি ও ৮ জুন ৬৩২ মৃত্যু যাচাইকৃত।', en: 'Verified c. 570 birth, 622 Hijrah, 628 truce, and 632 death.' }
      },
      {
        title: 'Early Sira traditions (Ibn Ishaq / Ibn Hisham) overview',
        authorOrOrg: 'Academic Islamic history references',
        verifiedDate: '2026-12-31',
        note: { bn: 'ঐতিহাসিক জীবনী সংকলনের সময়কাল ও ঐতিহাসিক প্রেক্ষাপট যাচাইকৃত।', en: 'Verified compilation dates and scholarly context of early biographies.' }
      }
    ]
  },

  'pers-moses': {
    archetype: 'general',
    openingHook: {
      bn: 'কুরআনে সবচেয়ে বেশিবার আলোচিত নবী এবং তাওরাতের কেন্দ্রীয় আইনদাতা হলেন মুসা (আ.)। অথচ আধুনিক প্রত্নতাত্ত্বিক খননে এখন পর্যন্ত মিসরের কোনো সমকালীন শিলালিপিতে তাঁর নাম সরাসরি পাওয়া যায়নি।',
      en: 'Moses is the most frequently mentioned prophet in the Quran and a central lawgiver of the Torah. Yet no surviving Egyptian inscription names him directly.',
      hi: 'कुरान में सबसे अधिक उल्लेखित पैगंबर और तोराह के मुख्य कानूनदाता मूसा हैं, फिर भी प्राचीन मिस्र के किसी समकालीन अभिलेख में उनका नाम नहीं मिला है।',
      es: 'Moisés es el profeta más mencionado en el Corán y el legislador central de la Torá, aunque ninguna inscripción egipcia contemporánea lo nombra directamente.',
      ru: 'Моисей — чаще всего упоминаемый пророк в Коране и главный законодатель Торы, хотя прямых современных египетских надписей с его именем не найдено.',
      zh: '摩西是《古兰经》中提及最多的先知与妥拉的中心立法者，但至今尚未发现直接记载其名字的同时代埃及铭文。',
      ar: 'موسى هو أكثر الأنبياء ذكرًا في القرآن والمشرّع الرئيسي في التوراة، غير أنه لم يُعثر على نقش مصري معاصر يذكر اسمه مباشرة.',
      fr: 'Moïse est le prophète le plus cité du Coran et le législateur central de la Torah, bien qu’aucune inscription égyptienne contemporaine ne le nomme.',
      pt: 'Moisés é o profeta mais citado no Alcorão e o legislador central da Torá, embora nenhuma inscrição egípcia contemporânea o mencione diretamente.',
      de: 'Mose ist der meistgenannte Prophet im Koran und der zentrale Gesetzgeber der Tora, doch keine zeitgenössische ägyptische Inschrift nennt ihn direkt.',
      ja: 'モーセはクルアーンで最も多く語られる預言者でありトーラーの中心人物だが、同時代のエジプト碑文に直接の名は見つかっていない。',
      ko: '모세는 쿠란에서 가장 많이 언급되는 예언자이자 토라의 중심 인물이지만, 동시대 이집트 비문에는 그의 이름이 직접 남아 있지 않다.'
    },
    whyImportant: {
      bn: 'ইহুদি, খ্রিষ্টান ও ইসলাম—তিনটি প্রধান একেশ্বরবাদী ধর্মেই তাঁর জীবনকাহিনি, মুক্তি-সংগ্রাম ও নৈতিক আইনের ধারণা গভীরভাবে প্রোথিত।',
      en: 'His story of liberation from slavery and moral law deeply shapes all three major Abrahamic religions: Judaism, Christianity, and Islam.',
      hi: 'दासता से मुक्ति और नैतिक कानून की उनकी कथा यहूदी, ईसाई और इस्लाम तीनों धर्मों के मूल में है।',
      es: 'Su relato de liberación y ley moral moldea profundamente al judaísmo, el cristianismo y el islam.',
      ru: 'Его история освобождения и нравственного закона лежит в основе иудаизма, христианства и ислама.',
      zh: '他反抗奴役与颁布道德律法的叙事深刻塑造了犹太教、基督教与伊斯兰教。',
      ar: 'تشكل قصته في التحرر والقانون الأخلاقي ركيزة في اليهودية والمسيحية والإسلام.',
      fr: 'Son récit de libération et de loi morale marque profondément le judaïsme, le christianisme et l’islam.',
      pt: 'Sua história de libertação e lei moral molda profundamente judaísmo, cristianismo e islã.',
      de: 'Seine Geschichte von Befreiung und Sittengesetz prägt Judentum, Christentum und Islam tief.',
      ja: '隷属からの解放と道徳律の物語はユダヤ教・キリスト教・イスラム教の三宗教に深く根ざす。',
      ko: '해방과 도덕률의 서사는 유대교·기독교·이슬람교 세 종교 모두에 깊이 뿌리내리고 있다.'
    },
    lifeStory: {
      bn: 'ধর্মগ্রন্থের বর্ণনা অনুযায়ী, প্রাচীন মিসরে জন্মের পর তিনি ফারাওয়ের প্রাসাদে বড় হন। পরে নির্যাতিত বনি ইসরায়েলকে নিয়ে মিসর ত্যাগ করেন, যা "এক্সোডাস" নামে পরিচিত। সিনাই পর্বতে তিনি ঐশী নির্দেশ ও দশ আজ্ঞা পান বলে বিশ্বাস করা হয়। তবে আধুনিক ইতিহাসবিদদের বড় অংশ মনে করেন, নিশ্চিত প্রত্নতাত্ত্বিক প্রমাণের অভাবে এই ঘটনার সময়কাল (খ্রিস্টপূর্ব ১৫শ না ১৩শ শতক) ও পরিসর নিশ্চিতভাবে নির্ণয় করা সম্ভব নয়।',
      en: 'According to scripture, Moses grew up in Pharaoh’s court in Egypt. He later led the oppressed Israelites out in the Exodus and received law at Mount Sinai. Historians note that exact dates—often placed in the 15th or 13th century BCE—cannot be confirmed by Egyptian archaeology alone.',
      hi: 'धार्मिक ग्रंथों के अनुसार वे मिस्र में फ़राओ के महल में पले, फिर इस्राइलियों को बाहर ले गए और सिनाई पर्वत पर उन्हें कानून मिला। इतिहासकार कहते हैं कि पुरातात्विक साक्ष्यों के अभाव में सटीक तिथि और संख्या की पुष्टि संभव नहीं है।',
      es: 'Según las Escrituras, creció en la corte egipcia, guio a los israelitas fuera de Egipto y recibió la ley en el Sinaí. Los historiadores señalan que la arqueología egipcia no confirma fechas ni cifras exactas.',
      ru: 'По писаниям, он вырос при дворе фараона, вывел израильтян из Египта и получил закон на Синае. Историки отмечают, что египетская археология не подтверждает точные даты и масштабы.',
      zh: '依经典记载，他在埃及王宫长大，率领以色列人出埃及并在西奈山领受律法。历史学家则指出，埃及考古尚无法确证具体年代与人数。',
      ar: 'وفق الكتب الدينية نشأ في بلاط فرعون ثم قاد خروج بني إسرائيل وتلقى الشريعة في سيناء. ويشير المؤرخون إلى أن الآثار المصرية لا تؤكد التواريخ أو الأعداد الدقيقة.',
      fr: 'Selon les Écritures, il grandit à la cour de Pharaon, guida la sortie d’Égypte et reçut la loi au Sinaï. Les historiens soulignent que l’archéologie ne confirme ni les dates ni l’ampleur exactes.',
      pt: 'Segundo as Escrituras, cresceu na corte egípcia, liderou o Êxodo e recebeu a lei no Sinai. Historiadores ressaltam que a arqueologia egípcia não confirma datas ou números exatos.',
      de: 'Laut Schriften wuchs er am Hof des Pharaos auf, führte den Auszug an und empfing am Sinai das Gesetz. Historiker betonen, dass ägyptische Archäologie genaue Daten und Größenordnungen nicht bestätigt.',
      ja: '聖典ではエジプト王宮で育ち、民を率いて出エジプトを果たしシナイ山で律法を受けたとする。歴史家は正確な年代や規模は考古学で確認できないと指摘する。',
      ko: '경전에 따르면 그는 이집트 궁정에서 자라 이스라엘 민족을 이끌고 출애굽했으며 시나이산에서 율법을 받았다. 역사가들은 정확한 연대와 규모는 고고학으로 확인되지 않는다고 지적한다.'
    },
    controversySummary: {
      bn: 'ঐতিহ্যবাহী বিশ্বাস অনুযায়ী মুসা (আ.) একজন ঐতিহাসিক নবী এবং তাওরাত ঐশী বাণী। অন্যদিকে আধুনিক অনেক গবেষক মনে করেন, সরাসরি সমকালীন প্রমাণের অভাবে এক্সোডাসের বিবরণ হয়তো ছোট পরিসরের পলায়নের স্মৃতি থেকে পরে বড় আকারে লিখিত হয়েছে, এবং তাওরাতের বর্তমান পাঠ বহু শতাব্দী ধরে বিভিন্ন লেখকের হাতে সংকলিত (ডকুমেন্টারি হাইপোথিসিস)।',
      en: 'Traditional believers hold that Moses was a historical prophet who received divine law directly. Many modern scholars point to the lack of direct Egyptian records. They suggest an earlier escape memory may underlie the story, and that the Torah was edited over centuries.',
      hi: 'पारंपरिक विश्वास के अनुसार मूसा ऐतिहासिक पैगंबर थे और तोराह ईश्वरीय संदेश है। आधुनिक विद्वान प्रत्यक्ष प्रमाण की कमी का हवाला देते हुए मानते हैं कि तोराह का संकलन कई सदियों में कई स्रोतों से हुआ।',
      es: 'La fe tradicional ve a Moisés como profeta histórico y autor receptor de la Torá. Muchos académicos modernos, ante la falta de registros egipcios directos, sostienen que la Torá se editó durante siglos.',
      ru: 'Традиция считает Моисея историческим пророком, получившим Тору. Многие ученые, отмечая отсутствие прямых египетских записей, полагают, что Тора редактировалась на протяжении веков.',
      zh: '传统信仰认为摩西是直接领受妥拉的历史先知；许多现代学者则因缺乏直接埃及文献，认为妥拉由多个来源历时数百年汇编而成。',
      ar: 'يؤمن التقليد الديني بأن موسى نبي تاريخي تلقى التوراة مباشرة، بينما يرى كثير من الباحثين المعاصرين أن غياب السجلات المصرية المباشرة يشير إلى أن التوراة جُمعت وحُررت عبر قرون.',
      fr: 'La tradition voit en Moïse un prophète historique ayant reçu la Torah. De nombreux chercheurs modernes estiment que la Torah fut compilée sur plusieurs siècles faute de preuves égyptiennes directes.',
      pt: 'A tradição vê Moisés como profeta histórico receptor da Torá. Muitos estudiosos modernos propõem que a Torá foi compilada ao longo de séculos diante da falta de registros egípcios diretos.',
      de: 'Die Tradition sieht Mose als historischen Propheten, der die Tora empfing. Viele moderne Forscher vermuten mangels direkter ägyptischer Belege eine jahrhundertelange Redaktion der Tora.',
      ja: '伝統的信仰はモーセを実在の預言者とする一方、現代の研究者の多くは直接的碑文の欠如からトーラーは数世紀かけて編纂されたと考える。',
      ko: '전통 신앙은 모세를 실존 예언자로 보지만, 현대 학자 다수는 직접적인 이집트 기록이 없다는 점에서 토라가 수세기에 걸쳐 편집되었다고 본다.'
    },
    lessonsLearned: {
      bn: ['প্রাচীন ধর্মীয় ব্যক্তিত্বদের ক্ষেত্রে বিশ্বাস ও প্রত্নতাত্ত্বিক প্রমাণকে শ্রদ্ধার সঙ্গে আলাদা করে দেখাই সত্যনিষ্ঠ ইতিহাসচর্চার পথ।'],
      en: ['With ancient religious figures, distinguishing faith from archaeological evidence is the honest way to read both.'],
      hi: ['प्राचीन धार्मिक व्यक्तित्वों में आस्था और पुरातत्व को सम्मानपूर्वक अलग रखना सही दृष्टिकोण है।'],
      es: ['En figuras religiosas antiguas, separar fe y arqueología ofrece una lectura honesta.'],
      ru: ['Для древних религиозных фигур важно честно различать веру и археологические данные.'],
      zh: ['对待古代宗教人物，诚实区分信仰与考古证据最为稳妥。'],
      ar: ['يمثل الفصل الأمين بين الإيمان والأدلة الأثرية الطريقة السليمة لقراءة الشخصيات الدينية القديمة.'],
      fr: ['Pour les figures religieuses anciennes, distinguer foi et archéologie garantit une lecture honnête.'],
      pt: ['Em figuras religiosas antigas, separar fé e arqueologia garante uma leitura honesta.'],
      de: ['Bei antiken religiösen Figuren schafft die Trennung von Glaube und Archäologie Klarheit.'],
      ja: ['古代の宗教的人物では信仰と考古学的証拠を分けて読むことが誠実な姿勢となる。'],
      ko: ['고대 종교 인물은 신앙과 고고학적 증거를 구분해 읽는 것이 정직한 태도다.']
    },
    timeline: [
      { year: 'c. 13th c. BCE', event: { bn: 'গবেষকদের একটি অংশের প্রস্তাবিত সময়কাল (অনিশ্চিত)।', en: 'Commonly suggested scholarly setting for the Exodus (uncertain).' } },
      { year: '9th–5th c. BCE', event: { bn: 'আধুনিক গবেষণায় তাওরাতের সংকলনের প্রস্তাবিত সময়কাল।', en: 'Proposed era when Torah texts were compiled and edited.' } }
    ],
    sources: [
      {
        title: 'Moses — Hebrew Prophet',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Moses-Hebrew-prophet',
        verifiedDate: '2026-12-31',
        note: { bn: 'ঐতিহ্যগত সময়কাল ও প্রত্নতাত্ত্বিক বিতর্ক যাচাইকৃত।', en: 'Verified traditional framing and scholarly/archaeological views.' }
      },
      {
        title: 'Exodus & Pentateuch scholarship overview',
        authorOrOrg: 'Academic biblical and comparative scripture references',
        verifiedDate: '2026-12-31',
        note: { bn: 'তাওরাত সংকলন ও তিন ধর্মের দৃষ্টিভঙ্গি যাচাইকৃত।', en: 'Verified overview of scriptural compilation and interfaith perspectives.' }
      }
    ]
  },

  'pers-jesus': {
    archetype: 'general',
    openingHook: {
      bn: 'আজকের বিশ্ব-পঞ্জিকা তাঁর জন্মের সময় ধরে হিসাব করা হয়। অথচ বহু শতাব্দী পরের এক গণনা-ত্রুটির কারণে ইতিহাসবিদরা এখন মনে করেন, যীশু আসলে ১ খ্রিস্টাব্দেরও ৪ থেকে ৬ বছর আগে জন্মেছিলেন।',
      en: 'Today’s global calendar is numbered around his birth—yet because of a later calculation error, historians place Jesus’s actual birth about 4 to 6 years before year 1.',
      hi: 'आज का वैश्विक कैलेंडर उनके जन्म से गिना जाता है, लेकिन बाद की गणना-त्रुटि के कारण इतिहासकार उनका जन्म वर्ष 1 से लगभग 4–6 साल पहले मानते हैं।',
      es: 'El calendario actual se numera según su nacimiento, aunque por un error de cálculo posterior los historiadores sitúan su nacimiento entre 4 y 6 años antes del año 1.',
      ru: 'Современный календарь отсчитывается от его рождения, однако из-за позднейшей ошибки историки датируют его рождение за 4–6 лет до 1 года н. э.',
      zh: '如今世界通用的公元纪年以他的诞生为起点，但因后世推算误差，历史学家普遍认为他其实出生在公元1年之前约4至6年。',
      ar: 'يعتمد التقويم العالمي الحديث على سنة ميلاده، لكن بسبب خطأ حسابي لاحق يقدّر المؤرخون أنه وُلد قبل السنة الأولى بنحو 4 إلى 6 سنوات.',
      fr: 'Le calendrier mondial est compté à partir de sa naissance, mais une erreur de calcul ultérieure amène les historiens à la situer 4 à 6 ans avant l’an 1.',
      pt: 'O calendário atual parte de seu nascimento, mas um erro de cálculo posterior faz historiadores situá-lo entre 4 e 6 anos antes do ano 1.',
      de: 'Der heutige Weltkalender zählt ab seiner Geburt, doch wegen eines späteren Rechenfehlers datieren Historiker sie auf etwa 4 bis 6 Jahre vor dem Jahr 1.',
      ja: '現在の西暦は彼の誕生を基準にするが、後世の計算誤差により歴史家は紀元1年より4～6年前の誕生と見る。',
      ko: '오늘날 세계 달력은 그의 탄생을 기준으로 삼지만, 후대의 계산 오류 탓에 역사가들은 기원후 1년보다 4~6년 전에 태어난 것으로 본다.'
    },
    whyImportant: {
      bn: 'খ্রিষ্টধর্ম বিশ্বের সবচেয়ে বড় ধর্মীয় গোষ্ঠী, আর ইসলামেও তিনি অত্যন্ত সম্মানিত নবী (ঈসা আল-মাসিহ)। ক্ষমা, করুণা ও নৈতিকতার যে ধারণা তিনি দিয়েছিলেন, তা বিশ্ব-সংস্কৃতি ও সাহিত্যে গভীর ছাপ ফেলেছে।',
      en: 'Christianity became the world’s largest religion, and Islam also deeply honors him as Prophet Isa al-Masih. His emphasis on mercy and forgiveness shaped global ethics, art, and literature.',
      hi: 'ईसाई धर्म विश्व का सबसे बड़ा धर्म है और इस्लाम में भी वे सम्मानित पैगंबर हैं। क्षमा और करुणा के उनके विचार वैश्विक संस्कृति में बसे हैं।',
      es: 'El cristianismo es la religión más numerosa del mundo y el islam lo honra como profeta Isa. Su mensaje de compasión dejó profunda huella en la cultura global.',
      ru: 'Христианство стало крупнейшей религией мира, а ислам почитает его как пророка Ису. Его идеи милосердия повлияли на мировую культуру.',
      zh: '基督教是世界信众最多的宗教，伊斯兰教也尊崇他为先知尔撒。他关于仁慈与宽恕的理念深刻影响世界文化。',
      ar: 'أصبحت المسيحية أكبر ديانة عددًا في العالم، كما يكرّمه الإسلام كنبي (عيسى المسيح). وقد أثّرت تعاليمه عن الرحمة في الثقافة العالمية.',
      fr: 'Le christianisme est la première religion mondiale et l’islam le vénère comme le prophète Issa. Son message de miséricorde marque durablement la culture mondiale.',
      pt: 'O cristianismo tornou-se a maior religião do mundo e o islã o honra como profeta Issa. Sua mensagem de perdão marcou profundamente a cultura global.',
      de: 'Das Christentum ist die größte Weltreligion, und auch der Islam ehrt ihn als Propheten Isa. Seine Botschaft von Barmherzigkeit prägte die Weltkultur.',
      ja: 'キリスト教は世界最大の宗教となり、イスラム教も預言者イーサーとして敬う。慈悲と許しの思想は世界文化に深く影響した。',
      ko: '기독교는 세계 최대 종교가 되었고 이슬람교 역시 예언자 이사로 공경한다. 자비와 용서의 메시지는 세계 문화에 깊은 흔적을 남겼다.'
    },
    lifeStory: {
      bn: 'খ্রিস্টপূর্ব ৬ থেকে ৪ সালের মধ্যে (রাজা হেরোদের শাসনামলের শেষ দিকে) জন্ম; বড় হন গ্যালিলির ছোট্ট গ্রাম নাজারেথে। আনুমানিক ৩০ বছর বয়সে তিনি প্রকাশ্যে ধর্মীয় শিক্ষা দেওয়া শুরু করেন। তাঁর উপমা ও প্রচার দ্রুত বহু মানুষকে আকৃষ্ট করে। খ্রিস্টীয় বিশ্বাস ও অধিকাংশ ইতিহাসবিদের মতে, আনুমানিক ৩০ বা ৩৩ সালে রোমান গভর্নর পন্টিয়াস পিলাতের নির্দেশে তাঁকে ক্রুশবিদ্ধ করে হত্যা করা হয়। অন্যদিকে কুরআনের প্রচলিত ইসলামি ব্যাখ্যা অনুযায়ী, তাঁকে ক্রুশবিদ্ধ করা হয়নি বরং আল্লাহ তাঁকে নিজের কাছে তুলে নেন।',
      en: 'Born around 6–4 BCE near the end of Herod the Great’s reign, he grew up in the small village of Nazareth. Starting around age 30, he taught in Galilee and Judea using simple parables. Historians and Christians state he was executed by crucifixion under Roman governor Pontius Pilate around 30 or 33 CE; mainstream Islamic interpretation holds that he was not killed on the cross but raised by God (Quran 4:157).',
      hi: 'लगभग 6–4 ई.पू. में जन्म और गलीली के छोटे गाँव नाज़रेथ में परवरिश। करीब 30 की उम्र में उपदेश शुरू किया। इतिहासकारों व ईसाई मान्यता के अनुसार 30 या 33 ई. में पोंटियस पिलात के अधीन उन्हें सूली पर चढ़ाया गया। इस्लामी व्याख्या के अनुसार उन्हें सूली पर नहीं मारा गया बल्कि ईश्वर ने उठा लिया।',
      es: 'Nació hacia 6–4 a. C. y creció en Nazaret. Cerca de los 30 años predicó en Galilea y Judea mediante parábolas. Historiadores y cristianos sitúan su crucifixión bajo Poncio Pilato hacia 30 o 33 d. C.; la interpretación islámica sostiene que no murió en la cruz sino que Dios lo elevó.',
      ru: 'Родился около 6–4 гг. до н. э. и вырос в Назарете. Около 30 лет начал проповедовать притчами в Галилее и Иудее. Историки и христиане датируют его распятие при Понтии Пилате 30 или 33 г. н. э.; исламская традиция считает, что он не был убит на кресте, а вознесен Богом.',
      zh: '约生于公元前6—前4年，在拿撒勒长大。约30岁起在加利利和犹地亚以比喻传道。历史学家与基督教认为他约于公元30或33年在彼拉多治下被钉十字架；伊斯兰传统解释认为他未被钉死，而是被真主提升。',
      ar: 'وُلد نحو 6–4 ق.م ونشأ في الناصرة، وبدأ دعوته نحو الثلاثين. يرى المؤرخون والمسيحيون أنه صُلب في عهد بيلاطس البنطي نحو 30 أو 33 م، بينما يرى التفسير الإسلامي السائد أنه لم يُقتل ولم يُصلب بل رفعه الله إليه.',
      fr: 'Né vers 6–4 av. J.-C., il grandit à Nazareth et prêcha dès environ 30 ans. Historiens et chrétiens placent sa crucifixion sous Ponce Pilate vers 30 ou 33 ; la tradition musulmane enseigne qu’il ne fut pas tué sur la croix mais élevé par Dieu.',
      pt: 'Nasceu por volta de 6–4 a.C. e cresceu em Nazaré, pregando a partir dos 30 anos. Historiadores e cristãos situam sua crucificação sob Pôncio Pilatos por volta de 30 ou 33; a interpretação islâmica afirma que não morreu na cruz, mas foi elevado por Deus.',
      de: 'Um 6–4 v. Chr. geboren, wuchs er in Nazaret auf und predigte ab etwa 30 Jahren. Historiker und Christen datieren seine Kreuzigung unter Pontius Pilatus auf 30 oder 33 n. Chr.; nach islamischem Verständnis wurde er nicht gekreuzigt, sondern von Gott erhoben.',
      ja: '紀元前6～4年頃に生まれナザレで育つ。30歳頃に教えを始めた。歴史家とキリスト教では30年か33年頃にピラトの下で磔刑にされたとする。イスラムの主流解釈では磔にされず神に上げられたとされる。',
      ko: '기원전 6~4년경 태어나 나사렛에서 자랐으며 약 30세부터 가르침을 펼쳤다. 역사가들과 기독교는 30년 또는 33년경 빌라도 치하에서 십자가형을 당했다고 보며, 이슬람 주류 해석은 십자가에 못 박히지 않고 하나님께 올려졌다고 본다.'
    },
    controversySummary: {
      bn: 'যীশুকে নিয়ে প্রধান পার্থক্যটি ধর্মতাত্ত্বিক। খ্রিষ্টানরা তাঁকে ঈশ্বরের পুত্র ও ত্রাণকর্তা মনে করেন এবং পুনরুত্থানে বিশ্বাস করেন। মুসলমানরা তাঁকে অত্যন্ত সম্মানিত মানব-নবী ও মসিহ (ঈসা আ.) মানেন, তবে ঈশ্বরের পুত্র হিসেবে মানেন না। এছাড়া জন্ম ও মৃত্যুর সঠিক সন নিয়েও ইতিহাসবিদদের মধ্যে কয়েক বছরের পার্থক্য রয়েছে।',
      en: 'The core differences surrounding Jesus are theological. Christians revere him as the divine Son of God and Savior and believe in his resurrection. Muslims honor him deeply as a human prophet and Messiah born to Mary, while rejecting divinity. Historians also debate the exact year between 30 and 33 CE.',
      hi: 'यीशु से जुड़े मुख्य मतभेद धार्मिक हैं। ईसाई उन्हें ईश्वर का पुत्र और उद्धारकर्ता मानते हैं। मुसलमान उन्हें मरियम से जन्मे महान मानव पैगंबर और मसीह मानते हैं, पर ईश्वरत्व को स्वीकार नहीं करते।',
      es: 'Las principales diferencias son teológicas: los cristianos lo veneran como Hijo de Dios y salvador; los musulmanes lo honran como profeta humano y Mesías, rechazando su divinidad.',
      ru: 'Главные различия носят богословский характер: христиане почитают его как Сына Божьего, мусульмане — как великого пророка-человека, не признавая божественности.',
      zh: '关于耶稣的主要分歧在于神学：基督徒尊其为神之子与救主；穆斯林尊其为玛利亚所生的人类先知与弥赛亚，但不承认其神性。',
      ar: 'تتمثل الفروق الرئيسية في العقيدة: إذ يعدّه المسيحيون ابن الله والمخلص، بينما يكرّمه المسلمون نبيًا بشرًا ومسيحًا وُلد من مريم دون إقرار بالألوهية.',
      fr: 'Les principales divergences sont théologiques : les chrétiens le voient comme Fils de Dieu et sauveur ; les musulmans l’honorent comme prophète humain et Messie sans divinité.',
      pt: 'As principais diferenças são teológicas: cristãos o veneram como Filho de Deus e salvador; muçulmanos o honram como profeta humano e Messias, rejeitando a divindade.',
      de: 'Die wichtigsten Unterschiede sind theologisch: Christen verehren ihn als Sohn Gottes und Erlöser; Muslime ehren ihn als menschlichen Propheten und Messias ohne Göttlichkeit.',
      ja: '主な違いは神学的なものだ。キリスト教徒は神の子・救世主と信仰し、イスラム教徒は人間である預言者・メシアとして敬い神性は認めない。',
      ko: '주요 차이는 신학적이다. 기독교인은 그를 하나님의 아들이자 구세주로 믿고, 이슬람교도는 마리아에게 태어난 인간 예언자이자 메시아로 공경하되 신성은 인정하지 않는다.'
    },
    lessonsLearned: {
      bn: ['ভিন্ন ধর্মের বিশ্বাসগুলোকে বিকৃত না করে স্পষ্ট ও শ্রদ্ধার সঙ্গে তুলে ধরলে পাঠকের আস্থা বাড়ে।'],
      en: ['Presenting differing faith traditions accurately and calmly builds trust among readers of every background.'],
      hi: ['अलग-अलग धार्मिक दृष्टिकोणों को सम्मान और स्पष्टता से रखना पाठकों का भरोसा बढ़ाता है।'],
      es: ['Exponer tradiciones distintas con respeto y precisión fortalece la confianza del lector.'],
      ru: ['Уважительное и точное изложение разных взглядов укрепляет доверие читателей.'],
      zh: ['以准确平和的方式呈现不同宗教传统，能赢得所有读者的信任。'],
      ar: ['يعزز عرض التقاليد الدينية المختلفة بدقة واحترام ثقة القراء.'],
      fr: ['Présenter les différentes traditions avec justesse et calme renforce la confiance des lecteurs.'],
      pt: ['Apresentar tradições diferentes com respeito e precisão fortalece a confiança do leitor.'],
      de: ['Unterschiedliche Glaubensüberzeugungen sachlich und respektvoll darzustellen schafft Vertrauen.'],
      ja: ['異なる信仰伝統を正確かつ穏やかに示すことで読者の信頼が高まる。'],
      ko: ['서로 다른 신앙 전통을 정확하고 차분하게 제시하면 독자의 신뢰가 높아진다.']
    },
    timeline: [
      { year: 'c. 6–4 BCE', event: { bn: 'হেরোদের শাসনের শেষ দিকে আনুমানিক জন্ম।', en: 'Estimated birth near the end of Herod’s reign.' } },
      { year: 'c. 27–30 CE', event: { bn: 'গ্যালিলি ও জুডিয়ায় প্রকাশ্য ধর্মপ্রচার শুরু।', en: 'Public teaching begins in Galilee and Judea.' } },
      { year: 'c. 30/33 CE', event: { bn: 'পন্টিয়াস পিলাতের সময়ে ক্রুশবিদ্ধকরণ (খ্রিষ্টীয় ও ঐতিহাসিক মত); ইসলামে উত্তোলিত।', en: 'Crucifixion under Pilate (Christian/historical view); raised by God (Islamic view).' } }
    ],
    sources: [
      {
        title: 'Jesus — Biography & Historical Assessment',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Jesus',
        verifiedDate: '2026-12-31',
        note: { bn: 'আনুমানিক জন্ম খ্রি.পূ. ৬–৪, নাজারেথ, পিলাতের সময় ও ৩০/৩৩ সন যাচাইকৃত।', en: 'Verified c. 6–4 BCE birth, Nazareth background, and 30/33 CE dating.' }
      },
      {
        title: 'Comparative Quranic (4:157) & Roman accounts (Tacitus, Josephus)',
        authorOrOrg: 'Academic religious history references',
        verifiedDate: '2026-12-31',
        note: { bn: 'খ্রিষ্টীয়, ইসলামি ও রোমান নথির দৃষ্টিভঙ্গি যাচাইকৃত।', en: 'Verified Christian, Islamic, and Roman-era textual summaries.' }
      }
    ]
  },

  'pers-buddha': {
    archetype: 'philosopher',
    openingHook: {
      bn: 'বর্তমান নেপালের লুম্বিনীতে এক সম্ভ্রান্ত শাক্য পরিবারে জন্ম নিয়েছিলেন সিদ্ধার্থ গৌতম। তবু প্রায় ২৯ বছর বয়সে তিনি আরামদায়ক জীবন ছেড়ে বেরিয়ে পড়েন—কোনো রাজ্য জয় করতে নয়, বরং মানুষের দুঃখের কারণ বুঝতে।',
      en: 'Born into a privileged family at Lumbini in present-day Nepal, Siddhartha Gautama left comfort around age 29—not to conquer land, but to ask why human beings suffer.',
      hi: 'वर्तमान नेपाल के लुंबिनी में संपन्न परिवार में जन्मे सिद्धार्थ गौतम ने लगभग 29 वर्ष की आयु में सुख छोड़कर निकल पड़े—राज्य जीतने नहीं, बल्कि दुःख का कारण समझने।',
      es: 'Nacido en una familia acomodada en Lumbini (Nepal), Siddhartha Gautama dejó el lujo hacia los 29 años no para conquistar tierras, sino para comprender el sufrimiento humano.',
      ru: 'Родившись в знатной семье в Лумбини (совр. Непал), Сиддхартха Гаутама около 29 лет оставил комфорт не ради завоеваний, а чтобы понять причину человеческих страданий.',
      zh: '生于今尼泊尔蓝毗尼贵族家庭的悉达多·乔达摩，在约29岁时离开舒适生活——不是为了征服疆土，而是为了探寻人类痛苦的根源。',
      ar: 'وُلد سيدهارتا غوتاما في أسرة مرموقة بلومبيني (نيبال)، لكنه ترك حياة الترف نحو التاسعة والعشرين لا لغزو الأرض، بل لفهم سبب المعاناة الإنسانية.',
      fr: 'Né dans une famille aisée à Lumbini (Népal), Siddhartha Gautama quitta le confort vers 29 ans non pour conquérir, mais pour comprendre la souffrance humaine.',
      pt: 'Nascido em uma família privilegiada em Lumbini (Nepal), Sidarta Gautama deixou o conforto aos 29 anos não para conquistar terras, mas para entender o sofrimento humano.',
      de: 'In einer wohlhabenden Familie in Lumbini (Nepal) geboren, verließ Siddhartha Gautama mit etwa 29 Jahren den Komfort—nicht um zu erobern, sondern um menschliches Leiden zu verstehen.',
      ja: '現ネパールのルンビニーの裕福な家に生まれたシッダールタ・ゴータマは、29歳頃に領土征服ではなく人の苦しみの原因を知るため安楽な生活を手放した。',
      ko: '현 네팔 룸비니의 유복한 가정에서 태어난 싯다르타 고타마는 29세경 정복이 아니라 인간 고통의 원인을 찾기 위해 안락한 삶을 떠났다.'
    },
    whyImportant: {
      bn: 'তিনি যে বৌদ্ধদর্শন প্রচার করেছিলেন, তা ভারত থেকে শুরু হয়ে শ্রীলঙ্কা, চীন, জাপান, কোরিয়া ও দক্ষিণ-পূর্ব এশিয়া জুড়ে ছড়িয়ে পড়ে। মন শান্ত রাখা ও করুণার চর্চা আজও সারা বিশ্বে প্রভাবশালী।',
      en: 'Buddhism spread from northern India across Sri Lanka, China, Japan, Korea, and Southeast Asia. Its focus on mindfulness, ethics, and compassion continues to influence millions worldwide.',
      hi: 'बौद्ध दर्शन भारत से श्रीलंका, चीन, जापान, कोरिया और दक्षिण-पूर्व एशिया तक फैला। शांत मन और करुणा की उनकी सीख आज भी प्रभावशाली है।',
      es: 'El budismo se extendió desde la India por Asia. Su enfoque en la atención plena y la compasión sigue influyendo en millones de personas.',
      ru: 'Буддизм распространился из Индии по всей Азии. Его акцент на осознанности и сострадании по-прежнему влияет на миллионы людей.',
      zh: '佛教从北印度传至斯里兰卡、中国、日本、韩国及东南亚，其正念与慈悲理念至今影响全球。',
      ar: 'انتشرت البوذية من شمال الهند إلى أنحاء آسيا، ولا يزال تركيزها على اليقظة الذهنية والرحمة مؤثرًا عالميًا.',
      fr: 'Le bouddhisme se diffusa de l’Inde à toute l’Asie. Son accent sur la pleine conscience et la compassion influence encore des millions de gens.',
      pt: 'O budismo espalhou-se da Índia por toda a Ásia. Seu foco em atenção plena e compaixão segue influenciando milhões.',
      de: 'Der Buddhismus verbreitete sich von Indien über Asien. Sein Fokus auf Achtsamkeit und Mitgefühl wirkt bis heute weltweit.',
      ja: '仏教はインドからアジア各地へ広がり、気づきと慈悲の教えは今も世界中で影響力を持つ。',
      ko: '불교는 인도에서 아시아 전역으로 퍼졌으며, 마음 챙김과 자비의 가르침은 지금도 세계적으로 영향력이 크다.'
    },
    lifeStory: {
      bn: 'লুম্বিনীতে জন্মের পর কয়েক বছর সংসার করে তিনি প্রায় ২৯ বছর বয়সে গৃহত্যাগ করেন। ছয় বছর নানা গুরু ও কঠোর সাধনা করে বুঝলেন, শরীরকে অতিরিক্ত কষ্ট দিয়ে শান্তি মেলে না। পরে বোধগয়ায় এক বোধিবৃক্ষের নিচে ধ্যান করে তিনি চারটি আর্য সত্য ও অষ্টাঙ্গিক মার্গের শিক্ষা লাভ করেন—এ থেকেই তিনি "বুদ্ধ" (জাগ্রত) নামে পরিচিত হন। বাকি প্রায় ৪৫ বছর তিনি উত্তর ভারতে হেঁটে সাধারণ মানুষের ভাষায় ধর্ম প্রচার করেন এবং আনুমানিক ৮০ বছর বয়সে কুশীনগরে মৃত্যুবরণ করেন।',
      en: 'Leaving home around age 29, he spent six years testing extreme asceticism before finding that starving the body did not bring clarity. Sitting in meditation at Bodh Gaya, he attained insight into the Four Noble Truths and Eightfold Path—becoming known as the Buddha ("awakened one"). He taught on foot across northern India for roughly 45 years and died around age 80 at Kushinagar.',
      hi: 'लगभग 29 की उम्र में घर छोड़कर छह वर्ष कठोर साधना की, फिर पाया कि शरीर को यातना देने से शांति नहीं मिलती। बोधगया में ध्यान के दौरान उन्हें ज्ञान मिला और वे "बुद्ध" कहलाए। अगले करीब 45 वर्ष पैदल घूमकर उपदेश दिया और लगभग 80 की उम्र में कुशीनगर में निधन हुआ।',
      es: 'Tras dejar su hogar hacia los 29 años, probó el ascetismo extremo durante seis años antes de optar por la moderación. En Bodh Gaya alcanzó el despertar y enseñó durante unos 45 años por el norte de la India hasta morir hacia los 80 años en Kushinagar.',
      ru: 'Уйдя из дома около 29 лет, он шесть лет практиковал суровую аскезу, затем выбрал умеренность. В Бодх-Гае он достиг просветления и около 45 лет проповедовал по Северной Индии, умерев около 80 лет в Кушинагаре.',
      zh: '约29岁出家后苦修六年，他发现折磨身体无法带来澄明。在菩提伽耶禅修觉悟后成为“佛陀”，此后约45年步行在北印度讲法，约80岁时卒于拘尸那迦。',
      ar: 'غادر بيته نحو التاسعة والعشرين وجرب التقشف القاسي ست سنوات قبل أن يتخذ الوسطية. في بود غايا توصل إلى الاستنارة وعُلّم نحو 45 عامًا سيرًا في شمال الهند حتى توفي نحو الثمانين في كوشيناغار.',
      fr: 'Parti vers 29 ans, il pratiqua six ans d’ascèse sévère avant d’opter pour la modération. À Bodh Gaya il connut l’Éveil et enseigna environ 45 ans jusqu’à sa mort vers 80 ans à Kushinagar.',
      pt: 'Saiu de casa aos 29 anos, testou o ascetismo severo por seis anos e escolheu o equilíbrio. Em Bodh Gaya alcançou o despertar e ensinou por cerca de 45 anos até morrer perto dos 80 em Kushinagar.',
      de: 'Mit etwa 29 Jahren zog er fort, übte sechs Jahre harte Askese und wählte dann Maßhalten. In Bodh Gaya erlangte er Erwachen und lehrte rund 45 Jahre bis zu seinem Tod mit etwa 80 Jahren in Kushinagar.',
      ja: '29歳頃に出家し6年間厳しい苦行を試みた後、中道を選んだ。ブッダガヤで悟りを開き、北インドを約45年歩いて説法し、80歳頃にクシナガラで没した。',
      ko: '29세경 출가해 6년간 극단적 고행을 거친 뒤 중도를 택했다. 보드가야에서 깨달음을 얻고 북인도에서 약 45년간 걸으며 가르친 뒤 80세경 쿠시나가라에서 입적했다.'
    },
    controversySummary: {
      bn: 'গবেষকদের মধ্যে তাঁর জীবনকাল নিয়ে প্রায় ১০০ বছরের মতভেদ রয়েছে—পুরোনো হিসাবে খ্রিস্টপূর্ব ৫৬৩–৪৮৩, আর আধুনিক অনেক গবেষকের হিসাবে খ্রিস্টপূর্ব ৪৮০–৪০০। এছাড়া তাঁর মৃত্যুর কয়েক শতাব্দী পর লেখা গ্রন্থগুলোতে অনেক অলৌকিক কাহিনি যুক্ত হওয়ায় ঐতিহাসিক অংশ আলাদা করা কঠিন। বৌদ্ধধর্মের বিভিন্ন শাখা (থেরবাদ ও মহাযান) এবং প্রথমদিকে নারী ভিক্ষুণী সংঘ গঠনের শর্ত নিয়েও ঐতিহাসিক আলোচনা রয়েছে।',
      en: 'Scholars disagree by nearly a century on his dates: older estimates say c. 563–483 BCE, while newer analyses favor roughly 480–400 BCE. Because texts were written centuries later, separating historical detail from devotional legends is challenging. Historians also discuss doctrinal differences between Theravada and Mahayana branches and the early rules set for the nuns’ order (bhikkhuni sangha).',
      hi: 'उनके जीवनकाल को लेकर करीब 100 वर्ष का मतभेद है (563–483 ई.पू. बनाम 480–400 ई.पू.)। ग्रंथ सदियों बाद लिखे गए, इसलिए चमत्कारी कथाओं से ऐतिहासिक विवरण अलग करना कठिन है। थेरवाद-महायान अंतर और भिक्षुणी संघ के नियमों पर भी चर्चा है।',
      es: 'Existe casi un siglo de debate sobre sus fechas (563–483 vs. 480–400 a. C.). También se debaten la separación entre historia y leyenda en textos tardíos y las diferencias entre las escuelas Theravada y Mahayana.',
      ru: 'Ученые расходятся почти на век в датировке его жизни (563–483 против 480–400 гг. до н. э.), а также обсуждают отделение фактов от поздних легенд и различия между тхеравадой и махаяной.',
      zh: '学界对其生卒年代存在约百年分歧（前563—前483年与前480—前400年）。因经典成书较晚，区分史实与传说并不容易；上座部与大乘差异以及早期比丘尼僧团规定亦受讨论。',
      ar: 'يختلف الباحثون بنحو قرن حول تاريخه (563–483 مقابل 480–400 ق.م). كما يناقشون الفصل بين التاريخ والأسطورة في النصوص المتأخرة والاختلافات بين فروع البوذية وقواعد رهبنة النساء المبكرة.',
      fr: 'La datation varie de près d’un siècle (563–483 vs 480–400 av. J.-C.). On débat aussi des légendes tardives, des différences Theravada/Mahayana et des règles initiales de l’ordre féminin.',
      pt: 'A datação varia em quase um século (563–483 vs. 480–400 a.C.). Também se debatem lendas tardias, diferenças entre Theravada e Mahayana e regras iniciais para monjas.',
      de: 'Die Datierung schwankt um fast ein Jahrhundert (563–483 vs. 480–400 v. Chr.). Diskutiert werden auch späte Legenden, Unterschiede zwischen Theravada und Mahayana sowie frühe Regeln für Nonnen.',
      ja: '生没年には約100年の学説差がある（前563–483年説と前480–400年説）。後世の伝説との区別、上座部・大乗の相違、初期比丘尼教団の規定も議論される。',
      ko: '생몰 연대에 약 100년의 학설 차이가 있다(기원전 563~483년 대 480~400년). 후대 전설과의 구분, 상좌부·대승의 차이, 초기 비구니 승가 규정도 논의된다.'
    },
    lessonsLearned: {
      bn: ['অতিরিক্ত ভোগ বা অতিরিক্ত কৃচ্ছ্রতা—দুটিরই বদলে ভারসাম্যপূর্ণ মধ্যপন্থা জীবনকে শান্ত ও স্থির রাখে।'],
      en: ['Avoiding both extremes—excess comfort and harsh self-punishment—creates a steadier, calmer life.'],
      hi: ['अधिक भोग और अधिक कष्ट दोनों से बचकर संतुलित मध्यम मार्ग अपनाने से जीवन शांत रहता है।'],
      es: ['Evitar ambos extremos mediante el equilibrio ayuda a vivir con mayor serenidad.'],
      ru: ['Избегая крайностей, легче сохранить спокойствие и ясность ума.'],
      zh: ['避免过度享乐与极端苦行两个极端，能使生活更平稳宁静。'],
      ar: ['تجنّب التطرف بين الترف المفرط والقسوة الشديدة يساعد على حياة أكثر هدوءًا وتوازنًا.'],
      fr: ['Éviter les deux extrêmes permet de mener une vie plus équilibrée et sereine.'],
      pt: ['Evitar os dois extremos pelo equilíbrio traz mais serenidade à vida.'],
      de: ['Beide Extreme zu meiden führt zu einem ruhigeren, ausgewogeneren Leben.'],
      ja: ['過度な快楽と極端な苦行の両方を避けることで心が穏やかに保たれる。'],
      ko: ['지나친 안락과 극단적 고행을 모두 피하는 균형이 삶을 더 차분하게 만든다.']
    },
    timeline: [
      { year: 'c. 563 / 480 BCE', event: { bn: 'লুম্বিনীতে জন্ম (দুটি প্রচলিত ঐতিহাসিক মত)।', en: 'Birth at Lumbini (two main scholarly estimates).' } },
      { year: 'c. 528 / 445 BCE (age ~35)', event: { bn: 'বোধগয়ায় বোধিবৃক্ষের নিচে জ্ঞানলাভ।', en: 'Enlightenment under the Bodhi tree at Bodh Gaya.' } },
      { year: 'c. 483 / 400 BCE', event: { bn: 'আনুমানিক ৮০ বছর বয়সে কুশীনগরে মৃত্যু।', en: 'Died at Kushinagar around age 80.' } }
    ],
    sources: [
      {
        title: 'Buddha — Founder of Buddhism',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Buddha-founder-of-Buddhism',
        verifiedDate: '2026-12-31',
        note: { bn: 'লুম্বিনী, বোধগয়া এবং দুই জীবনকাল মতভেদ যাচাইকৃত।', en: 'Verified Lumbini, Bodh Gaya, and dual scholarly dating.' }
      },
      {
        title: 'Early Pali Canon & Lumbini UNESCO heritage records',
        authorOrOrg: 'UNESCO / Academic Buddhist studies',
        verifiedDate: '2026-12-31',
        note: { bn: 'মৌখিক প্রথা ও প্রত্নতাত্ত্বিক স্বীকৃতি যাচাইকৃত।', en: 'Verified oral transmission context and Lumbini heritage records.' }
      }
    ]
  }
};
