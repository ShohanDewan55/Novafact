import type { PersonalityMultilingualFill } from './personalityMultilingualFill1';

/**
 * Adds the 10 remaining languages (hi, es, ru, zh, ar, fr, pt, de, ja, ko)
 * for Batch 4 lessonsLearned + timelines, and Batch 5–7 timelines (24 figures total).
 */
export const MULTILINGUAL_FILL_BATCH_4_7: Record<string, PersonalityMultilingualFill> = {
  // Batch 4 (9 leaders & polymath)
  'pers-ashoka': {
    lessonsLearned: {
      hi: ['महँगी गलतियाँ खुलेआम स्वीकारने में उन्हें नकारने से ज़्यादा साहस लगता है।', 'विविध मान्यताओं का सम्मान समाज को शांत रखता है।'],
      es: ['Admitir errores costosos exige más fuerza que negarlos.', 'El respeto entre creencias ayuda a la paz en sociedades diversas.'],
      ru: ['Признавать тяжёлые ошибки труднее и сильнее, чем отрицать их.', 'Уважение к разным взглядам помогает сохранять мир.'],
      zh: ['公开承认沉重错误比否认更需要勇气。', '尊重不同信仰有助多元社会保持和平。'],
      ar: ['الاعتراف بالأخطاء المكلفة يحتاج شجاعة أكبر من إنكارها.', 'احترام المعتقدات المتنوعة يحفظ سلام المجتمع.'],
      fr: ['Reconnaître une lourde erreur demande plus de force que la nier.', 'Le respect des croyances apaise les sociétés diverses.'],
      pt: ['Admitir erros graves exige mais força que negá-los.', 'Respeito entre crenças favorece a paz social.'],
      de: ['Schwere Fehler einzugestehen erfordert mehr Stärke als Leugnen.', 'Respekt zwischen Glaubensrichtungen sichert Frieden.'],
      ja: ['重い過ちを公に認めるには否定するより大きな勇気がいる。', '多様な信仰への敬意が社会の平和を支える。'],
      ko: ['큰 실수를 인정하는 일은 부정하는 일보다 더 큰 용기가 필요하다.', '서로 다른 신념을 존중해야 다양한 사회가 평화롭다.']
    },
    timelineEvents: [
      { hi: 'मौर्य राजवंश में जन्म।', es: 'Nació en la dinastía Maurya.', ru: 'Родился в династии Маурьев.', zh: '生于孔雀王朝王室。', ar: 'وُلد في أسرة موريا.', fr: 'Naissance dans la dynastie Maurya.', pt: 'Nasceu na dinastia Máuria.', de: 'Geboren in der Maurya-Dynastie.', ja: 'マウリヤ朝に誕生。', ko: '마우리아 왕조에서 출생.' },
      { hi: 'कलिंग युद्ध लड़ा।', es: 'Libró la guerra de Kalinga.', ru: 'Провёл войну в Калинге.', zh: '发动羯陵伽战争。', ar: 'خاض حرب كالينغا.', fr: 'Guerre de Kalinga.', pt: 'Travou a guerra de Kalinga.', de: 'Führte den Kalinga-Krieg.', ja: 'カリンガ戦争を戦った。', ko: '칼링가 전쟁을 치름.' },
      { hi: 'निधन।', es: 'Falleció.', ru: 'Умер.', zh: '逝世。', ar: 'توفي.', fr: 'Décès.', pt: 'Morreu.', de: 'Starb.', ja: '死去。', ko: '별세.' }
    ]
  },
  'pers-alexander': {
    lessonsLearned: {
      hi: ['स्थायी योजना के बिना विजय नेता के जाने के बाद जल्दी बिखर जाती है।'],
      es: ['La conquista sin un plan duradero se fractura pronto tras la muerte del líder.'],
      ru: ['Завоевания без прочного плана быстро распадаются после ухода лидера.'],
      zh: ['缺乏长远规划的征服会在领袖离世后迅速分裂。'],
      ar: ['الفتح بلا خطة دائمة يتفكك سريعًا بعد رحيل القائد.'],
      fr: ['Une conquête sans plan durable se fragmente vite après le chef.'],
      pt: ['Conquista sem plano duradouro se divide rápido após o líder partir.'],
      de: ['Eroberung ohne dauerhaften Plan zerfällt rasch nach dem Tod des Herrschers.'],
      ja: ['永続的な計画のない征服は指導者を失うとすぐ分裂する。'],
      ko: ['지속적인 계획 없는 정복은 지도자가 떠나면 곧 갈라진다.']
    },
    timelineEvents: [
      { hi: 'मैसेडोन में जन्म।', es: 'Nació en Macedonia.', ru: 'Родился в Македонии.', zh: '生于马其顿。', ar: 'وُلد في مقدونيا.', fr: 'Naissance en Macédoine.', pt: 'Nasceu na Macedônia.', de: 'Geboren in Makedonien.', ja: 'マケドニアで誕生。', ko: '마케도니아에서 출생.' },
      { hi: 'टायर की घेराबंदी।', es: 'Sitio de Tiro.', ru: 'Осада Тира.', zh: '围攻推罗城。', ar: 'حصار صور.', fr: 'Siège de Tyr.', pt: 'Cerco de Tiro.', de: 'Belagerung von Tyros.', ja: 'ティルス包囲戦。', ko: '티레 포위전.' },
      { hi: 'पर्सेपोलिस को जलाया जाना।', es: 'Incendio de Persépolis.', ru: 'Сожжение Персеполя.', zh: '焚毁波斯波利斯。', ar: 'إحراق برسبوليس.', fr: 'Incendie de Persépolis.', pt: 'Incêndio de Persépolis.', de: 'Niederbrennung von Persepolis.', ja: 'ペルセポリス炎上。', ko: '페르세폴리스 방화.' },
      { hi: 'जून में बेबीलोन में निधन।', es: 'Murió en Babilonia en junio.', ru: 'Умер в Вавилоне в июне.', zh: '6月在巴比伦逝世。', ar: 'توفي في بابل في يونيو.', fr: 'Décès à Babylone en juin.', pt: 'Morreu na Babilônia em junho.', de: 'Starb im Juni in Babylon.', ja: '6月バビロンで死去。', ko: '6월 바빌론에서 별세.' }
    ]
  },
  'pers-julius-caesar': {
    lessonsLearned: {
      hi: ['जब सत्ता एक व्यक्ति में सिमट जाती है तो पुरानी संस्थागत रोक जल्दी टूटती है।'],
      es: ['Cuando el poder se concentra en una persona, los contrapesos caen rápido.'],
      ru: ['Когда власть в одних руках, прежние сдержки быстро ломаются.'],
      zh: ['当权力集中于一人时，原有制度制衡会迅速瓦解。'],
      ar: ['عندما تتركز السلطة في يد واحدة، تنهار الضوابط المؤسسية سريعًا.'],
      fr: ['Quand le pouvoir se concentre sur un seul homme, les garde-fous cèdent vite.'],
      pt: ['Quando o poder se concentra em um só, freios institucionais quebram rápido.'],
      de: ['Wenn Macht bei einer Person liegt, brechen Kontrollen rasch weg.'],
      ja: ['権力が一人に集まると、従来の抑制機能は早く崩れる。'],
      ko: ['권력이 한 사람에게 모이면 기존 제도의 견제가 빠르게 무너진다.']
    },
    timelineEvents: [
      { hi: 'रोम में जन्म।', es: 'Nació en Roma.', ru: 'Родился в Риме.', zh: '生于罗马。', ar: 'وُلد في روما.', fr: 'Naissance à Rome.', pt: 'Nasceu em Roma.', de: 'Geboren in Rom.', ja: 'ローマで誕生。', ko: '로마에서 출생.' },
      { hi: 'गॉल की विजय।', es: 'Conquista de las Galias.', ru: 'Завоевание Галлии.', zh: '征服高卢。', ar: 'فتح بلاد الغال.', fr: 'Conquête de la Gaule.', pt: 'Conquista da Gália.', de: 'Eroberung Galliens.', ja: 'ガリア征服。', ko: '갈리아 정복.' },
      { hi: 'रुबिकॉन नदी पार की।', es: 'Cruzó el Rubicón.', ru: 'Перешёл Рубикон.', zh: '渡过卢比孔河。', ar: 'عبر نهر روبيكون.', fr: 'Franchit le Rubicon.', pt: 'Cruzou o Rubicão.', de: 'Überschritt den Rubikon.', ja: 'ルビコン川を渡った。', ko: '루비콘강 도하.' },
      { hi: '15 मार्च को हत्या हुई।', es: 'Asesinado el 15 de marzo.', ru: 'Убит 15 марта.', zh: '3月15日遇刺。', ar: 'اغتيل في 15 مارس.', fr: 'Assassiné le 15 mars.', pt: 'Assassinado em 15 de março.', de: 'Am 15. März ermordet.', ja: '3月15日暗殺。', ko: '3월 15일 암살됨.' }
    ]
  },
  'pers-genghis-khan': {
    lessonsLearned: {
      hi: ['ईमानदार इतिहास प्रशासनिक कौशल और भारी मानवीय कीमत—दोनों को दर्ज करता है।'],
      es: ['La historia honesta registra tanto la habilidad administrativa como el alto costo humano.'],
      ru: ['Честная история фиксирует и управление, и огромные человеческие потери.'],
      zh: ['诚实的历史会同时记录治理能力与沉重的人道代价。'],
      ar: ['التاريخ الصادق يسجل المهارة الإدارية والثمن البشري الفادح معًا.'],
      fr: ['Une histoire honnête note autant l’organisation que le lourd coût humain.'],
      pt: ['História honesta registra habilidade administrativa e alto custo humano.'],
      de: ['Ehrliche Geschichte nennt sowohl Organisationstalent als auch den hohen Preis.'],
      ja: ['誠実な歴史は統治の巧みさと甚大な人的被害の両方を記す。'],
      ko: ['정직한 역사는 행정 능력과 막대한 인명 피해를 함께 기록한다.']
    },
    timelineEvents: [
      { hi: 'तेमुजिन के रूप में जन्म।', es: 'Nació como Temujin.', ru: 'Родился под именем Тэмуджин.', zh: '出生，本名铁木真。', ar: 'وُلد باسم تيموجين.', fr: 'Naissance sous le nom de Temujin.', pt: 'Nasceu como Temujin.', de: 'Als Temüdschin geboren.', ja: 'テムジンとして誕生。', ko: '테무진으로 출생.' },
      { hi: 'चंगेज़ ख़ान घोषित हुए।', es: 'Proclamado Gengis Kan.', ru: 'Провозглашён Чингисханом.', zh: '被推举为成吉思汗。', ar: 'أُعلن جنكيز خان.', fr: 'Proclamé Gengis Khan.', pt: 'Proclamado Genghis Khan.', de: 'Zum Dschingis Khan ernannt.', ja: 'チンギス・ハンに即位。', ko: '칭기즈 칸으로 추대.' },
      { hi: 'अगस्त में निधन।', es: 'Murió en agosto.', ru: 'Умер в августе.', zh: '8月逝世。', ar: 'توفي في أغسطس.', fr: 'Décès en août.', pt: 'Morreu em agosto.', de: 'Starb im August.', ja: '8月死去。', ko: '8월 별세.' }
    ]
  },
  'pers-lincoln': {
    lessonsLearned: {
      hi: ['छोटे और ईमानदार शब्द लंबे भाषणों से अधिक टिकते हैं।', 'स्थायी बदलाव के लिए अस्थायी आदेश नहीं, पक्का कानून ज़रूरी है।'],
      es: ['Las palabras breves y honestas duran más que los discursos largos.', 'El cambio duradero requiere leyes permanentes, no solo órdenes temporales.'],
      ru: ['Короткие честные слова переживают длинные речи.', 'Прочные перемены требуют закона, а не временных указов.'],
      zh: ['简短真诚的言语常比长篇演说更持久。', '持久改变需要永久法律，而非临时命令。'],
      ar: ['الكلمات القصيرة الصادقة تدوم أكثر من الخطب الطويلة.', 'التغيير الدائم يحتاج قانونًا ثابتًا لا أوامر مؤقتة.'],
      fr: ['Des mots courts et sincères durent plus que de longs discours.', 'Un changement durable exige une loi, pas un simple décret.'],
      pt: ['Palavras curtas e honestas duram mais que longos discursos.', 'Mudança duradoura requer lei permanente, não ordem temporária.'],
      de: ['Kurze, ehrliche Worte überdauern lange Reden.', 'Dauerhafter Wandel braucht feste Gesetze statt vorläufiger Erlasse.'],
      ja: ['短く誠実な言葉は長い演説より長く残る。', '確かな変化には一時的な命令ではなく恒久の法律が要る。'],
      ko: ['짧고 정직한 말이 긴 연설보다 오래 남는다.', '지속적 변화에는 임시 명령이 아니라 영구적인 법이 필요하다.']
    },
    timelineEvents: [
      { hi: '12 फरवरी को केंटकी में जन्म।', es: 'Nació el 12 de febrero en Kentucky.', ru: 'Родился 12 февраля в Кентукки.', zh: '2月12日生于肯塔基。', ar: 'وُلد في 12 فبراير بكنتاكي.', fr: 'Naissance le 12 février au Kentucky.', pt: 'Nasceu em 12 de fevereiro em Kentucky.', de: 'Geboren am 12. Februar in Kentucky.', ja: '2月12日ケンタッキー州で誕生。', ko: '2월 12일 켄터키에서 출생.' },
      { hi: 'गृहयुद्ध शुरू होते समय पद सँभाला।', es: 'Asumió el cargo al comenzar la Guerra Civil.', ru: 'Вступил в должность с началом Гражданской войны.', zh: '在内战爆发时就任总统。', ar: 'تولى المنصب مع بدء الحرب الأهلية.', fr: 'Prise de fonction au début de la guerre civile.', pt: 'Assumiu o cargo no início da Guerra Civil.', de: 'Amtsantritt zu Beginn des Bürgerkriegs.', ja: '南北戦争開戦期に大統領就任。', ko: '남북전쟁 발발 무렵 취임.' },
      { hi: 'मुक्ति उद्घोषणा और गेटिसबर्ग भाषण।', es: 'Proclamación de Emancipación y discurso de Gettysburg.', ru: 'Прокламация об освобождении и речь в Геттисберге.', zh: '发表《解放宣言》与葛底斯堡演说。', ar: 'إعلان التحرير وخطاب غيتيسبرغ.', fr: 'Proclamation d’émancipation et discours de Gettysburg.', pt: 'Proclamação de Emancipação e discurso de Gettysburg.', de: 'Emanzipationserklärung und Gettysburg-Rede.', ja: '奴隷解放宣言とゲティスバーグ演説。', ko: '노예해방선언과 게티즈버그 연설.' },
      { hi: '15 अप्रैल को हत्या; दिसंबर में 13वाँ संशोधन पारित।', es: 'Asesinado el 15 de abril; Enmienda 13 ratificada en diciembre.', ru: 'Убит 15 апреля; 13-я поправка ратифицирована в декабре.', zh: '4月15日遇刺；12月批准第十三修正案。', ar: 'اغتيل في 15 أبريل؛ وصُودق على التعديل الثالث عشر في ديسمبر.', fr: 'Assassiné le 15 avril ; 13e amendement ratifié en décembre.', pt: 'Assassinado em 15 de abril; 13ª Emenda ratificada.', de: 'Am 15. April ermordet; 13. Zusatzartikel im Dezember ratifiziert.', ja: '4月15日暗殺、12月に憲法修正第13条批准。', ko: '4월 15일 암살, 12월 수정헌법 13조 비준.' }
    ]
  },
  'pers-gandhi': {
    lessonsLearned: {
      hi: ['रोज़मर्रा के मुद्दे अमूर्त नारों से ज़्यादा लोगों को जोड़ते हैं।', 'किसी नेता का सम्मान करने का अर्थ उसकी दर्ज कमियों को छिपाना नहीं।'],
      es: ['Los problemas cotidianos movilizan más que las consignas abstractas.', 'Admirar a un líder no obliga a ocultar sus fallos documentados.'],
      ru: ['Бытовые вопросы сплачивают людей быстрее громких лозунгов.', 'Уважение к лидеру не означает замалчивание его ошибок.'],
      zh: ['日常切身议题比空洞口号更能凝聚人心。', '敬仰一位领袖并不意味着忽视有据可查的缺点。'],
      ar: ['القضايا اليومية تحرك الناس أكثر من الشعارات المجردة.', 'الإعجاب بقائد لا يعني تجاهل أخطائه الموثقة.'],
      fr: ['Les enjeux concrets mobilisent mieux que les slogans abstraits.', 'Admirer un dirigeant ne veut pas dire taire ses travers.'],
      pt: ['Questões do dia a dia mobilizam mais que slogans vagos.', 'Admirar um líder não impede reconhecer falhas documentadas.'],
      de: ['Alltagsfragen bewegen mehr als abstrakte Parolen.', 'Anerkennung heißt nicht, belegte Schwächen auszublenden.'],
      ja: ['身近な課題は抽象的なスローガンより人を動かす。', '指導者を敬うことは記録された欠点を無視することではない。'],
      ko: ['일상의 문제가 추상적 구호보다 사람을 빠르게 움직인다.', '지도자를 존경한다고 기록된 한계를 숨길 필요는 없다.']
    },
    timelineEvents: [
      { hi: '2 अक्टूबर को पोरबंदर में जन्म।', es: 'Nació el 2 de octubre en Porbandar.', ru: 'Родился 2 октября в Порбандаре.', zh: '10月2日生于波尔本德尔。', ar: 'وُلد في 2 أكتوبر في بوربندر.', fr: 'Naissance le 2 octobre à Porbandar.', pt: 'Nasceu em 2 de outubro em Porbandar.', de: 'Geboren am 2. Oktober in Porbandar.', ja: '10月2日ポールバンダルで誕生。', ko: '10월 2일 포르반다르에서 출생.' },
      { hi: 'दक्षिण अफ्रीका में प्रवास और कार्य।', es: 'Años en Sudáfrica.', ru: 'Годы жизни в Южной Африке.', zh: '南非岁月。', ar: 'سنواته في جنوب أفريقيا.', fr: 'Années en Afrique du Sud.', pt: 'Anos na África do Sul.', de: 'Jahre in Südafrika.', ja: '南アフリカでの活動期。', ko: '남아프리카 시기.' },
      { hi: '12 मार्च को नमक सत्याग्रह शुरू हुआ।', es: 'Inició la Marcha de la Sal el 12 de marzo.', ru: '12 марта начался Соляной поход.', zh: '3月12日开始食盐长征。', ar: 'بدأت مسيرة الملح في 12 مارس.', fr: 'Début de la Marche du sel (12 mars).', pt: 'Marcha do Sal iniciada em 12 de março.', de: 'Salzmarsch begann am 12. März.', ja: '3月12日塩の行進開始。', ko: '3월 12일 소금 행진 시작.' },
      { hi: '8 अगस्त को भारत छोड़ो आंदोलन का आह्वान।', es: 'Llamado Quit India (8 de agosto).', ru: 'Призыв «Вон из Индии» (8 августа).', zh: '8月8日发出“退出印度”呼吁。', ar: 'دعوة «غادروا الهند» في 8 أغسطس.', fr: 'Appel Quit India (8 août).', pt: 'Apelo Quit India (8 de agosto).', de: 'Quit-India-Aufruf (8. August).', ja: '8月8日インド退去運動の呼びかけ。', ko: '8월 8일 인도 퇴거 촉구.' },
      { hi: '30 जनवरी को नई दिल्ली में हत्या।', es: 'Asesinado el 30 de enero en Nueva Delhi.', ru: 'Убит 30 января в Нью-Дели.', zh: '1月30日在新德里遇刺。', ar: 'اغتيل في 30 يناير في نيودلهي.', fr: 'Assassiné le 30 janvier à New Delhi.', pt: 'Assassinado em 30 de janeiro em Nova Déli.', de: 'Am 30. Januar in Neu-Delhi ermordet.', ja: '1月30日ニューデリーで暗殺。', ko: '1월 30일 뉴델리에서 암살.' }
    ]
  },
  'pers-mandela': {
    lessonsLearned: {
      hi: ['सुलह के लिए संयम चाहिए—और एक कार्यकाल बाद पद छोड़ने की समझ भी।'],
      es: ['La reconciliación exige mesura y saber retirarse tras un solo mandato.'],
      ru: ['Примирение требует сдержанности и умения уйти после одного срока.'],
      zh: ['和解需要克制，也需要懂得一任后体面退场。'],
      ar: ['المصالحة تحتاج إلى ضبط النفس ومعرفة وقت التنحي بعد ولاية واحدة.'],
      fr: ['La réconciliation demande retenue et sens du retrait après un mandat.'],
      pt: ['Reconciliação exige contenção e saber sair após um mandato.'],
      de: ['Versöhnung braucht Maß — und die Einsicht, nach einer Amtszeit abzutreten.'],
      ja: ['和解には自制と、1期で退く判断力が求められる。'],
      ko: ['화해에는 절제와 한 임기 뒤 물러날 줄 아는 지혜가 필요하다.']
    },
    timelineEvents: [
      { hi: '18 जुलाई को मवेज़ो में जन्म।', es: 'Nació el 18 de julio en Mvezo.', ru: 'Родился 18 июля в Мвезо.', zh: '7月18日生于姆韦佐。', ar: 'وُلد في 18 يوليو في مفيزو.', fr: 'Naissance le 18 juillet à Mvezo.', pt: 'Nasceu em 18 de julho em Mvezo.', de: 'Geboren am 18. Juli in Mvezo.', ja: '7月18日ムヴェゾで誕生。', ko: '7월 18일 음베조에서 출생.' },
      { hi: 'आजीवन कारावास की सज़ा सुनाई गई।', es: 'Condenado a cadena perpetua.', ru: 'Приговорён к пожизненному заключению.', zh: '被判处终身监禁。', ar: 'حُكم عليه بالسجن المؤبد.', fr: 'Condamné à la prison à vie.', pt: 'Condenado à prisão perpétua.', de: 'Zu lebenslanger Haft verurteilt.', ja: '終身刑の判決を受けた。', ko: '종신형 선고.' },
      { hi: '11 फरवरी को जेल से रिहा हुए।', es: 'Liberado el 11 de febrero.', ru: 'Освобождён 11 февраля.', zh: '2月11日获释。', ar: 'أُفرج عنه في 11 فبراير.', fr: 'Libéré le 11 février.', pt: 'Libertado em 11 de fevereiro.', de: 'Am 11. Februar freigelassen.', ja: '2月11日釈放。', ko: '2월 11일 석방.' },
      { hi: '10 मई को राष्ट्रपति पद की शपथ ली।', es: 'Investido presidente el 10 de mayo.', ru: 'Вступил в должность президента 10 мая.', zh: '5月10日就任总统。', ar: 'تولى الرئاسة في 10 مايو.', fr: 'Investi président le 10 mai.', pt: 'Empossado presidente em 10 de maio.', de: 'Am 10. Mai als Präsident vereidigt.', ja: '5月10日大統領就任。', ko: '5월 10일 대통령 취임.' },
      { hi: '5 दिसंबर को निधन।', es: 'Murió el 5 de diciembre.', ru: 'Умер 5 декабря.', zh: '12月5日逝世。', ar: 'توفي في 5 ديسمبر.', fr: 'Décès le 5 décembre.', pt: 'Morreu em 5 de dezembro.', de: 'Starb am 5. Dezember.', ja: '12月5日死去。', ko: '12월 5일 별세.' }
    ]
  },
  'pers-mother-teresa': {
    lessonsLearned: {
      hi: ['अच्छी नीयत तभी बेहतर फल देती है जब साथ में उचित चिकित्सा और पारदर्शी लेखा-जोखा हो।'],
      es: ['Las buenas intenciones rinden más junto con atención médica adecuada y cuentas claras.'],
      ru: ['Добрые намерения работают лучше с качественной медициной и прозрачностью.'],
      zh: ['善意若能配上规范医疗与透明账目，效果会更好。'],
      ar: ['النوايا الحسنة تثمر أكثر مع الرعاية الطبية السليمة والشفافية المالية.'],
      fr: ['Les bonnes intentions s’expriment mieux avec des soins adaptés et des comptes clairs.'],
      pt: ['Boas intenções rendem mais com cuidado médico adequado e transparência.'],
      de: ['Gute Absichten wirken am besten mit sauberer Medizin und klaren Abrechnungen.'],
      ja: ['善意は適切な医療と透明な会計が伴ってこそ最も実を結ぶ。'],
      ko: ['선의는 적절한 의료와 투명한 회계가 함께할 때 더 큰 효과를 낸다.']
    },
    timelineEvents: [
      { hi: '26 अगस्त को स्कोप्ये में जन्म।', es: 'Nació el 26 de agosto en Skopie.', ru: 'Родилась 26 августа в Скопье.', zh: '8月26日生于斯科普里。', ar: 'وُلدت في 26 أغسطس في سكوبيي.', fr: 'Naissance le 26 août à Skopje.', pt: 'Nasceu em 26 de agosto em Escópia.', de: 'Geboren am 26. August in Skopje.', ja: '8月26日スコピエで誕生。', ko: '8월 26일 스코페에서 출생.' },
      { hi: 'मिशनरीज़ ऑफ़ चैरिटी की स्थापना की।', es: 'Fundó las Misioneras de la Caridad.', ru: 'Основала «Миссионерок милосердия».', zh: '创立仁爱传教会。', ar: 'أسست راهبات المحبة.', fr: 'Fonda les Missionnaires de la Charité.', pt: 'Fundou as Missionárias da Caridade.', de: 'Gründete die Missionarinnen der Nächstenliebe.', ja: '神の愛の宣教者会を設立。', ko: '사랑의 선교회 설립.' },
      { hi: 'नोबेल शांति पुरस्कार मिला।', es: 'Recibió el Premio Nobel de la Paz.', ru: 'Получила Нобелевскую премию мира.', zh: '获诺贝尔和平奖。', ar: 'نالت جائزة نوبل للسلام.', fr: 'Reçut le prix Nobel de la paix.', pt: 'Recebeu o Prêmio Nobel da Paz.', de: 'Erhielt den Friedensnobelpreis.', ja: 'ノーベル平和賞受賞。', ko: '노벨 평화상 수상.' },
      { hi: '5 सितंबर को कोलकाता में निधन।', es: 'Murió el 5 de septiembre en Calcuta.', ru: 'Умерла 5 сентября в Калькутте.', zh: '9月5日在加尔各答逝世。', ar: 'توفيت في 5 سبتمبر في كلكتا.', fr: 'Décès le 5 septembre à Calcutta.', pt: 'Morreu em 5 de setembro em Calcutá.', de: 'Starb am 5. September in Kalkutta.', ja: '9月5日コルカタで死去。', ko: '9월 5일 콜카타에서 별세.' },
      { hi: 'सितंबर में संत घोषित की गईं।', es: 'Canonizada en septiembre.', ru: 'Канонизирована в сентябре.', zh: '9月被封圣。', ar: 'أُعلنت قديّسة في سبتمبر.', fr: 'Canonisée en septembre.', pt: 'Canonizada em setembro.', de: 'Im September heiliggesprochen.', ja: '9月に列聖。', ko: '9월 시성됨.' }
    ]
  },
  'pers-da-vinci': {
    lessonsLearned: {
      hi: ['व्यापक जिज्ञासा तब सबसे चमकती है जब काम को पूरा भी किया जाए।'],
      es: ['La curiosidad amplia brilla más cuando se combina con terminar lo que se empieza.'],
      ru: ['Широкая любознательность ярче всего в сочетании с умением доводить дела до конца.'],
      zh: ['广博的好奇心若配上善始善终，才能大放异彩。'],
      ar: ['الفضول الواسع يثمر أكثر عندما يقترن بإنجاز ما تبدأه.'],
      fr: ['La curiosité s’épanouit mieux quand on termine ce qu’on commence.'],
      pt: ['Curiosidade ampla brilha mais junto com concluir o que se começa.'],
      de: ['Große Neugier wirkt am stärksten, wenn Projekte auch abgeschlossen werden.'],
      ja: ['幅広い好奇心は始めたことをやり遂げる力と組んで輝く。'],
      ko: ['폭넓은 호기심은 시작한 일을 끝마치는 힘과 함께할 때 빛난다.']
    },
    timelineEvents: [
      { hi: '15 अप्रैल को फ़्लोरेंस के पास जन्म।', es: 'Nació el 15 de abril cerca de Florencia.', ru: 'Родился 15 апреля близ Флоренции.', zh: '4月15日生于佛罗伦萨附近。', ar: 'وُلد في 15 أبريل قرب فلورنسا.', fr: 'Naissance le 15 avril près de Florence.', pt: 'Nasceu em 15 de abril perto de Florença.', de: 'Geboren am 15. April nahe Florenz.', ja: '4月15日フィレンツェ近郊で誕生。', ko: '4월 15일 피렌체 인근에서 출생.' },
      { hi: 'मिलान में "द लास्ट सपर" चित्रित किया।', es: 'Pintó La última cena en Milán.', ru: 'Написал «Тайную вечерю» в Милане.', zh: '在米兰创作《最后的晚餐》。', ar: 'رسم «العشاء الأخير» في ميلانو.', fr: 'Peignit La Cène à Milan.', pt: 'Pintou A Última Ceia em Milão.', de: 'Malte Das Abendmahl in Mailand.', ja: 'ミラノで『最後の晩餐』を制作。', ko: '밀라노에서 『최후의 만찬』 제작.' },
      { hi: '"मोना लिसा" शुरू की।', es: 'Comenzó la Mona Lisa.', ru: 'Начал «Мону Лизу».', zh: '开始创作《蒙娜丽莎》。', ar: 'بدأ لوحة الموناليزا.', fr: 'Commença La Joconde.', pt: 'Iniciou a Mona Lisa.', de: 'Begann die Mona Lisa.', ja: '『モナ・リザ』着手。', ko: '『모나리자』 착수.' },
      { hi: '2 मई को फ़्रांस में निधन।', es: 'Murió el 2 de mayo en Francia.', ru: 'Умер 2 мая во Франции.', zh: '5月2日在法国逝世。', ar: 'توفي في 2 مايو بفرنسا.', fr: 'Décès le 2 mai en France.', pt: 'Morreu em 2 de maio na França.', de: 'Starb am 2. Mai in Frankreich.', ja: '5月2日フランスで死去。', ko: '5월 2일 프랑스에서 별세.' }
    ]
  },

  // Batch 5 (4 religious figures)
  'pers-muhammad': {
    timelineEvents: [
      { hi: 'मक्का में पारंपरिक जन्म वर्ष।', es: 'Año tradicional de nacimiento en La Meca.', ru: 'Традиционный год рождения в Мекке.', zh: '传统记载生于麦加。', ar: 'العام التقليدي للميلاد في مكة.', fr: 'Année traditionnelle de naissance à La Mecque.', pt: 'Ano tradicional de nascimento em Meca.', de: 'Traditionelles Geburtsjahr in Mekka.', ja: 'メッカでの伝承生年。', ko: '메카의 전통적 출생 연도.' },
      { hi: 'मदीना हिजरत; इस्लामी कैलेंडर की शुरुआत।', es: 'Hégira a Medina; inicio del calendario islámico.', ru: 'Хиджра в Медину; начало исламского календаря.', zh: '迁徙至麦地那，伊斯兰历开端。', ar: 'الهجرة إلى المدينة وبدء التقويم الهجري.', fr: 'Hégire à Médine ; début du calendrier islamique.', pt: 'Hégira para Medina; início do calendário islâmico.', de: 'Hidschra nach Medina; Beginn des islamischen Kalenders.', ja: 'メディナへのヒジュラ、イスラーム暦開始。', ko: '메디나로의 히즈라, 이슬람력 시작.' },
      { hi: 'हुदैबिया की संधि हुई।', es: 'Se negoció el Tratado de Hudaybiyyah.', ru: 'Заключён Худайбийский договор.', zh: '达成侯代比亚和约。', ar: 'إبرام صلح الحديبية.', fr: 'Traité de Houdaybiya.', pt: 'Tratado de Hudaybiyyah.', de: 'Vertrag von Hudaibiya.', ja: 'フダイビヤの和議。', ko: '후다이비야 조약 체결.' },
      { hi: '8 जून 632 को मदीना में निधन।', es: 'Murió en Medina el 8 de junio de 632.', ru: 'Умер в Медине 8 июня 632 года.', zh: '632年6月8日在麦地那逝世。', ar: 'توفي في المدينة في 8 يونيو 632.', fr: 'Décès à Médine le 8 juin 632.', pt: 'Morreu em Medina em 8 de junho de 632.', de: 'Starb am 8. Juni 632 in Medina.', ja: '632年6月8日メディナで死去。', ko: '632년 6월 8일 메디나에서 별세.' }
    ]
  },
  'pers-moses': {
    timelineEvents: [
      { hi: 'निर्गमन का पारंपरिक अनुमान (पुरातत्व से असत्यापित)।', es: 'Estimación tradicional del Éxodo (no confirmada arqueológicamente).', ru: 'Традиционная датировка Исхода (археологически не подтверждена).', zh: '传统估算的出埃及年代（缺乏考古实证）。', ar: 'تقدير تقليدي للخروج (غير مؤكد أثريًا).', fr: 'Estimation traditionnelle de l’Exode (non confirmée).', pt: 'Estimativa tradicional do Êxodo (não confirmada).', de: 'Traditionelle Datierung des Auszugs (archäologisch unbelegt).', ja: '出エジプトの伝承年代（考古学的未確認）。', ko: '출애굽의 전통적 추정 시기(고고학적으로 미확인).' },
      { hi: 'मर्नेप्टा शिलालेख पर "इज़राइल" का पहला बाहरी उल्लेख।', es: 'Primera mención externa de «Israel» en la estela de Merneptah.', ru: 'Первое внешнее упоминание «Израиля» на стеле Мернептаха.', zh: '梅尔涅普塔石碑上首次出现“以色列”外部记载。', ar: 'أول ذكر خارجي لإسرائيل على مسلة مرنبتاح.', fr: 'Première mention d’« Israël » sur la stèle de Mérenptah.', pt: 'Primeira menção externa a «Israel» na estela de Merneptah.', de: 'Erste Erwähnung „Israels“ auf der Merenptah-Stele.', ja: 'メルエンプタハ碑文での「イスラエル」最古の外部記録。', ko: '메르넵타 비석에 등장한 ‘이스라엘’ 최초의 외부 기록.' },
      { hi: 'शास्त्र ग्रंथ तोराह/पेंटाट्यूक में संकलित।', es: 'Relatos recopilados en el Pentateuco/Torá.', ru: 'Тексты сведены в Пятикнижие / Тору.', zh: '经典记述编纂为《摩西五经》/《托拉》。', ar: 'تدوين الروايات في التوراة (الأسفار الخمسة).', fr: 'Récits compilés dans le Pentateuque / la Torah.', pt: 'Relatos reunidos no Pentateuco/Torá.', de: 'Überlieferungen im Pentateuch / in der Tora gesammelt.', ja: '伝承がモーセ五書／トーラーに編纂。', ko: '전승이 모세오경/토라로 편찬됨.' }
    ]
  },
  'pers-jesus': {
    timelineEvents: [
      { hi: 'हेरोद के शासन के अंत के पास अनुमानित जन्म।', es: 'Nacimiento estimado hacia el final del reinado de Herodes.', ru: 'Предполагаемое рождение в конце правления Ирода.', zh: '推定生于希律王统治末期。', ar: 'ميلاد تقديري قرب نهاية حكم هيرودس.', fr: 'Naissance estimée vers la fin du règne d’Hérode.', pt: 'Nascimento estimado perto do fim do reinado de Herodes.', de: 'Geschätzte Geburt gegen Ende der Herrschaft des Herodes.', ja: 'ヘロデ王の治世末期頃の推定誕生。', ko: '헤로데 통치 말기경 추정 출생.' },
      { hi: 'गैलीली और जूडिया में सार्वजनिक शिक्षा की शुरुआत।', es: 'Inicio de su enseñanza pública en Galilea y Judea.', ru: 'Начало проповеди в Галилее и Иудее.', zh: '在加利利与犹太地区开始公开宣教。', ar: 'بدء تعاليمه العلنية في الجليل ويهودا.', fr: 'Début de son enseignement en Galilée et Judée.', pt: 'Início do ensino público na Galileia e Judeia.', de: 'Beginn der Lehrtätigkeit in Galiläa und Judäa.', ja: 'ガリラヤとユダヤで公の教えを開始。', ko: '갈릴래아와 유다에서 공적 가르침 시작.' },
      { hi: 'पिलातुस के अधीन क्रूस पर चढ़ाए जाने की घटना (ईसाई/ऐतिहासिक मत); इस्लामी मत में अल्लाह द्वारा उठाए गए।', es: 'Crucifixión bajo Pilato (visión cristiana/histórica); elevado por Dios (visión islámica).', ru: 'Распятие при Пилате (христианский/исторический взгляд); вознесение (исламский взгляд).', zh: '基督教与历史学多认为在彼拉多下受难；伊斯兰教认为被真主升举。', ar: 'الصلب في عهد بيلاطس (رؤية مسيحية/تاريخية)؛ رفعه الله إليه (رؤية إسلامية).', fr: 'Crucifixion sous Pilate (vision chrétienne/historique) ; élevé par Dieu (islam).', pt: 'Crucificação sob Pilatos (visão cristã/histórica); elevado por Deus (islão).', de: 'Kreuzigung unter Pilatus (christl./hist. Sicht); von Gott emporgehoben (Islam).', ja: 'ピラトの下での磔刑（キリスト教・歴史観）／神による昇天（イスラーム観）。', ko: '빌라도 아래 십자가형(기독교·역사 견해) / 신에게 올려짐(이슬람 견해).' }
    ]
  },
  'pers-buddha': {
    timelineEvents: [
      { hi: 'लुम्बिनी में जन्म (विद्वानों के दो प्रमुख अनुमान)।', es: 'Nacimiento en Lumbini (dos estimaciones académicas principales).', ru: 'Рождение в Лумбини (две основные оценки учёных).', zh: '生于蓝毗尼（学界两大主要估算）。', ar: 'الميلاد في لومبيني (تقديران أكاديميان رئيسيان).', fr: 'Naissance à Lumbini (deux estimations principales).', pt: 'Nascimento em Lumbini (duas estimativas principais).', de: 'Geburt in Lumbini (zwei Hauptschätzungen).', ja: 'ルンビニで誕生（主な2つの学説年代）。', ko: '룸비니에서 출생(학계의 두 주요 추정).' },
      { hi: 'बोधगया में बोधि वृक्ष के नीचे ज्ञान प्राप्ति।', es: 'Iluminación bajo el árbol Bodhi en Bodh Gaya.', ru: 'Просветление под деревом Бодхи в Бодхгае.', zh: '在菩提伽耶菩提树下觉悟。', ar: 'الاستنارة تحت شجرة البوذي في بودغايا.', fr: 'Éveil sous l’arbre de la Bodhi à Bodh Gaya.', pt: 'Iluminação sob a árvore Bodhi em Bodh Gaya.', de: 'Erwachen unter dem Bodhi-Baum in Bodhgaya.', ja: 'ブッダガヤの菩提樹の下で悟りを開く。', ko: '보드가야 보리수 아래에서 깨달음.' },
      { hi: 'लगभग 80 वर्ष की आयु में कुशीनगर में परिनिर्वाण।', es: 'Murió en Kushinagar cerca de los 80 años.', ru: 'Умер в Кушинагаре около 80 лет.', zh: '约80岁在拘尸那迦圆寂。', ar: 'توفي في كوشيناغار نحو الثمانين.', fr: 'Mort à Kushinagar vers 80 ans.', pt: 'Morreu em Kushinagar por volta dos 80 anos.', de: 'Starb in Kushinagar mit etwa 80 Jahren.', ja: '80歳頃クシナガラで入滅。', ko: '80세 무렵 쿠시나가라에서 열반.' }
    ]
  },

  // Batch 6 (7 innovators & wealth figures)
  'pers-elon-musk': {
    timelineEvents: [
      { hi: 'प्रिटोरिया, दक्षिण अफ्रीका में जन्म।', es: 'Nació en Pretoria, Sudáfrica.', ru: 'Родился в Претории, ЮАР.', zh: '生于南非比勒陀利亚。', ar: 'وُلد في بريتوريا بجنوب أفريقيا.', fr: 'Naissance à Pretoria, Afrique du Sud.', pt: 'Nasceu em Pretória, África do Sul.', de: 'Geboren in Pretoria, Südafrika.', ja: '南アフリカ・プレトリアで誕生。', ko: '남아프리카 프리토리아에서 출생.' },
      { hi: 'स्पेसएक्स की स्थापना की।', es: 'Fundó SpaceX.', ru: 'Основал SpaceX.', zh: '创立SpaceX。', ar: 'أسس سبيس إكس.', fr: 'Fonda SpaceX.', pt: 'Fundou a SpaceX.', de: 'Gründete SpaceX.', ja: 'スペースX設立。', ko: '스페이스X 설립.' },
      { hi: 'प्रमुख आरंभिक निवेशक के रूप में टेस्ला से जुड़े।', es: 'Se unió a Tesla como principal inversor inicial.', ru: 'Присоединился к Tesla как крупный инвестор.', zh: '作为早期大股东加入特斯拉。', ar: 'انضم إلى تسلا كمستثمر مبكر رئيسي.', fr: 'Rejoignit Tesla comme investisseur majeur.', pt: 'Entrou na Tesla como grande investidor inicial.', de: 'Stieg als Hauptinvestor bei Tesla ein.', ja: '主要初期投資家としてテスラに参画。', ko: '주요 초기 투자자로 테슬라 합류.' },
      { hi: 'ट्विटर खरीदकर नाम एक्स रखा।', es: 'Compró Twitter y lo renombró X.', ru: 'Купил Twitter и переименовал его в X.', zh: '收购推特并更名为X。', ar: 'اشترى تويتر وغيّر اسمه إلى X.', fr: 'Acheta Twitter et le renomma X.', pt: 'Comprou o Twitter e renomeou para X.', de: 'Kaufte Twitter und benannte es in X um.', ja: 'Twitterを買収しXへ改称。', ko: '트위터를 인수해 X로 개명.' }
    ]
  },
  'pers-bill-gates': {
    timelineEvents: [
      { hi: 'माइक्रोसॉफ्ट के सह-संस्थापक बने।', es: 'Cofundó Microsoft.', ru: 'Соосновал Microsoft.', zh: '联合创办微软。', ar: 'شارك في تأسيس مايكروسوفت.', fr: 'Cofonda Microsoft.', pt: 'Cofundou a Microsoft.', de: 'Mitgründer von Microsoft.', ja: 'マイクロソフトを共同創業。', ko: '마이크로소프트 공동 창업.' },
      { hi: 'अमेरिकी एंटीट्रास्ट मुकदमा दायर हुआ।', es: 'Se presentó la demanda antimonopolio en EE. UU.', ru: 'Подан антимонопольный иск в США.', zh: '美国提起反垄断诉讼。', ar: 'رُفعت دعوى مكافحة الاحتكار الأميركية.', fr: 'Procès antitrust intenté aux États-Unis.', pt: 'Ação antitruste movida nos EUA.', de: 'US-Kartellklage eingereicht.', ja: '米国で独禁法訴訟が提起。', ko: '미국 반독점 소송 제기.' },
      { hi: 'गेट्स फाउंडेशन शुरू हुआ।', es: 'Se lanzó la Fundación Gates.', ru: 'Запущен Фонд Гейтса.', zh: '启动盖茨基金会。', ar: 'إطلاق مؤسسة غيتس.', fr: 'Lancement de la Fondation Gates.', pt: 'Lançamento da Fundação Gates.', de: 'Gründung der Gates-Stiftung.', ja: 'ゲイツ財団発足。', ko: '게이츠 재단 출범.' }
    ]
  },
  'pers-jeff-bezos': {
    timelineEvents: [
      { hi: 'सिएटल में अमेज़न शुरू किया।', es: 'Inició Amazon en Seattle.', ru: 'Основал Amazon в Сиэтле.', zh: '在西雅图创办亚马逊。', ar: 'بدأ أمازون في سياتل.', fr: 'Lança Amazon à Seattle.', pt: 'Iniciou a Amazon em Seattle.', de: 'Startete Amazon in Seattle.', ja: 'シアトルでアマゾン創業。', ko: '시애틀에서 아마존 창업.' },
      { hi: 'अमेज़न वेब सर्विसेज़ (AWS) शुरू की।', es: 'Lanzó Amazon Web Services.', ru: 'Запустил Amazon Web Services.', zh: '推出AWS云服务。', ar: 'أطلق خدمات أمازون السحابية AWS.', fr: 'Lança Amazon Web Services.', pt: 'Lançou a AWS.', de: 'Startete Amazon Web Services.', ja: 'AWSを開始。', ko: 'AWS 출시.' },
      { hi: 'द वॉशिंगटन पोस्ट खरीदा।', es: 'Compró The Washington Post.', ru: 'Купил The Washington Post.', zh: '收购《华盛顿邮报》。', ar: 'اشترى واشنطن بوست.', fr: 'Acheta le Washington Post.', pt: 'Comprou o Washington Post.', de: 'Kaufte die Washington Post.', ja: 'ワシントン・ポストを買収。', ko: '워싱턴포스트 인수.' },
      { hi: 'सीईओ पद छोड़ा।', es: 'Dejó el cargo de CEO.', ru: 'Ушёл с поста генерального директора.', zh: '卸任首席执行官。', ar: 'تنحى عن منصب المدير التنفيذي.', fr: 'Quitta le poste de PDG.', pt: 'Deixou o cargo de CEO.', de: 'Trat als CEO zurück.', ja: 'CEOを退任。', ko: 'CEO 자리에서 물러남.' }
    ]
  },
  'pers-tim-berners-lee': {
    timelineEvents: [
      { hi: 'सर्न में वेब का प्रस्ताव दिया।', es: 'Presentó la propuesta de la Web en el CERN.', ru: 'Подал предложение о Сети в ЦЕРН.', zh: '在CERN提交万维网提案。', ar: 'قدّم مقترح الويب في سيرن.', fr: 'Présenta le projet Web au CERN.', pt: 'Apresentou a proposta da Web no CERN.', de: 'Reichte den Web-Vorschlag am CERN ein.', ja: 'CERNにウェブ提案書を提出。', ko: 'CERN에 웹 제안서 제출.' },
      { hi: 'पहली सार्वजनिक वेबसाइट शुरू हुई।', es: 'Se publicó el primer sitio web.', ru: 'Запущен первый публичный сайт.', zh: '首个公开网站上线。', ar: 'إطلاق أول موقع ويب عام.', fr: 'Premier site web public en ligne.', pt: 'Primeiro site público entrou no ar.', de: 'Erste öffentliche Website ging online.', ja: '初の公開ウェブサイト稼働。', ko: '첫 공개 웹사이트 가동.' },
      { hi: 'सर्न ने वेब सॉफ़्टवेयर निःशुल्क जारी किया।', es: 'El CERN liberó el software de la Web sin regalías.', ru: 'ЦЕРН открыл код Сети бесплатно.', zh: 'CERN免版税公开网页软件。', ar: 'أطلق سيرن برمجيات الويب مجانًا.', fr: 'Le CERN libéra le logiciel du Web gratuitement.', pt: 'CERN liberou o software da Web gratuitamente.', de: 'CERN gab die Web-Software lizenzfrei frei.', ja: 'CERNがウェブソフトを無償公開。', ko: 'CERN이 웹 소프트웨어를 무료 공개.' },
      { hi: 'एसीएम ट्यूरिंग पुरस्कार मिला।', es: 'Recibió el Premio Turing de la ACM.', ru: 'Получил премию Тьюринга.', zh: '获得图灵奖。', ar: 'نال جائزة تورينغ.', fr: 'Reçut le prix Turing.', pt: 'Recebeu o Prêmio Turing.', de: 'Erhielt den Turing-Preis.', ja: 'チューリング賞受賞。', ko: '튜링상 수상.' }
    ]
  },
  'pers-mansa-musa': {
    timelineEvents: [
      { hi: 'माली पर शासन शुरू किया (कुछ स्रोत 1307 मानते हैं)।', es: 'Inició su reinado sobre Malí (algunos citan 1307).', ru: 'Начал править Мали (некоторые указывают 1307).', zh: '开始统治马里（一说1307年）。', ar: 'بدأ حكم مالي (ويشير البعض إلى 1307).', fr: 'Début du règne sur le Mali (1307 selon certains).', pt: 'Iniciou reinado sobre Mali (alguns citam 1307).', de: 'Herrschaftsbeginn über Mali (teils 1307).', ja: 'マリ帝国統治開始（1307年説もあり）。', ko: '말리 통치 시작(1307년설 있음).' },
      { hi: 'काहिरा होते हुए हज यात्रा की।', es: 'Peregrinación del Hach pasando por El Cairo.', ru: 'Хадж через Каир.', zh: '经开罗前往麦加朝觐。', ar: 'رحلة الحج مرورًا بالقاهرة.', fr: 'Pèlerinage du Hadj via Le Caire.', pt: 'Peregrinação do Haje via Cairo.', de: 'Haddsch-Reise über Kairo.', ja: 'カイロ経由でメッカ巡礼。', ko: '카이로를 거쳐 메카 순례.' },
      { hi: 'कैटलन एटलस पर चित्रित हुए।', es: 'Representado en el Atlas Catalán.', ru: 'Изображён на Каталонском атласе.', zh: '绘入《加泰罗尼亚地图集》。', ar: 'صُوّر على الأطلس الكاتالوني.', fr: 'Représenté sur l’Atlas catalan.', pt: 'Retratado no Atlas Catalão.', de: 'Auf dem Katalanischen Atlas abgebildet.', ja: 'カタルーニャ地図帳に描かれた。', ko: '카탈루냐 지도첩에 그려짐.' }
    ]
  },
  'pers-rockefeller': {
    timelineEvents: [
      { hi: 'स्टैंडर्ड ऑयल की स्थापना की।', es: 'Fundó Standard Oil.', ru: 'Основал Standard Oil.', zh: '创立标准石油。', ar: 'أسس ستاندرد أويل.', fr: 'Fonda Standard Oil.', pt: 'Fundou a Standard Oil.', de: 'Gründete Standard Oil.', ja: 'スタンダード・オイル設立。', ko: '스탠더드 오일 설립.' },
      { hi: 'अमेरिकी सुप्रीम कोर्ट ने इसे 34 कंपनियों में बाँटा।', es: 'La Corte Suprema de EE. UU. la dividió en 34 empresas.', ru: 'Верховный суд США разделил компанию на 34 фирмы.', zh: '美国最高法院将其拆分为34家公司。', ar: 'فككتها المحكمة العليا الأميركية إلى 34 شركة.', fr: 'Scindée en 34 sociétés par la Cour suprême.', pt: 'Dividida em 34 empresas pela Suprema Corte.', de: 'Vom Supreme Court in 34 Firmen zerlegt.', ja: '米最高裁により34社に分割。', ko: '미 연방대법원이 34개 회사로 분할.' },
      { hi: 'रॉकफेलर फाउंडेशन की स्थापना।', es: 'Fundó la Fundación Rockefeller.', ru: 'Учредил Фонд Рокфеллера.', zh: '设立洛克菲勒基金会。', ar: 'تأسيس مؤسسة روكفلر.', fr: 'Créa la Fondation Rockefeller.', pt: 'Estabeleceu a Fundação Rockefeller.', de: 'Gründete die Rockefeller-Stiftung.', ja: 'ロックフェラー財団設立。', ko: '록펠러 재단 설립.' },
      { hi: '97 वर्ष की आयु में निधन।', es: 'Murió a los 97 años.', ru: 'Умер в возрасте 97 лет.', zh: '享年97岁。', ar: 'توفي عن 97 عامًا.', fr: 'Décès à 97 ans.', pt: 'Morreu aos 97 anos.', de: 'Starb mit 97 Jahren.', ja: '97歳で死去。', ko: '97세로 별세.' }
    ]
  },
  'pers-carnegie': {
    timelineEvents: [
      { hi: 'अमेरिका में आकर बसे।', es: 'Inmigró a Estados Unidos.', ru: 'Переехал в США.', zh: '移民美国。', ar: 'هاجر إلى الولايات المتحدة.', fr: 'Émigra aux États-Unis.', pt: 'Imigrou para os EUA.', de: 'Wanderte in die USA aus.', ja: '米国へ移住。', ko: '미국으로 이주.' },
      { hi: '"द गॉस्पेल ऑफ़ वेल्थ" निबंध प्रकाशित किया।', es: 'Publicó «El evangelio de la riqueza».', ru: 'Опубликовал «Евангелие богатства».', zh: '发表《财富福音》。', ar: 'نشر مقال «إنجيل الثروة».', fr: 'Publia L’Évangile de la richesse.', pt: 'Publicou «O Evangelho da Riqueza».', de: 'Veröffentlichte „Das Evangelium des Reichtums“.', ja: '『富の福音』を発表。', ko: '「부의 복음」 발표.' },
      { hi: 'होमस्टेड स्टील हड़ताल।', es: 'Huelga siderúrgica de Homestead.', ru: 'Забастовка в Хомстеде.', zh: '霍姆斯泰德钢铁罢工。', ar: 'إضراب مصنع هومستيد للصلب.', fr: 'Grève de l’acier à Homestead.', pt: 'Greve da siderúrgica Homestead.', de: 'Homestead-Stahlstreik.', ja: 'ホームステッド製鉄ストライキ。', ko: '홈스테드 철강 파업.' },
      { hi: '48 करोड़ डॉलर में कार्नेगी स्टील बेची।', es: 'Vendió Carnegie Steel por 480 millones de dólares.', ru: 'Продал Carnegie Steel за 480 млн долларов.', zh: '以4.8亿美元出售卡内基钢铁公司。', ar: 'باع كارنيغي للصلب مقابل 480 مليون دولار.', fr: 'Vendit Carnegie Steel pour 480 millions de dollars.', pt: 'Vendeu a Carnegie Steel por 480 milhões de dólares.', de: 'Verkaufte Carnegie Steel für 480 Mio. Dollar.', ja: '4億8000万ドルでカーネギー製鋼を売却。', ko: '4억 8천만 달러에 카네기 철강 매각.' }
    ]
  },

  // Batch 7 (4 ancient philosophers)
  'pers-laozi': {
    timelineEvents: [
      { hi: 'लाओत्से का पारंपरिक काल।', es: 'Datación tradicional de Laozi.', ru: 'Традиционная датировка Лао-цзы.', zh: '传统认为的老子年代。', ar: 'التأريخ التقليدي للاوتزه.', fr: 'Datation traditionnelle de Lao Tseu.', pt: 'Datação tradicional de Laozi.', de: 'Traditionelle Datierung Laozis.', ja: '老子の伝承年代。', ko: '노자의 전통적 연대.' },
      { hi: 'गुओदियान बांस के टुकड़े (1993 में मिले)।', es: 'Fragmentos de bambú más antiguos (Guodian, hallados en 1993).', ru: 'Древнейшие бамбуковые фрагменты (Годянь, найдены в 1993 г.).', zh: '现存最早郭店竹简（1993年出土）。', ar: 'أقدم شظايا الخيزران المعروفة (غوديان، 1993).', fr: 'Plus anciens fragments en bambou (Guodian, 1993).', pt: 'Fragmentos de bambu mais antigos (Guodian, 1993).', de: 'Älteste Bambusfragmente (Guodian, 1993 gefunden).', ja: '最古の郭店楚簡（1993年出土）。', ko: '가장 오래된 곽점 죽간(1993년 출토).' },
      { hi: 'सिमा कियान ने पहली विस्तृत जीवनी लिखी।', es: 'Primera biografía detallada escrita por Sima Qian.', ru: 'Первая подробная биография у Сыма Цяня.', zh: '司马迁写下首篇详传。', ar: 'أول سيرة مفصلة كتبها سيما تشيان.', fr: 'Première biographie détaillée par Sima Qian.', pt: 'Primeira biografia detalhada por Sima Qian.', de: 'Erste ausführliche Biografie durch Sima Qian.', ja: '司馬遷による最初の詳伝。', ko: '사마천의 첫 상세 전기 작성.' }
    ]
  },
  'pers-sun-tzu': {
    timelineEvents: [
      { hi: 'सुन वू का पारंपरिक जीवनकाल।', es: 'Vida tradicional de Sun Wu.', ru: 'Традиционные годы жизни Сунь У.', zh: '传统记载的孙武生卒期。', ar: 'العصر التقليدي لحياة سون وو.', fr: 'Vie traditionnelle de Sun Wu.', pt: 'Vida tradicional de Sun Wu.', de: 'Traditionelle Lebenszeit von Sun Wu.', ja: '孫武の伝承年代。', ko: '손무의 전통적 생몰 연대.' },
      { hi: 'युद्धरत राज्यों के काल में संभावित संकलन।', es: 'Posible compilación en el periodo de los Reinos Combatientes.', ru: 'Вероятное составление в эпоху Сражающихся царств.', zh: '推测于战国时期编纂成书。', ar: 'فترة الجمع المحتملة في عصر الممالك المتحاربة.', fr: 'Compilation probable à l’époque des Royaumes combattants.', pt: 'Compilação provável no período dos Reinos Combatentes.', de: 'Wahrscheinliche Abfassung in der Zeit der Streitenden Reiche.', ja: '戦国時代の編纂と推定される時期。', ko: '전국시대 편찬 추정 시기.' },
      { hi: 'यिनक्वेशान बांस की पट्टियाँ मिलीं, जिनसे सुन त्ज़ु और सुन बिन अलग हुए।', es: 'Hallazgo de tablillas de Yinqueshan que distinguen a Sun Tzu y Sun Bin.', ru: 'Находка табличек Иньцюэшань разделила Сунь-цзы и Сунь Биня.', zh: '银雀山汉简出土，区分了孙武与孙膑。', ar: 'اكتشاف شرائح يينكويشان التي فصلت سون تزو عن سون بين.', fr: 'Tablettes de Yinqueshan distinguant Sun Tzu et Sun Bin.', pt: 'Descoberta em Yinqueshan separando Sun Tzu e Sun Bin.', de: 'Yinqueshan-Funde trennten Sunzi und Sun Bin.', ja: '銀雀山漢簡の発見で孫武と孫臏を区別。', ko: '은작산 죽간 출토로 손자와 손빈을 구별.' }
    ]
  },
  'pers-zoroaster': {
    timelineEvents: [
      { hi: 'गाथाओं की भाषा के आधार पर अनुमानित काल।', es: 'Rango lingüístico estimado para los Gathas.', ru: 'Языковая датировка гимнов Гаты.', zh: '依语言学推测《伽萨》成篇年代。', ar: 'النطاق اللغوي المقترح لتأريخ أناشيد الغاثا.', fr: 'Fourchette linguistique proposée pour les Gathas.', pt: 'Faixa linguística estimada para os Gathas.', de: 'Sprachliche Datierung der Gathas.', ja: 'ガーサーの言語学的推定年代。', ko: '가타의 언어학적 추정 연대.' },
      { hi: 'पारंपरिक बाद का काल अनुमान।', es: 'Estimación tradicional posterior.', ru: 'Более поздняя традиционная оценка.', zh: '较晚的传统年代估算。', ar: 'التقدير التقليدي اللاحق.', fr: 'Estimation traditionnelle plus tardive.', pt: 'Estimativa tradicional posterior.', de: 'Spätere traditionelle Datierung.', ja: 'より後の伝承年代説。', ko: '보다 늦은 전통적 연대 추정.' },
      { hi: 'मौखिक भजनों का अवेस्ता ग्रंथ में संकलन।', es: 'Himnos orales reunidos en el Avesta escrito.', ru: 'Устные гимны собраны в письменную Авесту.', zh: '口传赞歌汇编成书面《阿维斯塔》。', ar: 'تدوين الأناشيد الشفهية في كتاب الأفستا.', fr: 'Hymnes oraux compilés dans l’Avesta écrit.', pt: 'Hinos orais compilados no Avesta escrito.', de: 'Mündliche Hymnen im schriftlichen Avesta gesammelt.', ja: '口伝の賛歌が『アヴェスター』として編纂。', ko: '구전 찬가가 『아베스타』로 편찬됨.' }
    ]
  },
  'pers-chanakya': {
    timelineEvents: [
      { hi: 'चंद्रगुप्त ने मौर्य साम्राज्य की स्थापना की।', es: 'Chandragupta fundó el Imperio Maurya.', ru: 'Чандрагупта основал империю Маурьев.', zh: '旃陀罗笈多建立孔雀帝国。', ar: 'أسس تشاندراغوبتا إمبراطورية موريا.', fr: 'Chandragupta fonda l’Empire maurya.', pt: 'Chandragupta fundou o Império Máuria.', de: 'Chandragupta gründete das Maurya-Reich.', ja: 'チャンドラグプタがマウリヤ朝建国。', ko: '찬드라굽타가 마우리아 제국 건국.' },
      { hi: 'चाणक्य का पारंपरिक सक्रिय काल।', es: 'Periodo tradicional de actividad de Chanakya.', ru: 'Традиционное время деятельности Чанакьи.', zh: '传统记载的考底利耶活跃期。', ar: 'الفترة التقليدية لنشاط تشاناكيا.', fr: 'Période traditionnelle d’activité de Chanakya.', pt: 'Período tradicional de atividade de Chanakya.', de: 'Traditionelle Wirkungszeit Chanakyas.', ja: 'チャーナキャの伝承活動期。', ko: '차나키야의 전통적 활동기.' },
      { hi: 'मैसूर में अर्थशास्त्र की ताड़पत्र पांडुलिपि फिर से मिली।', es: 'Redescubrimiento del manuscrito del Arthashastra en Mysore.', ru: 'В Майсуре вновь найдена рукопись «Артхашастры».', zh: '《政事论》棕榈叶手稿在迈索尔被重新发现。', ar: 'إعادة اكتشاف مخطوطة الأرثاشاسترا في ميسور.', fr: 'Redécouverte du manuscrit de l’Arthashastra à Mysore.', pt: 'Redescoberta do manuscrito do Arthashastra em Mysore.', de: 'Wiederentdeckung des Arthashastra-Manuskripts in Mysore.', ja: 'マイソールで『実利論』写本を再発見。', ko: '마이소르에서 『아르타샤스트라』 필사본 재발견.' }
    ]
  }
};
