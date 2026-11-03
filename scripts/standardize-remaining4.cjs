const fs = require('fs');
const path = require('path');

const CANONICAL = {
  en: {
    intro: '## Book Introduction',
    mainIdea: '## Main Idea',
    concepts: '## Major Concepts and Arguments',
    lessons: '## Important Lessons',
    app: '## Brief Practical Application',
    takeaway: '## Final Takeaway'
  },
  bn: {
    intro: '## বইয়ের পরিচিতি',
    mainIdea: '## মূল ভাবনা',
    concepts: '## প্রধান ধারণা ও যুক্তি',
    lessons: '## গুরুত্বপূর্ণ শিক্ষা',
    app: '## দৈনন্দিন জীবনের সংক্ষিপ্ত প্রয়োগ',
    takeaway: '## চূড়ান্ত শিক্ষা'
  },
  hi: {
    intro: '## पुस्तक परिचय',
    mainIdea: '## मूल विचार',
    concepts: '## प्रमुख अवधारणाएं और तर्क',
    lessons: '## महत्वपूर्ण सीख',
    app: '## दैनिक जीवन में संक्षिप्त उपयोग',
    takeaway: '## अंतिम निष्कर्ष'
  },
  es: {
    intro: '## Introducción del libro',
    mainIdea: '## Idea principal',
    concepts: '## Conceptos principales y argumentos',
    lessons: '## Lecciones importantes',
    app: '## Aplicación práctica breve',
    takeaway: '## Conclusión final'
  },
  ru: {
    intro: '## Введение о книге',
    mainIdea: '## Главная мысль',
    concepts: '## Ключевые концепции и аргументы',
    lessons: '## Важнейшие уроки',
    app: '## Краткое практическое применение',
    takeaway: '## Главный вывод'
  },
  zh: {
    intro: '## 书籍简介',
    mainIdea: '## 核心主旨',
    concepts: '## 主要概念与论证',
    lessons: '## 重要启示',
    app: '## 简明实践应用',
    takeaway: '## 终极结语'
  },
  ar: {
    intro: '## مقدمة عن الكتاب',
    mainIdea: '## الفكرة الأساسية',
    concepts: '## المفاهيم والحجج الرئيسية',
    lessons: '## دروس وعبر مهمة',
    app: '## تطبيق عملي موجز',
    takeaway: '## الخلاصة النهائية'
  },
  fr: {
    intro: '## Présentation du livre',
    mainIdea: '## Idée centrale',
    concepts: '## Concepts majeurs et arguments',
    lessons: '## Leçons importantes',
    app: '## Brève application pratique',
    takeaway: '## Enseignement final'
  },
  pt: {
    intro: '## Introdução do livro',
    mainIdea: '## Ideia central',
    concepts: '## Conceitos principais e argumentos',
    lessons: '## Lições importantes',
    app: '## Breve aplicação prática',
    takeaway: '## Lição final'
  },
  de: {
    intro: '## Bucheinführung',
    mainIdea: '## Hauptidee',
    concepts: '## Wichtigste Konzepte und Argumente',
    lessons: '## Bedeutende Lehren',
    app: '## Kurze praktische Anwendung',
    takeaway: '## Wesentliche Schlussfolgerung'
  },
  ja: {
    intro: '## 本の紹介',
    mainIdea: '## 中心となる考え（メインアイデア）',
    concepts: '## 主要な概念と論証',
    lessons: '## 重要な教訓',
    app: '## 日常生活での実践法（簡潔版）',
    takeaway: '## 最終的な結論'
  },
  ko: {
    intro: '## 도서 소개',
    mainIdea: '## 핵심 아이디어',
    concepts: '## 주요 개념과 논거',
    lessons: '## 중요한 교훈',
    app: '## 일상에서의 간결한 실천',
    takeaway: '## 최종 교훈'
  }
};

