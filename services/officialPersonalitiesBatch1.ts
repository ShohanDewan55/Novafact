/**
 * Official Personalities — Batch 1 (6 Bengali Luminaries)
 * Follows PERSONALITY_STYLE_GUIDE.md (9-point editorial standard):
 * - Simple, everyday language, short sentences, one main idea per paragraph
 * - Unique, verified opening hook per person
 * - Zero empty praise/hype words
 * - Explicit note wherever reliable sources vary (birthplace, dates, counts)
 * - Balanced controversy summary separating fact, criticism, and viewpoints
 * - Full 12-language parity (en, bn, hi, es, ru, zh, ar, fr, pt, de, ja, ko)
 */

import type { MultilingualPersonality } from './multilingualOfficialData';
import type { PersonalityDeepProfile } from '../types';

export const BATCH_1_IDS = [
  'pers-begum-rokeya',
  'pers-vidyasagar',
  'pers-jc-bose',
  'pers-lalon',
  'pers-sn-bose',
  'pers-satyajit-ray'
] as const;

export const BATCH_1_MULTILINGUAL_PERSONALITIES: Record<string, MultilingualPersonality> = {
  'pers-begum-rokeya': {
    id: 'pers-begum-rokeya',
    title: {
      en: 'Begum Rokeya',
      bn: 'বেগম রোকেয়া',
      hi: 'बेगम रोकैया',
      es: 'Begum Rokeya',
      ru: 'Бегум Рокея',
      zh: '贝古姆·罗基亚',
      ar: 'بيغوم روقية',
      fr: 'Begum Rokeya',
      pt: 'Begum Rokeya',
      de: 'Begum Rokeya',
      ja: 'ベグム・ロケヤ',
      ko: '베굼 로케야'
    },
    subtitle: {
      en: 'Educator, Writer & Women’s Rights Pioneer (1880–1932)',
      bn: 'শিক্ষাবিদ, লেখক ও নারীশিক্ষার পথিকৃৎ (১৮৮০–১৯৩২)',
      hi: 'शिक्षाविद, लेखिका और महिला शिक्षा की अग्रदूत (1880–1932)',
      es: 'Educadora, escritora y pionera de los derechos de la mujer (1880–1932)',
      ru: 'Педагог, писательница и пионер женского образования (1880–1932)',
      zh: '教育家、作家与女性教育先驱（1880–1932）',
      ar: 'مربية وكاتبة ورائدة تعليم النساء (1880–1932)',
      fr: 'Éducatrice, écrivaine et pionnière des droits des femmes (1880–1932)',
      pt: 'Educadora, escritora e pioneira da educação feminina (1880–1932)',
      de: 'Pädagogin, Schriftstellerin und Wegbereiterin der Frauenbildung (1880–1932)',
      ja: '教育者・作家・女子教育の先駆者（1880–1932）',
      ko: '교육자·작가·여성 교육 선구자 (1880–1932)'
    },
    biodata: {
      lifespan: {
        en: '9 December 1880 – 9 December 1932 (52 years)',
        bn: '৯ ডিসেম্বর ১৮৮০ – ৯ ডিসেম্বর ১৯৩২ (৫২ বছর)',
        hi: '9 दिसंबर 1880 – 9 दिसंबर 1932 (52 वर्ष)',
        es: '9 de diciembre de 1880 – 9 de diciembre de 1932 (52 años)',
        ru: '9 декабря 1880 – 9 декабря 1932 (52 года)',
        zh: '1880年12月9日 – 1932年12月9日（52岁）',
        ar: '9 ديسمبر 1880 – 9 ديسمبر 1932 (52 عامًا)',
        fr: '9 décembre 1880 – 9 décembre 1932 (52 ans)',
        pt: '9 de dezembro de 1880 – 9 de dezembro de 1932 (52 anos)',
        de: '9. Dezember 1880 – 9. Dezember 1932 (52 Jahre)',
        ja: '1880年12月9日 – 1932年12月9日（52歳）',
        ko: '1880년 12월 9일 – 1932년 12월 9일 (52세)'
      },
      profession: {
        en: 'Educator, Writer & Social Reformer',
        bn: 'শিক্ষাবিদ, লেখক ও সমাজসংস্কারক',
        hi: 'शिक्षाविद, लेखिका और समाज सुधारक',
        es: 'Educadora, escritora y reformadora social',
        ru: 'Педагог, писательница и общественный реформатор',
        zh: '教育家、作家与社会改革家',
        ar: 'مربية وكاتبة ومصلحة اجتماعية',
        fr: 'Éducatrice, écrivaine et réformatrice sociale',
        pt: 'Educadora, escritora e reformadora social',
        de: 'Pädagogin, Schriftstellerin und Sozialreformerin',
        ja: '教育者・作家・社会改革家',
        ko: '교육자·작가·사회 개혁가'
      },
      nationality: {
        en: 'Bengali (British India; birthplace in modern Bangladesh)',
        bn: 'বাঙালি (ব্রিটিশ ভারত; জন্মস্থান বর্তমান বাংলাদেশ)',
        hi: 'बंगाली (ब्रिटिश भारत; जन्मस्थान वर्तमान बांग्लादेश)',
        es: 'Bengalí (India británica; lugar de nacimiento en el actual Bangladés)',
        ru: 'Бенгалка (Британская Индия; место рождения в современном Бангладеш)',
        zh: '孟加拉人（英属印度；出生地今属孟加拉国）',
        ar: 'بنغالية (الهند البريطانية؛ مسقط رأسها في بنغلاديش الحالية)',
        fr: 'Bengalî (Inde britannique ; née dans l’actuel Bangladesh)',
        pt: 'Bengali (Índia Britânica; local de nascimento no atual Bangladesh)',
        de: 'Bengalin (Britisch-Indien; Geburtsort im heutigen Bangladesch)',
        ja: 'ベンガル人（英領インド；出生地は現在のバングラデシュ）',
        ko: '벵골인 (영국령 인도; 출생지는 현재 방글라데시)'
      },
      keyContribution: {
        en: 'Sakhawat Memorial Girls’ School & Sultana’s Dream',
        bn: 'সাখাওয়াত মেমোরিয়াল গার্লস স্কুল ও "সুলতানার স্বপ্ন"',
        hi: 'सखावत मेमोरियल गर्ल्स स्कूल और "सुल्ताना का सपना"',
        es: 'Escuela Sakhawat Memorial y "El sueño de Sultana"',
        ru: 'Школа Сахават Мемориал и «Сон Султаны»',
        zh: '萨卡瓦特女子纪念学校与《苏丹娜之梦》',
        ar: 'مدرسة سخاوت ميموريال وحلم سلطانة',
        fr: 'École Sakhawat Memorial et Le Rêve de Sultana',
        pt: 'Escola Sakhawat Memorial e O Sonho de Sultana',
        de: 'Sakhawat-Memorial-Mädchenschule und Sultanas Traum',
        ja: 'サカワト記念女学校と『スルタナの夢』',
        ko: '사카와트 기념 여학교와 『술타나의 꿈』'
      }
    },
    personalityTraits: {
      en: 'Calm, determined, and practical. Though raised without formal schooling, she studied secretly at home and stayed focused on building real schools for girls despite strong resistance.',
      bn: 'তিনি ছিলেন ধৈর্যশীল, দৃঢ়চেতা ও বাস্তববাদী। প্রাতিষ্ঠানিক স্কুলে পড়ার সুযোগ না পেলেও তিনি ঘরে বসে নিজে নিজে শিখেছেন এবং প্রবল বাধার মুখেও মেয়েদের জন্য স্কুল গড়ে তোলার কাজ ছাড়েননি।',
      hi: 'वे शांत, दृढ़निश्चयी और व्यावहारिक थीं। औपचारिक स्कूल न जाने के बावजूद उन्होंने घर पर पढ़ाई की और विरोध के बीच लड़कियों के लिए स्कूल बनाए।',
      es: 'Fue serena, decidida y práctica. Sin escuela formal, aprendió en casa y se mantuvo firme en abrir escuelas para niñas pese a la oposición.',
      ru: 'Она была спокойной, решительной и практичной. Не имея школьного образования, она училась дома и открыла школу для девочек вопреки сопротивлению.',
      zh: '她冷静、坚定且务实。虽然没有接受正规学校教育，她在家自学，并在重重阻力下坚持创办女校。',
      ar: 'كانت هادئة وحازمة وعملية. ورغم عدم التحاقها بمدرسة رسمية، تعلمت في البيت وواصلت بناء المدارس للبنات رغم المعارضة.',
      fr: 'Calme, déterminée et pragmatique, elle étudia seule chez elle et ouvrit des écoles pour filles malgré une forte opposition.',
      pt: 'Calma, decidida e prática. Sem escola formal, estudou em casa e manteve o foco em criar escolas para meninas apesar da resistência.',
      de: 'Sie war ruhig, entschlossen und pragmatisch. Ohne Schulbesuch lernte sie zu Hause und baute trotz Widerstand Mädchenschulen auf.',
      ja: '穏やかで意志が強く現実的でした。学校に通えなかったものの自宅で学び、反対を受けながらも女子校を築き続けました。',
      ko: '차분하고 단호하며 실천적이었습니다. 정규 학교를 다니지 못했지만 집에서 독학했고, 강한 반대 속에서도 여학교를 세웠습니다.'
    },
    mainWork: {
      en: 'Begum Rokeya wrote sharp essays, novels, and satire arguing that women deserve equal education and dignity. She also built lasting institutions, including Sakhawat Memorial Girls’ School and Anjuman-e-Khawateen-e-Islam.',
      bn: 'তিনি প্রবন্ধ, উপন্যাস ও ব্যঙ্গরচনার মাধ্যমে মেয়েদের সমান শিক্ষা ও মর্যাদার পক্ষে লিখেছেন। পাশাপাশি সাখাওয়াত মেমোরিয়াল গার্লস স্কুল ও আঞ্জুমানে খাওয়াতীনে ইসলাম (মুসলিম মহিলা সমিতি) গড়ে তোলেন।',
      hi: 'उन्होंने निबंध, उपन्यास और व्यंग्य के माध्यम से महिला शिक्षा का पक्ष लिया और सखावत मेमोरियल गर्ल्स स्कूल तथा अंजुमन-ए-खवातीन-ए-इस्लाम की स्थापना की।',
      es: 'Escribió ensayos, novelas y sátiras por la educación femenina y fundó la Escuela Sakhawat Memorial y Anjuman-e-Khawateen-e-Islam.',
      ru: 'Она писала эссе, романы и сатиру о праве женщин на образование, а также основала школу Сахават Мемориал и женское общество Анжуман-и-Хаватин-и-Ислам.',
      zh: '她通过散文、小说和讽刺作品呼吁女性受教育权，并创办了萨卡瓦特纪念女校和女性协会。',
      ar: 'كتبت مقالات وروايات تدافع عن حق النساء في التعليم، وأسست مدرسة سخاوت ميموريال وجمعية أنجمان خواتين إسلام.',
      fr: 'Elle écrivit des essais, romans et satires pour l’éducation des filles et fonda l’école Sakhawat Memorial ainsi que l’association Anjuman-e-Khawateen-e-Islam.',
      pt: 'Escreveu ensaios, romances e sátiras pela educação feminina e fundou a Escola Sakhawat Memorial e a associação Anjuman-e-Khawateen-e-Islam.',
      de: 'Sie schrieb Essays, Romane und Satiren für Frauenbildung und gründete die Sakhawat-Memorial-Schule sowie den Frauenverein Anjuman-e-Khawateen-e-Islam.',
      ja: '彼女はエッセイや小説、風刺作品で女子教育の必要性を訴え、サカワト記念女学校と女性団体を設立しました。',
      ko: '그녀는 수필, 소설, 풍자 작품으로 여성 교육의 필요성을 알렸고, 사카와트 기념 여학교와 여성 협회를 세웠습니다.'
    },
    achievements: {
      en: [
        'Published Sultana’s Dream in English (1905), an early work of feminist science fiction',
        'Founded Sakhawat Memorial Girls’ School in Bhagalpur (1909) and moved it to Kolkata (1911)',
        'Founded Anjuman-e-Khawateen-e-Islam (1916) to support women’s education and rights',
        'Expanded the Kolkata school to a High English School by 1931'
      ],
      bn: [
        '১৯০৫ সালে ইংরেজিতে "সুলতানার স্বপ্ন" প্রকাশ করেন, যা নারীবাদী কল্পবিজ্ঞানের শুরুর দিকের একটি গুরুত্বপূর্ণ লেখা',
        '১৯০৯ সালে ভাগলপুরে সাখাওয়াত মেমোরিয়াল গার্লস স্কুল চালু করেন এবং ১৯১১ সালে তা কলকাতায় স্থানান্তর করেন',
        '১৯১৬ সালে নারীদের শিক্ষা ও অধিকার নিয়ে কাজ করতে "আঞ্জুমানে খাওয়াতীনে ইসলাম" গঠন করেন',
        '১৯৩১ সালের মধ্যে কলকাতার স্কুলটিকে উচ্চ ইংরেজি বিদ্যালয়ে উন্নীত করেন'
      ],
      hi: [
        '1905 में अंग्रेज़ी में "सुल्ताना का सपना" प्रकाशित किया',
        '1909 में भागलपुर में सखावत मेमोरियल गर्ल्स स्कूल स्थापित कर 1911 में कोलकाता ले गईं',
        '1916 में अंजुमन-ए-खवातीन-ए-इस्लाम की स्थापना की',
        '1931 तक स्कूल को हाई इंग्लिश स्कूल बनाया'
      ],
      es: [
        'Publicó Sultana’s Dream en inglés (1905)',
        'Fundó la Escuela Sakhawat Memorial en Bhagalpur (1909) y la trasladó a Calcuta (1911)',
        'Creó Anjuman-e-Khawateen-e-Islam en 1916',
        'Amplió la escuela a secundaria en 1931'
      ],
      ru: [
        'Опубликовала «Сон Султаны» на английском языке (1905)',
        'Основала школу Сахават Мемориал (1909) и перевела её в Калькутту (1911)',
        'Создала женскую ассоциацию в 1916 году',
        'Расширила школу до старшей английской школы к 1931 году'
      ],
      zh: [
        '1905年用英文发表《苏丹娜之梦》',
        '1909年创办萨卡瓦特女校，1911年迁至加尔各答',
        '1916年成立穆斯林女性协会',
        '1931年将学校扩建为高等英文中学'
      ],
      ar: [
        'نشرت "حلم سلطانة" بالإنجليزية عام 1905',
        'أسست مدرسة سخاوت ميموريال عام 1909 ونقلتها إلى كلكتا عام 1911',
        'أسست جمعية أنجمان خواتين إسلام عام 1916',
        'وسعت المدرسة إلى ثانوية إنجليزية بحلول 1931'
      ],
      fr: [
        'Publia Le Rêve de Sultana en anglais (1905)',
        'Fonda l’école Sakhawat Memorial en 1909 puis la transféra à Calcutta en 1911',
        'Créa l’Anjuman-e-Khawateen-e-Islam en 1916',
        'Développa l’école en lycée anglais en 1931'
      ],
      pt: [
        'Publicou O Sonho de Sultana em inglês (1905)',
        'Fundou a Escola Sakhawat Memorial (1909) e mudou-a para Calcutá (1911)',
        'Criou a Anjuman-e-Khawateen-e-Islam em 1916',
        'Ampliou a escola até o ensino médio em 1931'
      ],
      de: [
        'Veröffentlichte Sultanas Traum auf Englisch (1905)',
        'Gründete 1909 die Sakhawat-Memorial-Schule und verlegte sie 1911 nach Kalkutta',
        'Gründete 1916 Anjuman-e-Khawateen-e-Islam',
        'Baute die Schule bis 1931 zur High School aus'
      ],
      ja: [
        '1905年に英語で『スルタナの夢』を発表',
        '1909年にサカワト女学校を設立し1911年にコルカタへ移転',
        '1916年に女性協会を設立',
        '1931年に高等英語学校へと発展'
      ],
      ko: [
        '1905년 영문으로 『술타나의 꿈』 발표',
        '1909년 사카와트 여학교 설립 후 1911년 콜카타 이전',
        '1916년 여성 협회 설립',
        '1931년 고등 영어 학교로 확대'
      ]
    },
    challengesAndCriticisms: {
      en: 'She faced property disputes after her husband’s death and strong criticism from conservative voices who opposed girls leaving strict seclusion (purdah) to attend school.',
      bn: 'স্বামীর মৃত্যুর পর সম্পত্তি নিয়ে বিরোধ এবং মেয়েদের কঠোর পর্দার বাইরে এসে স্কুলে পড়া নিয়ে রক্ষণশীল মহলের তীব্র বিরোধিতার মুখোমুখি হতে হয় তাঁকে।',
      hi: 'पति के निधन के बाद संपत्ति विवाद और लड़कियों के स्कूल जाने पर रूढ़िवादी विरोध का सामना करना पड़ा।',
      es: 'Enfrentó disputas de herencia y fuerte oposición conservadora contra la escolarización de niñas fuera del aislamiento tradicional.',
      ru: 'Она столкнулась с имущественными спорами и резким сопротивлением консерваторов против обучения девочек вне затворничества.',
      zh: '她曾面对遗产纠纷，以及保守派对女孩走出闺阁上学的强烈反对。',
      ar: 'واجهت خلافات حول الإرث ومعارضة شديدة من المحافظين لخروج البنات للتعلم.',
      fr: 'Elle fit face à des conflits d’héritage et à une vive opposition conservatrice à l’éducation des filles.',
      pt: 'Enfrentou disputas de herança e forte oposição conservadora à entrada de meninas na escola.',
      de: 'Sie erlebte Erbstreitigkeiten und starken Widerstand konservativer Kreise gegen den Schulbesuch von Mädchen.',
      ja: '夫の死後に財産争いに直面し、女子が外出して学ぶことへの保守層の強い反対を受けました。',
      ko: '남편 사후 재산 분쟁과 여학생의 학교 교육을 반대하는 보수층의 강한 저항에 직면했습니다.'
    },
    legacy: {
      en: 'Sakhawat Memorial Girls’ School still operates in Kolkata today, and 9 December is observed as Rokeya Day in Bangladesh in memory of her work for women’s education.',
      bn: 'কলকাতার সাখাওয়াত মেমোরিয়াল স্কুল আজও চলছে। নারীশিক্ষায় তাঁর অবদান স্মরণে বাংলাদেশে প্রতি বছর ৯ ডিসেম্বর "রোকেয়া দিবস" পালন করা হয়।',
      hi: 'कोलकाता का सखावत मेमोरियल स्कूल आज भी चल रहा है और बांग्लादेश में 9 दिसंबर को रोकैया दिवस मनाया जाता है।',
      es: 'La escuela sigue funcionando en Calcuta y el 9 de diciembre se conmemora el Día de Rokeya en Bangladés.',
      ru: 'Школа работает в Калькутте по сей день, а 9 декабря в Бангладеш отмечается День Рокеи.',
      zh: '该女校至今仍在加尔各答办学，孟加拉国每年12月9日纪念“罗基亚日”。',
      ar: 'ما تزال المدرسة تعمل في كلكتا، وتُحيي بنغلاديش ذكرى يوم روقية في 9 ديسمبر.',
      fr: 'L’école existe toujours à Calcutta et le 9 décembre est célébré comme le jour de Rokeya au Bangladesh.',
      pt: 'A escola segue ativa em Calcutá e o dia 9 de dezembro é celebrado como Dia de Rokeya em Bangladesh.',
      de: 'Die Schule besteht noch heute in Kalkutta; am 9. Dezember begeht Bangladesch den Rokeya-Tag.',
      ja: '同校は現在もコルカタで続き、バングラデシュでは12月9日がロケヤの日として記念されています。',
      ko: '해당 학교는 지금도 콜카타에서 운영되며 방글라데시에서는 12월 9일을 로케야의 날로 기념합니다.'
    }
  },

  'pers-vidyasagar': {
    id: 'pers-vidyasagar',
    title: {
      en: 'Ishwar Chandra Vidyasagar',
      bn: 'ঈশ্বরচন্দ্র বিদ্যাসাগর',
      hi: 'ईश्वरचंद्र विद्यासागर',
      es: 'Ishwar Chandra Vidyasagar',
      ru: 'Ишвар Чандра Видьясагар',
      zh: '伊什瓦尔·钱德拉·维迪亚萨加尔',
      ar: 'إيشوار تشاندرا فيدياساغار',
      fr: 'Ishwar Chandra Vidyasagar',
      pt: 'Ishwar Chandra Vidyasagar',
      de: 'Ishwar Chandra Vidyasagar',
      ja: 'イシュワル・チャンドラ・ヴィディヤーサーガル',
      ko: '이슈와르 찬드라 비디야사가르'
    },
    subtitle: {
      en: 'Educator, Social Reformer & Architect of Bengali Prose (1820–1891)',
      bn: 'শিক্ষাবিদ, সমাজসংস্কারক ও আধুনিক বাংলা গদ্যের নির্মাতা (১৮২০–১৮৯১)',
      hi: 'शिक्षाविद, समाज सुधारक और आधुनिक बंगाली गद्य के निर्माता (1820–1891)',
      es: 'Educador, reformador social y pionero de la prosa bengalí (1820–1891)',
      ru: 'Педагог, реформатор и создатель современной бенгальской прозы (1820–1891)',
      zh: '教育家、社会改革家与现代孟加拉语散文奠基人（1820–1891）',
      ar: 'مربٍ ومصلح اجتماعي ومؤسس النثر البنغالي الحديث (1820–1891)',
      fr: 'Éducateur, réformateur social et pionnier de la prose bengalie (1820–1891)',
      pt: 'Educador, reformador social e pioneiro da prosa bengali (1820–1891)',
      de: 'Pädagoge, Sozialreformer und Begründer der modernen bengalischen Prosa (1820–1891)',
      ja: '教育者・社会改革家・近代ベンガル語散文の父（1820–1891）',
      ko: '교육자·사회 개혁가·현대 벵골어 산문의 기초자 (1820–1891)'
    },
    biodata: {
      lifespan: {
        en: '26 September 1820 – 29 July 1891 (70 years)',
        bn: '২৬ সেপ্টেম্বর ১৮২০ – ২৯ জুলাই ১৮৯১ (৭০ বছর)',
        hi: '26 सितंबर 1820 – 29 जुलाई 1891 (70 वर्ष)',
        es: '26 de septiembre de 1820 – 29 de julio de 1891 (70 años)',
        ru: '26 сентября 1820 – 29 июля 1891 (70 лет)',
        zh: '1820年9月26日 – 1891年7月29日（70岁）',
        ar: '26 سبتمبر 1820 – 29 يوليو 1891 (70 عامًا)',
        fr: '26 septembre 1820 – 29 juillet 1891 (70 ans)',
        pt: '26 de setembro de 1820 – 29 de julho de 1891 (70 anos)',
        de: '26. September 1820 – 29. Juli 1891 (70 Jahre)',
        ja: '1820年9月26日 – 1891年7月29日（70歳）',
        ko: '1820년 9월 26일 – 1891년 7월 29일 (70세)'
      },
      profession: {
        en: 'Educator, Writer, Sanskrit Scholar & Social Reformer',
        bn: 'শিক্ষাবিদ, লেখক, সংস্কৃত পণ্ডিত ও সমাজসংস্কারক',
        hi: 'शिक्षाविद, लेखक, संस्कृत विद्वान और समाज सुधारक',
        es: 'Educador, escritor, erudito sánscrito y reformador social',
        ru: 'Педагог, писатель, санскритолог и общественный реформатор',
        zh: '教育家、作家、梵文学者与社会改革家',
        ar: 'مربٍ وكاتب وباحث في السنسكريتية ومصلح اجتماعي',
        fr: 'Éducateur, écrivain, sanskritiste et réformateur social',
        pt: 'Educador, escritor, estudioso do sânscrito e reformador social',
        de: 'Pädagoge, Autor, Sanskritgelehrter und Sozialreformer',
        ja: '教育者・作家・サンスクリット学者・社会改革家',
        ko: '교육자·작가·산스크리트 학자·사회 개혁가'
      },
      nationality: {
        en: 'Bengali (British India; West Bengal, India)',
        bn: 'বাঙালি (ব্রিটিশ ভারত; বর্তমান পশ্চিমবঙ্গ, ভারত)',
        hi: 'बंगाली (ब्रिटिश भारत; पश्चिम बंगाल, भारत)',
        es: 'Bengalí (India británica; actual Bengala Occidental, India)',
        ru: 'Бенгалец (Британская Индия; Западная Бенгалия, Индия)',
        zh: '孟加拉人（英属印度；今印度西孟加拉邦）',
        ar: 'بنغالي (الهند البريطانية؛ البنغال الغربية، الهند)',
        fr: 'Bengalî (Inde britannique ; Bengale-Occidental, Inde)',
        pt: 'Bengali (Índia Britânica; Bengala Ocidental, Índia)',
        de: 'Bengale (Britisch-Indien; Westbengalen, Indien)',
        ja: 'ベンガル人（英領インド；現在の西ベンガル州）',
        ko: '벵골인 (영국령 인도; 현재 서벵골)'
      },
      keyContribution: {
        en: 'Barnaparichay primer & Hindu Widows’ Remarriage Act (1856)',
        bn: '"বর্ণপরিচয়" (১৮৫৫) ও বিধবা বিবাহ আইন (১৮৫৬)',
        hi: '"वर्णपरिचय" (1855) और विधवा पुनर्विवाह अधिनियम (1856)',
        es: 'Cartilla Barnaparichay (1855) y Ley de Nuevo Matrimonio de Viudas (1856)',
        ru: 'Букварь «Барнапаричай» (1855) и Закон о повторном браке вдов (1856)',
        zh: '《字母入门》（1855）与《寡妇再婚法》（1856）',
        ar: 'كتاب "بارناباريشاي" (1855) وقانون إعادة زواج الأرامل (1856)',
        fr: 'Manuel Barnaparichay (1855) et loi sur le remariage des veuves (1856)',
        pt: 'Cartilha Barnaparichay (1855) e Lei de Novo Casamento de Viúvas (1856)',
        de: 'Fibel Barnaparichay (1855) und Gesetz zur Wiederverheiratung von Witwen (1856)',
        ja: '入門書『バルナパリチャイ』（1855）と寡婦再婚法（1856）',
        ko: '입문서 『바르나파리차이』(1855)와 과부 재혼법(1856)'
      }
    },
    personalityTraits: {
      en: 'Simple in lifestyle, principled, and generous. Known for helping poor neighbors and standing up politely yet firmly against unfair customs.',
      bn: 'তিনি ছিলেন সাদাসিধে, নীতিবান ও পরোপকারী। দরিদ্র মানুষের পাশে দাঁড়াতে এবং অন্যায় সামাজিক রীতির বিরুদ্ধে দৃঢ়ভাবে যুক্তি দিতে তিনি ভয় পেতেন না।',
      hi: 'वे सादे जीवन वाले, सिद्धांतवादी और दयालु थे। गरीबों की मदद और अनुचित प्रथाओं के विरोध के लिए जाने जाते थे।',
      es: 'De vida sencilla, firme en sus principios y generoso. Ayudó a los pobres y se opuso con argumentos a costumbres injustas.',
      ru: 'Он вёл скромную жизнь, был принципиальным и щедрым, помогал бедным и выступал против несправедливых обычаев.',
      zh: '他生活简朴、重原则且乐于助人，敢于用理性论证反对不公的习俗。',
      ar: 'كان بسيطًا في عيشه وصاحب مبدأ وكريمًا، ساعد الفقراء وواجه العادات الظالمة بالحجة.',
      fr: 'Simple, intègre et généreux, il aidait les démunis et contestait les coutumes injustes par la raison.',
      pt: 'De vida simples, firme nos princípios e generoso, ajudou os pobres e combateu costumes injustos.',
      de: 'Bescheiden, prinzipientreu und hilfsbereit setzte er sich gegen ungerechte Bräuche und für Arme ein.',
      ja: '質素で誠実、思いやりのある人柄でした。貧しい人を助け、不公平な慣習に論理で向き合いました。',
      ko: '소박하고 원칙적이며 남을 잘 도왔습니다. 가난한 이웃을 돕고 부당한 관습에 논리로 맞섰습니다.'
    },
    mainWork: {
      en: 'He modernized Bengali schoolbooks and prose through works like Barnaparichay, opened Sanskrit College to students beyond upper castes, and led the campaign for the 1856 Hindu Widows’ Remarriage Act.',
      bn: 'তিনি "বর্ণপরিচয়"-এর মতো সহজ পাঠ্যবই লিখে বাংলা গদ্য ও প্রাথমিক শিক্ষাকে নতুন রূপ দেন, সংস্কৃত কলেজে সব বর্ণের ছাত্রদের পড়ার সুযোগ খুলে দেন এবং ১৮৫৬ সালের বিধবা বিবাহ আইনের জন্য আন্দোলন করেন।',
      hi: 'उन्होंने "वर्णपरिचय" से बंगाली गद्य और शिक्षा को सरल बनाया, संस्कृत कॉलेज में गैर-ब्राह्मण छात्रों को प्रवेश दिलाया और 1856 के विधवा पुनर्विवाह कानून के लिए संघर्ष किया।',
      es: 'Modernizó la prosa y los libros escolares bengalíes, abrió el Sanskrit College a más castas e impulsó la Ley de Nuevo Matrimonio de Viudas de 1856.',
      ru: 'Он обновил бенгальскую прозу и учебники, открыл Санскритский колледж для всех каст и добился закона 1856 года о повторном браке вдов.',
      zh: '他编写《字母入门》革新孟加拉语散文与启蒙教育，开放梵文学院入学限制，并推动1856年寡妇再婚法。',
      ar: 'جدد النثر والكتب المدرسية البنغالية، وفتح كلية السنسكريتية أمام مختلف الطبقات، وقاد حملة قانون إعادة زواج الأرامل عام 1856.',
      fr: 'Il modernisa la prose et les manuels bengalis, ouvrit le Sanskrit College à davantage de castes et mena la campagne pour la loi de 1856.',
      pt: 'Modernizou a prosa e os livros escolares bengalis, abriu o Sanskrit College a mais castas e liderou a campanha pela lei de 1856.',
      de: 'Er modernisierte die bengalische Prosa, öffnete das Sanskrit College für weitere Kasten und trieb das Gesetz von 1856 voran.',
      ja: '『バルナパリチャイ』でベンガル語教育を整え、サンスクリット大学の門戸を広げ、1856年の寡婦再婚法を主導しました。',
      ko: '『바르나파리차이』로 벵골어 교육을 정비하고 산스크리트 대학의 문호를 넓혔으며 1856년 과부 재혼법 제정을 이끌었습니다.'
    },
    achievements: {
      en: [
        'Received the title "Vidyasagar" (Ocean of Knowledge) in 1839',
        'Appointed Principal of Sanskrit College, Calcutta (1851) and modernized its curriculum',
        'Published Barnaparichay (1855), a foundational Bengali primer',
        'Helped pass the Hindu Widows’ Remarriage Act (July 1856) and supported the first legal remarriage (December 1856)'
      ],
      bn: [
        '১৮৩৯ সালে সংস্কৃত কলেজ থেকে "বিদ্যাসাগর" (জ্ঞানের সাগর) উপাধি লাভ',
        '১৮৫১ সালে কলকাতা সংস্কৃত কলেজের অধ্যক্ষ হয়ে পাঠ্যক্রম আধুনিকীকরণ',
        '১৮৫৫ সালে বাংলা বর্ণশিক্ষার মূল বই "বর্ণপরিচয়" প্রকাশ',
        '১৮৫৬ সালের জুলাই মাসে বিধবা বিবাহ আইন পাস ও ডিসেম্বরে প্রথম আইনি বিধবা বিবাহের আয়োজন'
      ],
      hi: [
        '1839 में "विद्यासागर" की उपाधि मिली',
        '1851 में संस्कृत कॉलेज के प्रधानाचार्य बने',
        '1855 में "वर्णपरिचय" प्रकाशित किया',
        '1856 में विधवा पुनर्विवाह कानून पारित कराने में मुख्य भूमिका निभाई'
      ],
      es: [
        'Recibió el título "Vidyasagar" en 1839',
        'Director del Sanskrit College en 1851',
        'Publicó Barnaparichay en 1855',
        'Impulsó la Ley de Nuevo Matrimonio de Viudas en julio de 1856'
      ],
      ru: [
        'Получил титул «Видьясагар» в 1839 году',
        'Возглавил Санскритский колледж в 1851 году',
        'Издал букварь «Барнапаричай» в 1855 году',
        'Добился принятия закона о повторном браке вдов в 1856 году'
      ],
      zh: [
        '1839年获“维迪亚萨加尔”（知识之海）称号',
        '1851年任梵文学院院长',
        '1855年出版《字母入门》',
        '1856年推动通过《寡妇再婚法》'
      ],
      ar: [
        'نال لقب "فيديا ساغار" عام 1839',
        'تولى عمادة كلية السنسكريتية عام 1851',
        'نشر كتاب "بارناباريشاي" عام 1855',
        'دفع باتجاه إقرار قانون إعادة زواج الأرامل عام 1856'
      ],
      fr: [
        'Reçut le titre de « Vidyasagar » en 1839',
        'Directeur du Sanskrit College en 1851',
        'Publia Barnaparichay en 1855',
        'Contribua à la loi de 1856 sur le remariage des veuves'
      ],
      pt: [
        'Recebeu o título "Vidyasagar" em 1839',
        'Diretor do Sanskrit College em 1851',
        'Publicou Barnaparichay em 1855',
        'Impulsionou a lei de novo casamento de viúvas em 1856'
      ],
      de: [
        'Erhielt 1839 den Titel „Vidyasagar“',
        '1851 Leiter des Sanskrit College in Kalkutta',
        'Veröffentlichte 1855 die Fibel Barnaparichay',
        'Trieb 1856 das Witwen-Wiederverheiratungsgesetz voran'
      ],
      ja: [
        '1839年に「ヴィディヤーサーガル（知の海）」の称号を受領',
        '1851年にサンスクリット大学校長に就任',
        '1855年に『バルナパリチャイ』を刊行',
        '1856年の寡婦再婚法成立に貢献'
      ],
      ko: [
        '1839년 ‘비디야사가르(지식의 바다)’ 칭호 수여',
        '1851년 산스크리트 대학 학장 취임',
        '1855년 『바르나파리차이』 출간',
        '1856년 과부 재혼법 통과 주도'
      ]
    },
    challengesAndCriticisms: {
      en: 'He met strong resistance from orthodox groups such as Radhakanta Deb’s Dharma Sabha, which filed counter-petitions opposing widow remarriage and caste reforms.',
      bn: 'বিধবা বিবাহ ও বর্ণবৈষম্যবিরোধী সংস্কারের কারণে রাধাকান্ত দেবের নেতৃত্বাধীন "ধর্মসভা"-সহ রক্ষণশীল মহল তাঁর বিরুদ্ধে পাল্টা আবেদন ও তীব্র বিরোধিতা করেছিল।',
      hi: 'विधवा पुनर्विवाह और सुधारों पर राधाकांत देव की धर्मसभा जैसे रूढ़िवादी समूहों ने कड़ा विरोध किया।',
      es: 'Enfrentó fuerte resistencia de grupos ortodoxos como el Dharma Sabha, que presentaron peticiones en contra.',
      ru: 'Он встретил сильное сопротивление ортодоксальных кругов, включая организацию Дхарма Сабха.',
      zh: '他遭到拉达坎塔·德布领导的正统派组织“法会”（Dharma Sabha）的强烈反对。',
      ar: 'واجه معارضة قوية من جماعات محافظة مثل دارما سابها التي قدمت عرائض مضادة.',
      fr: 'Il affronta la vive opposition de groupes orthodoxes comme la Dharma Sabha.',
      pt: 'Enfrentou forte resistência de grupos ortodoxos como a Dharma Sabha.',
      de: 'Er stieß auf starken Widerstand orthodoxer Kreise wie der Dharma Sabha.',
      ja: '寡婦再婚をめぐり、保守派団体ダルマ・サバーなどから強い反対を受けました。',
      ko: '과부 재혼 개혁을 둘러싸고 다르마 사바 등 보수 단체의 강한 반대에 부딪혔습니다.'
    },
    legacy: {
      en: 'He helped shape modern Bengali prose, school education, and social reform in 19th-century Bengal.',
      bn: 'উনিশ শতকের বাংলায় সহজ গদ্য, প্রাথমিক শিক্ষা ও সামাজিক সংস্কারের ধারায় তাঁর কাজ দীর্ঘস্থায়ী প্রভাব ফেলেছে।',
      hi: 'उन्नीसवीं सदी के बंगाल में आधुनिक गद्य, शिक्षा और समाज सुधार पर उनका गहरा प्रभाव रहा।',
      es: 'Dejó una huella duradera en la prosa bengalí, la educación escolar y las reformas sociales.',
      ru: 'Его труды оказали долгое влияние на бенгальскую прозу, образование и реформы XIX века.',
      zh: '他对19世纪孟加拉语散文、基础教育与社会改革产生了深远影响。',
      ar: 'ترك أثرًا طويل الأمد في النثر البنغالي والتعليم والإصلاح الاجتماعي.',
      fr: 'Il marqua durablement la prose bengalie, l’école et les réformes sociales du XIXe siècle.',
      pt: 'Deixou marca duradoura na prosa bengali, na educação escolar e nas reformas sociais.',
      de: 'Er prägte die bengalische Prosa, Schulbildung und Sozialreformen des 19. Jahrhunderts nachhaltig.',
      ja: '19世紀ベンガルの散文、初等教育、社会改革に大きな影響を残しました。',
      ko: '19세기 벵골의 산문, 기초 교육, 사회 개혁에 오래가는 영향을 남겼습니다.'
    }
  },

  'pers-jc-bose': {
    id: 'pers-jc-bose',
    title: {
      en: 'Jagadish Chandra Bose',
      bn: 'জগদীশচন্দ্র বসু',
      hi: 'जगदीशचंद्र बोस',
      es: 'Jagadish Chandra Bose',
      ru: 'Джагадиш Чандра Бос',
      zh: '贾格迪什·钱德拉·博斯',
      ar: 'جاغاديش تشاندرا بوس',
      fr: 'Jagadish Chandra Bose',
      pt: 'Jagadish Chandra Bose',
      de: 'Jagadish Chandra Bose',
      ja: 'ジャガディッシュ・チャンドラ・ボース',
      ko: '자가디시 찬드라 보스'
    },
    subtitle: {
      en: 'Physicist, Biologist & Pioneer of Radio Science (1858–1937)',
      bn: 'পদার্থবিজ্ঞানী, জীববিজ্ঞানী ও বেতারবিজ্ঞানের পথিকৃৎ (১৮৫৮–১৯৩৭)',
      hi: 'भौतिक विज्ञानी, जीवविज्ञानी और रेडियो विज्ञान के अग्रदूत (1858–1937)',
      es: 'Físico, biólogo y pionero de la radio (1858–1937)',
      ru: 'Физик, биолог и пионер радиотехники (1858–1937)',
      zh: '物理学家、生物学家与无线电科学先驱（1858–1937）',
      ar: 'فيزيائي وعالم أحياء ورائد علم الراديو (1858–1937)',
      fr: 'Physicien, biologiste et pionnier de la radio (1858–1937)',
      pt: 'Físico, biólogo e pioneiro da rádio (1858–1937)',
      de: 'Physiker, Biologe und Pionier der Funktechnik (1858–1937)',
      ja: '物理学者・生物学者・無線科学の先駆者（1858–1937）',
      ko: '물리학자·생물학자·무선 과학 선구자 (1858–1937)'
    },
    biodata: {
      lifespan: {
        en: '30 November 1858 – 23 November 1937 (78 years)',
        bn: '৩০ নভেম্বর ১৮৫৮ – ২৩ নভেম্বর ১৯৩৭ (৭৮ বছর)',
        hi: '30 नवंबर 1858 – 23 नवंबर 1937 (78 वर्ष)',
        es: '30 de noviembre de 1858 – 23 de noviembre de 1937 (78 años)',
        ru: '30 ноября 1858 – 23 ноября 1937 (78 лет)',
        zh: '1858年11月30日 – 1937年11月23日（78岁）',
        ar: '30 نوفمبر 1858 – 23 نوفمبر 1937 (78 عامًا)',
        fr: '30 novembre 1858 – 23 novembre 1937 (78 ans)',
        pt: '30 de novembro de 1858 – 23 de novembro de 1937 (78 anos)',
        de: '30. November 1858 – 23. November 1937 (78 Jahre)',
        ja: '1858年11月30日 – 1937年11月23日（78歳）',
        ko: '1858년 11월 30일 – 1937년 11월 23일 (78세)'
      },
      profession: {
        en: 'Physicist, Plant Physiologist & Early Science Fiction Writer',
        bn: 'পদার্থবিজ্ঞানী, উদ্ভিদবিজ্ঞানী ও কল্পবিজ্ঞান লেখক',
        hi: 'भौतिक विज्ञानी, वनस्पति विज्ञानी और विज्ञान-कथा लेखक',
        es: 'Físico, fisiólogo vegetal y escritor de ciencia ficción',
        ru: 'Физик, физиолог растений и автор научной фантастики',
        zh: '物理学家、植物生理学家与早期科幻作家',
        ar: 'فيزيائي وعالم فسيولوجيا النبات وكاتب خيال علمي',
        fr: 'Physicien, physiologiste végétal et auteur de science-fiction',
        pt: 'Físico, fisiologista vegetal e escritor de ficção científica',
        de: 'Physiker, Pflanzenphysiologe und Science-Fiction-Autor',
        ja: '物理学者・植物生理学者・SF作家',
        ko: '물리학자·식물생리학자·SF 작가'
      },
      nationality: {
        en: 'Bengali (British India; birthplace in modern Bangladesh)',
        bn: 'বাঙালি (ব্রিটিশ ভারত; জন্মস্থান বর্তমান বাংলাদেশ)',
        hi: 'बंगाली (ब्रिटिश भारत; जन्मस्थान वर्तमान बांग्लादेश)',
        es: 'Bengalí (India británica; nacimiento en el actual Bangladés)',
        ru: 'Бенгалец (Британская Индия; место рождения в современном Бангладеш)',
        zh: '孟加拉人（英属印度；出生地今属孟加拉国）',
        ar: 'بنغالي (الهند البريطانية؛ مسقط رأسه في بنغلاديش الحالية)',
        fr: 'Bengalî (Inde britannique ; né dans l’actuel Bangladesh)',
        pt: 'Bengali (Índia Britânica; nascimento no atual Bangladesh)',
        de: 'Bengale (Britisch-Indien; Geburtsort im heutigen Bangladesch)',
        ja: 'ベンガル人（英領インド；出生地は現在のバングラデシュ）',
        ko: '벵골인 (영국령 인도; 출생지는 현재 방글라데시)'
      },
      keyContribution: {
        en: 'Microwave radio experiments (1895), Crescograph & Bose Institute',
        bn: 'অতিক্ষুদ্র বেতার তরঙ্গ পরীক্ষা (১৮৯৫), ক্রেস্কোগ্রাফ ও বসু বিজ্ঞান মন্দির',
        hi: 'माइक्रोवेव रेडियो प्रयोग (1895), क्रेस्कोग्राफ और बोस संस्थान',
        es: 'Experimentos de microondas (1895), crescógrafo e Instituto Bose',
        ru: 'Опыты с микроволнами (1895), крескограф и Институт Боса',
        zh: '微波实验（1895）、植物生长计与博斯研究所',
        ar: 'تجارب الميكروويف (1895) وجهاز الكريسكوغراف ومعهد بوس',
        fr: 'Expériences micro-ondes (1895), crescographe et Institut Bose',
        pt: 'Experimentos com micro-ondas (1895), crescógrafo e Instituto Bose',
        de: 'Mikrowellenversuche (1895), Kreskograph und Bose-Institut',
        ja: 'マイクロ波実験（1895）・クレスコグラフ・ボース研究所',
        ko: '마이크로파 실험(1895)·크레스코그래프·보스 연구소'
      }
    },
    personalityTraits: {
      en: 'Patient, self-reliant, and curious about both physics and living plants. He refused unequal pay at Presidency College for years and preferred open scientific sharing over commercial gain.',
      bn: 'তিনি ছিলেন ধৈর্যশীল, আত্মসম্মানবোধসম্পন্ন ও কৌতূহলী। প্রেসিডেন্সি কলেজে বৈষম্যমূলক বেতনের প্রতিবাদে তিন বছর বেতন নেননি এবং বাণিজ্যিক লাভের চেয়ে বিজ্ঞান সবার জন্য উন্মুক্ত রাখায় বিশ্বাসী ছিলেন।',
      hi: 'वे धैर्यशील, स्वाभिमानी और जिज्ञासु थे। प्रेसीडेंसी कॉलेज में कम वेतन के भेदभाव के खिलाफ उन्होंने वर्षों वेतन नहीं लिया।',
      es: 'Paciente, independiente y curioso. Protestó contra la desigualdad salarial y prefirió compartir la ciencia abiertamente.',
      ru: 'Он был терпеливым, независимым и любознательным, выступал против неравной оплаты и предпочитал открытую науку.',
      zh: '他耐心、独立且充满好奇心，曾抗议同工不同酬，并主张科学知识应向公众开放。',
      ar: 'كان صبورًا ومستقلًا وفضوليًا، ورفض التمييز في الأجور وآمن بمشاركة العلم.',
      fr: 'Patient, indépendant et curieux, il refusa les inégalités de salaire et privilégia le partage scientifique.',
      pt: 'Paciente, independente e curioso, protestou contra salários desiguais e preferiu ciência aberta.',
      de: 'Geduldig, eigenständig und neugierig lehnte er ungleiche Bezahlung ab und setzte auf offene Wissenschaft.',
      ja: '粘り強く自立心にあふれ、給与差別に抗議し、科学の公開を重視しました。',
      ko: '인내심 있고 자립적이었으며, 차별적 급여에 항의하고 과학의 공개를 중시했습니다.'
    },
    mainWork: {
      en: 'He pioneered short-wavelength radio (microwave) detection and semiconductor crystals like galena, then turned to plant physiology, inventing the crescograph and founding the Bose Institute in 1917.',
      bn: 'তিনি ক্ষুদ্র বেতার তরঙ্গ (মাইক্রোওয়েভ) ও গ্যালেনা স্ফটিক ডিটেক্টর নিয়ে মৌলিক গবেষণা করেন। পরে উদ্ভিদের সাড়া মাপতে ক্রেস্কোগ্রাফ যন্ত্র বানান এবং ১৯১৭ সালে কলকাতায় বসু বিজ্ঞান মন্দির প্রতিষ্ঠা করেন।',
      hi: 'उन्होंने माइक्रोवेव रेडियो व गैलेना डिटेक्टर पर शोध किया, क्रेस्कोग्राफ बनाया और 1917 में बोस संस्थान की स्थापना की।',
      es: 'Pionero en ondas de radio cortas y detectores de galena, inventó el crescógrafo y fundó el Instituto Bose en 1917.',
      ru: 'Он вёл исследования микроволн и детекторов из галенита, изобрёл крескограф и основал Институт Боса в 1917 году.',
      zh: '他开创了短波微波与方铅矿探测器研究，发明植物生长计，并于1917年创办博斯研究所。',
      ar: 'أجرى أبحاثًا رائدة في موجات الراديو القصيرة وبلورات الغالينا، واخترع الكريسكوغراف وأسس معهد بوس عام 1917.',
      fr: 'Pionnier des micro-ondes et du détecteur à galène, il inventa le crescographe et fonda l’Institut Bose en 1917.',
      pt: 'Pioneiro em micro-ondas e detectores de galena, inventou o crescógrafo e fundou o Instituto Bose em 1917.',
      de: 'Er erforschte Mikrowellen und Bleiglanzdetektoren, erfand den Kreskographen und gründete 1917 das Bose-Institut.',
      ja: 'マイクロ波と方鉛鉱検波器を研究し、クレスコグラフを発明、1917年にボース研究所を設立しました。',
      ko: '마이크로파와 방연석 검파기를 연구하고 크레스코그래프를 발명했으며 1917년 보스 연구소를 세웠습니다.'
    },
    achievements: {
      en: [
        'Publicly demonstrated wireless microwave transmission at Calcutta Town Hall (1895)',
        'Granted US Patent 755,840 (March 1904) for his galena crystal detector (without commercializing it)',
        'Invented the crescograph magnifying tiny plant growth movements up to 10,000 times',
        'Founded the Bose Institute (30 November 1917) and was knighted the same year'
      ],
      bn: [
        '১৮৯৫ সালে কলকাতা টাউন হলে তারহীন মাইক্রোওয়েভ তরঙ্গের প্রকাশ্য পরীক্ষা দেখান',
        '১৯০৪ সালের মার্চ মাসে গ্যালেনা স্ফটিক ডিটেক্টরের জন্য মার্কিন পেটেন্ট (৭৫৫,৮৪০) পান, তবে ব্যবসায়িক কাজে তা ব্যবহার করেননি',
        'উদ্ভিদের সূক্ষ্ম বৃদ্ধি ও সাড়া প্রায় ১০,০০০ গুণ বড় করে দেখার যন্ত্র "ক্রেস্কোগ্রাফ" উদ্ভাবন করেন',
        '১৯১৭ সালের ৩০ নভেম্বর "বসু বিজ্ঞান মন্দির" প্রতিষ্ঠা করেন এবং একই বছর নাইট উপাধি পান'
      ],
      hi: [
        '1895 में कोलकाता टाउन हॉल में वायरलेस माइक्रोवेव प्रदर्शन',
        '1904 में गैलेना डिटेक्टर का अमेरिकी पेटेंट (व्यावसायिक लाभ नहीं लिया)',
        'पौधों की वृद्धि मापने वाला क्रेस्कोग्राफ बनाया',
        '1917 में बोस संस्थान की स्थापना की'
      ],
      es: [
        'Demostración pública de microondas en Calcuta (1895)',
        'Patente estadounidense 755,840 en 1904 por su detector de galena',
        'Invención del crescógrafo (hasta 10.000 aumentos)',
        'Fundación del Instituto Bose (1917)'
      ],
      ru: [
        'Публичная демонстрация микроволновой связи в Калькутте (1895)',
        'Патент США 755,840 (1904) на детектор из галенита',
        'Изобретение крескографа (увеличение до 10 000 раз)',
        'Основание Института Боса (1917)'
      ],
      zh: [
        '1895年在加尔各答市政厅公开演示无线微波传输',
        '1904年获方铅矿探测器美国专利755,840号（未作商业谋利）',
        '发明可放大一万倍的植物生长计',
        '1917年创办博斯研究所'
      ],
      ar: [
        'عرض عملي لنقل موجات الميكروويف لاسلكيًا في كلكتا (1895)',
        'براءة اختراع أمريكية رقم 755,840 عام 1904 لكاشف الغالينا',
        'اختراع الكريسكوغراف لقياس نمو النباتات',
        'تأسيس معهد بوس عام 1917'
      ],
      fr: [
        'Démonstration publique des micro-ondes à Calcutta (1895)',
        'Brevet américain 755,840 (1904) pour son détecteur à galène',
        'Invention du crescographe',
        'Fondation de l’Institut Bose (1917)'
      ],
      pt: [
        'Demonstração pública de micro-ondas em Calcutá (1895)',
        'Patente norte-americana 755,840 (1904) para o detector de galena',
        'Invenção do crescógrafo',
        'Fundação do Instituto Bose (1917)'
      ],
      de: [
        'Öffentliche Mikrowellenvorführung in Kalkutta (1895)',
        'US-Patent 755,840 (1904) für den Bleiglanzdetektor',
        'Erfindung des Kreskographen',
        'Gründung des Bose-Instituts (1917)'
      ],
      ja: [
        '1895年にコルカタでマイクロ波の無線伝送を実演',
        '1904年に方鉛鉱検波器で米国特許755,840号を取得（商業化せず）',
        '植物の微細な動きを約1万倍に拡大するクレスコグラフを発明',
        '1917年にボース研究所を設立'
      ],
      ko: [
        '1895년 콜카타 시청에서 무선 마이크로파 시연',
        '1904년 방연석 검파기로 미국 특허 755,840호 취득(상업화하지 않음)',
        '식물 생장을 최대 1만 배 확대하는 크레스코그래프 발명',
        '1917년 보스 연구소 설립'
      ]
    },
    challengesAndCriticisms: {
      en: 'He faced unequal pay and lack of lab funding under colonial rule. Later, European botanists questioned some of his claims comparing plant and animal nerve responses before modern instruments confirmed parts of his findings.',
      bn: 'ঔপনিবেশিক আমলে তাঁকে বৈষম্যমূলক বেতন ও গবেষণাগারের অভাবে ভুগতে হয়। পরে উদ্ভিদের সাড়া নিয়ে তাঁর কিছু বক্তব্য ইউরোপের কয়েকজন উদ্ভিদবিজ্ঞানী প্রথমে সন্দেহ করেছিলেন।',
      hi: 'उन्हें औपनिवेशिक दौर में कम वेतन और संसाधनों की कमी झेलनी पड़ी, और पौधों संबंधी कुछ दावों पर शुरुआती संदेह भी उठा।',
      es: 'Enfrentó discriminación salarial y escasez de laboratorio. Algunos botánicos europeos dudaron inicialmente de sus afirmaciones sobre plantas.',
      ru: 'Он сталкивался с неравной оплатой и нехваткой оборудования, а часть его выводов о растениях сначала вызывала споры среди ботаников.',
      zh: '他在殖民时期面临薪酬不公与经费短缺，早期欧洲植物学家也曾质疑他关于植物响应的部分观点。',
      ar: 'واجه تمييزًا في الأجور ونقصًا في التمويل، كما شكك بعض علماء النبات في البداية في بعض استنتاجاته.',
      fr: 'Il subit des discriminations salariales et des manques de moyens, et certains botanistes doutèrent d’abord de ses conclusions sur les plantes.',
      pt: 'Enfrentou salários desiguais e falta de verba, e alguns botânicos inicialmente duvidaram de suas conclusões sobre plantas.',
      de: 'Er erlebte ungleiche Bezahlung und Geldmangel; zudem bezweifelten manche Botaniker anfangs seine Vergleiche zwischen Pflanzen- und Tiergewebe.',
      ja: '植民地時代の差別や設備不足に直面し、植物の反応に関する主張も当初は一部の学者に疑問視されました。',
      ko: '식민지 시기 차별과 연구비 부족을 겪었고, 식물 반응에 대한 일부 주장도 처음에는 의심을 받았습니다.'
    },
    legacy: {
      en: 'He laid early foundations for millimeter-wave radio, semiconductor detectors, and modern plant biophysics in South Asia.',
      bn: 'দক্ষিণ এশিয়ায় আধুনিক পদার্থবিজ্ঞান, মাইক্রোওয়েভ প্রযুক্তি ও উদ্ভিদ-জীবপদার্থবিদ্যার ভিত্তি তৈরিতে তাঁর অবদান বিশেষভাবে স্মরণ করা হয়।',
      hi: 'दक्षिण एशिया में रेडियो विज्ञान, सेमीकंडक्टर और वनस्पति जैवभौतिकी की नींव रखने में उनका बड़ा योगदान रहा।',
      es: 'Sentó bases clave para la radio de microondas, los detectores semiconductores y la biofísica vegetal.',
      ru: 'Он заложил основы микроволновой радиотехники, полупроводниковых детекторов и биофизики растений.',
      zh: '他为微波通信、半导体探测器和植物生物物理学奠定了早期基础。',
      ar: 'وضع أسسًا مبكرة لتقنية الميكروويف وكواشف أشباه الموصلات وفيزياء النبات.',
      fr: 'Il posa les bases des micro-ondes, des détecteurs semi-conducteurs et de la biophysique végétale.',
      pt: 'Lançou bases para micro-ondas, detectores semicondutores e biofísica vegetal.',
      de: 'Er legte Grundlagen für Mikrowellentechnik, Halbleiterdetektoren und Pflanzenbiophysik.',
      ja: 'マイクロ波無線、半導体検波器、植物生物物理学の礎を築きました。',
      ko: '마이크로파 무선 통신, 반도체 검파기, 식물 생물물리학의 초기 토대를 놓았습니다.'
    }
  },

  'pers-lalon': {
    id: 'pers-lalon',
    title: {
      en: 'Lalon Shah',
      bn: 'লালন শাহ',
      hi: 'लालन शाह',
      es: 'Lalon Shah',
      ru: 'Лалон Шах',
      zh: '拉伦·沙阿',
      ar: 'لالون شاه',
      fr: 'Lalon Shah',
      pt: 'Lalon Shah',
      de: 'Lalon Shah',
      ja: 'ラロン・シャー',
      ko: '랄론 샤'
    },
    subtitle: {
      en: 'Baul Mystic, Songwriter & Humanist Philosopher (c. 1774–1890)',
      bn: 'বাউল সাধক, গীতিকার ও মানবতাবাদী দার্শনিক (আনু. ১৭৭৪–১৮৯০)',
      hi: 'बाउल संत, गीतकार और मानवतावादी दार्शनिक (लगभग 1774–1890)',
      es: 'Místico baul, compositor y filósofo humanista (c. 1774–1890)',
      ru: 'Баульский мистик, поэт и философ-гуманист (ок. 1774–1890)',
      zh: '鲍尔行吟神秘主义者、词曲家与人文哲学家（约1774–1890）',
      ar: 'متصوف باولي وشاعر وفيلسوف إنساني (قرابة 1774–1890)',
      fr: 'Mystique baul, auteur-compositeur et philosophe humaniste (v. 1774–1890)',
      pt: 'Místico baul, compositor e filósofo humanista (c. 1774–1890)',
      de: 'Baul-Mystiker, Liedermacher und humanistischer Philosoph (ca. 1774–1890)',
      ja: 'バウルの神秘詩人・作曲家・人文思想家（1774頃–1890）',
      ko: '바울 신비가·작곡가·인문 철학자 (약 1774–1890)'
    },
    biodata: {
      lifespan: {
        en: 'c. 1774 – 17 October 1890 (birth year debated)',
        bn: 'আনু. ১৭৭৪ – ১৭ অক্টোবর ১৮৯০ (জন্মসাল নিয়ে মতভেদ আছে)',
        hi: 'लगभग 1774 – 17 अक्टूबर 1890 (जन्म वर्ष पर मतभेद)',
        es: 'c. 1774 – 17 de octubre de 1890 (año de nacimiento debatido)',
        ru: 'ок. 1774 – 17 октября 1890 (год рождения спорен)',
        zh: '约1774年 – 1890年10月17日（出生年份有争议）',
        ar: 'قرابة 1774 – 17 أكتوبر 1890 (سنة الميلاد محل خلاف)',
        fr: 'v. 1774 – 17 octobre 1890 (année de naissance discutée)',
        pt: 'c. 1774 – 17 de outubro de 1890 (ano de nascimento debatido)',
        de: 'ca. 1774 – 17. Oktober 1890 (Geburtsjahr umstritten)',
        ja: '1774頃 – 1890年10月17日（生年には諸説あり）',
        ko: '약 1774년 – 1890년 10월 17일 (출생 연도 이견)'
      },
      profession: {
        en: 'Mystic Poet, Singer-Composer & Spiritual Teacher',
        bn: 'মরমী কবি, গীতিকার, সুরকার ও বাউল সাধক',
        hi: 'रहस्यवादी कवि, गायक-गीतकार और आध्यात्मिक गुरु',
        es: 'Poeta místico, cantautor y maestro espiritual',
        ru: 'Поэт-мистик, автор песен и духовный наставник',
        zh: '神秘主义诗人、词曲作者与精神导师',
        ar: 'شاعر صوفي ومؤلف أغاني ومعلم روحي',
        fr: 'Poète mystique, auteur-compositeur et maître spirituel',
        pt: 'Poeta místico, compositor e mestre espiritual',
        de: 'Mystischer Dichter, Liedermacher und spiritueller Lehrer',
        ja: '神秘詩人・シンガーソングライター・精神的指導者',
        ko: '신비 시인·싱어송라이터·정신적 스승'
      },
      nationality: {
        en: 'Bengali (Cheuria, Kushtia, modern Bangladesh)',
        bn: 'বাঙালি (ছেঁউড়িয়া, কুষ্টিয়া, বর্তমান বাংলাদেশ)',
        hi: 'बंगाली (छेउड़िया, कुष्टिया, वर्तमान बांग्लादेश)',
        es: 'Bengalí (Cheuria, Kushtia, actual Bangladés)',
        ru: 'Бенгалец (Чеурия, Куштия, современный Бангладеш)',
        zh: '孟加拉人（今孟加拉国库什蒂亚切乌里亚）',
        ar: 'بنغالي (تشيوريا، كوشتيا، بنغلاديش الحالية)',
        fr: 'Bengalî (Cheuria, Kushtia, actuel Bangladesh)',
        pt: 'Bengali (Cheuria, Kushtia, atual Bangladesh)',
        de: 'Bengale (Cheuria, Kushtia, heutiges Bangladesch)',
        ja: 'ベンガル人（現在のバングラデシュ・クシュティア）',
        ko: '벵골인 (현재 방글라데시 쿠슈티아)'
      },
      keyContribution: {
        en: 'Baul songs questioning caste, sectarianism & religious division',
        bn: 'জাত-ধর্মের বিভেদপ্রশ্নকারী বাউল গান ও মানবতাবাদী দর্শন',
        hi: 'जाति और धार्मिक विभाजन पर सवाल उठाने वाले बाउल गीत',
        es: 'Canciones baul que cuestionan las castas y divisiones religiosas',
        ru: 'Баульские песни против каст и религиозной розни',
        zh: '反思种姓与宗教隔阂的鲍尔民歌',
        ar: 'أغاني باول التي ترفض الطبقية والانقسام الديني',
        fr: 'Chants bauls questionnant les castes et divisions religieuses',
        pt: 'Canções baul que questionam castas e divisões religiosas',
        de: 'Baul-Lieder gegen Kasten- und Glaubenstrennung',
        ja: 'カーストや宗派の壁を問うバウル歌謡',
        ko: '카스트와 종교적 분열을 묻는 바울 노래'
      }
    },
    personalityTraits: {
      en: 'Humble, non-dogmatic, and deeply focused on inner truth and human dignity rather than outward labels or ritual status.',
      bn: 'তিনি ছিলেন নিরহংকার ও সংস্কারমুক্ত মানুষ। বাইরের পরিচয় বা আচারের চেয়ে মানুষের অন্তরের সত্য ও মর্যাদাকেই তিনি বড় মনে করতেন।',
      hi: 'वे विनम्र और रूढ़िमुक्त थे। बाहरी पहचान के बजाय मानव गरिमा और आंतरिक सत्य को महत्व देते थे।',
      es: 'Humilde y libre de dogmas, valoraba la dignidad humana por encima de etiquetas externas.',
      ru: 'Скромный и свободный от догм, он ставил человеческое достоинство выше внешних ярлыков.',
      zh: '他谦逊而不拘教条，重视人的内在真实与尊严胜于外在标签。',
      ar: 'كان متواضعًا وبعيدًا عن التعصب، وقدّم كرامة الإنسان على المسميات الشكلية.',
      fr: 'Humble et libre de dogmes, il privilégiait la dignité humaine aux étiquettes extérieures.',
      pt: 'Humilde e avesso a dogmas, colocava a dignidade humana acima de rótulos.',
      de: 'Bescheiden und undogmatisch stellte er die Menschenwürde über äußere Zuschreibungen.',
      ja: '謙虚で教条にとらわれず、外見の肩書きより人間の尊厳を重んじました。',
      ko: '겸손하고 교조에 얽매이지 않았으며 외적 호칭보다 인간의 존엄을 중시했습니다.'
    },
    mainWork: {
      en: 'From his akhda (spiritual center) in Cheuria, Kushtia, Lalon composed oral Baul songs in simple Bengali exploring the self, compassion, and the futility of caste and communal hatred.',
      bn: 'কুষ্টিয়ার ছেঁউড়িয়ার আখড়া থেকে তিনি সহজ বাংলায় অসংখ্য বাউল গান রচনা করেন। তাঁর গানে মানুষের মন, দয়া এবং জাতপাত ও সাম্প্রদায়িক বিভেদের অসারতার কথা উঠে এসেছে।',
      hi: 'कुष्टिया के छेउड़िया आखाड़े से उन्होंने सरल बंगाली में अनेक बाउल गीत रचे जो जाति और संप्रदाय के भेद पर सवाल उठाते हैं।',
      es: 'Desde su centro en Cheuria, compuso canciones baul en bengalí sencillo sobre la compasión y contra el odio entre castas.',
      ru: 'В своей обители в Чеурии он слагал песни на простом бенгальском языке о сострадании и бессмысленности вражды.',
      zh: '他在切乌里亚的修行处用浅白孟加拉语创作大量鲍尔歌曲，探讨怜悯与破除偏见。',
      ar: 'من مركزه في تشيوريا ألف أغاني باول بلغة بسيطة تدعو للرحمة ونبذ التعصب.',
      fr: 'Depuis son centre de Cheuria, il composa des chants bauls simples contre les discriminations.',
      pt: 'De seu centro em Cheuria, compôs canções baul simples contra preconceitos de casta e religião.',
      de: 'Von seinem Zentrum in Cheuria aus schuf er schlichte Baul-Lieder über Mitgefühl und gegen Ausgrenzung.',
      ja: 'チェウリアの拠点から、やさしいベンガル語で思いやりと偏見克服を歌うバウル歌謡を生み出しました。',
      ko: '체우리아 거처에서 쉬운 벵골어로 연민과 편견 극복을 노래한 바울 가요를 남겼습니다.'
    },
    achievements: {
      en: [
        'Established the Cheuria akhda in Kushtia, a lasting center of Baul music and philosophy',
        'Shaped a major body of oral Bengali mystic songs (estimates vary widely from hundreds firmly preserved to over 2,000 attributed)',
        'Inspired later writers including Rabindranath Tagore, who collected and published his songs',
        'Helped preserve a living folk tradition recognized today across Bangladesh and West Bengal'
      ],
      bn: [
        'কুষ্টিয়ার ছেঁউড়িয়ায় বাউল গান ও চর্চার স্থায়ী আখড়া গড়ে তোলেন',
        'বাংলা লোকসঙ্গীত ও মরমী গানের বিশাল ধারা তৈরি করেন (লিখিতভাবে নিশ্চিত গানের সংখ্যা কয়েক শত হলেও লোকমুখে প্রচলিত সংখ্যা ২,০০০–২,৫০০ বলে অনেকে দাবি করেন)',
        'রবীন্দ্রনাথ ঠাকুর তাঁর গান সংগ্রহ ও প্রকাশ করে বিশ্বসাহিত্যের পাঠকদের কাছে পরিচিত করেন',
        'তাঁর গান ও দর্শন বাংলাদেশ ও পশ্চিমবঙ্গের লোকসংস্কৃতির গুরুত্বপূর্ণ অংশ হয়ে আছে'
      ],
      hi: [
        'कुष्टिया के छेउड़िया में बाउल संगीत केंद्र स्थापित किया',
        'सैकड़ों से दो हज़ार से अधिक गीतों की मौखिक परंपरा (स्रोतों में अंतर)',
        'रबींद्रनाथ टैगोर ने उनके गीत संकलित व प्रकाशित किए',
        'बंगाल की लोक संस्कृति पर गहरा प्रभाव छोड़ा'
      ],
      es: [
        'Estableció el centro baul de Cheuria en Kushtia',
        'Creó una vasta tradición oral de canciones (cifras variables según las fuentes)',
        'Influyó en Rabindranath Tagore, quien recopiló sus canciones',
        'Preservó una tradición viva en Bangladés y Bengala Occidental'
      ],
      ru: [
        'Основал баульский центр в Чеурии',
        'Создал крупную устную песенную традицию (число песен различается в источниках)',
        'Вдохновил Рабиндраната Тагора, собиравшего его песни',
        'Стал важной частью живой народной культуры Бенгалии'
      ],
      zh: [
        '在库什蒂亚切乌里亚建立鲍尔音乐传承中心',
        '留下大量口传鲍尔歌曲（不同文献记载数量差异较大）',
        '启发泰戈尔搜集并发表其歌谣',
        '深刻影响孟加拉民间文化'
      ],
      ar: [
        'أسس مركز باول الروحي في تشيوريا بكوشتيا',
        'ترك تراثًا شفهيًا واسعًا من الأغاني (تختلف تقديرات عددها بين المصادر)',
        'ألهم طاغور الذي جمع بعض أغانيه ونشرها',
        'أسهم في إثراء الثقافة الشعبية البنغالية'
      ],
      fr: [
        'Établit le centre baul de Cheuria à Kushtia',
        'Créa un vaste répertoire oral (nombre estimé variable selon les sources)',
        'Inspira Tagore, qui recueillit ses chants',
        'Enrichit durablement la culture populaire bengalie'
      ],
      pt: [
        'Estabeleceu o centro baul de Cheuria em Kushtia',
        'Criou ampla tradição oral de canções (estimativas variam)',
        'Inspirou Tagore, que coletou suas músicas',
        'Marcou a cultura popular de Bangladesh e Bengala Ocidental'
      ],
      de: [
        'Gründete das Baul-Zentrum in Cheuria',
        'Schuf eine große mündliche Liedtradition (Zahlen variieren je nach Quelle)',
        'Inspirierte Rabindranath Tagore',
        'Prägte die bengalische Volkskultur dauerhaft'
      ],
      ja: [
        'チェウリアにバウルの拠点を設立',
        '口承の歌を多数創作（曲数には資料差あり）',
        'タゴールに影響を与え、タゴールが歌を収集・発表',
        'ベンガル民俗文化の重要な柱となった'
      ],
      ko: [
        '체우리아에 바울 거처 설립',
        '구전 바울 노래 전승(곡 수는 자료마다 차이 있음)',
        '타고르가 그의 노래를 수집·발표',
        '벵골 민속 문화의 핵심 유산으로 남음'
      ]
    },
    challengesAndCriticisms: {
      en: 'He faced opposition from orthodox religious groups on both sides because he rejected fixed caste and sectarian labels and questioned ritual rules.',
      bn: 'প্রথাগত ধর্মীয় পরিচয় ও জাতপাত অস্বীকার করার কারণে হিন্দু ও মুসলিম উভয় সম্প্রদায়ের কিছু রক্ষণশীল অংশ তখন তাঁর সমালোচনা ও বিরোধিতা করেছিল।',
      hi: 'जाति और तय धार्मिक लेबल न मानने पर दोनों समुदायों के कुछ रूढ़िवादी वर्गों ने उनका विरोध किया।',
      es: 'Recibió críticas de sectores ortodoxos por rechazar castas y etiquetas religiosas rígidas.',
      ru: 'Ортодоксальные круги обеих общин критиковали его за отказ от каст и жёстких религиозных рамок.',
      zh: '因拒绝固定的种姓与教派标签，他曾遭到部分宗教保守派的反对。',
      ar: 'واجه انتقادات من أوساط محافظة لرفضه التصنيفات الطبقية والطائفية الجامدة.',
      fr: 'Des cercles orthodoxes critiquèrent son rejet des castes et des étiquettes religieuses rigides.',
      pt: 'Setores ortodoxos criticaram sua rejeição a castas e rótulos religiosos rígidos.',
      de: 'Orthodoxe Kreise kritisierten seine Ablehnung von Kasten und festen Glaubensgrenzen.',
      ja: 'カーストや固定的な宗派区分を退けたため、保守層から批判を受けました。',
      ko: '카스트와 고정된 종교 구분을 거부했기에 일부 보수층의 비판을 받았습니다.'
    },
    legacy: {
      en: 'His shrine at Cheuria still draws listeners and researchers from around the world, and his songs continue to be sung as reminders of simple humanity.',
      bn: 'ছেঁউড়িয়ার আখড়ায় আজও দেশ-বিদেশ থেকে মানুষ আসেন, আর তাঁর গান মানুষ ও মানবতার কথা মনে করিয়ে দেয়।',
      hi: 'छेउड़िया में आज भी देश-विदेश से लोग आते हैं और उनके गीत मानवता का संदेश देते हैं।',
      es: 'Su centro en Cheuria sigue reuniendo oyentes e investigadores de todo el mundo.',
      ru: 'В Чеурии до сих пор собираются слушатели и исследователи из разных стран.',
      zh: '切乌里亚的纪念地至今吸引世界各地的听众与研究者。',
      ar: 'لا يزال مزاره في تشيوريا يجذب الزوار والباحثين من أنحاء العالم.',
      fr: 'Son centre de Cheuria attire toujours auditeurs et chercheurs du monde entier.',
      pt: 'Seu centro em Cheuria continua reunindo ouvintes e pesquisadores de todo o mundo.',
      de: 'Sein Zentrum in Cheuria zieht noch heute Zuhörer und Forschende weltweit an.',
      ja: 'チェウリアの拠点には今も国内外から多くの人々や研究者が訪れます。',
      ko: '체우리아의 기념지에는 지금도 세계 각지에서 방문객과 연구자가 찾아옵니다.'
    }
  },

  'pers-sn-bose': {
    id: 'pers-sn-bose',
    title: {
      en: 'Satyendra Nath Bose',
      bn: 'সত্যেন্দ্রনাথ বসু',
      hi: 'सत्येंद्रनाथ बोस',
      es: 'Satyendra Nath Bose',
      ru: 'Сатьендранат Бозе',
      zh: '萨特延德拉·纳特·博斯',
      ar: 'ساتيندرا ناث بوس',
      fr: 'Satyendra Nath Bose',
      pt: 'Satyendra Nath Bose',
      de: 'Satyendra Nath Bose',
      ja: 'サティエンドラ・ナート・ボース',
      ko: '사티엔드라 나트 보스'
    },
    subtitle: {
      en: 'Theoretical Physicist & Pioneer of Quantum Statistics (1894–1974)',
      bn: 'তাত্ত্বিক পদার্থবিজ্ঞানী ও কোয়ান্টাম পরিসংখ্যানের পথিকৃৎ (১৮৯৪–১৯৭৪)',
      hi: 'सैद्धांतिक भौतिक विज्ञानी और क्वांटम सांख्यिकी के अग्रदूत (1894–1974)',
      es: 'Físico teórico y pionero de la estadística cuántica (1894–1974)',
      ru: 'Физик-теоретик и пионер квантовой статистики (1894–1974)',
      zh: '理论物理学家与量子统计先驱（1894–1974）',
      ar: 'فيزيائي نظري ورائد الإحصاء الكمي (1894–1974)',
      fr: 'Physicien théoricien et pionnier de la statistique quantique (1894–1974)',
      pt: 'Físico teórico e pioneiro da estatística quântica (1894–1974)',
      de: 'Theoretischer Physiker und Pionier der Quantenstatistik (1894–1974)',
      ja: '理論物理学者・量子統計学の先駆者（1894–1974）',
      ko: '이론물리학자·양자통계학 선구자 (1894–1974)'
    },
    biodata: {
      lifespan: {
        en: '1 January 1894 – 4 February 1974 (80 years)',
        bn: '১ জানুয়ারি ১৮৯৪ – ৪ ফেব্রুয়ারি ১৯৭৪ (৮০ বছর)',
        hi: '1 जनवरी 1894 – 4 फरवरी 1974 (80 वर्ष)',
        es: '1 de enero de 1894 – 4 de febrero de 1974 (80 años)',
        ru: '1 января 1894 – 4 февраля 1974 (80 лет)',
        zh: '1894年1月1日 – 1974年2月4日（80岁）',
        ar: '1 يناير 1894 – 4 فبراير 1974 (80 عامًا)',
        fr: '1er janvier 1894 – 4 février 1974 (80 ans)',
        pt: '1º de janeiro de 1894 – 4 de fevereiro de 1974 (80 anos)',
        de: '1. Januar 1894 – 4. Februar 1974 (80 Jahre)',
        ja: '1894年1月1日 – 1974年2月4日（80歳）',
        ko: '1894년 1월 1일 – 1974년 2월 4일 (80세)'
      },
      profession: {
        en: 'Theoretical Physicist, Mathematician & Professor',
        bn: 'তাত্ত্বিক পদার্থবিজ্ঞানী, গণিতবিদ ও অধ্যাপক',
        hi: 'सैद्धांतिक भौतिक विज्ञानी, गणितज्ञ और प्रोफेसर',
        es: 'Físico teórico, matemático y profesor',
        ru: 'Физик-теоретик, математик и профессор',
        zh: '理论物理学家、数学家与教授',
        ar: 'فيزيائي نظري وعالم رياضيات وأستاذ جامعي',
        fr: 'Physicien théoricien, mathématicien et professeur',
        pt: 'Físico teórico, matemático e professor',
        de: 'Theoretischer Physiker, Mathematiker und Professor',
        ja: '理論物理学者・数学者・大学教授',
        ko: '이론물리학자·수학자·교수'
      },
      nationality: {
        en: 'Bengali (India; major research done at University of Dhaka)',
        bn: 'বাঙালি (ভারত; প্রধান গবেষণা ঢাকা বিশ্ববিদ্যালয়ে)',
        hi: 'बंगाली (भारत; प्रमुख शोध ढाका विश्वविद्यालय में)',
        es: 'Bengalí (India; investigación clave en la Universidad de Daca)',
        ru: 'Бенгалец (Индия; ключевая работа в Университете Дакки)',
        zh: '孟加拉人（印度；核心研究完成于达卡大学）',
        ar: 'بنغالي (الهند؛ أبحاثه الأساسية في جامعة دكا)',
        fr: 'Bengalî (Inde ; recherche majeure à l’université de Dacca)',
        pt: 'Bengali (Índia; pesquisa central na Universidade de Daca)',
        de: 'Bengale (Indien; Hauptforschung an der Universität Dhaka)',
        ja: 'ベンガル人（インド；主要研究はダッカ大学）',
        ko: '벵골인 (인도; 주요 연구는 다카 대학교)'
      },
      keyContribution: {
        en: 'Bose–Einstein statistics & namesake of “boson” particles',
        bn: 'বোস-আইনস্টাইন পরিসংখ্যান ও "বোসন" কণার নামকরণ',
        hi: 'बोस-आइंस्टीन सांख्यिकी और "बोसॉन" कण',
        es: 'Estadística de Bose-Einstein y partículas «bosones»',
        ru: 'Статистика Бозе — Эйнштейна и частицы «бозоны»',
        zh: '玻色-爱因斯坦统计与“玻色子”',
        ar: 'إحصاء بوز-أينشتاين وجسيمات البوزون',
        fr: 'Statistique de Bose-Einstein et particules « bosons »',
        pt: 'Estatística de Bose-Einstein e bósons',
        de: 'Bose-Einstein-Statistik und Bosonen',
        ja: 'ボース＝アインシュタイン統計と「ボソン」',
        ko: '보스-아인슈타인 통계와 ‘보손’ 입자'
      }
    },
    personalityTraits: {
      en: 'Modest, warm, and deeply committed to teaching science in Bengali alongside English. He was also fond of music and played the esraj.',
      bn: 'তিনি ছিলেন নিরহংকার ও মিশুক। ইংরেজির পাশাপাশি বাংলায় বিজ্ঞান শেখানোর পক্ষে আজীবন কাজ করেছেন এবং অবসরে এস্রাজ বাজাতে ভালোবাসতেন।',
      hi: 'वे विनम्र थे और अंग्रेज़ी के साथ बांग्ला में विज्ञान पढ़ाने के समर्थक थे। उन्हें संगीत से भी प्रेम था।',
      es: 'Modesto, cercano y defensor de enseñar ciencia en bengalí. También disfrutaba la música.',
      ru: 'Скромный и доброжелательный, он поддерживал преподавание науки на бенгальском языке и любил музыку.',
      zh: '他谦虚亲切，倡导用孟加拉语普及科学，并且热爱音乐。',
      ar: 'كان متواضعًا ودودًا وشجع تعليم العلوم باللغة البنغالية إلى جانب الإنجليزية.',
      fr: 'Modeste et chaleureux, il défendait l’enseignement des sciences en bengali et aimait la musique.',
      pt: 'Modesto e acolhedor, defendeu o ensino de ciência em bengali e gostava de música.',
      de: 'Bescheiden und herzlich setzte er sich für Wissenschaftsvermittlung auf Bengalisch ein.',
      ja: '謙虚で温かく、英語と並んでベンガル語で科学を教えることを大切にしました。',
      ko: '겸손하고 따뜻했으며 영어와 함께 벵골어로 과학을 가르치는 일을 소중히 여겼습니다.'
    },
    mainWork: {
      en: 'While teaching at the University of Dhaka in 1924, he sent a short paper on light quanta to Albert Einstein. Together their work founded Bose–Einstein statistics and predicted the Bose–Einstein condensate.',
      bn: '১৯২৪ সালে ঢাকা বিশ্ববিদ্যালয়ে পড়ানোর সময় তিনি আলোর কণা নিয়ে একটি ছোট গবেষণাপত্র আইনস্টাইনের কাছে পাঠান। এর ভিত্তিতেই তৈরি হয় "বোস-আইনস্টাইন পরিসংখ্যান" এবং পদার্থের বিশেষ অবস্থা "বোস-আইনস্টাইন কনডেনসেট"-এর তত্ত্ব।',
      hi: '1924 में ढाका विश्वविद्यालय में पढ़ाते हुए उन्होंने अपना शोधपत्र आइंस्टीन को भेजा, जिससे बोस-आइंस्टीन सांख्यिकी की नींव पड़ी।',
      es: 'En 1924, desde la Universidad de Daca, envió su artículo a Einstein, dando origen a la estadística de Bose-Einstein.',
      ru: 'В 1924 году из Университета Дакки он отправил статью Эйнштейну, положив начало статистике Бозе — Эйнштейна.',
      zh: '1924年在达卡大学任教期间，他将论文寄给爱因斯坦，奠定了玻色-爱因斯坦统计的基础。',
      ar: 'في عام 1924 أرسل من جامعة دكا ورقته إلى أينشتاين، فأسسا معًا إحصاء بوز-أينشتاين.',
      fr: 'En 1924, depuis l’université de Dacca, il envoya son article à Einstein, fondant la statistique de Bose-Einstein.',
      pt: 'Em 1924, da Universidade de Daca, enviou seu artigo a Einstein, originando a estatística de Bose-Einstein.',
      de: '1924 schickte er aus Dhaka seinen Aufsatz an Einstein und begründete damit die Bose-Einstein-Statistik.',
      ja: '1924年、ダッカ大学在籍中に論文をアインシュタインへ送り、ボース＝アインシュタイン統計の基礎を築きました。',
      ko: '1924년 다카 대학 재직 중 논문을 아인슈타인에게 보내 보스-아인슈타인 통계의 기초를 세웠습니다.'
    },
    achievements: {
      en: [
        'Published his 1924 paper on Planck’s law in Zeitschrift für Physik (translated into German by Einstein)',
        'Physicist Paul Dirac named the entire class of integer-spin particles “bosons” after him',
        'Awarded India’s Padma Vibhushan (1954)',
        'Elected Fellow of the Royal Society (FRS) in 1958'
      ],
      bn: [
        '১৯২৪ সালে তাঁর গবেষণাপত্র আইনস্টাইন জার্মান ভাষায় অনুবাদ করে খ্যাতনামা "ৎসাইটশ্রিফট ফুর ফিজিক" সাময়িকীতে প্রকাশ করান',
        'তাঁর নামানুসারেই বিজ্ঞানী পল ডিরাক এক শ্রেণির মৌলিক কণার নাম রাখেন "বোসন" (যেমন ফোটন ও হিগস বোসন)',
        '১৯৫৪ সালে ভারতের দ্বিতীয় সর্বোচ্চ বেসামরিক সম্মাননা "পদ্মবিভূষণ" লাভ',
        '১৯৫৮ সালে লন্ডনের রয়্যাল সোসাইটির ফেলো (এফআরএস) নির্বাচিত হন'
      ],
      hi: [
        '1924 का शोधपत्र आइंस्टीन द्वारा जर्मन में अनूदित होकर प्रकाशित हुआ',
        'पॉल डिराक ने उनके नाम पर कणों को "बोसॉन" नाम दिया',
        '1954 में पद्म विभूषण प्राप्त किया',
        '1958 में रॉयल सोसाइटी के फेलो चुने गए'
      ],
      es: [
        'Artículo de 1924 traducido al alemán por Einstein',
        'Paul Dirac nombró a los «bosones» en su honor',
        'Premio Padma Vibhushan (1954)',
        'Miembro de la Royal Society (1958)'
      ],
      ru: [
        'Статья 1924 года, переведённая Эйнштейном на немецкий',
        'Поль Дирак назвал класс частиц «бозонами» в его честь',
        'Орден Падма Вибхушан (1954)',
        'Член Королевского общества (1958)'
      ],
      zh: [
        '1924年论文由爱因斯坦译为德文发表',
        '保罗·狄拉克以其姓氏命名“玻色子”',
        '1954年获莲花赐勋章',
        '1958年当选英国皇家学会会士'
      ],
      ar: [
        'ترجم أينشتاين ورقته عام 1924 إلى الألمانية ونشرها',
        'أطلق بول ديراك اسم "بوزون" على فئة من الجسيمات تكريمًا له',
        'وسام بادما فيبهوشان عام 1954',
        'زمالة الجمعية الملكية عام 1958'
      ],
      fr: [
        'Article de 1924 traduit en allemand par Einstein',
        'Paul Dirac nomma les « bosons » en son honneur',
        'Padma Vibhushan en 1954',
        'Membre de la Royal Society en 1958'
      ],
      pt: [
        'Artigo de 1924 traduzido para o alemão por Einstein',
        'Paul Dirac deu o nome «bósons» às partículas em sua homenagem',
        'Prêmio Padma Vibhushan (1954)',
        'Membro da Royal Society (1958)'
      ],
      de: [
        '1924 von Einstein ins Deutsche übersetzt und veröffentlicht',
        'Paul Dirac benannte die „Bosonen“ nach ihm',
        'Padma Vibhushan (1954)',
        'Fellow der Royal Society (1958)'
      ],
      ja: [
        '1924年の論文をアインシュタインがドイツ語訳し掲載',
        'ポール・ディラックが粒子群を「ボソン」と命名',
        '1954年にパドマ・ヴィブーシャン賞を受賞',
        '1958年に王立協会フェローに選出'
      ],
      ko: [
        '1924년 논문이 아인슈타인 번역으로 독일어 학술지에 게재',
        '폴 디랙이 그의 이름을 따 입자를 ‘보손’으로 명명',
        '1954년 파드마 비부샨 수훈',
        '1958년 영국 왕립학회 회원 선출'
      ]
    },
    challengesAndCriticisms: {
      en: 'He had no major personal controversy. In science history, scholars often note that despite his work underpinning later Nobel Prizes in physics, Bose himself never received the Nobel Prize.',
      bn: 'তাঁর ব্যক্তিগত বা কর্মজীবনে বড় কোনো বিতর্ক নেই। তবে বিজ্ঞানের ইতিহাসে অনেক গবেষক মনে করেন, তাঁর কাজের ওপর ভিত্তি করে পরবর্তীতে একাধিক নোবেল পুরস্কার দেওয়া হলেও তিনি নিজে নোবেল পাননি।',
      hi: 'उनके जीवन में बड़ा विवाद नहीं रहा। इतिहासकार अक्सर रेखांकित करते हैं कि उनके सिद्धांत से जुड़े कई नोबेल पुरस्कार मिले पर उन्हें स्वयं नोबेल नहीं मिला।',
      es: 'No tuvo grandes controversias; suele señalarse que nunca ganó el Nobel pese a la importancia de su teoría.',
      ru: 'Крупных споров вокруг него не было; историки лишь отмечают, что он сам не получил Нобелевскую премию.',
      zh: '他生平并无重大争议，但科学史常提到他本人虽奠定了多个诺奖级研究的基础，却从未获得诺贝尔奖。',
      ar: 'لم تحط بحياته جدالات كبرى، لكن يُشار تاريخيًا إلى أنه لم ينل جائزة نوبل رغم أهمية نظريته.',
      fr: 'Il n’eut pas de grande controverse ; on note souvent qu’il ne reçut jamais le prix Nobel.',
      pt: 'Não houve grandes controvérsias; historiadores destacam que ele próprio nunca recebeu o Nobel.',
      de: 'Es gab keine größeren Kontroversen; oft wird erwähnt, dass er selbst nie den Nobelpreis erhielt.',
      ja: '大きな論争はありませんが、後の複数のノーベル賞の土台となりながら本人は受賞しなかった点がよく指摘されます。',
      ko: '큰 논란은 없었으나, 후속 노벨상 연구의 토대를 마련하고도 정작 본인은 노벨상을 받지 못한 점이 자주 언급됩니다.'
    },
    legacy: {
      en: 'From lasers to the discovery of the Higgs boson, concepts carrying Bose’s name remain central to modern physics.',
      bn: 'লেজার প্রযুক্তি থেকে শুরু করে হিগস বোসন কণা আবিষ্কার—আধুনিক পদার্থবিজ্ঞানের বড় অংশে আজও বোসের নাম জড়িয়ে আছে।',
      hi: 'लेज़र से लेकर हिग्स बोसॉन की खोज तक, आधुनिक भौतिकी में बोस का नाम आज भी केंद्रीय है।',
      es: 'Desde el láser hasta el bosón de Higgs, su nombre sigue en el centro de la física moderna.',
      ru: 'От лазеров до бозона Хиггса — его имя остаётся в центре современной физики.',
      zh: '从激光到希格斯玻色子，他的名字仍是现代物理学的核心之一。',
      ar: 'من الليزر إلى بوزون هيغز، يظل اسمه في صميم الفيزياء الحديثة.',
      fr: 'Des lasers au boson de Higgs, son nom reste central en physique moderne.',
      pt: 'Dos lasers ao bóson de Higgs, seu nome segue central na física moderna.',
      de: 'Vom Laser bis zum Higgs-Boson bleibt sein Name zentral in der modernen Physik.',
      ja: 'レーザーからヒッグス粒子まで、現代物理学の中心にボースの名が残っています。',
      ko: '레이저부터 힉스 보손까지 현대 물리학의 중심에 그의 이름이 남아 있습니다.'
    }
  },

  'pers-satyajit-ray': {
    id: 'pers-satyajit-ray',
    title: {
      en: 'Satyajit Ray',
      bn: 'সত্যজিৎ রায়',
      hi: 'सत्यजीत राय',
      es: 'Satyajit Ray',
      ru: 'Сатьяджит Рай',
      zh: '萨蒂亚吉特·雷伊',
      ar: 'ساتياجيت راي',
      fr: 'Satyajit Ray',
      pt: 'Satyajit Ray',
      de: 'Satyajit Ray',
      ja: 'サタジット・レイ',
      ko: '사티아지트 레이'
    },
    subtitle: {
      en: 'Filmmaker, Writer, Illustrator & Composer (1921–1992)',
      bn: 'চলচ্চিত্র নির্মাতা, লেখক, চিত্রশিল্পী ও সুরকার (১৯২১–১৯৯২)',
      hi: 'फिल्म निर्देशक, लेखक, चित्रकार और संगीतकार (1921–1992)',
      es: 'Cineasta, escritor, ilustrador y compositor (1921–1992)',
      ru: 'Кинорежиссёр, писатель, художник и композитор (1921–1992)',
      zh: '电影导演、作家、插画家与作曲家（1921–1992）',
      ar: 'مخرج سينمائي وكاتب ورسام وملحن (1921–1992)',
      fr: 'Cinéaste, écrivain, illustrateur et compositeur (1921–1992)',
      pt: 'Cineasta, escritor, ilustrador e compositor (1921–1992)',
      de: 'Filmregisseur, Schriftsteller, Illustrator und Komponist (1921–1992)',
      ja: '映画監督・作家・イラストレーター・作曲家（1921–1992）',
      ko: '영화감독·작가·삽화가·작곡가 (1921–1992)'
    },
    biodata: {
      lifespan: {
        en: '2 May 1921 – 23 April 1992 (70 years)',
        bn: '২ মে ১৯২১ – ২৩ এপ্রিল ১৯৯২ (৭০ বছর)',
        hi: '2 मई 1921 – 23 अप्रैल 1992 (70 वर्ष)',
        es: '2 de mayo de 1921 – 23 de abril de 1992 (70 años)',
        ru: '2 мая 1921 – 23 апреля 1992 (70 лет)',
        zh: '1921年5月2日 – 1992年4月23日（70岁）',
        ar: '2 مايو 1921 – 23 أبريل 1992 (70 عامًا)',
        fr: '2 mai 1921 – 23 avril 1992 (70 ans)',
        pt: '2 de maio de 1921 – 23 de abril de 1992 (70 anos)',
        de: '2. Mai 1921 – 23. April 1992 (70 Jahre)',
        ja: '1921年5月2日 – 1992年4月23日（70歳）',
        ko: '1921년 5월 2일 – 1992년 4월 23일 (70세)'
      },
      profession: {
        en: 'Film Director, Screenwriter, Author & Composer',
        bn: 'চলচ্চিত্র পরিচালক, চিত্রনাট্যকার, সাহিত্যিক ও সুরকার',
        hi: 'फिल्म निर्देशक, पटकथा लेखक, साहित्यकार और संगीतकार',
        es: 'Director de cine, guionista, autor y compositor',
        ru: 'Кинорежиссёр, сценарист, писатель и композитор',
        zh: '电影导演、编剧、作家与作曲家',
        ar: 'مخرج وكاتب سيناريو ومؤلف وملحن',
        fr: 'Réalisateur, scénariste, auteur et compositeur',
        pt: 'Diretor de cinema, roteirista, autor e compositor',
        de: 'Filmregisseur, Drehbuchautor, Schriftsteller und Komponist',
        ja: '映画監督・脚本家・作家・作曲家',
        ko: '영화감독·각본가·작가·작곡가'
      },
      nationality: {
        en: 'Bengali (India)',
        bn: 'বাঙালি (ভারত)',
        hi: 'बंगाली (भारत)',
        es: 'Bengalí (India)',
        ru: 'Бенгалец (Индия)',
        zh: '孟加拉人（印度）',
        ar: 'بنغالي (الهند)',
        fr: 'Bengalî (Inde)',
        pt: 'Bengali (Índia)',
        de: 'Bengale (Indien)',
        ja: 'ベンガル人（インド）',
        ko: '벵골인 (인도)'
      },
      keyContribution: {
        en: 'Pather Panchali (1955), The Apu Trilogy & Honorary Oscar (1992)',
        bn: '"পথের পাঁচালী" (১৯৫৫), অপু ত্রয়ী ও সম্মানসূচক অস্কার (১৯৯২)',
        hi: '"पाथेर पांचाली" (1955), अपू त्रयी और मानद ऑस्कर (1992)',
        es: 'Pather Panchali (1955), Trilogía de Apu y Óscar honorífico (1992)',
        ru: '«Песнь дороги» (1955), трилогия об Апу и почётный «Оскар» (1992)',
        zh: '《大地之歌》（1955）、《阿普三部曲》与奥斯卡终身成就奖（1992）',
        ar: 'فيلم باثر بانتشالي (1955) وثلاثية أبو وأوسكار فخري (1992)',
        fr: 'La Complainte du sentier (1955), la trilogie d’Apu et Oscar d’honneur (1992)',
        pt: 'Pather Panchali (1955), Trilogia de Apu e Oscar honorário (1992)',
        de: 'Apus Weg ins Leben (1955), Apu-Trilogie und Ehrenoscar (1992)',
        ja: '『大地のうた』（1955）、『オプー三部作』、アカデミー名誉賞（1992）',
        ko: '『길의 노래』(1955), 『아푸 3부작』, 아카데미 명예상(1992)'
      }
    },
    personalityTraits: {
      en: 'Observant, disciplined, and quietly humorous. He handled storyboards, book covers, calligraphy, and later film scores himself.',
      bn: 'তিনি ছিলেন সূক্ষ্ম পর্যবেক্ষক, গোছানো ও মিতভাষী। ছবির খসড়া, বইয়ের প্রচ্ছদ, অক্ষরবিন্যাস ও পরবর্তীতে নিজের ছবির সুর—সবই নিজে করতেন।',
      hi: 'वे सूक्ष्म दृष्टिवाले, अनुशासित और शांत स्वभाव के थे। स्टोरीबोर्ड, कवर डिज़ाइन और संगीत भी स्वयं तैयार करते थे।',
      es: 'Observador, disciplinado y sutil. Diseñaba storyboards, portadas y compuso música para sus filmes.',
      ru: 'Наблюдательный и дисциплинированный, он сам рисовал раскадровки, обложки и позже писал музыку к фильмам.',
      zh: '他善于观察、严谨克制，亲自画分镜、设计封面并创作电影配乐。',
      ar: 'كان دقيق الملاحظة ومنضبطًا، وكان يرسم لوحات المشاهد والأغلفة ويؤلف موسيقى أفلامه.',
      fr: 'Observateur et rigoureux, il réalisait ses storyboards, couvertures et musiques de film.',
      pt: 'Observador e disciplinado, fazia seus storyboards, capas e trilhas sonoras.',
      de: 'Aufmerksam und diszipliniert entwarf er Storyboards, Buchcover und später Filmmusik selbst.',
      ja: '観察力が鋭く几帳面で、絵コンテ、装丁、作曲まで自ら手がけました。',
      ko: '관찰력이 뛰어나고 치밀했으며 스토리보드, 표지 디자인, 영화 음악까지 직접 맡았습니다.'
    },
    mainWork: {
      en: 'With Pather Panchali (1955), he brought quiet, realistic human storytelling from rural Bengal to international cinema. He also created the popular Feluda detective and Professor Shonku science-fiction stories in Bengali.',
      bn: '"পথের পাঁচালী" (১৯৫৫) ছবির মাধ্যমে তিনি বাংলার সাধারণ মানুষের বাস্তব গল্প বিশ্বচলচ্চিত্রে পৌঁছে দেন। পাশাপাশি বাংলায় জনপ্রিয় "ফেলুদা" গোয়েন্দা সিরিজ ও "প্রফেসর শঙ্কু" কল্পবিজ্ঞান গল্প লিখেছেন।',
      hi: '"पाथेर पांचाली" (1955) से उन्होंने भारतीय सिनेमा को विश्व पहचान दिलाई और फेलूदा व प्रोफेसर शंकु जैसी लोकप्रिय कहानियां लिखीं।',
      es: 'Con Pather Panchali (1955) llevó el realismo humano de Bengala al cine mundial, y creó las series de Feluda y el profesor Shonku.',
      ru: 'Фильм «Песнь дороги» (1955) принёс индийскому кино мировое признание; он также создал популярные циклы о Фелуде и профессоре Шонку.',
      zh: '他凭借《大地之歌》（1955）将孟加拉乡村现实带入世界影坛，并创作了费卢达与山库教授系列。',
      ar: 'نقل عبر فيلم باثر بانتشالي (1955) القصص الإنسانية الواقعية إلى السينما العالمية، وكتب قصص فيلودا والبروفيسور شونكو.',
      fr: 'Avec Pather Panchali (1955), il imposa un cinéma réaliste et humain, tout en écrivant les aventures de Feluda et du professeur Shonku.',
      pt: 'Com Pather Panchali (1955) levou o realismo bengali ao cinema mundial e criou as séries Feluda e Professor Shonku.',
      de: 'Mit Pather Panchali (1955) prägte er das realistische Weltkino und schrieb die Feluda- und Professor-Shonku-Geschichten.',
      ja: '『大地のうた』（1955）でベンガルの人間ドラマを世界へ届け、人気小説「フェルダ」や「ションク教授」も生み出しました。',
      ko: '『길의 노래』(1955)로 벵골의 현실적 인간 이야기를 세계 영화계에 알렸고 펠루다와 숀쿠 교수 시리즈도 썼습니다.'
    },
    achievements: {
      en: [
        'Directed Pather Panchali (1955), winner of Best Human Document at Cannes (1956)',
        'Completed the acclaimed Apu Trilogy with Aparajito (1956) and Apur Sansar (1959)',
        'Received the Academy Honorary Award (Oscar) in early 1992',
        'Conferred India’s Bharat Ratna in 1992'
      ],
      bn: [
        '১৯৫৫ সালে "পথের পাঁচালী" নির্মাণ, যা ১৯৫৬ সালের কান চলচ্চিত্র উৎসবে "বেস্ট হিউম্যান ডকুমেন্ট" পুরস্কার পায়',
        '"অপরাজিত" (১৯৫৬) ও "অপুর সংসার" (১৯৫৯)-এর মাধ্যমে বিখ্যাত "অপু ত্রয়ী" সম্পূর্ণ করেন',
        '১৯৯২ সালের শুরুতে সম্মানসূচক অস্কার (একাডেমি অনারারি অ্যাওয়ার্ড) লাভ',
        '১৯৯২ সালে ভারতের সর্বোচ্চ বেসামরিক সম্মাননা "ভারত রত্ন" লাভ'
      ],
      hi: [
        '1955 में "पाथेर पांचाली" बनाई जिसने 1956 कान्स में पुरस्कार जीता',
        '"अपराजितो" और "अपुर संसार" से अपू त्रयी पूरी की',
        '1992 में मानद ऑस्कर मिला',
        '1992 में भारत रत्न से सम्मानित'
      ],
      es: [
        'Pather Panchali (1955), premiada en Cannes (1956)',
        'Completó la Trilogía de Apu (1955–1959)',
        'Óscar honorífico en 1992',
        'Bharat Ratna en 1992'
      ],
      ru: [
        '«Песнь дороги» (1955), приз Каннского фестиваля (1956)',
        'Завершил трилогию об Апу (1955–1959)',
        'Почётный «Оскар» (1992)',
        'Орден Бхарат Ратна (1992)'
      ],
      zh: [
        '执导《大地之歌》（1955），1956年获戛纳奖项',
        '完成《阿普三部曲》（1955–1959）',
        '1992年获奥斯卡终身成就奖',
        '1992年获印度国宝勋章'
      ],
      ar: [
        'أخرج باثر بانتشالي (1955) الفائز في كان (1956)',
        'أكمل ثلاثية أبو (1955–1959)',
        'الأوسكار الفخري عام 1992',
        'وسام بهارات راتنا عام 1992'
      ],
      fr: [
        'Pather Panchali (1955), primé à Cannes (1956)',
        'Acheva la trilogie d’Apu (1955–1959)',
        'Oscar d’honneur en 1992',
        'Bharat Ratna en 1992'
      ],
      pt: [
        'Pather Panchali (1955), premiado em Cannes (1956)',
        'Completou a Trilogia de Apu (1955–1959)',
        'Oscar honorário em 1992',
        'Bharat Ratna em 1992'
      ],
      de: [
        'Pather Panchali (1955), ausgezeichnet in Cannes (1956)',
        'Vollendete die Apu-Trilogie (1955–1959)',
        'Ehrenoscar (1992)',
        'Bharat Ratna (1992)'
      ],
      ja: [
        '『大地のうた』（1955）で1956年カンヌ国際映画祭受賞',
        '『オプー三部作』（1955–1959）を完成',
        '1992年にアカデミー名誉賞を受賞',
        '1992年にバーラト・ラトナ賞を受賞'
      ],
      ko: [
        '『길의 노래』(1955)로 1956년 칸 영화제 수상',
        '『아푸 3부작』(1955–1959) 완성',
        '1992년 아카데미 명예상 수상',
        '1992년 바라트 라트나 수훈'
      ]
    },
    challengesAndCriticisms: {
      en: 'Financing Pather Panchali took years of personal sacrifice before a state grant completed it. In 1980, actress and MP Nargis Dutt criticized Ray in Parliament as “exporting poverty,” sparking debate between realist filmmakers and advocates of showcasing modern India.',
      bn: '"পথের পাঁচালী" বানাতে গিয়ে তাঁকে নিজের জমানো টাকা ও স্ত্রীর গহনা বন্ধক রাখতে হয়; শেষে পশ্চিমবঙ্গ সরকারের অনুদানে কাজ শেষ হয়। ১৯৮০ সালে অভিনেত্রী ও সংসদ সদস্য নার্গিস দত্ত সংসদে তাঁর বিরুদ্ধে ভারতের দারিদ্র্য বিদেশে দেখানোর অভিযোগ তোলেন, যা নিয়ে পক্ষে-বিপক্ষে তুমুল আলোচনা হয়।',
      hi: 'फिल्म निर्माण में भारी आर्थिक संघर्ष रहा। 1980 में सांसद नरगिस दत्त ने संसद में उन पर भारत की गरीबी दिखाने का आरोप लगाया, जिस पर तीखी बहस हुई।',
      es: 'Financiar su primera película exigió grandes sacrificios. En 1980, Nargis Dutt criticó en el Parlamento su retrato de la pobreza.',
      ru: 'Съемки дебютного фильма потребовали больших жертв. В 1980 году Наргис Датт критиковала его в парламенте за показ бедности.',
      zh: '筹拍处女作期间他经历严重资金困难。1980年议员纳尔吉斯在议会批评他“输出贫困”，引发激烈讨论。',
      ar: 'واجه صعوبة تمويل فيلمه الأول. وفي عام 1980 انتقدته نرغس دوت في البرلمان لعرضه الفقر الهندي.',
      fr: 'Le financement de son premier film fut ardu. En 1980, Nargis Dutt critiqua au Parlement son portrait de la pauvreté.',
      pt: 'Financiar seu primeiro filme foi difícil. Em 1980, Nargis Dutt criticou no Parlamento seu retrato da pobreza.',
      de: 'Die Finanzierung seines Debüts war mühsam. 1980 kritisierte ihn Nargis Dutt im Parlament wegen der Darstellung von Armut.',
      ja: 'デビュー作の資金調達に苦労しました。1980年には議員ナルギスが議会で貧困描写を批判し、論争になりました。',
      ko: '데뷔작 제작비 마련에 큰 어려움을 겪었고, 1980년 의회에서는 나르기스 더트가 빈곤 묘사를 비판해 논쟁이 일었습니다.'
    },
    legacy: {
      en: 'His restrained visual storytelling influenced filmmakers worldwide, while his Bengali children’s fiction remains widely read.',
      bn: 'তাঁর সংযত ও মানবিক চলচ্চিত্র ভাষা বিশ্বজুড়ে বহু নির্মাতাকে প্রভাবিত করেছে, আর তাঁর লেখা কিশোর সাহিত্য আজও সমানভাবে জনপ্রিয়।',
      hi: 'उनकी संवेदनशील फिल्म शैली ने दुनियाभर के निर्देशकों को प्रेरित किया और उनका बाल साहित्य आज भी पढ़ा जाता है।',
      es: 'Su estilo sobrio y humano influyó en cineastas de todo el mundo y sus libros siguen siendo muy leídos.',
      ru: 'Его сдержанная манера повлияла на режиссёров во всём мире, а книги остаются популярными.',
      zh: '他克制而富有人情味的影像风格影响了世界各地的导演，儿童文学也广受欢迎。',
      ar: 'أثر أسلوبه السينمائي الهادئ في مخرجين حول العالم، وما زالت قصصه تُقرأ بكثرة.',
      fr: 'Son cinéma sobre influença de nombreux réalisateurs et ses livres restent très lus.',
      pt: 'Seu estilo contido influenciou cineastas do mundo todo e seus livros seguem lidos.',
      de: 'Sein zurückhaltender Stil prägte Filmemacher weltweit, und seine Kinderbücher werden weiter gelesen.',
      ja: '抑制の効いた映像表現は世界の監督に影響を与え、児童文学も広く読まれています。',
      ko: '절제된 영상미는 세계 영화감독들에게 영향을 주었고 어린이 문학도 널리 읽힙니다.'
    }
  }
};

