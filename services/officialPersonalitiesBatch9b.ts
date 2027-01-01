/**
 * Official Personalities — Batch 9B (5 Major Historical Rulers)
 * - Charlemagne (শার্লামেন)
 * - Saladin (সালাহউদ্দিন আইয়ুবি)
 * - Akbar (সম্রাট আকবর)
 * - Suleiman the Magnificent (প্রথম সুলেমান)
 * - Napoleon Bonaparte (নেপোলিয়ন বোনাপার্ট)
 *
 * Follows PERSONALITY_STYLE_GUIDE.md:
 * - Full 12-language parity across card and deep profile layers (including timeline)
 * - Simple, short sentences, neutral tone, zero hype words
 * - Balanced achievements and honest criticisms / historical debates
 * - At least 3 timeline milestones and 2 clickable verified https:// source URLs each
 */

import type { MultilingualPersonality } from './multilingualOfficialData';
import type { PersonalityDeepProfile } from '../types';

export const BATCH_9B_IDS = [
  'pers-charlemagne',
  'pers-saladin',
  'pers-akbar',
  'pers-suleiman',
  'pers-napoleon'
] as const;

const VDATE = '2026-12-31';

export const BATCH_9B_MULTILINGUAL_PERSONALITIES: Record<string, MultilingualPersonality> = {
  'pers-charlemagne': {
    id: 'pers-charlemagne',
    title: {
      bn: 'শার্লামেন',
      en: 'Charlemagne',
      hi: 'शारलेमेन',
      es: 'Carlomagno',
      ru: 'Карл Великий',
      zh: '查理曼',
      ar: 'شارلمان',
      fr: 'Charlemagne',
      pt: 'Carlos Magno',
      de: 'Karl der Große',
      ja: 'カール大帝',
      ko: '샤를마뉴'
    },
    subtitle: {
      bn: 'পশ্চিম ইউরোপের ফ্রাঙ্কিশ সম্রাট ও মধ্যযুগীয় শিক্ষা-পুনর্জাগরণের পৃষ্ঠপোষক',
      en: 'Frankish emperor who unified much of Western Europe and promoted literacy',
      hi: 'पश्चिमी यूरोप को एकजुट करने वाले सम्राट और शिक्षा के संरक्षक',
      es: 'Emperador franco que unificó gran parte de Europa Occidental e impulsó la educación',
      ru: 'Франкский император, объединивший Западную Европу и поддержавший школы',
      zh: '统一西欧大部分地区并推动文化教育复兴的法兰克皇帝',
      ar: 'إمبراطور الفرنجة الذي وحّد معظم غرب أوروبا ودعم التعليم والكتابة',
      fr: 'Empereur franc qui unit une grande partie de l’Europe occidentale et encouragea l’étude',
      pt: 'Imperador franco que unificou boa parte da Europa Ocidental e incentivou escolas',
      de: 'Fränkischer Kaiser, der große Teile Westeuropas einte und Bildung förderte',
      ja: '西ヨーロッパの多くを統一し、学芸復興を促したフランク王・皇帝',
      ko: '서유럽 대부분을 통합하고 학문과 교육을 장려한 프랑크 황제'
    },
    biodata: {
      lifespan: {
        bn: 'আনু. ৭৪৭/৭৪৮ – ৮১৪ খ্রিস্টাব্দ',
        en: 'c. 747/748 – 814 CE',
        hi: 'लगभग 747/748 – 814 ई.',
        es: 'c. 747/748 – 814 d. C.',
        ru: 'ок. 747/748 – 814 н. э.',
        zh: '约747/748年 – 814年',
        ar: 'نحو 747/748 – 814 م',
        fr: 'v. 747/748 – 814 apr. J.-C.',
        pt: 'c. 747/748 – 814 d.C.',
        de: 'ca. 747/748 – 814 n. Chr.',
        ja: '747/748年頃 – 814年',
        ko: '747/748년경 – 814년'
      },
      profession: {
        bn: 'সম্রাট ও সামরিক নেতা',
        en: 'Emperor and Military Leader',
        hi: 'सम्राट और सैन्य नेता',
        es: 'Emperador y líder militar',
        ru: 'Император и полководец',
        zh: '皇帝与军事统帅',
        ar: 'إمبراطور وقائد عسكري',
        fr: 'Empereur et chef militaire',
        pt: 'Imperador e líder militar',
        de: 'Kaiser und Feldherr',
        ja: '皇帝・軍事指導者',
        ko: '황제이자 군사 지도자'
      },
      nationality: {
        bn: 'ফ্রাঙ্কিশ সাম্রাজ্য (বর্তমান ফ্রান্স/জার্মানি অঞ্চল)',
        en: 'Frankish Empire (modern France / Germany region)',
        hi: 'फ्रैंकिश साम्राज्य (आधुनिक फ्रांस/जर्मनी क्षेत्र)',
        es: 'Imperio franco (actual Francia / Alemania)',
        ru: 'Франкская империя (территория Франции и Германии)',
        zh: '法兰克帝国（今法德一带）',
        ar: 'إمبراطورية الفرنجة (فرنسا وألمانيا حاليًا)',
        fr: 'Empire franc (France / Allemagne actuelles)',
        pt: 'Império Franco (região de França / Alemanha)',
        de: 'Frankenreich (heutiges Frankreich / Deutschland)',
        ja: 'フランク王国（現フランス・ドイツ一帯）',
        ko: '프랑크 제국(현 프랑스·독일 일대)'
      },
      keyContribution: {
        bn: 'পশ্চিম ও মধ্য ইউরোপের বড় অংশ এক শাসনে আনা, ক্যারোলিঞ্জিয়ান শিক্ষা বিস্তার ও স্পষ্ট হাতের লেখার লিপি (ক্যারোলিঞ্জিয়ান মিনাস্কুল) চালু করা।',
        en: 'United much of Western Europe, supported monastery schools, and standardized readable Latin script.',
        hi: 'पश्चिमी यूरोप का एकीकरण, मठ विद्यालयों को बढ़ावा और स्पष्ट लैटिन लिपि का प्रसार।',
        es: 'Unificó buena parte de Europa Occidental, impulsó escuelas y estandarizó la escritura latina.',
        ru: 'Объединил Западную Европу, развивал школы и утвердил удобочитаемое письмо.',
        zh: '统一西欧大片领土，兴办修道院学校并推广清晰易读的拉丁书写体。',
        ar: 'وحّد معظم غرب أوروبا، ودعم مدارس الأديرة، ووحد خط الكتابة اللاتيني الواضح.',
        fr: 'Unifia l’Europe occidentale, soutint les écoles et diffusa la minuscule caroline.',
        pt: 'Uniu boa parte da Europa Ocidental, apoiou escolas e padronizou a escrita latina.',
        de: 'Einte Westeuropa weitgehend, förderte Klosterschulen und vereinheitlichte die Schrift.',
        ja: '西欧を広く統一し、修道院学校と読みやすいラテン文字書体を広めた。',
        ko: '서유럽 대부분을 통합하고 수도원 학교와 읽기 쉬운 라틴 서체를 보급했다.'
      }
    },
    personalityTraits: {
      bn: 'কর্মঠ, শেখার প্রতি আগ্রহী, ধর্মনিষ্ঠ কিন্তু যুদ্ধক্ষেত্রে কঠোর।',
      en: 'Energetic, curious about learning, devout, yet ruthless in military campaigns.',
      hi: 'ऊर्जावान, सीखने के इच्छुक, धार्मिक पर युद्ध अभियानों में कठोर।',
      es: 'Enérgico, curioso por el saber, devoto y duro en campaña.',
      ru: 'Энергичный, любознательный, набожный, но жёсткий в войнах.',
      zh: '精力充沛、好学重教、笃信宗教，但征伐手段严酷。',
      ar: 'نشيط ومحب للتعلم ومتدين، لكنه صارم وقاسٍ في حروبه.',
      fr: 'Énergique, avide d’apprendre, pieux mais implacable à la guerre.',
      pt: 'Energético, interessado em aprender, devoto e duro em campanhas.',
      de: 'Tatkräftig, wissbegierig, gläubig und im Krieg rücksichtslos.',
      ja: '精力的で学びに関心が深く敬虔だが、戦争では容赦がなかった。',
      ko: '활발하고 배움에 관심이 많았으나 전쟁에서는 매우 냉혹했다.'
    },
    mainWork: {
      bn: 'ক্যারোলিঞ্জিয়ান সাম্রাজ্য, শিক্ষা ও পান্ডুলিপি সংস্কার এবং ৮০০ সালে রোমে সম্রাট হিসেবে অভিষেক।',
      en: 'Carolingian Empire, educational and script reforms, and imperial coronation in Rome (800 CE).',
      hi: 'कैरोलिंगियन साम्राज्य, शिक्षा-लिपि सुधार और 800 ई. में रोम में राज्याभिषेक।',
      es: 'Imperio carolingio, reforma escolar y coronación imperial en Roma (800).',
      ru: 'Каролингская империя, школьные реформы и коронация в Риме (800 г.).',
      zh: '加洛林帝国、教育与书体改革及800年罗马加冕。',
      ar: 'الإمبراطورية الكارولنجية، إصلاح التعليم والكتابة، وتتويجه في روما عام 800 م.',
      fr: 'Empire carolingien, renaissance scolaire et couronnement impérial à Rome (800).',
      pt: 'Império Carolíngio, reforma escolar e coroação imperial em Roma (800).',
      de: 'Karolingerreich, Bildungsreform und Kaiserkrönung in Rom (800).',
      ja: 'カロリング朝帝国、教育・書体改革、800年のローマ戴冠。',
      ko: '카롤링거 제국, 교육·서체 개혁, 800년 로마 황제 대관.'
    },
    achievements: {
      bn: [
        'রোমান সাম্রাজ্যের পতনের পর প্রথমবারের মতো পশ্চিম ইউরোপের বড় অংশ একীভূত করেন।',
        'গির্জা ও মঠে স্কুল চালু করে প্রাচীন বই কপি ও সংরক্ষণ বাড়ান।',
        'ইউরোপে অভিন্ন রৌপ্যমুদ্রা ব্যবস্থা ও পরিদর্শক (মিসি ডোমিনিসি) পদ্ধতি চালু করেন।'
      ],
      en: [
        'Brought France, Germany, northern Italy, and nearby regions under one rule.',
        'Encouraged monastery schools and manuscript copying that preserved ancient texts.',
        'Standardized silver currency and sent royal inspectors to oversee local counts.'
      ],
      hi: [
        'फ्रांस, जर्मनी और उत्तरी इटली को एक शासन में लाए।',
        'मठ स्कूलों और पांडुलिपियों की नकल बढ़ाकर प्राचीन ग्रंथ बचाए।',
        'समान चाँदी की मुद्रा और शाही निरीक्षक प्रणाली शुरू की।'
      ],
      es: [
        'Reunió Francia, Alemania y el norte de Italia bajo un mismo gobierno.',
        'Impulsó escuelas y copias de manuscritos que preservaron textos antiguos.',
        'Estandarizó la moneda de plata y creó inspectores reales.'
      ],
      ru: [
        'Объединил Францию, Германию и Северную Италию.',
        'Поддерживал школы и переписывание рукописей, сохраняя античные тексты.',
        'Упорядочил серебряную монету и ввёл королевских ревизоров.'
      ],
      zh: [
        '将今法、德、意北等地纳入统一治理。',
        '推动修道院办学与手抄古籍，保存大量古典文献。',
        '统一银币并派皇家巡察使监督地方伯爵。'
      ],
      ar: [
        'جمع مناطق فرنسا وألمانيا وشمال إيطاليا تحت حكم واحد.',
        'دعم مدارس الأديرة ونسخ المخطوطات لحفظ النصوص القديمة.',
        'وحّد العملة الفضية وأرسل مفتشين ملكيين لمراقبة الولاة.'
      ],
      fr: [
        'Réunit la France, l’Allemagne et le nord de l’Italie.',
        'Développa les écoles et la copie de manuscrits anciens.',
        'Standardisa la monnaie d’argent et instaura des envoyés royaux.'
      ],
      pt: [
        'Reuniu França, Alemanha e norte da Itália sob um só governo.',
        'Apoiou escolas monásticas e cópias de manuscritos antigos.',
        'Padronizou a moeda de prata e criou inspetores reais.'
      ],
      de: [
        'Vereinte Gebiete des heutigen Frankreich, Deutschland und Norditalien.',
        'Förderte Klosterschulen und das Abschreiben antiker Schriften.',
        'Vereinheitlichte Silbermünzen und entsandte Königsboten.'
      ],
      ja: [
        '現在のフランス・ドイツ・北イタリアを統合した。',
        '修道院学校と写本制作を促し、古典文献を保存した。',
        '銀貨制度を整え、巡察使を派遣して地方を監督した。'
      ],
      ko: [
        '오늘날 프랑스·독일·북이탈리아를 하나로 묶었다.',
        '수도원 학교와 필사 작업을 지원해 고전 문헌을 보존했다.',
        '은화 제도를 정비하고 왕실 감찰관을 파견했다.'
      ]
    },
    challengesAndCriticisms: {
      bn: 'স্যাক্সনদের বিরুদ্ধে দীর্ঘ ও রক্তক্ষয়ী যুদ্ধে তিনি জোরপূর্বক ধর্মান্তর চাপিয়ে দেন এবং ৭৮২ সালে ভার্ডেনে বহু বন্দিকে হত্যা করার অভিযোগ ইতিহাসে গভীর সমালোচিত। এছাড়া তাঁর মৃত্যুর পরপরই সাম্রাজ্যটি উত্তরাধিকারীদের মধ্যে ভেঙে যায়।',
      en: 'During the brutal decades-long Saxon Wars, he forced conversions and ordered the massacre of thousands of prisoners at Verden in 782 CE. His empire also fragmented among his heirs within a generation of his death.',
      hi: 'सैक्सन युद्धों में उन्होंने जबरन धर्मांतरण कराया और 782 ई. में वर्डेन में हजारों कैदियों की हत्या की कड़ी आलोचना होती है। उनकी मृत्यु के जल्द बाद ही साम्राज्य बँट गया।',
      es: 'En las guerras sajonas impuso conversiones forzadas y ordenó la matanza de Verden (782). Además, su imperio se dividió pronto tras su muerte.',
      ru: 'В войнах с саксами он навязывал крещение силой и устроил казнь пленных при Вердене (782 г.). После его смерти империя быстро распалась.',
      zh: '在旷日持久的萨克森战争中，他强迫改信并于782年在费尔登屠杀大批俘虏。帝国在他死后不久便因继承分割而瓦解。',
      ar: 'في حروب الساكسون القاسية فرض اعتناق المسيحية بالقوة وأمر بمجزرة فيردن عام 782 م. كما تفتّتت إمبراطوريته بعد وفاته بجيل واحد.',
      fr: 'Lors des guerres de Saxe, il imposa des conversions forcées et ordonna le massacre de Verden (782). Son empire se morcela vite après sa mort.',
      pt: 'Nas guerras saxãs impôs conversões forçadas e ordenou o massacre de Verden (782). Seu império se dividiu logo após sua morte.',
      de: 'In den Sachsenkriegen erzwang er Taufen und ließ 782 bei Verden zahlreiche Gefangene töten. Sein Reich zerfiel kurz nach seinem Tod.',
      ja: 'ザクセン戦争では強制改宗を進め、782年にフェルデンで多数の捕虜を処刑した。帝国は死後まもなく分裂した。',
      ko: '작센 전쟁에서 강제 개종을 밀어붙였고 782년 페르덴에서 수많은 포로를 처형했다. 제국도 사후 곧 분할되었다.'
    },
    legacy: {
      bn: 'ফ্রান্স ও জার্মানি উভয়ের প্রাচীন ইতিহাসে এবং আজকের ছোট হাতের ল্যাটিন অক্ষরের বিকাশে তাঁর অবদান গুরুত্বপূর্ণ।',
      en: 'His reign shaped the foundations of later France and Germany and helped pass readable lower-case letters to modern Europe.',
      hi: 'उनके शासन ने फ्रांस और जर्मनी की नींव रखी और आधुनिक छोटे लैटिन अक्षरों के विकास में मदद की।',
      es: 'Influyó en los orígenes de Francia y Alemania y en las letras minúsculas modernas.',
      ru: 'Он повлиял на становление Франции и Германии и на развитие строчных букв.',
      zh: '他的统治影响法国与德国的形成，其推广的书写体也影响了现代小写拉丁字母。',
      ar: 'أثّر عهده في نشوء فرنسا وألمانيا وساعد في انتقال الحروف اللاتينية الصغيرة الواضحة.',
      fr: 'Il marqua les origines de la France et de l’Allemagne et l’écriture minuscule moderne.',
      pt: 'Marcou as origens de França e Alemanha e a escrita minúscula moderna.',
      de: 'Seine Zeit prägte Frankreich und Deutschland sowie unsere modernen Kleinbuchstaben.',
      ja: 'フランス・ドイツの源流を形づくり、現代の小文字アルファベットにも影響した。',
      ko: '프랑스와 독일의 기틀을 놓았으며 현대 소문자 알파벳 발전에도 기여했다.'
    }
  },

  'pers-saladin': {
    id: 'pers-saladin',
    title: {
      bn: 'সালাহউদ্দিন আইয়ুবি',
      en: 'Saladin',
      hi: 'सलाउद्दीन अय्यूबी',
      es: 'Saladino',
      ru: 'Саладин',
      zh: '萨拉丁',
      ar: 'صلاح الدين الأيوبي',
      fr: 'Saladin',
      pt: 'Saladino',
      de: 'Saladin',
      ja: 'サラディン',
      ko: '살라딘'
    },
    subtitle: {
      bn: 'মিশর ও সিরিয়ার সুলতান ও ক্রুসেড যুগে ১১৮৭ সালে জেরুজালেম পুনরুদ্ধারকারী',
      en: 'Sultan of Egypt and Syria who united regional forces and recaptured Jerusalem in 1187',
      hi: 'मिस्र और सीरिया के सुल्तान जिन्होंने 1187 में यरुशलम पर पुनः नियंत्रण पाया',
      es: 'Sultán de Egipto y Siria que recuperó Jerusalén en 1187 durante las Cruzadas',
      ru: 'Султан Египта и Сирии, вернувший Иерусалим в 1187 году',
      zh: '埃及与叙利亚苏丹，1187年收复耶路撒冷的阿尤布王朝创始人',
      ar: 'سلطان مصر والشام الذي وحّد الصفوف واستعاد القدس عام 1187 م',
      fr: 'Sultan d’Égypte et de Syrie qui reprit Jérusalem en 1187',
      pt: 'Sultão do Egito e da Síria que retomou Jerusalém em 1187',
      de: 'Sultan von Ägypten und Syrien, der 1187 Jerusalem zurückeroberte',
      ja: 'アイユーブ朝を開き、1187年にエルサレムを奪回したスルタン',
      ko: '아이유브 왕조를 열고 1187년 예루살렘을 되찾은 술탄'
    },
    biodata: {
      lifespan: {
        bn: 'আনু. ১১৩৭ – ১১৯৩ খ্রিস্টাব্দ',
        en: 'c. 1137 – 1193 CE',
        hi: 'लगभग 1137 – 1193 ई.',
        es: 'c. 1137 – 1193 d. C.',
        ru: 'ок. 1137 – 1193 н. э.',
        zh: '约1137年 – 1193年',
        ar: 'نحو 1137 – 1193 م',
        fr: 'v. 1137 – 1193 apr. J.-C.',
        pt: 'c. 1137 – 1193 d.C.',
        de: 'ca. 1137 – 1193 n. Chr.',
        ja: '1137年頃 – 1193年',
        ko: '1137년경 – 1193년'
      },
      profession: {
        bn: 'সুলতান ও সামরিক নেতা',
        en: 'Sultan and Military Commander',
        hi: 'सुल्तान और सैन्य कमांडर',
        es: 'Sultán y comandante militar',
        ru: 'Султан и полководец',
        zh: '苏丹与军事统帅',
        ar: 'سلطان وقائد عسكري',
        fr: 'Sultan et chef militaire',
        pt: 'Sultão e comandante militar',
        de: 'Sultan und Heerführer',
        ja: 'スルタン・軍司令官',
        ko: '술탄이자 군사 지휘관'
      },
      nationality: {
        bn: 'কুর্দি বংশোদ্ভূত (তিকরিত, বর্তমান ইরাক / মিশর-সিরিয়া)',
        en: 'Kurdish origin (Tikrit, modern Iraq / Egypt & Syria)',
        hi: 'कुर्द मूल (तिकरित, इराक / मिस्र व सीरिया)',
        es: 'Origen kurdo (Tikrit, actual Irak / Egipto y Siria)',
        ru: 'Курдского происхождения (Тикрит, Ирак / Египет и Сирия)',
        zh: '库尔德裔（今伊拉克提克里特，统治埃及与叙利亚）',
        ar: 'من أصل كردي (تكريت / حكم مصر والشام)',
        fr: 'Origine kurde (Tikrit, Irak / Égypte et Syrie)',
        pt: 'Origem curda (Tikrit, Iraque / Egito e Síria)',
        de: 'Kurdische Herkunft (Tikrit / Ägypten und Syrien)',
        ja: 'クルド系（現イラク・ティクリート出身／エジプト・シリア統治）',
        ko: '쿠르드계(현 이라크 티크리트 출신 / 이집트·시리아 통치)'
      },
      keyContribution: {
        bn: 'মিশর ও সিরিয়া একত্র করে আইয়ুবি রাজবংশ প্রতিষ্ঠা, ১১৮৭ সালে জেরুজালেম পুনরুদ্ধার ও প্রতিপক্ষের প্রতি তুলনামূলক সংযত আচরণ।',
        en: 'Founded the Ayyubid dynasty, united Egypt and Syria, recaptured Jerusalem in 1187, and showed notable restraint compared with the 1099 siege.',
        hi: 'अय्यूबी वंश की स्थापना, मिस्र व सीरिया का एकीकरण और 1187 में यरुशलम की वापसी।',
        es: 'Fundó la dinastía ayubí, unió Egipto y Siria y retomó Jerusalén en 1187 con relativa moderación.',
        ru: 'Основал династию Айюбидов, объединил Египет и Сирию и вернул Иерусалим в 1187 г.',
        zh: '创立阿尤布王朝，统一埃及与叙利亚，于1187年收复耶路撒冷并保持相对克制。',
        ar: 'أسس الدولة الأيوبية، ووحد مصر والشام، واستعاد القدس عام 1187 م بقدر ملحوظ من ضبط النفس.',
        fr: 'Fonda la dynastie ayyoubide, unit l’Égypte et la Syrie et reprit Jérusalem en 1187.',
        pt: 'Fundou a dinastia aiúbida, uniu Egito e Síria e retomou Jerusalém em 1187.',
        de: 'Gründete die Ayyubiden-Dynastie, einte Ägypten und Syrien und gewann 1187 Jerusalem zurück.',
        ja: 'アイユーブ朝を建て、エジプトとシリアを統合し1187年にエルサレムを奪回した。',
        ko: '아이유브 왕조를 세워 이집트와 시리아를 통합하고 1187년 예루살렘을 수복했다.'
      }
    },
    personalityTraits: {
      bn: 'উদার, মিতব্যয়ী, ধর্মনিষ্ঠ ও প্রতিপক্ষের সাথে আলোচনায় দক্ষ।',
      en: 'Generous, frugal personally, devout, and open to diplomacy even in war.',
      hi: 'उदार, सादे स्वभाव वाले, धार्मिक और कूटनीति में कुशल।',
      es: 'Generoso, austero en lo personal, devoto y abierto al diálogo en guerra.',
      ru: 'Щедрый, скромный в быту, набожный и способный к переговорам.',
      zh: '为人慷慨、个人节俭、虔诚守信，战时亦善外交协商。',
      ar: 'كريم وزاهد في ماله الخاص ومتدين ومنفتح على التفاوض حتى في الحرب.',
      fr: 'Généreux, sobre pour lui-même, pieux et ouvert à la négociation.',
      pt: 'Generoso, simples na vida pessoal, devoto e aberto ao diálogo.',
      de: 'Großzügig, persönlich bescheiden, gläubig und verhandlungsbereit.',
      ja: '寛大で私生活は質素、敬虔で戦時下でも交渉に応じた。',
      ko: '너그럽고 사생활은 검소하며 전쟁 중에도 협상에 열려 있었다.'
    },
    mainWork: {
      bn: 'আইয়ুবি রাজবংশ প্রতিষ্ঠা, হাত্তিনের যুদ্ধ (১১৮৭), জেরুজালেম পুনরুদ্ধার ও রাজা রিচার্ডের সাথে রামলা চুক্তি (১১৯২)।',
      en: 'Ayyubid unification, Battle of Hattin (1187), Jerusalem recapture, and Treaty of Jaffa/Ramla (1192).',
      hi: 'हत्तिन का युद्ध (1187), यरुशलम वापसी और रिचर्ड के साथ समझौता (1192)।',
      es: 'Batalla de Hattin (1187), toma de Jerusalén y tregua de 1192 con Ricardo I.',
      ru: 'Битва при Хаттине (1187), взятие Иерусалима и перемирие 1192 г.',
      zh: '哈丁战役（1187年）、收复耶路撒冷及1192年与狮心王停战协议。',
      ar: 'معركة حطين (1187)، استعادة القدس، وصلح الرملة مع ريتشارد (1192).',
      fr: 'Bataille de Hattin (1187), prise de Jérusalem et trêve de 1192.',
      pt: 'Batalha de Hattin (1187), retomada de Jerusalém e trégua de 1192.',
      de: 'Schlacht bei Hattin (1187), Rückeroberung Jerusalems und Waffenstillstand 1192.',
      ja: 'ヒッティーンの戦い（1187年）、エルサレム奪回、1192年の休戦協定。',
      ko: '하틴 전투(1187), 예루살렘 수복, 1192년 휴전 협정.'
    },
    achievements: {
      bn: [
        'ফাতেমিয় খিলাফতের অবসান ঘটিয়ে মিশর ও সিরিয়াকে এক রাজনৈতিক নেতৃত্বে আনেন।',
        'হাত্তিনের যুদ্ধে ক্রুসেডার বাহিনীকে হারিয়ে ৮৮ বছর পর জেরুজালেম পুনরুদ্ধার করেন।',
        '১১৯২ সালের চুক্তির মাধ্যমে খ্রিস্টান তীর্থযাত্রীদের জেরুজালেমে আসার নিরাপত্তা দেন।'
      ],
      en: [
        'United Egypt and Syria under the Ayyubid sultanate.',
        'Won at Hattin (1187) and recaptured Jerusalem without repeating the 1099 massacre.',
        'Negotiated the 1192 truce allowing safe passage for Christian pilgrims.'
      ],
      hi: [
        'मिस्र और सीरिया को अय्यूबी सल्तनत के अधीन एक किया।',
        '1187 में हत्तिन जीतकर बिना बड़े कत्लेआम के यरुशलम लिया।',
        '1192 के समझौते में ईसाई तीर्थयात्रियों को सुरक्षित प्रवेश दिया।'
      ],
      es: [
        'Unió Egipto y Siria bajo el sultanato ayubí.',
        'Venció en Hattin y tomó Jerusalén sin repetir la masacre de 1099.',
        'Pactó en 1192 el paso seguro de peregrinos cristianos.'
      ],
      ru: [
        'Объединил Египет и Сирию в державу Айюбидов.',
        'Победил при Хаттине и занял Иерусалим без резни 1099 года.',
        'Обеспечил доступ христианским паломникам по договору 1192 года.'
      ],
      zh: [
        '将埃及与叙利亚整合进阿尤布王朝。',
        '赢得哈丁战役，和平收复耶路撒冷，避免重演1099年屠城。',
        '1192年签署停战协议，允许基督徒朝圣者安全前往耶路撒冷。'
      ],
      ar: [
        'وحّد مصر والشام تحت حكم الدولة الأيوبية.',
        'انتصر في حطين واستعاد القدس دون تكرار مجزرة عام 1099.',
        'وقّع صلح 1192 الذي أتاح للحجاج المسيحيين زيارة القدس بأمان.'
      ],
      fr: [
        'Unit l’Égypte et la Syrie sous les Ayyoubides.',
        'Vainquit à Hattin et reprit Jérusalem sans répéter le massacre de 1099.',
        'Garantit en 1192 l’accès des pèlerins chrétiens à Jérusalem.'
      ],
      pt: [
        'Uniu Egito e Síria sob o sultanato aiúbida.',
        'Venceu em Hattin e tomou Jerusalém sem repetir o massacre de 1099.',
        'Garantiu em 1192 passagem segura aos peregrinos cristãos.'
      ],
      de: [
        'Einte Ägypten und Syrien unter den Ayyubiden.',
        'Siegte bei Hattin und nahm Jerusalem ohne das Massaker von 1099 zu wiederholen.',
        'Erlaubte 1192 christlichen Pilgern sicheren Zugang nach Jerusalem.'
      ],
      ja: [
        'エジプトとシリアをアイユーブ朝の下で統合した。',
        'ヒッティーンで勝ち、1099年のような虐殺を避けてエルサレムを奪回した。',
        '1192年の協定でキリスト教巡礼者の安全な立ち入りを認めた。'
      ],
      ko: [
        '아이유브 왕조 아래 이집트와 시리아를 통합했다.',
        '하틴 전투에서 승리하고 1099년 같은 학살 없이 예루살렘을 되찾았다.',
        '1192년 협정으로 기독교 순례자의 안전한 출입을 보장했다.'
      ]
    },
    challengesAndCriticisms: {
      bn: 'সালাহউদ্দিন মূলত প্রতিদ্বন্দ্বী মুসলিম শাসকদের বিরুদ্ধেই বহু যুদ্ধ করেছিলেন। হাত্তিনের পর তিনি নাইট টেম্পলার ও হসপিটালার বন্দিদের মৃত্যুদণ্ড দেন, আর জেরুজালেমের মুক্তিপণ দিতে না পারা হাজারো দরিদ্র খ্রিস্টান দাস হিসেবে বিক্রি হন। দীর্ঘ যুদ্ধের কারণে তাঁর অর্থনীতিও চরম চাপে পড়ে।',
      en: 'Saladin spent much of his career fighting rival Muslim rulers to consolidate power. After Hattin he ordered the execution of captured Templar and Hospitaller knights, and thousands of Jerusalem residents unable to pay ransom were enslaved. His wars also strained Egypt’s treasury.',
      hi: 'उन्होंने सत्ता के लिए कई प्रतिद्वंद्वी मुस्लिम शासकों से भी युद्ध लड़े। हत्तिन के बाद कई कैदी सैनिकों को मृत्युदंड दिया गया और फिरौती न दे सकने वाले हज़ारों लोग दास बनाए गए।',
      es: 'Combatió también contra otros gobernantes musulmanes. Tras Hattin ejecutó a caballeros templarios y hospitalarios, y miles que no pudieron pagar rescate en Jerusalén fueron esclavizados.',
      ru: 'Он много воевал и с другими мусульманскими правителями. После Хаттина казнил пленных рыцарей орденов, а тысячи бедняков Иерусалима, не уплативших выкуп, попали в рабство.',
      zh: '他亦曾长期征讨其他穆斯林割据势力。哈丁战后处决了大批圣殿与医院骑士，耶路撒冷无力支付赎金的数千平民沦为奴隶，长期战争也令财政紧张。',
      ar: 'خاض حروبًا عديدة ضد حكام مسلمين منافسين لتوحيد الجبهة. وبعد حطين أعدم أسرى فرسان الهيكل والاسبتارية، واستُرق آلاف العاجزين عن دفع الفدية في القدس.',
      fr: 'Il combattit aussi d’autres princes musulmans. Après Hattin, il fit exécuter les chevaliers templiers et hospitaliers capturés, et des milliers d’habitants insolvables furent asservis.',
      pt: 'Lutou também contra governantes muçulmanos rivais. Após Hattin executou templários e hospitalários presos, e milhares sem resgate viraram escravos.',
      de: 'Er kämpfte auch gegen muslimische Rivalen. Nach Hattin ließ er gefangene Ordensritter hinrichten, und Tausende ohne Lösegeld wurden versklavt.',
      ja: 'イスラーム勢力同士の戦争も多かった。ヒッティーン後には騎士団の捕虜を処刑し、身代金を払えないエルサレム住民数千人が奴隷となった。',
      ko: '권력을 다지기 위해 다른 무슬림 세력과도 여러 번 싸웠다. 하틴 이후 기사단 포로들을 처형했고, 몸값을 내지 못한 수천 명의 주민은 노예가 되었다.'
    },
    legacy: {
      bn: 'যুদ্ধের মাঝেও সংযম, কূটনীতি ও চুক্তি রক্ষার জন্য তিনি মুসলিম ও ইউরোপীয়—উভয় ঐতিহ্যেই সম্মানিত একজন ঐতিহাসিক চরিত্র।',
      en: 'He earned lasting respect in both Muslim and European memory for restraint and diplomacy amid brutal wars.',
      hi: 'कठोर युद्धों के बीच भी संयम और कूटनीति के कारण उन्हें मुस्लिम और यूरोपीय दोनों परंपराओं में सम्मान मिला।',
      es: 'Ganó respeto tanto en la memoria islámica como europea por su moderación y diplomacia.',
      ru: 'Он заслужил уважение и в мусульманской, и в европейской памяти за сдержанность в войнах.',
      zh: '在残酷战争中仍展现的克制与外交信誉，使他在东西方记忆中皆受尊重。',
      ar: 'نال احترامًا واسعًا في الذاكرة الإسلامية والأوروبية لما أبداه من انضباط ودبلوماسية رغم قسوة الحروب.',
      fr: 'Il gagna un respect durable des deux côtés pour sa retenue et son sens de la parole.',
      pt: 'Conquistou respeito nas memórias islâmica e europeia por sua contenção e diplomacia.',
      de: 'Seine Mäßigung und Vertragstreue brachten ihm auf beiden Seiten dauerhafte Achtung ein.',
      ja: '苛烈な戦争の中で示した自制と外交姿勢により、双方の記憶で敬意を得た。',
      ko: '가혹한 전쟁 속에서도 보여 준 자제와 외교 덕분에 양쪽 세계 모두에서 존경을 받았다.'
    }
  },

  'pers-akbar': {
    id: 'pers-akbar',
    title: {
      bn: 'সম্রাট আকবর',
      en: 'Akbar',
      hi: 'सम्राट अकबर',
      es: 'Akbar',
      ru: 'Акбар Великий',
      zh: '阿克巴大帝',
      ar: 'أكبر الأعظم',
      fr: 'Akbar',
      pt: 'Akbar',
      de: 'Akbar',
      ja: 'アクバル',
      ko: '악바르'
    },
    subtitle: {
      bn: 'মুঘল সাম্রাজ্যের সম্প্রসারণকারী ও বহু ধর্মের সহাবস্থান নীতির জন্য পরিচিত সম্রাট',
      en: 'Mughal emperor who expanded the empire and promoted interfaith tolerance',
      hi: 'मुगल साम्राज्य का विस्तार करने वाले और धार्मिक सहिष्णुता के लिए प्रसिद्ध सम्राट',
      es: 'Emperador mogol que expandió el imperio y promovió la tolerancia religiosa',
      ru: 'Могольский император, расширивший державу и поощрявший веротерпимость',
      zh: '扩张莫卧儿帝国并推行宗教宽容政策的皇帝',
      ar: 'الإمبراطور المغولي الذي وسّع الدولة وشجّع التسامح الديني',
      fr: 'Empereur moghol qui étendit l’empire et favorisa la tolérance religieuse',
      pt: 'Imperador mogol que expandiu o império e promoveu tolerância religiosa',
      de: 'Mogulkaiser, der das Reich ausdehnte und religiöse Toleranz förderte',
      ja: 'ムガル帝国を拡大し、宗教的寛容策を進めた皇帝',
      ko: '무굴 제국을 확장하고 종교적 관용을 장려한 황제'
    },
    biodata: {
      lifespan: {
        bn: '১৫৪২ – ১৬০৫ খ্রিস্টাব্দ',
        en: '1542 – 1605 CE',
        hi: '1542 – 1605 ई.',
        es: '1542 – 1605 d. C.',
        ru: '1542 – 1605 н. э.',
        zh: '1542年 – 1605年',
        ar: '1542 – 1605 م',
        fr: '1542 – 1605 apr. J.-C.',
        pt: '1542 – 1605 d.C.',
        de: '1542 – 1605 n. Chr.',
        ja: '1542年 – 1605年',
        ko: '1542년 – 1605년'
      },
      profession: {
        bn: 'সম্রাট',
        en: 'Mughal Emperor',
        hi: 'मुगल सम्राट',
        es: 'Emperador mogol',
        ru: 'Император Моголов',
        zh: '莫卧儿皇帝',
        ar: 'إمبراطور مغولي',
        fr: 'Empereur moghol',
        pt: 'Imperador mogol',
        de: 'Mogulkaiser',
        ja: 'ムガル皇帝',
        ko: '무굴 황제'
      },
      nationality: {
        bn: 'মুঘল সাম্রাজ্য (ভারতীয় উপমহাদেশ)',
        en: 'Mughal Empire (Indian subcontinent)',
        hi: 'मुगल साम्राज्य (भारतीय उपमहाद्वीप)',
        es: 'Imperio mogol (subcontinente indio)',
        ru: 'Империя Великих Моголов (Южная Азия)',
        zh: '莫卧儿帝国（印度次大陆）',
        ar: 'إمبراطورية المغول (شبه القارة الهندية)',
        fr: 'Empire moghol (sous-continent indien)',
        pt: 'Império Mogol (subcontinente indiano)',
        de: 'Mogulreich (Indischer Subkontinent)',
        ja: 'ムガル帝国（インド亜大陸）',
        ko: '무굴 제국(인도 아대륙)'
      },
      keyContribution: {
        bn: 'রাজস্ব ও মনসবদারি প্রশাসন সংস্কার, জিজিয়া কর বিলোপ ও হিন্দু-মুসলিমসহ বিভিন্ন ধর্মের মধ্যে সংলাপ উৎসাহিত করা।',
        en: 'Reformed taxation and administration, abolished the jizya poll tax on non-Muslims, and fostered interfaith dialogue.',
        hi: 'कर व प्रशासन सुधार, जज़िया कर की समाप्ति और सर्वधर्म संवाद को बढ़ावा।',
        es: 'Reformó tributos y gobierno, abolió el impuesto yizia y fomentó el diálogo interreligioso.',
        ru: 'Провёл налоговую реформу, отменил джизью и поддерживал межрелигиозный диалог.',
        zh: '改革税制与官制，废除针对非穆斯林的人头税并推动宗教对话。',
        ar: 'أصلح الضرائب والإدارة، وألغى الجزية، وشجع الحوار بين الأديان.',
        fr: 'Réforma l’impôt, abolit la jizya et encouragea le dialogue entre religions.',
        pt: 'Reformou tributos, aboliu o imposto jizya e promoveu diálogo entre religiões.',
        de: 'Reformierte Steuern, schaffte die Dschizya ab und förderte Religionsgespräche.',
        ja: '税制・官制を改革し、ジズヤ税を廃止、宗教間対話を促した。',
        ko: '조세·관제를 개혁하고 지즈야를 폐지하며 종교 간 대화를 장려했다.'
      }
    },
    personalityTraits: {
      bn: 'অজানাকে জানার প্রবল আগ্রহী, বাস্তববাদী ও শিল্প-সাহিত্যের সমঝদার (নিজে নিরক্ষর হলেও)।',
      en: 'Curious, pragmatic, and a devoted patron of arts and books despite remaining illiterate.',
      hi: 'जिज्ञासु, व्यावहारिक और निरक्षर होने के बावजूद कला व पुस्तकों के बड़े संरक्षक।',
      es: 'Curioso, pragmático y mecenas de las artes pese a no saber leer ni escribir.',
      ru: 'Любознательный, прагматичный покровитель наук и искусств, хотя сам не умел читать.',
      zh: '虽未识字却极富求知欲，务实包容，热爱艺术与典籍。',
      ar: 'فضولي وعملي وراعٍ للفنون والكتب رغم أنه لم يتعلم القراءة والكتابة.',
      fr: 'Curieux, pragmatique et grand mécène bien qu’illettré.',
      pt: 'Curioso, pragmático e patrono das artes mesmo sem saber ler.',
      de: 'Neugierig, pragmatisch und Förderer der Künste, obwohl er selbst Analphabet war.',
      ja: '読み書きができなかったが好奇心が強く、芸術・書物の厚い保護者だった。',
      ko: '글을 읽지 못했지만 호기심이 강하고 예술과 서적을 아낌없이 후원했다.'
    },
    mainWork: {
      bn: 'মনসবদারি ব্যবস্থা, সুশৃঙ্খল ভূমি-রাজস্ব নীতি, ফতেহপুর সিকরি ও ইবাদতখানার ধর্মীয় সংলাপ।',
      en: 'Mansabdari system, revenue reforms, Fatehpur Sikri, and Ibadat Khana religious debates.',
      hi: 'मनसबदारी प्रणाली, राजस्व सुधार, फतेहपुर सीकरी और इबादतखाना संवाद।',
      es: 'Sistema mansabdari, reformas fiscales, Fatehpur Sikri y debates de Ibadat Khana.',
      ru: 'Система мансабдари, налоговая реформа, Фатехпур-Сикри и диспуты в Ибадат-хане.',
      zh: '曼萨布达里官制、土地税制改革、法特赫布尔西格里城及宗教辩论堂。',
      ar: 'نظام المنصبدارية، إصلاح الضرائب، فاتح بور سيكري وحوارات عبادت خانه.',
      fr: 'Système mansabdari, réforme fiscale, Fatehpur-Sikri et débats religieux.',
      pt: 'Sistema mansabdari, reforma fiscal, Fatehpur Sikri e debates religiosos.',
      de: 'Mansabdari-System, Steuerreform, Fatehpur Sikri und Religionsgespräche.',
      ja: 'マンサブダーリー制、税制改革、ファテープル・シークリー、宗教討論堂。',
      ko: '만사브다리 제도, 세제 개혁, 파테푸르 시크리, 종교 토론장.'
    },
    achievements: {
      bn: [
        'রাজপুতদের সাথে জোট গড়ে উত্তর ও মধ্য ভারতে শক্তিশালী মুঘল প্রশাসন প্রতিষ্ঠা করেন।',
        'জিজিয়া কর ও তীর্থকর বাতিল করে "সুলহ-ই-কুল" (সবার সাথে শান্তি) নীতি চালু করেন।',
        'সংস্কৃত মহাকাব্য অনুবাদ, চিত্রকলা ও স্থাপত্যের বড় পৃষ্ঠপোষকতা দেন।'
      ],
      en: [
        'Built alliances with Rajput leaders to stabilize northern and central India.',
        'Abolished jizya and pilgrim taxes under his "Sulh-i Kul" (peace with all) approach.',
        'Sponsored Persian translations of Sanskrit epics alongside painting and architecture.'
      ],
      hi: [
        'राजपूतों के साथ गठबंधन कर उत्तर और मध्य भारत में स्थिर शासन दिया।',
        'जज़िया और तीर्थकर हटाकर "सुलह-ए-कुल" की नीति अपनाई।',
        'संस्कृत ग्रंथों के अनुवाद, चित्रकला और स्थापत्य को संरक्षण दिया।'
      ],
      es: [
        'Tejió alianzas con líderes rajputs para estabilizar el imperio.',
        'Abolió la yizia y promovió su política de «paz con todos» (Sulh-i Kul).',
        'Patrocinó traducciones del sánscrito, pintura y arquitectura.'
      ],
      ru: [
        'Укрепил союз с раджпутами для стабильности в Индии.',
        'Отменил джизью и налог на паломников, продвигая принцип «мира со всеми».',
        'Покровительствовал переводам санскритских текстов, живописи и зодчеству.'
      ],
      zh: [
        '与拉杰普特首领结盟，稳固了北印度与中印度统治。',
        '废除人头税与朝圣税，推行“万众和平”政策。',
        '资助梵文史诗翻译以及绘画与建筑艺术。'
      ],
      ar: [
        'عقد تحالفات مع الراجبوت لتعزيز استقرار الهند.',
        'ألغى الجزية وضرائب الحجاج ضمن سياسة «الصلح مع الجميع».',
        'رعى ترجمة الملاحم السنسكريتية وفنون الرسم والعمارة.'
      ],
      fr: [
        'Noua des alliances avec les Rajpoutes pour stabiliser l’Inde du Nord.',
        'Abolit la jizya sous le principe de « paix universelle » (Sulh-i Kul).',
        'Soutint la traduction de textes sanskrits, la peinture et l’architecture.'
      ],
      pt: [
        'Fez alianças com líderes rajputs para estabilizar o império.',
        'Aboliu a jizya e adotou a política de «paz com todos».',
        'Apoiou traduções do sânscrito, pintura e arquitetura.'
      ],
      de: [
        'Schloss Bündnisse mit Rajputen zur Stabilisierung Nordindiens.',
        'Schaffte Dschizya und Pilgersteuer unter dem Leitbild „Frieden mit allen“ ab.',
        'Förderte Sanskrit-Übersetzungen, Malerei und Baukunst.'
      ],
      ja: [
        'ラージプート諸侯と同盟を結び統治を安定させた。',
        '「万人との和合」を掲げジズヤ税や巡礼税を廃止した。',
        'サンスクリット文献の翻訳、絵画、建築を支援した。'
      ],
      ko: [
        '라지푸트 세력과 동맹을 맺어 인도 통치를 안정시켰다.',
        '‘모두와의 평화’를 내세워 지즈야와 순례세를 폐지했다.',
        '산스크리트 문헌 번역과 회화·건축을 후원했다.'
      ]
    },
    challengesAndCriticisms: {
      bn: 'সহনশীল শাসক হিসেবে খ্যাত হলেও আকবর ছিলেন সাম্রাজ্যবাদী যোদ্ধা; ১৫৬৮ সালে চিতোরগড় অবরোধের পর বিপুল সংখ্যক বেসামরিক মানুষ হত্যার ঘটনা ইতিহাসে কঠোর সমালোচিত। এছাড়া তাঁর ধর্মীয় পরীক্ষা "দীন-ই ইলাহি" নিয়ে রক্ষণশীল আলেমরা আপত্তি তুলেছিলেন এবং তা তাঁর মৃত্যুর পর টিকে থাকেনি।',
      en: 'Despite his reputation for tolerance, Akbar waged brutal wars of conquest—most notoriously ordering a massacre of civilians after capturing Chittorgarh in 1568. His syncretic spiritual circle, Din-i Ilahi, also drew fierce objections from orthodox scholars and faded after his death.',
      hi: 'सहिष्णु छवि के बावजूद उन्होंने कठोर युद्ध लड़े—1568 में चित्तौड़गढ़ विजय के बाद आम लोगों की हत्या की आलोचना होती है। "दीन-ए-इलाही" का भी रूढ़िवादी विद्वानों ने विरोध किया और वह उनके बाद टिक न सका।',
      es: 'Pese a su tolerancia, libró guerras durísimas, como la matanza de Chittorgarh en 1568. Su círculo espiritual Din-i Ilahi recibió rechazo ortodoxo y no sobrevivió tras su muerte.',
      ru: 'Несмотря на терпимость, он вёл жестокие войны — например, резню в Читторгархе (1568). Его синкретический кружок Дин-и илахи вызвал сопротивление духовенства и вскоре исчез.',
      zh: '他虽以宽容闻名，却也发动残酷征服，如1568年攻陷奇托尔加尔后的屠城。其创立的“神圣宗教”也遭正统宗教学者强烈反对，死后便告消亡。',
      ar: 'رغم شهرته بالتسامح، خاض حروبًا قاسية أبرزها مذبحة شيتورغار عام 1568 م. كما لاقى «الدين الإلهي» معارضة شديدة من العلماء التقليديين وتلاشى بعد وفاته.',
      fr: 'Malgré sa tolérance, il mena des guerres sanglantes, dont le massacre de Chittorgarh (1568). Son cercle religieux Din-i Ilahi suscita l’opposition des théologiens et disparut après lui.',
      pt: 'Apesar da tolerância, travou guerras brutais, como o massacre de Chittorgarh (1568). Seu movimento Din-i Ilahi sofreu oposição ortodoxa e desapareceu depois.',
      de: 'Trotz seiner Toleranz führte er brutale Kriege, etwa das Massaker von Chittorgarh (1568). Sein Kreis Din-i Ilahi stieß auf heftige Kritik und erlosch nach seinem Tod.',
      ja: '寛容で知られる一方、1568年のチットールガル陥落時の虐殺など苛烈な征服も行った。新宗教思想ディーネ・イラーヒーも正統派から強く反発され一代で消えた。',
      ko: '관용으로 유명하지만 1568년 치토르가르 학살 같은 잔혹한 정복전도 벌였다. ‘딘이 일라히’ 역시 정통 학자들의 반발을 샀고 사후 사라졌다.'
    },
    legacy: {
      bn: 'বহু ধর্ম ও জাতির মানুষকে রাষ্ট্রপরিচালনায় যুক্ত করার এক ঐতিহাসিক উদাহরণ হিসেবে দক্ষিণ এশিয়ার ইতিহাসে আকবরের স্থান গুরুত্বপূর্ণ।',
      en: 'His reign left a lasting mark on South Asian culture, architecture, and debates over secular coexistence.',
      hi: 'उनके शासन ने दक्षिण एशिया की संस्कृति, स्थापत्य और सह-अस्तित्व की परंपरा पर गहरी छाप छोड़ी।',
      es: 'Dejó una profunda huella en la cultura, la arquitectura y la convivencia en el sur de Asia.',
      ru: 'Его правление оставило заметный след в культуре, архитектуре и идеях сосуществования в Южной Азии.',
      zh: '其统治对南亚文化、建筑及多元共处讨论影响深远。',
      ar: 'ترك عهده أثرًا واضحًا في ثقافة جنوب آسيا وعمارتها ونقاشات التعايش.',
      fr: 'Son règne marqua durablement la culture, l’architecture et le débat sur la coexistence en Asie du Sud.',
      pt: 'Seu governo marcou a cultura, a arquitetura e o debate sobre convivência no sul da Ásia.',
      de: 'Seine Herrschaft prägte Kultur, Architektur und Debatten über Zusammenleben in Südasien.',
      ja: '彼の治世は南アジアの文化・建築・共存の議論に長く影響を残した。',
      ko: '그의 통치는 남아시아의 문화·건축·공존 논의에 깊은 자취를 남겼다.'
    }
  },

  'pers-suleiman': {
    id: 'pers-suleiman',
    title: {
      bn: 'প্রথম সুলেমান (অটোমান)',
      en: 'Suleiman the Magnificent',
      hi: 'सुलेमान प्रथम (ऑटोमन)',
      es: 'Solimán el Magnífico',
      ru: 'Сулейман Великолепный',
      zh: '苏莱曼大帝',
      ar: 'سليمان القانوني',
      fr: 'Soliman le Magnifique',
      pt: 'Solimão, o Magnífico',
      de: 'Süleyman der Prächtige',
      ja: 'スレイマン1世',
      ko: '쉴레이만 1세'
    },
    subtitle: {
      bn: 'অটোমান সাম্রাজ্যের শীর্ষ সময়ের সুলতান ও "কানুনি" (আইনপ্রণেতা) উপাধিতে পরিচিত',
      en: 'Longest-reigning Ottoman sultan, known in Turkey as "the Lawgiver" (Kanuni)',
      hi: 'ऑटोमन साम्राज्य के चरम काल के सुल्तान और "कानूनी" (विधि-निर्माता) के रूप में प्रसिद्ध',
      es: 'Sultán otomano de reinado más largo, llamado «el Legislador» (Kanuni)',
      ru: 'Дольше всех правивший османский султан, прозванный «Законодателем» (Кануни)',
      zh: '奥斯曼帝国在位最长的苏丹，被本国尊称为“立法者”',
      ar: 'أطول سلاطين العثمانيين حكمًا والمعروف بلقب «القانوني»',
      fr: 'Sultan ottoman au plus long règne, surnommé « le Législateur » (Kanuni)',
      pt: 'Sultão otomano de reinado mais longo, conhecido como «o Legislador» (Kanuni)',
      de: 'Am längsten regierender osmanischer Sultan, bekannt als „der Gesetzgeber“ (Kanuni)',
      ja: 'オスマン帝国最長在位のスルタンで、「立法帝（カーヌーニー）」と呼ばれる',
      ko: '오스만 제국 최장 재위 술탄으로 ‘입법자(카누니)’로 불린 통치자'
    },
    biodata: {
      lifespan: {
        bn: '১৪৯৪ – ১৫৬৬ খ্রিস্টাব্দ',
        en: '1494 – 1566 CE',
        hi: '1494 – 1566 ई.',
        es: '1494 – 1566 d. C.',
        ru: '1494 – 1566 н. э.',
        zh: '1494年 – 1566年',
        ar: '1494 – 1566 م',
        fr: '1494 – 1566 apr. J.-C.',
        pt: '1494 – 1566 d.C.',
        de: '1494 – 1566 n. Chr.',
        ja: '1494年 – 1566年',
        ko: '1494년 – 1566년'
      },
      profession: {
        bn: 'সুলতান ও আইনপ্রণেতা',
        en: 'Sultan and Lawgiver',
        hi: 'सुल्तान और विधि-निर्माता',
        es: 'Sultán y legislador',
        ru: 'Султан и законодатель',
        zh: '苏丹与立法者',
        ar: 'سلطان ومشرّع',
        fr: 'Sultan et législateur',
        pt: 'Sultão e legislador',
        de: 'Sultan und Gesetzgeber',
        ja: 'スルタン・立法者',
        ko: '술탄이자 입법가'
      },
      nationality: {
        bn: 'অটোমান (উসমানীয়) সাম্রাজ্য',
        en: 'Ottoman Empire',
        hi: 'ऑटोमन साम्राज्य',
        es: 'Imperio otomano',
        ru: 'Османская империя',
        zh: '奥斯曼帝国',
        ar: 'الدولة العثمانية',
        fr: 'Empire ottoman',
        pt: 'Império Otomano',
        de: 'Osmanisches Reich',
        ja: 'オスマン帝国',
        ko: '오스만 제국'
      },
      keyContribution: {
        bn: 'ইসলামি শরিয়া ও রাষ্ট্রীয় কানুনকে সমন্বয় করে আইন-সংকলন, স্থপতি সিনানের মাধ্যমে স্থাপত্যের বিকাশ ও ইউরোপ-এশিয়া-আফ্রিকায় সাম্রাজ্য বিস্তার।',
        en: 'Harmonized Ottoman secular decrees (kanun) with Islamic law, expanded the empire across three continents, and sponsored architect Mimar Sinan.',
        hi: 'इस्लामी कानून और राज्य नियमों (कानून) का समन्वय, वास्तुकार सिनान को संरक्षण और तीन महाद्वीपों में विस्तार।',
        es: 'Armonizó leyes seculares (kanun) y religiosas, amplió el imperio y apoyó al arquitecto Sinan.',
        ru: 'Систематизировал законы (канун), расширил империю на три континента и поддерживал зодчего Синана.',
        zh: '整编世俗法令（卡努恩）与教法协调，疆域横跨三洲并资助建筑师希南。',
        ar: 'واءم بين القوانين السلطانية والشريعة، ووسّع الدولة في ثلاث قارات، ورعى المعماري سنان.',
        fr: 'Harmonisa lois sultaniennes et charia, étendit l’empire et soutint l’architecte Sinan.',
        pt: 'Harmonizou leis seculares (kanun) e sharia, expandiu o império e apoiou o arquiteto Sinan.',
        de: 'Verband weltliches Recht (Kanun) mit der Scharia, weitete das Reich aus und förderte Baumeister Sinan.',
        ja: '世俗法（カーヌーン）を体系化し、三大陸へ拡大、建築家シナンを起用した。',
        ko: '세속법(카눈)을 정비하고 세 대륙으로 제국을 확장했으며 건축가 시난을 후원했다.'
      }
    },
    personalityTraits: {
      bn: 'সুশৃঙ্খল প্রশাসক, কবি ও স্বর্ণকার; তবে ক্ষমতার প্রতি সন্দেহ বাড়লে কাছের মানুষদের প্রতিও নির্মম।',
      en: 'Disciplined administrator, poet, and goldsmith—yet ruthless when fearing threats to his throne.',
      hi: 'अनुशासित प्रशासक और कवि, पर सिंहासन के खतरे पर अपनों के प्रति भी बेहद कठोर।',
      es: 'Administrador disciplinado y poeta, pero implacable ante sospechas sobre el trono.',
      ru: 'Дисциплинированный правитель и поэт, но беспощадный при подозрении в измене.',
      zh: '政务严谨、热爱诗歌与金工，但面对王位威胁时毫不留情。',
      ar: 'إداري منظم وشاعر وصائغ، لكنه صارم وقاسٍ إذا خشي تهديد عرشه.',
      fr: 'Administrateur rigoureux et poète, mais impitoyable face aux soupçons de complot.',
      pt: 'Administrador disciplinado e poeta, mas implacável diante de suspeitas contra o trono.',
      de: 'Disziplinierter Verwalter und Dichter, aber unerbittlich bei Bedrohungen des Throns.',
      ja: '規律ある行政官であり詩人でもあったが、王位への脅威には容赦なかった。',
      ko: '체계적인 행정가이자 시인이었으나 왕위를 위협한다고 의심하면 매우 냉혹했다.'
    },
    mainWork: {
      bn: 'অটোমান আইন-সংকলন (কানুন), সুলেমানিয়ে মসজিদ (সিনানের নকশা), জেরুজালেমের প্রাচীর ও হাঙ্গেরি-ইরাক-উত্তর আফ্রিকায় বিস্তার।',
      en: 'Ottoman legal reforms, Suleymaniye Mosque (by Sinan), Jerusalem’s rebuilt walls, and campaigns across Hungary and Mesopotamia.',
      hi: 'ऑटोमन कानूनी सुधार, सुलेमानिए मस्जिद, यरुशलम की दीवारें और हंगरी तक विस्तार।',
      es: 'Reformas legales, mezquita de Süleymaniye, murallas de Jerusalén y campañas en Hungría.',
      ru: 'Правовые реформы, мечеть Сулеймание, стены Иерусалима и походы в Венгрию.',
      zh: '法典汇编、苏莱曼尼耶清真寺、重修耶路撒冷城墙及经略匈牙利与两河。',
      ar: 'التقنين العثماني، جامع السليمانية، تجديد أسوار القدس والتوسع في المجر والعراق.',
      fr: 'Réformes juridiques, mosquée Süleymaniye, remparts de Jérusalem et campagnes en Hongrie.',
      pt: 'Reformas legais, mesquita de Süleymaniye, muralhas de Jerusalém e campanhas na Hungria.',
      de: 'Rechtsreformen, Süleymaniye-Moschee, Jerusalems Stadtmauern und Feldzüge nach Ungarn.',
      ja: '法典整備、スレイマニエ・モスク、エルサレム城壁再建、ハンガリー遠征。',
      ko: '법전 정비, 쉴레이마니예 모스크, 예루살렘 성벽 재건, 헝가리 원정.'
    },
    achievements: {
      bn: [
        '৪৬ বছরের শাসনকালে অটোমান সাম্রাজ্যকে বেলগ্রেড, হাঙ্গেরি, বাগদাদ ও উত্তর আফ্রিকায় বিস্তৃত করেন।',
        'কর, জমি ও দণ্ডবিধি সহজ ও পরিষ্কার করে "কানুনি" উপাধি পান।',
        'স্থপতি মিমার সিনানকে দিয়ে ইস্তাম্বুলের অন্যতম সেরা স্থাপনাগুলো নির্মাণ করান।'
      ],
      en: [
        'Reigned 46 years, extending Ottoman control to Belgrade, Hungary, Baghdad, and North Africa.',
        'Codified tax, land, and criminal decrees clearly, earning the title "the Lawgiver."',
        'Patronized Mimar Sinan’s mosques, bridges, and schools—plus Jerusalem’s city walls.'
      ],
      hi: [
        '46 वर्षों के शासन में बेलग्रेड, हंगरी, बगदाद और उत्तरी अफ्रीका तक विस्तार किया।',
        'कर और भूमि कानून स्पष्ट करके "कानूनी" की उपाधि पाई।',
        'वास्तुकार सिनान के ज़रिए कई प्रमुख मस्जिदें, पुल व यरुशलम की दीवारें बनवाईं।'
      ],
      es: [
        'Gobernó 46 años expandiéndose por Belgrado, Hungría, Bagdad y el norte de África.',
        'Codificó normas fiscales, agrarias y penales con claridad.',
        'Patrocinó mezquitas y puentes de Mimar Sinan y las murallas de Jerusalén.'
      ],
      ru: [
        'За 46 лет правления расширил державу до Белграда, Венгрии и Багдада.',
        'Систематизировал налоги, земельное и уголовное право.',
        'Поддерживал зодчего Мимара Синана и обновил стены Иерусалима.'
      ],
      zh: [
        '在位46年，疆域达贝尔格莱德、匈牙利、巴格达与北非。',
        '系统梳理税制、土地与刑律，获称“立法者”。',
        '支持建筑师希南建造清真寺与桥梁，并重修耶路撒冷城墙。'
      ],
      ar: [
        'حكم 46 عامًا ووسّع الدولة حتى بلغراد والمجر وبغداد وشمال أفريقيا.',
        'صاغ قوانين الضرائب والأراضي والعقوبات بوضوح فنال لقب «القانوني».',
        'رعى أعمال المعماري سنان وأعاد بناء أسوار القدس.'
      ],
      fr: [
        'Régna 46 ans, étendant l’empire jusqu’à Belgrade, la Hongrie et Bagdad.',
        'Codifia impôts, droit foncier et pénal.',
        'Soutint Mimar Sinan et rebâtit les murailles de Jérusalem.'
      ],
      pt: [
        'Reinou 46 anos, alcançando Belgrado, Hungria, Bagdá e Norte da África.',
        'Codificou impostos, terras e leis penais com clareza.',
        'Apoiou Mimar Sinan e reconstruiu as muralhas de Jerusalém.'
      ],
      de: [
        'Regierte 46 Jahre bis Belgrad, Ungarn, Bagdad und Nordafrika.',
        'Kodifizierte Steuern, Land- und Strafrecht klar und nachvollziehbar.',
        'Förderte Baumeister Sinan und erneuerte Jerusalems Stadtmauern.'
      ],
      ja: [
        '46年間在位し、ベオグラード・ハンガリー・バグダッド・北アフリカまで拡大。',
        '税制・土地・刑罰の規定を明確に整理した。',
        '建築家シナンを支援し、エルサレム城壁も再建した。'
      ],
      ko: [
        '46년간 재위하며 베오그라드·헝가리·바그다드·북아프리카까지 확장했다.',
        '조세·토지·형벌 규정을 명확히 법전화했다.',
        '건축가 시난을 후원하고 예루살렘 성벽을 재건했다.'
      ]
    },
    challengesAndCriticisms: {
      bn: 'অটোমান শাসনব্যবস্থায় "দেভশিরমে" (খ্রিস্টান পরিবারের কিশোরদের নিয়ে সেনা-প্রশাসক তৈরি) ব্যবস্থা জোরপূর্বক পরিচালিত হতো। পাশাপাশি নিজের ক্ষমতার প্রতি সন্দেহ থেকে তিনি ঘনিষ্ঠ উজির ইব্রাহিম পাশাকে এবং নিজের দুই পুত্র—মুস্তাফা ও বায়েজিদকে মৃত্যুদণ্ড দেন।',
      en: 'Ottoman rule depended on the devshirme system—forcibly recruiting Christian boys into state and military service. Later in life, driven by palace intrigue and fear of rebellion, Suleiman ordered the executions of his close grand vizier Ibrahim Pasha and two of his own sons, Mustafa and Bayezid.',
      hi: 'उनका प्रशासन देवशिरमे प्रणाली (ईसाई बालकों की जबरन भर्ती) पर आधारित था। संदेह के कारण उन्होंने अपने करीबी वज़ीर इब्राहिम पाशा और अपने दो बेटों मुस्तफा व बायज़ीद को मृत्युदंड दिया।',
      es: 'El imperio usaba el sistema devshirme (reclutamiento forzoso de niños cristianos). Además, ordenó ejecutar a su visir Ibrahim Pasha y a dos de sus propios hijos.',
      ru: 'Османская система опиралась на девширме (насильственный набор христианских мальчиков). Позже он приказал казнить визиря Ибрагима-пашу и двух собственных сыновей.',
      zh: '帝国行政依赖强征基督教男童的“德夫希尔梅”制度。晚年因猜忌宫廷阴谋，他处决了亲信大维齐尔易卜拉欣帕夏及两名亲生儿子。',
      ar: 'اعتمد النظام على «الدوشيرمة» (التجنيد القسري لفتيان مسيحيين). كما أمر في أواخر عهده بإعدام وزيره المقرب إبراهيم باشا واثنين من أبنائه.',
      fr: 'L’État reposait sur le devchirmé (enrôlement forcé de jeunes chrétiens). Il fit aussi exécuter son grand vizir Ibrahim Pacha et deux de ses fils.',
      pt: 'O império usava o devshirme (recrutamento forçado de jovens cristãos). Também mandou executar seu grão-vizir Ibrahim Pasha e dois filhos.',
      de: 'Das Reich nutzte die Knabenlese (Devschirme). Aus Misstrauen ließ er zudem seinen Großwesir Ibrahim Pascha und zwei eigene Söhne hinrichten.',
      ja: 'キリスト教徒の少年を徴集するデヴシルメ制に依存していた。晩年には疑惑から宰相イブラヒム・パシャや二人の息子を処刑した。',
      ko: '제국은 기독교 소년들을 강제 징집하는 데브시르메 제도에 의존했다. 말년에는 의심 끝에 재상 이브라힘 파샤와 두 아들을 처형했다.'
    },
    legacy: {
      bn: 'আইন সংস্কার, সাংস্কৃতিক সমৃদ্ধি ও স্থাপত্যের কারণে অটোমান সাম্রাজ্যের ইতিহাসে তাঁর শাসনকাল সবচেয়ে প্রভাবশালী অধ্যায় হিসেবে বিবেচিত।',
      en: 'His 46-year reign marks the institutional and architectural high point of Ottoman history.',
      hi: 'उनका 46 वर्षीय शासन ऑटोमन कानून और स्थापत्य का सबसे प्रभावशाली दौर माना जाता है।',
      es: 'Sus 46 años representan la cúspide institucional y arquitectónica otomana.',
      ru: 'Его 46-летнее правление стало вершиной османского права и архитектуры.',
      zh: '其46年统治标志着奥斯曼帝国在法律与建筑领域的鼎盛阶段。',
      ar: 'تمثّل سنوات حكمه الـ46 ذروة النضج القانوني والمعماري في التاريخ العثماني.',
      fr: 'Ses 46 ans de règne marquent l’apogée juridique et architectural ottoman.',
      pt: 'Seus 46 anos marcam o auge institucional e arquitetônico otomano.',
      de: 'Seine 46-jährige Herrschaft bildet den rechtlichen und baulichen Höhepunkt des Reichs.',
      ja: '46年間の治世は、オスマン帝国の法制と建築の最盛期を象徴する。',
      ko: '46년의 치세는 오스만 제국 법제와 건축의 정점으로 꼽힌다.'
    }
  },

  'pers-napoleon': {
    id: 'pers-napoleon',
    title: {
      bn: 'নেপোলিয়ন বোনাপার্ট',
      en: 'Napoleon Bonaparte',
      hi: 'नेपोलियन बोनापार्ट',
      es: 'Napoleón Bonaparte',
      ru: 'Наполеон Бонапарт',
      zh: '拿破仑·波拿巴',
      ar: 'نابليون بونابرت',
      fr: 'Napoléon Bonaparte',
      pt: 'Napoleão Bonaparte',
      de: 'Napoleon Bonaparte',
      ja: 'ナポレオン・ボナパルト',
      ko: '나폴레옹 보나파르트'
    },
    subtitle: {
      bn: 'ফরাসি সম্রাট, সমরনায়ক ও আধুনিক দেওয়ানি আইন-সংহিতা (নেপোলিয়নিক কোড)-এর প্রবর্তক',
      en: 'French military leader and emperor who introduced the Napoleonic Code across Europe',
      hi: 'फ्रांस के सम्राट और आधुनिक नागरिक कानून-संहिता (नेपोलियन कोड) के प्रवर्तक',
      es: 'Emperador y militar francés, creador del influyente Código Napoleónico',
      ru: 'Французский полководец и император, создавший Кодекс Наполеона',
      zh: '法国军事统帅与皇帝，颁布影响深远的《拿破仑法典》',
      ar: 'قائد عسكري وإمبراطور فرنسي أرسى القانون المدني المعروف بقانون نابليون',
      fr: 'Chef militaire et empereur français, artisan du Code civil napoléonien',
      pt: 'Líder militar e imperador francês, criador do Código Napoleônico',
      de: 'Französischer Feldherr und Kaiser, Begründer des Code Napoléon',
      ja: 'フランスの軍事指導者・皇帝で、ナポレオン法典を制定した人物',
      ko: '프랑스 군사 지도자이자 황제로 나폴레옹 법전을 제정한 인물'
    },
    biodata: {
      lifespan: {
        bn: '১৭৬৯ – ১৮২১ খ্রিস্টাব্দ',
        en: '1769 – 1821 CE',
        hi: '1769 – 1821 ई.',
        es: '1769 – 1821 d. C.',
        ru: '1769 – 1821 н. э.',
        zh: '1769年 – 1821年',
        ar: '1769 – 1821 م',
        fr: '1769 – 1821 apr. J.-C.',
        pt: '1769 – 1821 d.C.',
        de: '1769 – 1821 n. Chr.',
        ja: '1769年 – 1821年',
        ko: '1769년 – 1821년'
      },
      profession: {
        bn: 'সামরিক কর্মকর্তা ও সম্রাট',
        en: 'General and Emperor',
        hi: 'सैन्य अधिकारी और सम्राट',
        es: 'General y emperador',
        ru: 'Полководец и император',
        zh: '将领与皇帝',
        ar: 'قائد عسكري وإمبراطور',
        fr: 'Général et empereur',
        pt: 'General e imperador',
        de: 'General und Kaiser',
        ja: '将軍・皇帝',
        ko: '장군이자 황제'
      },
      nationality: {
        bn: 'ফ্রান্স (কর্সিকা দ্বীপে জন্ম)',
        en: 'France (born in Corsica)',
        hi: 'फ्रांस (कोर्सिका में जन्म)',
        es: 'Francia (nacido en Córcega)',
        ru: 'Франция (родом с Корсики)',
        zh: '法国（生于科西嘉岛）',
        ar: 'فرنسا (وُلد في كورسيكا)',
        fr: 'France (né en Corse)',
        pt: 'França (nascido na Córsega)',
        de: 'Frankreich (geboren auf Korsika)',
        ja: 'フランス（コルシカ島出身）',
        ko: '프랑스(코르시카 출생)'
      },
      keyContribution: {
        bn: 'ফরাসি বিপ্লবের পরবর্তী অস্থিরতা থামিয়ে নেপোলিয়নিক কোড (দেওয়ানি আইন), আধুনিক শিক্ষা ও মেট্রিক পদ্ধতি ছড়িয়ে দেওয়া।',
        en: 'Stabilized post-revolutionary France, enacted the Napoleonic Code, and spread civil legal reforms and metric measures across Europe.',
        hi: 'फ्रांसीसी क्रांति के बाद स्थिरता लाई, नेपोलियन कोड लागू किया और यूरोप में नागरिक कानून सुधार फैलाए।',
        es: 'Estabilizó Francia, promulgó el Código Civil y difundió reformas legales y el sistema métrico.',
        ru: 'Стабилизировал Францию, ввёл Гражданский кодекс и распространил метрическую систему.',
        zh: '稳定大革命后的法国，颁布《法国民法典》并在欧洲推广法制与公制。',
        ar: 'أرسى الاستقرار بعد الثورة الفرنسية وأصدر القانون المدني ونشر النظام المتري.',
        fr: 'Stabilisa la France, promulgua le Code civil et diffusa le système métrique.',
        pt: 'Estabilizou a França, promulgou o Código Civil e difundiu o sistema métrico.',
        de: 'Stabilisierte Frankreich, schuf den Code civil und verbreitete das metrische System.',
        ja: '革命後のフランスを安定させ、民法典とメートル法を各地へ広げた。',
        ko: '혁명 후 프랑스를 안정시키고 민법전과 미터법을 유럽에 확산시켰다.'
      }
    },
    personalityTraits: {
      bn: 'দ্রুত সিদ্ধান্ত নিতে পারদর্শী, প্রচণ্ড পরিশ্রমী, উচ্চাকাঙ্ক্ষী ও নিজের ওপর অতিআত্মবিশ্বাসী।',
      en: 'Fast-moving, tireless, intensely ambitious, and prone to overreach.',
      hi: 'तेज़ निर्णय लेने वाले, मेहनती, महत्वाकांक्षी और अतिआत्मविश्वास के शिकार।',
      es: 'Rápido, incansable, muy ambicioso y propenso a extralimitarse.',
      ru: 'Стремительный, неутомимый, амбициозный и склонный к переоценке сил.',
      zh: '决断迅捷、精力过人、野心勃勃，却也容易因自信过度而冒进。',
      ar: 'سريع القرار ومثابر وطموح للغاية، لكنه يميل أحيانًا للمغامرة المفرطة.',
      fr: 'Décisif, infatigable, très ambitieux et parfois aveuglé par son audace.',
      pt: 'Rápido, incansável, ambicioso e propenso ao excesso.',
      de: 'Entschlussfreudig, unermüdlich, ehrgeizig und anfällig für Selbstüberschätzung.',
      ja: '決断が速く勤勉で野心にあふれたが、過信から無理を重ねやすかった。',
      ko: '결단이 빠르고 부지런하며 야심이 컸지만 과신으로 무리하기 쉬웠다.'
    },
    mainWork: {
      bn: 'নেপোলিয়নিক কোড (১৮০৪), আধুনিক প্রশাসন-শিক্ষা সংস্কার ও নেপোলিয়নিক যুদ্ধসমূহ।',
      en: 'Napoleonic Code (1804), lycée education system, Bank of France, and Napoleonic Wars.',
      hi: 'नेपोलियन कोड (1804), आधुनिक शिक्षा सुधार और नेपोलियन युद्ध।',
      es: 'Código Napoleónico (1804), reforma educativa y guerras napoleónicas.',
      ru: 'Кодекс Наполеона (1804), реформа образования и наполеоновские войны.',
      zh: '《拿破仑法典》（1804）、中学教育与法兰西银行及拿破仑战争。',
      ar: 'قانون نابليون (1804)، إصلاح التعليم والمصرف المركزي والحروب النابليونية.',
      fr: 'Code civil (1804), lycées, Banque de France et guerres napoléoniennes.',
      pt: 'Código Napoleônico (1804), sistema de liceus e guerras napoleônicas.',
      de: 'Code civil (1804), Schulreform, Bank von Frankreich und Koalitionskriege.',
      ja: 'ナポレオン法典（1804年）、教育・金融改革、ナポレオン戦争。',
      ko: '나폴레옹 법전(1804), 교육·금융 개혁, 나폴레옹 전쟁.'
    },
    achievements: {
      bn: [
        '১৮০৪ সালে নেপোলিয়নিক কোড চালু করে জন্মগত ও জমিদারি সুবিধা বাতিল করেন।',
        'যোগ্যতার ভিত্তিতে সরকারি চাকরি, ব্যাংক ব্যবস্থা ও সরকারি মাধ্যমিক স্কুল গড়ে তোলেন।',
        'ইউরোপের বহু দেশে আধুনিক দেওয়ানি আইন ও মেট্রিক পরিমাপ ছড়িয়ে দেন।'
      ],
      en: [
        'Enacted the 1804 Napoleonic Code ending feudal birth privileges for male citizens.',
        'Reformed civil service hiring by merit, established the Bank of France, and created lycées.',
        'Helped spread written civil law and the metric system across much of Europe.'
      ],
      hi: [
        '1804 के नेपोलियन कोड से सामंती जन्म-विशेषाधिकार समाप्त किए।',
        'योग्यता आधारित नौकरियाँ, केंद्रीय बैंक और माध्यमिक विद्यालय शुरू किए।',
        'यूरोप के बड़े हिस्से में नागरिक कानून और मीट्रिक प्रणाली फैलाई।'
      ],
      es: [
        'Promulgó el Código Civil (1804), aboliendo privilegios feudales.',
        'Creó el Banco de Francia, liceos y empleo público por mérito.',
        'Difundió el derecho civil escrito y el sistema métrico en Europa.'
      ],
      ru: [
        'Ввёл Кодекс 1804 года, отменив феодальные сословные привилегии.',
        'Создал Банк Франции, лицеи и продвижение по заслугам.',
        'Распространил гражданское право и метрическую систему в Европе.'
      ],
      zh: [
        '1804年颁布法典，废除封建出身特权（主要面向男性公民）。',
        '设立法兰西银行、公立中学及按功绩选官制度。',
        '推动成文民法与公制在欧洲广泛传播。'
      ],
      ar: [
        'أصدر قانون 1804 الذي أنهى الامتيازات الإقطاعية بالمولد.',
        'أسس مصرف فرنسا والمدارس الثانوية والتوظيف على أساس الكفاءة.',
        'أسهم في نشر القانون المدني والنظام المتري في أنحاء أوروبا.'
      ],
      fr: [
        'Promulgua le Code civil (1804), supprimant les privilèges féodaux.',
        'Créa la Banque de France, les lycées et le recrutement au mérite.',
        'Diffusa le droit civil écrit et le système métrique en Europe.'
      ],
      pt: [
        'Promulgou o Código Civil (1804), encerrando privilégios feudais.',
        'Criou o Banco da França, liceus e seleção por mérito.',
        'Espalhou o direito civil escrito e o sistema métrico pela Europa.'
      ],
      de: [
        'Führte 1804 den Code civil ein und beendete feudale Geburtsvorrechte.',
        'Gründete die Bank von Frankreich, Gymnasien und Leistungskarrieren.',
        'Verbreitete geschriebenes Zivilrecht und das metrische System in Europa.'
      ],
      ja: [
        '1804年に法典を公布し、封建的な生まれによる特権を廃止した。',
        'フランス銀行・リセ（高校）・能力主義の官僚制を整えた。',
        '成文民法とメートル法をヨーロッパ各地に広げた。'
      ],
      ko: [
        '1804년 법전을 공포해 봉건적 신분 특권을 폐지했다.',
        '프랑스 은행·리세(고등학교)·능력 중심 관료제를 마련했다.',
        '성문 민법과 미터법을 유럽 각지에 전파했다.'
      ]
    },
    challengesAndCriticisms: {
      bn: 'নেপোলিয়নের যুদ্ধগুলোতে ইউরোপজুড়ে লাখ লাখ মানুষ প্রাণ হারায়—বিশেষ করে ১৮১২ সালের রাশিয়া অভিযানে। তিনি সংবাদপত্রের স্বাধীনতা ও বিরোধীদের দমন করেন, নারীদের আইনি অধিকার সীমিত রাখেন এবং ১৮০২ সালে ফরাসি উপনিবেশগুলোতে দাসপ্রথা পুনরায় চালু করেন।',
      en: 'His wars killed millions across Europe, culminating in the disastrous 1812 invasion of Russia. At home he imposed censorship, rolled back women’s legal autonomy in the Civil Code, and infamously restored slavery in French colonies in 1802.',
      hi: 'उनके युद्धों में यूरोप भर में लाखों लोग मारे गए, विशेषकर 1812 के रूस अभियान में। उन्होंने सेंसरशिप लगाई, महिलाओं के अधिकार सीमित रखे और 1802 में फ्रांसीसी उपनिवेशों में दासप्रथा फिर चालू कर दी।',
      es: 'Sus guerras causaron millones de muertes, sobre todo en Rusia (1812). Impuso censura, limitó derechos de las mujeres y restauró la esclavitud colonial en 1802.',
      ru: 'Его войны унесли миллионы жизней, особенно поход 1812 года. Он ввёл цензуру, ограничил права женщин и в 1802 году восстановил рабство во французских колониях.',
      zh: '其连年战争造成欧洲数百万人死亡，尤以1812年侵俄惨败为甚。他还实施新闻审查、限制女性法律权利，并于1802年在法属殖民地恢复奴隶制。',
      ar: 'أودت حروبه بحياة الملايين ولا سيما حملة روسيا عام 1812 م. وفرض الرقابة على الصحافة، وقيّد حقوق النساء القانونية، وأعاد العبودية في المستعمرات الفرنسية عام 1802 م.',
      fr: 'Ses guerres firent des millions de morts, notamment en Russie (1812). Il imposa la censure, réduisit les droits des femmes et rétablit l’esclavage colonial en 1802.',
      pt: 'Suas guerras mataram milhões, sobretudo na Rússia (1812). Impôs censura, limitou direitos das mulheres e restaurou a escravidão colonial em 1802.',
      de: 'Seine Kriege kosteten Millionen Menschenleben, besonders 1812 in Russland. Er führte Zensur ein, beschnitt Frauenrechte und stellte 1802 die koloniale Sklaverei wieder her.',
      ja: '戦争で数百万人が犠牲となり、1812年のロシア遠征は壊滅的だった。言論統制を行い、女性の権利を制限し、1802年には植民地で奴隷制を復活させた。',
      ko: '전쟁으로 수백만 명이 희생되었으며 1812년 러시아 원정은 참패로 끝났다. 검열을 시행하고 여성 권리를 제한했으며 1802년 식민지 노예제를 부활시켰다.'
    },
    legacy: {
      bn: 'সাম্রাজ্য ১৮১৫ সালে ভেঙে পড়লেও নেপোলিয়নিক কোডের আইনি প্রভাব আজও ইউরোপ, লাতিন আমেরিকা ও বিশ্বের বহু দেশের আইনে রয়ে গেছে।',
      en: 'Though his empire fell at Waterloo in 1815, civil codes influenced by his legal reforms remain in use worldwide.',
      hi: '1815 में साम्राज्य गिरा, पर उनके नागरिक कानून का असर आज भी दुनिया के कई देशों में कायम है।',
      es: 'Aunque cayó en 1815, la influencia de su Código Civil sigue vigente en muchos países.',
      ru: 'Хотя империя пала в 1815 году, его кодекс до сих пор влияет на законы многих стран.',
      zh: '帝国虽于1815年倾覆，但《拿破仑法典》对全球多国民法影响至今。',
      ar: 'رغم سقوط إمبراطوريته عام 1815، لا يزال أثر قانونه المدني قائمًا في دول عديدة.',
      fr: 'Son empire chuta en 1815, mais l’héritage du Code civil marque toujours le droit mondial.',
      pt: 'Mesmo caindo em 1815, o Código Civil influenciou sistemas legais no mundo inteiro.',
      de: 'Sein Reich fiel 1815, doch sein Gesetzbuch prägt bis heute viele Rechtssysteme.',
      ja: '帝国は1815年に崩壊したが、法典の影響は世界の多くの国に残っている。',
      ko: '제국은 1815년 무너졌지만 법전의 영향은 오늘날 여러 나라의 민법에 남아 있다.'
    }
  }
};

