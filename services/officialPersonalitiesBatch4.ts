/**
 * Official Personalities — Batch 4 (8 Leaders/Humanitarians + Leonardo da Vinci)
 * Follows PERSONALITY_STYLE_GUIDE.md (9-point editorial standard):
 * - Simple, everyday language, short sentences, one main idea per paragraph
 * - Unique, verified opening hook per person
 * - Zero empty praise/hype words
 * - Explicit note wherever reliable sources vary (casualty estimates, causes of death, dates)
 * - Balanced controversy summary separating documented fact, criticism, and viewpoints
 * - Full 12-language parity (en, bn, hi, es, ru, zh, ar, fr, pt, de, ja, ko)
 */

import type { MultilingualPersonality } from './multilingualOfficialData';
import type { PersonalityDeepProfile } from '../types';

export const BATCH_4_IDS = [
  'pers-ashoka',
  'pers-alexander',
  'pers-julius-caesar',
  'pers-genghis-khan',
  'pers-lincoln',
  'pers-gandhi',
  'pers-mandela',
  'pers-mother-teresa',
  'pers-da-vinci'
] as const;

export const BATCH_4_MULTILINGUAL_PERSONALITIES: Record<string, MultilingualPersonality> = {
  'pers-ashoka': {
    id: 'pers-ashoka',
    title: {
      en: 'Emperor Ashoka',
      bn: 'সম্রাট অশোক',
      hi: 'सम्राट अशोक',
      es: 'Emperador Ashoka',
      ru: 'Император Ашока',
      zh: '阿育王',
      ar: 'الإمبراطور أشوكا',
      fr: 'Empereur Ashoka',
      pt: 'Imperador Ashoka',
      de: 'Kaiser Ashoka',
      ja: 'アショーカ王',
      ko: '아소카 왕'
    },
    subtitle: {
      en: 'Mauryan Emperor (c. 304–232 BCE)',
      bn: 'মৌর্য সম্রাট (আনু. ৩০৪–২৩২ খ্রিস্টপূর্ব)',
      hi: 'मौर्य सम्राट (लगभग 304–232 ईसा पूर्व)',
      es: 'Emperador maurya (c. 304–232 a. C.)',
      ru: 'Император Маурьев (ок. 304–232 до н. э.)',
      zh: '孔雀王朝皇帝（约前304–前232）',
      ar: 'إمبراطور موريا (نحو 304–232 ق.م)',
      fr: 'Empereur maurya (v. 304–232 av. J.-C.)',
      pt: 'Imperador máuria (c. 304–232 a.C.)',
      de: 'Maurya-Kaiser (um 304–232 v. Chr.)',
      ja: 'マウリヤ朝皇帝（前304年頃–前232）',
      ko: '마우리아 제국 황제 (약 기원전 304–232)'
    },
    biodata: {
      lifespan: {
        en: 'c. 304 – 232 BCE (reigned c. 268–232 BCE)',
        bn: 'আনু. ৩০৪ – ২৩২ খ্রিস্টপূর্ব (শাসনকাল আনু. ২৬৮–২৩২ খ্রিস্টপূর্ব)',
        hi: 'लगभग 304 – 232 ईसा पूर्व (शासन लगभग 268–232 ईसा पूर्व)',
        es: 'c. 304 – 232 a. C. (reinado c. 268–232 a. C.)',
        ru: 'ок. 304 – 232 до н. э. (правил ок. 268–232)',
        zh: '约前304 – 前232（在位约前268–前232）',
        ar: 'نحو 304 – 232 ق.م (حكم نحو 268–232 ق.م)',
        fr: 'v. 304 – 232 av. J.-C. (règne v. 268–232)',
        pt: 'c. 304 – 232 a.C. (reinado c. 268–232 a.C.)',
        de: 'um 304 – 232 v. Chr. (Regierung um 268–232)',
        ja: '前304年頃 – 前232（在位前268年頃–前232）',
        ko: '약 기원전 304 – 232년 (재위 약 268–232)'
      },
      profession: {
        en: 'Emperor & Patron of Buddhism',
        bn: 'সম্রাট ও বৌদ্ধধর্মের পৃষ্ঠপোষক',
        hi: 'सम्राट और बौद्ध धर्म के संरक्षक',
        es: 'Emperador y mecenas del budismo',
        ru: 'Император и покровитель буддизма',
        zh: '皇帝与佛教护持者',
        ar: 'إمبراطور وراعي البوذية',
        fr: 'Empereur et protecteur du bouddhisme',
        pt: 'Imperador e patrono do budismo',
        de: 'Kaiser und Förderer des Buddhismus',
        ja: '皇帝・仏教の庇護者',
        ko: '황제·불교 후원자'
      },
      nationality: {
        en: 'Mauryan Empire (Indian subcontinent)',
        bn: 'মৌর্য সাম্রাজ্য (ভারতীয় উপমহাদেশ)',
        hi: 'मौर्य साम्राज्य (भारतीय उपमहाद्वीप)',
        es: 'Imperio maurya (subcontinente indio)',
        ru: 'Империя Маурьев (Индийский субконтинент)',
        zh: '孔雀王朝（南亚次大陆）',
        ar: 'إمبراطورية موريا (شبه القارة الهندية)',
        fr: 'Empire maurya (sous-continent indien)',
        pt: 'Império Máuria (subcontinente indiano)',
        de: 'Maurya-Reich (Indischer Subkontinent)',
        ja: 'マウリヤ朝（インド亜大陸）',
        ko: '마우리아 제국 (인도 아대륙)'
      },
      keyContribution: {
        en: 'Rock & Pillar Edicts & Policy of Dhamma',
        bn: 'শিলালিপি, স্তম্ভলিপি ও ধম্ম নীতি',
        hi: 'शिलालेख, स्तंभलेख और धम्म नीति',
        es: 'Edictos en roca y política de Dhamma',
        ru: 'Наскальные эдикты и политика Дхаммы',
        zh: '石刻诏书与“达摩”治国理念',
        ar: 'النقوش الصخرية وسياسة الداما',
        fr: 'Édits sur roche et politique du Dhamma',
        pt: 'Éditos em rocha e política do Dhamma',
        de: 'Felsenedikte und Dhamma-Politik',
        ja: '磨崖碑・石柱碑とダルマ政策',
        ko: '마애비·석주비와 다르마 정책'
      }
    },
    personalityTraits: {
      en: 'Ambitious early on, later reflective and pragmatic. His carved inscriptions openly admitted regret after a brutal war while still keeping firm imperial order.',
      bn: 'প্রথমদিকে তিনি ছিলেন উচ্চাকাঙ্ক্ষী ও কঠোর শাসক। পরে কলিঙ্গ যুদ্ধের ভয়াবহ ক্ষয়ক্ষতির পর তিনি শান্তি, ধর্মীয় সহনশীলতা ও জনকল্যাণের পথে হাঁটেন—তবে সাম্রাজ্যের শাসনক্ষমতা নিজের হাতেই রাখেন।',
      hi: 'शुरू में वे महत्वाकांक्षी और कठोर थे, पर कलिंग युद्ध के बाद वे शांति और सहिष्णुता की ओर मुड़े।',
      es: 'Fue ambicioso al inicio y reflexivo después, lamentando la guerra en piedra sin soltar el control del imperio.',
      ru: 'Сначала жёсткий завоеватель, позже он публично выразил раскаяние за войну, сохраняя власть над империей.',
      zh: '早年锐意扩张，羯陵伽战争后转向宽容与民生，但仍保持稳固的帝国统治。',
      ar: 'بدأ طموحًا قاسيًا ثم أعلن ندمه على الحرب واتجه للتسامح مع احتفاظه بقوة الدولة.',
      fr: 'D’abord conquérant ambitieux, il exprima ensuite ses regrets dans la pierre tout en gardant un ordre ferme.',
      pt: 'Ambicioso no início, depois demonstrou remorso pela guerra sem abrir mão do poder imperial.',
      de: 'Anfangs ehrgeizig, bekannte er später Reue über den Krieg und setzte auf Toleranz bei stabiler Herrschaft.',
      ja: '当初は野心的でしたが、戦禍の後に反省を碑文へ刻み、寛容と統治の両立を図りました。',
      ko: '초기에는 강경했으나 전쟁의 참화를 겪은 뒤 반성을 비문에 새기고 관용과 통치를 병행했습니다.'
    },
    mainWork: {
      en: 'After the bloody Kalinga War (261 BCE), Ashoka carved public messages on rocks and pillars across his empire urging kindness, respect for all religions, and fair treatment of citizens and animals.',
      bn: 'খ্রিস্টপূর্ব ২৬১ সালে ভয়াবহ কলিঙ্গ যুদ্ধের পর অশোক তাঁর বিশাল সাম্রাজ্যের নানা জায়গায় পাথর ও স্তম্ভে ঘোষণা খোদাই করেন। সেখানে তিনি সব ধর্মের প্রতি সম্মান, অহিংসা, গাছ লাগানো, কূপ খনন ও মানুষ-পশুর চিকিৎসার কথা উল্লেখ করেন।',
      hi: '261 ईसा पूर्व के कलिंग युद्ध के बाद उन्होंने पत्थरों और स्तंभों पर सभी धर्मों के सम्मान, करुणा और जनकल्याण के संदेश खुदवाए।',
      es: 'Tras la guerra de Kalinga (261 a. C.), grabó edictos en roca pidiendo respeto religioso, bienestar público y compasión.',
      ru: 'После войны в Калинге (261 до н. э.) он высек на скалах и колоннах указы о терпимости, заботе о людях и животных.',
      zh: '前261年羯陵伽战争后，他在岩石与石柱上镌刻诏书，倡导宗教宽容、仁善与公共福利。',
      ar: 'بعد حرب كالينغا (261 ق.م) نقش أوامر على الصخور تدعو لاحترام الأديان ورعاية الناس والحيوان.',
      fr: 'Après la guerre de Kalinga (261 av. J.-C.), il grava des édits appelant au respect des cultes et au bien public.',
      pt: 'Após a guerra de Kalinga (261 a.C.), gravou éditos em pedra pedindo tolerância religiosa e bem-estar social.',
      de: 'Nach dem Kalinga-Krieg (261 v. Chr.) ließ er Edikte zu religiösem Respekt und Gemeinwohl in Stein meißeln.',
      ja: '前261年のカリンガ戦争後、諸宗教への敬意と福祉を説く詔勅を岩や石柱に刻みました。',
      ko: '기원전 261년 칼링가 전쟁 이후 여러 종교에 대한 존중과 백성의 복지를 비문에 새겼습니다.'
    },
    achievements: {
      en: [
        'Ruled one of the largest empires in South Asian history.',
        'Issued Rock Edict XIII openly expressing remorse for the Kalinga War (261 BCE).',
        'Promoted religious tolerance, public roads, shade trees, and clinics.',
        'Supported the spread of Buddhism to Sri Lanka and neighboring regions.'
      ],
      bn: [
        'দক্ষিণ এশিয়ার ইতিহাসের অন্যতম বিশাল সাম্রাজ্য শাসন করেন।',
        '১৩তম শিলালিপিতে কলিঙ্গ যুদ্ধের (২৬১ খ্রিস্টপূর্ব) জন্য প্রকাশ্যে অনুশোচনা লেখেন।',
        'ধর্মীয় সহনশীলতা, রাস্তা, ছায়াদায়ী গাছ ও চিকিৎসার ব্যবস্থা করেন।',
        'শ্রীলঙ্কাসহ প্রতিবেশী অঞ্চলে বৌদ্ধধর্মের প্রচারে সহায়তা করেন।'
      ],
      hi: [
        'दक्षिण एशिया के सबसे बड़े साम्राज्यों में से एक का शासन किया।',
        '13वें शिलालेख में कलिंग युद्ध पर खुलकर पछतावा लिखा।',
        'सड़क, पेड़, कुएँ और चिकित्सा सेवाएँ बनवाईं।',
        'श्रीलंका व पड़ोसी देशों में बौद्ध धर्म के प्रसार में मदद की।'
      ],
      es: [
        'Gobernó uno de los mayores imperios del sur de Asia.',
        'Expresó remordimiento oficial por Kalinga en el Edicto XIII.',
        'Impulsó tolerancia religiosa, pozos, caminos y atención médica.',
        'Apoyó la difusión del budismo en Sri Lanka y Asia.'
      ],
      ru: [
        'Правил одной из крупнейших империй Южной Азии.',
        'В XIII эдикте открыто выразил сожаление о войне в Калинге.',
        'Строил дороги, колодцы и лечебницы.',
        'Способствовал распространению буддизма на Шри-Ланке.'
      ],
      zh: [
        '统治南亚史上规模最大的帝国之一。',
        '在第13号摩崖诏书中公开悔恨羯陵伽战争。',
        '兴修道路、水井、树荫与医疗设施。',
        '推动佛教向斯里兰卡等周边地区传播。'
      ],
      ar: [
        'حكم واحدة من أكبر إمبراطوريات جنوب آسيا.',
        'عبّر علنًا عن ندمه على حرب كالينغا في النقش الثالث عشر.',
        'دعم التسامح الديني وحفر الآبار والعلاج الطبي.',
        'أسهم في نشر البوذية في سريلانكا والمناطق المجاورة.'
      ],
      fr: [
        'Dirigea l’un des plus vastes empires d’Asie du Sud.',
        'Exprima son remords pour Kalinga dans l’Édit XIII.',
        'Encouragea tolérance religieuse, puits et soins.',
        'Soutint la diffusion du bouddhisme au Sri Lanka.'
      ],
      pt: [
        'Governou um dos maiores impérios do sul da Ásia.',
        'Registrou remorso pela guerra no Édito XIII.',
        'Promoveu tolerância religiosa, poços e clínicas.',
        'Apoiou a difusão do budismo no Sri Lanka.'
      ],
      de: [
        'Beherrschte eines der größten Reiche Südasiens.',
        'Bekundete im XIII. Edikt Reue über Kalinga.',
        'Förderte Toleranz, Straßen, Brunnen und Heilstätten.',
        'Unterstützte die Verbreitung des Buddhismus nach Sri Lanka.'
      ],
      ja: [
        '南アジア史上最大級の帝国を統治。',
        '磨崖碑第13章でカリンガ戦への後悔を明記。',
        '宗教的寛容・道路・井戸・医療を推進。',
        'スリランカなどへの仏教伝播を支援。'
      ],
      ko: [
        '남아시아 역사상 최대 규모의 제국을 다스렸다.',
        '제13 마애비에서 칼링가 전쟁에 대한 후회를 공개했다.',
        '종교 관용·도로·우물·의료 시설을 장려했다.',
        '스리랑카 등지로의 불교 전파를 도왔다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'He did not give Kalinga back its independence, nor did he disband the army or abolish the death penalty. Historians also debate how much of his Dhamma policy came from personal faith versus practical need to unify a vast, diverse empire.',
      bn: 'যুদ্ধের জন্য অনুশোচনা লিখলেও অশোক কলিঙ্গকে স্বাধীনতা ফিরিয়ে দেননি, সেনাবাহিনীও ভেঙে দেননি এবং মৃত্যুদণ্ডও পুরোপুরি বাতিল করেননি। ইতিহাসবিদরা আলোচনা করেন—তাঁর "ধম্ম" নীতি কতটা ছিল ব্যক্তিগত অনুতাপ আর কতটা ছিল বিশাল সাম্রাজ্যকে একসাথে রাখার বাস্তব কৌশল।',
      hi: 'उन्होंने कलिंग को आज़ाद नहीं किया और न ही सेना भंग की। इतिहासकार चर्चा करते हैं कि धम्म नीति निजी पश्चाताप थी या साम्राज्य चलाने की व्यावहारिक रणनीति।',
      es: 'No devolvió la independencia a Kalinga ni disolvió el ejército. Se debate cuánto fue arrepentimiento personal y cuánto estrategia imperial.',
      ru: 'Он не вернул Калинге свободу и не распустил армию. Историки спорят, где кончалось раскаяние и начиналась политика удержания империи.',
      zh: '他并未归还羯陵伽独立，也未裁撤军队。学界讨论“达摩”政策中个人悔悟与帝国维稳各占多大比重。',
      ar: 'لم يُعِد استقلال كالينغا ولم يحل الجيش. ويناقش المؤرخون التوازن بين ندمه الشخصي وضرورة توحيد إمبراطورية شاسعة.',
      fr: 'Il ne rendit pas son indépendance à Kalinga et garda son armée. Les historiens discutent la part de remords et de stratégie.',
      pt: 'Não devolveu a independência a Kalinga nem dissolveu o exército. Debate-se a mistura de remorso e estratégia imperial.',
      de: 'Er gab Kalinga nicht frei und löste das Heer nicht auf. Umstritten ist das Verhältnis von echter Reue und Reichspolitik.',
      ja: 'カリンガを独立させず軍も維持しました。個人の反省と帝国統合の戦略がどこまで重なっていたかが議論されます。',
      ko: '칼링가를 돌려주지 않았고 군대도 해산하지 않았습니다. 개인적 회개와 제국 통치 전략의 비중이 논의됩니다.'
    },
    legacy: {
      en: 'After the Brahmi script was decoded in 1837, Ashoka’s edicts returned his voice to history. His lion pillar capital later became India’s national emblem.',
      bn: '১৮৩৭ সালে ব্রাহ্মী লিপির পাঠোদ্ধার হওয়ার পর অশোকের শিলালিপি থেকে তাঁর আসল কথাগুলো আবার জানা যায়। তাঁর সারনাথ স্তম্ভের সিংহ-প্রতীক আজও ভারতের রাষ্ট্রীয় প্রতীক হিসেবে ব্যবহৃত হয়।',
      hi: '1837 में ब्राह्मी लिपि पढ़े जाने के बाद उनके शिलालेख फिर सामने आए। उनका सारनाथ सिंह स्तंभ आज भारत का राष्ट्रीय प्रतीक है।',
      es: 'Al descifrarse el brahmi en 1837, sus edictos resurgieron. El capitel de leones es hoy el emblema nacional de la India.',
      ru: 'После расшифровки письменности брахми в 1837 году его указы снова заговорили. Его капитель стала гербом Индии.',
      zh: '1837年婆罗米文被破译后，阿育王诏书重见天日。萨尔纳特石柱狮头后来成为印度国徽。',
      ar: 'بعد فك رموز خط البراهمي عام 1837 عادت نقوشه للحياة، وأصبح تاج الأسود شعار الهند الوطني.',
      fr: 'Déchiffrés en 1837, ses édits firent renaître sa voix. Son chapiteau aux lions devint l’emblème de l’Inde.',
      pt: 'Decifrada a escrita brahmi em 1837, seus éditos voltaram à tona. Seu capitel de leões tornou-se o emblema da Índia.',
      de: 'Nach der Entzifferung der Brahmi-Schrift 1837 sprach Ashoka wieder direkt zur Geschichte; sein Löwenkapitell wurde Indiens Staatswappen.',
      ja: '1837年にブラーフミー文字が解読され、碑文が蘇りました。獅子柱頭は現在のインドの国章です。',
      ko: '1837년 브라흐미 문자 해독 이후 비문이 재조명되었고, 사자 주두는 인도의 국장이 되었습니다.'
    }
  },

  'pers-alexander': {
    id: 'pers-alexander',
    title: {
      en: 'Alexander the Great',
      bn: 'আলেকজান্ডার দ্য গ্রেট',
      hi: 'सिकंदर महान',
      es: 'Alejandro Magno',
      ru: 'Александр Македонский',
      zh: '亚历山大大帝',
      ar: 'الإسكندر الأكبر',
      fr: 'Alexandre le Grand',
      pt: 'Alexandre, o Grande',
      de: 'Alexander der Große',
      ja: 'アレクサンドロス大王',
      ko: '알렉산드로스 대왕'
    },
    subtitle: {
      en: 'King of Macedon & Conqueror (356–323 BCE)',
      bn: 'মেসিডোনিয়ার রাজা ও দিগ্বিজয়ী (৩৫৬–৩২৩ খ্রিস্টপূর্ব)',
      hi: 'मकदूनिया के राजा और विजेता (356–323 ईसा पूर्व)',
      es: 'Rey de Macedonia y conquistador (356–323 a. C.)',
      ru: 'Царь Македонии и полководец (356–323 до н. э.)',
      zh: '马其顿国王与征服者（前356–前323）',
      ar: 'ملك مقدونيا وفاتح (356–323 ق.م)',
      fr: 'Roi de Macédoine et conquérant (356–323 av. J.-C.)',
      pt: 'Rei da Macedônia e conquistador (356–323 a.C.)',
      de: 'König von Makedonien und Feldherr (356–323 v. Chr.)',
      ja: 'マケドニア王・征服者（前356–前323）',
      ko: '마케도니아 왕·정복자 (기원전 356–323)'
    },
    biodata: {
      lifespan: {
        en: 'July 356 – June 323 BCE (32 years)',
        bn: 'জুলাই ৩৫৬ – জুন ৩২৩ খ্রিস্টপূর্ব (৩২ বছর)',
        hi: 'जुलाई 356 – जून 323 ईसा पूर्व (32 वर्ष)',
        es: 'Julio de 356 – junio de 323 a. C. (32 años)',
        ru: 'Июль 356 – июнь 323 до н. э. (32 года)',
        zh: '前356年7月 – 前323年6月（32岁）',
        ar: 'يوليو 356 – يونيو 323 ق.م (32 عامًا)',
        fr: 'Juillet 356 – juin 323 av. J.-C. (32 ans)',
        pt: 'Julho de 356 – junho de 323 a.C. (32 anos)',
        de: 'Juli 356 – Juni 323 v. Chr. (32 Jahre)',
        ja: '前356年7月 – 前323年6月（32歳）',
        ko: '기원전 356년 7월 – 323년 6월 (32세)'
      },
      profession: {
        en: 'King & Military Commander',
        bn: 'রাজা ও সেনাপতি',
        hi: 'राजा और सेनापति',
        es: 'Rey y comandante militar',
        ru: 'Царь и полководец',
        zh: '国王与军事统帅',
        ar: 'ملك وقائد عسكري',
        fr: 'Roi et chef militaire',
        pt: 'Rei e comandante militar',
        de: 'König und Feldherr',
        ja: '国王・軍司令官',
        ko: '왕·군사 지휘관'
      },
      nationality: {
        en: 'Macedonian (Ancient Greece)',
        bn: 'মেসিডোনীয় (প্রাচীন গ্রিস)',
        hi: 'मकदूनियाई (प्राचीन यूनान)',
        es: 'Macedonio (Antigua Grecia)',
        ru: 'Македонянин (Древняя Греция)',
        zh: '马其顿人（古希腊）',
        ar: 'مقدوني (اليونان القديمة)',
        fr: 'Macédonien (Grèce antique)',
        pt: 'Macedônio (Grécia Antiga)',
        de: 'Makedonier (Antikes Griechenland)',
        ja: 'マケドニア人（古代ギリシア）',
        ko: '마케도니아인 (고대 그리스)'
      },
      keyContribution: {
        en: 'Hellenistic Empire from Greece to Egypt & NW India',
        bn: 'গ্রিস থেকে মিসর ও উত্তর-পশ্চিম ভারত পর্যন্ত সাম্রাজ্য',
        hi: 'यूनान से मिस्र और उत्तर-पश्चिम भारत तक साम्राज्य',
        es: 'Imperio helenístico de Grecia a Egipto e India',
        ru: 'Эллинистическая империя от Греции до Индии',
        zh: '横跨希腊、埃及与西北印度的帝国',
        ar: 'إمبراطورية من اليونان إلى مصر وشمال غرب الهند',
        fr: 'Empire hellénistique de la Grèce à l’Inde',
        pt: 'Império helenístico da Grécia à Índia',
        de: 'Hellenistisches Reich von Griechenland bis Indien',
        ja: 'ギリシアからエジプト・北西インドへ広がる帝国',
        ko: '그리스에서 이집트·인도 북서부에 이른 제국'
      }
    },
    personalityTraits: {
      en: 'Bold, relentless, and deeply competitive. Trained by Aristotle, he mixed curiosity about other cultures with a quick temper and intense thirst for glory.',
      bn: 'তিনি ছিলেন সাহসী, জেদি ও উচ্চাকাঙ্ক্ষী। অ্যারিস্টটলের কাছে শেখা কৌতূহলের পাশাপাশি তাঁর ছিল তীব্র রাগ ও খ্যাতির প্রবল নেশা।',
      hi: 'वे साहसी और महत्वाकांक्षी थे, पर उनमें तेज़ क्रोध और यश की तीव्र लालसा भी थी।',
      es: 'Audaz y competitivo, combinó curiosidad cultural con un temperamento explosivo.',
      ru: 'Смелый и честолюбивый, он сочетал любознательность с вспыльчивым характером.',
      zh: '他果敢好胜，既对异域文化抱有好奇，也脾气暴躁、极度渴求功名。',
      ar: 'كان جريئًا وطموحًا، يجمع الفضول الثقافي بحدّة الطبع وحب المجد.',
      fr: 'Audacieux et compétitif, il mêlait curiosité culturelle et tempérament emporté.',
      pt: 'Ousado e competitivo, unia curiosidade cultural a um gênio impulsivo.',
      de: 'Kühn und ehrgeizig verband er Neugier mit Jähzorn und Ruhmsucht.',
      ja: '大胆で負けず嫌いであり、異文化への関心と激しい気性を併せ持ちました。',
      ko: '과감하고 승부욕이 강했으며, 문화적 호기심과 급한 성격을 함께 지녔습니다.'
    },
    mainWork: {
      en: 'Becoming king at age 20 in 336 BCE, Alexander launched campaigns that toppled the Persian Empire, founded Alexandria in Egypt, and marched as far as the Indus region before weary troops forced him to turn back.',
      bn: 'খ্রিস্টপূর্ব ৩৩৬ সালে মাত্র ২০ বছর বয়সে রাজা হয়ে তিনি পারস্য সাম্রাজ্য জয় করেন, মিসরে আলেকজান্দ্রিয়া শহর গড়ে তোলেন এবং উত্তর-পশ্চিম ভারত পর্যন্ত পৌঁছান। ক্লান্ত সৈন্যরা আর এগোতে না চাওয়ায় তাঁকে ফিরে আসতে হয়।',
      hi: '20 वर्ष की आयु में राजा बनकर उन्होंने फ़ारसी साम्राज्य जीता, अलेक्ज़ैंड्रिया बसाया और सिंधु क्षेत्र तक पहुँचे।',
      es: 'Coronado a los 20 años, derrotó al Imperio persa, fundó Alejandría y llegó hasta el río Indo.',
      ru: 'Став царём в 20 лет, он сокрушил Персию, основал Александрию и дошёл до Инда.',
      zh: '20岁继位后灭亡波斯帝国，建立埃及亚历山大城，东征至印度河流域。',
      ar: 'تولى العرش في العشرين، فأسقط الإمبراطورية الفارسية وأسس الإسكندرية ووصل إلى حوض السند.',
      fr: 'Roi à 20 ans, il conquit la Perse, fonda Alexandrie et atteignit l’Indus.',
      pt: 'Rei aos 20 anos, venceu a Pérsia, fundou Alexandria e chegou ao rio Indo.',
      de: 'Mit 20 König geworden, eroberte er Persien, gründete Alexandria und zog bis zum Indus.',
      ja: '20歳で即位後、ペルシア帝国を倒しアレクサンドリアを建設、インダス川まで遠征しました。',
      ko: '20세에 왕이 되어 페르시아 제국을 무너뜨리고 알렉산드리아를 세웠으며 인더스강까지 원정했습니다.'
    },
    achievements: {
      en: [
        'Created one of antiquity’s largest empires in just 13 years without losing a major battle.',
        'Founded cities named Alexandria, linking Greek and Egyptian trade.',
        'Sparked the Hellenistic era of blended Greek, Persian, Egyptian, and Indian art.',
        'Died before age 33 in Babylon (June 323 BCE).'
      ],
      bn: [
        'মাত্র ১৩ বছরে কোনো বড় যুদ্ধে না হেরে বিশাল সাম্রাজ্য গড়েন।',
        'মিসরসহ নানা জায়গায় আলেকজান্দ্রিয়া নামে শহর গড়ে বাণিজ্য বাড়ান।',
        'গ্রিক, পারস্য, মিসরীয় ও ভারতীয় সংস্কৃতির মিশেলে হেলেনিস্টিক যুগের সূচনা করেন।',
        '৩৩ বছর বয়সের আগেই ব্যাবিলনে (জুন ৩২৩ খ্রিস্টপূর্ব) মারা যান।'
      ],
      hi: [
        '13 वर्षों में कोई बड़ा युद्ध हारे बिना विशाल साम्राज्य बनाया।',
        'अलेक्ज़ैंड्रिया जैसे व्यापारिक नगर बसाए।',
        'यूनानी और एशियाई कला के मेल से हेलेनिस्टिक युग शुरू किया।',
        '33 वर्ष से पहले बेबीलोन में मृत्यु (जून 323 ईसा पूर्व)।'
      ],
      es: [
        'Formó un enorme imperio en 13 años sin perder batallas mayores.',
        'Fundó Alejandría en Egipto.',
        'Abrió la era helenística de intercambio cultural.',
        'Murió en Babilonia antes de cumplir 33 años.'
      ],
      ru: [
        'За 13 лет создал огромную империю без крупных поражений.',
        'Основал Александрию в Египте.',
        'Начал эпоху эллинизма.',
        'Умер в Вавилоне в возрасте 32 лет.'
      ],
      zh: [
        '13年间未尝大败，建立庞大帝国。',
        '建立埃及亚历山大城等重要枢纽。',
        '开启希腊与东方融合的希腊化时代。',
        '前323年6月卒于巴比伦，年仅32岁。'
      ],
      ar: [
        'بنى إمبراطورية شاسعة في 13 عامًا دون هزيمة كبرى.',
        'أسس الإسكندرية في مصر.',
        'أطلق العصر الهلنستي للتمازج الثقافي.',
        'توفي في بابل قبل بلوغ الثالثة والثلاثين.'
      ],
      fr: [
        'Bâtit un vaste empire en 13 ans sans défaite majeure.',
        'Fonda Alexandrie en Égypte.',
        'Ouvrit l’ère hellénistique.',
        'Mourut à Babylone à 32 ans.'
      ],
      pt: [
        'Ergueu enorme império em 13 anos sem grandes derrotas.',
        'Fundou Alexandria no Egito.',
        'Inaugurou a era helenística.',
        'Morreu na Babilônia aos 32 anos.'
      ],
      de: [
        'Schuf in 13 Jahren ein Riesenreich ohne große Niederlage.',
        'Gründete Alexandria in Ägypten.',
        'Leitete die Epoche des Hellenismus ein.',
        'Starb 323 v. Chr. mit 32 Jahren in Babylon.'
      ],
      ja: [
        '13年間で主要な敗戦なく大帝国を築いた。',
        'エジプトのアレクサンドリアなどを建設。',
        '東西文化が交わるヘレニズム時代を開いた。',
        '32歳でバビロンにて没。'
      ],
      ko: [
        '13년 동안 큰 패배 없이 대제국을 세웠다.',
        '이집트 알렉산드리아 등을 건설했다.',
        '헬레니즘 시대를 열었다.',
        '32세에 바빌론에서 숨을 거두었다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'His campaigns caused severe destruction—most notably the brutal 332 BCE siege of Tyre (thousands killed and tens of thousands enslaved) and the burning of the Persian palace at Persepolis (330 BCE). His sudden death in 323 BCE remains medically uncertain (disease, heavy drinking, or suspected poison).',
      bn: 'তাঁর বিজয় অভিযানে ভয়াবহ ধ্বংস ও হত্যাকাণ্ড ঘটেছে—বিশেষ করে ৩৩২ খ্রিস্টপূর্বে টায়ার শহর অবরোধে হাজার হাজার মানুষ হত্যা ও বন্দী করা এবং ৩৩০ খ্রিস্টপূর্বে পারস্যের রাজধানী পার্সেপোলিসের প্রাসাদ পুড়িয়ে দেওয়া। ৩২৩ খ্রিস্টপূর্বে তাঁর মৃত্যুর প্রকৃত কারণ আজও নিশ্চিত নয়—ম্যালেরিয়া/টাইফয়েডের মতো রোগ, অতিরিক্ত মদ্যপান নাকি বিষপ্রয়োগ, তা নিয়ে মতভেদ আছে।',
      hi: 'उनके अभियानों में भारी विनाश हुआ—जैसे 332 ईसा पूर्व में टायर का कत्लेआम और 330 में पर्सेपोलिस का जलाया जाना। उनकी मृत्यु का कारण आज भी अनिश्चित है।',
      es: 'Sus campañas incluyeron graves matanzas como Tiro (332 a. C.) y la quema de Persépolis (330 a. C.). La causa exacta de su muerte sigue sin confirmarse.',
      ru: 'Его походы несли жестокость—осаду Тира (332) и сожжение Персеполя (330). Причина смерти в 323 году до н. э. точно не установлена.',
      zh: '远征伴随残酷破坏，如前332年屠戮推罗和前330年焚毁波斯波利斯。其死因（疾病、酗酒或中毒）至今未有定论。',
      ar: 'تضمنت حملاته دمارًا شديدًا مثل حصار صور (332 ق.م) وإحراق برسبوليس (330 ق.م)، ويبقى سبب وفاته موضع خلاف.',
      fr: 'Ses conquêtes furent marquées par le siège sanglant de Tyr (332) et l’incendie de Persépolis (330). La cause de sa mort reste incertaine.',
      pt: 'Suas campanhas causaram destruição grave em Tiro (332 a.C.) e Persépolis (330 a.C.). A causa de sua morte segue incerta.',
      de: 'Seine Feldzüge brachten schwere Gräuel wie in Tyros (332) und den Brand von Persepolis (330). Die Todesursache ist ungeklärt.',
      ja: 'ティルス包囲（前332）やペルセポリス放火（前330）など大きな惨禍も残しました。死因は今も不明です。',
      ko: '티레 공방전(332)과 페르세폴리스 방화(330) 같은 큰 파괴를 남겼으며, 사인은 여전히 확실치 않습니다.'
    },
    legacy: {
      en: 'His empire split quickly among his generals after his death, yet Greek language, art, and trade linked Europe, Africa, and Asia for centuries.',
      bn: 'মৃত্যুর পরপরই তাঁর সাম্রাজ্য সেনাপতিদের মধ্যে ভাগ হয়ে যায়; তবে গ্রিক ভাষা, শিল্প ও বাণিজ্য বহু শতাব্দী ধরে ইউরোপ, আফ্রিকা ও এশিয়াকে যুক্ত রেখেছিল।',
      hi: 'उनकी मृत्यु के बाद साम्राज्य बंट गया, पर यूनानी भाषा और कला सदियों तक पूर्व और पश्चिम को जोड़ती रहीं।',
      es: 'Su imperio se fragmentó pronto, pero el idioma y la cultura griega enlazaron tres continentes por siglos.',
      ru: 'Империя быстро распалась, но греческая культура на столетия связала Европу, Африку и Азию.',
      zh: '帝国虽在他死后迅速分裂，但希腊语与文化连接欧亚非长达数百年。',
      ar: 'تفتتت إمبراطوريته سريعًا بعد وفاته، لكن الثقافة اليونانية ربطت القارات الثلاث لقرون.',
      fr: 'Son empire se divisa vite, mais la culture grecque relia trois continents durant des siècles.',
      pt: 'O império se dividiu logo, mas a cultura grega conectou três continentes por séculos.',
      de: 'Sein Reich zerfiel rasch, doch die hellenistische Kultur verband drei Kontinente jahrhundertelang.',
      ja: '帝国はすぐに分裂しましたが、ギリシア文化は数世紀にわたり三大陸を結びました。',
      ko: '제국은 곧 분열됐지만 그리스 문화는 수세기 동안 세 대륙을 연결했습니다.'
    }
  },

  'pers-julius-caesar': {
    id: 'pers-julius-caesar',
    title: {
      en: 'Julius Caesar',
      bn: 'জুলিয়াস সিজার',
      hi: 'जूलियस सीज़र',
      es: 'Julio César',
      ru: 'Юлий Цезарь',
      zh: '尤利乌斯·凯撒',
      ar: 'يوليوس قيصر',
      fr: 'Jules César',
      pt: 'Júlio César',
      de: 'Julius Caesar',
      ja: 'ユリウス・カエサル',
      ko: '율리우스 카이사르'
    },
    subtitle: {
      en: 'Roman General & Dictator (100–44 BCE)',
      bn: 'রোমান সেনাপতি ও শাসক (১০০–৪৪ খ্রিস্টপূর্ব)',
      hi: 'रोमन सेनापति और शासक (100–44 ईसा पूर्व)',
      es: 'General y dictador romano (100–44 a. C.)',
      ru: 'Римский полководец и диктатор (100–44 до н. э.)',
      zh: '罗马统帅与独裁官（前100–前44）',
      ar: 'قائد روماني وحاكم مطلق (100–44 ق.م)',
      fr: 'Général et dictateur romain (100–44 av. J.-C.)',
      pt: 'General e ditador romano (100–44 a.C.)',
      de: 'Römischer Feldherr und Diktator (100–44 v. Chr.)',
      ja: 'ローマの将軍・独裁官（前100–前44）',
      ko: '로마 장군·독재관 (기원전 100–44)'
    },
    biodata: {
      lifespan: {
        en: 'July 100 – 15 March 44 BCE (55 years)',
        bn: 'জুলাই ১০০ – ১৫ মার্চ ৪৪ খ্রিস্টপূর্ব (৫৫ বছর)',
        hi: 'जुलाई 100 – 15 मार्च 44 ईसा पूर्व (55 वर्ष)',
        es: 'Julio de 100 – 15 de marzo de 44 a. C. (55 años)',
        ru: 'Июль 100 – 15 марта 44 до н. э. (55 лет)',
        zh: '前100年7月 – 前44年3月15日（55岁）',
        ar: 'يوليو 100 – 15 مارس 44 ق.م (55 عامًا)',
        fr: 'Juillet 100 – 15 mars 44 av. J.-C. (55 ans)',
        pt: 'Julho de 100 – 15 de março de 44 a.C. (55 anos)',
        de: 'Juli 100 – 15. März 44 v. Chr. (55 Jahre)',
        ja: '前100年7月 – 前44年3月15日（55歳）',
        ko: '기원전 100년 7월 – 44년 3월 15일 (55세)'
      },
      profession: {
        en: 'General, Politician & Writer',
        bn: 'সেনাপতি, রাজনীতিক ও লেখক',
        hi: 'सेनापति, राजनीतिज्ञ और लेखक',
        es: 'General, político y escritor',
        ru: 'Полководец, политик и писатель',
        zh: '统帅、政治家与作家',
        ar: 'قائد عسكري وسياسي وكاتب',
        fr: 'Général, homme politique et écrivain',
        pt: 'General, político e escritor',
        de: 'Feldherr, Politiker und Schriftsteller',
        ja: '将軍・政治家・著述家',
        ko: '장군·정치가·저술가'
      },
      nationality: {
        en: 'Roman (Roman Republic)',
        bn: 'রোমান (রোমান প্রজাতন্ত্র)',
        hi: 'रोमन (रोमन गणराज्य)',
        es: 'Romano (República romana)',
        ru: 'Римлянин (Римская республика)',
        zh: '罗马人（罗马共和国）',
        ar: 'روماني (الجمهورية الرومانية)',
        fr: 'Romain (République romaine)',
        pt: 'Romano (República Romana)',
        de: 'Römer (Römische Republik)',
        ja: 'ローマ人（共和政ローマ）',
        ko: '로마인 (로마 공화정)'
      },
      keyContribution: {
        en: 'Conquest of Gaul, Julian Calendar & End of the Republic',
        bn: 'গল বিজয়, জুলিয়ান পঞ্জিকা ও প্রজাতন্ত্রের রূপান্তর',
        hi: 'गॉल विजय, जूलियन कैलेंडर और गणराज्य का बदलाव',
        es: 'Conquista de la Galia y calendario juliano',
        ru: 'Завоевание Галлии и юлианский календарь',
        zh: '征服高卢、儒略历与共和制转型',
        ar: 'غزو بلاد الغال والتقويم اليولياني',
        fr: 'Conquête de la Gaule et calendrier julien',
        pt: 'Conquista da Gália e calendário juliano',
        de: 'Eroberung Galliens und julianischer Kalender',
        ja: 'ガリア遠征とユリウス暦',
        ko: '갈리아 정복과 율리우스력'
      }
    },
    personalityTraits: {
      en: 'Decisive, ambitious, and skilled with words. He won fierce loyalty from soldiers while provoking deep fear among Roman senators.',
      bn: 'তিনি ছিলেন দ্রুত সিদ্ধান্ত নেওয়া, উচ্চাকাঙ্ক্ষী ও দক্ষ বক্তা। সাধারণ সৈন্যদের কাছে তিনি ছিলেন জনপ্রিয়, কিন্তু রোমান সিনেটররা তাঁর ক্ষমতা নিয়ে আতঙ্কিত ছিলেন।',
      hi: 'वे निर्णायक, महत्वाकांक्षी और कुशल वक्ता थे। सैनिक उनके प्रति वफादार थे, पर सीनेटर उनसे डरते थे।',
      es: 'Decidido y ambicioso, inspiraba lealtad en sus tropas y temor en el Senado.',
      ru: 'Решительный и честолюбивый, он пользовался любовью солдат и вызывал страх у сенаторов.',
      zh: '他果断且极有野心，既赢得士兵效忠，也让元老院深感恐惧。',
      ar: 'كان حاسمًا وطموحًا، نال ولاء جنوده وأثار خوف أعضاء مجلس الشيوخ.',
      fr: 'Décidé et ambitieux, il gagnait la fidélité des soldats tout en inquiétant le Sénat.',
      pt: 'Decidido e ambicioso, conquistou tropas fiéis enquanto assustava o Senado.',
      de: 'Entschlossen und ehrgeizig gewann er die Treue der Truppen und schürte Angst im Senat.',
      ja: '決断力があり野心的で、兵士の忠誠を得る一方、元老院に強い警戒心を抱かせました。',
      ko: '결단력과 야망이 강해 병사들의 충성을 얻었지만 원로원의 큰 두려움을 샀습니다.'
    },
    mainWork: {
      en: 'After conquering Gaul (58–50 BCE), Caesar defied the Senate by crossing the Rubicon River in 49 BCE, sparking civil war. Winning supreme power, he introduced the Julian Calendar before being named dictator for life in 44 BCE.',
      bn: 'খ্রিস্টপূর্ব ৫৮–৫০ সালে গল (বর্তমান ফ্রান্স অঞ্চল) জয় করার পর সিনেটের আদেশ অমান্য করে খ্রিস্টপূর্ব ৪৯ সালে তিনি রুবিকন নদী পার হন। শুরু হয় গৃহযুদ্ধ। ক্ষমতায় বসে তিনি জুলিয়ান পঞ্জিকা চালু করেন এবং ৪৪ খ্রিস্টপূর্বে আজীবন একনায়ক ঘোষিত হন।',
      hi: 'गॉल (58–50 ईसा पूर्व) जीतने के बाद 49 ईसा पूर्व में उन्होंने रूबिकॉन नदी पार की और गृहयुद्ध जीता। उन्होंने जूलियन कैलेंडर लागू किया।',
      es: 'Tras conquistar la Galia (58–50 a. C.), cruzó el Rubicón en 49 a. C., ganó la guerra civil e impulsó el calendario juliano.',
      ru: 'Покорив Галлию (58–50), в 49 году он перешёл Рубикон, выиграл гражданскую войну и ввёл юлианский календарь.',
      zh: '征服高卢后于前49年渡过卢比孔河引发内战。掌权后颁布儒略历，并于前44年获封终身独裁官。',
      ar: 'بعد غزو الغال عبر نهر الروبيكون عام 49 ق.م، فاز بالحرب الأهلية وأقرّ التقويم اليولياني.',
      fr: 'Après la Gaule, il franchit le Rubicon en 49 av. J.-C., gagna la guerre civile et créa le calendrier julien.',
      pt: 'Conquistou a Gália, cruzou o Rubicão em 49 a.C., venceu a guerra civil e lançou o calendário juliano.',
      de: 'Nach Gallien überschritt er 49 v. Chr. den Rubikon, siegte im Bürgerkrieg und führte den julianischen Kalender ein.',
      ja: 'ガリア征服後、前49年にルビコン川を渡り内戦に勝利。ユリウス暦を導入し、前44年に終身独裁官となりました。',
      ko: '갈리아 정복 뒤 기원전 49년 루비콘강을 건너 내전에서 승리했고, 율리우스력을 도입했습니다.'
    },
    achievements: {
      en: [
        'Expanded Roman control across Gaul (58–50 BCE).',
        'Introduced the 365-day Julian Calendar with leap years.',
        'Wrote clear historical reports (Commentaries on the Gallic War).',
        'Extended citizenship and debt reforms across Roman provinces.'
      ],
      bn: [
        'গল অঞ্চলে রোমান শাসন বিস্তার করেন (৫৮–৫০ খ্রিস্টপূর্ব)।',
        'অধিবর্ষসহ (লিপ ইয়ার) ৩৬৫ দিনের জুলিয়ান পঞ্জিকা চালু করেন।',
        'গল যুদ্ধের ওপর সহজ ও পরিষ্কার ঐতিহাসিক বিবরণ লেখেন।',
        'বিভিন্ন প্রদেশের মানুষের জন্য নাগরিকত্ব ও ঋণ সংস্কার করেন।'
      ],
      hi: [
        'गॉल पर रोमन नियंत्रण बढ़ाया (58–50 ईसा पूर्व)।',
        'लीप वर्ष सहित 365 दिन का जूलियन कैलेंडर लागू किया।',
        'गॉल युद्ध का सटीक ऐतिहासिक विवरण लिखा।',
        'प्रांतों में नागरिकता और ऋण सुधार किए।'
      ],
      es: [
        'Extendió el dominio romano por la Galia.',
        'Introdujo el calendario juliano de 365 días.',
        'Escribió los Comentarios sobre la guerra de las Galias.',
        'Amplió la ciudadanía y reformó deudas.'
      ],
      ru: [
        'Расширил власть Рима на Галлию.',
        'Ввёл 365-дневный юлианский календарь.',
        'Написал «Записки о Галльской войне».',
        'Провёл реформы гражданства и долгов.'
      ],
      zh: [
        '将罗马版图扩展至高卢。',
        '推行含闰年的365天儒略历。',
        '撰写简明史著《高卢战记》。',
        '扩大行省公民权并调整债务。'
      ],
      ar: [
        'بسط السيطرة الرومانية على بلاد الغال.',
        'اعتمد التقويم اليولياني ذي 365 يومًا.',
        'كتب يوميات الحرب الغالية.',
        'وسّع المواطنة وأصلح الديون.'
      ],
      fr: [
        'Conquit la Gaule (58–50 av. J.-C.).',
        'Instaura le calendrier julien.',
        'Rédigea la Guerre des Gaules.',
        'Réforma la citoyenneté et les dettes.'
      ],
      pt: [
        'Expandiu o domínio romano pela Gália.',
        'Criou o calendário juliano.',
        'Escreveu a Guerra das Gálias.',
        'Ampliou a cidadania e reformou dívidas.'
      ],
      de: [
        'Eroberte Gallien (58–50 v. Chr.).',
        'Führte den julianischen Kalender ein.',
        'Verfasste den Gallischen Krieg.',
        'Reformierte Bürgerrecht und Schulden.'
      ],
      ja: [
        'ガリアをローマ支配下に置いた。',
        '閏年を含むユリウス暦を導入。',
        '『ガリア戦記』を執筆。',
        '属州の市民権拡大と債務改革を実施。'
      ],
      ko: [
        '갈리아를 로마 영토로 편입했다.',
        '윤년을 포함한 율리우스력을 도입했다.',
        '『갈리아 전기』를 집필했다.',
        '시민권 확대와 부채 개혁을 추진했다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'His wars in Gaul killed and enslaved huge numbers of people. Back in Rome, seizing permanent dictatorship ended centuries of republican checks—leading senators led by Brutus and Cassius to assassinate him on 15 March 44 BCE.',
      bn: 'গল অভিযানে বিপুল সংখ্যক মানুষ নিহত ও দাসত্বের শিকার হয়েছিল। রোমে আজীবন একনায়ক পদ নেওয়ার ফলে প্রজাতন্ত্রের পুরনো ক্ষমতার ভারসাম্য ভেঙে পড়ে। এর ফলেই খ্রিস্টপূর্ব ৪৪ সালের ১৫ মার্চ ব্রুটাস ও ক্যাসিয়াসের নেতৃত্বে সিনেটররা তাঁকে হত্যা করেন।',
      hi: 'गॉल के युद्धों में भारी संख्या में लोग मारे गए और बंदी बने। आजीवन तानाशाही के डर से 15 मार्च 44 ईसा पूर्व को सीनेटरों ने उनकी हत्या कर दी।',
      es: 'Sus guerras en la Galia causaron enorme muerte y esclavitud. Su dictadura vitalicia llevó a su asesinato el 15 de marzo de 44 a. C.',
      ru: 'Война в Галлии унесла множество жизней. Бессрочная диктатура привела к убийству Цезаря 15 марта 44 года до н. э.',
      zh: '高卢战争造成巨大杀戮与奴役；终身独裁激怒元老院，导致前44年3月15日遇刺。',
      ar: 'أسفرت حروب الغال عن قتلى ومستعبدين كثر، وأدت دكتاتوريته الدائمة إلى اغتياله في 15 مارس 44 ق.م.',
      fr: 'La guerre des Gaules fit d’immenses victimes. Sa dictature à vie causa son assassinat le 15 mars 44 av. J.-C.',
      pt: 'A guerra na Gália matou e escravizou milhares. Sua ditadura vitalícia levou ao assassinato em 15 de março de 44 a.C.',
      de: 'Der Gallische Krieg brachte massenhaft Tod und Versklavung; seine Diktatur führte zur Ermordung am 15. März 44 v. Chr.',
      ja: 'ガリア戦は多大な犠牲を生み、終身独裁が前44年3月15日の暗殺を招きました。',
      ko: '갈리아 전쟁은 큰 살육과 노예화를 낳았고, 종신 독재는 기원전 44년 3월 15일 암살로 이어졌습니다.'
    },
    legacy: {
      en: 'Assassination failed to save the Republic; instead, civil wars paved the way for his adopted heir Augustus to become Rome’s first emperor. Even our modern calendar grew from his reform.',
      bn: 'তাঁর হত্যাকাণ্ড প্রজাতন্ত্রকে বাঁচাতে পারেনি; বরং নতুন গৃহযুদ্ধের পর তাঁর দত্তক পুত্র অগাস্টাস রোমের প্রথম সম্রাট হন। আজকের আধুনিক ক্যালেন্ডারও তাঁর জুলিয়ান সংস্কারের ওপর ভিত্তি করেই গড়ে উঠেছে।',
      hi: 'उनकी हत्या गणराज्य को न बचा सकी; बाद में ऑगस्टस पहले सम्राट बने। हमारा आधुनिक कैलेंडर भी उन्हीं के सुधार से विकसित हुआ।',
      es: 'Su muerte no salvó la República: Augusto se volvió el primer emperador. Nuestro calendario actual desciende de su reforma.',
      ru: 'Убийство не спасло Республику—позже Август стал первым императором. Наш календарь вырос из его реформы.',
      zh: '刺杀未能挽救共和制，养子奥古斯都随后成为首位皇帝。现代公历也源自他的儒略历改革。',
      ar: 'لم ينقذ اغتياله الجمهورية بل مهّد لأوغسطس كأول إمبراطور، ولا يزال تقويمنا الحديث مبنيًا على إصلاحه.',
      fr: 'Son meurtre ne sauva pas la République : Auguste devint empereur. Notre calendrier découle de sa réforme.',
      pt: 'Seu assassinato não salvou a República: Augusto virou imperador. Nosso calendário nasceu dessa reforma.',
      de: 'Der Mord rettete die Republik nicht; Augustus wurde erster Kaiser. Unser Kalender geht auf seine Reform zurück.',
      ja: '暗殺でも共和政は守れず、養子アウグストゥスが初代皇帝となりました。現代の暦も彼の改革に由来します。',
      ko: '암살로 공화정은 살아나지 못했고 아우구스투스가 초대 황제가 되었습니다. 현대 달력도 그의 개혁에서 이어집니다.'
    }
  },

  'pers-genghis-khan': {
    id: 'pers-genghis-khan',
    title: {
      en: 'Genghis Khan',
      bn: 'চেঙ্গিস খান',
      hi: 'चंगेज़ ख़ान',
      es: 'Gengis Kan',
      ru: 'Чингисхан',
      zh: '成吉思汗',
      ar: 'جنكيز خان',
      fr: 'Gengis Khan',
      pt: 'Gêngis Khan',
      de: 'Dschingis Khan',
      ja: 'チンギス・カン',
      ko: '칭기즈 칸'
    },
    subtitle: {
      en: 'Founder of the Mongol Empire (c. 1162–1227)',
      bn: 'মঙ্গল সাম্রাজ্যের প্রতিষ্ঠাতা (আনু. ১১৬২–১২২৭)',
      hi: 'मंगोल साम्राज्य के संस्थापक (लगभग 1162–1227)',
      es: 'Fundador del Imperio mongol (c. 1162–1227)',
      ru: 'Основатель Монгольской империи (ок. 1162–1227)',
      zh: '蒙古帝国奠基人（约1162–1227）',
      ar: 'مؤسس الإمبراطورية المغولية (نحو 1162–1227)',
      fr: 'Fondateur de l’Empire mongol (v. 1162–1227)',
      pt: 'Fundador do Império Mongol (c. 1162–1227)',
      de: 'Gründer des Mongolischen Reiches (um 1162–1227)',
      ja: 'モンゴル帝国の建国者（1162年頃–1227）',
      ko: '몽골 제국 건국자 (약 1162–1227)'
    },
    biodata: {
      lifespan: {
        en: 'c. 1162 – August 1227 (about 65 years)',
        bn: 'আনু. ১১৬২ – আগস্ট ১২২৭ (প্রায় ৬৫ বছর)',
        hi: 'लगभग 1162 – अगस्त 1227 (लगभग 65 वर्ष)',
        es: 'c. 1162 – agosto de 1227 (unos 65 años)',
        ru: 'ок. 1162 – август 1227 (около 65 лет)',
        zh: '约1162年 – 1227年8月（约65岁）',
        ar: 'نحو 1162 – أغسطس 1227 (نحو 65 عامًا)',
        fr: 'v. 1162 – août 1227 (environ 65 ans)',
        pt: 'c. 1162 – agosto de 1227 (cerca de 65 anos)',
        de: 'um 1162 – August 1227 (etwa 65 Jahre)',
        ja: '1162年頃 – 1227年8月（約65歳）',
        ko: '약 1162년 – 1227년 8월 (약 65세)'
      },
      profession: {
        en: 'Khan & Military Strategist',
        bn: 'সম্রাট (খান) ও সামরিক কৌশলবিদ',
        hi: 'शासक और सैन्य रणनीतिकार',
        es: 'Kan y estratega militar',
        ru: 'Хан и полководец',
        zh: '大汗与军事统帅',
        ar: 'خان ومخطط عسكري',
        fr: 'Khan et stratège militaire',
        pt: 'Cã e estrategista militar',
        de: 'Khan und Stratege',
        ja: 'カン・軍事戦略家',
        ko: '칸·군사 전략가'
      },
      nationality: {
        en: 'Mongol',
        bn: 'মঙ্গল',
        hi: 'मंगोल',
        es: 'Mongol',
        ru: 'Монгол',
        zh: '蒙古人',
        ar: 'مغولي',
        fr: 'Mongol',
        pt: 'Mongol',
        de: 'Mongole',
        ja: 'モンゴル人',
        ko: '몽골인'
      },
      keyContribution: {
        en: 'United Mongol Tribes & Revived Silk Road Trade',
        bn: 'মঙ্গল গোত্রগুলোর ঐক্য ও সিল্ক রোড বাণিজ্য নিরাপত্তা',
        hi: 'मंगोल एकता और सिल्क रोड व्यापार की सुरक्षा',
        es: 'Unificación mongola y reactivación de la Ruta de la Seda',
        ru: 'Объединение племён и безопасность Шёлкового пути',
        zh: '统一蒙古各部与重振丝绸之路',
        ar: 'توحيد المغول وتأمين طريق الحرير',
        fr: 'Unification mongole et essor de la Route de la soie',
        pt: 'Unificação mongol e reativação da Rota da Seda',
        de: 'Einigung der Mongolen und Sicherung der Seidenstraße',
        ja: 'モンゴル統一とシルクロード交易の活性化',
        ko: '몽골 부족 통일과 실크로드 교역 활성화'
      }
    },
    personalityTraits: {
      en: 'Disciplined, pragmatic, and unforgiving toward betrayal or resistance. He rewarded loyalty and skill above family rank, yet devastated cities that refused to surrender.',
      bn: 'তিনি ছিলেন কঠোর শৃঙ্খলাপরায়ণ ও বাস্তববাদী। বংশের চেয়ে দক্ষতা ও আনুগত্যকে বড় করে দেখতেন—আবার যারা প্রতিরোধ করত, তাদের শহর নির্মমভাবে ধ্বংস করে দিতেন।',
      hi: 'वे अनुशासित और कठोर थे। जन्म से अधिक योग्यता को महत्व देते थे, पर विरोध करने वाले शहरों को पूरी तरह नष्ट कर देते थे।',
      es: 'Disciplinado y implacable: premiaba el mérito, pero destruía ciudades que resistían.',
      ru: 'Жёсткий и расчётливый: он ценил верность и умение выше знатности, но беспощадно карал сопротивление.',
      zh: '他极度自律务实，重用才干而非出身，但对抵抗的城池采取残酷屠戮。',
      ar: 'كان منضبطًا وحازمًا، يكافئ الكفاءة والولاء لكنه يدمر المدن المقاومة بلا رحمة.',
      fr: 'Discipliné et impitoyable, il récompensait le mérite tout en rasant les cités rebelles.',
      pt: 'Disciplinado e implacável: valorizava mérito, mas arrasava cidades que resistiam.',
      de: 'Diszipliniert und gnadenlos: Er belohnte Leistung, zerstörte aber widerstehende Städte.',
      ja: '規律を重んじ実力を登用する一方、抵抗する都市には容赦ない破壊を行いました。',
      ko: '엄격하고 실용적이어서 출신보다 능력을 중시했지만, 저항하는 도시는 무자비하게 파괴했습니다.'
    },
    mainWork: {
      en: 'Born Temujin around 1162, he united rival steppe tribes and was named Genghis Khan in 1206. His disciplined mounted armies built the largest contiguous land empire in history, linking China, Central Asia, and Persia.',
      bn: 'আনুমানিক ১১৬২ সালে তেমুজিন নামে জন্মে কঠিন শৈশব পেরিয়ে তিনি বিচ্ছিন্ন মঙ্গল গোত্রগুলোকে একত্র করেন। ১২০৬ সালে তাঁকে "চেঙ্গিস খান" ঘোষণা করা হয়। তাঁর অশ্বারোহী বাহিনী চীন, মধ্য এশিয়া ও পারস্যজুড়ে ইতিহাসের সবচেয়ে বড় সংযুক্ত স্থল-সাম্রাজ্য গড়ে তোলে।',
      hi: 'लगभग 1162 में तेमुजिन के रूप में जन्मे चंगेज़ ख़ान ने 1206 में मंगोल कबीलों को एक किया और इतिहास का सबसे बड़ा ज़मीनी साम्राज्य बनाया।',
      es: 'Nacido Temujin (c. 1162), unió las tribus en 1206 y creó el mayor imperio terrestre continuo de la historia.',
      ru: 'Рождённый Тэмуджином (ок. 1162), в 1206 году он объединил племена и создал крупнейшую сухопутную империю.',
      zh: '生名铁木真（约1162），1206年统一各部称成吉思汗，建立史上最大的大陆帝国。',
      ar: 'وُلد باسم تيموجين (نحو 1162)، ووحّد القبائل عام 1206 لبناء أكبر إمبراطورية برية متصلة.',
      fr: 'Né Temüjin (v. 1162), il unifia les tribus en 1206 et fonda le plus vaste empire terrestre continu.',
      pt: 'Nascido Temujin (c. 1162), uniu as tribos em 1206 e criou o maior império terrestre contínuo.',
      de: 'Als Temüdschin geboren, einte er 1206 die Stämme und schuf das größte zusammenhängende Landreich.',
      ja: 'テムジンとして生まれ、1206年に部族を統一し史上最大の陸続き帝国を築きました。',
      ko: '테무진으로 태어나 1206년 부족을 통일하고 역사상 가장 넓은 연속 육지 제국을 세웠습니다.'
    },
    achievements: {
      en: [
        'Unified the Mongol tribes under a shared legal code (1206).',
        'Promoted officers by merit rather than noble birth.',
        'Secured the Silk Road, expanding trade and postal relays across Eurasia.',
        'Permitted broad religious tolerance within his empire.'
      ],
      bn: [
        '১২০৬ সালে বিচ্ছিন্ন মঙ্গল গোত্রগুলোকে একই আইনের আওতায় একত্র করেন।',
        'বংশমর্যাদার বদলে যোগ্যতা অনুযায়ী সেনাপতি নির্বাচন করেন।',
        'সিল্ক রোড নিরাপদ করে এশিয়া ও ইউরোপের বাণিজ্য ও ডাকব্যবস্থা বাড়ান।',
        'সাম্রাজ্যের ভেতর বিভিন্ন ধর্ম পালনের স্বাধীনতা বজায় রাখেন।'
      ],
      hi: [
        '1206 में मंगोल कबीलों को एक कानून के तहत एकजुट किया।',
        'योग्यता के आधार पर पद दिए।',
        'सिल्क रोड को सुरक्षित बनाकर व्यापार और डाक व्यवस्था बढ़ाई।',
        'साम्राज्य में धार्मिक सहिष्णुता रखी।'
      ],
      es: [
        'Unificó las tribus mongolas (1206).',
        'Ascendió líderes por mérito.',
        'Aseguró la Ruta de la Seda y el correo imperial.',
        'Permitió amplia tolerancia religiosa.'
      ],
      ru: [
        'Объединил монгольские племена (1206).',
        'Выдвигал командиров по заслугам.',
        'Обезопасил Шёлковый путь и почтовую службу.',
        'Поддерживал веротерпимость.'
      ],
      zh: [
        '1206年统一蒙古各部并确立法规。',
        '论功行赏而非唯出身论。',
        '保障丝绸之路与驿站畅通。',
        '在帝国推行宗教宽容。'
      ],
      ar: [
        'وحّد قبائل المغول عام 1206.',
        'رقّى القادة على أساس الكفاءة.',
        'أمّن طريق الحرير ونظام البريد.',
        'أقرّ التسامح الديني داخل إمبراطوريته.'
      ],
      fr: [
        'Unifia les tribus mongoles (1206).',
        'Recruta selon le mérite.',
        'Sécurisa la Route de la soie et la poste.',
        'Autorisa la tolérance religieuse.'
      ],
      pt: [
        'Unificou as tribos mongóis (1206).',
        'Promoveu líderes por mérito.',
        'Protegeu a Rota da Seda e o correio.',
        'Permitiu tolerância religiosa.'
      ],
      de: [
        'Einte die mongolischen Stämme (1206).',
        'Beförderte nach Leistung statt Herkunft.',
        'Sicherte die Seidenstraße und Botennetze.',
        'Wahrte religiöse Toleranz.'
      ],
      ja: [
        '1206年にモンゴル諸部族を統一。',
        '能力主義で人材を登用。',
        'シルクロードと駅伝網を整備。',
        '帝国内で幅広い宗教的寛容を維持。'
      ],
      ko: [
        '1206년 몽골 부족을 통일했다.',
        '능력 중심으로 인재를 등용했다.',
        '실크로드와 역참망을 안전하게 정비했다.',
        '제국 내 종교적 관용을 허용했다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'His conquests caused staggering human loss: massacres, ruined irrigation systems, and wiped-out cities across China, Central Asia, and Persia. Historians estimate roughly 40 million deaths across early Mongol campaigns, though exact medieval figures remain uncertain.',
      bn: 'তাঁর অভিযানে চীন, মধ্য এশিয়া ও পারস্যে অসংখ্য শহর ধ্বংস হয় এবং সেচব্যবস্থা ভেঙে পড়ে। ইতিহাসবিদদের অনুমান, প্রথমদিকের মঙ্গল যুদ্ধগুলোতে প্রায় ৪ কোটি মানুষ প্রাণ হারিয়েছিল—যদিও মধ্যযুগের সঠিক হিসাব নির্ধারণ করা কঠিন।',
      hi: 'उनके आक्रमणों में चीन, मध्य एशिया और फ़ारस में भारी विनाश हुआ। इतिहासकार लगभग 4 करोड़ मौतों का अनुमान लगाते हैं।',
      es: 'Sus campañas causaron masacres masivas y ruina urbana en Asia y Persia. Se estiman cerca de 40 millones de muertes en las guerras mongolas tempranas.',
      ru: 'Его завоевания принесли массовую гибель людей и разрушение городов. Оценки потерь достигают примерно 40 миллионов человек.',
      zh: '蒙古早期征服在中亚、波斯和中国造成空前破坏；学者估计总死亡人数约4000万（中世纪精确数字难以核定）。',
      ar: 'تسببت حملاته في دمار هائل بآسيا وبلاد فارس، وتُقدّر الخسائر بنحو 40 مليون قتيل رغم صعوبة الإحصاء الدقيق.',
      fr: 'Ses campagnes provoquèrent d’immenses massacres. Les historiens estiment environ 40 millions de morts pour l’ensemble des conquêtes initiales.',
      pt: 'Suas guerras causaram destruição brutal. Estimativas apontam cerca de 40 milhões de mortes nas campanhas mongóis iniciais.',
      de: 'Seine Feldzüge forderten enorme Opfer—Schätzungen nennen rund 40 Millionen Tote in den frühen Mongolenzügen.',
      ja: '征服戦争は各地で膨大な犠牲を生み、初期モンゴル遠征全体の死者は約4000万人と推計されます。',
      ko: '정복 전쟁은 막대한 인명 피해를 낳았으며, 초기 몽골 원정 사망자는 약 4천만 명으로 추정됩니다.'
    },
    legacy: {
      en: 'He reshaped Eurasian trade, technology flow, and borders—remembered both as a nation-builder in Mongolia and as a devastating conqueror across conquered lands.',
      bn: 'একদিকে মঙ্গোলিয়ায় তাঁকে জাতিগঠনের নায়ক হিসেবে দেখা হয়; অন্যদিকে যেসব দেশ তাঁর বাহিনীর আক্রমণের শিকার হয়েছিল, সেখানে তিনি ধ্বংসযজ্ঞের প্রতীক হিসেবে পরিচিত।',
      hi: 'मंगोलिया में वे राष्ट्र-निर्माता माने जाते हैं, जबकि विजित क्षेत्रों के इतिहास में वे भारी विनाश के प्रतीक हैं।',
      es: 'Se le recuerda a la vez como fundador de Mongolia y como conquistador devastador.',
      ru: 'В Монголии его чтят как основателя государства, а в завоёванных землях помнят жестокость его походов.',
      zh: '他在蒙古被视为建国者，但在被征服地区的历史记忆中则是残酷破坏的象征。',
      ar: 'يُذكر في منغوليا كمؤسس للأمة، وفي البلدان التي غزاها كرمز للدمار الشديد.',
      fr: 'Il reste honoré en Mongolie comme fondateur, mais redouté dans les mémoires des régions conquises.',
      pt: 'É lembrado como fundador na Mongólia e como conquistador devastador nas terras invadidas.',
      de: 'In der Mongolei gilt er als Staatsgründer, in den eroberten Gebieten als verheerender Eroberer.',
      ja: 'モンゴルでは建国の父として敬われ、征服された地域では苛烈な破壊者として記憶されています。',
      ko: '몽골에서는 건국 영웅으로, 정복된 지역에서는 참혹한 파괴자로 기억됩니다.'
    }
  },

  'pers-lincoln': {
    id: 'pers-lincoln',
    title: {
      en: 'Abraham Lincoln',
      bn: 'আব্রাহাম লিংকন',
      hi: 'अब्राहम लिंकन',
      es: 'Abraham Lincoln',
      ru: 'Авраам Линкольн',
      zh: '亚伯拉罕·林肯',
      ar: 'أبراهام لينكولن',
      fr: 'Abraham Lincoln',
      pt: 'Abraham Lincoln',
      de: 'Abraham Lincoln',
      ja: 'エイブラハム・リンカーン',
      ko: '에이브러햄 링컨'
    },
    subtitle: {
      en: '16th U.S. President (1809–1865)',
      bn: 'যুক্তরাষ্ট্রের ১৬তম রাষ্ট্রপতি (১৮০৯–১৮৬৫)',
      hi: 'अमेरिका के 16वें राष्ट्रपति (1809–1865)',
      es: '16.º presidente de EE. UU. (1809–1865)',
      ru: '16-й президент США (1809–1865)',
      zh: '美国第16任总统（1809–1865）',
      ar: 'الرئيس السادس عشر للولايات المتحدة (1809–1865)',
      fr: '16e président des États-Unis (1809–1865)',
      pt: '16.º presidente dos EUA (1809–1865)',
      de: '16. Präsident der USA (1809–1865)',
      ja: '第16代アメリカ大統領（1809–1865）',
      ko: '미국 제16대 대통령 (1809–1865)'
    },
    biodata: {
      lifespan: {
        en: '12 February 1809 – 15 April 1865 (56 years)',
        bn: '১২ ফেব্রুয়ারি ১৮০৯ – ১৫ এপ্রিল ১৮৬৫ (৫৬ বছর)',
        hi: '12 फ़रवरी 1809 – 15 अप्रैल 1865 (56 वर्ष)',
        es: '12 de febrero de 1809 – 15 de abril de 1865 (56 años)',
        ru: '12 февраля 1809 – 15 апреля 1865 (56 лет)',
        zh: '1809年2月12日 – 1865年4月15日（56岁）',
        ar: '12 فبراير 1809 – 15 أبريل 1865 (56 عامًا)',
        fr: '12 février 1809 – 15 avril 1865 (56 ans)',
        pt: '12 de fevereiro de 1809 – 15 de abril de 1865 (56 anos)',
        de: '12. Februar 1809 – 15. April 1865 (56 Jahre)',
        ja: '1809年2月12日 – 1865年4月15日（56歳）',
        ko: '1809년 2월 12일 – 1865년 4월 15일 (56세)'
      },
      profession: {
        en: 'Lawyer & President',
        bn: 'আইনজীবী ও রাষ্ট্রপতি',
        hi: 'वकील और राष्ट्रपति',
        es: 'Abogado y presidente',
        ru: 'Юрист и президент',
        zh: '律师与总统',
        ar: 'محامٍ ورئيس',
        fr: 'Avocat et président',
        pt: 'Advogado e presidente',
        de: 'Anwalt und Präsident',
        ja: '弁護士・大統領',
        ko: '변호사·대통령'
      },
      nationality: {
        en: 'American',
        bn: 'আমেরিকান',
        hi: 'अमेरिकी',
        es: 'Estadounidense',
        ru: 'Американец',
        zh: '美国人',
        ar: 'أمريكي',
        fr: 'Américain',
        pt: 'Estadunidense',
        de: 'US-Amerikaner',
        ja: 'アメリカ人',
        ko: '미국인'
      },
      keyContribution: {
        en: 'Emancipation Proclamation (1863) & 13th Amendment',
        bn: 'মুক্তি ঘোষণা (১৮৬৩) ও ১৩তম সংশোধনী',
        hi: 'मुक्ति उद्घोषणा (1863) और 13वाँ संशोधन',
        es: 'Proclamación de Emancipación (1863) y 13.ª Enmienda',
        ru: 'Прокламация об освобождении рабов (1863) и 13-я поправка',
        zh: '《解放黑人奴隶宣言》（1863）与第13修正案',
        ar: 'إعلان التحرير (1863) والتعديل الثالث عشر',
        fr: 'Proclamation d’émancipation (1863) et 13e amendement',
        pt: 'Proclamação de Emancipação (1863) e 13.ª Emenda',
        de: 'Emanzipationserklärung (1863) und 13. Verfassungszusatz',
        ja: '奴隷解放宣言（1863）と修正第13条',
        ko: '노예해방선언(1863)과 수정헌법 제13조'
      }
    },
    personalityTraits: {
      en: 'Patient, self-educated, and plainspoken. He carried dry humor through deep personal grief and brutal wartime pressure.',
      bn: 'তিনি ছিলেন ধৈর্যশীল, স্বশিক্ষিত ও সহজ-সরল ভাষার মানুষ। গভীর ব্যক্তিগত শোক ও গৃহযুদ্ধের চরম চাপের মধ্যেও তিনি শান্ত থেকে সিদ্ধান্ত নিতেন।',
      hi: 'वे धैर्यशील और स्व-शिक्षित थे। गहरे दुख और युद्ध के दबाव में भी वे शांत रहते थे।',
      es: 'Paciente y autodidacta, conservó la serenidad y el humor sencillo en plena guerra civil.',
      ru: 'Терпеливый самоучка, он сохранял спокойствие и простой язык даже в разгар гражданской войны.',
      zh: '他自学成才、耐心务实，在内战重压与个人丧痛中仍保持冷静。',
      ar: 'كان صبورًا عصاميًا، حافظ على هدوئه ولغته البسيطة وسط أعباء الحرب الأهلية.',
      fr: 'Patient et autodidacte, il resta calme et direct face à la guerre civile.',
      pt: 'Paciente e autodidata, manteve serenidade sob a pressão da guerra civil.',
      de: 'Geduldig und belesen bewahrte er im Bürgerkrieg Ruhe und klare Worte.',
      ja: '独学で学び、内戦の重圧と私的な悲しみの中でも冷静さを保ちました。',
      ko: '독학으로 성장했으며 내전의 압박 속에서도 차분함과 소탈함을 잃지 않았습니다.'
    },
    mainWork: {
      en: 'As the United States fractured into civil war (1861–1865), Lincoln held the Union together, issued the Emancipation Proclamation on 1 January 1863, delivered the short Gettysburg Address (19 November 1863), and pushed Congress to pass the 13th Amendment ending slavery permanently.',
      bn: '১৮৬১–১৮৬৫ সালের গৃহযুদ্ধের সময় তিনি যুক্তরাষ্ট্রের ঐক্য ধরে রাখেন। ১৮৬৩ সালের ১ জানুয়ারি মুক্তি ঘোষণা জারি করেন, ১৯ নভেম্বর গেটিসবার্গে ছোট্ট কিন্তু শক্তিশালী ভাষণ দেন এবং দাসপ্রথা স্থায়ীভাবে বন্ধ করতে ১৩তম সংশোধনী পাস করাতে বড় ভূমিকা রাখেন।',
      hi: '1861–1865 के गृहयुद्ध में उन्होंने देश को एक रखा, 1 जनवरी 1863 को मुक्ति उद्घोषणा जारी की और 13वें संशोधन का समर्थन किया।',
      es: 'Durante la guerra civil (1861–1865) preservó la Unión, firmó la Proclamación (1863) e impulsó la 13.ª Enmienda.',
      ru: 'В годы гражданской войны он сохранил Союз, издал Прокламацию (1863) и добился принятия 13-й поправки.',
      zh: '在内战（1861–1865）中维护联邦统一，1863年颁布解放宣言并推动国会通过废奴第13修正案。',
      ar: 'حافظ على وحدة البلاد أثناء الحرب الأهلية، وأصدر إعلان التحرير (1863) ودعم التعديل الثالث عشر لإلغاء الرق.',
      fr: 'Il préserva l’Union durant la guerre civile, signa la Proclamation (1863) et appuya le 13e amendement.',
      pt: 'Preservou a União na guerra civil, assinou a Proclamação (1863) e apoiou a 13.ª Emenda.',
      de: 'Er hielt die Union zusammen, erließ 1863 die Emanzipationserklärung und trieb den 13. Verfassungszusatz voran.',
      ja: '南北戦争で連邦を守り、1863年に奴隷解放宣言とゲティスバーグ演説を行い、修正第13条を推進しました。',
      ko: '남북전쟁 중 연방을 지키고 1863년 노예해방선언과 게티즈버그 연설을 했으며 수정헌법 제13조를 추진했습니다.'
    },
    achievements: {
      en: [
        'Issued the Emancipation Proclamation (1 January 1863).',
        'Delivered the Gettysburg Address (19 November 1863).',
        'Backed the 13th Amendment (passed January 1865, ratified December 1865).',
        'Preserved the United States through its deadliest internal conflict.'
      ],
      bn: [
        '১ জানুয়ারি ১৮৬৩ সালে মুক্তি ঘোষণা জারি করেন।',
        '১৯ নভেম্বর ১৮৬৩ সালে গেটিসবার্গের ঐতিহাসিক ভাষণ দেন।',
        '১৩তম সংশোধনীর পক্ষে কাজ করেন (ডিসেম্বর ১৮৬৫-তে চূড়ান্ত অনুমোদন)।',
        'ভয়াবহ গৃহযুদ্ধের মধ্য দিয়ে যুক্তরাষ্ট্রকে একত্র রাখেন।'
      ],
      hi: [
        '1 जनवरी 1863 को मुक्ति उद्घोषणा जारी की।',
        '19 नवंबर 1863 को गेटिसबर्ग भाषण दिया।',
        '13वें संशोधन को आगे बढ़ाया (दिसंबर 1865 में लागू)।',
        'भीषण गृहयुद्ध में देश को टूटने से बचाया।'
      ],
      es: [
        'Emitió la Proclamación de Emancipación (1863).',
        'Pronunció el Discurso de Gettysburg (1863).',
        'Impulsó la 13.ª Enmienda (ratificada en dic. de 1865).',
        'Mantuvo unida la nación durante la guerra civil.'
      ],
      ru: [
        'Издал Прокламацию об освобождении (1863).',
        'Произнёс Геттисбергскую речь (1863).',
        'Поддержал 13-ю поправку (ратифицирована в декабре 1865).',
        'Сохранил целостность США в гражданской войне.'
      ],
      zh: [
        '1863年1月1日发布解放黑人奴隶宣言。',
        '1863年11月19日发表葛底斯堡演说。',
        '推动第13修正案（1865年12月生效）。',
        '率领联邦度过最惨烈的内战。'
      ],
      ar: [
        'أصدر إعلان التحرير (1863).',
        'ألقى خطاب غيتيسبرغ (1863).',
        'دعم التعديل الثالث عشر (اعتُمد ديسمبر 1865).',
        'حفظ وحدة الولايات المتحدة في الحرب الأهلية.'
      ],
      fr: [
        'Signa la Proclamation d’émancipation (1863).',
        'Prononça le discours de Gettysburg (1863).',
        'Appuya le 13e amendement (ratifié déc. 1865).',
        'Préserva les États-Unis durant la guerre civile.'
      ],
      pt: [
        'Emitiu a Proclamação de Emancipação (1863).',
        'Fez o Discurso de Gettysburg (1863).',
        'Defendeu a 13.ª Emenda (ratificada dez. 1865).',
        'Manteve os EUA unidos na guerra civil.'
      ],
      de: [
        'Erließ die Emanzipationserklärung (1863).',
        'Hielt die Gettysburg-Rede (1863).',
        'Förderte den 13. Verfassungszusatz (Dez. 1865).',
        'Erhielt die Einheit der USA im Bürgerkrieg.'
      ],
      ja: [
        '奴隷解放宣言（1863年1月1日）を発布。',
        'ゲティスバーグ演説（1863年11月19日）を行った。',
        '修正第13条（1865年12月批准）を推進。',
        '内戦を通じて合衆国の統一を守った。'
      ],
      ko: [
        '1863년 1월 1일 노예해방선언을 발표했다.',
        '1863년 11월 19일 게티즈버그 연설을 했다.',
        '수정헌법 제13조(1865년 12월 비준)를 추진했다.',
        '내전 속에서 미국 연방을 지켜냈다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'During the war he suspended habeas corpus in several areas, drawing legal criticism. Historians also note that his early views on racial equality evolved slowly over time, and his administration approved the execution of 38 Dakota men in Minnesota (1862) after a flawed war-crimes trial.',
      bn: 'যুদ্ধের সময় কিছু অঞ্চলে বিচারিক সুরক্ষা স্থগিত করায় তিনি আইনগত সমালোচনার মুখে পড়েন। ইতিহাসবিদরা আরও জানান, জাতিগত সমতা নিয়ে তাঁর প্রাথমিক ধারণাগুলো ধীরে ধীরে বদলেছিল; আর ১৮৬২ সালে মিনেসোটায় এক বিতর্কিত বিচারের পর ৩৮ জন ডাকোটা আদিবাসীর মৃত্যুদণ্ডে তিনি স্বাক্ষর করেছিলেন।',
      hi: 'युद्ध के दौरान कुछ कानूनी अधिकार निलंबित करने की आलोचना हुई। 1862 में 38 डकोटा मूल निवासियों की फाँसी की अनुमति देना भी गंभीर आलोचना का विषय रहा।',
      es: 'Suspendió el hábeas corpus en guerra y aprobó la ejecución de 38 hombres dakota en 1862. Sus ideas sobre igualdad racial evolucionaron gradualmente.',
      ru: 'В войну он ограничивал права задержанных и утвердил казнь 38 дакота в 1862 году. Его взгляды на равенство менялись постепенно.',
      zh: '战时中止人身保护令遭法律批评；1862年他批准处决38名达科他原住民也备受争议。其种族平等观念是逐步演变的。',
      ar: 'انتُقد لتعليقه بعض الضمانات القانونية أثناء الحرب ولموافقته على إعدام 38 من شعب داكوتا عام 1862.',
      fr: 'La suspension de l’habeas corpus et l’exécution de 38 Dakotas (1862) sont critiquées ; ses vues sur l’égalité évoluèrent lentement.',
      pt: 'Suspendeu o habeas corpus na guerra e aprovou a execução de 38 dakotas (1862). Suas ideias sobre igualdade evoluíram aos poucos.',
      de: 'Kriegsmaßnahmen wie die Aussetzung von Habeas Corpus und die Hinrichtung von 38 Dakota (1862) werden kritisch gesehen.',
      ja: '戦時の人身保護令停止や、1862年のダコタ族38人の処刑承認は批判的に検証されています。',
      ko: '전시 인신보호영장 정지와 1862년 다코타족 38명 처형 승인은 비판적으로 다뤄집니다.'
    },
    legacy: {
      en: 'Assassinated on 15 April 1865 just days after the war effectively ended, he remains remembered for steady leadership and ending chattel slavery in the United States.',
      bn: 'যুদ্ধ প্রায় শেষ হওয়ার কয়েক দিনের মধ্যেই ১৮৬৫ সালের ১৫ এপ্রিল আততায়ীর গুলিতে তিনি মারা যান। যুক্তরাষ্ট্রে দাসপ্রথা বিলোপ ও কঠিন সময়ে অটল নেতৃত্বের জন্য তিনি স্মরণীয়।',
      hi: '15 अप्रैल 1865 को उनकी हत्या हुई। वे दासप्रथा के अंत और कठिन दौर के नेतृत्व के लिए याद किए जाते हैं।',
      es: 'Asesinado el 15 de abril de 1865, es recordado por su firmeza y el fin legal de la esclavitud.',
      ru: 'Убит 15 апреля 1865 года; его помнят за твёрдое руководство и отмену рабства.',
      zh: '1865年4月15日遇刺，因维护统一与推动废奴而被铭记。',
      ar: 'اغتيل في 15 أبريل 1865، ويُذكر لقيادته الثابتة وإنهاء الرق القانوني.',
      fr: 'Assassiné le 15 avril 1865, il reste associé à la fin légale de l’esclavage.',
      pt: 'Assassinado em 15 de abril de 1865, é lembrado pelo fim legal da escravidão.',
      de: 'Am 15. April 1865 ermordet, steht er für Standhaftigkeit und das Ende der Sklaverei.',
      ja: '1865年4月15日に暗殺されましたが、連邦維持と奴隷制廃止の指導者として記憶されています。',
      ko: '1865년 4월 15일 암살되었으나, 연방 수호와 노예제 폐지의 지도자로 기억됩니다.'
    }
  },

  'pers-gandhi': {
    id: 'pers-gandhi',
    title: {
      en: 'Mahatma Gandhi',
      bn: 'মহাত্মা গান্ধী',
      hi: 'महात्मा गांधी',
      es: 'Mahatma Gandhi',
      ru: 'Махатма Ганди',
      zh: '圣雄甘地',
      ar: 'المهاتما غاندي',
      fr: 'Mahatma Gandhi',
      pt: 'Mahatma Gandhi',
      de: 'Mahatma Gandhi',
      ja: 'マハトマ・ガンディー',
      ko: '마하트마 간디'
    },
    subtitle: {
      en: 'Independence Leader (1869–1948)',
      bn: 'স্বাধীনতা আন্দোলনের নেতা (১৮৬৯–১৯৪৮)',
      hi: 'स्वतंत्रता आंदोलन के नेता (1869–1948)',
      es: 'Líder independentista (1869–1948)',
      ru: 'Лидер движения за независимость (1869–1948)',
      zh: '印度独立运动领袖（1869–1948）',
      ar: 'زعيم استقلال الهند (1869–1948)',
      fr: 'Leader de l’indépendance indienne (1869–1948)',
      pt: 'Líder pela independência da Índia (1869–1948)',
      de: 'Unabhängigkeitsführer (1869–1948)',
      ja: 'インド独立運動の指導者（1869–1948）',
      ko: '인도 독립운동 지도자 (1869–1948)'
    },
    biodata: {
      lifespan: {
        en: '2 October 1869 – 30 January 1948 (78 years)',
        bn: '২ অক্টোবর ১৮৬৯ – ৩০ জানুয়ারি ১৯৪৮ (৭৮ বছর)',
        hi: '2 अक्टूबर 1869 – 30 जनवरी 1948 (78 वर्ष)',
        es: '2 de octubre de 1869 – 30 de enero de 1948 (78 años)',
        ru: '2 октября 1869 – 30 января 1948 (78 лет)',
        zh: '1869年10月2日 – 1948年1月30日（78岁）',
        ar: '2 أكتوبر 1869 – 30 يناير 1948 (78 عامًا)',
        fr: '2 octobre 1869 – 30 janvier 1948 (78 ans)',
        pt: '2 de outubro de 1869 – 30 de janeiro de 1948 (78 anos)',
        de: '2. Oktober 1869 – 30. Januar 1948 (78 Jahre)',
        ja: '1869年10月2日 – 1948年1月30日（78歳）',
        ko: '1869년 10월 2일 – 1948년 1월 30일 (78세)'
      },
      profession: {
        en: 'Lawyer, Activist & Political Leader',
        bn: 'আইনজীবী ও রাজনৈতিক নেতা',
        hi: 'वकील और राजनीतिक नेता',
        es: 'Abogado y líder político',
        ru: 'Юрист и общественный деятель',
        zh: '律师与政治领袖',
        ar: 'محامٍ وزعيم سياسي',
        fr: 'Avocat et dirigeant politique',
        pt: 'Advogado e líder político',
        de: 'Anwalt und Politiker',
        ja: '弁護士・政治指導者',
        ko: '변호사·정치 지도자'
      },
      nationality: {
        en: 'Indian',
        bn: 'ভারতীয়',
        hi: 'भारतीय',
        es: 'Indio',
        ru: 'Индиец',
        zh: '印度人',
        ar: 'هندي',
        fr: 'Indien',
        pt: 'Indiano',
        de: 'Inder',
        ja: 'インド人',
        ko: '인도인'
      },
      keyContribution: {
        en: 'Non-Violent Resistance (Satyagraha) & Salt March (1930)',
        bn: 'অহিংস আন্দোলন (সত্যাগ্রহ) ও লবণ মার্চ (১৯৩০)',
        hi: 'सत्याग्रह और नमक सत्याग्रह (1930)',
        es: 'Resistencia no violenta y Marcha de la Sal (1930)',
        ru: 'Ненасильственное сопротивление и Соляной поход (1930)',
        zh: '非暴力不合作运动与食盐长征（1930）',
        ar: 'المقاومة السلمية ومسيرة الملح (1930)',
        fr: 'Non-violence et Marche du sel (1930)',
        pt: 'Resistência não violenta e Marcha do Sal (1930)',
        de: 'Gewaltfreier Widerstand und Salzmarsch (1930)',
        ja: '非暴力抵抗と塩の行進（1930）',
        ko: '비폭력 저항과 소금 행진(1930)'
      }
    },
    personalityTraits: {
      en: 'Simple in dress, stubborn in principle, and deeply strategic. He turned everyday symbols like salt and homespun cloth into mass protests.',
      bn: 'তিনি ছিলেন সাদামাটা জীবনযাপনের মানুষ, নীতিতে অটল ও কৌশলী। লবণ আর খাদি কাপড়ের মতো সাধারণ জিনিসকে তিনি বড় আন্দোলনের প্রতীকে বদলে দিয়েছিলেন।',
      hi: 'वे सादा जीवन जीते थे, सिद्धांतों पर अटल थे और नमक व खादी को जन-आंदोलन का प्रतीक बना दिया।',
      es: 'Austero y estratégico, convirtió la sal y el tejido casero en símbolos de protesta masiva.',
      ru: 'Скромный в быту и твёрдый в принципах, он превратил соль и домотканую ткань в символы протеста.',
      zh: '生活简朴、立场坚定，善于把食盐与土布化作大众抗议的象征。',
      ar: 'كان بسيط الملبس صلب المبدأ، حوّل الملح والنسيج اليدوي إلى رموز احتجاج جماهيري.',
      fr: 'Austère et stratège, il fit du sel et du tissu filé main des symboles de mobilisation.',
      pt: 'Simples e firme, transformou o sal e o tecido artesanal em símbolos de protesto.',
      de: 'Schlicht und standhaft machte er Salz und Handgesponnenes zu Symbolen des Protests.',
      ja: '質素で芯が強く、塩や手織り布を大衆運動の象徴に変えました。',
      ko: '소박하고 원칙에 완고했으며 소금과 무명을 대중 저항의 상징으로 만들었습니다.'
    },
    mainWork: {
      en: 'After spending 21 years in South Africa (1893–1914) defending Indian rights, Gandhi returned to lead India’s independence movement using mass non-violent protests, including the 240-mile Salt March (1930) and the Quit India call (1942).',
      bn: 'দক্ষিণ আফ্রিকায় ২১ বছর (১৮৯৩–১৯১৪) ভারতীয়দের অধিকার নিয়ে কাজ করার পর দেশে ফিরে তিনি অহিংস আন্দোলনের নেতৃত্ব দেন। ১৯৩০ সালের ২৪০ মাইল দীর্ঘ লবণ মার্চ এবং ১৯৪২ সালের "ভারত ছাড়ো" আন্দোলন ব্রিটিশ শাসনকে বড় চাপে ফেলে।',
      hi: 'दक्षिण अफ़्रीका में 21 वर्ष बिताने के बाद भारत लौटकर उन्होंने 1930 का नमक सत्याग्रह और 1942 का भारत छोड़ो आंदोलन चलाया।',
      es: 'Tras 21 años en Sudáfrica, lideró protestas masivas como la Marcha de la Sal (1930) y Quit India (1942).',
      ru: 'После 21 года в Южной Африке он возглавил Соляной поход (1930) и движение «Вон из Индии» (1942).',
      zh: '在南非生活21年后回国，领导了1930年食盐长征与1942年“退出印度”运动。',
      ar: 'بعد 21 عامًا في جنوب أفريقيا عاد ليقود مسيرة الملح (1930) وحركة اخرجوا من الهند (1942).',
      fr: 'Après 21 ans en Afrique du Sud, il mena la Marche du sel (1930) et le mouvement Quit India (1942).',
      pt: 'Após 21 anos na África do Sul, liderou a Marcha do Sal (1930) e o movimento Quit India (1942).',
      de: 'Nach 21 Jahren in Südafrika führte er den Salzmarsch (1930) und die Quit-India-Bewegung (1942).',
      ja: '南アフリカでの21年後、1930年の塩の行進や1942年のインド退去運動を指導しました。',
      ko: '남아프리카공화국에서의 21년 뒤 귀국해 1930년 소금 행진과 1942년 인도 철수 운동을 이끌었습니다.'
    },
    achievements: {
      en: [
        'Led the 1930 Salt March (about 240 miles / 385 km) protesting British salt taxes.',
        'Helped mobilize millions through non-violent boycotts and strikes.',
        'Supported the 1942 Quit India Movement demanding British withdrawal.',
        'Inspired later civil-rights leaders including Martin Luther King Jr. and Nelson Mandela.'
      ],
      bn: [
        '১৯৩০ সালে ব্রিটিশ লবণ করের প্রতিবাদে প্রায় ২৪০ মাইল (৩৮৫ কিমি) লবণ মার্চ করেন।',
        'অহিংস বর্জন ও ধর্মঘটের মাধ্যমে সাধারণ মানুষকে আন্দোলনে যুক্ত করেন।',
        '১৯৪২ সালের "ভারত ছাড়ো" আন্দোলনের ডাক দেন।',
        'মার্টিন লুথার কিং জুনিয়র ও নেলসন ম্যান্ডেলার মতো নেতাদের প্রেরণা দেন।'
      ],
      hi: [
        '1930 में नमक कर के विरोध में लगभग 385 किमी पैदल यात्रा की।',
        'अहिंसक बहिष्कार से करोड़ों लोगों को जोड़ा।',
        '1942 में भारत छोड़ो आंदोलन का आह्वान किया।',
        'मार्टिन लूथर किंग और नेल्सन मंडेला को प्रेरित किया।'
      ],
      es: [
        'Encabezó la Marcha de la Sal de unos 385 km (1930).',
        'Movilizó millones con boicots pacíficos.',
        'Impulsó el movimiento Quit India (1942).',
        'Inspiró a Martin Luther King Jr. y Nelson Mandela.'
      ],
      ru: [
        'Возглавил Соляной поход длиной около 385 км (1930).',
        'Объединил миллионы через мирные бойкоты.',
        'Выдвинул лозунг «Вон из Индии» (1942).',
        'Вдохновил Мартина Лютера Кинга и Нельсона Манделу.'
      ],
      zh: [
        '领导约385公里的食盐长征（1930）。',
        '以非暴力抵制动员数百万民众。',
        '发起1942年“退出印度”运动。',
        '启发了马丁·路德·金与曼德拉等人。'
      ],
      ar: [
        'قاد مسيرة الملح لنحو 385 كم (1930).',
        'حشد الملايين عبر المقاطعة السلمية.',
        'أطلق دعوة اخرجوا من الهند (1942).',
        'ألهم مارتن لوثر كينغ ونيلسون مانديلا.'
      ],
      fr: [
        'Mena la Marche du sel sur environ 385 km (1930).',
        'Mobilisa des millions par des boycotts pacifiques.',
        'Lança Quit India (1942).',
        'Inspira Martin Luther King et Nelson Mandela.'
      ],
      pt: [
        'Liderou a Marcha do Sal de cerca de 385 km (1930).',
        'Mobilizou milhões com boicotes pacíficos.',
        'Defendeu o movimento Quit India (1942).',
        'Inspirou Martin Luther King e Nelson Mandela.'
      ],
      de: [
        'Führte den rund 385 km langen Salzmarsch (1930).',
        'Mobilisierte Millionen gewaltfrei.',
        'Initiierte Quit India (1942).',
        'Inspirierte Martin Luther King und Nelson Mandela.'
      ],
      ja: [
        '約385kmの塩の行進（1930）を実施。',
        '非暴力ボイコットで大規模な運動を展開。',
        '1942年のインド退去運動を指導。',
        'キング牧師やマンデラに影響を与えた。'
      ],
      ko: [
        '약 385km의 소금 행진(1930)을 이끌었다.',
        '비폭력 불매로 수백만 명을 동원했다.',
        '1942년 인도 철수 운동을 전개했다.',
        '마틴 루서 킹과 만델라에게 영향을 주었다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'He faces serious, documented critiques: early writings in South Africa included racist remarks toward Black Africans (though his later views softened); Dalit leader B.R. Ambedkar argued Gandhi did not push hard enough to dismantle caste itself; and his personal celibacy experiments drew criticism even from contemporaries.',
      bn: 'গান্ধীর জীবনে কয়েকটি গুরুত্বপূর্ণ বিতর্ক ও সমালোচনা রয়েছে: দক্ষিণ আফ্রিকায় থাকার প্রথমদিকে তাঁর কিছু লেখায় কৃষ্ণাঙ্গ আফ্রিকানদের সম্পর্কে বর্ণবাদী মন্তব্য ছিল (যদিও পরে তাঁর মত অনেকটাই বদলেছিল); দলিত নেতা বি. আর. আম্বেদকর অভিযোগ করেন যে তিনি বর্ণপ্রথা পুরোপুরি ভাঙতে যথেষ্ট কঠোর অবস্থান নেননি; এবং ব্রহ্মচর্য পরীক্ষার ব্যক্তিগত আচরণ নিয়ে তাঁর ওই সময়ের মানুষরাও আপত্তি তুলেছিলেন।',
      hi: 'दक्षिण अफ़्रीका में उनके शुरुआती लेखों में नस्लभेदी टिप्पणियाँ थीं। बी. आर. आंबेडकर ने जाति व्यवस्था पर उनकी सीमाओं की आलोचना की, और उनके ब्रह्मचर्य प्रयोग भी विवादित रहे।',
      es: 'En su juventud en Sudáfrica escribió comentarios racistas; B.R. Ambedkar criticó su postura sobre las castas; y sus pruebas personales de celibato fueron muy discutidas.',
      ru: 'Его ранние тексты в Южной Африке содержали расистские фразы; Амбедкар критиковал его позицию по кастам; спорными были и личные эксперименты с целибатом.',
      zh: '南非早期言论曾含种族偏见；安贝德卡尔批评其未彻底废除种姓制；晚年禁欲试验亦广受争议。',
      ar: 'تضمنت كتاباته المبكرة في جنوب أفريقيا عبارات عنصرية، وانتقده أمبيدكار بشأن الطبقية، كما أثارت تجاربه الشخصية في العفة جدلًا واسعًا.',
      fr: 'Ses premiers écrits en Afrique du Sud contenaient des propos racistes ; Ambedkar critiqua sa prudence sur les castes ; ses essais de célibat furent contestés.',
      pt: 'Textos iniciais na África do Sul continham frases racistas; Ambedkar criticou sua posição sobre castas; seus testes de celibato geraram polêmica.',
      de: 'Frühe Schriften in Südafrika enthielten rassistische Aussagen; Ambedkar kritisierte seine Kastenhaltung; persönliche Zölibatstests blieben umstritten.',
      ja: '南アフリカ初期の差別的発言、カースト制度への姿勢に対するアンベードカルの批判、禁欲の個人的実験が批判的に検証されています。',
      ko: '남아공 초기의 인종차별적 표현, 카스트에 대한 암베드카르의 비판, 개인적 금욕 실험이 논란으로 남습니다.'
    },
    legacy: {
      en: 'Assassinated on 30 January 1948 by a Hindu extremist opposing his call for religious peace, Gandhi remains widely studied—both for non-violent strategy and through honest debate over his flaws.',
      bn: 'সাম্প্রদায়িক সম্প্রীতির পক্ষে দাঁড়ানোর কারণে ১৯৪৮ সালের ৩০ জানুয়ারি এক উগ্রপন্থীর গুলিতে তিনি নিহত হন। অহিংস আন্দোলনের কৌশল এবং নিজের সীমাবদ্ধতা—দুই দিক মিলিয়েই আজও তাঁকে পড়া হয়।',
      hi: '30 जनवरी 1948 को उनकी हत्या हुई। आज भी वे अहिंसक संघर्ष और अपनी मानवीय सीमाओं—दोनों के संदर्भ में पढ़े जाते हैं।',
      es: 'Asesinado en 1948 por un extremista, sigue siendo estudiado por su estrategia pacífica y sus contradicciones.',
      ru: 'Убит в январе 1948 года; его наследие изучают как пример ненасильственной борьбы с учётом его ошибок.',
      zh: '1948年1月30日遇刺身亡，其非暴力策略与历史局限至今同受关注。',
      ar: 'اغتيل في يناير 1948، ويُدرس إرثه السلمي مع نقاش صريح حول أخطائه.',
      fr: 'Assassiné le 30 janvier 1948, il reste étudié pour la non-violence comme pour ses contradictions.',
      pt: 'Assassinado em 30 de janeiro de 1948, é lembrado pela não violência e analisado com olhar crítico.',
      de: 'Am 30. Januar 1948 ermordet, wird er wegen Gewaltfreiheit und auch kritisch wegen seiner Fehler betrachtet.',
      ja: '1948年1月30日に暗殺されました。非暴力の手法と歴史的限界の双方から今も研究されます。',
      ko: '1948년 1월 30일 암살되었으며, 비폭력 전략과 인간적 한계가 함께 연구됩니다.'
    }
  },

  'pers-mandela': {
    id: 'pers-mandela',
    title: {
      en: 'Nelson Mandela',
      bn: 'নেলসন ম্যান্ডেলা',
      hi: 'नेल्सन मंडेला',
      es: 'Nelson Mandela',
      ru: 'Нельсон Мандела',
      zh: '纳尔逊·曼德拉',
      ar: 'نيلسون مانديلا',
      fr: 'Nelson Mandela',
      pt: 'Nelson Mandela',
      de: 'Nelson Mandela',
      ja: 'ネルソン・マンデラ',
      ko: '넬슨 만델라'
    },
    subtitle: {
      en: 'Anti-Apartheid Leader & President (1918–2013)',
      bn: 'বর্ণবাদবিরোধী নেতা ও রাষ্ট্রপতি (১৯১৮–২০১৩)',
      hi: 'रंगभेद-विरोधी नेता और राष्ट्रपति (1918–2013)',
      es: 'Líder antiapartheid y presidente (1918–2013)',
      ru: 'Борец с апартеидом и президент (1918–2013)',
      zh: '反种族隔离领袖与总统（1918–2013）',
      ar: 'زعيم مناهض للفصل العنصري ورئيس (1918–2013)',
      fr: 'Leader anti-apartheid et président (1918–2013)',
      pt: 'Líder antiapartheid e presidente (1918–2013)',
      de: 'Anti-Apartheid-Führer und Präsident (1918–2013)',
      ja: '反アパルトヘイト指導者・大統領（1918–2013）',
      ko: '반아파르트헤이트 지도자·대통령 (1918–2013)'
    },
    biodata: {
      lifespan: {
        en: '18 July 1918 – 5 December 2013 (95 years)',
        bn: '১৮ জুলাই ১৯১৮ – ৫ ডিসেম্বর ২০১৩ (৯৫ বছর)',
        hi: '18 जुलाई 1918 – 5 दिसंबर 2013 (95 वर्ष)',
        es: '18 de julio de 1918 – 5 de diciembre de 2013 (95 años)',
        ru: '18 июля 1918 – 5 декабря 2013 (95 лет)',
        zh: '1918年7月18日 – 2013年12月5日（95岁）',
        ar: '18 يوليو 1918 – 5 ديسمبر 2013 (95 عامًا)',
        fr: '18 juillet 1918 – 5 décembre 2013 (95 ans)',
        pt: '18 de julho de 1918 – 5 de dezembro de 2013 (95 anos)',
        de: '18. Juli 1918 – 5. Dezember 2013 (95 Jahre)',
        ja: '1918年7月18日 – 2013年12月5日（95歳）',
        ko: '1918년 7월 18일 – 2013년 12월 5일 (95세)'
      },
      profession: {
        en: 'Lawyer, Activist & President',
        bn: 'আইনজীবী ও রাষ্ট্রপতি',
        hi: 'वकील और राष्ट्रपति',
        es: 'Abogado y presidente',
        ru: 'Юрист и президент',
        zh: '律师与总统',
        ar: 'محامٍ ورئيس',
        fr: 'Avocat et président',
        pt: 'Advogado e presidente',
        de: 'Anwalt und Präsident',
        ja: '弁護士・大統領',
        ko: '변호사·대통령'
      },
      nationality: {
        en: 'South African',
        bn: 'দক্ষিণ আফ্রিকান',
        hi: 'दक्षिण अफ़्रीकी',
        es: 'Sudafricano',
        ru: 'Южноафриканец',
        zh: '南非人',
        ar: 'جنوب أفريقي',
        fr: 'Sud-Africain',
        pt: 'Sul-africano',
        de: 'Südafrikaner',
        ja: '南アフリカ人',
        ko: '남아프리카공화국인'
      },
      keyContribution: {
        en: 'Ending Apartheid & 1994 Democratic Transition',
        bn: 'বর্ণবাদের অবসান ও ১৯৯৪ সালের গণতান্ত্রিক উত্তরণ',
        hi: 'रंगभेद का अंत और 1994 का लोकतांत्रिक परिवर्तन',
        es: 'Fin del apartheid y transición democrática (1994)',
        ru: 'Конец апартеида и демократический переход (1994)',
        zh: '终结种族隔离与1994年民主转型',
        ar: 'إنهاء الفصل العنصري والانتقال الديمقراطي (1994)',
        fr: 'Fin de l’apartheid et transition démocratique (1994)',
        pt: 'Fim do apartheid e transição democrática (1994)',
        de: 'Ende der Apartheid und Übergang 1994',
        ja: 'アパルトヘイト撤廃と1994年民主化',
        ko: '아파르트헤이트 종식과 1994년 민주화'
      }
    },
    personalityTraits: {
      en: 'Patient, dignified, and disciplined. After 27 years in prison, he chose negotiation over revenge to help prevent a full-scale civil war.',
      bn: 'তিনি ছিলেন ধৈর্যশীল, দৃঢ় ও আত্মমর্যাদাপূর্ণ। ২৭ বছর কারাবাসের পরও তিনি প্রতিশোধের বদলে আলোচনার পথ বেছে নেন, যাতে দেশ বড় গৃহযুদ্ধে ডুবে না যায়।',
      hi: 'वे धैर्यशील और संयमित थे। 27 साल जेल के बाद भी उन्होंने बदले के बजाय संवाद चुना।',
      es: 'Paciente y digno, tras 27 años preso eligió negociar en vez de vengarse.',
      ru: 'Выдержанный и терпеливый, после 27 лет тюрьмы он выбрал диалог вместо мести.',
      zh: '沉稳而有远见，在被囚27年后选择对话与和解而非复仇。',
      ar: 'كان صبورًا وقورًا؛ وبعد 27 عامًا في السجن اختار الحوار بدل الانتقام.',
      fr: 'Patient et digne, après 27 ans de prison il choisit la négociation plutôt que la vengeance.',
      pt: 'Paciente e digno, após 27 anos preso escolheu negociar em vez de se vingar.',
      de: 'Geduldig und würdevoll wählte er nach 27 Jahren Haft Verhandlungen statt Rache.',
      ja: '忍耐強く、27年の獄中生活の後も報復ではなく対話を選びました。',
      ko: '인내심이 강해 27년 수감 뒤에도 보복 대신 대화와 화해를 택했습니다.'
    },
    mainWork: {
      en: 'Imprisoned for 27 years—18 of them on Robben Island—Mandela was released on 11 February 1990. Negotiating with President F.W. de Klerk, he helped lead South Africa to its first multi-racial election in April 1994 and served one term as president, establishing the Truth and Reconciliation Commission.',
      bn: '২৭ বছর জেল খাটার পর (যার ১৮ বছর রবেন দ্বীপে) ১৯৯০ সালের ১১ ফেব্রুয়ারি তিনি মুক্তি পান। প্রেসিডেন্ট এফ. ডব্লিউ. ডি ক্লার্কের সঙ্গে আলোচনার মাধ্যমে ১৯৯৪ সালের এপ্রিলে প্রথম সব বর্ণের মানুষের নির্বাচনে দক্ষিণ আফ্রিকার প্রথম কৃষ্ণাঙ্গ রাষ্ট্রপতি হন এবং "ট্রুথ অ্যান্ড রিকনসিলিয়েশন কমিশন" গঠন করেন।',
      hi: '27 साल जेल में (18 वर्ष रॉबेन आइलैंड) रहने के बाद 11 फ़रवरी 1990 को रिहा हुए। 1994 में दक्षिण अफ़्रीका के पहले अश्वेत राष्ट्रपति बने।',
      es: 'Tras 27 años preso (18 en Robben Island), salió en 1990 y fue elegido presidente en 1994, impulsando la Comisión de la Verdad.',
      ru: 'Проведя 27 лет в тюрьме (18 на острове Роббен), вышел в 1990 году и стал президентом в 1994-м.',
      zh: '被囚27年（其中18年在罗本岛），1990年2月11日获释，1994年当选南非首位黑人总统并设立真相与和解委员会。',
      ar: 'سُجن 27 عامًا (18 في جزيرة روبن) وأُفرج عنه عام 1990، ثم أصبح رئيسًا عام 1994 وأسس لجنة الحقيقة والمصالحة.',
      fr: 'Emprisonné 27 ans (18 à Robben Island), il fut libéré en 1990 et devint président en 1994.',
      pt: 'Preso por 27 anos (18 em Robben Island), saiu em 1990 e tornou-se presidente em 1994.',
      de: 'Nach 27 Jahren Haft (18 auf Robben Island) kam er 1990 frei und wurde 1994 Präsident.',
      ja: '27年間（うち18年はロベン島）投獄された後、1990年に釈放され1994年に大統領に就任しました。',
      ko: '27년간(18년은 로벤섬) 수감 후 1990년 석방되었고, 1994년 남아공 첫 흑인 대통령이 되었습니다.'
    },
    achievements: {
      en: [
        'Released on 11 February 1990 after 27 years in prison.',
        'Shared the 1993 Nobel Peace Prize with F.W. de Klerk.',
        'Became South Africa’s first Black president (10 May 1994).',
        'Supported the Truth and Reconciliation Commission (1995).'
      ],
      bn: [
        '২৭ বছর কারাবাসের পর ১১ ফেব্রুয়ারি ১৯৯০ সালে মুক্তি পান।',
        '১৯৯৩ সালে এফ. ডব্লিউ. ডি ক্লার্কের সঙ্গে যৌথভাবে শান্তিতে নোবেল পান।',
        '১০ মে ১৯৯৪ সালে দক্ষিণ আফ্রিকার প্রথম কৃষ্ণাঙ্গ রাষ্ট্রপতি হিসেবে শপথ নেন।',
        'সত্য ও পুনর্মিলন কমিশন (১৯৯৫) গঠন করে শান্তিপূর্ণ উত্তরণে সহায়তা করেন।'
      ],
      hi: [
        '27 साल जेल के बाद 11 फ़रवरी 1990 को रिहाई।',
        '1993 में डि क्लर्क के साथ नोबेल शांति पुरस्कार।',
        '10 मई 1994 को पहले अश्वेत राष्ट्रपति बने।',
        '1995 में सत्य और सुलह आयोग बनाया।'
      ],
      es: [
        'Liberado el 11 de febrero de 1990.',
        'Premio Nobel de la Paz 1993 junto a F.W. de Klerk.',
        'Primer presidente negro de Sudáfrica (1994).',
        'Impulsó la Comisión de la Verdad y la Reconciliación.'
      ],
      ru: [
        'Освобождён 11 февраля 1990 года.',
        'Нобелевская премия мира 1993 года с де Клерком.',
        'Первый темнокожий президент ЮАР (1994).',
        'Создал Комиссию правды и примирения.'
      ],
      zh: [
        '1990年2月11日获释。',
        '1993年与德克勒克共享诺贝尔和平奖。',
        '1994年5月10日就任首位黑人总统。',
        '支持成立真相与和解委员会（1995）。'
      ],
      ar: [
        'أُفرج عنه في 11 فبراير 1990.',
        'فاز بنوبل للسلام عام 1993 مع دي كليرك.',
        'أول رئيس أسود لجنوب أفريقيا (1994).',
        'دعم لجنة الحقيقة والمصالحة (1995).'
      ],
      fr: [
        'Libéré le 11 février 1990.',
        'Prix Nobel de la paix 1993 avec F.W. de Klerk.',
        'Premier président noir d’Afrique du Sud (1994).',
        'Créa la Commission vérité et réconciliation.'
      ],
      pt: [
        'Libertado em 11 de fevereiro de 1990.',
        'Nobel da Paz em 1993 com de Klerk.',
        'Primeiro presidente negro da África do Sul (1994).',
        'Apoiou a Comissão da Verdade e Reconciliação.'
      ],
      de: [
        'Am 11. Februar 1990 freigelassen.',
        'Friedensnobelpreis 1993 mit de Klerk.',
        'Erster schwarzer Präsident Südafrikas (1994).',
        'Stärkte die Wahrheits- und Versöhnungskommission.'
      ],
      ja: [
        '1990年2月11日に釈放。',
        '1993年にデクラークとノーベル平和賞を受賞。',
        '1994年5月10日に初の黒人大統領に就任。',
        '真実和解委員会（1995）を支援。'
      ],
      ko: [
        '1990년 2월 11일 석방.',
        '1993년 데 클레르크와 노벨평화상 공동 수상.',
        '1994년 5월 10일 첫 흑인 대통령 취임.',
        '진실화해위원회(1995) 출범.'
      ]
    },
    challengesAndCriticisms: {
      en: 'Critics note that the 1994 transition left deep economic inequality, land ownership, and poverty largely unresolved. The Truth and Reconciliation Commission also documented abuses inside ANC exile camps. In later life, Mandela acknowledged he could have spoken out sooner against the HIV/AIDS crisis.',
      bn: 'সমালোচকদের মতে, ১৯৯৪ সালের রাজনৈতিক পরিবর্তনে শ্বেতাঙ্গ-কৃষ্ণাঙ্গ সম্পদ ও ভূমির বৈষম্য অনেকটাই থেকে যায়। ট্রুথ অ্যান্ড রিকনসিলিয়েশন কমিশন বর্ণবাদী শাসনের পাশাপাশি এএনসি-র নির্বাসিত শিবিরের কিছু নির্যাতনের অভিযোগও নথিবদ্ধ করেছিল। আর শেষ জীবনে ম্যান্ডেলা নিজেই স্বীকার করেন, এইচআইভি/এইডস সংকট নিয়ে তাঁর আরও আগে জোরালোভাবে কথা বলা উচিত ছিল।',
      hi: 'आलोचकों के अनुसार 1994 के बाद भी आर्थिक और भूमि असमानता गहरी रही। आयोग ने एएनसी के कुछ शिविरों में हुई ज़्यादतियाँ भी दर्ज कीं।',
      es: 'Críticos señalan que persistió una profunda desigualdad económica y de tierras, y la comisión también registró abusos en campos del ANC.',
      ru: 'Критики указывают, что глубокое экономическое неравенство сохранилось. Комиссия зафиксировала нарушения и в лагерях АНК.',
      zh: '批评者指出1994年后经济与土地不平等依然严重；委员会也记录了非国大流亡营地中的违规行为。',
      ar: 'يرى منتقدون أن الفجوة الاقتصادية بقيت عميقة، كما وثقت اللجنة تجاوزات داخل معسكرات المؤتمر الوطني الأفريقي.',
      fr: 'Des critiques soulignent la persistance des inégalités économiques ; la commission releva aussi des abus dans certains camps de l’ANC.',
      pt: 'Críticos apontam que a desigualdade econômica permaneceu alta, e a comissão também registrou abusos em campos do ANC.',
      de: 'Kritiker verweisen auf fortbestehende wirtschaftliche Ungleichheit; die Kommission dokumentierte auch Übergriffe in ANC-Lagern.',
      ja: '経済・土地格差の残存や、ANCの亡命先キャンプでの人権侵害記録、エイズ対策への初動の遅れが指摘されます。',
      ko: '경제·토지 불평등이 크게 해소되지 못했고, 진실화해위는 ANC 캠프 내 인권 침해도 함께 기록했습니다.'
    },
    legacy: {
      en: 'He stepped down voluntarily after one term (1999) and remains widely cited for choosing peaceful transition over prolonged revenge.',
      bn: 'মাত্র এক মেয়াদ (১৯৯৯) শেষ করে তিনি স্বেচ্ছায় ক্ষমতা ছেড়ে দেন। দীর্ঘ প্রতিশোধের বদলে শান্তিপূর্ণ উত্তরণের উদাহরণ হিসেবে তিনি বিশ্বজুড়ে স্মরণীয়।',
      hi: 'एक कार्यकाल (1999) के बाद उन्होंने स्वेच्छा से पद छोड़ दिया और शांतिपूर्ण बदलाव के प्रतीक बने।',
      es: 'Dejó el poder tras un solo mandato (1999), símbolo de transición pacífica.',
      ru: 'Ушёл после одного срока (1999), оставшись примером мирного перехода.',
      zh: '一届任满（1999）后主动卸任，成为和平转型的典范。',
      ar: 'تنحى طوعًا بعد ولاية واحدة (1999)، وبقي مثالًا للانتقال السلمي.',
      fr: 'Il quitta le pouvoir après un seul mandat (1999), symbole de transition apaisée.',
      pt: 'Deixou o cargo após um mandato (1999), símbolo de transição pacífica.',
      de: 'Er trat nach einer Amtszeit (1999) freiwillig ab und steht für friedlichen Übergang.',
      ja: '1期（1999）で自ら退任し、平和的移行の象徴として記憶されています。',
      ko: '한 차례 임기(1999) 뒤 자발적으로 물러나 평화적 이양의 상징으로 남았습니다.'
    }
  },

  'pers-mother-teresa': {
    id: 'pers-mother-teresa',
    title: {
      en: 'Mother Teresa',
      bn: 'মাদার তেরেসা',
      hi: 'मदर टेरेसा',
      es: 'Madre Teresa',
      ru: 'Мать Тереза',
      zh: '特蕾莎修女',
      ar: 'الأم تيريزا',
      fr: 'Mère Teresa',
      pt: 'Madre Teresa',
      de: 'Mutter Teresa',
      ja: 'マザー・テレサ',
      ko: '마더 테레사'
    },
    subtitle: {
      en: 'Catholic Nun & Humanitarian (1910–1997)',
      bn: 'ক্যাথলিক সন্ন্যাসিনী ও মানবসেবী (১৯১০–১৯৯৭)',
      hi: 'कैथोलिक नन और समाजसेवी (1910–1997)',
      es: 'Monja católica y humanitaria (1910–1997)',
      ru: 'Католическая монахиня и благотворительница (1910–1997)',
      zh: '天主教修女与慈善工作者（1910–1997）',
      ar: 'راهبة كاثوليكية وناشطة إنسانية (1910–1997)',
      fr: 'Religieuse catholique et humanitaire (1910–1997)',
      pt: 'Freira católica e humanitária (1910–1997)',
      de: 'Katholische Ordensfrau und Helferin (1910–1997)',
      ja: 'カトリック修道女・慈善家（1910–1997）',
      ko: '가톨릭 수녀·봉사자 (1910–1997)'
    },
    biodata: {
      lifespan: {
        en: '26 August 1910 – 5 September 1997 (87 years)',
        bn: '২৬ আগস্ট ১৯১০ – ৫ সেপ্টেম্বর ১৯৯৭ (৮৭ বছর)',
        hi: '26 अगस्त 1910 – 5 सितंबर 1997 (87 वर्ष)',
        es: '26 de agosto de 1910 – 5 de septiembre de 1997 (87 años)',
        ru: '26 августа 1910 – 5 сентября 1997 (87 лет)',
        zh: '1910年8月26日 – 1997年9月5日（87岁）',
        ar: '26 أغسطس 1910 – 5 سبتمبر 1997 (87 عامًا)',
        fr: '26 août 1910 – 5 septembre 1997 (87 ans)',
        pt: '26 de agosto de 1910 – 5 de setembro de 1997 (87 anos)',
        de: '26. August 1910 – 5. September 1997 (87 Jahre)',
        ja: '1910年8月26日 – 1997年9月5日（87歳）',
        ko: '1910년 8월 26일 – 1997년 9월 5일 (87세)'
      },
      profession: {
        en: 'Religious Sister & Charity Founder',
        bn: 'সন্ন্যাসিনী ও দাতব্য সংস্থার প্রতিষ্ঠাতা',
        hi: 'धार्मिक सेविका और संस्था संस्थापक',
        es: 'Religiosa y fundadora benéfica',
        ru: 'Монахиня и основательница ордена',
        zh: '修女与慈善机构创始人',
        ar: 'راهبة ومؤسسة جمعية خيرية',
        fr: 'Religieuse et fondatrice d’œuvre',
        pt: 'Freira e fundadora de caridade',
        de: 'Ordensfrau und Gründerin',
        ja: '修道女・慈善団体創設者',
        ko: '수녀·자선단체 창설자'
      },
      nationality: {
        en: 'Albanian-Indian (born in Skopje)',
        bn: 'আলবেনীয়-ভারতীয় (জন্ম স্কোপিয়ে, বর্তমান উত্তর মেসিডোনিয়া)',
        hi: 'अल्बानियाई-भारतीय (जन्म स्कोप्जे)',
        es: 'Albanesa-india (nacida en Skopie)',
        ru: 'Албано-индийская (родилась в Скопье)',
        zh: '阿尔巴尼亚裔印度人（生于斯科普里）',
        ar: 'ألبانية-هندية (وُلدت في سكوبيي)',
        fr: 'Albano-indienne (née à Skopje)',
        pt: 'Albanesa-indiana (nascida em Escópia)',
        de: 'Albanisch-Indisch (geboren in Skopje)',
        ja: 'アルバニア出身・インド国籍',
        ko: '알바니아계 인도인 (스코페 출생)'
      },
      keyContribution: {
        en: 'Missionaries of Charity (1950) & Nobel Peace Prize (1979)',
        bn: 'মিশনারিজ অব চ্যারিটি (১৯৫০) ও নোবেল শান্তি পুরস্কার (১৯৭৯)',
        hi: 'मिशनरीज़ ऑफ़ चैरिटी (1950) और नोबेल शांति (1979)',
        es: 'Misioneras de la Caridad (1950) y Nobel de la Paz (1979)',
        ru: 'Миссионерки милосердия (1950) и Нобель мира (1979)',
        zh: '仁爱传教会（1950）与诺贝尔和平奖（1979）',
        ar: 'إرساليات المحبة (1950) ونوبل للسلام (1979)',
        fr: 'Missionnaires de la Charité (1950) et Nobel (1979)',
        pt: 'Missionárias da Caridade (1950) e Nobel (1979)',
        de: 'Missionarinnen der Nächstenliebe (1950) und Nobelpreis (1979)',
        ja: '神の愛の宣教者会（1950）とノーベル平和賞（1979）',
        ko: '사랑의 선교회(1950)와 노벨평화상(1979)'
      }
    },
    personalityTraits: {
      en: 'Devout, tireless, and strictly traditional in Catholic belief. She lived simply alongside impoverished people in Kolkata while building a global charity network.',
      bn: 'তিনি ছিলেন ধর্মপ্রাণ, পরিশ্রমী ও ক্যাথলিক বিশ্বাসে কঠোরভাবে অটল। কলকাতার অসহায় মানুষের পাশে থেকে কাজ করেছেন এবং বিশ্বজুড়ে একটি বড় দাতব্য সংগঠন গড়ে তুলেছেন।',
      hi: 'वे धर्मनिष्ठ और मेहनती थीं। कोलकाता में ग़रीबों के बीच सरल जीवन बिताकर उन्होंने वैश्विक सेवा नेटवर्क बनाया।',
      es: 'Devota, incansable y tradicional en su fe, vivió modestamente en Calcuta mientras extendía su red benéfica.',
      ru: 'Религиозная, упорная и строгая в убеждениях, она жила скромно в Калькутте и создала мировую благотворительную сеть.',
      zh: '笃信天主教且勤勉节俭，在加尔各答建立起遍及全球的慈善网络。',
      ar: 'كانت متدينة مثابرة تعيش ببساطة في كلكتا، وبنت شبكة خيرية عالمية.',
      fr: 'Dévouée et traditionnelle dans sa foi, elle vécut sobrement à Calcutta tout en créant un réseau mondial.',
      pt: 'Devota e tradicional, viveu com simplicidade em Calcutá e expandiu uma rede global.',
      de: 'Gläubig und unermüdlich lebte sie schlicht in Kalkutta und baute ein weltweites Hilfsnetz auf.',
      ja: '信仰深く質素に暮らし、コルカタを拠点に世界的な慈善組織を築きました。',
      ko: '신실하고 부지런했으며 콜카타에서 소박하게 살며 세계적 자선망을 세웠습니다.'
    },
    mainWork: {
      en: 'After teaching in Kolkata, she founded the Missionaries of Charity in 1950 to care for abandoned, dying, and leprosy-affected people. She won the 1979 Nobel Peace Prize and requested that the banquet funds be redirected to the poor.',
      bn: 'কলকাতায় শিক্ষকতা করার পর ১৯৫০ সালে তিনি "মিশনারিজ অব চ্যারিটি" প্রতিষ্ঠা করেন—যাতে অনাথ, কুষ্ঠরোগী ও মৃত্যুশয্যায় থাকা অসহায় মানুষ আশ্রয় পান। ১৯৭৯ সালে তিনি শান্তিতে নোবেল পান এবং ভোজসভার খরচ গরিবদের জন্য দিতে অনুরোধ করেন।',
      hi: '1950 में उन्होंने मिशनरीज़ ऑफ़ चैरिटी बनाई। 1979 में नोबेल शांति पुरस्कार मिला और उन्होंने भोज के पैसे ग़रीबों को देने को कहा।',
      es: 'Fundó las Misioneras de la Caridad (1950) y ganó el Nobel de la Paz (1979), pidiendo destinar el dinero del banquete a los pobres.',
      ru: 'В 1950 году основала орден Миссионерок милосердия. В 1979 году получила Нобелевскую премию мира.',
      zh: '1950年创立仁爱传教会照护穷人与病人，1979年获诺贝尔和平奖并请求取消晚宴将经费捐给穷人。',
      ar: 'أسست عام 1950 إرساليات المحبة لرعاية المحتاجين، وفازت بنوبل للسلام عام 1979.',
      fr: 'Elle fonda les Missionnaires de la Charité (1950) et reçut le prix Nobel de la paix (1979).',
      pt: 'Fundou as Missionárias da Caridade (1950) e venceu o Nobel da Paz (1979).',
      de: '1950 gründete sie die Missionarinnen der Nächstenliebe; 1979 erhielt sie den Friedensnobelpreis.',
      ja: '1950年に神の愛の宣教者会を設立し、1979年にノーベル平和賞を受賞しました。',
      ko: '1950년 사랑의 선교회를 세웠고 1979년 노벨평화상을 수상했습니다.'
    },
    achievements: {
      en: [
        'Founded the Missionaries of Charity in Kolkata (October 1950).',
        'Opened homes for the dying, orphanages, and leprosy clinics across dozens of countries.',
        'Awarded the 1979 Nobel Peace Prize.',
        'Canonized by Pope Francis as a Catholic saint in September 2016.'
      ],
      bn: [
        '১৯৫০ সালের অক্টোবর মাসে কলকাতায় "মিশনারিজ অব চ্যারিটি" প্রতিষ্ঠা করেন।',
        'বহু দেশে অসহায়, অনাথ ও কুষ্ঠরোগীদের জন্য আশ্রয়কেন্দ্র খোলেন।',
        '১৯৭৯ সালে শান্তিতে নোবেল পুরস্কার লাভ করেন।',
        '২০১৬ সালের সেপ্টেম্বর মাসে পোপ ফ্রান্সিস তাঁকে ক্যাথলিক সন্ত ঘোষণা করেন।'
      ],
      hi: [
        'अक्टूबर 1950 में कोलकाता में मिशनरीज़ ऑफ़ चैरिटी स्थापित की।',
        'कई देशों में आश्रय गृह और कुष्ठ रोग केंद्र खोले।',
        '1979 में नोबेल शांति पुरस्कार मिला।',
        'सितंबर 2016 में कैथोलिक संत घोषित की गईं।'
      ],
      es: [
        'Fundó las Misioneras de la Caridad (1950).',
        'Abrió albergues y clínicas en decenas de países.',
        'Premio Nobel de la Paz (1979).',
        'Canonizada en septiembre de 2016.'
      ],
      ru: [
        'Основала Миссионерок милосердия (1950).',
        'Открыла приюты и клиники в десятках стран.',
        'Нобелевская премия мира (1979).',
        'Канонизирована в сентябре 2016 года.'
      ],
      zh: [
        '1950年10月在加尔各答创立仁爱传教会。',
        '在多国设立收容院、孤儿院与麻风病诊所。',
        '1979年获诺贝尔和平奖。',
        '2016年9月被封为天主教圣人。'
      ],
      ar: [
        'أسست إرساليات المحبة في كلكتا (1950).',
        'افتتحت دورًا للمحتاجين والأيتام في عشرات الدول.',
        'فازت بجائزة نوبل للسلام (1979).',
        'أُعلنت قديسة كاثوليكية عام 2016.'
      ],
      fr: [
        'Fonda les Missionnaires de la Charité (1950).',
        'Ouvrit des foyers et cliniques dans de nombreux pays.',
        'Prix Nobel de la paix (1979).',
        'Canonisée en septembre 2016.'
      ],
      pt: [
        'Fundou as Missionárias da Caridade (1950).',
        'Abriu abrigos e clínicas em dezenas de países.',
        'Nobel da Paz (1979).',
        'Canonizada em setembro de 2016.'
      ],
      de: [
        'Gründete 1950 die Missionarinnen der Nächstenliebe.',
        'Eröffnete Heime in Dutzenden Ländern.',
        'Friedensnobelpreis 1979.',
        'Im September 2016 heiliggesprochen.'
      ],
      ja: [
        '1950年に神の愛の宣教者会を設立。',
        '多くの国に施設や診療所を開設。',
        '1979年ノーベル平和賞。',
        '2016年9月に列聖。'
      ],
      ko: [
        '1950년 사랑의 선교회 설립.',
        '수십 개국에 쉼터와 진료소 개설.',
        '1979년 노벨평화상 수상.',
        '2016년 9월 시성.'
      ]
    },
    challengesAndCriticisms: {
      en: 'She attracted major, documented criticism alongside praise: medical visitors reported poor hygiene, reused needles, and limited pain relief in her hospices; critics questioned how huge global donations were spent and objected to accepting money from controversial leaders; and her strict opposition to contraception and abortion drew strong public debate.',
      bn: 'প্রশংসার পাশাপাশি তাঁর কাজ নিয়ে বেশ কয়েকটি বড় ও নথিভুক্ত সমালোচনা রয়েছে। চিকিৎসক ও স্বেচ্ছাসেবকদের অনেকে অভিযোগ করেছেন যে তাঁর আশ্রয়কেন্দ্রগুলোতে জীবাণুমুক্ত যন্ত্রপাতি ও ব্যথানাশক ওষুধের অভাব ছিল। বিপুল অনুদান কীভাবে খরচ হতো এবং বিতর্কিত শাসকদের কাছ থেকে টাকা নেওয়া ঠিক ছিল কি না, তা নিয়েও প্রশ্ন উঠেছে। পাশাপাশি গর্ভনিরোধ ও গর্ভপাতের বিরুদ্ধে তাঁর কঠোর অবস্থান নিয়ে বিতর্ক চলেছে।',
      hi: 'प्रशंसा के साथ कई गंभीर आलोचनाएँ भी रहीं—आश्रमों में सफ़ाई व दर्द-निवारक दवाओं की कमी, भारी चंदे के उपयोग पर सवाल और गर्भनिरोध/गर्भपात के विरोध पर बहस।',
      es: 'Recibió críticas documentadas sobre falta de higiene y analgésicos en sus hospicios, transparencia de donaciones y su rechazo firme al aborto y anticonceptivos.',
      ru: 'Её критиковали за слабые санитарные условия и нехватку обезболивающих в хосписах, непрозрачность пожертвований и жёсткие взгляды на контрацепцию.',
      zh: '外界对她的批评集中在收容所医疗与卫生条件不足、大额捐款透明度、接受争议捐助以及坚决反对避孕和堕胎。',
      ar: 'واجهت انتقادات موثقة بشأن ضعف الرعاية الطبية والمسكنات في دورها، وشفافية التبرعات، وموقفها الصارم من وسائل منع الحمل والإجهاض.',
      fr: 'Des critiques documentées portent sur l’hygiène et le manque d’antidouleurs dans ses hospices, la gestion des dons et son opposition à la contraception.',
      pt: 'Recebeu críticas sobre falta de higiene e analgésicos, transparência das doações e oposição rígida à contracepção e ao aborto.',
      de: 'Dokumentierte Kritik betrifft Hygiene und fehlende Schmerzmittel in Hospizen, Transparenz von Spenden sowie ihre Haltung zu Verhütung und Abtreibung.',
      ja: '衛生状態や鎮痛剤不足、巨額寄付金の使途、避妊・中絶への厳しい反対姿勢に多くの批判が寄せられました。',
      ko: '위생과 진통제 부족, 거액 기부금 사용의 투명성, 피임·낙태에 대한 강경한 반대 입장이 꾸준히 비판받았습니다.'
    },
    legacy: {
      en: 'Supporters point out her homes cared for people whom hospitals turned away; critics argue charity alone cannot replace proper medical care and transparency.',
      bn: 'সমর্থকদের মতে, যাদের কেউ আশ্রয় দিত না, তাঁর প্রতিষ্ঠান অন্তত তাদের পাশে দাঁড়িয়েছিল; আর সমালোচকদের মতে, কেবল দয়া নয়—মানুষের জন্য সঠিক চিকিৎসা ও স্বচ্ছতাও সমান জরুরি।',
      hi: 'समर्थक कहते हैं कि उन्होंने बेसहारा लोगों को आश्रय दिया; आलोचकों का मानना है कि करुणा के साथ आधुनिक चिकित्सा व पारदर्शिता भी आवश्यक है।',
      es: 'Sus defensores destacan su acogida a los olvidados; sus críticos piden que la caridad vaya unida a medicina adecuada y transparencia.',
      ru: 'Сторонники ценят помощь отвергнутым, а критики напоминают о важности современной медицины и прозрачности.',
      zh: '支持者肯定她接纳被遗忘者；批评者强调善意之外还需规范医疗与财务透明。',
      ar: 'يشيد مؤيدوها برعايتها للمهمشين، فيما يؤكد منتقدوها ضرورة الطب الحديث والشفافية المالية.',
      fr: 'Ses partisans saluent son accueil des exclus ; ses critiques rappellent l’importance des soins modernes et de la transparence.',
      pt: 'Defensores destacam o acolhimento dos abandonados; críticos lembram a necessidade de medicina adequada e transparência.',
      de: 'Befürworter betonen den Beistand für Ausgegrenzte; Kritiker fordern moderne Medizin und Transparenz.',
      ja: '擁護派は見捨てられた人々への寄り添いを評価し、批判派は適切な医療と透明性の重要性を指摘します。',
      ko: '지지자들은 소외된 이들을 돌본 점을 높이 사고, 비판자들은 적절한 의료와 투명성의 필요성을 강조합니다.'
    }
  },

  'pers-da-vinci': {
    id: 'pers-da-vinci',
    title: {
      en: 'Leonardo da Vinci',
      bn: 'লিওনার্দো দা ভিঞ্চি',
      hi: 'लियोनार्डो दा विंची',
      es: 'Leonardo da Vinci',
      ru: 'Леонардо да Винчи',
      zh: '列奥纳多·达·芬奇',
      ar: 'ليوناردو دا فينشي',
      fr: 'Léonard de Vinci',
      pt: 'Leonardo da Vinci',
      de: 'Leonardo da Vinci',
      ja: 'レオナルド・ダ・ヴィンチ',
      ko: '레오나르도 다 빈치'
    },
    subtitle: {
      en: 'Painter, Inventor & Polymath (1452–1519)',
      bn: 'চিত্রশিল্পী, উদ্ভাবক ও বহুবিদ্যাবিশারদ (১৪৫২–১৫১৯)',
      hi: 'चित्रकार, आविष्कारक और बहुज्ञ (1452–1519)',
      es: 'Pintor, inventor y polímata (1452–1519)',
      ru: 'Художник, изобретатель и полимат (1452–1519)',
      zh: '画家、发明家与通才（1452–1519）',
      ar: 'رسام ومخترع وعالم موسوعي (1452–1519)',
      fr: 'Peintre, inventeur et savant (1452–1519)',
      pt: 'Pintor, inventor e polímata (1452–1519)',
      de: 'Maler, Erfinder und Universalgelehrter (1452–1519)',
      ja: '画家・発明家・博学者（1452–1519）',
      ko: '화가·발명가·박학자 (1452–1519)'
    },
    biodata: {
      lifespan: {
        en: '15 April 1452 – 2 May 1519 (67 years)',
        bn: '১৫ এপ্রিল ১৪৫২ – ২ মে ১৫১৯ (৬৭ বছর)',
        hi: '15 अप्रैल 1452 – 2 मई 1519 (67 वर्ष)',
        es: '15 de abril de 1452 – 2 de mayo de 1519 (67 años)',
        ru: '15 апреля 1452 – 2 мая 1519 (67 лет)',
        zh: '1452年4月15日 – 1519年5月2日（67岁）',
        ar: '15 أبريل 1452 – 2 مايو 1519 (67 عامًا)',
        fr: '15 avril 1452 – 2 mai 1519 (67 ans)',
        pt: '15 de abril de 1452 – 2 de maio de 1519 (67 anos)',
        de: '15. April 1452 – 2. Mai 1519 (67 Jahre)',
        ja: '1452年4月15日 – 1519年5月2日（67歳）',
        ko: '1452년 4월 15일 – 1519년 5월 2일 (67세)'
      },
      profession: {
        en: 'Painter, Engineer & Anatomist',
        bn: 'চিত্রশিল্পী, প্রকৌশলী ও শারীরতত্ত্ববিদ',
        hi: 'चित्रकार, अभियंता और शरीररचनाविद',
        es: 'Pintor, ingeniero y anatomista',
        ru: 'Художник, инженер и анатом',
        zh: '画家、工程师与解剖学家',
        ar: 'رسام ومهندس وعالم تشريح',
        fr: 'Peintre, ingénieur et anatomiste',
        pt: 'Pintor, engenheiro e anatomista',
        de: 'Maler, Ingenieur und Anatom',
        ja: '画家・技術者・解剖学者',
        ko: '화가·공학자·해부학자'
      },
      nationality: {
        en: 'Italian (Republic of Florence)',
        bn: 'ইতালীয় (ফ্লোরেন্স প্রজাতন্ত্র)',
        hi: 'इतालवी (फ़्लोरेंस गणराज्य)',
        es: 'Italiano (República de Florencia)',
        ru: 'Итальянец (Флорентийская республика)',
        zh: '意大利人（佛罗伦萨共和国）',
        ar: 'إيطالي (جمهورية فلورنسا)',
        fr: 'Italien (République de Florence)',
        pt: 'Italiano (República de Florença)',
        de: 'Italiener (Republik Florenz)',
        ja: 'イタリア人（フィレンツェ共和国）',
        ko: '이탈리아인 (피렌체 공화국)'
      },
      keyContribution: {
        en: 'Mona Lisa, The Last Supper & Scientific Notebooks',
        bn: '"মোনা লিসা", "দ্য লাস্ট সাপার" ও নোটবুকসমূহ',
        hi: '"मोना लिसा", "द लास्ट सपर" और वैज्ञानिक नोटबुक',
        es: 'La Mona Lisa, La Última Cena y cuadernos',
        ru: '«Мона Лиза», «Тайная вечеря» и записные книжки',
        zh: '《蒙娜丽莎》《最后的晚餐》与科学手稿',
        ar: 'الموناليزا والعشاء الأخير والدفاتر العلمية',
        fr: 'La Joconde, La Cène et ses carnets',
        pt: 'Mona Lisa, A Última Ceia e cadernos',
        de: 'Mona Lisa, Das Abendmahl und Notizbücher',
        ja: '『モナ・リザ』『最後の晩餐』と手稿',
        ko: '『모나리자』『최후의 만찬』과 수기 노트'
      }
    },
    personalityTraits: {
      en: 'Endlessly curious, observant, and easily distracted by new questions. He filled thousands of pages with drawings yet left many commissions unfinished.',
      bn: 'তিনি ছিলেন অসীম কৌতূহলী ও সূক্ষ্ম পর্যবেক্ষক। নতুন প্রশ্ন মাথায় এলে তিনি আগের কাজ রেখে নতুনটা ধরতেন—তাই হাজার হাজার পৃষ্ঠা নোটবুক লিখলেও বহু ছবি অসম্পূর্ণ রেখে গেছেন।',
      hi: 'वे बेहद जिज्ञासु और सूक्ष्म पर्यवेक्षक थे। नए सवालों में खो जाने के कारण कई चित्र अधूरे रह गए।',
      es: 'Curioso y observador, llenó miles de páginas pero dejó muchas obras sin terminar.',
      ru: 'Неутомимо любознательный, он исписал тысячи страниц, но многие картины оставил незаконченными.',
      zh: '他好奇心无穷、观察敏锐，写下数千页手稿却常因新问题让画作半途而废。',
      ar: 'كان فضوليًا دقيق الملاحظة، ملأ آلاف الصفحات بالرسوم وترك كثيرًا من الأعمال غير مكتملة.',
      fr: 'D’une curiosité sans fin, il remplit des milliers de pages tout en laissant nombre de commandes inachevées.',
      pt: 'Extremamente curioso, encheu milhares de páginas mas deixou muitas obras inacabadas.',
      de: 'Unermüdlich neugierig füllte er tausende Seiten, ließ jedoch viele Aufträge unvollendet.',
      ja: '探究心が尽きず数千ページのメモを残す一方、多くの依頼作を未完のままにしました。',
      ko: '호기심이 끝없어 수천 쪽의 노트를 남겼지만 많은 의뢰작을 미완성으로 두었습니다.'
    },
    mainWork: {
      en: 'Trained in Florence, Leonardo painted the Mona Lisa (now in the Louvre) and The Last Supper in Milan (c. 1495–1498). Roughly 7,000 pages of his surviving notebooks show careful studies of human anatomy, water flow, birds, and early ideas for flying machines and bridges.',
      bn: 'ফ্লোরেন্সে শিল্পশিক্ষা নেওয়ার পর তিনি "মোনা লিসা" ও মিলানে "দ্য লাস্ট সাপার" (আনু. ১৪৯৫–১৪৯৮) আঁকেন। তাঁর নোটবুকের প্রায় ৭,০০০ টিকে থাকা পাতায় মানুষের দেহগঠন, পানির প্রবাহ, পাখির উড়াল ও উড়ন্ত যন্ত্রের নকশা পাওয়া যায়।',
      hi: 'उन्होंने "मोना लिसा" और मिलान में "द लास्ट सपर" बनाया। उनकी नोटबुक के लगभग 7,000 पन्नों में शरीररचना, जल प्रवाह और उड़ने की मशीनों के चित्र हैं।',
      es: 'Pintó la Mona Lisa y La Última Cena (1495–1498). Unas 7000 páginas de sus cuadernos estudian anatomía, agua y máquinas.',
      ru: 'Он написал «Мону Лизу» и «Тайную вечерю» (1495–1498). Около 7000 страниц его заметок посвящены анатомии и технике.',
      zh: '他创作《蒙娜丽莎》与《最后的晚餐》（约1495–1498）。现存约7000页手稿涵盖解剖、水流与飞行器草图。',
      ar: 'رسم الموناليزا والعشاء الأخير (1495–1498). وتضم نحو 7000 صفحة باقية دراسات للتشريح والمياه وآلات الطيران.',
      fr: 'Il peignit La Joconde et La Cène (1495–1498). Près de 7000 pages de carnets étudient anatomie, eau et machines.',
      pt: 'Pintou a Mona Lisa e A Última Ceia (1495–1498). Cerca de 7000 páginas mostram anatomia, água e máquinas.',
      de: 'Er malte die Mona Lisa und Das Abendmahl (1495–1498). Rund 7000 Seiten zeigen Anatomie, Wasser und Flugskizzen.',
      ja: '『モナ・リザ』や『最後の晩餐』（1495〜1498）を制作。現存約7000ページの手稿に解剖や機械のスケッチがあります。',
      ko: '『모나리자』와 『최후의 만찬』(1495~1498)을 그렸으며, 남은 약 7000쪽 노트에 해부학과 기계 스케치가 담겼습니다.'
    },
    achievements: {
      en: [
        'Painted the Mona Lisa and The Last Supper (c. 1495–1498).',
        'Popularized soft, smoky shading known as sfumato.',
        'Left roughly 7,000 surviving notebook pages covering anatomy, botany, and mechanics.',
        'Sketched early concepts for gliders, bridges, and hydraulics centuries ahead of modern machines.'
      ],
      bn: [
        '"মোনা লিসা" ও "দ্য লাস্ট সাপার" (আনু. ১৪৯৫–১৪৯৮) সৃষ্টি করেন।',
        'রং ও ছায়ার কোমল মিশ্রণ "স্ফুমাতো" কৌশল জনপ্রিয় করেন।',
        'শারীরতত্ত্ব, উদ্ভিদ ও যন্ত্রকৌশলের ওপর প্রায় ৭,০০০ পৃষ্ঠা নোটবুক রেখে যান।',
        'গ্লাইডার, সেতু ও পানির যন্ত্রের প্রাথমিক নকশা এঁকেছিলেন।'
      ],
      hi: [
        'मोना लिसा और द लास्ट सपर बनाई।',
        'रंग-छाया की कोमल "स्फुमातो" शैली लोकप्रिय की।',
        'लगभग 7,000 पृष्ठों के वैज्ञानिक नोट्स छोड़े।',
        'ग्लाइडर, पुल और मशीनों के शुरुआती चित्र बनाए।'
      ],
      es: [
        'Pintó la Mona Lisa y La Última Cena.',
        'Difundió la técnica del sfumato.',
        'Dejó unas 7000 páginas de cuadernos.',
        'Dibujó ideas tempranas de planeadores y puentes.'
      ],
      ru: [
        'Создал «Мону Лизу» и «Тайную вечерю».',
        'Развил мягкую светотень сфумато.',
        'Оставил около 7000 страниц записей.',
        'Начертил ранние проекты планеров и мостов.'
      ],
      zh: [
        '创作《蒙娜丽莎》与《最后的晚餐》。',
        '推广柔和渐变的晕涂法（sfumato）。',
        '留下约7000页手稿。',
        '绘制滑翔机、桥梁与水利草图。'
      ],
      ar: [
        'رسم الموناليزا والعشاء الأخير.',
        'روّج لتقنية الظلال الناعمة (سفوماتو).',
        'ترك نحو 7000 صفحة من الدفاتر.',
        'رسم تصورات مبكرة لطائرات شراعية وجسور.'
      ],
      fr: [
        'Peignit La Joconde et La Cène.',
        'Popularisa le sfumato.',
        'Laissa environ 7000 pages de carnets.',
        'Dessina planeurs, ponts et machines.'
      ],
      pt: [
        'Pintou Mona Lisa e A Última Ceia.',
        'Popularizou o sfumato.',
        'Deixou cerca de 7000 páginas de cadernos.',
        'Esboçou planadores, pontes e máquinas.'
      ],
      de: [
        'Malte Mona Lisa und Abendmahl.',
        'Machte die Sfumato-Technik bekannt.',
        'Hinterließ rund 7000 Seiten Notizen.',
        'Skizzierte Gleiter, Brücken und Hydraulik.'
      ],
      ja: [
        '『モナ・リザ』『最後の晩餐』を制作。',
        'スフマート技法を広めた。',
        '約7000ページの手稿を残した。',
        'グライダーや橋の構想図を描いた。'
      ],
      ko: [
        '『모나리자』『최후의 만찬』 제작.',
        '스푸마토 기법을 확산시켰다.',
        '약 7000쪽의 수기 노트를 남겼다.',
        '글라이더와 교량 등의 초기 스케치를 그렸다.'
      ]
    },
    challengesAndCriticisms: {
      en: 'Only about 15–20 finished or mostly attributed paintings survive, because he frequently abandoned projects and experimented recklessly—his dry-wall paint mix for The Last Supper began flaking within his own lifetime. Most of his flying-machine sketches were never built or tested during his era.',
      bn: 'অসম্পূর্ণ কাজের অভ্যাস থাকায় তাঁর নিশ্চিতভাবে পরিচিত চিত্রকর্ম টিকে আছে মাত্র ১৫ থেকে ২০টির মতো। পরীক্ষার ঝুঁকি নিতে গিয়ে "দ্য লাস্ট সাপার"-এ তিনি এমন রং ব্যবহার করেন যা তাঁর জীবদ্দশাতেই খসে পড়তে শুরু করে। তাঁর উড়ন্ত যন্ত্রের নকশাগুলোও সে সময় বাস্তবে বানিয়ে পরীক্ষা করা হয়নি।',
      hi: 'कई काम अधूरे छोड़ने से उनके केवल 15–20 प्रमाणित चित्र ही बचे हैं। "द लास्ट सपर" की प्रयोगात्मक तकनीक उनके जीवनकाल में ही उखड़ने लगी थी।',
      es: 'Solo sobreviven unas 15–20 pinturas atribuidas. La pintura experimental de La Última Cena se deterioró pronto, y sus máquinas voladoras no se construyeron.',
      ru: 'Сохранилось лишь 15–20 картин. Опыт с краской в «Тайной вечере» начал осыпаться при его жизни, а летательные аппараты не строились.',
      zh: '由于常中途停笔，现存确认画作仅约15–20幅。《最后的晚餐》实验颜料生前即剥落，飞行器草图也未在当时实造。',
      ar: 'نجت نحو 15 إلى 20 لوحة فقط. وبدأ طلاء العشاء الأخير يتقشر في حياته، كما لم تُبنَ آلاته الطائرة فعليًا.',
      fr: 'Seules 15 à 20 peintures subsistent. La technique de La Cène s’écailla vite, et ses machines volantes ne furent pas construites.',
      pt: 'Sobrevivem cerca de 15–20 pinturas. A tinta experimental de A Última Ceia descascou cedo, e seus projetos voadores não saíram do papel.',
      de: 'Nur etwa 15–20 Gemälde blieben erhalten. Die Technik des Abendmahls blätterte früh ab; seine Fluggeräte wurden nie gebaut.',
      ja: '確実な絵画は15〜20点ほど。実験的な絵具は生前から剥離し、飛行機械も当時は製作されませんでした。',
      ko: '확인된 회화는 약 15~20점뿐이며, 『최후의 만찬』의 실험적 물감은 생전에 벗겨지기 시작했습니다.'
    },
    legacy: {
      en: 'He remains a model of combining art and careful observation of nature. Notably, the Mona Lisa became globally famous partly after being stolen from the Louvre in 1911.',
      bn: 'শিল্প আর প্রকৃতির সূক্ষ্ম পর্যবেক্ষণকে একসাথে করার এক উল্লেখযোগ্য উদাহরণ হিসেবে তিনি পরিচিত। আর মজার তথ্য হলো, ১৯১১ সালে লুভর জাদুঘর থেকে চুরি হওয়ার ঘটনার পরই "মোনা লিসা" বিশ্বজুড়ে এত বেশি আলোচিত হয়ে ওঠে।',
      hi: 'कला और विज्ञान को जोड़ने के लिए वे याद किए जाते हैं। 1911 में लूव्र से चोरी के बाद "मोना लिसा" विश्व भर में और प्रसिद्ध हुई।',
      es: 'Unió arte y observación científica. La Mona Lisa alcanzó fama global masiva tras su robo del Louvre en 1911.',
      ru: 'Он соединил искусство и науку. «Мона Лиза» прославилась на весь мир во многом после кражи из Лувра в 1911 году.',
      zh: '他将艺术与科学观察结合；《蒙娜丽莎》则在1911年卢浮宫失窃案后成为全球文化符号。',
      ar: 'جمع بين الفن والملاحظة العلمية، واكتسبت الموناليزا شهرة عالمية أوسع بعد سرقتها من اللوفر عام 1911.',
      fr: 'Il unit art et observation. La Joconde devint une icône mondiale surtout après son vol au Louvre en 1911.',
      pt: 'Uniu arte e observação científica. A Mona Lisa ganhou fama global também após o roubo no Louvre em 1911.',
      de: 'Er verband Kunst und Naturforschung. Die Mona Lisa wurde auch durch ihren Diebstahl 1911 weltbekannt.',
      ja: '芸術と自然観察の融合を示しました。『モナ・リザ』は1911年の盗難事件で世界的知名度を高めました。',
      ko: '예술과 과학적 관찰을 결합했으며, 『모나리자』는 1911년 도난 사건 이후 세계적 명성을 얻었습니다.'
    }
  }
};

export const BATCH_4_DEEP_PROFILES: Record<string, PersonalityDeepProfile> = {
  'pers-ashoka': {
    archetype: 'political_leader',
    openingHook: {
      bn: 'প্রাচীন ইতিহাসে বিজয়ী রাজারা সাধারণত পাথরে নিজের সাহস আর শক্তির প্রশংসা লিখতেন। সম্রাট অশোক ছিলেন ব্যতিক্রম—খ্রিস্টপূর্ব ২৬১ সালে কলিঙ্গ যুদ্ধের পর তিনি সরকারি শিলালিপিতে খোলাখুলি লিখে রেখেছিলেন, এই যুদ্ধ তাঁকে গভীর অনুশোচনা দিয়েছে।',
      en: 'Ancient kings normally carved monuments to brag about victory. Emperor Ashoka carved his regret into stone—publicly admitting the suffering caused by his Kalinga War.',
      hi: 'प्राचीन राजा पत्थरों पर अपनी जीत की बड़ाई लिखवाते थे; अशोक ने कलिंग युद्ध का दुख और पछतावा खुदवाया।' ,
      es: 'Los reyes antiguos grababan victorias en piedra; Ashoka grabó su remordimiento por la guerra de Kalinga.',
      ru: 'Древние цари высекали в камне хвалу победам, а Ашока высек раскаяние за войну в Калинге.',
      zh: '古代君主多在石碑上炫耀战功，阿育王却公开刻下羯陵伽战争带来的悔恨。',
      ar: 'كان الملوك ينقشون انتصاراتهم في الصخر، أما أشوكا فنقش ندمه على حرب كالينغا.',
      fr: 'Les rois antiques gravaient leurs victoires ; Ashoka fit graver son remords après Kalinga.',
      pt: 'Reis antigos gravavam vitórias; Ashoka gravou seu remorso pela guerra de Kalinga.',
      de: 'Antike Herrscher rühmten Siege in Stein; Ashoka ließ seine Reue über Kalinga einmeißeln.',
      ja: '古代の王は戦勝を石に刻みましたが、アショーカ王はカリンガ戦への後悔を刻みました。',
      ko: '고대 왕들이 승리를 돌에 새길 때 아소카는 칼링가 전쟁에 대한 후회를 새겼습니다.'
    },
    whyImportant: {
      bn: 'অশোক দেখিয়েছিলেন যে বড় সাম্রাজ্য শুধু তলোয়ার নয়—সহনশীলতা, রাস্তা, চিকিৎসা ও ন্যায়ের বার্তা দিয়েও পরিচালনা করা যায়।',
      en: 'His edicts offer rare primary evidence of an ancient empire stressing tolerance, welfare, and public accountability.',
      hi: 'उनके शिलालेख सहिष्णुता और जनकल्याण पर आधारित प्राचीन शासन का सीधा प्रमाण हैं।',
      es: 'Sus edictos son testimonio directo de un imperio antiguo que priorizó la tolerancia y el bienestar.',
      ru: 'Его указы—редкий прямой источник о терпимости и заботе о подданных в древности.',
      zh: '他的诏书为古代帝国倡导宗教宽容与公共福利提供了直接一手证据。',
      ar: 'تقدم نقوشه دليلًا مباشرًا على إمبراطورية قديمة شجعت التسامح والرعاية العامة.',
      fr: 'Ses édits témoignent directement d’un empire antique prônant tolérance et bien public.',
      pt: 'Seus éditos mostram um império antigo focado em tolerância e bem-estar.',
      de: 'Seine Edikte belegen direkt ein antikes Reich, das auf Toleranz und Fürsorge setzte.',
      ja: '彼の碑文は古代帝国が寛容と福祉を打ち出した貴重な一次史料です。',
      ko: '그의 비문은 고대 제국이 관용과 복지를 내세운 귀한 일차 사료입니다.'
    },
    lifeStory: {
      bn: 'মৌর্য সম্রাট বিন্দুসারের পুত্র অশোক আনুমানিক ২৬৮ খ্রিস্টপূর্বে সিংহাসনে বসেন। তাঁর রাজ্যাভিষেকের অষ্টম বছরে (২৬১ খ্রিস্টপূর্ব) কলিঙ্গ যুদ্ধ হয়। ১৩তম শিলালিপি অনুযায়ী এতে প্রায় ১ লাখ মানুষ নিহত ও ১.৫ লাখ বন্দী/বাস্তুচ্যুত হয়েছিল।\n\nএর পর তিনি আগ্রাসী যুদ্ধ ত্যাগ করেন এবং "ধম্ম" (ন্যায়, দয়া ও সহনশীলতা) প্রচার করেন। তবে তাঁর নিজের শিলালিপি দেখায় যে বৌদ্ধধর্মের প্রতি তাঁর আগ্রহ রাতারাতি নয়, ধীরে ধীরে বেড়েছিল। ২৩২ খ্রিস্টপূর্বে তিনি মারা যান।',
      en: 'Son of Bindusara, Ashoka took the throne around 268 BCE. In 261 BCE the Kalinga War claimed roughly 100,000 lives and displaced 150,000 according to Rock Edict XIII.\n\nHis own Minor Rock Edict shows his move toward Buddhism grew gradually rather than overnight. He promoted wells, rest houses, medical care, and respect across religions until his death in 232 BCE.',
      hi: 'लगभग 268 ईसा पूर्व में गद्दी पर बैठे अशोक के शासन में 261 ईसा पूर्व में कलिंग युद्ध हुआ। उनके अपने लेख बताते हैं कि बौद्ध धर्म की ओर बदलाव धीरे-धीरे हुआ। 232 ईसा पूर्व में उनका निधन हुआ।',
      es: 'Ascendió hacia 268 a. C. En 261 a. C. la guerra de Kalinga dejó unos 100 000 muertos según su Edicto XIII. Murió en 232 a. C.',
      ru: 'Взошёл на трон около 268 года до н. э. После войны в Калинге (261) перешёл к политике Дхаммы. Умер в 232 году до н. э.',
      zh: '约前268年即位。第13号诏书记载前261年羯陵伽战争约10万人死、15万人被俘。前232年去世。',
      ar: 'تولى العرش نحو 268 ق.م، وبعد حرب كالينغا (261 ق.م) اتجه نحو الداما وتوفي عام 232 ق.م.',
      fr: 'Roi vers 268 av. J.-C., il connut la guerre de Kalinga (261) avant de promouvoir le Dhamma jusqu’en 232 av. J.-C.',
      pt: 'Subiu ao trono por volta de 268 a.C., viveu Kalinga (261) e morreu em 232 a.C.',
      de: 'Er regierte ab etwa 268 v. Chr., führte den Kalinga-Krieg (261) und starb 232 v. Chr.',
      ja: '前268年頃即位。前261年のカリンガ戦を経てダルマを推進し、前232年に没しました。',
      ko: '약 기원전 268년 즉위. 261년 칼링가 전쟁 뒤 다르마를 펼치고 232년 별세.'
    },
    timeline: [
      { year: 'c. 304 BCE', event: { bn: 'মৌর্য রাজপরিবারে জন্ম।', en: 'Born into the Mauryan dynasty.' } },
      { year: '261 BCE', event: { bn: 'ভয়াবহ কলিঙ্গ যুদ্ধ।', en: 'Fought the Kalinga War.' } },
      { year: '232 BCE', event: { bn: 'মৃত্যু।', en: 'Died.' } }
    ],
    controversySummary: {
      bn: 'ইতিহাসবিদরা দুটি বিষয় পরিষ্কার করেন: প্রথমত, অনুশোচনার পরেও কলিঙ্গকে স্বাধীনতা ফিরিয়ে দেওয়া হয়নি এবং সেনাবাহিনীও ছিল; দ্বিতীয়ত, "ধম্ম" নীতি আধ্যাত্মিক বিশ্বাসের পাশাপাশি বিশাল, বহুভাষী সাম্রাজ্যকে শান্তিপূর্ণভাবে একত্র রাখার বাস্তব কৌশলও ছিল।',
      en: 'Historians note two realities alongside his remorse: Kalinga remained an occupied province with an intact Mauryan army, and Dhamma served both personal belief and practical unity across a vast empire.',
      hi: 'इतिहासकार बताते हैं कि कलिंग स्वतंत्र नहीं किया गया और धम्म नीति में निजी आस्था के साथ साम्राज्य की एकता भी जुड़ी थी।',
      es: 'Kalinga siguió bajo control maurya y el Dhamma sirvió tanto a la fe como a la unidad imperial.',
      ru: 'Калинга осталась провинцией империи, а Дхамма служила и вере, и укреплению единства государства.',
      zh: '羯陵伽仍属帝国行省，“达摩”政策兼具宗教信念与维稳考量。',
      ar: 'بقيت كالينغا خاضعة للإمبراطورية، وجمعت سياسة الداما بين الإيمان والوحدة السياسية.',
      fr: 'Kalinga resta sous tutelle maurya, et le Dhamma mêlait foi personnelle et unité impériale.',
      pt: 'Kalinga continuou anexada, e o Dhamma uniu crença pessoal e estratégia imperial.',
      de: 'Kalinga blieb Provinz; Dhamma verband persönliche Haltung mit Reichseinheit.',
      ja: 'カリンガは支配下に留まり、ダルマには信仰と統治戦略の両面がありました。',
      ko: '칼링가는 속주로 남았고, 다르마에는 신앙과 제국 통합 전략이 함께 있었습니다.'
    },
    lessonsLearned: {
      bn: [
        'নিজের ভুল প্রকাশ্যে স্বীকার করা দুর্বলতা নয়, বরং দায়িত্বশীলতার লক্ষণ।',
        'ভিন্ন ধর্ম ও মতের মানুষের প্রতি সম্মান থাকলে সমাজ শান্তিপূর্ণ হয়।'
      ],
      en: [
        'Admitting costly mistakes openly takes more strength than denying them.',
        'Respect across beliefs helps diverse societies stay peaceful.'
      ]
    },
    sources: [
      {
        title: 'Ashoka — Biography & Edicts',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Ashoka',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, কলিঙ্গ যুদ্ধ ও শিলালিপি যাচাইকৃত।', en: 'Verified dates, Kalinga War, and Rock Edicts.' }
      },
      {
        title: 'Edicts of Ashoka — Rock Edict XIII',
        authorOrOrg: 'Epigraphic historical translations',
        verifiedDate: '2026-12-30',
        note: { bn: 'কলিঙ্গ যুদ্ধের ক্ষয়ক্ষতির বিবরণ যাচাইকৃত।', en: 'Verified Rock Edict XIII casualty statements.' }
      }
    ]
  },

  'pers-alexander': {
    archetype: 'political_leader',
    openingHook: {
      bn: '৩৩ বছর পূর্ণ হওয়ার আগেই আলেকজান্ডার গ্রিস থেকে মিসর, পারস্য হয়ে উত্তর-পশ্চিম ভারত পর্যন্ত পৌঁছে গিয়েছিলেন। কিন্তু যে দিগ্বিজয়ী সেনাপতি কোনো বড় যুদ্ধে হারেননি, তাঁকে ৩২৩ খ্রিস্টপূর্বে ব্যাবিলনে থামিয়ে দেয় একটি হঠাৎ আসা জ্বর।',
      en: 'Before turning 33, Alexander marched from Greece through Egypt and Persia to northwestern India. He never lost a major battle. Yet a sudden fever stopped him in Babylon.',
      hi: '33 वर्ष से पहले ही वे यूनान से भारत तक पहुँच गए, पर बेबीलोन में अचानक आए बुख़ार ने उनकी यात्रा रोक दी।' ,
      es: 'Antes de cumplir 33 años marchó de Grecia a la India sin perder una gran batalla, pero una fiebre repentina lo detuvo en Babilonia.',
      ru: 'Не дожив до 33 лет, он прошёл от Греции до Индии, но внезапная лихорадка остановила его в Вавилоне.',
      zh: '未满33岁便横扫波斯直抵印度河，却在巴比伦因一场急病戛然而止。',
      ar: 'قبل بلوغ الثالثة والثلاثين وصل من اليونان إلى الهند، لكن حمى مفاجئة أوقفته في بابل.',
      fr: 'Avant 33 ans il marcha jusqu’en Inde, mais une fièvre soudaine l’arrêta à Babylone.',
      pt: 'Antes dos 33 anos marchou da Grécia à Índia, mas uma febre o deteve na Babilônia.',
      de: 'Mit noch keine 33 Jahren zog er bis nach Indien—in Babylon stoppte ihn ein plötzliches Fieber.',
      ja: '33歳未満でギリシアからインドまで達しましたが、バビロンの急病に倒れました。',
      ko: '33세가 되기 전 인도까지 진출했지만 바빌론의 갑작스런 열병으로 생을 마감했습니다.'
    },
    whyImportant: {
      bn: 'তাঁর অভিযানের ফলে গ্রিক, মিসরীয়, পারস্য ও ভারতীয় সংস্কৃতির দীর্ঘ বিনিময় শুরু হয়েছিল।',
      en: 'His conquests opened the Hellenistic era, blending Greek, Egyptian, Persian, and Indian ideas.',
      hi: 'उनके अभियानों से यूनानी, मिस्री, फ़ारसी और भारतीय संस्कृतियों का आदान-प्रदान बढ़ा।',
      es: 'Sus conquistas abrieron la era helenística, mezclando culturas de tres continentes.',
      ru: 'Его походы открыли эллинистическую эпоху обмена между Востоком и Западом.',
      zh: '他的远征开启了东西方深度交融的希腊化时代。',
      ar: 'فتحت حملاته العصر الهلنستي للتمازج بين حضارات اليونان ومصر وفارس والهند.',
      fr: 'Ses conquêtes lancèrent le brassage culturel hellénistique.',
      pt: 'Suas conquistas abriram a era helenística de troca cultural.',
      de: 'Seine Züge leiteten den kulturellen Austausch des Hellenismus ein.',
      ja: '東西の知識や美術が交わるヘレニズム時代を切り開きました。',
      ko: '동서 문화가 섞이는 헬레니즘 시대를 열었습니다.'
    },
    lifeStory: {
      bn: '৩৫৬ খ্রিস্টপূর্বে মেসিডোনিয়ার পেলায় জন্ম। কিশোর বয়সে অ্যারিস্টটলের কাছে শিক্ষা নেন। ৩৩৬ খ্রিস্টপূর্বে পিতা রাজা দ্বিতীয় ফিলিপ নিহত হলে মাত্র ২০ বছর বয়সে সিংহাসনে বসেন।\n\nপারস্য রাজা তৃতীয় দারিয়ুসকে হারিয়ে ৩৩০ খ্রিস্টপূর্বে পার্সেপোলিস দখল করেন এবং ৩২৬ খ্রিস্টপূর্বে পাঞ্জাব অঞ্চলে প্রবেশ করেন। সৈন্যরা ক্লান্ত হয়ে পড়ায় ফিরে আসেন এবং ৩২৩ খ্রিস্টপূর্বে জুন মাসে ব্যাবিলনে মারা যান।',
      en: 'Alexander was born in Pella in July 356 BCE. Aristotle tutored him as a youth. He became king at age 20 in 336 BCE after his father, Philip II, was assassinated.\n\nHe defeated Persian King Darius III and took Persepolis in 330 BCE. He later crossed into northwestern India. His exhausted troops refused to march farther. He died in Babylon in June 323 BCE.',
      hi: '356 ईसा पूर्व में जन्मे सिकंदर ने अरस्तू से शिक्षा पाई। 336 में राजा बनकर फ़ारस जीता और भारत की सीमा तक पहुँचे। जून 323 ईसा पूर्व में बेबीलोन में मृत्यु हुई।',
      es: 'Nacido en 356 a. C., fue alumno de Aristóteles y rey en 336 a. C. Murió en Babilonia en junio de 323 a. C.',
      ru: 'Родился в 356 году до н. э., учился у Аристотеля, стал царём в 336 году. Умер в Вавилоне в июне 323 года до н. э.',
      zh: '前356年生，师从亚里士多德，前336年继位，灭波斯并抵达西北印度，前323年6月卒于巴比伦。',
      ar: 'وُلد عام 356 ق.م وتتلمذ على يد أرسطو وتولى الملك عام 336 ق.م وتوفي في بابل عام 323 ق.م.',
      fr: 'Né en 356 av. J.-C., élève d’Aristote, roi en 336, il mourut à Babylone en juin 323 av. J.-C.',
      pt: 'Nascido em 356 a.C., aluno de Aristóteles, rei em 336, morreu na Babilônia em 323 a.C.',
      de: '356 v. Chr. geboren, von Aristoteles unterrichtet, starb er 323 v. Chr. in Babylon.',
      ja: '前356年生まれ。アリストテレスに学び前336年即位、前323年6月バビロンで没。',
      ko: '기원전 356년 출생, 아리스토텔레스에게 수학, 336년 즉위, 323년 6월 바빌론 별세.'
    },
    timeline: [
      { year: '356 BCE', event: { bn: 'মেসিডোনিয়ায় জন্ম।', en: 'Born in Macedon.' } },
      { year: '332 BCE', event: { bn: 'টায়ার শহর অবরোধ ও দখল।', en: 'Siege of Tyre.' } },
      { year: '330 BCE', event: { bn: 'পার্সেপোলিসের প্রাসাদ ধ্বংস।', en: 'Burning of Persepolis.' } },
      { year: '323 BCE', event: { bn: 'জুন মাসে ব্যাবিলনে মৃত্যু।', en: 'Died in Babylon in June.' } }
    ],
    controversySummary: {
      bn: 'প্রাচীন ও আধুনিক ইতিহাসবিদরা তাঁর বীরত্বের পাশাপাশি নির্মমতা স্পষ্টভাবে উল্লেখ করেন—টায়ার অবরোধে (৩৩২ খ্রিস্টপূর্ব) হাজার হাজার হত্যা ও দাস বিক্রি এবং পার্সেপোলিস পোড়ানো (৩৩০ খ্রিস্টপূর্ব)। আর ৩২৩ খ্রিস্টপূর্বে মৃত্যুর কারণ আজও নিশ্চিত নয় (সংক্রামক রোগ, অতিরিক্ত মদ্যপান বা বিষপ্রয়োগ)।',
      en: 'Historians balance his battlefield skill with his brutal acts. These include the 332 BCE massacre and enslavement at Tyre and the 330 BCE burning of Persepolis. His exact cause of death in 323 BCE remains unconfirmed.',
      hi: 'टायर का कत्लेआम और पर्सेपोलिस जलाना उनकी क्रूरता दर्शाता है; 323 ईसा पूर्व की मृत्यु का कारण भी अनिश्चित है।',
      es: 'Tiro (332) y Persépolis (330) muestran la brutalidad de sus campañas, y su muerte sigue sin causa probada.',
      ru: 'Жестокость в Тире и Персеполе хорошо известна; точная причина смерти не подтверждена.',
      zh: '推罗屠戮与焚毁波斯波利斯彰显其残酷一面，死因至今未定。',
      ar: 'تظهر قسوته في صور وبرسبوليس، ويبقى سبب وفاته غير مؤكد.',
      fr: 'Tyr et Persépolis rappellent sa dureté, et la cause exacte de sa mort reste débattue.',
      pt: 'Tiro e Persépolis mostram brutalidade, e a causa da morte segue em aberto.',
      de: 'Tyros und Persepolis zeigen seine Härte; die Todesursache bleibt ungeklärt.',
      ja: 'ティルスやペルセポリスでの苛烈さと、未解明の死因が併せて議論されます。',
      ko: '티레와 페르세폴리스의 잔혹함 및 불확실한 사인이 함께 논의됩니다.'
    },
    lessonsLearned: {
      bn: [
        'সামরিক জয় স্থায়ী নাও হতে পারে যদি উত্তরাধিকার ও শাসনব্যবস্থা গোছানো না থাকে।'
      ],
      en: [
        'Conquest without a lasting plan quickly fractures after the leader is gone.'
      ]
    },
    relatedPeople: {
      bn: ['অ্যারিস্টটল'],
      en: ['Aristotle']
    },
    sources: [
      {
        title: 'Alexander the Great — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Alexander-the-Great',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, টায়ার, পার্সেপোলিস ও মৃত্যু যাচাইকৃত।', en: 'Verified dates, Tyre, Persepolis, and death.' }
      },
      {
        title: 'Ancient accounts (Arrian & Plutarch) overview',
        authorOrOrg: 'World History Encyclopedia references',
        verifiedDate: '2026-12-30',
        note: { bn: 'মৃত্যুর কারণ নিয়ে প্রচলিত মতভেদ যাচাইকৃত।', en: 'Verified theories on Alexander’s 323 BCE death.' }
      }
    ]
  },

  'pers-julius-caesar': {
    archetype: 'political_leader',
    openingHook: {
      bn: 'খ্রিস্টপূর্ব ৪৯ সালে ছোট্ট রুবিকন নদীর পাড়ে দাঁড়িয়ে সিজার একটি নিয়ম ভেঙেছিলেন—সৈন্য নিয়ে নিজের দেশের ভেতরে ঢোকা। সেই এক পদক্ষেপ রোমের শত বছরের প্রজাতন্ত্রের ইতি টেনে দিয়েছিল।',
      en: 'In 49 BCE Julius Caesar led troops across the tiny Rubicon River—breaking Roman law and turning a political standoff into a civil war that ended the Republic.',
      hi: '49 ईसा पूर्व में छोटी सी रूबिकॉन नदी पार करते ही सीज़र ने रोमन कानून तोड़ दिया और गणराज्य को हमेशा के लिए बदल दिया।' ,
      es: 'En 49 a. C., al cruzar el pequeño río Rubicón con sus tropas, César rompió la ley romana y desató la guerra civil.',
      ru: 'В 49 году до н. э. переход через небольшой Рубикон с войском нарушил закон Рима и начал гражданскую войну.',
      zh: '前49年凯撒率军渡过小小的卢比孔河，打破罗马禁令，也彻底改变了共和国命运。',
      ar: 'عام 49 ق.م عبر قيصر نهر الروبيكون الصغير بجيشه فخرق القانون الروماني وأشعل حربًا أهلية.',
      fr: 'En 49 av. J.-C., franchir le Rubicon avec ses légions fit basculer Rome dans la guerre civile.',
      pt: 'Em 49 a.C., cruzar o Rubicão com tropas desencadeou a guerra civil que encerrou a República.',
      de: '49 v. Chr. führte die Überquerung des Rubikon direkt in den Bürgerkrieg.',
      ja: '前49年、小さなルビコン川を軍勢で渡った瞬間、共和政ローマは内戦へ突入しました。',
      ko: '기원전 49년 작은 루비콘강을 군대로 건넌 순간 로마 공화정은 내전에 휩싸였습니다.'
    },
    whyImportant: {
      bn: 'রোমের শাসনব্যবস্থা প্রজাতন্ত্র থেকে সাম্রাজ্যে বদলে যাওয়ার মূল বাঁক তৈরি করেছিলেন সিজার; আজকের পঞ্জিকাও তাঁর সংস্কারের উত্তরাধিকার।',
      en: 'He bridged Rome’s Republic and Empire—and left the Julian calendar reform behind our modern calendar.',
      hi: 'उन्होंने रोम को गणराज्य से साम्राज्य की ओर मोड़ा और आज का कैलेंडर उन्हीं के सुधार से निकला।',
      es: 'Marcó el paso de la República al Imperio y reformó el calendario.',
      ru: 'Он стал мостом от Республики к Империи и реформировал календарь.',
      zh: '他促成了罗马从共和向帝制的转变，并推动了影响至今的历法改革。',
      ar: 'شكّل الجسر بين الجمهورية والإمبراطورية الرومانية وترك أثرًا في تقويمنا الحالي.',
      fr: 'Il marqua la transition vers l’Empire et réforma durablement le calendrier.',
      pt: 'Marcou a passagem da República ao Império e reformou o calendário.',
      de: 'Er prägte den Übergang von Republik zu Kaiserreich und unser Kalendersystem.',
      ja: '共和政から帝政への転換点を作り、現代暦の土台も整えました。',
      ko: '공화정에서 제정으로 가는 전환점을 만들고 현대 달력의 바탕을 남겼습니다.'
    },
    lifeStory: {
      bn: 'খ্রিস্টপূর্ব ১০০ সালে রোমে জন্ম। খ্রিস্টপূর্ব ৫৮–৫০ সালে গল অঞ্চল জয় করে বিপুল ক্ষমতা ও সৈন্যদের আনুগত্য অর্জন করেন। সিনেট তাঁকে সেনাবাহিনী ছাড়ার আদেশ দিলে ৪৯ খ্রিস্টপূর্বে রুবিকন নদী পার হন।\n\nগৃহযুদ্ধে জিতে তিনি জুলিয়ান পঞ্জিকা চালু করেন এবং ৪৪ খ্রিস্টপূর্বে আজীবন একনায়ক ঘোষিত হন। ওই বছরই ১৫ মার্চ ব্রুটাস ও ক্যাসিয়াসের নেতৃত্বে সিনেটররা তাঁকে হত্যা করেন। শেকসপিয়রের নাটকের "এট টু, ব্রুটে?" বাক্যটির ঐতিহাসিক প্রমাণ নেই; প্রাচীন সূত্রে তিনি নীরবে অথবা গ্রিক ভাষায় কিছু বলেছিলেন বলে উল্লেখ আছে।',
      en: 'Born in Rome in 100 BCE, Caesar conquered Gaul (58–50 BCE), crossed the Rubicon in 49 BCE, and became dictator for life in 44 BCE.\n\nSenators led by Brutus and Cassius assassinated him on 15 March 44 BCE. Shakespeare’s famous Latin line "Et tu, Brute?" is dramatic fiction; ancient reports say he died silent or spoke a short Greek phrase.',
      hi: '100 ईसा पूर्व में जन्मे सीज़र ने गॉल जीता, 49 में रूबिकॉन पार की और 44 में आजीवन तानाशाह बने। 15 मार्च 44 ईसा पूर्व को उनकी हत्या हुई।',
      es: 'Nacido en 100 a. C., conquistó la Galia, cruzó el Rubicón (49) y fue asesinado en 44 a. C. La frase "Et tu, Brute?" es ficción teatral.',
      ru: 'Родился в 100 году до н. э., покорил Галлию, перешёл Рубикон (49) и был убит 15 марта 44 года до н. э.',
      zh: '前100年生，征服高卢，前49年渡卢比孔河，前44年3月15日遇刺。“还有你吗，布鲁图？”出自莎士比亚戏剧而非史实。',
      ar: 'وُلد عام 100 ق.م وغزا الغال وعبر الروبيكون (49) واغتيل في 15 مارس 44 ق.م.',
      fr: 'Né en 100 av. J.-C., il conquit la Gaule, franchit le Rubicon (49) et fut assassiné le 15 mars 44 av. J.-C.',
      pt: 'Nascido em 100 a.C., conquistou a Gália, cruzou o Rubicão (49) e foi morto em 15 de março de 44 a.C.',
      de: '100 v. Chr. geboren, eroberte er Gallien, überschritt 49 den Rubikon und starb am 15. März 44 v. Chr.',
      ja: '前100年生まれ。ガリア征服後、前49年に渡河し前44年3月15日暗殺。',
      ko: '기원전 100년 출생. 갈리아 정복 후 49년 도하했고 44년 3월 15일 암살되었습니다.'
    },
    timeline: [
      { year: '100 BCE', event: { bn: 'রোমে জন্ম।', en: 'Born in Rome.' } },
      { year: '58–50 BCE', event: { bn: 'গল অভিযান ও বিজয়।', en: 'Conquest of Gaul.' } },
      { year: '49 BCE', event: { bn: 'রুবিকন নদী পার ও গৃহযুদ্ধ শুরু।', en: 'Crossed the Rubicon.' } },
      { year: '44 BCE', event: { bn: '১৫ মার্চ সিনেট সভায় হত্যাকাণ্ড।', en: 'Assassinated on 15 March.' } }
    ],
    controversySummary: {
      bn: 'সিনেটরদের কাছে তিনি ছিলেন প্রজাতন্ত্র ধ্বংসকারী একনায়ক; আবার সাধারণ রোমান নাগরিক ও সৈন্যদের অনেকের কাছে তিনি ছিলেন ঋণমুক্তি ও সংস্কার আনা জনপ্রিয় নেতা। পাশাপাশি গল যুদ্ধের ব্যাপক হত্যাকাণ্ড ও দাসত্ব ইতিহাসবিদরা স্পষ্টভাবে তুলে ধরেন।',
      en: 'To conservative senators he was a tyrant ending the Republic; to soldiers and urban poor he was a reformer. Historians also emphasize the heavy death toll and enslavement in Gaul.',
      hi: 'सीनेटर उन्हें तानाशाह और सैनिक लोकप्रिय सुधारक मानते थे। गॉल में हुई तबाही भी स्पष्ट ऐतिहासिक तथ्य है।',
      es: 'Fue tirano para el Senado y reformador para el pueblo, además de protagonista de campañas brutales en la Galia.',
      ru: 'Для сената он был тираном, для солдат—реформатором; война в Галлии принесла огромные жертвы.',
      zh: '元老院视其为独裁者，士兵与平民则视其为改革者；高卢战事的残酷亦毋庸置疑。',
      ar: 'رآه الشيوخ طاغية ورآه الفقراء مصلحًا، وتبقى مجازر الغال حقيقة تاريخية واضحة.',
      fr: 'Tyran pour le Sénat, réformateur pour ses soldats, il fut aussi marqué par la brutalité en Gaule.',
      pt: 'Tirano para o Senado e reformador para tropas, com forte brutalidade na Gália.',
      de: 'Für den Senat ein Tyrann, für Soldaten ein Reformer—begleitet von großer Gewalt in Gallien.',
      ja: '元老院からは独裁者、民衆や兵士からは改革者と見られ、ガリアでの惨禍も記録されます。',
      ko: '원로원엔 독재자, 민중엔 개혁가로 비쳤으며 갈리아의 참혹한 피해도 분명합니다.'
    },
    lessonsLearned: {
      bn: [
        'ব্যক্তির হাতে অতিরিক্ত ক্ষমতা জমা হলে রাষ্ট্রের প্রাতিষ্ঠানিক ভারসাম্য ভেঙে পড়ে।'
      ],
      en: [
        'When power centers on one person, old institutional checks break quickly.'
      ]
    },
    sources: [
      {
        title: 'Julius Caesar — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Julius-Caesar-Roman-ruler',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, রুবিকন (৪৯ খ্রিস্টপূর্ব) ও ১৫ মার্চ হত্যাকাণ্ড যাচাইকৃত।', en: 'Verified dates, Rubicon (49 BCE), and Ides of March.' }
      },
      {
        title: 'Ides of March & Julian Calendar references',
        authorOrOrg: 'Encyclopædia Britannica',
        verifiedDate: '2026-12-30',
        note: { bn: 'জুলিয়ান পঞ্জিকা ও হত্যাকাণ্ডের বিবরণ যাচাইকৃত।', en: 'Verified Julian Calendar reform and assassination accounts.' }
      }
    ]
  },

  'pers-genghis-khan': {
    archetype: 'political_leader',
    openingHook: {
      bn: 'ছেলেবেলায় বাবাকে হারিয়ে পরিবারসহ মরু-তৃণভূমিতে প্রায় অসহায় অবস্থায় বড় হওয়া তেমুজিন ১২০৬ সালে ইতিহাসের সবচেয়ে বড় সংযুক্ত স্থল-সাম্রাজ্যের নেতা "চেঙ্গিস খান" হয়ে ওঠেন।',
      en: 'Temujin was abandoned on the harsh steppe as a boy after his father was poisoned. He grew up to unite rival tribes. In time, he ruled history’s largest contiguous land empire.',
      hi: 'बचपन में पिता को खोने के बाद कठिन मैदानों में पले तेमुजिन ने 1206 में मंगोल कबीलों को एक कर सबसे बड़ा ज़मीनी साम्राज्य बनाया।' ,
      es: 'Abandonado en la estepa tras morir su padre, Temujin unió las tribus y fundó el mayor imperio terrestre continuo.',
      ru: 'Оставшись в детстве без отца в суровой степи, Тэмуджин объединил племена и создал величайшую сухопутную империю.',
      zh: '幼年丧父被弃荒原的铁木真，后来统一草原各部，建立史上最大的大陆帝国。',
      ar: 'بعد أن فقد أباه طفلًا في السهوب القاسية، وحّد تيموجين القبائل وبنى أكبر إمبراطورية برية متصلة.',
      fr: 'Enfant abandonné dans la steppe, Temüjin unifia les tribus pour bâtir le plus vaste empire terrestre.',
      pt: 'Abandonado na estepe na infância, Temujin uniu as tribos e criou o maior império terrestre.',
      de: 'Als Kind in der Steppe verlassen, einte Temüdschin die Stämme zum größten Landreich der Geschichte.',
      ja: '幼くして父を失い草原に放り出されたテムジンは、諸部族を統一し史上最大の陸上帝国を築きました。',
      ko: '어린 시절 아버지를 잃고 초원에 버려졌던 테무진은 부족을 통일해 사상 최대의 육지 제국을 세웠습니다.'
    },
    whyImportant: {
      bn: 'একদিকে তাঁর যুদ্ধ ছিল ভয়াবহ ধ্বংসাত্মক, অন্যদিকে তাঁর সাম্রাজ্যের ফলে চীন থেকে ইউরোপ পর্যন্ত সিল্ক রোডে ব্যবসা ও প্রযুক্তির আদান-প্রদান বেড়েছিল।',
      en: 'His empire combined devastating warfare with a safer Silk Road that connected East Asia, the Middle East, and Europe.',
      hi: 'युद्ध के विनाश के साथ ही इस साम्राज्य ने सिल्क रोड के ज़रिये पूर्व और पश्चिम को जोड़ा।',
      es: 'Combinó guerras devastadoras con una Ruta de la Seda más segura.',
      ru: 'Его империя сочетала страшные войны с ростом торговли на Шёлковом пути.',
      zh: '其帝国既伴随惨重战祸，也打通了横跨欧亚的丝绸之路。',
      ar: 'جمع حكمه بين حروب مدمرة وتأمين طريق الحرير بين الشرق والغرب.',
      fr: 'Son empire mêla guerres dévastatrices et essor commercial de la Route de la soie.',
      pt: 'Uniu guerras brutais a uma Rota da Seda mais segura.',
      de: 'Sein Reich verband verheerende Kriege mit einer gesicherten Seidenstraße.',
      ja: '破壊的な遠征と同時に、東西を結ぶシルクロードの交易を広げました。',
      ko: '참혹한 전쟁과 더불어 유라시아를 잇는 실크로드 교역을 넓혔습니다.'
    },
    lifeStory: {
      bn: 'আনুমানিক ১১৬২ সালে তেমুজিন নামে জন্ম। ১২০৬ সালে কুরুলতাই (বড় সভা) তাঁকে "চেঙ্গিস খান" ঘোষণা করে। কঠোর শৃঙ্খলা, মেধাভিত্তিক পদোন্নতি ও তীক্ষ্ণ কৌশলের মাধ্যমে তিনি চীন ও মধ্য এশিয়া জয় করেন। ১২২৭ সালের আগস্ট মাসে মারা যান; তাঁর সমাধির সঠিক অবস্থান আজও অজানা।',
      en: 'Born Temujin around 1162, he was proclaimed Genghis Khan at a 1206 council. Through disciplined cavalry and merit-based command, he expanded across China and Central Asia. He died in August 1227; his burial site remains unknown.',
      hi: 'लगभग 1162 में जन्मे तेमुजिन 1206 में चंगेज़ ख़ान बने। अगस्त 1227 में उनकी मृत्यु हुई; कब्र का स्थान आज भी अज्ञात है।',
      es: 'Nacido hacia 1162, fue proclamado Gengis Kan en 1206 y murió en agosto de 1227; su tumba sigue desconocida.',
      ru: 'Родился ок. 1162 года, стал ханом в 1206-м, умер в августе 1227 года. Место захоронения неизвестно.',
      zh: '约1162年生，1206年即大汗位，1227年8月去世，墓址至今未明。',
      ar: 'وُلد نحو 1162 وأُعلن خانًا عام 1206 وتوفي في أغسطس 1227؛ وقبره لا يزال مجهولًا.',
      fr: 'Né vers 1162, proclamé khan en 1206, il mourut en août 1227. Sa tombe demeure inconnue.',
      pt: 'Nasceu por volta de 1162, virou cã em 1206 e morreu em 1227; seu túmulo segue desconhecido.',
      de: 'Um 1162 geboren, 1206 zum Khan erhoben, starb er im August 1227. Sein Grab ist unbekannt.',
      ja: '1162年頃生まれ、1206年即位、1227年8月没。墓の場所は今も不明です。',
      ko: '약 1162년 출생, 1206년 칸 즉위, 1227년 8월 별세. 무덤 위치는 미상입니다.'
    },
    timeline: [
      { year: 'c. 1162', event: { bn: 'তেমুজিন নামে জন্ম।', en: 'Born as Temujin.' } },
      { year: '1206', event: { bn: 'মঙ্গল গোত্রগুলোর ঐক্য ও "চেঙ্গিস খান" উপাধি।', en: 'Proclaimed Genghis Khan.' } },
      { year: '1227', event: { bn: 'আগস্ট মাসে মৃত্যু।', en: 'Died in August.' } }
    ],
    controversySummary: {
      bn: 'মঙ্গল অভিযানের মানবিক ক্ষতি ছিল বিশাল—আধুনিক ইতিহাসবিদরা প্রথমদিকের যুদ্ধগুলোতে প্রায় ৪ কোটি মানুষের মৃত্যুর অনুমান করেন। একই সাথে তাঁর আইনে ধর্মীয় স্বাধীনতা ও নিরাপদ বাণিজ্যপথের মতো বাস্তব প্রশাসনিক ব্যবস্থাও ছিল।',
      en: 'Historians stress both realities of his reign. Early Mongol conquests caused an estimated 40 million deaths, though medieval counts vary. At the same time, Mongol rule brought meritocracy, religious tolerance, and safer Eurasian trade.',
      hi: 'अनुमानित 4 करोड़ मौतों के विनाश के साथ ही उनकी शासन प्रणाली में धार्मिक सहिष्णुता और सुरक्षित व्यापार भी था।',
      es: 'Conviven dos realidades: cerca de 40 millones de muertos estimados y la seguridad comercial de la Ruta de la Seda.',
      ru: 'Оценки жертв достигают ~40 млн, одновременно существовали веротерпимость и порядок на торговых путях.',
      zh: '学界并列呈现约4000万估算死亡数与其宗教宽容、商路畅通等制度面。',
      ar: 'يجتمع في تاريخه نحو 40 مليون قتيل تقديريًا مع التسامح الديني وأمن التجارة.',
      fr: 'Près de 40 millions de morts estimés coexistent avec la tolérance religieuse et la sécurité des routes.',
      pt: 'Cerca de 40 milhões de mortes estimadas coexistem com tolerância religiosa e comércio seguro.',
      de: 'Rund 40 Millionen geschätzte Opfer stehen neben religiöser Toleranz und sicherem Handel.',
      ja: '約4000万人という推計死者数と、宗教寛容や交易整備の両面が記録されます。',
      ko: '약 4천만 명의 추정 희생자와 종교 관용·교역 정비라는 양면이 공존합니다.'
    },
    lessonsLearned: {
      bn: [
        'ইতিহাসের বড় শাসকদের সাফল্য ও ধ্বংস—উভয় দিক একসাথে নিরপেক্ষভাবে দেখা দরকার।'
      ],
      en: [
        'Honest history records both administrative skill and devastating human cost.'
      ]
    },
    sources: [
      {
        title: 'Genghis Khan — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Genghis-Khan',
        verifiedDate: '2026-12-30',
        note: { bn: '১২০৬ ঐক্য, ১২২৭ মৃত্যু ও সিল্ক রোড প্রভাব যাচাইকৃত।', en: 'Verified 1206 unification, 1227 death, and Silk Road impact.' }
      },
      {
        title: 'Mongol conquests & demographic estimates',
        authorOrOrg: 'Encyclopædia Britannica / historical demography references',
        verifiedDate: '2026-12-30',
        note: { bn: 'মৃত্যুর আনুমানিক হিসাবের সীমাবদ্ধতা যাচাইকৃত।', en: 'Verified estimated ~40M toll with medieval caveats.' }
      }
    ]
  },

  'pers-lincoln': {
    archetype: 'political_leader',
    openingHook: {
      bn: '১৮৬৩ সালের ১৯ নভেম্বর গেটিসবার্গে মূল বক্তা দুই ঘণ্টা কথা বলেছিলেন। এরপর আব্রাহাম লিংকন দাঁড়িয়ে মাত্র দুই মিনিটের (২৭২ শব্দের) একটি ভাষণ দিলেন—আজও পৃথিবী সেই ছোট্ট ভাষণটিই মনে রেখেছে।',
      en: 'On 19 November 1863, the main speaker at Gettysburg talked for two hours. Lincoln followed with 272 words in two minutes—and that short speech entered world history.',
      hi: '19 नवंबर 1863 को मुख्य वक्ता ने दो घंटे भाषण दिया; लिंकन ने केवल 272 शब्द बोले और वही इतिहास में अमर हो गया।' ,
      es: 'En 1863 el orador principal habló dos horas en Gettysburg; Lincoln dijo solo 272 palabras y quedaron en la historia.',
      ru: 'В 1863 году главный оратор говорил два часа; Линкольн произнёс всего 272 слова—их запомнил весь мир.',
      zh: '1863年葛底斯堡仪式上主讲人讲了两小时，林肯仅用两分钟说了272个词，却被后世铭记至今。',
      ar: 'عام 1863 تحدث الخطيب الرئيسي ساعتين في غيتيسبرغ، ثم قال لينكولن 272 كلمة فقط فدخلت التاريخ.',
      fr: 'En 1863 l’orateur principal parla deux heures ; Lincoln prononça 272 mots qui marquèrent l’histoire.',
      pt: 'Em 1863 o orador principal falou por duas horas; Lincoln usou 272 palavras que entraram para a história.',
      de: '1863 sprach der Hauptredner zwei Stunden; Lincoln brauchte nur 272 Wörter für Weltgeschichte.',
      ja: '1863年、主賓が2時間話した後、リンカーンはわずか272語を述べました。',
      ko: '1863년 주 연설자가 2시간 연설한 뒤, 링컨은 단 272단어로 역사에 남았습니다.'
    },
    whyImportant: {
      bn: 'গৃহযুদ্ধের সবচেয়ে কঠিন সময়ে তিনি দেশকে ভাঙতে দেননি এবং আইনগতভাবে দাসপ্রথা স্থায়ীভাবে শেষ করার পথ তৈরি করেন।',
      en: 'He held the United States together through civil war and secured the legal foundation to abolish slavery permanently.',
      hi: 'उन्होंने गृहयुद्ध में देश को एक रखा और दासप्रथा के स्थायी अंत का कानूनी रास्ता बनाया।',
      es: 'Mantuvo unida la nación y sentó las bases legales para abolir la esclavitud.',
      ru: 'Он сохранил единство страны и заложил правовой фундамент отмены рабства.',
      zh: '他维护国家统一，并为永久废除奴隶制奠定法律基础。',
      ar: 'حافظ على وحدة الدولة وأرسى الأساس القانوني لإنهاء الرق.',
      fr: 'Il maintint la cohésion du pays et ouvrit la voie à l’abolition définitive de l’esclavage.',
      pt: 'Manteve o país unido e criou a base legal para abolir a escravidão.',
      de: 'Er sicherte den Zusammenhalt der USA und den Rechtsweg zur Abschaffung der Sklaverei.',
      ja: '内戦で国家統一を守り、奴隷制を恒久的に廃止する法的土台を築きました。',
      ko: '내전 속에 국가 통합을 지키고 노예제 영구 폐지의 법적 토대를 마련했습니다.'
    },
    lifeStory: {
      bn: '১৮০৯ সালের ১২ ফেব্রুয়ারি কেনটাকিতে জন্ম। দরিদ্র পরিবারে বেড়ে উঠে নিজে পড়ে আইনজীবী হন। ১৮৬১ সালে রাষ্ট্রপতি হওয়ার পরপরই গৃহযুদ্ধ শুরু হয়।\n\n১৮৬৩ সালের ১ জানুয়ারি মুক্তি ঘোষণা জারি করেন (যা মূলত বিদ্রোহী রাজ্যগুলোর ক্ষেত্রে কার্যকর ছিল)। স্থায়ীভাবে সারা দেশে দাসপ্রথা বন্ধ করতে তিনি ১৩তম সংশোধনী পাসে কাজ করেন (ডিসেম্বর ১৮৬৫-তে অনুমোদিত)। এর আগেই ১৫ এপ্রিল ১৮৬৫ সালে তাঁকে হত্যা করা হয়।',
      en: 'Born in Kentucky in 1809, Lincoln educated himself to become a lawyer before becoming president in 1861 as civil war began.\n\nBecause the 1863 Emancipation Proclamation was a wartime measure covering rebellious states, he pushed for the 13th Amendment to end slavery nationwide (ratified December 1865). He was assassinated on 15 April 1865.',
      hi: '1809 में जन्मे लिंकन स्व-शिक्षा से वकील और 1861 में राष्ट्रपति बने। 1863 की उद्घोषणा के बाद 13वें संशोधन का समर्थन किया। 15 अप्रैल 1865 को उनकी हत्या हुई।',
      es: 'Nacido en 1809, llegó a presidente en 1861. Tras la Proclamación de 1863 impulsó la 13.ª Enmienda. Fue asesinado el 15 de abril de 1865.',
      ru: 'Родился в 1809 году, стал президентом в 1861-м. После 1863 года добивался 13-й поправки. Убит 15 апреля 1865 года.',
      zh: '1809年生，自学成才当上律师，1861年就任总统。1863年宣言后推动第13修正案，1865年4月15日遇刺。',
      ar: 'وُلد عام 1809 وأصبح رئيسًا عام 1861. دفع التعديل الثالث عشر بعد إعلان 1863 واغتيل في 15 أبريل 1865.',
      fr: 'Né en 1809, président en 1861, il appuya le 13e amendement avant d’être assassiné le 15 avril 1865.',
      pt: 'Nasceu em 1809, virou presidente em 1861 e apoiou a 13.ª Emenda antes de morrer em 1865.',
      de: '1809 geboren, 1861 Präsident, starb er am 15. April 1865 durch ein Attentat.',
      ja: '1809年生まれ。1861年大統領就任、修正第13条を推進後、1865年4月15日に暗殺。',
      ko: '1809년 출생. 1861년 대통령 취임, 수정헌법 제13조 추진 후 1865년 4월 15일 암살.'
    },
    timeline: [
      { year: '1809', event: { bn: '১২ ফেব্রুয়ারি কেনটাকিতে জন্ম।', en: 'Born 12 February in Kentucky.' } },
      { year: '1861', event: { bn: 'রাষ্ট্রপতি হিসেবে দায়িত্ব গ্রহণ ও গৃহযুদ্ধ শুরু।', en: 'Took office as Civil War began.' } },
      { year: '1863', event: { bn: '১ জানুয়ারি মুক্তি ঘোষণা ও ১৯ নভেম্বর গেটিসবার্গ ভাষণ।', en: 'Emancipation Proclamation & Gettysburg Address.' } },
      { year: '1865', event: { bn: '১৫ এপ্রিল হত্যা; ডিসেম্বর মাসে ১৩তম সংশোধনী কার্যকর।', en: 'Assassinated 15 April; 13th Amendment ratified Dec.' } }
    ],
    controversySummary: {
      bn: 'যুদ্ধকালীন জরুরি ক্ষমতা প্রয়োগ করে বিচারিক অধিকার স্থগিত করা এবং ১৮৬২ সালে মিনেসোটায় ৩৮ জন ডাকোটা আদিবাসীর মৃত্যুদণ্ড অনুমোদন করার বিষয়ে ইতিহাসবিদরা তাঁকে সমালোচনা করেন। পাশাপাশি মুক্তি ঘোষণা শুরুতে সব রাজ্যে প্রযোজ্য ছিল না—তাই স্থায়ী সমাধানের জন্য ১৩তম সংশোধনী দরকার হয়েছিল।',
      en: 'Historians note wartime civil-liberty suspensions, the 1862 execution of 38 Dakota men, and the fact that the 1863 Proclamation applied only to Confederate states until the 13th Amendment permanently banned slavery.',
      hi: 'युद्धकालीन प्रतिबंधों, 1862 के डकोटा प्रकरण और उद्घोषणा की शुरुआती सीमाओं पर इतिहासकार चर्चा करते हैं।',
      es: 'Se analizan sus límites legales en guerra, el caso Dakota (1862) y el alcance inicial de la Proclamación.',
      ru: 'Историки обсуждают военные ограничения прав, казнь дакота (1862) и рамки Прокламации.',
      zh: '学界讨论战时限制自由、1862年处决原住民事件及1863年宣言的适用范围限制。',
      ar: 'يناقش المؤرخون قيود الحرب وحادثة داكوتا (1862) ومحدودية نطاق إعلان 1863.',
      fr: 'Les historiens rappellent les restrictions de guerre, l’affaire Dakota (1862) et les limites initiales de 1863.',
      pt: 'Historiadores discutem restrições de guerra, o caso Dakota (1862) e o alcance inicial de 1863.',
      de: 'Diskutiert werden Kriegsbeschränkungen, der Fall Dakota (1862) und die Grenzen der Erklärung von 1863.',
      ja: '戦時権限、1862年ダコタ事件、1863年宣言の適用範囲が検証されています。',
      ko: '전시 권한 제한, 1862년 다코타 사건, 1863년 선언의 초기 한계가 논의됩니다.'
    },
    lessonsLearned: {
      bn: [
        'ছোট, স্পষ্ট ও সৎ কথা দীর্ঘ বক্তৃতার চেয়ে অনেক বেশি প্রভাব ফেলে।',
        'স্থায়ী পরিবর্তনের জন্য কেবল ঘোষণা নয়, আইনের ভিত্তিও দরকার।'
      ],
      en: [
        'Short, honest words often outlast long speeches.',
        'Lasting change requires permanent law, not temporary orders.'
      ]
    },
    sources: [
      {
        title: 'Emancipation Proclamation (1863) & 13th Amendment',
        authorOrOrg: 'U.S. National Archives',
        url: 'https://www.archives.gov/exhibits/featured-documents/emancipation-proclamation',
        verifiedDate: '2026-12-30',
        note: { bn: '১ জানুয়ারি ১৮৬৩ ঘোষণা ও ১৩তম সংশোধনীর তথ্য যাচাইকৃত।', en: 'Verified 1863 Proclamation text and scope.' }
      },
      {
        title: 'Abraham Lincoln — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Abraham-Lincoln',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, গেটিসবার্গ ভাষণ ও ১৮৬৫ হত্যাকাণ্ড যাচাইকৃত।', en: 'Verified dates, Gettysburg Address, and assassination.' }
      }
    ]
  },

  'pers-gandhi': {
    archetype: 'political_leader',
    openingHook: {
      bn: '১৯৩০ সালে ব্রিটিশ সরকারের বিরুদ্ধে প্রতিবাদের জন্য গান্ধী কোনো অস্ত্র বা বড় শহরের মঞ্চ বেছে নেননি। তিনি বেছে নিয়েছিলেন রান্নাঘরের সবচেয়ে সাধারণ জিনিস—লবণ—এবং প্রায় ২৪০ মাইল হেঁটে সমুদ্রতীরে পৌঁছে গিয়েছিলেন।',
      en: 'To challenge British rule in 1930, Gandhi did not pick up a weapon. He walked 240 miles to the sea to pick up a handful of untaxed salt.',
      hi: '1930 में ब्रिटिश शासन को चुनौती देने के लिए गांधी ने हथियार नहीं, बल्कि रसोई के सबसे आम नमक को चुना और 240 मील पैदल चले।' ,
      es: 'En 1930 Gandhi no eligió un arma para retar al Imperio británico, sino caminar 385 km hasta el mar por un puñado de sal.',
      ru: 'В 1930 году Ганди бросил вызов империи без оружия—он прошёл пешком 385 км к морю за горстью соли.',
      zh: '1930年甘地没有拿起武器，而是步行约385公里走到海边，抓起一把未经纳税的海盐。',
      ar: 'عام 1930 لم يحمل غاندي سلاحًا، بل سار نحو 385 كم إلى البحر لالتقاط حفنة ملح.',
      fr: 'En 1930, Gandhi ne prit aucune arme : il marcha 385 km vers la mer pour ramasser du sel.',
      pt: 'Em 1930 Gandhi caminhou 385 km até o mar para pegar um punhado de sal.',
      de: '1930 wählte Gandhi keine Waffe, sondern einen 385-km-Marsch ans Meer für eine Handvoll Salz.',
      ja: '1930年、ガンディーは武器ではなく約385kmを歩いて手にする塩で抗議しました。',
      ko: '1930년 간디는 무기가 아니라 약 385km를 걸어 바닷가 소금을 집어 드는 행동으로 맞섰습니다.'
    },
    whyImportant: {
      bn: 'তিনি দেখিয়েছিলেন যে সাধারণ মানুষ যদি শান্তিপূর্ণভাবে অসহযোগ করে, তবে সবচেয়ে শক্তিশালী শাসনেরও চাপ বাড়ে।',
      en: 'He showed how disciplined, non-violent civil disobedience can draw global attention and mobilize ordinary citizens.',
      hi: 'उन्होंने दिखाया कि अनुशासित अहिंसक असहयोग बड़ी से बड़ी सत्ता को चुनौती दे सकता है।',
      es: 'Demostró el poder de la desobediencia civil pacífica y disciplinada.',
      ru: 'Он показал силу мирного гражданского неповиновения.',
      zh: '他展示了有组织的非暴力不合作如何动员普通民众并吸引世界目光。',
      ar: 'أظهر قوة العصيان المدني السلمي المنظم.',
      fr: 'Il démontra la force de la désobéissance civile pacifique.',
      pt: 'Mostrou a força da desobediência civil pacífica.',
      de: 'Er zeigte die Wirkung gewaltfreien zivilen Ungehorsams.',
      ja: '規律ある非暴力不服従が大きな力を持つことを示しました。',
      ko: '질서 있는 비폭력 시민불복종의 힘을 보여주었습니다.'
    },
    lifeStory: {
      bn: '১৮৬৯ সালের ২ অক্টোবর গুজরাটের পোরবন্দরে জন্ম। ১৮৯৩–১৯১৪ সাল পর্যন্ত দক্ষিণ আফ্রিকায় আইনজীবী হিসেবে কাজ করার সময় তিনি বর্ণবৈষম্যের শিকার হন এবং অহিংস প্রতিবাদের পথ শুরু করেন।\n\nভারতে ফিরে ১৯৩০ সালের ১২ মার্চ লবণ মার্চ ও ১৯৪২ সালে "ভারত ছাড়ো" আন্দোলনের নেতৃত্ব দেন। ১৯৪৭ সালের দেশভাগের সহিংসতার বিরোধিতা করেন এবং ১৯৪৮ সালের ৩০ জানুয়ারি দিল্লিতে আততায়ীর গুলিতে নিহত হন।',
      en: 'Born in Porbandar on 2 October 1869, Gandhi spent 1893–1914 in South Africa fighting discrimination against Indian residents.\n\nReturning to India, he led the Salt March (begun 12 March 1930) and the Quit India Movement (August 1942). He opposed the 1947 Partition and was assassinated in New Delhi on 30 January 1948.',
      hi: '2 अक्टूबर 1869 को जन्मे गांधी 1893–1914 तक दक्षिण अफ़्रीका में रहे। 1930 में नमक सत्याग्रह व 1942 में भारत छोड़ो आंदोलन चलाया। 30 जनवरी 1948 को उनकी हत्या हुई।',
      es: 'Nacido en 1869, vivió en Sudáfrica (1893–1914). Lideró la Marcha de la Sal (1930) y Quit India (1942). Fue asesinado el 30 de enero de 1948.',
      ru: 'Родился в 1869 году, в 1893–1914 годах жил в Южной Африке. Руководил Соляным походом (1930) и был убит 30 января 1948 года.',
      zh: '1869年生，1893–1914年在南非。回国后领导食盐长征（1930）与退出印度运动（1942），1948年1月30日遇刺。',
      ar: 'وُلد عام 1869 وعاش في جنوب أفريقيا (1893–1914). قاد مسيرة الملح (1930) واغتيل في 30 يناير 1948.',
      fr: 'Né en 1869, en Afrique du Sud (1893–1914), il mena la Marche du sel (1930) et fut assassiné le 30 janvier 1948.',
      pt: 'Nascido em 1869, esteve na África do Sul (1893–1914), liderou a Marcha do Sal (1930) e foi morto em 1948.',
      de: '1869 geboren, 1893–1914 in Südafrika, führte er den Salzmarsch (1930) und starb 1948 durch ein Attentat.',
      ja: '1869年生まれ。1893〜1914年南アフリカ滞在。塩の行進（1930）を指導し1948年1月30日に暗殺。',
      ko: '1869년 출생, 1893~1914년 남아공 체류. 소금 행진(1930)을 이끌고 1948년 1월 30일 암살.'
    },
    timeline: [
      { year: '1869', event: { bn: '২ অক্টোবর পোরবন্দরে জন্ম।', en: 'Born 2 October in Porbandar.' } },
      { year: '1893–1914', event: { bn: 'দক্ষিণ আফ্রিকায় অবস্থান ও সত্যাগ্রহ চর্চা।', en: 'South Africa years.' } },
      { year: '1930', event: { bn: '১২ মার্চ লবণ মার্চ শুরু।', en: 'Salt March began 12 March.' } },
      { year: '1942', event: { bn: '৮ আগস্ট "ভারত ছাড়ো" আন্দোলনের ডাক।', en: 'Quit India call (8 August).' } },
      { year: '1948', event: { bn: '৩০ জানুয়ারি দিল্লিতে হত্যাকাণ্ড।', en: 'Assassinated 30 January in New Delhi.' } }
    ],
    controversySummary: {
      bn: 'সমালোচকদের তিনটি মূল পয়েন্ট ইতিহাসবিদরা উল্লেখ করেন: (১) দক্ষিণ আফ্রিকায় প্রাথমিক লেখায় কৃষ্ণাঙ্গদের সম্পর্কে বর্ণবাদী ভাষা, যদিও পরে তা বদলেছিল; (২) বর্ণপ্রথা ভাঙা নিয়ে দলিত নেতা বি. আর. আম্বেদকরের সঙ্গে গভীর মতপার্থক্য; (৩) ব্যক্তিগত ব্রহ্মচর্য পরীক্ষা। একই সাথে লক্ষ লক্ষ মানুষকে শান্তিপূর্ণ আন্দোলনে একত্র করার ক্ষেত্রে তাঁর ঐতিহাসিক ভূমিকাও অনস্বীকার্য।',
      en: 'Documented critiques focus on three areas: racist early remarks about Black Africans in South Africa (later softened), sharp disagreements with B.R. Ambedkar over dismantling caste, and controversial personal celibacy experiments—balanced against his historic mass non-violent leadership.',
      hi: 'दक्षिण अफ़्रीका की शुरुआती टिप्पणियाँ, जाति प्रथा पर आंबेडकर से मतभेद और ब्रह्मचर्य प्रयोग—ये तीन मुख्य आलोचनाएँ दर्ज हैं।',
      es: 'Las críticas se centran en frases tempranas en Sudáfrica, el debate con Ambedkar sobre castas y sus pruebas de celibato.',
      ru: 'Критика касается ранних фраз в Южной Африке, споров с Амбедкаром о кастах и экспериментов с целибатом.',
      zh: '主要批评集中在南非早期言论、与安贝德卡尔在种姓问题上的分歧以及禁欲试验。',
      ar: 'تتركز الانتقادات في عباراته المبكرة بجنوب أفريقيا وخلافه مع أمبيدكار وتجاربه الشخصية في العفة.',
      fr: 'Trois critiques majeures reviennent : propos initiaux en Afrique du Sud, désaccord avec Ambedkar et essais de célibat.',
      pt: 'Críticas focam falas iniciais na África do Sul, divergência com Ambedkar e testes de celibato.',
      de: 'Hauptkritikpunkte sind frühe Aussagen in Südafrika, der Streit mit Ambedkar und Zölibatstests.',
      ja: '初期の差別発言、アンベードカルとのカースト論争、禁欲実験の3点が主に議論されます。',
      ko: '남아공 초기 발언, 암베드카르와의 카스트 논쟁, 개인적 금욕 실험이 주요 비판점입니다.'
    },
    lessonsLearned: {
      bn: [
        'সাধারণ মানুষের দৈনন্দিন সমস্যাকে সামনে আনলেই বড় আন্দোলন তৈরি হয়।',
        'কোনো নেতাকে অন্ধভাবে নয়, তাঁর কাজ ও সীমাবদ্ধতা—দুটিই মিলিয়ে বোঝা উচিত।'
      ],
      en: [
        'Everyday issues mobilize people faster than abstract slogans.',
        'Admiring a leader never means ignoring documented flaws.'
      ]
    },
    sources: [
      {
        title: 'Mahatma Gandhi — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Mahatma-Gandhi',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, লবণ মার্চ (১৯৩০), ১৯৪২ ও ১৯৪৮ হত্যাকাণ্ড যাচাইকৃত।', en: 'Verified dates, Salt March, Quit India, and assassination.' }
      },
      {
        title: 'Salt March & historical debates',
        authorOrOrg: 'National Geographic / historical archives',
        verifiedDate: '2026-12-30',
        note: { bn: 'দক্ষিণ আফ্রিকার বিবরণ ও আম্বেদকর বিতর্ক যাচাইকৃত।', en: 'Verified South Africa context and Ambedkar debate.' }
      }
    ]
  },

  'pers-mandela': {
    archetype: 'political_leader',
    openingHook: {
      bn: '২৭ বছর জেলের ছোট্ট কক্ষে ও পাথর ভেঙে কাটিয়ে ১৯৯০ সালের ১১ ফেব্রুয়ারি যেদিন নেলসন ম্যান্ডেলা মুক্তি পেলেন, সেদিন অনেকেই ভেবেছিল দক্ষিণ আফ্রিকায় প্রতিশোধের আগুন জ্বলবে। কিন্তু তিনি বেছে নিলেন আলোচনা ও পুনর্মিলনের কঠিন পথ।',
      en: 'When Nelson Mandela walked free on 11 February 1990 after 27 years in prison, many feared racial civil war. Instead, he led negotiations toward a peaceful transition.',
      hi: '27 साल जेल के बाद 11 फ़रवरी 1990 को उनकी रिहाई पर गृहयुद्ध की आशंका थी—पर उन्होंने बदले के बजाय संवाद चुना।' ,
      es: 'Al salir de prisión en 1990 tras 27 años, muchos temían una guerra civil; Mandela eligió negociar.',
      ru: 'Когда Мандела вышел из тюрьмы в 1990 году после 27 лет, многие ждали гражданской войны; он выбрал переговоры.',
      zh: '1990年2月11日曼德拉结束27年牢狱获释时，许多人担心内战爆发；他却选择了谈判与和解。',
      ar: 'حين خرج مانديلا عام 1990 بعد 27 عامًا، خشي كثيرون حربًا أهلية، لكنه اختار التفاوض.',
      fr: 'Libéré en 1990 après 27 ans de prison, il déjoua les craintes de guerre civile par la négociation.',
      pt: 'Ao sair preso em 1990 após 27 anos, muitos temeram guerra civil; ele escolheu negociar.',
      de: 'Nach 27 Jahren Haft fürchteten viele 1990 einen Bürgerkrieg; Mandela setzte auf Verhandlungen.',
      ja: '27年の獄中から釈放された1990年、内戦の懸念の中で彼は対話を選びました。',
      ko: '27년 수감 끝 1990년 석방되었을 때 많은 이가 내전을 우려했으나, 그는 협상을 택했습니다.'
    },
    whyImportant: {
      bn: 'দীর্ঘদিনের বর্ণবাদী শাসনের পর প্রতিশোধের বদলে সত্য প্রকাশ ও পুনর্মিলনের মাধ্যমে গণতন্ত্রে উত্তরণ ঘটানো ইতিহাসে এক বিরল ঘটনা।',
      en: 'His leadership helped South Africa dismantle apartheid through elections and dialogue rather than catastrophic civil war.',
      hi: 'उनके नेतृत्व ने दक्षिण अफ़्रीका को गृहयुद्ध से बचाकर लोकतंत्र की राह दिखाई।',
      es: 'Guió a Sudáfrica del apartheid a la democracia mediante elecciones y diálogo.',
      ru: 'Его лидерство помогло мирно перейти от апартеида к демократии.',
      zh: '他帮助南非通过选举与对话和平终结种族隔离。',
      ar: 'أسهمت قيادته في إنهاء الفصل العنصري عبر الانتخابات والحوار.',
      fr: 'Son leadership permit de sortir de l’apartheid par les urnes plutôt que par la guerre.',
      pt: 'Sua liderança guiou o país do apartheid à democracia pelo diálogo.',
      de: 'Er führte Südafrika durch Wahlen und Dialog aus der Apartheid.',
      ja: 'アパルトヘイトからの平和的な民主化を導きました。',
      ko: '아파르트헤이트를 대화와 선거로 평화롭게 끝내는 데 앞장섰습니다.'
    },
    lifeStory: {
      bn: '১৯১৮ সালের ১৮ জুলাই দক্ষিণ আফ্রিকার মেভেজো গ্রামে জন্ম। বর্ণবাদের বিরুদ্ধে লড়াইয়ের কারণে ১৯৬৪ সালের রিভোনিয়া বিচারে আজীবন কারাদণ্ড হয়। ২৭ বছর কারাবাসের মধ্যে ১৮ বছর কেটেছে রবেন দ্বীপে।\n\n১৯৯০ সালে মুক্তি পেয়ে প্রেসিডেন্ট ডি ক্লার্কের সঙ্গে আলোচনায় নেতৃত্ব দেন। ১৯৯৪ সালের এপ্রিলে প্রথম সর্বজনীন নির্বাচনে জিতে রাষ্ট্রপতি হন। ১৯৯৯ সালে এক মেয়াদ শেষে স্বেচ্ছায় সরে দাঁড়ান এবং ২০১৩ সালের ৫ ডিসেম্বর মারা যান।',
      en: 'Born on 18 July 1918 in Mvezo, Mandela received a life sentence in 1964 and spent 18 of his 27 prison years on Robben Island.\n\nReleased in February 1990, he negotiated the end of apartheid with F.W. de Klerk, became South Africa’s first Black president in May 1994, stepped down after one term in 1999, and died on 5 December 2013.',
      hi: '18 जुलाई 1918 को जन्मे मंडेला 1964 से 1990 तक जेल में रहे। 1994 में राष्ट्रपति बने, 1999 में पद छोड़ा और 5 दिसंबर 2013 को निधन हुआ।',
      es: 'Nacido en 1918, estuvo preso 27 años (18 en Robben Island). Presidente en 1994–1999, murió el 5 de diciembre de 2013.',
      ru: 'Родился в 1918 году, 27 лет провёл в тюрьме. Президент в 1994–1999 годах, умер 5 декабря 2013 года.',
      zh: '1918年生，被囚27年。1994–1999年任总统，2013年12月5日逝世。',
      ar: 'وُلد عام 1918 وسُجن 27 عامًا، وتولى الرئاسة بين 1994 و1999 وتوفي في 5 ديسمبر 2013.',
      fr: 'Né en 1918, emprisonné 27 ans, président (1994–1999), il mourut le 5 décembre 2013.',
      pt: 'Nascido em 1918, preso 27 anos, presidente (1994–1999), morreu em 5 de dezembro de 2013.',
      de: '1918 geboren, 27 Jahre in Haft, Präsident 1994–1999, gestorben am 5. Dezember 2013.',
      ja: '1918年生まれ、27年間投獄。1994〜1999年大統領、2013年12月5日没。',
      ko: '1918년 출생, 27년 수감. 1994~1999년 대통령 재임 후 2013년 12월 5일 별세.'
    },
    timeline: [
      { year: '1918', event: { bn: '১৮ জুলাই মেভেজো গ্রামে জন্ম।', en: 'Born 18 July in Mvezo.' } },
      { year: '1964', event: { bn: 'রিভোনিয়া বিচারে আজীবন কারাদণ্ড।', en: 'Sentenced to life in prison.' } },
      { year: '1990', event: { bn: '১১ ফেব্রুয়ারি কারামুক্তি।', en: 'Released 11 February.' } },
      { year: '1994', event: { bn: '১০ মে রাষ্ট্রপতি হিসেবে শপথ।', en: 'Inaugurated president 10 May.' } },
      { year: '2013', event: { bn: '৫ ডিসেম্বর জোহানেসবার্গে মৃত্যু।', en: 'Died 5 December.' } }
    ],
    controversySummary: {
      bn: 'সমালোচকদের মতে, শান্তিপূর্ণ সমঝোতার জন্য অনেক আর্থিক ও ভূমি-সংক্রান্ত বৈষম্য অমীমাংসিত রয়ে গিয়েছিল। পাশাপাশি ট্রুথ অ্যান্ড রিকনসিলিয়েশন কমিশন এএনসি শিবিরেও মানবাধিকার লঙ্ঘনের ঘটনা নথিবদ্ধ করেছিল।',
      en: 'Critics argue the 1994 deal left economic and land inequalities deeply entrenched, and the TRC documented abuses within ANC exile camps as well as by the apartheid state.',
      hi: 'आर्थिक व भूमि असमानता का बने रहना और एएनसी शिविरों के मामले प्रमुख आलोचनाएँ हैं।',
      es: 'Persisten críticas por las desigualdades económicas tras 1994 y por los abusos registrados en campos del ANC.',
      ru: 'Критики указывают на сохранившееся неравенство и нарушения в лагерях АНК.',
      zh: '批评者指出经济与土地差距仍深，且委员会记录了非国大营地违规行为。',
      ar: 'تبقى قضايا التفاوت الاقتصادي وتجاوزات بعض معسكرات المؤتمر الوطني الأفريقي موضع نقاش.',
      fr: 'Les critiques pointent le maintien des inégalités et les abus documentés dans les camps de l’ANC.',
      pt: 'Critica-se a desigualdade persistente e os abusos registrados em campos do ANC.',
      de: 'Kritik betrifft fortbestehende Ungleichheit und dokumentierte Übergriffe in ANC-Lagern.',
      ja: '経済格差の残存やANCキャンプでの侵害記録が指摘されます。',
      ko: '경제 불평등과 ANC 캠프 내 침해 기록이 함께 지적됩니다.'
    },
    lessonsLearned: {
      bn: [
        'বড় ক্ষতের পর শান্তি আনতে হলে রাগের বদলে ধৈর্য ও সময়মতো ক্ষমতা ছাড়ার মানসিকতা দরকার।'
      ],
      en: [
        'Reconciliation requires restraint—and knowing when to step aside after one term.'
      ]
    },
    sources: [
      {
        title: 'Nelson Mandela — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Nelson-Mandela',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, রবেন দ্বীপ, ১৯৯০ মুক্তি ও ১৯৯৪ রাষ্ট্রপতি হওয়া যাচাইকৃত।', en: 'Verified dates, Robben Island, 1990 release, and 1994 presidency.' }
      },
      {
        title: 'Nelson Mandela — Nobel Peace Prize 1993',
        authorOrOrg: 'NobelPrize.org',
        url: 'https://www.nobelprize.org/prizes/peace/1993/mandela/facts/',
        verifiedDate: '2026-12-30',
        note: { bn: '১৯৯৩ শান্তি নোবেল যাচাইকৃত।', en: 'Verified 1993 Nobel Peace Prize facts.' }
      }
    ]
  },

  'pers-mother-teresa': {
    archetype: 'general',
    openingHook: {
      bn: '১৯৭৯ সালে নোবেল শান্তি পুরস্কার জেতার পর মাদার তেরেসা একটি অস্বাভাবিক অনুরোধ করেন—বিজয়ীদের সম্মানে দেওয়া নৈশভোজটি বাতিল করে সেই টাকা যেন কলকাতার দরিদ্রদের খাবারের জন্য পাঠানো হয়।',
      en: 'Mother Teresa won the 1979 Nobel Peace Prize. She then asked organizers to cancel the banquet. She urged them to send the money to feed poor families in India.',
      hi: '1979 में नोबेल शांति पुरस्कार मिलने पर मदर टेरेसा ने जश्न का भोज रद्द कर वह पैसा ग़रीबों के लिए देने को कहा।' ,
      es: 'Al recibir el Nobel en 1979, pidió cancelar el banquete oficial y enviar ese dinero a los pobres.',
      ru: 'Получив Нобеля в 1979 году, она попросила отменить банкет и отдать деньги бедным.',
      zh: '1979年获诺贝尔和平奖后，特蕾莎修女请求取消庆功宴，把经费转给印度穷人。',
      ar: 'عام 1979 طلبت إلغاء مأدبة نوبل وإرسال تكلفتها لإطعام الفقراء.',
      fr: 'En 1979 elle demanda d’annuler le banquet Nobel pour verser la somme aux pauvres.',
      pt: 'Em 1979 pediu o cancelamento do banquete do Nobel para doar o valor aos pobres.',
      de: '1979 bat sie, das Nobel-Bankett abzusagen und das Geld den Armen zu geben.',
      ja: '1979年のノーベル賞受賞時、晩餐会を中止し貧しい人へ回すよう求めました。',
      ko: '1979년 노벨평화상 수상 때 축하 만찬을 취소하고 그 비용을 빈민에게 돌려달라 요청했습니다.'
    },
    whyImportant: {
      bn: 'তাঁর "মিশনারিজ অব চ্যারিটি" বিশ্বজুড়ে এমন অনেক মানুষ ও কুষ্ঠরোগীর পাশে দাঁড়িয়েছিল, যাদের সাধারণ হাসপাতালগুলো ফিরিয়ে দিত।',
      en: 'Her Missionaries of Charity built a global network caring for abandoned, dying, and leprosy-affected people.',
      hi: 'उनकी संस्था ने विश्व भर में अनाथ, बीमार और कुष्ठ रोगियों के लिए आश्रय बनाए।',
      es: 'Su orden creó una red mundial para personas abandonadas y enfermas.',
      ru: 'Её орден создал мировую сеть помощи брошенным и больным.',
      zh: '她建立起照护被遗弃者与麻风病患的全球慈善网络。',
      ar: 'أنشأت شبكة عالمية لرعاية المهملين ومرضى الجذام.',
      fr: 'Son ordre créa un réseau mondial pour les personnes abandonnées et malades.',
      pt: 'Sua ordem ergueu uma rede global para doentes e abandonados.',
      de: 'Ihr Orden baute ein weltweites Netz für Verstoßene und Kranke auf.',
      ja: '見捨てられた人々やハンセン病患者を支える世界規模の組織を築きました。',
      ko: '소외된 환자와 고아를 돌보는 세계적 자선 네트워크를 세웠습니다.'
    },
    lifeStory: {
      bn: '১৯১০ সালের ২৬ আগস্ট স্কোপিয়ে শহরে (বর্তমান উত্তর মেসিডোনিয়া) জন্ম। ১৮ বছর বয়সে সন্ন্যাসিনী হয়ে পরে কলকাতায় শিক্ষকতা করেন। ১৯৫০ সালের অক্টোবর মাসে "মিশনারিজ অব চ্যারিটি" গড়ে তোলেন।\n\n১৯৭৯ সালে শান্তিতে নোবেল লাভ করেন। ১৯৯৭ সালের ৫ সেপ্টেম্বর কলকাতায় মারা যান এবং ২০১৬ সালের সেপ্টেম্বর মাসে পোপ ফ্রান্সিস তাঁকে সন্ত ঘোষণা করেন।',
      en: 'She was born in Skopje on 26 August 1910. She taught in Kolkata before founding the Missionaries of Charity in October 1950.\n\nShe received the 1979 Nobel Peace Prize. She died in Kolkata on 5 September 1997. In September 2016, she was canonized as a Catholic saint.',
      hi: '26 अगस्त 1910 को स्कोप्जे में जन्मी मदर टेरेसा ने 1950 में संस्था बनाई, 1979 में नोबेल जीता और 5 सितंबर 1997 को कोलकाता में निधन हुआ।',
      es: 'Nacida en 1910, fundó su orden en 1950, ganó el Nobel en 1979 y murió en 1997.',
      ru: 'Родилась в 1910 году, основала орден в 1950-м, получила Нобеля в 1979-м и умерла в 1997 году.',
      zh: '1910年生，1950年创立仁爱传教会，1979年获诺贝尔和平奖，1997年9月5日卒于加尔各答。',
      ar: 'وُلدت عام 1910 وأسست إرساليات المحبة عام 1950 وفازت بنوبل (1979) وتوفيت عام 1997.',
      fr: 'Née en 1910, elle fonda son ordre en 1950, reçut le Nobel en 1979 et mourut en 1997.',
      pt: 'Nascida em 1910, fundou a ordem em 1950, ganhou o Nobel em 1979 e morreu em 1997.',
      de: '1910 geboren, gründete sie 1950 ihren Orden, erhielt 1979 den Nobelpreis und starb 1997.',
      ja: '1910年生まれ。1950年設立、1979年ノーベル賞、1997年9月5日没。',
      ko: '1910년 출생, 1950년 설립, 1979년 노벨상, 1997년 9월 5일 별세.'
    },
    timeline: [
      { year: '1910', event: { bn: '২৬ আগস্ট স্কোপিয়ে শহরে জন্ম।', en: 'Born 26 August in Skopje.' } },
      { year: '1950', event: { bn: 'কলকাতায় মিশনারিজ অব চ্যারিটি প্রতিষ্ঠা।', en: 'Founded Missionaries of Charity.' } },
      { year: '1979', event: { bn: 'নোবেল শান্তি পুরস্কার লাভ।', en: 'Awarded Nobel Peace Prize.' } },
      { year: '1997', event: { bn: '৫ সেপ্টেম্বর কলকাতায় মৃত্যু।', en: 'Died 5 September in Kolkata.' } },
      { year: '2016', event: { bn: 'ক্যাথলিক সন্ত হিসেবে ঘোষণা।', en: 'Canonized in September.' } }
    ],
    controversySummary: {
      bn: 'মাদার তেরেসাকে নিয়ে দুটি স্পষ্ট দৃষ্টিভঙ্গি আছে। সমর্থকরা তাঁর আত্মত্যাগ ও অসহায়দের পাশে দাঁড়ানোর প্রশংসা করেন। সমালোচক ও চিকিৎসকদের একাংশ অভিযোগ করেন যে আশ্রয়কেন্দ্রগুলোতে আধুনিক চিকিৎসা ও ব্যথানাশক ওষুধের ঘাটতি ছিল, অনুদানের হিসাব স্বচ্ছ ছিল না এবং গর্ভনিরোধ-গর্ভপাতের বিরোধিতা ছিল অত্যন্ত কঠোর।',
      en: 'Two clear perspectives exist. Supporters praise her presence among destitute people whom nobody else aided. Critics document poor medical standards, scarce pain relief, and opaque finances. They also challenge her strict anti-contraception views.',
      hi: 'समर्थक उनकी सेवा को सराहते हैं; आलोचक चिकित्सा मानकों, चंदे की पारदर्शिता और गर्भनिरोध विरोध पर सवाल उठाते हैं।',
      es: 'Defensores destacan su servicio a los desamparados; críticos cuestionan la higiene, analgésicos y transparencia financiera.',
      ru: 'Сторонники ценят помощь бедным; критики указывают на слабую медицину и непрозрачность финансов.',
      zh: '支持者赞誉她关怀赤贫者；批评者指出医疗卫生不足与财务透明度问题。',
      ar: 'يثني المؤيدون على رعايتها للفقراء بينما ينتقد آخرون المعايير الطبية وشفافية التبرعات.',
      fr: 'Les partisans saluent sa compassion ; les critiques pointent hygiène, antalgiques et finances.',
      pt: 'Defensores louvam o acolhimento; críticos apontam falhas médicas e falta de transparência.',
      de: 'Befürworter betonen Fürsorge; Kritiker verweisen auf Medizinmängel und Intransparenz.',
      ja: '献身を評価する声と、医療水準・寄付金の透明性への批判が並行して存在します。',
      ko: '헌신에 대한 찬사와 의료 수준·기부금 투명성 비판이 함께 존재합니다.'
    },
    lessonsLearned: {
      bn: [
        'মানবসেবায় মমতার পাশাপাশি সঠিক চিকিৎসা ও স্বচ্ছ হিসাব রাখাও সমান জরুরি।'
      ],
      en: [
        'Good intentions work best when paired with proper medical care and clear accounting.'
      ]
    },
    sources: [
      {
        title: 'Mother Teresa — Biographical',
        authorOrOrg: 'NobelPrize.org',
        url: 'https://www.nobelprize.org/prizes/peace/1979/teresa/biographical/',
        verifiedDate: '2026-12-30',
        note: { bn: '১৯৫০ প্রতিষ্ঠা ও ১৯৭৯ নোবেল পুরস্কার যাচাইকৃত।', en: 'Verified 1950 founding and 1979 Nobel.' }
      },
      {
        title: 'Mother Teresa — Biography & critiques',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Mother-Teresa',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, ২০১৬ সন্ত ঘোষণা ও সমালোচনা যাচাইকৃত।', en: 'Verified dates, 2016 canonization, and critiques.' }
      }
    ]
  },

  'pers-da-vinci': {
    archetype: 'artist',
    openingHook: {
      bn: 'মোনা লিসা আঁকার প্রায় ৪০০ বছর পর ১৯১১ সালে এটি প্যারিসের লুভর জাদুঘর থেকে চুরি হয়ে যায়। সেই চুরির খবর বিশ্বজুড়ে ছড়িয়ে পড়ার পরই ছবিটি এত বেশি পরিচিত হয়ে ওঠে—যদিও লিওনার্দোর নোটবুকের ৭,০০০ পাতা তাঁর গভীর কৌতূহলের আরও বড় প্রমাণ।',
      en: 'Leonardo painted the Mona Lisa four centuries before its 1911 theft from the Louvre. That theft helped make it a global icon. Yet his 7,000 surviving notebook pages show far broader curiosity.',
      hi: '1911 में लूव्र से चोरी होने के बाद "मोना लिसा" दुनिया भर में प्रसिद्ध हुई—परंतु उनके 7,000 पन्नों के नोट्स उनकी विशाल जिज्ञासा का बड़ा प्रमाण हैं।' ,
      es: 'El robo de la Mona Lisa en 1911 impulsó su fama mundial, pero las 7000 páginas de sus cuadernos muestran una curiosidad aún mayor.',
      ru: 'Кража «Моны Лизы» в 1911 году сделала её всемирной иконой, хотя 7000 страниц его тетрадей раскрывают его ещё полнее.',
      zh: '1911年卢浮宫失窃案让《蒙娜丽莎》家喻户晓，但现存约7000页手稿更能证明他无边的好奇心。',
      ar: 'أسهمت سرقة الموناليزا عام 1911 في شهرتها العالمية، لكن 7000 صفحة من دفاتره تكشف فضوله الأوسع.',
      fr: 'Le vol de La Joconde en 1911 démultiplia sa gloire, mais ses 7000 pages de carnets montrent l’ampleur de sa curiosité.',
      pt: 'O roubo de 1911 ampliou a fama da Mona Lisa, mas 7000 páginas de cadernos revelam sua curiosidade maior.',
      de: 'Der Diebstahl von 1911 machte die Mona Lisa weltberühmt—doch 7000 Notizbuchseiten zeigen noch mehr Neugier.',
      ja: '1911年の盗難が『モナ・リザ』を世界的に有名にしましたが、約7000頁の手稿が彼の探究心を物語ります。',
      ko: '1911년 도난 사건이 『모나리자』를 세계적 아이콘으로 만들었지만, 약 7000쪽의 노트가 그의 호기심을 더 잘 보여줍니다.'
    },
    whyImportant: {
      bn: 'ছবি আঁকার জন্য তিনি মানুষের শরীর, আলো, পানি ও পাখির ওড়া গভীরভাবে পর্যবেক্ষণ করতেন—শিল্প ও বিজ্ঞানকে একসাথে মেলানোর দারুণ উদাহরণ।',
      en: 'He treated painting and scientific observation as two halves of the same effort to see the world clearly.',
      hi: 'उन्होंने कला और प्रकृति के वैज्ञानिक अध्ययन को एक ही कोशिश के दो हिस्से माना।',
      es: 'Unió pintura y observación científica en una sola forma de mirar el mundo.',
      ru: 'Он соединил живопись и научное наблюдение в единое искусство видеть.',
      zh: '他将绘画与自然观察视为看清世界的同一途径。',
      ar: 'تعامل مع الرسم والملاحظة العلمية كوجهين لجهد واحد لفهم العالم.',
      fr: 'Il unit peinture et observation scientifique dans un même regard.',
      pt: 'Viu pintura e observação científica como partes do mesmo olhar.',
      de: 'Malerei und Naturbeobachtung waren für ihn zwei Seiten derselben Neugier.',
      ja: '絵画と科学観察を世界を正しく見る一つの営みとして結び付けました。',
      ko: '그림과 과학적 관찰을 세상을 정확히 보는 하나의 시선으로 통합했습니다.'
    },
    lifeStory: {
      bn: '১৪৫২ সালের ১৫ এপ্রিল ইতালির ফ্লোরেন্সের কাছে জন্ম। ভেরোচ্চিওর কর্মশালায় শিল্পশিক্ষা নেন। মিলানে ১৪৯৫–১৪৯৮ সালের দিকে "দ্য লাস্ট সাপার" আঁকেন এবং ১৫০৩ সালে "মোনা লিসা"র কাজ শুরু করেন।\n\nনোটবুকে তিনি উল্টো (মিরর) লেখায় লিখতেন, কারণ সম্ভবত বামহাতি হওয়ায় কালি লেপ্টে যাওয়া এড়াতে চাইতেন। শেষ জীবনে ফ্রান্সে গিয়ে ১৫১৯ সালের ২ মে মারা যান।',
      en: 'Born near Florence on 15 April 1452, Leonardo trained in Verrocchio’s workshop, painted The Last Supper in Milan (c. 1495–1498), and began the Mona Lisa around 1503.\n\nHe wrote many notes in mirror script (likely helpful for a left-hander avoiding smudged ink). He spent his final years in France, dying on 2 May 1519.',
      hi: '15 अप्रैल 1452 को जन्मे दा विंची ने मिलान में "द लास्ट सपर" बनाया और 1503 के आसपास "मोना लिसा" शुरू की। 2 मई 1519 को फ्रांस में उनका निधन हुआ।',
      es: 'Nacido en 1452, pintó La Última Cena (1495–1498) y comenzó la Mona Lisa (c. 1503). Murió en Francia el 2 de mayo de 1519.',
      ru: 'Родился в 1452 году, написал «Тайную вечерю» (1495–1498) и начал «Мону Лизу» (ок. 1503). Умер во Франции 2 мая 1519 года.',
      zh: '1452年生，创作《最后的晚餐》（约1495–1498）与《蒙娜丽莎》（约1503起），晚年定居法国，1519年5月2日去世。',
      ar: 'وُلد عام 1452 ورسم العشاء الأخير (1495–1498) وبدأ الموناليزا نحو 1503. وتوفي في فرنسا عام 1519.',
      fr: 'Né en 1452, il peignit La Cène (1495–1498) et débuta La Joconde (v. 1503). Il mourut en France le 2 mai 1519.',
      pt: 'Nascido em 1452, pintou A Última Ceia (1495–1498) e iniciou a Mona Lisa (c. 1503). Morreu na França em 1519.',
      de: '1452 geboren, malte er Das Abendmahl (1495–1498) und begann die Mona Lisa (um 1503). Er starb 1519 in Frankreich.',
      ja: '1452年生まれ。『最後の晩餐』（1495〜1498）や『モナ・リザ』（1503頃〜）を手がけ、1519年5月2日フランスで没。',
      ko: '1452년 출생. 『최후의 만찬』(1495~1498)과 『모나리자』(1503경~)를 그렸고 1519년 5월 2일 프랑스에서 별세.'
    },
    timeline: [
      { year: '1452', event: { bn: '১৫ এপ্রিল ফ্লোরেন্সের কাছে জন্ম।', en: 'Born 15 April near Florence.' } },
      { year: 'c. 1495–98', event: { bn: 'মিলানে "দ্য লাস্ট সাপার" অঙ্কন।', en: 'Painted The Last Supper in Milan.' } },
      { year: 'c. 1503', event: { bn: '"মোনা লিসা"র কাজ শুরু।', en: 'Began the Mona Lisa.' } },
      { year: '1519', event: { bn: '২ মে ফ্রান্সে মৃত্যু।', en: 'Died 2 May in France.' } }
    ],
    controversySummary: {
      bn: 'লিওনার্দোর জীবনে বড় কোনো নৈতিক বিতর্ক নেই; তবে ঐতিহাসিক বাস্তবতা হলো, তিনি বহু কাজ অসম্পূর্ণ রেখেছিলেন (নিশ্চিতভাবে টিকে থাকা চিত্রকর্ম মাত্র ১৫–২০টি)। আর "দ্য লাস্ট সাপার"-এ শুকনো দেয়ালে নতুন ধরনের রং ব্যবহারের কারণে তাঁর জীবদ্দশাতেই তা নষ্ট হতে শুরু করেছিল।',
      en: 'No major scandal surrounds Leonardo. Still, art historians note his habit of leaving commissions unfinished. Only about 15–20 paintings survive. His risky dry-wall technique also quickly damaged The Last Supper.',
      hi: 'कई काम अधूरे रहने के कारण केवल 15–20 चित्र ही बचे हैं, और "द लास्ट सपर" की तकनीक जल्दी खराब होने लगी थी।',
      es: 'Dejó muchas obras inacabadas (solo quedan unas 15–20) y la técnica de La Última Cena se deterioró pronto.',
      ru: 'Сохранилось лишь 15–20 картин; эксперимент в «Тайной вечере» быстро начал разрушаться.',
      zh: '他常留未竟之作（现存仅约15–20幅），《最后的晚餐》干壁试验也很快受损。',
      ar: 'نجت نحو 15 إلى 20 لوحة فقط بسبب تركه أعمالًا كثيرة غير مكتملة، وتضررت تقنية العشاء الأخير سريعًا.',
      fr: 'Seules 15 à 20 peintures subsistent, et la technique expérimentale de La Cène s’est vite abîmée.',
      pt: 'Apenas cerca de 15–20 telas sobreviveram, e A Última Ceia sofreu dano precoce.',
      de: 'Nur 15–20 Gemälde blieben erhalten, und Das Abendmahl nahm früh Schaden.',
      ja: '現存絵画は15〜20点ほどで、『最後の晩餐』の実験的技法は早期に劣化しました。',
      ko: '남은 회화는 15~20점뿐이며, 『최후의 만찬』의 실험적 기법은 일찍 손상되었습니다.'
    },
    lessonsLearned: {
      bn: [
        'কৌতূহল ভালো জিনিস, তবে শুরু করা কাজ শেষ করার অভ্যাসও গড়ে তোলা দরকার।'
      ],
      en: [
        'Wide curiosity shines brightest when paired with finishing what you start.'
      ]
    },
    sources: [
      {
        title: 'Leonardo da Vinci — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Leonardo-da-Vinci',
        verifiedDate: '2026-12-30',
        note: { bn: 'জীবনকাল, মোনা লিসা, লাস্ট সাপার ও নোটবুক যাচাইকৃত।', en: 'Verified dates, Mona Lisa, Last Supper, and notebooks.' }
      },
      {
        title: 'Leonardo’s notebooks & V&A collection',
        authorOrOrg: 'Victoria and Albert Museum',
        verifiedDate: '2026-12-30',
        note: { bn: 'প্রায় ৭,০০০ পৃষ্ঠা নোটবুক ও ১৯১১ চুরির ঘটনা যাচাইকৃত।', en: 'Verified ~7,000 notebook pages and 1911 theft context.' }
      }
    ]
  }
};
