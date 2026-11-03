import type { Language } from '../types';

export const fotdFallbackMap: Record<Language, string> = {
  'en': "Honey never spoils. Archaeologists have found pots of honey in ancient Egyptian tombs that are over 3,000 years old and still perfectly edible.",
  'bn': "মধু কখনো নষ্ট হয় না। প্রত্নতাত্ত্বিকরা প্রাচীন মিশরীয় সমাধিতে ৩,০০০ বছরেরও বেশি পুরোনো মধুর পাত্র খুঁজে পেয়েছেন যা এখনও পুরোপুরি খাওয়ার উপযোগী।",
  'es': "La miel nunca se echa a perder. Los arqueólogos han encontrado vasijas de miel en tumbas egipcias antiguas con más de 3.000 años que aún se pueden comer.",
  'fr': "Le miel ne se périme jamais. Des archéologues ont trouvé des pots de miel dans des tombes égyptiennes datant de plus de 3 000 ans et toujours parfaitement comestibles.",
  'ru': "Мёд никогда не портится. Археологи находили в древнеегипетских гробницах горшки с мёдом возрастом более 3000 лет, которые до сих пор полностью пригодны в пищу.",
  'zh': "蜂蜜永远不会变质。考古学家在古埃及陵墓中发现了拥有3000多年历史且依然完全可以食用的蜂蜜罐。",
  'hi': "शहद कभी खराब नहीं होता। पुरातत्वविदों को प्राचीन मिस्र के मकबरों में 3,000 साल पुराने शहद के बर्तन मिले हैं जो आज भी पूरी तरह से खाने योग्य हैं।",
  'ar': "العسل لا يفسد أبداً. لقد وجد علماء الآثار أواني عسل في مقابر مصرية قديمة يعود تاريخها لأكثر من 3000 عام وما زالت صالحة للأكل تماماً.",
  'pt': "O mel nunca estraga. Arqueólogos encontraram potes de mel em tumbas egípcias antigas com mais de 3.000 anos que ainda estão perfeitamente comestíveis.",
  'de': "Honig verdirbt nie. Archäologen haben in altägyptischen Gräbern über 3.000 Jahre alte Honigtöpfe gefunden, die immer noch vollkommen genießbar sind.",
  'ja': "蜂蜜は決して腐りません。考古学者は古代エジプトの墓から3000年以上前のもので今でも完全に食べられる蜂蜜の壺を発見しました。",
  'ko': "꿀은 결코 상하지 않습니다. 고고학자들은 고대 이집트 무덤에서 3,000년 이상 되었지만 여전히 완벽하게 먹을 수 있는 꿀 단지를 발견했습니다."
};

export const DEFAULT_FALLBACKS_BY_LANG: Record<Language, string[]> = {
  'en': [
    "Honey never spoils; archaeologists found edible 3,000-year-old honey in Egyptian tombs.",
    "A day on Venus is longer than a year on Venus.",
    "Bananas are naturally slightly radioactive because of potassium-40.",
    "Human DNA is approximately 60% identical to the DNA of a banana.",
    "Cows have best friends and get stressed when separated.",
    "Octopuses have three hearts and blue blood.",
    "The University of Oxford is older than the Aztec Empire.",
    "Sound travels about four times faster in water than in air.",
    "Cleopatra lived closer in time to the Moon landing than to the construction of the Great Pyramid of Giza.",
    "Your brain generates enough electricity to power a small 10-watt LED light bulb."
  ],
  'bn': [
    "মধুর কোনো মেয়াদোত্তীর্ণ তারিখ নেই; ৩,০০০ বছর আগের মিশরীয় পিরামিডের মধু এখনো খাওয়ার উপযোগী।",
    "শুক্র গ্রহের এক দিন তার এক বছরের চেয়েও দীর্ঘ।",
    "কলা প্রাকৃতিকভাবেই সামান্য তেজস্ক্রিয় কারণ এতে পটাশিয়াম-৪০ থাকে।",
    "মানুষের ডিএনএ-এর সাথে কলার ডিএনএ-এর প্রায় ৬০% মিল রয়েছে।",
    "গরুদেরও সেরা বন্ধু থাকে এবং আলাদা হলে তারা মানসিক চাপে পড়ে।",
    "অক্টোপাসের ৩টি হৃত্পিণ্ড এবং নীল রঙের রক্ত থাকে।",
    "অক্সফোর্ড বিশ্ববিদ্যালয় অ্যাজটেক সাম্রাজ্যের চেয়েও পুরোনো।",
    "শব্দ বাতাসের চেয়ে পানিতে প্রায় চার গুণ দ্রুত ভ্রমণ করে।",
    "ক্লিওপেট্রা গিজার পিরামিড তৈরির চেয়ে চাঁদে যাওয়ার সময়ের বেশি কাছাকাছি বাস করতেন।",
    "আপনার মস্তিষ্ক একটি ১০ ওয়াটের বাল্ব জ্বালানোর মতো পর্যাপ্ত বিদ্যুৎ তৈরি করে।"
  ],
  'es': [
    "La miel nunca se echa a perder; los arqueólogos han encontrado miel comestible de más de 3.000 años en tumbas egipcias.",
    "Un día en Venus es más largo que un año en Venus.",
    "Los plátanos son ligeramente radiactivos de forma natural debido al potasio-40.",
    "El ADN humano es aproximadamente un 60% idéntico al ADN de un plátano.",
    "Las vacas tienen mejores amigas y se estresan cuando son separadas.",
    "Los pulpos tienen tres corazones y sangre azul.",
    "La Universidad de Oxford es más antigua que el Imperio Azteca.",
    "El sonido viaja casi cuatro veces más rápido en el agua que en el aire.",
    "Cleopatra vivió más cerca en el tiempo del alunizaje que de la construcción de la Gran Pirámide de Guiza.",
    "Tu cerebro genera suficiente electricidad para encender una bombilla LED de 10 vatios."
  ],
  'fr': [
    "Le miel ne se périme jamais ; des archéologues ont trouvé du miel comestible vieux de 3 000 ans en Égypte.",
    "Une journée sur Vénus est plus longue qu'une année sur Vénus.",
    "Les bananes sont naturellement légèrement radioactives en raison du potassium 40.",
    "L'ADN humain est identique à environ 60 % à celui de la banane.",
    "Les vaches ont des meilleures amies et ressentent du stress lorsqu'elles sont séparées.",
    "Les pieuvres possèdent trois cœurs et un sang bleu.",
    "L'Université d'Oxford est plus ancienne que l'Empire aztèque.",
    "Le son se propage environ quatre fois plus vite dans l'eau que dans l'air.",
    "Cléopâtre a vécu plus près de l'alunissage que de la construction de la pyramide de Gizeh.",
    "Le cerveau humain produit assez d'électricité pour alimenter une ampoule LED de 10 watts."
  ],
  'ru': [
    "Мёд никогда не портится; археологи находили съедобный 3000-летний мёд в египетских гробницах.",
    "Один день на Венере длится дольше, чем один год на Венере.",
    "Бананы от природы слегка радиоактивны из-за содержания изотопа калий-40.",
    "ДНК человека примерно на 60% совпадает с ДНК банана.",
    "У коров есть лучшие друзья, и они испытывают стресс при разлуке с ними.",
    "У осьминогов три сердца и голубая кровь.",
    "Оксфордский университет старше империи ацтеков.",
    "Звук распространяется в воде примерно в четыре раза быстрее, чем в воздухе.",
    "Клеопатра жила ближе по времени к высадке на Луну, чем к постройке пирамид в Гизе.",
    "Человеческий мозг генерирует достаточно энергии, чтобы зажечь светодиодную лампу на 10 ватт."
  ],
  'de': [
    "Honig verdirbt nie; Archäologen fanden essbaren, 3.000 Jahre alten Honig in ägyptischen Gräbern.",
    "Ein Tag auf der Venus ist länger als ein ganzes Venusjahr.",
    "Bananen sind von Natur aus leicht radioaktiv durch Kalium-40.",
    "Die menschliche DNA stimmt zu etwa 60% mit der einer Banane überein.",
    "Kühe haben beste Freundinnen und geraten in Stress, wenn sie getrennt werden.",
    "Kraken haben drei Herzen und blaues Blut.",
    "Die Universität Oxford ist älter als das Aztekenreich.",
    "Schall bewegt sich im Wasser etwa viermal schneller als in der Luft.",
    "Kleopatra lebte zeitlich näher an der Mondlandung als am Bau der Pyramiden von Gizeh.",
    "Das menschliche Gehirn erzeugt genug Strom, um eine 10-Watt-LED-Lampe zu betreiben."
  ],
  'zh': [
    "蜂蜜永远不会变质；考古学家曾在古埃及墓穴中发现3000年前且仍可食用的蜂蜜。",
    "金星上的一天比金星上的一年还要长。",
    "香蕉由于含有钾-40，天然带有极其微弱的放射性。",
    "人类DNA与香蕉DNA的相似度约为60%。",
    "奶牛有自己最好的朋友，一旦分开就会感到焦虑和压力。",
    "章鱼拥有三颗心脏和蓝色的血液。",
    "牛津大学的历史比阿兹特克帝国更为悠久。",
    "声音在水中的传播速度大约是在空气中的四倍。",
    "克利奥帕特拉生活的年代距离人类登月比距离吉萨金字塔的建造更近。",
    "人类大脑产生的电能足以点亮一盏10瓦的LED灯泡。"
  ],
  'ja': [
    "蜂蜜は腐りません。考古学者はエジプトの墓から3000年前の今でも食べられる蜂蜜を発見しました。",
    "金星の1日は、金星の1年よりも長いです。",
    "バナナはカリウム40を含んでいるため、天然でわずかに放射性を持っています。",
    "人間のDNAは約60％がバナナのDNAと一致しています。",
    "牛には親友がおり、離れ離れになるとストレスを感じます。",
    "タコには3つの心臓と青い血があります。",
    "オックスフォード大学はアステカ帝国よりも長い歴史を持っています。",
    "音は空気中よりも水中の方が約4倍速く伝わります。",
    "クレオパトラが生きた時代は、ギザの大ピラミッド建設よりも月面着陸の方が近いです。",
    "人間の脳は10ワットのLED電球を点灯させるのに十分な電力を生成します。"
  ],
  'ko': [
    "꿀은 절대 상하지 않습니다. 고고학자들은 이집트 무덤에서 3,000년 된 먹을 수 있는 꿀을 발견했습니다.",
    "금성의 하루는 금성의 일 년보다 더 깁니다.",
    "바나나는 칼륨-40 때문에 자연적으로 약간의 방사능을 띱니다.",
    "인간의 DNA는 바나나의 DNA와 약 60% 일치합니다.",
    "소에게도 가장 친한 친구가 있으며 떨어져 있으면 스트레스를 받습니다.",
    "문어는 3개의 심장과 파란색 피를 가지고 있습니다.",
    "옥스퍼드 대학교는 아즈텍 제국보다 역사가 더 오래되었습니다.",
    "소리는 공기 중에서보다 물속에서 약 4배 빠르게 이동합니다.",
    "클레오파트라는 기자 피라미드 건설보다 인류의 달 착륙 시점에 더 가까이 살았습니다.",
    "인간의 뇌는 10와트 LED 전구를 켤 수 있는 전력을 생성합니다."
  ],
  'hi': [
    "शहद कभी खराब नहीं होता; पुरातत्वविदों को मिस्र के मकबरों में 3,000 साल पुराना खाद्य शहद मिला है।",
    "शुक्र ग्रह का एक दिन उसके एक वर्ष से भी लंबा होता है।",
    "पोटेशियम-40 के कारण केले स्वाभाविक रूप से थोड़े रेडियोधर्मी होते हैं।",
    "मानव डीएनए लगभग 60% केले के डीएनए के समान है।",
    "गायों के सबसे अच्छे दोस्त होते हैं और अलग होने पर वे तनावग्रस्त हो जाती हैं।",
    "ऑक्टोपस के तीन दिल और नीला खून होता है।",
    "ऑक्सफोर्ड विश्वविद्यालय एज़्टेक साम्राज्य से भी पुराना है।",
    "ध्वनि हवा की तुलना में पानी में लगभग चार गुना तेजी से यात्रा करती है।",
    "क्लियोपेट्रा गीज़ा के पिरामिडों के निर्माण की तुलना में चंद्रमा पर उतरने के समय के अधिक करीब थीं।",
    "आपका मस्तिष्क 10-वाट के एलईडी बल्ब को जलाने के लिए पर्याप्त बिजली उत्पन्न करता है।"
  ],
  'ar': [
    "العسل لا يفسد أبداً؛ وجد علماء الآثار عسلاً صالحاً للأكل عمره 3000 عام في مقابر مصرية.",
    "اليوم الواحد على كوكب الزهرة أطول من سنة كاملة على الزهرة.",
    "الموز مشع بشكل طبيعي قليلاً بسبب احتوائه على البوتاسيوم-40.",
    "الحمض النووي البشري متطابق بنسبة 60% تقريباً مع الحمض النووي للموز.",
    "الأبقار لديها أصدقاء مقربون وتشعر بالتوتر والضغط النفسي عند الانفصال عنهم.",
    "الأخطبوط يمتلك ثلاثة قلوب ودماً أزرق اللون.",
    "جامعة أكسفورد أقدم تاريخياً من إمبراطورية الأزتيك.",
    "ينتقل الصوت في الماء أسرع بحوالي أربع مرات مقارنة بانتقاله في الهواء.",
    "عاشت كليوباترا في حقبة زمنية أقرب للهبوط على القمر منها لبناء أهرامات الجيزة.",
    "يولد دماغك كهرباء كافية لإضاءة مصباح LED صغير بقدرة 10 واط."
  ],
  'pt': [
    "O mel nunca estraga; arqueólogos encontraram mel comestível com mais de 3.000 anos em tumbas egípcias.",
    "Um dia em Vênus é mais longo que um ano inteiro em Vênus.",
    "As bananas são naturalmente ligeiramente radioativas devido ao potássio-40.",
    "O DNA humano é aproximadamente 60% idêntico ao DNA de uma banana.",
    "As vacas têm melhores amigas e ficam estressadas quando são separadas.",
    "Os polvos têm três corações e sangue azul.",
    "A Universidade de Oxford é mais antiga que o Império Asteca.",
    "O som viaja cerca de quatro vezes mais rápido na água do que no ar.",
    "Cleópatra viveu mais perto no tempo do pouso na Lua do que da construção da Grande Pirâmide de Gizé.",
    "Seu cérebro gera eletricidade suficiente para alimentar uma lâmpada LED de 10 watts."
  ]
};