// Lessons data for each book in all 12 languages
const BOOK_LESSONS = {
  'thinkAndGrowRich.ts': {
    en: `- **Thoughts Become Reality**: Every human achievement begins as a mental thought before taking physical form.
- **Definite Purpose Channels Energy**: Vague dreams create indecision; a clear, written goal directs both conscious and subconscious faculties toward success.
- **Temporary Defeat Is Not Final**: Obstacles are natural tests; as the "three feet from gold" story proves, breakthrough often lies just past the point where most people surrender.
- **Knowledge Demands Organization**: Memorizing facts is useless without organizing specialized knowledge into concrete, practical plans of action.
- **The Mastermind Multiplies Power**: Harmonious collaboration with trusted allies creates insight and momentum far beyond what solitary effort can achieve.
- **Decisive Action Defeats Fear**: Hesitation feeds anxiety, while prompt decisions and steadfast persistence conquer the core fears of life.`,
    bn: `- **চিন্তাই বাস্তবে রূপ নেয়**: মানুষের প্রতিটি সাফল্য ও সৃষ্টি প্রথমে মনের ভেতর একটি অদৃশ্য ভাবনা হিসেবে জন্ম নেয়।
- **সুনির্দিষ্ট লক্ষ্য শক্তিকে সঠিক পথে পরিচালিত করে**: অস্পষ্ট স্বপ্ন সংশয় তৈরি করে; স্পষ্ট লিখিত লক্ষ্য মানুষের সচেতন ও অবচেতন মনকে সাফল্যের দিকে এগিয়ে নেয়।
- **সাময়িক ব্যর্থতা চূড়ান্ত পরাজয় নয়**: জীবনের প্রতিটি বাধাই একটি পরীক্ষা; অধিকাংশ মানুষ যেখানে হাল ছেড়ে দেয়, সাফল্য থাকে সেখান থেকে মাত্র "তিন ফুট" দূরে।
- **জ্ঞানকে কর্মে রূপান্তর করতে হয়**: কেবল তথ্য মুখস্থ করায় কোনো লাভ নেই; বিশেষায়িত জ্ঞানকে বাস্তব কর্মপরিকল্পনায় সাজিয়ে প্রয়োগ করলেই তা শক্তিতে পরিণত হয়।
- **সম্মিলিত মেধা শক্তিকে বহুগুণ বাড়িয়ে দেয়**: একা একা সব অর্জন সম্ভব নয়; বিশ্বস্ত বন্ধুদের সাথে একাত্ম হয়ে কাজ করলে অভাবনীয় দূরদর্শিতা ও শক্তি অর্জিত হয়।
- **দ্রুত সিদ্ধান্ত ভয়কে দূর করে**: সিদ্ধান্তহীনতা সংশয়কে ডেকে আনে; অন্যদিকে দ্রুত সিদ্ধান্ত ও অবিচল অধ্যবসায় জীবনের ভয়ভীতি দূর করে দেয়।`,
    hi: `- **विचार ही वास्तविकता बनते हैं**: मनुष्य की हर सफलता और रचना पहले मन में एक अदृश्य विचार के रूप में जन्म लेती है।
- **निश्चित उद्देश्य शक्ति को दिशा देता है**: अस्पष्ट सपने संदेह पैदा करते हैं; स्पष्ट और लिखित लक्ष्य मन की शक्तियों को सफलता की ओर मोड़ता है।
- **अस्थायी असफलता अंतिम हार नहीं है**: रुकावटें सिर्फ एक परीक्षा हैं; जैसा कि "सोने से तीन फीट दूर" की कहानी सिखाती है, सफलता अक्सर वहीं होती है जहाँ अधिकांश लोग हार मान लेते हैं।
- **ज्ञान का वास्तविक उपयोग कार्ययोजना में है**: केवल तथ्य याद रखने से कुछ नहीं होता; विशेष ज्ञान को सुव्यवस्थित कार्ययोजना में बदलना ही असली शक्ति है।
- **मास्टरमाइंड समूह शक्ति को कई गुना बढ़ाता है**: अकेले सब कुछ हासिल नहीं किया जा सकता; निष्ठावान सहयोगियों के साथ मिलकर काम करने से असाधारण परिणाम मिलते हैं।
- **त्वरित निर्णय भय को समाप्त करते हैं**: हिचकिचाहट डर को बढ़ाती है, जबकि दृढ़ निर्णय और निरंतरता हर डर पर विजय दिलाती है।`,
    es: `- **Los pensamientos se convierten en realidad**: Todo logro humano comienza primero como un pensamiento en la mente antes de materializarse en el mundo físico.
- **Un propósito definido canaliza la energía**: Los deseos vagos generan dudas; un objetivo claro y por escrito dirige la mente consciente y subconsciente hacia el éxito.
- **La derrota temporal no es el final**: Los obstáculos son pruebas naturales; como enseña la historia de "a tres pies del oro", el triunfo suele estar justo después de donde la mayoría se rinde.
- **El conocimiento requiere acción organizada**: Memorizar datos no produce riqueza; el verdadero poder surge al organizar el conocimiento especializado en planes concretos.
- **El principio de la Mente Maestra multiplica el poder**: La colaboración armoniosa con aliados de confianza genera una fuerza intelectual superior a cualquier esfuerzo solitario.
- **La decisión firme destruye el miedo**: La vacilación alimenta la inseguridad, mientras que las decisiones rápidas y la persistencia vencen los temores esenciales.`,
    ru: `- **Мысли обретают материальную форму**: Любое человеческое достижение сначала рождается как мысль в сознании, прежде чем стать реальностью.
- **Четкая цель направляет энергию**: Смутные мечты порождают сомнения; ясная и записанная цель фокусирует сознание и подсознание на успехе.
- **Временная неудача — не окончательное поражение**: Препятствия — это испытания; как учит история о «трех футах от золота», прорыв часто скрывается сразу за точкой, где большинство сдается.
- **Знание требует практической организации**: Простое накопление фактов бесполезно без организации специализированных знаний в точный план действий.
- **Принцип «Мозгового центра» умножает силу**: Гармоничное сотрудничество с единомышленниками порождает синергию, недостижимую в одиночку.
- **Решительность побеждает страх**: Колебания порождают неуверенность, а быстрые решения и непоколебимая настойчивость рассеивают любые страхи.`,
    zh: `- **心之所向，境之所成**：人类的所有伟大创造，最初都只是潜意识中的一个念头，最终才凝结为现实。
- **明确的目标汇聚无限动能**：模糊的愿望滋生迟疑；清晰且书面化的目标能引导潜意识全力以赴。
- **暂时的挫折绝非人生的终局**：正如“离黄金仅差三尺”的故事所示，突破往往就隐藏在常人放弃的那一刻之后。
- **知识唯有转化为行动方案才具力量**：死记硬背毫无意义，将专业知识组织为清晰的执行计划才是制胜法宝。
- **智囊团原则倍增个人智慧**：独木难支，与互相信任的伙伴和谐协作能够激发出超越个体极限的第三种智慧。
- **果断决策击碎一切恐惧**：优柔寡断滋养胆怯，而迅速决断与持久坚持则能驱散生活中的一切内在恐惧。`,
    ar: `- **الأفكار تتحول إلى حقائق**: كل إنجاز بشري يبدأ كفكرة مجردة في الذهن قبل أن يتجسد في عالم الواقع.
- **الهدف الواضح يوجه الطاقات**: الأماني الغامضة تورث الشك؛ بينما الهدف المحدد والمكتوب يوجه العقل الواعي واللاواعي نحو النجاح.
- **الهزيمة المؤقتة ليست فشلاً نهائياً**: العثرات اختبارات طبيعية؛ وكما توضح قصة "على بُعد ثلاثة أقدام من الذهب"، فإن النصر غالباً ما ينتظر خلف النقطة التي يستسلم عندها معظم الناس.
- **المعرفة تحتاج إلى تنظيم وعمل**: حفظ المعلومات لا يصنع نجاحاً؛ القوة الحقيقية تكمن في تنظيم المعرفة المتخصصة ضمن خطط عملية محددة.
- **العقل المدبر يضاعف القوى**: التعاون المنسجم مع شركاء مخلصين يولد طاقة فكرية تفوق بمراحل قدرة الفرد بمفرده.
- **القرار الحاسم يقهر المخاوف**: التردد يغذي القلق، بينما القرارات الحازمة والمثابرة الثابتة تقضي على المخاوف الأساسية.`,
    fr: `- **Les pensées façonnent la réalité**: Toute grande réalisation humaine commence par une pensée invisible avant de prendre forme matérielle.
- **Un but précis canalise l'énergie**: Les souhaits vagues nourrissent le doute ; un objectif écrit et clair oriente les forces conscientes et subconscientes vers la réussite.
- **L'échec temporaire n'est pas définitif**: Comme le prouve l'histoire des « trois pieds de l'or », le succès attend souvent immédiatement après le moment où la majorité abandonne.
- **Le savoir exige une action organisée**: Accumuler des connaissances théoriques ne suffit pas ; la puissance naît de leur transformation en plans d'action concrets.
- **Le Mastermind démultiplie les forces**: L'alliance harmonieuse avec des partenaires de confiance libère une synergie intellectuelle inaccessible au travailleur isolé.
- **La décision résolue détruit la peur**: L'hésitation nourrit l'angoisse, tandis que les choix fermes et la persévérance inébranlable triomphent des peurs fondamentales.`,
    pt: `- **Os pensamentos se tornam realidade**: Toda grande conquista humana começa primeiro como uma ideia na mente antes de se materializar no mundo físico.
- **Um objetivo definido canaliza a energia**: Desejos vagos geram hesitação; uma meta clara e escrita direciona o consciente e o subconsciente para a vitória.
- **A derrota temporária não é o fim**: Os obstáculos são testes naturais; como ensina a lição de "a três passos do ouro", o sucesso costuma estar logo após o ponto onde muitos desistem.
- **O conhecimento exige ação organizada**: Memorizar fatos não gera riqueza; o poder genuíno surge ao transformar o saber especializado em planos práticos de ação.
- **O princípio da Mente Mestra multiplica o poder**: A cooperação harmoniosa com aliados confiáveis cria uma inteligência coletiva muito superior ao esforço individual.
- **A decisão firme dissipa o medo**: A dúvida alimenta a ansiedade, enquanto decisões rápidas e persistência inabalável superam todos os temores.`,
    de: `- **Gedanken werden greifbare Realität**: Jede Errungenschaft beginnt als unsichtbarer Gedanke im Geist, bevor sie reale Gestalt annimmt.
- **Ein klares Ziel bündelt alle Kräfte**: Vage Wünsche schaffen Zweifel; ein präzises, schriftliches Ziel lenkt Bewusstsein und Unterbewusstsein zielgerichtet zum Erfolg.
- **Vorübergehende Rückschläge sind kein Scheitern**: Wie die Parabel von den „drei Fuß vor dem Gold“ zeigt, liegt der Durchbruch oft genau hinter dem Punkt des Aufgebens.
- **Wissen erfordert strukturierte Taten**: Faktenwissen allein schafft keinen Wert; erst die Übersetzung von Spezialwissen in konkrete Handlungspläne entfaltet wahre Macht.
- **Das Mastermind-Prinzip vervielfacht Fähigkeiten**: Die harmonische Zusammenarbeit mit verlässlichen Partnern setzt Synergien frei, die kein Einzelner erreichen kann.
- **Entschlossenheit besiegt jede Furcht**: Zögern nährt Unsicherheit, während prompte Entscheidungen und stetige Ausdauer innere Ängste auflösen.`,
    ja: `- **思考は現実化する**: 人類のあらゆる偉大な成果は、目に見える形をとる前に、まず心の中の思考として生まれます。
- **明確な目的がエネルギーを集中させる**: 曖昧な願望は迷いを生みます。明確に書き出された目標が、意識と無意識を成功へと方向づけます。
- **一時的な敗北は決して挫折ではない**: 「黄金まであと3フィート」のエピソードが示すように、成功は大半の人が諦めた瞬間のすぐ先に待っています。
- **知識は組織化されて初めて力となる**: 単なる情報の暗記には価値がありません。専門知識を明確な実行計画へと再構築することが真の力です。
- **マスターマインドが力を何倍にも増幅する**: 信頼できる仲間との調和ある協力は、個人の限界を遥かに超えた知恵と突破力を生み出します。
- **迅速な決断が恐怖を打ち破る**: 躊躇は恐れを育てますが、素早い決断と粘り強い継続が人生のあらゆる不安を消し去ります。`,
    ko: `- **생각은 현실이 된다**: 인류의 모든 위대한 성취는 물질적 형태를 갖추기 전, 마음속의 보이지 않는 생각에서 시작됩니다.
- **명확한 목표가 에너지를 집중시킨다**: 막연한 바람은 회의감을 낳지만, 구체적으로 기록된 목표는 의식과 잠재의식을 성공으로 이끕니다.
- **일시적인 패배는 영구적인 실패가 아니다**: '금광 앞 3피트'의 교훈처럼, 진정한 도약은 대다수가 포기하는 바로 그 지점 직후에 찾아옵니다.
- **지식은 조직화된 실행을 통해서만 힘이 된다**: 단순한 정보 축적은 무의미하며, 전문 지식을 명확한 행동 계획으로 연결할 때 비로소 위력이 발휘됩니다.
- **마스터마인드가 잠재력을 극대화한다**: 신뢰할 수 있는 협력자들과의 조화로운 연대는 개인의 한계를 뛰어넘는 시너지와 통찰을 창출합니다.
- **과감한 결단이 두려움을 압도한다**: 우유부단함은 불안을 키우지만, 신속한 결단과 흔들림 없는 끈기는 삶의 근원적 두려움을 극복하게 합니다.`
  },
  'ikigai.ts': {
    en: `- **Purpose Awakens Everyday Joy**: Ikigai is found at the intersection of passion, skill, societal contribution, and livelihood; it makes waking up each morning an act of joy.
- **Mindful Moderation Protects Longevity**: The practice of *Hara Hachi Bu* (eating until 80% full) prevents digestive strain and maintains lifelong metabolic vitality.
- **Presence Transforms Routine Tasks**: Entering a state of "flow" during everyday activities like gardening or crafts relieves mental stress and calms the nervous system.
- **Community Is a Vital Health Shield**: The *Moai* tradition proves that strong, caring social circles protect against loneliness and emotional strain.
- **Embracing Imperfection Cultivates Serenity**: Philosophies like *Wabi-Sabi* teach us that life's imperfections and transient moments hold the deepest beauty.
- **Antifragility Strengthens the Soul**: Rather than fearing challenges, gentle adaptation to life's small hardships builds resilience and inner strength.`,
    bn: `- **জীবনের লক্ষ্য প্রতিদিনের আনন্দে লুকিয়ে থাকে**: ইকিগাই হলো ভালোবাসা, দক্ষতা, সমাজের প্রয়োজন ও উপার্জনের এক সুন্দর মেলবন্ধন; যা প্রতিদিন ভোরে বেঁচে থাকার প্রেরণা জোগায়।
- **পরিমিত খাদ্যাভ্যাস দীর্ঘায়ু নিশ্চিত করে**: 'হারা হাচি বু' (পেট আশি ভাগ পূর্ণ করে খাওয়া) দেহের পরিপাকতন্ত্রকে সুস্থ রাখে এবং দীর্ঘমেয়াদি সতেজতা বজায় রাখে।
- **মনোযোগ সাধারণ কাজকে শান্তিময় করে তোলে**: বাগান করা বা সাধারণ কাজের মাঝে 'ফ্লো' বা গভীর একাগ্রতা খুঁজে পেলে মানসিক চাপ দূর হয় এবং মন শান্ত থাকে।
- **আন্তরিক সামাজিক বন্ধন সেরা রক্ষাকবচ**: ওকিনাওয়া বাসীদের 'মোয়াই' ব্যবস্থা প্রমাণ করে যে বিশ্বস্ত বন্ধুদের আন্তরিক সঙ্গ একাকীত্ব ও উদ্বেগের সবচেয়ে বড় ওষুধ।
- **অপূর্ণতাকে মেনে নেওয়ার মাঝেই আসল শান্তি**: 'ওয়াবি-সাবি' দর্শন আমাদের শেখায় যে জীবনের ছোটখাটো খামতি বা অপূর্ণতার মাঝেই লুকিয়ে থাকে প্রকৃত সৌন্দর্য।
- **প্রতিকূলতা মানুষের মনকে আরও শক্তিশালী করে**: জীবনের ছোটখাটো চাপ ও বাধা থেকে পালিয়ে না গিয়ে শান্তভাবে তা সামলালে মানুষের চরিত্র আরও মজবুত হয়ে ওঠে।`,
    hi: `- **जीवन का उद्देश्य दैनिक आनंद में छिपा है**: इकिगाई प्रेम, कौशल, समाज की आवश्यकता और आजीविका का सुंदर संगम है; जो हर सुबह मुस्कुराकर उठने की वजह देता है।
- **संतुलित खान-पान लंबी आयु की कुंजी है**: 'हारा हाची बू' (पेट को अस्सी प्रतिशत ही भरना) पाचन तंत्र को स्वस्थ रखता है और शरीर को ऊर्जावान बनाए रखता है।
- **एकाग्रता सामान्य कार्यों को ध्यान बना देती है**: साधारण दैनिक कार्यों में पूरी तरह डूब जाना (फ्लो) मानसिक तनाव को शांत करता है।
- **सच्चे सामाजिक संबंध सबसे बड़ा सुरक्षा कवच हैं**: 'मोआई' परंपरा सिखाती है कि विश्वासपात्र मित्रों का साथ अकेलेपन और चिंता को दूर रखता है।
- **अपूर्णता को स्वीकार करने में ही सच्ची शांति है**: 'वाबी-साबी' का दर्शन सिखाता है कि जीवन की कमियों और क्षणभंगुरता में ही असली सुंदरता बसती है।
- **चुनौतियाँ व्यक्तित्व को अधिक सुदृढ़ बनाती हैं**: कठिनाइयों से भागने के बजाय शांत रहकर उनका सामना करने से आंतरिक शक्ति और लचीलापन बढ़ता है।`,
    es: `- **El propósito ilumina el día a día**: El Ikigai se halla en la intersección entre lo que amas, en lo que eres bueno, lo que el mundo necesita y por lo que puedes ganar tu sustento.
- **La moderación en la comida preserva la salud**: La regla de *Hara Hachi Bu* (comer hasta el 80% de saciedad) protege la digestión y prolonga la vitalidad celular.
- **La presencia convierte la rutina en paz**: Alcanzar el estado de "flujo" en tareas sencillas como cuidar el jardín o el café calma la mente y elimina el estrés.
- **La comunidad es el mejor escudo protector**: Los círculos de apoyo *Moai* demuestran que la compañía sincera y leal neutraliza la soledad y el desamparo.
- **Aceptar la imperfección trae serenidad**: Conceptos como *Wabi-Sabi* nos invitan a valorar la belleza de lo incompleto y lo efímero de la vida.
- **La antifragilidad fortalece el espíritu**: Enfrentar con serenidad los pequeños desafíos cotidianos nos hace más fuertes y resilientes.`,
    ru: `- **Смысл жизни наполняет каждый день радостью**: Икигай рождается на пересечении любви к делу, мастерства, пользы людям и справедливого вознаграждения.
- **Умеренность в еде сохраняет долголетие**: Правило *Хара Хати Бу* (насыщение на 80%) защищает пищеварение и продлевает клеточную молодость.
- **Погруженность в процесс дарит внутренний покой**: Состояние «потока» в простых делах снимает хронический стресс и успокаивает нервную систему.
- **Искреннее сообщество — главный щит здоровья**: Традиция *Моаи* доказывает, что круг верных друзей защищает от губительного одиночества.
- **Принятие несовершенства дарует безмятежность**: Философия *Ваби-Саби* учит видеть подлинную красоту в неидеальных и естественных вещах.
- **Антихрупкость закаляет характер**: Небольшие жизненные испытания делают человека более стойким, глубоким и гибким.`,
    zh: `- **人生意义让平凡的日子充满喜悦**：生之意义（Ikigai）正是热爱、擅长、世界所需与体面报酬的黄金交汇点。
- **饮食有节是长寿之基**：“腹八分目”（只吃八分饱）能有效减轻身体代谢负担，守护细胞的长期青春与活力。
- **专注当下让琐事成为冥想**：在做饭、侍花或手工中进入“心流”状态，能抚平焦躁情绪，重拾内心的从容宁静。
- **温暖的同伴是抵御岁月风霜的最好护盾**：“模合”（Moai）互助圈证实，彼此托付与陪伴是战胜现代孤独症的良药。
- **接纳缺憾方得自在坦然**：“侘寂”（Wabi-Sabi）哲学启示我们，不完美与岁月的痕迹中往往蕴含着最动人的诗意。
- **反脆弱性在风雨中磨砺韧性**：不畏惧生活中的温和挑战，在克服阻碍中汲取力量，让生命更具韧性与厚度。`,
    ar: `- **الهدف يمنح الأيام العادية بهجة حقيقية**: الإيكيغاي يتواجد عند نقطة التقاء شغفك، مهاراتك، ما يحتاجه الناس، وما يوفر لك عيشاً كريماً.
- **الاعتدال في الطعام سر طول العمر**: عادة *هارا هاتشي بو* (التوقف عن الأكل عند بلوغ 80% من الشبع) تحمي طاقة الجسم وتحفظ سلامة الخلايا.
- **الحضور الذهني يحول الروتين إلى سكينة**: الدخول في حالة "التدفق" أثناء الأعمال البسيطة مثل العناية بالنباتات يهدئ الأعصاب ويزيل التوتر.
- **الصحبة الصالحة درع وقاية نفسي**: تقاليد *المواي* تؤكد أن الروابط الاجتماعية الصادقة تقي من سموم الوحدة والانعزال.
- **تقبل النقص يجلب السلام الداخلي**: فلسفة *وابي-سابي* تعلمنا أن الجمال الأعمق يكمن في الأشياء البسيطة وغير المكتملة.
- **مقاومة الهشاشة تصنع المتانة**: مواجهة التحديات الصغيرة بروح هادئة تجعل النفس أكثر صلابة ومرونة في مواجهة تقلبات الحياة.`,
    fr: `- **Le sens donne de la saveur au quotidien**: L'Ikigai naît au carrefour de ce que l'on aime, de ce pour quoi l'on est doué, de ce dont le monde a besoin et d'une rémunération juste.
- **La modération alimentaire protège la longévité**: Le précepte *Hara Hachi Bu* (manger à 80% de sa faim) allège la digestion et entretient une vitalité durable.
- **La pleine présence transforme les corvées en sérénité**: L'état de « flow » dans les gestes simples du quotidien apaise le système nerveux et dissout l'anxiété.
- **Le lien social constitue le meilleur rempart de santé**: Le modèle des *Moai* rappelle que la chaleur d'une communauté fidèle est le remède souverain contre l'isolement.
- **Accueillir l'imperfection libère l'esprit**: La sagesse du *Wabi-Sabi* nous invite à célébrer la beauté des choses simples, éphémères et imparfaites.
- **L'antifragilité fortifie notre équilibre**: Traverser les petites épreuves du quotidien sans fuir renforce la résilience intérieure et la paix du cœur.`,
    pt: `- **O propósito diário desperta a alegria de viver**: O Ikigai surge na união entre o que você ama, suas habilidades, o que o mundo precisa e seu sustento financeiro.
- **A moderação alimentar preserva a longevidade**: A regra do *Hara Hachi Bu* (parar de comer com 80% de saciedade) previne a sobrecarga metabólica e conserva a juventude celular.
- **A presença plena transforma a rotina em meditação**: Encontrar o estado de "fluxo" em tarefas cotidianas acalma a mente e alivia as tensões do dia a dia.
- **A vida comunitária é um escudo vital**: A tradição do *Moai* prova que amigos confiáveis e acolhedores neutralizam a solidão e o estresse crônico.
- **Abraçar a imperfeição traz paz interior**: A filosofia do *Wabi-Sabi* nos ensina a encontrar beleza nas marcas do tempo e na simplicidade da vida.
- **A antifragilidade fortalece o espírito**: Lidar com serenidade diante dos desafios diários transforma pequenos atritos em sabedoria e resiliência.`,
    de: `- **Sinnhaftigkeit belebt jeden Morgen**: Ikigai liegt an der Schnittstelle von Leidenschaft, Können, Nutzen für die Welt und gesichertem Lebensunterhalt.
- **Achtsame Mäßigung fördert Langlebigkeit**: Das Prinzip *Hara Hachi Bu* (Aufhören zu essen, wenn man zu 80% satt ist) schützt vor Trägheit und schont die Zellen.
- **Präsenz verwandelt Alltägliches in Ruhe**: Der Zustand des „Flow“ bei einfachen Verrichtungen beruhigt das Nervensystem und baut Hektik ab.
- **Gemeinschaft ist der beste Schutzschild**: Die *Moai*-Tradition zeigt, dass verlässliche Freundschaften die gefährliche Einsamkeit dauerhaft fernhalten.
- **Das Unvollkommene annehmen schenkt Gelassenheit**: Die *Wabi-Sabi*-Philosophie lehrt uns, Schönheit im Unperfekten und Vergänglichen zu erkennen.
- **Antifragilität lässt uns an Hürden wachsen**: Herausforderungen nicht zu scheuen, sondern besonnen zu meistern, stärkt die seelische Widerstandskraft.`,
    ja: `- **生きがいが日常に朝起きる喜びを与える**: 情熱、得意なこと、世の中の必要、そして生計が重なる場所に生きがいが存在します。
- **腹八分目の知恵が健やかな長寿を支える**: 「腹八分目」の習慣は消化器の負担を減らし、生涯にわたる身体の活力を守ります。
- **目の前のことに没頭する「フロー」が心を癒やす**: 庭の手入れや家事に深く集中することで、現代特有のストレスや不安が自然と解消されます。
- **温かい人とのつながり（模合）が最高の健康法**: 生涯支え合う仲間がいる安心感が、孤独や精神的重圧から心身を守り抜きます。
- **不完全さを受け入れる「侘び寂び」の美学**: 完全主義を手放し、移ろいゆくものや欠けのあるものの味わいを愛することが心の平穏を生みます。
- **困難を糧にする「反脆弱性」が心を強くする**: 日常の適度な負荷や挑戦から逃げずに向き合うことで、人間としてのしなやかな強さが育まれます。`,
    ko: `- **삶의 목적이 매일 아침의 설렘을 만든다**: 이키가이는 자신이 사랑하는 일, 잘하는 일, 세상에 필요한 일, 정당한 보상의 교차점에서 발견됩니다.
- **절제된 식습관이 건강한 장수를 완성한다**: 80%만 배를 채우는 '하라 하치 부'는 신체 대사 부담을 줄이고 활력을 지켜줍니다.
- **현재에 몰입하는 순간 일상이 치유가 된다**: 단순한 일과에서도 '몰입(Flow)'을 경험할 때 뇌의 스트레스가 해소되고 깊은 평온이 찾아옵니다.
- **따뜻한 유대감이 삶의 든든한 방패가 된다**: 오키나와의 '모아이(Moai)'처럼 서로를 지지해 주는 신뢰의 공동체는 고독과 불안을 이겨내는 최고의 비결입니다.
- **불완전함을 포용할 때 진정한 평화가 깃든다**: '와비사비' 철학처럼 완벽주의를 내려놓고 삶의 자연스러운 흠결을 긍정할 때 내면이 자유로워집니다.
- **적당한 시련은 우리를 더욱 단단하게 빚어낸다**: 삶의 작은 자극과 변화를 유연하게 수용할 때 정신적 회복탄력성과 안티프래질이 강화됩니다.`
  },
  'deepWork.ts': {
    en: `- **Deep Focus Is a Superpower**: In an increasingly distracted world, the rare ability to concentrate without interruption produces unmatched value.
- **High-Quality Work Demands Intensity**: Spending long hours while frequently checking notifications yields shallow work; pure intensity of focus compresses weeks of effort into hours.
- **Attention Residue Weakens Thinking**: Glancing at an email or message leaves a sticky cognitive residue that impairs deep thinking for minutes afterward.
- **Rituals Outperform Raw Willpower**: Relying on spur-of-the-moment motivation fails; structured schedules, dedicated workspaces, and firm shutdown routines create steady output.
- **Embracing Boredom Restores Mental Stamina**: Constantly reaching for a phone during idle moments trains the brain to crave distraction; welcoming stillness trains sustained concentration.
- **True Rest Nourishes Creative Energy**: Setting hard boundaries around work hours and completely disconnecting in the evening restores cognitive vitality for the next day.`,
    bn: `- **গভীর মনোযোগ এক অনন্য পরাশক্তি**: অবিরাম বিভ্রান্তির যুগে কোনো ধরনের বিঘ্ন ছাড়া একটানা কাজ করার ক্ষমতা মানুষকে অসাধারণ উচ্চতায় নিয়ে যায়।
- **কাজের গুণমান মনোযোগের তীব্রতার ওপর নির্ভরশীল**: ফোনে বারবার চোখ বুলিয়ে ঘণ্টার পর ঘণ্টা বসে থাকলে ভালো কাজ হয় না; শতভাগ মনোযোগ বজায় রাখলে কয়েক দিনের কাজ কয়েক ঘণ্টায় শেষ হয়।
- **অবশিষ্ট মনোযোগ মস্তিষ্কের শক্তি কমিয়ে দেয়**: কাজের মাঝে মাত্র কয়েক সেকেন্ডের জন্য কোনো মেসেজ চেক করলেও তার রেশ মস্তিষ্কে দীর্ঘক্ষণ আটকে থাকে এবং বিচারবুদ্ধি ঝাপসা করে দেয়।
- **নির্দিষ্ট রুটিন ইচ্ছাশক্তির চেয়ে বেশি কার্যকর**: কেবল ইচ্ছাশক্তির ওপর নির্ভর না করে কাজের নির্দিষ্ট সময়, শান্ত পরিবেশ এবং কাজ শেষের নিয়ম মেনে চললে কাজে ধারাবাহিকতা বজায় থাকে।
- **একঘেয়েমি সহ্য করার ক্ষমতা মনোযোগ বাড়ায়**: অলস মুহূর্তে অস্থির হয়ে ফোন দেখার অভ্যাস মস্তিষ্ককে দুর্বল করে; নিরবতা মেনে নেওয়ার অভ্যাসই গভীর চিন্তার ভিত্তি গড়ে তোলে।
- **সঠিক বিশ্রাম সৃজনশীলতাকে সতেজ রাখে**: দিনের কাজ শেষে সম্পূর্ণ ছুটি নেওয়ার মানসিক প্রস্তুতি মস্তিষ্ককে পরবর্তী দিনের জন্য নতুন শক্তিতে উজ্জীবিত করে।`,
    hi: `- **गहरा ध्यान एक असाधारण शक्ति है**: विकर्षणों से भरी दुनिया में बिना भटके पूरी एकाग्रता से काम करने की क्षमता सबसे दुर्लभ और मूल्यवान गुण है।
- **उत्कृष्ट कार्य गहन एकाग्रता की मांग करता है**: बार-बार फोन चेक करते हुए घंटों बैठने से गुणवत्ता नहीं आती; सौ प्रतिशत ध्यान केंद्रित करने से दिनों का काम घंटों में हो जाता है।
- **अवशेष ध्यान मस्तिष्क की क्षमता घटाता है**: काम के बीच कुछ सेकंड के लिए भी ईमेल या संदेश देखना दिमाग में चिपचिपा अवसाद छोड़ता है, जो सोच को धीमा कर देता है।
- **नियमित दिनचर्या इच्छाशक्ति से अधिक प्रभावी है**: केवल इच्छाशक्ति के भरोसे रहने के बजाय निश्चित समय, शांत स्थान और कार्य समाप्ति की स्पष्ट दिनचर्या स्थायी परिणाम देती है।
- **खालीपन को स्वीकारना ध्यान शक्ति बढ़ाता है**: खाली पलों में तुरंत फोन निकालने की आदत दिमाग को बेचैन बनाती है; शांति से ठहरना एकाग्रता की नींव मजबूत करता है।
- **उचित मानसिक विश्राम रचनात्मकता को नया जीवन देता है**: दिन के अंत में काम को पूरी तरह समाप्त करने की आदत मस्तिष्क को अगले दिन के लिए ऊर्जा से भर देती है।`,
    es: `- **El enfoque profundo es un superpoder**: En un mundo saturado de distracciones, la capacidad de concentrarse intensamente sin interrupciones es la habilidad más valiosa.
- **La calidad del trabajo depende de la intensidad**: Trabajar muchas horas mirando el móvil produce resultados mediocres; la concentración pura logra en dos horas lo que otros tardan días.
- **El residuo de atención nubla la mente**: Cambiar brevemente de tarea para ver un mensaje deja una estela mental que reduce la capacidad intelectual durante varios minutos.
- **Los rituales superan a la fuerza de voluntad**: No dependas del ánimo del momento; definir horarios claros, espacios tranquilos y rutinas de cierre asegura el éxito profesional.
- **Aceptar el aburrimiento fortalece el cerebro**: Mirar la pantalla ante la menor pausa debilita la resistencia mental; aprender a tolerar la calma entrena la capacidad de concentración.
- **El descanso genuino recarga la creatividad**: Desconectarse por completo al final de la jornada laboral permite al cerebro restaurar sus reservas cognitivas.`,
    ru: `- **Глубокая концентрация — суперсила современности**: В мире цифрового шума способность работать без отвлечений становится главным конкурентным преимуществом.
- **Качество работы определяется интенсивностью фокуса**: Многочасовое сидение за столом с телефоном в руках бесполезно; предельная концентрация сжимает недели работы в считанные часы.
- **Остаточное внимание снижает когнитивные способности**: Даже секундный взгляд на почту оставляет «липкий след», затуманивая мышление на следующие 15–20 минут.
- **Ритуалы надежнее силы воли**: Полагаться на вдохновение неэффективно; четкое расписание, изолированное рабочее место и ритуал завершения дня обеспечивают стабильный результат.
- **Принятие скуки развивает выносливость мозга**: Привычка хвататься за экран в любую свободную секунду убивает способность к длительному сосредоточению.
- **Полноценный отдых питает творческую энергию**: Полное отключение от рабочих мыслей по вечерам восстанавливает ясность ума для следующего дня.`,
    zh: `- **深度专注是信息时代的超级杠杆**：在充斥碎片化噪音的时代，心无旁骛持续思考的罕见能力，是个人最坚实的壁垒。
- **成果的质量取决于专注的纯度**：频频看手机的磨洋工毫无价值；全身心投入的两小时，产出往往超过散漫拖沓的一整周。
- **注意残留持续稀释智力带宽**：哪怕只瞥了一眼无关消息，大脑仍会留下黏滞的认知残留，在随后十多分钟内大幅降低思考精度。
- **严谨的系统战胜易耗的意志力**：不要寄望于临场自律；固定的专注时段、纯净的物理环境和明确的收尾仪式才是持续高产的保障。
- **拥抱无聊是重塑大脑耐力的必修课**：一有空隙就滑屏会瓦解神经系统的专注肌肉；耐得住寂寞，大脑才能容纳深邃的真知灼见。
- **彻底的抽离才能蓄满次日的创造力**：每日工作结束后果断“彻底关机”，给予心智完全放松的余地，方能迎来持久的高峰状态。`,
    ar: `- **التركيز العميق قوة استثنائية في عصر التشتت**: في عالم يفيض بالإشعارات، تصبح القدرة على العمل المتواصل دون انقطاع أندر وأثمن مهارة يمتلكها الإنسان.
- **جودة الإنجاز نتاج لكثافة التركيز**: قضاء ساعات طويلة مع تصفح الهاتف لا ينتج عملاً حقيقياً؛ ساعتان من التركيز الخالص تنجزان ما يعجز عنه أسبوع من التشتت.
- **بقايا الانتباه تشوش صفاء الذهن**: مجرد إلقاء نظرة عابرة على رسالة يترك رواسب عقلية تقلل من كفاءة التفكير لعدة دقائق متتالية.
- **الطقوس المنظمة أقوى من قوة الإرادة**: لا تعتمد على الحماس العابر؛ تحديد أوقات ثابتة، وأماكن هادئة، وإجراءات حازمة لإنهاء العمل يضمن الإنتاجية المستدامة.
- **التصالح مع الملل يبني صلابة العقل**: اللجوء الفوري للشاشة في كل لحظة انتظار يضعف عضلات التركيز؛ الصبر على الهدوء يعيد للعقل قدرته على التفكير العميق.
- **الراحة التامة تغذي الإبداع الذهني**: إغلاق المهام تماماً في نهاية اليوم والتوقف عن التفكير في العمل يجدد طاقة العقل لليوم التالي.`,
    fr: `- **La concentration profonde est un superpouvoir**: Dans un monde saturé de notifications, la capacité à travailler sans distraction constitue l'atout concurrentiel ultime.
- **La qualité exige une intensité absolue**: Passer des heures devant un écran tout en consultant ses messages ne produit rien d'exceptionnel ; deux heures de focus pur valent des journées entières.
- **Le résidu d'attention fragmente l'intellect**: Jeter un coup d'œil furtif à sa boîte de réception laisse une trace cognitive qui handicape la réflexion pendant de longues minutes.
- **Les rituels prévalent sur la simple volonté**: La motivation est éphémère ; instaurer des blocs horaires dédiés, un lieu dédié et un rituel de clôture quotidien garantit une excellence durable.
- **Apprivoiser l'ennui muscle la concentration**: Consulter compulsivement son téléphone dès le moindre temps mort détruit l'endurance mentale ; supporter le calme régénère l'esprit.
- **Le repos authentique nourrit la lucidité**: Se déconnecter rigoureusement le soir venu permet au subconscient de restaurer le potentiel cognitif pour le lendemain.`,
    pt: `- **A concentração profunda é um superpoder moderno**: Em um mundo refém de notificações, a capacidade de focar sem interrupções é o diferencial mais valioso do profissional contemporâneo.
- **A excelência do trabalho depende da intensidade**: Horas dispersas no computador produzem pouco; duas horas de atenção máxima realizam o equivalente a uma semana fragmentada.
- **O resíduo de atenção compromete a lucidez**: Olhar o celular durante o trabalho deixa um rastro mental pegajoso que diminui a agilidade do raciocínio por vários minutos.
- **Rituais superam a força de vontade**: Não espere pela inspiração; blocos de horários fixos, ambientes silenciosos e um ritual diário de desconexão sustentam a alta performance.
- **Tolerar o tédio reconstrói o foco**: Pegar o telefone a cada segundo ocioso vicia o cérebro em novidades fáceis; aprender a conviver com o silêncio devolve a solidez mental.
- **O descanso verdadeiro reabastece a mente**: Encerrar completamente as tarefas ao fim do dia e se desconectar à noite restaura a energia para o dia seguinte.`,
    de: `- **Fokussierte Tiefenarbeit ist eine moderne Superkraft**: In einer Welt permanenter Reize ist die seltene Fähigkeit zu ungeteilter Konzentration der größte Hebel für Exzellenz.
- **Arbeitsqualität verlangt Intensität statt bloßer Sitzzeit**: Wer stundenlang arbeitet und nebenbei Nachrichten prüft, bleibt oberflächlich; reine Intensität verkürzt Tage auf Stunden.
- **Aufmerksamkeitsrückstände lähmen das Denken**: Schon ein kurzer Blick ins Postfach hinterlässt kognitive Rückstände, die tiefes Denken für viele Minuten beeinträchtigen.
- **Feste Rituale schlagen flüchtige Willenskraft**: Sich auf reine Disziplin zu verlassen führt zu Erschöpfung; feste Zeitfenster und klare Abschaltroutinen sichern den Erfolg.
- **Langeweile aushalten stärkt die geistige Ausdauer**: Jede Wartepause mit dem Smartphone zu überbrücken schwächt den Geist; Stille zuzulassen trainiert die Konzentrationsfähigkeit.
- **Echter Feierabend belebt die Schöpferkraft**: Den Arbeitstag abends konsequent mental und digital abzuschließen ermöglicht es dem Gehirn, neue Kraft zu schöpfen.`,
    ja: `- **ディープ・ワーク（深い集中）は現代の超能力**: 散漫な情報に満ちた社会において、途切れのない集中を持続できる力は最大の希少価値を生み出します。
- **成果の質は集中の密度で決まる**: 通知を気にしながら長時間作業しても凡庸な結果しか得られません。100%の没頭こそが数日分の仕事を短時間で完了させます。
- **注意の残留が思考の純度を奪う**: たった数秒スマホやメールに目を移すだけでも、脳に「残留物」がこびりつき、その後の思考力を大きく低下させます。
- **意志の力よりも確立された習慣が勝る**: 気合に頼るのではなく、決まった時間枠、静かな作業環境、そして明確な仕事終了の儀式を持つことが持続力を生みます。
- **退屈を受け入れることが集中の持久力を養う**: わずかな隙間時間にスマホを見る習慣は脳を散漫にします。退屈に耐え、心を静める訓練が必要です。
- **真の休息が翌日の創造性を充電する**: 終業時に仕事をきっぱりと切り離して夜を過ごすことで、翌日の深い集中に必要なエネルギーが回復します。`,
    ko: `- **깊은 몰입(Deep Work)은 정보 시대의 독보적 초능력이다**: 끊임없는 알림과 방해 속에서 중단 없이 집중하는 능력은 가장 희소하고 값진 경쟁력입니다.
- **성과의 질은 시간의 양이 아닌 집중의 밀도가 결정한다**: 스마트폰을 곁에 두고 종일 앉아 있는 것은 비효율적입니다. 순도 100%의 집중이 며칠 치의 성과를 단번에 완성합니다.
- **주의 잔여물(Attention Residue)은 사고의 명료함을 해친다**: 단 몇 초간 메일을 확인하는 것만으로도 뇌에 끈적한 잔여물이 남아 인지 능력을 크게 저하시킵니다.
- **순간의 의지력보다 체계적인 루틴이 훨씬 강력하다**: 막연한 결심 대신 정해진 시간 블록, 조용한 공간, 확실한 업무 종료 의식을 설계해야 탁월함이 지속됩니다.
- **지루함을 견디는 힘이 뇌의 집중 근력을 키운다**: 잠깐의 틈만 나면 화면을 켜는 습관은 집중력을 좀먹습니다. 고요함을 편안히 받아들이는 훈련이 필수적입니다.
- **철저한 단절과 휴식이 내일의 창의력을 충전한다**: 일과가 끝나면 업무 생각을 완전히 차단하고 뇌를 쉬게 해야 다음 날 최고조의 생산성을 발휘할 수 있습니다.`
  },
  'gitanjali.ts': {
    en: `- **The Divine Dwells in the Open Air and Honest Labor**: Holiness is not confined to dark temples or solitary asceticism; it lives alongside the hardworking farmer and stonebreaker covered in dust.
- **Humility Clears the Path for Grace**: Just as a river reed must be completely hollow to produce sublime music, the human heart must be emptied of vanity and ego to become a channel for divine love.
- **True Freedom Demands Fearlessness**: In "Where the Mind is Without Fear," Tagore envisions a society built on dignity, universal access to knowledge, and truth, free from narrow prejudices.
- **Reason Must Triumph Over Dead Habit**: Blindly following outdated customs turns human society into a sterile desert; true progress flows like a clear stream of compassionate reason.
- **Nature Is an Everlasting Sanctuary**: The seasons, morning blossoms, and monsoon rains freely give life and beauty to all without seeking applause; embracing nature heals mental turmoil.
- **Death Is a Peaceful Fulfillment**: The end of life is not a cruel enemy, but a peaceful transition—like an infant moving from one motherly embrace to another.`,
    bn: `- **ঈশ্বর মন্দিরের কোণে নয়, মেহনতি মানুষের ঘামে বিরাজ করেন**: সংসার ত্যাগ করে অন্ধকার মন্দিরে বসে থাকার মধ্যে আসল ধর্ম নেই; ঈশ্বর আছেন রোদ-বৃষ্টিতে ঘাম ঝরানো কৃষক আর পাথরভাঙা শ্রমিকের পাশে।
- **অহংকার বিসর্জনই আত্মিক মুক্তির পথ**: নলখাগড়ার বাঁশি যেমন ভেতরটা ফাঁপা বলেই অপূর্ব সুর তুলতে পারে, তেমনি মানুষের মন যখন দেমাগ ও স্বার্থপরতামুক্ত হয়, তখনই তা ভালোবাসার পবিত্র সুর ছড়ায়।
- **চিত্ত যেথা ভয়শূন্য, সেখানেই প্রকৃত মুক্তি**: "চিত্ত যেথা ভয়শূন্য, উচ্চ যেথা শির"—রবীন্দ্রনাথ এমন এক সমাজের স্বপ্ন দেখেছেন যেখানে জ্ঞান সবার জন্য উন্মুক্ত, মানুষ আত্মমর্যাদাশীল এবং সংকীর্ণ দেয়ালমুক্ত।
- **আচার-সর্বস্ব অন্ধ অভ্যাসের চেয়ে মুক্ত যুক্তি শ্রেষ্ঠ**: অন্ধ কুসংস্কার সমাজকে এক প্রাণহীন বালুচরে পরিণত করে; মানুষের বুদ্ধি ও যুক্তিকে সবসময় মুক্ত ও গতিশীল নদীর মতো সচল রাখতে হবে।
- **প্রকৃতি হলো পরম আশ্রয়**: ঋতুচক্র, ভোরের ফোটা ফুল কিংবা বর্ষার বৃষ্টি কোনো প্রতিদান না চেয়ে নিজের রূপ বিলিয়ে দেয়; প্রকৃতির মাঝে দাঁড়ালে মানুষের সব ক্লান্তি ও ক্ষোভ মুছে যায়।
- **মৃত্যু কোনো ধ্বংস নয়, জীবনের পূর্ণতা**: জীবন যেমন একটি পরম উপহার, মৃত্যুও তেমনি এক পরম শান্তি—মায়ের এক কোল থেকে আরেক স্নেহের কোলে আশ্রয় নেওয়ার মতোই তা স্বাভাবিক ও সুন্দর।`,
    hi: `- **ईश्वर अंधेरे मंदिरों में नहीं, मेहनतकश लोगों के पसीने में हैं**: संसार त्यागकर केवल अनुष्ठानों में उलझे रहने में धर्म नहीं है; प्रभु धूप और बारिश में पसीना बहाते किसान और मजदूर के साथ हैं।
- **अहंकार का त्याग ही सच्ची शांति का मार्ग है**: जिस प्रकार एक बांसुरी भीतर से खोखली होने पर ही मधुर संगीत सुना सकती है, उसी प्रकार अहंकारमुक्त हृदय ही प्रेम का सच्चा माध्यम बनता है।
- **जहाँ मन भयमुक्त हो, वहीं वास्तविक स्वतंत्रता है**: टैगोर ने एक ऐसे समाज की कल्पना की जहाँ हर व्यक्ति सिर उठाकर जिए, ज्ञान सभी के लिए सुलभ हो और संकीर्ण दीवारें लोगों को न बांटें।
- **रूढ़िवादी परंपराओं पर स्वतंत्र विवेक की विजय**: अंधविश्वास समाज को एक निर्जीव मरुस्थल बना देता है; विवेक की धारा को हमेशा एक स्वच्छ नदी की तरह बहते रहना चाहिए।
- **प्रकृति एक खुला आध्यात्मिक मंदिर है**: फूल, ऋतुएं और वर्षा बिना किसी स्वार्थ के अपना सौंदर्य लुटाते हैं; प्रकृति के सान्निध्य में आते ही मन की अशांति दूर हो जाती है।
- **मृत्यु जीवन का अंत नहीं, बल्कि उसकी पूर्णता है**: जिस तरह एक बालक माँ की एक गोद से दूसरी स्नेहमयी गोद में जाता है, उसी प्रकार मृत्यु भी एक सुंदर और शांतिपूर्ण घर वापसी है।`,
    es: `- **Lo divino habita en el trabajo humilde y el aire libre**: La santidad no está encerrada en templos oscuros; vive junto al campesino y al obrero cubiertos por el polvo del trabajo honesto.
- **La humildad vacía el ego para recibir la gracia**: Al igual que una flauta de caña debe estar hueca para emitir dulces melodías, el corazón humano debe liberarse de la vanidad para ser canal de amor.
- **La verdadera libertad exige una mente sin temor**: En "Donde la mente no tiene miedo", Tagore sueña con un mundo de dignidad, educación abierta para todos y sin fronteras artificiales.
- **La razón clara debe vencer a la costumbre muerta**: El seguimiento ciego de tradiciones sin sentido convierte la sociedad en un desierto estéril; el progreso fluye como un arroyo de razón.
- **La naturaleza es un santuario constante**: La lluvia, las flores y el viento regalan su belleza sin pedir nada a cambio; contemplar la creación sana la inquietud interior.
- **La muerte es una consumación serena**: El final de la vida no es un enemigo violento, sino un tránsito natural y pacífico hacia otro tierno abrazo del universo.`,
    ru: `- **Божественное живет в честном труде и открытом мире**: Подлинная святость пребывает не в запертых храмах, а рядом с крестьянином и рабочим, покрытыми дорожной пылью.
- **Смирение освобождает сердце от эгоизма**: Подобно тому как тростниковая свирель должна быть полой для создания музыки, душа должна очиститься от гордыни для воплощения любви.
- **Истинная свобода рождается там, где ум не знает страха**: Тагор мечтал об обществе человеческого достоинства, доступного знания и разрушения узких барьеров предрассудков.
- **Живой разум должен побеждать мертвую привычку**: Слепое следование отжившим традициям превращает культуру в бесплодную пустыню; мысль должна течь подобно чистой реке.
- **Природа — бесконечный источник исцеления**: Дожди, цветение и ветра щедро делятся красотой, не требуя оваций; гармония с миром возвращает покой душе.
- **Смерть — это естественное умиротворение, а не враг**: Уход из земной жизни подобен тому, как младенец переходит от одной материнской груди к другой, обретая новый покой.`,
    zh: `- **神圣寓于坦荡尘世与诚实劳作之中**：真正的信仰不被幽禁在闭塞的庙宇里，而是与在烈日暴雨下耕耘、流汗的劳动者同在。
- **唯有涤净狂妄之心，方能承载无私大爱**：正如芦笛只有中空才能吹奏出绝妙乐章，心灵唯有倒空骄矜与傲慢，才能成为仁爱与智慧的纯净管道。
- **真正的自由孕育于毫无恐惧的灵魂**：在《让心无所畏惧》中，泰戈尔期盼一个每个人皆有尊严、知识向所有人敞开、狭隘壁垒瓦解的大同世界。
- **清澈的理性必须打破僵死的陈规陋习**：对陈腐习俗的盲从会令社会退化为荒漠；思想当如涓涓清泉，在明辨与慈悲中奔流向前。
- **大自然是永恒的心灵庇护所**：雨季的甘霖、清晨的花开与林间的清风无私奉献而不求赞誉；回归自然便能融化焦虑与争竞。
- **死亡不是残忍的终结，而是宁静的归宿**：生命落幕宛如婴儿从母亲的一侧怀抱被轻柔拥入另一侧更温暖的怀抱，平和而圆满。`,
    ar: `- **القداسة الحقيقية في العمل الشريف والفضاء المفتوح**: لا يسكن الإيمان الحقيقي في المعابد المظلمة والمغلقة، بل يرافق الفلاح والعامل البسيط في كدهما اليومي.
- **التواضع يطهر النفس من قيود الكبرياء**: كما يجب أن يكون قصب الناي مجوفاً ليطلق أعذب الألحان، كذلك يجب أن يخلو قلب الإنسان من الغرور ليفيض بالمحبة.
- **الحرية الحقيقية تنبع من عقل لا يخشى شيئاً**: تطلع طاغور إلى مجتمع تسوده الكرامة الإنسانية، وتتاح فيه المعرفة للجميع دون جدران تفرق بين البشر.
- **العقل الحي يجب أن ينتصر على العادات العقيمة**: الاتباع الأعمى للتقاليد البالية يحول المجتمع إلى صحراء قاحلة؛ بينما يتدفق الفكر الحر كالنهر الرقراق.
- **الطبيعة ملاذ روحي دائم**: تعطي الأزهار والأمطار والرياح خيرها دون انتظار ثناء؛ والاتصال بالطبيعة يمحو قلق النفس وضيق الصدر.
- **الموت اكتمال هادئ وليس فناءً**: مغادرة هذه الدنيا ليست نهاية قاسية، بل هي انتقال وديع يشبه انتقال الرضيع من حضن حنون إلى حضن آخر أوسع رحمة.`,
    fr: `- **Le Divin réside dans l'effort noble et le grand air**: La sainteté véritable ne se confine pas dans les temples fermés ; elle accompagne le paysan et l'ouvrier dans leur labeur quotidien.
- **L'humilité libère l'âme de l'arrogance**: Tout comme le roseau doit être creux pour laisser passer la mélodie, le cœur doit se vider de son ego pour devenir le canal de la grâce.
- **La vraie liberté exige un esprit sans crainte**: Dans son hymne universel, Tagore appelle de ses vœux une humanité digne, instruite et libérée des murs étroits des préjugés.
- **La raison vivante doit triompher de l'habitude stérile**: Suivre aveuglément les coutumes sclérosées assèche la société ; la lucidité doit couler comme un fleuve limpide.
- **La nature est un refuge infini**: Les moussons, les fleurs et le vent offrent leur beauté sans rien réclamer en retour ; s'accorder à la nature restaure la paix intérieure.
- **La mort est un doux accomplissement**: Quitter cette vie n'est pas une tragédie ennemie, mais un passage serein, semblable à un enfant qui passe d'un sein maternel à l'autre.`,
    pt: `- **O Sagrado reside no trabalho honesto e no ar livre**: A verdadeira religiosidade não se fecha em templos escuros; ela caminha lado a lado com o camponês e o operário que suam sob o sol.
- **A humildade esvazia o ego para que o amor floresça**: Assim como uma flauta de bambu precisa ser oca para produzir música pura, o coração deve se libertar do orgulho para transmitir beleza.
- **A liberdade plena nasce de uma mente sem medo**: No poema "Onde a mente não teme", Tagore vislumbra uma sociedade erguida na dignidade, no saber acessível e sem muros que dividam a humanidade.
- **A razão clara deve prevalecer sobre o hábito cego**: Repetir tradições vazias transforma a mente em um deserto árido; o discernimento deve fluir como uma fonte cristalina.
- **A natureza é um santuário eterno**: As chuvas e as flores espalham vida sem pedir aplausos; desacelerar e contemplar a criação dissolve as angústias do cotidiano.
- **A morte é uma transição serena, não o fim**: Deixar este mundo não é uma destruição cruel, mas o abraço acolhedor do universo, como uma criança que descansa no colo maternal.`,
    de: `- **Das Göttliche lebt im ehrlichen Schaffen unter freiem Himmel**: Wahre Frömmigkeit verbirgt sich nicht hinter Klostermauern, sondern begleitet den Bauern und den Steineklopfer im Schweiße ihres Angesichts.
- **Demut befreit das Herz von falschem Hochmut**: Wie eine Schilfrohrflöte hohl sein muss, um ergreifende Melodien zu spielen, so muss der Mensch seinen Hochmut ablegen, um Liebe weiterzugeben.
- **Wahre Freiheit beginnt im furchtlosen Geist**: Tagore träumte von einer Welt voller Menschenwürde, freiem Wissen und ohne trennende Mauern des Vorurteils.
- **Klare Vernunft muss die tote Gewohnheit überwinden**: Das blinde Befolgen veralteter Bräuche macht das Leben zur Wüste; der Geist muss wie ein klarer Strom vorwärtsströmen.
- **Die Natur ist ein unendlicher Zufluchtsort**: Regen, Blüten und Wind schenken sich bedingungslos hin; im Einklang mit der Natur findet die Seele tiefen Frieden.
- **Der Tod ist eine friedvolle Heimkehr**: Das Lebensende ist kein feindlicher Bruch, sondern ein natürlicher Übergang – wie ein Kind, das von einer liebenden Umarmung in die nächste wechselt.`,
    ja: `- **神性は暗い寺院ではなく、誠実な労働の汗の中に宿る**: 俗世を離れて寺院に籠もることだけが信仰ではありません。神は大地を耕し石を砕く労働者の傍らにいます。
- **謙虚さが自我を空にして恩寵の器とする**: 葦の笛が空洞であって初めて澄んだ音色を奏でられるように、傲慢やエゴを手放した心にこそ真の愛が満ちていきます。
- **真の自由は「恐れのない心」から生まれる**: タゴールは、知性がすべての人に開かれ、偏見の壁で分断されることのない、尊厳に満ちた社会を希求しました。
- **生きた理性が「死んだ慣習の砂漠」を打ち破る**: 盲目的に古い慣例に従うだけでは社会は砂漠化します。理性の清流のように思考を澄み渡らせる必要があります。
- **大自然は無条件の癒やしを与える聖域**: 季節の巡りや野の花は称賛を求めることなく惜しみなく美を与えます。自然に親しむことで心の棘がほどけていきます。
- **死は恐るべき敵ではなく、穏やかな帰郷である**: 人生の幕引きは残酷な断絶ではなく、母の一方の胸からもう一方の腕へと抱き留められるような、安心に満ちた移行です。`,
    ko: `- **신성은 어두운 성소가 아닌 정직한 땀방울 속에 깃든다**: 세상을 등지고 문을 닫아건 사원에만 신이 있는 것이 아닙니다. 흙먼지를 덮어쓰고 묵묵히 일하는 농부와 노동자 곁에 신이 존재합니다.
- **겸손은 에고를 비워내 은총의 통로가 된다**: 속이 텅 빈 갈대 피리만이 맑은 선율을 낼 수 있듯, 교만과 이기심을 비워낸 마음에 비로소 거룩한 평화가 흐릅니다.
- **진정한 자유는 '두려움 없는 마음'에서 시작된다**: 타고르는 좁은 편견의 담장으로 나뉘지 않고, 누구나 진리와 배움에 다가갈 수 있는 존엄한 세상을 노래했습니다.
- **살아 숨 쉬는 이성이 죽은 관습의 모래밭을 이겨낸다**: 낡은 인습에 맹목적으로 순응하는 사회는 메마른 사막이 됩니다. 이성은 맑은 시냇물처럼 자유롭게 흘러야 합니다.
- **대자연은 조건 없는 안식처가 되어준다**: 계절의 변화와 피어나는 꽃들은 대가를 바라지 않고 생명을 나눕니다. 자연과 마주할 때 상처받은 마음이 치유됩니다.
- **죽음은 두려운 파멸이 아니라 평화로운 완성이다**: 삶을 떠나는 것은 잔인한 끝이 아니라, 어머니의 한 품에서 더 포근한 다른 품으로 편안히 안기는 축복과 같습니다.`
  }
};