export const BATCH_9B_DEEP_PROFILES: Record<string, PersonalityDeepProfile> = {
  'pers-charlemagne': {
    archetype: 'political_leader',
    isLiving: false,
    openingHook: {
      bn: 'রোমান সাম্রাজ্যের পতনের তিন শতাব্দী পর ইউরোপ যখন ছোট ছোট রাজ্যে ভেঙে পড়েছিল, তখন এক ফ্রাঙ্কিশ রাজা আবারও ফ্রান্স, জার্মানি ও উত্তর ইতালিকে এক ছাতার নিচে আনলেন—তিনি শার্লামেন।',
      en: 'Three centuries after Rome’s western empire fell, a Frankish king pulled much of France, Germany, and northern Italy back under one roof—and opened schools across his realm.',
      hi: 'रोमन साम्राज्य के पतन के तीन सदी बाद एक फ्रैंकिश राजा ने फिर से पश्चिमी यूरोप को जोड़ा और मठों में विद्यालय खुलवाए—वे थे शारलेमेन।',
      es: 'Tres siglos después de caer Roma occidental, un rey franco volvió a unir gran parte de Europa y promovió escuelas.',
      ru: 'Спустя три века после падения Западного Рима франкский король снова объединил большую часть Европы и открыл школы.',
      zh: '西罗马灭亡三百年后，一位法兰克国王再度将法、德与意北纳入统一版图并兴办学校，他就是查理曼。',
      ar: 'بعد سقوط روما الغربية بثلاثة قرون، أعاد ملك الفرنجة توحيد جزء كبير من أوروبا ودعم المدارس: إنه شارلمان.',
      fr: 'Trois siècles après la chute de Rome, un roi franc réunit une grande partie de l’Europe et soutint les écoles : Charlemagne.',
      pt: 'Três séculos após a queda de Roma, um rei franco reuniu grande parte da Europa e incentivou escolas: Carlos Magno.',
      de: 'Drei Jahrhunderte nach dem Fall Roms einte ein Frankenkönig große Teile Europas wieder und förderte Schulen: Karl der Große.',
      ja: '西ローマ滅亡から三百年後、再び西欧の多くをまとめ学校を興した王がカール大帝だった。',
      ko: '서로마 멸망 3세기 후 서유럽 대부분을 다시 묶고 학교를 일으킨 왕이 샤를마뉴였다.'
    },
    whyImportant: {
      bn: 'ইউরোপে শিক্ষা ও লিখিত জ্ঞান রক্ষার ক্ষেত্রে "ক্যারোলিঞ্জিয়ান রেনেসাঁ" এবং আধুনিক ফ্রান্স-জার্মানির ভৌগোলিক-সাংস্কৃতিক ভিত্তি তৈরিতে তাঁর ভূমিকা ছিল বড়।',
      en: 'His sponsorship of schools and manuscript copying preserved countless classical Latin works that might otherwise have been lost.',
      hi: 'विद्यालयों और पांडुलिपियों की नकल को बढ़ावा देकर उन्होंने अनेक प्राचीन ग्रंथों को सुरक्षित रखा।',
      es: 'Su apoyo a las escuelas y manuscritos salvó numerosos textos antiguos.',
      ru: 'Школы и скрипторий сохранили множество античных текстов от утраты.',
      zh: '他支持的学校与抄写运动使大量古典拉丁文献得以留存至今。',
      ar: 'أسهم دعمه للمدارس ونسخ المخطوطات في حفظ كثير من النصوص اللاتينية القديمة.',
      fr: 'Son soutien aux écoles et copistes sauva de nombreux textes anciens.',
      pt: 'Seu apoio a escolas e copistas preservou inúmeros textos clássicos.',
      de: 'Schulen und Abschriften bewahrten zahlreiche antike Schriften vor dem Verlust.',
      ja: '学校支援と写本制作によって多くの古典文献が後世に残された。',
      ko: '학교 후원 및 필사 사업으로 수많은 고전 라틴 문헌이 살아남았다.'
    },
    lifeStory: {
      bn: '৭৬৮ সালে তিনি ফ্রাঙ্কদের রাজা হন এবং চার দশকের বেশি সময় ধরে ইতালি, স্যাক্সনি ও স্পেনের সীমান্তে অভিযান চালান।\n\n৮০০ খ্রিস্টাব্দের বড়দিনে পোপ তৃতীয় লিও রোমে তাঁর মাথায় "রোমানদের সম্রাট"-এর মুকুট পরান। ৮১৪ সালে আখেনে তাঁর মৃত্যু হয়।',
      en: 'He became king of the Franks in 768 CE and campaigned for decades across Italy, Saxony, and the Spanish frontier.\n\nOn Christmas Day 800 CE, Pope Leo III crowned him emperor in Rome. He died in Aachen in 814 CE.',
      hi: '768 ई. में वे फ्रैंकों के राजा बने और दशकों तक इटली व सैक्सनी में अभियान चलाए।\n\n800 ई. में पोप लियो तृतीय ने रोम में उनका सम्राट के रूप में अभिषेक किया। 814 ई. में आखेन में उनका निधन हुआ।',
      es: 'Fue rey en 768 y combatió durante décadas en Italia y Sajonia.\n\nEn la Navidad del año 800, el papa León III lo coronó emperador en Roma. Murió en Aquisgrán en 814.',
      ru: 'Стал королём в 768 г., воевал в Италии и Саксонии.\n\nВ 800 г. папа Лев III короновал его в Риме. Умер в Ахене в 814 г.',
      zh: '768年继位法兰克国王，长期征战意大利与萨克森。\n\n800年圣诞节由教皇利奥三世在罗马加冕为皇帝，814年卒于亚琛。',
      ar: 'تولى عرش الفرنجة عام 768 م وخاض حملات في إيطاليا وساكسونيا.\n\nتوّجه البابا ليون الثالث إمبراطورًا في روما عام 800 م، وتوفي في آخن عام 814 م.',
      fr: 'Roi en 768, il mena des campagnes en Italie et en Saxe.\n\nCouronné empereur à Rome par Léon III en 800, il mourut à Aix-la-Chapelle en 814.',
      pt: 'Rei em 768, guerreou na Itália e na Saxônia.\n\nCoroado imperador em Roma em 800, morreu em Aachen em 814.',
      de: 'Ab 768 König, führte er Feldzüge in Italien und Sachsen.\n\nWeihnachten 800 in Rom gekrönt, starb er 814 in Aachen.',
      ja: '768年に即位し、イタリアやザクセンへ遠征を重ねた。\n\n800年のクリスマスにローマで戴冠し、814年にアーヘンで死去した。',
      ko: '768년 왕이 되어 이탈리아와 작센에서 수십 년간 원정을 벌였다.\n\n800년 성탄절 로마에서 황제로 대관했고 814년 아헨에서 사망했다.'
    },
    worldview: {
      bn: 'রাষ্ট্রীয় শৃঙ্খলা, খ্রিস্টধর্ম এবং শিক্ষা—এই তিন স্তম্ভে একটি ঐক্যবদ্ধ ইউরোপ গড়ে তোলার ধারণা।',
      en: 'Linking political unity, Christian identity, and basic literacy across diverse regions.',
      hi: 'राजनीतिक एकता, धार्मिक पहचान और शिक्षा को एक साथ जोड़कर राज्य चलाना।',
      es: 'Unir gobierno, fe cristiana y alfabetización en un solo proyecto.',
      ru: 'Соединить политическое единство, веру и грамотность.',
      zh: '以政治统一、基督教信仰与读写教育共同凝聚帝国。',
      ar: 'ربط الوحدة السياسية والهوية الدينية والتعليم في مشروع واحد.',
      fr: 'Relier unité politique, foi chrétienne et alphabétisation.',
      pt: 'Unir unidade política, fé cristã e educação básica.',
      de: 'Politische Einheit, Glauben und Bildung miteinander zu verbinden.',
      ja: '政治的統一・信仰・読み書き教育を結びつけて統治する発想。',
      ko: '정치적 통합과 신앙, 기초 교육을 하나로 묶는 통치관.'
    },
    signatureWorks: {
      bn: ['ক্যারোলিঞ্জিয়ান রেনেসাঁ ও মিনাস্কুল লিপি', 'আখেনের রাজপ্রাসাদ চ্যাপেল (ইউনেস্কো ঐতিহ্য)'],
      en: ['Carolingian Renaissance and minuscule script', 'Palatine Chapel at Aachen (UNESCO)'],
      hi: ['कैरोलिंगियन पुनर्जागरण व स्पष्ट लिपि', 'आखेन का चैपल (UNESCO)'],
      es: ['Renacimiento carolingio y minúscula carolina', 'Capilla de Aquisgrán (UNESCO)'],
      ru: ['Каролингское возрождение и минускул', 'Капелла в Ахене (ЮНЕСКО)'],
      zh: ['加洛林文艺复兴与小写体', '亚琛主教座堂礼拜堂（世界遗产）'],
      ar: ['النهضة الكارولنجية والخط الواضح', 'مصلى القصر في آخن (يونسكو)'],
      fr: ['Renaissance carolingienne et minuscule caroline', 'Chapelle palatine d’Aix (UNESCO)'],
      pt: ['Renascimento Carolíngio e minúscula carolina', 'Capela de Aachen (UNESCO)'],
      de: ['Karolingische Renaissance und Minuskel', 'Pfalzkapelle in Aachen (UNESCO)'],
      ja: ['カロリング朝ルネサンスと小文字体', 'アーヘンの宮廷礼拝堂（世界遺産）'],
      ko: ['카롤링거 르네상스와 소문자 서체', '아헨 궁정 예배당(유네스코)']
    },
    societalImpact: {
      bn: 'অক্ষরগুলো আলাদা ও স্পষ্ট করে লেখার ক্যারোলিঞ্জিয়ান পদ্ধতি পরবর্তীকালে ইউরোপের মুদ্রণযন্ত্র ও আজকের কম্পিউটার ফন্টে প্রভাব ফেলেছে।',
      en: 'Clear spacing and lower-case lettering developed under his scholars became an ancestor of modern printed fonts.',
      hi: 'उसके विद्वानों द्वारा बनाई गई स्पष्ट लिखावट ने आगे चलकर आधुनिक मुद्रण अक्षरों को प्रभावित किया।',
      es: 'La letra clara de sus escribas influyó siglos después en la imprenta moderna.',
      ru: 'Чёткий почерк его писцов повлиял на будущие печатные шрифты.',
      zh: '当时推广的清晰书写体成为后来欧洲印刷小字体的重要源头。',
      ar: 'أثّر الخط الواضح الذي شجّعه في أشكال حروف الطباعة اللاتينية الحديثة.',
      fr: 'La clarté de cette écriture inspira bien plus tard les polices d’imprimerie.',
      pt: 'A escrita clara de seus escribas inspirou fontes impressas modernas.',
      de: 'Die klare Schrift seiner Schreiber prägte spätere Druckbuchstaben.',
      ja: '当時の読みやすい書体は、のちの活版印刷書体の源流になった。',
      ko: '당시의 명료한 필체 덕분에 훗날 인쇄 서체의 기초가 놓였다.'
    },
    relevanceToday: {
      bn: 'নতুন জ্ঞান শেখার আগ্রহ যেমন গুরুত্বপূর্ণ, তেমনি ধর্মের নামে জোরজবরদস্তির ভয়াবহতাও তাঁর ইতিহাস মনে করিয়ে দেয়।',
      en: 'His life reminds us that supporting education can sit right beside brutal coercion in the same historical chapter.',
      hi: 'उनका इतिहास दिखाता है कि एक ही शासन में शिक्षा को बढ़ावा और कठोर बल-प्रयोग दोनों साथ हो सकते हैं।',
      es: 'Muestra cómo el impulso educativo coexistió con coerción violenta.',
      ru: 'Показывает, как поддержка просвещения соседствовала с жёстким принуждением.',
      zh: '他的历史说明：兴学重教与暴力强制有时并存于同一位统治者身上。',
      ar: 'يُظهر كيف اجتمع دعم التعليم مع الإكراه العنيف في فصل تاريخي واحد.',
      fr: 'Son histoire montre que promotion du savoir et violence pouvaient coexister.',
      pt: 'Mostra como apoio à educação e coerção violenta coexistiram.',
      de: 'Zeigt, wie Bildungsförderung und Gewalt oft im selben Herrschaftskapitel lagen.',
      ja: '学問支援と暴力的な強制が同じ時代に併存し得ることを教えてくれる。',
      ko: '교육 진흥과 폭력적 강제가 같은 시대에 공존할 수 있음을 보여 준다.'
    },
    controversySummary: {
      bn: 'স্যাক্সন যুদ্ধে জোরপূর্বক খ্রিস্টধর্ম গ্রহণ করানো এবং ৭৮২ সালে ভার্ডেনে বহু বন্দি হত্যার ঘটনা তাঁর সবচেয়ে বড় সমালোচনা।',
      en: 'Most sharply criticized for forced conversions during the Saxon Wars and the 782 CE executions of prisoners at Verden.',
      hi: 'सैक्सन युद्धों में जबरन धर्मांतरण और 782 में वर्डेन हत्याकांड सबसे बड़ी आलोचना हैं।',
      es: 'Criticado por las conversiones forzadas y la matanza de Verden (782).',
      ru: 'Критикуется за насильственное крещение саксов и казнь при Вердене (782).',
      zh: '因萨克森战争中的强迫改信及782年费尔登处决俘虏而备受批评。',
      ar: 'يُنتقد بسبب الإكراه الديني في حروب الساكسون ومجزرة فيردن عام 782 م.',
      fr: 'Critiqué pour les conversions forcées et le massacre de Verden (782).',
      pt: 'Criticado por conversões forçadas e o massacre de Verden (782).',
      de: 'Stark kritisiert wegen Zwangstaufen und dem Massaker von Verden (782).',
      ja: 'ザクセン戦争での強制改宗と782年のフェルデン処刑が厳しく批判される。',
      ko: '작센 전쟁의 강제 개종과 782년 페르덴 처형이 가장 크게 비판받는다.'
    },
    timeline: [
      { year: '768 CE', event: { bn: 'ফ্রাঙ্কদের রাজা হিসেবে শাসন শুরু করেন।', en: 'Becomes King of the Franks.', hi: 'फ्रैंकों के राजा बने।', es: 'Sube al trono de los francos.', ru: 'Становится королём франков.', zh: '继位法兰克国王。', ar: 'يتولى عرش الفرنجة.', fr: 'Devient roi des Francs.', pt: 'Torna-se rei dos francos.', de: 'Wird König der Franken.', ja: 'フランク王に即位。', ko: '프랑크 왕으로 즉위.' } },
      { year: '800 CE', event: { bn: 'রোমে পোপ তৃতীয় লিও তাঁকে সম্রাটের মুকুট পরান।', en: 'Crowned emperor in Rome by Pope Leo III.', hi: 'रोम में पोप लियो तृतीय द्वारा सम्राट अभिषेक।', es: 'Coronado emperador en Roma por León III.', ru: 'Коронован императором в Риме.', zh: '在罗马由教皇加冕为皇帝。', ar: 'تُوّج إمبراطورًا في روما.', fr: 'Couronné empereur à Rome.', pt: 'Coroado imperador em Roma.', de: 'In Rom zum Kaiser gekrönt.', ja: 'ローマで皇帝として戴冠。', ko: '로마에서 황제로 대관.' } },
      { year: '814 CE', event: { bn: 'আখেনে মৃত্যুবরণ করেন; দ্রুতই সাম্রাজ্য উত্তরাধিকারীদের মধ্যে বিভক্ত হয়।', en: 'Dies in Aachen; empire divides within a generation.', hi: 'आखेन में निधन; कुछ समय बाद साम्राज्य बँटा।', es: 'Muere en Aquisgrán; el imperio pronto se divide.', ru: 'Умирает в Ахене; империя вскоре делится.', zh: '卒于亚琛，帝国很快分裂。', ar: 'توفي في آخن وتفككت الإمبراطورية لاحقًا.', fr: 'Meurt à Aix ; l’empire se divise bientôt.', pt: 'Morre em Aachen; o império logo se divide.', de: 'Stirbt in Aachen; Reich zerfällt bald.', ja: 'アーヘンで死去し、ほどなく帝国が分裂。', ko: '아헨에서 사망 후 제국이 곧 분할됨.' } }
    ],
    lessonsLearned: {
      bn: ['শিক্ষা ও বই সংরক্ষণে বিনিয়োগ শতাব্দীর পর শতাব্দী ফল দেয়।', 'জোর করে বিশ্বাস চাপিয়ে দিলে শান্তি আসে না, বরং রক্তপাত বাড়ে।'],
      en: ['Investing in literacy preserves knowledge for centuries.', 'Forced belief creates conflict rather than genuine unity.'],
      hi: ['शिक्षा और पुस्तकों में निवेश सदियों तक फल देता है।', 'आस्था थोपने से एकता नहीं, संघर्ष बढ़ता है।'],
      es: ['Invertir en educación preserva el saber por siglos.', 'Imponer creencias genera conflicto, no unidad.'],
      ru: ['Поддержка школ сохраняет знания на века.', 'Принуждение в вере рождает конфликты.'],
      zh: ['重视教育与典籍保存能泽被后世。', '强迫信仰只会制造冲突而非真团结。'],
      ar: ['الاستثمار في التعليم يحفظ المعرفة لقرون.', 'فرض المعتقد بالقوة يولّد الصراع لا الوحدة.'],
      fr: ['Investir dans l’école sauve le savoir pour des siècles.', 'La foi forcée engendre la discorde.'],
      pt: ['Investir em educação preserva o saber.', 'Fé imposta gera conflito, não união.'],
      de: ['Bildung zu fördern bewahrt Wissen über Jahrhunderte.', 'Zwang im Glauben erzeugt Konflikt statt Einheit.'],
      ja: ['教育への投資は何世紀も知識を守る。', '信仰を強制すると統一ではなく対立を生む。'],
      ko: ['교육에 투자하면 지식이 수 세기 동안 보존된다.', '강요된 신앙은 통합이 아니라 갈등을 낳는다.']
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
      bn: ['Life of Charlemagne — আইনহার্ড'],
      en: ['Life of Charlemagne by Einhard'],
      hi: ['शारलेमेन का जीवन — आइनहार्ड'],
      es: ['Vida de Carlomagno — Eginardo'],
      ru: ['Жизнь Карла Великого — Эйнхард'],
      zh: ['《查理大帝传》——艾因哈德'],
      ar: ['حياة شارلمان — أينهارد'],
      fr: ['Vie de Charlemagne — Éginhard'],
      pt: ['Vida de Carlos Magno — Eginhardo'],
      de: ['Vita Karoli Magni — Einhard'],
      ja: ['『カール大帝伝』アインハルト'],
      ko: ['『카롤루스 대제전』 아인하르트']
    },
    relatedTopics: {
      bn: ['ক্যারোলিঞ্জিয়ান রেনেসাঁ', 'পশ্চিম ইউরোপ', 'মধ্যযুগ'],
      en: ['Carolingian Renaissance', 'Western Europe', 'Middle Ages'],
      hi: ['कैरोलिंगियन पुनर्जागरण', 'पश्चिमी यूरोप', 'मध्यकाल'],
      es: ['Renacimiento carolingio', 'Europa occidental', 'Edad Media'],
      ru: ['Каролингское возрождение', 'Западная Европа', 'Средневековье'],
      zh: ['加洛林文艺复兴', '西欧', '中世纪'],
      ar: ['النهضة الكارولنجية', 'غرب أوروبا', 'العصور الوسطى'],
      fr: ['Renaissance carolingienne', 'Europe occidentale', 'Moyen Âge'],
      pt: ['Renascimento Carolíngio', 'Europa Ocidental', 'Idade Média'],
      de: ['Karolingische Renaissance', 'Westeuropa', 'Mittelalter'],
      ja: ['カロリング朝ルネサンス', '西ヨーロッパ', '中世'],
      ko: ['카롤링거 르네상스', '서유럽', '중세']
    },
    sources: [
      { title: 'Charlemagne — Holy Roman Emperor', authorOrOrg: 'Encyclopædia Britannica', url: 'https://www.britannica.com/biography/Charlemagne', verifiedDate: VDATE, note: { bn: 'অভিষেক, শিক্ষা-সংস্কার ও স্যাক্সন যুদ্ধ যাচাইকৃত।', en: 'Verified coronation, schools, and Saxon Wars.' } },
      { title: 'Charlemagne — Overview', authorOrOrg: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Charlemagne', verifiedDate: VDATE, note: { bn: 'ভার্জেন হত্যাকাণ্ড ও উত্তরাধিকার বিভাজন যাচাইকৃত।', en: 'Cross-checked Verden executions and division.' } }
    ]
  },

  'pers-saladin': {
    archetype: 'political_leader',
    isLiving: false,
    openingHook: {
      bn: '১০৯৯ সালে ক্রুসেডাররা জেরুজালেম দখলের পর ব্যাপক রক্তপাত ঘটিয়েছিল। ঠিক ৮৮ বছর পর ১১৮৭ সালে শহরটি পুনরুদ্ধার করে এক কুর্দি-বংশোদ্ভূত সুলতান দেখালেন ভিন্ন আচরণ—তিনি সালাহউদ্দিন আইয়ুবি।',
      en: 'In 1099, Crusaders captured Jerusalem amid widespread slaughter. Eighty-eight years later, Saladin recaptured the city with far greater restraint—leaving an impression remembered on both sides.',
      hi: '1099 में यरुशलम में भारी रक्तपात के 88 साल बाद 1187 में सलाउद्दीन ने कहीं अधिक संयम के साथ शहर वापस लिया।',
      es: 'Tras la matanza de 1099, Saladino recuperó Jerusalén en 1187 con notable moderación.',
      ru: 'Спустя 88 лет после резни 1099 года Саладин вернул Иерусалим куда более сдержанно.',
      zh: '1099年十字军屠城88年后，萨拉丁于1187年以克制姿态收复耶路撒冷，令双方都铭记。',
      ar: 'بعد 88 عامًا من مجزرة عام 1099، استعاد صلاح الدين القدس بقدر أكبر كثيرًا من ضبط النفس.',
      fr: '88 ans après le massacre de 1099, Saladin reprit Jérusalem avec bien plus de retenue.',
      pt: '88 anos após o massacre de 1099, Saladino retomou Jerusalém com maior contenção.',
      de: '88 Jahre nach dem Massaker von 1099 nahm Saladin Jerusalem deutlich gemäßigter zurück.',
      ja: '1099年の虐殺から88年後、サラディンははるかに自制的にエルサレムを奪回した。',
      ko: '1099년 학살 88년 뒤 살라딘은 훨씬 절제된 태도로 예루살렘을 되찾았다.'
    },
    whyImportant: {
      bn: 'বিভক্ত মিশর ও সিরিয়াকে এক করে ক্রুসেড যুগের রাজনৈতিক মানচিত্র বদলে দেওয়া এবং যুদ্ধক্ষেত্রে কূটনৈতিক সৌজন্যের উদাহরণ তৈরি করা।',
      en: 'He ended fragmentation between Egypt and Syria, reversed Crusader dominance in 1187, and helped define medieval norms of chivalry and truce-making.',
      hi: 'उन्होंने मिस्र और सीरिया को जोड़कर क्रुसेड युग का रुख बदला और युद्ध में कूटनीतिक शिष्टाचार दिखाया।',
      es: 'Unió Egipto y Siria, cambió el curso de las Cruzadas y destacó por su diplomacia.',
      ru: 'Объединив Египет и Сирию, он изменил ход крестовых походов.',
      zh: '他统一埃及与叙利亚，扭转十字军局势，并树立了战时外交礼仪的典范。',
      ar: 'وحّد مصر والشام، وغيّر مسار الحروب الصليبية، وقدّم مثالًا للدبلوماسية وقت الحرب.',
      fr: 'Il unit Égypte et Syrie, changea le cours des croisades et marqua les esprits par sa diplomatie.',
      pt: 'Uniu Egito e Síria, mudou o rumo das Cruzadas e marcou pela diplomacia.',
      de: 'Er einte Ägypten und Syrien und prägte mittelalterliche Vorstellungen von Ritterlichkeit.',
      ja: 'エジプトとシリアを統合し、十字軍時代の流れを変えた。',
      ko: '이집트와 시리아를 통합해 십자군 전쟁의 흐름을 바꾸었다.'
    },
    lifeStory: {
      bn: '১১৩৭/৩৮ সালে তিকরিতে (বর্তমান ইরাক) এক কুর্দি পরিবারে জন্ম। ১১৬৯ সালে মিশরের উজির এবং ১১৭১ সালে আইয়ুবি শাসন প্রতিষ্ঠা করেন।\n\n১১৮৭ সালে হাত্তিনের যুদ্ধে জয়ী হয়ে জেরুজালেম পুনরুদ্ধার করেন। তৃতীয় ক্রুসেডে ইংল্যান্ডের রাজা রিচার্ডের সাথে ১১৯২ সালে যুদ্ধবিরতি চুক্তি করেন এবং পরের বছর দামেস্কে মৃত্যুবরণ করেন।',
      en: 'Born around 1137 in Tikrit (modern Iraq) to a Kurdish family, he rose through Zangid service to rule Egypt by 1171 and unite Syria soon after.\n\nHe defeated the Crusader army at Hattin (1187), negotiated the 1192 truce with Richard the Lionheart, and died in Damascus in 1193.',
      hi: '1137 के आसपास तिकरित के कुर्द परिवार में जन्मे; 1171 में मिस्र और फिर सीरिया पर अधिकार किया।\n\n1187 में हत्तिन जीतकर यरुशलम लिया, 1192 में राजा रिचर्ड से समझौता किया और 1193 में दमिश्क में निधन हुआ।',
      es: 'Nació hacia 1137 en Tikrit en una familia kurda y unió Egipto y Siria.\n\nVenció en Hattin (1187), pactó con Ricardo Corazón de León (1192) y murió en Damasco (1193).',
      ru: 'Родился около 1137 г. в Тикрите, объединил Египет и Сирию.\n\nПобедил при Хаттине (1187), заключил мир с Ричардом (1192) и умер в Дамаске (1193).',
      zh: '约1137年生于提克里特的库尔德家庭，1171年掌控埃及并统一叙利亚。\n\n1187年赢得哈丁战役，1192年与狮心王理查停战，1193年卒于大马士革。',
      ar: 'وُلد نحو 1137 م في تكريت لأسرة كردية، وحكم مصر عام 1171 ثم وحّد الشام.\n\nانتصر في حطين (1187)، وعقد صلح 1192 مع ريتشارد، وتوفي في دمشق عام 1193 م.',
      fr: 'Né vers 1137 à Tikrit, il unit l’Égypte (1171) et la Syrie.\n\nVainqueur à Hattin (1187), il signa une trêve avec Richard Cœur de Lion (1192) et mourut à Damas (1193).',
      pt: 'Nascido em Tikrit por volta de 1137, uniu Egito e Síria.\n\nVenceu em Hattin (1187), negociou trégua com Ricardo I (1192) e morreu em Damasco (1193).',
      de: 'Um 1137 in Tikrit geboren, einte er Ägypten und Syrien.\n\nSieger von Hattin (1187), schloss 1192 Frieden mit Richard Löwenherz und starb 1193 in Damaskus.',
      ja: '1137年頃ティクリートのクルド人家庭に生まれ、エジプトとシリアを統合した。\n\n1187年ヒッティーンで勝ち、1192年リチャード1世と休戦し、1193年ダマスカスで没した。',
      ko: '1137년경 티크리트 쿠르드 가문에서 태어나 이집트와 시리아를 통합했다.\n\n1187년 하틴 승리, 1192년 리처드 1세와 휴전 후 1193년 다마스쿠스에서 사망했다.'
    },
    worldview: {
      bn: 'ঐক্য ও কৌশল ছাড়া দীর্ঘমেয়াদি সংগ্রাম জেতা যায় না; আর বিজয়ীর দায়িত্ব প্রতিহিংসা নয়, স্থিতিশীল শান্তি ফেরানো।',
      en: 'Unity and diplomacy matter as much as battlefield skill; victory should restore order rather than endless revenge.',
      hi: 'एकता और कूटनीति युद्ध-कौशल जितनी ही ज़रूरी हैं।',
      es: 'La unidad y la diplomacia valen tanto como la batalla.',
      ru: 'Единство и дипломатия важны не меньше военной силы.',
      zh: '团结与外交同战场胜负一样关键。',
      ar: 'الوحدة والدبلوماسية لا تقلان أهمية عن القوة العسكرية.',
      fr: 'Unité et diplomatie comptent autant que la bataille.',
      pt: 'União e diplomacia valem tanto quanto a força militar.',
      de: 'Einheit und Diplomatie zählen so viel wie militärische Stärke.',
      ja: '団結と外交は戦場での強さと同じくらい重要である。',
      ko: '단결과 외교는 전투력만큼이나 중요하다.'
    },
    signatureWorks: {
      bn: ['কায়রোর সিটাডেল (দুর্গ)', 'হাত্তিনের বিজয় ও ১১৯২ সালের রামলা চুক্তি'],
      en: ['Citadel of Cairo', 'Battle of Hattin and 1192 Truce of Ramla'],
      hi: ['काहिरा का किला', 'हत्तिन विजय और 1192 का समझौता'],
      es: ['Ciudadela de El Cairo', 'Hattin y la tregua de 1192'],
      ru: ['Каирская цитадель', 'Хаттин и перемирие 1192 г.'],
      zh: ['开罗萨拉丁城堡', '哈丁战役与1192年停战协议'],
      ar: ['قلعة صلاح الدين بالقاهرة', 'حطين وصلح الرملة 1192'],
      fr: ['Citadelle du Caire', 'Hattin et la trêve de 1192'],
      pt: ['Cidadela do Cairo', 'Hattin e a trégua de 1192'],
      de: ['Zitadelle von Kairo', 'Hattin und Waffenstillstand 1192'],
      ja: ['カイロのシタデル', 'ヒッティーン戦と1192年休戦'],
      ko: ['카이로 성채', '하틴 전투와 1192년 휴전']
    },
    societalImpact: {
      bn: 'মাদ্রাসা, হাসপাতাল ও প্রতিরক্ষা স্থাপনার পাশাপাশি ইউরোপীয় সাহিত্যেও তিনি শ্রদ্ধেয় প্রতিপক্ষের প্রতীক হয়ে ওঠেন।',
      en: 'He funded colleges and hospitals in Egypt and Syria and became an enduring symbol of honorable rivalry in European literature.',
      hi: 'उन्होंने मदरसे व अस्पताल बनवाए और यूरोपीय साहित्य में भी सम्मानित प्रतिद्वंद्वी बने।',
      es: 'Financió escuelas y hospitales y fue recordado con respeto en Europa.',
      ru: 'Строил школы и больницы и остался уважаемым образом даже в Европе.',
      zh: '他兴建学院与医院，并在欧洲文学中成为受人敬重的对手形象。',
      ar: 'أسس المدارس والمشافي وظل رمزًا للخصم النبيل في الأدب الأوروبي.',
      fr: 'Il finança écoles et hôpitaux et devint un modèle d’adversaire respecté en Europe.',
      pt: 'Apoiou escolas e hospitais e tornou-se símbolo de rival honrado na Europa.',
      de: 'Er förderte Schulen und Spitäler und blieb auch in Europa geachtet.',
      ja: '学院や病院を支援し、ヨーロッパ文学でも敬意ある好敵手として描かれた。',
      ko: '학교와 병원을 세웠고 유럽 문학에서도 존경받는 적수로 남았다.'
    },
    relevanceToday: {
      bn: 'সংঘাতের সময়ও মানবিকতা ও চুক্তির মর্যাদা বজায় রাখা যে সম্ভব—তাঁর জীবন সেই উদাহরণ মনে করিয়ে দেয়।',
      en: 'His life shows how keeping agreements and limiting revenge can remain possible even in bitter conflicts.',
      hi: 'संघर्ष के बीच भी समझौते का सम्मान और संयम संभव है—यही उनकी सीख है।',
      es: 'Muestra que cumplir acuerdos y moderar la venganza es posible en guerra.',
      ru: 'Напоминает, что сдержанность и соблюдение договоров возможны даже в войне.',
      zh: '提醒人们即使在激烈冲突中，信守协议与克制复仇仍属可能。',
      ar: 'يذكّرنا بأن الالتزام بالعهود وضبط الانتقام ممكن حتى في أشد الصراعات.',
      fr: 'Il rappelle qu’honorer sa parole reste possible même en guerre.',
      pt: 'Lembra que cumprir acordos é possível mesmo em conflitos duros.',
      de: 'Erinnert daran, dass Maß und Vertragstreue selbst im Krieg möglich sind.',
      ja: '激しい対立の中でも約束を守り復讐を抑える大切さを示す。',
      ko: '치열한 갈등 속에서도 약속을 지키고 보복을 절제할 수 있음을 일깨운다.'
    },
    controversySummary: {
      bn: 'মুসলিম প্রতিদ্বন্দ্বীদের বিরুদ্ধে যুদ্ধ, হাত্তিনের পর টেম্পলার বন্দিদের মৃত্যুদণ্ড এবং জেরুজালেমে মুক্তিপণ দিতে না পারা দরিদ্রদের দাসত্বে পাঠানো তাঁর শাসনকালের সমালোচিত দিক।',
      en: 'Critics note his wars against rival Muslim states, executions of captive knights after Hattin, and enslavement of Jerusalem residents unable to pay ransom.',
      hi: 'मुस्लिम प्रतिद्वंद्वियों से युद्ध, हत्तिन के बाद कैदियों को मृत्युदंड और गरीबों की दासता आलोचना के विषय हैं।',
      es: 'Se le critican guerras contra musulmanes, ejecuciones tras Hattin y esclavización de insolventes.',
      ru: 'Критикуются войны с мусульманами, казни после Хаттина и порабощение бедняков.',
      zh: '与穆斯林对手开战、哈丁战后处决骑士以及无力赎身者沦为奴隶均受批评。',
      ar: 'تُنتقد حروبه مع خصوم مسلمين وإعدام الأسرى بعد حطين واسترقاق العاجزين عن الفدية.',
      fr: 'On lui reproche ses guerres internes, des exécutions après Hattin et la mise en esclavage de pauvres.',
      pt: 'Criticados seus conflitos internos, execuções após Hattin e escravização de pobres.',
      de: 'Kritisiert werden Kriege gegen Muslime, Hinrichtungen nach Hattin und Versklavung Mittelloser.',
      ja: '同胞同士の戦いやヒッティーン後の処刑、身代金を払えない住民の奴隷化が批判される。',
      ko: '무슬림 경쟁자와의 전쟁, 하틴 이후 처형, 몸값을 못 낸 주민의 노예화가 비판받는다.'
    },
    timeline: [
      { year: '1171 CE', event: { bn: 'ফাতেমিয় শাসনের পর মিশরের নিয়ন্ত্রণ নেন।', en: 'Takes control of Egypt after the Fatimid caliphate ends.', hi: 'मिस्र का नियंत्रण संभाला।', es: 'Asume el control de Egipto.', ru: 'Берёт власть в Египте.', zh: '掌控埃及并建立阿尤布政权。', ar: 'يتولى حكم مصر بعد الفاطميين.', fr: 'Prend le contrôle de l’Égypte.', pt: 'Assume o controle do Egito.', de: 'Übernimmt Ägypten.', ja: 'エジプトを掌握。', ko: '이집트 정권을 장악.' } },
      { year: '1187 CE', event: { bn: 'হাত্তিনের যুদ্ধে জয়ী হয়ে জেরুজালেম পুনরুদ্ধার করেন।', en: 'Wins Battle of Hattin and recaptures Jerusalem.', hi: 'हत्तिन युद्ध जीता और यरुशलम वापस लिया।', es: 'Vence en Hattin y recupera Jerusalén.', ru: 'Побеждает при Хаттине и берёт Иерусалим.', zh: '赢得哈丁战役并收复耶路撒冷。', ar: 'ينتصر في حطين ويستعيد القدس.', fr: 'Vainc à Hattin et reprend Jérusalem.', pt: 'Vence em Hattin e retoma Jerusalém.', de: 'Siegt bei Hattin und nimmt Jerusalem.', ja: 'ヒッティーンで勝ちエルサレム奪回。', ko: '하틴 승리 후 예루살렘 수복.' } },
      { year: '1192–1193 CE', event: { bn: 'রাজা রিচার্ডের সাথে যুদ্ধবিরতি চুক্তি ও দামেস্কে মৃত্যু।', en: 'Signs truce with Richard I (1192); dies in Damascus (1193).', hi: '1192 में रिचर्ड से समझौता और 1193 में दमिश्क में निधन।', es: 'Tregua con Ricardo (1192); muere en Damasco (1193).', ru: 'Мир с Ричардом (1192); смерть в Дамаске (1193).', zh: '与理查一世停战（1192），卒于大马士革（1193）。', ar: 'صلح الرملة (1192) ووفاته في دمشق (1193).', fr: 'Trêve avec Richard (1192) ; mort à Damas (1193).', pt: 'Trégua com Ricardo (1192); morre em Damasco (1193).', de: 'Waffenstillstand (1192); Tod in Damaskus (1193).', ja: '1192年休戦、1193年ダマスカスで死去。', ko: '1192년 휴전, 1193년 다마스쿠스 사망.' } }
    ],
    lessonsLearned: {
      bn: ['যুদ্ধের চেয়ে কূটনীতি ও চুক্তির মর্যাদা দীর্ঘস্থায়ী শান্তি আনে।', 'আত্মসংযম প্রতিপক্ষের কাছেও সম্মান অর্জন করতে সাহায্য করে।'],
      en: ['Diplomacy can settle what force alone cannot.', 'Restraint earns lasting respect even from rivals.'],
      hi: ['कूटनीति और संयम बल से अधिक सम्मान दिलाते हैं।', 'विरोधियों के प्रति मर्यादा शांति में सहायक है।'],
      es: ['La diplomacia logra lo que la fuerza no puede.', 'La moderación gana respeto hasta del rival.'],
      ru: ['Дипломатия достигает того, чего не даёт сила.', 'Сдержанность вызывает уважение даже у врага.'],
      zh: ['外交常能解决武力无法解决的难题。', '克制即使在对手面前也能赢得尊重。'],
      ar: ['الدبلوماسية تحقق ما تعجز عنه القوة وحدها.', 'ضبط النفس يكسب احترام الخصم قبل الصديق.'],
      fr: ['La diplomatie réussit là où la force s’épuise.', 'La retenue force le respect de l’adversaire.'],
      pt: ['A diplomacia resolve o que a força não alcança.', 'A contenção conquista respeito até do rival.'],
      de: ['Diplomatie erreicht, woran bloße Gewalt scheitert.', 'Maßhalten bringt Achtung sogar beim Gegner.'],
      ja: ['武力だけで解決しないことも外交なら動かせる。', '自制心は敵からさえ敬意を引き出す。'],
      ko: ['힘만으로 풀리지 않는 일도 외교로 풀 수 있다.', '절제는 적에게서도 오래가는 존경을 이끌어 낸다.']
    },
    relatedPeople: {
      bn: ['উমর ইবনুল খাত্তাব (রা.)', 'প্রথম সুলেমান (অটোমান)'],
      en: ['Umar ibn al-Khattab', 'Suleiman the Magnificent'],
      hi: ['उमर इब्न अल-खत्ताब (रज़ि.)', 'सुलेमान प्रथम (ऑटोमन)'],
      es: ['Umar ibn al-Jattab', 'Solimán el Magnífico'],
      ru: ['Умар ибн аль-Хаттаб', 'Сулейман Великолепный'],
      zh: ['欧麦尔·本·哈塔卜', '苏莱曼大帝'],
      ar: ['عمر بن الخطاب رضي الله عنه', 'سليمان القانوني'],
      fr: ['Omar ibn al-Khattâb', 'Soliman le Magnifique'],
      pt: ['Umar ibn al-Khattab', 'Solimão, o Magnífico'],
      de: ['Umar ibn al-Chattab', 'Süleyman der Prächtige'],
      ja: ['ウマル・イブン・ハッターブ', 'スレイマン1世'],
      ko: ['우마르 이븐 알카타브', '쉴레이만 1세']
    },
    relatedBooks: {
      bn: ['Saladin: The Sultan Who Vanquished the Crusaders'],
      en: ['Saladin by John Man'],
      hi: ['सलाउद्दीन की जीवनी'],
      es: ['Saladino — biografía histórica'],
      ru: ['Саладин — историческая биография'],
      zh: ['《萨拉丁传》'],
      ar: ['سيرة صلاح الدين الأيوبي'],
      fr: ['Saladin — biographie historique'],
      pt: ['Saladino — biografia histórica'],
      de: ['Saladin — Biografie'],
      ja: ['『サラディン伝』'],
      ko: ['『살라딘 평전』']
    },
    relatedTopics: {
      bn: ['ক্রুসেড', 'জেরুজালেম', 'আইয়ুবি রাজবংশ'],
      en: ['Crusades', 'Jerusalem', 'Ayyubid Dynasty'],
      hi: ['क्रुसेड', 'यरुशलम', 'अय्यूबी वंश'],
      es: ['Cruzadas', 'Jerusalén', 'Dinastía ayubí'],
      ru: ['Крестовые походы', 'Иерусалим', 'Айюбиды'],
      zh: ['十字军东征', '耶路撒冷', '阿尤布王朝'],
      ar: ['الحروب الصليبية', 'القدس', 'الدولة الأيوبية'],
      fr: ['Croisades', 'Jérusalem', 'Dynastie ayyoubide'],
      pt: ['Cruzadas', 'Jerusalém', 'Dinastia aiúbida'],
      de: ['Kreuzzüge', 'Jerusalem', 'Ayyubiden'],
      ja: ['十字軍', 'エルサレム', 'アイユーブ朝'],
      ko: ['십자군 전쟁', '예루살렘', '아이유브 왕조']
    },
    sources: [
      { title: 'Saladin — Sultan of Egypt and Syria', authorOrOrg: 'Encyclopædia Britannica', url: 'https://www.britannica.com/biography/Saladin', verifiedDate: VDATE, note: { bn: 'হাত্তিন, জেরুজালেম ও রামলা চুক্তি যাচাইকৃত।', en: 'Verified Hattin, Jerusalem, and truce facts.' } },
      { title: 'Saladin — Overview', authorOrOrg: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Saladin', verifiedDate: VDATE, note: { bn: 'যুদ্ধবন্দি ও মুক্তিপণ-সংক্রান্ত সমালোচনা যাচাইকৃত।', en: 'Cross-checked balanced assessments.' } }
    ]
  },

  'pers-akbar': {
    archetype: 'political_leader',
    isLiving: false,
    openingHook: {
      bn: 'মাত্র ১৩ বছর বয়সে সিংহাসনে বসেছিলেন এমন এক বালক, যিনি জীবনে কোনো দিন অক্ষর চেনেননি—অথচ তাঁর রাজসভায় প্রতি সপ্তাহে হিন্দু, মুসলিম, জৈন, খ্রিস্টান ও পার্সি পণ্ডিতেরা একসাথে বসে ধর্ম ও জীবন নিয়ে আলোচনা করতেন। তিনি সম্রাট আকবর।',
      en: 'He became Mughal emperor at thirteen and never learned to read. Still, he built a rich library. He invited Hindu, Muslim, Jain, Christian, and Zoroastrian thinkers to debate under one roof.',
      hi: '13 वर्ष की आयु में सम्राट बने अकबर निरक्षर थे, फिर भी उनके दरबार में हिंदू, मुस्लिम, जैन, ईसाई और पारसी विद्वान एक साथ संवाद करते थे।',
      es: 'Subió al trono a los trece años sin saber leer, pero reunió a sabios hindúes, musulmanes, jainas, cristianos y zoroastrianos a debatir juntos.',
      ru: 'Он взошёл на трон в 13 лет, не умея читать, но собирал на диспуты индуистских, мусульманских, христианских и джайнских мудрецов.',
      zh: '他十三岁登基、终生未识字，却藏书丰富，并邀请印度教、伊斯兰教、耆那教、基督教与琐罗亚斯德教学者同堂辩论。',
      ar: 'اعتلى العرش في الثالثة عشرة ولم يتعلم القراءة، لكنه جمع علماء الهندوس والمسلمين والجاينيين والمسيحيين للحوار تحت سقف واحد.',
      fr: 'Monté sur le trône à 13 ans sans savoir lire, il réunit pourtant des savants hindous, musulmans, jaïns, chrétiens et zoroastriens.',
      pt: 'Subiu ao trono aos treze anos sem saber ler, mas reuniu sábios hindus, muçulmanos, jainas, cristãos e zoroastrianos.',
      de: 'Mit 13 Jahren Kaiser und Analphabet, lud er dennoch hinduistische, muslimische, jainistische und christliche Gelehrte zu Gesprächen ein.',
      ja: '13歳で即位し読み書きができなかったが、ヒンドゥー・イスラーム・ジャイナ・キリスト教徒の学者を招いて討論させた。',
      ko: '13세에 즉위해 글을 몰랐지만 힌두·무슬림·자이나·기독교 학자들을 한자리에 불러 토론하게 했다.'
    },
    whyImportant: {
      bn: 'বহু ধর্ম ও জাতির দক্ষিণ এশিয়ায় কর-সংস্কার, দক্ষ প্রশাসন ও পারস্পরিক সহাবস্থান নীতির মাধ্যমে তিনি মুঘল সাম্রাজ্যকে দৃঢ় ভিত্তির ওপর দাঁড় করান।',
      en: 'He consolidated Mughal rule across northern and central India by pairing revenue reform with pragmatic inclusion.',
      hi: 'कर सुधार और समावेशी नीतियों से उन्होंने मुगल साम्राज्य को मजबूत आधार दिया।',
      es: 'Consolidó el Imperio mogol uniendo reforma fiscal e inclusión práctica.',
      ru: 'Он укрепил империю Моголов через налоговую реформу и политику включения.',
      zh: '他通过税制改革与务实包容政策，为莫卧儿帝国奠定了强盛基础。',
      ar: 'رسّخ حكم المغول عبر إصلاح الضرائب وسياسة إدماج عملية.',
      fr: 'Il consolida l’empire en alliant réforme fiscale et ouverture religieuse.',
      pt: 'Consolidou o império unindo reforma fiscal e inclusão.',
      de: 'Er festigte das Reich durch Steuerreformen und kluge Einbindung.',
      ja: '税制改革と実利的な包摂政策によってムガル帝国の基盤を固めた。',
      ko: '세제 개혁과 포용 정책으로 무굴 제국의 기틀을 단단히 다졌다.'
    },
    lifeStory: {
      bn: '১৫৪২ সালে সিন্ধুর অমরকোটে জন্ম। ১৫৫৬ সালে পিতা হুমায়ুনের মৃত্যুর পর দ্বিতীয় পানিপথের যুদ্ধে জয়ী হয়ে তিনি শাসন শুরু করেন।\n\nপরবর্তী প্রায় ৫০ বছরের শাসনে তিনি বাংলা থেকে গুজরাট পর্যন্ত সাম্রাজ্য বিস্তৃত করেন, জিজিয়া কর বিলোপ করেন এবং শিল্প-সংস্কৃতির পৃষ্ঠপোষকতা দেন। ১৬০৫ সালে তাঁর মৃত্যু হয়।',
      en: 'Born in 1542, he succeeded Humayun in 1556. That same year, he won the Second Battle of Panipat.\n\nOver nearly fifty years, he expanded across Gujarat, Bengal, and northern India. He reformed land taxes under Todar Mal and abolished the jizya tax. He died in 1605.',
      hi: '1542 में जन्मे और 1556 में पानीपत की दूसरी लड़ाई जीतकर शासन संभाला।\n\nलगभग 50 वर्ष में गुजरात से बंगाल तक विस्तार किया, जज़िया हटाया और 1605 में निधन हुआ।',
      es: 'Nacido en 1542, venció en Panipat en 1556.\n\nGobernó casi 50 años uniendo Gujarat y Bengala, abolió la yizia y murió en 1605.',
      ru: 'Родился в 1542 г., в 1556 г. победил при Панипате.\n\nЗа почти 50 лет присоединил Гуджарат и Бенгалию, отменил джизью и умер в 1605 г.',
      zh: '1542年生，1556年赢得第二次帕尼帕特战役。\n\n在位近50年，扩张至古吉拉特与孟加拉，推行税改与宽容政策，1605年逝世。',
      ar: 'وُلد عام 1542 وتولى الحكم عام 1556 بعد معركة بانيبات الثانية.\n\nامتد حكمه قرابة خمسين عامًا، ألغى فيها الجزية وأصلح الضرائب وتوفي عام 1605 م.',
      fr: 'Né en 1542, il régna dès 1556 après Panipat.\n\nEn près de 50 ans, il intégra le Gujarat et le Bengale, abolit la jizya et mourut en 1605.',
      pt: 'Nascido em 1542, assumiu em 1556 após Panipat.\n\nEm quase 50 anos integrou Gujarat e Bengala, aboliu a jizya e morreu em 1605.',
      de: '1542 geboren, siegte er 1556 bei Panipat.\n\nFast 50 Jahre lang einte er Gujarat und Bengalen, schaffte die Dschizya ab und starb 1605.',
      ja: '1542年生まれ。1556年に第二次パーニーパットの戦いで勝ち即位。\n\n約50年にわたりグジャラートやベンガルを併合し、1605年に没した。',
      ko: '1542년 출생, 1556년 제2차 파니파트 전투 승리 후 즉위.\n\n약 50년간 구자라트와 벵골을 통합하고 지즈야를 폐지했으며 1605년 사망했다.'
    },
    worldview: {
      bn: '"সুলহ-ই-কুল" বা সবার সাথে শান্তি—ভিন্ন ধর্মের মানুষকে শত্রু নয়, একই রাষ্ট্রের নাগরিক হিসেবে দেখা।',
      en: '"Sulh-i Kul" (peace with all)—treating subjects of different faiths as partners in one state.',
      hi: '"सुलह-ए-कुल" (सबके साथ शांति)—सभी धर्मों के लोगों को समान नागरिक मानना।',
      es: '«Sulh-i Kul» (paz con todos): integrar distintas fes bajo un mismo Estado.',
      ru: '«Сульх-и куль» (мир со всеми) — уважать подданных разных вер.',
      zh: '“万众和平”（Sulh-i Kul）：让不同信仰的臣民共同服务国家。',
      ar: '«الصلح مع الجميع»: اعتبار أتباع الديانات المختلفة شركاء في دولة واحدة.',
      fr: '« Sulh-i Kul » (paix avec tous) : unir des croyances diverses dans un même État.',
      pt: '«Sulh-i Kul» (paz com todos): incluir diferentes fés no mesmo Estado.',
      de: '„Sulh-i Kul“ (Frieden mit allen): verschiedene Glauben im Staat verbinden.',
      ja: '「万人との和合」—異なる信仰の民を一つの国で共存させる考え。',
      ko: '‘모두와의 평화’ — 다른 신앙을 가진 백성도 함께 포용하는 시각.'
    },
    signatureWorks: {
      bn: ['ফতেহপুর সিকরি (ইউনেস্কো বিশ্ব ঐতিহ্য)', 'মনসবদারি ও রাজস্ব সংস্কার'],
      en: ['Fatehpur Sikri (UNESCO World Heritage)', 'Mansabdari and revenue systems'],
      hi: ['फतेहपुर सीकरी (UNESCO)', 'मनसबदारी व राजस्व सुधार'],
      es: ['Fatehpur Sikri (UNESCO)', 'Sistema mansabdari y fiscal'],
      ru: ['Фатехпур-Сикри (ЮНЕСКО)', 'Система мансабдари'],
      zh: ['法特赫布尔西格里（世界遗产）', '曼萨布达里官制与税制'],
      ar: ['فاتح بور سيكري (يونسكو)', 'نظام المنصبدارية والإصلاح المالي'],
      fr: ['Fatehpur-Sikri (UNESCO)', 'Système mansabdari et fiscalité'],
      pt: ['Fatehpur Sikri (UNESCO)', 'Sistema mansabdari e tributário'],
      de: ['Fatehpur Sikri (UNESCO)', 'Mansabdari- und Steuersystem'],
      ja: ['ファテープル・シークリー（世界遺産）', 'マンサブダーリー制と税制'],
      ko: ['파테푸르 시크리(유네스코)', '만사브다리 제도와 조세 개혁']
    },
    societalImpact: {
      bn: 'মুঘল চিত্রকলা, সংগীত ও স্থাপত্যে ভারতীয় এবং পারস্য শৈলীর মেলবন্ধন তাঁর সময়েই পূর্ণতা লাভ করে।',
      en: 'His court fused Persian, Central Asian, and Indian styles in architecture, painting, and music.',
      hi: 'उनके दरबार में फारसी और भारतीय कला, संगीत व स्थापत्य का सुंदर मेल हुआ।',
      es: 'Fusionó tradiciones persas e indias en arquitectura, pintura y música.',
      ru: 'Объединил персидские и индийские традиции в искусстве и архитектуре.',
      zh: '融合波斯与印度传统，促成莫卧儿绘画、音乐与建筑的繁荣。',
      ar: 'مزج بين التقاليد الفارسية والهندية في العمارة والرسم والموسيقى.',
      fr: 'Sa cour mêla les styles persans et indiens dans les arts.',
      pt: 'Sua corte fundiu estilos persas e indianos nas artes.',
      de: 'Sein Hof verband persische und indische Traditionen in Kunst und Bau.',
      ja: 'ペルシアとインドの様式が融合し、建築・絵画・音楽が栄えた。',
      ko: '페르시아와 인도의 양식이 어우러져 건축·회화·음악이 꽃피웠다.'
    },
    relevanceToday: {
      bn: 'নানা ধর্ম ও ভাষার দেশে শান্তিপূর্ণ সহাবস্থানের বাস্তব গুরুত্ব আজও আকবরের নীতিতে প্রতিফলিত হয়।',
      en: 'In diverse societies today, his abolition of discriminatory taxes and openness to dialogue remain widely discussed.',
      hi: 'विविध समाज में भेदभावपूर्ण कर हटाना और संवाद को बढ़ावा देना आज भी प्रासंगिक है।',
      es: 'En sociedades diversas, su apertura al diálogo sigue siendo muy citada.',
      ru: 'В многообразных обществах его опыт диалога остаётся актуальным.',
      zh: '在多元社会中，他取消歧视性税收与鼓励对话的做法至今仍常被讨论。',
      ar: 'في المجتمعات المتنوعة اليوم، يظل إلغاء الضرائب التمييزية والحوار محل تقدير.',
      fr: 'Dans les sociétés plurielles, son ouverture au dialogue reste une référence.',
      pt: 'Em sociedades diversas, sua abertura ao diálogo segue relevante.',
      de: 'In vielfältigen Gesellschaften bleibt seine Offenheit für Dialog aktuell.',
      ja: '多様な社会において差別的な税の廃止と対話重視の姿勢は今も注目される。',
      ko: '다양한 사회에서 차별적 세금 폐지와 대화 중시는 오늘날에도 자주 언급된다.'
    },
    controversySummary: {
      bn: '১৫৬৮ সালে চিতোরগড়ের গণহত্যা এবং তাঁর "দীন-ই ইলাহি" ধর্মীয় পরীক্ষা নিয়ে রক্ষণশীল আলেমদের আপত্তি—উভয়ই ইতিহাসে আলোচিত।',
      en: 'Balanced histories note both the 1568 Chittorgarh massacre and orthodox Muslim opposition to his Din-i Ilahi circle.',
      hi: '1568 का चित्तौड़गढ़ नरसंहार और दीन-ए-इलाही पर विवाद इतिहास में दर्ज हैं।',
      es: 'Se señalan la matanza de Chittorgarh (1568) y la oposición al Din-i Ilahi.',
      ru: 'Отмечаются резня в Читторгархе (1568) и критика Дин-и илахи.',
      zh: '1568年奇托尔加尔屠杀以及正统派对其“神圣宗教”的反对均为史学争议点。',
      ar: 'تُسجل كتب التاريخ مذبحة شيتورغار (1568) ومعارضة العلماء للدين الإلهي.',
      fr: 'Les historiens rappellent le massacre de Chittorgarh (1568) et l’opposition au Din-i Ilahi.',
      pt: 'Historiadores destacam o massacre de Chittorgarh (1568) e a oposição ao Din-i Ilahi.',
      de: 'Historiker nennen das Massaker von Chittorgarh (1568) und Kritik an Din-i Ilahi.',
      ja: '1568年のチットールガル虐殺とディーネ・イラーヒーへの反発が記録される。',
      ko: '1568년 치토르가르 학살과 ‘딘이 일라히’에 대한 반발이 함께 기록된다.'
    },
    timeline: [
      { year: '1556 CE', event: { bn: '১৩ বছর বয়সে সিংহাসনে আরোহণ ও পানিপথের দ্বিতীয় যুদ্ধে জয়।', en: 'Takes throne at age thirteen and wins Second Battle of Panipat.', hi: '13 वर्ष की आयु में गद्दी और पानीपत विजय।', es: 'Sube al trono y vence en Panipat.', ru: 'Восходит на трон и побеждает при Панипате.', zh: '十三岁即位并赢第二次帕尼帕特战役。', ar: 'يتولى العرش وينتصر في بانيبات الثانية.', fr: 'Monte sur le trône et vainc à Panipat.', pt: 'Assume o trono e vence em Panipat.', de: 'Thronbesteigung und Sieg bei Panipat.', ja: '13歳で即位しパーニーパット戦に勝利。', ko: '13세에 즉위해 파니파트 전투 승리.' } },
      { year: '1564 CE', event: { bn: 'অমুসলিমদের ওপর থেকে জিজিয়া কর বিলোপ করেন।', en: 'Abolishes the jizya poll tax on non-Muslims.', hi: 'जज़िया कर समाप्त किया।', es: 'Abole el impuesto yizia.', ru: 'Отменяет налог джизья.', zh: '废除人头税（吉兹亚）。', ar: 'يلغي الجزية عن غير المسلمين.', fr: 'Abolit la jizya.', pt: 'Abole o imposto jizya.', de: 'Schafft die Dschizya ab.', ja: 'ジズヤ税を廃止。', ko: '지즈야 세금 폐지.' } },
      { year: '1605 CE', event: { bn: 'আগ্রায় মৃত্যুবরণ ও সিকান্দ্রায় সমাহিত।', en: 'Dies at Agra; buried at Sikandra.', hi: 'आगरा में निधन और सिकंदरा में दफन।', es: 'Muere en Agra y es sepultado en Sikandra.', ru: 'Умирает в Агре; похоронен в Сикандре.', zh: '卒于阿格拉，葬于西坎德拉。', ar: 'توفي في أغرا ودُفن في سيكاندرا.', fr: 'Meurt à Agra, inhumé à Sikandra.', pt: 'Morre em Agra e é enterrado em Sikandra.', de: 'Stirbt in Agra; bestattet in Sikandra.', ja: 'アーグラで死去しシカンドラに埋葬。', ko: '아그라에서 사망, 시칸드라에 안장.' } }
    ],
    lessonsLearned: {
      bn: ['নানা ধর্মের মানুষকে সমান সুযোগ দিলে রাষ্ট্র শক্তিশালী হয়।', 'অজানাকে জানার আগ্রহ একজন মানুষকে আনুষ্ঠানিক শিক্ষার বাইরেও প্রজ্ঞাবান করে।'],
      en: ['Inclusion strengthens diverse empires better than exclusion.', 'Lifelong curiosity matters more than formal schooling alone.'],
      hi: ['समावेशन विविध समाज को मज़बूत बनाता है।', 'जिज्ञासा औपचारिक शिक्षा से भी बड़ी ताकत है।'],
      es: ['La inclusión fortalece sociedades diversas.', 'La curiosidad vale más que los títulos formales.'],
      ru: ['Вовлечение разных народов укрепляет государство.', 'Любознательность важнее формального диплома.'],
      zh: ['包容比排斥更能凝聚多元国家。', '保持求知欲比学历本身更重要。'],
      ar: ['الإدماج يقوّي الدول المتنوعة أكثر من الإقصاء.', 'الفضول وحب التعلم يتجاوزان التعليم الرسمي وحده.'],
      fr: ['L’inclusion renforce mieux un pays pluriel que l’exclusion.', 'La curiosité compte plus que le seul diplôme.'],
      pt: ['Inclusão fortalece sociedades diversas.', 'Curiosidade vale mais que apenas títulos.'],
      de: ['Einbindung stärkt vielfältige Staaten mehr als Ausgrenzung.', 'Neugier zählt mehr als bloße Schulabschlüsse.'],
      ja: ['排除より包摂の方が多様な国を強くする。', '学び続ける好奇心は学歴以上の力になる。'],
      ko: ['배제보다 포용이 다양한 국가를 강하게 만든다.', '끊임없는 호기심은 학력보다 큰 힘이다.']
    },
    relatedPeople: {
      bn: ['প্রথম সুলেমান (অটোমান)', 'সাইরাস দ্য গ্রেট'],
      en: ['Suleiman the Magnificent', 'Cyrus the Great'],
      hi: ['सुलेमान प्रथम (ऑटोमन)', 'साइरस महान'],
      es: ['Solimán el Magnífico', 'Ciro el Grande'],
      ru: ['Сулейман Великолепный', 'Кир Великий'],
      zh: ['苏莱曼大帝', '居鲁士大帝'],
      ar: ['سليمان القانوني', 'كورش الكبير'],
      fr: ['Soliman le Magnifique', 'Cyrus le Grand'],
      pt: ['Solimão, o Magnífico', 'Ciro, o Grande'],
      de: ['Süleyman der Prächtige', 'Kyros der Große'],
      ja: ['スレイマン1世', 'キュロス2世'],
      ko: ['쉴레이만 1세', '키루스 대왕']
    },
    relatedBooks: {
      bn: ['Akbarnama — আবুল ফজল'],
      en: ['Akbarnama by Abu’l-Fazl'],
      hi: ['अकबरनामा — अबुल फ़ज़ल'],
      es: ['Akbarnama — Abu’l-Fazl'],
      ru: ['Акбар-наме — Абу-ль-Фазл'],
      zh: ['《阿克巴本纪》——阿布勒·法兹尔'],
      ar: ['أكبرنامه — أبو الفضل'],
      fr: ['Akbarnama — Abu’l-Fazl'],
      pt: ['Akbarnama — Abu’l-Fazl'],
      de: ['Akbarnama — Abu’l-Fazl'],
      ja: ['『アクバル・ナーマ』アブル・ファズル'],
      ko: ['『악바르나마』 아불 파즐']
    },
    relatedTopics: {
      bn: ['মুঘল সাম্রাজ্য', 'ধর্মীয় সহনশীলতা', 'ফতেহপুর সিকরি'],
      en: ['Mughal Empire', 'Religious Tolerance', 'Fatehpur Sikri'],
      hi: ['मुगल साम्राज्य', 'धार्मिक सहिष्णुता', 'फतेहपुर सीकरी'],
      es: ['Imperio mogol', 'Tolerancia religiosa', 'Fatehpur Sikri'],
      ru: ['Великие Моголы', 'Веротерпимость', 'Фатехпур-Сикри'],
      zh: ['莫卧儿帝国', '宗教宽容', '法特赫布尔西格里'],
      ar: ['إمبراطورية المغول', 'التسامح الديني', 'فاتح بور سيكري'],
      fr: ['Empire moghol', 'Tolérance religieuse', 'Fatehpur-Sikri'],
      pt: ['Império Mogol', 'Tolerância religiosa', 'Fatehpur Sikri'],
      de: ['Mogulreich', 'Religiöse Toleranz', 'Fatehpur Sikri'],
      ja: ['ムガル帝国', '宗教的寛容', 'ファテープル・シークリー'],
      ko: ['무굴 제국', '종교적 관용', '파테푸르 시크리']
    },
    sources: [
      { title: 'Akbar — Mughal Emperor', authorOrOrg: 'Encyclopædia Britannica', url: 'https://www.britannica.com/biography/Akbar', verifiedDate: VDATE, note: { bn: 'প্রশাসন, জিজিয়া বিলোপ ও দীন-ই ইলাহি যাচাইকৃত।', en: 'Verified reforms, jizya abolition, and Din-i Ilahi.' } },
      { title: 'Akbar — Overview', authorOrOrg: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Akbar', verifiedDate: VDATE, note: { bn: 'চিতোরগড় অবরোধ ও শিল্প-সাহিত্যের তথ্য যাচাইকৃত।', en: 'Cross-checked Chittorgarh and cultural patronage.' } }
    ]
  },

  'pers-suleiman': {
    archetype: 'political_leader',
    isLiving: false,
    openingHook: {
      bn: 'একই সময়ে যখন ইউরোপে ছিলেন শাসনকারী সম্রাট চার্লস পঞ্চম এবং ভারতে সম্রাট আকবর, তখন ইস্তাম্বুলে ৪৬ বছর ধরে এমন এক সুলতান শাসন করছিলেন যাঁকে ইউরোপ ডাকত "ম্যাগনিফিসেন্ট" আর নিজের প্রজারা ডাকত "কানুনি"—আইনপ্রণেতা। তিনি প্রথম সুলেমান।',
      en: 'Europeans called him "the Magnificent," while his own subjects knew him as "Kanuni"—the Lawgiver. For 46 years, Suleiman led the Ottoman Empire at its political and architectural height.',
      hi: 'यूरोप उन्हें "मैग्निफिसेंट" कहता था, पर उनकी प्रजा उन्हें "कानूनी" (विधि-निर्माता) कहती थी। 46 वर्षों तक सुलेमान ने ऑटोमन साम्राज्य का नेतृत्व किया।',
      es: 'Europa lo llamó «el Magnífico» y sus súbditos «Kanuni» (el Legislador). Reinó 46 años en la cúspide otomana.',
      ru: 'Европа звала его «Великолепным», а подданные — «Кануни» (Законодателем). Он правил Османской империей 46 лет.',
      zh: '欧洲称他为“大帝”，本国民众则尊其为“立法者”（卡努尼）。他掌舵奥斯曼帝国长达46年。',
      ar: 'أطلق عليه الأوروبيون «العظيم»، بينما عرفه شعبه بلقب «القانوني». قاد الدولة العثمانية 46 عامًا في أوج قوتها.',
      fr: 'L’Europe l’appela « le Magnifique » et ses sujets « Kanuni » (le Législateur). Il régna 46 ans.',
      pt: 'A Europa o chamou de «Magnífico» e seus súditos de «Kanuni» (o Legislador). Reinou por 46 anos.',
      de: 'Europa nannte ihn „den Prächtigen“, seine Untertanen „Kanuni“ (Gesetzgeber). Er regierte 46 Jahre lang.',
      ja: '欧州は「壮麗帝」、自国民は「立法帝（カーヌーニー）」と呼んだ。46年間オスマン帝国を率いた。',
      ko: '유럽은 ‘장엄한 자’로, 자국민은 ‘입법자(카누니)’로 불렀다. 46년간 오스만 제국을 이끌었다.'
    },
    whyImportant: {
      bn: 'অটোমান সাম্রাজ্যের আইনব্যবস্থা সংকলন, তিন মহাদেশে বিস্তৃত বাণিজ্য-শাসন এবং মিমার সিনানের স্থায়ী স্থাপত্যের পেছনে ছিল তাঁর নেতৃত্ব।',
      en: 'He codified Ottoman administrative law, secured Mediterranean and Middle Eastern trade routes, and funded some of Istanbul’s most enduring buildings.',
      hi: 'कानूनों के संकलन, तीन महाद्वीपों में विस्तार और मस्जिद-पुल जैसे निर्माणों ने उनके दौर को यादगार बनाया।',
      es: 'Codificó leyes, aseguró rutas comerciales y financió grandes obras de Mimar Sinan.',
      ru: 'Систематизировал законы, укрепил торговлю и поддержал строительство Мимара Синана.',
      zh: '他整编法典、拓展疆域并大力资助建筑师希南，塑造了奥斯曼经典面貌。',
      ar: 'دوّن القوانين السلطانية، ووسّع طرق التجارة، ورعى أبرز معالم إسطنبول المعمارية.',
      fr: 'Il codifia les lois, sécurisa le commerce et finança les chefs-d’œuvre de Sinan.',
      pt: 'Codificou leis, protegeu rotas comerciais e financiou obras de Mimar Sinan.',
      de: 'Er kodifizierte Recht, sicherte Handelswege und förderte die Werke von Sinan.',
      ja: '法典整備と交易路確保を進め、シナンによる名建築を残した。',
      ko: '법전을 정비하고 교역로를 확보했으며 시난의 건축 유산을 남겼다.'
    },
    lifeStory: {
      bn: '১৫২০ সালে পিতা প্রথম সেলিমের পর সুলতান হন। বেলগ্রেড, রোডস ও হাঙ্গেরির বড় অংশ জয় করেন এবং ১৫২৯ সালে ভিয়েনা অবরোধ করে ব্যর্থ হন।\n\nপূর্বে বাগদাদ ও ইরাক তাঁর অধীনে আসে। তিনি নৌবাহিনী শক্তিশালী করেন এবং ইস্তাম্বুলে সুলেমানিয়ে মসজিদসহ জেরুজালেমের প্রাচীর নির্মাণ করান। ১৫৬৬ সালে এক অভিযানে তাঁর মৃত্যু হয়।',
      en: 'Taking the throne in 1520, he captured Belgrade, Rhodes, and much of Hungary, though his 1529 siege of Vienna failed.\n\nEastward he added Baghdad and Mesopotamia. He died on campaign in Hungary in 1566.',
      hi: '1520 में सुल्तान बने; बेलग्रेड, रोड्स और हंगरी का बड़ा भाग जीता (1529 में वियना घेराबंदी असफल रही)।\n\nपूर्व में बगदाद जोड़ा और 1566 में हंगरी अभियान के दौरान निधन हुआ।',
      es: 'Accedió al trono en 1520, tomó Belgrado, Rodas y Hungría, aunque fracasó en Viena (1529).\n\nSumó Bagdad y murió en campaña en 1566.',
      ru: 'Стал султаном в 1520 г., взял Белград, Родос и часть Венгрии; осада Вены (1529) не удалась.\n\nПрисоединил Багдад и умер в походе в 1566 г.',
      zh: '1520年即位，夺取贝尔格莱德、罗得岛与匈牙利大部（1529年围攻维也纳未果）。\n\n东征纳入巴格达，1566年病逝于匈牙利军中。',
      ar: 'تولى الحكم عام 1520، وفتح بلغراد ورودس وجزءًا كبيرًا من المجر، وفشل حصار فيينا (1529).\n\nضم بغداد وتوفي أثناء حملة عسكرية عام 1566 م.',
      fr: 'Sultan en 1520, il prit Belgrade, Rhodes et la Hongrie, mais échoua devant Vienne (1529).\n\nIl annexa Bagdad et mourut en campagne en 1566.',
      pt: 'Sultão em 1520, tomou Belgrado, Rodes e a Hungria, mas falhou em Viena (1529).\n\nAnexou Bagdá e morreu em campanha em 1566.',
      de: 'Ab 1520 Sultan, nahm Belgrad, Rhodos und Teile Ungarns; scheiterte 1529 vor Wien.\n\nGewann Bagdad und starb 1566 auf einem Feldzug.',
      ja: '1520年に即位し、ベオグラード・ロードス・ハンガリーを獲得（1529年ウィーン包囲は失敗）。\n\nバグダッドも併合し、1566年の遠征中に死去した。',
      ko: '1520년 즉위해 베오그라드·로도스·헝가리를 얻었으나 1529년 빈 포위는 실패했다.\n\n바그다드를 편입했고 1566년 원정 중 사망했다.'
    },
    worldview: {
      bn: 'সাম্রাজ্যের শক্তি শুধু সেনাবাহিনীতে নয়, স্পষ্ট আইন ও ন্যায়সঙ্গত করব্যবস্থার ওপরও নির্ভর করে।',
      en: 'An empire endures through clear law codes, fair taxes, and civic building—not warfare alone.',
      hi: 'साम्राज्य केवल सेना से नहीं, स्पष्ट कानून और न्यायपूर्ण कर व्यवस्था से टिकता है।',
      es: 'Un imperio dura por leyes claras, tributos justos y obras públicas.',
      ru: 'Империя держится на ясных законах, налогах и строительстве.',
      zh: '帝国长存不仅靠兵力，也靠清晰法度、合理税收与公共建设。',
      ar: 'يدوم الملك بالقوانين الواضحة والضرائب العادلة والعمران، لا بالحرب وحدها.',
      fr: 'Un empire tient par la loi claire, l’impôt juste et les grands travaux.',
      pt: 'Um império se sustenta em leis claras, impostos justos e obras.',
      de: 'Ein Reich hält durch klares Recht, faire Steuern und Baukunst.',
      ja: '帝国は武力だけでなく、明確な法と公平な税、建築によって支えられる。',
      ko: '제국은 무력만이 아니라 명확한 법과 공정한 세제, 건축으로 지탱된다.'
    },
    signatureWorks: {
      bn: ['সুলেমানিয়ে মসজিদ (মিমার সিনান)', 'জেরুজালেমের প্রাচীর ও কানুন আইন-সংকলন'],
      en: ['Suleymaniye Mosque (by Mimar Sinan)', 'Rebuilt walls of Jerusalem and Kanun code'],
      hi: ['सुलेमानिए मस्जिद (मिमार सिनान)', 'यरुशलम की दीवारें और कानून संहिता'],
      es: ['Mezquita de Süleymaniye', 'Murallas de Jerusalén y código Kanun'],
      ru: ['Мечеть Сулеймание', 'Стены Иерусалима и свод Канун'],
      zh: ['苏莱曼尼耶清真寺', '耶路撒冷城墙与卡努恩法典'],
      ar: ['جامع السليمانية', 'أسوار القدس ومدونة القانون العثماني'],
      fr: ['Mosquée Süleymaniye', 'Remparts de Jérusalem et code Kanun'],
      pt: ['Mesquita de Süleymaniye', 'Muralhas de Jerusalém e código Kanun'],
      de: ['Süleymaniye-Moschee', 'Mauern Jerusalems und Kanun-Recht'],
      ja: ['スレイマニエ・モスク', 'エルサレム城壁とカーヌーン法典'],
      ko: ['쉴레이마니예 모스크', '예루살렘 성벽과 카눈 법전']
    },
    societalImpact: {
      bn: 'আইনি শৃঙ্খলা ও জেরুজালেম-ইস্তাম্বুলের স্থাপত্য নিদর্শনগুলো আজও প্রতিদিন লাখো মানুষ প্রত্যক্ষ করে।',
      en: 'Architectural landmarks built under his patronage still anchor the skylines of Istanbul and Jerusalem today.',
      hi: 'उनके काल की इमारतें आज भी इस्तांबुल और यरुशलम की पहचान हैं।',
      es: 'Sus obras siguen definiendo el paisaje de Estambul y Jerusalén.',
      ru: 'Памятники его эпохи до сих пор украшают Стамбул и Иерусалим.',
      zh: '他资助修建的建筑至今仍是伊斯坦布尔与耶路撒冷的地标。',
      ar: 'لا تزال معالم عهده المعمارية ترسم أفق إسطنبول والقدس حتى اليوم.',
      fr: 'Les monuments de son règne façonnent encore Istanbul et Jérusalem.',
      pt: 'Os monumentos de seu reinado ainda marcam Istambul e Jerusalém.',
      de: 'Seine Bauwerke prägen bis heute Istanbul und Jerusalem.',
      ja: '彼の時代の建築物は今もイスタンブールとエルサレムの景観を形づくる。',
      ko: '그의 시대에 세워진 건축물들은 오늘날에도 이스탄불과 예루살렘을 상징한다.'
    },
    relevanceToday: {
      bn: 'আইনের শাসন ও স্থাপত্য যেমন একটি যুগকে স্মরণীয় করে, তেমনি প্রাসাদের সন্দেহ ও ক্ষমতার দ্বন্দ্ব কীভাবে নিজের পরিবারকেই ধ্বংস করে—তাঁর জীবন তারও শিক্ষা দেয়।',
      en: 'His life pairs the promise of legal reform with a stark warning about how suspicion inside absolute rule destroys even close family.',
      hi: 'कानूनी सुधारों की ताकत और निरंकुश सत्ता के भीतर संदेह के खतरे—दोनों उनके जीवन से सीखने को मिलते हैं।',
      es: 'Combina el valor del derecho con el riesgo del recelo en el poder absoluto.',
      ru: 'Соединяет ценность закона с уроком об опасности подозрений у трона.',
      zh: '既体现法制建设的价值，也警示专制宫廷猜忌如何伤害亲信与骨肉。',
      ar: 'يجمع بين قيمة التقنين وتحذير قاسٍ من أثر الشك داخل الحكم المطلق.',
      fr: 'Il mêle la force du droit à la mise en garde contre la paranoïa du pouvoir absolu.',
      pt: 'Une a força da lei ao alerta sobre a suspeita no poder absoluto.',
      de: 'Verbindet den Wert des Rechts mit der Warnung vor Misstrauen an der Spitze.',
      ja: '法整備の意義と同時に、絶対権力の疑心暗鬼の危うさを伝える。',
      ko: '법 정비의 가치와 절대 권력 내부의 의심이 낳는 비극을 함께 보여 준다.'
    },
    controversySummary: {
      bn: 'দেভশিরমে (জোরপূর্বক কিশোর-নিয়োগ) ব্যবস্থা এবং ক্ষমতার আশঙ্কায় উজির ইব্রাহিম পাশা ও দুই পুত্র মুস্তাফা ও বায়েজিদের মৃত্যুদণ্ড তাঁর শাসনকালের সবচেয়ে আলোচিত সমালোচনা।',
      en: 'Remembered also for the coercive devshirme levy and for executing grand vizier Ibrahim Pasha as well as his own sons Mustafa and Bayezid.',
      hi: 'देवशिरमे व्यवस्था और वज़ीर इब्राहिम पाशा तथा दो बेटों की हत्या प्रमुख आलोचनाएँ हैं।',
      es: 'Se critican el sistema devshirme y las ejecuciones de Ibrahim Pasha y dos de sus hijos.',
      ru: 'Критикуются девширме и казни Ибрагима-паши и двух собственных сыновей.',
      zh: '德夫希尔梅强征制度及处决大维齐尔与两名亲生儿子是主要批评点。',
      ar: 'يُنتقد لنظام الدوشيرمة وإعدام إبراهيم باشا واثنين من أبنائه.',
      fr: 'On lui reproche le devchirmé et l’exécution d’Ibrahim Pacha et de deux de ses fils.',
      pt: 'Criticados o devshirme e as execuções de Ibrahim Pasha e de dois filhos.',
      de: 'Kritisiert werden die Knabenlese sowie die Hinrichtung Ibrahim Paschas und zweier Söhne.',
      ja: 'デヴシルメ制や宰相イブラヒム・パシャと二人の息子の処刑が批判される。',
      ko: '데브시르메 제도와 재상 이브라힘 파샤 및 두 아들의 처형이 비판받는다.'
    },
    timeline: [
      { year: '1520 CE', event: { bn: 'অটোমান সিংহাসনে আরোহণ করেন।', en: 'Ascends the Ottoman throne.', hi: 'ऑटोमन सिंहासन पर बैठे।', es: 'Sube al trono otomano.', ru: 'Всходит на османский трон.', zh: '继位奥斯曼苏丹。', ar: 'يتولى العرش العثماني.', fr: 'Monte sur le trône ottoman.', pt: 'Sobe ao trono otomano.', de: 'Besteigt den osmanischen Thron.', ja: 'オスマン帝位を継承。', ko: '오스만 술탄에 즉위.' } },
      { year: '1529 CE', event: { bn: 'ভিয়েনা অবরোধ; অটোমান বিস্তারের ইউরোপীয় শীর্ষসীমা।', en: 'Siege of Vienna marks high-water mark of European advance.', hi: 'वियना घेराबंदी—यूरोप में विस्तार की चरम सीमा।', es: 'Sitio de Viena; límite de expansión europea.', ru: 'Осада Вены — предел наступления в Европе.', zh: '围攻维也纳，达欧洲扩张顶点。', ar: 'حصار فيينا؛ ذروة التوسع الأوروبي.', fr: 'Siège de Vienne ; limite en Europe.', pt: 'Cerco de Viena; auge na Europa.', de: 'Belagerung Wiens als Wendepunkt.', ja: 'ウィーン包囲。欧州拡大の頂点。', ko: '빈 포위전, 유럽 확장의 정점.' } },
      { year: '1566 CE', event: { bn: 'হাঙ্গেরিতে সামরিক অভিযানের সময় মৃত্যু।', en: 'Dies on campaign in Hungary after 46 years on the throne.', hi: '46 वर्षों के शासन के बाद हंगरी अभियान में निधन।', es: 'Muere en campaña en Hungría tras 46 años de reinado.', ru: 'Умирает в походе в Венгрии спустя 46 лет правления.', zh: '在位46年后卒于匈牙利远征。', ar: 'توفي في حملة المجر بعد 46 عامًا من الحكم.', fr: 'Meurt en Hongrie après 46 ans de règne.', pt: 'Morre na Hungria após 46 anos.', de: 'Stirbt in Ungarn nach 46 Jahren Herrschaft.', ja: '在位46年を経てハンガリー遠征で没。', ko: '46년 재위 후 헝가리 원정 중 사망.' } }
    ],
    lessonsLearned: {
      bn: ['আইন ও জনকল্যাণমূলক স্থাপনা শাসকের আসল পরিচয় গড়ে।', 'সন্দেহ ও ষড়যন্ত্রের ভয় পরিবারের সম্পর্কও নষ্ট করতে পারে।'],
      en: ['Law codes and public works outlast military borders.', 'Unchecked suspicion erodes even the strongest leadership.'],
      hi: ['कानून और निर्माण सैन्य सीमाओं से अधिक टिकते हैं।', 'अत्यधिक संदेह अपनों के साथ भी नुकसान पहुँचाता है।'],
      es: ['Las leyes y obras duran más que las fronteras.', 'El recelo sin límite daña incluso la propia casa.'],
      ru: ['Законы и зодчество долговечнее границ.', 'Чрезмерная подозрительность разрушает даже семью.'],
      zh: ['法度与建筑比战时疆界更持久。', '失去节制的猜忌连亲信与家人都会吞噬。'],
      ar: ['القوانين والعمران أبقى من حدود الحروب.', 'الشك المفرط يدمّر حتى أقرب الروابط.'],
      fr: ['Lois et monuments survivent aux frontières.', 'La défiance excessive ronge jusqu’aux siens.'],
      pt: ['Leis e obras duram mais que fronteiras.', 'Suspeita sem freio destrói até a família.'],
      de: ['Gesetze und Bauten überdauern Kriegsgrenzen.', 'Maßloses Misstrauen zerstört selbst die eigene Familie.'],
      ja: ['法典と建築は戦時の国境よりも長く残る。', '行き過ぎた疑心は身近な絆すら壊す。'],
      ko: ['법전과 건축은 전쟁의 국경보다 오래 남는다.', '지나친 의심은 가장 가까운 인연까지 파괴한다.']
    },
    relatedPeople: {
      bn: ['সম্রাট আকবর', 'সালাহউদ্দিন আইয়ুবি'],
      en: ['Akbar', 'Saladin'],
      hi: ['सम्राट अकबर', 'सलाउद्दीन'],
      es: ['Akbar', 'Saladino'],
      ru: ['Акбар Великий', 'Саладин'],
      zh: ['阿克巴大帝', '萨拉丁'],
      ar: ['أكبر الأعظم', 'صلاح الدين الأيوبي'],
      fr: ['Akbar', 'Saladin'],
      pt: ['Akbar', 'Saladino'],
      de: ['Akbar', 'Saladin'],
      ja: ['アクバル', 'サラディン'],
      ko: ['악바르', '살라딘']
    },
    relatedBooks: {
      bn: ['Suleiman the Magnificent — আন্দ্রে ক্লোট'],
      en: ['Suleiman the Magnificent by André Clot'],
      hi: ['सुलेमान द मैग्निफिसेंट — आंद्रे क्लॉट'],
      es: ['Solimán el Magnífico — André Clot'],
      ru: ['Сулейман Великолепный — Андре Кло'],
      zh: ['《苏莱曼大帝》——安德烈·克洛'],
      ar: ['سليمان القانوني — أندريه كلو'],
      fr: ['Soliman le Magnifique — André Clot'],
      pt: ['Solimão, o Magnífico — André Clot'],
      de: ['Süleyman der Prächtige — André Clot'],
      ja: ['『スレイマン大帝』アンドレ・クロ'],
      ko: ['『쉴레이만 대제』 앙드레 클로']
    },
    relatedTopics: {
      bn: ['অটোমান সাম্রাজ্য', 'মিমার সিনান', 'দেভশিরমে'],
      en: ['Ottoman Empire', 'Mimar Sinan', 'Devshirme'],
      hi: ['ऑटोमन साम्राज्य', 'मिमार सिनान', 'देवशिरमे'],
      es: ['Imperio otomano', 'Mimar Sinan', 'Devshirme'],
      ru: ['Османская империя', 'Мимар Синан', 'Девширме'],
      zh: ['奥斯曼帝国', '米马尔·希南', '德夫希尔梅'],
      ar: ['الدولة العثمانية', 'معمار سنان', 'الدوشيرمة'],
      fr: ['Empire ottoman', 'Mimar Sinan', 'Devchirmé'],
      pt: ['Império Otomano', 'Mimar Sinan', 'Devshirme'],
      de: ['Osmanisches Reich', 'Mimar Sinan', 'Devschirme'],
      ja: ['オスマン帝国', 'ミマール・シナン', 'デヴシルメ'],
      ko: ['오스만 제국', '미마르 시난', '데브시르메']
    },
    sources: [
      { title: 'Süleyman the Magnificent', authorOrOrg: 'Encyclopædia Britannica', url: 'https://www.britannica.com/biography/Suleyman-the-Magnificent', verifiedDate: VDATE, note: { bn: '৪৬ বছরের শাসন, আইন-সংকলন ও সিনানের স্থাপত্য যাচাইকৃত।', en: 'Verified reign, Kanun reforms, and campaigns.' } },
      { title: 'Suleiman the Magnificent — Overview', authorOrOrg: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Suleiman_the_Magnificent', verifiedDate: VDATE, note: { bn: 'ইব্রাহিম পাশা ও দুই পুত্রের মৃত্যুদণ্ডের তথ্য যাচাইকৃত।', en: 'Cross-checked palace executions and devshirme.' } }
    ]
  },

  'pers-napoleon': {
    archetype: 'political_leader',
    isLiving: false,
    openingHook: {
      bn: 'কর্সিকা দ্বীপের এক সাধারণ পরিবার থেকে উঠে এসে যিনি এক দশকের মধ্যে ইউরোপের মানচিত্র বদলে দিলেন—তাঁর নাম নেপোলিয়ন বোনাপার্ট। তিনি যেমন আধুনিক আইন-সংহিতা ছড়িয়ে দিয়েছিলেন, তেমনি অসংখ্য যুদ্ধ আর দাসপ্রথা ফেরানোর বিতর্কও রেখে গেছেন।',
      en: 'Born to a modest Corsican family, Napoleon reshaped Europe’s map within a decade—spreading modern civil laws across the continent while leaving millions dead in war and restoring colonial slavery.',
      hi: 'कोर्सिका के साधारण परिवार से उठकर एक दशक में यूरोप का नक्शा बदलने वाले नेपोलियन नागरिक कानून भी लाए और भीषण युद्ध भी।',
      es: 'Desde una familia modesta de Córcega, transformó Europa difundiendo el Código Civil y librando guerras devastadoras.',
      ru: 'Выходец с Корсики за десять лет перекроил карту Европы, распространив гражданский кодекс ценой огромных войн.',
      zh: '出身科西嘉普通家庭的拿破仑在十年间改写欧洲版图，既推广民法典，也带来惨重战祸并恢复殖民地奴隶制。',
      ar: 'من أسرة متواضعة في كورسيكا، أعاد نابليون رسم خريطة أوروبا فجمع بين نشر القانون المدني وحروب دامية.',
      fr: 'Issu d’une famille modeste de Corse, il redessina l’Europe entre Code civil durable et guerres meurtrières.',
      pt: 'De família modesta na Córsega, redefiniu a Europa entre o Código Civil e guerras devastadoras.',
      de: 'Aus bescheidenen Verhältnissen Korsikas veränderte er Europa — mit bleibendem Zivilrecht und verheerenden Kriegen.',
      ja: 'コルシカ島の出身から欧州の地図を塗り替え、民法典を広げた一方、膨大な戦禍と奴隷制復活も残した。',
      ko: '코르시카의 평범한 가문에서 나와 유럽 지도를 바꿨으며 민법전 확산과 참혹한 전쟁을 함께 남겼다.'
    },
    whyImportant: {
      bn: 'ইউরোপ ও বিশ্বের আধুনিক দেওয়ানি আইনব্যবস্থা, মেট্রিক পদ্ধতি ও যোগ্যতাভিত্তিক প্রশাসনিক কাঠামোর বিস্তারে তাঁর প্রভাব গভীর।',
      en: 'He permanently reshaped European legal codes, administrative meritocracy, education, and the spread of the metric system.',
      hi: 'आधुनिक नागरिक कानून, योग्यता आधारित प्रशासन और मीट्रिक प्रणाली के प्रसार में उनकी बड़ी भूमिका थी।',
      es: 'Transformó el derecho civil, la meritocracia administrativa y la difusión del sistema métrico.',
      ru: 'Он изменил гражданское право, систему управления и распространил метрическую систему.',
      zh: '他深远影响了欧洲乃至世界的民法典、文官制与公制传播。',
      ar: 'غيّر بصورة دائمة أنظمة القانون المدني والإدارة والانتشار العالمي للنظام المتري.',
      fr: 'Il marqua durablement le droit civil, l’administration et la diffusion du système métrique.',
      pt: 'Transformou o direito civil, a administração pública e a difusão do sistema métrico.',
      de: 'Er prägte dauerhaft Zivilrecht, Verwaltung und Verbreitung des metrischen Systems.',
      ja: '民法典、能力主義の行政、メートル法の普及に決定的な影響を与えた。',
      ko: '민법전과 능력주의 행정, 미터법의 확산에 지속적인 영향을 남겼다.'
    },
    lifeStory: {
      bn: '১৭৬৯ সালে কর্সিকায় জন্ম; ফরাসি বিপ্লবের সময় দ্রুত সামরিক কর্মকর্তা হিসেবে উঠে আসেন। ১৭৯৯ সালে ক্ষমতা দখল করেন এবং ১৮০৪ সালে নিজেকে ফ্রান্সের সম্রাট ঘোষণা করেন।\n\n১৮১২ সালের রাশিয়া অভিযানে বিশাল ক্ষতি হয়। ১৮১৫ সালে ওয়াটারলু যুদ্ধে পরাজয়ের পর তাঁকে সেন্ট হেলেনা দ্বীপে নির্বাসিত করা হয়; সেখানেই ১৮২১ সালে তাঁর মৃত্যু হয়।',
      en: 'Born in Corsica in 1769, he rose rapidly during the French Revolution, seized power in 1799, and crowned himself emperor in 1804.\n\nHis 1812 invasion of Russia devastated his army. After defeat at Waterloo in 1815, he was exiled to Saint Helena, dying there in 1821.',
      hi: '1769 में जन्म; 1799 में सत्ता संभाली और 1804 में सम्राट बने।\n\n1812 के रूस अभियान में भारी नुकसान हुआ। 1815 में वाटरलू की हार के बाद सेंट हेलेना भेजा गया, जहाँ 1821 में निधन हुआ।',
      es: 'Nacido en 1769, tomó el poder en 1799 y se coronó emperador en 1804.\n\nLa campaña rusa de 1812 debilitó su ejército. Derrotado en Waterloo (1815), murió exiliado en Santa Elena (1821).',
      ru: 'Родился в 1769 г., захватил власть в 1799 г., короновался в 1804 г.\n\nПоход 1812 г. ослабил армию. После Ватерлоо (1815) сослан на о. Святой Елены и умер в 1821 г.',
      zh: '1769年生，1799年掌权，1804年称帝。\n\n1812年侵俄惨败，1815年滑铁卢战败后流放圣赫勒拿岛，1821年病逝。',
      ar: 'وُلد عام 1769، واستولى على السلطة عام 1799 وتُوّج إمبراطورًا عام 1804.\n\nأضعفته حملة روسيا (1812)، وبعد هزيمة واترلو (1815) نُفي إلى سانت هيلينا وتوفي عام 1821.',
      fr: 'Né en 1769, il prit le pouvoir en 1799 et fut sacré empereur en 1804.\n\nLa campagne de Russie (1812) l’affaiblit. Battu à Waterloo (1815), il mourut exilé à Sainte-Hélène en 1821.',
      pt: 'Nascido em 1769, tomou o poder em 1799 e virou imperador em 1804.\n\nA campanha da Rússia (1812) destruiu parte do exército. Após Waterloo (1815), morreu em Santa Helena (1821).',
      de: '1769 geboren, ergriff er 1799 die Macht und wurde 1804 Kaiser.\n\n1812 scheiterte er in Russland. Nach Waterloo (1815) starb er 1821 im Exil auf St. Helena.',
      ja: '1769年生まれ。1799年に政権を握り、1804年に皇帝に即位。\n\n1812年ロシア遠征で打撃を受け、1815年ワーテルローで敗れセントヘレナ島へ流刑、1821年死去。',
      ko: '1769년 출생. 1799년 집권 후 1804년 황제에 올랐다.\n\n1812년 러시아 원정에서 큰 타격을 입고 1815년 워털루 패배 뒤 세인트헬레나섬으로 유배되어 1821년 사망했다.'
    },
    worldview: {
      bn: 'জন্মগত বা জমিদারি সুবিধা নয়, বরং দক্ষতা ও শৃঙ্খলার ভিত্তিতে আধুনিক রাষ্ট্র পরিচালনা—তবে সেই রাষ্ট্র ছিল তাঁর একক নিয়ন্ত্রণে।',
      en: 'Careers open to talent and uniform national rules—yet subordinated to tight personal authority.',
      hi: 'जन्म की जगह योग्यता को महत्व, लेकिन पूरा नियंत्रण एक ही शासक के हाथ में।',
      es: 'Talento y leyes uniformes, pero bajo un fuerte control personal.',
      ru: 'Карьера по таланту и единые законы — но под жёсткой личной властью.',
      zh: '任人唯才与统一法度，但一切仍服从高度集中的个人权威。',
      ar: 'الكفاءة والقوانين الموحدة، ولكن تحت قبضة سلطة فردية صارمة.',
      fr: 'La carrière au mérite et des lois uniformes, mais sous un pouvoir personnel strict.',
      pt: 'Mérito e leis uniformes, mas sob forte controle pessoal.',
      de: 'Leistung und einheitliche Gesetze — doch unter strenger persönlicher Herrschaft.',
      ja: '能力主義と統一法を重んじたが、強い個人支配の下に置かれた。',
      ko: '능력주의와 통일 법제를 강조했지만 강력한 개인 권력 아래 두었다.'
    },
    signatureWorks: {
      bn: ['নেপোলিয়নিক কোড (১৮০৪)', 'ব্যাংক অব ফ্রান্স ও সরকারি লিসে (মাধ্যমিক স্কুল)'],
      en: ['Napoleonic Civil Code (1804)', 'Bank of France and public lycée system'],
      hi: ['नेपोलियन सिविल कोड (1804)', 'बैंक ऑफ फ्रांस और सरकारी विद्यालय प्रणाली'],
      es: ['Código Civil Napoleónico (1804)', 'Banco de Francia y sistema de liceos'],
      ru: ['Гражданский кодекс (1804)', 'Банк Франции и лицеи'],
      zh: ['《拿破仑民法典》（1804）', '法兰西银行与公立中学体系'],
      ar: ['القانون المدني (1804)', 'مصرف فرنسا ونظام المدارس الثانوية'],
      fr: ['Code civil (1804)', 'Banque de France et lycées'],
      pt: ['Código Civil (1804)', 'Banco da França e liceus'],
      de: ['Code civil (1804)', 'Bank von Frankreich und Gymnasien'],
      ja: ['ナポレオン法典（1804年）', 'フランス銀行とリセ制度'],
      ko: ['나폴레옹 법전(1804)', '프랑스 은행과 리세 제도']
    },
    societalImpact: {
      bn: 'জমিদারি ও জন্মগত অধিকার ভেঙে দেওয়ার ফলে ইউরোপে আধুনিক জাতীয়তাবাদ ও নাগরিক আইনের বিকাশ দ্রুত হয়।',
      en: 'By dismantling feudal privileges across occupied lands, his rule sped up modern civil law and national identity movements.',
      hi: 'सामंती ढांचे तोड़ने से यूरोप में आधुनिक कानून और राष्ट्रीय चेतना को गति मिली।',
      es: 'Al debilitar el feudalismo, aceleró el derecho moderno y el nacionalismo.',
      ru: 'Разрушив феодальные порядки, он ускорил рост современного права.',
      zh: '他动摇欧洲封建残余，加速了现代民法与民族国家意识的传播。',
      ar: 'بتفكيك الامتيازات الإقطاعية، عجّل بنمو القانون المدني والهويات الوطنية.',
      fr: 'En ébranlant la féodalité, il accéléra le droit moderne en Europe.',
      pt: 'Ao enfraquecer o feudalismo, acelerou o direito moderno na Europa.',
      de: 'Durch den Abbau feudaler Rechte beschleunigte er modernes Zivilrecht.',
      ja: '封建秩序を揺るがし、近代法と国民意識の広がりを加速させた。',
      ko: '봉건 질서를 흔들어 근대 민법과 민족 의식의 확산을 앞당겼다.'
    },
    relevanceToday: {
      bn: 'আইন সংস্কার ও দক্ষতার প্রশংসা করার সময়ও যুদ্ধের ধ্বংস ও ১৮০২ সালে দাসপ্রথা পুনরায় চালু করার বাস্তবতা ভুলে যাওয়া ঠিক নয়।',
      en: 'His legacy asks us to weigh enduring legal reforms honestly against massive war deaths and the 1802 return of slavery.',
      hi: 'कानूनी सुधारों की तारीफ करते हुए युद्ध की तबाही और 1802 में दासप्रथा लौटने को भी याद रखना ज़रूरी है।',
      es: 'Invita a sopesar sus reformas legales frente a las muertes y la esclavitud de 1802.',
      ru: 'Учит оценивать реформы рядом с ценой войн и возвращением рабства в 1802 г.',
      zh: '提醒人们在肯定法制改革的同时，正视战争伤亡与1802年恢复奴隶制的事实。',
      ar: 'يدعونا للموازنة بين الإصلاح القانوني وخسائر الحروب وإعادة العبودية عام 1802.',
      fr: 'Il invite à peser le Code civil face aux morts de guerre et à l’esclavage rétabli en 1802.',
      pt: 'Convida a pesar reformas legais frente às guerras e à escravidão de 1802.',
      de: 'Er fordert dazu auf, Rechtsreformen ehrlich neben Krieg und Sklaverei (1802) zu sehen.',
      ja: '法改革の成果と、戦争の犠牲・1802年の奴隷制復活の両面を直視すべきだ。',
      ko: '법 개혁의 성과와 전쟁 피해·1802년 노예제 부활의 양면을 함께 보아야 한다.'
    },
    controversySummary: {
      bn: 'লাখ লাখ মানুষের মৃত্যু, ১৮১২ সালের রাশিয়া অভিযান, নারীর আইনি অধিকার কমানো ও ১৮০২ সালে ফরাসি উপনিবেশে দাসপ্রথা পুনরায় চালু করা তাঁর সবচেয়ে বড় সমালোচনা।',
      en: 'Strongly criticized for millions killed in war, press censorship, reduced rights for women in the Civil Code, and restoring slavery in French colonies (1802).',
      hi: 'लाखों मौतें, सेंसरशिप, महिलाओं के अधिकार सीमित करना और 1802 में दासप्रथा बहाल करना गंभीर आलोचनाएँ हैं।',
      es: 'Criticados por millones de muertos, censura, límites a mujeres y restauración de la esclavitud (1802).',
      ru: 'Критикуется за миллионы жертв, цензуру, ограничение прав женщин и возврат рабства (1802).',
      zh: '因战争伤亡、新闻审查、限制女性权利及1802年恢复奴隶制而受严厉批评。',
      ar: 'يُنتقد لملايين الضحايا والرقابة وتقليص حقوق النساء وإعادة العبودية عام 1802 م.',
      fr: 'Fortement critiqué pour les millions de morts, la censure et le rétablissement de l’esclavage (1802).',
      pt: 'Criticado por milhões de mortos, censura, limite às mulheres e volta da escravidão (1802).',
      de: 'Stark kritisiert wegen Millionen Toten, Zensur, Frauenrechten und Sklaverei (1802).',
      ja: '多数の戦死者、検閲、女性の権利制限、1802年の奴隷制復活が強く批判される。',
      ko: '수백만 희생자, 검열, 여성 권리 제한, 1802년 노예제 부활이 강하게 비판받는다.'
    },
    timeline: [
      { year: '1799 CE', event: { bn: 'ফ্রান্সের ক্ষমতা গ্রহণ করেন (১৮ ব্রুমেয়ার অভ্যুত্থান)।', en: 'Seizes power in France in the coup of 18 Brumaire.', hi: 'फ्रांस की सत्ता संभाली।', es: 'Toma el poder en Francia.', ru: 'Приходит к власти во Франции.', zh: '发动雾月政变掌握法国政权。', ar: 'يستولي على السلطة في فرنسا.', fr: 'Prend le pouvoir en France (18 Brumaire).', pt: 'Toma o poder na França.', de: 'Übernimmt die Macht in Frankreich.', ja: 'ブリュメールのクーデターで政権掌握。', ko: '프랑스 정권 장악.' } },
      { year: '1804 CE', event: { bn: 'নেপোলিয়নিক কোড জারি ও ফরাসি সম্রাট হিসেবে অভিষেক।', en: 'Enacts the Civil Code and crowns himself emperor.', hi: 'नेपोलियन कोड लागू किया और सम्राट बने।', es: 'Promulga el Código Civil y se corona emperador.', ru: 'Вводит Кодекс и коронуется императором.', zh: '颁布民法典并加冕称帝。', ar: 'يصدر القانون المدني ويتوّج إمبراطورًا.', fr: 'Promulgue le Code civil et devient empereur.', pt: 'Promulga o Código Civil e vira imperador.', de: 'Erlässt den Code civil und wird Kaiser.', ja: '民法典を公布し皇帝に即位。', ko: '민법전을 공포하고 황제 대관.' } },
      { year: '1815 / 1821 CE', event: { bn: 'ওয়াটারলুতে চূড়ান্ত পরাজয় (১৮১৫) এবং সেন্ট হেলেনা দ্বীপে মৃত্যু (১৮২১)।', en: 'Defeated at Waterloo (1815); dies in exile on Saint Helena (1821).', hi: 'वाटरलू में हार (1815) और सेंट हेलेना में निधन (1821)।', es: 'Derrotado en Waterloo (1815); muere en Santa Elena (1821).', ru: 'Поражение при Ватерлоо (1815); смерть в ссылке (1821).', zh: '滑铁卢战败（1815），卒于圣赫勒拿岛（1821）。', ar: 'هزيمة واترلو (1815) ووفاته في سانت هيلينا (1821).', fr: 'Défait à Waterloo (1815) ; mort à Sainte-Hélène (1821).', pt: 'Derrota em Waterloo (1815); morte em Santa Helena (1821).', de: 'Niederlage bei Waterloo (1815); Tod auf St. Helena (1821).', ja: '1815年ワーテルロー敗戦、1821年死去。', ko: '1815년 워털루 패배, 1821년 사망.' } }
    ],
    lessonsLearned: {
      bn: ['সুশৃঙ্খল আইন যুদ্ধের চেয়ে অনেক বেশি দিন টিকে থাকে।', 'অতিআত্মবিশ্বাস ও সীমা না বোঝা সবচেয়ে শক্তিশালী নেতাকেও পতন ঘটায়।'],
      en: ['Durable legal reforms outlive military victories.', 'Overreach can undo even extraordinary strategic skill.'],
      hi: ['मज़बूत कानून सैन्य जीत से अधिक समय तक रहते हैं।', 'अतिआत्मविश्वास बड़े से बड़े नेता को गिरा सकता है।'],
      es: ['Las buenas leyes duran más que las conquistas.', 'La desmesura derrota incluso a grandes estrategas.'],
      ru: ['Хорошие законы долговечнее побед.', 'Переоценка сил губит даже опытных стратегов.'],
      zh: ['良法改革比一时战功更长久。', '过度扩张会葬送再强的战略能力。'],
      ar: ['الإصلاح القانوني يدوم أكثر من الانتصارات العسكرية.', 'المغامرة المفرطة تُسقط أقوى القادة.'],
      fr: ['La loi survit mieux que les conquêtes.', 'La démesure finit par abattre les meilleurs stratèges.'],
      pt: ['Leis duram mais que conquistas militares.', 'O excesso derruba até grandes estrategistas.'],
      de: ['Gute Gesetze überdauern militärische Siege.', 'Selbstüberschätzung stürzt selbst starke Strategen.'],
      ja: ['整った法は戦勝よりも長く残る。', '引き際を見誤る過信は最強の指導者も倒す。'],
      ko: ['잘 만든 법은 군사적 승리보다 오래 남는다.', '지나친 과신은 가장 뛰어난 전략가도 무너뜨린다.']
    },
    relatedPeople: {
      bn: ['হাম্মুরাবি', 'অগাস্টাস'],
      en: ['Hammurabi', 'Augustus'],
      hi: ['हम्मुराबी', 'ऑगस्टस'],
      es: ['Hammurabi', 'Augusto'],
      ru: ['Хаммурапи', 'Август'],
      zh: ['汉谟拉比', '奥古斯都'],
      ar: ['حمورابي', 'أغسطس'],
      fr: ['Hammourabi', 'Auguste'],
      pt: ['Hamurabi', 'Augusto'],
      de: ['Hammurapi', 'Augustus'],
      ja: ['ハンムラビ', 'アウグストゥス'],
      ko: ['함무라비', '아우구스투스']
    },
    relatedBooks: {
      bn: ['Napoleon: A Life — অ্যান্ড্রু রবার্টস'],
      en: ['Napoleon: A Life by Andrew Roberts'],
      hi: ['नेपोलियन: ए लाइफ — एंड्र्यू रॉबर्ट्स'],
      es: ['Napoleón: Una vida — Andrew Roberts'],
      ru: ['Наполеон — Эндрю Робертс'],
      zh: ['《拿破仑大帝》——安德鲁·罗伯茨'],
      ar: ['نابليون — أندرو روبرتس'],
      fr: ['Napoléon — Andrew Roberts'],
      pt: ['Napoleão — Andrew Roberts'],
      de: ['Napoleon — Andrew Roberts'],
      ja: ['『ナポレオン』アンドリュー・ロバーツ'],
      ko: ['『나폴레옹』 앤드루 로버츠']
    },
    relatedTopics: {
      bn: ['নেপোলিয়নিক কোড', 'ফরাসি বিপ্লব', 'ওয়াটারলুর যুদ্ধ'],
      en: ['Napoleonic Code', 'French Revolution', 'Battle of Waterloo'],
      hi: ['नेपोलियन कोड', 'फ्रांसीसी क्रांति', 'वाटरलू युद्ध'],
      es: ['Código Napoleónico', 'Revolución francesa', 'Waterloo'],
      ru: ['Кодекс Наполеона', 'Французская революция', 'Ватерлоо'],
      zh: ['拿破仑法典', '法国大革命', '滑铁卢战役'],
      ar: ['قانون نابليون', 'الثورة الفرنسية', 'واترلو'],
      fr: ['Code civil', 'Révolution française', 'Waterloo'],
      pt: ['Código Napoleônico', 'Revolução Francesa', 'Waterloo'],
      de: ['Code civil', 'Französische Revolution', 'Waterloo'],
      ja: ['ナポレオン法典', 'フランス革命', 'ワーテルロー'],
      ko: ['나폴레옹 법전', '프랑스 혁명', '워털루 전투']
    },
    sources: [
      { title: 'Napoleon I — Emperor of France', authorOrOrg: 'Encyclopædia Britannica', url: 'https://www.britannica.com/biography/Napoleon-I', verifiedDate: VDATE, note: { bn: 'কোড, যুদ্ধ ও নির্বাসনের তারিখ যাচাইকৃত।', en: 'Verified Napoleonic Code, wars, and exile.' } },
      { title: 'Napoleon — Overview', authorOrOrg: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Napoleon', verifiedDate: VDATE, note: { bn: '১৮০২ সালে দাসপ্রথা পুনঃপ্রবর্তন ও নারী অধিকারের সমালোচনা যাচাইকৃত।', en: 'Cross-checked slavery restoration and censorship.' } }
    ]
  }
};
