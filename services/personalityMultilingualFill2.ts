import type { PersonalityMultilingualFill } from './personalityMultilingualFill1';

/**
 * Adds the 10 remaining languages (hi, es, ru, zh, ar, fr, pt, de, ja, ko)
 * for Batch 2 personalities (6 scientists) so zero sections disappear in non-bn/en views.
 */
export const MULTILINGUAL_FILL_BATCH_2: Record<string, PersonalityMultilingualFill> = {
  'pers-ibn-sina': {
    worldview: {
      hi: 'वे बीमारी को ऐसी प्राकृतिक समस्या मानते थे जिसे अंधी आदत नहीं, बल्कि तर्क, अवलोकन और स्पष्ट रिकॉर्ड से परखना चाहिए।',
      es: 'Trató la enfermedad como un problema natural que debe estudiarse con razón, observación y registros claros.',
      ru: 'Он считал болезнь естественной задачей, требующей разума, наблюдения и точных записей.',
      zh: '他将疾病视为自然问题，主张以理性、观察与清晰记录诊治，而非盲目习惯。',
      ar: 'تعامل مع المرض بوصفه مشكلة طبيعية تُفحص بالعقل والملاحظة والسجلات الواضحة.',
      fr: 'Il voyait la maladie comme un problème naturel à examiner par la raison, l’observation et des notes précises.',
      pt: 'Tratou a doença como problema natural a ser estudado com razão, observação e registros claros.',
      de: 'Er behandelte Krankheit als natürliches Problem, das Vernunft, Beobachtung und klare Aufzeichnungen erfordert.',
      ja: '病を盲目的な慣習ではなく、理性・観察・明確な記録で向き合う自然の課題と捉えた。',
      ko: '질병을 맹목적 관습이 아니라 이성과 관찰, 정확한 기록으로 다룰 자연적 문제로 보았다.'
    },
    signatureWorks: {
      hi: ['अल-क़ानून फ़ित-तिब (लगभग 1025) — पाँच खंडों का चिकित्सा विश्वकोश', 'किताब अल-शिफ़ा — तर्क, विज्ञान और दर्शन का विश्वकोश'],
      es: ['El canon de medicina (c. 1025) — enciclopedia médica en cinco volúmenes', 'El libro de la curación — enciclopedia de lógica, ciencia y filosofía'],
      ru: ['«Канон врачебной науки» (ок. 1025) — пятитомная медицинская энциклопедия', '«Книга исцеления» — труд о логике, науке и философии'],
      zh: ['《医典》（约1025）—五卷本医学百科全书', '《治疗论》—逻辑、自然科学与哲学百科'],
      ar: ['القانون في الطب (نحو 1025) — موسوعة طبية من خمسة أجزاء', 'كتاب الشفاء — موسوعة في المنطق والعلوم والفلسفة'],
      fr: ['Le Canon de la médecine (v. 1025) — encyclopédie en cinq volumes', 'Le Livre de la guérison — logique, sciences et philosophie'],
      pt: ['O Cânone da Medicina (c. 1025) — enciclopédia médica em cinco volumes', 'O Livro da Cura — lógica, ciência e filosofia'],
      de: ['Kanon der Medizin (ca. 1025) — fünfbändige Enzyklopädie', 'Buch der Heilung — Logik, Naturwissenschaft und Philosophie'],
      ja: ['『医学典範』（1025年頃）—全5巻の医学百科', '『治癒の書』—論理・自然科学・哲学の百科'],
      ko: ['『의학전범』(1025년경) — 5권짜리 의학 백과사전', '『치유의 서』 — 논리·자연과학·철학 백과']
    },
    societalImpact: {
      hi: '12वीं सदी में लैटिन अनुवाद के बाद उनकी पुस्तक "अल-क़ानून" 1600 के मध्य तक यूरोप के विश्वविद्यालयों में पढ़ाई जाती रही।',
      es: 'Traducido al latín en el siglo XII, su Canon guió la enseñanza médica europea hasta mediados del siglo XVII.',
      ru: 'Переведённый на латынь в XII веке, «Канон» служил учебником в европейских университетах до середины XVII века.',
      zh: '12世纪译成拉丁文后，《医典》一直指导欧洲大学医学教学直到17世纪中叶。',
      ar: 'بعد ترجمته إلى اللاتينية في القرن الثاني عشر، ظل «القانون» مرجعًا للتعليم الطبي في أوروبا حتى منتصف القرن السابع عشر.',
      fr: 'Traduit en latin au XIIe siècle, le Canon guida la médecine universitaire européenne jusqu’au XVIIe siècle.',
      pt: 'Traduzido para o latim no século XII, o Cânone orientou universidades europeias até meados do século XVII.',
      de: 'Im 12. Jahrhundert ins Lateinische übersetzt, prägte sein Kanon Europas Medizinstudium bis Mitte des 17. Jahrhunderts.',
      ja: '12世紀にラテン語訳され、17世紀半ばまで欧州大学の医学教育を支えた。',
      ko: '12세기 라틴어로 번역되어 17세기 중반까지 유럽 대학 의학 교육의 기준이 되었다.'
    },
    lessonsLearned: {
      hi: ['बिखरे ज्ञान को सुव्यवस्थित करने से वह सदियों तक उपयोगी रहता है।', 'राजनीतिक अस्थिरता के बीच भी नियमित अध्ययन जारी रह सकता है।', 'पुराने स्रोतों के सम्मान के साथ उनकी सावधानी से जाँच ज़रूरी है।'],
      es: ['Ordenar el saber disperso multiplica su valor por siglos.', 'El estudio constante puede seguir incluso en tiempos inestables.', 'Respetar fuentes antiguas va junto con verificarlas.'],
      ru: ['Систематизация знаний делает их полезными на века.', 'Учиться можно даже при политической нестабильности.', 'Уважение к старым источникам требует проверки.'],
      zh: ['梳理零散知识能让它延续数世纪的价值。', '即便局势动荡，也能坚持学习与记录。', '尊重前人文献的同时须审慎核实。'],
      ar: ['تنظيم المعرفة المبعثرة يضاعف فائدتها لقرون.', 'يمكن للمثابرة العلمية أن تستمر رغم الاضطرابات.', 'احترام المصادر القديمة يكتمل بالتحقق الدقيق.'],
      fr: ['Organiser des savoirs épars les rend utiles durant des siècles.', 'On peut continuer à étudier malgré l’instabilité.', 'Respecter les sources anciennes implique de les vérifier.'],
      pt: ['Organizar saber disperso multiplica seu valor por séculos.', 'O estudo constante sobrevive à instabilidade política.', 'Respeitar fontes antigas exige verificação cuidadosa.'],
      de: ['Geordnetes Wissen bleibt über Jahrhunderte nützlich.', 'Beharrliches Lernen gelingt auch in unruhigen Zeiten.', 'Alte Quellen sollte man achten und zugleich prüfen.'],
      ja: ['散らばった知識を整えると何世紀も役立つ。', '政情が不安定でも地道な学びは続けられる。', '先人の資料を尊重しつつ慎重に検証しよう。'],
      ko: ['흩어진 지식을 정리하면 수 세기 동안 쓰인다.', '정세가 불안해도 꾸준한 공부는 이어갈 수 있다.', '옛 자료를 존중하되 꼼꼼히 검증해야 한다.']
    },
    relatedPeople: {
      hi: ['इब्न खल्दून', 'गैलीलियो गैलीली'],
      es: ['Ibn Jaldún', 'Galileo Galilei'],
      ru: ['Ибн Хальдун', 'Галилео Галилей'],
      zh: ['伊本·赫勒敦', '伽利略'],
      ar: ['ابن خلدون', 'غاليليو غاليلي'],
      fr: ['Ibn Khaldoun', 'Galilée'],
      pt: ['Ibn Khaldun', 'Galileu Galilei'],
      de: ['Ibn Chaldūn', 'Galileo Galilei'],
      ja: ['イブン・ハルドゥーン', 'ガリレオ'],
      ko: ['이븐 할둔', '갈릴레오']
    },
    relatedTopics: {
      hi: ['चिकित्सा का इतिहास', 'इस्लामी स्वर्ण युग', 'दर्शन'],
      es: ['Historia de la medicina', 'Edad de Oro islámica', 'Filosofía'],
      ru: ['История медицины', 'Исламский золотой век', 'Философия'],
      zh: ['医学史', '伊斯兰黄金时代', '哲学'],
      ar: ['تاريخ الطب', 'العصر الذهبي الإسلامي', 'الفلسفة'],
      fr: ['Histoire de la médecine', 'Âge d’or islamique', 'Philosophie'],
      pt: ['História da medicina', 'Idade de Ouro islâmica', 'Filosofia'],
      de: ['Geschichte der Medizin', 'Islamisches Goldenes Zeitalter', 'Philosophie'],
      ja: ['医学史', 'イスラーム黄金時代', '哲学'],
      ko: ['의학사', '이슬람 황금기', '철학']
    },
    timelineEvents: [
      { hi: 'बुख़ारा के पास अफ़शना में जन्म।', es: 'Nació en Afshana, cerca de Bujará.', ru: 'Родился в Афшане близ Бухары.', zh: '生于布哈拉附近的阿夫沙纳。', ar: 'وُلد في أفشنة قرب بخارى.', fr: 'Naissance à Afshana près de Boukhara.', pt: 'Nasceu em Afshana perto de Bucara.', de: 'Geboren in Afschana nahe Buchara.', ja: 'ブハラ近郊のアフシャナで誕生。', ko: '부하라 인근 아프샤나에서 출생.' },
      { hi: 'समानिद शासक का इलाज कर शाही पुस्तकालय की पहुँच पाई।', es: 'Trató al gobernante samánida y accedió a la biblioteca real.', ru: 'Вылечил правителя Саманидов и получил доступ к библиотеке.', zh: '治愈萨曼王朝统治者并获准进入王室图书馆。', ar: 'عالج الحاكم الساماني وحصل على إذن دخول المكتبة الملكية.', fr: 'Soigna le souverain samanide et accéda à la bibliothèque.', pt: 'Tratou o governante samânida e acessou a biblioteca real.', de: 'Behandelte den Samaniden-Herrscher und erhielt Bibliothekszugang.', ja: 'サーマーン朝君主を治療し王立図書館の利用を得た。', ko: '사만 왕조 군주를 치료하고 왕실 도서관 출입을 얻었다.' },
      { hi: '"अल-क़ानून फ़ित-तिब" पूरा किया।', es: 'Completó El canon de medicina.', ru: 'Завершил «Канон врачебной науки».', zh: '完成《医典》。', ar: 'أنجز كتاب القانون في الطب.', fr: 'Acheva Le Canon de la médecine.', pt: 'Concluiu O Cânone da Medicina.', de: 'Vollendete den Kanon der Medizin.', ja: '『医学典範』を完成。', ko: '『의학전범』 완성.' },
      { hi: 'जून में हमादान में निधन।', es: 'Murió en Hamadán en junio.', ru: 'Умер в Хамадане в июне.', zh: '6月在哈马丹逝世。', ar: 'توفي في همدان في يونيو.', fr: 'Décès à Hamadan en juin.', pt: 'Morreu em Hamadã em junho.', de: 'Starb im Juni in Hamadan.', ja: '6月ハマダーンで死去。', ko: '6월 하마단에서 별세.' }
    ]
  },

  'pers-galileo': {
    worldview: {
      hi: 'वे मानते थे कि प्रकृति गणित की भाषा में लिखी गई है और उसे प्रयोग से परखा जाना चाहिए।',
      es: 'Sostenía que la naturaleza está escrita en matemáticas y debe comprobarse mediante experimentos.',
      ru: 'Он считал, что природа говорит языком математики и проверяется опытом.',
      zh: '他认为自然以数学语言书写，并须通过实验加以检验。',
      ar: 'رأى أن الطبيعة مكتوبة بلغة الرياضيات وتُختبر بالتجربة العملية.',
      fr: 'Il affirmait que la nature s’écrit en mathématiques et se vérifie par l’expérience.',
      pt: 'Defendia que a natureza é escrita em matemática e testada por experimentos.',
      de: 'Er meinte, die Natur sei in Mathematik geschrieben und durch Versuche prüfbar.',
      ja: '自然は数学の言葉で書かれ、実験によって確かめられると考えた。',
      ko: '자연은 수학의 언어로 쓰였으며 실험으로 검증된다고 보았다.'
    },
    signatureWorks: {
      hi: ['साइडरियस नुनसियस (1610) — दूरबीन से खगोल अवलोकन', 'टू न्यू साइंसेज़ (1638) — गति व यांत्रिकी का मूल ग्रंथ'],
      es: ['Sidereus Nuncius (1610) — primeras observaciones telescópicas publicadas', 'Dos nuevas ciencias (1638) — tratado de movimiento y mecánica'],
      ru: ['«Звёздный вестник» (1610) — первые телескопические наблюдения', '«Две новые науки» (1638) — труд о движении и механике'],
      zh: ['《星际信使》（1610）—首批望远镜天文观测', '《关于两门新科学的对话》（1638）—力学奠基作'],
      ar: ['«رسول النجوم» (1610) — أول أرصاد منشورة بالتلسكوب', '«علمان جديدان» (1638) — كتاب في الحركة والميكانيك'],
      fr: ['Le Messager céleste (1610) — premières observations au télescope', 'Discours concernant deux sciences nouvelles (1638)'],
      pt: ['Sidereus Nuncius (1610) — primeiras observações telescópicas', 'Duas Novas Ciências (1638) — tratado de mecânica'],
      de: ['Sidereus Nuncius (1610) — erste Teleskop-Beobachtungen', 'Unterredungen über zwei neue Wissenschaften (1638)'],
      ja: ['『星界の報告』（1610）—望遠鏡観測の初公刊', '『新科学対話』（1638）—運動と力学の基礎'],
      ko: ['『별의 전령』(1610) — 첫 망원경 관측서', '『두 가지 새로운 과학』(1638) — 운동·역학 논저']
    },
    societalImpact: {
      hi: 'उनकी विधियों ने सीधे आइजैक न्यूटन और आधुनिक प्रयोगात्मक खगोल विज्ञान की राह तैयार की।',
      es: 'Sus métodos prepararon directamente el camino a Isaac Newton y a la astronomía experimental moderna.',
      ru: 'Его методы подготовили путь Исааку Ньютону и современной экспериментальной астрономии.',
      zh: '他的方法直接为牛顿与现代实验天文学铺平了道路。',
      ar: 'مهّدت أساليبه الطريق مباشرة لإسحاق نيوتن وعلم الفلك التجريبي الحديث.',
      fr: 'Ses méthodes ouvrirent directement la voie à Newton et à l’astronomie expérimentale.',
      pt: 'Seus métodos abriram caminho direto para Newton e a astronomia experimental.',
      de: 'Seine Methoden bereiteten Newton und der modernen Experimentalastronomie den Weg.',
      ja: '彼の手法はニュートンと近代実験天文学へ直結した。',
      ko: '그의 방법은 뉴턴과 근대 실험 천문학의 길을 직접 열었다.'
    },
    lessonsLearned: {
      hi: ['सीधा माप पुरानी मान्यताओं से अधिक टिकता है।', 'स्पष्ट और शांत तर्क विरोध के बावजूद विचारों को जीवित रखता है।', 'सत्यापित प्रमाण अंततः संस्थागत विरोध से आगे निकलता है।'],
      es: ['La medición directa dura más que las suposiciones heredadas.', 'Un tono claro y paciente ayuda a que las ideas sobrevivan al conflicto.', 'La evidencia verificada perdura más que la resistencia institucional.'],
      ru: ['Прямые измерения долговечнее старых догм.', 'Спокойный тон помогает идеям пережить конфликт.', 'Проверенные факты со временем преодолевают сопротивление.'],
      zh: ['直接测量比陈旧假设更经得起考验。', '清晰耐心的表达有助于观点熬过冲突。', '经过验证的证据终将胜过守旧阻力。'],
      ar: ['القياس المباشر يدوم أطول من الافتراضات الموروثة.', 'النبرة الهادئة تساعد الأفكار على تجاوز الصراع.', 'الأدلة الموثقة تصمد بعد المقاومة المؤسسية.'],
      fr: ['La mesure directe dure plus longtemps que les préjugés.', 'Un ton clair et patient aide les idées à traverser le conflit.', 'La preuve vérifiée survit aux blocages.'],
      pt: ['Medição direta vence suposições antigas.', 'Tom calmo e claro sustenta ideias no conflito.', 'Provas verificadas superam resistências.'],
      de: ['Direkte Messung überdauert alte Annahmen.', 'Ein sachlicher Ton hilft Ideen durch Konflikte.', 'Belegte Fakten halten länger als Widerstand.'],
      ja: ['直接の測定は受け継がれた思い込みより強い。', '穏やかで明快な語り口は対立を乗り越えさせる。', '検証された証拠はいずれ抵抗を超える。'],
      ko: ['직접 측정은 물려받은 추측보다 오래간다.', '차분하고 분명한 태도가 갈등 속에서도 생각을 지켜준다.', '검증된 증거는 결국 제도적 저항을 넘어선다.']
    },
    relatedPeople: {
      hi: ['आइजैक न्यूटन', 'इब्न सीना'],
      es: ['Isaac Newton', 'Ibn Sina'],
      ru: ['Исаак Ньютон', 'Ибн Сина'],
      zh: ['艾萨克·牛顿', '伊本·西那'],
      ar: ['إسحاق نيوتن', 'ابن سينا'],
      fr: ['Isaac Newton', 'Ibn Sina'],
      pt: ['Isaac Newton', 'Ibn Sina'],
      de: ['Isaac Newton', 'Ibn Sina'],
      ja: ['アイザック・ニュートン', 'イブン・シーナー'],
      ko: ['아이작 뉴턴', '이븐 시나']
    },
    relatedTopics: {
      hi: ['खगोल विज्ञान', 'वैज्ञानिक क्रांति', 'भौतिकी'],
      es: ['Astronomía', 'Revolución científica', 'Física'],
      ru: ['Астрономия', 'Научная революция', 'Физика'],
      zh: ['天文学', '科学革命', '物理学'],
      ar: ['علم الفلك', 'الثورة العلمية', 'الفيزياء'],
      fr: ['Astronomie', 'Révolution scientifique', 'Physique'],
      pt: ['Astronomia', 'Revolução Científica', 'Física'],
      de: ['Astronomie', 'Wissenschaftliche Revolution', 'Physik'],
      ja: ['天文学', '科学革命', '物理学'],
      ko: ['천문학', '과학혁명', '물리학']
    },
    timelineEvents: [
      { hi: '15 फरवरी को पीसा में जन्म।', es: 'Nació en Pisa el 15 de febrero.', ru: 'Родился в Пизе 15 февраля.', zh: '2月15日生于比萨。', ar: 'وُلد في بيزا في 15 فبراير.', fr: 'Naissance à Pise le 15 février.', pt: 'Nasceu em Pisa em 15 de fevereiro.', de: 'Geboren am 15. Februar in Pisa.', ja: '2月15日ピサで誕生。', ko: '2월 15일 피사에서 출생.' },
      { hi: 'बेहतर दूरबीन बनाई।', es: 'Construyó telescopios mejorados.', ru: 'Сконструировал улучшенные телескопы.', zh: '制成改进型望远镜。', ar: 'صنع تلسكوبات مطورة.', fr: 'Construisit des télescopes améliorés.', pt: 'Construiu telescópios aperfeiçoados.', de: 'Baute verbesserte Teleskope.', ja: '改良型望遠鏡を製作。', ko: '개량형 망원경 제작.' },
      { hi: '"साइडरियस नुनसियस" प्रकाशित; बृहस्पति के चंद्रमा देखे।', es: 'Publicó Sidereus Nuncius y describió las lunas de Júpiter.', ru: 'Издал «Звёздного вестника», описав спутники Юпитера.', zh: '出版《星际信使》，记录木星卫星。', ar: 'نشر «رسول النجوم» وذكر أقمار المشتري.', fr: 'Publia Le Messager céleste et observa les lunes de Jupiter.', pt: 'Publicou Sidereus Nuncius e relatou as luas de Júpiter.', de: 'Veröffentlichte Sidereus Nuncius und Jupitermonde.', ja: '『星界の報告』刊行、木星の衛星を報告。', ko: '『별의 전령』 출간 및 목성의 위성 보고.' },
      { hi: 'रोमन इन्क्विज़िशन में मुकदमा; नज़रबंदी की सज़ा।', es: 'Juzgado por la Inquisición y puesto bajo arresto domiciliario.', ru: 'Осуждён инквизицией на домашний арест.', zh: '遭宗教裁判所审判并被软禁。', ar: 'حوكم أمام محاكم التفتيش وفُرضت عليه الإقامة الجبرية.', fr: 'Jugé par l’Inquisition et assigné à résidence.', pt: 'Julgado pela Inquisição e posto em prisão domiciliar.', de: 'Von der Inquisition verurteilt und unter Hausarrest gestellt.', ja: '宗教裁判で有罪となり自宅軟禁。', ko: '종교재판에서 유죄 판결 후 가택연금.' },
      { hi: '8 जनवरी को नज़रबंदी में निधन।', es: 'Murió el 8 de enero bajo arresto domiciliario.', ru: 'Умер 8 января под домашним арестом.', zh: '1月8日在软禁中逝世。', ar: 'توفي في 8 يناير تحت الإقامة الجبرية.', fr: 'Décès le 8 janvier en résidence surveillée.', pt: 'Morreu em 8 de janeiro em prisão domiciliar.', de: 'Starb am 8. Januar unter Hausarrest.', ja: '1月8日軟禁下で死去。', ko: '1월 8일 가택연금 중 별세.' },
      { hi: '31 अक्टूबर को वेटिकन ने 1633 के मुकदमे की त्रुटियाँ स्वीकार कीं।', es: 'El 31 de octubre el Vaticano reconoció errores en el juicio de 1633.', ru: '31 октября Ватикан признал ошибки процесса 1633 года.', zh: '10月31日梵蒂冈承认1633年审判有误。', ar: 'في 31 أكتوبر أقر الفاتيكان بأخطاء محاكمة 1633.', fr: 'Le 31 octobre, le Vatican reconnut les erreurs du procès de 1633.', pt: 'Em 31 de outubro o Vaticano reconheceu erros no julgamento.', de: 'Am 31. Oktober räumte der Vatikan Fehler im Prozess von 1633 ein.', ja: '10月31日、バチカンが1633年裁判の誤りを認めた。', ko: '10월 31일 바티칸이 1633년 재판의 오류를 인정했다.' }
    ]
  },

  'pers-newton': {
    worldview: {
      hi: 'वे ब्रह्मांड को व्यवस्थित और मापने योग्य मानते थे, जिसे धैर्य से गणितीय नियमों में समझा जा सकता है।',
      es: 'Veía el universo físico como ordenado y medible, regido por reglas matemáticas precisas.',
      ru: 'Он считал Вселенную упорядоченной и измеримой, подчиняющейся точным математическим законам.',
      zh: '他认为宇宙井然有序、可以测量，并由精确数学规律支配。',
      ar: 'رأى الكون منظمًا وقابلًا للقياس وفق قواعد رياضية دقيقة تُكتشف بالصبر.',
      fr: 'Il voyait l’univers ordonné et mesurable selon des lois mathématiques précises.',
      pt: 'Via o universo como ordenado e mensurável por leis matemáticas exatas.',
      de: 'Er sah das Universum als geordnet und messbar durch genaue mathematische Regeln.',
      ja: '宇宙は秩序立ち測定可能で、粘り強い探究で数学的法則がわかると考えた。',
      ko: '우주는 질서 있고 측정 가능하며 끈질긴 탐구로 수학적 법칙이 드러난다고 보았다.'
    },
    signatureWorks: {
      hi: ['प्रिंसिपिया मैथेमैटिका (1687) — गति के तीन नियम व गुरुत्वाकर्षण', 'ऑप्टिक्स (1704) — प्रकाश, प्रिज्म और रंग'],
      es: ['Principia Mathematica (1687) — tres leyes del movimiento y gravitación', 'Óptica (1704) — luz, prismas y espectro'],
      ru: ['«Математические начала» (1687) — законы движения и тяготения', '«Оптика» (1704) — свет, призмы и спектр'],
      zh: ['《自然哲学的数学原理》（1687）—三大运动定律与万有引力', '《光学》（1704）—光与棱镜光谱'],
      ar: ['الأصول الرياضية (1687) — قوانين الحركة والجاذبية', 'البصريات (1704) — الضوء والمناشير والطيف'],
      fr: ['Principia Mathematica (1687) — lois du mouvement et gravitation', 'Optique (1704) — lumière, prismes et spectre'],
      pt: ['Principia Mathematica (1687) — leis do movimento e gravitação', 'Óptica (1704) — luz, prismas e espectro'],
      de: ['Principia Mathematica (1687) — Bewegungsgesetze und Gravitation', 'Opticks (1704) — Licht, Prismen und Spektrum'],
      ja: ['『プリンキピア』（1687）—運動の三法則と万有引力', '『光学』（1704）—光とプリズム'],
      ko: ['『프린키피아』(1687) — 운동 3법칙과 만유인력', '『광학』(1704) — 빛과 프리즘']
    },
    societalImpact: {
      hi: 'दैनिक इंजीनियरिंग, यांत्रिकी और ग्रहों की गति की गणनाएँ आज भी न्यूटन के नियमों से शुरू होती हैं।',
      es: 'La ingeniería cotidiana, la mecánica y la navegación espacial siguen partiendo de las leyes de Newton.',
      ru: 'Инженерия, механика и расчёты орбит до сих пор начинаются с законов Ньютона.',
      zh: '日常工程、力学与行星轨道计算至今仍以牛顿定律为起点。',
      ar: 'ما تزال الهندسة والميكانيكا وحسابات المدارات تبدأ من قوانين نيوتن.',
      fr: 'L’ingénierie quotidienne, la mécanique et la navigation spatiale partent encore de ses lois.',
      pt: 'A engenharia, a mecânica e a navegação espacial ainda partem das leis de Newton.',
      de: 'Alltagstechnik, Mechanik und Planetenbahnen beginnen noch heute bei Newtons Gesetzen.',
      ja: '日常の工学・力学・惑星軌道計算は今もニュートンの法則から始まる。',
      ko: '일상 공학과 역학, 행성 궤도 계산은 지금도 뉴턴 법칙에서 출발한다.'
    },
    lessonsLearned: {
      hi: ['गहरी और शांत एकाग्रता जटिल समस्याओं में सरल नियम खोज लेती है।', 'प्रतिभा व्यक्तिगत प्रतिद्वंद्विता में अन्याय को सही नहीं ठहराती।'],
      es: ['La concentración profunda descubre patrones simples tras problemas complejos.', 'El talento no justifica la injusticia en rivalidades personales.'],
      ru: ['Тихая сосредоточенность выявляет простые законы в сложном.', 'Талант не оправдывает несправедливость в личных спорах.'],
      zh: ['专注沉思能在复杂问题下发现简洁规律。', '才华不能为个人争斗中的不公辩护。'],
      ar: ['التركيز العميق يكشف أنماطًا بسيطة خلف المشكلات المعقدة.', 'الموهبة لا تبرر الظلم في الخصومات الشخصية.'],
      fr: ['Une concentration calme révèle des lois simples sous le complexe.', 'Le talent n’excuse pas l’injustice dans les rivalités.'],
      pt: ['Concentração profunda revela padrões simples no complexo.', 'Talento não justifica injustiça em disputas pessoais.'],
      de: ['Ruhige Konzentration zeigt einfache Muster im Komplexen.', 'Begabung entschuldigt keine Unfairness im Streit.'],
      ja: ['深い集中は複雑な課題の奥にある単純な法則を見つける。', '才能は個人的な対立での不公正を正当化しない。'],
      ko: ['깊은 집중은 복잡한 문제 속 단순한 규칙을 찾는다.', '재능이 개인적 다툼의 불공정함을 정당화하지는 못한다.']
    },
    relatedPeople: {
      hi: ['गैलीलियो गैलीली', 'अल्बर्ट आइंस्टीन'],
      es: ['Galileo Galilei', 'Albert Einstein'],
      ru: ['Галилео Галилей', 'Альберт Эйнштейн'],
      zh: ['伽利略', '爱因斯坦'],
      ar: ['غاليليو غاليلي', 'ألبرت أينشتاين'],
      fr: ['Galilée', 'Albert Einstein'],
      pt: ['Galileu Galilei', 'Albert Einstein'],
      de: ['Galileo Galilei', 'Albert Einstein'],
      ja: ['ガリレオ', 'アインシュタイン'],
      ko: ['갈릴레오', '아인슈타인']
    },
    relatedTopics: {
      hi: ['भौतिकी', 'गुरुत्वाकर्षण', 'गणित का इतिहास'],
      es: ['Física', 'Gravitación', 'Historia de las matemáticas'],
      ru: ['Физика', 'Гравитация', 'История математики'],
      zh: ['物理学', '万有引力', '数学史'],
      ar: ['الفيزياء', 'الجاذبية', 'تاريخ الرياضيات'],
      fr: ['Physique', 'Gravitation', 'Histoire des mathématiques'],
      pt: ['Física', 'Gravitação', 'História da matemática'],
      de: ['Physik', 'Gravitation', 'Geschichte der Mathematik'],
      ja: ['物理学', '重力', '数学史'],
      ko: ['물리학', '중력', '수학사']
    },
    timelineEvents: [
      { hi: 'वूल्स्टॉर्प में 4 जनवरी (जूलियन: 25 दिसंबर 1642) को जन्म।', es: 'Nació el 4 de enero (25 dic. 1642 jul.) en Woolsthorpe.', ru: 'Родился 4 января (25 дек. 1642 по ст. ст.) в Вулсторпе.', zh: '生于伍尔索普（新历1643年1月4日）。', ar: 'وُلد في وولثورب في 4 يناير (25 ديسمبر 1642 بالتقويم القديم).', fr: 'Naissance le 4 janvier (25 déc. 1642 jul.) à Woolsthorpe.', pt: 'Nasceu em 4 de janeiro em Woolsthorpe.', de: 'Geboren am 4. Januar in Woolsthorpe.', ja: 'ウールスソープで1月4日（旧暦12月25日）誕生。', ko: '울즈소프에서 1월 4일(구력 1642년 12월 25일) 출생.' },
      { hi: 'प्लेग के वर्षों में प्रकाशिकी, कलन और गुरुत्वाकर्षण पर प्रमुख कार्य।', es: 'Años de peste: avances en óptica, cálculo y gravedad.', ru: 'Годы чумы: работы по оптике, исчислению и тяготению.', zh: '鼠疫期间在光学、微积分与引力上取得突破。', ar: 'أعوام الطاعون: أعمال كبرى في البصريات والتفاضل والجاذبية.', fr: 'Années de peste : travaux en optique, calcul et gravité.', pt: 'Anos de peste: óptica, cálculo e gravidade.', de: 'Pestjahre: Optik, Analysis und Gravitation.', ja: 'ペスト禍の時期に光学・微積分・重力を研究。', ko: '역병 시기 광학·미적분·중력 핵심 연구.' },
      { hi: 'परावर्तक दूरबीन बनाई।', es: 'Construyó el telescopio reflector.', ru: 'Сконструировал зеркальный телескоп.', zh: '制成反射望远镜。', ar: 'صنع التلسكوب العاكس.', fr: 'Construisit le télescope réflecteur.', pt: 'Construiu o telescópio refletor.', de: 'Baute das Spiegelteleskop.', ja: '反射望遠鏡を製作。', ko: '반사 망원경 제작.' },
      { hi: '5 जुलाई को "प्रिंसिपिया मैथेमैटिका" प्रकाशित।', es: 'Publicó Principia Mathematica el 5 de julio.', ru: 'Издал «Математические начала» 5 июля.', zh: '7月5日出版《原理》。', ar: 'نشر الأصول الرياضية في 5 يوليو.', fr: 'Publia les Principia le 5 juillet.', pt: 'Publicou Principia em 5 de julho.', de: 'Veröffentlichte die Principia am 5. Juli.', ja: '7月5日『プリンキピア』刊行。', ko: '7월 5일 『프린키피아』 출간.' },
      { hi: 'महारानी ऐन द्वारा नाइट की उपाधि मिली।', es: 'Nombrado caballero por la reina Ana.', ru: 'Посвящён в рыцари королевой Анной.', zh: '获安妮女王册封爵士。', ar: 'مُنح لقب فارس من الملكة آن.', fr: 'Anobli par la reine Anne.', pt: 'Feito cavaleiro pela rainha Ana.', de: 'Von Königin Anne zum Ritter geschlagen.', ja: 'アン女王よりナイトに叙される。', ko: '앤 여왕에게 기사 작위 수여.' },
      { hi: '31 मार्च (जूलियन: 20 मार्च) को निधन।', es: 'Murió el 31 de marzo (20 marzo jul.).', ru: 'Умер 31 марта (20 марта по ст. ст.).', zh: '3月31日逝世（旧历3月20日）。', ar: 'توفي في 31 مارس (20 مارس بالتقويم القديم).', fr: 'Décès le 31 mars (20 mars jul.).', pt: 'Morreu em 31 de março.', de: 'Starb am 31. März.', ja: '3月31日（旧暦3月20日）死去。', ko: '3월 31일(구력 3월 20일) 별세.' }
    ]
  },

  'pers-darwin': {
    worldview: {
      hi: 'वे अचानक उछाल नहीं, बल्कि लंबे समय में होने वाले धीमे और निरंतर बदलाव पर भरोसा करते थे।',
      es: 'Confiaba en cambios lentos y constantes a lo largo del tiempo más que en saltos bruscos.',
      ru: 'Он верил в медленные и постепенные изменения на огромных отрезках времени.',
      zh: '他相信漫长岁月中的缓慢持续变化，而非突然跃变。',
      ar: 'آمن بالتغير البطيء والمستمر عبر فترات طويلة بدل القفزات المفاجئة.',
      fr: 'Il privilégiait l’idée de changements lents et graduels sur de longues périodes.',
      pt: 'Acreditava em mudanças lentas e graduais ao longo do tempo.',
      de: 'Er vertraute auf langsame, stetige Veränderung über lange Zeiträume.',
      ja: '急激な飛躍より、長い時間をかけた緩やかな変化を重視した。',
      ko: '갑작스런 도약보다 긴 세월의 느리고 꾸준한 변화를 믿었다.'
    },
    signatureWorks: {
      hi: ['ऑन द ओरिजिन ऑफ स्पीशीज़ (1859)', 'द डिसेंट ऑफ मैन (1871)'],
      es: ['El origen de las especies (1859)', 'El origen del hombre (1871)'],
      ru: ['«Происхождение видов» (1859)', '«Происхождение человека» (1871)'],
      zh: ['《物种起源》（1859）', '《人类的由来》（1871）'],
      ar: ['أصل الأنواع (1859)', 'نشوء الإنسان (1871)'],
      fr: ['L’Origine des espèces (1859)', 'La Filiation de l’homme (1871)'],
      pt: ['A Origem das Espécies (1859)', 'A Descendência do Homem (1871)'],
      de: ['Über die Entstehung der Arten (1859)', 'Die Abstammung des Menschen (1871)'],
      ja: ['『種の起源』（1859）', '『人間の由来』（1871）'],
      ko: ['『종의 기원』(1859)', '『인간의 유래』(1871)']
    },
    societalImpact: {
      hi: 'चिकित्सा में एंटीबायोटिक प्रतिरोध से वन्यजीव संरक्षण तक, विकासवाद आज भी उपयोगी विज्ञान है।',
      es: 'Desde la resistencia antibiótica hasta la conservación, la evolución sigue siendo una herramienta clave.',
      ru: 'От устойчивости к антибиотикам до охраны природы — эволюция остаётся рабочим инструментом науки.',
      zh: '从抗生素耐药性到物种保护，进化论仍是现代科学的核心工具。',
      ar: 'من مقاومة المضادات الحيوية إلى حماية الحياة البرية، يظل التطور أداة علمية فاعلة.',
      fr: 'De la résistance aux antibiotiques à la conservation, l’évolution guide la science moderne.',
      pt: 'Da resistência a antibióticos à conservação, a evolução segue central na ciência.',
      de: 'Von Antibiotikaresistenz bis Artenschutz bleibt Evolution ein wichtiges Werkzeug.',
      ja: '薬剤耐性から野生動物保全まで、進化論は現代科学の実用的な柱である。',
      ko: '항생제 내성부터 야생동물 보전까지 진화론은 지금도 과학의 핵심 도구다.'
    },
    lessonsLearned: {
      hi: ['धैर्य से जुटाए प्रमाण बड़े निष्कर्षों को मजबूत बनाते हैं।', 'स्वतंत्र खोज विचार की पुष्टि करती है—उसे उदारता से श्रेय देना चाहिए।'],
      es: ['Reunir pruebas con paciencia fortalece conclusiones audaces.', 'Un descubrimiento independiente confirma la idea y merece crédito.'],
      ru: ['Терпеливый сбор фактов укрепляет смелые выводы.', 'Независимое открытие подтверждает идею и заслуживает признания.'],
      zh: ['耐心收集证据能让大胆结论更稳固。', '独立发现互相印证，应当慷慨署名。'],
      ar: ['جمع الأدلة بصبر يقوّي النتائج الجريئة.', 'الاكتشاف المستقل يؤكد الفكرة ويستحق الاعتراف بفضله.'],
      fr: ['La patience dans la preuve rend les conclusions plus solides.', 'Une découverte indépendante mérite d’être créditée.'],
      pt: ['Coletar provas com paciência fortalece conclusões ousadas.', 'Descobertas independentes merecem crédito justo.'],
      de: ['Geduldige Beweissuche stärkt kühne Schlüsse.', 'Unabhängige Entdeckungen sollte man fair anerkennen.'],
      ja: ['根気強い証拠収集が大胆な結論を支える。', '独立した発見は考えを裏付け、正当に評価すべきだ。'],
      ko: ['끈질긴 증거 수집이 대담한 결론을 단단하게 한다.', '독립된 발견은 기꺼이 공로를 인정해야 한다.']
    },
    relatedPeople: {
      hi: ['आइजैक न्यूटन', 'गैलीलियो गैलीली'],
      es: ['Isaac Newton', 'Galileo Galilei'],
      ru: ['Исаак Ньютон', 'Галилео Галилей'],
      zh: ['艾萨克·牛顿', '伽利略'],
      ar: ['إسحاق نيوتن', 'غاليليو غاليلي'],
      fr: ['Isaac Newton', 'Galilée'],
      pt: ['Isaac Newton', 'Galileu Galilei'],
      de: ['Isaac Newton', 'Galileo Galilei'],
      ja: ['アイザック・ニュートン', 'ガリレオ'],
      ko: ['아이작 뉴턴', '갈릴레오']
    },
    relatedTopics: {
      hi: ['विकासवाद', 'जीव विज्ञान', 'प्राकृतिक इतिहास'],
      es: ['Evolución', 'Biología', 'Historia natural'],
      ru: ['Эволюция', 'Биология', 'Естественная история'],
      zh: ['进化论', '生物学', '博物学'],
      ar: ['التطور', 'علم الأحياء', 'التاريخ الطبيعي'],
      fr: ['Évolution', 'Biologie', 'Histoire naturelle'],
      pt: ['Evolução', 'Biologia', 'História natural'],
      de: ['Evolution', 'Biologie', 'Naturgeschichte'],
      ja: ['進化論', '生物学', '博物学'],
      ko: ['진화론', '생물학', '박물학']
    },
    timelineEvents: [
      { hi: '12 फरवरी को श्रूज़बरी में जन्म।', es: 'Nació en Shrewsbury el 12 de febrero.', ru: 'Родился в Шрусбери 12 февраля.', zh: '2月12日生于什鲁斯伯里。', ar: 'وُلد في شروزبري في 12 فبراير.', fr: 'Naissance à Shrewsbury le 12 février.', pt: 'Nasceu em Shrewsbury em 12 de fevereiro.', de: 'Geboren am 12. Februar in Shrewsbury.', ja: '2月12日シュルーズベリーで誕生。', ko: '2월 12일 슈루즈베리에서 출생.' },
      { hi: 'एचएमएस बीगल जहाज़ पर पाँच साल की यात्रा।', es: 'Viaje de cinco años a bordo del HMS Beagle.', ru: 'Пятилетнее плавание на корабле «Бигль».', zh: '乘“小猎犬号”远航五年。', ar: 'رحلة خمس سنوات على متن السفينة بيغل.', fr: 'Voyage de cinq ans sur le HMS Beagle.', pt: 'Viagem de cinco anos no HMS Beagle.', de: 'Fünfjährige Reise auf der HMS Beagle.', ja: 'ビーグル号で5年間の航海。', ko: '비글호 5년 항해.' },
      { hi: 'अल्फ्रेड रसेल वॉलेस के साथ 1 जुलाई को संयुक्त पाठ।', es: 'Lectura conjunta con Alfred Russel Wallace (1 de julio).', ru: 'Совместный доклад с Уоллесом (1 июля).', zh: '7月1日与华莱士联合宣读论文。', ar: 'قراءة مشتركة مع ألفريد راسل والاس في 1 يوليو.', fr: 'Présentation commune avec Wallace (1er juillet).', pt: 'Leitura conjunta com Wallace em 1º de julho.', de: 'Gemeinsamer Vortrag mit Wallace am 1. Juli.', ja: '7月1日ウォレスとの共同発表。', ko: '7월 1일 월리스와 공동 발표.' },
      { hi: '24 नवंबर को "ऑन द ओरिजिन ऑफ स्पीशीज़" प्रकाशित।', es: 'Publicó El origen de las especies el 24 de noviembre.', ru: 'Издал «Происхождение видов» 24 ноября.', zh: '11月24日出版《物种起源》。', ar: 'نشر «أصل الأنواع» في 24 نوفمبر.', fr: 'Publication de L’Origine des espèces (24 novembre).', pt: 'Publicou A Origem das Espécies em 24 de novembro.', de: 'Veröffentlichte Über die Entstehung der Arten (24. Nov.).', ja: '11月24日『種の起源』刊行。', ko: '11월 24일 『종의 기원』 출간.' },
      { hi: '19 अप्रैल को निधन।', es: 'Murió el 19 de abril.', ru: 'Умер 19 апреля.', zh: '4月19日逝世。', ar: 'توفي في 19 أبريل.', fr: 'Décès le 19 avril.', pt: 'Morreu em 19 de abril.', de: 'Starb am 19. April.', ja: '4月19日死去。', ko: '4월 19일 별세.' }
    ]
  },

  'pers-marie-curie': {
    worldview: {
      hi: 'उन्होंने रेडियम निकालने की विधि का पेटेंट नहीं कराया; वे मानती थीं कि वैज्ञानिक ज्ञान पूरी मानवता का है।',
      es: 'Decidió no patentar la extracción del radio porque creía que la ciencia pertenece a la humanidad.',
      ru: 'Она не стала патентовать выделение радия, считая, что знания принадлежат человечеству.',
      zh: '她拒绝为提纯镭申请专利，认为科学知识属于全人类。',
      ar: 'رفضت تسجيل براءة لعزل الراديوم إيمانًا بأن المعرفة العلمية ملك للبشرية.',
      fr: 'Elle refusa de breveter l’extraction du radium, estimant que la science appartient à l’humanité.',
      pt: 'Escolheu não patentear a extração do rádio, pois cria que o saber é de todos.',
      de: 'Sie patentierte die Radiumgewinnung nicht, weil Wissen der Menschheit gehöre.',
      ja: 'ラジウム抽出法の特許を取らず、科学知識は人類のものだと考えた。',
      ko: '라듐 분리법에 특허를 내지 않고 과학 지식은 인류의 것이라고 믿었다.'
    },
    signatureWorks: {
      hi: ['पोलोनियम और रेडियम की खोज (1898)', 'शुद्ध धातु रेडियम को अलग करना (1910)', 'प्रथम विश्व युद्ध की मोबाइल एक्स-रे वैन'],
      es: ['Descubrimiento de polonio y radio (1898)', 'Aislamiento del radio puro (1910)', 'Unidades móviles de rayos X en la Primera Guerra Mundial'],
      ru: ['Открытие полония и радия (1898)', 'Выделение чистого радия (1910)', 'Передвижные рентген-машины в Первой мировой'],
      zh: ['发现钋与镭（1898）', '分离纯金属镭（1910）', '一战移动X光车'],
      ar: ['اكتشاف البولونيوم والراديوم (1898)', 'عزل الراديوم النقي (1910)', 'وحدات الأشعة السينية المتنقلة في الحرب العالمية الأولى'],
      fr: ['Découverte du polonium et du radium (1898)', 'Isolement du radium pur (1910)', 'Unités mobiles de radiographie (1914–1918)'],
      pt: ['Descoberta de polônio e rádio (1898)', 'Isolamento do rádio puro (1910)', 'Unidades móveis de raio-X na Primeira Guerra'],
      de: ['Entdeckung von Polonium und Radium (1898)', 'Reindarstellung von Radium (1910)', 'Mobile Röntgenwagen im Ersten Weltkrieg'],
      ja: ['ポロニウムとラジウムの発見（1898）', '純粋な金属ラジウムの単離（1910）', '第一次世界大戦の移動X線車'],
      ko: ['폴로늄과 라듐 발견(1898)', '순수 금속 라듐 분리(1910)', '제1차 세계대전 이동 X선 차량']
    },
    societalImpact: {
      hi: 'पेरिस का क्यूरी संस्थान आज भी चिकित्सा और कैंसर शोध का प्रमुख केंद्र है।',
      es: 'El Instituto Curie de París sigue siendo un centro clave contra el cáncer.',
      ru: 'Институт Кюри в Париже остаётся ведущим центром исследований рака.',
      zh: '巴黎居里研究所至今仍是医学与癌症研究重镇。',
      ar: 'لا يزال معهد كوري في باريس مركزًا رائدًا لأبحاث الطب والسرطان.',
      fr: 'L’Institut Curie à Paris demeure un grand centre de recherche contre le cancer.',
      pt: 'O Instituto Curie em Paris segue referência em pesquisa médica e câncer.',
      de: 'Das Pariser Institut Curie bleibt ein führendes Krebsforschungszentrum.',
      ja: 'パリのキュリー研究所は今も医学・がん研究の拠点である。',
      ko: '파리의 퀴리 연구소는 지금도 의학과 암 연구의 중심지다.'
    },
    lessonsLearned: {
      hi: ['धैर्य और सावधान प्रयोगशाला कार्य साधारण साधनों में भी बड़ी खोज दे सकता है।', 'विज्ञान को शोधकर्ता की पहचान से नहीं, प्रमाण से परखना चाहिए।'],
      es: ['El trabajo paciente logra avances incluso sin equipo lujoso.', 'La ciencia debe juzgarse por pruebas, no por prejuicios hacia el investigador.'],
      ru: ['Терпеливый труд даёт прорывы даже без богатой лаборатории.', 'Науку оценивают по фактам, а не по предвзятости к автору.'],
      zh: ['即使设备简陋，耐心细致也能带来重大突破。', '衡量科学应看证据，而非研究者身份。'],
      ar: ['العمل المخبري الدقيق يحقق إنجازات حتى دون تجهيزات فاخرة.', 'يُحكم على العلم بالدليل لا بالتحيز ضد هوية الباحث.'],
      fr: ['La rigueur permet de grandes avancées même avec peu de matériel.', 'La science se juge aux preuves, jamais aux préjugés.'],
      pt: ['Trabalho cuidadoso gera avanços mesmo sem luxo.', 'A ciência deve ser julgada por provas, não por preconceitos.'],
      de: ['Geduldige Laborarbeit gelingt auch ohne teure Ausstattung.', 'Wissenschaft zählt nach Belegen, nicht nach Herkunft oder Geschlecht.'],
      ja: ['豪華な設備がなくても地道な実験が大きな発見を生む。', '科学は研究者の属性ではなく証拠で評価すべきだ。'],
      ko: ['화려한 장비가 없어도 끈질긴 실험이 큰 돌파구를 만든다.', '과학은 연구자의 배경이 아니라 증거로 평가해야 한다.']
    },
    relatedPeople: {
      hi: ['अल्बर्ट आइंस्टीन'],
      es: ['Albert Einstein'],
      ru: ['Альберт Эйнштейн'],
      zh: ['爱因斯坦'],
      ar: ['ألبرت أينشتاين'],
      fr: ['Albert Einstein'],
      pt: ['Albert Einstein'],
      de: ['Albert Einstein'],
      ja: ['アインシュタイン'],
      ko: ['아인슈타인']
    },
    relatedTopics: {
      hi: ['रेडियोधर्मिता', 'रसायन विज्ञान', 'नोबेल पुरस्कार'],
      es: ['Radiactividad', 'Química', 'Premio Nobel'],
      ru: ['Радиоактивность', 'Химия', 'Нобелевская премия'],
      zh: ['放射性', '化学', '诺贝尔奖'],
      ar: ['النشاط الإشعاعي', 'الكيمياء', 'جائزة نوبل'],
      fr: ['Radioactivité', 'Chimie', 'Prix Nobel'],
      pt: ['Radioatividade', 'Química', 'Prêmio Nobel'],
      de: ['Radioaktivität', 'Chemie', 'Nobelpreis'],
      ja: ['放射能', '化学', 'ノーベル賞'],
      ko: ['방사능', '화학', '노벨상']
    },
    timelineEvents: [
      { hi: '7 नवंबर को वॉरसॉ में जन्म।', es: 'Nació en Varsovia el 7 de noviembre.', ru: 'Родилась в Варшаве 7 ноября.', zh: '11月7日生于华沙。', ar: 'وُلدت في وارسو في 7 نوفمبر.', fr: 'Naissance à Varsovie le 7 novembre.', pt: 'Nasceu em Varsóvia em 7 de novembro.', de: 'Geboren am 7. November in Warschau.', ja: '11月7日ワルシャワで誕生。', ko: '11월 7일 바르샤바에서 출생.' },
      { hi: 'पेरिस के सोरबोन में दाखिला लिया।', es: 'Ingresó en la Sorbona de París.', ru: 'Поступила в Сорбонну в Париже.', zh: '进入巴黎索邦大学学习。', ar: 'التحقت بجامعة السوربون في باريس.', fr: 'Entra à la Sorbonne à Paris.', pt: 'Ingressou na Sorbonne em Paris.', de: 'Studierte an der Sorbonne in Paris.', ja: 'パリのソルボンヌ大学に入学。', ko: '파리 소르본 대학 입학.' },
      { hi: 'पियरे के साथ पोलोनियम और रेडियम की खोज।', es: 'Descubrió polonio y radio junto a Pierre.', ru: 'Открыла полоний и радий вместе с Пьером.', zh: '与皮埃尔共同发现钋与镭。', ar: 'اكتشفت البولونيوم والراديوم مع بيير.', fr: 'Découvrit polonium et radium avec Pierre.', pt: 'Descobriu polônio e rádio com Pierre.', de: 'Entdeckte mit Pierre Polonium und Radium.', ja: 'ピエールと共にポロニウムとラジウムを発見。', ko: '피에르와 폴로늄·라듐 발견.' },
      { hi: 'भौतिकी में नोबेल पुरस्कार (पहली महिला विजेता)।', es: 'Premio Nobel de Física (primera mujer).', ru: 'Нобелевская премия по физике (первая женщина).', zh: '获诺贝尔物理学奖（首位女性得主）。', ar: 'جائزة نوبل في الفيزياء (أول امرأة).', fr: 'Prix Nobel de physique (première femme).', pt: 'Prêmio Nobel de Física (primeira mulher).', de: 'Nobelpreis für Physik (erste Frau).', ja: 'ノーベル物理学賞受賞（女性初）。', ko: '노벨 물리학상 수상(여성 최초).' },
      { hi: 'अकेले रसायन विज्ञान का नोबेल पुरस्कार जीता।', es: 'Ganó en solitario el Nobel de Química.', ru: 'Единолично получила Нобелевскую премию по химии.', zh: '独自获得诺贝尔化学奖。', ar: 'فازت منفردة بجائزة نوبل في الكيمياء.', fr: 'Prix Nobel de chimie à titre individuel.', pt: 'Venceu sozinha o Nobel de Química.', de: 'Alleinige Nobelpreisträgerin für Chemie.', ja: 'ノーベル化学賞を単独受賞。', ko: '노벨 화학상 단독 수상.' },
      { hi: '4 जुलाई को एप्लास्टिक एनीमिया से निधन।', es: 'Murió el 4 de julio por anemia aplásica.', ru: 'Умерла 4 июля от апластической анемии.', zh: '7月4日因再生障碍性贫血逝世。', ar: 'توفيت في 4 يوليو بسبب فقر الدم اللاتنسجي.', fr: 'Décès le 4 juillet d’anémie aplasique.', pt: 'Morreu em 4 de julho de anemia aplásica.', de: 'Starb am 4. Juli an aplastischer Anämie.', ja: '7月4日再生不良性貧血で死去。', ko: '7월 4일 재생불량성 빈혈로 별세.' }
    ]
  },

  'pers-nikola-tesla': {
    worldview: {
      hi: 'वे साझा बिजली ढाँचे के ज़रिए मानवीय श्रम घटाने और शहरों को जोड़ने का लक्ष्य रखते थे।',
      es: 'Buscaba reducir el trabajo pesado y conectar ciudades mediante redes eléctricas compartidas.',
      ru: 'Он стремился облегчить человеческий труд и связать города общей электросетью.',
      zh: '他希望借公共电力网络减轻人力劳苦、连接城市。',
      ar: 'سعى لتخفيف المشقة وربط المدن عبر بنية كهربائية مشتركة.',
      fr: 'Il voulait alléger le travail humain et relier les villes grâce au réseau électrique.',
      pt: 'Queria reduzir trabalho pesado e conectar cidades por redes elétricas compartilhadas.',
      de: 'Er wollte menschliche Mühe verringern und Städte über Stromnetze verbinden.',
      ja: '共有された電力網で人の労力を減らし、都市を結ぶことを目指した。',
      ko: '공유 전력망으로 인간의 노고를 덜고 도시를 연결하려 했다.'
    },
    signatureWorks: {
      hi: ['एसी इंडक्शन मोटर और पॉलीफ़ेज़ सिस्टम', 'टेस्ला कॉइल (1891)', 'रेडियो-नियंत्रित नाव का आरंभिक प्रदर्शन (1898)'],
      es: ['Motor de inducción CA y sistema polifásico', 'Bobina de Tesla (1891)', 'Demostración de barco radiocontrolado (1898)'],
      ru: ['Асинхронный двигатель переменного тока', 'Катушка Теслы (1891)', 'Радиоуправляемая лодка (1898)'],
      zh: ['交流感应电机与多相系统', '特斯拉线圈（1891）', '无线电遥控船演示（1898）'],
      ar: ['محرك التيار المتردد الحثي ونظام الأطوار', 'ملف تسلا (1891)', 'عرض قارب يُدار بالراديو (1898)'],
      fr: ['Moteur à induction CA et système polyphasé', 'Bobine de Tesla (1891)', 'Bateau radiocommandé (1898)'],
      pt: ['Motor de indução CA e sistema polifásico', 'Bobina de Tesla (1891)', 'Barco controlado por rádio (1898)'],
      de: ['Wechselstrom-Induktionsmotor', 'Tesla-Spule (1891)', 'Funkgesteuertes Boot (1898)'],
      ja: ['交流誘導モーターと多相システム', 'テスラコイル（1891）', '無線操縦ボートの実演（1898）'],
      ko: ['교류 유도 전동기와 다상 시스템', '테슬라 코일(1891)', '무선 조종 보트 시연(1898)']
    },
    societalImpact: {
      hi: 'आधुनिक शहर, कारखाने और घर आज भी उसी एसी बिजली तंत्र पर चलते हैं जिसे उन्होंने आगे बढ़ाया।',
      es: 'Las ciudades, fábricas y hogares modernos siguen funcionando con la corriente alterna que impulsó.',
      ru: 'Современные города, заводы и дома до сих пор работают на переменном токе.',
      zh: '现代城市、工厂与家庭仍依赖他推动的交流电系统。',
      ar: 'ما تزال المدن والمصانع والمنازل تعمل بنظام التيار المتردد الذي دعمه.',
      fr: 'Les villes et foyers modernes fonctionnent toujours grâce au courant alternatif qu’il promut.',
      pt: 'Cidades, fábricas e casas seguem operando com a corrente alternada que ele impulsionou.',
      de: 'Städte, Fabriken und Haushalte nutzen noch heute das Wechselstromnetz.',
      ja: '現代の都市・工場・家庭は今も彼が推進した交流送電で動いている。',
      ko: '현대 도시와 공장, 가정은 지금도 그가 발전시킨 교류 전력망으로 돌아간다.'
    },
    lessonsLearned: {
      hi: ['अच्छे विचारों को आम लोगों तक पहुँचाने के लिए व्यावहारिक साझेदारी ज़रूरी होती है।', 'इंटरनेट मिथकों से वास्तविक इंजीनियरिंग को अलग रखने से वैज्ञानिक की असली विरासत सुरक्षित रहती है।'],
      es: ['Las buenas ideas necesitan alianzas prácticas para llegar a la gente.', 'Separar la ingeniería real de los mitos protege el legado científico.'],
      ru: ['Хорошим идеям нужны деловые партнёры, чтобы дойти до людей.', 'Отделение реальной инженерии от мифов бережёт истинное наследие.'],
      zh: ['好点子需要务实合作才能真正走进生活。', '区分真实工程与网络神话，才能保护科学遗产。'],
      ar: ['الأفكار الجيدة تحتاج شراكات عملية لتصل إلى الناس.', 'فصل الهندسة الحقيقية عن الأساطير يحفظ الإرث العلمي.'],
      fr: ['De bonnes idées ont besoin de partenariats pour atteindre le public.', 'Séparer les faits techniques des mythes protège l’héritage scientifique.'],
      pt: ['Boas ideias precisam de parcerias práticas para alcançar as pessoas.', 'Separar engenharia real de mitos protege o legado.'],
      de: ['Gute Ideen brauchen praktische Partner für den Alltag.', 'Echte Technik von Mythen zu trennen schützt das Erbe.'],
      ja: ['良い発想も実務の協力がなければ日常には届かない。', 'ネットの神話と実工学を分けることが真の業績を守る。'],
      ko: ['좋은 아이디어도 실용적 협력이 있어야 사람들에게 닿는다.', '인터넷 신화와 실제 공학을 구별해야 진짜 유산이 지켜진다.']
    },
    relatedPeople: {
      hi: ['जगदीशचंद्र बोस', 'अल्बर्ट आइंस्टीन'],
      es: ['Jagadish Chandra Bose', 'Albert Einstein'],
      ru: ['Джагадиш Чандра Боше', 'Альберт Эйнштейн'],
      zh: ['贾加迪什·钱德拉·博斯', '爱因斯坦'],
      ar: ['جاغاديش تشاندرا بوس', 'ألبرت أينشتاين'],
      fr: ['Jagadish Chandra Bose', 'Albert Einstein'],
      pt: ['Jagadish Chandra Bose', 'Albert Einstein'],
      de: ['Jagadish Chandra Bose', 'Albert Einstein'],
      ja: ['ジャガディッシュ・チャンドラ・ボース', 'アインシュタイン'],
      ko: ['자가디시 찬드라 보스', '아인슈타인']
    },
    relatedTopics: {
      hi: ['विद्युत अभियांत्रिकी', 'आविष्कार', 'प्रत्यावर्ती धारा'],
      es: ['Ingeniería eléctrica', 'Invención', 'Corriente alterna'],
      ru: ['Электротехника', 'Изобретения', 'Переменный ток'],
      zh: ['电气工程', '发明', '交流电'],
      ar: ['الهندسة الكهربائية', 'الاختراع', 'التيار المتردد'],
      fr: ['Génie électrique', 'Invention', 'Courant alternatif'],
      pt: ['Engenharia elétrica', 'Invenção', 'Corrente alternada'],
      de: ['Elektrotechnik', 'Erfindung', 'Wechselstrom'],
      ja: ['電気工学', '発明', '交流'],
      ko: ['전기공학', '발명', '교류']
    },
    timelineEvents: [
      { hi: '10 जुलाई को स्मिल्यान (वर्तमान क्रोएशिया) में जन्म।', es: 'Nació el 10 de julio en Smiljan (actual Croacia).', ru: 'Родился 10 июля в Смиляне (ныне Хорватия).', zh: '7月10日生于斯米连（今克罗地亚）。', ar: 'وُلد في 10 يوليو في سميلجان (كرواتيا حاليًا).', fr: 'Naissance le 10 juillet à Smiljan (Croatie).', pt: 'Nasceu em 10 de julho em Smiljan (Croácia).', de: 'Geboren am 10. Juli in Smiljan (Kroatien).', ja: '7月10日スミリャン（現クロアチア）で誕生。', ko: '7월 10일 스밀랸(현 크로아티아)에서 출생.' },
      { hi: 'अमेरिका गए और कुछ समय एडिसन के साथ काम किया।', es: 'Se mudó a EE. UU. y trabajó brevemente con Edison.', ru: 'Переехал в США и недолго работал у Эдисона.', zh: '赴美并短暂为爱迪生工作。', ar: 'انتقل إلى أميركا وعمل لفترة وجيزة مع إديسون.', fr: 'S’installa aux États-Unis et travailla brièvement pour Edison.', pt: 'Mudou-se para os EUA e trabalhou brevemente com Edison.', de: 'Zog in die USA und arbeitete kurz für Edison.', ja: '渡米し短期間エジソン下で働いた。', ko: '미국으로 건너가 잠시 에디슨과 일했다.' },
      { hi: 'वेस्टिंगहाउस ने टेस्ला के एसी पेटेंट लाइसेंस किए।', es: 'Westinghouse licenció las patentes de CA de Tesla.', ru: 'Вестингауз купил лицензию на патенты Теслы.', zh: '西屋公司获得特斯拉交流电专利授权。', ar: 'حصلت وستنغهاوس على ترخيص براءات تسلا.', fr: 'Westinghouse acheta la licence des brevets CA.', pt: 'Westinghouse licenciou as patentes CA de Tesla.', de: 'Westinghouse lizenzierte Teslas Wechselstrompatente.', ja: 'ウェスティングハウスが交流特許を契約。', ko: '웨스팅하우스가 교류 특허를 계약했다.' },
      { hi: '1893 के शिकागो विश्व मेले को एसी से रोशन किया।', es: 'La corriente alterna iluminó la Feria de Chicago de 1893.', ru: 'Переменный ток осветил выставку в Чикаго.', zh: '交流电点亮1893年芝加哥世博会。', ar: 'أضاء التيار المتردد معرض شيكاغو العالمي 1893.', fr: 'Le courant alternatif illumina l’Expo de Chicago.', pt: 'A corrente alternada iluminou a Feira de Chicago.', de: 'Wechselstrom beleuchtete die Weltausstellung in Chicago.', ja: '交流電力がシカゴ万博を照らした。', ko: '교류 전력이 시카고 박람회를 밝혔다.' },
      { hi: 'वॉर्डनक्लिफ टॉवर शुरू (बाद में फंडिंग बंद हुई)।', es: 'Inició la torre Wardenclyffe (perdió financiación después).', ru: 'Начал башню Уорденклиф (позднее утратил финансирование).', zh: '动工建造沃登克里弗塔（后因资金中断）。', ar: 'بدأ برج واردنكليف (توقف تمويله لاحقًا).', fr: 'Début de la tour Wardenclyffe (financement interrompu).', pt: 'Iniciou a Torre Wardenclyffe (depois perdeu verba).', de: 'Baubeginn des Wardenclyffe-Turms (später gestoppt).', ja: 'ウォーデンクリフ塔着工（後に資金途絶）。', ko: '워든클리프 타워 착공(후에 자금 중단).' },
      { hi: '7 जनवरी को न्यूयॉर्क में निधन।', es: 'Murió en Nueva York el 7 de enero.', ru: 'Умер в Нью-Йорке 7 января.', zh: '1月7日在纽约逝世。', ar: 'توفي في نيويورك في 7 يناير.', fr: 'Décès à New York le 7 janvier.', pt: 'Morreu em Nova York em 7 de janeiro.', de: 'Starb am 7. Januar in New York.', ja: '1月7日ニューヨークで死去。', ko: '1월 7일 뉴욕에서 별세.' }
    ]
  }
};
