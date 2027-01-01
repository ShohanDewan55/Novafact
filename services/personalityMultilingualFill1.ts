import type { Language, PersonalityDeepProfile } from '../types';

type TenLangs = Exclude<Language, 'en' | 'bn'>;
type FillText = Record<TenLangs, string>;
type FillList = Record<TenLangs, string[]>;

export interface PersonalityMultilingualFill {
  worldview?: FillText;
  signatureWorks?: FillList;
  societalImpact?: FillText;
  lessonsLearned?: FillList;
  relatedPeople?: FillList;
  relatedBooks?: FillList;
  relatedTopics?: FillList;
  timelineEvents?: FillText[]; // Positional match with profile.timeline
}

/**
 * Adds the 10 remaining languages (hi, es, ru, zh, ar, fr, pt, de, ja, ko)
 * for Batch 1 personalities (6 figures) so zero sections disappear in non-bn/en views.
 */
export const MULTILINGUAL_FILL_BATCH_1: Record<string, PersonalityMultilingualFill> = {
  'pers-begum-rokeya': {
    worldview: {
      hi: 'उनका मुख्य विचार सीधा था: महिलाओं को शिक्षित किए बिना कोई समाज आगे नहीं बढ़ सकता। उन्होंने धर्म को नहीं नकारा; उन्होंने निरक्षरता और कठोर पर्दा-प्रथा का विरोध किया।',
      es: 'Su idea central era clara: ninguna sociedad avanza sin educar a las mujeres. No rechazó la fe; cuestionó el analfabetismo y el aislamiento extremo.',
      ru: 'Её главная мысль была проста: без женского образования общество не продвинется вперёд. Она не отвергала веру, а выступала против неграмотности и жёсткой изоляции.',
      zh: '她的核心观念很直接：不教育女性，社会就无法真正进步。她并非反对信仰，而是反对剥夺女孩求学机会的文盲与极端隔离。',
      ar: 'كانت فكرتها واضحة: لا يتقدم أي مجتمع دون تعليم النساء. لم ترفض الدين، بل عارضت الأمية والعزلة الشديدة التي تحرم الفتيات من التعلم.',
      fr: 'Son idée était simple : aucune société ne progresse sans éduquer les femmes. Elle ne rejetait pas la foi, mais l’analphabétisme et l’isolement extrême.',
      pt: 'Sua ideia era direta: nenhuma sociedade avança sem educar mulheres. Não rejeitou a fé, mas combateu o analfabetismo e o isolamento extremo.',
      de: 'Ihr Kerngedanke war einfach: Ohne Bildung für Frauen kommt keine Gesellschaft voran. Sie lehnte den Glauben nicht ab, sondern Analphabetismus und strenge Abschottung.',
      ja: '彼女の主張は明快だった。女性を教育せずに社会は進歩しない。信仰を否定せず、学びを阻む無学と過度な隔離に反対した。',
      ko: '그녀의 핵심 생각은 분명했다. 여성을 교육하지 않고는 사회가 발전할 수 없다. 신앙을 부정하지 않고 배움을 막는 문맹과 과도한 격리에 맞섰다.'
    },
    signatureWorks: {
      hi: ['सुल्ताना का सपना (1905) — आरंभिक अंग्रेज़ी नारीवादी व्यंग्य', 'मतीचूर (1904/1922) — स्त्री शिक्षा व समानता पर निबंध', 'पद्मराग (1924) — आत्मनिर्भर नारी पर उपन्यास', 'अवरोधबासिनी (1931) — कठोर पर्दा-प्रथा के वास्तविक विवरण'],
      es: ['El sueño de Sultana (1905) — sátira utópica temprana', 'Matichur (1904/1922) — ensayos sobre educación femenina', 'Padmarag (1924) — novela sobre autonomía femenina', 'Abarodhbasini (1931) — relatos reales sobre aislamiento extremo'],
      ru: ['«Сон Султаны» (1905) — ранняя утопическая сатира', '«Матичур» (1904/1922) — эссе о женском образовании', '«Падмараг» (1924) — роман о самостоятельности женщин', '«Абародхбасини» (1931) — реальные очерки об изоляции'],
      zh: ['《苏丹娜之梦》（1905）—早期英文女性主义乌托邦讽刺作', '《马蒂丘尔》（1904/1922）—女性教育与平等散文集', '《帕德玛拉格》（1924）—倡导女性自立的小说', '《深闺妇女》（1931）—极端隔离习俗纪实'],
      ar: ['«حلم سلطانة» (1905) — قصة ساخرة مبكرة بالإنكليزية', '«ماتيتشور» (1904/1922) — مقالات عن تعليم المرأة', '«بادماراغ» (1924) — رواية عن اعتماد المرأة على نفسها', '«أبارودباسيني» (1931) — شهادات واقعية عن العزلة الشديدة'],
      fr: ['Le Rêve de Sultana (1905) — satire utopique précoce', 'Matichur (1904/1922) — essais sur l’éducation des femmes', 'Padmarag (1924) — roman sur l’autonomie féminine', 'Abarodhbasini (1931) — récits sur la réclusion extrême'],
      pt: ['O Sonho de Sultana (1905) — sátira utópica inicial', 'Matichur (1904/1922) — ensaios sobre educação feminina', 'Padmarag (1924) — romance sobre autonomia da mulher', 'Abarodhbasini (1931) — relatos reais sobre reclusão'],
      de: ['Sultanas Traum (1905) — frühe utopische Satire auf Englisch', 'Matichur (1904/1922) — Essays über Frauenbildung', 'Padmarag (1924) — Roman über weibliche Eigenständigkeit', 'Abarodhbasini (1931) — Berichte über strenge Abschottung'],
      ja: ['『スルタナの夢』（1905）—初期の英語ユートピア風刺小説', '『マティチュール』（1904/1922）—女子教育論集', '『パドマラグ』（1924）—女性の自立を描く小説', '『アバロドバシニ』（1931）—隔離慣習の実録'],
      ko: ['『술타나의 꿈』(1905) — 초기 영어 유토피아 풍자소설', '『마티추르』(1904/1922) — 여성 교육 에세이', '『파드마라그』(1924) — 여성 자립 소설', '『아바로트바시니』(1931) — 과도한 격리 관습 기록']
    },
    societalImpact: {
      hi: 'उन्होंने सिद्ध किया कि सुधार के लिए लेखन और स्कूल चलाने जैसा व्यावहारिक कार्य—दोनों ज़रूरी हैं।',
      es: 'Demostró que reformar exige tanto escribir como construir escuelas reales puerta por puerta.',
      ru: 'Она показала, что реформы требуют и слова, и практической работы — создания школ.',
      zh: '她证明社会改革既需要写作发声，也需要逐户动员、兴办学校。',
      ar: 'أثبتت أن الإصلاح يحتاج إلى الكتابة وبناء المدارس على أرض الواقع معًا.',
      fr: 'Elle prouva que réformer demande à la fois d’écrire et de bâtir des écoles concrètes.',
      pt: 'Provou que reformar exige escrita e ação prática, abrindo escolas de porta em porta.',
      de: 'Sie zeigte, dass Reformen sowohl Schreiben als auch praktischen Schulaufbau brauchen.',
      ja: '改革には執筆だけでなく、戸別訪問して学校を運営する実践が必要だと示した。',
      ko: '개혁에는 글쓰기뿐 아니라 집집마다 찾아다니며 학교를 여는 실천이 필요함을 보여주었다.'
    },
    lessonsLearned: {
      hi: ['बड़ा बदलाव छोटे स्तर से—आठ छात्राओं से भी—शुरू हो सकता है।', 'तेज़ बहस से अधिक धैर्य और व्यावहारिक कार्य भरोसा जीतते हैं।', 'औपचारिक व्यवस्था बंद हो तो भी स्वाध्याय रास्ते खोलता है।'],
      es: ['Los grandes cambios pueden empezar con ocho alumnas.', 'La paciencia y la acción práctica generan más confianza que los gritos.', 'El autoestudio abre puertas cuando el sistema formal se cierra.'],
      ru: ['Большие перемены могут начаться с восьми учениц.', 'Терпение и дело внушают больше доверия, чем громкие споры.', 'Самообразование открывает двери, когда школы закрыты.'],
      zh: ['巨大的改变可以从八名学生的小课堂开始。', '耐心与行动比空洞争论更能赢得信任。', '即便正规渠道关闭，自学也能开辟道路。'],
      ar: ['التغيير الكبير قد يبدأ بثماني طالبات فقط.', 'الصبر والعمل الواقعي يكسبان الثقة أكثر من الجدل العالي.', 'التعلم الذاتي يفتح الأبواب عندما تُغلق المدارس الرسمية.'],
      fr: ['Un grand changement peut débuter avec huit élèves.', 'La patience et l’action convainquent mieux que les querelles.', 'L’autoformation ouvre des voies quand le système est fermé.'],
      pt: ['Grandes mudanças podem começar com oito alunas.', 'Paciência e ação prática geram mais confiança que disputas.', 'O autoestudo abre caminhos mesmo sem escolas formais.'],
      de: ['Großer Wandel kann mit acht Schülerinnen beginnen.', 'Geduld und Tun gewinnen mehr Vertrauen als lauter Streit.', 'Selbststudium öffnet Türen, wenn Systeme verschlossen sind.'],
      ja: ['大きな変化は8人の生徒からでも始められる。', '激しい議論より、忍耐と実践が信頼を生む。', '制度が閉ざされても独学は道を開く。'],
      ko: ['큰 변화도 학생 여덟 명으로 시작할 수 있다.', '거친 논쟁보다 인내와 실천이 신뢰를 얻는다.', '정규 제도가 닫혀 있어도 독학은 길을 연다.']
    },
    relatedPeople: {
      hi: ['ईश्वरचंद्र विद्यासागर', 'काज़ी नज़रुल इस्लाम', 'रवींद्रनाथ टैगोर'],
      es: ['Ishwar Chandra Vidyasagar', 'Kazi Nazrul Islam', 'Rabindranath Tagore'],
      ru: ['Ишвар Чандра Видьясагар', 'Кази Назрул Ислам', 'Рабиндранат Тагор'],
      zh: ['维迪亚萨加尔', '卡齐·纳兹鲁尔·伊斯兰', '泰戈尔'],
      ar: ['إيشوار تشاندرا فيدياساغار', 'قاضي نذر الإسلام', 'رابندراناث طاغور'],
      fr: ['Ishwar Chandra Vidyasagar', 'Kazi Nazrul Islam', 'Rabindranath Tagore'],
      pt: ['Ishwar Chandra Vidyasagar', 'Kazi Nazrul Islam', 'Rabindranath Tagore'],
      de: ['Ishwar Chandra Vidyasagar', 'Kazi Nazrul Islam', 'Rabindranath Tagore'],
      ja: ['ヴィディヤーサーガル', 'カジ・ナズルル・イスラム', 'ラビンドラナート・タゴール'],
      ko: ['비디아사가르', '카지 나즈룰 이슬람', '라빈드라나트 타고르']
    },
    relatedBooks: {
      hi: ['सुल्ताना का सपना', 'अवरोधबासिनी', 'पद्मराग'],
      es: ['El sueño de Sultana', 'Abarodhbasini', 'Padmarag'],
      ru: ['Сон Султаны', 'Абародхбасини', 'Падмараг'],
      zh: ['《苏丹娜之梦》', '《深闺妇女》', '《帕德玛拉格》'],
      ar: ['حلم سلطانة', 'أبارودباسيني', 'بادماراغ'],
      fr: ['Le Rêve de Sultana', 'Abarodhbasini', 'Padmarag'],
      pt: ['O Sonho de Sultana', 'Abarodhbasini', 'Padmarag'],
      de: ['Sultanas Traum', 'Abarodhbasini', 'Padmarag'],
      ja: ['『スルタナの夢』', '『アバロドバシニ』', '『パドマラグ』'],
      ko: ['『술타나의 꿈』', '『아바로트바시니』', '『파드마라그』']
    },
    relatedTopics: {
      hi: ['महिला शिक्षा', 'बंगाल समाज सुधार', 'कल्पनात्मक साहित्य'],
      es: ['Educación femenina', 'Reforma social de Bengala', 'Ficción especulativa'],
      ru: ['Женское образование', 'Реформы в Бенгалии', 'Утопическая литература'],
      zh: ['女性教育', '孟加拉社会改革', '幻想文学'],
      ar: ['تعليم النساء', 'الإصلاح الاجتماعي في البنغال', 'الأدب التأملي'],
      fr: ['Éducation des femmes', 'Réforme sociale au Bengale', 'Fiction spéculative'],
      pt: ['Educação feminina', 'Reforma social em Bengala', 'Ficção especulativa'],
      de: ['Frauenbildung', 'Sozialreform in Bengalen', 'Spekulative Fiktion'],
      ja: ['女子教育', 'ベンガル社会改革', '思弁小説'],
      ko: ['여성 교육', '벵골 사회 개혁', '사변 소설']
    },
    timelineEvents: [
      { hi: 'रंगपुर के पायराबंद में जन्म।', es: 'Nació en Pairaband, Rangpur.', ru: 'Родилась в Пайрабанде, Рангпур.', zh: '生于朗布尔的派拉班德。', ar: 'وُلدت في بايراباند، رانغبور.', fr: 'Naissance à Pairaband, Rangpur.', pt: 'Nasceu em Pairaband, Rangpur.', de: 'Geboren in Pairaband, Rangpur.', ja: 'ロンプールのパイラバンドで誕生。', ko: '랑푸르 파이라반드에서 출생.' },
      { hi: 'अंग्रेज़ी में "सुल्ताना का सपना" प्रकाशित।', es: 'Publicó El sueño de Sultana en inglés.', ru: 'Опубликовала «Сон Султаны» на английском.', zh: '用英文发表《苏丹娜之梦》。', ar: 'نشرت «حلم سلطانة» بالإنكليزية.', fr: 'Publication de Le Rêve de Sultana en anglais.', pt: 'Publicou O Sonho de Sultana em inglês.', de: 'Veröffentlichte Sultanas Traum auf Englisch.', ja: '英語で『スルタナの夢』を発表。', ko: '영어로 『술타나의 꿈』 발표.' },
      { hi: 'भागलपुर में सखावत मेमोरियल गर्ल्स स्कूल की स्थापना।', es: 'Fundó la escuela Sakhawat Memorial en Bhagalpur.', ru: 'Основала школу для девочек в Бхагалпуре.', zh: '在巴加尔布尔创办萨卡瓦特纪念女校。', ar: 'أسست مدرسة سخاوات التذكارية للبنات في بهاغالبور.', fr: 'Fonda l’école de filles Sakhawat à Bhagalpur.', pt: 'Fundou a escola feminina Sakhawat em Bhagalpur.', de: 'Gründete die Sakhawat-Mädchenschule in Bhagalpur.', ja: 'バーガルプルにサカワット記念女学校を設立。', ko: '바갈푸르에 사카와트 기념 여학교 설립.' },
      { hi: 'आठ छात्राओं के साथ कोलकाता में स्कूल पुनः शुरू किया।', es: 'Trasladó la escuela a Calcuta con ocho alumnas.', ru: 'Перенесла школу в Калькутту с восемью ученицами.', zh: '携八名学生在加尔各答重开学校。', ar: 'نقلت المدرسة إلى كلكتا بثماني طالبات.', fr: 'Déplaça l’école à Calcutta avec huit élèves.', pt: 'Transferiu a escola para Calcutá com oito alunas.', de: 'Verlegte die Schule mit acht Schülerinnen nach Kalkutta.', ja: '8人の生徒とコルカタに学校を移転。', ko: '학생 8명과 콜카타로 학교 이전.' },
      { hi: 'अंजुमन-ए-ख्वातीन-ए-इस्लाम की स्थापना।', es: 'Fundó Anjuman-e-Khawateen-e-Islam.', ru: 'Основала общество Анджуман-э-Хаватин-э-Ислам.', zh: '创立伊斯兰妇女协会。', ar: 'أسست جمعية أنجمان خواتين إسلام.', fr: 'Fonda l’association Anjuman-e-Khawateen-e-Islam.', pt: 'Fundou a Anjuman-e-Khawateen-e-Islam.', de: 'Gründete die Anjuman-e-Khawateen-e-Islam.', ja: 'イスラム婦人協会を設立。', ko: '이슬람 여성협회 설립.' },
      { hi: '9 दिसंबर को कोलकाता में निधन।', es: 'Murió en Calcuta el 9 de diciembre.', ru: 'Умерла в Калькутте 9 декабря.', zh: '12月9日在加尔各答逝世。', ar: 'توفيت في كلكتا في 9 ديسمبر.', fr: 'Décès à Calcutta le 9 décembre.', pt: 'Morreu em Calcutá em 9 de dezembro.', de: 'Starb am 9. Dezember in Kalkutta.', ja: '12月9日コルカタで死去。', ko: '12월 9일 콜카타에서 별세.' }
    ]
  },

  'pers-vidyasagar': {
    worldview: {
      hi: 'उन्होंने मानवीय करुणा को संस्कृत ग्रंथों के प्रमाण और आधुनिक तर्क के साथ जोड़कर सामाजिक सुधार आगे बढ़ाए।',
      es: 'Combinó compasión humanista con argumentos textuales en sánscrito y razón moderna para impulsar reformas.',
      ru: 'Он сочетал гуманизм с опорой на санскритские тексты и современный разум.',
      zh: '他将人道同情与梵文典籍考证及现代理性结合，推动社会改革。',
      ar: 'جمع بين التعاطف الإنساني والحجة المستندة إلى النصوص السنسكريتية والعقل الحديث لدعم الإصلاح.',
      fr: 'Il allia compassion humaniste, textes sanskrits et raison moderne pour réformer la société.',
      pt: 'Combinou compaixão humanista com textos sânscritos e razão moderna para defender reformas.',
      de: 'Er verband Mitgefühl mit Sanskrit-Quellen und moderner Vernunft für soziale Reformen.',
      ja: '人間愛とサンスクリット文献の論証・近代的理性を結びつけて改革を進めた。',
      ko: '인간적 연민에 산스크리트 문헌 근거와 근대적 이성을 결합해 개혁을 이끌었다.'
    },
    signatureWorks: {
      hi: ['बर्णपरिचय (1855) — बांग्ला वर्णमाला की प्रमुख पाठ्यपुस्तक', 'वेताल पंचविंशति (1847) व शकुंतला (1854)', 'सीतार बनबास (1860) व बोधोदय'],
      es: ['Barnaparichay (1855) — cartilla del alfabeto bengalí', 'Vetal Panchabingshati (1847) y Shakuntala (1854)', 'Sitar Banabas (1860) y Bodhodoy'],
      ru: ['«Барнапаричай» (1855) — бенгальский букварь', '«Ветал Панчабингшати» (1847) и «Шакунтала» (1854)', '«Ситар Банабас» (1860) и «Бодходой»'],
      zh: ['《字母入门》（1855）—孟加拉语启蒙课本', '《尸鬼二十五》（1847）与《沙恭达罗》（1854）', '《悉多流放》（1860）与《启蒙读本》'],
      ar: ['«بارناباريتشاي» (1855) — كتاب تعلم الأبجدية البنغالية', '«فيتال بانتشابينغشاتي» (1847) و«شاكونتالا» (1854)', '«سيتار باناباس» (1860) و«بودودوي»'],
      fr: ['Barnaparichay (1855) — abécédaire bengali', 'Vetal Panchabingshati (1847) et Shakuntala (1854)', 'Sitar Banabas (1860) et Bodhodoy'],
      pt: ['Barnaparichay (1855) — cartilha do alfabeto bengali', 'Vetal Panchabingshati (1847) e Shakuntala (1854)', 'Sitar Banabas (1860) e Bodhodoy'],
      de: ['Barnaparichay (1855) — bengalische Fibel', 'Vetal Panchabingshati (1847) und Shakuntala (1854)', 'Sitar Banabas (1860) und Bodhodoy'],
      ja: ['『バルナパリチャイ』（1855）—ベンガル文字入門書', '『ヴェーターラ物語』（1847）と『シャクンタラー』（1854）', '『シーターの追放』（1860）と『ボーボードヤ』'],
      ko: ['『바르나파리차이』(1855) — 벵골어 입문서', '『베탈 판차빙샤티』(1847)와 『샤쿤탈라』(1854)', '『시타의 유배』(1860)와 『보도도이』']
    },
    societalImpact: {
      hi: 'उनकी स्पष्ट गद्य शैली और पाठ्यपुस्तकों ने आधुनिक बांग्ला शिक्षा और साहित्य की नींव रखी।',
      es: 'Su prosa clara y sus libros escolares sentaron la base de la educación bengalí moderna.',
      ru: 'Его ясная проза и учебники заложили основу современного бенгальского образования.',
      zh: '他清晰的散文体与课本奠定了现代孟加拉语教育与文学的基础。',
      ar: 'وضع نثره الواضح وكتبه المدرسية أساس التعليم والأدب البنغالي الحديث.',
      fr: 'Sa prose claire et ses manuels fondèrent l’éducation et la littérature bengalies modernes.',
      pt: 'Sua prosa clara e manuais criaram a base da educação bengali moderna.',
      de: 'Seine klare Prosa und Lehrbücher legten das Fundament der modernen bengalischen Bildung.',
      ja: '平明な散文と教科書が近代ベンガル教育と文学の土台を築いた。',
      ko: '그의 명료한 산문과 교과서가 근대 벵골 교육과 문학의 토대를 놓았다.'
    },
    lessonsLearned: {
      hi: ['स्थायी सुधार केवल भावना नहीं, मजबूत तर्क पर टिकता है।', 'सरल पाठ्यपुस्तकें शिक्षा को आम लोगों तक पहुँचाती हैं।', 'सिद्धांतवादी धैर्य कड़े सामाजिक विरोध पर भी जीत दिला सकता है।'],
      es: ['La reforma duradera se apoya en argumentos sólidos, no solo en emoción.', 'Los libros claros llevan la educación más allá de las élites.', 'La constancia supera una fuerte oposición social.'],
      ru: ['Прочные реформы опираются на доводы, а не только на эмоции.', 'Понятные учебники делают образование доступным.', 'Принципиальная настойчивость преодолевает сильное сопротивление.'],
      zh: ['持久的改革靠严谨论证，而非一时情绪。', '简明课本能把教育带给更多普通人。', '坚持原则与耐心能克服激烈阻力。'],
      ar: ['الإصلاح الدائم يقوم على الحجة الرصينة لا العاطفة وحدها.', 'الكتب الواضحة توسع التعليم خارج النخبة.', 'المثابرة المبدئية تتغلب على المعارضة الاجتماعية القوية.'],
      fr: ['Une réforme durable repose sur le raisonnement, pas seulement l’émotion.', 'Des manuels clairs ouvrent l’école au grand nombre.', 'La persévérance surmonte de vives oppositions.'],
      pt: ['Reformas duradouras dependem de argumento, não só emoção.', 'Livros claros ampliam o ensino para além da elite.', 'Persistência com princípios vence forte resistência.'],
      de: ['Dauerhafte Reform braucht klare Argumente, nicht nur Emotion.', 'Einfache Lehrbücher erreichen viele Menschen.', 'Standhaftigkeit überwindet harten Widerstand.'],
      ja: ['確かな改革は感情だけでなく論理に支えられる。', '分かりやすい教科書は学びを広く開く。', '原則を守る粘り強さが強い反対を乗り越える。'],
      ko: ['지속적인 개혁은 감정이 아니라 탄탄한 논거에 기댄다.', '쉬운 교과서가 배움을 널리 연다.', '원칙을 지키는 끈기가 거센 반대를 넘는다.']
    },
    relatedPeople: {
      hi: ['बेगम रोकैया', 'रवींद्रनाथ टैगोर', 'जगदीशचंद्र बोस'],
      es: ['Begum Rokeya', 'Rabindranath Tagore', 'Jagadish Chandra Bose'],
      ru: ['Бегум Рокея', 'Рабиндранат Тагор', 'Джагадиш Чандра Боше'],
      zh: ['贝古姆·罗基娅', '泰戈尔', '贾加迪什·钱德拉·博斯'],
      ar: ['بيجوم رقية', 'رابندراناث طاغور', 'جاغاديش تشاندرا بوس'],
      fr: ['Begum Rokeya', 'Rabindranath Tagore', 'Jagadish Chandra Bose'],
      pt: ['Begum Rokeya', 'Rabindranath Tagore', 'Jagadish Chandra Bose'],
      de: ['Begum Rokeya', 'Rabindranath Tagore', 'Jagadish Chandra Bose'],
      ja: ['ベグム・ロキア', 'タゴール', 'ジャガディッシュ・チャンドラ・ボース'],
      ko: ['베굼 로케야', '타고르', '자가디시 찬드라 보스']
    },
    relatedBooks: {
      hi: ['बर्णपरिचय', 'सीतार बनबास', 'शकुंतला'],
      es: ['Barnaparichay', 'Sitar Banabas', 'Shakuntala'],
      ru: ['Барнапаричай', 'Ситар Банабас', 'Шакунтала'],
      zh: ['《字母入门》', '《悉多流放》', '《沙恭达罗》'],
      ar: ['بارناباريتشاي', 'سيتار باناباس', 'شاكونتالا'],
      fr: ['Barnaparichay', 'Sitar Banabas', 'Shakuntala'],
      pt: ['Barnaparichay', 'Sitar Banabas', 'Shakuntala'],
      de: ['Barnaparichay', 'Sitar Banabas', 'Shakuntala'],
      ja: ['『バルナパリチャイ』', '『シーターの追放』', '『シャクンタラー』'],
      ko: ['『바르나파리차이』', '『시타의 유배』', '『샤쿤탈라』']
    },
    relatedTopics: {
      hi: ['बांग्ला गद्य', 'विधवा पुनर्विवाह कानून', 'बंगाल पुनर्जागरण'],
      es: ['Prosa bengalí', 'Ley de nuevo matrimonio de viudas', 'Renacimiento de Bengala'],
      ru: ['Бенгальская проза', 'Закон о браках вдов', 'Бенгальское возрождение'],
      zh: ['孟加拉散文', '寡妇再婚法', '孟加拉文艺复兴'],
      ar: ['النثر البنغالي', 'قانون زواج الأرامل', 'نهضة البنغال'],
      fr: ['Prose bengalie', 'Loi sur le remariage des veuves', 'Renaissance bengalie'],
      pt: ['Prosa bengali', 'Lei do novo casamento de viúvas', 'Renascimento de Bengala'],
      de: ['Bengalische Prosa', 'Witwen-Wiederverheiratungsgesetz', 'Bengalische Renaissance'],
      ja: ['ベンガル散文', '寡婦再婚法', 'ベンガル・ルネサンス'],
      ko: ['벵골 산문', '과부 재혼법', '벵골 르네상스']
    },
    timelineEvents: [
      { hi: 'मिदनापुर के बीरसिंह गाँव में जन्म।', es: 'Nació en Birsingha, Midnapore.', ru: 'Родился в Бирсингхе, Миднапур.', zh: '生于梅德尼布尔的比尔辛哈。', ar: 'وُلد في بيرسينغا، ميدنابور.', fr: 'Naissance à Birsingha, Midnapore.', pt: 'Nasceu em Birsingha, Midnapore.', de: 'Geboren in Birsingha, Midnapore.', ja: 'ミードナプルのビールシンハで誕生。', ko: '미드나푸르 비르싱하에서 출생.' },
      { hi: '"विद्यासागर" की उपाधि मिली।', es: 'Recibió el título «Vidyasagar».', ru: 'Получил титул «Видьясагар».', zh: '获授“维迪亚萨加尔”（知识之海）称号。', ar: 'مُنح لقب «فيدياساغار».', fr: 'Reçut le titre de « Vidyasagar ».', pt: 'Recebeu o título «Vidyasagar».', de: 'Erhielt den Titel „Vidyasagar“.', ja: '「ヴィディヤーサーガル」の称号を得た。', ko: '‘비디아사가르’ 칭호를 받았다.' },
      { hi: 'संस्कृत कॉलेज के प्रधानाचार्य नियुक्त हुए।', es: 'Nombrado director del Colegio Sánscrito.', ru: 'Назначен директором Санскритского колледжа.', zh: '出任梵文学院院长。', ar: 'عُين مديرًا لكلية السنسكريتية.', fr: 'Nommé directeur du Collège sanskrit.', pt: 'Nomeado diretor do Colégio Sânscrito.', de: 'Wurde Leiter des Sanskrit College.', ja: 'サンスクリット・カレッジ校長に就任。', ko: '산스크리트 칼리지 학장 취임.' },
      { hi: '"बर्णपरिचय" प्रकाशित हुआ।', es: 'Publicó Barnaparichay.', ru: 'Опубликовал «Барнапаричай».', zh: '出版《字母入门》。', ar: 'نشر كتاب «بارناباريتشاي».', fr: 'Publication de Barnaparichay.', pt: 'Publicou Barnaparichay.', de: 'Veröffentlichte Barnaparichay.', ja: '『バルナパリチャイ』を出版。', ko: '『바르나파리차이』 출간.' },
      { hi: 'जुलाई में विधवा पुनर्विवाह कानून पारित और दिसंबर में पहला विवाह हुआ।', es: 'Se aprobó la ley en julio y hubo el primer matrimonio en diciembre.', ru: 'Принят закон о браках вдов (июль) и прошёл первый брак (декабрь).', zh: '7月通过寡妇再婚法，12月举行首次再婚。', ar: 'أُقر قانون زواج الأرامل في يوليو وأُجري أول زواج في ديسمبر.', fr: 'Loi votée en juillet ; premier remariage en décembre.', pt: 'Lei aprovada em julho e primeiro casamento em dezembro.', de: 'Gesetz im Juli verabschiedet, erste Trauung im Dezember.', ja: '7月に寡婦再婚法成立、12月に最初の再婚。', ko: '7월 과부재혼법 통과, 12월 첫 재혼.' },
      { hi: '29 जुलाई को कोलकाता में निधन।', es: 'Murió en Calcuta el 29 de julio.', ru: 'Умер в Калькутте 29 июля.', zh: '7月29日在加尔各答逝世。', ar: 'توفي في كلكتا في 29 يوليو.', fr: 'Décès à Calcutta le 29 juillet.', pt: 'Morreu em Calcutá em 29 de julho.', de: 'Starb am 29. Juli in Kalkutta.', ja: '7月29日コルカタで死去。', ko: '7월 29일 콜카타에서 별세.' }
    ]
  },

  'pers-jc-bose': {
    worldview: {
      hi: 'वे भौतिक और जीव विज्ञान को आपस में जुड़ा मानते थे और ज्ञान को सबके लिए खुला रखने के पक्षधर थे।',
      es: 'Veía la física y la biología como ciencias conectadas y creía que los descubrimientos debían beneficiar a todos.',
      ru: 'Он видел связь между физикой и биологией и считал, что открытия должны служить всем.',
      zh: '他认为物理与生命科学彼此相连，科学发现应公开造福全人类。',
      ar: 'رأى الفيزياء والأحياء مترابطتين وآمن بأن الاكتشافات العلمية يجب أن تخدم الجميع بحرية.',
      fr: 'Il voyait la physique et la biologie liées et voulait partager librement la science.',
      pt: 'Via física e biologia ligadas e defendia ciência aberta para toda a humanidade.',
      de: 'Er sah Physik und Biologie verbunden und befürwortete offenes wissenschaftliches Wissen.',
      ja: '物理と生命科学のつながりを重視し、科学の成果は人類に開かれるべきだと考えた。',
      ko: '물리와 생명과학의 연결을 믿었고 과학 발견은 모두에게 열려야 한다고 보았다.'
    },
    signatureWorks: {
      hi: ['माइक्रोवेव ट्रांसमीटर व रिसीवर (1895)', 'गैलीना क्रिस्टल डिटेक्टर (अमेरिकी पेटेंट 755,840, 1904)', 'क्रेस्कोग्राफ — पौधों की वृद्धि 10,000 गुना तक दिखाने वाला यंत्र', 'पलातक तूफान (1896) — आरंभिक बांग्ला विज्ञान कथा'],
      es: ['Transmisor y receptor de microondas (1895)', 'Detector de galena (Patente EE. UU. 755,840, 1904)', 'Crescógrafo — amplía el crecimiento vegetal hasta 10.000×', 'Palatak Tufan (1896) — relato temprano de ciencia ficción'],
      ru: ['Передатчик и приёмник микроволн (1895)', 'Галенитовый детектор (патент США 755,840, 1904)', 'Крескограф — увеличивает рост растений до 10 000×', '«Беглый шторм» (1896) — ранняя фантастика'],
      zh: ['微波发射与接收装置（1895）', '方铅矿晶体检波器（1904年美国专利755,840）', '植物生长记录仪（放大至10,000倍）', '《逃亡的风暴》（1896）—早期孟加拉科幻'],
      ar: ['مرسل ومستقبل الموجات الدقيقة (1895)', 'كاشف الغالينا البلوري (براءة أميركية 1904)', 'كريسكوغراف — يقيس نمو النبات حتى 10,000 مرة', '«العاصفة الهاربة» (1896) — قصة خيال علمي مبكرة'],
      fr: ['Émetteur et récepteur micro-ondes (1895)', 'Détecteur à galène (brevet américain 755,840, 1904)', 'Crescographe — amplifie la croissance végétale jusqu’à 10 000×', 'Palatak Tufan (1896) — récit de science-fiction précoce'],
      pt: ['Transmissor e receptor de micro-ondas (1895)', 'Detector de galena (Patente EUA 755,840, 1904)', 'Crescógrafo — amplia o crescimento vegetal até 10.000×', 'Palatak Tufan (1896) — ficção científica inicial'],
      de: ['Mikrowellensender und -empfänger (1895)', 'Galenit-Detektor (US-Patent 755,840, 1904)', 'Kreskograf — vergrößert Pflanzenwachstum bis 10.000×', 'Palatak Tufan (1896) — frühe Science-Fiction'],
      ja: ['マイクロ波送受信装置（1895）', '方鉛鉱結晶検波器（1904年米国特許755,840）', 'クレスコグラフ（植物成長を最大1万倍に拡大）', '『逃げる嵐』（1896）—初期ベンガルSF'],
      ko: ['마이크로파 송수신 장치(1895)', '방연석 결정 검출기(1904년 미국 특허 755,840)', '크레스코그래프(식물 성장 최대 10,000배 확대)', '『도망치는 폭풍』(1896) — 초기 벵골 SF']
    },
    societalImpact: {
      hi: 'उनके कार्य और बोस इंस्टीट्यूट ने सिद्ध किया कि सीमित संसाधनों में भी विश्वस्तरीय विज्ञान संभव है।',
      es: 'Su carrera y el Instituto Bose demostraron que la ciencia de alto nivel prospera incluso con pocos recursos.',
      ru: 'Его карьера и Институт Боше доказали, что передовая наука возможна даже при скромных средствах.',
      zh: '他的研究与博斯研究所证明，即便资源有限也能做出世界级科学成果。',
      ar: 'أثبتت مسيرته ومعهد بوس إمكانية إنجاز علم رفيع رغم محدودية الموارد.',
      fr: 'Sa carrière et l’Institut Bose montrèrent qu’une science exigeante est possible avec peu de moyens.',
      pt: 'Sua carreira e o Instituto Bose mostraram que ciência séria floresce mesmo com poucos recursos.',
      de: 'Seine Arbeit und das Bose-Institut zeigten, dass Spitzenforschung auch mit knappen Mitteln gelingt.',
      ja: '彼の業績とボース研究所は、限られた資源下でも高い水準の科学が可能だと示した。',
      ko: '그의 연구와 보스 연구소는 부족한 자원 속에서도 세계적 과학이 가능함을 증명했다.'
    },
    lessonsLearned: {
      hi: ['साधारण उपकरणों से भी मौलिक शोध संभव है।', 'अफ़वाहों के बजाय 1904 के पेटेंट जैसे मूल दस्तावेज़ जाँचें।', 'ज्ञान साझा करने से उसका दीर्घकालिक प्रभाव बढ़ता है।'],
      es: ['La investigación original es posible con herramientas modestas.', 'Consulta registros primarios como la patente de 1904 antes que rumores.', 'Compartir conocimiento multiplica su impacto.'],
      ru: ['Оригинальная наука возможна и с простыми приборами.', 'Опирайтесь на документы вроде патента 1904 года, а не на слухи.', 'Открытый обмен знаниями усиливает их пользу.'],
      zh: ['简陋工具也能做出原创研究。', '以1904年专利等原始档案为准，而非传言。', '开放分享知识能放大长远影响。'],
      ar: ['البحث الأصيل ممكن حتى بأدوات بسيطة.', 'اعتمد على الوثائق الأصلية كبراءة 1904 لا الشائعات.', 'مشاركة المعرفة تضاعف أثرها البعيد.'],
      fr: ['La recherche originale est possible avec des moyens modestes.', 'Vérifiez les archives (brevet de 1904) plutôt que la légende.', 'Partager le savoir démultiplie son impact.'],
      pt: ['Pesquisa original é possível com recursos simples.', 'Consulte documentos primários como a patente de 1904.', 'Compartilhar saber amplia seu alcance.'],
      de: ['Eigenständige Forschung gelingt auch mit einfachen Mitteln.', 'Prüfe Originalquellen wie das Patent von 1904 statt Gerüchte.', 'Offenes Teilen stärkt die Wirkung von Wissen.'],
      ja: ['質素な器具でも独創的な研究は可能だ。', '噂ではなく1904年の特許のような一次資料を確認しよう。', '知識を共有することで影響は広がる。'],
      ko: ['단출한 도구로도 독창적인 연구가 가능하다.', '소문 대신 1904년 특허 같은 원기록을 확인하라.', '지식을 나누면 장기적 영향력이 커진다.']
    },
    relatedPeople: {
      hi: ['सत्येंद्रनाथ बोस', 'रवींद्रनाथ टैगोर', 'अल्बर्ट आइंस्टीन'],
      es: ['Satyendra Nath Bose', 'Rabindranath Tagore', 'Albert Einstein'],
      ru: ['Сатьендранат Бозе', 'Рабиндранат Тагор', 'Альберт Эйнштейн'],
      zh: ['萨特延德拉·纳特·博斯', '泰戈尔', '爱因斯坦'],
      ar: ['ساتيندرا ناث بوس', 'رابندراناث طاغور', 'ألبرت أينشتاين'],
      fr: ['Satyendra Nath Bose', 'Rabindranath Tagore', 'Albert Einstein'],
      pt: ['Satyendra Nath Bose', 'Rabindranath Tagore', 'Albert Einstein'],
      de: ['Satyendra Nath Bose', 'Rabindranath Tagore', 'Albert Einstein'],
      ja: ['サティエンドラ・ナート・ボース', 'タゴール', 'アインシュタイン'],
      ko: ['사티엔드라 나트 보스', '타고르', '아인슈타인']
    },
    relatedBooks: {
      hi: ['अव्यक्त', 'पलातक तूफान'],
      es: ['Abyakta', 'Palatak Tufan'],
      ru: ['Абьякта', 'Палатак Туфан'],
      zh: ['《未言之语》', '《逃亡的风暴》'],
      ar: ['أبياكتا', 'بالاتاك توفان'],
      fr: ['Abyakta', 'Palatak Tufan'],
      pt: ['Abyakta', 'Palatak Tufan'],
      de: ['Abyakta', 'Palatak Tufan'],
      ja: ['『アビャクタ』', '『逃げる嵐』'],
      ko: ['『아뱍타』', '『도망치는 폭풍』']
    },
    relatedTopics: {
      hi: ['माइक्रोवेव रेडियो', 'क्रेस्कोग्राफ', 'पादप जैवभौतिकी'],
      es: ['Radio por microondas', 'Crescógrafo', 'Biofísica vegetal'],
      ru: ['Микроволновая связь', 'Крескограф', 'Биофизика растений'],
      zh: ['微波无线电', '植物生长仪', '植物生物物理'],
      ar: ['موجات الراديو الدقيقة', 'كريسكوغراف', 'فيزياء النبات الحيوية'],
      fr: ['Radio micro-ondes', 'Crescographe', 'Biophysique végétale'],
      pt: ['Rádio de micro-ondas', 'Crescógrafo', 'Biofísica vegetal'],
      de: ['Mikrowellenfunk', 'Kreskograf', 'Pflanzenbiophysik'],
      ja: ['マイクロ波無線', 'クレスコグラフ', '植物生物物理学'],
      ko: ['마이크로파 무선', '크레스코그래프', '식물 생물물리학']
    },
    timelineEvents: [
      { hi: '30 नवंबर को मैमनसिंह में जन्म।', es: 'Nació en Mymensingh el 30 de noviembre.', ru: 'Родился в Майменсингхе 30 ноября.', zh: '11月30日生于迈门辛。', ar: 'وُلد في ميمينسينغ في 30 نوفمبر.', fr: 'Naissance à Mymensingh le 30 novembre.', pt: 'Nasceu em Mymensingh em 30 de novembro.', de: 'Geboren am 30. November in Mymensingh.', ja: '11月30日マイメンシンで誕生。', ko: '11월 30일 마이멘싱에서 출생.' },
      { hi: 'प्रेसीडेंसी कॉलेज में प्रोफेसर बने।', es: 'Se convirtió en profesor del Colegio Presidencia.', ru: 'Стал профессором Президентского колледжа.', zh: '成为管辖学院教授。', ar: 'أصبح أستاذًا في كلية بريزيدنسي.', fr: 'Devint professeur au Presidency College.', pt: 'Tornou-se professor no Presidency College.', de: 'Wurde Professor am Presidency College.', ja: 'プレジデンシー大学教授に就任。', ko: '프레지던시 칼리지 교수 취임.' },
      { hi: 'टाउन हॉल में वायरलेस माइक्रोवेव प्रदर्शन।', es: 'Demostración pública de microondas en Town Hall.', ru: 'Демонстрация микроволновой связи в ратуше.', zh: '在市政厅公开演示无线微波。', ar: 'عرض عملي للموجات الدقيقة في قاعة المدينة.', fr: 'Démonstration publique de micro-ondes au Town Hall.', pt: 'Demonstração pública de micro-ondas no Town Hall.', de: 'Öffentliche Mikrowellen-Vorführung im Rathaus.', ja: 'タウンホールで無線マイクロ波を公開実験。', ko: '타운홀에서 무선 마이크로파 시연.' },
      { hi: 'गैलीना डिटेक्टर के लिए अमेरिकी पेटेंट 755,840 मिला।', es: 'Obtuvo la patente EE. UU. 755,840.', ru: 'Получил патент США 755,840 на детектор.', zh: '获方铅矿检波器美国专利755,840。', ar: 'حصل على براءة أميركية 755,840 لكاشف الغالينا.', fr: 'Obtint le brevet américain 755,840.', pt: 'Obteve a patente EUA 755,840.', de: 'Erhielt US-Patent 755,840.', ja: '方鉛鉱検波器で米国特許755,840を取得。', ko: '방연석 검출기로 미국 특허 755,840 취득.' },
      { hi: 'बोस इंस्टीट्यूट की स्थापना और नाइटहुड सम्मान।', es: 'Fundó el Instituto Bose y recibió el título de caballero.', ru: 'Основал Институт Боше и получил рыцарский титул.', zh: '创立博斯研究所并获爵士封号。', ar: 'أسس معهد بوس ونال لقب فارس.', fr: 'Fonda l’Institut Bose et fut anobli.', pt: 'Fundou o Instituto Bose e recebeu o título de cavaleiro.', de: 'Gründete das Bose-Institut und wurde geadelt.', ja: 'ボース研究所を設立しナイトに叙される。', ko: '보스 연구소 설립 및 기사 작위 수여.' },
      { hi: '23 नवंबर को गिरिडीह में निधन।', es: 'Murió en Giridih el 23 de noviembre.', ru: 'Умер в Гиридихе 23 ноября.', zh: '11月23日在吉里迪赫逝世。', ar: 'توفي في غيريديه في 23 نوفمبر.', fr: 'Décès à Giridih le 23 novembre.', pt: 'Morreu em Giridih em 23 de novembro.', de: 'Starb am 23. November in Giridih.', ja: '11月23日ギリディで死去。', ko: '11월 23일 기리디에서 별세.' }
    ]
  },

  'pers-lalon': {
    worldview: {
      hi: 'उनकी शिक्षा आत्म-खोज और करुणा पर केंद्रित थी—वे बाहरी पहचान से अधिक मानवीय संवेदना को महत्त्व देते थे।',
      es: 'Su enseñanza se centró en la autoindagación y la empatía, por encima de las etiquetas externas.',
      ru: 'Его учение опиралось на самопознание и сочувствие, ставя человечность выше внешних ярлыков.',
      zh: '他的教导聚焦自省与同理心，将人的善意置于外在标签之上。',
      ar: 'ركز تعليمه على التأمل الذاتي والتعاطف، معتبرًا الإنسانية أعمق من التصنيفات الظاهرة.',
      fr: 'Son enseignement valorisait la quête intérieure et l’empathie au-delà des étiquettes.',
      pt: 'Seu ensino priorizava autoconhecimento e empatia acima de rótulos externos.',
      de: 'Seine Lehre stellte Selbstsuche und Mitgefühl über äußere Etiketten.',
      ja: '彼の教えは自己探求と共感に重きを置き、外側の肩書きより人間性を大切にした。',
      ko: '그의 가르침은 자기 성찰과 공감을 중시하며 외적 꼬리표보다 인간애를 앞세웠다.'
    },
    signatureWorks: {
      hi: ['"सब लोक कय लालन की जात शंगसारे" — जाति और धर्म की सीमाओं पर सवाल', '"खांचार भितोर ओचिन पाखी" — जीवन और मन के रहस्य पर गीत', '"मिलन होबे कतो दिने" — आंतरिक सत्य की खोज'],
      es: ['«Shob Loke Koy Lalon Ki Jat Shongshare» — cuestiona etiquetas de casta y religión', '«Khachar Bhitor Ochin Pakhi» — explora el misterio de la vida', '«Milon Hobe Koto Dine» — reflexión baul sobre la verdad interior'],
      ru: ['«Все спрашивают о роде Лалона» — вопрос о кастах и ярлыках', '«Незнакомая птица в клетке» — о тайне жизни и ума', '«Когда же встреча?» — классическая песня баулов'],
      zh: ['《世人皆问拉隆何种出身》—质疑种姓与教派标签', '《笼中陌生鸟》—探索生命与心灵', '《何时相逢》—鲍尔经典哲思歌'],
      ar: ['«الكل يسأل ما أصل لالون» — مساءلة الطبقات والتصنيفات', '«طائر غريب داخل القفص» — عن سر الحياة والروح', '«متى يكون اللقاء» — أغنية باول كلاسيكية'],
      fr: ['« Shob Loke Koy Lalon Ki Jat Shongshare » — interroge castes et étiquettes', '« Khachar Bhitor Ochin Pakhi » — le mystère de la vie', '« Milon Hobe Koto Dine » — chant baul sur la vérité intérieure'],
      pt: ['«Shob Loke Koy Lalon Ki Jat Shongshare» — questiona castas e rótulos', '«Khachar Bhitor Ochin Pakhi» — mistério da vida e mente', '«Milon Hobe Koto Dine» — canto baul sobre verdade interior'],
      de: ['„Shob Loke Koy Lalon Ki Jat Shongshare“ — hinterfragt Kasten und Etiketten', '„Khachar Bhitor Ochin Pakhi“ — Geheimnis von Leben und Geist', '„Milon Hobe Koto Dine“ — klassisches Baul-Lied'],
      ja: ['「世間はラロンの出自を問う」—カーストや宗派の枠への問い', '「籠の中の知らない鳥」—命と心の不思議', '「いつ出会えるか」—バウルの古典歌'],
      ko: ['「사람들은 랄론의 출신을 묻네」—신분과 종교의 꼬리표 질문', '「새장 속 낯선 새」—삶과 마음의 신비', '「언제쯤 만나게 될까」—바울 고전 노래']
    },
    societalImpact: {
      hi: 'उन्होंने दिखाया कि गहरे दार्शनिक प्रश्न सरल ग्रामीण गीतों के ज़रिए भी लोगों तक पहुँच सकते हैं।',
      es: 'Mostró que las preguntas filosóficas profundas pueden viajar en melodías rurales sencillas.',
      ru: 'Он показал, что глубокая философия может жить в простых деревенских песнях.',
      zh: '他表明深邃的哲学追问也能借简朴的乡村歌谣流传。',
      ar: 'أظهر أن الأسئلة الفلسفية العميقة يمكن أن تصل عبر أغانٍ ريفية بسيطة.',
      fr: 'Il montra que la philosophie profonde peut vivre dans des chants ruraux simples.',
      pt: 'Mostrou que filosofia profunda pode viajar em canções simples do campo.',
      de: 'Er zeigte, dass tiefe Fragen auch durch einfache Dorflieder weiterleben können.',
      ja: '深い哲学の問いが素朴な村の歌を通じて伝わることを示した。',
      ko: '깊은 철학적 질문도 소박한 시골 노래로 세대를 넘어 전해질 수 있음을 보여주었다.'
    },
    lessonsLearned: {
      hi: ['प्राचीन विवरण अनिश्चित हों तो स्पष्ट बोलें, अनुमान को सच न बताएँ।', 'सरल शब्द भी पीढ़ियों तक गहरा संदेश पहुँचा सकते हैं।', 'पहचान से पहले करुणा और व्यवहार से व्यक्ति को समझें।'],
      es: ['Reconoce la incertidumbre histórica en lugar de inventar certezas.', 'Palabras simples pueden transmitir filosofía duradera.', 'Juzga por empatía y actos antes que por etiquetas.'],
      ru: ['Честно говорите о неясности ранних дат, не выдумывая факты.', 'Простые слова способны нести глубокую мысль сквозь века.', 'Судите по сочувствию и делам, а не по ярлыкам.'],
      zh: ['早年史料不明时要如实说明，切勿编造。', '朴素词句也能跨代传递深刻思想。', '先看同理心与行动，而非固守标签。'],
      ar: ['اعترف بعدم اليقين في السجلات القديمة بدل اختلاق حقائق.', 'الكلمات البسيطة قد تحمل فلسفة عميقة عبر الأجيال.', 'احكم بالتعاطف والفعل قبل التصنيفات.'],
      fr: ['Soyez transparent quand les dates anciennes sont incertaines.', 'Des mots simples portent une pensée durable.', 'Jugez par l’empathie et les actes avant les étiquettes.'],
      pt: ['Seja claro quando registros antigos são incertos.', 'Palavras simples carregam filosofia duradoura.', 'Avalie por empatia e atos antes de rótulos.'],
      de: ['Bleib ehrlich, wenn frühe Daten unsicher sind.', 'Einfache Worte tragen tiefe Gedanken über Generationen.', 'Bewerte Menschen nach Mitgefühl statt nach Etiketten.'],
      ja: ['古い記録が不確かなら正直に示し、事実を作らない。', '平易な言葉も世代を超えて深い思想を運ぶ。', '肩書きより共感と行いで人を見る。'],
      ko: ['오래된 기록이 불확실하면 솔직히 밝히고 지어내지 마라.', '쉬운 말도 세대를 넘어 깊은 생각을 전한다.', '꼬리표보다 공감과 행동으로 사람을 보라.']
    },
    relatedPeople: {
      hi: ['रवींद्रनाथ टैगोर', 'काज़ी नज़रुल इस्लाम'],
      es: ['Rabindranath Tagore', 'Kazi Nazrul Islam'],
      ru: ['Рабиндранат Тагор', 'Кази Назрул Ислам'],
      zh: ['泰戈尔', '卡齐·纳兹鲁尔·伊斯兰'],
      ar: ['رابندراناث طاغور', 'قاضي نذر الإسلام'],
      fr: ['Rabindranath Tagore', 'Kazi Nazrul Islam'],
      pt: ['Rabindranath Tagore', 'Kazi Nazrul Islam'],
      de: ['Rabindranath Tagore', 'Kazi Nazrul Islam'],
      ja: ['タゴール', 'カジ・ナズルル・イスラム'],
      ko: ['타고르', '카지 나즈룰 이슬람']
    },
    relatedBooks: {
      hi: ['लालन गीतिका'],
      es: ['Lalon Geetika'],
      ru: ['Лалон Гитика'],
      zh: ['《拉隆歌集》'],
      ar: ['لالون غيتيكا'],
      fr: ['Lalon Geetika'],
      pt: ['Lalon Geetika'],
      de: ['Lalon Geetika'],
      ja: ['『ラロン歌集』'],
      ko: ['『랄론 가곡집』']
    },
    relatedTopics: {
      hi: ['बाउल परंपरा', 'बांग्ला लोकसंगीत', 'मानवतावाद'],
      es: ['Tradición baul', 'Música folclórica bengalí', 'Humanismo'],
      ru: ['Традиция баулов', 'Бенгальская народная музыка', 'Гуманизм'],
      zh: ['鲍尔传统', '孟加拉民歌', '人道主义'],
      ar: ['تقاليد الباول', 'الموسيقى الشعبية البنغالية', 'الإنسانية'],
      fr: ['Tradition baul', 'Musique folklorique bengalie', 'Humanisme'],
      pt: ['Tradição baul', 'Música folclórica bengali', 'Humanismo'],
      de: ['Baul-Tradition', 'Bengalische Volksmusik', 'Humanismus'],
      ja: ['バウルの伝統', 'ベンガル民謡', 'ヒューマニズム'],
      ko: ['바울 전통', '벵골 민요', '인본주의']
    },
    timelineEvents: [
      { hi: 'प्रचलित मत के अनुसार अनुमानित जन्म (सटीक रिकॉर्ड नहीं)।', es: 'Nacimiento aproximado tradicional (sin registro exacto).', ru: 'Приблизительное рождение по традиции (точных записей нет).', zh: '传统估算生年（缺乏确切档案）。', ar: 'ميلاد تقريبي وفق الروايات (لا يوجد سجل مؤكد).', fr: 'Naissance approximative selon la tradition.', pt: 'Nascimento aproximado tradicional.', de: 'Ungefähre Geburt nach Überlieferung.', ja: '伝承に基づく推定生年（確実な記録なし）。', ko: '전승에 따른 추정 출생(정확한 기록 없음).' },
      { hi: 'कुश्तिया के छेँउड़िया में आखाड़ा स्थापित कर बाउल गीत रचे।', es: 'Estableció el akhra en Chheunriya, Kushtia y compuso canciones baul.', ru: 'Основал ашрам в Чхеунрии, Куштия, и слагал песни баулов.', zh: '在库什蒂亚的切温里亚建修道所并创作鲍尔歌谣。', ar: 'أسس مركزه في تشونريا بكوشتيا وألّف أغانيه الصوفية.', fr: 'Fonda l’akhra à Chheunriya (Kushtia) et composa ses chants.', pt: 'Estabeleceu o akhra em Chheunriya e compôs cantos baul.', de: 'Gründete das Akhra in Chheunriya und verfasste Baul-Lieder.', ja: 'クシュティアのチェウンリヤに道場を築き歌を作った。', ko: '쿠슈티아 체운리야에 아크라를 세우고 노래를 지었다.' },
      { hi: 'छेँउड़िया में निधन; बाद में टैगोर आदि ने उनके गीत संकलित किए।', es: 'Falleció en Chheunriya; Tagore ayudó luego a recopilar sus canciones.', ru: 'Умер в Чхеунрии; позднее Тагор помог собрать его песни.', zh: '在切温里亚辞世，后由泰戈尔等人整理传播。', ar: 'توفي في تشونريا، وساعد طاغور لاحقًا في جمع أغانيه.', fr: 'Mort à Chheunriya ; Tagore contribua à recueillir ses chants.', pt: 'Morreu em Chheunriya; Tagore ajudou a reunir seus cantos.', de: 'Starb in Chheunriya; Tagore half später beim Sammeln seiner Lieder.', ja: 'チェウンリヤで没し、後にタゴールらが歌を収集した。', ko: '체운리야에서 별세했고 훗날 타고르 등이 노래를 모았다.' }
    ]
  },

  'pers-sn-bose': {
    worldview: {
      hi: 'वे मानते थे कि विज्ञान केवल अंग्रेज़ी जानने वालों की चीज़ नहीं; मातृभाषा में पढ़ाने से समझ गहरी होती है।',
      es: 'Creía que la ciencia no pertenece solo a quienes hablan inglés; enseñar en la lengua materna profundiza el aprendizaje.',
      ru: 'Он считал, что наука не должна принадлежать лишь англоязычным; обучение на родном языке углубляет понимание.',
      zh: '他认为科学不应只属于懂英语的人，用母语教学才能让人真正理解。',
      ar: 'آمن بأن العلم ليس حكرًا على متقني الإنكليزية، وأن التدريس باللغة الأم يعمق الفهم.',
      fr: 'Il pensait que la science ne doit pas être réservée aux anglophones : la langue maternelle aide à mieux comprendre.',
      pt: 'Acreditava que ciência não pertence só a quem fala inglês; ensinar na língua materna aprofunda o entendimento.',
      de: 'Er meinte, Wissenschaft gehöre nicht nur Englischsprachigen; Unterricht in der Muttersprache vertieft das Verständnis.',
      ja: '科学は英語話者だけのものではなく、母語で学ぶことで理解が深まると考えた。',
      ko: '과학은 영어 사용자만의 것이 아니며 모국어로 가르칠 때 이해가 깊어진다고 믿었다.'
    },
    signatureWorks: {
      hi: ['"प्लांक्स लॉ एंड द लाइट क्वांटम हाइपोथिसिस" (1924) — चार पृष्ठों का मूल शोधपत्र', 'बोस-आइंस्टीन सांख्यिकी', 'बोस-आइंस्टीन कंडनसेट की भविष्यवाणी'],
      es: ['«Planck’s Law and the Light Quantum Hypothesis» (1924)', 'Estadística de Bose-Einstein', 'Predicción del condensado de Bose-Einstein'],
      ru: ['«Закон Планка и гипотеза световых квантов» (1924)', 'Статистика Бозе — Эйнштейна', 'Предсказание конденсата Бозе — Эйнштейна'],
      zh: ['《普朗克定律与光量子假说》（1924）—四页奠基论文', '玻色-爱因斯坦统计', '玻色-爱因斯坦凝聚态预言'],
      ar: ['ورقة «قانون بلانك وفرضية كمّ الضوء» (1924)', 'إحصاء بوز-أينشتاين', 'التنبؤ بمكثف بوز-أينشتاين'],
      fr: ['« Planck’s Law and the Light Quantum Hypothesis » (1924)', 'Statistique de Bose-Einstein', 'Prédiction du condensat de Bose-Einstein'],
      pt: ['«Planck’s Law and the Light Quantum Hypothesis» (1924)', 'Estatística de Bose-Einstein', 'Previsão do condensado de Bose-Einstein'],
      de: ['„Plancks Gesetz und Lichtquantenhypothese“ (1924)', 'Bose-Einstein-Statistik', 'Vorhersage des Bose-Einstein-Kondensats'],
      ja: ['「プランクの法則と光量子仮説」（1924）', 'ボース＝アインシュタイン統計', 'ボース＝アインシュタイン凝縮の予言'],
      ko: ['「플랑크 법칙과 광양자 가설」(1924)', '보스-아인슈타인 통계', '보스-아인슈타인 응축 예측']
    },
    societalImpact: {
      hi: 'लेज़र और हिग्स बोसोन जैसी आधुनिक तकनीकें और खोजें सीधे बोस-आइंस्टीन सांख्यिकी पर टिकी हैं।',
      es: 'Tecnologías como el láser y hitos como el bosón de Higgs dependen directamente de su estadística.',
      ru: 'Лазеры и исследования бозона Хиггса напрямую опираются на статистику Бозе — Эйнштейна.',
      zh: '激光技术与希格斯玻色子等里程碑发现都直接依赖玻色-爱因斯坦统计。',
      ar: 'تعتمد تقنيات الليزر واكتشاف بوزون هيغز مباشرة على إحصاء بوز-أينشتاين.',
      fr: 'Les lasers et la recherche sur le boson de Higgs reposent sur la statistique de Bose-Einstein.',
      pt: 'Lasers e descobertas como o bóson de Higgs dependem da estatística de Bose-Einstein.',
      de: 'Laser und die Erforschung des Higgs-Bosons stützen sich direkt auf seine Statistik.',
      ja: 'レーザーやヒッグス粒子のような現代の成果はボース＝アインシュタイン統計に基づく。',
      ko: '레이저와 힉스 보손 같은 현대 기술과 발견은 보스-아인슈타인 통계에 기반한다.'
    },
    lessonsLearned: {
      hi: ['एक छोटा और स्पष्ट विचार पूरे विज्ञान की दिशा बदल सकता है।', 'स्थानीय रास्ते बंद हों तो निष्पक्ष विशेषज्ञों तक अपना काम पहुँचाने का साहस रखें।', 'मातृभाषा में कठिन विज्ञान समझाने से अवसर बढ़ते हैं।'],
      es: ['Una idea breve y clara puede cambiar todo un campo científico.', 'Cuando se cierran puertas locales, acude a pares dispuestos a leer con rigor.', 'Explicar ciencia en la lengua materna amplía oportunidades.'],
      ru: ['Короткая и ясная идея способна сдвинуть целую науку.', 'Если закрываются местные двери, ищите справедливых коллег.', 'Наука на родном языке расширяет круг учеников.'],
      zh: ['简短清晰的洞见也能改变整个学科。', '本地受阻时，要敢于把成果寄给公正的同行。', '用母语讲解科学能让更多人受益。'],
      ar: ['فكرة موجزة وواضحة قد تغير مسار علم بأكمله.', 'عندما تُغلق الأبواب محليًا، ابحث عن نظراء منصفين.', 'تبسيط العلم باللغة الأم يوسع الفرص.'],
      fr: ['Une idée brève et claire peut orienter toute une science.', 'Si les portes locales se ferment, osez écrire aux pairs compétents.', 'Expliquer la science dans sa langue élargit l’accès.'],
      pt: ['Uma ideia curta e clara pode mudar uma área inteira.', 'Se portas locais fecham, busque pares justos.', 'Ensinar ciência na língua materna amplia oportunidades.'],
      de: ['Eine klare, kurze Idee kann ein ganzes Fach verändern.', 'Wenn lokale Wege stocken, wende dich an faire Fachleute.', 'Wissenschaft in der Muttersprache eröffnet mehr Chancen.'],
      ja: ['短く明快な着想でも科学全体の流れを変えられる。', '地元で道が閉ざされても正当に読む仲間へ届ける勇気を持とう。', '母語で難しい科学を語ることは機会を広げる。'],
      ko: ['짧고 명쾌한 생각도 학문 전체를 바꿀 수 있다.', '지역의 문이 닫혀도 공정한 동료에게 전할 용기를 가져라.', '모국어로 과학을 설명하면 기회가 넓어진다.']
    },
    relatedPeople: {
      hi: ['अल्बर्ट आइंस्टीन', 'जगदीशचंद्र बोस'],
      es: ['Albert Einstein', 'Jagadish Chandra Bose'],
      ru: ['Альберт Эйнштейн', 'Джагадиш Чандра Боше'],
      zh: ['阿尔伯特·爱因斯坦', '贾加迪什·钱德拉·博斯'],
      ar: ['ألبرت أينشتاين', 'جاغاديش تشاندرا بوس'],
      fr: ['Albert Einstein', 'Jagadish Chandra Bose'],
      pt: ['Albert Einstein', 'Jagadish Chandra Bose'],
      de: ['Albert Einstein', 'Jagadish Chandra Bose'],
      ja: ['アルベルト・アインシュタイン', 'ジャガディッシュ・チャンドラ・ボース'],
      ko: ['알베르트 아인슈타인', '자가디시 찬드라 보스']
    },
    relatedBooks: {
      hi: ['संकलित वैज्ञानिक और बांग्ला निबंध'],
      es: ['Ensayos científicos y bengalíes reunidos'],
      ru: ['Собрание научных и бенгальских статей'],
      zh: ['《科学及孟加拉语论文集》'],
      ar: ['مختارات المقالات العلمية والبنغالية'],
      fr: ['Essais scientifiques et bengalis choisis'],
      pt: ['Ensaios científicos e bengalis reunidos'],
      de: ['Gesammelte wissenschaftliche und bengalische Schriften'],
      ja: ['『科学・ベンガル語論集』'],
      ko: ['『과학·벵골어 에세이 선집』']
    },
    relatedTopics: {
      hi: ['क्वांटम यांत्रिकी', 'बोसॉन कण', 'ढाका विश्वविद्यालय'],
      es: ['Mecánica cuántica', 'Bosones', 'Universidad de Daca'],
      ru: ['Квантовая механика', 'Бозоны', 'Университет Дакки'],
      zh: ['量子力学', '玻色子', '达卡大学'],
      ar: ['ميكانيكا الكم', 'البوزونات', 'جامعة دكا'],
      fr: ['Mécanique quantique', 'Bosons', 'Université de Dacca'],
      pt: ['Mecânica quântica', 'Bósons', 'Universidade de Daca'],
      de: ['Quantenmechanik', 'Bosonen', 'Universität Dhaka'],
      ja: ['量子力学', 'ボソン', 'ダッカ大学'],
      ko: ['양자역학', '보손', '다카 대학']
    },
    timelineEvents: [
      { hi: '1 जनवरी को कोलकाता में जन्म।', es: 'Nació en Calcuta el 1 de enero.', ru: 'Родился в Калькутте 1 января.', zh: '1月1日生于加尔各答。', ar: 'وُلد في كلكتا في 1 يناير.', fr: 'Naissance à Calcutta le 1er janvier.', pt: 'Nasceu em Calcutá em 1º de janeiro.', de: 'Geboren am 1. Januar in Kalkutta.', ja: '1月1日コルカタで誕生。', ko: '1월 1일 콜카타에서 출생.' },
      { hi: 'ढाका विश्वविद्यालय से जुड़े।', es: 'Se incorporó a la Universidad de Daca.', ru: 'Поступил на работу в Университет Дакки.', zh: '加入达卡大学任教。', ar: 'التحق بجامعة دكا.', fr: 'Rejoignit l’université de Dacca.', pt: 'Ingressou na Universidade de Daca.', de: 'Ging an die Universität Dhaka.', ja: 'ダッカ大学に赴任。', ko: '다카 대학 부임.' },
      { hi: '1924 का शोधपत्र आइंस्टीन को भेजा और जर्मन में छपा।', es: 'Envió su artículo a Einstein y se publicó en alemán.', ru: 'Отправил статью Эйнштейну; вышла на немецком.', zh: '将1924年论文寄给爱因斯坦并以德文发表。', ar: 'أرسل ورقته لأينشتاين ونُشرت بالألمانية.', fr: 'Article envoyé à Einstein et publié en allemand.', pt: 'Enviou artigo a Einstein; publicado em alemão.', de: 'Schickte den Aufsatz an Einstein; erschien auf Deutsch.', ja: '論文をアインシュタインに送り独訳で発表。', ko: '논문을 아인슈타인에게 보내 독일어로 발표.' },
      { hi: 'पद्म विभूषण सम्मान मिला।', es: 'Recibió el Padma Vibhushan.', ru: 'Награждён Падма Вибхушан.', zh: '获颁莲花赐勋章。', ar: 'مُنح وسام بادما فيبوشان.', fr: 'Reçut le Padma Vibhushan.', pt: 'Recebeu o Padma Vibhushan.', de: 'Erhielt den Padma Vibhushan.', ja: 'パドマ・ヴィブーシャンを受章。', ko: '파드마 비부샨 수훈.' },
      { hi: 'रॉयल सोसाइटी के फेलो चुने गए।', es: 'Elegido miembro de la Royal Society.', ru: 'Избран членом Лондонского королевского общества.', zh: '当选英国皇家学会会士。', ar: 'انتُخب زميلًا للجمعية الملكية.', fr: 'Élu membre de la Royal Society.', pt: 'Eleito membro da Royal Society.', de: 'Zum Fellow der Royal Society gewählt.', ja: '王立協会フェローに選出。', ko: '왕립학회 회원 선출.' },
      { hi: '4 फरवरी को कोलकाता में निधन।', es: 'Murió en Calcuta el 4 de febrero.', ru: 'Умер в Калькутте 4 февраля.', zh: '2月4日在加尔各答逝世。', ar: 'توفي في كلكتا في 4 فبراير.', fr: 'Décès à Calcutta le 4 février.', pt: 'Morreu em Calcutá em 4 de fevereiro.', de: 'Starb am 4. Februar in Kalkutta.', ja: '2月4日コルカタで死去。', ko: '2월 4일 콜카타에서 별세.' }
    ]
  },

  'pers-satyajit-ray': {
    worldview: {
      hi: 'शोरगुल भरे नाटकीयपन के बजाय वे शांत भाव, प्राकृतिक रोशनी और रोज़मर्रा के मौन में मानवीय संवेदना खोजते थे।',
      es: 'En lugar de melodrama ruidoso, confió en gestos suaves, luz natural y silencios cotidianos.',
      ru: 'Вместо громкой мелодрамы он доверял тихим жестам, естественному свету и паузам.',
      zh: '他不靠夸张煽情，而是借细微表情、自然光与日常沉默传达情感。',
      ar: 'بدل الميلودراما الصاخبة، اعتمد على الإيماءات الهادئة والضوء الطبيعي والصمت اليومي.',
      fr: 'Plutôt que le mélodrame, il privilégiait les gestes sobres, la lumière naturelle et le silence.',
      pt: 'Em vez de melodrama, confiava em gestos quietos, luz natural e silêncios do cotidiano.',
      de: 'Statt lautem Melodram vertraute er leisen Gesten, natürlichem Licht und Stille.',
      ja: '大げさな演出ではなく、静かな仕草・自然光・日常の沈黙に感情を託した。',
      ko: '요란한 신파 대신 조용한 몸짓과 자연광, 일상의 침묵에 감정을 담았다.'
    },
    signatureWorks: {
      hi: ['पाथेर पांचाली (1955), अपराजितो (1956), अपुर संसार (1959) — अपू त्रयी', 'चारुलता (1964) और गोपी गाइन बाघा बाइन (1969)', 'फेलूदा जासूसी कहानियाँ और प्रोफेसर शंकू विज्ञान-कथाएँ'],
      es: ['Pather Panchali (1955), Aparajito (1956), Apur Sansar (1959) — Trilogía de Apu', 'Charulata (1964) y Goopy Gyne Bagha Byne (1969)', 'Relatos de Feluda y ciencia ficción de Profesor Shonku'],
      ru: ['Трилогия об Апу: «Песнь дороги» (1955), «Непокорённый» (1956), «Мир Апу» (1959)', '«Чарулата» (1964) и «Гупи поёт, Багха танцует» (1969)', 'Рассказы о Фелуде и профессоре Шонку'],
      zh: ['阿普三部曲：《大地之歌》（1955）、《大河之歌》（1956）、《大树之歌》（1959）', '《孤独的妻子》（1964）等', '费卢达侦探与桑库教授科幻故事'],
      ar: ['ثلاثية أبو: باثر بانشالي (1955) وأباراجيتو (1956) وأبور سانسار (1959)', 'شارولاتا (1964) وغوبي غاين باغا باين (1969)', 'قصص فيلودا والبروفيسور شونكو'],
      fr: ['Trilogie d’Apu : La Complainte du sentier (1955), L’Invaincu (1956), Le Monde d’Apu (1959)', 'Charulata (1964) et Goopy Gyne Bagha Byne (1969)', 'Récits de Feluda et du professeur Shonku'],
      pt: ['Trilogia de Apu (1955–1959)', 'Charulata (1964) e Goopy Gyne Bagha Byne (1969)', 'Contos de Feluda e Professor Shonku'],
      de: ['Apu-Trilogie (1955–1959)', 'Charulata (1964) und Goopy Gyne Bagha Byne (1969)', 'Feluda-Krimis und Professor-Shonku-Geschichten'],
      ja: ['アプー三部作（1955–1959）', '『チャルラータ』（1964）と『グーピーとバガ』（1969）', '探偵フェルダとションク教授の物語'],
      ko: ['아푸 3부작(1955–1959)', '『차룰라타』(1964)와 『구피와 바가』(1969)', '탐정 펠루다와 숀쿠 교수 이야기']
    },
    societalImpact: {
      hi: '"पाथेर पांचाली" ने दुनिया को दिखाया कि ईमानदार कहानी भारी बजट से कहीं अधिक प्रभावी होती है।',
      es: 'Pather Panchali demostró al cine mundial que una historia honesta pesa más que un gran presupuesto.',
      ru: '«Песнь дороги» показала миру, что честная история важнее огромного бюджета.',
      zh: '《大地之歌》让世界电影人看到：真诚的故事远胜巨额预算。',
      ar: 'أثبت «باثر بانشالي» للسينما العالمية أن الصدق القصصي أقوى من الميزانيات الضخمة.',
      fr: 'Pather Panchali montra qu’un récit sincère pèse plus lourd qu’un énorme budget.',
      pt: 'Pather Panchali mostrou que uma história honesta supera grandes orçamentos.',
      de: 'Pather Panchali zeigte weltweit, dass ehrliches Erzählen größer wirkt als hohe Budgets.',
      ja: '『大地のうた』は誠実な物語が巨額の予算に勝ることを世界へ示した。',
      ko: '『길의 노래』는 정직한 이야기가 거대한 제작비보다 강하다는 점을 세계에 보여주었다.'
    },
    lessonsLearned: {
      hi: ['ईमानदार अवलोकन महँगे तामझाम से बेहतर काम कर सकता है।', 'लेखन, डिज़ाइन और निर्देशन में स्थिर साधना अलग पहचान बनाती है।', 'शांत पेशेवर रवैया आलोचना को गरिमा से संभालता है।'],
      es: ['La observación honesta supera al lujo de producción.', 'Cuidar guion, diseño y dirección crea una voz propia.', 'La calma profesional afronta la crítica con dignidad.'],
      ru: ['Честное наблюдение сильнее дорогого лоска.', 'Тщательная работа над текстом, дизайном и режиссурой рождает свой стиль.', 'Спокойствие помогает достойно встречать критику.'],
      zh: ['真诚观察比昂贵包装更有力量。', '在写作、设计与导演上的持续打磨塑造独特风格。', '冷静专业能让创作者从容面对批评。'],
      ar: ['الملاحظة الصادقة أقوى من البهرجة المكلفة.', 'إتقان الكتابة والتصميم والإخراج يصنع صوتًا مميزًا.', 'الهدوء المهني يواجه النقد برقي.'],
      fr: ['L’observation sincère dépasse le faste coûteux.', 'Le soin porté à l’écriture, au dessin et à la mise en scène forge une voix.', 'Le calme professionnel répond dignement à la critique.'],
      pt: ['Observação honesta supera luxo caro.', 'Dedicação a roteiro, arte e direção cria identidade própria.', 'Serenidade profissional lida bem com críticas.'],
      de: ['Ehrliche Beobachtung wirkt stärker als teurer Glanz.', 'Sorgfalt in Text, Design und Regie formt eine eigene Handschrift.', 'Ruhige Professionalität begegnet Kritik mit Würde.'],
      ja: ['誠実な観察は高価な装飾より力強い。', '脚本・デザイン・演出の積み重ねが独自の声を作る。', '落ち着いた専門姿勢が批判を品位ある形で受け止める。'],
      ko: ['정직한 관찰이 비싼 포장보다 강하다.', '글·디자인·연출의 꾸준한 공이 고유한 색깔을 만든다.', '차분한 태도가 비판을 품위 있게 다룬다.']
    },
    relatedPeople: {
      hi: ['रवींद्रनाथ टैगोर'],
      es: ['Rabindranath Tagore'],
      ru: ['Рабиндранат Тагор'],
      zh: ['泰戈尔'],
      ar: ['رابندراناث طاغور'],
      fr: ['Rabindranath Tagore'],
      pt: ['Rabindranath Tagore'],
      de: ['Rabindranath Tagore'],
      ja: ['タゴール'],
      ko: ['타고르']
    },
    relatedBooks: {
      hi: ['पाथेर पांचाली (विभूतिभूषण)', 'फेलूदा कहानियाँ', 'प्रोफेसर शंकू'],
      es: ['Pather Panchali (Bibhutibhushan)', 'Relatos de Feluda', 'Profesor Shonku'],
      ru: ['Песнь дороги (Бибхутибхушан)', 'Рассказы о Фелуде', 'Профессор Шонку'],
      zh: ['《大地之歌》（原著）', '《费卢达探案》', '《桑库教授》'],
      ar: ['باثر بانشالي', 'قصص فيلودا', 'البروفيسور شونكو'],
      fr: ['Pather Panchali (Bibhutibhushan)', 'Aventures de Feluda', 'Professeur Shonku'],
      pt: ['Pather Panchali (Bibhutibhushan)', 'Contos de Feluda', 'Professor Shonku'],
      de: ['Pather Panchali (Bibhutibhushan)', 'Feluda-Geschichten', 'Professor Shonku'],
      ja: ['『大地のうた』（原作）', '『フェルダ探偵シリーズ』', '『ションク教授』'],
      ko: ['『길의 노래』(원작)', '『펠루다 시리즈』', '『숀쿠 교수』']
    },
    relatedTopics: {
      hi: ['बांग्ला सिनेमा', 'अपू त्रयी', 'बांग्ला कथा-साहित्य'],
      es: ['Cine bengalí', 'Trilogía de Apu', 'Ficción bengalí'],
      ru: ['Бенгальское кино', 'Трилогия об Апу', 'Бенгальская проза'],
      zh: ['孟加拉电影', '阿普三部曲', '孟加拉小说'],
      ar: ['السينما البنغالية', 'ثلاثية أبو', 'الأدب البنغالي'],
      fr: ['Cinéma bengali', 'Trilogie d’Apu', 'Fiction bengalie'],
      pt: ['Cinema bengali', 'Trilogia de Apu', 'Ficção bengali'],
      de: ['Bengalisches Kino', 'Apu-Trilogie', 'Bengalische Literatur'],
      ja: ['ベンガル映画', 'アプー三部作', 'ベンガル文学'],
      ko: ['벵골 영화', '아푸 3부작', '벵골 소설']
    },
    timelineEvents: [
      { hi: '2 मई को कोलकाता में जन्म।', es: 'Nació en Calcuta el 2 de mayo.', ru: 'Родился в Калькутте 2 мая.', zh: '5月2日生于加尔各答。', ar: 'وُلد في كلكتا في 2 مايو.', fr: 'Naissance à Calcutta le 2 mai.', pt: 'Nasceu em Calcutá em 2 de maio.', de: 'Geboren am 2. Mai in Kalkutta.', ja: '5月2日コルカタで誕生。', ko: '5월 2일 콜카타에서 출생.' },
      { hi: '"पाथेर पांचाली" प्रदर्शित हुई।', es: 'Se estrenó Pather Panchali.', ru: 'Вышла «Песнь дороги».', zh: '《大地之歌》上映。', ar: 'عُرض فيلم باثر بانشالي.', fr: 'Sortie de Pather Panchali.', pt: 'Estreou Pather Panchali.', de: 'Pather Panchali erschien.', ja: '『大地のうた』公開。', ko: '『길의 노래』 개봉.' },
      { hi: 'कान्स में "बेस्ट ह्यूमन डॉक्यूमेंट" पुरस्कार मिला।', es: 'Ganó el premio al Mejor Documento Humano en Cannes.', ru: 'Получил приз Каннского фестиваля.', zh: '获戛纳最佳人类文献奖。', ar: 'فاز بجائزة أفضل وثيقة إنسانية في كان.', fr: 'Prix du document humain à Cannes.', pt: 'Venceu prêmio em Cannes.', de: 'Erhielt den Preis in Cannes.', ja: 'カンヌ映画祭で人間記録賞を受賞。', ko: '칸 영화제 최우수 인간기록상 수상.' },
      { hi: '"अपुर संसार" से अपू त्रयी पूरी हुई।', es: 'Completó la Trilogía de Apu con Apur Sansar.', ru: 'Завершил трилогию об Апу фильмом «Мир Апу».', zh: '以《大树之歌》完成阿普三部曲。', ar: 'أتم ثلاثية أبو بفيلم أبور سانسار.', fr: 'Acheva la Trilogie d’Apu avec Le Monde d’Apu.', pt: 'Concluiu a Trilogia de Apu.', de: 'Schloss die Apu-Trilogie mit Apur Sansar ab.', ja: '『大樹のうた』で三部作を完結。', ko: '『아푸의 세계』로 3부작 완결.' },
      { hi: 'मानद ऑस्कर और भारत रत्न मिला; 23 अप्रैल को निधन।', es: 'Recibió Óscar honorífico y Bharat Ratna; falleció el 23 de abril.', ru: 'Получил почётный «Оскар» и Бхарат Ратна; умер 23 апреля.', zh: '获奥斯卡终身成就奖与印度国宝勋章；4月23日逝世。', ar: 'نال الأوسكار الفخري وبهارات راتنا وتوفي في 23 أبريل.', fr: 'Oscar d’honneur et Bharat Ratna ; décès le 23 avril.', pt: 'Recebeu Oscar honorário e Bharat Ratna; morreu em 23 de abril.', de: 'Ehrenoscar und Bharat Ratna; starb am 23. April.', ja: 'アカデミー名誉賞・バーラト・ラトナ受章、4月23日死去。', ko: '아카데미 공로상과 바라트 라트나 수상, 4월 23일 별세.' }
    ]
  }
};