export const FALLBACK_FACTS_BY_CATEGORY: Record<string, Record<Language, string[]>> = {
  'history': {
    'en': [
      "Cleopatra lived closer in time to the Moon landing than to the construction of the Great Pyramid of Giza.",
      "The University of Oxford is older than the Aztec Empire.",
      "The shortest war in history was between Britain and Zanzibar on August 27, 1896, lasting just 38 minutes.",
      "Napoleon Bonaparte was once attacked by a horde of thousands of wild rabbits during a hunting trip.",
      "Albert Einstein was offered the presidency of Israel in 1952, but he politely declined the offer.",
      "Ancient Romans used human urine as mouthwash because the ammonia in it worked as a natural stain remover.",
      "During World War II, the Statue of Liberty was kept dark to prevent enemy submarines from using it as a beacon.",
      "The Great Fire of London in 1666 destroyed over 13,000 homes, but remarkably only 6 deaths were verified.",
      "Pythagoras, the Greek mathematician, famously refused to eat beans because he believed they contained human souls.",
      "In ancient Egypt, servants were smeared with honey to attract flies away from the Pharaoh."
    ],
    'bn': [
      "ক্লিওপেট্রা গিজার পিরামিড তৈরির চেয়ে চাঁদে মানুষের অবরণের বেশি কাছাকাছি সময়ে বেঁচে ছিলেন।",
      "অক্সফোর্ড বিশ্ববিদ্যালয় অ্যাজটেক সাম্রাজ্যের চেয়েও পুরোনো।",
      "ইতিহাসের সর্বকনিষ্ঠ যুদ্ধ ছিল ব্রিটেন ও জাঞ্জিবারের মধ্যে ১৮৯৬ সালে, যা স্থায়ী ছিল মাত্র ৩৮ মিনিট।",
      "নেপোলিয়ন বোনাপার্টকে একবার শিকার অভিযানের সময় শত শত বুনো খরগোশের দল আক্রমণ করেছিল।",
      "১৯৫২ সালে অ্যালবার্ট আইনস্টাইনকে ইসরায়েলের রাষ্ট্রপতি হওয়ার প্রস্তাব দেওয়া হয়েছিল, কিন্তু তিনি তা প্রত্যাখ্যান করেন।",
      "প্রাচীন রোমানরা প্রসাধন ও দাঁত পরিষ্কারের জন্য অ্যামোনিয়া সমৃদ্ধ ইউরিন ব্যবহার করতো।",
      "১৬৬৬ সালের লন্ডনের ভয়াবহ অগ্নিকাণ্ডে ১৩,০০০ ঘরবাড়ি ধ্বংস হয়েছিল, তবে মাত্র ৬ জনের মৃত্যুর নথি পাওয়া যায়।",
      "দ্বিতীয় বিশ্বযুদ্ধের সময় স্ট্যাচু অব লিবার্টি অন্ধকার রাখা হয়েছিল যাতে শত্রুপক্ষের সাবমেরিন এটি ব্যবহার করতে না পারে।",
      "পিথাগোরাস শিম খেতে অস্বীকার করেছিলেন কারণ তিনি বিশ্বাস করতেন শিমের মধ্যে মানুষের আত্মা থাকে।",
      "আজটেক সভ্যতায় কোকো বীজ বা চকলেট অর্থ বা মুদ্রা হিসেবে কেনাকাটায় ব্যবহৃত হতো।"
    ],
    'es': [
      "Cleopatra vivió más cerca en el tiempo del alunizaje que de la construcción de la Gran Pirámide de Guiza.",
      "La Universidad de Oxford es más antigua que el Imperio Azteca.",
      "La guerra más corta de la historia duró solo 38 minutos, entre Gran Bretaña y Zanzíbar en 1896.",
      "Napoleón Bonaparte fue atacado una vez por una horda de miles de conejos salvajes durante una cacería.",
      "A Albert Einstein le ofrecieron la presidencia de Israel en 1952, pero la rechazó amablemente.",
      "Los antiguos romanos usaban orina como enjuague bucal por el amoníaco como quitamanchas natural.",
      "Durante la Segunda Guerra Mundial, la Estatua de la Libertad permaneció a oscuras para evitar guiar submarinos enemigos.",
      "El Gran Incendio de Londres en 1666 destruyó más de 13.000 hogares, pero solo se verificaron 6 muertes.",
      "Pitágoras se negaba a comer habas porque creía que albergaban almas humanas.",
      "En el antiguo Egipto, los sirvientes eran untados con miel para alejar las moscas del faraón."
    ],
    'fr': [
      "Cléopâtre a vécu plus près de l'alunissage que de la construction de la grande pyramide de Gizeh.",
      "L'Université d'Oxford est plus ancienne que l'Empire aztèque.",
      "La guerre la plus courte de l'histoire n'a duré que 38 minutes entre la Grande-Bretagne et Zanzibar en 1896.",
      "Napoléon Bonaparte a été attaqué par une horde de lapins sauvages lors d'une partie de chasse.",
      "Albert Einstein s'est vu offrir la présidence d'Israël en 1952, mais il l'a poliment déclinée.",
      "Les Romains utilisaient l'urine comme bain de bouche en raison de l'ammoniaque qu'elle contenait.",
      "Pendant la Seconde Guerre mondiale, la Statue de la Liberté est restée éteinte pour ne pas guider les sous-marins ennemis.",
      "Le grand incendie de Londres de 1666 a détruit plus de 13 000 habitations, mais seulement 6 décès ont été confirmés.",
      "Pythagore refusait de manger des fèves, croyant qu'elles contenaient des âmes humaines.",
      "En Égypte antique, les serviteurs étaient enduits de miel pour éloigner les mouches du pharaon."
    ],
    'ru': [
      "Клеопатра жила ближе во времени к высадке на Луну, чем к постройке Великой пирамиды в Гизе.",
      "Оксфордский университет старше империи ацтеков.",
      "Самая короткая война в истории между Великобританией и Занзибаром в 1896 году длилась всего 38 минут.",
      "Наполеон Бонапарт однажды подвергся нападению стаи диких кроликов во время охоты.",
      "В 1952 году Альберту Эйнштейну предложили пост президента Израиля, но он вежливо отказался.",
      "Древние римляне использовали мочу для полоскания рта из-за содержащегося в ней аммиака.",
      "Во время Второй мировой войны Статуя Свободы не освещалась, чтобы не служить ориентиром для подлодок.",
      "Великий лондонский пожар 1666 года уничтожил 13 000 домов, но унёс жизни лишь 6 человек.",
      "Пифагор отказывался есть бобы, веря, что в них содержатся человеческие души.",
      "В Древнем Египте слуг намазывали мёдом, чтобы отвлекать мух от фараона."
    ],
    'de': [
      "Kleopatra lebte zeitlich näher an der Mondlandung als am Bau der Großen Pyramide von Gizeh.",
      "Die Universität Oxford ist älter als das Aztekenreich.",
      "Der kürzeste Krieg der Geschichte zwischen Großbritannien und Sansibar 1896 dauerte nur 38 Minuten.",
      "Napoleon Bonaparte wurde bei einer Jagd von einer Horde wilder Kaninchen angegriffen.",
      "Albert Einstein wurde 1952 die Präsidentschaft Israels angeboten, was er jedoch ablehnte.",
      "Die alten Römer nutzten Urin als Mundspülung wegen des enthaltenen Ammoniaks.",
      "Im Zweiten Weltkrieg blieb die Freiheitsstatue dunkel, um feindlichen U-Booten keine Orientierung zu bieten.",
      "Der Große Brand von London 1666 zerstörte über 13.000 Häuser, forderte aber nur 6 bestätigte Todesopfer.",
      "Pythagoras weigerte sich, Bohnen zu essen, da er glaubte, sie enthielten Seelen.",
      "Im alten Ägypten wurden Diener mit Honig bestrichen, um Fliegen vom Pharao fernzuhalten."
    ],
    'zh': [
      "克利奥帕特拉生活的年代距离人类登月比距离吉萨大金字塔的建造时间更近。",
      "牛津大学的历史比阿兹特克帝国还要悠久。",
      "历史上最短的战争发生在1896年英国与桑给巴尔之间，仅持续了38分钟。",
      "拿破仑曾在一次狩猎中遭到成群野兔的围攻。",
      "1952年阿尔伯特·爱因斯坦曾被邀请担任以色列总统，但他礼貌地婉拒了。",
      "古罗马人曾用尿液漱口，利用其中的氨来美白牙齿。",
      "二战期间自由女神像关闭了灯光，防止敌方潜艇将其用作导航信标。",
      "1666年伦敦大火烧毁了13000多座房屋，但官方记录仅有6人遇难。",
      "数学家毕达哥拉斯拒绝吃豆子，因为他相信豆子里藏有人类的灵魂。",
      "在古埃及，仆人们身上会涂抹蜂蜜以吸引苍蝇远离法老。"
    ],
    'ja': [
      "クレオパトラが生きていた時代は、ギザの大ピラミッド建設よりも人類の月面着陸の方が近いです。",
      "オックスフォード大学はアステカ帝国よりも歴史が古いです。",
      "歴史上最も短い戦争は1896年のイギリス・ザンジバル戦争で、わずか38分間で終結しました。",
      "ナポレオン・ボナパルトは狩猟中に数千羽の野生のウサギの大群に襲われたことがあります。",
      "アルベルト・アインシュタインは1952年にイスラエル大統領就任を要請されましたが辞退しました。",
      "古代ローマ人はアンモニアの漂白作用を利用して尿を洗口液として使っていました。",
      "第二次世界大戦中、自由の女神像は敵潜水艦の標的にならないよう消灯されていました。",
      "1666年のロンドン大火では13,000棟以上の家屋が焼失しましたが、確認された死者はわずか6人でした。",
      "ピタゴラスは豆の中に人間の魂が宿っていると信じ、豆を食べることを拒否しました。",
      "古代エジプトではファラオからハエを遠ざけるために召使の体に蜂蜜が塗られていました。"
    ],
    'ko': [
      "클레오파트라는 기자의 대피라미드 건설보다 인류의 달 착륙 시점에 더 가까이 살았습니다.",
      "옥스퍼드 대학교는 아즈텍 제국보다 역사가 더 오래되었습니다.",
      "역사상 가장 짧은 전쟁은 1896년 영국과 잔지바르 간의 전쟁으로 단 38분간 지속되었습니다.",
      "나폴레옹 보나파르트는 사냥 중에 수천 마리의 야생 토끼 떼에게 습격을 당한 적이 있습니다.",
      "알베르트 아인슈타인은 1952년 이스라엘 대통령직을 제안받았으나 정중히 거절했습니다.",
      "고대 로마인들은 암모니아의 세정 효과를 위해 소변을 구강 청결제로 사용했습니다.",
      "제2차 세계대전 동안 자유의 여신상은 적 잠수함의 표적이 되지 않도록 소등되었습니다.",
      "1666년 런던 대화재로 13,000채 이상의 가옥이 소실되었으나 확인된 사망자는 6명뿐이었습니다.",
      "피타고라스는 콩 속에 인간의 영혼이 담겨 있다고 믿어 콩을 먹지 않았습니다.",
      "고대 이집트에서는 파라오에게 파리가 꼬이지 않도록 노예의 몸에 꿀을 발랐습니다."
    ],
    'hi': [
      "क्लियोपेट्रा गीज़ा के पिरामिडों के निर्माण की तुलना में चंद्रमा पर उतरने के समय के अधिक करीब जीवित थीं।",
      "ऑक्सफोर्ड विश्वविद्यालय एज़्टेक साम्राज्य से भी अधिक पुराना है।",
      "इतिहास का सबसे छोटा युद्ध 1896 में ब्रिटेन और ज़ांज़ीबार के बीच हुआ था, जो केवल 38 मिनट तक चला।",
      "नेपोलियन बोनापार्ट पर एक बार शिकार के दौरान हजारों जंगली खरगोशों के झुंड ने हमला कर दिया था।",
      "1952 में अल्बर्ट आइंस्टीन को इज़राइल के राष्ट्रपति पद की पेशकश की गई थी, लेकिन उन्होंने इसे अस्वीकार कर दिया।",
      "प्राचीन रोमन दांत साफ करने के लिए मूत्र का उपयोग करते थे क्योंकि इसमें मौजूद अमोनिया प्राकृतिक क्लीन्ज़र का काम करता था।",
      "द्वितीय विश्व युद्ध के दौरान स्टैच्यू ऑफ लिबर्टी की बत्तियां बंद रखी गई थीं ताकि दुश्मन पनडुब्बियों को रास्ता न दिखे।",
      "1666 में लंदन की भीषण आग में 13,000 से अधिक घर नष्ट हो गए थे, लेकिन केवल 6 मौतों की पुष्टि हुई थी।",
      "पाइथागोरस ने बीन्स खाने से इनकार कर दिया था क्योंकि उनका मानना था कि उनमें मानव आत्माएं होती हैं।",
      "प्राचीन मिस्र में मक्खियों को फिरौन से दूर रखने के लिए सेवकों के शरीर पर शहद लगाया जाता था।"
    ],
    'ar': [
      "عاشت كليوباترا في فترة زمنية أقرب إلى هبوط الإنسان على القمر منها إلى بناء أهرامات الجيزة.",
      "جامعة أكسفورد أقدم تاريخياً من إمبراطورية الأزتيك.",
      "أقصر حرب في التاريخ كانت بين بريطانيا وزنجبار عام 1896 واستمرت 38 دقيقة فقط.",
      "تعرض نابليون بونابرت لهجوم من آلاف الأرانب البرية أثناء رحلة صيد.",
      "عُرضت رئاسة إسرائيل على ألبرت أينشتاين عام 1952 لكنه رفض بأدب.",
      "استخدم الرومان القدماء البول كغسول للفم بسبب الأمونيا التي تعمل كمنظف طبيعي.",
      "خلال الحرب العالمية الثانية أُطفئت أضواء تمثال الحرية لمنع الغواصات المعادية من استخدامه كمنارة.",
      "دمر حريق لندن الكبير عام 1666 أكثر من 13000 منزل لكن سُجلت 6 وفيات فقط رسمياً.",
      "رفض فيثاغورس أكل الفول لاعتقاده بأنه يحتوي على أرواح بشرية.",
      "في مصر القديمة كان يُدهن الخدم بالعسل لإبعاد الذباب عن الفرعون."
    ],
    'pt': [
      "Cleópatra viveu mais perto no tempo do pouso na Lua do que da construção da Grande Pirâmide de Gizé.",
      "A Universidade de Oxford é mais antiga que o Império Asteca.",
      "A guerra mais curta da história durou apenas 38 minutos, entre a Grã-Bretanha e Zanzibar em 1896.",
      "Napoleão Bonaparte foi atacado por milhares de coelhos selvagens durante uma caçada.",
      "Albert Einstein recebeu a oferta para ser presidente de Israel em 1952, mas recusou gentilmente.",
      "Os antigos romanos usavam urina como enxaguante bucal devido à amônia como clareador natural.",
      "Durante a Segunda Guerra Mundial, a Estátua da Liberdade permaneceu apagada para não guiar submarinos inimigos.",
      "O Grande Incêndio de Londres em 1666 destruiu mais de 13.000 casas, mas apenas 6 mortes foram confirmadas.",
      "Pitágoras recusava-se a comer feijão por acreditar que abrigavam almas humanas.",
      "No antigo Egito, servos eram untados com mel para atrair moscas para longe do Faraó."
    ]
  },

  'science': {
    'en': [
      "A single teaspoon of a neutron star would weigh about 6 billion tons on Earth.",
      "Water can boil and freeze at the exact same time, known as the 'triple point'.",
      "Bananas are naturally slightly radioactive because they contain potassium-40.",
      "Human DNA is about 60% identical to the DNA of a banana.",
      "Sound travels nearly four times faster in water than it does in air.",
      "Venus is the only planet in our solar system that spins clockwise.",
      "Lightning strikes the Earth approximately 100 times every single second.",
      "Glaciers and ice sheets hold about 69% of the world's freshwater supply.",
      "Hot water freezes faster than cold water in certain conditions, a phenomenon known as the Mpemba effect.",
      "Your stomach lining replaces itself every few days to prevent digestive acids from dissolving the organ."
    ],
    'bn': [
      "একটি নিউট্রন তারার এক চা চামচ পদার্থের ওজন পৃথিবীতে প্রায় ৬ বিলিয়ন টন হতে পারে।",
      "পানি একই সময়ে ফুটতে এবং জমতে পারে, যাকে বিজ্ঞানে 'ট্রিপল পয়েন্ট' বলা হয়।",
      "কলা প্রাকৃতিকভাবেই সামান্য তেজস্ক্রিয় কারণ এতে পটাশিয়াম-৪০ থাকে।",
      "মানুষের ডিএনএ-এর সাথে কলার ডিএনএ-এর প্রায় ৬০% মিল রয়েছে।",
      "শব্দ বাতাসের চেয়ে পানিতে প্রায় চার গুণ দ্রুত গতিতে ভ্রমণ করে।",
      "আমাদের সৌরজগতের একমাত্র গ্রহ হিসেবে শুক্র ঘড়ির কাঁটার দিকে ঘোরে।",
      "প্রতি সেকেন্ডে পৃথিবীতে প্রায় ১০০ বার বজ্রপাত ঘটে।",
      "পৃথিবীর প্রায় ৬৯% সুপেয় পানি হিমবাহ এবং বরফের চাদরে সংরক্ষিত রয়েছে।",
      "বিশেষ কিছু পরিস্থিতিতে গরম পানি ঠান্ডা পানির চেয়ে দ্রুত বরফে পরিণত হয়, যাকে এমপেম্বা ইফেক্ট বলে।",
      "শরীরের সবচেয়ে শক্তিশালী পেশি হলো জিহ্বা এবং চোয়ালের পেশি।"
    ],
    'es': [
      "Una sola cucharadita de una estrella de neutrones pesaría unos 6.000 millones de toneladas en la Tierra.",
      "El agua puede hervir y congelarse exactamente al mismo tiempo, conocido como el 'punto triple'.",
      "Los plátanos son ligeramente radiactivos de forma natural porque contienen potasio-40.",
      "El ADN humano es aproximadamente un 60% idéntico al ADN de un plátano.",
      "El sonido viaja casi cuatro veces más rápido en el agua que en el aire.",
      "Venus es el único planeta de nuestro sistema solar que gira en el sentido de las agujas del reloj.",
      "Los rayos caen sobre la Tierra unas 100 veces cada segundo.",
      "Los glaciares y capas de hielo contienen cerca del 69% del agua dulce del mundo.",
      "El agua caliente se congela más rápido que la fría bajo ciertas condiciones (efecto Mpemba).",
      "El revestimiento del estómago se renueva cada pocos días para no autodestruirse con el ácido."
    ],
    'fr': [
      "Une seule cuillère à café d'étoile à neutrons pèserait environ 6 milliards de tonnes sur Terre.",
      "L'eau peut bouillir et geler en même temps, un état appelé le 'point triple'.",
      "Les bananes sont naturellement légèrement radioactives en raison du potassium 40.",
      "L'ADN humain est identique à environ 60 % à celui de la banane.",
      "Le son voyage près de quatre fois plus vite dans l'eau que dans l'air.",
      "Vénus est la seule planète de notre système solaire à tourner dans le sens des aiguilles d'une montre.",
      "La foudre frappe la Terre environ 100 fois par seconde.",
      "Les glaciers contiennent environ 69 % de l'eau douce totale de notre planète.",
      "L'eau chaude gèle plus vite que l'eau froide sous certaines conditions (effet Mpemba).",
      "La muqueuse de l'estomac se renouvelle tous les quelques jours pour résister aux sucs digestifs."
    ],
    'ru': [
      "Одна чайная ложка вещества нейтронной звезды весила бы на Земле около 6 миллиардов тонн.",
      "Вода может кипеть и замерзать одновременно в так называемой 'тройной точке'.",
      "Бананы от природы слегка радиоактивны, так как содержат калий-40.",
      "ДНК человека примерно на 60% совпадает с ДНК банана.",
      "Звук в воде распространяется почти в четыре раза быстрее, чем в воздухе.",
      "Венера — единственная планета Солнечной системы, вращающаяся по часовой стрелке.",
      "Молния ударяет в Землю примерно 100 раз каждую секунду.",
      "В ледниках содержится около 69% всех мировых запасов пресной воды.",
      "Горячая вода при определенных условиях замерзает быстрее холодной (эффект Мпембы).",
      "Слизистая оболочка желудка обновляется каждые несколько дней, защищая его от кислоты."
    ],
    'de': [
      "Ein Teelöffel Neutronensternmaterie würde auf der Erde rund 6 Milliarden Tonnen wiegen.",
      "Wasser kann am 'Tripelpunkt' exakt zur gleichen Zeit kochen und gefrieren.",
      "Bananen sind durch Kalium-40 von Natur aus leicht radioaktiv.",
      "Die menschliche DNA ähnelt zu etwa 60% der DNA einer Banane.",
      "Schall breitet sich im Wasser fast viermal schneller aus als in der Luft.",
      "Die Venus dreht sich als einziger Planet im Sonnensystem im Uhrzeigersinn.",
      "Blitze schlagen auf der Erde rund 100 Mal pro Sekunde ein.",
      "Gletscher und Eisschilde speichern etwa 69% der weltweiten Süßwasserreserven.",
      "Heißes Wasser gefriert unter bestimmten Bedingungen schneller als kaltes (Mpemba-Effekt).",
      "Die Magenschleimhaut erneuert sich alle paar Tage, um nicht von Magensäure zersetzt zu werden."
    ],
    'zh': [
      "一茶匙中子星物质在地球上的重量约为60亿吨。",
      "水可以在同一时刻同时沸腾和结冰，这一状态称为'三相点'。",
      "香蕉因富含钾-40而天然带有微弱的放射性。",
      "人类DNA与香蕉DNA大约有60%的相似性。",
      "声音在水中的传播速度几乎是空气中的四倍。",
      "金星是太阳系中唯一顺时针自转的行星。",
      "地球上平均每秒钟会发生约100次雷击。",
      "冰川和冰盖储存了全球约69%的淡水资源。",
      "在特定条件下，热水结冰的速度比冷水更快（姆潘巴效应）。",
      "胃黏膜每隔几天就会完全更新一次，以防止胃酸腐蚀器官本身。"
    ],
    'ja': [
      "中性子星のスプーン1杯分の物質は、地球上では約60億トンの重さになります。",
      "水は「三重点」において、沸騰と凝固を同時に起こすことができます。",
      "バナナにはカリウム40が含まれているため、天然でわずかに放射性があります。",
      "ヒトのDNAの約60%はバナナのDNAと一致しています。",
      "水中での音速は、空気中よりも約4倍速いです。",
      "金星は太陽系の中で唯一、時計回りに自転している惑星です。",
      "地球上には毎秒約100回の落雷が発生しています。",
      "世界の淡水資源の約69%は氷河や氷床に蓄えられています。",
      "特定の条件下では、お湯の方が冷水よりも早く凍ります（ムペンバ効果）。",
      "胃の内壁は胃酸で消化されないよう数日ごとに新しく生まれ変わります。"
    ],
    'ko': [
      "중성자별의 물질 한 티스푼은 지구에서 약 60억 톤의 무게를 지닙니다.",
      "물은 '삼중점'에서 끓는 동시에 얼어붙을 수 있습니다.",
      "바나나는 칼륨-40을 함유하고 있어 자연적으로 약한 방사능을 띱니다.",
      "인간의 DNA는 바나나의 DNA와 약 60% 일치합니다.",
      "소리는 공기 중에서보다 물속에서 약 4배 빠르게 전달됩니다.",
      "금성은 우리 태양계에서 시계 방향으로 자전하는 유일한 행성입니다.",
      "지구에는 매초 약 100번의 벼락이 내리칩니다.",
      "빙하와 만년설은 지구상 담수 공급량의 약 69%를 보유하고 있습니다.",
      "특정 조건에서는 뜨거운 물이 차가운 물보다 더 빨리 업니다 (음펨바 효과).",
      "위벽은 위산에 녹지 않도록 며칠마다 스스로 교체됩니다."
    ],
    'hi': [
      "न्यूट्रॉन तारे का एक छोटा चम्मच पदार्थ पृथ्वी पर लगभग 6 अरब टन वजन का होगा।",
      "पानी एक ही समय में उबल और जम सकता है, जिसे 'ट्रिपल पॉइंट' कहा जाता है।",
      "पोटेशियम-40 के कारण केले स्वाभाविक रूप से थोड़े रेडियोधर्मी होते हैं।",
      "मानव डीएनए लगभग 60% केले के डीएनए के समान है।",
      "ध्वनि हवा की तुलना में पानी में लगभग चार गुना तेजी से चलती है।",
      "शुक्र हमारे सौर मंडल का एकमात्र ऐसा ग्रह है जो दक्षिणावर्त (घड़ी की दिशा में) घूमता है।",
      "बिजली हर एक सेकंड में पृथ्वी पर लगभग 100 बार गिरती है।",
      "ग्लेशियर और बर्फ की चादरें दुनिया की लगभग 69% ताजे पानी की आपूर्ति रखती हैं।",
      "कुछ परिस्थितियों में गर्म पानी ठंडे पानी की तुलना में तेजी से जमता है (म्पेम्बा प्रभाव)।",
      "पाचन एसिड से पेट को बचाने के लिए पेट की आंतरिक परत हर कुछ दिनों में खुद को बदलती है।"
    ],
    'ar': [
      "ملعقة صغيرة واحدة من مادة نجم نيوتروني تزن حوالي 6 مليارات طن على الأرض.",
      "يمكن للماء أن يغلي ويتجمد في نفس اللحظة تماماً فيما يعرف بـ 'النقطة الثلاثية'.",
      "الموز مشع إشعاعاً خفيفاً وطبيعياً بسبب احتوائه على نظير البوتاسيوم-40.",
      "الحمض النووي للبشر يطابق الحمض النووي للموز بنسبة تقارب 60%.",
      "ينتقل الصوت في الماء أسرع بقرابة أربع مرات من سرعته في الهواء.",
      "الزهرة هو الكوكب الوحيد في مجموعتنا الشمسية الذي يدور باتجاه عقارب الساعة.",
      "يضرب البرق كوكب الأرض حوالي 100 مرة في كل ثانية.",
      "تحتوي الأنهار الجليدية والصفائح الجليدية على حوالي 69% من المياه العذبة في العالم.",
      "يتجمد الماء الساخن أسرع من البارد في ظروف معينة (تأثير مبيمبا).",
      "تتجدد بطانة المعدة بالكامل كل بضعة أيام لحماية نفسها من الأحماض الهاضمة."
    ],
    'pt': [
      "Uma única colher de chá de uma estrela de nêutrons pesaria cerca de 6 bilhões de toneladas na Terra.",
      "A água pode ferver e congelar ao mesmo tempo, fenômeno conhecido como 'ponto triplo'.",
      "As bananas são ligeiramente radioativas de forma natural por conterem potássio-40.",
      "O DNA humano é cerca de 60% idêntico ao DNA de uma banana.",
      "O som viaja quase quatro vezes mais rápido na água do que no ar.",
      "Vênus é o único planeta em nosso sistema solar que gira no sentido horário.",
      "Raios atingem a Terra aproximadamente 100 vezes a cada segundo.",
      "Geleiras e calotas polares concentram cerca de 69% da água doce do planeta.",
      "A água quente congela mais rápido que a água fria sob certas condições (efeito Mpemba).",
      "O revestimento do estômago se renova a cada poucos dias para evitar a autodigestão por ácidos."
    ]
  },

  'space': {
    'en': [
      "One day on Venus is longer than one whole year on Venus.",
      "Neutron stars can spin up to 600 times per second after their birth.",
      "There are more trees on Earth than stars in the Milky Way galaxy.",
      "Space is completely silent because sound waves need a medium to travel through.",
      "Sunlight takes 8 minutes and 20 seconds to travel from the Sun to the Earth.",
      "The footprints left by Apollo astronauts on the Moon will stay there for millions of years.",
      "Jupiter's Great Red Spot is a giant storm that has been raging for over 300 years and is larger than Earth.",
      "A full NASA spacesuit costs approximately $12 million.",
      "Saturn's rings are mostly made of chunks of ice and rock, ranging from tiny dust grains to mountain-sized blocks.",
      "Halley's Comet orbits the Sun once every 75 to 76 years and will next appear in mid-2061."
    ],
    'bn': [
      "শুক্র গ্রহের এক দিন তার এক বছরের চেয়েও দীর্ঘ।",
      "নিউট্রন তারা জন্মানোর পর প্রতি সেকেন্ডে ৬০০ বার পর্যন্ত ঘুরতে পারে।",
      "ছায়াপথ বা মিল্কিওয়ে গ্যালাক্সির তারার চেয়ে পৃথিবীতে গাছের সংখ্যা বেশি।",
      "মহাকাশ সম্পূর্ণ নীরব কারণ শব্দ তরঙ্গের চলাচলের জন্য কোনো মাধ্যম নেই।",
      "সূর্য থেকে আলো পৃথিবীতে পৌঁছাতে ৮ মিনিট ২০ সেকেন্ড সময় নেয়।",
      "চাঁদে অ্যাপোলো নভোচারীদের পদচিহ্ন লাখ লাখ বছর ধরে একই রকম থাকবে কারণ সেখানে বাতাস বা পানি নেই।",
      "বৃহস্পতি গ্রহের গ্রেট রেড স্পট একটি বিশাল ঝড় যা ৩০০ বছরেরও বেশি সময় ধরে জ্বলছে।",
      "নাসার একটি সম্পূর্ণ স্পেসস্যুটের মূল্য প্রায় ১২ মিলিয়ন ডলার।",
      "শনি গ্রহের বলয় মূলত বরফ এবং পাথরের টুকরো দিয়ে তৈরি।",
      "হ্যালির ধূমকেতু ৭৫ থেকে ৭৬ বছরে একবার সূর্যের চারপাশ ঘুরে আসে, যা পরবর্তী ২০৬১ সালে দেখা যাবে।"
    ],
    'es': [
      "Un día en Venus es más largo que un año entero en Venus.",
      "Las estrellas de neutrones pueden girar hasta 600 veces por segundo tras su formación.",
      "Hay más árboles en la Tierra que estrellas en la galaxia de la Vía Láctea.",
      "El espacio es completamente silencioso porque el sonido necesita materia para viajar.",
      "La luz del Sol tarda 8 minutos y 20 segundos en llegar a la Tierra.",
      "Las huellas de los astronautas del Apolo en la Luna permanecerán allí millones de años.",
      "La Gran Mancha Roja de Júpiter es una tormenta activa desde hace más de 300 años y más grande que la Tierra.",
      "Un traje espacial completo de la NASA cuesta aproximadamente 12 millones de dólares.",
      "Los anillos de Saturno están compuestos principalmente de hielo y rocas.",
      "El cometa Halley orbita alrededor del Sol cada 75-76 años y volverá a verse en 2061."
    ],
    'fr': [
      "Une journée sur Vénus est plus longue qu'une année complète sur Vénus.",
      "Les étoiles à neutrons peuvent tourner jusqu'à 600 fois par seconde sur elles-mêmes.",
      "Il y a plus d'arbres sur Terre que d'étoiles dans la Voie lactée.",
      "L'espace est totalement silencieux car le son a besoin de matière pour se propager.",
      "La lumière du Soleil met 8 minutes et 20 secondes pour atteindre la Terre.",
      "Les empreintes des astronautes sur la Lune y resteront pendant des millions d'années.",
      "La Grande Tache rouge de Jupiter est une tempête colossale plus grande que la Terre depuis plus de 300 ans.",
      "Une combinaison spatiale complète de la NASA coûte environ 12 millions de dollars.",
      "Les anneaux de Saturne sont principalement faits de blocs de glace et de poussières rocheuses.",
      "La comète de Halley tourne autour du Soleil tous les 75 à 76 ans et réapparaîtra en 2061."
    ],
    'ru': [
      "Один день на Венере длится дольше, чем целый год на этой планете.",
      "Нейтронные звёзды могут вращаться со скоростью до 600 оборотов в секунду.",
      "На Земле больше деревьев, чем звёзд в нашей галактике Млечный Путь.",
      "Космос абсолютно безмолвен, так как для звуковых волн требуется среда.",
      "Солнечному свету требуется 8 минут и 20 секунд, чтобы долететь до Земли.",
      "Следы астронавтов миссии 'Аполлон' на Луне сохранятся миллионы лет из-за отсутствия атмосферы.",
      "Большое красное пятно Юпитера — это шторм размером больше Земли, бушующий более 300 лет.",
      "Полный скафандр NASA стоит около 12 миллионов долларов.",
      "Кольца Сатурна состоят в основном из ледяных глыб и космической пыли.",
      "Комета Галлея совершает оборот вокруг Солнца за 75-76 лет и появится снова в 2061 году."
    ],
    'de': [
      "Ein Tag auf der Venus dauert länger als ein ganzes Venusjahr.",
      "Neutronensterne können sich bis zu 600 Mal pro Sekunde um die eigene Achse drehen.",
      "Auf der Erde gibt es mehr Bäume als Sterne in der Milchstraße.",
      "Der Weltraum ist völlig still, weil Schallwellen ein Medium zum Reisen brauchen.",
      "Das Sonnenlicht benötigt 8 Minuten und 20 Sekunden bis zur Erde.",
      "Die Fußabdrücke der Apollo-Astronauten auf dem Mond bleiben Millionen Jahre erhalten.",
      "Jupiters Großer Roter Fleck ist ein gigantischer Sturm, der seit über 300 Jahren tobt.",
      "Ein kompletter NASA-Raumanzug kostet rund 12 Millionen Dollar.",
      "Saturns Ringe bestehen größtenteils aus Brocken aus Eis und Gestein.",
      "Der Halleysche Komet umkreist die Sonne alle 75 bis 76 Jahre und kehrt 2061 zurück."
    ],
    'zh': [
      "金星上的一天比金星上的一年还要长。",
      "中子星诞生后每秒钟自转可达600次。",
      "地球上的树木数量比银河系中的恒星还要多。",
      "太空是完全寂静的，因为声波的传播需要介质。",
      "太阳发出的光芒需要8分20秒才能到达地球。",
      "阿波罗宇航员在月球上留下的脚印可以保存数百万年。",
      "木星的大红斑是一个比地球还大的超级风暴，已肆虐了300多年。",
      "一套完整的NASA宇航服造价约为1200万美元。",
      "土星环主要由冰块和岩石碎片构成。",
      "哈雷彗星每75至76年绕太阳一周，下次现身将于2061年中期。"
    ],
    'ja': [
      "金星の1日は、金星の公転周期（1年）よりも長いです。",
      "中性子星は誕生直後に毎秒600回も自転することがあります。",
      "地球上の木の数は、天の川銀河にある恒星の数よりも多いです。",
      "宇宙は音を伝える物質が存在しないため完全に無音です。",
      "太陽の光が地球に到達するまでには8分20秒かかります。",
      "アポロの宇宙飛行士が月に残した足跡は風化せず数百万年残ります。",
      "木星の大赤斑は地球よりも大きな嵐で、300年以上吹き荒れています。",
      "NASAの宇宙服一式の費用は約1200万ドルです。",
      "土星の環は主に氷と岩石の塊で構成されています。",
      "ハレー彗星は75〜76年ごとに太陽を周回し、次回は2061年に見られます。"
    ],
    'ko': [
      "금성의 하루는 금성의 일 년보다 더 깁니다.",
      "중성자별은 탄생 후 초당 최대 600회까지 자전할 수 있습니다.",
      "지구에 있는 나무의 수가 우리 은하의 별보다 더 많습니다.",
      "우주는 음파가 이동할 매질이 없어 완전히 침묵에 싸여 있습니다.",
      "햇빛이 태양에서 지구에 도달하는 데는 8분 20초가 걸립니다.",
      "아폴로 우주비행사들이 달에 남긴 발자국은 수백만 년 동안 유지됩니다.",
      "목성의 대적점은 지구보다 큰 거대한 폭풍으로 300년 넘게 지속되고 있습니다.",
      "NASA의 완전한 우주복 한 벌 가격은 약 1,200만 달러에 달합니다.",
      "토성의 고리는 대부분 얼음과 바위 덩어리로 이루어져 있습니다.",
      "핼리 혜성은 75~76년마다 태양을 공전하며 2061년에 다시 나타납니다."
    ],
    'hi': [
      "शुक्र ग्रह का एक दिन उसके पूरे एक वर्ष से भी अधिक लंबा होता है।",
      "न्यूट्रॉन तारे अपने जन्म के बाद प्रति सेकंड 600 बार तक घूम सकते हैं।",
      "हमारी आकाशगंगा (मिल्की वे) के तारों की तुलना में पृथ्वी पर अधिक पेड़ हैं।",
      "अंतरिक्ष पूरी तरह से शांत है क्योंकि ध्वनि तरंगों को यात्रा के लिए माध्यम की आवश्यकता होती है।",
      "सूर्य के प्रकाश को सूर्य से पृथ्वी तक पहुंचने में 8 मिनट 20 सेकंड का समय लगता है।",
      "चंद्रमा पर अपोलो अंतरिक्ष यात्रियों के पैरों के निशान लाखों वर्षों तक बने रहेंगे।",
      "बृहस्पति का ग्रेट रेड स्पॉट एक विशाल तूफान है जो 300 से अधिक वर्षों से चल रहा है।",
      "नासा के एक पूरे स्पेससूट की कीमत लगभग 12 मिलियन डॉलर होती है।",
      "शनि के छल्ले ज्यादातर बर्फ और चट्टान के टुकड़ों से बने होते हैं।",
      "हेली धूमकेतु हर 75 से 76 साल में सूर्य की परिक्रमा करता है और 2061 में दिखाई देगा।"
    ],
    'ar': [
      "اليوم الواحد على كوكب الزهرة أطول من عامه الكامل.",
      "يمكن للنجوم النيوترونية أن تدور حول نفسها حتى 600 مرة في الثانية بعد ولادتها.",
      "عدد الأشجار على الأرض يفوق عدد النجوم في مجرة درب التبانة.",
      "الفضاء الخارجي صامت تماماً لأن الموجات الصوتية تحتاج إلى وسط مادي للانتقال.",
      "يستغرق ضوء الشمس 8 دقائق و20 ثانية ليصل من الشمس إلى الأرض.",
      "ستبقى آثار أقدام رواد فضاء أبولو على سطح القمر لملايين السنين لعدم وجود غلاف جوي.",
      "البقعة الحمراء العظيمة على كوكب المشتري هي عاصفة عملاقة أكبر من الأرض ومستمرة منذ 300 عام.",
      "تكلفة بدلة الفضاء الكاملة لدى وكالة ناسا تقارب 12 مليون دولار.",
      "تتكون حلقات زحل بشكل رئيسي من كتل الجليد والصخور الفضائية.",
      "يدور مذنب هالي حول الشمس مرة كل 75 إلى 76 عاماً وسيظهر تالياً عام 2061."
    ],
    'pt': [
      "Um dia em Vênus é mais longo que um ano inteiro em Vênus.",
      "Estrelas de nêutrons podem girar até 600 vezes por segundo após o nascimento.",
      "Existem mais árvores na Terra do que estrelas na Via Láctea.",
      "O espaço é completamente silencioso porque o som precisa de um meio físico para viajar.",
      "A luz do Sol leva 8 minutos e 20 segundos para alcançar a Terra.",
      "As pegadas dos astronautas da Apollo na Lua permanecerão intactas por milhões de anos.",
      "A Grande Mancha Vermelha de Júpiter é uma tempestade maior que a Terra ativa há mais de 300 anos.",
      "Um traje espacial completo da NASA custa aproximadamente 12 milhões de dólares.",
      "Os anéis de Saturno são formados principalmente por pedaços de gelo e rocha.",
      "O cometa Halley orbita o Sol a cada 75 a 76 anos e reaparecerá em 2061."
    ]
  },

  'human mind & body': {
    'en': [
      "Your brain generates enough electricity to power a small 10-watt light bulb.",
      "The human cornea is one of the only parts of the body that gets oxygen directly from the air rather than blood.",
      "Your stomach lining completely replaces itself every few days to digest food without digesting itself.",
      "Human bones are structurally stronger than steel of the same density.",
      "An average adult human body is made up of roughly 37 trillion cells.",
      "The human eye can distinguish between more than 10 million different colors.",
      "Your heart beats about 100,000 times a day, pumping around 2,000 gallons of blood.",
      "Fingernails grow nearly four times faster than toenails.",
      "Your brain processes images seen by your eyes in as little as 13 milliseconds.",
      "Laughter lowers stress hormone levels and releases feel-good endorphins."
    ],
    'bn': [
      "আপনার মস্তিষ্ক একটি ১০ ওয়াটের বাল্ব জ্বালানোর জন্য পর্যাপ্ত বিদ্যুৎ তৈরি করে।",
      "চোখের কর্নিয়া শরীরের এমন একটি অংশ যা রক্ত থেকে নয়, সরাসরি বাতাস থেকে অক্সিজেন গ্রহণ করে।",
      "পাকস্থলীর ভেতরের স্তর প্রতি কয়েক দিনে নতুন তৈরি হয় যাতে নিজের তৈরি এসিডের কারণে তা ধ্বংস না হয়।",
      "মানুষের হাড় একই ঘনত্বের ইস্পাতের চেয়েও বেশি শক্তিশালী।",
      "একজন প্রাপ্তবয়স্ক মানুষের শরীরে প্রায় ৩৭ ট্রিলিয়ন কোষ থাকে।",
      "মানুষের চোখ ১০ মিলিয়নেরও বেশি আলাদা রং আলাদা করতে সক্ষম।",
      "মানুষের হৃত্পিণ্ড দিনে প্রায় ১০০,০০০ বার স্পন্দিত হয়।",
      "হাতের নখ পায়ের নখের চেয়ে প্রায় চার গুণ দ্রুত বাড়ে।",
      "মস্তিষ্ক মাত্র ১৩ মিলি সেকেন্ডে চোখের দেখা ছবি প্রক্রিয়া করতে পারে।",
      "হাসি স্ট্রেস হরমোন কমায় এবং অ্যান্ডোরফিন মুক্ত করে মন ভালো রাখে।"
    ],
    'es': [
      "Tu cerebro genera suficiente electricidad para alimentar una pequeña bombilla de 10 vatios.",
      "La córnea humana es de las pocas partes del cuerpo que recibe oxígeno del aire y no de la sangre.",
      "El revestimiento estomacal se renueva periódicamente para evitar la autodigestión.",
      "Los huesos humanos son estructuralmente más fuertes que el acero de densidad equivalente.",
      "El cuerpo de un adulto promedio consta de aproximadamente 37 billones de células.",
      "El ojo humano puede distinguir más de 10 millones de colores distintos.",
      "El corazón late unas 100.000 veces al día, bombeando más de 7.500 litros de sangre.",
      "Las uñas de las manos crecen casi cuatro veces más rápido que las de los pies.",
      "El cerebro procesa imágenes captadas por los ojos en tan solo 13 milisegundos.",
      "La risa reduce los niveles de estrés y libera endorfinas que mejoran el estado de ánimo."
    ],
    'fr': [
      "Le cerveau humain produit assez d'électricité pour alimenter une ampoule de 10 watts.",
      "La cornée humaine est l'un des rares tissus à puiser son oxygène directement dans l'air.",
      "La muqueuse de l'estomac se régénère entièrement tous les quelques jours.",
      "Les os humains sont proportionnellement plus résistants que l'acier de même densité.",
      "Le corps d'un adulte moyen est constitué d'environ 37 000 milliards de cellules.",
      "L'œil humain peut distinguer plus de 10 millions de nuances de couleurs.",
      "Le cœur bat environ 100 000 fois par jour et pompe des milliers de litres de sang.",
      "Les ongles des mains poussent presque quatre fois plus vite que ceux des pieds.",
      "Le cerveau analyse une image vue par les yeux en seulement 13 millisecondes.",
      "Le rire diminue les hormones de stress et favorise la libération d'endorphines."
    ],
    'ru': [
      "Мозг вырабатывает достаточно энергии, чтобы зажечь небольшую лампочку мощностью 10 ватт.",
      "Роговица глаза получает кислород напрямую из воздуха, а не из кровеносных сосудов.",
      "Слизистая оболочка желудка регулярно обновляется, защищая ткани от пищеварительных ферментов.",
      "Человеческие кости при одинаковой плотности прочнее стали.",
      "Тело взрослого человека состоит примерно из 37 триллионов клеток.",
      "Человеческий глаз способен различать свыше 10 миллионов цветовых оттенков.",
      "Сердце сокращается около 100 000 раз в сутки, перекачивая тысячи литров крови.",
      "Ногти на руках растут почти в четыре раза быстрее, чем на ногах.",
      "Мозг распознает зрительные образы всего за 13 миллисекунд.",
      "Смех снижает уровень гормонов стресса и стимулирует выработку эндорфинов."
    ],
    'de': [
      "Das Gehirn produziert genug elektrische Energie für eine kleine 10-Watt-Glühbirne.",
      "Die Hornhaut des Auges bezieht ihren Sauerstoff direkt aus der Luft und nicht über das Blut.",
      "Die Magenschleimhaut erneuert sich stetig, um der aggressiven Magensäure standzuhalten.",
      "Knochen weisen im Verhältnis zu ihrem Gewicht eine höhere Festigkeit als Stahl auf.",
      "Der menschliche Körper besteht aus rund 37 Billionen einzelnen Zellen.",
      "Das menschliche Auge kann über 10 Millionen Farbtöne differenzieren.",
      "Das Herz schlägt etwa 100.000 Mal am Tag und pumpt tausende Liter Blut durch den Körper.",
      "Fingernägel wachsen fast viermal schneller als Zehennägel.",
      "Das Gehirn verarbeitet gesehene Bilder in nur 13 Millisekunden.",
      "Lachen senkt Stresshormone und schüttet schmerzlindernde Endorphine aus."
    ],
    'zh': [
      "人类大脑产生的电能足以点亮一盏10瓦的小灯泡。",
      "角膜是人体极少数直接从空气中吸收氧气而非血液的部位之一。",
      "胃黏膜每隔数天便全面更新一次，以保护自身不被胃酸腐蚀。",
      "在相同密度下，人类骨骼的抗拉强度甚至超过钢材。",
      "成年人体内大约拥有37万亿个细胞。",
      "人眼能够分辨超过1000万种不同的颜色。",
      "人类心脏每天跳动约10万次，泵送数千升血液。",
      "手指甲的生长速度几乎是脚趾甲的四倍。",
      "大脑处理双眼所见图像的最短时间仅需13毫秒。",
      "大笑能显著降低体内压力激素水平，并释放带来愉悦感的内啡肽。"
    ],
    'ja': [
      "人間の脳は10ワットの小型電球を点灯できるほどの電力を生み出します。",
      "角膜は血管ではなく空気中から直接酸素を取り込む数少ない組織です。",
      "胃の粘膜は強力な消化液から身を守るため数日ごとに新しく入れ替わります。",
      "人間の骨は同じ密度の鋼鉄よりも高い強度を持っています。",
      "成人の体内にはおよそ37兆個もの細胞が存在します。",
      "人間の目は1000万色以上の色彩を識別することができます。",
      "人間の心臓は1日に約10万回鼓動し、全身に血液を送り出しています。",
      "手の爪は足の爪の約4倍の速さで伸びます。",
      "脳は目が捉えた映像をわずか13ミリ秒で認識・処理します。",
      "笑うことはストレスホルモンを減少させ、幸福感をもたらすエンドルフィンを分泌します。"
    ],
    'ko': [
      "인간의 뇌는 10와트 전구를 밝힐 수 있는 충분한 전력을 생산합니다.",
      "각막은 혈액 대신 공기 중에서 직접 산소를 공급받는 대표적인 부위입니다.",
      "위 점막은 위산의 자가 소화를 방지하기 위해 며칠마다 완전히 재생됩니다.",
      "인간의 뼈는 동일한 밀도의 강철보다 구조적으로 더 튼튼합니다.",
      "성인의 몸은 대략 37조 개의 세포로 구성되어 있습니다.",
      "사람의 눈은 1,000만 가지 이상의 서로 다른 색상을 구분할 수 있습니다.",
      "심장은 하루에 약 10만 번 박동하며 막대한 양의 혈액을 순환시킵니다.",
      "손톱은 발톱보다 거의 4배 빠르게 자랍니다.",
      "뇌는 눈으로 본 시각 정보를 단 13밀리초 만에 처리합니다.",
      "웃음은 스트레스 호르몬 수치를 낮추고 기분을 좋게 하는 엔도르핀을 촉진합니다."
    ],
    'hi': [
      "मस्तिष्क 10-वाट के बल्ब को जलाने के लिए पर्याप्त विद्युत ऊर्जा उत्पन्न करता है।",
      "आंख की कॉर्निया शरीर के उन चुनिंदा अंगों में से है जो रक्त के बजाय सीधे हवा से ऑक्सीजन लेती है।",
      "पेट की आंतरिक परत पाचन एसिड से सुरक्षा के लिए नियमित रूप से खुद को नवीनीकृत करती है।",
      "समान घनत्व पर मानव हड्डियां संरचनात्मक रूप से स्टील से भी अधिक मजबूत होती हैं।",
      "एक वयस्क शरीर लगभग 37 ट्रिलियन कोशिकाओं से मिलकर बना होता है।",
      "मानव आंख 1 करोड़ से अधिक रंगों के बीच अंतर पहचान सकती है।",
      "हृदय प्रतिदिन लगभग 1 लाख बार धड़कता है और हजारों लीटर रक्त पंप करता है।",
      "हाथों के नाखून पैरों के नाखूनों की तुलना में लगभग चार गुना तेजी से बढ़ते हैं।",
      "मस्तिष्क आंखों द्वारा देखी गई छवियों को मात्र 13 मिलीसेकंड में संसाधित करता है।",
      "हंसने से तनाव के हार्मोन कम होते हैं और सकारात्मक एंडोर्फिन का स्राव होता है।"
    ],
    'ar': [
      "يولد الدماغ طاقة كهربائية تكفي لتشغيل مصباح كهربائي صغير بقدرة 10 واط.",
      "قرنية العين من الأنسجة القليلة التي تستمد الأكسجين مباشرة من الهواء المحيط وليس الدم.",
      "تجدد المعدة بطانتها الداخلية دورياً لتجنب التأثر بالعصارات الهضمية الحارقة.",
      "عظام الإنسان أقوى بنيوياً من الفولاذ ذي الكثافة المماثلة.",
      "يتكون جسم الإنسان البالغ من نحو 37 تريليون خلية تقريباً.",
      "تستطيع العين البشرية التمييز بين أكثر من 10 ملايين لون مختلف.",
      "ينبض القلب قرابة 100 ألف مرة يومياً ويضخ آلاف اللترات من الدماء.",
      "تنمو أظافر اليدين أسرع بنحو أربعة أضعاف مقارنة بأظافر القدمين.",
      "يستوعب الدماغ الصور المرئية في غضون 13 جزءاً من الألف من الثانية فقط.",
      "يقلل الضحك من إفراز هرمونات التوتر ويحفز إطلاق الإندورفين المعزز للمزاج."
    ],
    'pt': [
      "O cérebro gera eletricidade suficiente para acender uma pequena lâmpada de 10 watts.",
      "A córnea humana recebe oxigênio diretamente do ar ambiente, e não pela corrente sanguínea.",
      "O revestimento estomacal renova-se com frequência para resistir aos ácidos gástricos.",
      "Os ossos humanos são proporcionalmente mais resistentes do que o aço da mesma densidade.",
      "O organismo de um adulto é composto por cerca de 37 trilhões de células.",
      "O olho humano tem capacidade de distinguir mais de 10 milhões de tonalidades.",
      "O coração bate cerca de 100.000 vezes por dia, bombeando milhares de litros de sangue.",
      "As unhas das mãos crescem quase quatro vezes mais rápido do que as dos pés.",
      "O cérebro é capaz de processar imagens em apenas 13 milissegundos.",
      "O riso diminui os hormônios do estresse e eleva os níveis de endorfina no corpo."
    ]
  },

  'nature & animals': {
    'en': [
      "Cows have best friends and get stressed when they are separated from each other.",
      "Octopuses have three hearts and blue blood.",
      "A group of flamingos is called a 'flamboyance'.",
      "Sea otters hold hands while sleeping so they don't drift away from each other in currents.",
      "Honeybees can recognize human faces.",
      "Sloths can hold their breath underwater longer than dolphins can, up to 40 minutes.",
      "Polar bear skin is actually black, and their clear fur only appears white due to reflection.",
      "A hummingbird's heart can beat over 1,200 times per minute during flight.",
      "Dogs have a sense of time and miss their owners when they are away.",
      "Butterflies taste their food with their feet."
    ],
    'bn': [
      "গরুদেরও সেরা বন্ধু থাকে এবং একে অপরের থেকে আলাদা হলে তারা মানসিক চাপে পড়ে।",
      "অক্টোপাসের ৩টি হৃত্পিণ্ড এবং নীল রঙের রক্ত থাকে।",
      "সামুদ্রিক উটপাখি বা অটার ঘুমানোর সময় একে অপরের হাত ধরে রাখে যাতে স্রোতে ভেসে না যায়।",
      "মৌমাছি মানুষের মুখমণ্ডল চিনতে পারে।",
      "স্লোথ পানির নিচে ডলফিনের চেয়েও বেশি সময় (৪০ মিনিট পর্যন্ত) শ্বাস ধরে রাখতে পারে।",
      "মেরু ভাল্লুকের চামড়া আসলে কালো এবং তাদের স্বচ্ছ পশম আলোর প্রতিফলনের কারণে সাদা দেখায়।",
      "হামিংবার্ডের হৃত্পিণ্ড ওড়ার সময় মিনিটে ১২০০ বারেরও বেশি স্পন্দিত হতে পারে।",
      "প্রজাপতি তাদের পায়ের সাহায্যে খাবারের স্বাদ গ্রহণ করে।",
      "কুকুরের সময়ের অনুভূতি আছে এবং তারা তাদের মালিকের অনুপস্থিতি অনুভব করতে পারে।",
      "হাতি একমাত্র স্তন্যপায়ী প্রাণী যারা লাফাতে পারে না।"
    ],
    'es': [
      "Las vacas tienen mejores amigas y se estresan cuando son separadas.",
      "Los pulpos tienen tres corazones y su sangre es de color azul.",
      "Un grupo de flamencos se conoce en inglés como una 'flamboyance'.",
      "Las nutrias marinas se toman de las patas mientras duermen para no separarse en el agua.",
      "Las abejas melíferas son capaces de reconocer rostros humanos.",
      "Los perezosos pueden contener la respiración bajo el agua hasta 40 minutos, más que los delfines.",
      "La piel de los osos polares es negra; su pelaje parece blanco por el reflejo de la luz.",
      "El corazón de un colibrí puede latir a más de 1.200 pulsaciones por minuto al volar.",
      "Los perros tienen sentido del tiempo y perciben la ausencia de sus dueños.",
      "Las mariposas saborean su alimento a través de las patas."
    ],
    'fr': [
      "Les vaches nouent des liens d'amitié étroits et stressent lorsqu'elles sont séparées.",
      "Les pieuvres possèdent trois cœurs et un sang bleu riche en cuivre.",
      "Un rassemblement de flamants roses est poétiquement appelé 'flamboyance'.",
      "Les loutres de mer se tiennent la patte en dormant pour ne pas dériver au fil du courant.",
      "Les abeilles ont la faculté de reconnaître les visages humains.",
      "Les paresseux peuvent retenir leur respiration sous l'eau jusqu'à 40 minutes.",
      "La peau de l'ours polaire est noire, et ses poils translucides ne font que refléter la lumière.",
      "Le cœur d'un colibri peut dépasser 1 200 battements par minute en plein vol.",
      "Les chiens ont la notion du temps et ressentent le manque lors du départ de leurs maîtres.",
      "Les papillons goûtent leur nourriture à l'aide de récepteurs situés sur leurs pattes."
    ],
    'ru': [
      "У коров есть близкие друзья, и они испытывают стресс при вынужденной разлуке.",
      "У осьминогов целых три сердца, а кровь окрашена в голубой цвет.",
      "Морские выдры держатся за лапки во время сна, чтобы их не разнесло течением.",
      "Медоносные пчёлы способны запоминать и различать человеческие лица.",
      "Ленивцы могут задерживать дыхание под водой до 40 минут — дольше дельфинов.",
      "Кожа белого медведя на самом деле черная, а шерсть прозрачная и кажется белой от света.",
      "Сердце колибри в полёте способно биться со скоростью свыше 1200 ударов в минуту.",
      "Собаки чувствуют ход времени и скучают по хозяевам в их отсутствие.",
      "Бабочки определяют вкус пищи с помощью рецепторов на лапках.",
      "Слоны — единственные млекопитающие на планете, не умеющие прыгать."
    ],
    'de': [
      "Kühe pflegen beste Freundschaften und geraten bei Trennung in messbaren Stress.",
      "Kraken besitzen drei Herzen und kupferhaltiges blaues Blut.",
      "Seeotter halten beim Schlafen im Wasser Händchen, um nicht abzutreiben.",
      "Honigbienen können individuelle menschliche Gesichter wiedererkennen.",
      "Faultiere können unter Wasser bis zu 40 Minuten den Atem anhalten – länger als Delfine.",
      "Eisbären haben eigentlich schwarze Haut; ihr Fell wirkt durch Lichtbrechung weiß.",
      "Das Herz eines Kolibris schlägt im Flug über 1.200 Mal pro Minute.",
      "Hunde besitzen ein Zeitgefühl und vermissen ihre Halter bei Abwesenheit spürbar.",
      "Schmetterlinge schmecken ihre Nahrung mithilfe ihrer Füße.",
      "Elefanten sind die einzigen Säugetiere, die nicht springen können."
    ],
    'zh': [
      "奶牛会结交挚友，与好友分离时会产生明显的心理压力。",
      "章鱼拥有三颗心脏，其血液因含铜而呈现蓝色。",
      "海獭睡觉时会相互牵着爪子，以防被海流冲散。",
      "蜜蜂具备辨别人类面部特征的能力。",
      "树懒在水下憋气时间最长可达40分钟，甚至超过海豚。",
      "北极熊的皮肤实际上是黑色的，其透明的毛发因反射光线而显白色。",
      "蜂鸟飞行时心跳速度每分钟可超过1200次。",
      "狗狗拥有明确的时间感知，会在主人离家时产生思念情绪。",
      "蝴蝶是用脚上的味觉感受器来品尝食物滋味的。",
      "大象是陆地上唯一无法跳跃的哺乳动物。"
    ],
    'ja': [
      "牛には仲良しの友達がおり、引き離されると大きなストレスを感じます。",
      "タコには3つの心臓があり、青い血液が全身を循環しています。",
      "ラッコは睡眠中に流されないよう互いの前脚をつなぎ合います。",
      "ミツバチは人間の顔の造形を個別に認識することができます。",
      "ナマケモノは水中でイルカより長い最大40分間も息を止めることができます。",
      "ホッキョクグマの皮膚は実は黒色で、透明な毛が光を反射して白く見えます。",
      "ハチドリの心拍数は飛翔時に毎分1,200回を超えることがあります。",
      "犬には時間の感覚があり、飼い主の留守中に寂しさを感じます。",
      "チョウは足の先にある感覚器官で食べ物の味を感じ取ります。",
      "ゾウはジャンプすることができない唯一の哺乳類です。"
    ],
    'ko': [
      "소는 단짝 친구를 사귀며 친구와 떨어지면 스트레스를 받습니다.",
      "문어는 3개의 심장을 가지고 있으며 피가 푸른색을 띱니다.",
      "해달은 잠잘 때 조류에 휩쓸려 떠내려가지 않도록 서로 손을 잡습니다.",
      "꿀벌은 사람의 얼굴을 식별하고 기억할 수 있습니다.",
      "나무늘보는 물속에서 돌고래보다 긴 최대 40분 동안 숨을 참을 수 있습니다.",
      "북극곰의 피부는 사실 검은색이며 털은 빛 반사로 인해 희게 보입니다.",
      "벌새의 심장은 비행 중 1분에 1,200회 이상 빠르게 박동합니다.",
      "개는 시간 감각이 있어서 주인이 외출하면 그리움을 느낍니다.",
      "나비는 발에 달린 미각 수용체로 음식의 맛을 봅니다.",
      "코끼리는 점프를 할 수 없는 유일한 포유류입니다."
    ],
    'hi': [
      "गायों की पक्की सहेलियां होती हैं और अलग होने पर वे उदास हो जाती हैं।",
      "ऑक्टोपस के तीन दिल होते हैं और उनका खून नीले रंग का होता है।",
      "समुद्री ऊदबिलाव सोते समय एक-दूसरे का हाथ पकड़ते हैं ताकि वे बह न जाएं।",
      "मधुमक्खियां इंसानी चेहरों की पहचान करने में सक्षम होती हैं।",
      "स्लॉथ पानी के अंदर 40 मिनट तक सांस रोक सकते हैं, जो डॉल्फ़िन से भी अधिक है।",
      "ध्रुवीय भालू की त्वचा वास्तव में काली होती है और उनके बाल पारदर्शी होते हैं।",
      "उड़ान के दौरान हमिंगबर्ड का दिल प्रति मिनट 1,200 से अधिक बार धड़क सकता है।",
      "कुत्तों में समय का बोध होता है और वे अपने मालिकों की अनुपस्थिति को महसूस करते हैं।",
      "तितलियां अपने पैरों से खाने का स्वाद चखती हैं।",
      "हाथी एकमात्र ऐसे स्तनपायी जीव हैं जो कूद नहीं सकते।"
    ],
    'ar': [
      "للأبقار رفاق مقربون، وتتعرض لضغط عصبي واضح عند إبعادها عنهم.",
      "يمتلك الأخطبوط ثلاثة قلوب، ودمه أزرق اللون لاحتوائه على مادة النحاس.",
      "تمسك ثعالب الماء أيدي بعضها أثناء النوم لتفادي الانجراف مع التيارات المائية.",
      "يستطيع نحل العسل تمييز ملامح الوجوه البشرية وتذكرها.",
      "يستطيع حيوان الكسلان حبس أنفاسه تحت الماء لمدة تصل إلى 40 دقيقة متفوقاً على الدلافين.",
      "جلد الدب القطبي أسود اللون في الحقيقة، وفراؤه الشفاف يعكس الضوء ليبدو أبيض.",
      "يصل نبض قلب طائر الطنان إلى ما يزيد عن 1200 نبضة بالدقيقة أثناء طيرانه.",
      "تمتلك الكلاب إدراكاً لمرور الوقت وتشعر بافتقاد أصحابها عند غيابهم.",
      "تتذوق الفراشات طعامها بواسطة أرجلها لا فمها.",
      "الفيلة هي الثدييات الوحيدة غير القادرة على القفز."
    ],
    'pt': [
      "As vacas constroem amizades leais e demonstram estresse evidente ao serem afastadas.",
      "Os polvos possuem três corações e sangue azulado devido ao cobre.",
      "Lontras-marinhas dão as patas enquanto dormem para que as correntes não as separem.",
      "As abelhas têm capacidade comprovada de memorizar faces humanas.",
      "Preguiças conseguem prender a respiração submersas por até 40 minutos.",
      "A pele dos ursos-polares é preta; sua pelagem transparente apenas reflete a claridade.",
      "O coração do beija-flor pode bater mais de 1.200 vezes por minuto em voo.",
      "Os cães têm percepção temporal e sentem saudades genuínas de seus tutores.",
      "As borboletas sentem o sabor dos alimentos por meio de sensores nas patas.",
      "Os elefantes são os únicos mamíferos incapazes de saltar do chão."
    ]
  },

  'great personalities': {
    'en': [
      "Albert Einstein never wore socks because he thought his big toes would always poke holes in them.",
      "Marie Curie's research notebooks are still radioactive and stored in lead-lined boxes in France.",
      "Sir Isaac Newton invented the cat door so his cats wouldn't interrupt his physics experiments.",
      "Leonardo da Vinci could write with one hand and draw with the other simultaneously.",
      "Nikola Tesla had a photographic memory and could memorize entire books and intricate blueprints easily."
    ],
    'bn': [
      "অ্যালবার্ট আইনস্টাইন কখনো মোজা পরতেন না কারণ তিনি মনে করতেন বুড়ো আঙুল মোজা ফুটো করে দেয়।",
      "মেরি কুরি-র গবেষণার নোটবুকগুলো আজও তেজস্ক্রিয় এবং ফ্রান্সের সিসার বাক্সে সংরক্ষিত আছে।",
      "স্যার আইজ্যাক নিউটন ঘরের দরজায় বিড়ালের চলাচলের ছোট পথ আবিষ্কার করেছিলেন।",
      "লিওনার্দো দ্য ভিঞ্চি এক হাতে লিখতে এবং অন্য হাতে একই সাথে ছবি আঁকতে পারতেন।",
      "নিকোলা টেসলার ফটোগ্রাফিক মেমোরি ছিল, তিনি পুরো বই এবং নকশা একপলকে মুখস্থ করতে পারতেন।"
    ],
    'es': [
      "Albert Einstein nunca usaba calcetines porque creía que sus dedos gordos siempre les hacían agujeros.",
      "Los cuadernos de investigación de Marie Curie aún son radiactivos y se conservan en cajas de plomo.",
      "Sir Isaac Newton inventó la gatera para que sus gatos no interrumpieran sus experimentos.",
      "Leonardo da Vinci podía escribir con una mano y dibujar con la otra de forma simultánea.",
      "Nikola Tesla poseía memoria fotográfica y memorizaba libros completos y planos complejos con facilidad."
    ],
    'fr': [
      "Albert Einstein ne portait jamais de chaussettes, estimant que ses orteils finissaient toujours par les percer.",
      "Les carnets de recherche de Marie Curie sont toujours radioactifs et conservés dans des boîtes en plomb.",
      "Sir Isaac Newton a inventé la chatière pour que ses chats ne dérangent pas ses expériences.",
      "Léonard de Vinci pouvait écrire d'une main et dessiner de l'autre en même temps.",
      "Nikola Tesla avait une mémoire eidétique capable de retenir des ouvrages entiers et des schémas complexes."
    ],
    'ru': [
      "Альберт Эйнштейн принципиально не носил носки, считая, что пальцы ног всё равно их продырявят.",
      "Лабораторные блокноты Марии Кюри до сих пор радиоактивны и хранятся в свинцовых боксах во Франции.",
      "Сэр Исаак Ньютон придумал дверцу для кошек, чтобы питомцы не отвлекали его от опытов.",
      "Леонардо да Винчи мог писать одной рукой и одновременно рисовать другой.",
      "Никола Тесла обладал фотографической памятью и мог мгновенно воспроизводить схемы и целые книги."
    ],
    'de': [
      "Albert Einstein trug aus Prinzip keine Socken, da seine großen Zehen stets Löcher hineinstießen.",
      "Marie Curies Forschungsnotizen sind bis heute radioaktiv und in Bleibehältern gesichert.",
      "Sir Isaac Newton erfand die Katzenklappe, um bei physikalischen Studien ungestört zu bleiben.",
      "Leonardo da Vinci konnte mit einer Hand schreiben und synchron mit der anderen zeichnen.",
      "Nikola Tesla verfügte über ein fotografisches Gedächtnis für ganze Bücher und komplexe Baupläne."
    ],
    'zh': [
      "爱因斯坦从不穿袜子，因为他觉得大脚趾总会把袜子顶破。",
      "居里夫人的科研笔记本至今仍具有放射性，被存放在法国的铅盒中。",
      "艾萨克·牛顿爵士发明了猫洞门，以免猫咪打扰他的物理实验。",
      "达芬奇可以一只手写字，另一只手同时作画。",
      "尼古拉·特斯拉拥有过目不忘的记忆力，能轻松背诵整本书和精细图纸。"
    ],
    'ja': [
      "アルベルト・アインシュタインは親指で穴が開くのを嫌い、靴下を履きませんでした。",
      "マリー・キュリーの研究ノートは現在も放射能を帯びており、鉛の箱で保管されています。",
      "アイザック・ニュートンは実験を邪魔されないよう猫専用の扉を発明しました。",
      "レオナルド・ダ・ヴィンチは片手で文字を書き、もう一方の手で同時に絵を描くことができました。",
      "ニコラ・テスラは直観像記憶を持ち、本一冊や複雑な設計図を容易に記憶できました。"
    ],
    'ko': [
      "알베르트 아인슈타인은 엄지발가락이 구멍을 낸다는 이유로 양말을 신지 않았습니다.",
      "마리 퀴리의 연구 수첩은 지금도 방사능을 방출하여 프랑스의 납 상자에 보관되어 있습니다.",
      "아이작 뉴턴 경은 고양이가 실험을 방해하지 않도록 고양이 출입문을 발명했습니다.",
      "레오나르도 다 빈치는 한 손으로는 글을 쓰고 다른 손으로는 동시에 그림을 그릴 수 있었습니다.",
      "니콜라 테슬라는 사진 같은 기억력으로 책 전체와 복잡한 청사진을 쉽게 암기했습니다."
    ],
    'hi': [
      "अल्बर्ट आइंस्टीन कभी मोजे नहीं पहनते थे क्योंकि उनका मानना था कि अंगूठे मोजे फाड़ देते हैं।",
      "मैरी क्यूरी की शोध नोटबुक आज भी रेडियोधर्मी हैं और सीसे के बक्से में सुरक्षित रखी गई हैं।",
      "सर आइजैक न्यूटन ने बिल्ली के लिए दरवाजे का आविष्कार किया ताकि प्रयोगों में बाधा न आए।",
      "लियोनार्डो दा विंची एक हाथ से लिख सकते थे और उसी समय दूसरे हाथ से चित्र बना सकते थे।",
      "निकोला टेस्ला की फोटोग्राफिक याददाश्त थी और वे पूरी किताबें और जटिल चित्र आसानी से याद कर लेते थे।"
    ],
    'ar': [
      "لم يرتدِ ألبرت أينشتاين الجوارب إطلاقاً لظنه الدائم بأن إبهام قدمه يمزقها.",
      "ما زالت دفاتر أبحاث ماري كوري مشعة حتى اليوم ومحفوظة في صناديق مبطنة بالرصاص.",
      "ابتكر السير إسحاق نيوتن باباً صغيراً للقطط حتى لا تقاطع تجاربه العلمية.",
      "استطاع ليوناردو دا فينشي الكتابة بيد والرسم باليد الأخرى في الوقت ذاته.",
      "امتلك نيكولا تسلا ذاكرة بصرية خارقة تمكنه من حفظ كتب ومخططات معقدة بكاملها."
    ],
    'pt': [
      "Albert Einstein jamais usava meias por achar que o dedão sempre furaria o tecido.",
      "Os cadernos de pesquisa de Marie Curie continuam radioativos e guardados em caixas de chumbo.",
      "Sir Isaac Newton inventou a portinhola para gatos a fim de evitar interrupções em seus estudos.",
      "Leonardo da Vinci conseguia escrever com uma mão e desenhar com a outra simultaneamente.",
      "Nikola Tesla possuía memória fotográfica notável, retendo livros inteiros e diagramas complexos."
    ]
  },

  'book summaries': {
    'en': [
      "Atomic Habits teaches that getting 1% better every day results in being 37 times better after a year.",
      "The Alchemist emphasizes that when you truly desire something, the universe conspires to help you achieve it.",
      "Think and Grow Rich highlights that persistent desire and clear goals are the foundation of all wealth."
    ],
    'bn': [
      "অ্যাটমিক হ্যাবিটস শেখায় যে প্রতিদিন মাত্র ১% উন্নতি এক বছর পর আপনাকে ৩৭ গুণ সেরা সংস্করণে রূপান্তর করে।",
      "দি আলকেমিস্ট বলে, আপনি যখন কোনো কিছু মন থেকে চান, পুরো মহাবিশ্ব তা মিলিয়ে দিতে সাহায্য করে।",
      "থিঙ্ক অ্যান্ড গ্রো রিচ দেখায় যে অবিচল সংকল্প এবং স্পষ্ট লক্ষ্যই হলো যাবতীয় উন্নতির ভিত্তি।"
    ],
    'es': [
      "Hábitos Atómicos enseña que mejorar un 1% cada día te hace 37 veces mejor al cabo de un año.",
      "El Alquimista enseña que cuando deseas de verdad algo, todo el universo conspira para ayudarte a conseguirlo.",
      "Piense y Hágase Rico destaca que el deseo persistente y las metas claras son la base de toda riqueza."
    ],
    'fr': [
      "Un rien peut tout changer (Atomic Habits) montre qu'une amélioration de 1 % par jour rend 37 fois meilleur en un an.",
      "L'Alchimiste rappelle que lorsqu'on désire ardemment une chose, tout l'Univers conspire à nous aider à l'obtenir.",
      "Réfléchissez et devenez riche prouve que le désir persistant et des objectifs clairs constituent la clé du succès."
    ],
    'ru': [
      "Книга 'Атомные привычки' учит: улучшая себя на 1% каждый день, за год вы станете в 37 раз лучше.",
      "В 'Алхимике' утверждается: когда вы искренне чего-то желаете, вся Вселенная помогает вашей мечте.",
      "Книга 'Думай и богатей' доказывает, что непоколебимое желание и ясные цели служат основой богатства."
    ],
    'de': [
      "Die 1%-Methode (Atomic Habits) zeigt, dass 1% tägliche Verbesserung einen nach einem Jahr 37 Mal besser macht.",
      "Der Alchemist betont: Wenn man etwas ganz fest will, verschwört sich das gesamte Universum, um es zu ermöglichen.",
      "Denke nach und werde reich erklärt, dass beharrliches Verlangen und klare Ziele das Fundament des Erfolgs sind."
    ],
    'zh': [
      "《掌控习惯》指出：每天进步1%，一年后你将比最初优秀37倍。",
      "《牧羊少年奇幻之旅》强调：当你真心渴望某样东西时，整个宇宙都会联合起来帮助你完成。",
      "《思考致富》揭示：坚定的执念与清晰的目标是一切财富与成就的基石。"
    ],
    'ja': [
      "『ジェームズ・クリアー式 複利で伸びる1つの習慣』は、毎日1％の改善が1年後に37倍の成果をもたらすと説きます。",
      "『アルケミスト』は、人が何かを強く望むとき、全宇宙が味方して実現を助けてくれると教えています。",
      "『思考は現実化する』は、明確な目標と揺るぎない願望があらゆる富の礎であると説いています。"
    ],
    'ko': [
      "『아주 작은 습관의 힘』은 매일 1%씩 발전하면 1년 후에는 37배 더 뛰어난 사람이 된다고 가르칩니다.",
      "『연금술사』는 무언가를 간절히 바랄 때 온 우주가 그 소망을 이루도록 돕는다고 강조합니다.",
      "『생각하라 그리고 부자가 되어라』는 확고한 열망과 명확한 목표가 모든 부의 기초임을 보여줍니다."
    ],
    'hi': [
      "एटॉमिक हैबिट्स सिखाती है कि प्रतिदिन 1% बेहतर होना एक वर्ष में 37 गुना बेहतर बनाता है।",
      "द अल्केमिस्ट सिखाती है कि जब आप किसी चीज को शिद्दत से चाहते हैं, तो पूरी कायनात उसे मिलाने में जुट जाती है।",
      "थिंक एंड ग्रो रिच दर्शाती है कि अटूट इच्छाशक्ति और स्पष्ट लक्ष्य ही सच्ची सफलता की बुनियाद हैं।"
    ],
    'ar': [
      "يعلّم كتاب 'العادات الذرية' أن التحسن بنسبة 1% يومياً يجعلك أفضل بـ 37 ضعفاً بعد انقضاء عام كامل.",
      "يؤكد كتاب 'الخيميائي' أنه عندما ترغب في شيء بحق، يتآمر الكون بأسره لمساعدتك على تحقيقه.",
      "يوضح كتاب 'فكر وازدد ثراءً' أن الرغبة العارمة والأهداف المحددة هما حجر الأساس لبلوغ النجاح."
    ],
    'pt': [
      "O livro 'Hábitos Atômicos' ensina que evoluir 1% a cada dia resulta em ser 37 vezes melhor após um ano.",
      "O Alquimista ensina que, quando você realmente deseja algo, todo o universo conspira para que realize seu sonho.",
      "Quem Pensa Enriquece ressalta que o desejo persistente aliado a metas definidas é a base para o sucesso."
    ]
  }
};

