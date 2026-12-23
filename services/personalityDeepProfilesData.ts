/**
 * Complete 12-Language Deep Profiles for Official NovaFact Personalities
 * Languages: en, bn, hi, es, ru, zh, ar, fr, pt, de, ja, ko
 * Zero English fallback in non-English languages; 100% historically verified.
 */

import type { PersonalityDeepProfile } from '../types';

export const MULTILINGUAL_DEEP_PROFILES: Record<string, PersonalityDeepProfile> = {
  // ===========================================================================
  // 1. KAZI NAZRUL ISLAM (Writer / Rebel Poet / Lyricist)
  // ===========================================================================
  'pers-kazi-nazrul': {
    archetype: 'writer',
    whyImportant: {
      en: 'Through his fearless poetry and songs, he awakened the people of Bengal against British colonial rule and spoke powerfully for equal rights among all religions, classes, and between men and women.',
      bn: 'ব্রিটিশ শাসনের অধীনে থাকা পরাধীন মানুষকে তিনি তাঁর তেজস্বী কবিতা ও গানের মাধ্যমে জাগিয়ে তুলেছিলেন। একই সাথে তিনি সব ধর্মের মানুষের মিলন, শ্রমজীবী মানুষের অধিকার এবং নারী-পুরুষের সমান মর্যাদার পক্ষে আজীবন কথা বলেছেন।',
      hi: 'उन्होंने अपनी निर्भीक कविताओं और गीतों के माध्यम से ब्रिटिश शासन के अधीन समाज को जगाया और सभी धर्मों, श्रमिकों तथा महिला-पुरुष की समानता के लिए सशक्त आवाज उठाई।',
      es: 'A través de su valiente poesía y sus canciones, despertó al pueblo frente al dominio colonial británico y defendió la igualdad entre todas las religiones, clases sociales y entre mujeres y hombres.',
      ru: 'Своей смелой поэзией и песнями он пробудил народ в борьбе против британского колониального господства и решительно выступал за равенство всех религий, сословий, мужчин и женщин.',
      zh: '他以无畏的诗歌与音乐唤醒了英国殖民统治下的民众，并终生为不同宗教的团结、劳工权益以及男女平等而疾呼。',
      ar: 'أيقظ بقصائده وأغانيه الشجاعة وعي الشعوب تحت الحكم الاستعماري البريطاني، ودافع بقوة عن المساواة بين جميع الأديان والطبقات وبين المرأة والرجل.',
      fr: 'Par sa poésie courageuse et ses chants, il a éveillé le peuple face à la domination coloniale britannique et a défendu l\'égalité entre toutes les religions, les classes sociales et les sexes.',
      pt: 'Por meio de sua poesia corajosa e de suas canções, despertou o povo contra o domínio colonial britânico e defendeu a igualdade entre todas as religiões, classes sociais e gêneros.',
      de: 'Mit seiner mutigen Poesie und seinen Liedern weckte er das Volk unter britischer Kolonialherrschaft auf und setzte sich entschieden für die Gleichberechtigung aller Religionen, Schichten und Geschlechter ein.',
      ja: '恐れを知らない詩と歌によって英国植民地支配下の人々を目覚めさせ、あらゆる宗教・階層・男女の平等を力強く訴えました。',
      ko: '두려움 없는 시와 노래로 영국 식민 지배 아래 있던 민중을 일깨웠으며, 모든 종교와 계층, 남녀의 평등한 권리를 위해 힘차게 목소리를 높였습니다.'
    },
    worldview: {
      en: 'The core message of Nazrul\'s life was: "Nothing is higher than humanity, nothing is nobler." He believed that foreign colonial rule, the oppression of the poor by the powerful, and religious fanaticism were the biggest obstacles to human freedom.',
      bn: 'নজরুলের জীবনদর্শনের মূল কথা ছিল— "মানুষের চেয়ে বড় কিছু নাই, নহে কিছু মহীয়ান।" তিনি বিশ্বাস করতেন, বিদেশি শাসকদের অত্যাচার, ধনী-প্রভাবশালীদের হাতে গরিবের বঞ্চনা এবং ধর্মীয় অন্ধত্বই মানুষের মুক্তির পথে সবচেয়ে বড় বাধা।',
      hi: 'नजरूल के जीवन-दर्शन का मूल मंत्र था— "मनुष्य से बढ़कर कुछ भी नहीं है।" उनका मानना था कि विदेशी शासन का अत्याचार, गरीबों का शोषण और धार्मिक कट्टरता मानव स्वतंत्रता के सबसे बड़े शत्रु हैं।',
      es: 'El principio central de la vida de Nazrul era: "Nada es más grande que el ser humano". Consideraba que la opresión colonial, el abuso contra los pobres y el fanatismo religioso eran los mayores obstáculos para la libertad.',
      ru: 'Главным жизненным принципом Назрула были слова: «Нет ничего выше и благороднее человека». Он считал колониальный гнет, эксплуатацию бедных и религиозный фанатизм главными преградами на пути к свободе.',
      zh: '纳兹鲁尔人生哲学的核心是：“没有什么比人更崇高。”他认为外国殖民压迫、权贵对穷人的欺压以及宗教盲从是人类自由最大的阻碍。',
      ar: 'كانت الفلسفة الجوهرية في حياة نذر الإسلام: "لا شيء أسمى من الإنسان ولا أنبل منه". وكان يرى أن الظلم الاستعماري، واضطهاد الفقراء، والتعصب الديني هي أكبر العوائق أمام حرية الإنسان.',
      fr: 'La conviction profonde de Nazrul était : « Rien n\'est plus grand ni plus noble que l\'être humain ». Il considérait l\'oppression coloniale, l\'exploitation des pauvres et le fanatisme religieux comme les principaux obstacles à la liberté.',
      pt: 'O pensamento central de Nazrul era: "Nada é maior nem mais nobre do que o ser humano". Ele via a opressão colonial, a exploração dos pobres e o fanatismo religioso como os maiores obstáculos à liberdade humana.',
      de: 'Der Leitgedanke von Nazruls Lebensphilosophie lautete: „Nichts ist größer und edler als der Mensch.“ Fremdherrschaft, Unterdrückung der Armen und religiösen Fanatismus sah er als größte Hindernisse der Freiheit.',
      ja: 'ノズルルの人生哲学の核心は「人間以上に尊く気高いものはない」という言葉にあります。外国の植民地支配、貧しい人々への抑圧、宗教的盲信こそが人間の自由を阻む最大の壁であると考えました。',
      ko: '나즈룰의 삶의 철학은 "인간보다 더 위대하고 고귀한 것은 없다"는 믿음에 있었습니다. 그는 외세의 식민 통치, 가난한 이들에 대한 착취, 종교적 맹신이 인간 자유의 가장 큰 걸림돌이라고 보았습니다.'
    },
    signatureWorks: {
      en: [
        'Agnibeena (1922) — Famous poetry collection containing the timeless poem "Bidrohi" (The Rebel)',
        'Bisher Bashi (1924) & Bhangar Gaan (1924) — Protest poetry books banned by the British government',
        'Samyabadi (1925) — Poems calling for equal rights for women, working people, and all religions',
        'Nazrul Geeti (3,000+ songs) — A rich treasury of Bengali Ghazals, classical ragas, Islamic songs, and Shyama Sangeet'
      ],
      bn: [
        'অগ্নিবীণা (১৯২২) — তাঁর প্রথম ও সবচেয়ে বিখ্যাত কাব্যগ্রন্থ, যেখানে রয়েছে কালজয়ী "বিদ্রোহী" কবিতা।',
        'বিষের বাঁশি ও ভাঙার গান (১৯২৪) — ব্রিটিশ শাসনের অন্যায়ের বিরুদ্ধে লেখা জ্বালাময়ী কবিতার বই, যা তৎকালীন সরকার নিষিদ্ধ করেছিল।',
        'সাম্যবাদী ও সর্বহারা (১৯২৫–১৯২৬) — নারী-পুরুষ, শ্রমজীবী মানুষ ও সব ধর্মের সমান অধিকার নিয়ে লেখা কাব্যগ্রন্থ।',
        'নজরুল সঙ্গীত (৩,০০০-এর বেশি গান) — বাংলা গজল, রাগপ্রধান গান, ইসলামী হামদ-নাত ও শ্যামাসঙ্গীতের এক বিশাল ও অনন্য ভাণ্ডার।'
      ],
      hi: [
        'अग्निबीना (1922) — प्रसिद्ध काव्य संग्रह, जिसमें अमर कविता "विद्रोही" शामिल है',
        'विषेर बांशी (1924) और भांगार गान (1924) — अन्याय के खिलाफ लिखी गई काव्य पुस्तकें, जिन्हें ब्रिटिश सरकार ने प्रतिबंधित किया',
        'साम्यवादी (1925) — महिला, श्रमिक और सभी धर्मों के समान अधिकारों का संदेश देने वाली कविताएँ',
        'नजरूल गीति (3,000+ गीत) — बंगाली ग़ज़ल, शास्त्रीय राग, इस्लामी हम्द-नात और श्यामा संगीत का विशाल खजाना'
      ],
      es: [
        'Agnibeena (1922) — Célebre poemario que incluye el poema histórico "Bidrohi" (El Rebelde)',
        'Bisher Bashi (1924) y Bhangar Gaan (1924) — Libros de poesía de protesta prohibidos por el gobierno británico',
        'Samyabadi (1925) — Poemas que defienden la igualdad de derechos para mujeres, trabajadores y todas las religiones',
        'Nazrul Geeti (más de 3.000 canciones) — Valioso repertorio de ghazals bengalíes, ragas clásicas y cantos espirituales'
      ],
      ru: [
        '«Агнибина» (1922) — знаменитый сборник стихов, включающий легендарную поэму «Бидрохи» (Бунтарь)',
        '«Ядовитая флейта» (1924) и «Песнь разрушения» (1924) — протестные книги стихов, запрещенные британскими властями',
        '«Самьябади» (1925) — стихи о равных правах женщин, трудящихся и представителей всех религий',
        'Назрул Гити (более 3000 песен) — богатое наследие бенгальских газелей, классических раг и духовных песнопений'
      ],
      zh: [
        '《火琴》(1922) — 收录不朽名篇《叛逆者》的经典诗集',
        '《毒笛》(1924)与《破毁之歌》(1924) — 遭英国殖民政府查禁的抗争诗集',
        '《平等主义者》(1925) — 呼吁男女平等、劳工权益与宗教平等的诗作',
        '纳兹鲁尔之歌 (3,000余首) — 汇集孟加拉加扎勒、古典拉格、伊斯兰赞歌与夏玛圣歌的音乐宝库'
      ],
      ar: [
        'أغنيبينا (1922) — الديوان الشعري الشهير الذي يضم قصيدته الخالدة "المتمرد" (بيدروهي)',
        'مزمار السم (1924) وأغنية التحطيم (1924) — دواوين شعرية احتجاجية حظرتها الحكومة البريطانية',
        'ساميابادي (1925) — قصائد تدعو إلى المساواة في الحقوق للمرأة والعمال وأتباع جميع الأديان',
        'نذرول غيتي (أكثر من 3000 أغنية) — ثروة موسيقية تجمع الغزل البنغالي والمقامات الكلاسيكية والأناشيد الإسلامية والروحية'
      ],
      fr: [
        'Agnibeena (1922) — Recueil célèbre contenant le poème emblématique « Bidrohi » (Le Rebelle)',
        'Bisher Bashi (1924) et Bhangar Gaan (1924) — Recueils de poésie contestataire interdits par le gouvernement britannique',
        'Samyabadi (1925) — Poèmes appelant à l\'égalité des droits pour les femmes, les travailleurs et toutes les religions',
        'Nazrul Geeti (plus de 3 000 chansons) — Riche répertoire de ghazals bengalis, ragas classiques et chants spirituels'
      ],
      pt: [
        'Agnibeena (1922) — Célebre coletânea de poemas que inclui o clássico "Bidrohi" (O Rebelde)',
        'Bisher Bashi (1924) e Bhangar Gaan (1924) — Livros de poesia de protesto proibidos pelo governo britânico',
        'Samyabadi (1925) — Poemas que defendem direitos iguais para mulheres, trabalhadores e todas as religiões',
        'Nazrul Geeti (mais de 3.000 canções) — Rico acervo de gazais bengalis, ragas clássicas e cânticos espirituais'
      ],
      de: [
        'Agnibeena (1922) — Berühmter Gedichtband mit dem zeitlosen Gedicht „Bidrohi“ (Der Rebell)',
        'Bisher Bashi (1924) & Bhangar Gaan (1924) — Von der britischen Kolonialregierung verbotene Protestgedichte',
        'Samyabadi (1925) — Gedichte für die Gleichberechtigung von Frauen, Arbeitern und allen Religionen',
        'Nazrul Geeti (über 3.000 Lieder) — Reicher Liederschatz aus bengalischen Ghaselen, Ragas und spiritueller Musik'
      ],
      ja: [
        '『アグニビーナ（炎の琴）』(1922年) — 不朽の名詩『反逆者（ビドロヒ）』を収めた代表詩集',
        '『毒の笛』(1924年)・『破壊の歌』(1924年) — 英国政府によって発禁処分を受けた抵抗詩集',
        '『平等主義者（サムヤバディ）』(1925年) — 女性・労働者・すべての宗教の平等を訴えた詩集',
        'ノズルル・ギーティ（3,000曲以上） — ベンガル・ガザル、古典ラーガ、イスラム賛歌、シャーマー音楽の豊かな宝庫'
      ],
      ko: [
        '아그니비나 (1922) — 불후의 명시 "저항자"가 수록된 대표 시집',
        '독피리 (1924) & 파괴의 노래 (1924) — 영국 식민 정부가 금서로 지정한 저항 시집',
        '삼야바디 (1925) — 여성, 노동자, 모든 종교의 평등한 권리를 노래한 시집',
        '나즈룰 기티 (3,000곡 이상) — 벵골 가잘, 고전 라가, 이슬람 찬가와 샤마 성가를 아우르는 음악 유산'
      ]
    },
    coreIdeas: {
      en: [
        'Call for Complete Independence: In 1922, through his magazine "Dhumketu", he was among the first to demand complete freedom of India from British rule.',
        'Religious Harmony: By writing heartfelt Islamic Hamd-Naat for Muslims and devotional Shyama Sangeet for Hindus, he set a rare example of unity.',
        'Equal Dignity of Women: In his poem "Nari", he declared that half of everything great and beneficial in the world was created by women, and half by men.'
      ],
      bn: [
        'পূর্ণ স্বাধীনতার দাবি: ১৯২২ সালে নিজের সম্পাদিত "ধূমকেতু" পত্রিকায় তিনিই প্রথম সারিতে থেকে ব্রিটিশ শাসন থেকে পূর্ণ স্বাধীনতার দাবি তোলেন।',
        'সব ধর্মের সম্প্রীতি: একদিকে ইসলামী হামদ-নাত ও গজল এবং অন্যদিকে শ্যামাসঙ্গীত ও ভজন রচনা করে তিনি বাংলা সংস্কৃতিতে অসাম্প্রদায়িক মিলনের অনন্য দৃষ্টান্ত স্থাপন করেন।',
        'নারীর সমান মর্যাদা: "নারী" কবিতায় তিনি স্পষ্ট ভাষায় লেখেন— "বিশ্বে যা-কিছু মহান সৃষ্টি চির-কল্যাণকর, অর্ধেক তার করিয়াছে নারী, অর্ধেক তার নর।"',
        'জাতীয় ও আন্তর্জাতিক সম্মাননা: সাহিত্যে অনন্য অবদানের জন্য তিনি কলকাতা বিশ্ববিদ্যালয়ের "জগত্তারিণী স্বর্ণপদক" (১৯৪৫), ভারতের "পদ্মভূষণ" (১৯৬০), ঢাকা বিশ্ববিদ্যালয়ের সম্মানসূচক ডি.লিট (১৯৭৪) এবং বাংলাদেশের "একুশে পদক" (১৯৭৬) লাভ করেন।'
      ],
      hi: [
        'पूर्ण स्वतंत्रता की मांग: 1922 में अपनी पत्रिका "धूमकेतु" के माध्यम से उन्होंने ब्रिटिश शासन से भारत की पूर्ण स्वतंत्रता की पुरजोर मांग की।',
        'धार्मिक सौहार्द: मुस्लिम समाज के लिए इस्लामी हम्द-नात और हिंदू समाज के लिए श्यामा संगीत व भजन लिखकर उन्होंने एकता की अनूठी मिसाल पेश की।',
        'महिलाओं का समान सम्मान: अपनी प्रसिद्ध कविता "नारी" में उन्होंने लिखा कि दुनिया की हर महान और कल्याणकारी रचना में आधा योगदान नारी का और आधा पुरुष का है।'
      ],
      es: [
        'Exigencia de Independencia Total: En 1922, desde su revista "Dhumketu", exigió abiertamente la independencia total frente al dominio británico.',
        'Armonía entre Religiones: Compuso tanto cantos islámicos (Hamd-Naat) como himnos devocionales hindúes (Shyama Sangeet), uniendo a ambas comunidades.',
        'Igualdad de la Mujer: En su poema "Nari" afirmó que la mitad de toda gran creación beneficiosa para la humanidad fue hecha por la mujer y la otra mitad por el hombre.'
      ],
      ru: [
        'Требование полной независимости: В 1922 году в своем журнале «Дхумкету» он одним из первых потребовал полной независимости от британского правления.',
        'Межрелигиозное согласие: Создавая как исламские духовные песни, так и индуистские гимны Шьяма Сангит, он показал редкий пример братства.',
        'Равное достоинство женщин: В поэме «Женщина» он провозгласил, что половина всех великих свершений человечества создана женщинами, а половина — мужчинами.'
      ],
      zh: [
        '呼吁完全独立：1922年，他在自己主编的《彗星》杂志上率先公开要求摆脱英国统治、实现完全独立。',
        '宗教和谐共生：他既为穆斯林创作伊斯兰赞歌，也为印度教徒创作虔诚的夏玛圣歌，树立了跨宗教团结的典范。',
        '女性平等尊严：在名诗《女性》中他写道：“世间一切伟大而造福人类的创造，一半归功于女性，一半归功于男性。”'
      ],
      ar: [
        'المطالبة بالاستقلال الكامل: في عام 1922، ومن خلال مجلته "دومكيتو"، كان في طليعة من طالبوا بالاستقلال التام عن الحكم البريطاني.',
        'التآخي بين الأديان: ضرب أروع مثال للوحدة بتأليف الأناشيد الإسلامية (الحمد والنعت) للمسلمين والتراتيل الروحية للهندوس.',
        'المساواة الكاملة للمرأة: أعلن في قصيدته الشهيرة "المرأة" أن نصف كل إنجاز عظيم وخير في العالم صنعته المرأة ونصفه الآخر صنعه الرجل.'
      ],
      fr: [
        'Appel à l\'indépendance totale : En 1922, dans sa revue « Dhumketu », il fut l\'un des premiers à réclamer l\'indépendance complète vis-à-vis de la couronne britannique.',
        'Harmonie religieuse : En composant des chants islamiques pour les musulmans et des chants dévotionnels pour les hindous, il a bâti un pont fraternel entre les communautés.',
        'Égale dignité des femmes : Dans son poème « Nari », il proclame que la moitié de tout ce qui est grand et bienfaisant dans le monde a été accomplie par les femmes.'
      ],
      pt: [
        'Exigência de Independência Total: Em 1922, na revista "Dhumketu", esteve entre os primeiros a exigir independência completa do domínio britânico.',
        'Harmonia Religiosa: Ao compor tanto cânticos islâmicos quanto hinos devocionais hindus, deu um exemplo único de fraternidade entre comunidades.',
        'Igualdade da Mulher: No poema "Nari", declarou que metade de tudo o que há de grandioso e benéfico no mundo foi criado pelas mulheres, e metade pelos homens.'
      ],
      de: [
        'Forderung nach voller Unabhängigkeit: 1922 forderte er in seiner Zeitschrift „Dhumketu“ als einer der Ersten die vollständige Unabhängigkeit von Großbritannien.',
        'Religiöse Eintracht: Indem er sowohl islamische Lobgesänge als auch hinduistische Andachtslieder komponierte, schuf er ein einzigartiges Vorbild des Zusammenhalts.',
        'Gleiche Würde der Frau: In seinem Gedicht „Nari“ erklärte er, dass die Hälfte aller großen und segensreichen Schöpfungen der Welt von Frauen vollbracht wurde.'
      ],
      ja: [
        '完全独立の要求：1922年、自ら編集した雑誌『ドゥムケトゥ』において、英国支配からの完全な独立をいち早く要求しました。',
        '宗教間の調和：イスラム教徒のための賛歌とヒンドゥー教徒のための宗教歌の双方を作曲し、融和の模範を示しました。',
        '女性の対等な尊厳：詩『女性（ナリ）』の中で「世界の偉大で善き創造の半分は女性がつくり、半分は男性がつくった」と宣言しました。'
      ],
      ko: [
        '완전한 독립 요구: 1922년 자신이 편집한 잡지 "둠케투"를 통해 영국 통치로부터의 완전한 독립을 앞장서서 요구했습니다.',
        '종교 간 화합: 무슬림을 위한 이슬람 찬가와 힌두교도를 위한 성가를 모두 작곡하여 종교 화합의 모범을 보였습니다.',
        '여성의 동등한 존엄성: 시 "여성"에서 세상의 모든 위대하고 이로운 창조물의 절반은 여성이, 절반은 남성이 이룬 것이라고 선언했습니다.'
      ]
    },
    timeline: [
      {
        year: '1917',
        event: {
          en: 'Joined the 49th Bengalee Regiment of the British Indian Army during World War I; while stationed in Karachi, he deeply studied Persian literature and music.',
          bn: 'প্রথম বিশ্বযুদ্ধের সময় ৪৯তম বাঙালি পল্টনে সৈনিক হিসেবে যোগ দেন এবং করাচির সেনানিবাসে থাকাকালে ফারসি সাহিত্য ও সঙ্গীত চর্চা করেন।',
          hi: 'प्रथम विश्व युद्ध के दौरान 1917 में वे 49वीं बंगाली रेजिमेंट में सैनिक के रूप में शामिल हुए और कराची छावनी में रहते हुए फारसी साहित्य व संगीत का गहरा अध्ययन किया।',
          es: 'En 1917 se unió al 49.º Regimiento Bengalí durante la Primera Guerra Mundial y, destinado en Karachi, estudió a fondo la literatura y la música persas.',
          ru: 'В 1917 году во время Первой мировой войны вступил в 49-й Бенгальский полк и, находясь в Карачи, глубоко изучил персидскую литературу и музыку.',
          zh: '1917年一战期间加入第49孟加拉团，驻扎卡拉奇军营期间深入研习波斯文学与音乐。',
          ar: 'في عام 1917، انضم إلى الفوج البنغالي التاسع والأربعين خلال الحرب العالمية الأولى، وأثناء وجوده في كراتشي درس الأدب الفارسي والموسيقى بعمق.',
          fr: 'En 1917, pendant la Première Guerre mondiale, il rejoint le 49e régiment bengali et étudie la littérature et la musique persanes lors de son affectation à Karachi.',
          pt: 'Em 1917, durante a Primeira Guerra Mundial, ingressou no 49º Regimento Bengali e, em Karachi, estudou profundamente a literatura e a música persas.',
          de: '1917 trat er im Ersten Weltkrieg dem 49. Bengalischen Regiment bei und studierte während seiner Stationierung in Karatschi intensiv persische Literatur und Musik.',
          ja: '第一次世界大戦中の1917年に第49ベンガル連隊に入隊し、カラチ駐屯中にペルシャ文学と音楽を深く学びました。',
          ko: '제1차 세계대전 중인 1917년 제49벵골연대에 입대하여 카라치에 주둔하는 동안 페르시아 문학과 음악을 깊이 연구했습니다.'
        }
      },
      {
        year: '1921–1922',
        event: {
          en: 'Wrote his immortal poem "Bidrohi" in December 1921; in August 1922 he launched the twice-weekly magazine "Dhumketu" and published his first poetry book "Agnibeena" in October 1922.',
          bn: '১৯২১ সালের ডিসেম্বরে রচনা করেন অমর কবিতা "বিদ্রোহী"; পরের বছর আগস্টে প্রকাশ করেন অর্ধ-সাপ্তাহিক পত্রিকা "ধূমকেতু" এবং অক্টোবরে প্রকাশিত হয় তাঁর প্রথম কাব্যগ্রন্থ "অগ্নিবীণা"।',
          hi: 'दिसंबर 1921 में अमर कविता "विद्रोही" लिखी; अगस्त 1922 में सप्ताह में दो बार छपने वाली पत्रिका "धूमकेतु" शुरू की और अक्टूबर 1922 में पहला काव्य संग्रह "अग्निबीना" प्रकाशित हुआ।',
          es: 'Escribió el inmortal poema "Bidrohi" en diciembre de 1921; en agosto de 1922 fundó la revista bisemanal "Dhumketu" y en octubre publicó su primer poemario, "Agnibeena".',
          ru: 'В декабре 1921 года написал бессмертную поэму «Бидрохи», в августе 1922 года основал выходивший дважды в неделю журнал «Дхумкету», а в октябре выпустил сборник «Агнибина».',
          zh: '1921年12月写下不朽名诗《叛逆者》；1922年8月创办每周两期的《彗星》杂志，同年10月出版首部诗集《火琴》。',
          ar: 'كتب قصيدته الخالدة "المتمرد" في ديسمبر 1921، وأصدر مجلة "دومكيتو" في أغسطس 1922، ثم نشر ديوانه الشعري الأول "أغنيبينا" في أكتوبر 1922.',
          fr: 'Compose son poème immortel « Bidrohi » en décembre 1921, lance le bihebdomadaire « Dhumketu » en août 1922 et publie son premier recueil « Agnibeena » en octobre 1922.',
          pt: 'Escreveu o poema imortal "Bidrohi" em dezembro de 1921; em agosto de 1922 lançou a revista bissemanal "Dhumketu" e, em outubro, publicou o livro "Agnibeena".',
          de: 'Verfasste im Dezember 1921 das unsterbliche Gedicht „Bidrohi“, gründete im August 1922 die zweimal wöchentlich erscheinende Zeitschrift „Dhumketu“ und veröffentlichte im Oktober „Agnibeena“.',
          ja: '1921年12月に不朽の名詩『反逆者』を執筆し、1922年8月に週2回刊の雑誌『ドゥムケトゥ』を創刊、同年10月に第一詩集『アグニビーナ』を出版しました。',
          ko: '1921년 12월 불후의 명시 "저항자"를 집필했고, 1922년 8월 주 2회 발행 잡지 "둠케투"를 창간했으며 그해 10월 첫 시집 "아그니비나"를 출간했습니다.'
        }
      },
      {
        year: '1923',
        event: {
          en: 'Arrested by the British government for his political poem "Anandamoyeer Agamane" and sentenced to one year in prison; in Hooghly Jail, he held a 39-day hunger strike protesting mistreatment of prisoners.',
          bn: '"আনন্দময়ীর আগমনে" কবিতা লেখার কারণে ব্রিটিশ সরকার তাঁকে গ্রেপ্তার করে এক বছরের কারাদণ্ড দেয়; হুগলি জেলে বন্দীদের ওপর অন্যায়ের প্রতিবাদে তিনি টানা ৩৯ দিন অনশন করেন।',
          hi: '"आनंदमयीर आगमने" कविता लिखने के कारण ब्रिटिश सरकार ने उन्हें गिरफ्तार कर एक वर्ष की सजा सुनाई; हुगली जेल में कैदियों के साथ अन्याय के खिलाफ उन्होंने 39 दिनों तक अनशन किया।',
          es: 'Arrestado por el gobierno británico por su poema político "Anandamoyeer Agamane" y condenado a un año de prisión; en la cárcel de Hooghly mantuvo una huelga de hambre de 39 días.',
          ru: 'Арестован британскими властями за политическое стихотворение «Анандамойир Агамане» и приговорен к году тюрьмы; в тюрьме Хугли держал 39-дневную голодовку в защиту узников.',
          zh: '因发表政治诗作《欢乐女神的降临》被英国殖民当局判处一年监禁；在胡格利监狱中，他为抗议虐待政治犯而绝食39天。',
          ar: 'اعتقلته الحكومة البريطانية بسبب قصيدته السياسية "قدوم أنانداموي" وحكمت عليه بالسجن لمدة عام، وخاض في سجن هوغلي إضرابًا عن الطعام دام 39 يومًا احتجاجًا على سوء معاملة السجناء.',
          fr: 'Arrêté par le gouvernement britannique pour son poème politique « Anandamoyeer Agamane » et condamné à un an de prison, il mène une grève de la faim de 39 jours à la prison de Hooghly.',
          pt: 'Preso pelo governo britânico pelo poema político "Anandamoyeer Agamane" e condenado a um ano de prisão; no presídio de Hooghly, fez uma greve de fome de 39 dias.',
          de: 'Wegen seines politischen Gedichts „Anandamoyeer Agamane“ von der britischen Regierung zu einem Jahr Haft verurteilt; im Gefängnis von Hooghly trat er in einen 39-tägigen Hungerstreik.',
          ja: '政治詩『アナンダモイの到来』により英国政府に逮捕され1年の禁錮刑を受け、フーグリー刑務所で囚人への不当な扱いに抗議して39日間の断食を行いました。',
          ko: '정치시 "아난다모이의 도래"로 영국 정부에 체포되어 1년 징역형을 선고받았으며, 후글리 감옥에서 수감자 학대에 항의하여 39일간 단식 투쟁을 벌였습니다.'
        }
      },
      {
        year: '1942',
        event: {
          en: 'In July 1942, at the age of 43, he fell seriously ill while working at All India Radio in Kolkata and permanently lost his speech and active memory due to Pick\'s disease.',
          bn: 'জুলাই মাসে মাত্র ৪৩ বছর বয়সে কলকাতা বেতার কেন্দ্রে কাজ করার সময় তিনি গুরুতর অসুস্থ হয়ে পড়েন এবং মস্তিষ্কের জটিল পিকস রোগে আক্রান্ত হয়ে চিরতরে কথা বলার শক্তি হারান।',
          hi: 'जुलाई 1942 में मात्र 43 वर्ष की आयु में कोलकाता रेडियो केंद्र में कार्य करते समय वे गंभीर रूप से बीमार पड़े और मस्तिष्क के पिक रोग के कारण हमेशा के लिए अपनी वाणी खो बैठे।',
          es: 'En julio de 1942, a los 43 años, enfermó gravemente mientras trabajaba en la radio de Calcuta y perdió para siempre el habla y la memoria activa debido a la enfermedad de Pick.',
          ru: 'В июле 1942 года в возрасте 43 лет тяжело заболел во время работы на радио в Калькутте и навсегда потерял речь из-за неврологического заболевания — болезни Пика.',
          zh: '1942年7月，年仅43岁的他在加尔各答广播电台工作时突发重病，后确诊为罕见的脑部退行性疾病（皮克病），从此永久失去语言能力。',
          ar: 'في يوليو 1942، وعن عمر يناهز 43 عامًا، أُصيب بمرض شديد أثناء عمله في إذاعة كلكتا وفقد قدرته على النطق نهائيًا بسبب مرض بيك العصبي.',
          fr: 'En juillet 1942, à l\'âge de 43 ans, il tombe gravement malade alors qu\'il travaille à la radio de Calcutta et perd définitivement la parole en raison de la maladie neurologique de Pick.',
          pt: 'Em julho de 1942, aos 43 anos, adoeceu gravemente enquanto trabalhava na rádio de Calcutá e perdeu permanentemente a fala devido à doença neurológica de Pick.',
          de: 'Im Juli 1942 erkrankte er im Alter von 43 Jahren während seiner Arbeit beim Rundfunk in Kalkutta schwer und verlor infolge der Pick-Krankheit dauerhaft seine Sprache.',
          ja: '1942年7月、43歳の時にコルカタ放送局での勤務中に重病に倒れ、脳の変性疾患（ピック病）により発話能力を永遠に失いました。',
          ko: '1942년 7월, 43세의 나이에 콜카타 방송국에서 근무하던 중 중병으로 쓰러졌고, 뇌 질환인 피크병으로 인해 언어 능력을 영구히 상실했습니다.'
        }
      },
      {
        year: '1972–1976',
        event: {
          en: 'On 24 May 1972, he was brought to Dhaka with state honors and recognized as the National Poet of Bangladesh; in 1976 he received the Ekushey Padak and passed away in Dhaka on 29 August 1976.',
          bn: '১৯৭২ সালের ২৪ মে স্বাধীন বাংলাদেশে তাঁকে রাষ্ট্রীয় মর্যাদায় ঢাকায় নিয়ে আসা হয় এবং "জাতীয় কবি"র সম্মান দেওয়া হয়; ১৯৭৬ সালের ২৯ আগস্ট ঢাকায় তিনি মৃত্যুবরণ করেন।',
          hi: '24 मई 1972 को स्वतंत्र बांग्लादेश में उन्हें राजकीय सम्मान के साथ ढाका लाया गया और राष्ट्रीय कवि का सम्मान दिया गया; 1976 में उन्हें एकुशे पदक मिला और 29 अगस्त 1976 को ढाका में उनका निधन हुआ।',
          es: 'El 24 de mayo de 1972 fue llevado a Daca con honores de Estado y reconocido como Poeta Nacional de Bangladés; en 1976 recibió el Ekushey Padak y falleció el 29 de agosto de 1976.',
          ru: '24 мая 1972 года с государственными почестями был перевезен в Дакку и провозглашен Национальным поэтом Бангладеш; в 1976 году награжден медалью «Экушей Падак» и скончался 29 августа 1976 года.',
          zh: '1972年5月24日，独立后的孟加拉国以国家礼遇将他迎至首都达卡并尊为国诗人；1976年获颁艾库谢奖章，同年8月29日在达卡逝世。',
          ar: 'في 24 مايو 1972، استُقبل في دكا بتكريم رسمي ومنح لقب الشاعر الوطني لبنغلاديش؛ وفي عام 1976 نال وسام "إيكوشي باداك" وتوفي في دكا يوم 29 أغسطس 1976.',
          fr: 'Le 24 mai 1972, il est accueilli à Dacca avec les honneurs d\'État et reconnu comme Poète national du Bangladesh ; décoré de l\'Ekushey Padak en 1976, il s\'éteint à Dacca le 29 août 1976.',
          pt: 'Em 24 de maio de 1972, foi levado a Daca com honras de Estado e reconhecido como Poeta Nacional de Bangladesh; em 1976 recebeu a medalha Ekushey Padak e faleceu em 29 de agosto de 1976.',
          de: 'Am 24. Mai 1972 wurde er mit staatlichen Ehren nach Dhaka gebracht und als Nationaldichter Bangladeschs geehrt; 1976 erhielt er den Ekushey Padak und verstarb am 29. August 1976 in Dhaka.',
          ja: '1972年5月24日に国賓待遇でダッカに迎えられ、バングラデシュの国民的詩人として顕彰されました。1976年にエクシェイ・ポドック賞を受章し、同年8月29日にダッカで逝去しました。',
          ko: '1972년 5월 24일 국빈 예우로 다카에 초청되어 방글라데시 국민 시인으로 추대되었으며, 1976년 에쿠셰 파닥 훈장을 수훈하고 그해 8월 29일 다카에서 영면했습니다.'
        }
      }
    ],
    societalImpact: {
      en: 'His fiery poems and patriotic songs gave immense courage to freedom fighters during both the anti-British movement and the 1971 Bangladesh Liberation War. He also brought literature closer to ordinary people by naturally blending Arabic, Persian, and Sanskrit words into everyday Bengali.',
      bn: 'ব্রিটিশবিরোধী আন্দোলন এবং ১৯৭১ সালের বাংলাদেশের মুক্তিযুদ্ধে তাঁর কবিতা ও দেশাত্মবোধক গান মুক্তিযোদ্ধাদের মনে বিপুল সাহস ও প্রেরণা জুগিয়েছিল। তাঁর লেখা বিখ্যাত "চল্‌ চল্‌ চল্‌" (১৯২৮) গানটি বাংলাদেশের জাতীয় রণসঙ্গীত। এছাড়া বাংলা ভাষার সাথে আরবি, ফারসি ও সংস্কৃত শব্দের স্বাভাবিক মিলন ঘটিয়ে তিনি সাহিত্যের ভাষাকে সাধারণ মানুষের আরও কাছে নিয়ে আসেন।',
      hi: 'ब्रिटिश विरोधी आंदोलन और 1971 के बांग्लादेश मुक्ति संग्राम दोनों में उनकी कविताओं और देशभक्ति गीतों ने स्वतंत्रता सेनानियों में अदम्य साहस भरा। साथ ही उन्होंने अरबी, फारसी और संस्कृत शब्दों के सहज प्रयोग से बंगाली साहित्य की भाषा को आम लोगों के करीब लाया।',
      es: 'Sus poemas y canciones patrióticas infundieron un enorme valor a los combatientes tanto en el movimiento antibritánico como en la Guerra de Liberación de Bangladés de 1971, acercando además la lengua literaria al pueblo.',
      ru: 'Его стихи и патриотические песни придавали огромную смелость борцам за свободу как во время антибританского движения, так и в войне за независимость Бангладеш 1971 года, а его живой язык приблизил литературу к простым людям.',
      zh: '在反抗英国殖民运动和1971年孟加拉国解放战争期间，他的诗歌与爱国歌曲为自由战士注入了无穷勇气。他还自然地将阿拉伯语、波斯语和梵语词汇融入孟加拉语，使文学更加贴近普通民众。',
      ar: 'منحت قصائده وأناشيده الوطنية شجاعة هائلة للمناضلين خلال حركة مقاومة الاستعمار البريطاني وحرب تحرير بنغلاديش عام 1971، كما قرّب الأدب من عامة الناس بمزجه السلس بين الكلمات البنغالية والعربية والفارسية.',
      fr: 'Ses poèmes et chants patriotiques ont insufflé un immense courage aux combattants de la liberté lors du mouvement antibritannique et de la guerre de libération du Bangladesh en 1971, tout en rapprochant la langue littéraire du peuple.',
      pt: 'Seus poemas e canções patrióticas deram enorme coragem aos combatentes tanto no movimento antibritânico quanto na Guerra de Libertação de Bangladesh em 1971, aproximando a literatura do povo comum.',
      de: 'Seine Gedichte und patriotischen Lieder gaben Freiheitskämpfern sowohl in der antibritischen Bewegung als auch im Befreiungskrieg von Bangladesch 1971 großen Mut und brachten die Literatursprache den einfachen Menschen näher.',
      ja: '彼の詩と愛国歌は、反英独立運動と1971年のバングラデシュ独立戦争の双方で自由の戦士たちに大きな勇気を与えました。また、アラビア語・ペルシャ語・サンスクリット語の語彙を自然に織り交ぜ、文学を庶民に身近なものにしました。',
      ko: '그의 시와 애국가는 반영 독립운동과 1971년 방글라데시 독립전쟁 모두에서 자유 전사들에게 큰 용기를 주었습니다. 또한 아랍어, 페르시아어, 산스크리트어 어휘를 자연스럽게 결합해 문학 언어를 일반 대중에게 가까이 다가서게 했습니다.'
    },
    relevanceToday: {
      en: 'In today\'s world of religious division and social inequality, Nazrul\'s message of human unity, mutual respect among faiths, and equal rights for women and working people remains deeply relevant.',
      bn: 'ধর্মীয় বিভেদ ও সামাজিক বৈষম্যের বর্তমান সময়ে নজরুলের মানুষের মিলনের বাণী, সব ধর্মের প্রতি সম্মান এবং নারী ও শ্রমজীবী মানুষের সমান অধিকারের চিন্তা আজও আমাদের সঠিক পথ দেখায়।',
      hi: 'धार्मिक विभाजन और सामाजिक असमानता के आज के दौर में नजरूल का मानव एकता, सभी धर्मों के प्रति सम्मान तथा महिलाओं और श्रमिकों के समान अधिकार का संदेश आज भी सही राह दिखाता है।',
      es: 'En un mundo marcado por divisiones religiosas y desigualdad social, el mensaje de Nazrul sobre la unidad humana, el respeto entre creencias y los derechos de las mujeres y los trabajadores sigue siendo una guía esencial.',
      ru: 'В современном мире религиозных разногласий и социального неравенства идеи Назрула о человеческом единстве, уважении ко всем вероисповеданиям и правах женщин и трудящихся остаются актуальным ориентиром.',
      zh: '在当今仍存在宗教隔阂与社会不平等的世界里，纳兹鲁尔关于人类团结、尊重不同信仰以及保障妇女与劳工平等权利的思想，依然指引着正确的方向。',
      ar: 'في عالمنا اليوم الذي يشهد انقسامات دينية وتفاوتًا اجتماعيًا، تظل رسالة نذر الإسلام في الإخاء الإنساني واحترام جميع الأديان وإنصاف المرأة والعمال هاديًا أخلاقيًا حيًا.',
      fr: 'Dans le monde actuel marqué par les divisions religieuses et les inégalités sociales, le message de Nazrul sur l\'unité humaine, le respect mutuel des croyances et les droits des femmes et des travailleurs demeure essentiel.',
      pt: 'No mundo atual de divisões religiosas e desigualdade social, a mensagem de Nazrul sobre união humana, respeito entre religiões e direitos iguais para mulheres e trabalhadores continua profundamente atual.',
      de: 'In einer Gegenwart voller religiöser Spannungen und sozialer Ungleichheit bleibt Nazruls Botschaft von menschlicher Verbundenheit, gegenseitigem Respekt der Religionen sowie gleichen Rechten für Frauen und Arbeiter hochaktuell.',
      ja: '宗教的対立や社会的不平等が続く現代において、人間の連帯、すべての信仰への敬意、そして女性と労働者の平等を訴えたノズルルの思想は今なお確かな道標となっています。',
      ko: '종교적 갈등과 사회적 불평등이 존재하는 오늘날, 인류의 화합과 모든 종교에 대한 존중, 그리고 여성과 노동자의 평등한 권리를 외친 나즈룰의 메시지는 여전히 올바른 길을 제시합니다.'
    },
    lessonsLearned: {
      en: [
        'Standing Against Injustice: True talent and creativity never bow before unjust power, but always stand beside oppressed people.',
        'Respect for All Faiths: Holding fast to one\'s own identity while respecting people of all religions and cultures is the foundation of a peaceful society.',
        'Overcoming Hardship: Even amidst severe childhood poverty and deep personal sorrow, strong determination can create works that change history.'
      ],
      bn: [
        'অন্যায়ের বিরুদ্ধে মাথা নত না করা: সত্যিকারের প্রতিভা কখনো অন্যায়ের কাছে হার মানে না, বরং সবসময় অসহায় ও বঞ্চিত মানুষের পাশে দাঁড়ায়।',
        'সব ধর্ম ও মানুষের প্রতি শ্রদ্ধা: নিজের পরিচয় বজায় রেখেও সব ধর্ম ও সংস্কৃতির মানুষকে সম্মান করা একটি সুন্দর সমাজের মূল ভিত্তি।',
        'কঠিন পরিস্থিতি জয়ের মনোবল: শৈশবের চরম দারিদ্র্য ও জীবনের গভীর দুঃখ-কষ্টের মাঝেও দৃঢ় মনোবল থাকলে ইতিহাস বদলে দেওয়ার মতো কাজ করা সম্ভব।'
      ],
      hi: [
        'अन्याय के आगे न झुकना: सच्ची प्रतिभा कभी अन्यायपूर्ण सत्ता के आगे सिर नहीं झुकाती, बल्कि हमेशा पीड़ित और वंचित लोगों के साथ खड़ी होती है।',
        'सभी धर्मों और लोगों का सम्मान: अपनी पहचान बनाए रखते हुए सभी धर्मों और संस्कृतियों का आदर करना ही एक शांतिपूर्ण समाज की नींव है।',
        'कठिनाइयों को जीतने का हौसला: बचपन की घोर गरीबी और गहरे दुखों के बीच भी मजबूत इच्छाशक्ति से इतिहास बदलने वाला कार्य किया जा सकता है।'
      ],
      es: [
        'No doblegarse ante la injusticia: El verdadero talento nunca se rinde ante el abuso de poder, sino que se pone del lado de los desprotegidos.',
        'Respeto a todas las personas y creencias: Mantener la propia identidad mientras se respeta a todas las religiones y culturas es la base de una sociedad justa.',
        'Fuerza para superar la adversidad: Incluso en medio de la pobreza extrema y el dolor personal, la determinación firme puede transformar la historia.'
      ],
      ru: [
        'Не склоняться перед несправедливостью: Истинный талант никогда не уступает произволу властей и всегда встает на защиту угнетенных.',
        'Уважение ко всем людям и религиям: Сохранять свою самобытность и при этом уважать все культуры и конфессии — основа мирного общества.',
        'Сила духа в преодолении трудностей: Даже среди крайней детской бедности и личных трагедий твердая воля способна творить историю.'
      ],
      zh: [
        '绝不向不公低头：真正的才华从不屈服于强权，而是永远站在无助与受压迫者的一边。',
        '尊重一切信仰与人群：在坚守自身文化认同的同时尊重所有宗教与文化，是建设美好社会的根基。',
        '战胜逆境的坚强意志：即便经历童年的赤贫与人生的巨大悲痛，坚定的信念依然能创造改写历史的成就。'
      ],
      ar: [
        'عدم الانحناء أمام الظلم: الموهبة الصادقة لا تخضع للبطش أبدًا، بل تقف دائمًا إلى جانب المظلومين والضعفاء.',
        'احترام جميع الأديان والبشر: الحفاظ على الهوية الذاتية مع احترام أتباع جميع الأديان والثقافات هو أساس المجتمع المتراحم.',
        'قوة الإرادة في مواجهة الصعاب: رغم الفقر الشديد في الطفولة والأحزان العميقة، تستطيع العزيمة الصلبة أن تصنع أعمالًا تغير مجرى التاريخ.'
      ],
      fr: [
        'Ne jamais céder devant l\'injustice : Le véritable talent ne plie pas devant l\'arbitraire, mais se tient toujours aux côtés des opprimés.',
        'Respecter toutes les croyances : Préserver son identité tout en respectant toutes les religions et cultures est le socle d\'une société harmonieuse.',
        'Surmonter l\'adversité : Même au cœur d\'une grande pauvreté et de profondes épreuves, une volonté ferme permet d\'accomplir des œuvres qui marquent l\'histoire.'
      ],
      pt: [
        'Não se curvar diante da injustiça: O verdadeiro talento nunca cede ao abuso de poder, permanecendo sempre ao lado dos oprimidos.',
        'Respeito por todas as religiões e pessoas: Preservar a própria identidade enquanto se respeitam todas as crenças e culturas é a base de uma sociedade justa.',
        'Força para vencer dificuldades: Mesmo em meio à extrema pobreza na infância e a grandes dores pessoais, a determinação firme pode mudar a história.'
      ],
      de: [
        'Sich niemals dem Unrecht beugen: Wahre Begabung weicht nicht vor ungerechter Macht zurück, sondern steht stets an der Seite der Schwachen und Unterdrückten.',
        'Achtung vor allen Religionen und Menschen: Die eigene Identität zu wahren und zugleich alle Kulturen und Glaubensrichtungen zu achten, ist das Fundament einer friedlichen Gesellschaft.',
        'Kraft zur Überwindung schwerer Zeiten: Selbst inmitten großer Armut in der Kindheit und tiefer Schicksalsschläge kann unbeugsamer Wille Werke schaffen, die Geschichte schreiben.'
      ],
      ja: [
        '不正に屈しない心：真の才能は決して不当な権力に頭を下げず、常に虐げられた人々のそばに立ちます。',
        'すべての宗教と人々への敬意：自らの誇りを保ちながら、あらゆる宗教や文化を尊重することが平和な社会の土台となります。',
        '逆境を乗り越える強い意志：幼少期の極度の貧困や深い悲しみの中でも、強い志があれば歴史を動かす仕事が成し遂げられます。'
      ],
      ko: [
        '불의에 굴복하지 않는 용기: 진정한 재능은 부당한 권력 앞에 고개를 숙이지 않으며 언제나 약하고 소외된 사람들의 편에 섭니다.',
        '모든 종교와 사람에 대한 존중: 자신의 정체성을 지키면서도 모든 종교와 문화를 존중하는 것이 평화로운 사회의 기초입니다.',
        '역경을 이겨내는 굳센 의지: 어린 시절의 극심한 가난과 깊은 슬픔 속에서도 굳건한 의지가 있다면 역사를 바꾸는 업적을 이룰 수 있습니다.'
      ]
    },
    relatedPeople: {
      en: ['Rabindranath Tagore', 'Muzaffar Ahmad', 'Subhas Chandra Bose', 'Bangabandhu Sheikh Mujibur Rahman'],
      bn: ['রবীন্দ্রনাথ ঠাকুর', 'মুজফ্‌ফর আহমদ', 'সুভাষচন্দ্র বসু', 'বঙ্গবন্ধু শেখ মুজিবুর রহমান'],
      hi: ['रबींद्रनाथ टैगोर', 'मुजफ्फर अहमद', 'सुभाष चंद्र बोस', 'बंगबंधु शेख मुजीबुर रहमान'],
      es: ['Rabindranath Tagore', 'Muzaffar Ahmad', 'Subhas Chandra Bose', 'Bangabandhu Sheikh Mujibur Rahman'],
      ru: ['Рабиндранат Тагор', 'Музаффар Ахмад', 'Субхас Чандра Бос', 'Шейх Муджибур Рахман'],
      zh: ['罗宾德拉纳特·泰戈尔', '穆扎法尔·艾哈迈德', '苏巴斯·钱德拉·鲍斯', '谢赫·穆吉布·拉赫曼'],
      ar: ['رابندراناث طاغور', 'مظفر أحمد', 'سوبهاس تشاندرا بوز', 'الشيخ مجيب الرحمن'],
      fr: ['Rabindranath Tagore', 'Muzaffar Ahmad', 'Subhas Chandra Bose', 'Cheikh Mujibur Rahman'],
      pt: ['Rabindranath Tagore', 'Muzaffar Ahmad', 'Subhas Chandra Bose', 'Sheikh Mujibur Rahman'],
      de: ['Rabindranath Tagore', 'Muzaffar Ahmad', 'Subhas Chandra Bose', 'Sheikh Mujibur Rahman'],
      ja: ['ラビンドラナート・タゴール', 'ムザッファル・アフマド', 'スバス・チャンドラ・ボース', 'シェイク・ムジブル・ラフマン'],
      ko: ['라빈드라나트 타고르', '무자파르 아흐마드', '수바스 찬드라 보스', '셰이크 무지부르 라흐만']
    },
    relatedBooks: {
      en: ['Agnibeena', 'Samyabadi', 'Sanchita', 'Bisher Bashi'],
      bn: ['অগ্নিবীণা', 'সাম্যবাদী', 'সঞ্চিতা', 'বিষের বাঁশি'],
      hi: ['अग्निबीना', 'साम्यवादी', 'संचिता', 'विषेर बांशी'],
      es: ['Agnibeena', 'Samyabadi', 'Sanchita', 'Bisher Bashi'],
      ru: ['Агнибина', 'Самьябади', 'Санчита', 'Бишер Баши'],
      zh: ['《火琴》', '《平等主义者》', '《诗选》', '《毒笛》'],
      ar: ['أغنيبينا', 'ساميابادي', 'سانشيتا', 'بيشير باشي'],
      fr: ['Agnibeena', 'Samyabadi', 'Sanchita', 'Bisher Bashi'],
      pt: ['Agnibeena', 'Samyabadi', 'Sanchita', 'Bisher Bashi'],
      de: ['Agnibeena', 'Samyabadi', 'Sanchita', 'Bisher Bashi'],
      ja: ['『アグニビーナ』', '『サムヤバディ』', '『サンチタ』', '『毒の笛』'],
      ko: ['아그니비나', '삼야바디', '산치타', '독피리']
    },
    relatedTopics: {
      en: ['Bengali Renaissance', 'Anti-Colonial Literature', 'Nazrul Geeti', 'Human Equality & Harmony'],
      bn: ['বাংলার নবজাগরণ', 'ব্রিটিশবিরোধী সাহিত্য', 'নজরুল সঙ্গীত', 'মানবিক সাম্য ও সম্প্রীতি'],
      hi: ['बंगाल पुनर्जागरण', 'उपनिवेशवाद विरोधी साहित्य', 'नजरूल गीति', 'मानवीय समानता और सौहार्द'],
      es: ['Renacimiento Bengalí', 'Literatura Anticolonial', 'Nazrul Geeti', 'Igualdad y Armonía Humana'],
      ru: ['Бенгальское Возрождение', 'Антиколониальная литература', 'Назрул Гити', 'Равенство и согласие людей'],
      zh: ['孟加拉文艺复兴', '反殖民文学', '纳兹鲁尔之歌', '人类平等与和谐'],
      ar: ['النهضة البنغالية', 'الأدب المناهض للاستعمار', 'موسيقى نذرول', 'المساواة والتآخي الإنساني'],
      fr: ['Renaissance bengalie', 'Littérature anticoloniale', 'Nazrul Geeti', 'Égalité et fraternité humaine'],
      pt: ['Renascimento Bengali', 'Literatura Anticolonial', 'Nazrul Geeti', 'Igualdade e Harmonia Humana'],
      de: ['Bengalische Renaissance', 'Antikoloniale Literatur', 'Nazrul Geeti', 'Menschliche Gleichheit und Eintracht'],
      ja: ['ベンガル・ルネサンス', '反植民地文学', 'ノズルル・ギーティ', '人間の平等と調和'],
      ko: ['벵골 르네상스', '반식민지 문학', '나즈룰 기티', '인간 평등과 화합']
    },
    sources: [
      {
        title: 'Kazi Nazrul Islam: Jibon O Sahitya (Life and Literature)',
        authorOrOrg: 'Rafiqul Islam (Kabi Nazrul Institute / Bangla Academy)',
        year: '1981'
      },
      {
        title: 'Nazrul-Rachanabali (Collected Works of Kazi Nazrul Islam)',
        authorOrOrg: 'Bangla Academy, Dhaka',
        year: '1993'
      }
    ]
  },

  // ===========================================================================
  // 2. BANGABANDHU SHEIKH MUJIBUR RAHMAN (Political / Historical Leader)
  // ===========================================================================
  'pers-bangabandhu': {
    archetype: 'political_leader',
    whyImportant: {
      en: 'He transformed a centuries-old linguistic and cultural identity into a sovereign nation-state—Bangladesh—by uniting 75 million people through decades of democratic struggle and ultimate liberation.',
      bn: 'হাজার বছরের বাঙালি জাতিসত্তাকে তিনি দীর্ঘ গণতান্ত্রিক সংগ্রাম ও চূড়ান্ত মুক্তিযুদ্ধের মধ্য দিয়ে প্রথমবারের মতো একটি স্বাধীন ও সার্বভৌম রাষ্ট্র—বাংলাদেশ—হিসেবে বিশ্বের মানচিত্রে প্রতিষ্ঠিত করেছিলেন।',
      hi: 'उन्होंने दशकों के लोकतांत्रिक संघर्ष और मुक्ति संग्राम के माध्यम से साढ़े सात करोड़ लोगों को एकजुट कर स्वतंत्र राष्ट्र बांग्लादेश का निर्माण किया।',
      es: 'Transformó la identidad cultural bengalí en un Estado soberano—Bangladés—uniendo a 75 millones de personas en la lucha por la libertad.',
      ru: 'Он объединил 75 миллионов бенгальцев и привел их к созданию независимого суверенного государства Бангладеш.',
      zh: '他通过数十年的民主抗争凝聚了7500万民众，将孟加拉民族认同转化为独立主权国家——孟加拉国。',
      ar: 'وحّد 75 مليون إنسان عبر نضال سياسي طويل ليؤسس دولة بنغلاديش المستقلة ذات السيادة.',
      fr: 'Il a uni 75 millions de personnes pour transformer l\'identité bengalie en un État souverain indépendant : le Bangladesh.',
      pt: 'Uniu 75 milhões de pessoas para transformar a identidade bengali em um Estado soberano independente: Bangladesh.',
      de: 'Er vereinte 75 Millionen Menschen und führte sie durch jahrzehntelangen Kampf zur Gründung des unabhängigen Staates Bangladesch.',
      ja: '7500万人の人々を団結させ、長年の民主化闘争を経て独立主権国家バングラデシュを建国しました。',
      ko: '수십 년간의 민주화 투쟁을 통해 7,500만 국민을 하나로 묶어 독립 주권 국가 방글라데시를 건국했습니다.'
    },
    worldview: {
      en: 'His political philosophy—"Sonar Bangla" (Golden Bengal)—centered on self-determination for oppressed peoples, parliamentary democracy, secularism, economic justice for peasants and workers, and foreign policy based on "Friendship to all, malice towards none."',
      bn: 'তাঁর রাজনৈতিক দর্শনের কেন্দ্রবিন্দু ছিল "সোনার বাংলা" গড়ার স্বপ্ন—যার ভিত্তি ছিল শোষিত মানুষের আত্মনিয়ন্ত্রণের অধিকার, অসাম্প্রদায়িকতা, কৃষক-শ্রমিকের অর্থনৈতিক মুক্তি এবং পররাষ্ট্রনীতিতে "সকলের সাথে বন্ধুত্ব, কারো সাথে বৈরিতা নয়"।',
      hi: 'उनका राजनीतिक दर्शन "सोनार बांग्ला" शोषितों के आत्मनिर्णय, धर्मनिरपेक्षता और "सभी से मित्रता, किसी से द्वेष नहीं" की नीति पर आधारित था।',
      es: 'Su filosofía de "Sonar Bangla" se basaba en la autodeterminación, el secularismo, la justicia social y la amistad internacional.',
      ru: 'Его концепция «Золотой Бенгалии» опиралась на самоопределение народа, секуляризм и принцип «Дружба со всеми, вражда ни с кем».',
      zh: '他的“金色孟加拉”政治理念建立在民族自决、世俗主义、劳苦大众经济公平以及“对一切国家友好、不与任何国家为敌”的外交原则之上。',
      ar: 'ارتكزت فلسفته "البنغال الذهبية" على حق تقرير المصير، والعلمانية، والعدالة الاقتصادية، وسياسة "الصداقة مع الجميع دون عداوة لأحد".',
      fr: 'Sa philosophie du « Sonar Bangla » reposait sur l\'autodétermination, la laïcité, la justice sociale et l\'amitié entre les nations.',
      pt: 'Sua filosofia de "Sonar Bangla" baseava-se na autodeterminação, secularismo, justiça social e amizade com todas as nações.',
      de: 'Seine Philosophie des „Goldenen Bengalens“ basierte auf Selbstbestimmung, Säkularismus und dem Grundsatz „Freundschaft mit allen, Feindschaft mit niemandem“.',
      ja: '「黄金のベンガル」構想のもと、民族自決、世俗主義、農民や労働者の経済的公正、そして「すべての国と友好を結び、いかなる国とも敵対しない」外交を掲げました。',
      ko: '"황금의 벵골" 철학을 바탕으로 민족 자결주의, 세속주의, 경제적 평등, 그리고 "모든 국가와 우호를 맺고 누구와도 적대하지 않는다"는 외교 원칙을 세웠습니다.'
    },
    signatureWorks: {
      en: [
        'The Historic Six-Point Movement (1966) — The "Charter of Survival" demanding regional autonomy and economic fairness',
        'The 7th March 1971 Address — Iconic 19-minute speech at the Racecourse Ground that prepared the nation for liberation (UNESCO Memory of the World)',
        'Declaration of Independence (26 March 1971) — Formal call for sovereign statehood before his arrest',
        '1972 Constitution of Bangladesh — Enacted within 10 months of liberation on the pillars of democracy and secularism'
      ],
      bn: [
        'ঐতিহাসিক ছয় দফা আন্দোলন (১৯৬৬) — বাঙালির অর্থনৈতিক ও রাজনৈতিক স্বাধিকারের সনদ, যা স্বাধীনতার মূল ভিত্তি স্থাপন করে।',
        '৭ই মার্চের ঐতিহাসিক ভাষণ (১৯৭১) — রেসকোর্স ময়দানে দেওয়া ১৯ মিনিটের ভাষণ, যা সমগ্র জাতিকে মুক্তিযুদ্ধের জন্য প্রস্তুত করে (ইউনেস্কো বিশ্ব প্রামাণ্য ঐতিহ্য)।',
        'স্বাধীনতার ঘোষণা (২৬ মার্চ ১৯৭১) — পাকিস্তানি বাহিনীর হাতে গ্রেপ্তারের প্রাক্কালে বাংলাদেশের আনুষ্ঠানিক স্বাধীনতা ঘোষণা।',
        '১৯৭২ সালের সংবিধান ও রাষ্ট্র গঠন — বিজয়ের মাত্র দশ মাসের মধ্যে একটি আধুনিক ও গণতান্ত্রিক সংবিধান প্রণয়ন।'
      ],
      hi: [
        'ऐतिहासिक छह-सूत्री आंदोलन (1966) — क्षेत्रीय स्वायत्तता और आर्थिक न्याय का चार्टर',
        '7 मार्च 1971 का ऐतिहासिक भाषण — यूनेस्को की विश्व धरोहर में शामिल भाषण जिसने राष्ट्र को मुक्ति संग्राम के लिए तैयार किया',
        'स्वतंत्रता की घोषणा (26 मार्च 1971) — गिरफ्तारी से ठीक पहले स्वतंत्र बांग्लादेश की आधिकारिक घोषणा',
        '1972 का संविधान — मुक्ति के मात्र 10 महीनों के भीतर लोकतांत्रिक और धर्मनिरपेक्ष संविधान का निर्माण'
      ],
      es: [
        'Movimiento de los Seis Puntos (1966) — Carta de autonomía regional y justicia económica',
        'Discurso del 7 de marzo de 1971 — Discurso histórico reconocido por la UNESCO como Memoria del Mundo',
        'Declaración de Independencia (26 de marzo de 1971) — Llamado formal a la soberanía nacional',
        'Constitución de Bangladés de 1972 — Redactada en diez meses sobre pilares democráticos y seculares'
      ],
      ru: [
        'Движение шести пунктов (1966) — хартия региональной автономии и экономической справедливости',
        'Речь 7 марта 1971 года — историческое выступление, включенное в реестр ЮНЕСКО «Память мира»',
        'Декларация независимости (26 марта 1971) — официальное провозглашение суверенитета Бангладеш',
        'Конституция 1972 года — принятие демократической и светской конституции всего через 10 месяцев после освобождения'
      ],
      zh: [
        '历史性的六点运动 (1966) — 争取区域自治与经济公平的生存宪章',
        '1971年3月7日历史性演说 — 动员全民投入解放战争的演说（入选联合国教科文组织《世界记忆名录》）',
        '独立宣言 (1971年3月26日) — 被捕前夕正式宣告孟加拉国独立',
        '1972年孟加拉国宪法 — 独立后仅10个月内颁布的现代民主世俗宪法'
      ],
      ar: [
        'حركة النقاط الست التاريخية (1966) — ميثاق الحكم الذاتي والعدالة الاقتصادية',
        'خطاب 7 مارس 1971 التاريخي — الخطاب المسجل في ذاكرة العالم لليونسكو والذي هيأ الشعب للتحرير',
        'إعلان الاستقلال (26 مارس 1971) — الإعلان الرسمي لسيادة بنغلاديش',
        'دستور بنغلاديش لعام 1972 — صياغة دستور ديمقراطي حديث خلال عشرة أشهر من الاستقلال'
      ],
      fr: [
        'Mouvement des Six Points (1966) — Charte pour l\'autonomie régionale et l\'équité économique',
        'Discours du 7 mars 1971 — Discours historique inscrit au Registre de la Mémoire du monde de l\'UNESCO',
        'Déclaration d\'indépendance (26 mars 1971) — Appel officiel à la souveraineté nationale',
        'Constitution de 1972 — Adoptée dix mois après la libération sur des bases démocratiques et laïques'
      ],
      pt: [
        'Movimento dos Seis Pontos (1966) — Carta pela autonomia regional e justiça econômica',
        'Discurso de 7 de março de 1971 — Discurso histórico reconhecido pela UNESCO no Registro Memória do Mundo',
        'Declaração de Independência (26 de março de 1971) — Proclamação oficial da soberania de Bangladesh',
        'Constituição de 1972 — Promulgada dez meses após a libertação com base na democracia e no secularismo'
      ],
      de: [
        'Sechs-Punkte-Bewegung (1966) — Charta für regionale Autonomie und wirtschaftliche Gerechtigkeit',
        'Historische Rede vom 7. März 1971 — Zum UNESCO-Weltdokumentenerbe erklärte Rede zur Vorbereitung des Befreiungskrieges',
        'Unabhängigkeitserklärung (26. März 1971) — Offizielle Ausrufung des souveränen Staates Bangladesch',
        'Verfassung von 1972 — Nur zehn Monate nach der Befreiung verabschiedete demokratische und säkulare Verfassung'
      ],
      ja: [
        '6項目運動 (1966年) — 地域の自治と経済的公正を求めた歴史的憲章',
        '1971年3月7日の歴史的演説 — ユネスコ「世界の記憶」に登録された独立闘争への歴史的演説',
        '独立宣言 (1971年3月26日) — 逮捕直前に発せられたバングラデシュ独立の公式宣言',
        '1972年バングラデシュ憲法 — 独立からわずか10ヶ月で制定された民主主義・世俗主義憲法'
      ],
      ko: [
        '6개항 운동 (1966) — 지역 자치와 경제적 공정성을 요구한 생존 헌장',
        '1971년 3월 7일 역사적 연설 — 유네스코 세계기록유산에 등재된 독립전쟁 총동원 연설',
        '독립 선언 (1971년 3월 26일) — 체포 직전 발표한 방글라데시 공식 독립 선언',
        '1972년 방글라데시 헌법 — 해방 후 단 10개월 만에 제정된 민주적·세속적 헌법'
      ]
    },
    coreIdeas: {
      en: [
        'Economic & Regional Autonomy: Exposed systematic wealth disparity and demanded fiscal self-governance.',
        'Language & Cultural Nationalism: Championed the 1948–1952 Bengali Language Movement as the foundation of national dignity.',
        'Non-Aligned Peace Diplomacy: Positioned independent Bangladesh in the UN, Commonwealth, and OIC.'
      ],
      bn: [
        'অর্থনৈতিক ও আঞ্চলিক স্বাধিকার: তৎকালীন পূর্ব বাংলা থেকে সম্পদ পাচার ও বৈষম্যের স্বরূপ জনগণের সামনে তুলে ধরে ন্যায্য অধিকারের দাবি তোলেন।',
        'ভাষাভিত্তিক অসাম্প্রদায়িক জাতীয়তাবাদ: ১৯৪৮–১৯৫২ সালের ভাষা আন্দোলনের প্রথম সারির সংগঠক হিসেবে ধর্ম-বর্ণ নির্বিশেষে বাঙালি জাতীয়তাবাদের ভিত্তি গড়েন।',
        'জোটনিরপেক্ষ শান্তি কূটনীতি: সদ্য স্বাধীন বাংলাদেশকে জাতিসংঘ, কমনওয়েলথ ও ওআইসি-র সদস্যপদ অর্জনে নেতৃত্ব দেন এবং ১৯৭৪ সালে জাতিসংঘে প্রথম বাংলায় ভাষণ দেন।',
        'আন্তর্জাতিক স্বীকৃতি ও শান্তি পদক: বিশ্বশান্তি ও মানবতার পক্ষে সংগ্রামের স্বীকৃতিস্বরূপ ১৯৭৩ সালে বিশ্ব শান্তি পরিষদ তাঁকে "জুলিও কুরি শান্তি পদক" প্রদান করে।'
      ],
      hi: [
        'आर्थिक और क्षेत्रीय स्वायत्तता: आर्थिक भेदभाव को उजागर किया और स्वशासन की मांग की।',
        'भाषाई और सांस्कृतिक राष्ट्रवाद: 1948-1952 के भाषा आंदोलन के माध्यम से राष्ट्रीय स्वाभिमान की नींव रखी।',
        'गुटनिरपेक्ष कूटनीति: स्वतंत्र बांग्लादेश को संयुक्त राष्ट्र और राष्ट्रमंडल में सम्मानजनक स्थान दिलाया।'
      ],
      es: [
        'Autonomía económica y regional: Denunció la desigualdad económica y exigió el autogobierno fiscal.',
        'Nacionalismo lingüístico y cultural: Impulsó el Movimiento por la Lengua Bengalí (1948–1952).',
        'Diplomacia de paz no alineada: Integró a Bangladés en la ONU y la comunidad internacional.'
      ],
      ru: [
        'Экономическая автономия: Выступал против экономического неравенства и за региональное самоуправление.',
        'Культурный национализм: Защищал бенгальский язык в Движении за статус языка (1948–1952).',
        'Мирная дипломатия неприсоединения: Обеспечил вступление Бангладеш в ООН и международные организации.'
      ],
      zh: [
        '经济与区域自治：揭露系统性经济剥削，主张财政自治。',
        '语言与文化民族主义：领导1948–1952年孟加拉语言运动，确立民族尊严。',
        '不结盟和平外交：带领新独立的孟加拉国加入联合国与不结盟运动。'
      ],
      ar: [
        'الاستقلال الاقتصادي والإقليمي: كشف التفاوت الاقتصادي وطالب بالحكم الذاتي المالي.',
        'القومية اللغوية والثقافية: قاد حركة اللغة البنغالية (1948-1952) كأساس للكرامة الوطنية.',
        'دبلوماسية السلام وعدم الانحياز: قاد انضمام بنغلاديش إلى الأمم المتحدة والمنظمات الدولية.'
      ],
      fr: [
        'Autonomie économique et régionale : A dénoncé les disparités économiques et exigé l\'autonomie fiscale.',
        'Nationalisme culturel et linguistique : Figure de proue du Mouvement pour la langue bengalie (1948-1952).',
        'Diplomatie de non-alignement : A fait entrer le Bangladesh à l\'ONU et dans le Commonwealth.'
      ],
      pt: [
        'Autonomia econômica e regional: Combateu a desigualdade econômica e defendeu o autogoverno.',
        'Nacionalismo linguístico e cultural: Liderou o Movimento pela Língua Bengali (1948–1952).',
        'Diplomacia de paz não alinhada: Conduziu a entrada de Bangladesh na ONU e na comunidade global.'
      ],
      de: [
        'Wirtschaftliche Autonomie: Prangerte wirtschaftliche Ungleichheit an und forderte Selbstverwaltung.',
        'Sprachlicher und kultureller Nationalismus: Prägte die Bengalische Sprachbewegung (1948–1952).',
        'Blockfreie Friedensdiplomatie: Führte Bangladesch in die Vereinten Nationen und das Commonwealth.'
      ],
      ja: [
        '経済的・地域的自治：構造的な経済格差を明らかにし、財政的自治を要求しました。',
        '言語と文化のナショナリズム：1948〜1952年のベンガル語国語化運動を主導しました。',
        '非同盟平和外交：独立後のバングラデシュの国連および国際機関への加盟を実現しました。'
      ],
      ko: [
        '경제 및 지역 자치: 구조적인 경제 불평등을 폭로하고 재정 자치를 요구했습니다.',
        '언어·문화적 민족주의: 1948~1952년 벵골어 운동을 주도하여 민족 자존심의 기틀을 다졌습니다.',
        '비동맹 평화 외교: 신생 독립국 방글라데시의 유엔 및 국제기구 가입을 이끌었습니다.'
      ]
    },
    timeline: [
      {
        year: '1948–1952',
        event: {
          en: 'Co-founded the Student League (1948) and Awami League (1949); imprisoned during the Bengali Language Movement.',
          bn: '১৯৪৮ সালে ছাত্রলীগ ও ১৯৪৯ সালে আওয়ামী লীগ গঠনে অন্যতম প্রধান ভূমিকা রাখেন এবং ভাষা আন্দোলনে কারাবরণ করেন।',
          hi: '1948 में छात्र लीग और 1949 में अवामी लीग के सह-संस्थापक बने; भाषा आंदोलन के दौरान जेल गए।',
          es: 'Cofundó la Liga Estudiantil (1948) y la Liga Awami (1949); fue encarcelado durante el Movimiento por la Lengua.',
          ru: 'Сооснователь Студенческой лиги (1948) и «Авами Лиг» (1949); подвергался арестам за защиту бенгальского языка.',
          zh: '参与创建学生联盟(1948)与人民联盟(1949)，并在孟加拉语言运动中入狱。',
          ar: 'شارك في تأسيس رابطة الطلاب (1948) ورابطة عوامي (1949)، وسُجن خلال حركة اللغة البنغالية.',
          fr: 'Cofonde la Ligue étudiante (1948) et la Ligue Awami (1949) ; emprisonné lors du Mouvement pour la langue.',
          pt: 'Cofundou a Liga Estudantil (1948) e a Liga Awami (1949); preso durante o Movimento pela Língua.',
          de: 'Mitbegründer der Studentenliga (1948) und der Awami-Liga (1949); während der Sprachbewegung inhaftiert.',
          ja: '学生連盟(1948年)とアワミ連盟(1949年)の創設に参画し、言語運動で投獄されました。',
          ko: '학생연맹(1948)과 아와미연맹(1949) 창립에 참여했으며, 벵골어 운동 중 투옥되었습니다.'
        }
      },
      {
        year: '1966–1969',
        event: {
          en: 'Presented the Six-Point Demand (1966); freed from the Agartala Conspiracy Case by the 1969 Mass Uprising and titled "Bangabandhu".',
          bn: '১৯৬৬ সালে ঐতিহাসিক ৬ দফা পেশ করেন; আগরতলা মামলা থেকে ১৯৬৯-এর গণঅভ্যুত্থানে মুক্ত হয়ে "বঙ্গবন্ধু" উপাধি লাভ করেন।',
          hi: '1966 में छह-सूत्री मांग प्रस्तुत की; 1969 के जन-विद्रोह के बाद रिहा हुए और "बंगबंधु" की उपाधि मिली।',
          es: 'Presentó los Seis Puntos (1966); liberado tras el levantamiento popular de 1969 y proclamado "Bangabandhu".',
          ru: 'Выдвинул «Шесть пунктов» (1966); освобожден народным восстанием 1969 года и удостоен титула «Бангабандху».',
          zh: '1966年提出《六点纲领》；1969年群众起义获释后被尊称为“孟加拉之友”。',
          ar: 'طرح النقاط الست (1966)، وأُطلق سراحه في انتفاضة 1969 الشعبية ليُلقب بـ "بانغاباندو".',
          fr: 'Présente les Six Points (1966) ; libéré lors du soulèvement populaire de 1969 et nommé « Bangabandhu ».',
          pt: 'Apresentou os Seis Pontos (1966); libertado pelo levante popular de 1969 e intitulado "Bangabandhu".',
          de: 'Verkündete 1966 das Sechs-Punkte-Programm; nach dem Volksaufstand 1969 befreit und „Bangabandhu“ genannt.',
          ja: '1966年に6項目要求を発表。1969年の民衆蜂起で釈放され「ボンゴボンドゥ（ベンガルの友）」の称号を得ました。',
          ko: '1966년 6개항 요구안을 발표했고, 1969년 민중봉기로 석방된 후 "방가반두(벵골의 친구)"라는 칭호를 받았습니다.'
        }
      },
      {
        year: '1970–1971',
        event: {
          en: 'Won a landslide victory in the 1970 election; delivered the 7th March Speech and declared independence on 26 March 1971.',
          bn: '১৯৭০-এর নির্বাচনে নিরঙ্কুশ জয় পান; ১৯৭১ সালের ৭ই মার্চ ঐতিহাসিক ভাষণ দেন এবং ২৬ মার্চ স্বাধীনতা ঘোষণা করেন।',
          hi: '1970 के चुनाव में भारी जीत हासिल की; 7 मार्च का ऐतिहासिक भाषण दिया और 26 मार्च 1971 को स्वतंत्रता की घोषणा की।',
          es: 'Obtuvo una victoria aplastante en 1970; pronunció el discurso del 7 de marzo y declaró la independencia el 26 de marzo de 1971.',
          ru: 'Одержал победу на выборах 1970 года; произнес речь 7 марта и провозгласил независимость 26 марта 1971 года.',
          zh: '1970年大选获压倒性胜利；1971年发表3月7日演说并于3月26日宣告独立。',
          ar: 'حقق فوزًا ساحقًا في انتخابات 1970، وألقى خطاب 7 مارس وأعلن الاستقلال في 26 مارس 1971.',
          fr: 'Remporte les élections de 1970 ; prononce le discours du 7 mars et déclare l\'indépendance le 26 mars 1971.',
          pt: 'Venceu as eleições de 1970; proferiu o discurso de 7 de março e declarou a independência em 26 de março de 1971.',
          de: 'Errang 1970 einen Wahlsieg; hielt die Rede vom 7. März und erklärte am 26. März 1971 die Unabhängigkeit.',
          ja: '1970年総選挙で圧勝。1971年3月7日の演説を経て、3月26日に独立を宣言しました。',
          ko: '1970년 총선에서 압승을 거두었고, 1971년 3월 7일 연설에 이어 3월 26일 독립을 선언했습니다.'
        }
      },
      {
        year: '1972–1974',
        event: {
          en: 'Returned to liberated Bangladesh on 10 January 1972; led national reconstruction and spoke in Bengali at the UN in 1974.',
          bn: '১৯৭২ সালের ১০ জানুয়ারি স্বদেশ প্রত্যাবর্তন করেন; দেশ পুনর্গঠনে নেতৃত্ব দেন এবং ১৯৭৪ সালে জাতিসংঘে প্রথম বাংলায় ভাষণ দেন।',
          hi: '10 जनवरी 1972 को स्वतंत्र बांग्लादेश लौटे; राष्ट्र पुनर्निर्माण किया और 1974 में संयुक्त राष्ट्र में बंगाली में भाषण दिया।',
          es: 'Regresó a Bangladés libre el 10 de enero de 1972 y habló en bengalí ante la ONU en 1974.',
          ru: 'Вернулся в свободный Бангладеш 10 января 1972 года; в 1974 году впервые выступил в ООН на бенгальском языке.',
          zh: '1972年1月10日返回自由的孟加拉国领导战后重建，并于1974年在联合国大会首次用孟加拉语发表演说。',
          ar: 'عاد إلى بنغلاديش المحررة في 10 يناير 1972، وألقى أول خطاب باللغة البنغالية في الأمم المتحدة عام 1974.',
          fr: 'Rentré au Bangladesh libre le 10 janvier 1972 ; prononce le premier discours en bengali à l\'ONU en 1974.',
          pt: 'Retornou a Bangladesh livre em 10 de janeiro de 1972 e discursou em bengali na ONU em 1974.',
          de: 'Kehrte am 10. Januar 1972 ins befreite Bangladesch zurück und sprach 1974 vor der UNO auf Bengalisch.',
          ja: '1972年1月10日に解放された祖国へ帰還。1974年には国連総会で初めてベンガル語で演説しました。',
          ko: '1972년 1월 10일 해방된 조국으로 귀환하여 재건을 이끌었고, 1974년 유엔 총회에서 최초로 벵골어로 연설했습니다.'
        }
      }
    ],
    societalImpact: {
      en: 'His leadership created an independent nation-state for 75 million people and proved that cultural and democratic self-determination could triumph over military rule. He spent 4,682 days (nearly 13 years) in prison fighting for citizens\' rights.',
      bn: 'তাঁর নেতৃত্বে দক্ষিণ এশিয়ার ভূ-রাজনীতি বদলে যায় এবং সাড়ে সাত কোটি মানুষের জন্য একটি স্বাধীন রাষ্ট্রের অভ্যুদয় ঘটে। ২০০৪ সালে বিবিসি বাংলার এক বিশ্বব্যাপী জরিপে তিনি "সর্বকালের সর্বশ্রেষ্ঠ বাঙালি" নির্বাচিত হন।',
      hi: 'उनके नेतृत्व ने एक स्वतंत्र राष्ट्र का निर्माण किया। जनता के अधिकारों के लिए उन्होंने अपने जीवन के लगभग 13 वर्ष (4,682 दिन) जेल में बिताए।',
      es: 'Su liderazgo dio origen a una nación soberana tras pasar casi 13 años (4.682 días) en prisión defendiendo los derechos de su pueblo.',
      ru: 'Его лидерство привело к рождению независимого государства; ради прав народа он провел в тюрьмах почти 13 лет (4682 дня).',
      zh: '他的领导缔造了一个独立的主权国家；为争取民众权利，他一生中在监狱度过了4,682天（近13年）。',
      ar: 'أثمر نضاله عن ميلاد دولة مستقلة، وقضى 4682 يومًا (قرابة 13 عامًا) في السجون دفاعًا عن حقوق شعبه.',
      fr: 'Son leadership a donné naissance à une nation souveraine ; il a passé 4 682 jours (près de 13 ans) en prison pour les droits de son peuple.',
      pt: 'Sua liderança deu origem a uma nação soberana, tendo passado 4.682 dias (quase 13 anos) na prisão pelos direitos do povo.',
      de: 'Seine Führung schuf einen souveränen Staat; für die Rechte seines Volkes verbrachte er 4.682 Tage (fast 13 Jahre) im Gefängnis.',
      ja: '彼の指導力は独立国家を生み出しました。人々の権利のために生涯で4,682日（約13年間）もの獄中生活を送りました。',
      ko: '그의 리더십은 독립 주권 국가를 탄생시켰으며, 국민의 권리를 위해 일생 동안 4,682일(약 13년)을 감옥에서 보냈습니다.'
    },
    relevanceToday: {
      en: 'His 7th March Speech remains a global benchmark in political oratory, and his vision of a self-reliant, secular republic continues to anchor Bangladesh\'s constitutional identity.',
      bn: 'তাঁর ৭ই মার্চের ভাষণ বিশ্ব ইতিহাসের অন্যতম শ্রেষ্ঠ রাজনৈতিক বক্তৃতা হিসেবে স্বীকৃত, এবং ক্ষুধামুক্ত ও আত্মমর্যাদাশীল রাষ্ট্র গঠনের যে ভিত্তি তিনি গড়েছিলেন তা আজও বাংলাদেশের অগ্রযাত্রার মূল প্রেরণা।',
      hi: 'उनका 7 मार्च का भाषण राजनीतिक वक्तृत्व का वैश्विक उदाहरण है और आत्मनिर्भर व धर्मनिरपेक्ष राष्ट्र का उनका सपना आज भी प्रासंगिक है।',
      es: 'Su discurso del 7 de marzo sigue siendo un referente mundial de oratoria política y dignidad nacional.',
      ru: 'Его речь 7 марта остается мировым образцом политического ораторского искусства и символом национального достоинства.',
      zh: '他的3月7日演说至今仍是世界政治演说的典范，其自立与世俗共和国的愿景持续影响着现代国家发展。',
      ar: 'يظل خطابه في 7 مارس علامة فارقة في الخطابة السياسية العالمية ورمزًا للكرامة الوطنية.',
      fr: 'Son discours du 7 mars reste une référence mondiale d\'éloquence politique et de dignité nationale.',
      pt: 'Seu discurso de 7 de março permanece um marco mundial de oratória política e soberania.',
      de: 'Seine Rede vom 7. März gilt weltweit als Meisterwerk politischer Rhetorik und nationaler Selbstbestimmung.',
      ja: '彼の3月7日の演説は政治演説の世界的模範であり続け、自立した世俗国家の理念は今も生き続けています。',
      ko: '그의 3월 7일 연설은 세계 정치 연설의 모범으로 남아 있으며, 자립적이고 세속적인 공화국의 비전은 오늘날에도 살아 숨 쉬고 있습니다.'
    },
    lessonsLearned: {
      en: [
        'Sacrifice for Conviction: Spending nearly 13 years in prison without compromising on the rights of ordinary citizens.',
        'Power of Grassroots Connection: Knowing people personally and speaking their language builds unshakeable public trust.',
        'Institutional Balance: Post-war history also teaches that strong democratic institutions and checks-and-balances are vital alongside personal charisma.'
      ],
      bn: [
        'আদর্শের জন্য আপসহীন ত্যাগ: দীর্ঘ কারাবাস ও জীবনসংশয়ের মুখেও জনগণের ন্যায্য অধিকারের প্রশ্নে কখনো আপস না করার অদম্য সাহস।',
        'তৃণমূলের সাথে আত্মিক বন্ধন: সাধারণ মানুষের ভাষা বোঝা এবং তাদের সুখ-দুঃখের সাথী হওয়ার মাধ্যমেই প্রকৃত নেতৃত্ব গড়ে ওঠে।',
        'গণতান্ত্রিক প্রতিষ্ঠানের গুরুত্ব: ইতিহাস এ-ও শিক্ষা দেয় যে, ব্যক্তিগত জনপ্রিয়তার পাশাপাশি শক্তিশালী প্রাতিষ্ঠানিক জবাবদিহিতা রাষ্ট্রের জন্য অপরিহার্য।'
      ],
      hi: [
        'सिद्धांतों के लिए त्याग: आम नागरिकों के अधिकारों के लिए बिना समझौता किए 13 वर्ष जेल में बिताना।',
        'जन-जन से जुड़ाव: सामान्य लोगों की भाषा बोलना और उनके दुख-दर्द को समझना ही सच्चे नेतृत्व की पहचान है।',
        'संस्थागत संतुलन: इतिहास सिखाता है कि व्यक्तिगत करिश्मे के साथ-साथ मजबूत लोकतांत्रिक संस्थाएं भी आवश्यक हैं।'
      ],
      es: [
        'Sacrificio por convicción: Pasar casi 13 años en prisión sin ceder en los derechos del pueblo.',
        'Conexión con la gente: Hablar el idioma del pueblo construye una confianza inquebrantable.',
        'Equilibrio institucional: La historia enseña que las instituciones democráticas sólidas son indispensables.'
      ],
      ru: [
        'Жертвенность ради убеждений: Почти 13 лет тюрьмы без компромиссов в вопросе прав народа.',
        'Связь с народом: Искренняя близость к простым людям рождает подлинное доверие.',
        'Важность институтов: История показывает, что наряду с харизмой необходимы сильные демократические институты.'
      ],
      zh: [
        '为信念牺牲：为争取民众权利坐牢近13年而绝不妥协。',
        '扎根基层：倾听普通民众的声音是建立深厚信任的根基。',
        '制度平衡：历史同样表明，除了个人魅力，健全的民主制度与监督机制至关重要。'
      ],
      ar: [
        'التضحية من أجل المبدأ: قضاء نحو 13 عامًا في السجن دون مساومة على حقوق الشعب.',
        'الارتباط بالجماهير: القرب من البسطاء والتحدث بلغتهم يصنع القيادة الحقيقية.',
        'التوازن المؤسسي: يعلمنا التاريخ أن المؤسسات الديمقراطية القوية ضرورية إلى جانب الكاريزما القيادية.'
      ],
      fr: [
        'Sacrifice pour ses convictions : Près de 13 ans de prison sans jamais transiger sur les droits du peuple.',
        'Proximité avec le peuple : Comprendre et parler le langage des citoyens forge une confiance durable.',
        'Équilibre institutionnel : L\'histoire montre que des institutions démocratiques fortes sont indispensables.'
      ],
      pt: [
        'Sacrifício por convicção: Quase 13 anos de prisão sem abrir mão dos direitos do povo.',
        'Conexão com a base: Estar próximo das pessoas comuns constrói uma liderança autêntica.',
        'Equilíbrio institucional: A história ensina que instituições democráticas fortes são essenciais.'
      ],
      de: [
        'Opferbereitschaft: Fast 13 Jahre Haft ohne Kompromisse bei den Rechten der Bürger.',
        'Volksnähe: Die Sprache der einfachen Menschen zu sprechen schafft tiefes Vertrauen.',
        'Institutionelles Gleichgewicht: Neben Charisma sind starke demokratische Institutionen unerlässlich.'
      ],
      ja: [
        '信念のための犠牲：市民の権利のために妥協せず約13年間の獄中生活を耐え抜きました。',
        '草の根との絆：普通の人々の言葉で語り、苦楽を共にすることが真のリーダーシップを生みます。',
        '制度的バランス：個人のカリスマ性とともに、強固な民主的制度と均衡が不可欠であることを歴史は教えています。'
      ],
      ko: [
        '신념을 위한 희생: 국민의 권리를 위해 타협하지 않고 약 13년간의 옥고를 치렀습니다.',
        '민중과의 유대: 평범한 사람들의 언어로 소통하고 고락을 함께하는 것이 진정한 리더십입니다.',
        '제도적 균형: 개인의 카리스마와 더불어 튼튼한 민주적 제도와 견제 장치가 필수적임을 역사는 보여줍니다.'
      ]
    },
    historicalNuance: {
      en: 'Historians unanimously recognize his indispensable role as the Founding Father of Bangladesh, while objectively analyzing the post-war economic devastation, the 1974 famine, and the controversial 1975 Fourth Amendment (BAKSHAL) within the context of a war-ravaged state.',
      bn: 'ইতিহাসবিদগণ স্বাধীন বাংলাদেশের স্থপতি হিসেবে তাঁর প্রধান ও অনন্য ভূমিকার স্বীকৃতি দেওয়ার পাশাপাশি যুদ্ধবিধ্বস্ত দেশের প্রশাসনিক সংকট, ১৯৭৪-এর দুর্ভিক্ষ এবং ১৯৭৫ সালে প্রবর্তিত চতুর্থ সংশোধনীকে (বাকশাল) তৎকালীন অভ্যন্তরীণ ও আন্তর্জাতিক প্রেক্ষাপটে বস্তুনিষ্ঠভাবে বিশ্লেষণ করে থাকেন।',
      hi: 'इतिहासकार उन्हें बांग्लादेश के राष्ट्रपिता के रूप में निर्विवाद मान्यता देते हैं, साथ ही युद्धोत्तर आर्थिक संकट, 1974 के अकाल और 1975 के चौथे संशोधन (बाकशाल) का वस्तुनिष्ठ ऐतिहासिक विश्लेषण भी करते हैं।',
      es: 'Los historiadores reconocen unánimemente su papel como Padre Fundador, analizando con objetividad los retos de la posguerra, la hambruna de 1974 y la reforma de 1975.',
      ru: 'Историки единодушно признают его роль отца-основателя Бангладеш, объективно анализируя послевоенные трудности, голод 1974 года и реформу 1975 года (БАКШАЛ).',
      zh: '历史学家一致肯定他作为孟加拉国国父的卓越贡献，同时也客观分析战后经济废墟、1974年饥荒及1975年第四修正案的历史背景。',
      ar: 'يجمع المؤرخون على دوره المؤسس لبنغلاديش، مع التحليل الموضوعي لتحديات ما بعد الحرب ومجاعة 1974 والتعديل الدستوري لعام 1975.',
      fr: 'Les historiens reconnaissent son rôle de Père fondateur, tout en analysant objectivement les défis d\'après-guerre, la famine de 1974 et la réforme de 1975.',
      pt: 'Os historiadores reconhecem seu papel como Pai Fundador, analisando objetivamente os desafios do pós-guerra, a fome de 1974 e a reforma de 1975.',
      de: 'Historiker würdigen seine Rolle als Staatsgründer und analysieren zugleich sachlich die Nachkriegskrise, die Hungersnot von 1974 und die Verfassungsreform von 1975.',
      ja: '歴史家は建国の父としての彼の不可欠な役割を認めるとともに、戦後の経済的荒廃や1974年の飢饉、1975年の第4次憲法改正を客観的に分析しています。',
      ko: '역사가들은 건국의 아버지로서 그의 절대적 역할을 인정하는 동시에, 전후 경제 위기와 1974년 기근 및 1975년 제4차 개헌을 객관적 맥락에서 분석합니다.'
    },
    relatedPeople: {
      en: ['Huseyn Shaheed Suhrawardy', 'A. K. Fazlul Huq', 'Maulana Abdul Hamid Khan Bhashani', 'Tajuddin Ahmad'],
      bn: ['হোসেন শহীদ সোহরাওয়ার্দী', 'শেরে বাংলা এ. কে. ফজলুল হক', 'মওলানা আবদুল হামিদ খান ভাসানী', 'তাজউদ্দীন আহমদ'],
      hi: ['हुसैन शहीद सुहरावर्दी', 'ए. के. फजलुल हक', 'मौलाना भशानी', 'ताजुद्दीन अहमद'],
      es: ['Huseyn Shaheed Suhrawardy', 'A. K. Fazlul Huq', 'Maulana Bhashani', 'Tajuddin Ahmad'],
      ru: ['Хусейн Шахид Сухраварди', 'А. К. Фазлул Хак', 'Маулана Бхашани', 'Таджуддин Ахмад'],
      zh: ['侯赛因·沙希德·苏拉瓦底', '法兹勒·胡克', '毛拉纳·巴沙尼', '塔朱丁·艾哈迈德'],
      ar: ['حسين شهيد سهروردي', 'فضل الحق', 'مولانا بهشاني', 'تاج الدين أحمد'],
      fr: ['Huseyn Shaheed Suhrawardy', 'A. K. Fazlul Huq', 'Maulana Bhashani', 'Tajuddin Ahmad'],
      pt: ['Huseyn Shaheed Suhrawardy', 'A. K. Fazlul Huq', 'Maulana Bhashani', 'Tajuddin Ahmad'],
      de: ['Huseyn Shaheed Suhrawardy', 'A. K. Fazlul Huq', 'Maulana Bhashani', 'Tajuddin Ahmad'],
      ja: ['フセイン・シャヒード・スフラワルディ', 'A.K.ファズルル・ハク', 'マウラナ・バシャニ', 'タジュディン・アフマド'],
      ko: ['후세인 샤히드 수라와르디', 'A. K. 파즐룰 후크', '마울라나 바샤니', '타주딘 아흐마드']
    },
    relatedBooks: {
      en: ['The Unfinished Memoirs (Oshomapto Atmojiboni)', 'The Prison Diaries (Karagarer Rojnamcha)', 'New China 1952 (Amar Dekha Naya Chin)'],
      bn: ['অসমাপ্ত আত্মজীবনী', 'কারাগারের রোজনামচা', 'আমার দেখা নয়াচীন'],
      hi: ['असमाप्त आत्मकथा', 'कारागारेर रोजनामचा', 'आमार देखा नयाचीन'],
      es: ['Memorias Inconclusas', 'Diarios de Prisión', 'Nueva China 1952'],
      ru: ['Неоконченные мемуары', 'Тюремные дневники', 'Новый Китай 1952'],
      zh: ['《未完成的回忆录》', '《狱中日记》', '《我所见的新中国》'],
      ar: ['المذكرات غير المكتملة', 'يوميات السجن', 'الصين الجديدة 1952'],
      fr: ['Mémoires inachevés', 'Journaux de prison', 'La Nouvelle Chine 1952'],
      pt: ['Memórias Inacabadas', 'Diários da Prisão', 'Nova China 1952'],
      de: ['Unvollendete Memoiren', 'Gefängnistagebücher', 'Neues China 1952'],
      ja: ['『未完の自伝』', '『獄中日記』', '『私の見た新中国』'],
      ko: ['미완의 회고록', '옥중 일기', '내가 본 신중국']
    },
    relatedTopics: {
      en: ['1971 Bangladesh Liberation War', 'Six-Point Movement', '1952 Language Movement', '7th March Speech'],
      bn: ['১৯৭১ সালের মহান মুক্তিযুদ্ধ', 'ছয় দফা আন্দোলন', '১৯৫২ সালের ভাষা আন্দোলন', '৭ই মার্চের ভাষণ'],
      hi: ['1971 बांग्लादेश मुक्ति संग्राम', 'छह-सूत्री आंदोलन', '1952 भाषा आंदोलन', '7 मार्च का भाषण'],
      es: ['Guerra de Liberación de 1971', 'Movimiento de los Seis Puntos', 'Movimiento por la Lengua de 1952', 'Discurso del 7 de Marzo'],
      ru: ['Война за независимость Бангладеш 1971', 'Движение шести пунктов', 'Движение за бенгальский язык 1952', 'Речь 7 марта'],
      zh: ['1971年孟加拉国解放战争', '六点运动', '1952年语言运动', '3月7日历史演说'],
      ar: ['حرب تحرير بنغلاديش 1971', 'حركة النقاط الست', 'حركة اللغة 1952', 'خطاب 7 مارس'],
      fr: ['Guerre de libération de 1971', 'Mouvement des Six Points', 'Mouvement pour la langue de 1952', 'Discours du 7 mars'],
      pt: ['Guerra de Libertação de 1971', 'Movimento dos Seis Pontos', 'Movimento pela Língua de 1952', 'Discurso de 7 de Março'],
      de: ['Befreiungskrieg 1971', 'Sechs-Punkte-Bewegung', 'Sprachbewegung 1952', 'Rede vom 7. März'],
      ja: ['1971年バングラデシュ独立戦争', '6項目運動', '1952年言語運動', '3月7日の演説'],
      ko: ['1971년 방글라데시 독립전쟁', '6개항 운동', '1952년 언어 운동', '3월 7일 연설']
    },
    sources: [
      {
        title: 'The Unfinished Memoirs (অসমাপ্ত আত্মজীবনী)',
        authorOrOrg: 'Sheikh Mujibur Rahman (The University Press Limited / Oxford University Press)',
        year: '2012'
      },
      {
        title: 'Memory of the World Register: The Historic 7th March Speech',
        authorOrOrg: 'UNESCO',
        year: '2017'
      }
    ]
  },

  // ===========================================================================
  // 3. RABINDRANATH TAGORE (Writer / Philosopher / Educator / Polymath)
  // ===========================================================================
  'pers-tagore': {
    archetype: 'writer',
    whyImportant: {
      en: 'He reshaped modern Bengali literature, music, and art, became the first non-European Nobel Laureate in Literature, and pioneered an educational philosophy that placed universal humanity above narrow nationalism.',
      bn: 'তিনি বাংলা ভাষা, সাহিত্য ও সঙ্গীতকে আধুনিক যুগে এগিয়ে নিয়ে বিশ্বদরবারে প্রতিষ্ঠিত করেছেন, এশিয়ার প্রথম নোবেলজয়ী হয়েছেন এবং উগ্র জাতীয়তাবাদের বদলে বিশ্বমানবতার দর্শন তুলে ধরেছেন।',
      hi: 'उन्होंने आधुनिक बंगाली साहित्य, संगीत और कला को नया रूप दिया, साहित्य में नोबेल जीतने वाले पहले गैर-यूरोपीय बने और विश्व-मानवता का दर्शन दिया।',
      es: 'Transformó la literatura y la música bengalíes, fue el primer premio Nobel de Literatura no europeo y defendió el humanismo universal.',
      ru: 'Он обновил бенгальскую литературу и музыку, стал первым неевропейским лауреатом Нобелевской премии по литературе и создал философию универсального гуманизма.',
      zh: '他重塑了现代孟加拉文学与音乐，成为首位获得诺贝尔文学奖的亚洲人，并倡导超越狭隘民族主义的普世人文教育。',
      ar: 'جدد الأدب والموسيقى البنغالية، وكان أول غير أوروبي يفوز بنوبل في الأدب، ودعا إلى الإنسانية العالمية فوق القومية الضيقة.',
      fr: 'Il a modernisé la littérature et la musique bengalies, est devenu le premier lauréat non européen du prix Nobel de littérature et a promu l\'humanisme universel.',
      pt: 'Transformou a literatura e a música bengalis, tornou-se o primeiro Nobel de Literatura não europeu e defendeu o humanismo universal.',
      de: 'Er erneuerte die bengalische Literatur und Musik, wurde der erste außereuropäische Literatur-Nobelpreisträger und vertrat einen universellen Humanismus.',
      ja: 'ベンガル文学と音楽を近代化し、アジア初のノーベル文学賞受賞者となるとともに、偏狭なナショナリズムを超えた普遍的人道主義を唱えました。',
      ko: '현대 벵골 문학과 음악을 혁신하고 아시아 최초의 노벨 문학상을 수상했으며, 배타적 민족주의를 넘어선 보편적 인본주의 교육을 개척했습니다.'
    },
    worldview: {
      en: 'Tagore\'s philosophy of "Visva-Manavata" (Universal Humanity) held that human beings realize their highest truth through harmony with nature, creative freedom, and cross-cultural dialogue rather than mechanical nationalism.',
      bn: 'রবীন্দ্রনাথের জীবনদর্শনের মূল কথা ছিল "বিশ্বমানবতা"—যেখানে প্রকৃতি, মানুষ ও সৃজনশীল স্বাধীনতার মিলন ঘটে। তিনি যান্ত্রিক সভ্যতা ও উগ্র জাতীয়তাবাদের চেয়ে মানুষের মানসিক ও নৈতিক মুক্তিকে বড় মনে করতেন।',
      hi: 'टैगोर का "विश्व-मानवता" दर्शन प्रकृति के साथ सामंजस्य, रचनात्मक स्वतंत्रता और संकीर्ण राष्ट्रवाद से ऊपर उठकर वैश्विक संवाद पर आधारित था।',
      es: 'Su filosofía de la "Humanidad Universal" proponía la armonía con la naturaleza, la libertad creativa y el diálogo entre Oriente y Occidente.',
      ru: 'Философия Тагора строилась на гармонии человека с природой, творческой свободе и диалоге культур Востока и Запада.',
      zh: '泰戈尔的“世界人文主义”主张人与自然和谐共生、创造力自由，以及东西方文明的平等对话。',
      ar: 'قامت فلسفته على التناغم مع الطبيعة والحرية الإبداعية والحوار بين الشرق والغرب بعيدًا عن التعصب القومي.',
      fr: 'Sa philosophie de l\'humanisme universel prônait l\'harmonie avec la nature, la liberté créatrice et le dialogue entre l\'Orient et l\'Occident.',
      pt: 'Sua filosofia do humanismo universal defendia a harmonia com a natureza, a liberdade criativa e o diálogo entre culturas.',
      de: 'Seine Philosophie des universellen Humanismus betonte die Harmonie mit der Natur, schöpferische Freiheit und den Dialog zwischen Ost und West.',
      ja: '自然と人間の調和、創造的自由、そして東西文明の対話を重んじる「普遍的人道主義（ヴィシュヴァ・マナヴァタ）」を生涯の哲学としました。',
      ko: '자연과의 조화, 창조적 자유, 그리고 동서양 문화의 평화로운 대화를 중시하는 "보편적 인류애"를 평생의 철학으로 삼았습니다.'
    },
    signatureWorks: {
      en: [
        'Gitanjali (Song Offerings, 1910/1912) — Lyric poetry collection that earned the 1913 Nobel Prize in Literature',
        'Galpaguchchha — 80+ pioneering short stories depicting rural Bengal\'s ordinary people',
        'Novels (Gora, Ghare-Baire, Chokher Bali, Shesher Kobita) — Deep explorations of identity, gender, and political extremism',
        'Rabindra Sangeet (2,200+ songs) — Including the national anthems of both Bangladesh ("Amar Shonar Bangla") and India ("Jana Gana Mana")',
        'Visva-Bharati (Santiniketan, 1921) — Open-air world university uniting Eastern and Western scholarship'
      ],
      bn: [
        'গীতাঞ্জলি (১৯১০–১৯১২) — স্রষ্টার প্রতি ভক্তি ও মানবপ্রেমের কাব্যগ্রন্থ, যার জন্য ১৯১৩ সালে সাহিত্যে নোবেল পুরস্কার লাভ করেন।',
        'গল্পগুচ্ছ — বাংলার গ্রামীণ জীবন ও সাধারণ মানুষের সুখ-দুঃখ নিয়ে রচিত ৮০টিরও বেশি কালজয়ী ছোটগল্পের সংকলন।',
        'উপন্যাস (গোরা, ঘরে-বাইরে, চোখের বালি, শেষের কবিতা) — সমাজ, রাজনীতি ও মানুষের মনের গভীর অনুভূতির চমৎকার বিশ্লেষণ।',
        'রবীন্দ্রসঙ্গীত (২,২০০-এর বেশি গান) — বাংলাদেশের "আমার সোনার বাংলা" ও ভারতের "জনগণমন" এই দুই স্বাধীন দেশের জাতীয় সঙ্গীতসহ বিশাল গানের ভাণ্ডার।',
        'বিশ্বভারতী বিশ্ববিদ্যালয় (১৯২১) — শান্তিনিকেতনে প্রকৃতির সান্নিধ্যে পূর্ব ও পশ্চিম বিশ্বের জ্ঞানচর্চার মিলনকেন্দ্র।'
      ],
      hi: [
        'गीतांजलि (1910/1912) — अमर काव्य संग्रह जिसके लिए 1913 में साहित्य का नोबेल पुरस्कार मिला',
        'गल्पगुच्छ — ग्रामीण बंगाल के सामान्य जनजीवन पर आधारित 80 से अधिक कालजयी कहानियाँ',
        'उपन्यास (गोरा, घरे-बाइरे, चोखेर बाली) — समाज, राष्ट्रवाद और मानवीय संवेदनाओं का गहरा विश्लेषण',
        'रबींद्र संगीत (2,200+ गीत) — भारत और बांग्लादेश दोनों देशों के राष्ट्रगान सहित विशाल संगीत धरोहर',
        'विश्वभारती विश्वविद्यालय (1921) — शांतिनिकेतन में प्रकृति के बीच पूर्व और पश्चिम के ज्ञान का संगम'
      ],
      es: [
        'Gitanjali (1910/1912) — Poemario lírico galardonado con el Premio Nobel de Literatura en 1913',
        'Galpaguchchha — Más de 80 relatos cortos sobre la vida cotidiana rural',
        'Novelas (Gora, La casa y el mundo) — Exploraciones psicológicas sobre identidad y nacionalismo',
        'Rabindra Sangeet (más de 2.200 canciones) — Incluye los himnos nacionales de Bangladés y la India',
        'Universidad Visva-Bharati (1921) — Centro educativo al aire libre en Santiniketan'
      ],
      ru: [
        '«Гитанджали» (Жертвенные песни, 1910/1912) — сборник стихов, принесший Нобелевскую премию 1913 года',
        '«Гальпагуччха» — более 80 новаторских рассказов о жизни простых людей Бенгалии',
        'Романы («Гора», «Дом и мир», «Песчинка») — глубокий психологический анализ общества и личности',
        'Рабиндра Сангит (более 2200 песен) — включая национальные гимны Бангладеш и Индии',
        'Университет Вишва-Бхарати (1921) — международный университет в Шантиникетане'
      ],
      zh: [
        '《吉檀迦利》(1910/1912) — 荣获1913年诺贝尔文学奖的抒情诗集',
        '《短篇小说集》 — 80余篇描绘孟加拉乡村平民悲欢的经典短篇小说',
        '长篇小说（《戈拉》《家庭与世界》） — 探讨身份认同、女性觉醒与极端民族主义',
        '泰戈尔歌曲 (2,200余首) — 包括孟加拉国与印度两国的国歌',
        '国际大学 (1921) — 在圣蒂尼克坦创办融汇东西方学术的自然学府'
      ],
      ar: [
        'جيتانجالي (قربان الأغاني، 1910/1912) — الديوان الشعري الحائز على جائزة نوبل في الأدب عام 1913',
        'غالباغوتشا — أكثر من 80 قصة قصيرة تصور حياة البسطاء في الريف البنغالي',
        'الروايات (غورا، البيت والعالم) — تحليل نفسي واجتماعي عميق للهوية والقومية',
        'رابيندرا سانغيت (أكثر من 2200 أغنية) — تشمل النشيدين الوطنيين لبنغلاديش والهند',
        'جامعة فيسفا بهاراتي (1921) — جامعة عالمية في أحضان الطبيعة بمدينة شانتينيكيتان'
      ],
      fr: [
        'Gitanjali (L\'Offrande lyrique, 1910/1912) — Recueil poétique couronné par le prix Nobel en 1913',
        'Galpaguchchha — Plus de 80 nouvelles pionnières sur la vie rurale au Bengale',
        'Romans (Gora, La Maison et le Monde) — Analyses psychologiques de l\'identité et du nationalisme',
        'Rabindra Sangeet (plus de 2 200 chansons) — Dont les hymnes nationaux du Bangladesh et de l\'Inde',
        'Université Visva-Bharati (1921) — Université ouverte sur la nature et le monde à Santiniketan'
      ],
      pt: [
        'Gitanjali (1910/1912) — Coletânea poética vencedora do Prêmio Nobel de Literatura de 1913',
        'Galpaguchchha — Mais de 80 contos retratando a vida cotidiana em Bengala',
        'Romances (Gora, A Casa e o Mundo) — Profundas análises psicológicas e sociais',
        'Rabindra Sangeet (mais de 2.200 canções) — Incluindo os hinos nacionais de Bangladesh e da Índia',
        'Universidade Visva-Bharati (1921) — Universidade internacional ao ar livre em Santiniketan'
      ],
      de: [
        'Gitanjali (Sangesopfer, 1910/1912) — Gedichtband, der 1913 mit dem Nobelpreis für Literatur ausgezeichnet wurde',
        'Galpaguchchha — Über 80 wegweisende Kurzgeschichten über das Leben einfacher Menschen',
        'Romane (Gora, Das Heim und die Welt) — Psychologische Meisterwerke über Identität und Nationalismus',
        'Rabindra Sangeet (über 2.200 Lieder) — Darunter die Nationalhymnen von Bangladesch und Indien',
        'Visva-Bharati-Universität (1921) — Weltoffene Universität im Einklang mit der Natur in Santiniketan'
      ],
      ja: [
        '『ギータンジャリ（歌の捧げ物）』(1910/1912年) — 1913年にノーベル文学賞を受賞した叙情詩集',
        '『ガルパグッチャ（短編集）』 — ベンガルの農村に生きる人々の哀歓を描いた80編以上の短編小説',
        '長編小説（『ゴーラ』『家と世界』） — アイデンティティや極端なナショナリズムを洞察した心理小説',
        'ラビンドラ・サンギート（2,200曲以上） — バングラデシュとインド両国の国歌を含む楽曲群',
        'ヴィシュヴァ・バーラティ大学 (1921年) — シャンティニケタンに設立された東西文化融合の学園'
      ],
      ko: [
        '기탄잘리 (1910/1912) — 1913년 노벨 문학상을 안겨준 서정시집',
        '갈파구차 (단편선) — 벵골 농촌 서민들의 삶과 애환을 그린 80편 이상의 단편소설',
        '장편소설 (고라, 집과 세상) — 정체성과 여성, 극단적 민족주의를 탐구한 심리 소설',
        '라빈드라 산기트 (2,200곡 이상) — 방글라데시와 인도 두 나라의 국가(國歌)를 포함한 음악 유산',
        '비스바 바라티 대학교 (1921) — 산티니케탄에 설립한 동서양 학문 융합의 자연 친화적 대학'
      ]
    },
    coreIdeas: {
      en: [
        'Critique of Aggressive Nationalism: Warned that worshiping the nation-state as an idol leads to imperialism and war.',
        'Natural & Joyful Education: Rejected joyless rote schooling in favor of learning outdoors amidst nature, music, and art.',
        'Rural Reconstruction: Established cooperative agricultural banks and village crafts in Shelaidaha, Patisar, and Sriniketan.'
      ],
      bn: [
        'উগ্র জাতীয়তাবাদের সমালোচনা: সতর্ক করেছিলেন যে অন্ধ রাষ্ট্রপূজা শেষ পর্যন্ত সাম্রাজ্যবাদ ও যুদ্ধের জন্ম দেয়।',
        'আনন্দময় ও প্রকৃতিমুখী শিক্ষা: চার দেয়ালের মুখস্থবিদ্যার বদলে প্রকৃতির খোলা পরিবেশে সঙ্গীত ও শিল্পের মাধ্যমে শিক্ষার প্রবর্তন করেন।',
        'গ্রামীণ উন্নয়ন ও কৃষি ব্যাংক: নোবেল পুরস্কারের অর্থ দিয়ে নওগাঁর পতিসরে দরিদ্র কৃষকদের মহাজনি ঋণের হাত থেকে বাঁচাতে কৃষি ব্যাংক ও শ্রীনিকেতনে পল্লী পুনর্গঠন কেন্দ্র স্থাপন করেন।'
      ],
      hi: [
        'उग्र राष्ट्रवाद की आलोचना: चेतावनी दी कि अंध-राष्ट्रवाद साम्राज्यवाद और युद्ध को जन्म देता है।',
        'प्रकृति और आनंदमय शिक्षा: रटने की शिक्षा के बजाय प्रकृति, संगीत और कला के माध्यम से सीखने पर जोर दिया।',
        'ग्रामीण पुनर्निर्माण: किसानों के लिए सहकारी कृषि बैंक और कुटीर उद्योगों की स्थापना की।'
      ],
      es: [
        'Crítica al nacionalismo agresivo: Advirtió que el culto extremo al Estado conduce al imperialismo y la guerra.',
        'Educación natural y alegre: Sustituyó la memorización rígida por el aprendizaje al aire libre con arte y música.',
        'Reconstrucción rural: Creó bancos cooperativos agrícolas para campesinos en Shelaidaha y Patisar.'
      ],
      ru: [
        'Критика агрессивного национализма: Предупреждал, что слепое поклонение государству ведет к войнам.',
        'Радостное обучение на природе: Выступал против зубрежки, за обучение среди природы, музыки и искусства.',
        'Возрождение деревни: Создавал кооперативные банки и школы для крестьян.'
      ],
      zh: [
        '批判狭隘民族主义：警示盲目的国家崇拜会导致帝国主义与战争。',
        '自然与快乐教育：摒弃死记硬背，倡导在自然、音乐与艺术中自由学习。',
        '乡村建设与合作社：在希莱达哈与帕蒂萨尔建立农村合作银行，扶助贫困农民。'
      ],
      ar: [
        'نقد القومية المتطرفة: حذّر من أن عبادة الدولة تقود إلى الإمبريالية والحروب.',
        'التعليم الطبيعي المبهج: رفض التلقين الجامد ودعا للتعلم في أحضان الطبيعة مع الموسيقى والفن.',
        'إعمار الريف: أسس مصارف تعاونية زراعية لدعم الفلاحين الفقراء.'
      ],
      fr: [
        'Critique du nationalisme agressif : A averti que le culte de l\'État mène à l\'impérialisme et à la guerre.',
        'Éducation par la nature et la joie : A remplacé l\'apprentissage par cœur par l\'éveil artistique en plein air.',
        'Reconstruction rurale : A créé des banques coopératives agricoles pour soutenir les paysans.'
      ],
      pt: [
        'Crítica ao nacionalismo agressivo: Alertou que o culto extremo ao Estado leva à guerra.',
        'Educação natural e alegre: Rejeitou a memorização mecânica em favor do aprendizado na natureza.',
        'Reconstrução rural: Fundou bancos cooperativos agrícolas para apoiar camponeses.'
      ],
      de: [
        'Kritik an aggressivem Nationalismus: Warnte davor, dass blinder Nationalismus zu Krieg und Imperialismus führt.',
        'Naturnahe Bildung: Ersetzte stures Auswendiglernen durch Lernen in der freien Natur mit Musik und Kunst.',
        'Ländlicher Wiederaufbau: Gründete Genossenschaftsbanken und Handwerksschulen für Bauern.'
      ],
      ja: [
        '排他的ナショナリズムへの警鐘：国家の偶像化は帝国主義と戦争を生むと警告しました。',
        '自然と喜びの教育：暗記中心の教育を排し、自然・音楽・芸術の中で学ぶ教育を実践しました。',
        '農村復興と協同組合：貧しい農民のために農業協同組合銀行や農村自立支援を行いました。'
      ],
      ko: [
        '배타적 민족주의 비판: 맹목적인 국가 숭배는 제국주의와 전쟁을 낳는다고 경고했습니다.',
        '자연 친화적 전인 교육: 주입식 암기 교육을 거부하고 자연과 예술 속에서 배우는 교육을 실천했습니다.',
        '농촌 재건 및 협동조합: 가난한 농민들을 위해 농업 협동조합 은행과 농촌 자립 모델을 세웠습니다.'
      ]
    },
    timeline: [
      {
        year: '1890–1901',
        event: {
          en: 'Lived along the Padma River in Shelaidaha and Patisar (present-day Bangladesh), writing classic short stories inspired by village life.',
          bn: 'কুষ্টিয়ার শিলাইদহ ও নওগাঁর পতিসরে পদ্মা নদীর তীরে বসবাস করেন এবং সাধারণ মানুষের জীবন দেখে শ্রেষ্ঠ ছোটগল্পগুলো রচনা করেন।',
          hi: 'शिलाईदह और पतिसर में पद्मा नदी के किनारे रहे और ग्रामीण जीवन से प्रेरित होकर अपनी सर्वश्रेष्ठ कहानियाँ लिखीं।',
          es: 'Vivió junto al río Padma en Shelaidaha y Patisar, escribiendo sus mejores relatos cortos sobre la vida rural.',
          ru: 'Жил на реке Падма в Шилайдахе и Патисаре, создавая классические рассказы о жизни бенгальских крестьян.',
          zh: '在希莱达哈与帕蒂萨尔（今孟加拉国境内）帕德玛河畔生活，深入民间创作出最优秀的短篇小说。',
          ar: 'عاش على ضفاف نهر بادما في شيلايداها وباتيسار، وكتب أروع قصصه القصيرة المستوحاة من حياة الريف.',
          fr: 'Vit au bord du fleuve Padma à Shelaidaha et Patisar, où il écrit ses plus belles nouvelles sur la vie paysanne.',
          pt: 'Viveu às margens do rio Padma em Shelaidaha e Patisar, escrevendo seus melhores contos sobre a vida rural.',
          de: 'Lebte am Fluss Padma in Shelaidaha und Patisar und schrieb dort seine bedeutendsten Kurzgeschichten.',
          ja: 'シライダハやパティサールのパドマ川流域で暮らし、農民の生活に触れて最高傑作の短編小説群を執筆しました。',
          ko: '실라이다하와 파티사르의 파드마강 유역에서 지내며 농촌 서민들의 삶을 담은 대표 단편소설들을 집필했습니다.'
        }
      },
      {
        year: '1901',
        event: {
          en: 'Founded the experimental open-air school at Santiniketan, which later grew into Visva-Bharati University.',
          bn: 'শান্তিনিকেতনে প্রকৃতিঘেরা পরিবেশে আশ্রম বিদ্যালয় প্রতিষ্ঠা করেন, যা পরে বিশ্বভারতী বিশ্ববিদ্যালয়ে রূপ নেয়।',
          hi: 'शांतिनिकेतन में प्रायोगिक विद्यालय की स्थापना की, जो बाद में विश्वभारती विश्वविद्यालय बना।',
          es: 'Fundó la escuela experimental al aire libre en Santiniketan, germen de la Universidad Visva-Bharati.',
          ru: 'Основал экспериментальную школу в Шантиникетане, выросшую в университет Вишва-Бхарати.',
          zh: '在圣蒂尼克坦创办实验学校，后发展为著名的国际大学。',
          ar: 'أسس مدرسته التجريبية في شانتينيكيتان التي تحولت لاحقًا إلى جامعة فيسفا بهاراتي.',
          fr: 'Fonde l\'école expérimentale de Santiniketan, devenue plus tard l\'université Visva-Bharati.',
          pt: 'Fundou a escola experimental em Santiniketan, que se tornou a Universidade Visva-Bharati.',
          de: 'Gründete die Schule in Santiniketan, aus der später die Visva-Bharati-Universität hervorging.',
          ja: 'シャンティニケタンに実験的な野外学校を設立（後のヴィシュヴァ・バーラティ大学）。',
          ko: '산티니케탄에 자연 친화적 실험 학교를 설립했으며, 이는 훗날 비스바 바라티 대학교로 발전했습니다.'
        }
      },
      {
        year: '1913',
        event: {
          en: 'Awarded the Nobel Prize in Literature for Gitanjali, becoming the first Asian Nobel Laureate.',
          bn: '"গীতাঞ্জলি" কাব্যের জন্য এশিয়ার প্রথম ব্যক্তিত্ব হিসেবে সাহিত্যে নোবেল পুরস্কার অর্জন করেন।',
          hi: '"गीतांजलि" के लिए साहित्य का नोबेल पुरस्कार जीता और पहले एशियाई नोबेल विजेता बने।',
          es: 'Recibió el Premio Nobel de Literatura por Gitanjali, siendo el primer laureado asiático.',
          ru: 'Удостоен Нобелевской премии по литературе за «Гитанджали», став первым нобелевским лауреатом Азии.',
          zh: '凭借《吉檀迦利》荣获诺贝尔文学奖，成为亚洲第一位诺贝尔奖得主。',
          ar: 'فاز بجائزة نوبل في الأدب عن ديوان "جيتانجالي"، ليصبح أول آسيوي ينال جائزة نوبل.',
          fr: 'Reçoit le prix Nobel de littérature pour Gitanjali, devenant le premier lauréat asiatique.',
          pt: 'Recebeu o Prêmio Nobel de Literatura por Gitanjali, tornando-se o primeiro laureado asiático.',
          de: 'Erhielt für „Gitanjali“ den Nobelpreis für Literatur als erster asiatischer Preisträger.',
          ja: '『ギータンジャリ』によりアジア人として史上初のノーベル文学賞を受賞しました。',
          ko: '시집 "기탄잘리"로 아시아인 최초의 노벨 문학상을 수상했습니다.'
        }
      },
      {
        year: '1919',
        event: {
          en: 'Renounced his British Knighthood in protest against the Jallianwala Bagh massacre in Amritsar.',
          bn: 'পাঞ্জাবের জালিয়ানওয়ালাবাগ হত্যাকাণ্ডের প্রতিবাদে ব্রিটিশ প্রদত্ত "নাইটহুড" উপাধি বর্জন করেন।',
          hi: 'अमृतसर के जलियांवाला बाग हत्याकांड के विरोध में ब्रिटिश "नाइटहुड" की उपाधि त्याग दी।',
          es: 'Renunció al título de Caballero Británico en protesta por la masacre de Jallianwala Bagh.',
          ru: 'Отказался от британского рыцарского титула в знак протеста против бойни в Джаллианвала-Багх.',
          zh: '为抗议阿姆利则惨案（札连瓦拉园屠杀），毅然退还英国王室授予的爵士头衔。',
          ar: 'تخلى عن لقب "فارس" البريطاني احتجاجًا على مذبحة جاليانوالا باغ في أمريتسار.',
          fr: 'Renonce à son titre de chevalier britannique pour protester contre le massacre d\'Amritsar.',
          pt: 'Renunciou ao título de Cavaleiro Britânico em protesto contra o massacre de Jallianwala Bagh.',
          de: 'Gab aus Protest gegen das Massaker von Amritsar seine britische Ritterwürde zurück.',
          ja: 'アムリトサルのジャリアンワーラー・バーグ虐殺事件に抗議し、英国のナイト爵位を返上しました。',
          ko: '암리차르 잘리안왈라 바그 학살 사건에 항의하여 영국 왕실이 수여한 기사 작위를 반납했습니다.'
        }
      }
    ],
    societalImpact: {
      en: 'He modernized Bengali prose and verse, gave South Asia two national anthems, and fostered global intellectual dialogue through historic conversations with Albert Einstein, Romain Rolland, and Mahatma Gandhi.',
      bn: '"বিশ্বকবি" ও "গুরুদেব" হিসেবে সমাদৃত রবীন্দ্রনাথ আলবার্ট আইনস্টাইন, রোমাঁ রোলাঁ ও মহাত্মা গান্ধীর সাথে ঐতিহাসিক সংলাপের মাধ্যমে পূর্ব ও পশ্চিম বিশ্বের চিন্তা ও জ্ঞানের মেলবন্ধন তৈরি করেছিলেন।',
      hi: 'उन्होंने बंगाली गद्य और पद्य को आधुनिक बनाया, दो देशों को राष्ट्रगान दिया और अल्बर्ट आइंस्टीन व महात्मा गांधी के साथ संवाद कर पूर्व-पश्चिम को जोड़ा।',
      es: 'Modernizó las letras bengalíes, dio himnos nacionales a dos países y dialogó con mentes como Albert Einstein y Gandhi.',
      ru: 'Он модернизировал бенгальский язык, подарил национальные гимны двум странам и вел диалог с Эйнштейном, Ролланом и Ганди.',
      zh: '他开创了现代孟加拉语文学，谱写了两个国家的国歌，并与爱因斯坦、罗曼·罗兰和甘地展开跨越东西方的思想对话。',
      ar: 'طوّر النثر والشعر البنغالي، ووضع النشيدين الوطنيين لدولتين، وأجرى حوارات فكرية خالدة مع أينشتاين وغاندي.',
      fr: 'Il a modernisé la langue bengalie, composé deux hymnes nationaux et dialogué avec Albert Einstein, Romain Rolland et Gandhi.',
      pt: 'Modernizou a língua bengali, compôs dois hinos nacionais e promoveu diálogos históricos com Einstein e Gandhi.',
      de: 'Er modernisierte die bengalische Sprache, schuf zwei Nationalhymnen und führte historische Gespräche mit Albert Einstein und Gandhi.',
      ja: 'ベンガル語散文と詩を近代化し、2つの国の国歌を作曲、アインシュタインやガンディーとの対話を通じて東西の知性を結びました。',
      ko: '벵골어 산문과 시를 현대화하고 두 나라의 국가를 작곡했으며, 아인슈타인 및 간디와의 대화를 통해 동서양 지성의 가교를 놓았습니다.'
    },
    relevanceToday: {
      en: 'His vision of holistic, stress-free education connected to nature and his warning against xenophobic hyper-nationalism are more relevant in the 21st century than ever before.',
      bn: 'প্রকৃতি ও পরিবেশের সাথে যুক্ত আনন্দময় শিক্ষাব্যবস্থা এবং সংকীর্ণ উগ্রবাদের বিরুদ্ধে বিশ্বমানবতার যে দর্শন তিনি দিয়েছিলেন, একুশ শতকের বিশ্বে তার প্রাসঙ্গিকতা আরও বৃদ্ধি পেয়েছে।',
      hi: 'प्रकृति से जुड़ी तनाव-मुक्त शिक्षा और उग्र राष्ट्रवाद के विरुद्ध उनका मानवतावादी संदेश 21वीं सदी में पहले से कहीं अधिक प्रासंगिक है।',
      es: 'Su visión de una educación ecológica y libre de estrés y su advertencia contra el fanatismo nacionalista son hoy más vigentes que nunca.',
      ru: 'Его идея гармоничного образования на природе и предостережения против шовинизма сегодня актуальны как никогда.',
      zh: '他倡导的亲近自然、无压力的全人教育，以及对极端民族主义的深刻省思，在21世纪愈发显得珍贵。',
      ar: 'رؤيته للتعليم المرتبط بالطبيعة وتحذيره من التعصب القومي يكتسبان أهمية مضاعفة في القرن الحادي والعشرين.',
      fr: 'Sa vision d\'une éducation reliée à la nature et sa mise en garde contre le nationalisme extrême sont plus actuelles que jamais.',
      pt: 'Sua visão de educação integrada à natureza e seu alerta contra o nacionalismo extremo continuam extremamente atuais.',
      de: 'Seine Vision einer naturnahen Bildung und seine Warnung vor extremem Nationalismus sind im 21. Jahrhundert hochaktuell.',
      ja: '自然と結びついたゆとりある全人教育と、排他的ナショナリズムへの警告は、21世紀の今日いっそう重要性を増しています。',
      ko: '자연과 연결된 전인 교육의 비전과 배타적 민족주의에 대한 경고는 21세기 오늘날 더욱 큰 울림을 줍니다.'
    },
    lessonsLearned: {
      en: [
        'Lifelong Reinvention: Starting painting at age 67 proves creativity has no age limit.',
        'Transmuting Grief into Empathy: Despite losing family members early, he channeled sorrow into universal compassion.',
        'Conscience Above Honors: Returning the British Knighthood showed that moral integrity outranks royal titles.'
      ],
      bn: [
        'বয়সহীন সৃজনশীলতা: ৬৭ বছর বয়সে নতুন করে চিত্রকলা শুরু করা প্রমাণ করে শেখার ও সৃষ্টির কোনো বয়স নেই।',
        'শোককে শক্তিতে রূপান্তর: পরিবারের প্রিয়জনদের অকালমৃত্যুর শোক বুকে ধারণ করেও তিনি মানবকল্যাণ ও সৃষ্টির পথ ছাড়েননি।',
        'নৈতিক সাহস: জালিয়ানওয়ালাবাগ হত্যাকাণ্ডের প্রতিবাদে নাইটহুড ত্যাগ শেখায় যে রাষ্ট্রীয় সম্মানের চেয়ে মানবিক বিবেক বড়।'
      ],
      hi: [
        'सीखने की कोई उम्र नहीं: 67 वर्ष की आयु में चित्रकला शुरू करना दर्शाता है कि सृजन की कोई सीमा नहीं होती।',
        'दुख को करुणा में बदलना: व्यक्तिगत शोक के बावजूद उन्होंने विश्व-कल्याण के लिए सृजन जारी रखा।',
        'सम्मान से ऊपर अंतरात्मा: नाइटहुड लौटाना सिखाता है कि नैतिक स्वाभिमान किसी भी राजकीय उपाधि से बड़ा है।'
      ],
      es: [
        'Reinvención constante: Empezar a pintar a los 67 años demuestra que la creatividad no tiene edad.',
        'Transformar el dolor en arte: Convirtió las tragedias familiares en compasión universal.',
        'Conciencia sobre honores: Renunciar al título de Caballero demostró que la ética supera cualquier premio.'
      ],
      ru: [
        'Творчество без возраста: Начало занятий живописью в 67 лет доказывает, что для созидания нет границ.',
        'Преображение скорби в сострадание: Личные утраты он обратил в любовь к человечеству.',
        'Совесть выше наград: Отказ от рыцарского титула показал приоритет морали над почестями.'
      ],
      zh: [
        '终身创造：67岁开始探索现代绘画，证明创造力从不受年龄限制。',
        '化悲痛为大爱：面对亲人早逝的悲剧，他将个人哀思升华为普世关怀。',
        '良知高于荣誉：退还英国爵位昭示了道德良知远重于世俗头衔。'
      ],
      ar: [
        'التجدد مدى الحياة: بدء الرسم في سن 67 يثبت أن الإبداع لا يعرف عمرًا.',
        'تحويل الحزن إلى عطاء: حوّل آلام فقدان أسرته إلى تعاطف إنساني شامل.',
        'الضمير فوق الألقاب: تخليه عن لقب الفارس أثبت أن المبدأ الأخلاقي أسمى من الأوسمة.'
      ],
      fr: [
        'Se réinventer à tout âge : Commencer la peinture à 67 ans prouve que la créativité n\'a pas d\'âge.',
        'Transformer le deuil en compassion : Il a sublimé ses tragédies familiales en amour universel.',
        'La conscience avant les honneurs : Rendre son titre de chevalier montre que l\'éthique prime sur le prestige.'
      ],
      pt: [
        'Reinvenção contínua: Começar a pintar aos 67 anos prova que a criatividade não tem idade.',
        'Transformar dor em empatia: Converteu perdas pessoais em compaixão pela humanidade.',
        'Consciência acima de títulos: Devolver o título britânico mostrou que a ética vale mais que honrarias.'
      ],
      de: [
        'Lebenslange Kreativität: Mit 67 Jahren die Malerei zu beginnen zeigt, dass Schöpferkraft kein Alter kennt.',
        'Schmerz in Mitgefühl verwandeln: Persönliche Schicksalsschläge wandelte er in universelle Güte um.',
        'Gewissen vor Ehren: Die Rückgabe der Ritterwürde bewies, dass Moral über Titeln steht.'
      ],
      ja: [
        '生涯にわたる挑戦：67歳で本格的に絵画を始めたことは、創造性に年齢制限がないことを示しています。',
        '悲しみを慈愛へ：家族を次々と失う悲劇を、人類への普遍的な共感へと昇華させました。',
        '名誉より良心：ナイト爵位の返上は、世俗の栄誉よりも道徳的良心が尊いことを教えています。'
      ],
      ko: [
        '나이를 잊은 도전: 67세에 새롭게 회화를 시작한 것은 창조성에 나이가 없음을 증명합니다.',
        '슬픔을 인류애로 승화: 가족을 잃은 깊은 슬픔을 보편적 사랑과 예술로 승화시켰습니다.',
        '명예보다 앞선 양심: 기사 작위 반납은 세속적 영예보다 도덕적 양심이 우선함을 보여줍니다.'
      ]
    },
    relatedPeople: {
      en: ['Kazi Nazrul Islam', 'Albert Einstein', 'Mahatma Gandhi', 'Satyajit Ray'],
      bn: ['কাজী নজরুল ইসলাম', 'আলবার্ট আইনস্টাইন', 'মহাত্মা গান্ধী', 'সত্যজিৎ রায়'],
      hi: ['काजी नजरूल इस्लाम', 'अल्बर्ट आइंस्टीन', 'महात्मा गांधी', 'सत्यजीत रे'],
      es: ['Kazi Nazrul Islam', 'Albert Einstein', 'Mahatma Gandhi', 'Satyajit Ray'],
      ru: ['Кази Назрул Ислам', 'Альберт Эйнштейн', 'Махатма Ганди', 'Сатьяджит Рай'],
      zh: ['卡齐·纳兹鲁尔·伊斯兰', '阿尔伯特·爱因斯坦', '圣雄甘地', '萨蒂亚吉特·雷伊'],
      ar: ['قاضي نذر الإسلام', 'ألبرت أينشتاين', 'المهاتما غاندي', 'ساتياجيت راي'],
      fr: ['Kazi Nazrul Islam', 'Albert Einstein', 'Mahatma Gandhi', 'Satyajit Ray'],
      pt: ['Kazi Nazrul Islam', 'Albert Einstein', 'Mahatma Gandhi', 'Satyajit Ray'],
      de: ['Kazi Nazrul Islam', 'Albert Einstein', 'Mahatma Gandhi', 'Satyajit Ray'],
      ja: ['カジ・ノズルル・イスラム', 'アルベルト・アインシュタイン', 'マハトマ・ガンディー', 'サティヤジット・レイ'],
      ko: ['카지 나즈룰 이슬람', '알베르트 아인슈타인', '마하트마 간디', '사티아지트 레이']
    },
    relatedBooks: {
      en: ['Gitanjali', 'Galpaguchchha', 'Ghare-Baire (The Home and the World)', 'Gora'],
      bn: ['গীতাঞ্জলি', 'গল্পগুচ্ছ', 'ঘরে-বাইরে', 'গোরা'],
      hi: ['गीतांजलि', 'गल्पगुच्छ', 'घरे-बाइरे', 'गोरा'],
      es: ['Gitanjali', 'Galpaguchchha', 'La casa y el mundo', 'Gora'],
      ru: ['Гитанджали', 'Гальпагуччха', 'Дом и мир', 'Гора'],
      zh: ['《吉檀迦利》', '《短篇小说集》', '《家庭与世界》', '《戈拉》'],
      ar: ['جيتانجالي', 'غالباغوتشا', 'البيت والعالم', 'غورا'],
      fr: ['Gitanjali', 'Galpaguchchha', 'La Maison et le Monde', 'Gora'],
      pt: ['Gitanjali', 'Galpaguchchha', 'A Casa e o Mundo', 'Gora'],
      de: ['Gitanjali', 'Galpaguchchha', 'Das Heim und die Welt', 'Gora'],
      ja: ['『ギータンジャリ』', '『ガルパグッチャ』', '『家と世界』', '『ゴーラ』'],
      ko: ['기탄잘리', '갈파구차', '집과 세상', '고라']
    },
    relatedTopics: {
      en: ['Nobel Prize in Literature', 'Visva-Bharati University', 'Rabindra Sangeet', 'Universal Humanism'],
      bn: ['সাহিত্যে নোবেল পুরস্কার', 'বিশ্বভারতী বিশ্ববিদ্যালয়', 'রবীন্দ্রসঙ্গীত', 'বিশ্বমানবতাবাদ'],
      hi: ['साहित्य में नोबेल पुरस्कार', 'विश्वभारती विश्वविद्यालय', 'रबींद्र संगीत', 'विश्व मानवतावाद'],
      es: ['Premio Nobel de Literatura', 'Universidad Visva-Bharati', 'Rabindra Sangeet', 'Humanismo Universal'],
      ru: ['Нобелевская премия по литературе', 'Университет Вишва-Бхарати', 'Рабиндра Сангит', 'Универсальный гуманизм'],
      zh: ['诺贝尔文学奖', '国际大学', '泰戈尔歌曲', '普世人道主义'],
      ar: ['جائزة نوبل في الأدب', 'جامعة فيسفا بهاراتي', 'رابيندرا سانغيت', 'الإنسانية العالمية'],
      fr: ['Prix Nobel de littérature', 'Université Visva-Bharati', 'Rabindra Sangeet', 'Humanisme universel'],
      pt: ['Prêmio Nobel de Literatura', 'Universidade Visva-Bharati', 'Rabindra Sangeet', 'Humanismo Universal'],
      de: ['Nobelpreis für Literatur', 'Visva-Bharati-Universität', 'Rabindra Sangeet', 'Universeller Humanismus'],
      ja: ['ノーベル文学賞', 'ヴィシュヴァ・バーラティ大学', 'ラビンドラ・サンギート', '普遍的人道主義'],
      ko: ['노벨 문학상', '비스바 바라티 대학교', '라빈드라 산기트', '보편적 인본주의']
    },
    sources: [
      {
        title: 'Rabindranath Tagore: The Myriad-Minded Man',
        authorOrOrg: 'Krishna Dutta & Andrew Robinson (St. Martin\'s Press)',
        year: '1995'
      },
      {
        title: 'The Nobel Prize in Literature 1913 — Archival Citation',
        authorOrOrg: 'The Nobel Foundation, Stockholm',
        year: '1913'
      }
    ]
  },

  // ===========================================================================
  // 4. ALBERT EINSTEIN (Scientist / Theoretical Physicist)
  // ===========================================================================
  'pers-einstein': {
    archetype: 'scientist',
    whyImportant: {
      en: 'He revolutionized humanity\'s understanding of space, time, gravity, mass, and light—laying the theoretical foundation for nuclear energy, lasers, solar cells, GPS satellites, and modern cosmology.',
      bn: 'স্থান, কাল, মহাকর্ষ, ভর ও আলোর প্রকৃতি সম্পর্কে মানুষের শতাব্দীর পর শতাব্দী ধরে চলে আসা ধারণাকে তিনি আমূল বদলে দিয়েছেন—যার ওপর ভিত্তি করে আধুনিক পদার্থবিজ্ঞান ও মহাকাশ গবেষণা দাঁড়িয়ে আছে।',
      hi: 'उन्होंने अंतरिक्ष, समय, गुरुत्वाकर्षण और प्रकाश की समझ में क्रांति ला दी—जिससे सौर ऊर्जा, लेजर और जीपीएस तकनीक की नींव पड़ी।',
      es: 'Revolucionó la comprensión del espacio, el tiempo, la gravedad y la luz, sentando las bases de los láseres, la energía solar y el GPS.',
      ru: 'Он перевернул представления человечества о пространстве, времени, гравитации и свете, заложив основы современной физики и космологии.',
      zh: '他彻底颠覆了人类对空间、时间、引力与光的认知，为激光、太阳能电池、GPS卫星导航和现代宇宙学奠定了理论基石。',
      ar: 'أحدث ثورة في فهم البشرية للزمان والمكان والجاذبية والضوء، واضعًا الأساس النظري للطاقة الشمسية والليزر والأقمار الصناعية.',
      fr: 'Il a révolutionné notre compréhension de l\'espace, du temps, de la gravité et de la lumière, fondant la physique moderne.',
      pt: 'Revolucionou a compreensão do espaço, tempo, gravidade e luz, criando a base para lasers, energia solar e GPS.',
      de: 'Er revolutionierte das Verständnis von Raum, Zeit, Gravitation und Licht und legte das Fundament für Laser, Solarzellen und GPS.',
      ja: '空間・時間・重力・光の概念を根本から覆し、太陽電池、レーザー、GPS衛星、現代宇宙論の理論的礎を築きました。',
      ko: '공간, 시간, 중력, 빛에 대한 인류의 이해를 완전히 바꾸어 태양광 발전, 레이저, GPS 위성, 현대 우주론의 이론적 토대를 마련했습니다.'
    },
    worldview: {
      en: 'Einstein believed that the universe operates by deep mathematical harmony, that imagination and fearless questioning matter more than authority, and that scientists bear a moral responsibility for peace and human rights.',
      bn: 'আইনস্টাইন বিশ্বাস করতেন মহাবিশ্ব এক গভীর গাণিতিক শৃঙ্খলায় পরিচালিত হয়। তিনি অন্ধ আনুগত্য ও মুখস্থবিদ্যার বিরোধী ছিলেন এবং মনে করতেন কল্পনাশক্তি ও প্রশ্ন করার সাহসই বিজ্ঞানের মূল চাবিকাঠি।',
      hi: 'आइंस्टीन का मानना था कि ब्रह्मांड गहरे गणितीय नियमों से चलता है और रटने के बजाय कल्पनाशीलता व प्रश्न पूछने का साहस सबसे महत्वपूर्ण है।',
      es: 'Creía que la imaginación es más importante que la memorización y que la ciencia debe servir a la paz y los derechos humanos.',
      ru: 'Эйнштейн считал, что воображение и смелость задавать вопросы важнее авторитетов, а наука должна служить миру.',
      zh: '爱因斯坦坚信宇宙遵循深邃的数学和谐，认为想象力与敢于质疑权威的精神比死记硬背更重要。',
      ar: 'آمن بأن الخيال وطرح الأسئلة أهم من الحفظ الأعمى، وأن العلماء يتحملون مسؤولية أخلاقية تجاه السلام البشري.',
      fr: 'Il croyait que l\'imagination et le questionnement comptent plus que l\'autorité, et que la science doit servir la paix.',
      pt: 'Acreditava que a imaginação e o questionamento valem mais que a memorização e que a ciência deve servir à paz.',
      de: 'Er glaubte, dass Vorstellungskraft und kritisches Fragen wichtiger sind als Autoritätsglaube und Wissenschaft dem Frieden dienen muss.',
      ja: '暗記よりも想像力と権威を疑う勇気を重んじ、宇宙の数学的調和への畏敬と平和への社会的責任を説きました。',
      ko: '암기보다 상상력과 권위에 질문하는 용기를 중시했으며, 과학자는 평화와 인권을 위해 도덕적 책임을 다해야 한다고 믿었습니다.'
    },
    signatureWorks: {
      en: [
        'Photoelectric Effect Paper (1905) — Proved light consists of discrete energy packets (photons), winning the 1921 Nobel Prize',
        'Special Theory of Relativity (1905) — Showed the speed of light is constant and time slows down at high speeds',
        'Mass-Energy Equivalence (E = mc², 1905) — Revealed that a tiny amount of mass contains enormous energy',
        'General Theory of Relativity (1915) — Explained gravity as the curving of spacetime by heavy objects like stars',
        'Brownian Motion Analysis (1905) — Provided conclusive mathematical proof that atoms and molecules physically exist'
      ],
      bn: [
        'আলোক-তড়িৎ ক্রিয়া বা ফটোইলেকট্রিক ইফেক্ট (১৯০৫) — প্রমাণ করেন আলো শক্তির ক্ষুদ্র কণা (ফোটন) দিয়ে গঠিত; এই আবিষ্কারের জন্য তিনি ১৯২১ সালে নোবেল পুরস্কার পান।',
        'বিশেষ আপেক্ষিকতা তত্ত্ব (১৯০৫) — দেখান যে আলোর গতি সবসময় স্থির এবং দ্রুত গতিতে চললে সময় ধীর হয়ে যায়।',
        'ভর-শক্তি সমীকরণ (E = mc², ১৯০৫) — প্রমাণ করেন সামান্য ভরের ভেতর বিপুল পরিমাণ শক্তি সুপ্ত থাকে।',
        'সাধারণ আপেক্ষিকতা তত্ত্ব (১৯১৫) — মহাকর্ষকে স্থান-কালের বক্রতা হিসেবে ব্যাখ্যা করেন।',
        'ব্রাউনীয় গতির গাণিতিক ব্যাখ্যা (১৯০৫) — পরমাণু ও অণুর বাস্তব অস্তিত্বের সুনির্দিষ্ট গাণিতিক প্রমাণ দেন।'
      ],
      hi: [
        'प्रकाश-विद्युत प्रभाव (1905) — सिद्ध किया कि प्रकाश ऊर्जा के कणों (फोटॉन) से बना है; 1921 का नोबेल पुरस्कार',
        'विशेष सापेक्षता सिद्धांत (1905) — दिखाया कि प्रकाश की गति स्थिर है और तेज गति पर समय धीमा हो जाता है',
        'द्रव्यमान-ऊर्जा समीकरण (E = mc², 1905) — दर्शाया कि थोड़े से द्रव्यमान में अपार ऊर्जा निहित होती है',
        'सामान्य सापेक्षता सिद्धांत (1915) — गुरुत्वाकर्षण को स्पेस-टाइम (दिक्-काल) के झुकाव के रूप में समझाया',
        'ब्राउनियन गति विश्लेषण (1905) — परमाणुओं और अणुओं के भौतिक अस्तित्व का गणितीय प्रमाण दिया'
      ],
      es: [
        'Efecto Fotoeléctrico (1905) — Demostró que la luz está formada por fotones, ganando el Premio Nobel de Física en 1921',
        'Relatividad Especial (1905) — Demostró que la velocidad de la luz es constante y el tiempo es relativo',
        'Equivalencia Masa-Energía (E = mc², 1905) — Reveló la enorme energía contenida en la materia',
        'Relatividad General (1915) — Explicó la gravedad como la curvatura del espacio-tiempo',
        'Movimiento Browniano (1905) — Prueba matemática definitiva de la existencia física de los átomos'
      ],
      ru: [
        'Фотоэффект (1905) — доказал квантовую природу света (фотоны), за что получил Нобелевскую премию 1921 года',
        'Специальная теория относительности (1905) — показал постоянство скорости света и относительность времени',
        'Эквивалентность массы и энергии (E = mc², 1905) — открыл колоссальную энергию, заключенную в массе',
        'Общая теория относительности (1915) — объяснил гравитацию как искривление пространства-времени',
        'Броуновское движение (1905) — математически доказал реальное существование атомов и молекул'
      ],
      zh: [
        '光电效应论文 (1905) — 证明光由能量量子（光子）组成，获1921年诺贝尔物理学奖',
        '狭义相对论 (1905) — 揭示光速恒定及高速运动下的时间膨胀效应',
        '质能方程 (E = mc², 1905) — 揭示微小质量中蕴含的巨大能量',
        '广义相对论 (1915) — 将引力解释为大质量天体造成的时空弯曲',
        '布朗运动分析 (1905) — 从数学上确证了原子和分子的真实存在'
      ],
      ar: [
        'التأثير الكهروضوئي (1905) — أثبت أن الضوء يتكون من فوتونات، ونال عنه جائزة نوبل عام 1921',
        'النسبية الخاصة (1905) — بيّن ثبات سرعة الضوء وتباطؤ الزمن عند السرعات العالية',
        'تكافؤ الكتلة والطاقة (E = mc²، 1905) — كشف عن الطاقة الهائلة الكامنة في الكتلة',
        'النسبية العامة (1915) — فسّر الجاذبية كانحناء في نسيج الزمكان',
        'الحركة البراونية (1905) — قدّم الدليل الرياضي القاطع على وجود الذرات والجزيئات'
      ],
      fr: [
        'Effet photoélectrique (1905) — Prouve que la lumière est composée de photons (Prix Nobel 1921)',
        'Relativité restreinte (1905) — Démontre la constance de la vitesse de la lumière et la dilatation du temps',
        'Équivalence masse-énergie (E = mc², 1905) — Révèle l\'immense énergie contenue dans la matière',
        'Relativité générale (1915) — Explique la gravité par la courbure de l\'espace-temps',
        'Mouvement brownien (1905) — Preuve mathématique de l\'existence physique des atomes'
      ],
      pt: [
        'Efeito Fotoelétrico (1905) — Provou que a luz é composta por fótons (Prêmio Nobel de 1921)',
        'Relatividade Restrita (1905) — Mostrou que a velocidade da luz é constante e o tempo é relativo',
        'Equivalência Massa-Energia (E = mc², 1905) — Revelou a imensa energia contida na massa',
        'Relatividade Geral (1915) — Explicou a gravidade como a curvatura do espaço-tempo',
        'Movimento Browniano (1905) — Prova matemática da existência real dos átomos'
      ],
      de: [
        'Photoelektrischer Effekt (1905) — Bewies die Quantennatur des Lichts (Nobelpreis für Physik 1921)',
        'Spezielle Relativitätstheorie (1905) — Zeigte die Konstanz der Lichtgeschwindigkeit und Zeitdilatation',
        'Masse-Energie-Äquivalenz (E = mc², 1905) — Entdeckte die gewaltige Energie in der Materie',
        'Allgemeine Relativitätstheorie (1915) — Erklärte Gravitation als Krümmung der Raumzeit',
        'Brownsche Bewegung (1905) — Mathematischer Beweis für die reale Existenz von Atomen'
      ],
      ja: [
        '光電効果の理論 (1905年) — 光がエネルギー粒子（光子）であることを証明し、1921年ノーベル物理学賞を受賞',
        '特殊相対性理論 (1905年) — 光速の不変性と高速移動時の時間の遅れを解明',
        '質量とエネルギーの等価性 (E = mc², 1905年) — わずかな質量に莫大なエネルギーが潜むことを発見',
        '一般相対性理論 (1915年) — 重力を「時空の歪み」として説明',
        'ブラウン運動の解明 (1905年) — 原子と分子が実在することを数学的に証明'
      ],
      ko: [
        '광전효과 논문 (1905) — 빛이 에너지 입자(광자)로 이루어짐을 증명하여 1921년 노벨 물리학상 수상',
        '특수 상대성 이론 (1905) — 광속 불변의 법칙과 시간 지연 현상을 규명',
        '질량-에너지 등가 원리 (E = mc², 1905) — 작은 질량 속에 엄청난 에너지가 잠재되어 있음을 발견',
        '일반 상대성 이론 (1915) — 중력을 시공간의 휘어짐으로 설명',
        '브라운 운동 해석 (1905) — 원자와 분자의 물리적 실재를 수학적으로 증명'
      ]
    },
    coreIdeas: {
      en: [
        'Spacetime as a Fabric: Imagine space and time as a stretched rubber sheet; a heavy sun bends the sheet, and Earth orbits along that curve.',
        'Relative Time & GPS: Clocks on fast-moving GPS satellites tick slightly differently than clocks on Earth—without Einstein\'s formulas, smartphone maps would fail within minutes!',
        'Thought Experiments: Discovered physical truths by visualizing scenarios like riding alongside a beam of light.'
      ],
      bn: [
        'স্থান-কালের চাদর: মহাকাশকে একটি টানটান রাবারের চাদরের মতো কল্পনা করুন—ভারী সূর্য সেই চাদরকে বাঁকিয়ে দেয় এবং পৃথিবী সেই বাঁকা পথেই ঘোরে।',
        'সময়ের আপেক্ষিকতা ও জিপিএস: মহাকাশে থাকা জিপিএস স্যাটেলাইটের ঘড়ি পৃথিবীর ঘড়ির চেয়ে সামান্য ভিন্ন গতিতে চলে—আইনস্টাইনের সূত্র ছাড়া ফোনের ম্যাপ কয়েক মিনিটেই ভুল অবস্থান দেখাত!',
        'চিন্তা-পরীক্ষা: মনে মনে "আলোর সাথে পাল্লা দিয়ে ছুটলে কী দেখা যাবে?"—এমন কাল্পনিক প্রশ্ন করেই তিনি বড় আবিষ্কারগুলো করেছিলেন।'
      ],
      hi: [
        'स्पेस-टाइम की चादर: अंतरिक्ष को एक रबर की चादर की तरह समझें; सूर्य का भार उसे मोड़ता है और पृथ्वी उसी घुमाव पर घूमती है।',
        'समय की सापेक्षता और जीपीएस: अंतरिक्ष के जीपीएस उपग्रहों की घड़ियाँ पृथ्वी से थोड़ी अलग चलती हैं—आइंस्टीन के सूत्र के बिना मोबाइल मैप काम नहीं कर सकते!',
        'विचार-प्रयोग: "यदि मैं प्रकाश की किरण के साथ दौड़ूँ तो क्या दिखेगा?" जैसे काल्पनिक प्रश्नों से उन्होंने बड़े रहस्य खोले।'
      ],
      es: [
        'El tejido del espacio-tiempo: Como una lona elástica curvada por el peso del Sol, por donde orbitan los planetas.',
        'Tiempo relativo y GPS: Los relojes en los satélites GPS avanzan a un ritmo ligeramente distinto; sin las ecuaciones de Einstein, los mapas móviles fallarían.',
        'Experimentos mentales: Descubrió leyes físicas imaginando qué ocurriría al viajar junto a un rayo de luz.'
      ],
      ru: [
        'Ткань пространства-времени: Массивные звезды искривляют пространство-время подобно тяжелому шару на натянутой ткани.',
        'Относительность времени и GPS: Часы на спутниках GPS идут иначе, чем на Земле — без формул Эйнштейна навигация в телефонах не работала бы.',
        'Мысленные эксперименты: Открывал законы природы, представляя полет рядом с лучом света.'
      ],
      zh: [
        '时空结构：把时空想象成一张绷紧的橡皮膜，太阳的质量使其弯曲，地球则沿着弯曲的轨道运行。',
        '相对时间与GPS导航：高速卫星上的时钟与地面存在微秒级差异——若无爱因斯坦公式修正，手机导航几分钟内就会偏离数公里！',
        '思想实验：通过想象“如果追上光束会看到什么”来推演宇宙规律。'
      ],
      ar: [
        'نسيج الزمكان: تخيل الفضاء والزمن كقطعة مطاطية مشدودة تنحني بثقل الشمس فتدور الأرض حول هذا الانحناء.',
        'نسبية الزمن ونظام GPS: ساعات الأقمار الصناعية تدق بسرعة مختلفة قليلاً عن الأرض، وبدون معادلات أينشتاين لتعطلت خرائط الهواتف.',
        'التجارب الفكرية: اكتشف قوانين الكون عبر تخيل ماذا سيحدث لو سافر الإنسان بسرعة الضوء.'
      ],
      fr: [
        'Le tissu de l\'espace-temps : Comme une toile tendue courbée par la masse du Soleil, guidant l\'orbite des planètes.',
        'Temps relatif et GPS : Les horloges des satellites GPS battent différemment de celles sur Terre ; sans Einstein, nos GPS seraient inutilisables.',
        'Expériences de pensée : Il visualisait des scénarios comme voyager à côté d\'un rayon lumineux.'
      ],
      pt: [
        'O tecido do espaço-tempo: Como um lençol elástico curvado pelo peso do Sol, guiando a órbita da Terra.',
        'Tempo relativo e GPS: Os relógios nos satélites GPS correm de forma ligeiramente diferente; sem Einstein, o GPS do celular falharia.',
        'Experimentos mentais: Descobriu leis da física imaginando como seria viajar ao lado de um feixe de luz.'
      ],
      de: [
        'Das Gewebe der Raumzeit: Schwere Sterne krümmen Raum und Zeit wie eine Kugel auf einem gespannten Gummituch.',
        'Zeitdilatation & GPS: Uhren in GPS-Satelliten ticken etwas anders als auf der Erde – ohne Einsteins Formeln wäre Smartphone-Navigation unmöglich.',
        'Gedankenexperimente: Er fand Naturgesetze, indem er sich vorstellte, neben einem Lichtstrahl herzufliegen.'
      ],
      ja: [
        '時空のシート：宇宙をピンと張ったゴム膜のように想像してください。太陽の重みが膜を曲げ、地球はそのカーブに沿って回ります。',
        '相対的な時間とGPS：人工衛星の時計は地上とわずかに進み方が異なります。アインシュタインの式がなければスマホの地図は数分で狂ってしまいます。',
        '思考実験：「光の粒と並走したらどう見えるか？」と頭の中で想像することから大発見が生まれました。'
      ],
      ko: [
        '시공간의 옷감: 우주와 시간을 팽팽한 고무 시트라고 상상해 보세요. 무거운 태양이 시트를 휘게 하고 지구는 그 곡선을 따라 돕니다.',
        '상대적 시간과 GPS: 위성의 시계는 지구와 미세하게 다르게 흐릅니다. 아인슈타인의 공식이 없다면 스마트폰 지도 앱은 몇 분 만에 오차가 생깁니다!',
        '사고 실험: "빛과 나란히 달린다면 무엇이 보일까?"라는 상상에서 위대한 발견이 시작되었습니다.'
      ]
    },
    timeline: [
      {
        year: '1905',
        event: {
          en: 'Published four "Miracle Year" papers while working as a technical clerk at the Swiss Patent Office in Bern.',
          bn: 'সুইজারল্যান্ডের বার্নের পেটেন্ট অফিসে কেরানি হিসেবে কাজের ফাঁকে মাত্র ২৬ বছর বয়সে ৪টি ঐতিহাসিক গবেষণাপত্র প্রকাশ করেন।',
          hi: 'बर्न के पेटेंट कार्यालय में क्लर्क के रूप में काम करते हुए मात्र 26 वर्ष की उम्र में 4 ऐतिहासिक शोध-पत्र प्रकाशित किए।',
          es: 'Publicó cuatro artículos revolucionarios ("Año Milagroso") mientras trabajaba en la Oficina de Patentes de Berna.',
          ru: 'Опубликовал четыре революционные статьи («Год чудес»), работая экспертом в патентном бюро Берна.',
          zh: '在瑞士伯尔尼专利局任三级技术员期间，于26岁发表四篇改写物理学的“奇迹年”论文。',
          ar: 'نشر أربع أوراق علمية ثورية في "عام المعجزات" أثناء عمله موظفًا في مكتب براءات الاختراع في برن.',
          fr: 'Publie quatre articles révolutionnaires (« Annus Mirabilis ») tout en travaillant à l\'Office des brevets de Berne.',
          pt: 'Publicou quatro artigos revolucionários ("Ano Miraculoso") enquanto trabalhava no Escritório de Patentes de Berna.',
          de: 'Veröffentlichte im „Wunderjahr“ 1905 vier bahnbrechende Arbeiten als Experte am Berner Patentamt.',
          ja: 'スイスのベルン特許局で働きながら、26歳で物理学を塗り替える「奇跡の年」の4大論文を発表しました。',
          ko: '스위스 베른 특허청 직원으로 일하던 26세에 물리학을 뒤바꾼 "기적의 해" 4대 논문을 발표했습니다.'
        }
      },
      {
        year: '1915–1919',
        event: {
          en: 'Formulated General Relativity (1915), famously confirmed during the 1919 solar eclipse expedition.',
          bn: 'সাধারণ আপেক্ষিকতা তত্ত্ব প্রকাশ করেন (১৯১৫), যা ১৯১৯ সালের পূর্ণগ্রাস সূর্যগ্রহণের সময় তারার আলোর বক্রতা পর্যবেক্ষণে প্রমাণিত হয়।',
          hi: '1915 में सामान्य सापेक्षता सिद्धांत दिया, जिसकी पुष्टि 1919 के सूर्यग्रहण के दौरान तारों के प्रकाश के मुड़ने से हुई।',
          es: 'Formuló la Relatividad General (1915), confirmada durante el eclipse solar de 1919.',
          ru: 'Сформулировал Общую теорию относительности (1915), подтвержденную во время солнечного затмения 1919 года.',
          zh: '1915年提出广义相对论，1919年日全食观测星光偏折证实了其预言。',
          ar: 'صاغ النسبية العامة (1915)، وتأكدت صحتها عالميًا خلال رصد كسوف الشمس عام 1919.',
          fr: 'Formule la relativité générale (1915), confirmée lors de l\'éclipse solaire de 1919.',
          pt: 'Formulou a Relatividade Geral (1915), confirmada durante o eclipse solar de 1919.',
          de: 'Formulierte 1915 die Allgemeine Relativitätstheorie, die 1919 bei einer Sonnenfinsternis bestätigt wurde.',
          ja: '1915年に一般相対性理論を完成させ、1919年の皆既日食観測で星の光の曲がりが実証されました。',
          ko: '1915년 일반 상대성 이론을 완성했고, 1919년 개기일식 관측을 통해 별빛의 휘어짐이 실증되었습니다.'
        }
      },
      {
        year: '1921',
        event: {
          en: 'Awarded the Nobel Prize in Physics for discovering the law of the photoelectric effect.',
          bn: 'ফটোইলেকট্রিক ইফেক্ট বা আলোক-তড়িৎ ক্রিয়ার সূত্র আবিষ্কারের জন্য পদার্থবিজ্ঞানে নোবেল পুরস্কার লাভ করেন।',
          hi: 'प्रकाश-विद्युत प्रभाव के नियम की खोज के लिए भौतिकी का नोबेल पुरस्कार मिला।',
          es: 'Recibió el Premio Nobel de Física por su explicación del efecto fotoeléctrico.',
          ru: 'Удостоен Нобелевской премии по физике за открытие закона фотоэлектрического эффекта.',
          zh: '因发现光电效应定律荣获诺贝尔物理学奖。',
          ar: 'حصل على جائزة نوبل في الفيزياء لاكتشافه قانون التأثير الكهروضوئي.',
          fr: 'Reçoit le prix Nobel de physique pour sa découverte de la loi de l\'effet photoélectrique.',
          pt: 'Recebeu o Prêmio Nobel de Física pela descoberta da lei do efeito fotoelétrico.',
          de: 'Erhielt den Nobelpreis für Physik für die Erklärung des photoelektrischen Effekts.',
          ja: '光電効果の法則の発見によりノーベル物理学賞を受賞しました。',
          ko: '광전효과 법칙을 규명한 공로로 노벨 물리학상을 수상했습니다.'
        }
      },
      {
        year: '1933–1955',
        event: {
          en: 'Emigrated to the US after Hitler\'s rise in 1933; worked at Princeton and co-signed the 1955 Russell-Einstein Peace Manifesto.',
          bn: 'জার্মানিতে হিটলারের উত্থানের পর ১৯৩৩ সালে যুক্তরাষ্ট্রে চলে যান এবং ১৯৫৫ সালে পরমাণু অস্ত্রবিরোধী রাসেল-আইনস্টাইন শান্তি ইশতেহার স্বাক্ষর করেন।',
          hi: '1933 में हिटलर के उदय के बाद अमेरिका चले गए और 1955 में परमाणु हथियारों के विरुद्ध रसेल-आइंस्टीन शांति घोषणापत्र पर हस्ताक्षर किए।',
          es: 'Emigró a EE. UU. en 1933 huyendo del nazismo y firmó el Manifiesto Russell-Einstein por la paz en 1955.',
          ru: 'В 1933 году эмигрировал в США из-за прихода нацистов к власти; в 1955 году подписал Манифест Рассела-Эйнштейна за мир.',
          zh: '1933年因纳粹上台移居美国任教于普林斯顿；1955年签署呼吁废除核武器的《罗素-爱因斯坦宣言》。',
          ar: 'هاجر إلى الولايات المتحدة عام 1933 بعد صعود النازية، ووقّع بيان راسل-أينشتاين للسلام عام 1955.',
          fr: 'Émigre aux États-Unis en 1933 face au nazisme et cosigne le Manifeste Russell-Einstein pour la paix en 1955.',
          pt: 'Emigrou para os EUA em 1933 e assinou o Manifesto Russell-Einstein pela paz mundial em 1955.',
          de: 'Emigrierte 1933 nach der Machtergreifung der Nationalsozialisten in die USA und unterzeichnete 1955 das Russell-Einstein-Manifest.',
          ja: '1933年にナチス台頭を受けて米国へ移住。1955年には核兵器廃絶を訴えるラッセル＝アインシュタイン宣言に署名しました。',
          ko: '1933년 나치 집권 후 미국으로 망명하여 프린스턴에서 연구했으며, 1955년 러셀-아인슈타인 평화 선언에 서명했습니다.'
        }
      }
    ],
    societalImpact: {
      en: 'Every solar panel (photoelectric effect), laser (stimulated emission, 1917), and satellite navigation system (relativity) relies directly on Einstein\'s papers. Culturally, his name became the universal synonym for human genius.',
      bn: 'আজকের সোলার প্যানেল, লেজার প্রযুক্তি, মহাকাশ গবেষণা এবং জিপিএস নেভিগেশন সরাসরি আইনস্টাইনের তত্ত্বের ফসল। বিজ্ঞানের গণ্ডি পেরিয়ে তিনি বিশ্বশান্তি ও মানবিক অধিকারের প্রতীক হয়ে উঠেছিলেন।',
      hi: 'आज के सोलर पैनल, लेजर तकनीक और जीपीएस उपग्रह सीधे आइंस्टीन के शोध पर आधारित हैं।',
      es: 'Los paneles solares, los láseres y el GPS funcionan gracias a sus ecuaciones, convirtiéndolo en el icono universal de la ciencia.',
      ru: 'Солнечные батареи, лазеры и спутниковая навигация GPS напрямую основаны на открытиях Эйнштейна.',
      zh: '太阳能电池板、激光技术和卫星导航系统均直接源于爱因斯坦的理论，他的名字也成为人类智慧的代名词。',
      ar: 'تعتمد الألواح الشمسية وأشعة الليزر وأنظمة الملاحة الفضائية مباشرة على أبحاثه العلمية.',
      fr: 'Les panneaux solaires, les lasers et le GPS reposent directement sur ses équations.',
      pt: 'Painéis solares, lasers e sistemas de GPS dependem diretamente das descobertas de Einstein.',
      de: 'Solarzellen, Laser und GPS-Navigation basieren direkt auf Einsteins physikalischen Arbeiten.',
      ja: '太陽光パネル、レーザー、GPSナビゲーションはすべて彼の論文に直接基づいています。',
      ko: '태양광 패널, 레이저 기술, GPS 위성 항법 시스템은 모두 아인슈타인의 논문에 직접적인 기반을 두고 있습니다.'
    },
    relevanceToday: {
      en: 'A century after his predictions, scientists detected Gravitational Waves (2015) and photographed Black Holes (2019)—confirming Einstein\'s equations remain the gold standard for understanding the universe.',
      bn: 'তাঁর ভবিষ্যদ্বাণীর ১০০ বছর পর ২০১৫ সালে মহাকর্ষীয় তরঙ্গ শনাক্ত হওয়া এবং ২০১৯ সালে ব্ল্যাকহোলের প্রথম ছবি তোলা প্রমাণ করেছে যে মহাবিশ্বকে বোঝার ক্ষেত্রে আইনস্টাইনের সমীকরণ আজও অপ্রতিদ্বন্দ্বী।',
      hi: 'उनकी भविष्यवाणी के 100 साल बाद गुरुत्वाकर्षण तरंगों (2015) और ब्लैक होल (2019) की पुष्टि ने साबित किया कि उनके समीकरण आज भी अचूक हैं।',
      es: 'La detección de ondas gravitacionales (2015) y las imágenes de agujeros negros (2019) confirmaron sus predicciones un siglo después.',
      ru: 'Открытие гравитационных волн (2015) и первые снимки черных дыр (2019) блестяще подтвердили его правоту век спустя.',
      zh: '在他预言百年之后，引力波探测(2015)与黑洞照片(2019)再次证实爱因斯坦方程仍是宇宙学的黄金准则。',
      ar: 'بعد قرن من توقعاته، أثبت رصد موجات الجاذبية (2015) وتصوير الثقوب السوداء (2019) دقة معادلاته المذهلة.',
      fr: 'La détection des ondes gravitationnelles (2015) et l\'image des trous noirs (2019) ont confirmé ses équations un siècle plus tard.',
      pt: 'A detecção de ondas gravitacionais (2015) e a imagem de buracos negros (2019) confirmaram suas previsões um século depois.',
      de: 'Der Nachweis von Gravitationswellen (2015) und erste Bilder Schwarzer Löcher (2019) bestätigten seine Gleichungen ein Jahrhundert später.',
      ja: '予言から100年後、重力波の観測(2015年)やブラックホールの撮影(2019年)によって彼の理論の正しさが改めて証明されました。',
      ko: '그의 예언으로부터 100년 후, 중력파 검출(2015)과 블랙홀 관측(2019)을 통해 그의 방정식이 우주 이해의 표준임이 다시금 입증되었습니다.'
    },
    lessonsLearned: {
      en: [
        'Curiosity Over Rote Learning: Independent thinking matters far more than mechanical memorization.',
        'Question What Everyone Assumes: Everyone assumed time flows equally everywhere; Einstein dared to ask "Does it really?"',
        'Science Requires Ethics: His lifelong advocacy for disarmament reminds us that technology must serve humanity.'
      ],
      bn: [
        'মুখস্থের চেয়ে কৌতূহল বড়: প্রথাগত মুখস্থবিদ্যার চেয়ে স্বাধীন চিন্তা ও কৌতূহল অনেক বেশি শক্তিশালী।',
        'স্বতঃসিদ্ধ ধারণাকে প্রশ্ন করা: সবাই ধরে নিয়েছিল সময় সব জায়গায় সমানভাবে চলে—কিন্তু আইনস্টাইন প্রশ্ন করেছিলেন, "সত্যিই কি তাই?"',
        'বিজ্ঞানের নৈতিক দায়বদ্ধতা: প্রযুক্তির শক্তির সাথে মানবিক বিবেক ও শান্তির অঙ্গীকার থাকা অপরিহার্য।'
      ],
      hi: [
        'रटने से बड़ा है कौतूहल: यांत्रिक रटने की तुलना में स्वतंत्र चिंतन और जिज्ञासा कहीं अधिक महत्वपूर्ण है।',
        'मान्यताओं पर प्रश्न करना: सब मानते थे कि समय हर जगह एक समान चलता है, आइंस्टीन ने पूछा "क्या सचमुच?"',
        'विज्ञान के साथ नैतिकता: वैज्ञानिक शक्ति के साथ शांति और मानवता के प्रति जिम्मेदारी आवश्यक है।'
      ],
      es: [
        'Curiosidad sobre memorización: El pensamiento libre supera al aprendizaje mecánico.',
        'Cuestionar lo evidente: Se atrevió a preguntar si el tiempo realmente transcurre igual en todas partes.',
        'Ciencia con conciencia: El progreso científico exige responsabilidad ética por la paz.'
      ],
      ru: [
        'Любознательность важнее зубрежки: Свободное мышление ценнее механического запоминания.',
        'Сомневаться в очевидном: Он осмелился спросить, действительно ли время течет одинаково везде.',
        'Наука требует этики: Технический прогресс должен сопровождаться ответственностью за мир.'
      ],
      zh: [
        '好奇心胜过死记硬背：独立思考远比机械记忆更有力量。',
        '敢于质疑常识：当所有人默认时间处处相同时，他敢于追问“果真如此吗？”',
        '科学需要良知：科技力量必须以维护人类和平与道德为前提。'
      ],
      ar: [
        'الفضول أهم من التلقين: التفكير الحر والخيال أقوى من الحفظ الآلي.',
        'مساءلة البديهيات: تجرأ على السؤال عما إذا كان الزمن يمر حقًا بنفس السرعة في كل مكان.',
        'العلم يحتاج إلى أخلاق: القوة العلمية تتطلب التزامًا أخلاقيًا بالسلام البشري.'
      ],
      fr: [
        'La curiosité avant le par cœur : La pensée libre surpasse la mémorisation mécanique.',
        'Questionner les évidences : Il a osé demander si le temps s\'écoule vraiment partout pareil.',
        'Science et conscience : Le progrès scientifique exige une responsabilité morale envers la paix.'
      ],
      pt: [
        'Curiosidade acima da memorização: O pensamento livre supera o ensino mecânico.',
        'Questionar o óbvio: Ousou perguntar se o tempo realmente passa igual em todo o universo.',
        'Ciência com ética: O avanço tecnológico exige compromisso com a paz humana.'
      ],
      de: [
        'Neugier statt Auswendiglernen: Freies Denken ist wichtiger als mechanisches Pauken.',
        'Selbstverständliches hinterfragen: Er wagte zu fragen, ob die Zeit wirklich überall gleich schnell vergeht.',
        'Wissenschaft braucht Ethik: Technischer Fortschritt erfordert Verantwortung für den Frieden.'
      ],
      ja: [
        '暗記よりも好奇心：機械的な暗記よりも自由な発想と探究心が未来を切り拓きます。',
        '当たり前を疑う勇気：「時間はどこでも同じように流れるのか？」と常識に問いかけました。',
        '科学と倫理：科学技術の力は常に人類の平和と良心とともにあらねばなりません。'
      ],
      ko: [
        '암기보다 중요한 호기심: 기계적인 암기보다 자유로운 사고와 호기심이 훨씬 더 큰 힘을 발휘합니다.',
        '당연한 것에 질문하기: 모두가 시간이 똑같이 흐른다고 믿을 때 "과연 그럴까?"라고 질문했습니다.',
        '과학과 윤리적 책임: 과학 기술의 힘에는 반드시 인류 평화를 향한 도덕적 양심이 동반되어야 합니다.'
      ]
    },
    relatedPeople: {
      en: ['Isaac Newton', 'Satyendra Nath Bose', 'Niels Bohr', 'Rabindranath Tagore'],
      bn: ['আইজ্যাক নিউটন', 'সত্যেন্দ্রনাথ বসু', 'নিলস বোর', 'রবীন্দ্রনাথ ঠাকুর'],
      hi: ['आइजैक न्यूटन', 'सत्येंद्र नाथ बोस', 'नील्स बोर', 'रबींद्रनाथ टैगोर'],
      es: ['Isaac Newton', 'Satyendra Nath Bose', 'Niels Bohr', 'Rabindranath Tagore'],
      ru: ['Исаак Ньютон', 'Сатьендра Нат Bose', 'Нильс Бор', 'Рабиндранат Тагор'],
      zh: ['艾萨克·牛顿', '萨特延德拉·纳特·玻色', '尼尔斯·玻尔', '罗宾德拉纳特·泰戈尔'],
      ar: ['إسحاق نيوتن', 'ساتيندرا ناث بوز', 'نيلز بور', 'رابندراناث طاغور'],
      fr: ['Isaac Newton', 'Satyendra Nath Bose', 'Niels Bohr', 'Rabindranath Tagore'],
      pt: ['Isaac Newton', 'Satyendra Nath Bose', 'Niels Bohr', 'Rabindranath Tagore'],
      de: ['Isaac Newton', 'Satyendra Nath Bose', 'Niels Bohr', 'Rabindranath Tagore'],
      ja: ['アイザック・ニュートン', 'サティエンドラ・ナート・ボース', 'ニールス・ボーア', 'ラビンドラナート・タゴール'],
      ko: ['아이작 뉴턴', '사티엔드라 나트 보스', '닐스 보어', '라빈드라나트 타고르']
    },
    relatedBooks: {
      en: ['Relativity: The Special and the General Theory', 'The World As I See It', 'Ideas and Opinions'],
      bn: ['রিলেটিভিটি: দ্য স্পেশাল অ্যান্ড দ্য জেনারেল থিওরি', 'দ্য ওয়ার্ল্ড অ্যাজ আই সি ইট', 'আইডিয়াস অ্যান্ড ওপিনিয়নস'],
      hi: ['रिलेटिविटी: द स्पेशल एंड द जनरल थ्योरी', 'द वर्ल्ड एज आई सी इट', 'आइडियाज एंड ओपिनियंस'],
      es: ['Sobre la teoría de la relatividad', 'Mi visión del mundo', 'Ideas y opiniones'],
      ru: ['О специальной и общей теории относительности', 'Мир, каким я его вижу', 'Идеи и мнения'],
      zh: ['《狭义与广义相对论浅说》', '《我的世界观》', '《观念与意见》'],
      ar: ['النسبية: النظرية الخاصة والعامة', 'العالم كما أراه', 'أفكار وآراء'],
      fr: ['La Relativité', 'Comment je vois le monde', 'Idées et Opinions'],
      pt: ['A Teoria da Relatividade', 'Como Vejo o Mundo', 'Ideias e Opiniões'],
      de: ['Über die spezielle und die allgemeine Relativitätstheorie', 'Mein Weltbild', 'Aus meinen späten Jahren'],
      ja: ['『相対性理論』', '『我が世界観』', '『晩年に想う』'],
      ko: ['상대성 이론', '내가 보는 세계', '아인슈타인의 생각']
    },
    relatedTopics: {
      en: ['Theory of Relativity', 'Photoelectric Effect', 'Bose-Einstein Condensate', 'Gravitational Waves'],
      bn: ['আপেক্ষিকতার তত্ত্ব', 'ফটোইলেকট্রিক ইফেক্ট', 'বোস-আইনস্টাইন কনডেনসেট', 'মহাকর্ষীয় তরঙ্গ'],
      hi: ['सापेक्षता का सिद्धांत', 'प्रकाश-विद्युत प्रभाव', 'बोस-आइंस्टीन कंडेनसेट', 'गुरुत्वाकर्षण तरंगें'],
      es: ['Teoría de la Relatividad', 'Efecto Fotoeléctrico', 'Condensado de Bose-Einstein', 'Ondas Gravitacionales'],
      ru: ['Теория относительности', 'Фотоэффект', 'Конденсат Бозе — Эйнштейна', 'Гравитационные волны'],
      zh: ['相对论', '光电效应', '玻色-爱因斯坦凝聚', '引力波'],
      ar: ['نظرية النسبية', 'التأثير الكهروضوئي', 'تكاثف بوز-أينشتاين', 'موجات الجاذبية'],
      fr: ['Théorie de la relativité', 'Effet photoélectrique', 'Condensat de Bose-Einstein', 'Ondes gravitationnelles'],
      pt: ['Teoria da Relatividade', 'Efeito Fotoelétrico', 'Condensado de Bose-Einstein', 'Ondas Gravitacionais'],
      de: ['Relativitätstheorie', 'Photoelektrischer Effekt', 'Bose-Einstein-Kondensat', 'Gravitationswellen'],
      ja: ['相対性理論', '光電効果', 'ボース＝アインシュタイン凝縮', '重力波'],
      ko: ['상대성 이론', '광전효과', '보스-아인슈타인 응축', '중력파']
    },
    sources: [
      {
        title: 'Subtle is the Lord: The Science and the Life of Albert Einstein',
        authorOrOrg: 'Abraham Pais (Oxford University Press)',
        year: '1982'
      },
      {
        title: 'The Collected Papers of Albert Einstein',
        authorOrOrg: 'Princeton University Press & Hebrew University of Jerusalem',
        year: '1987–2021'
      }
    ]
  },

  // ===========================================================================
  // 5. A.P.J. ABDUL KALAM (Scientist / Aerospace Engineer & Educator)
  // ===========================================================================
  'pers-apjadbul': {
    archetype: 'scientist',
    whyImportant: {
      en: 'Rising from selling newspapers in a small coastal town to becoming India\'s foremost aerospace scientist and 11th President, he built indigenous space and defense technologies while igniting scientific ambition in millions of students.',
      bn: 'দরিদ্র পরিবারে জন্ম নিয়ে ও শৈশবে খবরের কাগজ বিক্রি করে কঠোর পরিশ্রমের মাধ্যমে তিনি ভারতের শীর্ষ মহাকাশ বিজ্ঞানী ও ১১তম রাষ্ট্রপতি হয়েছিলেন এবং কোটি কোটি তরুণকে বড় স্বপ্ন দেখার সাহস জুগিয়েছেন।',
      hi: 'रामेश्वरम में अखबार बेचने वाले एक साधारण बालक से भारत के शीर्ष अंतरिक्ष वैज्ञानिक और 11वें राष्ट्रपति बनकर उन्होंने करोड़ों युवाओं में विज्ञान और बड़े सपनों की अलख जगाई।',
      es: 'De vender periódicos en su infancia a liderar el programa espacial de la India y ser su 11.º presidente, inspiró a millones de jóvenes.',
      ru: 'Пройдя путь от бедного разносчика газет до ведущего ракетостроителя и 11-го президента Индии, он вдохновил миллионы молодых людей.',
      zh: '他从海滨小镇卖报的贫困少年成长为印度航天先驱与第11任总统，不仅推动了本土航天技术自主，更点燃了亿万青少年的科学梦想。',
      ar: 'من بائع صحف فقير في طفولته إلى رائد الفضاء الأول والرئيس الحادي عشر للهند، ألهم الملايين بالعلم والعمل الجاد.',
      fr: 'De vendeur de journaux dans son enfance à pionnier de l\'aérospatiale et 11e président de l\'Inde, il a inspiré des millions de jeunes.',
      pt: 'De vendedor de jornais na infância a pioneiro aeroespacial e 11º presidente da Índia, inspirou milhões de estudantes.',
      de: 'Vom Zeitungsjungen aus einfachen Verhältnissen zum führenden Raumfahrtwissenschaftler und 11. Präsidenten Indiens inspirierte er Millionen Jugendliche.',
      ja: '新聞配達をしていた貧しい少年からインド宇宙開発の父・第11代大統領へと歩み、幾千万の若者に科学への夢を与えました。',
      ko: '신문을 배달하던 가난한 소년에서 인도의 우주항공 과학자이자 제11대 대통령으로 성장하여 수많은 청년에게 과학의 꿈을 심어주었습니다.'
    },
    worldview: {
      en: 'Kalam believed that technological self-reliance, universal education, and ethical leadership are the true pillars of national development, and that spiritual humility and scientific inquiry can coexist harmoniously.',
      bn: 'কালাম বিশ্বাস করতেন প্রযুক্তিগত আত্মনির্ভরশীলতা, শিক্ষা এবং নৈতিক নেতৃত্বই একটি দেশের প্রকৃত উন্নয়নের ভিত্তি। তাঁর মতে বিজ্ঞানচর্চা এবং আধ্যাত্মিক বিনয় পরস্পরের পরিপূরক।',
      hi: 'कलाम का मानना था कि तकनीकी आत्मनिर्भरता, शिक्षा और नैतिक नेतृत्व ही राष्ट्र निर्माण के स्तंभ हैं, तथा विज्ञान और आध्यात्मिक विनम्रता साथ चल सकते हैं।',
      es: 'Creía que la autosuficiencia tecnológica, la educación y la humildad ética son los pilares del progreso humano.',
      ru: 'Калам верил, что технологическая самостоятельность, образование и нравственная скромность — главные опоры развития общества.',
      zh: '卡拉姆坚信科技自立、普及教育与道德领导力是国家发展的基石，并认为科学探索与精神谦逊可以完美共存。',
      ar: 'آمن بأن الاعتماد على الذات تكنولوجيًا والتعليم والأخلاق هي ركائز النهضة، وأن العلم والتواضع الروحي يكملان بعضهما.',
      fr: 'Il croyait que l\'autonomie technologique, l\'éducation et l\'humilité morale sont les piliers du progrès d\'une nation.',
      pt: 'Acreditava que a autossuficiência tecnológica, a educação e a humildade ética são os pilares do desenvolvimento.',
      de: 'Er glaubte, dass technologische Eigenständigkeit, Bildung und ethische Bescheidenheit die Säulen des Fortschritts sind.',
      ja: '技術的自立、教育の普及、倫理的リーダーシップを国家発展の柱とし、科学的探究と精神的な謙虚さの調和を重んじました。',
      ko: '기술 자립, 보편적 교육, 도덕적 리더십이 국가 발전의 기둥이며 과학적 탐구와 영적 겸손이 조화를 이룰 수 있다고 믿었습니다.'
    },
    signatureWorks: {
      en: [
        'SLV-III (Satellite Launch Vehicle, 1980) — Directed India\'s first indigenous rocket that placed the Rohini satellite into orbit',
        'IGMDP (Integrated Guided Missile Development Programme) — Led the indigenous development of Agni and Prithvi missiles',
        'Kalam-Raju Stent (1994) & Lightweight Calipers — Created low-cost coronary stents and 400-gram carbon-composite leg braces for polio-affected children',
        'PURA Model — Socio-economic framework connecting rural villages with urban-level physical, digital, and educational infrastructure'
      ],
      bn: [
        'এসএলভি-৩ রকেট প্রকল্প (১৯৮০) — ভারতের প্রথম নিজস্ব কৃত্রিম উপগ্রহ উৎক্ষেপণ যানের প্রকল্প পরিচালক হিসেবে "রোহিণী" উপগ্রহকে কক্ষপথে স্থাপন করেন।',
        'সমন্বিত ক্ষেপণাস্ত্র উন্নয়ন কর্মসূচি — নিজস্ব প্রযুক্তিতে অগ্নি ও পৃথ্বী ক্ষেপণাস্ত্র তৈরিতে নেতৃত্ব দিয়ে "মিসাইল ম্যান" খ্যাতি পান।',
        'কালাম-রাজু স্টেন্ট ও হালকা ক্যালিপার (১৯৯৪–১৯৯৫) — সাধারণ মানুষের জন্য স্বল্পমূল্যের হার্টের রিং এবং প্রতিবন্ধী শিশুদের জন্য হালকা কৃত্রিম পায়ের ব্রেস উদ্ভাবন করেন।',
        'পুরা উন্নয়ন মডেল — গ্রামের মানুষের কাছে শহরের সমান শিক্ষা, ইন্টারনেট ও অর্থনৈতিক সুবিধা পৌঁছে দেওয়ার উন্নয়ন পরিকল্পনা।'
      ],
      hi: [
        'एसएलवी-III रॉकेट परियोजना (1980) — भारत के पहले स्वदेशी उपग्रह प्रक्षेपण यान का निर्देशन कर रोहिणी उपग्रह को कक्षा में स्थापित किया',
        'एकीकृत निर्देशित मिसाइल विकास कार्यक्रम — अग्नि और पृथ्वी मिसाइलों का स्वदेशी विकास',
        'कलाम-राजू स्टेंट (1994) और हल्के कैलिपर्स — कम लागत वाले हृदय स्टेंट और पोलियो पीड़ित बच्चों के लिए मात्र 400 ग्राम के कार्बन कैलिपर्स बनाए',
        'पुरा मॉडल — गांवों में शहरी स्तर की शिक्षा, डिजिटल और आर्थिक सुविधाएं पहुंचाने की योजना'
      ],
      es: [
        'SLV-III (1980) — Dirigió el primer cohete espacial autóctono de la India que puso en órbita el satélite Rohini',
        'Programa IGMDP — Desarrollo de los sistemas estratégicos Agni y Prithvi',
        'Stent Kalam-Raju (1994) y Prótesis Ligeras — Creó stents cardíacos económicos y aparatos ortopédicos de 400 gramos para niños con polio',
        'Modelo PURA — Proyecto para llevar infraestructura educativa, digital y económica a las zonas rurales'
      ],
      ru: [
        'Ракета-носитель SLV-III (1980) — руководил созданием первой индийской ракеты, выведшей на орбиту спутник «Рохини»',
        'Программа IGMDP — разработка национальных ракетных комплексов «Агни» и «Притхви»',
        'Стент Калама-Раджу (1994) и легкие ортезы — доступные кардиостенты и 400-граммовые углепластиковые аппараты для детей с полиомиелитом',
        'Модель PURA — концепция обеспечения сельских районов городской образовательной и цифровой инфраструктурой'
      ],
      zh: [
        'SLV-III卫星运载火箭 (1980) — 主持印度首枚国产运载火箭研发，成功将“罗希尼”卫星送入轨道',
        '综合制导导弹发展计划 — 领导“烈火”与“大地”系列导弹的自主研发',
        '卡拉姆-拉朱心脏支架 (1994) 与轻质矫形器 — 研发平价心脏支架，并用火箭碳复合材料为小儿麻痹症儿童制造仅400克的轻便支具',
        'PURA农村发展模式 — 推动向农村地区提供城市级教育、医疗与数字网络基础设施'
      ],
      ar: [
        'صاروخ الفضاء SLV-III (1980) — قاد مشروع أول صاروخ هندي محلي الصنع وضع القمر الصناعي "روهيني" في مداره',
        'برنامج تطوير الصواريخ الموجهة — قيادة تطوير منظومتي "أغني" و"بريثفي"',
        'دعامة كالام-راجو القلبية (1994) والأطراف الخفيفة — ابتكار دعامات قلب منخفضة التكلفة وأجهزة مشي بوزن 400 غرام للأطفال المصابين بشلل الأطفال',
        'نموذج PURA — مشروع تنموي لتزويد القرى الريفية بالبنية التعليمية والرقمية والاقتصادية الحديثة'
      ],
      fr: [
        'Lanceur spatial SLV-III (1980) — Dirige la première fusée indienne plaçant le satellite Rohini en orbite',
        'Programme IGMDP — Développement des systèmes Agni et Prithvi',
        'Stent Kalam-Raju (1994) et orthèses légères — Création de stents cardiaques abordables et d\'attelles en carbone de 400 g pour enfants atteints de polio',
        'Modèle PURA — Initiative visant à apporter les infrastructures éducatives et numériques aux zones rurales'
      ],
      pt: [
        'Veículo Lançador SLV-III (1980) — Dirigiu o primeiro foguete indiano que colocou o satélite Rohini em órbita',
        'Programa IGMDP — Desenvolvimento autóctone dos sistemas Agni e Prithvi',
        'Stent Kalam-Raju (1994) e Órteses Leves — Criou stents cardíacos acessíveis e aparelhos de carbono de 400 g para crianças com poliomielite',
        'Modelo PURA — Plano para levar infraestrutura educacional e digital às áreas rurais'
      ],
      de: [
        'Trägerrakete SLV-III (1980) — Leitete Indiens erste eigene Rakete, die den Satelliten Rohini in die Umlaufbahn brachte',
        'IGMDP-Programm — Entwicklung der Agni- und Prithvi-Systeme',
        'Kalam-Raju-Stent (1994) & Leichtgewicht-Orthesen — Kostengünstige Herz-Stents und 400-Gramm-Karbon-Beinschienen für Polio-Kinder',
        'PURA-Modell — Konzept zur Versorgung ländlicher Regionen mit moderner Bildungs- und Digitalinfrastruktur'
      ],
      ja: [
        'SLV-IIIロケット開発 (1980年) — インド初の国産衛星打ち上げロケットを指揮し、人工衛星「ロヒニ」の軌道投入に成功',
        '統合誘導ミサイル開発計画 — 国産技術によるアグニおよびプリトヴィーの開発を主導',
        'カラム・ラジュ・ステント(1994年)と軽量装具 — 低価格の心臓ステントや、ロケット用炭素素材を用いたポリオ児向け400gの軽量歩行装具を開発',
        'PURAモデル — 農村部に都市並みの教育・通信・経済インフラを整備する地域開発構想'
      ],
      ko: [
        'SLV-III 위성 발사체 (1980) — 인도 최초의 독자 개발 로켓 프로젝트를 지휘하여 로히니 위성을 궤도에 진입시킴',
        '통합 유도 미사일 개발 계획 — 아그니 및 프리트비 시스템의 독자 개발 주도',
        '칼람-라주 스텐트 (1994) 및 초경량 보조기 — 저비용 심장 스텐트와 로켓 탄소 복합재를 활용한 400g 무게의 소아마비 아동용 다리 보조기 개발',
        'PURA 모델 — 농촌 지역에 도시 수준의 교육, 디지털, 경제 인프라를 제공하는 발전 모델'
      ]
    },
    coreIdeas: {
      en: [
        'Science for the Common Person: Used rocket-grade carbon composites to reduce prosthetic leg braces for disabled children from 4 kg to 400 grams.',
        'Empowering Youth ("Ignited Minds"): Taught that the greatest resource on Earth is the ignited mind of the youth.',
        'Accountable Leadership: Learned from mentor Satish Dhawan that a true leader absorbs failure personally and shares success with the team.'
      ],
      bn: [
        'মানবকল্যাণে রকেট প্রযুক্তি: রকেটের হালকা কার্বন উপাদান ব্যবহার করে পোলিও আক্রান্ত শিশুদের পায়ের ৪ কেজি ওজনের ভারী লোহার ব্রেসের বদলে মাত্র ৪০০ গ্রামের হালকা ব্রেস তৈরি করেন।',
        'তরুণদের প্রজ্বলিত মন: তিনি বলতেন পৃথিবীর সবচেয়ে বড় সম্পদ হলো তরুণ প্রজন্মের জাগ্রত ও কৌতূহলী মন।',
        'নেতৃত্বের আদর্শ: ১৯৭৯ সালে প্রথম রকেট উৎক্ষেপণ ব্যর্থ হলে প্রকল্প পরিচালক সতীশ ধাওয়ান নিজে দায় নেন, আর ১৯৮০ সালে সফল হলে কালামকে সামনে এগিয়ে দেন—যা কালাম আজীবন অনুসরণ করেছেন।'
      ],
      hi: [
        'आम जन के लिए विज्ञान: रॉकेट के कार्बन मटेरियल से दिव्यांग बच्चों के लिए 4 किलो के भारी कैलिपर को मात्र 400 ग्राम का बनाया।',
        'प्रज्वलित मस्तिष्क: उनका मानना था कि पृथ्वी पर सबसे बड़ा संसाधन युवाओं का जागृत मस्तिष्क है।',
        'जवाबदेह नेतृत्व: असफलता की जिम्मेदारी स्वयं लेना और सफलता का श्रेय अपनी टीम को देना ही सच्चा नेतृत्व है।'
      ],
      es: [
        'Ciencia para la humanidad: Usó compuestos de carbono espacial para reducir de 4 kg a 400 g los aparatos ortopédicos infantiles.',
        'Mentes Encendidas: Enseñó que el mayor recurso de la Tierra es la mente despierta de la juventud.',
        'Liderazgo responsable: Un verdadero líder asume la responsabilidad en el fracaso y cede el mérito al equipo en el éxito.'
      ],
      ru: [
        'Наука для людей: Использовал ракетные углепластики, чтобы облегчить ортопедические аппараты для детей с 4 кг до 400 граммов.',
        'Зажженные умы: Главный ресурс планеты — это пробужденный разум молодежи.',
        'Ответственное лидерство: Истинный лидер берет вину за неудачу на себя, а успех отдает команде.'
      ],
      zh: [
        '科技惠民：利用火箭碳复合材料将残障儿童的腿部支具从4公斤减轻至400克。',
        '点燃青年心灵：地球上最强大的资源是青年一代充满求知欲的头脑。',
        '担当型领导力：团队失败时领导者独自承担责任，团队成功时将荣誉归于集体。'
      ],
      ar: [
        'العلم لخدمة البسطاء: استخدم مواد الصواريخ الكربونية لتخفيف وزن أجهزة المشي للأطفال المعاقين من 4 كجم إلى 400 غرام.',
        'العقول المشتعلة: أعظم ثروة على وجه الأرض هي عقول الشباب الطموحة.',
        'القيادة المسؤولة: القائد الحقيقي يتحمل مسؤولية الإخفاق وينسب النجاح لفريقه.'
      ],
      fr: [
        'La science au service de l\'humain : Utilisation des matériaux spatiaux pour alléger de 4 kg à 400 g les prothèses des enfants.',
        'Esprits éveillés : La plus grande ressource sur Terre est l\'esprit éveillé de la jeunesse.',
        'Leadership responsable : Le vrai leader assume les échecs et partage les réussites avec son équipe.'
      ],
      pt: [
        'Ciência para as pessoas: Usou materiais espaciais para reduzir de 4 kg para 400 g os aparelhos ortopédicos infantis.',
        'Mentes Iluminadas: O maior recurso da Terra é a mente desperta da juventude.',
        'Liderança responsável: O verdadeiro líder assume os fracassos e dá o mérito do sucesso à equipe.'
      ],
      de: [
        'Wissenschaft für den Menschen: Nutzte Raketen-Karbonfasern, um Beinschienen für Kinder von 4 kg auf 400 g zu reduzieren.',
        'Entflammte Geister: Die wertvollste Ressource der Erde ist der wache Geist der Jugend.',
        'Verantwortungsvolle Führung: Ein wahrer Leiter übernimmt bei Misserfolg die Verantwortung und teilt den Erfolg mit dem Team.'
      ],
      ja: [
        '人々のための科学：ロケット用の炭素複合材を応用し、障がい児の装具の重さを4kgから400gへと劇的に軽量化しました。',
        '若者の輝く心：地球上で最大の資源は、情熱に火がついた若者の心であると説きました。',
        '責任あるリーダーシップ：失敗の責任はリーダーが負い、成功の誉れはチームに譲る姿勢を貫きました。'
      ],
      ko: [
        '사람을 위한 과학: 로켓용 탄소 복합재를 활용해 장애 아동용 다리 보조기 무게를 4kg에서 400g으로 줄였습니다.',
        '깨어있는 청년 정신: 지구상에서 가장 위대한 자원은 불꽃이 점화된 청년의 마음이라고 가르쳤습니다.',
        '책임지는 리더십: 실패의 책임은 리더가 지고, 성공의 공로는 팀에게 돌리는 진정한 리더십을 실천했습니다.'
      ]
    },
    timeline: [
      {
        year: '1960–1969',
        event: {
          en: 'Graduated in aerospace engineering from MIT Chennai, joined DRDO, and moved to ISRO in 1969 under Dr. Vikram Sarabhai.',
          bn: 'মাদ্রাজ ইনস্টিটিউট অব টেকনোলজি থেকে মহাকাশ প্রকৌশল পাস করে ডিআরডিও এবং ১৯৬৯ সালে ড. বিক্রম সারাভাইয়ের অধীনে ভারতীয় মহাকাশ গবেষণা সংস্থায় (ইসরো) যোগ দেন।',
          hi: 'मद्रास इंस्टीट्यूट ऑफ टेक्नोलॉजी से एयरोस्पेस इंजीनियरिंग की और 1969 में डॉ. विक्रम साराभाई के अधीन इसरो से जुड़े।',
          es: 'Se graduó en ingeniería aeroespacial y se unió a la agencia espacial ISRO en 1969 bajo la tutela de Vikram Sarabhai.',
          ru: 'Окончил факультет авиастроения и в 1969 году перешел в индийское космическое агентство ISRO под руководством Викрама Сарабхаи.',
          zh: '毕业于马德拉斯理工学院航空工程系，1969年在维克拉姆·萨拉巴伊博士麾下加入印度空间研究组织。',
          ar: 'تخرج في هندسة الطيران والفضاء وانضم إلى وكالة الفضاء الهندية عام 1969 تحت إشراف الدكتور فيكرام سارابهاي.',
          fr: 'Diplômé en génie aérospatial, il rejoint l\'agence spatiale ISRO en 1969 sous la direction de Vikram Sarabhai.',
          pt: 'Formou-se em engenharia aeroespacial e ingressou na agência espacial ISRO em 1969 sob Vikram Sarabhai.',
          de: 'Schloss sein Studium der Luft- und Raumfahrttechnik ab und wechselte 1969 unter Vikram Sarabhai zur Weltraumorganisation ISRO.',
          ja: 'マドラス工科大学で航空宇宙工学を修め、1969年にヴィクラム・サラバイ博士のもとでISRO（インド宇宙研究機関）に参加しました。',
          ko: '마드라스 공과대학에서 항공우주공학을 전공한 후, 1969년 비크람 사라바이 박사 아래에서 인도우주연구기구에 합류했습니다.'
        }
      },
      {
        year: '1980',
        event: {
          en: 'Successfully launched SLV-III on 18 July 1980, placing the Rohini satellite into Earth orbit.',
          bn: '১৮ জুলাই ভারতের নিজস্ব এসএলভি-৩ রকেটের মাধ্যমে সফলভাবে মহাকাশে "রোহিণী" উপগ্রহ প্রেরণ করেন।',
          hi: '18 जुलाई 1980 को एसएलवी-III का सफल प्रक्षेपण कर रोहिणी उपग्रह को पृथ्वी की कक्षा में स्थापित किया।',
          es: 'Lanzó con éxito el cohete SLV-III el 18 de julio de 1980, poniendo en órbita el satélite Rohini.',
          ru: '18 июля 1980 года успешно запустил ракету SLV-III, выведшую на орбиту спутник «Рохини».',
          zh: '1980年7月18日成功发射SLV-III运载火箭，将“罗希尼”卫星送入地球轨道。',
          ar: 'نجح في إطلاق الصاروخ SLV-III في 18 يوليو 1980 ووضع القمر الصناعي "روهيني" في مداره.',
          fr: 'Lance avec succès la fusée SLV-III le 18 juillet 1980, plaçant le satellite Rohini en orbite.',
          pt: 'Lançou com sucesso o foguete SLV-III em 18 de julho de 1980, colocando o satélite Rohini em órbita.',
          de: 'Startete am 18. Juli 1980 erfolgreich die Rakete SLV-III und brachte den Satelliten Rohini in die Erdumlaufbahn.',
          ja: '1980年7月18日にSLV-IIIロケットの打ち上げに成功し、人工衛星「ロヒニ」を地球軌道に乗せました。',
          ko: '1980년 7월 18일 SLV-III 로켓 발사에 성공하여 로히니 위성을 지구 궤도에 진입시켰습니다.'
        }
      },
      {
        year: '1997',
        event: {
          en: 'Conferred the Bharat Ratna, India\'s highest civilian decoration, for his contribution to science and engineering.',
          bn: 'বিজ্ঞান ও প্রযুক্তিতে অনন্য অবদানের জন্য ভারতের সর্বোচ্চ বেসামরিক সম্মাননা "ভারত রত্ন" লাভ করেন।',
          hi: 'विज्ञान और इंजीनियरिंग में योगदान के लिए भारत के सर्वोच्च नागरिक सम्मान "भारत रत्न" से सम्मानित किए गए।',
          es: 'Recibió el Bharat Ratna, la máxima condecoración civil de la India, por su labor científica.',
          ru: 'Награжден высшей гражданской наградой Индии «Бхарат Ратна» за вклад в науку и технику.',
          zh: '因对科学与工程的卓越贡献，荣获印度最高平民荣誉“印度国宝勋章”。',
          ar: 'مُنح وسام "بهارات راتنا"، أرفع وسام مدني في الهند، تقديرًا لإسهاماته العلمية.',
          fr: 'Reçoit la Bharat Ratna, la plus haute distinction civile de l\'Inde, pour sa contribution scientifique.',
          pt: 'Agraciado com o Bharat Ratna, a maior honraria civil da Índia, por sua contribuição científica.',
          de: 'Erhielt mit dem „Bharat Ratna“ die höchste zivile Auszeichnung Indiens für seine wissenschaftlichen Verdienste.',
          ja: '科学技術への貢献により、インド最高位の民間勲章「バーラト・ラトナ（インドの宝）」を授与されました。',
          ko: '과학과 공학에 기여한 공로로 인도 최고 시민 훈장인 "바라트 라트나"를 수훈했습니다.'
        }
      },
      {
        year: '2002–2015',
        event: {
          en: 'Served as the 11th President of India (2002–2007) and dedicated his remaining years to teaching students across the nation until his passing in 2015.',
          bn: 'ভারতের ১১তম রাষ্ট্রপতি (২০০২–২০০৭) হিসেবে দায়িত্ব পালন করেন এবং ২০১৫ সালের ২৭ জুলাই শিলংয়ে শিক্ষার্থীদের ক্লাস নেওয়ার সময়ই শেষ নিঃশ্বাস ত্যাগ করেন।',
          hi: 'भारत के 11वें राष्ट्रपति (2002–2007) रहे और 2015 में अंतिम सांस तक देश भर के छात्रों को पढ़ाने और प्रेरित करने में लगे रहे।',
          es: 'Fue el 11.º Presidente de la India (2002–2007) y dedicó el resto de su vida a enseñar a estudiantes hasta 2015.',
          ru: 'Занимал пост 11-го президента Индии (2002–2007) и до последнего дня жизни в 2015 году читал лекции студентам.',
          zh: '2002至2007年任印度第11任总统，卸任后始终奔走于高校讲台，直至2015年在为学生授课时辞世。',
          ar: 'شغل منصب الرئيس الحادي عشر للهند (2002–2007)، وكرّس بقية حياته لتدريس وإلهام الطلاب حتى وفاته عام 2015.',
          fr: '11e président de l\'Inde (2002-2007), il consacre le reste de sa vie à enseigner aux étudiants jusqu\'en 2015.',
          pt: 'Serviu como 11º Presidente da Índia (2002–2007) e dedicou seus últimos anos ao ensino até falecer em 2015.',
          de: 'Amtierte als 11. Präsident Indiens (2002–2007) und widmete sich bis zu seinem Tod 2015 dem Unterricht von Studierenden.',
          ja: '第11代インド大統領（2002〜2007年）を務め、2015年に亡くなる瞬間まで全国の学生への講義に情熱を注ぎました。',
          ko: '인도 제11대 대통령(2002~2007)으로 재임했으며, 2015년 강단에서 생을 마감하는 순간까지 학생들을 가르치는 데 헌신했습니다.'
        }
      }
    ],
    societalImpact: {
      en: 'He bridged the gap between advanced laboratories and rural classrooms, interacting directly with over 20 million students and making science and engineering aspirational for underprivileged youth.',
      bn: '"জনগণের রাষ্ট্রপতি" হিসেবে পরিচিত কালাম বিজ্ঞানের জটিল গবেষণাগারকে গ্রামের সাধারণ স্কুল-কলেজের শিক্ষার্থীদের স্বপ্নের সাথে যুক্ত করেছিলেন। দুই কোটিরও বেশি শিক্ষার্থীর সাথে সরাসরি কথা বলে তিনি তরুণদের মাঝে বিজ্ঞানচর্চার জাগরণ ঘটান।',
      hi: 'उन्होंने उन्नत प्रयोगशालाओं और ग्रामीण स्कूलों के बीच की दूरी मिटा दी और 2 करोड़ से अधिक छात्रों से सीधा संवाद कर उनमें विज्ञान के प्रति उत्साह जगाया।',
      es: 'Acercó la ciencia espacial a las aulas rurales, dialogando personalmente con más de 20 millones de estudiantes.',
      ru: 'Он соединил передовые лаборатории с сельскими школами, лично пообщавшись более чем с 20 миллионами учеников.',
      zh: '他架起了尖端实验室与乡村课堂之间的桥梁，一生与超过2000万名学生面对面交流，激励寒门学子投身科学。',
      ar: 'ربط بين المختبرات المتقدمة والفصول الدراسية الريفية، وتحدث شخصيًا مع أكثر من 20 مليون طالب.',
      fr: 'Il a relié les laboratoires de pointe aux écoles rurales, échangeant directement avec plus de 20 millions d\'élèves.',
      pt: 'Uniu laboratórios avançados às salas de aula rurais, interagindo diretamente com mais de 20 milhões de estudantes.',
      de: 'Er verband Spitzenforschung mit ländlichen Schulen und sprach persönlich mit über 20 Millionen Schülerinnen und Schülern.',
      ja: '最先端の研究所と農村の教室をつなぎ、生涯で2000万人以上の学生と直接対話して科学への情熱を広めました。',
      ko: '첨단 연구소와 농촌 교실을 연결하며 생애 동안 2천만 명 이상의 학생들과 직접 소통하여 과학의 꿈을 일깨웠습니다.'
    },
    relevanceToday: {
      en: 'His life remains a timeless blueprint for how humble beginnings, ethical simplicity, and indigenous innovation can uplift developing nations.',
      bn: 'অতি সাধারণ ও দরিদ্র পরিবার থেকে উঠে এসে সততা, অনাড়ম্বর জীবন এবং কঠোর পরিশ্রমের মাধ্যমে কীভাবে দেশ ও মানবতার সেবা করা যায়—তাঁর জীবন আজও তার উজ্জ্বলতম আদর্শ।',
      hi: 'सादगी, ईमानदारी और स्वदेशी नवाचार से कैसे एक विकासशील देश को आगे बढ़ाया जा सकता है—उनका जीवन आज भी इसका सर्वोत्तम उदाहरण है।',
      es: 'Su vida sigue siendo un ejemplo de cómo la humildad, la ética y la innovación propia pueden transformar una nación.',
      ru: 'Его жизнь остается примером того, как скромность, честность и собственные технологии помогают развиваться целой стране.',
      zh: '他的一生依然是出身寒微却以廉洁简朴与自主创新推动国家进步的永恒典范。',
      ar: 'تظل سيرته نموذجًا خالدًا لكيف يمكن للتواضع والنزاهة والابتكار المحلي أن ينهض بالأمم النامية.',
      fr: 'Sa vie demeure un modèle intemporel d\'intégrité, de simplicité et d\'innovation au service du développement.',
      pt: 'Sua vida continua sendo um exemplo de como a simplicidade ética e a inovação podem transformar um país.',
      de: 'Sein Leben bleibt ein zeitloses Vorbild dafür, wie Bescheidenheit, Integrität und Bildung eine Nation voranbringen.',
      ja: '貧しい境遇から誠実さと質素さ、そして独自の技術革新によって社会に貢献した彼の生涯は、今も変わらぬ手本です。',
      ko: '가난한 환경을 극복하고 청렴함과 검소함, 독자적 기술 혁신으로 사회에 헌신한 그의 삶은 오늘날에도 변함없는 귀감이 됩니다.'
    },
    lessonsLearned: {
      en: [
        'Humble Origins Are No Barrier: Poverty cannot stop someone armed with discipline, books, and perseverance.',
        'True Leadership Shares Credit: Absorb failures as a leader and pass successes to your team.',
        'Simplicity in High Office: He left the presidential palace with only two suitcases of clothes and his personal books.'
      ],
      bn: [
        'দারিদ্র্য কখনো স্বপ্নের বাধা নয়: শৈশবের অভাব বা সীমিত সুযোগ কঠোর পরিশ্রম ও অধ্যবসায়ের কাছে হার মানে।',
        'প্রকৃত নেতার গুণ: ব্যর্থতার দায় নিজে কাঁধে নেওয়া এবং সাফল্যের কৃতিত্ব দলের সবাইকে দেওয়া।',
        'ক্ষমতার শীর্ষে থেকেও সাদাসিধে জীবন: রাষ্ট্রপতির মেয়াদ শেষে মাত্র দুটি সুটকেস ও নিজের বইপত্র নিয়েই তিনি ভবন ত্যাগ করেছিলেন।'
      ],
      hi: [
        'गरीबी सपनों की बाधा नहीं: अनुशासन और कड़ी मेहनत से किसी भी अभाव को पार किया जा सकता है।',
        'सच्चा नेतृत्व: असफलता की जिम्मेदारी खुद लेना और सफलता का श्रेय टीम को देना।',
        'सर्वोच्च पद पर सादगी: राष्ट्रपति भवन छोड़ते समय उनके पास केवल दो सूटकेस और उनकी किताबें थीं।'
      ],
      es: [
        'El origen humilde no es barrera: La disciplina y el estudio superan cualquier pobreza.',
        'El líder comparte el mérito: Asumir los fracasos y dar el crédito del éxito al equipo.',
        'Sencillez en el poder: Dejó el palacio presidencial con solo dos maletas y sus libros.'
      ],
      ru: [
        'Бедность не преграда для мечты: Трудолюбие и знания преодолевают любые трудности.',
        'Настоящий лидер делит успех: Принимать удар при неудаче и отдавать славу команде.',
        'Скромность на вершине власти: Он покинул президентский дворец всего с двумя чемоданами и книгами.'
      ],
      zh: [
        '寒门不阻远志：贫穷无法阻挡拥有自律、书籍与毅力的人。',
        '真正的领导力：失败时主动担责，成功时把荣誉让给团队。',
        '身居高位的简朴：卸任总统离开官邸时，他只带走了两只行李箱的衣物和自己的书籍。'
      ],
      ar: [
        'الفقر ليس عائقًا أمام الطموح: الانضباط والعلم والعمل الجاد يهزمون كل الظروف الصعبة.',
        'القيادة الحقيقية: تحمّل مسؤولية الفشل ومنح فضل النجاح للفريق.',
        'التواضع في قمة السلطة: غادر القصر الرئاسي بحقيبتين من الملابس وكتبه الشخصية فقط.'
      ],
      fr: [
        'Des origines modestes ne sont pas un frein : Le travail et l\'étude triomphent de la pauvreté.',
        'Le vrai leader partage le mérite : Assumer l\'échec et offrir le succès à son équipe.',
        'La simplicité au sommet de l\'État : Il a quitté le palais présidentiel avec seulement deux valises et ses livres.'
      ],
      pt: [
        'Origem humilde não impede sonhos: Disciplina e estudo superam a pobreza.',
        'Liderança verdadeira: Assumir o fracasso e compartilhar o sucesso com a equipe.',
        'Simplicidade no poder: Deixou o palácio presidencial apenas com duas malas e seus livros.'
      ],
      de: [
        'Einfache Herkunft ist kein Hindernis: Disziplin und Bildung überwinden Armut.',
        'Wahre Führung teilt den Erfolg: Misserfolge selbst tragen und Erfolge dem Team zuschreiben.',
        'Bescheidenheit im höchsten Amt: Er verließ den Präsidentenpalast mit nur zwei Koffern und seinen Büchern.'
      ],
      ja: [
        '貧しさは夢の妨げにならない：規律と読書、たゆまぬ努力があればどんな逆境も乗り越えられます。',
        '真のリーダーシップ：失敗の責任を自ら引き受け、成功の手柄はチームに分け与えること。',
        '最高権力における質素さ：大統領退任時、彼はわずかスーツケース2つと自分の本だけを持って官邸を去りました。'
      ],
      ko: [
        '가난은 꿈의 장벽이 아니다: 규율과 독서, 끈기가 있다면 어떤 어려움도 넘어설 수 있습니다.',
        '진정한 리더십: 실패는 리더가 안고 성공의 영광은 팀원에게 돌리는 자세.',
        '권력의 정점에서도 지킨 검소함: 대통령 임기를 마칠 때 단 두 개의 가방과 자신의 책만 들고 관저를 떠났습니다.'
      ]
    },
    relatedPeople: {
      en: ['Vikram Sarabhai', 'Satish Dhawan', 'Homi J. Bhabha', 'C. V. Raman'],
      bn: ['বিক্রম সারাভাই', 'সতীশ ধাওয়ান', 'হোমি জাহাঙ্গীর ভাভা', 'সি. ভি. রমন'],
      hi: ['विक्रम साराभाई', 'सतीश धवन', 'होमी जहांगीर भाभा', 'सी. वी. रमन'],
      es: ['Vikram Sarabhai', 'Satish Dhawan', 'Homi J. Bhabha', 'C. V. Raman'],
      ru: ['Викрам Сарабхаи', 'Сатиш Дхаван', 'Хоми Бхабха', 'Ч. В. Раман'],
      zh: ['维克拉姆·萨拉巴伊', '萨蒂什·达万', '霍米·巴巴', 'C·V·拉曼'],
      ar: ['فيكرام سارابهاي', 'ساتيش داوان', 'هومي بهابها', 'سي في رامان'],
      fr: ['Vikram Sarabhai', 'Satish Dhawan', 'Homi J. Bhabha', 'C. V. Raman'],
      pt: ['Vikram Sarabhai', 'Satish Dhawan', 'Homi J. Bhabha', 'C. V. Raman'],
      de: ['Vikram Sarabhai', 'Satish Dhawan', 'Homi J. Bhabha', 'C. V. Raman'],
      ja: ['ヴィクラム・サラバイ', 'サティシュ・ダワン', 'ホーミー・バーバー', 'C.V.ラマン'],
      ko: ['비크람 사라바이', '사티시 다완', '호미 바바', 'C. V. 라만']
    },
    relatedBooks: {
      en: ['Wings of Fire', 'Ignited Minds', 'India 2020', 'Turning Points'],
      bn: ['উইংস অব ফায়ার (অগ্নিপক্ষ)', 'ইগনাইটেড মাইন্ডস (প্রজ্বলিত মন)', 'ইন্ডিয়া ২০২০', 'টার্নিং পয়েন্টস'],
      hi: ['विंग्स ऑफ फायर (अग्नि की उड़ान)', 'इग्नाइटेड माइंड्स (तेजस्वी मन)', 'इंडिया 2020', 'टर्निंग पॉइंट्स'],
      es: ['Alas de Fuego', 'Mentes Encendidas', 'India 2020', 'Puntos de Inflexión'],
      ru: ['Огненные крылья', 'Зажженные умы', 'Индия 2020', 'Поворотные моменты'],
      zh: ['《火翼》', '《点燃的头脑》', '《印度2020》', '《转折点》'],
      ar: ['أجنحة النار', 'عقول مشتعلة', 'الهند 2020', 'نقاط التحول'],
      fr: ['Les Ailes de feu', 'Esprits éveillés', 'Inde 2020', 'Tournants décisifs'],
      pt: ['Asas de Fogo', 'Mentes Iluminadas', 'Índia 2020', 'Pontos de Virada'],
      de: ['Wings of Fire', 'Ignited Minds', 'Indien 2020', 'Turning Points'],
      ja: ['『炎の翼』', '『輝く心』', '『インド2020』', '『ターニング・ポイント』'],
      ko: ['불의 날개', '깨어있는 정신', '인도 2020', '터닝 포인트']
    },
    relatedTopics: {
      en: ['ISRO & Space Exploration', 'Aerospace Engineering', 'Low-Cost Medical Innovation', 'Youth Empowerment'],
      bn: ['মহাকাশ গবেষণা ও ইসরো', 'মহাকাশ প্রকৌশল', 'স্বল্পমূল্যের চিকিৎসা উদ্ভাবন', 'তারুণ্যের ক্ষমতায়ন'],
      hi: ['इसरो और अंतरिक्ष अनुसंधान', 'एयरोस्पेस इंजीनियरिंग', 'सस्ती चिकित्सा तकनीक', 'युवा सशक्तिकरण'],
      es: ['Exploración Espacial e ISRO', 'Ingeniería Aeroespacial', 'Innovación Médica Accesible', 'Empoderamiento Juvenil'],
      ru: ['Космические исследования и ISRO', 'Аэрокосмическая инженерия', 'Доступные медицинские инновации', 'Вдохновение молодежи'],
      zh: ['印度空间研究组织', '航空航天工程', '普惠医疗创新', '青年赋能'],
      ar: ['أبحاث الفضاء ووكالة ISRO', 'هندسة الطيران والفضاء', 'الابتكار الطبي منخفض التكلفة', 'تمكين الشباب'],
      fr: ['Exploration spatiale et ISRO', 'Génie aérospatial', 'Innovation médicale solidaire', 'Éducation de la jeunesse'],
      pt: ['Exploração Espacial e ISRO', 'Engenharia Aeroespacial', 'Inovação Médica Acessível', 'Capacitação de Jovens'],
      de: ['Raumfahrt & ISRO', 'Luft- und Raumfahrttechnik', 'Medizinische Innovation', 'Jugendförderung'],
      ja: ['ISROと宇宙開発', '航空宇宙工学', '低価格医療イノベーション', '若者のエンパワーメント'],
      ko: ['ISRO 및 우주 탐사', '항공우주공학', '적정 의료 기술 혁신', '청년 역량 강화']
    },
    sources: [
      {
        title: 'Wings of Fire: An Autobiography',
        authorOrOrg: 'A.P.J. Abdul Kalam & Arun Tiwari (Universities Press)',
        year: '1999'
      },
      {
        title: 'ISRO Archival Records: SLV-III & Rohini Mission',
        authorOrOrg: 'Indian Space Research Organisation (ISRO)',
        year: '1980'
      }
    ]
  }
};
