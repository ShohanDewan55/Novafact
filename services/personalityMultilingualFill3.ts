import type { PersonalityMultilingualFill } from './personalityMultilingualFill1';

/**
 * Adds the 10 remaining languages (hi, es, ru, zh, ar, fr, pt, de, ja, ko)
 * for Batch 3 personalities (7 thinkers & writers) so zero sections disappear in non-bn/en views.
 */
export const MULTILINGUAL_FILL_BATCH_3: Record<string, PersonalityMultilingualFill> = {
  'pers-socrates': {
    worldview: {
      hi: 'अपने ज्ञान की सीमा पहचानना ही ईमानदार सीख की शुरुआत है।',
      es: 'Reconocer los límites del propio conocimiento es el comienzo del aprendizaje honesto.',
      ru: 'Признание границ своих знаний — начало честного обучения.',
      zh: '承认自身知识的局限，才是诚实学习的开始。',
      ar: 'إدراك حدود معرفتك هو بداية التعلم الصادق.',
      fr: 'Reconnaître les limites de son savoir est le début d’un vrai apprentissage.',
      pt: 'Reconhecer os limites do próprio saber é o início do aprendizado honesto.',
      de: 'Die Grenzen des eigenen Wissens zu erkennen ist der Anfang ehrlichen Lernens.',
      ja: '自分の知識の限界を認めることが誠実な学びの始まりである。',
      ko: '자신의 앎의 한계를 아는 것이 정직한 배움의 시작이다.'
    },
    societalImpact: {
      hi: 'प्लेटो और अरस्तू के माध्यम से उनकी प्रश्न-पद्धति ने कक्षाओं, कानून और दर्शन को आकार दिया।',
      es: 'A través de Platón y Aristóteles, su método de preguntas marcó la educación, el derecho y la filosofía.',
      ru: 'Через Платона и Аристотеля его метод вопросов повлиял на образование, право и философию.',
      zh: '通过柏拉图与亚里士多德，他的追问精神塑造了全球课堂、法律与哲学。',
      ar: 'عبر أفلاطون وأرسطو، شكّل أسلوبه في السؤال التعليم والقانون والفلسفة.',
      fr: 'Par Platon et Aristote, sa méthode de questionnement influença l’école, le droit et la philosophie.',
      pt: 'Por Platão e Aristóteles, seu método de perguntas moldou escolas, direito e filosofia.',
      de: 'Über Platon und Aristoteles prägte seine Fragekunst Schulen, Recht und Philosophie.',
      ja: 'プラトンとアリストテレスを通じて、彼の問答は教育・法・哲学に影響を与えた。',
      ko: '플라톤과 아리스토텔레스를 거쳐 그의 질문법은 교육과 법, 철학에 영향을 주었다.'
    },
    lessonsLearned: {
      hi: ['धैर्य से पूछे गए प्रश्न तेज़ बहस से बेहतर कमियाँ उजागर करते हैं।', 'जो नहीं पता उसे स्वीकारना कमज़ोरी नहीं, ईमानदारी है।'],
      es: ['Las preguntas pacientes detectan fallos mejor que las discusiones ruidosas.', 'Admitir lo que no sabes es honestidad, no debilidad.'],
      ru: ['Терпеливые вопросы лучше громких споров выявляют ошибки.', 'Признавать незнание — честно, а не слабо.'],
      zh: ['耐心提问比大声争吵更能发现漏洞。', '承认未知是诚实，而非软弱。'],
      ar: ['الأسئلة الصبورة تكشف الأخطاء أفضل من الجدال الصاخب.', 'الاعتراف بما لا تعرفه صدق لا ضعف.'],
      fr: ['Des questions calmes révèlent mieux les failles que les cris.', 'Admettre son ignorance est honnête, pas faible.'],
      pt: ['Perguntas pacientes revelam falhas melhor que brigas.', 'Admitir não saber é honestidade, não fraqueza.'],
      de: ['Ruhige Fragen finden Fehler besser als lauter Streit.', 'Nichtwissen zuzugeben ist ehrlich, nicht schwach.'],
      ja: ['冷静な問いは激しい議論より矛盾を見つける。', '知らないと認めることは弱さではなく誠実さだ。'],
      ko: ['차분한 질문이 거친 논쟁보다 허점을 잘 드러낸다.', '모른다고 인정하는 것은 약함이 아니라 정직함이다.']
    },
    relatedPeople: {
      hi: ['प्लेटो', 'अरस्तू'],
      es: ['Platón', 'Aristóteles'],
      ru: ['Платон', 'Аристотель'],
      zh: ['柏拉图', '亚里士多德'],
      ar: ['أفلاطون', 'أرسطو'],
      fr: ['Platon', 'Aristote'],
      pt: ['Platão', 'Aristóteles'],
      de: ['Platon', 'Aristoteles'],
      ja: ['プラトン', 'アリストテレス'],
      ko: ['플라톤', '아리스토텔레스']
    },
    relatedTopics: {
      hi: ['प्राचीन यूनानी दर्शन', 'तर्कशास्त्र', 'नीतिशास्त्र'],
      es: ['Filosofía griega antigua', 'Lógica', 'Ética'],
      ru: ['Древнегреческая философия', 'Логика', 'Этика'],
      zh: ['古希腊哲学', '逻辑学', '伦理学'],
      ar: ['الفلسفة اليونانية القديمة', 'المنطق', 'الأخلاق'],
      fr: ['Philosophie grecque antique', 'Logique', 'Éthique'],
      pt: ['Filosofia grega antiga', 'Lógica', 'Ética'],
      de: ['Antike griechische Philosophie', 'Logik', 'Ethik'],
      ja: ['古代ギリシャ哲学', '論理学', '倫理学'],
      ko: ['고대 그리스 철학', '논리학', '윤리학']
    },
    timelineEvents: [
      { hi: 'एथेंस में जन्म (लगभग 470/469 ई.पू.)।', es: 'Nació en Atenas (c. 470/469 a. C.).', ru: 'Родился в Афинах (ок. 470/469 до н. э.).', zh: '生于雅典（约公元前470/469年）。', ar: 'وُلد في أثينا (نحو 470/469 ق.م).', fr: 'Naissance à Athènes (v. 470/469 av. J.-C.).', pt: 'Nasceu em Atenas (c. 470/469 a.C.).', de: 'Geboren in Athen (ca. 470/469 v. Chr.).', ja: 'アテネで誕生（前470/469年頃）。', ko: '아테네에서 출생(기원전 470/469년경).' },
      { hi: 'एरिस्टोफेनिस के नाटक "द क्लाउड्स" में व्यंग्य का पात्र बने।', es: 'Satirizado en la comedia Las nubes de Aristófanes.', ru: 'Высмеян в комедии Аристофана «Облака».', zh: '在阿里斯托芬喜剧《云》中被讽刺。', ar: 'سُخر منه في مسرحية «السحب» لأريستوفانيس.', fr: 'Parodié dans Les Nuées d’Aristophane.', pt: 'Satirizado na peça As Nuvens, de Aristófanes.', de: 'In Aristophanes’ Komödie Die Wolken verspottet.', ja: 'アリストファネスの喜劇『雲』で風刺された。', ko: '아리스토파네스의 희극 『구름』에서 풍자됨.' },
      { hi: 'मुकदमा, दोषसिद्धि और हेमलॉक विष से मृत्युदंड।', es: 'Juzgado, condenado y ejecutado con cicuta.', ru: 'Осуждён и казнён ядом цикуты.', zh: '受审定罪并被处以饮毒芹汁死刑。', ar: 'حوكم وأُدين وأُعدم بالسم.', fr: 'Jugé, condamné et exécuté par la ciguë.', pt: 'Julgado, condenado e executado com cicuta.', de: 'Verurteilt und durch Schierling hingerichtet.', ja: '裁判で有罪となり毒杯で処刑された。', ko: '재판에서 유죄 판결 후 독배로 처형됨.' }
    ]
  },

  'pers-plato': {
    worldview: {
      hi: 'दैनिक दिखावा बदलता रहता है, लेकिन न्याय और तर्क के स्थायी सिद्धांत खोजने योग्य हैं।',
      es: 'Las apariencias cambian sin cesar, pero principios firmes de justicia y razón merecen buscarse.',
      ru: 'Видимость постоянно меняется, но устойчивые принципы справедливости и разума стоит искать.',
      zh: '日常表象不断变化，但正义与理性的恒常原则仍值得追寻。',
      ar: 'المظاهر اليومية تتبدل باستمرار، لكن مبادئ العدالة والعقل الثابتة تستحق البحث.',
      fr: 'Les apparences changent sans cesse, mais la justice et la raison restent dignes de quête.',
      pt: 'Aparências mudam sempre, mas princípios firmes de justiça e razão valem a busca.',
      de: 'Äußerer Schein wechselt ständig, doch feste Maßstäbe für Gerechtigkeit lohnen die Suche.',
      ja: '日常の見かけは移ろうが、正義と理性の確かな原則は探す価値がある。',
      ko: '일상의 겉모습은 계속 바뀌지만 정의와 이성의 원칙은 찾을 가치가 있다.'
    },
    signatureWorks: {
      hi: ['द रिपब्लिक', 'सिंपोज़ियम', 'अपोलॉजी और फीडो'],
      es: ['La República', 'El Banquete', 'Apología y Fedón'],
      ru: ['«Государство»', '«Пир»', '«Апология» и «Федон»'],
      zh: ['《理想国》', '《会饮篇》', '《申辩篇》与《斐多篇》'],
      ar: ['الجمهورية', 'المأدبة', 'الدفاع وفيدون'],
      fr: ['La République', 'Le Banquet', 'Apologie et Phédon'],
      pt: ['A República', 'O Banquete', 'Apologia e Fédon'],
      de: ['Der Staat', 'Symposion', 'Apologie und Phaidon'],
      ja: ['『国家』', '『饗宴』', '『弁明』と『パイドン』'],
      ko: ['『국가』', '『향연』', '『변명』과 『파이돈』']
    },
    societalImpact: {
      hi: 'उनकी अकादमी ने संगठित उच्च शिक्षा की परंपरा को प्रेरित किया।',
      es: 'Su Academia ayudó a inspirar la tradición de la educación superior estructurada.',
      ru: 'Академия помогла вдохновить традицию высшего образования.',
      zh: '柏拉图学园启发了有组织高等教育的传统。',
      ar: 'أسهمت الأكاديمية في إلهام تقليد التعليم العالي المنظم.',
      fr: 'L’Académie inspira la tradition de l’enseignement supérieur organisé.',
      pt: 'A Academia inspirou a tradição do ensino superior organizado.',
      de: 'Die Akademie prägte die Tradition strukturierter Hochschulen.',
      ja: 'アカデメイアは体系的な高等教育の伝統を促した。',
      ko: '아카데메이아는 체계적 고등교육의 전통에 영감을 주었다.'
    },
    lessonsLearned: {
      hi: ['सतही धारणाओं को अंतिम सच मानने से पहले सवाल पूछें।', 'क्लासिक विचारकों को भी आलोचनात्मक दृष्टि से पढ़ें।'],
      es: ['Cuestiona las primeras impresiones antes de darlas por ciertas.', 'Lee a los clásicos con sentido crítico, separando aciertos y fallos.'],
      ru: ['Подвергайте сомнению первые впечатления.', 'Читайте классиков критически, отделяя ценные мысли от ошибок.'],
      zh: ['不要把表面印象直接当作最终真理。', '批判性地阅读经典，区分洞见与局限。'],
      ar: ['سائل الانطباعات السطحية قبل اعتبارها حقيقة نهائية.', 'اقرأ الكلاسيكيات بعين ناقدة تفصل الصواب عن القصور.'],
      fr: ['Interrogez les apparences avant d’y voir la vérité.', 'Lisez les classiques avec recul, sans ignorer leurs failles.'],
      pt: ['Questione impressões superficiais antes de aceitá-las.', 'Leia clássicos criticamente, separando acertos e falhas.'],
      de: ['Hinterfrage erste Eindrücke, bevor du ihnen traust.', 'Lies Klassiker kritisch und trenne Einsicht von Fehlern.'],
      ja: ['表面の印象をすぐ真実とみなさず問い直そう。', '古典も批判的に読み、洞察と欠点を分けて受け止めよう。'],
      ko: ['겉인상을 최종 진실로 단정하기 전에 질문하라.', '고전도 비판적으로 읽으며 통찰과 한계를 구분하라.']
    },
    relatedPeople: {
      hi: ['सुकरात', 'अरस्तू'],
      es: ['Sócrates', 'Aristóteles'],
      ru: ['Сократ', 'Аристотель'],
      zh: ['苏格拉底', '亚里士多德'],
      ar: ['سقراط', 'أرسطو'],
      fr: ['Socrate', 'Aristote'],
      pt: ['Sócrates', 'Aristóteles'],
      de: ['Sokrates', 'Aristoteles'],
      ja: ['ソクラテス', 'アリストテレス'],
      ko: ['소크라테스', '아리스토텔레스']
    },
    relatedTopics: {
      hi: ['प्राचीन यूनानी दर्शन', 'शिक्षा', 'राजनीतिक दर्शन'],
      es: ['Filosofía griega antigua', 'Educación', 'Filosofía política'],
      ru: ['Древнегреческая философия', 'Образование', 'Политическая философия'],
      zh: ['古希腊哲学', '教育', '政治哲学'],
      ar: ['الفلسفة اليونانية القديمة', 'التعليم', 'الفلسفة السياسية'],
      fr: ['Philosophie grecque antique', 'Éducation', 'Philosophie politique'],
      pt: ['Filosofia grega antiga', 'Educação', 'Filosofia política'],
      de: ['Antike griechische Philosophie', 'Bildung', 'Politische Philosophie'],
      ja: ['古代ギリシャ哲学', '教育', '政治哲学'],
      ko: ['고대 그리스 철학', '교육', '정치철학']
    },
    timelineEvents: [
      { hi: 'एथेंस में जन्म।', es: 'Nació en Atenas.', ru: 'Родился в Афинах.', zh: '生于雅典。', ar: 'وُلد في أثينا.', fr: 'Naissance à Athènes.', pt: 'Nasceu em Atenas.', de: 'Geboren in Athen.', ja: 'アテネで誕生。', ko: '아테네에서 출생.' },
      { hi: 'सुकरात को मृत्युदंड दिया गया।', es: 'Ejecución de Sócrates.', ru: 'Казнь Сократа.', zh: '苏格拉底被处决。', ar: 'إعدام سقراط.', fr: 'Exécution de Socrate.', pt: 'Execução de Sócrates.', de: 'Hinrichtung des Sokrates.', ja: 'ソクラテスが処刑された。', ko: '소크라테스 처형.' },
      { hi: 'अकादमी की स्थापना की।', es: 'Fundó la Academia.', ru: 'Основал Академию.', zh: '创办柏拉图学园。', ar: 'أسس الأكاديمية.', fr: 'Fonda l’Académie.', pt: 'Fundou a Academia.', de: 'Gründete die Akademie.', ja: 'アカデメイアを創設。', ko: '아카데메이아 설립.' },
      { hi: 'एथेंस में निधन।', es: 'Murió en Atenas.', ru: 'Умер в Афинах.', zh: '在雅典逝世。', ar: 'توفي في أثينا.', fr: 'Décès à Athènes.', pt: 'Morreu em Atenas.', de: 'Starb in Athen.', ja: 'アテネで死去。', ko: '아테네에서 별세.' }
    ]
  },

  'pers-aristotle': {
    worldview: {
      hi: 'अच्छा चरित्र कम और अधिक के बीच संतुलित आदतों के निरंतर अभ्यास से बनता है।',
      es: 'El buen carácter nace de hábitos equilibrados entre el exceso y el defecto.',
      ru: 'Добрый характер формируется из привычек, лежащих между крайностями.',
      zh: '良好品格来自反复实践不过不及的中道习惯。',
      ar: 'تتشكل الأخلاق الحسنة من عادات متوازنة بين الإفراط والتفريط.',
      fr: 'Le bon caractère naît d’habitudes équilibrées entre excès et défaut.',
      pt: 'O bom caráter cresce de hábitos equilibrados entre excesso e falta.',
      de: 'Guter Charakter entsteht durch ausgewogene Gewohnheiten zwischen Extremen.',
      ja: '良い人格は過不足の間の均衡した習慣を続けることで育まれる。',
      ko: '좋은 인격은 과함과 모자람 사이의 균형 잡힌 습관을 거듭하며 자란다.'
    },
    signatureWorks: {
      hi: ['निकोमैकियन एथिक्स', 'पॉलिटिक्स', 'पोएटिक्स और ऑर्गेनन'],
      es: ['Ética a Nicómaco', 'Política', 'Poética y Órganon'],
      ru: ['«Никомахова этика»', '«Политика»', '«Поэтика» и «Органон»'],
      zh: ['《尼各马可伦理学》', '《政治学》', '《诗学》与《工具论》'],
      ar: ['الأخلاق النيقوماخية', 'السياسة', 'فن الشعر والأورغانون'],
      fr: ['Éthique à Nicomaque', 'Politique', 'Poétique et Organon'],
      pt: ['Ética a Nicômaco', 'Política', 'Poética e Órganon'],
      de: ['Nikomachische Ethik', 'Politik', 'Poetik und Organon'],
      ja: ['『ニコマコス倫理学』', '『政治学』', '『詩学』と『オルガノン』'],
      ko: ['『니코마코스 윤리학』', '『정치학』', '『시학』과 『오르가논』']
    },
    societalImpact: {
      hi: 'इस्लामी विद्वानों ने उनके ग्रंथों को सुरक्षित रखा और चर्चा की, जिससे वे मध्यकालीन यूरोप तक पहुँचे।',
      es: 'Eruditos islámicos preservaron y debatieron sus obras, llevándolas a la Europa medieval.',
      ru: 'Исламские учёные сохранили и обсуждали его труды, передав их в средневековую Европу.',
      zh: '伊斯兰学者保存并研析其著作，使之传回中世纪欧洲。',
      ar: 'حفظ العلماء المسلمون أعماله وناقشوها، فانتقلت إلى أوروبا في العصور الوسطى.',
      fr: 'Des savants musulmans préservèrent et commentèrent ses œuvres vers l’Europe médiévale.',
      pt: 'Estudiosos islâmicos preservaram e debateram suas obras até a Europa medieval.',
      de: 'Islamische Gelehrte bewahrten und diskutierten seine Werke für das mittelalterliche Europa.',
      ja: 'イスラームの学者たちが著作を保存・議論し、中世ヨーロッパへ伝えた。',
      ko: '이슬람 학자들이 그의 저서를 보존하고 토론해 중세 유럽으로 전했다.'
    },
    lessonsLearned: {
      hi: ['अवलोकन सिद्धांतों को वास्तविक जीवन से जोड़े रखता है।', 'बड़े विचारक भी अपने युग के पूर्वाग्रहों से मुक्त नहीं होते।'],
      es: ['La observación mantiene la teoría ligada a la vida real.', 'Incluso pensadores notables reflejan prejuicios de su época.'],
      ru: ['Наблюдение связывает теорию с реальной жизнью.', 'Даже крупные мыслители несут предрассудки своего века.'],
      zh: ['观察能让理论扎根现实生活。', '再重要的思想家也会带有时代偏见。'],
      ar: ['الملاحظة تبقي النظريات قريبة من الواقع.', 'حتى كبار المفكرين يحملون تحيزات عصرهم.'],
      fr: ['L’observation ancre les théories dans le réel.', 'Même les grands penseurs reflètent les préjugés de leur époque.'],
      pt: ['A observação mantém a teoria ligada ao real.', 'Mesmo grandes pensadores refletem preconceitos de sua época.'],
      de: ['Beobachtung hält Theorien in der Wirklichkeit.', 'Auch bedeutende Denker teilen Vorurteile ihrer Zeit.'],
      ja: ['観察が理論を現実につなぎ止める。', '重要な思想家でも自らの時代の偏見を抱えている。'],
      ko: ['관찰이 이론을 현실에 발붙이게 한다.', '뛰어난 사상가도 시대의 편견에서 자유롭지 못하다.']
    },
    relatedPeople: {
      hi: ['प्लेटो', 'इब्न सीना', 'सुकरात'],
      es: ['Platón', 'Ibn Sina', 'Sócrates'],
      ru: ['Платон', 'Ибн Сина', 'Сократ'],
      zh: ['柏拉图', '伊本·西那', '苏格拉底'],
      ar: ['أفلاطون', 'ابن سينا', 'سقراط'],
      fr: ['Platon', 'Ibn Sina', 'Socrate'],
      pt: ['Platão', 'Ibn Sina', 'Sócrates'],
      de: ['Platon', 'Ibn Sina', 'Sokrates'],
      ja: ['プラトン', 'イブン・シーナー', 'ソクラテス'],
      ko: ['플라톤', '이븐 시나', '소크라테스']
    },
    relatedTopics: {
      hi: ['तर्कशास्त्र', 'नीतिशास्त्र', 'प्राचीन यूनानी दर्शन'],
      es: ['Lógica', 'Ética', 'Filosofía griega antigua'],
      ru: ['Логика', 'Этика', 'Древнегреческая философия'],
      zh: ['逻辑学', '伦理学', '古希腊哲学'],
      ar: ['المنطق', 'الأخلاق', 'الفلسفة اليونانية القديمة'],
      fr: ['Logique', 'Éthique', 'Philosophie grecque antique'],
      pt: ['Lógica', 'Ética', 'Filosofia grega antiga'],
      de: ['Logik', 'Ethik', 'Antike griechische Philosophie'],
      ja: ['論理学', '倫理学', '古代ギリシャ哲学'],
      ko: ['논리학', '윤리학', '고대 그리스 철학']
    },
    timelineEvents: [
      { hi: 'स्टागिरा में जन्म।', es: 'Nació en Estagira.', ru: 'Родился в Стагире.', zh: '生于斯塔基拉。', ar: 'وُلد في ستاغيرا.', fr: 'Naissance à Stagire.', pt: 'Nasceu em Estagira.', de: 'Geboren in Stageira.', ja: 'スタゲイラで誕生。', ko: '스타게이라에서 출생.' },
      { hi: 'युवा सिकंदर को पढ़ाना शुरू किया।', es: 'Comenzó a educar al joven Alejandro.', ru: 'Начал обучать юного Александра.', zh: '开始教导年轻的亚历山大。', ar: 'بدأ تعليم الإسكندر الشاب.', fr: 'Devint précepteur du jeune Alexandre.', pt: 'Passou a instruir o jovem Alexandre.', de: 'Begann den jungen Alexander zu unterrichten.', ja: '若きアレクサンドロスの教師となった。', ko: '어린 알렉산드로스를 가르치기 시작했다.' },
      { hi: 'एथेंस में लाइसियम की स्थापना की।', es: 'Fundó el Liceo en Atenas.', ru: 'Основал Ликей в Афинах.', zh: '在雅典创办吕克昂学园。', ar: 'أسس مدرسة الليسيوم في أثينا.', fr: 'Fonda le Lycée à Athènes.', pt: 'Fundou o Liceu em Atenas.', de: 'Gründete das Lykeion in Athen.', ja: 'アテネにリュケイオンを創設。', ko: '아테네에 리케이온 설립.' },
      { hi: 'चैल्किस में निधन।', es: 'Murió en Calcis.', ru: 'Умер в Халкиде.', zh: '在哈尔基斯逝世。', ar: 'توفي في خالكيذا.', fr: 'Décès à Chalcis.', pt: 'Morreu em Cálcis.', de: 'Starb in Chalkis.', ja: 'カルキスで死去。', ko: '칼키스에서 별세.' }
    ]
  },

  'pers-confucius': {
    worldview: {
      hi: 'सज़ा के डर से अधिक अच्छा उदाहरण और नैतिक शिक्षा समाज को बेहतर मार्गदर्शन देते हैं।',
      es: 'El buen ejemplo y la educación moral guían mejor que el temor al castigo.',
      ru: 'Личный пример и воспитание ведут общество надёжнее страха наказания.',
      zh: '榜样力量与道德教化比单纯恐惧刑罚更能引导社会。',
      ar: 'القدوة الحسنة والتربية الأخلاقية توجّه المجتمع أفضل من الخوف من العقاب وحده.',
      fr: 'L’exemple et l’éducation morale guident mieux que la seule crainte des sanctions.',
      pt: 'Bom exemplo e educação moral orientam mais que o medo da punição.',
      de: 'Gutes Vorbild und Bildung leiten besser als bloße Angst vor Strafe.',
      ja: '良い手本と道徳教育は、罰への恐れだけより確かな導きとなる。',
      ko: '좋은 본보기와 도덕 교육이 처벌에 대한 두려움보다 공동체를 잘 이끈다.'
    },
    signatureWorks: {
      hi: ['द एनालेक्ट्स (लुन्यू), शिष्यों द्वारा संकलित'],
      es: ['Las Analectas (Lunyu), reunidas por sus discípulos'],
      ru: ['«Лунь юй», составленный учениками'],
      zh: ['《论语》（弟子辑录）'],
      ar: ['المحاورات (لونيو)، جمعها تلاميذه'],
      fr: ['Les Entretiens (Lunyu), recueillis par ses disciples'],
      pt: ['Os Analectos (Lunyu), reunidos por discípulos'],
      de: ['Gespräche (Analekten), von Schülern zusammengestellt'],
      ja: ['『論語』（弟子による記録）'],
      ko: ['『논어』(제자들이 엮음)']
    },
    societalImpact: {
      hi: 'हान राजवंश के बाद कन्फ्यूशियसी नैतिकता पूर्वी एशिया में शिक्षा और परीक्षाओं का आधार बनी।',
      es: 'Desde la dinastía Han, su ética sostuvo la educación y los exámenes públicos en Asia Oriental.',
      ru: 'Со времён династии Хань его этика легла в основу образования и экзаменов в Восточной Азии.',
      zh: '自汉代起，儒家伦理支撑了东亚的教育与科举制度。',
      ar: 'منذ عهد أسرة هان، شكّلت أخلاقه أساس التعليم والامتحانات العامة في شرق آسيا.',
      fr: 'Dès la dynastie Han, son éthique structura l’école et les concours en Asie de l’Est.',
      pt: 'Desde a dinastia Han, sua ética guiou educação e exames públicos no Leste Asiático.',
      de: 'Seit der Han-Dynastie prägte seine Ethik Bildung und Beamtenprüfungen in Ostasien.',
      ja: '漢代以降、儒教倫理が東アジアの教育と科挙の土台となった。',
      ko: '한나라 이후 유학 윤리는 동아시아 교육과 과거 제도의 토대가 되었다.'
    },
    lessonsLearned: {
      hi: ['नेतृत्व अपनी सलाह पर स्वयं अमल करने से शुरू होता है।', 'परंपरा का सम्मान समानता और गरिमा को नहीं मिटाना चाहिए।'],
      es: ['Liderar empieza por practicar lo que se aconseja.', 'El respeto a la tradición nunca debe borrar la dignidad humana.'],
      ru: ['Лидерство начинается с совпадения слов и поступков.', 'Уважение к традициям не должно отменять равенство и достоинство.'],
      zh: ['领导力始于言行一致。', '尊重传统不应削弱平等与尊严。'],
      ar: ['القيادة تبدأ بتطبيق ما تنصح به.', 'احترام التقاليد لا ينبغي أن يلغي المساواة والكرامة.'],
      fr: ['Le leadership commence par appliquer ses propres conseils.', 'Le respect des traditions ne doit jamais effacer la dignité.'],
      pt: ['Liderança começa por praticar o que se aconselha.', 'Respeitar a tradição não deve apagar igualdade e dignidade.'],
      de: ['Führung beginnt beim eigenen Vorleben.', 'Tradition darf Gleichheit und Würde nie verdrängen.'],
      ja: ['指導力は自分の助言を自ら実行することから始まる。', '伝統への敬意が平等や尊厳を消してはならない。'],
      ko: ['리더십은 자신의 조언을 먼저 실천하는 데서 시작된다.', '전통 존중이 평등과 존엄을 지워서는 안 된다.']
    },
    relatedPeople: {
      hi: ['सुकरात', 'इब्न खल्दून'],
      es: ['Sócrates', 'Ibn Jaldún'],
      ru: ['Сократ', 'Ибн Хальдун'],
      zh: ['苏格拉底', '伊本·赫勒敦'],
      ar: ['سقراط', 'ابن خلدون'],
      fr: ['Socrate', 'Ibn Khaldoun'],
      pt: ['Sócrates', 'Ibn Khaldun'],
      de: ['Sokrates', 'Ibn Chaldūn'],
      ja: ['ソクラテス', 'イブン・ハルドゥーン'],
      ko: ['소크라테스', '이븐 할둔']
    },
    relatedTopics: {
      hi: ['चीनी दर्शन', 'नीतिशास्त्र', 'शिक्षा'],
      es: ['Filosofía china', 'Ética', 'Educación'],
      ru: ['Китайская философия', 'Этика', 'Образование'],
      zh: ['中国哲学', '伦理学', '教育'],
      ar: ['الفلسفة الصينية', 'الأخلاق', 'التعليم'],
      fr: ['Philosophie chinoise', 'Éthique', 'Éducation'],
      pt: ['Filosofia chinesa', 'Ética', 'Educação'],
      de: ['Chinesische Philosophie', 'Ethik', 'Bildung'],
      ja: ['中国哲学', '倫理学', '教育'],
      ko: ['중국 철학', '윤리학', '교육']
    },
    timelineEvents: [
      { hi: 'लू राज्य में जन्म।', es: 'Nació en el Estado de Lu.', ru: 'Родился в царстве Лу.', zh: '生于鲁国。', ar: 'وُلد في دولة لو.', fr: 'Naissance dans l’État de Lu.', pt: 'Nasceu no Estado de Lu.', de: 'Geboren im Staat Lu.', ja: '魯国で誕生。', ko: '노나라에서 출생.' },
      { hi: 'शासकों को सलाह देते हुए विभिन्न राज्यों की यात्रा की।', es: 'Viajó por estados chinos aconsejando a gobernantes.', ru: 'Странствовал по царствам, советуя правителям.', zh: '周游列国向君主进言。', ar: 'تنقل بين الولايات الصينية يقدم المشورة للحكام.', fr: 'Voyagea entre États pour conseiller les dirigeants.', pt: 'Viajou por estados aconselhando governantes.', de: 'Reiste durch Staaten und beriet Herrscher.', ja: '諸国を巡り君主に助言した。', ko: '여러 나라를 돌며 군주들에게 조언했다.' },
      { hi: 'लू राज्य में निधन।', es: 'Murió en Lu.', ru: 'Умер в царстве Лу.', zh: '在鲁国逝世。', ar: 'توفي في لو.', fr: 'Décès dans l’État de Lu.', pt: 'Morreu em Lu.', de: 'Starb im Staat Lu.', ja: '魯国で死去。', ko: '노나라에서 별세.' }
    ]
  },

  'pers-ibn-khaldun': {
    worldview: {
      hi: 'ऊँचे कर कुछ समय के लिए खज़ाना भर सकते हैं, पर अंत में वे उत्पादकता घटाकर राज्य को कमज़ोर करते हैं।',
      es: 'Impuestos altos llenan arcas por poco tiempo, pero agotan la economía y debilitan al Estado.',
      ru: 'Высокие налоги временно пополняют казну, но истощают хозяйство и ослабляют государство.',
      zh: '高税或许短期充实国库，却会耗损生产活力、削弱国家。',
      ar: 'قد تملأ الضرائب المرتفعة الخزينة مؤقتًا، لكنها تضعف الإنتاج والدولة بمرور الوقت.',
      fr: 'De lourds impôts remplissent vite le trésor, mais épuisent l’activité et affaiblissent l’État.',
      pt: 'Impostos altos enchem cofres por pouco tempo, mas enfraquecem a produção e o Estado.',
      de: 'Hohe Steuern füllen kurz Kassen, schwächen aber Wirtschaft und Staat.',
      ja: '重い税は一時的に国庫を満たしても、活力を奪い国家を弱める。',
      ko: '높은 세금은 잠시 국고를 채우지만 생산력을 깎아 나라를 약화시킨다.'
    },
    signatureWorks: {
      hi: ['मुक़द्दिमा (1377)', 'किताब अल-इबर (विश्व इतिहास)'],
      es: ['La Muqaddimah (1377)', 'Kitab al-Ibar (historia universal)'],
      ru: ['«Мукаддима» (1377)', '«Китаб аль-ибар» (всеобщая история)'],
      zh: ['《历史绪论》（1377）', '《世界通史》'],
      ar: ['المقدمة (1377)', 'كتاب العبر (التاريخ العام)'],
      fr: ['La Muqaddima (1377)', 'Kitab al-Ibar (histoire universelle)'],
      pt: ['A Muqaddimah (1377)', 'Kitab al-Ibar (história universal)'],
      de: ['Die Muqaddima (1377)', 'Kitab al-Ibar (Universalgeschichte)'],
      ja: ['『歴史序説』（1377）', '『実例集』'],
      ko: ['『역사서설』(1377)', '『교훈의 서』']
    },
    societalImpact: {
      hi: 'कर, श्रम और सामाजिक चक्रों पर उनके विचार आज भी इतिहास और अर्थशास्त्र में पढ़ाए जाते हैं।',
      es: 'Sus ideas sobre impuestos, trabajo y ciclos sociales siguen estudiándose en historia y economía.',
      ru: 'Его взгляды на налоги, труд и циклы общества до сих пор изучают историки и экономисты.',
      zh: '他对税收、劳动与社会兴衰周期的分析至今仍在历史学与经济学中讲授。',
      ar: 'ما تزال تحليلاته حول الضرائب والعمل ودورات المجتمع تُدرّس في التاريخ والاقتصاد.',
      fr: 'Ses analyses fiscales et sociales sont toujours enseignées en histoire et économie.',
      pt: 'Suas ideias sobre tributos e ciclos sociais seguem estudadas em história e economia.',
      de: 'Seine Gedanken zu Steuern, Arbeit und Gesellschaft werden bis heute gelehrt.',
      ja: '税・労働・社会循環の分析は今も歴史学と経済学で学ばれている。',
      ko: '조세·노동·사회 순환 분석은 지금도 역사와 경제학에서 가르친다.'
    },
    lessonsLearned: {
      hi: ['जाँचें कि ऐतिहासिक विवरण मानवीय और आर्थिक सीमाओं से मेल खाते हैं या नहीं।', 'साझा एकजुटता और निष्पक्ष नियम अल्पकालिक विलास से अधिक टिकते हैं।'],
      es: ['Comprueba si los relatos históricos respetan límites humanos y económicos.', 'La solidaridad y las reglas justas duran más que el lujo pasajero.'],
      ru: ['Проверяйте, соответствуют ли рассказы экономическим и людским реалиям.', 'Сплочённость и справедливые правила долговечнее роскоши.'],
      zh: ['检验历史叙述是否符合现实的人力与经济规律。', '社会凝聚与公平规则比短期奢华更持久。'],
      ar: ['افحص توافق الروايات مع حدود الواقع الاقتصادي والبشري.', 'التكافل والقواعد العادلة أدوم من الترف العابر.'],
      fr: ['Vérifiez si les récits respectent les limites humaines et économiques.', 'La solidarité et des règles justes durent plus que le luxe.'],
      pt: ['Verifique se relatos cabem nos limites humanos e econômicos.', 'Solidariedade e regras justas duram mais que luxo curto.'],
      de: ['Prüfe, ob Berichte menschlichen und wirtschaftlichen Grenzen entsprechen.', 'Zusammenhalt und faire Regeln halten länger als Luxus.'],
      ja: ['歴史の記述が現実の人間・経済の条件に合うか確かめよう。', '連帯と公正な規則は一時的な贅沢より長持ちする。'],
      ko: ['역사 기록이 현실의 인간·경제 조건에 맞는지 살피라.', '연대와 공정한 규칙이 단기 사치보다 오래간다.']
    },
    relatedPeople: {
      hi: ['इब्न सीना', 'कन्फ्यूशियस'],
      es: ['Ibn Sina', 'Confucio'],
      ru: ['Ибн Сина', 'Конфуций'],
      zh: ['伊本·西那', '孔子'],
      ar: ['ابن سينا', 'كونفوشيوس'],
      fr: ['Ibn Sina', 'Confucius'],
      pt: ['Ibn Sina', 'Confúcio'],
      de: ['Ibn Sina', 'Konfuzius'],
      ja: ['イブン・シーナー', '孔子'],
      ko: ['이븐 시나', '공자']
    },
    relatedTopics: {
      hi: ['समाजशास्त्र', 'इतिहास', 'अर्थशास्त्र'],
      es: ['Sociología', 'Historia', 'Economía'],
      ru: ['Социология', 'История', 'Экономика'],
      zh: ['社会学', '历史学', '经济学'],
      ar: ['علم الاجتماع', 'التاريخ', 'الاقتصاد'],
      fr: ['Sociologie', 'Histoire', 'Économie'],
      pt: ['Sociologia', 'História', 'Economia'],
      de: ['Soziologie', 'Geschichte', 'Wirtschaft'],
      ja: ['社会学', '歴史学', '経済学'],
      ko: ['사회학', '역사학', '경제학']
    },
    timelineEvents: [
      { hi: '27 मई को ट्यूनिस में जन्म।', es: 'Nació en Túnez el 27 de mayo.', ru: 'Родился в Тунисе 27 мая.', zh: '5月27日生于突尼斯。', ar: 'وُلد في تونس في 27 مايو.', fr: 'Naissance à Tunis le 27 mai.', pt: 'Nasceu em Túnis em 27 de maio.', de: 'Geboren am 27. Mai in Tunis.', ja: '5月27日チュニスで誕生。', ko: '5월 27일 튀니스에서 출생.' },
      { hi: '"मुक़द्दिमा" की रचना की।', es: 'Escribió la Muqaddimah.', ru: 'Написал «Мукаддиму».', zh: '写成《历史绪论》。', ar: 'ألّف المقدمة.', fr: 'Rédigea la Muqaddima.', pt: 'Escreveu a Muqaddimah.', de: 'Verfasste die Muqaddima.', ja: '『歴史序説』を執筆。', ko: '『역사서설』 집필.' },
      { hi: 'दमिश्क के बाहर तैमूर से मुलाकात की।', es: 'Se reunió con Tamerlán fuera de Damasco.', ru: 'Встретился с Тимуром под Дамаском.', zh: '在大马士革城外会见帖木儿。', ar: 'التقى تيمورلنك خارج دمشق.', fr: 'Rencontra Tamerlan devant Damas.', pt: 'Encontrou Tamerlão fora de Damasco.', de: 'Traf Timur vor Damaskus.', ja: 'ダマスカス郊外でティムールと面会。', ko: '다마스쿠스 외곽에서 티무르와 면담.' },
      { hi: '17 मार्च को काहिरा में निधन।', es: 'Murió en El Cairo el 17 de marzo.', ru: 'Умер в Каире 17 марта.', zh: '3月17日在开罗逝世。', ar: 'توفي في القاهرة في 17 مارس.', fr: 'Décès au Caire le 17 mars.', pt: 'Morreu no Cairo em 17 de março.', de: 'Starb am 17. März in Kairo.', ja: '3月17日カイロで死去。', ko: '3월 17일 카이로에서 별세.' }
    ]
  },

  'pers-rumi': {
    worldview: {
      hi: 'अहंकार छोड़ने से करुणा, शांति और गहरी समझ के लिए जगह बनती है।',
      es: 'Dejar el orgullo abre espacio para la empatía, la calma y una comprensión más honda.',
      ru: 'Отказ от гордыни открывает место сочувствию, покою и глубокому пониманию.',
      zh: '放下傲慢才能为同理心、平静与更深觉察腾出空间。',
      ar: 'التخلي عن الكبرياء يفتح مجالًا للتعاطف والسكينة والوعي الأعمق.',
      fr: 'Mettre l’orgueil de côté ouvre la place à l’empathie et au calme.',
      pt: 'Deixar o orgulho abre espaço para empatia, calma e consciência.',
      de: 'Stolz abzulegen öffnet Raum für Mitgefühl, Ruhe und Einsicht.',
      ja: '誇りを手放すことで共感・穏やかさ・深い気づきが生まれる。',
      ko: '자만을 내려놓을 때 공감과 평온, 깊은 자각의 자리가 열린다.'
    },
    signatureWorks: {
      hi: ['मसनवी-ए-मानवी (6 खंड)', 'दीवान-ए-शम्स-ए-तबरीज़ी'],
      es: ['Masnavi-ye Ma’navi (6 volúmenes)', 'Diván de Shams de Tabriz'],
      ru: ['«Маснави-йи манави» (6 томов)', '«Диван Шамса Тебризи»'],
      zh: ['《玛斯纳维》（6卷）', '《沙姆斯诗集》'],
      ar: ['المثنوي المعنوي (6 مجلدات)', 'ديوان شمس تبريزي'],
      fr: ['Masnavi (6 volumes)', 'Divan de Shams de Tabriz'],
      pt: ['Masnavi (6 volumes)', 'Divã de Shams de Tabriz'],
      de: ['Masnawi (6 Bände)', 'Diwan-e Schams-e Tabrizi'],
      ja: ['『精神的マスナヴィー』（全6巻）', '『シャムス詩集』'],
      ko: ['『마스나비』(6권)', '『샴스 시집』']
    },
    societalImpact: {
      hi: 'मेवलेवी परंपरा और उसका ध्यानपूर्ण सेमा नृत्य आज भी विश्वभर में जाना जाता है।',
      es: 'La orden mevleví y su ceremonia meditativa Sema siguen siendo conocidas mundialmente.',
      ru: 'Орден мевлеви и его медитативный обряд сема известны во всём мире.',
      zh: '梅夫莱维教团及其静心旋转仪式至今闻名世界。',
      ar: 'ما تزال الطريقة المولوية وطقس السماع التأملي معروفين عالميًا.',
      fr: 'L’ordre mevlevi et la cérémonie du Sema sont reconnus dans le monde entier.',
      pt: 'A ordem Mevlevi e a cerimônia Sema seguem reconhecidas mundialmente.',
      de: 'Der Mevlevi-Orden und das Sema-Ritual sind weltweit bekannt.',
      ja: 'メヴレヴィー教団と旋回舞踏セマーは世界中で知られている。',
      ko: '메블레비 교단과 세마 의식은 오늘날에도 세계적으로 알려져 있다.'
    },
    lessonsLearned: {
      hi: ['व्यक्तिगत दुख को भी ईमानदार और उदार कला में बदला जा सकता है।', 'अनुवादित क्लासिक्स को उनकी मूल संस्कृति के संदर्भ में पढ़ें।'],
      es: ['El duelo personal puede transformarse en arte honesto y generoso.', 'Lee clásicos traducidos atendiendo a su cultura original.'],
      ru: ['Личную боль можно превратить в честное и щедрое искусство.', 'Читайте переводы классики с вниманием к её культуре.'],
      zh: ['个人悲痛也能化作真诚而宽厚的艺术。', '阅读翻译经典时须留意其原有文化语境。'],
      ar: ['يمكن تحويل الحزن الشخصي إلى فن صادق وكريم.', 'اقرأ الكلاسيكيات المترجمة مع الانتباه إلى ثقافتها الأصلية.'],
      fr: ['Le deuil peut se transformer en un art sincère et généreux.', 'Lisez les traductions en respectant leur culture d’origine.'],
      pt: ['O luto pessoal pode virar arte honesta e generosa.', 'Leia traduções atento à cultura original.'],
      de: ['Schmerz kann in ehrliche, großzügige Kunst verwandelt werden.', 'Lies Übersetzungen mit Blick auf ihre Ursprungskultur.'],
      ja: ['個人的な悲しみも誠実な芸術に変えられる。', '翻訳された古典は元の文化背景に目を向けて読もう。'],
      ko: ['개인적 슬픔도 진솔하고 너그러운 예술로 승화될 수 있다.', '번역된 고전은 원래 문화 맥락을 살피며 읽어라.']
    },
    relatedPeople: {
      hi: ['लालन शाह', 'रवींद्रनाथ टैगोर'],
      es: ['Lalon Shah', 'Rabindranath Tagore'],
      ru: ['Лалон Шах', 'Рабиндранат Тагор'],
      zh: ['拉隆·沙阿', '泰戈尔'],
      ar: ['لالون شاه', 'رابندراناث طاغور'],
      fr: ['Lalon Shah', 'Rabindranath Tagore'],
      pt: ['Lalon Shah', 'Rabindranath Tagore'],
      de: ['Lalon Shah', 'Rabindranath Tagore'],
      ja: ['ラロン・シャー', 'タゴール'],
      ko: ['랄론 샤', '타고르']
    },
    relatedTopics: {
      hi: ['फ़ारसी साहित्य', 'सूफ़ीवाद', 'कविता'],
      es: ['Literatura persa', 'Sufismo', 'Poesía'],
      ru: ['Персидская литература', 'Суфизм', 'Поэзия'],
      zh: ['波斯文学', '苏菲主义', '诗歌'],
      ar: ['الأدب الفارسي', 'التصوف', 'الشعر'],
      fr: ['Littérature persane', 'Soufisme', 'Poésie'],
      pt: ['Literatura persa', 'Sufismo', 'Poesia'],
      de: ['Persische Literatur', 'Sufismus', 'Dichtung'],
      ja: ['ペルシア文学', 'スーフィズム', '詩'],
      ko: ['페르시아 문학', '수피즘', '시']
    },
    timelineEvents: [
      { hi: '30 सितंबर को बल्ख़ में जन्म (कुछ स्रोत 1206 मानते हैं)।', es: 'Nació en Balj el 30 de septiembre (algunos citan 1206).', ru: 'Родился в Балхе 30 сентября (часть источников — 1206).', zh: '9月30日生于巴尔赫（一说1206年）。', ar: 'وُلد في بلخ في 30 سبتمبر (ويرجح البعض 1206).', fr: 'Naissance à Balkh le 30 septembre (1206 selon certains).', pt: 'Nasceu em Balkh em 30 de setembro (alguns citam 1206).', de: 'Geboren am 30. September in Balch (teils 1206).', ja: '9月30日バルフで誕生（1206年説もある）。', ko: '9월 30일 발흐에서 출생(1206년설 있음).' },
      { hi: 'मंगोल आक्रमण से पहले परिवार पश्चिम की ओर चला गया।', es: 'Su familia huyó al oeste ante las invasiones mongolas.', ru: 'Семья бежала на запад от монгольских вторжений.', zh: '家族在蒙古西征前西迁。', ar: 'فرّت أسرته غربًا قبل الغزوات المغولية.', fr: 'La famille fuit vers l’ouest devant les Mongols.', pt: 'A família fugiu para o oeste ante os mongóis.', de: 'Die Familie floh vor den Mongolen nach Westen.', ja: 'モンゴル侵攻を前に家族で西方へ避難。', ko: '몽골 침입을 피해 가족이 서쪽으로 이동.' },
      { hi: 'कोन्या में शम्स तबरीज़ी से मुलाकात।', es: 'Conoció a Shams de Tabriz en Konya.', ru: 'Встретил Шамса Тебризи в Конье.', zh: '在科尼亚结识大不里士的沙姆斯。', ar: 'التقى شمس تبريزي في قونية.', fr: 'Rencontra Shams de Tabriz à Konya.', pt: 'Conheceu Shams de Tabriz em Konya.', de: 'Traf Schams-e Tabrizi in Konya.', ja: 'コンヤでシャムス・タブリーズィーと出会う。', ko: '코니아에서 샴스 타브리지와 만남.' },
      { hi: '17 दिसंबर को कोन्या में निधन।', es: 'Murió en Konya el 17 de diciembre.', ru: 'Умер в Конье 17 декабря.', zh: '12月17日在科尼亚逝世。', ar: 'توفي في قونية في 17 ديسمبر.', fr: 'Décès à Konya le 17 décembre.', pt: 'Morreu em Konya em 17 de dezembro.', de: 'Starb am 17. Dezember in Konya.', ja: '12月17日コンヤで死去。', ko: '12월 17일 코니아에서 별세.' }
    ]
  },

  'pers-shakespeare': {
    worldview: {
      hi: 'बहुत कम पात्र पूरी तरह अच्छे या बुरे होते हैं; निर्णय, डर और समय ही परिणाम तय करते हैं।',
      es: 'Pocos personajes son totalmente buenos o malos; decisiones, miedo y momento definen su destino.',
      ru: 'Редко кто бывает лишь добрым или злым; выбор, страх и время решают судьбу.',
      zh: '极少有人纯粹善或恶；选择、恐惧与时机塑造人的结局。',
      ar: 'قلّة هم الأخيار أو الأشرار بالكامل؛ فالاختيار والخوف والتوقيت تصنع المصائر.',
      fr: 'Rares sont les personnages tout bons ou tout mauvais : choix, peur et temps font le sort.',
      pt: 'Poucos personagens são só bons ou maus; escolhas, medo e momento moldam destinos.',
      de: 'Kaum eine Figur ist rein gut oder böse; Wahl, Angst und Timing formen das Ende.',
      ja: '純粋に善悪だけの人物は少なく、選択・恐れ・時機が結末を決める。',
      ko: '순수하게 선하거나 악한 인물은 드물며, 선택과 두려움과 때가 운명을 만든다.'
    },
    signatureWorks: {
      hi: ['हैमलेट और मैकबेथ', 'रोमियो एंड जूलियट', 'किंग लियर और द टेम्पेस्ट'],
      es: ['Hamlet y Macbeth', 'Romeo y Julieta', 'El rey Lear y La tempestad'],
      ru: ['«Гамлет» и «Макбет»', '«Ромео и Джульетта»', '«Король Лир» и «Буря»'],
      zh: ['《哈姆雷特》与《麦克白》', '《罗密欧与朱丽叶》', '《李尔王》与《暴风雨》'],
      ar: ['هاملت وماكبث', 'روميو وجولييت', 'الملك لير والعاصفة'],
      fr: ['Hamlet et Macbeth', 'Roméo et Juliette', 'Le Roi Lear et La Tempête'],
      pt: ['Hamlet e Macbeth', 'Romeu e Julieta', 'Rei Lear e A Tempestade'],
      de: ['Hamlet und Macbeth', 'Romeo und Julia', 'König Lear und Der Sturm'],
      ja: ['『ハムレット』と『マクベス』', '『ロミオとジュリエット』', '『リア王』と『テンペスト』'],
      ko: ['『햄릿』과 『맥베스』', '『로미오와 줄리엣』', '『리어왕』과 『템페스트』']
    },
    societalImpact: {
      hi: 'दुनिया भर के मंच, सिनेमा और विद्यालय आज भी उनके नाटकों की नई प्रस्तुति करते रहते हैं।',
      es: 'Teatros, cines y escuelas de todos los continentes siguen reinterpretando sus obras.',
      ru: 'Театры, кино и школы на всех континентах продолжают ставить его пьесы.',
      zh: '世界各地的剧团、电影与学校仍不断重新演绎他的戏剧。',
      ar: 'تواصل المسارح والسينما والمدارس في كل القارات إعادة تقديم مسرحياته.',
      fr: 'Théâtres, films et écoles du monde entier réinventent sans cesse ses pièces.',
      pt: 'Teatros, filmes e escolas seguem reimaginando suas peças em todo o mundo.',
      de: 'Bühnen, Filme und Schulen auf allen Kontinenten inszenieren seine Stücke neu.',
      ja: '世界中の劇場・映画・学校が彼の戯曲を新たに描き続けている。',
      ko: '모든 대륙의 극장과 영화, 학교가 그의 희곡을 계속 새롭게 해석한다.'
    },
    lessonsLearned: {
      hi: ['आम लोगों के बारीक अवलोकन से स्थायी चरित्र बनते हैं।', 'निष्ठावान साथी अक्सर उस काम को बचा लेते हैं जो अन्यथा खो सकता था।'],
      es: ['Observar de cerca a personas comunes crea personajes duraderos.', 'Colegas leales suelen salvar obras que de otro modo se perderían.'],
      ru: ['Внимание к обычным людям создаёт живых героев.', 'Верные коллеги нередко спасают труды от исчезновения.'],
      zh: ['细察普通人才能写出经久不衰的角色。', '忠诚同伴往往能保全险些失传的作品。'],
      ar: ['الملاحظة الدقيقة للناس العاديين تصنع شخصيات خالدة.', 'الزملاء الأوفياء يحفظون أعمالًا قد تضيع لولاهم.'],
      fr: ['Observer les gens ordinaires crée des personnages durables.', 'Des collègues fidèles sauvent parfois l’œuvre de l’oubli.'],
      pt: ['Observar pessoas comuns cria personagens marcantes.', 'Colegas leais ajudam a salvar obras do esquecimento.'],
      de: ['Genaue Beobachtung von Alltagsmenschen schafft bleibende Figuren.', 'Treue Kollegen bewahren oft Werke vor dem Verlust.'],
      ja: ['普通の人々をよく見ることが忘れられない人物を生む。', '誠実な仲間が失われかねない作品を守ることがある。'],
      ko: ['평범한 사람들을 세밀히 볼 때 오래 남는 인물이 탄생한다.', '충실한 동료가 사라질 뻔한 작품을 지켜내기도 한다.']
    },
    relatedPeople: {
      hi: ['रवींद्रनाथ टैगोर', 'सत्यजित राय'],
      es: ['Rabindranath Tagore', 'Satyajit Ray'],
      ru: ['Рабиндранат Тагор', 'Сатьяджит Рай'],
      zh: ['泰戈尔', '萨蒂亚吉特·雷伊'],
      ar: ['رابندراناث طاغور', 'ساتياجيت راي'],
      fr: ['Rabindranath Tagore', 'Satyajit Ray'],
      pt: ['Rabindranath Tagore', 'Satyajit Ray'],
      de: ['Rabindranath Tagore', 'Satyajit Ray'],
      ja: ['タゴール', 'サタジット・レイ'],
      ko: ['타고르', '사티야지트 레이']
    },
    relatedTopics: {
      hi: ['अंग्रेज़ी साहित्य', 'रंगमंच', 'ग्लोब थिएटर'],
      es: ['Literatura inglesa', 'Teatro', 'Teatro Globe'],
      ru: ['Английская литература', 'Театр', 'Театр «Глобус»'],
      zh: ['英国文学', '戏剧', '环球剧场'],
      ar: ['الأدب الإنكليزي', 'المسرح', 'مسرح غلوب'],
      fr: ['Littérature anglaise', 'Théâtre', 'Théâtre du Globe'],
      pt: ['Literatura inglesa', 'Teatro', 'Teatro Globe'],
      de: ['Englische Literatur', 'Theater', 'Globe Theatre'],
      ja: ['英文学', '演劇', 'グローブ座'],
      ko: ['영문학', '연극', '글로브 극장']
    },
    timelineEvents: [
      { hi: '26 अप्रैल को बपतिस्मा (पारंपरिक जन्मतिथि 23 अप्रैल)।', es: 'Bautizado el 26 de abril (23 de abril tradicional).', ru: 'Крещён 26 апреля (традиционная дата рождения — 23 апреля).', zh: '4月26日受洗（传统记生于4月23日）。', ar: 'عُمّد في 26 أبريل (والتقليدي لميلاده 23 أبريل).', fr: 'Baptisé le 26 avril (23 avril selon la tradition).', pt: 'Batizado em 26 de abril (23 de abril tradicional).', de: 'Am 26. April getauft (traditionell 23. April).', ja: '4月26日洗礼（伝承では4月23日誕生）。', ko: '4월 26일 세례(전통상 4월 23일 출생).' },
      { hi: 'लंदन में ग्लोब थिएटर खुला।', es: 'Abrió el Teatro Globe en Londres.', ru: 'Открылся театр «Глобус» в Лондоне.', zh: '伦敦环球剧场开业。', ar: 'افتُتح مسرح غلوب في لندن.', fr: 'Ouverture du théâtre du Globe à Londres.', pt: 'Inaugurou o Teatro Globe em Londres.', de: 'Eröffnung des Globe Theatre in London.', ja: 'ロンドンにグローブ座開場。', ko: '런던 글로브 극장 개장.' },
      { hi: '23 अप्रैल को स्ट्रैटफ़ोर्ड में निधन।', es: 'Murió el 23 de abril en Stratford.', ru: 'Умер 23 апреля в Стратфорде.', zh: '4月23日在斯特拉特福逝世。', ar: 'توفي في 23 أبريل في ستراتفورد.', fr: 'Décès le 23 avril à Stratford.', pt: 'Morreu em 23 de abril em Stratford.', de: 'Starb am 23. April in Stratford.', ja: '4月23日ストラトフォードで死去。', ko: '4월 23일 스트랫퍼드에서 별세.' },
      { hi: '36 नाटकों के साथ "फ़र्स्ट फ़ोलियो" प्रकाशित।', es: 'Publicación del First Folio con 36 obras.', ru: 'Вышло Первое фолио с 36 пьесами.', zh: '《第一对开本》出版，收录36部戏剧。', ar: 'صدور المطوية الأولى متضمنة 36 مسرحية.', fr: 'Publication du First Folio (36 pièces).', pt: 'Publicação do First Folio com 36 peças.', de: 'Erscheinung des First Folio mit 36 Stücken.', ja: '36作品を収めた『ファースト・フォリオ』刊行。', ko: '36편을 담은 『퍼스트 폴리오』 출간.' }
    ]
  }
};