export function getFallbackFacts(categoryLower: string, language: string): string[] {
  const langKey = language as Language;
  const cat = categoryLower.toLowerCase();

  // Category key aliases
  let matchedKey = '';
  if (cat.includes('hist') || cat.includes('ইতিহাস')) matchedKey = 'history';
  else if (cat.includes('scien') || cat.includes('বিজ্ঞান') || cat.includes('tech') || cat.includes('প্রযুক্তি') || cat.includes('earth') || cat.includes('পৃথিবী') || cat.includes('math') || cat.includes('গণিত')) matchedKey = 'science';
  else if (cat.includes('space') || cat.includes('মহাকাশ') || cat.includes('universe') || cat.includes('মহাবিশ্ব')) matchedKey = 'space';
  else if (cat.includes('mind') || cat.includes('body') || cat.includes('দেহ') || cat.includes('মন') || cat.includes('health') || cat.includes('স্বাস্থ্য')) matchedKey = 'human mind & body';
  else if (cat.includes('animal') || cat.includes('প্রাণী') || cat.includes('nature') || cat.includes('প্রকৃতি') || cat.includes('plant') || cat.includes('উদ্ভিদ')) matchedKey = 'nature & animals';
  else if (cat.includes('personalit') || cat.includes('ব্যক্তিত্ব')) matchedKey = 'great personalities';
  else if (cat.includes('book') || cat.includes('বই')) matchedKey = 'book summaries';

  if (matchedKey && FALLBACK_FACTS_BY_CATEGORY[matchedKey]) {
    const catDict = FALLBACK_FACTS_BY_CATEGORY[matchedKey];
    if (catDict[langKey] && catDict[langKey].length > 0) {
      return catDict[langKey];
    }
  }

  // Direct lookup in case matchedKey wasn't derived
  for (const key of Object.keys(FALLBACK_FACTS_BY_CATEGORY)) {
    if (cat.includes(key)) {
      const catDict = FALLBACK_FACTS_BY_CATEGORY[key];
      if (catDict[langKey] && catDict[langKey].length > 0) {
        return catDict[langKey];
      }
    }
  }

  // Fall back to default facts strictly in the requested language
  if (DEFAULT_FALLBACKS_BY_LANG[langKey] && DEFAULT_FALLBACKS_BY_LANG[langKey].length > 0) {
    return DEFAULT_FALLBACKS_BY_LANG[langKey];
  }

  return DEFAULT_FALLBACKS_BY_LANG['en'] || [];
}