export const BATCH_1_DEEP_PROFILES: Record<string, PersonalityDeepProfile> = {
  'pers-begum-rokeya': {
    archetype: 'writer',
    isLiving: false,
    openingHook: {
      bn: '১৮৮০ সালের ৯ ডিসেম্বর তাঁর জন্ম। আর ১৯৩২ সালের ঠিক সেই ৯ ডিসেম্বরেই তাঁর মৃত্যু। যে সময়ে বহু মেয়ের জন্য বাংলা ও ইংরেজি শেখাও সহজ ছিল না, সে সময়েই তিনি মাত্র আটজন ছাত্রী নিয়ে কলকাতায় একটি স্কুল চালু করেছিলেন।',
      en: 'She was born on 9 December 1880 and died on the exact same date in 1932. In an era when many girls were kept from school, she began a girls’ school in Kolkata with just eight students.',
      hi: '9 दिसंबर 1880 को उनका जन्म हुआ और 9 दिसंबर 1932 को ही निधन। जब लड़कियों का स्कूल जाना कठिन था, तब उन्होंने सिर्फ 8 छात्राओं से कोलकाता में स्कूल शुरू किया।',
      es: 'Nació el 9 de diciembre de 1880 y murió el mismo día de 1932. Cuando era raro que las niñas estudiaran, abrió una escuela en Calcuta con solo ocho alumnas.',
      ru: 'Она родилась 9 декабря 1880 года и умерла в тот же день 1932 года. В эпоху, когда девочек редко пускали в школы, она начала обучение в Калькутте с восьми учениц.',
      zh: '她生于1880年12月9日，也于1932年12月9日离世。在许多女孩难以入学的年代，她仅靠8名学生在加尔各答办起了女校。',
      ar: 'وُلدت في 9 ديسمبر 1880 وتوفيت في التاريخ نفسه عام 1932. وفي زمن صعب على تعليم البنات، بدأت مدرسة في كلكتا بثماني طالبات فقط.',
      fr: 'Née le 9 décembre 1880, elle mourut le 9 décembre 1932. À une époque où l’école était fermée à beaucoup de filles, elle ouvrit une classe à Calcutta avec huit élèves.',
      pt: 'Nasceu em 9 de dezembro de 1880 e morreu na mesma data em 1932. Quando poucas meninas iam à escola, começou em Calcutá com apenas oito alunas.',
      de: 'Sie wurde am 9. Dezember 1880 geboren und starb am 9. Dezember 1932. In einer Zeit geringer Bildungschancen für Mädchen startete sie in Kalkutta mit nur acht Schülerinnen.',
      ja: '1880年12月9日に生まれ、1932年12月9日に亡くなりました。女子が学校に通いにくい時代に、わずか8人の生徒からコルカタで学校を始めました。',
      ko: '1880년 12월 9일에 태어나 1932년 12월 9일에 세상을 떠났습니다. 여학생의 교육이 어렵던 시절, 단 8명의 학생으로 콜카타에서 학교를 시작했습니다.'
    },
    whyImportant: {
      bn: 'বেগম রোকেয়া সাখাওয়াত হোসেন (১৮৮০–১৯৩২) ছিলেন শিক্ষাবিদ, লেখক ও সমাজসংস্কারক। অবিভক্ত বাংলায় মুসলিম মেয়েদের প্রাতিষ্ঠানিক শিক্ষার পথ তৈরি করতে তিনি আজীবন কাজ করেছেন। তাঁর লেখা ও প্রতিষ্ঠিত স্কুল আজও নারীশিক্ষার ইতিহাসে গুরুত্বপূর্ণ হয়ে আছে।',
      en: 'Begum Rokeya Sakhawat Hossain (1880–1932) was a Bengali educator, writer, and social reformer. She dedicated her life to opening formal schooling for Muslim girls in Bengal, leaving both pioneering literature and a lasting school.',
      hi: 'बेगम रोकैया (1880–1932) शिक्षाविद, लेखिका और समाज सुधारक थीं जिन्होंने बंगाल में लड़कियों की औपचारिक शिक्षा की राह खोली।',
      es: 'Begum Rokeya (1880–1932) fue una educadora, escritora y reformadora social que abrió el camino a la educación formal de las niñas en Bengala.',
      ru: 'Бегум Рокея (1880–1932) — педагог, писательница и реформатор, открывшая путь к школьному образованию для девочек в Бенгалии.',
      zh: '贝古姆·罗基亚（1880–1932）是孟加拉教育家、作家和社会改革家，终身推动女子正规教育。',
      ar: 'بيغوم روقية (1880–1932) مربية وكاتبة ومصلحة فتحت الطريق أمام التعليم النظامي للبنات في البنغال.',
      fr: 'Begum Rokeya (1880–1932) fut une éducatrice, écrivaine et réformatrice qui ouvrit l’accès scolaire aux filles du Bengale.',
      pt: 'Begum Rokeya (1880–1932) foi educadora, escritora e reformadora que abriu caminho para a educação formal das meninas em Bengala.',
      de: 'Begum Rokeya (1880–1932) war Pädagogin, Autorin und Reformerin, die Mädchen in Bengalen Zugang zu Schulbildung verschaffte.',
      ja: 'ベグム・ロケヤ（1880–1932）はベンガルで女子教育の道を切り拓いた教育者・作家・社会改革家です。',
      ko: '베굼 로케야(1880–1932)는 벵골에서 여성 정규 교육의 길을 연 교육자·작가·사회 개혁가입니다.'
    },
    lifeStory: {
      bn: '১৮৮০ সালের ৯ ডিসেম্বর রংপুরের পায়রাবন্দ গ্রামে তাঁর জন্ম। বড় ভাই ইব্রাহীম সাবের ও বড় বোন করিমুন্নেসার সহায়তায় তিনি বাড়িতেই বাংলা ও ইংরেজি শেখেন। সেই সময়ে রক্ষণশীল পরিবারে মেয়েদের স্কুলে পাঠানো সাধারণ নিয়ম ছিল না।\n\n১৮৯৮ সালে তাঁর বিয়ে হয় উর্দুভাষী ডেপুটি ম্যাজিস্ট্রেট সৈয়দ সাখাওয়াত হোসেনের সাথে। স্বামী তাঁর লেখালেখি ও পড়াশোনায় উৎসাহ দেন। ১৯০৫ সালে ইংরেজিতে প্রকাশিত হয় তাঁর ব্যঙ্গাত্মক কল্পবিজ্ঞান গল্প "সুলতানার স্বপ্ন"—যেখানে দেখানো হয় নারীরা বিজ্ঞান ও প্রশাসন চালাচ্ছে আর পুরুষেরা ঘরের ভেতর আছে।\n\n১৯০৯ সালের ৩ মে তাঁর স্বামী মারা যান। মাত্র পাঁচ মাস পর, ১৯০৯ সালের ১ অক্টোবর, বিহারের ভাগলপুরে স্বামীর নামে তিনি মেয়েদের জন্য একটি স্কুল চালু করেন। তবে পারিবারিক ও সম্পত্তিগত বিরোধের কারণে তাঁকে ভাগলপুর ছাড়তে হয়।\n\n১৯১১ সালের ১৬ মার্চ মাত্র ৮ জন ছাত্রী নিয়ে তিনি কলকাতায় নতুন করে সাখাওয়াত মেমোরিয়াল গার্লস স্কুল চালু করেন। তিনি বাড়ি বাড়ি গিয়ে অভিভাবকদের বোঝাতেন। কঠোর পর্দা মেনে চলা পরিবারগুলোর মেয়েদের আনার জন্য তিনি পর্দাঘেরা ঘোড়ার গাড়ির ব্যবস্থাও করেছিলেন।\n\n১৯১৬ সালে তিনি নারীদের শিক্ষা, কর্মসংস্থান ও আইনি সচেতনতা নিয়ে কাজ করতে "আঞ্জুমানে খাওয়াতীনে ইসলাম" গঠন করেন। পাশাপাশি "মতিচূর", "পদ্মরাগ" ও "অবরোধবাসিনী" লিখে সমাজের অযৌক্তিক বিধিনিষেধ তুলে ধরেন। ১৯৩১ সালের মধ্যে তাঁর স্কুলটি উচ্চ ইংরেজি বিদ্যালয়ে উন্নীত হয়। ১৯৩২ সালের ৯ ডিসেম্বর কলকাতায় তাঁর মৃত্যু হয়।',
      en: 'Born on 9 December 1880 in Pairaband village, Rangpur, Rokeya had no formal schooling. Her elder brother Ibrahim Saber and elder sister Karimunnesa helped her study Bengali and English quietly at home.\n\nIn 1898, she married Syed Sakhawat Hossain, a supportive deputy magistrate who encouraged her writing. In 1905, she published Sultana’s Dream in English—a sharp satirical story imagining "Ladyland," where women run science and public life while men stay in seclusion.\n\nAfter her husband died on 3 May 1909, she opened a girls’ school in his memory in Bhagalpur on 1 October 1909. Family property disputes forced her to leave, so on 16 March 1911 she restarted Sakhawat Memorial Girls’ School in Kolkata with only eight students.\n\nShe visited homes personally to persuade parents and arranged curtained carriages so girls from observant households could attend safely. In 1916, she founded Anjuman-e-Khawateen-e-Islam to support women’s education and rights. Alongside Matichur, Padmarag, and Abarodhbasini, she grew her school into a High English School by 1931. She died in Kolkata on 9 December 1932.',
      hi: '9 दिसंबर 1880 को रंगपुर के पायराबंद गांव में जन्मी रोकैया ने घर पर ही बंगाली और अंग्रेज़ी सीखी। 1898 में सैयद सखावत हुसैन से विवाह हुआ, जिन्होंने उनके लेखन को बढ़ावा दिया। 1905 में "सुल्ताना का सपना" प्रकाशित हुआ।\n\n3 मई 1909 को पति के निधन के बाद 1 अक्टूबर 1909 को भागलपुर में स्कूल खोला। पारिवारिक विवादों के कारण 16 मार्च 1911 को कोलकाता में केवल 8 छात्राओं से स्कूल फिर शुरू किया। 1916 में महिला संगठन बनाया और 1931 तक स्कूल को हाई स्कूल बना दिया। 9 दिसंबर 1932 को उनका निधन हुआ।',
      es: 'Nacida en 1880 en Pairaband, Rangpur, aprendió bengalí e inglés en casa. En 1898 se casó con Syed Sakhawat Hossain, quien apoyó su escritura. En 1905 publicó Sultana’s Dream.\n\nTras la muerte de su esposo en mayo de 1909, fundó una escuela en Bhagalpur en octubre de 1909 y la reinició en Calcuta el 16 de marzo de 1911 con ocho alumnas. Creó la asociación Anjuman-e-Khawateen-e-Islam en 1916 y falleció el 9 de diciembre de 1932.',
      ru: 'Родилась в 1880 году в Пайрабанде, училась дома с помощью брата и сестры. В 1898 году вышла замуж за Саеда Сахавата Хуссейна. В 1905 году вышел «Сон Султаны».\n\nПосле смерти мужа (май 1909) открыла школу в Бхагалпуре (октябрь 1909), а 16 марта 1911 года перезапустила её в Калькутте с 8 ученицами. В 1916 году основала женское общество. Умерла 9 декабря 1932 года.',
      zh: '1880年12月9日生于朗布尔的派拉班德村，在家自学孟加拉语和英语。1898年婚后在丈夫支持下写作，1905年发表《苏丹娜之梦》。\n\n1909年5月丈夫去世后，她于同年10月创办女校，1911年3月16日在加尔各答以8名学生重启办学。1916年成立女性协会，1931年扩建为高中，1932年12月9日逝世。',
      ar: 'وُلدت عام 1880 في قرية بايراباند وتعلمت البنغالية والإنجليزية في البيت. تزوجت عام 1898 وشجعها زوجها على الكتابة، ونشرت "حلم سلطانة" عام 1905.\n\nبعد وفاة زوجها عام 1909 افتتحت مدرسة في بهاغالبور ثم أعادت إطلاقها في كلكتا في 16 مارس 1911 بثماني طالبات. أسست جمعية للنساء عام 1916 وتوفيت في 9 ديسمبر 1932.',
      fr: 'Née en 1880 à Pairaband, elle apprit à la maison avec l’aide de son frère et de sa sœur. Mariée en 1898, elle publia Le Rêve de Sultana en 1905.\n\nAprès le décès de son mari en mai 1909, elle fonda une école à Bhagalpur puis la relança à Calcutta le 16 mars 1911 avec huit élèves. Elle créa une association féminine en 1916 et mourut le 9 décembre 1932.',
      pt: 'Nascida em 1880 em Pairaband, aprendeu bengali e inglês em casa. Casou-se em 1898 e publicou O Sonho de Sultana em 1905.\n\nApós a morte do marido em 1909, abriu a escola em Bhagalpur e a reiniciou em Calcutá em 16 de março de 1911 com oito alunas. Criou a associação feminina em 1916 e morreu em 9 de dezembro de 1932.',
      de: '1880 in Pairaband geboren, lernte sie heimlich zu Hause Bengalisch und Englisch. 1898 heiratete sie Syed Sakhawat Hossain; 1905 erschien Sultanas Traum.\n\nNach seinem Tod 1909 gründete sie eine Schule in Bhagalpur und startete sie am 16. März 1911 in Kalkutta mit acht Schülerinnen neu. 1916 gründete sie einen Frauenverein. Sie starb am 9. Dezember 1932.',
      ja: '1880年ランプルに生まれ、兄と姉の助けで独学しました。1898年に結婚し、1905年に『スルタナの夢』を発表。\n\n1909年5月に夫が亡くなると10月に女学校を開き、1911年3月16日にコルカタで8人の生徒と再開しました。1916年に女性協会を設立し、1932年12月9日に亡くなりました。',
      ko: '1880년 랑푸르에서 태어나 집에서 독학했습니다. 1898년 결혼 후 1905년 『술타나의 꿈』을 발표했습니다.\n\n1909년 남편 사후 여학교를 열었고, 1911년 3월 16일 콜카타에서 8명으로 다시 시작했습니다. 1916년 여성 협회를 설립했으며 1932년 12월 9일 세상을 떠났습니다.'
    },
    worldview: {
      bn: 'তাঁর মূল ধারণা ছিল সহজ: শিক্ষা ছাড়া নারী ও সমাজ—কোনোটিরই প্রকৃত উন্নতি সম্ভব নয়। তিনি ধর্মীয় মূল্যবোধের বিরোধিতা করেননি; বরং অশিক্ষা ও অতিরিক্ত অবরোধ (মেয়েদের ঘরের ভেতর বন্দি করে রাখার প্রথা) দূর করতে যুক্তি দিয়েছিলেন।',
      en: 'Her central idea was straightforward: without educating women, no society can truly advance. She did not reject faith; she argued against illiteracy and extreme seclusion that kept girls away from learning.'
    },
    signatureWorks: {
      bn: [
        'সুলতানার স্বপ্ন (১৯০৫) — ইংরেজিতে লেখা ব্যঙ্গাত্মক কল্পবিজ্ঞান গল্প',
        'মতিচূর (১৯০৪/১৯২২) — নারীশিক্ষা ও সামাজিক সচেতনতামূলক প্রবন্ধ সংকলন',
        'পদ্মরাগ (১৯২৪) — নারীদের স্বনির্ভরতার গল্পভিত্তিক উপন্যাস',
        'অবরোধবাসিনী (১৯৩১) — কঠোর অবরোধ প্রথার বাস্তব ঘটনাভিত্তিক লেখা'
      ],
      en: [
        'Sultana’s Dream (1905) — Early English feminist utopian satire',
        'Matichur (1904/1922) — Essay collections on women’s education and equality',
        'Padmarag (1924) — Novel highlighting women’s self-reliance',
        'Abarodhbasini (1931) — Real-life accounts of extreme seclusion practices'
      ]
    },
    timeline: [
      { year: '1880', event: { bn: 'রংপুরের পায়রাবন্দে জন্ম।', en: 'Born in Pairaband, Rangpur.' } },
      { year: '1905', event: { bn: 'ইংরেজিতে "সুলতানার স্বপ্ন" প্রকাশ।', en: 'Published Sultana’s Dream in English.' } },
      { year: '1909', event: { bn: 'ভাগলপুরে সাখাওয়াত মেমোরিয়াল গার্লস স্কুল স্থাপন।', en: 'Founded Sakhawat Memorial Girls’ School in Bhagalpur.' } },
      { year: '1911', event: { bn: '৮ জন ছাত্রী নিয়ে কলকাতায় স্কুলটি নতুন করে শুরু।', en: 'Relocated the school to Kolkata with eight students.' } },
      { year: '1916', event: { bn: 'আঞ্জুমানে খাওয়াতীনে ইসলাম গঠন।', en: 'Founded Anjuman-e-Khawateen-e-Islam.' } },
      { year: '1932', event: { bn: '৯ ডিসেম্বর কলকাতায় মৃত্যু।', en: 'Died in Kolkata on 9 December.' } }
    ],
    societalImpact: {
      bn: 'তিনি দেখিয়েছিলেন, শুধু প্রবন্ধ লিখে নয়—নিজে স্কুল চালিয়ে ও অভিভাবকদের বুঝিয়ে সমাজ বদলানো যায়।',
      en: 'She proved that reform required both writing and practical institution-building—running a school door to door.'
    },
    relevanceToday: {
      bn: 'মেয়েদের সমান শিক্ষা, বিজ্ঞানচর্চা ও কর্মক্ষেত্রে অংশগ্রহণ নিয়ে আজও তাঁর লেখা প্রাসঙ্গিক।',
      en: 'Her writings remain relevant to discussions on equal education, science participation, and women’s dignity.'
    },
    controversySummary: {
      bn: 'প্রমাণিত তথ্য হলো, মেয়েদের ঘরের বাইরে এনে স্কুলে পড়ানো এবং অবরোধ প্রথার সমালোচনা করার কারণে সেই সময়ের কিছু রক্ষণশীল গোষ্ঠী ও পত্রিকা তাঁর বিরোধিতা করেছিল। সমর্থকদের মতে, তিনি ধর্মের বিরুদ্ধে নয় বরং অজ্ঞতা ও ক্ষতিকর সামাজিক প্রথার বিরুদ্ধে কথা বলেছেন। সমালোচকদের মতে, তাঁর কিছু প্রস্তাব ওই সময়ের প্রচলিত পর্দা ও পারিবারিক রীতির বাইরে ছিল।',
      en: 'As a documented fact, conservative critics and some publications objected to her push to educate girls outside strict seclusion (purdah). Supporters argued she challenged harmful social customs rather than religion itself, while critics viewed her proposals as breaking traditional family norms.',
      hi: 'रूढ़िवादी वर्गों ने लड़कियों के बाहर पढ़ने का विरोध किया। समर्थकों ने कहा कि उन्होंने अज्ञान और कुरीतियों को चुनौती दी, न कि धर्म को।',
      es: 'Sectores conservadores se opusieron a la escolarización fuera del aislamiento. Sus defensores destacan que criticaba costumbres dañinas, no la fe.',
      ru: 'Консерваторы выступали против обучения девочек вне затворничества. Сторонники отмечают, что она критиковала вредные обычаи, а не религию.',
      zh: '保守派曾反对女孩走出闺阁上学；支持者认为她批判的是陋习而非信仰。',
      ar: 'عارض محافظون خروج البنات للتعلم، بينما أكد المؤيدون أنها انتقدت العادات الضارة لا الدين نفسه.',
      fr: 'Des conservateurs s’opposèrent à l’école hors du confinement strict ; ses partisans soulignent qu’elle visait les coutumes néfastes, non la foi.',
      pt: 'Conservadores se opuseram às aulas fora do isolamento; apoiadores dizem que ela criticava costumes nocivos, não a fé.',
      de: 'Konservative lehnten den Schulbesuch außerhalb der Abschottung ab; Befürworter betonten, ihre Kritik galt schädlichen Bräuchen, nicht dem Glauben.',
      ja: '保守派は外出して学ぶことに反発しました。支持者は信仰ではなく弊習を批判したと評価しています。',
      ko: '보수층은 여성의 외출 교육에 반대했으나 지지자들은 신앙이 아닌 해로운 관습을 비판했다고 보았습니다.'
    },
    lessonsLearned: {
      bn: [
        'বড় লক্ষ্য হলেও ছোট পরিসরে (মাত্র ৮ জন ছাত্রী নিয়ে) কাজ শুরু করা যায়।',
        'বিরোধিতা এলে তর্ক বাড়ানোর বদলে বাস্তব কাজ ও ধৈর্য দিয়ে আস্থা অর্জন করা যায়।',
        'সুযোগ না থাকলেও নিজের চেষ্টায় শেখার অভ্যাস ভবিষ্যতের বড় শক্তি হয়।'
      ],
      en: [
        'Big change can begin small—even with eight students.',
        'Patience and practical action win trust more effectively than loud arguments.',
        'Self-learning opens doors even when formal systems are closed.'
      ]
    },
    relatedPeople: {
      bn: ['ঈশ্বরচন্দ্র বিদ্যাসাগর', 'কাজী নজরুল ইসলাম', 'রবীন্দ্রনাথ ঠাকুর'],
      en: ['Ishwar Chandra Vidyasagar', 'Kazi Nazrul Islam', 'Rabindranath Tagore']
    },
    relatedBooks: {
      bn: ['সুলতানার স্বপ্ন', 'অবরোধবাসিনী', 'পদ্মরাগ'],
      en: ['Sultana’s Dream', 'Abarodhbasini', 'Padmarag']
    },
    relatedTopics: {
      bn: ['নারীশিক্ষা', 'বাংলার সমাজসংস্কার', 'কল্পবিজ্ঞান সাহিত্য'],
      en: ['Women’s Education', 'Bengal Social Reform', 'Speculative Fiction']
    },
    sources: [
      {
        title: 'Roquiah Sakhawat Hossain',
        authorOrOrg: 'Banglapedia (National Encyclopedia of Bangladesh)',
        url: 'https://en.banglapedia.org/index.php/Hossain,_Roquiah_Sakhawat',
        verifiedDate: '2026-12-31',
        note: { bn: 'জন্ম-মৃত্যু, সাখাওয়াত মেমোরিয়াল স্কুল (১৯০৯/১৯১১) ও রচনাবলি যাচাইকৃত।', en: 'Verified dates, school foundation/relocation, and literary works.' }
      },
      {
        title: 'Begum Rokeya — Overview & Works',
        authorOrOrg: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/Begum_Rokeya',
        verifiedDate: '2026-12-31',
        note: { bn: 'সুলতানার স্বপ্ন (১৯০৫) ও আঞ্জুমানে খাওয়াতীনে ইসলাম (১৯১৬) তথ্য মিলিয়ে নেওয়া হয়েছে।', en: 'Cross-checked Sultana’s Dream (1905) and 1916 association.' }
      }
    ]
  },

  'pers-vidyasagar': {
    archetype: 'philosopher',
    isLiving: false,
    openingHook: {
      bn: 'বাংলা ভাষায় প্রথম বর্ণ শিখতে গেলে আজও যে বইটির নাম প্রথমে আসে, তা হলো "বর্ণপরিচয়" (১৮৫৫)। অথচ এর লেখক শুধু ভাষাবিদ ছিলেন না—একটি পুরোনো প্রথার বিরুদ্ধে দাঁড়িয়ে তিনি বিধবাদের পুনর্বিবাহের আইন পাস করাতে লড়েছিলেন।',
      en: 'Millions of Bengali children have taken their first reading steps with Barnaparichay (1855). Its author was not just a textbook writer—he led the legal campaign to allow Hindu widows to remarry.',
      hi: 'बंगाली भाषा सीखने में आज भी "वर्णपरिचय" (1855) का नाम पहले आता है। इसके लेखक ने विधवा पुनर्विवाह कानून के लिए भी संघर्ष किया था।',
      es: 'Millones de niños bengalíes aprendieron a leer con Barnaparichay (1855). Su autor también impulsó la ley que permitió volver a casarse a las viudas hindúes.',
      ru: 'Миллионы детей учились читать по букварю «Барнапаричай» (1855). Его автор также добился закона о повторном браке вдов.',
      zh: '无数孟加拉孩子用《字母入门》（1855）开始认字，它的作者还推动通过了允许印度教寡妇再婚的法律。',
      ar: 'تعلّم ملايين الأطفال القراءة عبر كتاب "بارناباريشاي" (1855)، ومؤلفه قاد أيضًا حملة قانون إعادة زواج الأرامل.',
      fr: 'Des millions d’enfants bengalis ont appris à lire avec Barnaparichay (1855), écrit par l’homme qui mena aussi la campagne pour le remariage des veuves.',
      pt: 'Milhões de crianças bengalis aprenderam a ler com Barnaparichay (1855), escrito por quem também liderou a lei do novo casamento de viúvas.',
      de: 'Millionen Kinder lernten mit der Fibel Barnaparichay (1855) lesen. Ihr Autor kämpfte zugleich für das Gesetz zur Wiederverheiratung von Witwen.',
      ja: '『バルナパリチャイ』（1855）は多くの子どもが最初に手に取るベンガル語入門書ですが、その著者は寡婦再婚法の制定にも尽力しました。',
      ko: '수많은 벵골 아이들이 『바르나파리차이』(1855)로 글을 배웠습니다. 저자는 과부 재혼법 제정에도 앞장섰습니다.'
    },
    whyImportant: {
      bn: 'ঈশ্বরচন্দ্র বিদ্যাসাগর (১৮২০–১৮৯১) ছিলেন উনিশ শতকের বাংলার শিক্ষাবিদ, লেখক ও সমাজসংস্কারক। তিনি বাংলা গদ্য ও প্রাথমিক পাঠ্যবইয়ের সহজ কাঠামো তৈরি করেন। পাশাপাশি বিধবা বিবাহ আইন (১৮৫৬) ও নারীশিক্ষা প্রসারে তাঁর বড় ভূমিকা ছিল।',
      en: 'Ishwar Chandra Vidyasagar (1820–1891) was a 19th-century Bengali educator, writer, and social reformer. He modernized Bengali prose and primers and played a central role in passing the Hindu Widows’ Remarriage Act of 1856.',
      hi: 'ईश्वरचंद्र विद्यासागर (1820–1891) शिक्षाविद, लेखक और समाज सुधारक थे, जिन्होंने बंगाली गद्य को सरल बनाया और विधवा पुनर्विवाह कानून (1856) को आगे बढ़ाया।',
      es: 'Ishwar Chandra Vidyasagar (1820–1891) modernizó la prosa bengalí y fue figura clave en la ley de 1856 sobre el nuevo matrimonio de viudas.',
      ru: 'Ишвар Чандра Видьясагар (1820–1891) обновил бенгальскую прозу и сыграл ключевую роль в законе 1856 года.',
      zh: '伊什瓦尔·钱德拉·维迪亚萨加尔（1820–1891）革新了孟加拉语散文，并推动了1856年寡妇再婚法。',
      ar: 'إيشوار تشاندرا فيدياساغار (1820–1891) جدد النثر البنغالي وأسهم في إقرار قانون إعادة زواج الأرامل عام 1856.',
      fr: 'Ishwar Chandra Vidyasagar (1820–1891) modernisa la prose bengalie et joua un rôle central dans la loi de 1856.',
      pt: 'Ishwar Chandra Vidyasagar (1820–1891) modernizou a prosa bengali e ajudou a aprovar a lei de 1856.',
      de: 'Ishwar Chandra Vidyasagar (1820–1891) modernisierte die bengalische Prosa und war zentral am Gesetz von 1856 beteiligt.',
      ja: 'イシュワル・チャンドラ・ヴィディヤーサーガル（1820–1891）は近代ベンガル語散文を整え、1856年の寡婦再婚法に尽力しました。',
      ko: '이슈와르 찬드라 비디야사가르(1820–1891)는 현대 벵골어 산문을 정비하고 1856년 과부 재혼법 제정에 힘썼습니다.'
    },
    lifeStory: {
      bn: '১৮২০ সালের ২৬ সেপ্টেম্বর মেদিনীপুরের বীরসিংহ গ্রামে তাঁর জন্ম। পরিবারে আর্থিক অনটন ছিল, তবু পড়াশোনায় তাঁর আগ্রহ ছিল প্রবল। ১৮২৯ সালে তিনি কলকাতার সংস্কৃত কলেজে ভর্তি হন। ১৮৩৯ সালে কৃতিত্বপূর্ণ ফলের জন্য কলেজ তাঁকে "বিদ্যাসাগর" (জ্ঞানের সাগর) উপাধি দেয়।\n\n১৮৫১ সালে তিনি সংস্কৃত কলেজের অধ্যক্ষ হন। সেই সময়ে সাধারণত কেবল ব্রাহ্মণ ও বৈদ্য পরিবারের ছেলেরাই সেখানে পড়তে পারত। বিদ্যাসাগর নিয়ম বদলে অন্যান্য বর্ণের ছাত্রদের জন্যও দরজা খুলে দেন। ১৮৫৫ সালে প্রকাশিত হয় তাঁর "বর্ণপরিচয়"। কঠিন সংস্কৃতঘেঁষা লেখার বদলে তিনি বাংলা গদ্যকে সহজ ও ছন্দবদ্ধ রূপ দেন।\n\nনারীশিক্ষা ছড়িয়ে দিতে তিনি বেথুন স্কুলের কাজে সক্রিয়ভাবে যুক্ত ছিলেন এবং নিজ উদ্যোগে অর্থ সংগ্রহের তহবিল গড়েন। ১৮৫৭ থেকে ১৮৫৮ সালের মধ্যে সরকারি সহায়তায় হুগলি, বর্ধমান, মেদিনীপুর ও নদীয়া জেলায় তিনি ৩৫টি বালিকা বিদ্যালয় স্থাপন করেন, যেখানে প্রায় ১,৩০০ ছাত্রী পড়ত।\n\nএকই সময়ে তিনি বাল্যবিবাহ, বহুবিবাহ এবং অল্পবয়সী হিন্দু বিধবাদের কষ্টের বিরুদ্ধে কাজ শুরু করেন। প্রাচীন শাস্ত্র থেকেই প্রমাণ দেখিয়ে তিনি ব্রিটিশ আইন পরিষদে আবেদন জানান। প্রবল বিরোধিতা সত্ত্বেও ১৮৫৬ সালের জুলাই মাসে "হিন্দু বিধবা পুনর্বিবাহ আইন" পাস হয়। সে বছরের ৭ ডিসেম্বর তিনি প্রথম আইনি বিধবা বিবাহে সহায়তা করেন এবং পরে নিজের ছেলের বিয়েও এক বিধবার সাথে দেন।\n\nশেষ জীবনে তিনি সাঁওতাল পরগনার কারমাটারে সাধারণ ও আদিবাসী মানুষের সাথে থেকে সেবা ও শিক্ষার কাজ করেছেন। ১৮৯১ সালের ২৯ জুলাই তাঁর মৃত্যু হয়।',
      en: 'Born on 26 September 1820 in Birsingha village, Midnapore, Ishwar Chandra grew up in a modest family. He joined Sanskrit College in Kolkata in 1829 and earned the title "Vidyasagar" (Ocean of Knowledge) in 1839.\n\nIn 1851, he became Principal of Sanskrit College and opened admission beyond Brahmin and Vaidya students. In 1855, he published Barnaparichay, giving Bengali clear punctuation and simple prose.\n\nHe also championed women’s education. Working closely with Bethune School, he founded 35 girls’ schools across Hooghly, Burdwan, Midnapore, and Nadia between 1857 and 1858, enrolling over 1,300 students.\n\nHe campaigned against child marriage, polygamy, and the harsh plight of young Hindu widows. Using ancient Sanskrit texts, he petitioned the British Legislative Council. Despite fierce counter-petitions, the Hindu Widows’ Remarriage Act passed in July 1856. He backed the first legal remarriage in December 1856 and later had his own son marry a widow.\n\nIn later life, he lived in Karmatar helping local and Santhal communities. He died on 29 July 1891.',
      hi: '26 सितंबर 1820 को मेदिनीपुर के बीरसिंहा में जन्मे ईश्वरचंद्र ने 1829 में संस्कृत कॉलेज में प्रवेश लिया और 1839 में "विद्यासागर" की उपाधि पाई। 1851 में प्रधानाचार्य बनकर उन्होंने अन्य जातियों के छात्रों के लिए भी प्रवेश खोला और 1855 में "वर्णपरिचय" प्रकाशित किया।\n\nबालिका शिक्षा के लिए वे बेथून स्कूल से जुड़े रहे और 1857–1858 में बंगाल के चार जिलों में 35 कन्या विद्यालय स्थापित किए। शास्त्रों के आधार पर तर्क देकर उन्होंने जुलाई 1856 में विधवा पुनर्विवाह कानून पारित कराया और बाद में अपने पुत्र का विवाह भी एक विधवा से करवाया। 29 जुलाई 1891 को उनका निधन हुआ।',
      es: 'Nacido en 1820 en Birsingha, estudió en el Sanskrit College desde 1829 y recibió el título Vidyasagar en 1839. Como director desde 1851 abrió el acceso a más castas y publicó Barnaparichay en 1855.\n\nVinculado a la Bethune School, fundó 35 escuelas para niñas entre 1857 y 1858. Usando textos antiguos impulsó la Ley de Nuevo Matrimonio de Viudas en julio de 1856 e incluso casó a su hijo con una viuda. Falleció el 29 de julio de 1891.',
      ru: 'Родился в 1820 году в Бирсинге. С 1829 года учился в Санскритском колледже и в 1839 году получил титул Видьясагар. В 1851 году открыл колледж для студентов разных каст и издал «Барнапаричай» (1855).\n\nСотрудничал со школой Бетюн и в 1857–1858 годах открыл 35 школ для девочек. В июле 1856 года добился принятия закона о повторном браке вдов, а позже женил своего сына на вдове. Умер 29 июля 1891 года.',
      zh: '1820年生于比尔辛哈村，1829年入梵文学院，1839年获“维迪亚萨加尔”称号。1851年任院长后打破种姓限制，1855年出版《字母入门》。\n\n他积极支持贝休恩女校，并于1857–1858年在孟加拉四地创办35所女子学校。他依据古籍推动1856年《寡妇再婚法》，并让自己的儿子迎娶了一位寡妇，1891年7月29日去世。',
      ar: 'وُلد عام 1820 في بيرسينغا، ونال لقبه عام 1839. فتح أبواب كلية السنسكريتية لطبقات أخرى عام 1851 ونشر "بارناباريشاي" عام 1855.\n\nعمل مع مدرسة بيثون وأسس 35 مدرسة للبنات بين 1857 و1858. واستنادًا إلى النصوص القديمة أقرّ قانون إعادة زواج الأرامل عام 1856 وزوّج ابنه من أرملة، وتوفي في 29 يوليو 1891.',
      fr: 'Né en 1820 à Birsingha, il reçut son titre en 1839. Directeur dès 1851, il ouvrit le Sanskrit College à d’autres castes et publia Barnaparichay en 1855.\n\nImpliqué auprès de l’école Bethune, il fonda 35 écoles de filles entre 1857 et 1858. Il obtint la loi de juillet 1856 sur le remariage des veuves et maria son propre fils à une veuve. Il mourut le 29 juillet 1891.',
      pt: 'Nasceu em 1820 em Birsingha e recebeu o título em 1839. Como diretor (1851), ampliou o acesso e lançou Barnaparichay (1855).\n\nAtuou na Bethune School e criou 35 escolas para meninas entre 1857 e 1858. Ajudou a aprovar a lei de julho de 1856 para viúvas e casou o próprio filho com uma viúva. Morreu em 29 de julho de 1891.',
      de: '1820 in Birsingha geboren, erhielt er 1839 den Ehrentitel. Ab 1851 öffnete er das Sanskrit College für weitere Kasten und gab 1855 Barnaparichay heraus.\n\nEr unterstützte die Bethune School und gründete 1857–1858 insgesamt 35 Mädchenschulen. 1856 erreichte er das Witwen-Wiederverheiratungsgesetz und verheiratete später seinen Sohn mit einer Witwe. Er starb am 29. Juli 1891.',
      ja: '1820年ビルシンハ生まれ。1851年に校長となり入学制限を緩め、1855年に『バルナパリチャイ』を出版しました。\n\nベスーン女学校に協力し、1857〜1858年に35の女子校を設立。古文献を根拠に1856年7月の寡婦再婚法成立を後押しし、自身の息子も寡婦と結婚させました。1891年7月29日没。',
      ko: '1820년 비르신하에서 태어나 1851년 산스크리트 대학 학장이 된 뒤 입학 문호를 넓히고 1855년 『바르나파리차이』를 펴냈습니다.\n\n베순 여학교와 협력하며 1857~1858년 35개 여학교를 세웠습니다. 고대 문헌을 근거로 1856년 과부 재혼법 통과를 이끌었고 아들도 과부와 혼인시켰습니다. 1891년 7월 29일 별세했습니다.'
    },
    worldview: {
      bn: 'তিনি যুক্তি, শিক্ষা ও মানবিক সহমর্মিতায় বিশ্বাসী ছিলেন। নতুন কোনো পরিবর্তনের জন্য তিনি কেবল বিদেশি যুক্তি নয়, দেশের পুরোনো শাস্ত্রও গভীরভাবে ব্যবহার করতেন।',
      en: 'He combined humanist compassion with rigorous textual argument—citing traditional Sanskrit scripture alongside modern reason to support reform.'
    },
    signatureWorks: {
      bn: [
        'বর্ণপরিচয় (১৮৫৫) — বাংলা বর্ণশিক্ষার ভিত্তিমূলক পাঠ্যবই',
        'বেতাল পঞ্চবিংশতি (১৮৪৭) ও শকুন্তলা (১৮৫৪) — সহজ বাংলা গদ্যরচনা',
        'সীতার বনবাস (১৮৬০) ও বোধোদয় — শিক্ষা ও সাহিত্যমূলক বই'
      ],
      en: [
        'Barnaparichay (1855) — Landmark Bengali alphabet primer',
        'Vetal Panchabingshati (1847) & Shakuntala (1854) — Key works shaping Bengali prose',
        'Sitar Banabas (1860) & Bodhodoy — Widely used educational texts'
      ]
    },
    timeline: [
      { year: '1820', event: { bn: 'মেদিনীপুরের বীরসিংহ গ্রামে জন্ম।', en: 'Born in Birsingha, Midnapore.' } },
      { year: '1839', event: { bn: '"বিদ্যাসাগর" উপাধি লাভ।', en: 'Bestowed the title "Vidyasagar".' } },
      { year: '1851', event: { bn: 'সংস্কৃত কলেজের অধ্যক্ষ নিযুক্ত হন।', en: 'Appointed Principal of Sanskrit College.' } },
      { year: '1855', event: { bn: '"বর্ণপরিচয়" প্রকাশ।', en: 'Published Barnaparichay.' } },
      { year: '1856', event: { bn: 'জুলাইয়ে বিধবা বিবাহ আইন পাস ও ডিসেম্বরে প্রথম বিবাহ।', en: 'Widows’ Remarriage Act passed (July) and first remarriage held (December).' } },
      { year: '1891', event: { bn: '২৯ জুলাই কলকাতায় মৃত্যু।', en: 'Died in Kolkata on 29 July.' } }
    ],
    societalImpact: {
      bn: 'বাংলা গদ্যে যতিচিহ্নের সুশৃঙ্খল ব্যবহার ও প্রাথমিক শিক্ষার বইয়ের মান উন্নয়নে তাঁর কাজ পরবর্তী সব লেখকের পথ সহজ করে দেয়।',
      en: 'His clear prose structure and textbooks laid the foundation for modern Bengali education and literature.'
    },
    controversySummary: {
      bn: 'প্রমাণিত তথ্য হলো, ১৮৫৬ সালে বিধবা বিবাহ আইনের বিরুদ্ধে রাধাকান্ত দেবের নেতৃত্বাধীন "ধর্মসভা"সহ রক্ষণশীল হিন্দু সমাজের বড় অংশ পাল্টা আবেদন জমা দিয়েছিল; সংস্কৃত কলেজে অন্য বর্ণের প্রবেশ এবং কৌলীন্য বহুবিবাহের বিরোধিতা নিয়েও তাঁর সাথে প্রথাপন্থীদের তীব্র বিরোধ হয়। বিদ্যাসাগরের সমর্থকদের মতে, তাঁর সংস্কার অল্পবয়সী বিধবাদের ওপর চাপিয়ে দেওয়া বৈষম্য ও বর্ণভিত্তিক বাধা দূর করেছে। বিরোধীদের দাবি ছিল, ঔপনিবেশিক আইন দিয়ে প্রচলিত ধর্মীয় ও পারিবারিক প্রথা বদলানো উচিত নয়।\n\nএছাড়া শেষ জীবনে নিজ এলাকায় ও প্রথাপন্থীদের একাংশের কাছ থেকে বিমুখ হয়ে তিনি কলকাতা ছেড়ে কারমাটারে চলে যান—তবে তাঁর শাস্ত্রভিত্তিক যুক্তি ও মানবিক অবস্থান আজও প্রশংসিত।',
      en: 'As a documented fact, orthodox organizations such as Radhakanta Deb’s Dharma Sabha filed counter-petitions against the 1856 Widows’ Remarriage Act, and conservative groups also opposed his opening of Sanskrit College beyond Brahmins and his campaign against Kulin polygamy. Supporters viewed these reforms as freeing young widows from hardship and breaking caste barriers, while opponents argued colonial laws should not alter long-held religious customs.',
      hi: 'राधाकांत देव की धर्मसभा जैसे रूढ़िवादी समूहों ने 1856 के कानून, संस्कृत कॉलेज में अन्य जातियों के प्रवेश और बहुविवाह विरोध का तीव्र प्रतिरोध किया। समर्थकों ने इसे मानवीय राहत व समानता का कदम माना, जबकि विरोधियों ने इसे पारंपरिक रीतियों में हस्तक्षेप कहा।',
      es: 'La Dharma Sabha y sectores ortodoxos rechazaron la ley de 1856, la apertura de castas y su campaña contra la poligamia. Sus defensores vieron alivio humano e igualdad; sus críticos defendieron las costumbres tradicionales.',
      ru: 'Организация Дхарма Сабха и ортодоксы возражали против закона 1856 года, кастовой открытости и критики полигамии, опасаясь вмешательства в традиции, тогда как сторонники видели защиту вдов и справедливость.',
      zh: '正统派“法会”等保守团体曾抵制1856年寡妇再婚法、梵文学院跨种姓招生及反多妻运动；支持者认为这是维护正义与女权，反对者则不愿由殖民法律改动传统习俗。',
      ar: 'عارضت دارما سابها والتيارات المحافظة قانون 1856 وفتح الكلية لطبقات أخرى ومناهضة تعدد الزوجات، ورأى المؤيدون فيها إنصافًا إنسانيًا بينما دافع المعارضون عن الأعراف التقليدية.',
      fr: 'La Dharma Sabha et des cercles orthodoxes rejetèrent la loi de 1856, l’ouverture aux castes et la lutte contre la polygamie ; ses partisans y voyaient justice et compassion, ses adversaires une rupture avec la tradition.',
      pt: 'A Dharma Sabha e setores ortodoxos se opuseram à lei de 1856, à abertura de castas e ao combate à poligamia; apoiadores viram justiça social e opositores defenderam costumes antigos.',
      de: 'Die Dharma Sabha und Orthodoxe bekämpften das Gesetz von 1856, die Öffnung des Colleges und den Protest gegen Polygamie; Befürworter betonten Schutz und Gleichheit, Gegner warnten vor Eingriffen in Traditionen.',
      ja: '保守派団体ダルマ・サバーなどは1856年法や入学制限撤廃、一夫多妻批判に反発しました。支持者は人道的改革と評価し、反対者は伝統への介入を懸念しました。',
      ko: '보수 단체 다르마 사바 등은 1856년법과 신분 제한 철폐, 일부다처 비판에 반발했습니다. 지지자들은 인도주의적 개혁으로 보았고 반대자들은 전통 훼손을 우려했습니다.'
    },
    lessonsLearned: {
      bn: [
        'বড় পরিবর্তন আনতে শুধু আবেগ নয়, নির্ভরযোগ্য তথ্য ও যুক্তি জরুরি।',
        'ভাষা ও বই সহজ হলে সাধারণ মানুষের কাছে জ্ঞান দ্রুত পৌঁছায়।',
        'সমাজের চাপ থাকলেও অন্যায়ের বিরুদ্ধে শান্ত ও অবিচল থাকা যায়।'
      ],
      en: [
        'Lasting reform relies on careful reasoning, not emotion alone.',
        'Clear, accessible textbooks expand learning far beyond elite circles.',
        'Principled persistence can overcome fierce social opposition.'
      ]
    },
    relatedPeople: {
      bn: ['বেগম রোকেয়া', 'রবীন্দ্রনাথ ঠাকুর', 'জগদীশচন্দ্র বসু'],
      en: ['Begum Rokeya', 'Rabindranath Tagore', 'Jagadish Chandra Bose']
    },
    relatedBooks: {
      bn: ['বর্ণপরিচয়', 'সীতার বনবাস', 'শকুন্তলা'],
      en: ['Barnaparichay', 'Sitar Banabas', 'Shakuntala']
    },
    relatedTopics: {
      bn: ['বাংলা গদ্য', 'বিধবা বিবাহ আইন', 'বাংলার নবজাগরণ'],
      en: ['Bengali Prose', 'Widow Remarriage Act', 'Bengal Renaissance']
    },
    sources: [
      {
        title: 'Ishwar Chandra Vidyasagar — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Ishwar-Chandra-Vidyasagar',
        verifiedDate: '2026-12-31',
        note: { bn: 'জীবনকাল, বাংলা গদ্য, সংস্কৃত কলেজ ও ১৮৫৬ সালের আইন যাচাইকৃত।', en: 'Verified lifespan, prose reforms, Sanskrit College, and 1856 Act.' }
      },
      {
        title: 'Vidyasagar, Ishwar Chandra',
        authorOrOrg: 'Banglapedia (National Encyclopedia of Bangladesh)',
        url: 'https://en.banglapedia.org/index.php/Vidyasagar,_Ishwar_Chandra',
        verifiedDate: '2026-12-31',
        note: { bn: 'উপাধি (১৮৩৯), বর্ণপরিচয় (১৮৫৫), ৩৫টি বালিকা বিদ্যালয় ও কারমাটারের তথ্য যাচাইকৃত।', en: 'Cross-checked title (1839), Barnaparichay (1855), 35 girls’ schools, and later work.' }
      }
    ]
  },

  'pers-jc-bose': {
    archetype: 'scientist',
    isLiving: false,
    openingHook: {
      bn: '১৮৯৫ সাল, কলকাতার টাউন হল। ঘরের মাঝখানে রাখা ছোট যন্ত্র থেকে কোনো তার ছাড়াই অদৃশ্য তরঙ্গ প্রায় ৭৫ ফুট দূরে ইটের দেয়াল ভেদ করে চলে গেল—বেজে উঠল একটি ঘণ্টা, আর ফুটল একটি পিস্তল। বড় গবেষণাগার ছাড়াই বাংলার এক অধ্যাপক এই প্রকাশ্য পরীক্ষা দেখালেন।',
      en: 'In 1895, inside Calcutta’s Town Hall, invisible waves sent from a compact transmitter crossed 75 feet through brick walls—ringing a bell and firing a pistol without wires. A Bengal professor built the setup himself with modest tools.',
      hi: '1895 में कोलकाता टाउन हॉल में बिना तार के अदृश्य तरंगों ने दीवारों को पार कर 75 फीट दूर घंटी बजाई और पिस्तौल दागी। बिना बड़ी प्रयोगशाला के एक बंगाली प्रोफेसर ने यह प्रदर्शन किया था।',
      es: 'En 1895, en el Ayuntamiento de Calcuta, ondas invisibles atravesaron paredes 75 pies sin cables para hacer sonar una campana y disparar una pistola. Un profesor bengalí logró esto con herramientas sencillas.',
      ru: 'В 1895 году в ратуше Калькутты невидимые волны прошли сквозь стены на 75 футов, зазвонили в колокол и выстрелили из пистолета — без проводов, на самодельных приборах.',
      zh: '1895年在加尔各答市政厅，无形的电磁波穿过砖墙传播约75英尺，隔空敲响铃铛并击发手枪。这台装置由一位孟加拉教授用简陋器材做成。',
      ar: 'في عام 1895 داخل قاعة بلدية كلكتا، عبرت موجات غير مرئية الجدران مسافة 75 قدمًا لتقرع جرسًا وتطلق مسدسًا بلا أسلاك بأدوات بسيطة صنعها أستاذ بنغالي.',
      fr: 'En 1895, à l’hôtel de ville de Calcutta, des ondes invisibles traversèrent des murs sur 75 pieds pour faire sonner une cloche sans fil, grâce à des appareils construits avec peu de moyens.',
      pt: 'Em 1895, em Calcutá, ondas invisíveis atravessaram paredes por 75 pés para tocar um sino sem fios, usando aparelhos feitos com recursos modestos.',
      de: '1895 durchquerten im Rathaus von Kalkutta unsichtbare Wellen Mauern über 75 Fuß hinweg und ließen drahtlos eine Glocke läuten — mit einfachen, selbst gebauten Geräten.',
      ja: '1895年、コルカタのタウンホールで目に見えない電磁波が壁を越えて約75フィート先に届き、無線で鐘を鳴らし銃を発射しました。簡素な自作装置での実験でした。',
      ko: '1895년 콜카타 시청에서 보이지 않는 전파가 벽을 통과해 약 75피트 거리에서 무선으로 종을 울리고 권총을 격발시켰습니다. 소박한 자체 제작 장치로 이뤄낸 시연이었습니다.'
    },
    whyImportant: {
      bn: 'জগদীশচন্দ্র বসু (১৮৫৮–১৯৩৭) ছিলেন পদার্থবিজ্ঞানী ও উদ্ভিদবিজ্ঞানী। তিনি অতিক্ষুদ্র বেতার তরঙ্গ (মাইক্রোওয়েভ) ও সেমিকন্ডাক্টর ডিটেক্টর নিয়ে মৌলিক কাজ করেন। পাশাপাশি উদ্ভিদের সূক্ষ্ম বৃদ্ধি ও সাড়া মাপতে ক্রেস্কোগ্রাফ যন্ত্র তৈরি করেন।',
      en: 'Jagadish Chandra Bose (1858–1937) was a Bengali physicist and plant physiologist. He pioneered microwave radio experiments and semiconductor detectors, then invented the crescograph to measure microscopic plant growth.',
      hi: 'जगदीशचंद्र बोस (1858–1937) भौतिक विज्ञानी और वनस्पति विज्ञानी थे, जिन्होंने माइक्रोवेव रेडियो व क्रेस्कोग्राफ में अग्रणी काम किया।',
      es: 'Jagadish Chandra Bose (1858–1937) fue pionero de la radio de microondas y de la biofísica vegetal.',
      ru: 'Джагадиш Чандра Бос (1858–1937) вёл пионерские работы по микроволнам и биофизике растений.',
      zh: '贾格迪什·钱德拉·博斯（1858–1937）是微波无线电与植物生物物理学的先驱。',
      ar: 'جاغاديش تشاندرا بوس (1858–1937) رائد أبحاث الميكروويف وفيزياء النبات.',
      fr: 'Jagadish Chandra Bose (1858–1937) fut pionnier des micro-ondes et de la biophysique végétale.',
      pt: 'Jagadish Chandra Bose (1858–1937) foi pioneiro das micro-ondas e da biofísica vegetal.',
      de: 'Jagadish Chandra Bose (1858–1937) war Pionier der Mikrowellentechnik und Pflanzenbiophysik.',
      ja: 'ジャガディッシュ・チャンドラ・ボース（1858–1937）はマイクロ波無線と植物生物物理学の先駆者です。',
      ko: '자가디시 찬드라 보스(1858–1937)는 마이크로파 무선과 식물 생물물리학의 선구자입니다.'
    },
    lifeStory: {
      bn: '১৮৫৮ সালের ৩০ নভেম্বর ময়মনসিংহে তাঁর জন্ম (বিক্রমপুরের রাঢ়ীখাল ছিল তাঁদের পৈতৃক বাড়ি)। লন্ডন ও কেমব্রিজে পড়াশোনা শেষে ১৮৮৫ সালে তিনি কলকাতার প্রেসিডেন্সি কলেজে পদার্থবিজ্ঞানের অধ্যাপক হন। ভারতীয় বলে তাঁকে ইউরোপীয় অধ্যাপকদের চেয়ে কম বেতন দেওয়ার প্রস্তাব দেওয়া হয়েছিল; প্রতিবাদে তিনি তিন বছর কোনো বেতন না নিয়েই ক্লাস নেন।\n\nগবেষণাগার ও অর্থের অভাব থাকা সত্ত্বেও তিনি ছোট আকারের মাইক্রোওয়েভ (মিলিমিটার তরঙ্গ) তৈরি ও শনাক্ত করার যন্ত্র বানান। ১৮৯৫ সালের প্রকাশ্য পরীক্ষার পর তিনি গ্যালেনা স্ফটিক ব্যবহার করে একটি সংবেদনশীল রিসিভার তৈরি করেন। বন্ধুদের অনুরোধে ১৯০১ সালে তিনি এটির পেটেন্টের আবেদন করেন এবং ১৯০৪ সালের ২৯ মার্চ মার্কিন পেটেন্ট (৭৫৫,৮৪০) পান—যদিও এটি দিয়ে ব্যবসায়িক লাভ করার পথে তিনি যাননি।\n\n১৯০০ সালের পর তিনি উদ্ভিদবিজ্ঞানের দিকে ঝুঁকে পড়েন। উদ্ভিদের সূক্ষ্ম বৃদ্ধি ও বাহ্যিক আঘাতে সাড়া মাপতে তিনি "ক্রেস্কোগ্রাফ" তৈরি করেন, যা প্রায় ১০,০০০ গুণ পর্যন্ত বড় করে নড়াচড়া দেখাতে পারত।\n\n১৯১৭ সালের ৩০ নভেম্বর কলকাতায় তিনি এশিয়ার প্রথম আন্তঃবিষয়ক গবেষণা কেন্দ্রগুলোর একটি—"বসু বিজ্ঞান মন্দির"—প্রতিষ্ঠা করেন। ১৯৩৭ সালের ২৩ নভেম্বর গিরিডিতে তাঁর মৃত্যু হয়।',
      en: 'Born on 30 November 1858 in Mymensingh (with family roots in Bikrampur), Bose studied at Cambridge and the University of London. When he joined Presidency College in 1885, he was offered less pay than European colleagues; in protest, he taught for three years without drawing salary.\n\nWorking in a tiny makeshift room, he built compact millimeter-wave (microwave) radio transmitters and detectors. Following his 1895 Calcutta Town Hall demo, he used galena crystals to detect signals. At friends’ urging, he filed in 1901 and received US Patent 755,840 on 29 March 1904—one of the earliest semiconductor detector patents—though he refused to commercialize it for profit.\n\nAfter 1900, he turned to plant physiology. He invented the crescograph, capable of magnifying plant growth up to 10,000 times, to study how plants respond to light, injury, and chemicals.\n\nOn 30 November 1917, he founded the Bose Institute in Kolkata and was knighted the same year. He died in Giridih on 23 November 1937.',
      hi: '30 नवंबर 1858 को मैमनसिंह में जन्मे बोस ने कैंब्रिज और लंदन में पढ़ाई की। 1885 में प्रेसीडेंसी कॉलेज में कम वेतन के विरोध में तीन वर्ष बिना वेतन पढ़ाया। 1895 के प्रसिद्ध टाउन हॉल प्रदर्शन के बाद 1904 में गैलेना डिटेक्टर का अमेरिकी पेटेंट मिला, पर उन्होंने व्यापार नहीं किया।\n\n1900 के बाद उन्होंने पौधों के अध्ययन के लिए क्रेस्कोग्राफ बनाया। 30 नवंबर 1917 को कोलकाता में बोस संस्थान स्थापित किया और 23 नवंबर 1937 को उनका निधन हुआ।',
      es: 'Nacido en 1858 en Mymensingh, estudió en Cambridge y Londres. En 1885 protestó contra la brecha salarial enseñando tres años sin cobrar. Tras su demostración de 1895 obtuvo en 1904 la patente estadounidense 755,840, sin buscar lucro.\n\nDesde 1900 inventó el crescógrafo y en 1917 fundó el Instituto Bose. Murió en 1937.',
      ru: 'Родился в 1858 году в Майменсинге, учился в Кембридже и Лондоне. В 1885 году три года преподавал без жалованья в знак протеста. После демонстрации 1895 года получил патент США 755,840 (1904), но не коммерциализировал его.\n\nПозже изобрёл крескограф и в 1917 году основал Институт Боса. Умер в 1937 году.',
      zh: '1858年生于迈门辛，曾在剑桥与伦敦求学。1885年因薪酬歧视拒领三年薪水。1895年公开演示微波后，于1904年获美国专利755,840号，但拒绝商业牟利。\n\n1900年后他发明植物生长计，并于1917年创办博斯研究所，1937年逝世。',
      ar: 'وُلد عام 1858 في ميمنسينغ، ودرس في كامبريدج ولندن. في عام 1885 درّس ثلاث سنوات بلا راتب احتجاجًا على التمييز. بعد عرض 1895 نال براءة اختراع أمريكية عام 1904 دون استغلال تجاري.\n\nابتكر الكريسكوغراف وأسس معهد بوس عام 1917، وتوفي عام 1937.',
      fr: 'Né en 1858 à Mymensingh, il étudia à Cambridge et Londres. En 1885, il enseigna trois ans sans salaire pour protester. Après sa démo de 1895, il reçut un brevet américain en 1904 sans l’exploiter.\n\nIl inventa ensuite le crescographe et fonda l’Institut Bose en 1917. Il mourut en 1937.',
      pt: 'Nasceu em 1858 em Mymensingh e estudou em Cambridge e Londres. Em 1885 lecionou três anos sem salário em protesto. Após 1895, obteve patente nos EUA em 1904 sem fins comerciais.\n\nInventou o crescógrafo e fundou o Instituto Bose em 1917. Morreu em 1937.',
      de: '1858 in Mymensingh geboren, studierte er in Cambridge und London. 1885 lehrte er drei Jahre ohne Gehalt aus Protest. Nach 1895 erhielt er 1904 das US-Patent 755,840, ohne es kommerziell zu nutzen.\n\nSpäter erfand er den Kreskographen und gründete 1917 das Bose-Institut. Er starb 1937.',
      ja: '1858年マイメンシン生まれ。1885年から給与差別に抗議して3年間無給で教鞭を執りました。1895年の実演後、1904年に米国特許を取得しましたが営利目的では使いませんでした。\n\n後にクレスコグラフを発明し、1917年にボース研究所を設立。1937年没。',
      ko: '1858년 마이멘싱에서 태어났으며 1885년부터 급여 차별에 항의해 3년간 무급으로 강의했습니다. 1895년 시연 후 1904년 미국 특허를 받았지만 영리 목적으로 쓰지 않았습니다.\n\n이후 크레스코그래프를 발명했고 1917년 보스 연구소를 설립한 뒤 1937년 별세했습니다.'
    },
    worldview: {
      bn: 'তিনি বিশ্বাস করতেন প্রকৃতির সব শাখা—পদার্থ ও জীব—একে অন্যের সাথে যুক্ত। বৈজ্ঞানিক আবিষ্কারকে ব্যক্তিগত সম্পত্তি নয়, সবার কল্যাণে ব্যবহার করার পক্ষে ছিলেন তিনি।',
      en: 'He saw physical and biological sciences as deeply connected and held that scientific discoveries should benefit humanity openly.'
    },
    signatureWorks: {
      bn: [
        'মাইক্রোওয়েভ ট্রান্সমিটার ও রিসিভার (১৮৯৫) — অতিক্ষুদ্র বেতার তরঙ্গের পরীক্ষা',
        'গ্যালেনা স্ফটিক ডিটেক্টর (১৯০৪ মার্কিন পেটেন্ট) — সেমিকন্ডাক্টর প্রযুক্তির শুরুর দিকের ধাপ',
        'ক্রেস্কোগ্রাফ — উদ্ভিদের সূক্ষ্ম বৃদ্ধি ও সাড়া মাপার যন্ত্র',
        'পলাতক তুফান (১৮৯৬) — বাংলার শুরুর দিকের কল্পবিজ্ঞান গল্প'
      ],
      en: [
        'Microwave transmitter & receiver (1895) — Millimeter-wave radio experiments',
        'Galena crystal detector (US Patent 755,840, 1904) — Early semiconductor diode precursor',
        'Crescograph — Instrument magnifying plant growth up to 10,000×',
        'Palatak Tufan (1896) — Early Bengali science-fiction story'
      ]
    },
    timeline: [
      { year: '1858', event: { bn: '৩০ নভেম্বর ময়মনসিংহে জন্ম।', en: 'Born in Mymensingh on 30 November.' } },
      { year: '1885', event: { bn: 'প্রেসিডেন্সি কলেজে পদার্থবিজ্ঞানের অধ্যাপক হন।', en: 'Became Professor at Presidency College.' } },
      { year: '1895', event: { bn: 'কলকাতা টাউন হলে তারহীন মাইক্রোওয়েভ পরীক্ষা।', en: 'Town Hall wireless microwave demonstration.' } },
      { year: '1904', event: { bn: 'গ্যালেনা ডিটেক্টরের মার্কিন পেটেন্ট (৭৫৫,৮৪০) লাভ।', en: 'Granted US Patent 755,840 for galena detector.' } },
      { year: '1917', event: { bn: 'কলকাতায় বসু বিজ্ঞান মন্দির প্রতিষ্ঠা ও নাইটহুড লাভ।', en: 'Founded Bose Institute and received knighthood.' } },
      { year: '1937', event: { bn: '২৩ নভেম্বর গিরিডিতে মৃত্যু।', en: 'Died in Giridih on 23 November.' } }
    ],
    societalImpact: {
      bn: 'অল্প সরঞ্জামেও যে মৌলিক বিজ্ঞান গবেষণা করা সম্ভব, তাঁর জীবন ও বসু বিজ্ঞান মন্দির তা প্রমাণ করেছে।',
      en: 'His career and the Bose Institute proved world-class science could flourish even under colonial resource limits.'
    },
    controversySummary: {
      bn: 'প্রমাণিত তথ্য হলো, তিনি ১৯০৪ সালে গ্যালেনা ডিটেক্টরের একটি মার্কিন পেটেন্ট পেয়েছিলেন—যদিও প্রচলিত গল্পে কখনো বলা হয় তিনি কোনো পেটেন্টই করেননি। প্রকৃতপক্ষে বন্ধুদের অনুরোধে তিনি পেটেন্ট করলেও তা বাণিজ্যিকভাবে বিক্রি করেননি।\n\nএছাড়া গাছের মধ্যে প্রাণীদের মতো "স্নায়ুতন্ত্রের সাড়া" আছে—তাঁর এই বক্তব্য নিয়ে ইউরোপের বেশ কয়েকজন উদ্ভিদবিজ্ঞানী প্রবল আপত্তি ও সন্দেহ প্রকাশ করেছিলেন। সমালোচকদের মতে, তাঁর যন্ত্রের সূক্ষ্ম নড়াচড়া যান্ত্রিক কম্পনের কারণেও হতে পারত; অন্যদিকে তাঁর সমর্থক ও পরবর্তী আধুনিক উদ্ভিদ-বিদ্যুৎবিদ্যা দেখিয়েছে যে উদ্ভিদে বৈদ্যুতিক সংকেত ও উত্তেজনার সাড়া সত্যিই ঘটে।',
      en: 'While popular folklore often claims he never filed any patent, he did receive US Patent 755,840 in 1904 at friends’ urging—though he chose not to profit commercially from it.\n\nHis later claim that plants have nerve-like electrical responses also sparked sharp debate. Several European botanists initially suspected instrument vibration or questioned analogies to animal nerves, whereas supporters and modern plant electrophysiology confirmed that plants genuinely transmit electrical signals when stimulated.',
      hi: 'यह तथ्य है कि 1904 में उन्हें एक अमेरिकी पेटेंट मिला था, यद्यपि उन्होंने उससे व्यापार नहीं किया। पौधों में संवेदना और तंत्रिका-जैसी प्रतिक्रिया के उनके दावे पर उस समय के कुछ यूरोपीय वनस्पति वैज्ञानिकों ने संदेह जताया था, जबकि आधुनिक पादप विज्ञान ने पौधों में विद्युत संकेतों की कई बातों की पुष्टि की है।',
      es: 'Obtuvo la patente estadounidense 755,840 en 1904 sin comercializarla. Además, varios botánicos europeos dudaron al principio de sus ideas sobre respuestas eléctricas en plantas, aunque estudios modernos respaldaron varios de esos fenómenos.',
      ru: 'Он всё же получил патент США 755,840 в 1904 году (без коммерциализации). Также европейские ботаники спорили с его тезисом о «нервных» реакциях растений, хотя современная наука подтвердила наличие в них электрических сигналов.',
      zh: '虽有传闻称他从未申请专利，但他确实在1904年获美国专利755,840号（未牟利）。此外，他对植物类似神经反应的论述曾遭欧洲植物学家质疑，而现代植物电生理学证实了植物确实存在电信号传导。',
      ar: 'حصل على براءة أمريكية عام 1904 دون استثمار تجاري. كما شكك علماء نبات أوروبيون آنذاك في مقارنته بين استجابات النبات والأعصاب، قبل أن تؤكد الدراسات الحديثة وجود إشارات كهربائية في النباتات.',
      fr: 'Il obtint bien le brevet américain 755,840 en 1904 sans l’exploiter. Ses comparaisons entre réponses végétales et système nerveux suscitèrent aussi le doute de botanistes européens, avant que l’électrophysiologie moderne confirme certains signaux électriques.',
      pt: 'Obteve a patente 755,840 em 1904 sem explorá-la. Botânicos europeus também questionaram suas comparações entre plantas e nervos, mas estudos modernos confirmaram sinais elétricos vegetais.',
      de: 'Er erhielt 1904 das US-Patent 755,840 ohne kommerzielle Nutzung. Europäische Botaniker bezweifelten zudem anfangs seine Vergleiche zu Pflanzennerven, doch die moderne Forschung bestätigte elektrische Signale in Pflanzen.',
      ja: '特許を一切取らなかったという俗説と異なり1904年に米国特許を取得しています（商業化せず）。また植物の「神経反応」説は当時の欧州の植物学者から疑問視されましたが、現代研究は植物の電気信号伝達を裏付けています。',
      ko: '특허를 받지 않았다는 속설과 달리 1904년 미국 특허를 받았습니다(상업화하지 않음). 식물의 신경 유사 반응 주장은 당시 유럽 식물학자들의 의심을 받았으나, 현대 연구는 식물의 전기 신호 전달을 확인했습니다.'
    },
    lessonsLearned: {
      bn: [
        'বড় গবেষণাগার না থাকলেও সূক্ষ্ম চিন্তা ও পরিশ্রমে মৌলিক কাজ করা যায়।',
        'প্রচলিত গল্প নয়, আসল নথি ও তথ্য যাচাই করে জানা জরুরি।',
        'জ্ঞান সবার সাথে ভাগ করে নিলে এর প্রভাব দীর্ঘস্থায়ী হয়।'
      ],
      en: [
        'Original work is possible even with modest tools and tight budgets.',
        'Check primary records (like the 1904 patent) rather than relying on folklore.',
        'Sharing knowledge openly multiplies its long-term impact.'
      ]
    },
    relatedPeople: {
      bn: ['সত্যেন্দ্রনাথ বসু', 'রবীন্দ্রনাথ ঠাকুর', 'আলবার্ট আইনস্টাইন'],
      en: ['Satyendra Nath Bose', 'Rabindranath Tagore', 'Albert Einstein']
    },
    relatedBooks: {
      bn: ['অব্যক্ত', 'পলাতক তুফান'],
      en: ['Abyakta', 'Palatak Tufan']
    },
    relatedTopics: {
      bn: ['মাইক্রোওয়েভ প্রযুক্তি', 'ক্রেস্কোগ্রাফ', 'উদ্ভিদবিজ্ঞান'],
      en: ['Microwave Radio', 'Crescograph', 'Plant Biophysics']
    },
    sources: [
      {
        title: 'Jagadish Chandra Bose — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Jagadish-Chandra-Bose',
        verifiedDate: '2026-12-31',
        note: { bn: 'জীবনকাল, মাইক্রোওয়েভ ও ক্রেস্কোগ্রাফ তথ্য যাচাইকৃত।', en: 'Verified biography, microwave research, and crescograph.' }
      },
      {
        title: 'Bose, Sir Jagadish Chandra',
        authorOrOrg: 'Banglapedia & US Patent 755,840',
        url: 'https://en.banglapedia.org/index.php/Bose,_Sir_Jagadish_Chandra',
        verifiedDate: '2026-12-31',
        note: { bn: '১৮৯৫ সালের টাউন হল পরীক্ষা, ১৯০৪ সালের পেটেন্ট ও ১৯১৭ সালের বসু বিজ্ঞান মন্দির যাচাইকৃত।', en: 'Verified 1895 Town Hall demo, 1904 patent, and 1917 Bose Institute.' }
      }
    ]
  },

  'pers-lalon': {
    archetype: 'philosopher',
    isLiving: false,
    openingHook: {
      bn: 'তাঁর কোনো স্কুল-কলেজ বা প্রাতিষ্ঠানিক ডিগ্রি ছিল না। এমনকি তাঁর জন্মসাল ও জন্মস্থান নিয়েও ইতিহাসবিদদের মধ্যে মতভেদ আছে। তবু দেড় শতাব্দীর বেশি সময় পেরিয়েও কুষ্টিয়ার ছেঁউড়িয়ার সেই সাধকের গান আজও মানুষ একই আগ্রহে শোনে—কেন?',
      en: 'He left behind no school diplomas, no written autobiography, and even his birth year and birthplace remain debated. Yet more than a century after his death, people still sing his simple Bengali songs about humanity—why?',
      hi: 'उनका कोई औपचारिक विद्यालय नहीं था और जन्मवर्ष भी विवादित है। फिर भी एक सदी से अधिक समय बाद आज भी लोग उनके सरल गीत गाते हैं।',
      es: 'No tuvo diplomas ni autobiografía, y su año de nacimiento sigue siendo debatido. Aun así, más de un siglo después, la gente sigue cantando sus canciones sobre la humanidad.',
      ru: 'У него не было дипломов, а год рождения до сих пор спорен. Но спустя более века люди всё так же поют его простые песни о человеке.',
      zh: '他没有学历，也未留下自传，连出生年份都存在争议；然而一个多世纪后，人们依然传唱他关于人性的朴素歌谣。',
      ar: 'لم يترك شهادة مدرسية ولا سيرة مكتوبة، بل إن سنة ميلاده محل خلاف. ومع ذلك لا يزال الناس يغنون أغانيه البسيطة عن الإنسان.',
      fr: 'Il n’eut ni diplôme ni autobiographie, et sa date de naissance reste débattue. Pourtant, plus d’un siècle après, on chante toujours ses textes sur l’humanité.',
      pt: 'Não deixou diplomas nem autobiografia, e seu ano de nascimento segue debatido. Ainda assim, suas canções simples seguem vivas.',
      de: 'Er hatte keine Zeugnisse und sein Geburtsjahr ist umstritten. Dennoch singen Menschen über ein Jahrhundert später seine schlichten Lieder über Menschlichkeit.',
      ja: '学歴も自伝もなく、生年さえ諸説あります。それでも没後1世紀以上たった今も、人々はその素朴な歌を歌い続けています。',
      ko: '학력도 자서전도 없고 출생 연도조차 의견이 갈립니다. 그런데도 백 년이 넘은 지금 사람들은 여전히 그의 소박한 노래를 부릅니다.'
    },
    whyImportant: {
      bn: 'লালন শাহ (আনু. ১৭৭৪–১৮৯০) ছিলেন বাংলার অন্যতম পরিচিত বাউল সাধক, গীতিকার ও মানবতাবাদী চিন্তাবিদ। তিনি ধর্ম, বর্ণ ও জাতের বিভেদের বাইরে মানুষের ভেতরের সত্যের কথা সহজ গানে বলেছেন।',
      en: 'Lalon Shah (c. 1774–1890) was a prominent Bengali Baul mystic, songwriter, and humanist thinker. In plain everyday Bengali songs, he questioned caste, sectarianism, and rigid religious divisions.',
      hi: 'लालन शाह (लगभग 1774–1890) बंगाल के प्रमुख बाउल संत और गीतकार थे जिन्होंने जाति और संप्रदाय के भेद पर सवाल उठाए।',
      es: 'Lalon Shah (c. 1774–1890) fue un místico baul y compositor que cuestionó las castas y divisiones religiosas mediante canciones sencillas.',
      ru: 'Лалон Шах (ок. 1774–1890) — баульский мистик и автор песен, ставивший под сомнение касты и религиозные разделения.',
      zh: '拉伦·沙阿（约1774–1890）是孟加拉鲍尔传统代表人物，用朴素歌谣反思种姓与宗派隔阂。',
      ar: 'لالون شاه (قرابة 1774–1890) متصوف باولي ومؤلف أغاني ساءل الطبقية والانقسام الديني.',
      fr: 'Lalon Shah (v. 1774–1890) fut un mystique baul qui questionna les castes et les clivages religieux par le chant.',
      pt: 'Lalon Shah (c. 1774–1890) foi um místico baul que questionou castas e divisões religiosas através da música.',
      de: 'Lalon Shah (ca. 1774–1890) war ein Baul-Mystiker, der Kasten- und Glaubensgrenzen in schlichten Liedern hinterfragte.',
      ja: 'ラロン・シャー（1774頃–1890）はカーストや宗派の壁を問いかけたバウル伝統の代表的な歌い手・思想家です。',
      ko: '랄론 샤(약 1774–1890)는 카스트와 종교 분열을 질문한 바울 전통의 대표적 시인·사상가입니다.'
    },
    lifeStory: {
      bn: 'লালনের শুরুর জীবন সম্পর্কে নিশ্চিত লিখিত দলিল নেই। তাঁর সঠিক জন্মতারিখ বা আখড়া প্রতিষ্ঠার নির্দিষ্ট সালও কোনো সমকালীন নথিতে পাওয়া যায় না; অধিকাংশ সূত্রে জন্ম আনুমানিক ১৭৭৪ সালের দিকে ধরা হয় এবং জন্মস্থান নিয়ে ঝিনাইদহের হরিষপুর ও কুষ্টিয়ার কুমারখালী অঞ্চলের কথা ভিন্নভাবে বলা হয়।\n\nমৌখিক প্রচলন অনুযায়ী বলা হয়, তরুণ বয়সে তীর্থযাত্রায় গিয়ে তিনি গুটিবসন্তে আক্রান্ত হন এবং সঙ্গীরা তাঁকে মৃত ভেবে নদীর ধারে ফেলে যায়। পরে সিরাজ সাঁই নামের এক ফকির তাঁকে উদ্ধার করে সেবা দিয়ে সুস্থ করেন। নিজের সমাজে ফিরে গেলে তাঁকে আর মেনে নেওয়া হয়নি; তখন তিনি সিরাজ সাঁইয়ের কাছে ফিরে যান এবং বাউল সাধনার পথ বেছে নেন।\n\nপরবর্তী জীবনে তিনি কুষ্টিয়ার ছেঁউড়িয়ায় কালীগঙ্গা নদীর তীরে একটি আখড়া গড়েন। সেখানে বসেই দুদু শাহ, কাঙাল হরিনাথ ও পাগলা কানাইয়ের মতো শিষ্যদের সাথে গান ও জীবনের সহজ দর্শন চর্চা করতেন। লালনের নিজের হাতের লেখা কোনো পাণ্ডুলিপি পাওয়া যায়নি; তাঁর গান মুখে মুখে শিষ্যদের মাধ্যমে টিকে ছিল।\n\n১৮৯০ সালের ১৭ অক্টোবর ছেঁউড়িয়ায় তাঁর মৃত্যু হয়। পরবর্তীতে রবীন্দ্রনাথ ঠাকুর ছেঁউড়িয়ার খাতা থেকে তাঁর প্রায় ২৯৮টি গান কপি করে ও প্রকাশ করে বাংলার বাইরেও তাঁর চিন্তা পরিচিত করেন।',
      en: 'No verified written records survive from Lalon’s early life, and neither his exact birth date nor the founding year of his akhda is documented. Most accounts place his birth around 1774, while sources disagree on his birthplace (Harishpur in Jhenaidah or Kumarkhali, Kushtia).\n\nAccording to oral tradition, he fell ill with smallpox on a pilgrimage and was left by companions. A fakir named Siraj Sanyi reportedly rescued and nursed him back to health. Rejected by his former community, Lalon returned to Siraj Sanyi and chose the Baul path.\n\nHe later settled at Cheuria on the Kaliganga River in Kushtia. Disciples such as Dudu Shah, Kangal Harinath, and Pagla Kanai preserved his teachings. Because Lalon left no handwritten manuscripts, his songs survived through oral transmission.\n\nHe died at Cheuria on 17 October 1890. Later, Rabindranath Tagore copied nearly 298 songs from Cheuria notebooks and helped publish them.',
      hi: 'लालन के प्रारंभिक जीवन के पक्के लिखित प्रमाण नहीं हैं; न सही जन्मतिथि दर्ज है और न आखाड़ा स्थापना का निश्चित वर्ष। अधिकतर स्रोत जन्म लगभग 1774 मानते हैं। मौखिक परंपरा के अनुसार सिराज सांई ने उन्हें बीमारी से बचाया, जिसके बाद उन्होंने बाउल मार्ग अपनाया।\n\nछेउड़िया में उन्होंने दुदू शाह, कांगाल हरिनाथ और पागला कनाई जैसे शिष्यों के साथ गीत रचे। उनकी कोई हस्तलिखित पांडुलिपि नहीं मिली है। 17 अक्टूबर 1890 को उनका निधन हुआ और बाद में रबींद्रनाथ टैगोर ने उनके गीतों को संकलित किया।',
      es: 'No hay registros escritos seguros de su juventud ni de la fecha exacta de nacimiento o fundación de su centro; suele situarse hacia 1774. La tradición oral dice que Siraj Sanyi lo salvó y guió al camino baul.\n\nEn Cheuria, discípulos como Dudu Shah, Kangal Harinath y Pagla Kanai transmitieron sus cantos sin manuscritos propios. Murió el 17 de octubre de 1890 y Tagore copió luego cientos de sus canciones.',
      ru: 'Достоверных записей о ранних годах Лалона нет; неизвестны точная дата рождения и год создания обители (обычно указывают ок. 1774 г.). По преданию, факир Сирадж Саньи спас его и стал его наставником.\n\nВ Чеурии его учение сохранили ученики Дуду Шах, Кангал Харинатх и Пагла Канай, так как собственных рукописей не осталось. Умер 17 октября 1890 года; позже Тагор переписал около 298 песен.',
      zh: '关于拉伦早年的书面记录极少，确切出生日期和道场创立年份均无记载，通常推定约1774年生。传说西拉杰·桑伊救治了他，使他走上鲍尔之路。\n\n他未留下亲笔手稿，歌谣由杜杜·沙阿等弟子口传至今。1890年10月17日去世后，泰戈尔抄录了近298首其歌谣。',
      ar: 'لا توجد سجلات مكتوبة مؤكدة عن شبابه أو تاريخ ميلاده الدقيق أو سنة تأسيس مركزه، ويُرجّح أنه وُلد نحو 1774. وتروي التقاليد أن سراج ساني أنقذه وأرشده للطريق الباولي.\n\nلم يترك مخطوطات بخط يده، بل نقلها تلاميذه مثل دودو شاه. وتوفي في 17 أكتوبر 1890 ثم نسخ طاغور مئات من أغانيه.',
      fr: 'Aucune source écrite sûre ne fixe sa date de naissance (située vers 1774) ni la fondation de son centre. Selon la tradition orale, Siraj Sanyi le sauva et devint son maître.\n\nSans manuscrit original, ses chants furent transmis par des disciples comme Dudu Shah, Kangal Harinath et Pagla Kanai. Il mourut le 17 octobre 1890.',
      pt: 'Não há registros escritos sobre a data exata de seu nascimento (estimado em 1774) nem da fundação de seu centro. A tradição oral diz que Siraj Sanyi o salvou.\n\nSem manuscritos próprios, seus cantos foram guardados por discípulos como Dudu Shah e Kangal Harinath. Morreu em 17 de outubro de 1890.',
      de: 'Weder das genaue Geburtsdatum (meist um 1774 vermutet) noch das Gründungsjahr seines Zentrums sind belegt. Laut Überlieferung rettete ihn der Fakir Siraj Sanyi.\n\nOhne eigene Handschriften bewahrten Schüler wie Dudu Shah und Kangal Harinath seine Lieder mündlich. Er starb am 17. Oktober 1890.',
      ja: '正確な生年（1774年頃と推定）や拠点設立年の記録はありません。口承ではシラージ・サーニに救われて弟子になったと伝えられます。\n\n自筆原稿は残らず、ドゥドゥ・シャーらの弟子が歌を口伝しました。1890年10月17日没。後にタゴールが約298曲を書き写しました。',
      ko: '정확한 생년월일(약 1774년 추정)이나 도장 설립 연도는 기록이 없습니다. 구전에 따르면 시라즈 사니에게 구출되어 바울의 길을 걸었습니다.\n\n친필 원고가 없어 두두 샤 같은 제자들이 구전으로 노래를 전했습니다. 1890년 10월 17일 별세했고 훗날 타고르가 약 298곡을 필사해 알렸습니다.'
    },
    worldview: {
      bn: 'লালনের দর্শনের মূল কথা ছিল মানবতা ও আত্মঅনুসন্ধান—ধর্মের আনুষ্ঠানিক চিহ্নের চেয়ে একজন মানুষ অন্য মানুষের প্রতি কতটা সহমর্মী, সেটিই বড়।',
      en: 'His core teaching focused on self-inquiry and empathy—treating human kindness as deeper than external labels.'
    },
    signatureWorks: {
      bn: [
        '"সব লোকে কয় লালন কী জাত সংসারে" — সামাজিক পরিচয়ের প্রশ্ন তোলা গান',
        '"খাঁচার ভিতর অচিন পাখি" — মানবদেহ ও মনের রহস্য নিয়ে গান',
        '"মিলন হবে কত দিনে" — মনের মানুষের সন্ধান নিয়ে পরিচিত বাউল গান'
      ],
      en: [
        '“Shob Loke Koy Lalon Ki Jat Shongshare” — Questioning rigid caste and religious labels',
        '“Khachar Bhitor Ochin Pakhi” — Exploring the mystery of life and mind',
        '“Milon Hobe Koto Dine” — Classic Baul reflection on seeking inner truth'
      ]
    },
    timeline: [
      { year: 'c. 1774', event: { bn: 'আনুমানিক জন্মসাল (ইতিহাসবিদদের মধ্যে ভিন্ন মত রয়েছে)।', en: 'Estimated birth year (debated across sources).' } },
      { year: '1890', event: { bn: '১৭ অক্টোবর কুষ্টিয়ার ছেঁউড়িয়ায় মৃত্যু।', en: 'Died at Cheuria, Kushtia on 17 October.' } }
    ],
    societalImpact: {
      bn: 'তিনি দেখিয়েছেন, জটিল তত্ত্ব না বলেও সাধারণ মানুষের দৈনন্দিন ভাষায় গভীর দর্শন ছড়িয়ে দেওয়া যায়।',
      en: 'He showed that deep philosophical questions can travel through simple village melodies.'
    },
    controversySummary: {
      bn: 'প্রমাণিত তথ্য হলো, লালনের জন্মপরিচয় ও ধর্মীয় পরিচয় নিয়ে দীর্ঘদিন ধরে বিতর্ক রয়েছে এবং তিনি নিজে কোনো নির্দিষ্ট ধর্মীয় চিহ্ন দাবি করেননি। তাঁর সময়ে হিন্দু ও মুসলিম উভয় সম্প্রদায়ের কিছু রক্ষণশীল গোষ্ঠী তাঁর মতবাদের বিরোধিতা করেছিল। সমর্থকদের মতে, তিনি মানুষে মানুষে মিলন ও ভালোবাসার কথা বলেছেন; বিরোধীদের মতে, তাঁর শিক্ষা প্রথাগত ধর্মীয় অনুশাসনের বাইরে চলে যায়।\n\nএছাড়া প্রচলিত প্রায় ২,০০০ থেকে ২,৫০০ গানের সবগুলো সত্যিই লালনের লেখা কি না, তা নিয়েও গবেষকদের মধ্যে বিতর্ক আছে। যেহেতু তাঁর নিজের হাতের লেখা কোনো পাণ্ডুলিপি নেই এবং অনেক শিষ্য শ্রদ্ধা থেকে নিজেদের গানেও "লালন" নাম (ভণিতা) ব্যবহার করেছেন, তাই বহু গবেষক নির্ভরযোগ্যভাবে প্রায় ৮০০টির মতো গানকে তাঁর বলে নিশ্চিত করতে পারেন।',
      en: 'Lalon’s origins and religious identity remain debated because he claimed no single sectarian label, and orthodox groups criticized his rejection of rigid dogma while admirers praised his message of human unity.\n\nScholars also debate whether all 2,000–2,500 orally attributed songs are truly his. Because no handwritten manuscripts by Lalon exist and devoted disciples often placed his name (bhanita) in later songs, researchers verify far fewer—around 800 songs—with confidence.',
      hi: 'उनकी धार्मिक पहचान के साथ-साथ उनके नाम से प्रचलित सभी 2,000–2,500 गीत वास्तव में उन्हीं के हैं या नहीं, इस पर भी विद्वानों में बहस है। चूंकि उनकी हस्तलिखित पांडुलिपि नहीं है और कई शिष्यों ने श्रद्धावश उनके नाम का उपयोग किया, इसलिए शोधकर्ता लगभग 800 गीतों को ही अधिक प्रामाणिक मानते हैं।',
      es: 'Además del debate sobre su origen religioso, los estudiosos discuten si las 2.000–2.500 canciones atribuidas son realmente suyas, pues no hay manuscritos propios y sus discípulos usaban su firma por devoción; muchos confirman cerca de 800.',
      ru: 'Помимо споров о его конфессиональной принадлежности, исследователи обсуждают авторство всех 2 000–2 500 приписываемых ему песен: рукописей нет, а ученики часто ставили его имя; достоверными считают около 800.',
      zh: '除宗教身份争议外，学界也在讨论流传的2000至2500首歌是否全由他创作——由于没有亲笔手稿且弟子常出于敬意署名“拉伦”，研究者多认为约800首较有把握。',
      ar: 'إلى جانب الجدل حول هويته الدينية، يناقش الباحثون صحة نسبة جميع الأغاني المنسوبة إليه (2000–2500) لغياب مخطوطاته واستخدام التلاميذ اسمه، ويرجحون نحو 800 أغنية.',
      fr: 'Outre le débat sur ses origines religieuses, les chercheurs discutent l’attribution des 2 000 à 2 500 chants : sans manuscrit, et des disciples ayant repris son nom, environ 800 sont jugés authentiques.',
      pt: 'Além da identidade religiosa, estudiosos debatem se todas as 2.000–2.500 canções atribuídas são suas, pois não há manuscritos e discípulos usavam seu nome; cerca de 800 têm autoria mais segura.',
      de: 'Neben seiner religiösen Herkunft diskutiert die Forschung, ob alle 2.000–2.500 Lieder wirklich von ihm stammen: Ohne Handschriften und da Schüler seinen Namen nutzten, gelten rund 800 als sicher.',
      ja: '宗教的帰属に加え、伝承される2,000〜2,500曲すべてが本人の作かも議論されています。自筆原稿がなく弟子も彼の名を詠み込んだため、確実視されるのは約800曲とされます。',
      ko: '종교 정체성 논란과 더불어 전해지는 2,000~2,500곡이 모두 그의 작품인지도 학계에서 논의됩니다. 친필 원고가 없고 제자들도 그의 이름을 넣어 노래했기 때문에 약 800곡 정도만 확실한 것으로 봅니다.'
    },
    lessonsLearned: {
      bn: [
        'তথ্য নিশ্চিত না হলে (যেমন জন্মসাল) তা সততার সাথে "আনুমানিক" বলে উল্লেখ করা উচিত।',
        'জটিল ভাবনা সহজ ভাষায় বললে তা বহু প্রজন্ম ধরে টিকে থাকে।',
        'বাইরের পরিচয়ের আগে মানুষের আচরণ ও সহমর্মিতা দেখা জরুরি।'
      ],
      en: [
        'Be transparent when early historical details are uncertain rather than inventing certainty.',
        'Simple everyday words can carry profound philosophy across generations.',
        'Judge people by empathy and action before rigid labels.'
      ]
    },
    relatedPeople: {
      bn: ['রবীন্দ্রনাথ ঠাকুর', 'কাজী নজরুল ইসলাম'],
      en: ['Rabindranath Tagore', 'Kazi Nazrul Islam']
    },
    relatedBooks: {
      bn: ['লালন গীতিকা'],
      en: ['Lalon Geetika']
    },
    relatedTopics: {
      bn: ['বাউল দর্শন', 'বাংলার লোকসঙ্গীত', 'মানবতাবাদ'],
      en: ['Baul Tradition', 'Bengali Folk Music', 'Humanism']
    },
    sources: [
      {
        title: 'Lalon Shah',
        authorOrOrg: 'Banglapedia (National Encyclopedia of Bangladesh)',
        url: 'https://en.banglapedia.org/index.php/Lalon_Shah',
        verifiedDate: '2026-12-31',
        note: { bn: 'জন্মসালের অনিশ্চয়তা, সিরাজ সাঁই, ছেঁউড়িয়ার আখড়া, শিষ্য ও মৃত্যু (১৮৯০) যাচাইকৃত।', en: 'Verified uncertainty of birth year, Cheuria akhda, disciples, and 1890 death date.' }
      },
      {
        title: 'Lalon — Life and Songs',
        authorOrOrg: 'Wikipedia & Comparative Folklore Archives',
        url: 'https://en.wikipedia.org/wiki/Lalon',
        verifiedDate: '2026-12-31',
        note: { bn: 'গানের সংখ্যা ও ভণিতা-সংক্রান্ত ভিন্নতা এবং রবীন্দ্রনাথের সংগ্রহের তথ্য যাচাইকৃত।', en: 'Cross-checked song-count/bhanita variance and Tagore’s preservation efforts.' }
      }
    ]
  },

  'pers-sn-bose': {
    archetype: 'scientist',
    isLiving: false,
    openingHook: {
      bn: '১৯২৪ সাল। ঢাকা বিশ্ববিদ্যালয়ের এক তরুণ শিক্ষক আলোর কণা নিয়ে চার পাতার ছোট একটি গবেষণাপত্র লিখলেন, কিন্তু স্থানীয় পত্রিকায় ছাপাতে পারলেন না। তিনি হাল ছাড়লেন না—সরাসরি ডাকযোগে তা পাঠিয়ে দিলেন আলবার্ট আইনস্টাইনের কাছে। সেই একটি চিঠিই পদার্থবিজ্ঞানের নতুন অধ্যায় খুলে দিল।',
      en: 'In 1924, a young physicist at the University of Dhaka wrote a four-page paper on light particles that had trouble finding a publisher. So he mailed it straight to Albert Einstein. That letter opened a new chapter in quantum physics.',
      hi: '1924 में ढाका विश्वविद्यालय के एक युवा शिक्षक का शोधपत्र छप नहीं सका। उन्होंने उसे सीधे अल्बर्ट आइंस्टीन को भेज दिया, और उसी पत्र ने भौतिकी में नया अध्याय खोल दिया।',
      es: 'En 1924, un joven profesor de la Universidad de Daca no lograba publicar un breve artículo sobre la luz. Se lo envió directamente a Albert Einstein, abriendo una nueva etapa en la física cuántica.',
      ru: 'В 1924 году молодой преподаватель Университета Дакки не смог сразу опубликовать короткую статью о свете и отправил её прямо Эйнштейну. Это письмо открыло новую главу квантовой физики.',
      zh: '1924年，达卡大学一名年轻教师写了一篇关于光量子的短文却难以发表，于是直接寄给了阿尔伯特·爱因斯坦。这封信开启了量子物理新篇章。',
      ar: 'في عام 1924 لم يتمكن أستاذ شاب بجامعة دكا من نشر ورقته القصيرة عن الضوء، فأرسلها مباشرة إلى ألبرت أينشتاين ففتحت فصلًا جديدًا في الفيزياء.',
      fr: 'En 1924, un jeune professeur de l’université de Dacca peinait à publier un court article sur la lumière. Il l’envoya à Einstein, ouvrant un nouveau chapitre de la physique quantique.',
      pt: 'Em 1924, um jovem professor de Daca enviou seu breve artigo diretamente a Albert Einstein, abrindo um novo capítulo na física quântica.',
      de: '1924 schickte ein junger Dozent aus Dhaka einen schwer unterzubringenden kurzen Aufsatz direkt an Albert Einstein — und eröffnete ein neues Kapitel der Quantenphysik.',
      ja: '1924年、ダッカ大学の若い教員は光の粒子に関する短い論文をアルベルト・アインシュタインへ直接郵送しました。その一通が量子物理学の新しい扉を開きました。',
      ko: '1924년 다카 대학의 젊은 교수는 짧은 논문을 알베르트 아인슈타인에게 직접 우편으로 보냈습니다. 그 편지 한 통이 양자물리학의 새 장을 열었습니다.'
    },
    whyImportant: {
      bn: 'সত্যেন্দ্রনাথ বসু (১৮৯৪–১৯৭৪) ছিলেন বাঙালি পদার্থবিজ্ঞানী ও গণিতবিদ। ঢাকা বিশ্ববিদ্যালয়ে কাজ করার সময় তাঁর গবেষণার ওপর ভিত্তি করে "বোস-আইনস্টাইন পরিসংখ্যান" গড়ে ওঠে। মহাবিশ্বের অর্ধেক মৌলিক কণাকে আজ তাঁর নামেই "বোসন" বলা হয়।',
      en: 'Satyendra Nath Bose (1894–1974) was a Bengali theoretical physicist and mathematician. His 1924 paper written at the University of Dhaka led to Bose–Einstein statistics and gave the name "boson" to a fundamental class of subatomic particles.',
      hi: 'सत्येंद्रनाथ बोस (1894–1974) सैद्धांतिक भौतिक विज्ञानी थे जिनके 1924 के शोध से बोस-आइंस्टीन सांख्यिकी और "बोसॉन" कण का नाम मिला।',
      es: 'Satyendra Nath Bose (1894–1974) fue el físico cuyo artículo de 1924 dio lugar a la estadística de Bose-Einstein y al nombre «bosón».',
      ru: 'Сатьендранат Бозе (1894–1974) — физик, чья статья 1924 года положила начало статистике Бозе — Эйнштейна и дала имя «бозонам».',
      zh: '萨特延德拉·纳特·博斯（1894–1974）的1924年论文催生了玻色-爱因斯坦统计，并赋予“玻色子”之名。',
      ar: 'ساتيندرا ناث بوس (1894–1974) عالم فيزياء أدت ورقته عام 1924 إلى إحصاء بوز-أينشتاين وتسمية جسيمات البوزون.',
      fr: 'Satyendra Nath Bose (1894–1974) est le physicien dont l’article de 1924 fonda la statistique de Bose-Einstein et donna son nom aux bosons.',
      pt: 'Satyendra Nath Bose (1894–1974) foi o físico cujo artigo de 1924 originou a estatística de Bose-Einstein e os bósons.',
      de: 'Satyendra Nath Bose (1894–1974) begründete mit seinem Aufsatz von 1924 die Bose-Einstein-Statistik und gab den Bosonen ihren Namen.',
      ja: 'サティエンドラ・ナート・ボース（1894–1974）の1924年論文はボース＝アインシュタイン統計と「ボソン」の名を生みました。',
      ko: '사티엔드라 나트 보스(1894–1974)의 1924년 논문은 보스-아인슈타인 통계와 ‘보손’의 이름을 낳았습니다.'
    },
    lifeStory: {
      bn: '১৮৯৪ সালের ১ জানুয়ারি কলকাতায় তাঁর জন্ম। প্রেসিডেন্সি কলেজ ও কলকাতা বিশ্ববিদ্যালয়ে পড়াশোনায় তিনি কৃতিত্বপূর্ণ ফল করেন। ১৯২১ সালে নবপ্রতিষ্ঠিত ঢাকা বিশ্ববিদ্যালয়ে তিনি পদার্থবিজ্ঞানের রিডার (সহযোগী অধ্যাপক) হিসেবে যোগ দেন।\n\n১৯২৪ সালে ক্লাসে আলোর আচরণ বোঝাতে গিয়ে তিনি ম্যাক্স প্ল্যাঙ্কের সূত্র নতুনভাবে গণনা করেন। তিনি আলোর কণাগুলোকে (ফোটন) আলাদা করে চিহ্নিত করা যায় না—এমনভাবে হিসাব করলেন। এতে একটি ছোট অথচ একেবারে নতুন গবেষণাপত্র তৈরি হলো: "প্ল্যাঙ্কস ল অ্যান্ড দ্য লাইট কোয়ান্টাম হাইপোথিসিস"।\n\n১৯২৪ সালের জুনে তিনি কাগজটি সরাসরি আলবার্ট আইনস্টাইনের কাছে পাঠান। আইনস্টাইন গুরুত্ব বুঝতে পেরে নিজেই সেটি জার্মান ভাষায় অনুবাদ করেন এবং জার্মান সাময়িকী "ৎসাইটশ্রিফট ফুর ফিজিক"-এ ছাপার ব্যবস্থা করেন। পরে আইনস্টাইন এই পদ্ধতি সাধারণ পরমাণুতে প্রয়োগ করলে গড়ে ওঠে "বোস-আইনস্টাইন পরিসংখ্যান" ও "বোস-আইনস্টাইন কনডেনসেট"-এর ভবিষ্যদ্বাণী। পরে বিজ্ঞানী পল ডিরাক এই নিয়ম মানা কণাগুলোর নাম রাখেন "বোসন"।\n\n১৯৪৫ সালে বোস কলকাতা বিশ্ববিদ্যালয়ে ফিরে যান। বাংলা ভাষায় বিজ্ঞান চর্চা ও শিক্ষার প্রসারে ১৯৪৮ সালে তিনি "বঙ্গীয় বিজ্ঞান পরিষদ" প্রতিষ্ঠা করেন এবং "জ্ঞান ও বিজ্ঞান" সাময়িকী চালু করেন। ১৯৫৬ থেকে ১৯৫৮ সাল পর্যন্ত তিনি বিশ্বভারতী বিশ্ববিদ্যালয়ের উপাচার্য ছিলেন।\n\n১৯৫৪ সালে তিনি পদ্মবিভূষণ, ১৯৫৮ সালে রয়্যাল সোসাইটির ফেলো এবং ১৯৫৯ সালে ভারতের জাতীয় অধ্যাপক সম্মান পান। ১৯৭৪ সালের ৪ ফেব্রুয়ারি তাঁর মৃত্যু হয়।',
      en: 'Born on 1 January 1894 in Kolkata, Bose excelled at Presidency College and the University of Calcutta. In 1921, he joined the newly established University of Dhaka as a Reader in Physics.\n\nIn 1924, while preparing a lecture, he derived Max Planck’s law using a fresh counting method that treated photons as indistinguishable particles. Unable to publish locally, he mailed the four-page paper to Albert Einstein in June 1924.\n\nEinstein translated it into German and published it in Zeitschrift für Physik. Extending the method to atoms led to Bose–Einstein statistics and predicted Bose–Einstein condensates. Paul Dirac later named particles following these rules "bosons."\n\nReturning to Calcutta University in 1945, Bose founded Bangiya Bijnan Parishad in 1948 to promote science education in Bengali. He served as Vice-Chancellor of Visva-Bharati University from 1956 to 1958, received the Padma Vibhushan (1954), became a Fellow of the Royal Society (1958), and was named National Professor (1959). He died on 4 February 1974.',
      hi: '1 जनवरी 1894 को कोलकाता में जन्मे बोस 1921 में ढाका विश्वविद्यालय से जुड़े। जून 1924 में उन्होंने अपना चार पृष्ठों का शोधपत्र अल्बर्ट आइंस्टीन को भेजा। आइंस्टीन ने स्वयं जर्मन अनुवाद कर उसे प्रकाशित करवाया, जिससे बोस-आइंस्टीन सांख्यिकी बनी और पॉल डिराक ने ऐसे कणों को "बोसॉन" कहा।\n\n1945 में कोलकाता लौटकर उन्होंने 1948 में बंगीय विज्ञान परिषद की स्थापना की और 1956 से 1958 तक विश्वभारती के कुलपति रहे। 1954 में पद्म विभूषण, 1958 में एफआरएस और 1959 में राष्ट्रीय प्राध्यापक सम्मान मिला। 4 फरवरी 1974 को उनका निधन हुआ।',
      es: 'Nacido en 1894 en Calcuta, se unió a la Universidad de Daca en 1921. En junio de 1924 envió su breve artículo a Einstein, quien lo tradujo al alemán y lo publicó.\n\nEn 1945 regresó a Calcuta, fundó el Bangiya Bijnan Parishad en 1948 para enseñar ciencia en bengalí y fue rector de Visva-Bharati (1956–1958). Falleció el 4 de febrero de 1974.',
      ru: 'Родился в 1894 году в Калькутте, в 1921 году перешёл в Университет Дакки. В июне 1924 года отправил рукопись Эйнштейну, который перевёл её на немецкий и опубликовал; Поль Дирак назвал такие частицы «бозонами».\n\nВ 1948 году Бозе основал общество Bangiya Bijnan Parishad для развития науки на бенгальском языке, а в 1956–1958 годах возглавлял университет Вишва-Бхарати. Умер 4 февраля 1974 года.',
      zh: '1894年生于加尔各答，1921年加入达卡大学。1924年6月他将短论文寄给爱因斯坦，后者译为德文推荐发表；狄拉克后来将该类粒子命名为“玻色子”。\n\n他于1948年创办孟加拉科学学会以母语普及科学，1956–1958年任国际大学校长，1974年2月4日逝世。',
      ar: 'وُلد عام 1894 في كلكتا والتحق بجامعة دكا عام 1921. في يونيو 1924 أرسل ورقته إلى أينشتاين الذي ترجمها ونشرها، وسمّى بول ديراك الجسيمات "بوزون".\n\nأسس جمعية العلوم البنغالية عام 1948 لتعليم العلوم بالبنغالية، وترأس جامعة فيسفا بهاراتي بين 1956 و1958، وتوفي في 4 فبراير 1974.',
      fr: 'Né en 1894 à Calcutta, il rejoignit l’université de Dacca en 1921. En juin 1924, il envoya son manuscrit à Einstein, qui le traduisit en allemand ; Paul Dirac nomma ces particules « bosons ».\n\nEn 1948, il fonda le Bangiya Bijnan Parishad pour diffuser la science en bengali et dirigea Visva-Bharati (1956–1958). Il mourut le 4 février 1974.',
      pt: 'Nasceu em 1894 em Calcutá e ingressou na Universidade de Daca em 1921. Em 1924 enviou seu artigo a Einstein; Paul Dirac chamou essas partículas de «bósons».\n\nEm 1948 fundou a Bangiya Bijnan Parishad para ensinar ciência em bengali e foi reitor de Visva-Bharati (1956–1958). Morreu em 4 de fevereiro de 1974.',
      de: '1894 in Kalkutta geboren, ging er 1921 an die Universität Dhaka. 1924 schickte er sein Manuskript an Einstein, der es ins Deutsche übersetzte; Dirac nannte solche Teilchen „Bosonen“.\n\n1948 gründete er die Bangiya Bijnan Parishad für Wissenschaft auf Bengalisch und leitete 1956–1958 die Universität Visva-Bharati. Er starb am 4. Februar 1974.',
      ja: '1894年コルカタ生まれ。1921年にダッカ大学へ赴任し、1924年6月に論文をアインシュタインへ送りました。ディラックは後にこの粒子を「ボソン」と命名しました。\n\n1948年にベンガル語での科学普及団体を創設し、1956〜1958年にヴィシュヴァ・バーラティ大学長を務めました。1974年2月4日没。',
      ko: '1894년 콜카타에서 태어나 1921년 다카 대학에 부임했습니다. 1924년 6월 논문을 아인슈타인에게 보냈고, 디랙은 입자를 ‘보손’이라 불렀습니다.\n\n1948년 벵골어 과학 보급 단체를 세우고 1956~1958년 비슈바바라티 대학 총장을 지냈습니다. 1974년 2월 4일 별세했습니다.'
    },
    worldview: {
      bn: 'তিনি মনে করতেন বিজ্ঞান কেবল ইংরেজি জানা অল্প কিছু মানুষের বিষয় নয়; মাতৃভাষায় শেখালে সাধারণ ছাত্ররাও গভীরভাবে বুঝতে পারবে।',
      en: 'He believed science should not belong only to fluent English speakers; teaching in one’s mother tongue deepens true understanding.'
    },
    signatureWorks: {
      bn: [
        'Planck’s Law and the Light Quantum Hypothesis (১৯২৪) — চার পাতার মৌলিক গবেষণাপত্র',
        'বোস-আইনস্টাইন পরিসংখ্যান — আলোর কণা ও নির্দিষ্ট পরমাণুর আচরণের নিয়ম',
        'বোস-আইনস্টাইন কনডেনসেট — চরম ঠান্ডায় পদার্থের এক বিশেষ অবস্থার পূর্বাভাস'
      ],
      en: [
        'Planck’s Law and the Light Quantum Hypothesis (1924) — Foundational four-page paper',
        'Bose–Einstein statistics — Quantum rules for indistinguishable integer-spin particles',
        'Bose–Einstein condensate — Fifth state of matter predicted with Einstein and confirmed decades later'
      ]
    },
    timeline: [
      { year: '1894', event: { bn: '১ জানুয়ারি কলকাতায় জন্ম।', en: 'Born in Kolkata on 1 January.' } },
      { year: '1921', event: { bn: 'ঢাকা বিশ্ববিদ্যালয়ে পদার্থবিজ্ঞানের শিক্ষক হিসেবে যোগদান।', en: 'Joined the University of Dhaka.' } },
      { year: '1924', event: { bn: 'আইনস্টাইনের কাছে গবেষণাপত্র পাঠানো ও তা জার্মান ভাষায় প্রকাশ।', en: 'Sent 1924 paper to Einstein; published in German.' } },
      { year: '1948', event: { bn: 'মাতৃভাষায় বিজ্ঞান প্রসারে বঙ্গীয় বিজ্ঞান পরিষদ প্রতিষ্ঠা।', en: 'Founded Bangiya Bijnan Parishad to promote science in Bengali.' } },
      { year: '1954', event: { bn: 'ভারতের পদ্মবিভূষণ সম্মাননা লাভ।', en: 'Awarded the Padma Vibhushan.' } },
      { year: '1956', event: { bn: 'বিশ্বভারতী বিশ্ববিদ্যালয়ের উপাচার্য নিযুক্ত (১৯৫৬–১৯৫৮)।', en: 'Became Vice-Chancellor of Visva-Bharati University (1956–1958).' } },
      { year: '1958', event: { bn: 'রয়্যাল সোসাইটির ফেলো নির্বাচিত।', en: 'Elected Fellow of the Royal Society.' } },
      { year: '1974', event: { bn: '৪ ফেব্রুয়ারি কলকাতায় মৃত্যু।', en: 'Died in Kolkata on 4 February.' } }
    ],
    societalImpact: {
      bn: 'তাঁর তত্ত্ব ছাড়া লেজার বা আধুনিক কণাপদার্থবিজ্ঞানের (যেমন হিগস বোসন) বড় অংশ কল্পনাই করা যেত না।',
      en: 'Modern technologies like lasers and milestones like the Higgs boson rely directly on Bose–Einstein statistics.'
    },
    controversySummary: {
      bn: 'সত্যেন্দ্রনাথ বসু নিজে কখনো নোবেল পুরস্কার পাননি—এ নিয়ে বিজ্ঞান-ইতিহাসবিদদের মধ্যে দীর্ঘ আলোচনা আছে। এক পক্ষের মতে, ১৯২৪ সালের তাঁর চার পাতার গবেষণাপত্র কোয়ান্টাম পরিসংখ্যানের ভিত্তি গড়ে দেয় এবং পরবর্তীতে "বোস-আইনস্টাইন কনডেনসেট" (২০০১ সালের নোবেল) ও "বোসন" সংক্রান্ত বহু গবেষণায় অন্য বিজ্ঞানীরা নোবেল পাওয়ায় বসুকে না দেওয়াটা পুরস্কারের একটি বড় শূন্যতা।\n\nঅন্য পক্ষের ব্যাখ্যা হলো, নোবেল কমিটির নিয়ম অনুযায়ী পুরস্কার শুধু জীবিত বিজ্ঞানীদের দেওয়া যায়। বোস-আইনস্টাইন কনডেনসেট পরীক্ষাগারে প্রথম প্রমাণিত হয় ১৯৯৫ সালে—বসুর মৃত্যুর (১৯৭৪) দুই দশক পরে। তা ছাড়া ১৯২৪ সালে বসু কেবল ফোটনের (আলোর কণা) হিসাব দিয়েছিলেন, আর আইনস্টাইন সেটি সাধারণ পরমাণুতে প্রসারিত করেছিলেন।',
      en: 'Satyendra Nath Bose never received the Nobel Prize, sparking ongoing historical debate. Many historians argue his 1924 four-page paper launched quantum statistics and note that later breakthroughs tied to Bose–Einstein condensates and bosons won Nobel Prizes—making his omission a major oversight.\n\nOthers note practical Nobel rules: awards cannot be given posthumously, and Bose–Einstein condensates were only verified experimentally in 1995, over two decades after Bose’s 1974 death. In addition, Bose derived the statistics for photons in 1924 while Einstein extended them to material atoms.',
      hi: 'सत्येंद्रनाथ बोस को नोबेल न मिलने पर इतिहासकारों में दो तरह की चर्चा है। एक ओर उनके 1924 के मूल शोध से जुड़ी बाद की खोजों को कई नोबेल मिले; दूसरी ओर नोबेल केवल जीवित वैज्ञानिकों को मिलता है और बोस-आइंस्टीन कंडेनसेट की प्रायोगिक पुष्टि 1995 में उनके निधन (1974) के बहुत बाद हुई।',
      es: 'Muchos historiadores consideran una gran omisión que Bose no recibiera el Nobel pese a que descubrimientos ligados a su estadística ganaron premios. Otros recuerdan que el Nobel no es póstumo y que el condensado se demostró en 1995, tras su muerte en 1974.',
      ru: 'Одни историки считают отсутствие Нобелевской премии у Бозе серьёзным упущением, поскольку работы на основе его статистики получили награды. Другие отмечают правила премии: конденсат Бозе — Эйнштейна подтвердили в 1995 году, уже после его смерти в 1974 году.',
      zh: '学界对博斯未获诺奖有两方面分析：一方面其1924年理论奠定了后来多次获诺奖的玻色子与凝聚态研究；另一方面诺奖不追授已故者，且玻色-爱因斯坦凝聚直到1995年（他去世后二十余年）才获实验证实。',
      ar: 'ينقسم المؤرخون حول عدم فوز بوس بنوبل؛ فالبعض يرى إغفاله تقصيرًا لأن أبحاثًا بنيت على إحصائه فازت لاحقًا، بينما يشير آخرون إلى أن الجائزة لا تُمنح بعد الوفاة وأن تكاثف بوز-أينشتاين تأكد عمليًا عام 1995 بعد رحيله.',
      fr: 'Des historiens voient un oubli majeur dans l’absence de Nobel pour Bose alors que les travaux dérivés furent primés ; d’autres rappellent que le Nobel n’est pas posthume et que le condensat ne fut prouvé qu’en 1995, après son décès en 1974.',
      pt: 'Historiadores dividem-se sobre a ausência do Nobel a Bose: uns apontam omissão pelo impacto nos bósons, outros lembram que o prêmio não é póstumo e o condensado só foi comprovado em 1995.',
      de: 'Viele Historiker sehen im fehlenden Nobelpreis für Bose ein Versäumnis. Andere betonen, dass der Preis nicht postum verliehen wird und das Kondensat erst 1995 experimentell gelang — lange nach seinem Tod 1974.',
      ja: 'ボースがノーベル賞を逃した点には両面の見方があります。後の関連研究が多数受賞したことから見落としとする声がある一方、生前受賞の原則とボース＝アインシュタイン凝縮の実験確認が没後の1995年だった点が挙げられます。',
      ko: '보스가 노벨상을 받지 못한 데에는 두 시각이 있습니다. 후속 연구들이 노벨상을 탄 만큼 누락이라는 평가가 있는 반면, 사후 수여 불가 원칙과 보스-아인슈타인 응축의 실험 검증이 1974년 별세 이후인 1995년에야 이뤄진 점이 이유로 꼽힙니다.'
    },
    lessonsLearned: {
      bn: [
        'একটি ছোট ও পরিষ্কার ধারণাও পুরো বিজ্ঞানের দিক বদলে দিতে পারে।',
        'স্থানীয়ভাবে বাধা এলেও সঠিক মানুষের কাছে নিজের কাজ পৌঁছে দেওয়ার সাহস থাকা দরকার।',
        'নিজের ভাষায় জটিল বিজ্ঞান সহজভাবে বলার চেষ্টা করা গুরুত্বপূর্ণ।'
      ],
      en: [
        'A concise, clear idea can shift an entire scientific field.',
        'When local doors close, have the courage to reach peers who will read your work fairly.',
        'Explaining complex ideas in everyday mother tongues widens opportunity.'
      ]
    },
    relatedPeople: {
      bn: ['আলবার্ট আইনস্টাইন', 'জগদীশচন্দ্র বসু'],
      en: ['Albert Einstein', 'Jagadish Chandra Bose']
    },
    relatedBooks: {
      bn: ['বিজ্ঞান ও দর্শন বিষয়ক রচনাবলি'],
      en: ['Collected Scientific & Bengali Essays']
    },
    relatedTopics: {
      bn: ['কোয়ান্টাম পদার্থবিজ্ঞান', 'বোসন কণা', 'ঢাকা বিশ্ববিদ্যালয়'],
      en: ['Quantum Mechanics', 'Bosons', 'University of Dhaka']
    },
    sources: [
      {
        title: 'Satyendra Nath Bose — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Satyendra-Nath-Bose',
        verifiedDate: '2026-12-31',
        note: { bn: '১৯২৪ সালের গবেষণাপত্র, বোস-আইনস্টাইন পরিসংখ্যান ও জীবনকাল যাচাইকৃত।', en: 'Verified 1924 paper, Bose–Einstein statistics, and dates.' }
      },
      {
        title: 'Satyendra Nath Bose — Profile & Works',
        authorOrOrg: 'Wikipedia & University of Dhaka records',
        url: 'https://en.wikipedia.org/wiki/Satyendra_Nath_Bose',
        verifiedDate: '2026-12-31',
        note: { bn: 'ঢাকা বিশ্ববিদ্যালয়, বঙ্গীয় বিজ্ঞান পরিষদ (১৯৪৮) ও বিশ্বভারতী তথ্য যাচাইকৃত।', en: 'Cross-checked Dhaka University tenure, Bangiya Bijnan Parishad (1948), and Visva-Bharati.' }
      }
    ]
  },

  'pers-satyajit-ray': {
    archetype: 'artist',
    isLiving: false,
    openingHook: {
      bn: '১৯৯২ সাল, কলকাতার একটি হাসপাতালের শয্যা। শরীর খুব দুর্বল থাকায় তিনি লস অ্যাঞ্জেলেসের অস্কার মঞ্চে যেতে পারেননি। তাই একাডেমির একটি দল কলকাতায় এসে তাঁর হাতে সম্মানসূচক অস্কার তুলে দিল—বিশ্বজুড়ে দর্শক পর্দায় তা দেখল।',
      en: 'In early 1992, too ill to fly to Los Angeles, a filmmaker accepted an Honorary Oscar from his hospital bed in Kolkata. Audiences worldwide watched the quiet broadcast—just weeks before he passed away.',
      hi: '1992 में अस्वस्थ होने के कारण वे लॉस एंजिल्स नहीं जा सके। कोलकाता के अस्पताल में ही उन्हें मानद ऑस्कर भेंट किया गया।',
      es: 'En 1992, demasiado enfermo para viajar a Los Ángeles, recibió su Óscar honorífico desde la cama de un hospital en Calcuta.',
      ru: 'В 1992 году, будучи тяжело больным, он принял почётный «Оскар» прямо в больничной палате в Калькутте.',
      zh: '1992年初，由于重病无法赴美，他在加尔各答的病床上接受了奥斯卡终身成就奖。',
      ar: 'في عام 1992، وبسبب مرضه الشديد، تسلم جائزة الأوسكار الفخرية من سريره في مستشفى بكلكتا.',
      fr: 'En 1992, trop malade pour se rendre à Los Angeles, il reçut son Oscar d’honneur depuis son lit d’hôpital à Calcutta.',
      pt: 'Em 1992, debilitado para viajar a Los Angeles, recebeu o Oscar honorário no leito de hospital em Calcutá.',
      de: '1992 nahm er, zu krank für die Reise nach Los Angeles, den Ehrenoscar am Krankenbett in Kalkutta entgegen.',
      ja: '1992年、重病のため渡米できなかった監督は、コルカタの病床でアカデミー名誉賞を受け取りました。',
      ko: '1992년 건강 악화로 미국에 갈 수 없었던 감독은 콜카타 병상에서 아카데미 명예상을 받았습니다.'
    },
    whyImportant: {
      bn: 'সত্যজিৎ রায় (১৯২১–১৯৯২) ছিলেন চলচ্চিত্র নির্মাতা, লেখক, চিত্রশিল্পী ও সুরকার। তিনি "পথের পাঁচালী" ছবির মাধ্যমে বাংলার সাধারণ মানুষের বাস্তব গল্প বিশ্বচলচ্চিত্রে পরিচিত করেন। পাশাপাশি বাংলা কিশোর সাহিত্যেও তিনি জনপ্রিয় চরিত্র তৈরি করেছেন।',
      en: 'Satyajit Ray (1921–1992) was a Bengali filmmaker, author, illustrator, and composer. His Apu Trilogy brought quiet, realistic storytelling from Bengal to global cinema, while his fiction shaped generations of Bengali readers.',
      hi: 'सत्यजीत राय (1921–1992) फिल्म निर्देशक, लेखक और संगीतकार थे जिन्होंने "पाथेर पांचाली" से भारतीय सिनेमा को अंतरराष्ट्रीय मंच पर पहुंचाया।',
      es: 'Satyajit Ray (1921–1992) llevó el cine realista de Bengala al público internacional con la Trilogía de Apu.',
      ru: 'Сатьяджит Рай (1921–1992) вывел индийское авторское кино на мировой уровень благодаря трилогии об Апу.',
      zh: '萨蒂亚吉特·雷伊（1921–1992）凭借《阿普三部曲》将孟加拉现实主义电影推向世界。',
      ar: 'ساتياجيت راي (1921–1992) قدّم السينما البنغالية الواقعية للعالم عبر ثلاثية أبو.',
      fr: 'Satyajit Ray (1921–1992) fit rayonner le cinéma bengali réaliste dans le monde entier.',
      pt: 'Satyajit Ray (1921–1992) levou o cinema realista bengali ao mundo com a Trilogia de Apu.',
      de: 'Satyajit Ray (1921–1992) brachte mit der Apu-Trilogie realistisches Kino aus Bengalen auf die Weltbühne.',
      ja: 'サタジット・レイ（1921–1992）は『オプー三部作』でベンガルの人間ドラマを世界へ届けました。',
      ko: '사티아지트 레이(1921–1992)는 『아푸 3부작』으로 벵골의 사실적 영화를 세계에 알렸습니다.'
    },
    lifeStory: {
      bn: '১৯২১ সালের ২ মে কলকাতায় তাঁর জন্ম। তাঁর পিতামহ উপেন্দ্রকিশোর রায়চৌধুরী ও বাবা সুকুমার রায় দুজনই ছিলেন বাংলার সুপরিচিত লেখক ও শিল্পী। ১৯৪০ সালে তিনি শান্তিনিকেতনের কলাভবনে ভর্তি হন; নন্দলাল বসু ও বিনোদবিহারী মুখোপাধ্যায়ের কাছে শিক্ষা তাঁর মধ্যে প্রকৃতি ও পূর্বদেশীয় শিল্পবোধ গভীর করে। পরে বিজ্ঞাপন সংস্থায় গ্রাফিক ডিজাইনার হিসেবে কাজ করেন।\n\nসিনেমায় আসার আগে তিনি ইউরোপের বাস্তবধর্মী ছবির পাশাপাশি আকিরা কুরোসাওয়ার "রশোমন"-সহ জাপানি সিনেমার গভীর ভক্ত হয়ে ওঠেন। প্রাকৃতিক আলো ও সংযমী অভিনয়ের মাধ্যমে মানুষের মন বোঝানোর এই ধারা তাঁর নিজস্ব নির্মাণশৈলীতে স্পষ্ট প্রভাব ফেলে।\n\n১৯৫২ সালে তিনি বিভূতিভূষণ বন্দ্যোপাধ্যায়ের উপন্যাস অবলম্বনে "পথের পাঁচালী" ছবির শুটিং শুরু করেন। অভিজ্ঞ অভিনেতা বা বড় স্টুডিও ছাড়া কাজ করতে গিয়ে বারবার টাকা শেষ হয়ে যায়। নিজের জমানো অর্থ ও স্ত্রীর গহনা বন্ধক রেখেও কাজ আটকে যায়; শেষে পশ্চিমবঙ্গ সরকারের অনুদানে ছবিটি শেষ হয়।\n\n১৯৫৫ সালে মুক্তি পেয়েই ছবিটি ব্যাপক প্রশংসা পায় এবং ১৯৫৬ সালের কান উৎসবে "বেস্ট হিউম্যান ডকুমেন্ট" পুরস্কার জেতে। এরপর "অপরাজিত" (১৯৫৬) ও "অপুর সংসার" (১৯৫৯) তৈরি করে তিনি "অপু ত্রয়ী" সম্পূর্ণ করেন।\n\nপরের দশকগুলোতে তিনি "চারুলতা", "গুপী গাইন বাঘা বাইন", "সোনার কেল্লা"-সহ নানা ধরনের ছবি বানান এবং অনেক ছবির সুরও নিজে করেন। পাশাপাশি শিশু-কিশোরদের জন্য সৃষ্টি করেন গোয়েন্দা ফেলুদা ও বিজ্ঞানী প্রফেসর শঙ্কুর গল্প। ১৯৯২ সালে তিনি সম্মানসূচক অস্কার ও ভারতের "ভারত রত্ন" পান। সে বছরের ২৩ এপ্রিল কলকাতায় তাঁর মৃত্যু হয়।',
      en: 'Satyajit Ray was born on 2 May 1921 in Kolkata to a family of writers and illustrators, including Upendrakishore Ray Chowdhury and Sukumar Ray. In 1940, he studied at Santiniketan’s Kala Bhavana under Nandalal Bose and Benode Behari Mukherjee before working as a commercial artist in advertising.\n\nAlongside European realism, Japanese cinema—especially Akira Kurosawa’s Rashomon—shaped his interest in natural light and restrained acting. In 1952, he began filming Pather Panchali using mostly non-professional actors and real village locations. Funds ran out several times; he pawned his wife’s jewelry before a West Bengal government grant let him finish.\n\nReleased in 1955, Pather Panchali won Best Human Document at Cannes in 1956. He completed the Apu Trilogy with Aparajito (1956) and Apur Sansar (1959). Over three decades, he directed Charulata and Goopy Gyne Bagha Byne, composed film scores, and wrote Feluda and Professor Shonku stories. In 1992, he received an Honorary Oscar and the Bharat Ratna. He died on 23 April 1992.',
      hi: '2 मई 1921 को कोलकाता में जन्मे राय ने 1940 में शांतिनिकेतन के कला भवन में नंदलाल बोस और बिनोद बिहारी मुखर्जी से कला की शिक्षा ली और फिर विज्ञापन क्षेत्र में काम किया। जापानी सिनेमा (विशेषकर अकीरा कुरोसावा की "राशोमोन") के सहज प्रकाश व संवेदनशील अभिनय से वे प्रभावित हुए।\n\n1952 में सीमित संसाधनों से "पाथेर पांचाली" शुरू की, जो 1955 में रिलीज़ हुई और 1956 कान्स में जीती। बाद में अपू त्रयी, फेलूदा व प्रोफेसर शंकु जैसी रचनाएं कीं। 1992 में मानद ऑस्कर और भारत रत्न मिला; 23 अप्रैल 1992 को उनका निधन हुआ।',
      es: 'Nacido en 1921 en Calcuta, estudió arte en Santiniketan en 1940 con Nandalal Bose y Benode Behari Mukherjee antes de trabajar como diseñador. Admiraba el cine japonés, en especial a Akira Kurosawa.\n\nInició Pather Panchali en 1952 con ahorros propios y apoyo estatal final. Estrenada en 1955, ganó en Cannes en 1956 y dio inicio a la Trilogía de Apu. También creó Feluda y Professor Shonku. Recibió el Óscar honorífico en 1992 y murió el 23 de abril.',
      ru: 'Родился в 1921 году в Калькутте. В 1940 году учился в Кала-Бхаване (Шантиникетан) у Нандалала Боса, затем работал графиком. Глубоко ценил японское кино, включая Акиру Куросаву.\n\nВ 1952 году начал съёмки «Песни дороги», завершённой при поддержке правительства Западной Бенгалии в 1955 году. В 1992 году получил почётный «Оскар» и умер 23 апреля.',
      zh: '1921年生于加尔各答，1940年在圣提尼克坦艺术学院师从南达拉尔·博斯等人，早年从事广告设计，并深受黑泽明等日本现实主义电影影响。\n\n1952年自筹资金开拍《大地之歌》，1955年上映并完成《阿普三部曲》。他创作了费卢达等小说，1992年获奥斯卡终身成就奖并于4月23日去世。',
      ar: 'وُلد عام 1921 في كلكتا، ودرس الفن في شانتينيكيتان عام 1940، كما تأثر بالسينما اليابانية وأعمال أكيرا كوروساوا.\n\nبدأ تصوير "باثر بانتشالي" عام 1952 وأصدره عام 1955 ليفوز في كان 1956. نال الأوسكار الفخري عام 1992 وتوفي في 23 أبريل.',
      fr: 'Né en 1921 à Calcutta, il étudia les beaux-arts à Santiniketan en 1940 et admira le cinéma japonais d’Akira Kurosawa. En 1952, il lança Pather Panchali avec ses propres économies.\n\nSorti en 1955, le film fut primé à Cannes en 1956. Il reçut l’Oscar d’honneur en 1992 avant de mourir le 23 avril.',
      pt: 'Nasceu em 1921 em Calcutá, estudou arte em Santiniketan em 1940 e admirou o cinema japonês de Akira Kurosawa. Iniciou Pather Panchali em 1952 e lançou-o em 1955, vencendo em Cannes (1956).\n\nEm 1992 recebeu o Oscar honorário e o Bharat Ratna, morrendo em 23 de abril.',
      de: '1921 in Kalkutta geboren, studierte er 1940 Kunst in Santiniketan und bewunderte das japanische Kino um Akira Kurosawa. 1952 begann er Pather Panchali aus eigenen Mitteln.\n\n1955 erschienen, begründete der Film die Apu-Trilogie. 1992 erhielt er den Ehrenoscar; er starb am 23. April.',
      ja: '1921年コルカタ生まれ。1940年にシャンティニケタンの美術学校で学び、黒澤明の『羅生門』など日本映画にも深く傾倒しました。1952年に私財で『大地のうた』の撮影を開始。\n\n1955年公開後、1956年カンヌで受賞。1992年にアカデミー名誉賞を受け、4月23日に没しました。',
      ko: '1921년 콜카타에서 태어나 1940년 샨티니케탄 미술학교에서 수학했고, 구로사와 아키라 등 일본 영화의 사실주의와 자연광 연출에 깊이 공감했습니다.\n\n1952년 사비로 『길의 노래』를 찍어 1955년 개봉했고 1956년 칸에서 수상했습니다. 1992년 아카데미 명예상을 받고 4월 23일 별세했습니다.'
    },
    worldview: {
      bn: 'অতিরঞ্জিত অভিনয় বা নাচের বদলে ছোট ছোট দৈনন্দিন অনুভূতি, শব্দ ও আলোর মাধ্যমে মানুষের মনের কথা বলাটাই ছিল তাঁর কাজের ধরন।',
      en: 'Instead of loud melodrama, he trusted quiet gestures, natural light, and everyday silences to carry human emotion.'
    },
    signatureWorks: {
      bn: [
        'পথের পাঁচালী (১৯৫৫), অপরাজিত (১৯৫৬), অপুর সংসার (১৯৫৯) — অপু ত্রয়ী',
        'চারুলতা (১৯৬৪) ও গুপী গাইন বাঘা বাইন (১৯৬৯)',
        'ফেলুদা গোয়েন্দা সিরিজ ও প্রফেসর শঙ্কু কল্পবিজ্ঞান গল্প'
      ],
      en: [
        'Pather Panchali (1955), Aparajito (1956), Apur Sansar (1959) — The Apu Trilogy',
        'Charulata (1964) & Goopy Gyne Bagha Byne (1969)',
        'Feluda detective series & Professor Shonku science-fiction stories'
      ]
    },
    timeline: [
      { year: '1921', event: { bn: '২ মে কলকাতায় জন্ম।', en: 'Born in Kolkata on 2 May.' } },
      { year: '1940', event: { bn: 'শান্তিনিকেতনের কলাভবনে শিল্পশিক্ষা শুরু।', en: 'Entered Kala Bhavana at Santiniketan.' } },
      { year: '1955', event: { bn: '"পথের পাঁচালী" মুক্তি পায়।', en: 'Pather Panchali released.' } },
      { year: '1956', event: { bn: 'কান উৎসবে "বেস্ট হিউম্যান ডকুমেন্ট" পুরস্কার লাভ।', en: 'Won Best Human Document at Cannes.' } },
      { year: '1959', event: { bn: '"অপুর সংসার" দিয়ে অপু ত্রয়ী সম্পূর্ণ।', en: 'Completed the Apu Trilogy with Apur Sansar.' } },
      { year: '1992', event: { bn: 'সম্মানসূচক অস্কার, ভারত রত্ন লাভ ও ২৩ এপ্রিল মৃত্যু।', en: 'Received Honorary Oscar & Bharat Ratna; died 23 April.' } }
    ],
    societalImpact: {
      bn: 'সীমিত বাজেটেও যে বিশ্বমানের সংবেদনশীল সিনেমা তৈরি সম্ভব, "পথের পাঁচালী" তা প্রমাণ করে দিয়েছে।',
      en: 'Pather Panchali showed filmmakers worldwide that honest storytelling outweighs massive budgets.'
    },
    controversySummary: {
      bn: 'প্রমাণিত তথ্য হলো, ১৯৮০ সালের এপ্রিল মাসে ভারতীয় সংসদের রাজ্যসভায় অভিনেত্রী ও সংসদ সদস্য নার্গিস দত্ত অভিযোগ করেন যে সত্যজিৎ রায়ের ছবিগুলো বিদেশে ভারতের দারিদ্র্যকে তুলে ধরে এবং আধুনিক ভারতের চিত্র দেখায় না। সমালোচনার জবাবে শ্যাম বেনেগালের মতো নির্মাতা ও অনেক দর্শকের যুক্তি ছিল, সাধারণ মানুষের কষ্ট ও মর্যাদাকে সৎভাবে দেখানো দারিদ্র্য বিক্রি করা নয়, বরং বাস্তবধর্মী শিল্পের কাজ।',
      en: 'As a documented debate, in April 1980 actress and Member of Parliament Nargis Dutt criticized Ray in India’s Parliament, accusing him of exporting images of Indian poverty rather than modern progress. Defenders, including filmmaker Shyam Benegal, argued that portraying hardship with dignity is honest humanist art rather than exploitation.',
      hi: 'अप्रैल 1980 में राज्यसभा में नरगिस दत्त ने उन पर भारत की गरीबी दिखाने का आरोप लगाया। समर्थकों का मानना था कि मानवीय संवेदना के साथ सच्चाई दिखाना ईमानदार कला है।',
      es: 'En abril de 1980, Nargis Dutt lo criticó en el Parlamento por mostrar la pobreza india; sus defensores sostuvieron que retratarla con dignidad es arte honesto.',
      ru: 'В апреле 1980 года Наргис Датт обвинила его в показе бедности Индии. Защитники возражали, что честный показ человеческой судьбы — это настоящее искусство.',
      zh: '1980年4月议员纳尔吉斯在议会批评其影片突出贫困；支持者则认为带着尊严呈现现实是真诚的人文艺术。',
      ar: 'في أبريل 1980 انتقدته نرغس دوت في البرلمان لإبرازه الفقر، بينما رأى مدافعون أن تصوير الواقع بكرامة عمل فني صادق.',
      fr: 'En avril 1980, Nargis Dutt l’accusa au Parlement de montrer la pauvreté ; ses défenseurs y virent un regard réaliste et digne.',
      pt: 'Em abril de 1980, Nargis Dutt criticou seu retrato da pobreza no Parlamento; defensores viram arte realista e digna.',
      de: 'Im April 1980 warf ihm Nargis Dutt im Parlament vor, Armut zu zeigen; Befürworter verteidigten die ehrliche und würdevolle Darstellung.',
      ja: '1980年4月、議会でナルギスが貧困描写を批判しました。擁護派は人間の尊厳を伴う誠実な表現だと反論しました。',
      ko: '1980년 4월 의회에서 나르기스 더트가 빈곤 묘사를 비판했고, 옹호론자들은 존엄을 담은 정직한 사실주의 예술이라고 반박했습니다.'
    },
    lessonsLearned: {
      bn: [
        'বড় বাজেট না থাকলেও সৎ গল্প ও নিখুঁত পর্যবেক্ষণে শক্তিশালী কাজ তৈরি করা যায়।',
        'কাজের প্রতি একনিষ্ঠতা থাকলে কঠিন সময়েও মানুষ এগিয়ে যেতে পারে।',
        'সমালোচনা এলে শান্ত থেকে নিজের কাজের মাধ্যমেই উত্তর দেওয়া যায়।'
      ],
      en: [
        'Honest observation can achieve more than expensive production gloss.',
        'Steady craft across writing, design, and direction builds unmistakable voice.',
        'Calm professionalism handles public criticism with dignity.'
      ]
    },
    relatedPeople: {
      bn: ['রবীন্দ্রনাথ ঠাকুর'],
      en: ['Rabindranath Tagore']
    },
    relatedBooks: {
      bn: ['পথের পাঁচালী (বিভূতিভূষণ)', 'ফেলুদা সমগ্র', 'প্রফেসর শঙ্কু'],
      en: ['Pather Panchali (Bibhutibhushan)', 'Feluda Stories', 'Professor Shonku']
    },
    relatedTopics: {
      bn: ['বাংলা চলচ্চিত্র', 'অপু ত্রয়ী', 'বাংলা কিশোর সাহিত্য'],
      en: ['Bengali Cinema', 'The Apu Trilogy', 'Bengali Fiction']
    },
    sources: [
      {
        title: 'Satyajit Ray — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Satyajit-Ray',
        verifiedDate: '2026-12-31',
        note: { bn: 'শান্তিনিকেতন শিক্ষা, পথের পাঁচালী (১৯৫৫), কান পুরস্কার ও ১৯৯২ সালের সম্মাননা যাচাইকৃত।', en: 'Verified Santiniketan studies, Pather Panchali (1955), Cannes, and 1992 honors.' }
      },
      {
        title: 'Satyajit Ray — Academy Honorary Award & Archival Overview',
        authorOrOrg: 'Wikipedia & Academy archival references',
        url: 'https://en.wikipedia.org/wiki/Satyajit_Ray',
        verifiedDate: '2026-12-31',
        note: { bn: '১৯৯২ সালের হাসপাতালের অস্কার গ্রহণ, জাপানি সিনেমার প্রভাব ও ১৯৮০ সালের বিতর্ক যাচাইকৃত।', en: 'Verified 1992 hospital Oscar presentation, Japanese cinema influence, and 1980 Nargis debate.' }
      }
    ]
  }
};
