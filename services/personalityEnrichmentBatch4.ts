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
 * Full 12-language deep enrichments and verified clickable source URLs for Batch 4 (9 figures).
 */
export const BATCH_4_ENRICHMENTS: Record<string, Partial<PersonalityDeepProfile>> = {
  'pers-ashoka': {
    worldview: {
      bn: 'কলিঙ্গ যুদ্ধের ভয়াবহ ক্ষয়ক্ষতির পর তিনি সামরিক বিজয়ের বদলে "ধম্ম" বা নৈতিক আচরণ, সহিংসতা কমানো, সব ধর্মের প্রতি সম্মান এবং জনকল্যাণকে শাসনের মূল লক্ষ্য বানান।',
      en: 'After the heavy toll of the Kalinga war, he turned from conquest toward “dhamma”—restraint, religious tolerance, kindness to animals, and public welfare.',
      hi: 'कलिंग युद्ध की तबाही के बाद उन्होंने सैन्य विजय की जगह "धम्म", संयम, धार्मिक सहिष्णुता और जनकल्याण को शासन का केंद्र बनाया।',
      es: 'Tras la guerra de Kalinga, cambió la conquista por el «dhamma»: tolerancia religiosa, mesura y bienestar público.',
      ru: 'После войны в Калинге он заменил завоевания принципом «дхаммы»: терпимостью, сдержанностью и заботой о подданных.',
      zh: '羯陵伽战争后，他转向“达摩”（正法）：倡导克制、宗教宽容与公共福利。',
      ar: 'بعد حرب كالينغا، تحوّل من الفتوحات إلى مبدأ «الداما»: التسامح الديني والاعتدال ورعاية العامة.',
      fr: 'Après la guerre de Kalinga, il remplaça la conquête par le « dhamma » : tolérance religieuse, retenue et bien public.',
      pt: 'Após a guerra de Kalinga, trocou a conquista pelo «dhamma»: tolerância religiosa, moderação e bem-estar público.',
      de: 'Nach dem Kalinga-Krieg wandte er sich dem „Dhamma“ zu: Toleranz, Mäßigung und Gemeinwohl.',
      ja: 'カリンガ戦争後、武力征服から「法（ダンマ）」に基づく寛容・節度・福祉へと転換した。',
      ko: '칼링가 전쟁 뒤 정복 대신 ‘담마’—관용, 절제, 백성의 복지—를 통치의 중심으로 삼았다.'
    },
    signatureWorks: {
      bn: ['অশোকের শিলালিপি ও স্তম্ভলিপি (ধর্ম ও শাসনের ঘোষণা)'],
      en: ['Rock and Pillar Edicts of Ashoka'],
      hi: ['अशोक के शिलालेख और स्तंभलेख'],
      es: ['Edictos en roca y pilares de Aśoka'],
      ru: ['Наскальные и колонновые эдикты Ашоки'],
      zh: ['阿育王石柱与摩崖敕令'],
      ar: ['نقوش وأعمدة أشوكا الصخرية'],
      fr: ['Édits rupestres et piliers d’Ashoka'],
      pt: ['Éditos em rocha e pilares de Asoka'],
      de: ['Fels- und Säulenedikte Ashokas'],
      ja: ['アショーカ王の摩崖碑・石柱碑'],
      ko: ['아소카 왕의 마애비·석주 칙령']
    },
    societalImpact: {
      bn: 'তাঁর দূতদের মাধ্যমে বৌদ্ধধর্ম ভারত ছাড়িয়ে শ্রীলঙ্কা ও এশিয়ার নানা অঞ্চলে ছড়িয়ে পড়ে। আজও ভারতের জাতীয় প্রতীকে অশোকস্তম্ভ ও ধর্মচক্র ব্যবহৃত হয়।',
      en: 'His emissaries helped Buddhism spread beyond India into Sri Lanka and wider Asia, and his lion pillar and wheel remain India’s national emblem.',
      hi: 'उनके दूतों से बौद्ध धर्म श्रीलंका और एशिया में फैला। आज भी भारत का राष्ट्रीय चिह्न अशोक स्तंभ से लिया गया है।',
      es: 'Sus enviados difundieron el budismo por Sri Lanka y Asia; su pilar del león es hoy emblema nacional de la India.',
      ru: 'Его миссии распространили буддизм в Шри-Ланку и по Азии, а капитель колонны стала гербом Индии.',
      zh: '他派遣使者推动佛教传向斯里兰卡与亚洲各地，其狮柱至今仍是印度国徽原型。',
      ar: 'ساعدت بعثاته في نشر البوذية نحو سريلانكا وآسيا، ولا يزال عمود الأسود شعار الهند الوطني.',
      fr: 'Ses émissaires diffusèrent le bouddhisme en Asie, et son chapiteau aux lions sert d’emblème à l’Inde.',
      pt: 'Seus enviados levaram o budismo ao Sri Lanka e à Ásia; seu pilar inspira hoje o emblema da Índia.',
      de: 'Seine Gesandten verbreiteten den Buddhismus in Asien; sein Löwenkapitell bildet Indiens Staatswappen.',
      ja: '使節の派遣により仏教がアジア各地へ広まり、獅子柱頭は今もインドの国章に使われている。',
      ko: '사절단을 통해 불교가 스리랑카와 아시아 전역에 퍼졌고 사자 석주는 현재 인도의 국장이다.'
    },
    relevanceToday: {
      bn: 'ভুল করার পর তা প্রকাশ্যে স্বীকার করা এবং ভিন্ন ধর্ম ও মতের মানুষের প্রতি শ্রদ্ধাশীল শাসনের উদাহরণ হিসেবে অশোক আজও আলোচিত হন।',
      en: 'Publicly acknowledging past harm in his own edicts—and advocating mutual respect among diverse faiths—remains a rare model in leadership.',
      hi: 'अपनी गलती खुलेआम स्वीकार करना और सभी धर्मों का सम्मान करना नेतृत्व में आज भी दुर्लभ और उपयोगी उदाहरण है।',
      es: 'Reconocer públicamente el daño pasado y defender el respeto entre credos sigue siendo un ejemplo poco común.',
      ru: 'Публичное признание своих ошибок и уважение к разным верам остаются редким примером для лидеров.',
      zh: '他在敕令中公开悔过并倡导宗教互敬，在古今领导力中都尤为难得。',
      ar: 'يبقى اعترافه العلني بضرر الحرب ودعوته لاحترام مختلف الأديان نموذجًا نادرًا في القيادة.',
      fr: 'Reconnaître publiquement ses torts et défendre la tolérance religieuse reste un modèle rare.',
      pt: 'Admitir publicamente o dano passado e pregar respeito entre religiões segue um exemplo raro.',
      de: 'Eigenes Unrecht öffentlich einzugestehen und Toleranz zu fördern bleibt ein seltenes Vorbild.',
      ja: '過去の過ちを碑文で公に認め、諸宗派の尊重を説いた姿勢は現代の指導者にも示唆を与える。',
      ko: '자신의 과오를 비석에 공개적으로 인정하고 종교 간 존중을 강조한 점은 오늘날에도 드문 본보기다.'
    },
    relatedPeople: { bn: ['গৌতম বুদ্ধ', 'চাণক্য'], en: ['Gautama Buddha', 'Chanakya'], hi: ['गौतम बुद्ध', 'चाणक्य'], es: ['Buda Gautama', 'Chanakya'], ru: ['Гаутама Будда', 'Чанакья'], zh: ['乔达摩·悉达多', '考底利耶'], ar: ['غوتاما بوذا', 'تشاناكيا'], fr: ['Bouddha', 'Chanakya'], pt: ['Buda Gautama', 'Chanakya'], de: ['Buddha', 'Chanakya'], ja: ['釈迦', 'チャナキヤ'], ko: ['고타마 붓다', '차나키야'] },
    relatedBooks: { bn: ['অশোকের শিলালিপি', 'অর্থশাস্ত্র'], en: ['Edicts of Ashoka', 'Arthashastra'], hi: ['अशोक के अभिलेख', 'अर्थशास्त्र'], es: ['Edictos de Aśoka', 'Arthashastra'], ru: ['Эдикты Ашоки', 'Артхашастра'], zh: ['《阿育王敕令》', '《政事论》'], ar: ['نقوش أشوكا', 'أرثاشاسترا'], fr: ['Édits d’Ashoka', 'Arthashastra'], pt: ['Éditos de Asoka', 'Arthashastra'], de: ['Edikte Ashokas', 'Arthashastra'], ja: ['アショーカ王碑文', '『実利論』'], ko: ['아소카 왕 칙령', '『아르타샤스트라』'] },
    relatedTopics: { bn: ['মৌর্য সাম্রাজ্য', 'ধর্মীয় সহনশীলতা'], en: ['Mauryan Empire', 'Religious tolerance'], hi: ['मौर्य साम्राज्य', 'धार्मिक सहिष्णुता'], es: ['Imperio mauria', 'Tolerancia religiosa'], ru: ['Империя Маурьев', 'Веротерпимость'], zh: ['孔雀王朝', '宗教宽容'], ar: ['إمبراطورية موريا', 'التسامح الديني'], fr: ['Empire maurya', 'Tolérance religieuse'], pt: ['Império Máuria', 'Tolerância religiosa'], de: ['Maurya-Reich', 'Religiöse Toleranz'], ja: ['マウリヤ朝', '宗教的寛容'], ko: ['마우리아 제국', '종교적 관용'] },
    sources: [
      s('Ashoka — Emperor of India', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Ashoka', 'মৌর্য সাম্রাজ্য, কলিঙ্গ যুদ্ধ ও ধম্ম যাচাইকৃত।', 'Verified Mauryan reign, Kalinga war, and dhamma.'),
      s('Edicts of Ashoka', 'Wikipedia', 'https://en.wikipedia.org/wiki/Edicts_of_Ashoka', '১৩তম শিলালিপি ও ধর্মীয় সহনশীলতা যাচাইকৃত।', 'Verified Rock Edict XIII and pillar inscriptions.')
    ]
  },

  'pers-alexander': {
    worldview: {
      bn: 'অ্যারিস্টটলের কাছে শিক্ষিত আলেকজান্ডার গ্রিক সংস্কৃতি ও সামরিক নেতৃত্বের ওপর গভীর আস্থা রাখতেন, আবার বিজিত পারস্যের কিছু রীতি ও কর্মকর্তাদের প্রশাসনে রেখে বিশাল সাম্রাজ্য জুড়তে চেয়েছিলেন।',
      en: 'Educated by Aristotle, Alexander prized Greek culture while blending selected Persian customs and officials into a single vast empire.',
      hi: 'अरस्तू के शिष्य सिकंदर ग्रीक संस्कृति को महत्व देते थे, पर विशाल साम्राज्य चलाने के लिए उन्होंने फ़ारसी रीतियों और अधिकारियों को भी जोड़ा।',
      es: 'Educado por Aristóteles, valoró la cultura griega pero integró costumbres y funcionarios persas en su imperio.',
      ru: 'Ученик Аристотеля, он ценил греческую культуру, но включал персидские обычаи и знать в управление.',
      zh: '他受教于亚里士多德，推崇希腊文化，同时在帝国治理中吸纳波斯官员与习俗。',
      ar: 'تتلمذ على يد أرسطو واعتزّ بالثقافة اليونانية، لكنه دمج عادات وإداريين فرس في إمبراطوريته.',
      fr: 'Formé par Aristote, il mêla culture grecque et traditions perses pour administrer son vaste empire.',
      pt: 'Educado por Aristóteles, uniu cultura grega e costumes persas na gestão de seu império.',
      de: 'Von Aristoteles erzogen, verband er griechische Kultur mit persischen Verwaltungselementen.',
      ja: 'アリストテレスに学びつつ、広大な帝国を治めるためペルシアの制度や人材も取り入れた。',
      ko: '아리스토텔레스에게 배웠으나 거대한 제국 통치를 위해 페르시아의 관습과 관리도 포용했다.'
    },
    signatureWorks: {
      bn: ['আলেকজান্দ্রিয়া শহরসহ বহু নগর প্রতিষ্ঠা ও হেলেনিস্টিক যুগের সূচনা'],
      en: ['Founding of cities such as Alexandria and spark of the Hellenistic era'],
      hi: ['सिकंदरिया जैसे नगरों की स्थापना और हेलेनिस्टिक युग की शुरुआत'],
      es: ['Fundación de ciudades como Alejandría e inicio del período helenístico'],
      ru: ['Основание Александрии и начало эллинистической эпохи'],
      zh: ['建立亚历山大里亚等城并开启希腊化时代'],
      ar: ['تأسيس الإسكندرية وغيرها وبداية العصر الهلنستي'],
      fr: ['Fondation d’Alexandrie et début de l’époque hellénistique'],
      pt: ['Fundação de Alexandria e início da era helenística'],
      de: ['Gründung Alexandrias und Beginn des Hellenismus'],
      ja: ['アレクサンドリア建設とヘレニズム時代の幕開け'],
      ko: ['알렉산드리아 건설과 헬레니즘 시대의 개막']
    },
    societalImpact: {
      bn: 'তাঁর অভিযানের ফলে গ্রিস থেকে মিসর, পারস্য ও উত্তর-পশ্চিম ভারত পর্যন্ত ভাষা, বিজ্ঞান, শিল্প ও বাণিজ্যের বিনিময় বহুগুণ বেড়ে যায়—যা ইতিহাসে হেলেনিস্টিক যুগ নামে পরিচিত।',
      en: 'His campaigns linked Greece, Egypt, Persia, and northwestern India, fueling centuries of cultural, scientific, and trade exchange known as the Hellenistic age.',
      hi: 'उनके अभियानों से यूनान, मिस्र, फ़ारस और उत्तर-पश्चिम भारत के बीच कला, विज्ञान और व्यापार का गहरा आदान-प्रदान हुआ।',
      es: 'Sus campañas conectaron Grecia, Egipto, Persia e India, impulsando el intercambio cultural y científico helenístico.',
      ru: 'Его походы связали Грецию, Египет, Персию и Индию, породив эллинистический культурный обмен.',
      zh: '他的远征将希腊、埃及、波斯与印度西北部连成一体，促进了长期的文化与贸易交流。',
      ar: 'ربطت حملاته اليونان ومصر وفارس وشمال غرب الهند، مما أشعل تبادلًا علميًا وتجاريًا لقرون.',
      fr: 'Ses campagnes relièrent Grèce, Égypte, Perse et Inde, ouvrant l’âge hellénistique.',
      pt: 'Suas campanhas ligaram Grécia, Egito, Pérsia e Índia, impulsionando trocas culturais por séculos.',
      de: 'Seine Züge verbanden Griechenland, Ägypten, Persien und Indien im Austausch des Hellenismus.',
      ja: '遠征を通じてギリシア・エジプト・ペルシア・インド北西部が結び付き、文化交流が加速した。',
      ko: '원정으로 그리스·이집트·페르시아·인도가 연결되며 수세기에 걸친 문화·무역 교류가 열렸다.'
    },
    relevanceToday: {
      bn: 'সামরিক সাফল্য যে স্থায়ী শান্তি বা দীর্ঘস্থায়ী রাষ্ট্রের নিশ্চয়তা দেয় না—আলেকজান্ডারের মৃত্যুর পরই তাঁর সাম্রাজ্য ভেঙে পড়ার ঘটনা তা মনে করিয়ে দেয়।',
      en: 'The rapid breakup of his empire after his death is a classic reminder that conquering territory is easier than building lasting institutions.',
      hi: 'उनकी मृत्यु के तुरंत बाद साम्राज्य का बिखर जाना याद दिलाता है कि जीत से ज़्यादा कठिन स्थायी व्यवस्था बनाना है।',
      es: 'La rápida división de su imperio recuerda que conquistar es más fácil que construir instituciones duraderas.',
      ru: 'Быстрый распад его империи напоминает, что завоевать проще, чем создать прочное государство.',
      zh: '他死后帝国迅速分裂的历史提醒人们：征服疆土远比建立持久制度容易。',
      ar: 'يذكّرنا التفكك السريع لإمبراطوريته بعد موته بأن الغزو أسهل من بناء مؤسسات دائمة.',
      fr: 'La division rapide de son empire rappelle que conquérir est plus simple que bâtir des institutions durables.',
      pt: 'A rápida divisão de seu império lembra que conquistar é mais fácil que erguer instituições estáveis.',
      de: 'Der rasche Zerfall seines Reiches zeigt, dass Erobern leichter ist als dauerhaftes Aufbauen.',
      ja: '死後すぐに帝国が分裂した歴史は、征服よりも持続する仕組み作りの難しさを示している。',
      ko: '사후 제국이 빠르게 분열된 역사는 정복보다 지속 가능한 제도를 세우는 일이 어렵다는 교훈을 준다.'
    },
    relatedPeople: { bn: ['অ্যারিস্টটল', 'জুলিয়াস সিজার'], en: ['Aristotle', 'Julius Caesar'], hi: ['अरस्तू', 'जूलियस सीज़र'], es: ['Aristóteles', 'Julio César'], ru: ['Аристотель', 'Юлий Цезарь'], zh: ['亚里士多德', '尤利乌斯·凯撒'], ar: ['أرسطو', 'يوليوس قيصر'], fr: ['Aristote', 'Jules César'], pt: ['Aristóteles', 'Júlio César'], de: ['Aristoteles', 'Julius Caesar'], ja: ['アリストテレス', 'ユリウス・カエサル'], ko: ['아리스토텔레스', '율리우스 카이사르'] },
    relatedBooks: { bn: ['প্লুটার্কের জীবনী', 'অ্যারিয়ানের অ্যানাবাসিস'], en: ['Life of Alexander (Plutarch)', 'Anabasis of Alexander (Arrian)'], hi: ['अलेक्ज़ेंडर की जीवनी (प्लूटार्क)', 'एनाबासिस (एरियन)'], es: ['Vida de Alejandro', 'Anábasis de Alejandro'], ru: ['Жизнеописание Александра', 'Анабасис Александра'], zh: ['《亚历山大传》', '《亚历山大远征记》'], ar: ['سيرة الإسكندر', 'حملات الإسكندر'], fr: ['Vie d’Alexandre', 'Anabase d’Alexandre'], pt: ['Vida de Alexandre', 'Anábase de Alexandre'], de: ['Alexander-Vita', 'Anabasis'], ja: ['『アレクサンドロス伝』', '『アレクサンドロス東征記』'], ko: ['『알렉산드로스 전기』', '『아나바시스』'] },
    relatedTopics: { bn: ['হেলেনিস্টিক যুগ', 'প্রাচীন সামরিক ইতিহাস'], en: ['Hellenistic era', 'Ancient military history'], hi: ['हेलेनिस्टिक युग', 'प्राचीन सैन्य इतिहास'], es: ['Época helenística', 'Historia militar antigua'], ru: ['Эллинизм', 'Античная история'], zh: ['希腊化时代', '古代军事史'], ar: ['العصر الهلنستي', 'التاريخ العسكري القديم'], fr: ['Époque hellénistique', 'Histoire militaire antique'], pt: ['Era helenística', 'História militar antiga'], de: ['Hellenismus', 'Antike Militärgeschichte'], ja: ['ヘレニズム時代', '古代軍事史'], ko: ['헬레니즘 시대', '고대 전쟁사'] },
    sources: [
      s('Alexander the Great', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Alexander-the-Great', 'ম্যাসিডোনিয়া, পারস্য বিজয় ও মৃত্যু (৩২৩ খ্রি.পূ.) যাচাইকৃত।', 'Verified conquests and 323 BCE death.'),
      s('Alexander the Great — Overview & Primary Sources', 'World History Encyclopedia', 'https://www.worldhistory.org/Alexander_the_Great/', 'অ্যারিয়ান ও প্লুটার্কের বিবরণসহ যাচাইকৃত।', 'Verified Arrian and Plutarch historical overview.')
    ]
  },

  'pers-julius-caesar': {
    worldview: {
      bn: 'সিজার ছিলেন দক্ষ সেনাপতি ও রাজনীতিবিদ যিনি প্রজাতন্ত্রের জটিল ক্ষমতার দ্বন্দ্বের বদলে কেন্দ্রীভূত নেতৃত্ব ও সরাসরি জনসমর্থনকে কার্যকর মনে করতেন।',
      en: 'A skilled general and politician, Caesar favored decisive central leadership and popular support over the deadlocked Roman Senate.',
      hi: 'कुशल सेनापति और राजनेता सीज़र ने रोमन सीनेट के गतिरोध की जगह केंद्रीकृत नेतृत्व और जनसमर्थन को चुना।',
      es: 'General y político hábil, prefirió un liderazgo central firme y apoyo popular frente al bloqueo del Senado romano.',
      ru: 'Умелый полководец и политик, Цезарь предпочел сильную центральную власть спорам в римском сенате.',
      zh: '作为军事家与政治家，他倾向以果断的集权领导和民众支持打破元老院僵局。',
      ar: 'فضّل القائد والسياسي يوليوس قيصر القيادة المركزية الحاسمة والدعم الشعبي على تعثر مجلس الشيوخ.',
      fr: 'Général et homme politique habile, il préféra un pouvoir central fort aux blocages du Sénat romain.',
      pt: 'General e político hábil, favoreceu liderança central forte e apoio popular diante do impasse do Senado.',
      de: 'Der Feldherr und Politiker setzte auf straffe Zentralführung und Volksrückhalt statt Senatsblockaden.',
      ja: '有能な将軍・政治家として、停滞する元老院より中央集権的指導力と民衆の支持を重視した。',
      ko: '유능한 장군이자 정치가로서 교착에 빠진 원로원 대신 중앙집권적 지도력과 민중 지지를 택했다.'
    },
    signatureWorks: {
      bn: ['গ্যালিক যুদ্ধের কাহিনি', 'জুলিয়ান ক্যালেন্ডার সংস্কার'],
      en: ['Commentaries on the Gallic War', 'Julian calendar reform'],
      hi: ['गॉल युद्ध का विवरण', 'जूलियन कैलेंडर सुधार'],
      es: ['Comentarios sobre la guerra de las Galias', 'Reforma del calendario juliano'],
      ru: ['Записки о Галльской войне', 'Юлианский календарь'],
      zh: ['《高卢战记》', '儒略历改革'],
      ar: ['تعليقات على الحرب الغالية', 'إصلاح التقويم اليولياني'],
      fr: ['Commentaires sur la guerre des Gaules', 'Réforme du calendrier julien'],
      pt: ['Comentários sobre a Guerra Gálica', 'Reforma do calendário juliano'],
      de: ['Der Gallische Krieg', 'Julianische Kalenderreform'],
      ja: ['『ガリア戦記』', 'ユリウス暦の導入'],
      ko: ['『갈리아 전기』', '율리우스력 개혁']
    },
    societalImpact: {
      bn: 'তাঁর শাসন ও হত্যাকাণ্ড রোমান প্রজাতন্ত্রের পতনের পথ তৈরি করে এবং রোমান সাম্রাজ্যের জন্ম দেয়। তাঁর প্রবর্তিত ৩৬৫ দিনের জুলিয়ান ক্যালেন্ডার আধুনিক ক্যালেন্ডারের পূর্বসূরি।',
      en: 'His rise and assassination pushed Rome from a republic into an empire, and his Julian calendar laid the foundation for the calendar still used globally.',
      hi: 'उनके उदय और हत्या ने रोमन गणराज्य को साम्राज्य में बदला, और जूलियन कैलेंडर आधुनिक कैलेंडर की नींव बना।',
      es: 'Su ascenso y asesinato abrieron paso al Imperio romano; su calendario juliano es base del actual.',
      ru: 'Его власть и гибель привели Рим от республики к империи, а юлианский календарь стал основой современного.',
      zh: '他的崛起与遇刺加速了罗马从共和走向帝制，儒略历则奠定了现代公历的基础。',
      ar: 'مهد صعوده واغتياله للتحول من الجمهورية إلى الإمبراطورية، وأسس تقويمه اليولياني للتقويم الحديث.',
      fr: 'Son ascension et son assassinat ouvrirent l’Empire romain ; le calendrier julien préfigura le nôtre.',
      pt: 'Sua ascensão e morte abriram caminho ao Império Romano; o calendário juliano inspirou o moderno.',
      de: 'Aufstieg und Ermordung führten von der Republik zum Kaiserreich; sein Kalender prägte den modernen.',
      ja: '彼の台頭と暗殺はローマ帝政への転換点となり、ユリウス暦は現代の暦の原型となった。',
      ko: '그의 집권과 암살은 공화정에서 제정으로의 전환점이 되었고 율리우스력은 현대 달력의 토대가 됐다.'
    },
    relevanceToday: {
      bn: 'জরুরি সংস্কারের নামে একক হাতে অতিরিক্ত ক্ষমতা জমা হলে গণতান্ত্রিক প্রতিষ্ঠান কীভাবে ঝুঁকিতে পড়ে—ইতিহাসে সিজার তার বড় উদাহরণ।',
      en: 'Caesar remains a classic warning of how popular, decisive leaders can unintentionally dismantle checks and balances in a republic.',
      hi: 'लोकप्रिय नेतृत्व के नाम पर सारी शक्ति एक हाथ में आने से संस्थाएं कैसे कमजोर होती हैं, सीज़र इसका बड़ा उदाहरण हैं।',
      es: 'Es un ejemplo clásico de cómo concentrar demasiado poder en un líder debilita los contrapesos republicanos.',
      ru: 'Его судьба показывает, как концентрация власти в одних руках подрывает республиканские институты.',
      zh: '他成为警示后世的经典案例：权力过度集中可能削弱共和制度的制衡。',
      ar: 'يبقى قيصر مثالًا كلاسيكيًا على كيفية إضعاف المؤسسات عندما تتركز السلطة في يد واحدة.',
      fr: 'Son destin illustre comment la concentration du pouvoir fragilise l’équilibre d’une république.',
      pt: 'Seu caso lembra como concentrar poder demais enfraquece os freios e contrapesos de uma república.',
      de: 'Er zeigt klassisch, wie übergroße Machtfülle republikanische Kontrollen untergräbt.',
      ja: '権力の一極集中がいかに共和制の抑制と均衡を損なうかを示す歴史的教訓である。',
      ko: '권력이 한 사람에게 집중될 때 공화정의 견제 장치가 어떻게 약화되는지 보여주는 대표 사례다.'
    },
    relatedPeople: { bn: ['আলেকজান্ডার', 'অগাস্টাস'], en: ['Alexander the Great', 'Augustus'], hi: ['सिकंदर', 'ऑगस्टस'], es: ['Alejandro Magno', 'Augusto'], ru: ['Александр Македонский', 'Октавиан Август'], zh: ['亚历山大大帝', '奥古斯都'], ar: ['الإسكندر الأكبر', 'أغسطس'], fr: ['Alexandre le Grand', 'Auguste'], pt: ['Alexandre, o Grande', 'Augusto'], de: ['Alexander der Große', 'Augustus'], ja: ['アレクサンドロス大王', 'アウグストゥス'], ko: ['알렉산드로스 대왕', '아우구스투스'] },
    relatedBooks: { bn: ['গল যুদ্ধের বিবরণ'], en: ['Commentaries on the Gallic War'], hi: ['गॉल युद्ध का विवरण'], es: ['Guerra de las Galias'], ru: ['Записки о Галльской войне'], zh: ['《高卢战记》'], ar: ['الحرب الغالية'], fr: ['La Guerre des Gaules'], pt: ['A Guerra Gálica'], de: ['Der Gallische Krieg'], ja: ['『ガリア戦記』'], ko: ['『갈리아 전기』'] },
    relatedTopics: { bn: ['রোমান প্রজাতন্ত্র', 'জুলিয়ান ক্যালেন্ডার'], en: ['Roman Republic', 'Julian calendar'], hi: ['रोमन गणराज्य', 'जूलियन कैलेंडर'], es: ['República romana', 'Calendario juliano'], ru: ['Римская республика', 'Юлианский календарь'], zh: ['罗马共和国', '儒略历'], ar: ['الجمهورية الرومانية', 'التقويم اليولياني'], fr: ['République romaine', 'Calendrier julien'], pt: ['República Romana', 'Calendário juliano'], de: ['Römische Republik', 'Julianischer Kalender'], ja: ['ローマ共和政', 'ユリウス暦'], ko: ['로마 공화정', '율리우스력'] },
    sources: [
      s('Julius Caesar — Roman Ruler', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Julius-Caesar-Roman-ruler', 'গল যুদ্ধ, একনায়কত্ব ও ৪৪ খ্রি.পূ. হত্যাকাণ্ড যাচাইকৃত।', 'Verified Gallic Wars, dictatorship, and assassination.'),
      s('Julian calendar', 'Encyclopædia Britannica', 'https://www.britannica.com/science/Julian-calendar', '৪৬–৪৫ খ্রি.পূ. ক্যালেন্ডার সংস্কার যাচাইকৃত।', 'Verified 46–45 BCE calendar reform.')
    ]
  },

  'pers-genghis-khan': {
    worldview: {
      bn: 'নিজের গোত্রের প্রতি কঠোর আনুগত্য, বংশের বদলে দক্ষতাকে পদোন্নতির ভিত্তি করা এবং বাণিজ্য ও ধর্মের স্বাধীনতা—এই বাস্তব নীতির ওপরই তিনি বিশাল মঙ্গোল সাম্রাজ্য গড়েন।',
      en: 'He combined ruthless warfare with pragmatic statecraft: promoting commanders by merit rather than clan, protecting trade routes, and allowing diverse religions.',
      hi: 'उन्होंने कठोर युद्धनीति के साथ व्यावहारिक शासन जोड़ा—योग्यता के आधार पर पदोन्नति, व्यापार मार्गों की सुरक्षा और धार्मिक स्वतंत्रता।',
      es: 'Combinó guerra implacable con pragmatismo: ascensos por mérito, rutas comerciales seguras y libertad religiosa.',
      ru: 'Он сочетал жесткие походы с прагматизмом: продвижение по заслугам, защита торговли и веротерпимость.',
      zh: '他将严酷征战与务实治理结合：按战功用人、保障商道并实行宗教宽容。',
      ar: 'جمع بين القسوة العسكرية والبراغماتية الإدارية: الترقية بالكفاءة وحماية التجارة والتسامح الديني.',
      fr: 'Il allia guerre impitoyable et pragmatisme : mérite plutôt que clan, commerce sûr et liberté religieuse.',
      pt: 'Uniu guerra implacável a pragmatismo: mérito acima do clã, comércio protegido e tolerância religiosa.',
      de: 'Er verband harte Kriegsführung mit Pragmatismus: Aufstieg nach Leistung, sichere Handelswege und Glaubensfreiheit.',
      ja: '苛烈な軍事力とともに、実力主義の人事・交易路の保護・宗教的寛容という現実的統治を用いた。',
      ko: '가혹한 정복과 함께 능력 위주의 등용, 교역로 보호, 종교 관용이라는 실용적 통치를 병행했다.'
    },
    signatureWorks: {
      bn: ['মঙ্গোল সাম্রাজ্য প্রতিষ্ঠা', 'ইয়াসার মতো আইনকানুন ও ডাক-যোগাযোগ ব্যবস্থা (ইয়াম)'],
      en: ['Founding of the Mongol Empire', 'Relay postal system (Yam) and legal codes (Yassa)'],
      hi: ['मंगोल साम्राज्य की स्थापना', 'यासा कानून और याम डाक व्यवस्था'],
      es: ['Imperio mongol', 'Sistema postal Yam y código Yassa'],
      ru: ['Монгольская империя', 'Почтовая система ям и свод Яса'],
      zh: ['建立蒙古帝国', '驿站制度与《札撒》法典'],
      ar: ['تأسيس الإمبراطورية المغولية', 'نظام البريد (يام) ومدونة ياسا'],
      fr: ['Empire mongol', 'Relais postal Yam et code Yassa'],
      pt: ['Império Mongol', 'Sistema postal Yam e código Yassa'],
      de: ['Mongolisches Reich', 'Postsystem Yam und Rechtskodex Yassa'],
      ja: ['モンゴル帝国建国', '駅伝制（ジャムチ）と法典ヤサ'],
      ko: ['몽골 제국 건국', '역참제(얌)와 법전 야사']
    },
    societalImpact: {
      bn: 'তাঁর অভিযানে ইউরেশিয়াজুড়ে লাখো মানুষের মৃত্যু ও ব্যাপক ধ্বংস ঘটে। আবার একই সাথে চীন থেকে ইউরোপ পর্যন্ত সিল্ক রোডে নিরাপদ বাণিজ্য, ডাকব্যবস্থা ও প্রযুক্তির বিনিময় বাড়ে।',
      en: 'His conquests brought devastating loss of life across Eurasia, yet the unified empire later reopened safer Silk Road trade, diplomacy, and technology exchange.',
      hi: 'उनके अभियानों से भारी जनहानि और विनाश हुआ, पर साथ ही चीन से यूरोप तक सुरक्षित व्यापार और तकनीकी आदान-प्रदान बढ़ा।',
      es: 'Sus conquistas causaron muertes masivas, aunque el imperio unido impulsó después el comercio y el intercambio por la Ruta de la Seda.',
      ru: 'Его походы принесли огромные жертвы, но позже единое пространство оживило Шелковый путь и обмен технологиями.',
      zh: '其征战造成巨大生命损失与破坏，但统一后的帝国也促进了丝绸之路贸易与技术传播。',
      ar: 'أدت فتوحاته إلى دمار هائل وخسائر بشرية جسيمة، لكنها فتحت لاحقًا تجارة طريق الحرير وتبادل المعرفة.',
      fr: 'Ses conquêtes causèrent des pertes humaines immenses, tout en facilitant ensuite les échanges sur la Route de la soie.',
      pt: 'Suas conquistas trouxeram enorme destruição, mas depois reabriram o comércio e trocas na Rota da Seda.',
      de: 'Seine Eroberungen kosteten zahllose Leben, öffneten danach aber sicherere Handelswege entlang der Seidenstraße.',
      ja: '甚大な犠牲と破壊をもたらす一方、その後の帝国秩序がシルクロードの交易と技術交流を促した。',
      ko: '막대한 인명 피해와 파괴를 낳았지만 통합된 제국은 이후 실크로드 교역과 기술 전파를 활성화했다.'
    },
    relevanceToday: {
      bn: 'ইতিহাসে কোনো শাসকের "উন্নয়ন বা সংযোগের অবদান" এবং "মানবিক ধ্বংসযজ্ঞ"—দুটোই একসাথে সৎভাবে বিচার করার বড় উদাহরণ চেঙ্গিস খান।',
      en: 'He is a stark reminder to weigh both the human cost of conquest and the long-term institutional effects side by side.',
      hi: 'इतिहास में किसी शासक के विनाश और उसके दीर्घकालिक प्रभाव दोनों को निष्पक्ष रूप से देखने की जरूरत वे याद दिलाते हैं।',
      es: 'Recuerda la importancia de evaluar juntos el costo humano de la guerra y sus efectos históricos a largo plazo.',
      ru: 'Он напоминает о необходимости честно оценивать и человеческую цену завоеваний, и их последствия.',
      zh: '他提醒后人评价历史人物时，必须同时正视战争代价与制度影响。',
      ar: 'يذكّرنا بأهمية الموازنة الصادقة بين الكلفة البشرية للغزو وآثاره التاريخية البعيدة.',
      fr: 'Il rappelle la nécessité d’évaluer honnêtement à la fois le coût humain et les effets durables.',
      pt: 'Lembra a importância de pesar juntos o custo humano da guerra e seus efeitos duradouros.',
      de: 'Er mahnt, menschliche Kosten von Eroberung und langfristige Folgen gemeinsam zu betrachten.',
      ja: '征服の人的代償と長期的な歴史的影響を両方冷静に見つめる重要性を示している。',
      ko: '정복의 참혹한 대가와 장기적 역사 영향을 함께 냉정히 평가해야 함을 일깨운다.'
    },
    relatedPeople: { bn: ['কুবলাই খান', 'আলেকজান্ডার'], en: ['Kublai Khan', 'Alexander the Great'], hi: ['कुबलई खान', 'सिकंदर'], es: ['Kublai Kan', 'Alejandro Magno'], ru: ['Хубилай', 'Александр Македонский'], zh: ['忽必烈', '亚历山大大帝'], ar: ['قوبلاي خان', 'الإسكندر الأكبر'], fr: ['Kubilai Khan', 'Alexandre le Grand'], pt: ['Kublai Khan', 'Alexandre, o Grande'], de: ['Kublai Khan', 'Alexander der Große'], ja: ['フビライ・ハン', 'アレクサンドロス大王'], ko: ['쿠빌라이 칸', '알렉산드로스 대왕'] },
    relatedBooks: { bn: ['মঙ্গোলদের গোপন ইতিহাস'], en: ['The Secret History of the Mongols'], hi: ['मंगोलों का गुप्त इतिहास'], es: ['Historia secreta de los mongoles'], ru: ['Сокровенное сказание монголов'], zh: ['《蒙古秘史》'], ar: ['التاريخ السري للمغول'], fr: ['Histoire secrète des Mongols'], pt: ['História Secreta dos Mongóis'], de: ['Geheime Geschichte der Mongolen'], ja: ['『元朝秘史』'], ko: ['『몽골비사』'] },
    relatedTopics: { bn: ['মঙ্গোল সাম্রাজ্য', 'সিল্ক রোড'], en: ['Mongol Empire', 'Silk Road'], hi: ['मंगोल साम्राज्य', 'सिल्क रोड'], es: ['Imperio mongol', 'Ruta de la Seda'], ru: ['Монгольская империя', 'Шелковый путь'], zh: ['蒙古帝国', '丝绸之路'], ar: ['الإمبراطورية المغولية', 'طريق الحرير'], fr: ['Empire mongol', 'Route de la soie'], pt: ['Império Mongol', 'Rota da Seda'], de: ['Mongolisches Reich', 'Seidenstraße'], ja: ['モンゴル帝国', 'シルクロード'], ko: ['몽골 제국', '실크로드'] },
    sources: [
      s('Genghis Khan', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Genghis-Khan', 'মঙ্গোল ঐক্য, অভিযান ও মৃত্যু (১২২৭) যাচাইকৃত।', 'Verified Mongol unification and conquests.'),
      s('Mongol Empire — Overview & Trade', 'World History Encyclopedia', 'https://www.worldhistory.org/Mongol_Empire/', 'সিল্ক রোড বাণিজ্য ও মানবিক ক্ষয়ক্ষতির বিবরণ যাচাইকৃত।', 'Verified Silk Road impact and conquest toll.')
    ]
  },

  'pers-lincoln': {
    worldview: {
      bn: 'আইন ও সংবিধানের প্রতি গভীর শ্রদ্ধা, যুক্তরাষ্ট্রকে অখণ্ড রাখা এবং ধীরে ধীরে দাসপ্রথা বিলোপ করা—লিংকনের রাজনৈতিক সিদ্ধান্তে এই তিনটি লক্ষ্য একসাথে কাজ করেছে।',
      en: 'Guided by constitutional law and moral opposition to slavery, Lincoln focused on preserving the Union and ending slavery through lasting legal change.',
      hi: 'संविधान के सम्मान, देश की एकता बनाए रखने और दासप्रथा समाप्त करने के संकल्प ने उनके निर्णयों को दिशा दी।',
      es: 'Guiado por la ley constitucional y el rechazo moral a la esclavitud, buscó preservar la Unión y lograr reformas legales duraderas.',
      ru: 'Опираясь на конституцию и неприятие рабства, он стремился сохранить союз и отменить рабство законом.',
      zh: '他坚持宪法秩序、反对奴隶制，致力于维护国家统一并推动持久的法律废奴。',
      ar: 'استرشد بالقانون الدستوري ورفضه الأخلاقي للعبودية للحفاظ على الاتحاد وإنهائها عبر قانون دائم.',
      fr: 'Guidé par la loi et le rejet de l’esclavage, il voulut sauver l’Union et abolir durablement la servitude.',
      pt: 'Guiado pela lei constitucional e pela oposição à escravidão, buscou preservar a União e extingui-la legalmente.',
      de: 'Verfassungsrecht und Ablehnung der Sklaverei leiteten sein Ziel, die Union zu retten und Freiheit rechtlich zu sichern.',
      ja: '憲法秩序と奴隷制反対の信念のもと、連邦の維持と法的な解放の実現を追求した。',
      ko: '헌법 질서와 노예제 반대 신념 속에서 연방 수호와 항구적인 법적 해방을 추진했다.'
    },
    signatureWorks: {
      bn: ['মুক্তি ঘোষণা (১৮৬৩)', 'গেটিসবার্গ ভাষণ (১৮৬৩)', '১৩তম সংশোধনীর উদ্যোগ'],
      en: ['Emancipation Proclamation (1863)', 'Gettysburg Address (1863)', 'Support for the 13th Amendment'],
      hi: ['मुक्ति उद्घोषणा (1863)', 'गेटिसबर्ग भाषण (1863)', '13वें संशोधन का समर्थन'],
      es: ['Proclamación de Emancipación (1863)', 'Discurso de Gettysburg (1863)'],
      ru: ['Прокламация об освобождении (1863)', 'Геттисбергская речь (1863)'],
      zh: ['《解放奴隶宣言》（1863）', '《葛底斯堡演说》（1863）'],
      ar: ['إعلان التحرير (1863)', 'خطاب غيتيسبرغ (1863)'],
      fr: ['Proclamation d’émancipation (1863)', 'Discours de Gettysburg (1863)'],
      pt: ['Proclamação de Emancipação (1863)', 'Discurso de Gettysburg (1863)'],
      de: ['Emanzipationsproklamation (1863)', 'Gettysburg-Ansprache (1863)'],
      ja: ['奴隷解放宣言（1863年）', 'ゲティスバーグ演説（1863年）'],
      ko: ['노예 해방 선언(1863)', '게티즈버그 연설(1863)']
    },
    societalImpact: {
      bn: 'মার্কিন গৃহযুদ্ধে যুক্তরাষ্ট্র ভাঙনের হাত থেকে রক্ষা পায় এবং ১৩তম সংশোধনীর মাধ্যমে আইনত দাসপ্রথার অবসান ঘটে—যা বিশ্বজুড়ে গণতন্ত্র ও মানবাধিকারের ইতিহাসে বড় মাইলফলক।',
      en: 'Winning the Civil War preserved the United States and enabled the 13th Amendment, permanently outlawing slavery and reshaping modern democracy.',
      hi: 'गृहयुद्ध के बाद देश एक बना रहा और 13वें संशोधन से दासप्रथा कानूनी रूप से खत्म हुई।',
      es: 'La preservación de la Unión y la 13.ª Enmienda pusieron fin legal a la esclavitud y marcaron la democracia moderna.',
      ru: 'Сохранение союза и 13-я поправка юридически покончили с рабством в США.',
      zh: '维护联邦统一与通过第十三条修正案永久废除奴隶制，深刻影响了现代民主史。',
      ar: 'حافظ انتصار الاتحاد على وحدة البلاد ومهّد للتعديل الثالث عشر الذي أنهى العبودية قانونيًا.',
      fr: 'La victoire sauva l’Union et ouvrit la voie au 13e amendement abolissant l’esclavage.',
      pt: 'A vitória preservou a União e viabilizou a 13ª Emenda, encerrando legalmente a escravidão.',
      de: 'Der Erhalt der Union und der 13. Verfassungszusatz beendeten die Sklaverei rechtlich.',
      ja: '連邦の維持と憲法修正第13条により奴隷制が法的に廃止された。',
      ko: '연방 유지와 수정헌법 제13조 통과로 노예제가 법적으로 영구 폐지됐다.'
    },
    relevanceToday: {
      bn: 'তীব্র রাজনৈতিক বিভেদের মধ্যেও প্রতিপক্ষের প্রতি ঘৃণা না ছড়িয়ে ধৈর্য, যুক্তি ও সংবিধান মেনে দেশ চালানোর তাঁর উদাহরণ আজও আলোচিত হয়।',
      en: 'During deep political polarization, Lincoln’s restraint, plain speech, and refusal to demonize opponents remain widely studied.',
      hi: 'गहरे राजनीतिक मतभेदों में भी संयम, सरल भाषा और प्रतिद्वंद्वी के प्रति संतुलित व्यवहार उनकी बड़ी सीख है।',
      es: 'En tiempos de polarización, su mesura, lenguaje claro y respeto institucional siguen siendo un referente.',
      ru: 'В эпоху острых расколов его сдержанность, ясная речь и отказ от ненависти остаются примером.',
      zh: '在政治极化时期，他克制、平实且注重制度共识的领导风格仍被广泛引用。',
      ar: 'في أوقات الاستقطاب الحاد، يبقى اعتداله وخطابه الواضح واحترامه للمؤسسات نموذجًا يُحتذى به.',
      fr: 'Face à la polarisation, sa retenue, sa clarté et son refus de la haine restent exemplaires.',
      pt: 'Em épocas polarizadas, sua moderação, fala clara e respeito às instituições seguem como exemplo.',
      de: 'In Zeiten tiefer Spaltung bleiben seine Besonnenheit und klare Sprache ein starkes Vorbild.',
      ja: '分断が深まる時代にも、冷静な言葉と相手を敵視しすぎない態度は大きな学びを与える。',
      ko: '극심한 분열 속에서도 절제와 쉬운 언어, 상대를 증오하지 않는 태도는 오늘날에도 큰 울림을 준다.'
    },
    relatedPeople: { bn: ['ফ্রেডেরিক ডগলাস', 'নেলসন ম্যান্ডেলা'], en: ['Frederick Douglass', 'Nelson Mandela'], hi: ['फ्रेडरिक डगलस', 'नेल्सन मंडेला'], es: ['Frederick Douglass', 'Nelson Mandela'], ru: ['Фредерик Дуглас', 'Нельсон Мандела'], zh: ['弗雷德里克·道格拉斯', '纳尔逊·曼德拉'], ar: ['فريدريك دوغلاس', 'نيلسون مانديلا'], fr: ['Frederick Douglass', 'Nelson Mandela'], pt: ['Frederick Douglass', 'Nelson Mandela'], de: ['Frederick Douglass', 'Nelson Mandela'], ja: ['フレデリック・ダグラス', 'ネルソン・マンデラ'], ko: ['프레더릭 더글러스', '넬슨 만델라'] },
    relatedBooks: { bn: ['মুক্তি ঘোষণা', 'গেটিসবার্গ ভাষণ'], en: ['Emancipation Proclamation', 'Gettysburg Address'], hi: ['मुक्ति उद्घोषणा', 'गेटिसबर्ग भाषण'], es: ['Proclamación de Emancipación'], ru: ['Прокламация об освобождении'], zh: ['《解放奴隶宣言》'], ar: ['إعلان التحرير'], fr: ['Proclamation d’émancipation'], pt: ['Proclamação de Emancipação'], de: ['Emanzipationsproklamation'], ja: ['奴隷解放宣言'], ko: ['노예 해방 선언'] },
    relatedTopics: { bn: ['মার্কিন গৃহযুদ্ধ', 'দাসপ্রথা বিলোপ'], en: ['American Civil War', 'Abolition of slavery'], hi: ['अमेरिकी गृहयुद्ध', 'दासप्रथा उन्मूलन'], es: ['Guerra civil estadounidense', 'Abolición'], ru: ['Гражданская война в США', 'Отмена рабства'], zh: ['美国内战', '废奴运动'], ar: ['الحرب الأهلية الأمريكية', 'إلغاء العبودية'], fr: ['Guerre de Sécession', 'Abolition'], pt: ['Guerra Civil Americana', 'Abolição'], de: ['Amerikanischer Bürgerkrieg', 'Abschaffung der Sklaverei'], ja: ['南北戦争', '奴隷制廃止'], ko: ['미국 남북전쟁', '노예제 폐지'] },
    sources: [
      s('Emancipation Proclamation (1863)', 'U.S. National Archives', 'https://www.archives.gov/exhibits/featured-documents/emancipation-proclamation', '১৮৬৩ সালের মুক্তি ঘোষণা যাচাইকৃত।', 'Verified 1863 Emancipation Proclamation.'),
      s('Abraham Lincoln — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Abraham-Lincoln', 'রাষ্ট্রপতিত্ব, গৃহযুদ্ধ ও ১৮৬৫ হত্যাকাণ্ড যাচাইকৃত।', 'Verified presidency, Civil War, and 1865 assassination.')
    ]
  },

  'pers-gandhi': {
    worldview: {
      bn: 'সত্য (সত্যাগ্রহ) ও অহিংসা ছিল গান্ধীর মূল পথ। তিনি বিশ্বাস করতেন, অন্যায়ের বিরুদ্ধে দৃঢ়ভাবে দাঁড়াতে গিয়ে ঘৃণা বা হিংসার আশ্রয় নেওয়া উচিত নয়।',
      en: 'Anchored in satyagraha (truth-force) and nonviolence, Gandhi held that resisting injustice firmly does not require hatred or physical violence.',
      hi: 'सत्याग्रह और अहिंसा उनके जीवन के मूल आधार थे—अन्याय का डटकर विरोध बिना हिंसा और नफ़रत के करना।',
      es: 'Basado en la satyagraha y la no violencia, sostuvo que resistir la injusticia no exige odio ni agresión física.',
      ru: 'Опираясь на сатьяграху и ненасилие, он верил, что бороться с несправедливостью можно без ненависти.',
      zh: '以“真理坚持”（非暴力不合作）为核心，他主张坚定反抗不公而不诉诸暴力。',
      ar: 'ارتكز على الساتياغراها واللاعنف، مؤمنًا بأن مقاومة الظلم لا تحتاج إلى كراهية أو عنف.',
      fr: 'Fondé sur la satyagraha et la non-violence, il défendait une résistance ferme sans haine ni violence.',
      pt: 'Baseado na satyagraha e não violência, defendia resistir à injustiça sem ódio ou agressão.',
      de: 'Mit Satyagraha und Gewaltlosigkeit trat er fest gegen Unrecht auf—ohne Hass oder Gewalt.',
      ja: '真理の把握（サティヤーグラハ）と非暴力を軸に、憎しみに頼らない抵抗を説いた。',
      ko: '사티아그라하(진리 파악)와 비폭력을 통해 증오와 폭력 없이 불의에 맞서는 길을 주장했다.'
    },
    signatureWorks: {
      bn: ['সত্যের সহিত আমার পরীক্ষা (আত্মজীবনী)', 'হিন্দ স্বরাজ (১৯০৯)'],
      en: ['The Story of My Experiments with Truth', 'Hind Swaraj (1909)'],
      hi: ['सत्य के प्रयोग (आत्मकथा)', 'हिंद स्वराज (1909)'],
      es: ['La historia de mis experimentos con la verdad', 'Hind Swaraj (1909)'],
      ru: ['Моя жизнь (Опыты с истиной)', 'Хинд Сварадж (1909)'],
      zh: ['《我体验真理的故事》', '《印度自治》（1909）'],
      ar: ['قصة تجاربي مع الحقيقة', 'هند سواراج (1909)'],
      fr: ['Mes expériences avec la vérité', 'Hind Swaraj (1909)'],
      pt: ['A História das Minhas Experiências com a Verdade', 'Hind Swaraj (1909)'],
      de: ['Die Geschichte meiner Experimente mit der Wahrheit', 'Hind Swaraj (1909)'],
      ja: ['『真理の実験』（自伝）', '『ヒンド・スワラージ』（1909）'],
      ko: ['『진리 실험 이야기』(자서전)', '『힌드 스와라지』(1909)']
    },
    societalImpact: {
      bn: 'তাঁর নেতৃত্বে ভারতের স্বাধীনতা আন্দোলন সাধারণ মানুষের অংশগ্রহণে গণআন্দোলনে রূপ নেয়। পরবর্তীকালে মার্টিন লুথার কিং জুনিয়র ও নেলসন ম্যান্ডেলার মতো নেতারাও তাঁর অহিংস প্রতিরোধ থেকে অনুপ্রেরণা পান।',
      en: 'He turned India’s independence push into a mass movement, and his nonviolent methods later inspired leaders such as Martin Luther King Jr. and Nelson Mandela.',
      hi: 'उन्होंने स्वतंत्रता आंदोलन को जन-आंदोलन बनाया और मार्टिन लूथर किंग जूनियर व मंडेला जैसे नेताओं को प्रेरित किया।',
      es: 'Convirtió la independencia india en movimiento de masas e inspiró luego a líderes como Martin Luther King Jr. y Mandela.',
      ru: 'Он превратил борьбу за независимость в массовое движение и вдохновил Мартина Лютера Кинга и Манделу.',
      zh: '他将印度独立变为全民运动，其非暴力方式后来启发了马丁·路德·金与曼德拉。',
      ar: 'حوّل حركة الاستقلال الهندية إلى حركة شعبية، وألهم لاحقًا قادة مثل مارتن لوثر كينغ ومانديلا.',
      fr: 'Il fit de l’indépendance un mouvement de masse et inspira Martin Luther King Jr. et Nelson Mandela.',
      pt: 'Transformou a independência em movimento popular e inspirou Martin Luther King Jr. e Mandela.',
      de: 'Er machte die Unabhängigkeitsbewegung zur Massenbewegung und inspirierte King und Mandela.',
      ja: '独立運動を大衆運動へと広げ、キング牧師やマンデラらにも大きな影響を与えた。',
      ko: '독립운동을 대중 운동으로 확장했으며 마틴 루서 킹과 만델라 등에게도 영향을 주었다.'
    },
    relevanceToday: {
      bn: 'শান্তিপূর্ণ নাগরিক প্রতিবাদ, সহজ জীবনযাপন এবং নিজের অধিকার চাইতে গিয়েও অপরের মানবিক মর্যাদা রক্ষা করার প্রশ্নটি আজও বিশ্বজুড়ে প্রাসঙ্গিক।',
      en: 'Peaceful civil protest, simple living, and pressing for rights while honoring others’ dignity remain central questions across the world.',
      hi: 'शांतिपूर्ण विरोध, सादा जीवन और अधिकारों की मांग में दूसरों की गरिमा बनाए रखना आज भी प्रासंगिक है।',
      es: 'La protesta pacífica, la vida sencilla y defender derechos respetando la dignidad ajena siguen vigentes.',
      ru: 'Мирный протест, простота жизни и уважение достоинства других остаются актуальными и сегодня.',
      zh: '和平抗争、简朴生活以及在维权时尊重他人尊严，至今仍是全球关注的课题。',
      ar: 'يبقى الاحتجاج السلمي والبساطة والمطالبة بالحقوق مع حفظ كرامة الآخرين قضايا حية اليوم.',
      fr: 'Protestation pacifique, sobriété et respect de la dignité d’autrui restent d’actualité.',
      pt: 'Protesto pacífico, vida simples e respeito à dignidade alheia seguem atuais no mundo todo.',
      de: 'Friedlicher Protest, Schlichtheit und Achtung fremder Würde bleiben weltweit aktuell.',
      ja: '平和的抗議・簡素な暮らし・他者の尊厳を保つ姿勢は今も世界各地で問われている。',
      ko: '평화적 저항, 소박한 삶, 타인의 존엄을 지키는 태도는 오늘날에도 세계적 화두다.'
    },
    relatedPeople: { bn: ['রবীন্দ্রনাথ ঠাকুর', 'নেলসন ম্যান্ডেলা'], en: ['Rabindranath Tagore', 'Nelson Mandela'], hi: ['रवींद्रनाथ टैगोर', 'नेल्सन मंडेला'], es: ['Rabindranath Tagore', 'Nelson Mandela'], ru: ['Рабиндранат Тагор', 'Нельсон Мандела'], zh: ['泰戈尔', '纳尔逊·曼德拉'], ar: ['طاغور', 'نيلسون مانديلا'], fr: ['Rabindranath Tagore', 'Nelson Mandela'], pt: ['Rabindranath Tagore', 'Nelson Mandela'], de: ['Rabindranath Tagore', 'Nelson Mandela'], ja: ['タゴール', 'ネルソン・マンデラ'], ko: ['타고르', '넬슨 만델라'] },
    relatedBooks: { bn: ['সত্যের সহিত আমার পরীক্ষা', 'হিন্দ স্বরাজ'], en: ['The Story of My Experiments with Truth', 'Hind Swaraj'], hi: ['सत्य के प्रयोग', 'हिंद स्वराज'], es: ['Experimentos con la verdad'], ru: ['Опыты с истиной'], zh: ['《我体验真理的故事》'], ar: ['تجاربي مع الحقيقة'], fr: ['Mes expériences avec la vérité'], pt: ['Experiências com a Verdade'], de: ['Experimente mit der Wahrheit'], ja: ['『真理の実験』'], ko: ['『진리 실험 이야기』'] },
    relatedTopics: { bn: ['অহিংস আন্দোলন', 'লবণ সত্যাগ্রহ'], en: ['Nonviolent resistance', 'Salt March'], hi: ['अहिंसक आंदोलन', 'दांडी मार्च'], es: ['No violencia', 'Marcha de la Sal'], ru: ['Ненасилие', 'Соляной поход'], zh: ['非暴力运动', '食盐进军'], ar: ['اللاعنف', 'مسيرة الملح'], fr: ['Non-violence', 'Marche du sel'], pt: ['Não violência', 'Marcha do Sal'], de: ['Gewaltlosigkeit', 'Salzmarsch'], ja: ['非暴力運動', '塩の行進'], ko: ['비폭력 운동', '소금 행진'] },
    sources: [
      s('Mahatma Gandhi — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Mahatma-Gandhi', 'অহিংস আন্দোলন ও ১৯৪৮ হত্যাকাণ্ড যাচাইকৃত।', 'Verified nonviolent campaigns and 1948 assassination.'),
      s('Salt March (1930)', 'Encyclopædia Britannica', 'https://www.britannica.com/event/Salt-March', '১৯৩০ সালের লবণ সত্যাগ্রহ যাচাইকৃত।', 'Verified 1930 Salt March.')
    ]
  },

  'pers-mandela': {
    worldview: {
      bn: '২৭ বছর কারাবাসের পরও প্রতিশোধের বদলে ক্ষমা, সংলাপ ও সাংবিধানিক সমতাকে বেছে নিয়েছিলেন ম্যান্ডেলা—যাতে বর্ণবৈষম্যের পর দেশ গৃহযুদ্ধে না জড়িয়ে একসাথে থাকতে পারে।',
      en: 'Even after 27 years in prison, Mandela favored negotiation, truth-telling, and legal equality over revenge so South Africa could avoid civil war.',
      hi: '27 साल की जेल के बाद भी बदले की जगह बातचीत, क्षमा और समानता चुनकर उन्होंने दक्षिण अफ्रीका को गृहयुद्ध से बचाया।',
      es: 'Tras 27 años preso, eligió diálogo, verdad y equidad legal sobre la venganza para evitar una guerra civil.',
      ru: 'Даже после 27 лет тюрьмы он выбрал переговоры и равенство вместо мести, чтобы избежать гражданской войны.',
      zh: '历经27年囚禁后，他选择对话、真相与平等而非复仇，避免了南非陷入内战。',
      ar: 'حتى بعد 27 عامًا في السجن، فضّل الحوار والمساواة القانونية على الانتقام لتجنب الحرب الأهلية.',
      fr: 'Après 27 ans de prison, il préféra le dialogue et l’égalité à la vengeance pour éviter la guerre civile.',
      pt: 'Mesmo após 27 anos preso, escolheu diálogo e igualdade legal em vez de vingança para evitar guerra civil.',
      de: 'Selbst nach 27 Jahren Haft wählte er Dialog und Gleichberechtigung statt Rache, um einen Bürgerkrieg zu verhindern.',
      ja: '27年間の投獄後も報復ではなく対話と法の平等を選び、内戦回避を優先した。',
      ko: '27년 수감 뒤에도 복수 대신 대화와 법 앞의 평등을 택해 내전을 막고자 했다.'
    },
    signatureWorks: {
      bn: ['লং ওয়াক টু ফ্রিডম (আত্মজীবনী)', '১৯৯৬ সালের দক্ষিণ আফ্রিকার গণতান্ত্রিক সংবিধানের ভিত্তি'],
      en: ['Long Walk to Freedom (autobiography)', 'Transition to multi-racial democracy (1994)'],
      hi: ['लॉन्ग वॉक टू फ़्रीडम (आत्मकथा)', '1994 का लोकतांत्रिक परिवर्तन'],
      es: ['El largo camino hacia la libertad', 'Transición democrática de 1994'],
      ru: ['Долгая дорога к свободе', 'Демократический переход 1994 года'],
      zh: ['《漫漫自由路》', '1994年南非民主转型'],
      ar: ['رحلتي الطويلة من أجل الحرية', 'الانتقال الديمقراطي عام 1994'],
      fr: ['Un long chemin vers la liberté', 'Transition démocratique de 1994'],
      pt: ['Longo Caminho para a Liberdade', 'Transição democrática de 1994'],
      de: ['Der lange Weg zur Freiheit', 'Demokratischer Wandel 1994'],
      ja: ['『自由への長い道』（自伝）', '1994年の民主移行'],
      ko: ['『자유를 향한 머나먼 여정』', '1994년 민주화 전환']
    },
    societalImpact: {
      bn: 'অ্যাপার্থেইড বা বর্ণবৈষম্যের আইনি অবসান ঘটিয়ে তিনি ১৯৯৪ সালে দক্ষিণ আফ্রিকার প্রথম কৃষ্ণাঙ্গ রাষ্ট্রপতি হন এবং শান্তিপূর্ণ ক্ষমতা হস্তান্তরের নজির গড়েন।',
      en: 'He helped dismantle legal apartheid, became South Africa’s first Black president in 1994, and voluntarily stepped down after a single term.',
      hi: 'रंगभेद समाप्त कर 1994 में पहले अश्वेत राष्ट्रपति बने और एक कार्यकाल के बाद स्वेच्छा से पद छोड़ दिया।',
      es: 'Ayudó a desmantelar el apartheid, fue el primer presidente negro en 1994 y dejó el cargo tras un solo mandato.',
      ru: 'Он помог демонтировать апартеид, стал президентом в 1994 году и добровольно ушел после одного срока.',
      zh: '他推动废除种族隔离，1994年当选总统，并主动只担任一届便和平交权。',
      ar: 'أسهم في إنهاء الفصل العنصري وأصبح أول رئيس أسود عام 1994 وتنحى طوعًا بعد ولاية واحدة.',
      fr: 'Il mit fin à l’apartheid, devint président en 1994 et quitta volontairement le pouvoir après un mandat.',
      pt: 'Ajudou a extinguir o apartheid, tornou-se presidente em 1994 e saiu voluntariamente após um mandato.',
      de: 'Er half, die Apartheid zu beenden, wurde 1994 Präsident und trat nach einer Amtszeit freiwillig ab.',
      ja: 'アパルトヘイトを終わらせ1994年に大統領となり、1期で自ら退任した。',
      ko: '아파르트헤이트를 해체하고 1994년 대통령이 된 뒤 단임으로 스스로 물러났다.'
    },
    relevanceToday: {
      bn: 'ক্ষমতা আঁকড়ে না ধরে এক মেয়াদেই সরে দাঁড়ানো এবং দীর্ঘ সংঘাতের পর শান্তিপূর্ণ পুনর্মিলনের চেষ্টা আজও বিশ্বনেতাদের জন্য বড় শিক্ষা।',
      en: 'Stepping down voluntarily after one term and investing in reconciliation after deep conflict remain rare standards in modern politics.',
      hi: 'एक कार्यकाल बाद स्वेच्छा से सत्ता छोड़ना और गहरे टकराव के बाद सुलह की कोशिश आज भी बड़ी सीख है।',
      es: 'Dejar el poder tras un mandato y apostar por la reconciliación sigue siendo un ejemplo poco común.',
      ru: 'Добровольный уход после одного срока и курс на примирение остаются редким политическим уроком.',
      zh: '主动单届卸任以及在深层撕裂后推动和解，仍是当代政治中难得的典范。',
      ar: 'يبقى تنحيه الطوعي بعد ولاية واحدة وسعيه للمصالحة درسًا سياسيًا نادرًا اليوم.',
      fr: 'Quitter le pouvoir après un seul mandat et miser sur la réconciliation demeure un repère rare.',
      pt: 'Sair após um único mandato e buscar reconciliação segue um padrão raro na política moderna.',
      de: 'Freiwilliger Rückzug nach einer Amtszeit und Versöhnungsarbeit bleiben ein seltenes Vorbild.',
      ja: '1期で潔く退任し和解に力を尽くした姿勢は現代政治でも稀有な手本である。',
      ko: '단임 뒤 자발적 퇴임과 갈등 이후의 화해 노력은 오늘날에도 드문 지도자의 모범이다.'
    },
    relatedPeople: { bn: ['মহাত্মা গান্ধী', 'আব্রাহাম লিংকন'], en: ['Mahatma Gandhi', 'Abraham Lincoln'], hi: ['महात्मा गांधी', 'अब्राहम लिंकन'], es: ['Mahatma Gandhi', 'Abraham Lincoln'], ru: ['Махатма Ганди', 'Авраам Линкольн'], zh: ['圣雄甘地', '亚伯拉罕·林肯'], ar: ['المهاتما غاندي', 'أبراهام لينكولن'], fr: ['Mahatma Gandhi', 'Abraham Lincoln'], pt: ['Mahatma Gandhi', 'Abraham Lincoln'], de: ['Mahatma Gandhi', 'Abraham Lincoln'], ja: ['マハトマ・ガンディー', 'エイブラハム・リンカーン'], ko: ['마하트마 간디', '에이브러햄 링컨'] },
    relatedBooks: { bn: ['লং ওয়াক টু ফ্রিডম'], en: ['Long Walk to Freedom'], hi: ['लॉन्ग वॉक टू फ़्रीडम'], es: ['El largo camino hacia la libertad'], ru: ['Долгая дорога к свободе'], zh: ['《漫漫自由路》'], ar: ['رحلتي الطويلة من أجل الحرية'], fr: ['Un long chemin vers la liberté'], pt: ['Longo Caminho para a Liberdade'], de: ['Der lange Weg zur Freiheit'], ja: ['『自由への長い道』'], ko: ['『자유를 향한 머나먼 여정』'] },
    relatedTopics: { bn: ['বর্ণবৈষম্য বিরোধী আন্দোলন', 'পুনর্মিলন'], en: ['Anti-apartheid movement', 'Reconciliation'], hi: ['रंगभेद विरोधी आंदोलन', 'सुलह'], es: ['Lucha contra el apartheid', 'Reconciliación'], ru: ['Борьба с апартеидом', 'Примирение'], zh: ['反种族隔离', '社会和解'], ar: ['مناهضة الفصل العنصري', 'المصالحة'], fr: ['Lutte anti-apartheid', 'Réconciliation'], pt: ['Movimento antiapartheid', 'Reconciliação'], de: ['Anti-Apartheid', 'Versöhnung'], ja: ['反アパルトヘイト', '和解'], ko: ['반아파르트헤이트', '화해'] },
    sources: [
      s('Nelson Mandela — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Nelson-Mandela', 'কারাবাস, ১৯৯৪ নির্বাচন ও রাষ্ট্রপতিত্ব যাচাইকৃত।', 'Verified imprisonment and presidency.'),
      s('Nelson Mandela — Nobel Peace Prize 1993', 'NobelPrize.org', 'https://www.nobelprize.org/prizes/peace/1993/mandela/facts/', '১৯৯৩ সালের নোবেল শান্তি পুরস্কার যাচাইকৃত।', 'Verified 1993 Nobel Peace Prize.')
    ]
  },

  'pers-mother-teresa': {
    worldview: {
      bn: 'খ্রিষ্টীয় করুণা ও সেবার বিশ্বাস থেকে তিনি কলকাতার সবচেয়ে অসহায় ও পরিত্যক্ত মানুষদের পাশে সরাসরি দাঁড়ানোকেই জীবনের মূল দায়িত্ব মনে করতেন।',
      en: 'Rooted in Christian devotion, she believed serving the poorest, sickest, and most abandoned people directly was her central calling.',
      hi: 'ईसाई करुणा और सेवा की भावना से प्रेरित होकर उन्होंने सबसे बेसहारा और बीमार लोगों की सीधी सेवा को अपना जीवन-उद्देश्य बनाया।',
      es: 'Guiada por la fe cristiana, asumió como misión acompañar directamente a los más pobres, enfermos y abandonados.',
      ru: 'Из христианского сострадания она видела свой долг в прямой помощи самым бедным и больным.',
      zh: '出于基督教慈善信念，她把直接照料最贫困与被遗弃者视为毕生使命。',
      ar: 'بدافع من الرحمة المسيحية، رأت أن خدمة أشد الناس فقرًا ومرضًا وهجرًا هي رسالتها الأساسية.',
      fr: 'Guidée par sa foi chrétienne, elle consacra sa vie à accompagner les plus démunis et abandonnés.',
      pt: 'Movida pela fé cristã, dedicou-se a cuidar diretamente dos mais pobres, doentes e abandonados.',
      de: 'Aus christlicher Nächstenliebe sah sie ihre Aufgabe in der direkten Hilfe für Ärmste und Kranke.',
      ja: 'キリスト教的な慈愛に基づき、最も貧しく見捨てられた人々に直接寄り添うことを使命とした。',
      ko: '그리스도교적 자비 신념으로 가장 가난하고 소외된 이들을 직접 돌보는 일을 소명으로 삼았다.'
    },
    signatureWorks: {
      bn: ['মিশনারিজ অব চ্যারিটি প্রতিষ্ঠা (১৯৫০)', 'নির্মল হৃদয় (মুমূর্ষুদের আশ্রয়কেন্দ্র)'],
      en: ['Founding of Missionaries of Charity (1950)', 'Nirmal Hriday hospice in Kolkata'],
      hi: ['मिशनरीज़ ऑफ़ चैरिटी (1950)', 'निर्मल हृदय (कोलकाता)'],
      es: ['Misioneras de la Caridad (1950)', 'Hospicio Nirmal Hriday'],
      ru: ['Миссионерки милосердия (1950)', 'Приют «Чистое сердце»'],
      zh: ['创立仁爱传教会（1950）', '加尔各答临终关怀院'],
      ar: ['تأسيس راهبات المحبة (1950)', 'دار نيرمال هريداي'],
      fr: ['Missionnaires de la Charité (1950)', 'Mouroir Nirmal Hriday'],
      pt: ['Missionárias da Caridade (1950)', 'Casa Nirmal Hriday'],
      de: ['Missionarinnen der Nächstenliebe (1950)', 'Sterbehospiz Nirmal Hriday'],
      ja: ['神の愛の宣教者会（1950年）', '死を待つ人々の家'],
      ko: ['사랑의 선교회 설립(1950)', '임종의 집']
    },
    societalImpact: {
      bn: 'মিশনারিজ অব চ্যারিটি শত শত দেশে অনাথ আশ্রম, ক্লিনিক ও মুমূর্ষুদের আশ্রয়কেন্দ্র গড়ে তুলেছে। একই সঙ্গে আধুনিক চিকিৎসা মান ও দানের হিসাবনিকাশ নিয়ে সমালোচনাও হয়েছে।',
      en: 'Missionaries of Charity grew across dozens of countries running homes, schools, and clinics—while also facing documented criticism over medical standards and transparency.',
      hi: 'यह संस्था कई देशों में अनाथालय व आश्रयगृह चलाती है, हालाँकि चिकित्सा मानकों और पारदर्शिता को लेकर इसकी आलोचना भी हुई।',
      es: 'La congregación extendió hogares y clínicas por muchos países, aunque recibió críticas sobre estándares médicos y transparencia.',
      ru: 'Орден открыл приюты и клиники во многих странах, одновременно подвергаясь критике за уровень медицины и отчетность.',
      zh: '仁爱传教会在多国设立收容所与诊所，同时也因医疗标准与财务透明度问题受到批评。',
      ar: 'توسعت الجمعية في عشرات الدول لإنشاء المآوي والعيادات، مع تعرضها أيضًا لانتقادات حول المعايير الطبية والشفافية.',
      fr: 'La congrégation ouvrit des foyers dans de nombreux pays, tout en essuyant des critiques sur les soins médicaux et la transparence.',
      pt: 'A ordem abriu abrigos e clínicas em vários países, mas enfrentou críticas sobre padrões médicos e transparência.',
      de: 'Der Orden schuf Heime in vielen Ländern, sah sich aber auch Kritik an medizinischen Standards und Transparenz gegenüber.',
      ja: '世界各地に施設を広げた一方、医療水準や透明性をめぐる批判も記録されている。',
      ko: '세계 각지에 보호소를 열었으나 의료 기준과 투명성에 대한 비판도 함께 제기됐다.'
    },
    relevanceToday: {
      bn: 'দরিদ্রদের প্রতি সহমর্মিতা যেমন জরুরি, তেমনি দাতব্য কাজে আধুনিক চিকিৎসা মান, জবাবদিহি ও স্বচ্ছতা বজায় রাখাও সমান গুরুত্বপূর্ণ—এটিই আজকের বড় শিক্ষা।',
      en: 'Her story underlines that compassion works best when paired with modern medical care, accountability, and transparent use of donations.',
      hi: 'सेवा में करुणा के साथ आधुनिक चिकित्सा व्यवस्था, जवाबदेही और पारदर्शिता भी उतनी ही ज़रूरी है।',
      es: 'Su historia muestra que la compasión rinde mejor junto a buena atención médica, rendición de cuentas y transparencia.',
      ru: 'Ее история напоминает, что сострадание должно сочетаться с качественной медициной и прозрачностью.',
      zh: '她的经历提醒人们：慈善与同情若能结合现代医疗标准与透明监督，才能真正帮到更多人。',
      ar: 'تُبيّن قصتها أن التعاطف يكون أبلغ أثرًا عندما يقترن بالرعاية الطبية الحديثة والشفافية والمساءلة.',
      fr: 'Son parcours rappelle que la compassion doit s’allier à des soins modernes et à une transparence rigoureuse.',
      pt: 'Sua história mostra que compaixão rende mais quando aliada a bons cuidados médicos e transparência.',
      de: 'Ihr Leben zeigt, dass Mitgefühl am besten mit moderner Medizin und Transparenz zusammenwirkt.',
      ja: '慈善の心とあわせて、適切な医療水準と透明性の確保がいかに大切かを問いかけている。',
      ko: '연민과 봉사가 현대적 의료 기준 및 투명성과 결합될 때 더 큰 힘이 됨을 보여준다.'
    },
    relatedPeople: { bn: ['মহাত্মা গান্ধী'], en: ['Mahatma Gandhi'], hi: ['महात्मा गांधी'], es: ['Mahatma Gandhi'], ru: ['Махатма Ганди'], zh: ['圣雄甘地'], ar: ['المهاتما غاندي'], fr: ['Mahatma Gandhi'], pt: ['Mahatma Gandhi'], de: ['Mahatma Gandhi'], ja: ['マハトマ・ガンディー'], ko: ['마하트마 간디'] },
    relatedBooks: { bn: ['মাদার তেরেসা: জীবনী ও সমালোচনা'], en: ['Nobel Peace Prize Lecture (1979)'], hi: ['नोबेल शांति व्याख्यान (1979)'], es: ['Discurso del Nobel (1979)'], ru: ['Нобелевская лекция (1979)'], zh: ['诺贝尔和平奖演说（1979）'], ar: ['محاضرة نوبل للسلام (1979)'], fr: ['Discours du Nobel (1979)'], pt: ['Discurso do Nobel (1979)'], de: ['Nobelpreisrede (1979)'], ja: ['ノーベル平和賞講演（1979）'], ko: ['노벨평화상 강연(1979)'] },
    relatedTopics: { bn: ['মানবসেবা', 'দাতব্য স্বচ্ছতা'], en: ['Humanitarian aid', 'Charity accountability'], hi: ['मानव सेवा', 'दान पारदर्शिता'], es: ['Ayuda humanitaria', 'Transparencia'], ru: ['Благотворительность', 'Прозрачность'], zh: ['人道援助', '慈善透明'], ar: ['العمل الإنساني', 'الشفافية الخيرية'], fr: ['Aide humanitaire', 'Transparence'], pt: ['Ajuda humanitária', 'Transparência'], de: ['Humanitäre Hilfe', 'Transparenz'], ja: ['人道支援', '慈善の透明性'], ko: ['인도주의 활동', '자선 투명성'] },
    sources: [
      s('Mother Teresa — Biographical', 'NobelPrize.org', 'https://www.nobelprize.org/prizes/peace/1979/teresa/biographical/', '১৯৭৯ সালের নোবেল শান্তি পুরস্কার যাচাইকৃত।', 'Verified 1979 Nobel Peace Prize.'),
      s('Mother Teresa — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Mother-Teresa', 'মিশনারিজ অব চ্যারিটি ও সমালোচনা যাচাইকৃত।', 'Verified work and documented debates.')
    ]
  },

  'pers-da-vinci': {
    worldview: {
      bn: 'শিল্প ও বিজ্ঞান তাঁর কাছে আলাদা ছিল না। ভালো ছবি আঁকার জন্য তিনি মানুষের শরীর, আলো, পানি ও পাখির ওড়া খুঁটিয়ে পর্যবেক্ষণ করতেন এবং সবকিছু নোটবুকে এঁকে রাখতেন।',
      en: 'He never split art from science: to paint nature truthfully, he studied anatomy, light, water currents, and bird flight directly in thousands of notebook pages.',
      hi: 'उनके लिए कला और विज्ञान अलग नहीं थे—प्रकृति को सच्चे रूप में चित्रित करने के लिए वे शरीर, प्रकाश और पानी का गहरा अध्ययन करते थे।',
      es: 'Nunca separó arte y ciencia: estudió anatomía, luz, agua y vuelo en miles de páginas de cuadernos.',
      ru: 'Он не отделял искусство от науки, изучая анатомию, свет, воду и полет в тысячах страниц записей.',
      zh: '他从未割裂艺术与科学，在数千页笔记中细心观察解剖、光线、水流与飞鸟。',
      ar: 'لم يفصل بين الفن والعلم، بل درس التشريح والضوء والماء وحركة الطيور في آلاف الصفحات.',
      fr: 'Il ne séparait pas art et science, étudiant anatomie, lumière, eau et vol dans des milliers de notes.',
      pt: 'Nunca separou arte e ciência, observando anatomia, luz, água e voo em milhares de páginas.',
      de: 'Er trennte Kunst und Wissenschaft nie und studierte Anatomie, Licht, Wasser und Vogelflug genau.',
      ja: '芸術と科学を分けず、解剖・光・水流・鳥の飛行を膨大なノートに観察し続けた。',
      ko: '예술과 과학을 나누지 않고 해부, 빛, 물, 새의 비행을 수천 쪽의 노트에 꼼꼼히 관찰했다.'
    },
    signatureWorks: {
      bn: ['মোনা লিসা', 'দ্য লাস্ট সাপার', 'ভিট্রুভিয়ান ম্যান', 'বিজ্ঞান ও নকশার নোটবুক'],
      en: ['Mona Lisa', 'The Last Supper', 'Vitruvian Man', 'Notebooks on anatomy and machines'],
      hi: ['मोना लिसा', 'द लास्ट सपर', 'विट्रुवियन मैन', 'नोटबुक'],
      es: ['Mona Lisa', 'La Última Cena', 'Hombre de Vitruvio', 'Cuadernos científicos'],
      ru: ['Мона Лиза', 'Тайная вечеря', 'Витрувианский человек', 'Научные тетради'],
      zh: ['《蒙娜丽莎》', '《最后的晚餐》', '《维特鲁威人》', '手稿笔记'],
      ar: ['الموناليزا', 'العشاء الأخير', 'الرجل الفيتروفي', 'الدفاتر العلمية'],
      fr: ['La Joconde', 'La Cène', 'Homme de Vitruve', 'Carnets scientifiques'],
      pt: ['Mona Lisa', 'A Última Ceia', 'Homem Vitruviano', 'Cadernos científicos'],
      de: ['Mona Lisa', 'Das letzte Abendmahl', 'Vitruvianischer Mensch', 'Notizbücher'],
      ja: ['『モナ・リザ』', '『最後の晩餐』', '『ウィトルウィウス的人体図』', '手稿'],
      ko: ['『모나리자』', '『최후의 만찬』', '『비트루비우스적 인간』', '노트']
    },
    societalImpact: {
      bn: 'ইউরোপীয় রেনেসাঁর প্রতীক হিসেবে তাঁর আঁকা ছবি আজও বিশ্বশিল্পের অন্যতম সেরা নিদর্শন, আর তাঁর শবব্যবচ্ছেদ ও প্রকৌশল নকশা ভবিষ্যতের বিজ্ঞানীদের কৌতূহল বাড়িয়েছে।',
      en: 'An emblem of the Renaissance, his paintings transformed Western art, while his anatomical drawings and mechanical sketches anticipated ideas explored centuries later.',
      hi: 'पुनर्जागरण के प्रतीक के रूप में उनकी चित्रकला और शारीरिक-यांत्रिक रेखाचित्रों ने सदियों बाद के विज्ञान व कला को प्रभावित किया।',
      es: 'Símbolo del Renacimiento, sus pinturas transformaron el arte y sus dibujos técnicos anticiparon ideas posteriores.',
      ru: 'Символ Возрождения, он преобразил живопись, а его чертежи опередили многие идеи будущего.',
      zh: '作为文艺复兴代表人物，他的画作革新了艺术，解剖与机械草图也远超同时代。',
      ar: 'تحوّلت لوحاته إلى رمز لعصر النهضة، وتنبأت رسومه التشريحية والميكانيكية بأفكار سبقت عصرها.',
      fr: 'Icône de la Renaissance, ses tableaux ont marqué l’art et ses croquis ont anticipé bien des recherches.',
      pt: 'Símbolo do Renascimento, transformou a pintura e deixou esboços técnicos muito à frente de seu tempo.',
      de: 'Als Symbol der Renaissance prägte er die Kunst und skizzierte technische Ideen weit voraus.',
      ja: 'ルネサンスの象徴として美術を変え、解剖図や機械スケッチは後世の発想を先取りした。',
      ko: '르네상스의 상징으로 미술을 바꾸었으며 해부도와 기계 스케치는 수세기 뒤 아이디어를 앞서 담았다.'
    },
    relevanceToday: {
      bn: 'একটি বিষয়েই আটকে না থেকে কৌতূহলের সাথে নানা দিক শেখা এবং সরাসরি চোখে দেখে পরীক্ষা করার অভ্যাসটি আজকের সৃজনশীল ও বৈজ্ঞানিক কাজের মূল চাবিকাঠি।',
      en: 'Staying curious across disciplines and testing ideas through close observation remain just as powerful in modern design and science.',
      hi: 'एक ही विषय तक सीमित न रहकर जिज्ञासा से कई क्षेत्र सीखना और खुद निरीक्षण करना आज भी रचनात्मकता की कुंजी है।',
      es: 'La curiosidad entre disciplinas y la observación directa siguen siendo claves en ciencia y diseño.',
      ru: 'Любознательность на стыке дисциплин и внимательное наблюдение остаются ключом к творчеству.',
      zh: '保持跨领域好奇心与细致观察的习惯，在今天的科学与设计中依然极有价值。',
      ar: 'يبقى الفضول العابر للتخصصات والملاحظة الدقيقة مفتاحًا للإبداع في العلم والتصميم اليوم.',
      fr: 'La curiosité interdisciplinaire et l’observation attentive restent essentielles en science et création.',
      pt: 'Curiosidade entre áreas e observação direta seguem vitais para ciência e criação hoje.',
      de: 'Neugier über Fachgrenzen hinweg und genaues Hinsehen bleiben für Wissenschaft und Design zentral.',
      ja: '分野を超えて好奇心を持ち続け、自ら観察する姿勢は現代の創造と研究の原動力である。',
      ko: '분야를 넘나드는 호기심과 직접 관찰하는 태도는 오늘날 과학과 디자인의 핵심이다.'
    },
    relatedPeople: { bn: ['গ্যালিলিও', 'নিউটন'], en: ['Galileo Galilei', 'Isaac Newton'], hi: ['गैलीलियो', 'न्यूटन'], es: ['Galileo Galilei', 'Isaac Newton'], ru: ['Галилей', 'Ньютон'], zh: ['伽利略', '牛顿'], ar: ['غاليليو', 'نيوتن'], fr: ['Galilée', 'Newton'], pt: ['Galileu', 'Newton'], de: ['Galilei', 'Newton'], ja: ['ガリレオ', 'ニュートン'], ko: ['갈릴레오', '뉴턴'] },
    relatedBooks: { bn: ['লিওনার্দোর নোটবুক'], en: ['Leonardo’s Notebooks (Codices)'], hi: ['लियोनार्डो की नोटबुक'], es: ['Cuadernos de Leonardo'], ru: ['Записные книжки Леонардо'], zh: ['《达·芬奇手稿》'], ar: ['دفاتر ليوناردو'], fr: ['Carnets de Léonard'], pt: ['Cadernos de Leonardo'], de: ['Notizbücher Leonardos'], ja: ['レオナルドの手稿'], ko: ['레오나르도의 노트'] },
    relatedTopics: { bn: ['রেনেসাঁ', 'শিল্প ও বিজ্ঞান'], en: ['Renaissance', 'Art and science'], hi: ['पुनर्जागरण', 'कला और विज्ञान'], es: ['Renacimiento', 'Arte y ciencia'], ru: ['Возрождение', 'Искусство и наука'], zh: ['文艺复兴', '科学与艺术'], ar: ['عصر النهضة', 'الفن والعلم'], fr: ['Renaissance', 'Art et science'], pt: ['Renascimento', 'Arte e ciência'], de: ['Renaissance', 'Kunst und Wissenschaft'], ja: ['ルネサンス', '芸術と科学'], ko: ['르네상스', '예술과 과학'] },
    sources: [
      s('Leonardo da Vinci — Biography', 'Encyclopædia Britannica', 'https://www.britannica.com/biography/Leonardo-da-Vinci', 'শিল্পকর্ম, নোটবুক ও অসমাপ্ত প্রকল্প যাচাইকৃত।', 'Verified artworks, notebooks, and unfinished projects.'),
      s('Leonardo da Vinci’s Notebooks', 'Victoria and Albert Museum', 'https://www.vam.ac.uk/articles/leonardo-da-vincis-notebooks', 'সংরক্ষিত নোটবুক ও বৈজ্ঞানিক চিত্র যাচাইকৃত।', 'Verified notebook archive and sketches.')
    ]
  }
};