const langs = ['en', 'bn', 'hi', 'es', 'ru', 'zh', 'ar', 'fr', 'pt', 'de', 'ja', 'ko'];
const files = ['thinkAndGrowRich.ts', 'ikigai.ts', 'deepWork.ts', 'gitanjali.ts'];

files.forEach(fileName => {
  const filePath = path.join(__dirname, '../services/bookSummaries', fileName);
  let content = fs.readFileSync(filePath, 'utf8');

  langs.forEach(lang => {
    const canon = CANONICAL[lang];
    const startToken = `  ${lang}: \``;
    const startIdx = content.indexOf(startToken);
    if (startIdx === -1) return;
    const bodyStart = startIdx + startToken.length;

    const nextLangIdx = langs.indexOf(lang) + 1;
    const endToken = nextLangIdx < langs.length ? `\n  ${langs[nextLangIdx]}: \`` : '\n};';
    const endIdx = content.indexOf(endToken, bodyStart);
    if (endIdx === -1) return;

    let text = content.slice(bodyStart, endIdx);
    const lines = text.split('\n');

    // Find all H2 indices
    const h2Indices = [];
    lines.forEach((l, idx) => {
      if (l.trim().startsWith('## ')) {
        h2Indices.push(idx);
      }
    });

    // In these 4 books, the original headings are:
    // [0]: What This Book Is About (or localized)
    // [1]: Major Ideas and Important Explanations (or localized)
    // [2]: Practical Applications for Everyday Life (or localized)
    // [3]: Final Takeaway (or localized)

    // 1. Intro paragraphs
    const introSectionLines = lines.slice(0, h2Indices[1]);
    const bodyIntroLines = introSectionLines.filter(l => !l.trim().startsWith('## '));
    const rawParagraphs = [];
    let curPara = [];
    bodyIntroLines.forEach(l => {
      if (l.trim() === '' || l.trim() === '---') {
        if (curPara.length > 0) {
          rawParagraphs.push(curPara.join('\n').trim());
          curPara = [];
        }
      } else {
        curPara.push(l);
      }
    });
    if (curPara.length > 0) {
      rawParagraphs.push(curPara.join('\n').trim());
    }

    let p1 = rawParagraphs[0] || '';
    let p2 = rawParagraphs.slice(1).join('\n\n') || '';
    if (!p2 && p1.includes('\n\n')) {
      const parts = p1.split('\n\n');
      p1 = parts[0];
      p2 = parts.slice(1).join('\n\n');
    }

    const newIntroBlock = `${canon.intro}\n${p1}\n\n${canon.mainIdea}\n${p2}`;

    // 2. Concepts (from h2Indices[1] + 1 to h2Indices[2])
    const conceptsBody = lines.slice(h2Indices[1] + 1, h2Indices[2])
      .filter(l => l.trim() !== '---')
      .join('\n')
      .trim();
    const newConceptsBlock = `${canon.concepts}\n\n${conceptsBody}`;

    // 3. Lessons
    const bookLessons = BOOK_LESSONS[fileName] ? BOOK_LESSONS[fileName][lang] : '';
    const newLessonsBlock = `${canon.lessons}\n\n${bookLessons}`;

    // 4. Practical Application (from h2Indices[2] + 1 to h2Indices[3])
    const appBody = lines.slice(h2Indices[2] + 1, h2Indices[3])
      .filter(l => l.trim() !== '---')
      .join('\n')
      .trim();
    const newAppBlock = `${canon.app}\n\n${appBody}`;

    // 5. Final Takeaway (from h2Indices[3] + 1 to end)
    const takeawayBody = lines.slice(h2Indices[3] + 1)
      .filter(l => l.trim() !== '---')
      .join('\n')
      .trim();
    const newTakeawayBlock = `${canon.takeaway}\n\n${takeawayBody}`;

    const updatedText = [
      newIntroBlock,
      '',
      newConceptsBlock,
      '',
      newLessonsBlock,
      '',
      newAppBlock,
      '',
      newTakeawayBlock
    ].join('\n');

    content = content.slice(0, bodyStart) + updatedText + content.slice(endIdx);
  });

  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated remaining book: ${fileName}`);
});
