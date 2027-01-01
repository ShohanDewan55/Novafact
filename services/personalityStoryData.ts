/**
 * Editorial Story Layer for Official Great Personalities
 * Follows PERSONALITY_STYLE_GUIDE.md (9-point standard):
 * - Simple, everyday language & short sentences (one main idea per paragraph)
 * - Unique, true, curiosity-building opening hook per personality
 * - Story flow (what happened -> what changed) with zero empty praise/hype
 * - Verified dates/facts cross-checked across 2+ reliable sources; explicit note where sources vary
 * - Balanced controversy summary (fact vs. criticism vs. viewpoint); no personal grief mixed in
 * - Identical core facts across all 12 supported languages (en, bn, hi, es, ru, zh, ar, fr, pt, de, ja, ko)
 * - Living-person date readiness (`isLiving`, `asOfDate`)
 */

import type { PersonalityDeepProfile } from '../types';

export const PERSONALITY_STORY_OVERRIDES: Record<string, Partial<PersonalityDeepProfile>> = {
  'pers-kazi-nazrul': {
    isLiving: false,
    openingHook: {
      bn: '১৯২২ সালের ৬ জানুয়ারি। কলকাতার "বিজলী" পত্রিকা হাতে নিয়ে পাঠকরা থমকে দাঁড়ালেন। কাগজটিতে ছাপা হয়েছিল ২২ বছর বয়সী এক তরুণের কবিতা—"বিদ্রোহী"। একদিনেই পত্রিকার সব কপি শেষ হয়ে গেল, আর পাঠকের চাহিদা মেটাতে সেটি নতুন করে ছাপতে হলো।',
      en: 'On 6 January 1922, readers in Kolkata stopped in their tracks over the weekly paper Bijli. Across its pages ran a poem called "Bidrohi" (The Rebel) by a 22-year-old poet. The issue sold out and had to be reprinted to meet demand.',
      hi: '6 जनवरी 1922। कोलकाता की पत्रिका "बिजली" के पाठक एक कविता पढ़कर ठहर गए। वह कविता थी—"विद्रोही", जिसे एक 22 साल के युवा ने लिखा था। मांग इतनी बढ़ी कि अंक को दोबारा छापना पड़ा।',
      es: 'El 6 de enero de 1922, los lectores de Calcuta se sorprendieron con el periódico Bijli. Sus páginas publicaron el poema "Bidrohi" (El rebelde), de un poeta de 22 años. La edición se agotó y tuvo que reimprimirse.',
      ru: '6 января 1922 года читатели в Калькутте замерли над газетой «Биджли». На её страницах было напечатано стихотворение «Бидрохи» («Бунтарь») 22-летнего поэта. Тираж быстро раскупили и пришлось печатать дополнительный.',
      zh: '1922年1月6日，加尔各答的读者在《闪电报》上读到了《叛逆者》一诗。作者是一位22岁的青年诗人。报纸很快售罄，不得不加印。',
      ar: 'في 6 يناير 1922، توقف قراء كلكتا أمام قصيدة "المتمرد" التي نُشرت في صحيفة بيجلي لشاعر شاب عمره 22 عامًا. نفد العدد سريعًا واضطرت الصحيفة لإعادة طباعته.',
      fr: 'Le 6 janvier 1922, les lecteurs de Calcutta découvrent le poème « Bidrohi » (Le Rebelle) dans le journal Bijli. L’auteur n’a que 22 ans. Le numéro s’épuise vite et doit être réimprimé.',
      pt: 'Em 6 de janeiro de 1922, leitores de Calcutá pararam diante do jornal Bijli. Ali estava o poema "Bidrohi" (O Rebelde), escrito por um jovem de 22 anos. A edição se esgotou e precisou ser reimpressa.',
      de: 'Am 6. Januar 1922 staunten die Leser in Kalkutta über die Zeitung Bijli. Sie druckte das Gedicht „Bidrohi“ (Der Rebell) eines 22-jährigen Dichters. Die Ausgabe war schnell vergriffen und musste nachgedruckt werden.',
      ja: '1922年1月6日、コルカタの読者は週刊紙『ビジュリ』に載った詩「ビドローヒ（反逆者）」に驚きました。書いたのは22歳の若い詩人です。紙面はすぐに売り切れ、増刷されました。',
      ko: '1922년 1월 6일, 콜카타의 독자들은 신문 『비즐리』에 실린 시 「비드로히(반항아)」를 읽고 놀랐습니다. 스물두 살의 젊은 시인이 쓴 이 시 때문에 신문은 금세 매진되어 다시 인쇄해야 했습니다.'
    },
    whyImportant: {
      bn: 'কাজী নজরুল ইসলাম (১৮৯৯–১৯৭৬) ছিলেন বাংলা সাহিত্যের কবি, গীতিকার, সুরকার ও সাংবাদিক। ব্রিটিশ শাসন ও সব ধরনের বৈষম্যের বিরুদ্ধে তিনি সহজ ও জোরালো ভাষায় লিখেছেন। তিনি বাংলাদেশের জাতীয় কবি।',
      en: 'Kazi Nazrul Islam (1899–1976) was a Bengali poet, lyricist, composer, and journalist. He wrote in direct, energetic language against British colonial rule and social inequality, and is recognized as the National Poet of Bangladesh.',
      hi: 'काज़ी नज़रुल इस्लाम (1899–1976) बंगाली कवि, गीतकार, संगीतकार और पत्रकार थे। उन्होंने ब्रिटिश शासन और सामाजिक भेदभाव के खिलाफ सरल व स्पष्ट भाषा में लिखा। वे बांग्लादेश के राष्ट्रीय कवि हैं।',
      es: 'Kazi Nazrul Islam (1899–1976) fue un poeta, letrista, compositor y periodista bengalí. Escribió con lenguaje directo contra el dominio británico y la desigualdad, y es reconocido como el poeta nacional de Bangladés.',
      ru: 'Кази Назрул Ислам (1899–1976) — бенгальский поэт, автор песен, композитор и журналист. Он писал простым и прямым языком против британского владычества и неравенства и является национальным поэтом Бангладеш.',
      zh: '卡齐·纳兹鲁尔·伊斯兰（1899–1976）是孟加拉诗人、作词家、作曲家和记者。他以直接有力的语言反对英国殖民统治与社会不公，被尊为孟加拉国民族诗人。',
      ar: 'كان قاضي نذر الإسلام (1899–1976) شاعرًا وكاتب أغاني وملحنًا وصحفيًا بنغاليًا. كتب بلغة واضحة ضد الحكم البريطاني والظلم الاجتماعي، ويُعرف بأنه الشاعر الوطني لبنغلاديش.',
      fr: 'Kazi Nazrul Islam (1899–1976) était un poète, parolier, compositeur et journaliste bengali. Il a écrit dans une langue directe contre le pouvoir britannique et les inégalités. Il est le poète national du Bangladesh.',
      pt: 'Kazi Nazrul Islam (1899–1976) foi poeta, letrista, compositor e periodista bengali. Escreveu em linguagem direta contra o domínio britânico e a desigualdade, sendo reconhecido como poeta nacional de Bangladesh.',
      de: 'Kazi Nazrul Islam (1899–1976) war ein bengalischer Dichter, Liedtexter, Komponist und Journalist. Er schrieb in klarer Sprache gegen britische Kolonialherrschaft und Ungleichheit und ist Nationaldichter Bangladeschs.',
      ja: 'カジ・ナズルル・イスラム（1899–1976）はベンガルの詩人、作詞家、作曲家、ジャーナリストです。英国の植民地支配と社会的不平等に反対し、分かりやすい言葉で作品を書きました。バングラデシュの国民詩人です。',
      ko: '카지 나즈룰 이슬람(1899–1976)은 벵골의 시인, 작사가, 작곡가이자 언론인입니다. 영국 식민 지배와 사회적 차별에 맞서 쉬운 말로 글을 썼으며 방글라데시의 국민 시인입니다.'
    },
    lifeStory: {
      bn: '১৮৯৯ সালের ২৪ মে পশ্চিমবঙ্গের চুরুলিয়া গ্রামে তাঁর জন্ম। ১৯০৮ সালে বাবা কাজী ফকির আহমদের মৃত্যু হলে সংসারে তীব্র অভাব নামে। তাই ছোটবেলাতেই তাঁকে মসজিদের দেখাশোনা করতে হয়, লেটো নামের গ্রামীণ নাটকের দলে গান লিখতে হয় এবং আসানসোলে একটি রুটির দোকানে কাজ করতে হয়।\n\n১৯১৭ সালে পড়াশোনা ছেড়ে তিনি ব্রিটিশ ভারতীয় সেনাবাহিনীর ৪৯তম বেঙ্গল রেজিমেন্টে যোগ দেন। করাচির সেনানিবাসে তিনি সাধারণ সৈনিক থেকে হাবিলদার পদে ওঠেন এবং রেশন ও সরঞ্জামের দায়িত্ব সামলান। সেনা জীবনের পাশাপাশি সেখানে ফারসি সাহিত্য, গান ও কবিতা নিয়ে তাঁর চর্চা বেড়ে ওঠে। ১৯২০ সালে সেনাবাহিনী ভেঙে দিলে তিনি কলকাতায় ফিরে পুরোপুরি সাহিত্যজগতে প্রবেশ করেন।\n\nকলকাতায় আসার পর "বিদ্রোহী" কবিতা এবং ১৯২২ সালে প্রথম কাব্যগ্রন্থ "অগ্নিবীণা" মানুষের মনে গভীর আলোড়ন তোলে। একই বছরের আগস্টে তিনি "ধূমকেতু" পত্রিকা বের করে সরাসরি ভারতের পূর্ণ স্বাধীনতার দাবি জানান। এর ফলে ব্রিটিশ সরকার তাঁর একাধিক বই নিষিদ্ধ করে এবং ১৯২৩ সালের জানুয়ারিতে রাষ্ট্রদ্রোহের মামলায় তাঁকে এক বছরের কারাদণ্ড দেয়।\n\n১৯২৩ সালের এপ্রিল মাসে হুগলি জেলে রাজবন্দিদের ওপর দুর্ব্যবহারের প্রতিবাদে তিনি অনশন শুরু করেন। বিভিন্ন সূত্রে এই অনশনের মেয়াদ ৩৯ থেকে ৪০ দিন বলে উল্লেখ করা হয়। রবীন্দ্রনাথ ঠাকুরের তারবার্তা ও সাধারণ মানুষের অনুরোধের পর মে মাসে তিনি অনশন ভাঙেন।\n\nতাঁর লেখার মূল কথা ছিল মানুষের সমান অধিকার। হিন্দু, মুসলিম, নারী, পুরুষ এবং শ্রমজীবী মানুষকে তিনি একই মর্যাদায় দেখেছেন। তিনি বাংলা ভাষায় গজল, ইসলামি গান ও শ্যামাসঙ্গীত লিখে ও সুর করে হাজার হাজার গান তৈরি করেন; বাংলা সাহিত্য ও সঙ্গীতে সাধারণ মানুষের কথ্য আরবি-ফারসি শব্দ সহজভাবে জায়গা করে নেয়।\n\nমানুষ হিসেবে নজরুল ছিলেন খোলা মনের, প্রাণবন্ত ও বন্ধুবৎসল। নিজের সংসারে অভাব থাকলেও নতুন লেখক ও বন্ধুদের পাশে তিনি অকপটে দাঁড়াতেন। তবে ১৯২৯ সালের মে মাসে চার বছর বয়সী ছোট ছেলে বুলবুলের অকালমৃত্যু এবং দীর্ঘদিনের আর্থিক টানাপোড়েন তাঁকে গভীর শোকে ডুবিয়ে দেয়।\n\n১৯৪২ সালের জুলাই মাসে ৪৩ বছর বয়সে তিনি মস্তিষ্কের জটিল অসুখে আক্রান্ত হন, যা পরে পিক্স ডিজিজ হিসেবে শনাক্ত হয়। এর ফলে ধীরে ধীরে তাঁর কথা বলার শক্তি ও স্মৃতি চলে যায় এবং নতুন লেখা থেমে যায়। ১৯৭২ সালের ২৪ মে স্বাধীন বাংলাদেশ সরকার তাঁকে সপরিবারে ঢাকায় নিয়ে আসে এবং জাতীয় কবির মর্যাদা দেয়। ১৯৭৬ সালে বাংলাদেশ সরকার তাঁকে একুশে পদক প্রদান করে, আর সেই বছরের ২৯ আগস্ট ঢাকায় তাঁর মৃত্যু হলে ঢাকা বিশ্ববিদ্যালয় মসজিদের পাশে তাঁকে সমাহিত করা হয়।',
      en: 'Born on 24 May 1899 in Churulia, West Bengal, Nazrul lost his father young. To survive, he worked in a Leto folk theater troupe and later at a bakery in Asansol.\n\nIn 1917, he left school to join the 49th Bengal Regiment of the British Indian Army. Stationed in Karachi, he rose to Battalion Quartermaster Havildar, managing regiment stores and rations while practicing music and poetry. Returning to Kolkata in 1920, he entered literary life.\n\nHis poem "Bidrohi" (The Rebel, written late 1921) and his 1922 debut collection Agnibeena had wide impact. In August 1922, he launched the journal Dhumketu demanding full independence. British authorities banned several of his books, including Yugabani, and jailed him for sedition.\n\nIn April 1923, he held a hunger strike in Hooghly Jail over prisoner treatment. Sources differ between 39 and 40 days. Tagore and others urged him to end the fast.\n\nHe transformed Bengali music by composing ghazals, Islamic devotional songs, and Hindu Shyama Sangeet. Estimates range from 2,000 to 4,000 songs, commonly cited above 3,000. Yet family tragedy, especially the early death of his young son Bulbul, and constant poverty weighed heavily on him.\n\nIn 1942, a neurological illness later identified as Pick’s disease took his speech and memory. He never wrote again. In May 1972, Bangladesh brought him to Dhaka. He received the Ekushey Padak in 1976 and died on 29 August 1976.',
      hi: '24 मई 1899 को पश्चिम बंगाल के चुरुलिया गांव में जन्मे नज़रुल ने पिता के निधन के बाद लोक नाट्य दल (लेटो) और आसनसोल की एक बेकरी में काम किया।\n\n1917 में वे 49वीं बंगाल रेजिमेंट में शामिल हुए और कराची में हवलदार (राशन व सामान प्रबंधन) बने। 1920 में कोलकाता लौटकर उन्होंने साहित्य में कदम रखा। "विद्रोही" कविता और "अग्निबीना" (1922) ने गहरा प्रभाव डाला। "धूमकेतु" पत्रिका और "युगबाणी" जैसी किताबों के कारण ब्रिटिश सरकार ने उनकी रचनाओं पर रोक लगाई और उन्हें जेल भेजा।\n\nअप्रैल 1923 में उन्होंने जेल में अनशन किया (स्रोतों में 39 या 40 दिन)। उन्होंने गज़ल, इस्लामी और हिंदू भक्ति गीत समान रूप से लिखे (अनुमानित 2,000–4,000 गीत)। छोटे बेटे बुलबुल की असमय मृत्यु ने उन्हें गहरा दुख दिया। 1942 में मस्तिष्क रोग (पिक्स डिजीज) से उनकी वाणी चली गई। मई 1972 में उन्हें ढाका लाया गया और 29 अगस्त 1976 को उनका निधन हुआ।',
      es: 'Nació el 24 de mayo de 1899 en Churulia. Tras morir su padre, trabajó en teatro popular y en una panadería en Asansol.\n\nEn 1917 ingresó al 49.º Regimiento de Bengala y sirvió en Karachi como sargento de suministros (havildar). Al volver a Calcuta en 1920, destacó con "Bidrohi" y Agnibeena (1922). Su periódico Dhumketu y libros como Yugabani fueron prohibidos por las autoridades británicas, que lo encarcelaron.\n\nEn abril de 1923 hizo una huelga de hambre (39 o 40 días según las fuentes). Compuso gacelas y cantos islámicos e hindúes (estimados entre 2.000 y 4.000). La muerte prematura de su hijo Bulbul le causó hondo dolor. En 1942 perdió el habla por la enfermedad de Pick. Llevado a Daca en 1972, falleció el 29 de agosto de 1976.',
      ru: 'Родился 24 мая 1899 года в Чурулии. После смерти отца работал в народном театре и пекарне в Асансоле.\n\nВ 1917 году вступил в 49-й Бенгальский полк и в Карачи дослужился до хавилдара (завхоза по снабжению). В 1920 году вернулся в Калькутту. Поэма «Бидрохи» и сборник «Агнибина» (1922) принесли ему известность, а власти запретили ряд его книг и отправили его в тюрьму.\n\nВ апреле 1923 года он провёл голодовку (39 или 40 дней по источникам). Создал от 2 000 до 4 000 песен разных традиций. Ранняя смерть сына Бульбуля стала тяжёлой утратой. В 1942 году болезнь Пика лишила его речи. В 1972 году его привезли в Дакку, где он умер 29 августа 1976 года.',
      zh: '1899年5月24日生于丘鲁利亚村。父逝后他在民间剧团和阿桑索尔面包店打工。\n\n1917年参军入第49孟加拉团，在卡拉奇任军需中士（负责粮秣物资）并坚持创作。1920年回加尔各答后，《叛逆者》与1922年诗集《火琴》影响深远；英国当局查禁其多部著作并将他监禁。\n\n1923年4月他在狱中绝食（资料记为39或40天）。他创作加扎勒及两教圣歌约2000至4000首。幼子布尔布尔夭折令他悲痛欲绝。1942年他因皮克病失语。1972年被迎至达卡，1976年8月29日逝世。',
      ar: 'وُلد في 24 مايو 1899 في تشوروليا. بعد وفاة والده عمل في فرقة شعبية ومخبز في أسانسول.\n\nالتحق عام 1917 بالفوج البنغالي الـ49 وبلغ رتبة رقيب تموين في كراتشي. عاد إلى كلكتا عام 1920، وأحدثت قصيدة "المتمرد" وديوان "أغنيبينا" (1922) صدى واسعًا، فحظر البريطانيون عدة كتب له وسجنوه.\n\nخاض إضرابًا عن الطعام في أبريل 1923 (39 أو 40 يومًا وفق المصادر). وألّف بين 2000 و4000 أغنية، كما فُجع بوفاة ابنه الصغير بولبول. في 1942 أفقده مرض بيك النطق، ونُقل إلى دكا عام 1972 وتوفي في 29 أغسطس 1976.',
      fr: 'Né le 24 mai 1899 à Churulia, il travailla jeune dans une troupe populaire et une boulangerie à Asansol.\n\nEn 1917, il rejoignit le 49e régiment du Bengale et servit à Karachi comme havildar chargé du ravitaillement. Revenu à Calcutta en 1920, il marqua les esprits avec « Bidrohi » et Agnibeena (1922). Les autorités britanniques interdirent plusieurs de ses livres et l’emprisonnèrent.\n\nEn avril 1923, il fit une grève de la faim (39 ou 40 jours selon les sources). Il composa 2 000 à 4 000 chansons, mais la mort de son fils Bulbul le meurtrit profondément. Atteint de la maladie de Pick en 1942, il fut accueilli à Dacca en 1972 et mourut le 29 août 1976.',
      pt: 'Nasceu em 24 de maio de 1899 em Churulia. Trabalhou em teatro popular e numa padaria em Asansol.\n\nEm 1917 entrou no 49º Regimento de Bengala e serviu em Karachi como havildar responsável por suprimentos. Voltou a Calcutá em 1920, lançou "Bidrohi" e Agnibeena (1922), teve livros proibidos pelo governo britânico e foi preso.\n\nEm abril de 1923 fez greve de fome (39 ou 40 dias conforme fontes). Compôs entre 2.000 e 4.000 canções e sofreu com a morte precoce do filho Bulbul. Em 1942 perdeu a fala pela doença de Pick. Levado a Daca em 1972, morreu em 29 de agosto de 1976.',
      de: 'Geboren am 24. Mai 1899 in Churulia, arbeitete er nach dem Tod des Vaters in einer Theatergruppe und einer Bäckerei in Asansol.\n\n1917 trat er in das 49. Bengalische Regiment ein und diente in Karatschi als Versorgungsoffizier (Havildar). 1920 nach Kalkutta zurückgekehrt, prägte er mit „Bidrohi“ und Agnibeena (1922) die Literatur. Britische Behörden verboten mehrere Bücher und inhaftierten ihn.\n\nIm April 1923 trat er in den Hungerstreik (39 oder 40 Tage je nach Quelle). Er schrieb 2.000 bis 4.000 Lieder; der frühe Tod seines Sohnes Bulbul traf ihn tief. 1942 nahm ihm die Pick-Krankheit die Sprache. 1972 kam er nach Dhaka, wo er am 29. August 1976 starb.',
      ja: '1899年5月24日チュルリア生まれ。父を亡くしたのち民俗劇団やアサンソルのパン屋で働きました。\n\n1917年に第49ベンガル連隊に入り、カラチで軍需担当のハヴィルダル（軍曹）を務めました。1920年にコルカタへ戻り、「ビドローヒ」や詩集『アグニビーナ』（1922）で注目され、英当局により複数の著書を発禁にされ投獄されました。\n\n1923年4月にハンガーストライキを実施（資料により39〜40日）。2,000〜4,000曲を作りましたが、幼い息子ブルブルの早世に深く傷つきました。1942年にピック病で失語し、1972年にダッカへ迎えられ、1976年8月29日に亡くなりました。',
      ko: '1899년 5월 24일 추룰리아에서 태어나 어린 시절 극단과 아산솔 빵집에서 일했습니다.\n\n1917년 제49 벵골 연대에 입대해 카라치에서 보급 담당 하빌다르로 복무했습니다. 1920년 콜카타로 돌아와 「비드로히」와 시집 『아그니비나』(1922)로 큰 반향을 일으켰고, 영국 당국은 여러 저서를 금서로 지정하고 투옥했습니다.\n\n1923년 4월 단식 투쟁(39~40일)을 벌였고, 2,000~4,000곡을 썼으나 어린 아들 불불의 요절로 큰 슬픔을 겪었습니다. 1942년 픽병으로 말을 잃었고 1972년 다카로 초청된 뒤 1976년 8월 29일 별세했습니다.'
    },
    controversySummary: {
      bn: 'প্রমাণিত তথ্য হলো, ব্রিটিশ সরকার তাঁর একাধিক বই নিষিদ্ধ করেছিল এবং তাঁকে কারাদণ্ড দিয়েছিল। অন্যদিকে তাঁর লেখায় হিন্দু ও মুসলিম উভয় ধর্মীয় ঐতিহ্যের প্রতীক ব্যবহার করায় দুই সম্প্রদায়ের কিছু রক্ষণশীল মানুষ আপত্তি তুলেছিলেন। সমর্থকদের মতে, তিনি বিভেদ ভাঙতে চেয়েছিলেন; সমালোচকদের মতে, কিছু ভাষা প্রচলিত ধর্মীয় রীতির বাইরে ছিল।\n\nএছাড়া ১৯৪২ সালে অসুস্থ হওয়ার পর তাঁর চিকিৎসা ও অভিভাবকত্ব নিয়েও বিতর্ক দেখা দেয়। প্রথমে রোগ বুঝতে ভুল হওয়ায় তাঁকে মানসিক হাসপাতালে বৈদ্যুতিক শক দেওয়া হয়েছিল, পরে বিশেষজ্ঞরা পিক্স ডিজিজ শনাক্ত করেন। ১৯৬২ সালে স্ত্রী প্রমীলা দেবীর মৃত্যুর পর এবং ১৯৭২ সালে ঢাকায় আনার পর তাঁর সম্পত্তি, দেখাশোনা ও সমাধিস্থল নিয়েও মতভেদ হয়—ভারতে থাকা তাঁর ছেলেরা চুরুলিয়ায় মায়ের পাশে সমাহিত করতে চেয়েছিলেন, আর বাংলাদেশ তাঁর ইচ্ছা অনুযায়ী ঢাকা বিশ্ববিদ্যালয় মসজিদের পাশে রাষ্ট্রীয় মর্যাদায় সমাধিস্থ করে।',
      en: 'British authorities banned several of his books and jailed him for sedition. In society, orthodox groups from both Hindu and Muslim communities objected to his use of symbols from both faiths. Supporters viewed this as seeking harmony, while conservative critics felt it crossed religious bounds.\n\nDebates also surrounded his care and guardianship after his 1942 illness. Early misdiagnosis led to mental-hospital electroshock treatment before specialists confirmed Pick’s disease. Following his wife Pramila Devi’s death in 1962 and his 1972 move to Dhaka, disputes arose over custody and copyrights. At his 1976 passing, his sons hoped to bury him beside their mother in Churulia, while Bangladesh buried him beside Dhaka University Mosque in line with his wishes.',
      hi: 'ब्रिटिश सरकार ने उनकी कई किताबों पर रोक लगाई और उन्हें जेल भेजा। दोनों धर्मों के प्रतीकों के इस्तेमाल पर कुछ रूढ़िवादी वर्गों ने आपत्ति जताई, जबकि समर्थकों ने इसे एकता का संदेश माना।\n\n1942 की बीमारी के बाद उनकी देखभाल और अभिभावकत्व पर भी बहस हुई। शुरुआत में गलत निदान से मानसिक अस्पताल में इलाज हुआ, बाद में पिक्स डिजीज की पुष्टि हुई। 1962 में पत्नी के निधन और 1972 में ढाका जाने के बाद देखरेख व दफन स्थान को लेकर मतभेद रहे।',
      es: 'Las autoridades británicas prohibieron varios de sus libros y lo encarcelaron. Sectores ortodoxos hindúes y musulmanes criticaron su uso de símbolos de ambas fes; sus defensores lo vieron como un llamado a la unidad.\n\nTambién hubo debate tras su enfermedad en 1942: un diagnóstico erróneo inicial llevó a terapias de electrochoque antes de identificarse la enfermedad de Pick. Tras morir su esposa en 1962 y su traslado a Daca en 1972, surgieron diferencias sobre su tutela y lugar de sepultura.',
      ru: 'Британские власти запрещали его книги и сажали его в тюрьму. Консерваторы критиковали использование символов обеих религий, а сторонники видели в этом единство.\n\nСпоры возникали и вокруг ухода за ним после болезни 1942 года: неверный диагноз привёл к лечению в психиатрической клинике до выявления болезни Пика. После смерти жены (1962) и переезда в Дакку (1972) шли споры об опеке и месте погребения.',
      zh: '英国当局查禁其著作并将他监禁；两教保守派反对他混用宗教意象，支持者则视其为团结呼吁。\n\n1942年患病后，初期误诊导致他接受电休克治疗，后来才确诊为皮克病。1962年妻子去世及1972年迁居达卡后，他的监护权与最终安葬地点（儿子希望葬于丘鲁利亚，孟加拉政府依其意愿安葬在达卡大学清真寺旁）曾引发争论。',
      ar: 'حظر البريطانيون عدة كتب له وسجنوه، كما اعترض محافظون على توظيفه رموز الديانتين معًا بينما رأى أنصاره في ذلك دعوة للتآخي.\n\nكما ثار جدل بعد مرضه عام 1942 حول رعايته ووصايته؛ إذ أخطأ التشخيص الأولي قبل تأكيد مرض بيك، وبعد وفاة زوجته (1962) وانتقاله إلى دكا (1972) اختلفت الآراء حول حقوق رعايته ومكان دفنه.',
      fr: 'Les autorités britanniques interdirent plusieurs livres et l’emprisonnèrent. Des cercles conservateurs critiquèrent son usage de symboles des deux religions, tandis que ses partisans y voyaient un appel à l’unité.\n\nAprès sa maladie de 1942, une erreur de diagnostic mena à des électrochocs avant l’identification de la maladie de Pick. Après le décès de son épouse (1962) et son départ à Dacca (1972), sa tutelle et son lieu d’inhumation firent débat.',
      pt: 'Autoridades britânicas proibiram vários livros e o prenderam. Grupos ortodoxos criticaram o uso de símbolos de ambas as religiões; apoiadores viram apelo à união.\n\nApós a doença de 1942, um diagnóstico errado levou a eletrochoques antes da confirmação da doença de Pick. Depois da morte da esposa (1962) e da ida a Daca (1972), houve debate sobre sua tutela e sepultamento.',
      de: 'Britische Behörden verboten mehrere Bücher und inhaftierten ihn. Konservative kritisierten Symbole beider Religionen; Befürworter sahen darin Einigkeit.\n\nNach seiner Erkrankung 1942 gab es Kontroversen um Pflege und Vormundschaft: Nach anfänglicher Fehldiagnose wurde die Pick-Krankheit erkannt. Nach dem Tod seiner Frau (1962) und dem Umzug nach Dhaka (1972) wurde auch über den Bestattungsort gestritten.',
      ja: '英当局は著書を発禁にし投獄しました。両宗教の象徴併用には保守層が反発し、支持者は融和と評価しました。\n\n1942年の発病後は初期の誤診と治療、妻の死（1962）やダッカ移住（1972）後の後見・著作権、埋葬場所（故郷かダッカか）をめぐる議論も生じました。',
      ko: '영국 당국은 저서를 금서로 지정하고 투옥했습니다. 양측 종교 상징 사용에는 보수층 반발과 화합 평가가 엇갈렸습니다.\n\n1942년 발병 후에는 초기 오진과 치료, 부인 별세(1962) 및 다카 이주(1972) 이후 후견인과 저작권, 안장 장소를 두고도 논란이 일었습니다.'
    },
    sources: [
      {
        title: 'Kazi Nazrul Islam — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Kazi-Nazrul-Islam',
        verifiedDate: '2026-12-31',
        note: {
          bn: 'জন্ম-মৃত্যু, প্রধান রচনা, কারাদণ্ড ও অসুস্থতার তথ্য যাচাইকৃত।',
          en: 'Verified lifespan, major works, imprisonment, and illness timeline.'
        }
      },
      {
        title: 'Islam, Kazi Nazrul',
        authorOrOrg: 'Banglapedia (National Encyclopedia of Bangladesh)',
        url: 'https://en.banglapedia.org/index.php/Islam,_Kazi_Nazrul',
        verifiedDate: '2026-12-31',
        note: {
          bn: '৪৯তম বেঙ্গল রেজিমেন্ট, বিদ্রোহী কবিতা, অগ্নিবীণা, অনশন ও গানের তথ্য যাচাইকৃত।',
          en: 'Verified 49th Bengal Regiment, Bidrohi, Agnibeena, hunger strike, and songs.'
        }
      }
    ]
  },

  'pers-tagore': {
    isLiving: false,
    openingHook: {
      bn: 'দুটি স্বাধীন দেশের জাতীয় সঙ্গীতের লেখক একজনই। অথচ ছোটবেলায় তাঁর প্রচলিত স্কুল ভালো লাগত না। চার দেয়ালের ভেতর মুখস্থ করার বদলে তিনি জানালার বাইরে আকাশ ও গাছ দেখতে চাইতেন।',
      en: 'One writer composed the national anthems of two sovereign nations. Yet as a boy, he disliked conventional classrooms and preferred watching trees and sky outside the window.',
      hi: 'दो स्वतंत्र देशों के राष्ट्रगान एक ही लेखक ने लिखे। लेकिन बचपन में उन्हें पारंपरिक स्कूल पसंद नहीं थे और वे खिड़की के बाहर प्रकृति देखना चाहते थे।',
      es: 'Un solo escritor compuso los himnos nacionales de dos países soberanos. Sin embargo, de niño detestaba el aula tradicional y prefería observar la naturaleza.',
      ru: 'Один автор написал государственные гимны двух независимых стран. Но в детстве он не любил обычную школу и предпочитал наблюдать природу.',
      zh: '有两个独立国家的国歌出自同一位作家之手。但他小时候并不喜欢传统课堂，更愿意在窗边看天空和树木。',
      ar: 'كاتب واحد ألف النشيد الوطني لدولتين مستقلتين. ومع ذلك لم يحب في طفولته الفصول التقليدية وكان يفضل تأمل الطبيعة.',
      fr: 'Un seul écrivain a composé les hymnes nationaux de deux pays souverains. Pourtant, enfant, il n’aimait pas l’école traditionnelle et préférait observer la nature.',
      pt: 'Um único escritor compôs os hinos nacionais de dois países soberanos. Ainda assim, na infância não gostava da escola tradicional e preferia observar a natureza.',
      de: 'Ein einziger Autor schrieb die Nationalhymnen zweier unabhängiger Staaten. Als Kind mochte er jedoch die strenge Schule nicht und schaute lieber hinaus in die Natur.',
      ja: '二つの独立国の国歌を一人の作家が作りました。ところが子どもの頃、彼は型にはまった学校が苦手で、窓の外の自然を見るのが好きでした。',
      ko: '두 독립 국가의 국가를 한 사람이 썼습니다. 하지만 어린 시절 그는 딱딱한 교실을 싫어하고 창밖 자연을 보는 것을 더 좋아했습니다.'
    },
    whyImportant: {
      bn: 'রবীন্দ্রনাথ ঠাকুর (১৮৬১–১৯৪১) ছিলেন বাংলা ভাষার কবি, গল্পকার, ঔপন্যাসিক, গীতিকার, চিত্রশিল্পী ও শিক্ষাবিদ। ১৯১৩ সালে তিনি এশিয়ার প্রথম ব্যক্তি হিসেবে সাহিত্যে নোবেল পুরস্কার লাভ করেন। প্রকৃতি, মানুষ ও স্বাধীন চিন্তার ওপর তাঁর লেখা ও শিক্ষার প্রভাব আজও টিকে আছে।',
      en: 'Rabindranath Tagore (1861–1941) was a Bengali poet, novelist, composer, painter, and educator. In 1913, he became the first non-European to win the Nobel Prize in Literature, shaping modern Bengali culture and open education.',
      hi: 'रबींद्रनाथ टैगोर (1861–1941) बंगाली कवि, उपन्यासकार, संगीतकार, चित्रकार और शिक्षाविद थे। 1913 में साहित्य का नोबेल पुरस्कार पाने वाले वे पहले गैर-यूरोपीय बने।',
      es: 'Rabindranath Tagore (1861–1941) fue poeta, novelista, compositor, pintor y educador bengalí. En 1913 fue el primer no europeo en ganar el Premio Nobel de Literatura.',
      ru: 'Рабиндранат Тагор (1861–1941) — бенгальский поэт, прозаик, композитор, художник и педагог. В 1913 году он стал первым неевропейским лауреатом Нобелевской премии по литературе.',
      zh: '罗宾德拉纳特·泰戈尔（1861–1941）是孟加拉诗人、小说家、作曲家、画家和教育家。1913年他成为首位获诺贝尔文学奖的非欧洲人。',
      ar: 'كان رابندرانات طاغور (1861–1941) شاعرًا وروائيًا وملحنًا ورسامًا وتربويًا بنغاليًا. وفي عام 1913 أصبح أول غير أوروبي يفوز بجائزة نوبل في الأدب.',
      fr: 'Rabindranath Tagore (1861–1941) fut poète, romancier, compositeur, peintre et pédagogue bengali. En 1913, il devint le premier non-Européen à recevoir le prix Nobel de littérature.',
      pt: 'Rabindranath Tagore (1861–1941) foi poeta, romancista, compositor, pintor e educador bengali. Em 1913 tornou-se o primeiro não europeu a vencer o Prêmio Nobel de Literatura.',
      de: 'Rabindranath Tagore (1861–1941) war ein bengalischer Dichter, Romancier, Komponist, Maler und Pädagoge. 1913 erhielt er als erster Nicht-Europäer den Literaturnobelpreis.',
      ja: 'ラビンドラナート・タゴール（1861–1941）はベンガルの詩人、小説家、作曲家、画家、教育者です。1913年、非ヨーロッパ圏で初めてノーベル文学賞を受賞しました。',
      ko: '라빈드라나트 타고르(1861–1941)는 벵골의 시인, 소설가, 작곡가, 화가이자 교육자입니다. 1913년 비유럽인 최초로 노벨 문학상을 받았습니다.'
    },
    lifeStory: {
      bn: '১৮৬১ সালের ৭ মে কলকাতার জোড়াসাঁকো পরিবারে তাঁর জন্ম। বাড়িতে সাহিত্য, গান ও নাটকের পরিবেশ ছিল। প্রচলিত পড়াশোনার বদলে তিনি ঘরেই বাংলা, সংস্কৃত, ইংরেজি ও বিজ্ঞান শেখেন।\n\nযৌবনে জমিদারি দেখাশোনার জন্য তিনি শিলাইদহ ও পতিসরে যান। পদ্মার পাড়ের সাধারণ কৃষক ও মাঝিদের জীবন কাছ থেকে দেখে তিনি বাংলা ছোটগল্পের আধুনিক ধারা গড়ে তোলেন। কৃষকদের মহাজনের চড়া সুদ থেকে বাঁচাতে তিনি ১৯০৫–১৯০৬ সালে পতিসরে কৃষি ব্যাংক চালু করেন; পরে নোবেল পুরস্কারের অর্থের একটি অংশও এই কাজে যুক্ত হয়।\n\n১৯০১ সালে তিনি শান্তিনিকেতনে খোলা আকাশের নিচে একটি ভিন্ন ধরনের বিদ্যালয় গড়েন। ১৯২১ সালে সেটি বিশ্বভারতী বিশ্ববিদ্যালয়ে রূপ নেয়।\n\n১৯১২ সালে ইংরেজিতে অনুবাদ করা তাঁর "গীতাঞ্জলি" প্রকাশিত হয়। ১৯১৩ সালে এর জন্য তাঁকে সাহিত্যে নোবেল পুরস্কার দেওয়া হয়। নোবেল কমিটির উদ্ধৃতিতে তাঁর কবিতার "গভীর সংবেদনশীলতা, সতেজতা ও সৌন্দর্য"-এর কথা বলা হয়।\n\n১৯১৫ সালে ব্রিটিশ সরকার তাঁকে "নাইট" উপাধি দেয়। কিন্তু ১৯১৯ সালের ১৩ এপ্রিল পাঞ্জাবের জালিয়ানওয়ালাবাগে নিরীহ মানুষের ওপর গুলিবর্ষণের প্রতিবাদে তিনি সেই উপাধি ফিরিয়ে দেন।\n\nষাট বছর বয়সের পর তিনি আঁকাআঁকি শুরু করেন এবং দুই হাজারের বেশি ছবি আঁকেন। ১৯৪১ সালের ৭ আগস্ট কলকাতায় তাঁর মৃত্যু হয়।',
      en: 'He was born on 7 May 1861 into the Jorasanko Tagore family in Kolkata. Growing up in a household rich in music and literature, he studied largely at home instead of relying on rigid schooling.\n\nIn his youth, managing family estates took him to Shilaidaha and Patisar in rural Bengal. Living close to farmers and boatmen inspired many of his modern Bengali short stories. To protect farmers from high-interest moneylenders, he helped establish the Patisar Krishi Bank in 1905–1906, later supporting it with funds including part of his Nobel Prize capital.\n\nIn 1901, he opened an outdoor school at Santiniketan; it formally became Visva-Bharati University in 1921.\n\nAfter his English collection Gitanjali: Song Offerings appeared in 1912, he won the 1913 Nobel Prize in Literature. The official Nobel citation praised his "profoundly sensitive, fresh and beautiful verse."\n\nHe received a British knighthood in 1915, but renounced it in 1919 to protest the 13 April Jallianwala Bagh massacre. In his sixties, he began painting and created over 2,000 artworks. He died in Kolkata on 7 August 1941.',
      hi: 'उनका जन्म 7 मई 1861 को कोलकाता में हुआ। घर के साहित्यिक माहौल में उन्होंने शिक्षा ली। ग्रामीण बंगाल (शिलाइदह व पतिसर) के किसानों का जीवन देखकर उन्होंने आधुनिक कहानियां लिखीं। 1905–1906 में पतिसर कृषि बैंक शुरू हुआ, जिसे बाद में नोबेल राशि से भी सहारा मिला।\n\n1901 में शांतिनिकेतन में विद्यालय खोला गया जो 1921 में विश्वभारती विश्वविद्यालय बना। 1912 में अंग्रेजी "गीतांजलि" आई और 1913 में नोबेल मिला। 1915 में मिली नाइटहुड उपाधि उन्होंने 1919 में जलियांवाला बाग हत्याकांड के विरोध में लौटा दी। 7 अगस्त 1941 को उनका निधन हुआ।',
      es: 'Nació el 7 de mayo de 1861 en Calcuta. Al gestionar tierras en Shilaidaha y Patisar conoció de cerca la vida rural; en 1905–1906 impulsó el Banco Agrícola de Patisar, apoyado después con parte de su dinero del Nobel.\n\nEn 1901 fundó la escuela de Santiniketan, convertida en la Universidad Visva-Bharati en 1921. Ganó el Nobel de Literatura en 1913 por Gitanjali. En 1919 renunció al título de caballero británico otorgado en 1915 tras la masacre de Jallianwala Bagh. Falleció el 7 de agosto de 1941.',
      ru: 'Он родился 7 мая 1861 года в Калькутте. В молодости жил в сельской Бенгалии (Шилайдаха, Патисар). В 1905–1906 годах участвовал в создании Патисарского аграрного банка, который позже поддержал частью средств Нобелевской премии.\n\nВ 1901 году открыл школу в Шантиникетане (с 1921 — университет Вишва-Бхарати). В 1913 году получил Нобелевскую премию за «Гитанджали». В 1919 году отказался от рыцарского титула (1915) в знак протеста против расстрела в Амритсаре. Умер 7 августа 1941 года.',
      zh: '他于1861年5月7日出生在加尔各答。年轻时在乡间管理家产期间深入了解农民生活；1905–1906年创办帕蒂萨尔农业银行，后来诺贝尔奖金也投入其中支持农民。\n\n1901年他在圣提尼克坦创办学校，1921年发展为国际大学（Visva-Bharati）。1913年凭借《吉檀迦利》获诺贝尔文学奖。1919年为抗议阿姆利则惨案，他放弃了1915年获授的英国爵士头衔。1941年8月7日去世。',
      ar: 'وُلد في 7 مايو 1861 في كلكتا. وعاش قرب المزارعين في ريف البنغال، وساهم في تأسيس بنك باتيسار الزراعي عامي 1905–1906 ودعمه لاحقًا بجزء من مال جائزة نوبل.\n\nأسس مدرسة شانتينيكيتان عام 1901 التي أصبحت جامعة فيسفا بهاراتي عام 1921. فاز بنوبل للآداب عام 1913 عن ديوان "غيتانجالي"، وتنازل عام 1919 عن لقب الفروسية البريطاني احتجاجًا على مجزرة جاليانوالا باغ. توفي في 7 أغسطس 1941.',
      fr: 'Né le 7 mai 1861 à Calcutta, il découvre la vie rurale à Shilaidaha et Patisar, où la banque agricole fondée en 1905–1906 sera plus tard soutenue par une partie de son prix Nobel.\n\nEn 1901, il ouvre l’école de Santiniketan (université Visva-Bharati en 1921). Lauréat du Nobel 1913 pour Gitanjali, il renonce en 1919 au titre de chevalier reçu en 1915 après le massacre de Jallianwala Bagh. Il meurt le 7 août 1941.',
      pt: 'Nasceu em 7 de maio de 1861 em Calcutá. No interior de Bengala fundou em 1905–1906 o Banco Agrícola de Patisar, depois apoiado com parte do dinheiro do Nobel.\n\nEm 1901 criou a escola de Santiniketan (Universidade Visva-Bharati em 1921). Venceu o Nobel de 1913 por Gitanjali e renunciou em 1919 ao título de cavaleiro (1915) após o massacre de Jallianwala Bagh. Morreu em 7 de agosto de 1941.',
      de: 'Geboren am 7. Mai 1861 in Kalkutta, lernte er auf den Familiengütern das Landleben kennen. 1905–1906 entstand die Agrarbank in Patisar, die später auch Mittel aus seinem Nobelpreis erhielt.\n\n1901 gründete er die Schule in Santiniketan (ab 1921 Universität Visva-Bharati). 1913 gewann er den Literaturnobelpreis für Gitanjali. 1919 legte er den 1915 verliehenen Rittertitel nach dem Massaker von Jallianwala Bagh nieder. Er starb am 7. August 1941.',
      ja: '1861年5月7日コルカタ生まれ。農村で暮らしながら短編小説を革新し、1905〜1906年にパティサルの農業銀行設立に関わりました（のちにノーベル賞金の一部も支援に充てられました）。\n\n1901年にシャンティニケタンに学校を開き、1921年にヴィシュヴァ・バーラティ大学へと発展させました。1913年に『ギタンジャリ』でノーベル文学賞を受賞。1919年、アムリトサル事件への抗議として1915年に授与されたナイト爵を返上しました。1941年8月7日没。',
      ko: '1861년 5월 7일 콜카타에서 태어났습니다. 농촌 생활을 가까이서 보며 단편소설을 발전시켰고, 1905~1906년 파티사르 농업은행 설립에 참여했으며 훗날 노벨상 상금 일부로도 지원했습니다.\n\n1901년 샨티니케탄 학교를 열어 1921년 비슈바바라티 대학으로 발전시켰습니다. 1913년 『기탄잘리』로 노벨 문학상을 받았고, 1919년 잘리안왈라 바그 학살에 항의해 1915년 받은 기사 작위를 반납했습니다. 1941년 8월 7일 별세했습니다.'
    },
    controversySummary: {
      bn: 'প্রমাণিত তথ্য হলো, রবীন্দ্রনাথ উগ্র জাতীয়তাবাদ এবং জোরপূর্বক বিদেশি পণ্য বর্জনের (স্বদেশী আন্দোলনের একটি অংশ) সমালোচনা করেছিলেন। তাঁর যুক্তি ছিল, এতে দরিদ্র তাঁতি ও সাধারণ মানুষই বেশি ক্ষতিগ্রস্ত হন। ১৯২৫ সালে মহাত্মা গান্ধীর সাথে "চরকা" আন্দোলন নিয়েও তাঁর প্রকাশ্য মতভেদ হয়—রবীন্দ্রনাথ কেবল চরকার বদলে বিজ্ঞান ও শিক্ষার সমন্বয়ের ওপর জোর দেন, আর গান্ধীর সমর্থকরা মনে করতেন অনাহারী গ্রামবাসীর জন্য চরকা ছিল তাৎক্ষণিক কাজের উপায়। অন্যদিকে কিছু সমালোচক মনে করতেন, তাঁর এই অবস্থান ব্রিটিশবিরোধী আন্দোলনের গতি কমিয়ে দিয়েছিল।\n\nএছাড়া ১৯২৬ সালে ইতালি সফরের সময় ফ্যাসিস্ট শাসক বেনিতো মুসোলিনির আতিথেয়তা গ্রহণ এবং শুরুর দিকে কিছু সৌজন্যমূলক মন্তব্য করে তিনি ইউরোপ ও ভারতের গণতান্ত্রিক মহলে সমালোচিত হন। পরে ইতালির শাসনের দমন-পীড়ন সম্পর্কে জানার পর তিনি প্রকাশ্যে ফ্যাসিবাদের নিন্দা জানান এবং নিজের অবস্থান স্পষ্ট করেন।',
      en: 'Tagore criticized aggressive nationalism and forced boycotts of foreign goods, arguing that poor local weavers suffered most. In 1925, he publicly debated Mahatma Gandhi over the spinning wheel (charkha). Tagore stressed broader science and education, while Gandhi’s supporters saw spinning as urgent relief for rural hunger. Some activists felt Tagore’s stance slowed the independence movement.\n\nIn 1926, during a visit to Italy, Tagore also drew criticism for accepting Mussolini’s hospitality and making polite early remarks. Once informed about fascist repression, he publicly condemned fascism and clarified his position.',
      hi: 'टैगोर ने उग्र राष्ट्रवाद और जबरन बहिष्कार की आलोचना की, क्योंकि इससे गरीब बुनकरों को नुकसान होता था। 1925 में महात्मा गांधी के साथ चरखे को लेकर भी उनकी बहस हुई—गांधी समर्थकों ने इसे गांवों में तत्काल रोजगार माना, जबकि टैगोर विज्ञान व शिक्षा के व्यापक रास्ते के पक्ष में थे।\n\n1926 में इटली यात्रा के दौरान मुसोलिनी की मेज़बानी स्वीकार करने पर उनकी आलोचना हुई, लेकिन दमन की सच्चाई जानने के बाद उन्होंने खुलकर फासीवाद की निंदा की।',
      es: 'Tagore criticó el nacionalismo agresivo y los boicots forzados por dañar a los tejedores pobres. En 1925 debatió con Gandhi sobre la rueca: unos la veían como alivio rural inmediato, mientras Tagore priorizaba ciencia y educación amplias.\n\nEn 1926 recibió críticas tras aceptar la hospitalidad de Mussolini en Italia, pero al conocer la represión fascista condenó públicamente el fascismo.',
      ru: 'Тагор критиковал агрессивный национализм и принудительные бойкоты. В 1925 году он спорил с Ганди о прялке (чарке): сторонники видели в ней помощь голодающим крестьянам, а Тагор настаивал на науке и широком образовании.\n\nВ 1926 году во время поездки в Италию его критиковали за приём у Муссолини, но, узнав о репрессиях, он открыто осудил фашизм.',
      zh: '泰戈尔批评激进民族主义与强制抵制外货，1925年还曾与甘地就手摇纺车展开公开辩论：甘地支持者视其为救济饥民之法，泰戈尔则主张科学和教育振兴。\n\n1926年他访问意大利时因接受墨索里尼接待引发批评，了解法西斯镇压真相后随即公开谴责法西斯主义。',
      ar: 'انتقد طاغور القومية المتطرفة والمقاطعة القسرية، ودخل عام 1925 في نقاش مع غاندي حول عجلة الغزل؛ إذ رآها أنصار غاندي وسيلة إغاثة عاجلة، بينما ركز طاغور على العلم والتعليم الشامل.\n\nكما انتُقد عام 1926 لقبوله ضيافة موسوليني في إيطاليا، لكنه سرعان ما أدان الفاشية علنًا بعد اطلاعه على قمعها.',
      fr: 'Tagore critiqua le nationalisme agressif et les boycotts forcés. En 1925, il débattit avec Gandhi du rouet : ses partisans y voyaient un secours rural immédiat, tandis que Tagore privilégiait science et éducation.\n\nEn 1926, sa visite en Italie et l’accueil de Mussolini suscitèrent des critiques, mais il condamna publiquement le fascisme dès qu’il connut la répression.',
      pt: 'Tagore criticou o nacionalismo agressivo e boicotes forçados. Em 1925 debateu com Gandhi sobre a roca de fiar: defensores viam alívio rural imediato, enquanto Tagore priorizava ciência e educação.\n\nEm 1926 foi criticado por aceitar hospitalidade de Mussolini na Itália, mas condenou publicamente o fascismo ao saber da repressão.',
      de: 'Tagore kritisierte aggressiven Nationalismus und Zwangboykotte. 1925 stritt er mit Gandhi über das Spinnrad: Befürworter sahen schnelle Hilfe für Arme, Tagore setzte auf Wissenschaft und Bildung.\n\n1926 sorgte sein Italienbesuch bei Mussolini für Kritik; sobald er von der Unterdrückung erfuhr, verurteilte er den Faschismus öffentlich.',
      ja: 'タゴールは過激なナショナリズムや強制的ボイコットを批判し、1925年にはガンディーと糸車運動をめぐって論争しました。ガンディー側は農村の生活支援を重視し、タゴールは科学と教育の広がりを訴えました。\n\n1926年のイタリア訪問でムッソリーニの歓待を受けたことも批判されましたが、弾圧の実態を知ると公にファシズムを非難しました。',
      ko: '타고르는 과격한 민족주의와 강제 불매운동을 비판했고, 1925년에는 간디와 물레 운동을 두고 공개 논쟁을 벌였습니다. 간디 측은 농촌 생계 지원을 강조했고, 타고르는 과학과 폭넓은 교육을 앞세웠습니다.\n\n1926년 이탈리아 방문 당시 무솔리니의 환대를 받아 비판을 받았으나, 탄압 실태를 알게 된 뒤 공개적으로 파시즘을 규탄했습니다.'
    },
    sources: [
      {
        title: 'Rabindranath Tagore — Facts & Nobel Citation (1913)',
        authorOrOrg: 'NobelPrize.org',
        url: 'https://www.nobelprize.org/prizes/literature/1913/tagore/facts/',
        verifiedDate: '2026-12-31',
        note: {
          bn: '১৯১৩ সালের নোবেল পুরস্কার ও মূল উদ্ধৃতি যাচাইকৃত।',
          en: 'Verified 1913 Nobel Prize award and verbatim citation.'
        }
      },
      {
        title: 'Rabindranath Tagore — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Rabindranath-Tagore',
        verifiedDate: '2026-12-31',
        note: {
          bn: 'শান্তিনিকেতন, বিশ্বভারতী (১৯২১), নাইটহুড বর্জন ও স্বদেশী বিতর্ক যাচাইকৃত।',
          en: 'Verified Santiniketan, Visva-Bharati (1921), knighthood renunciation, and public debates.'
        }
      }
    ]
  },

  'pers-einstein': {
    isLiving: false,
    openingHook: {
      bn: '১৯০৫ সাল। সুইজারল্যান্ডের একটি পেটেন্ট অফিসে (নতুন উদ্ভাবন যাচাইয়ের দপ্তর) সাধারণ পরীক্ষক হিসেবে কাজ করতেন ২৬ বছরের এক তরুণ। কোনো বিশ্ববিদ্যালয়ের গবেষণাগার তাঁর ছিল না। তবু কাজের ফাঁকে তিনি চারটি গবেষণাপত্র লিখলেন, যেগুলো পদার্থবিজ্ঞানের পুরোনো নিয়ম বদলে দিল।',
      en: 'In 1905, a 26-year-old technical clerk worked at the Swiss Patent Office with no university lab. In his spare time, he published four papers that reshaped physics.',
      hi: '1905 में 26 साल के एक युवा स्विट्ज़रलैंड के पेटेंट ऑफिस में साधारण क्लर्क थे। उनके पास कोई विश्वविद्यालय प्रयोगशाला नहीं थी, फिर भी उन्होंने चार ऐतिहासिक शोधपत्र लिखे।',
      es: 'En 1905, un empleado técnico de 26 años trabajaba en la Oficina de Patentes de Suiza sin laboratorio universitario. En su tiempo libre publicó cuatro artículos que transformaron la física.',
      ru: 'В 1905 году 26-летний служащий швейцарского патентного бюро работал без университетской лаборатории. В свободное время он опубликовал четыре статьи, изменившие физику.',
      zh: '1905年，一名26岁的青年在瑞士专利局当普通审查员，没有大学实验室。业余时间，他发表了四篇改变物理学的论文。',
      ar: 'في عام 1905 عمل شاب عمره 26 عامًا كموظف في مكتب براءات الاختراع السويسري بلا مختبر جامعي. وفي أوقات فراغه نشر أربع أوراق علمية غيّرت الفيزياء.',
      fr: 'En 1905, un jeune employé de 26 ans travaillait à l’Office des brevets en Suisse sans laboratoire universitaire. Il publia pourtant quatre articles qui bouleversèrent la physique.',
      pt: 'Em 1905, um funcionário técnico de 26 anos trabalhava no Escritório de Patentes da Suíça sem laboratório. No tempo livre, publicou quatro artigos que mudaram a física.',
      de: '1905 arbeitete ein 26-jähriger Prüfer im Schweizer Patentamt ohne Universitätslabor. Nebenbei veröffentlichte er vier Arbeiten, die die Physik veränderten.',
      ja: '1905年、26歳の若者は大学の研究所も持たずにスイスの特許庁で働いていました。その合間に書いた4本の論文が、物理学の常識を変えました。',
      ko: '1905년 스물여섯 살 청년은 대학 실험실 없이 스위스 특허청에서 일했습니다. 틈틈이 발표한 논문 네 편이 물리학의 틀을 바꾸어 놓았습니다.'
    },
    whyImportant: {
      bn: 'আলবার্ট আইনস্টাইন (১৮৭৯–১৯৫৫) ছিলেন বিংশ শতাব্দীর অন্যতম প্রভাবশালী পদার্থবিজ্ঞানী। সময়, স্থান, আলো ও মহাকর্ষ কীভাবে কাজ করে—তাঁর তত্ত্ব তা নতুনভাবে বুঝিয়েছে। আজকের সোলার প্যানেল, লেজার ও জিপিএস প্রযুক্তি তাঁর গবেষণার ওপর দাঁড়ানো।',
      en: 'Albert Einstein (1879–1955) was a theoretical physicist whose theories reshaped our understanding of space, time, light, and gravity. His discoveries underpin modern technologies such as solar panels, lasers, and GPS navigation.',
      hi: 'अल्बर्ट आइंस्टीन (1879–1955) सैद्धांतिक भौतिक विज्ञानी थे जिनके सिद्धांतों ने समय, स्थान, प्रकाश और गुरुत्वाकर्षण की समझ बदल दी।',
      es: 'Albert Einstein (1879–1955) fue un físico teórico cuyas teorías transformaron la comprensión del espacio, el tiempo, la luz y la gravedad.',
      ru: 'Альберт Эйнштейн (1879–1955) — физик-теоретик, чьи работы изменили понимание пространства, времени, света и гравитации.',
      zh: '阿尔伯特·爱因斯坦（1879–1955）是理论物理学家，他的理论改变了人类对时间、空间、光与引力的理解。',
      ar: 'كان ألبرت أينشتاين (1879–1955) فيزيائيًا نظريًا غيّرت نظرياته فهمنا للزمان والمكان والضوء والجاذبية.',
      fr: 'Albert Einstein (1879–1955) était un physicien théoricien dont les travaux ont transformé notre vision de l’espace, du temps, de la lumière et de la gravité.',
      pt: 'Albert Einstein (1879–1955) foi um físico teórico cujas teorias transformaram o entendimento do espaço, do tempo, da luz e da gravidade.',
      de: 'Albert Einstein (1879–1955) war ein theoretischer Physiker, dessen Theorien unser Verständnis von Raum, Zeit, Licht und Gravitation veränderten.',
      ja: 'アルベルト・アインシュタイン（1879–1955）は、時間・空間・光・重力の理解を一新した理論物理学者です。',
      ko: '알베르트 아인슈타인(1879–1955)은 시간, 공간, 빛, 중력에 대한 이해를 바꾼 이론물리학자입니다.'
    },
    lifeStory: {
      bn: '১৮৭৯ সালের ১৪ মার্চ জার্মানির উল্ম শহরে তাঁর জন্ম। প্রায় পাঁচ বছর বয়সে অসুস্থ হয়ে বিছানায় থাকার সময় তাঁর বাবা হারমান আইনস্টাইন তাঁকে একটি পকেট কম্পাস দেখান। কোনো অদৃশ্য শক্তি কাঁটাটিকে সবসময় উত্তর দিকে টেনে রাখছে—এই বিস্ময় তাঁর মনে বিজ্ঞানের গভীর আগ্রহ জাগিয়ে তোলে।\n\nসুইজারল্যান্ডে পড়াশোনা শেষ করার পর প্রথমে তিনি বিশ্ববিদ্যালয়ের চাকরি পাননি। তাই ১৯০২ সালে বার্ন শহরের পেটেন্ট অফিসে যোগ দেন। কাজের ফাঁকেই ১৯০৫ সালে তিনি চারটি গবেষণাপত্র প্রকাশ করেন। এগুলোতে আলোক-তড়িৎ ক্রিয়া (আলো পড়লে ধাতু থেকে বিদ্যুৎ বের হওয়া), অণুর গতি, বিশেষ আপেক্ষিকতা এবং ভর ও শক্তির সম্পর্ক ব্যাখ্যা করা হয়।\n\n১৯১৫ সালে তিনি সাধারণ আপেক্ষিকতা তত্ত্ব দেন। ১৯১৯ সালের ২৯ মে সূর্যগ্রহণের সময় জ্যোতির্বিজ্ঞানী আর্থার এডিংটনের দল দেখায় যে সূর্যের কাছ দিয়ে যাওয়ার সময় তারার আলো সত্যিই বেঁকে যায়। এতে তিনি বিশ্বজুড়ে পরিচিত হয়ে ওঠেন।\n\n১৯২১ সালের পদার্থবিজ্ঞানের নোবেল পুরস্কার তাঁকে দেওয়া হয় এক বছর পর, ১৯২২ সালে। পুরস্কারের মূল কারণ ছিল আলোক-তড়িৎ ক্রিয়ার সূত্র আবিষ্কার, আপেক্ষিকতা তত্ত্ব নয়।\n\n১৯৩৩ সালে জার্মানিতে নাৎসি সরকার ক্ষমতায় আসার পর ইহুদি হওয়ায় তিনি যুক্তরাষ্ট্রে চলে যান এবং প্রিন্সটনে স্থায়ী হন। ১৯৫২ সালে তাঁকে ইসরায়েলের রাষ্ট্রপতি হওয়ার প্রস্তাব দেওয়া হয়েছিল, কিন্তু তিনি বিনয়ের সাথে তা ফিরিয়ে দেন। ১৯৫৫ সালের ১৮ এপ্রিল প্রিন্সটনে তাঁর মৃত্যু হয়।',
      en: 'Born on 14 March 1879 in Ulm, Germany, Einstein was fascinated around age five when his father showed him a pocket compass. Watching an invisible force always pull the needle stirred his lifelong curiosity about nature.\n\nUnable to find a university job right after studying in Switzerland, he joined the Bern Patent Office in 1902. In 1905, he published four landmark papers. They explained the photoelectric effect, molecular motion, Special Relativity, and mass-energy equivalence.\n\nIn 1915, he completed General Relativity. During the 29 May 1919 solar eclipse, Arthur Eddington’s team confirmed starlight bends near the Sun, bringing Einstein global fame.\n\nHis 1921 Nobel Prize in Physics was awarded in 1922 for the photoelectric effect rather than relativity. After the Nazis took power in 1933, he emigrated to the United States and worked at Princeton. In 1952, he politely declined Israel’s presidency. He died in Princeton on 18 April 1955.',
      hi: 'उनका जन्म 14 मार्च 1879 को जर्मनी के उल्म में हुआ। लगभग पाँच वर्ष की उम्र में पिता द्वारा दिखाए गए पॉकेट कंपास ने उनमें विज्ञान के प्रति गहरा कौतूहल जगाया।\n\n1905 में बर्न के पेटेंट ऑफिस में काम करते हुए उन्होंने चार प्रमुख शोधपत्र लिखे। 1915 में उन्होंने सामान्य सापेक्षता सिद्धांत दिया, जिसकी पुष्टि 1919 के सूर्यग्रहण में हुई।\n\nउन्हें 1921 का भौतिकी नोबेल पुरस्कार 1922 में प्रकाश-विद्युत प्रभाव के लिए दिया गया। 1933 में वे अमेरिका चले गए और 18 अप्रैल 1955 को प्रिंसटन में उनका निधन हुआ।',
      es: 'Nació el 14 de marzo de 1879 en Ulm. Hacia los cinco años, una brújula de bolsillo que le mostró su padre despertó su asombro ante las fuerzas invisibles.\n\nEn 1905 publicó cuatro artículos clave mientras trabajaba en Berna. Formuló la Relatividad General en 1915, confirmada en mayo de 1919.\n\nRecibió el Nobel de Física de 1921 en 1922 por el efecto fotoeléctrico. En 1933 emigró a Estados Unidos y falleció el 18 de abril de 1955.',
      ru: 'Родился 14 марта 1879 года в Ульме. Около пяти лет отец показал ему карманный компас, и невидимая сила, движущая стрелку, поразила мальчика.\n\nВ 1905 году он опубликовал четыре знаменитые статьи. В 1915 году завершил общую теорию относительности, подтверждённую в мае 1919 года.\n\nНобелевскую премию 1921 года получил в 1922 году за фотоэффект. В 1933 году переехал в США и умер 18 апреля 1955 года.',
      zh: '1879年3月14日生于德国乌尔姆。大约五岁时，父亲给他看的袖珍指南针让他对无形自然力量充满好奇。\n\n1905年在伯尔尼专利局工作期间，他发表了四篇重要论文。1915年提出广义相对论，1919年5月日食观测予以证实。\n\n1922年他获颁1921年诺贝尔物理学奖（表彰光电效应定律）。1933年移居美国，1955年4月18日逝世。',
      ar: 'وُلد في 14 مارس 1879 في أولم بألمانيا. وفي نحو الخامسة أثار دهشته مِغناطيس بوصلة أراه إياه والده.\n\nنشر عام 1905 أربع أوراق علمية فارقة، وصاغ النسبية العامة عام 1915 التي تأكدت في كسوف مايو 1919.\n\nمُنح جائزة نوبل عام 1922 (عن 1921) لقانون التأثير الكهروضوئي. هاجر إلى أمريكا عام 1933 وتوفي في 18 أبريل 1955.',
      fr: 'Né le 14 mars 1879 à Ulm, il fut émerveillé vers cinq ans par une boussole de poche montrée par son père.\n\nEn 1905, il publia quatre articles majeurs. Il formula la relativité générale en 1915, confirmée lors de l’éclipse de mai 1919.\n\nSon Nobel 1921 lui fut remis en 1922 pour l’effet photoélectrique. Il émigra aux États-Unis en 1933 et mourut le 18 avril 1955.',
      pt: 'Nasceu em 14 de março de 1879 em Ulm. Por volta dos cinco anos, encantou-se com uma bússola de bolso mostrada pelo pai.\n\nEm 1905 publicou quatro artigos fundamentais e, em 1915, formulou a Relatividade Geral, confirmada em maio de 1919.\n\nRecebeu o Nobel de 1921 em 1922 pelo efeito fotoelétrico. Emigrou para os EUA em 1933 e morreu em 18 de abril de 1955.',
      de: 'Geboren am 14. März 1879 in Ulm, staunte er mit etwa fünf Jahren über einen Taschenkompass seines Vaters.\n\n1905 veröffentlichte er vier wegweisende Arbeiten, 1915 die Allgemeine Relativitätstheorie, bestätigt bei der Sonnenfinsternis 1919.\n\nDen Nobelpreis 1921 erhielt er 1922 für den photoelektrischen Effekt. 1933 emigrierte er in die USA und starb am 18. April 1955.',
      ja: '1879年3月14日ドイツのウルム生まれ。5歳ごろ父に見せられたポケットコンパスが自然への驚きを呼び起こしました。\n\n1905年に4本の論文を発表し、1915年に一般相対性理論を完成、1919年5月の日食観測で実証されました。\n\n1921年のノーベル賞は1922年に光電効果で授与。1933年に米国へ移住し、1955年4月18日没。',
      ko: '1879년 3월 14일 독일 울름에서 태어났습니다. 다섯 살 무렵 아버지가 보여준 나침반에 매료되어 자연의 원리에 호기심을 품었습니다.\n\n1905년 논문 4편을 발표했고, 1915년 일반상대성이론을 완성해 1919년 일식 관측으로 입증되었습니다.\n\n1921년 노벨상은 1922년 광전효과로 받았습니다. 1933년 미국으로 이주해 1955년 4월 18일 별세했습니다.'
    },
    controversySummary: {
      bn: '১৯৩৯ সালের ২ আগস্ট নাৎসি জার্মানি পারমাণবিক বোমা বানাতে পারে বলে আশঙ্কা তৈরি হয়। তখন পদার্থবিজ্ঞানী লিও শিলার্ড একটি চিঠির খসড়া লেখেন। আইনস্টাইন তাতে সই করে মার্কিন প্রেসিডেন্ট রুজভেল্টের কাছে পাঠান। পরে ১৯৫৪ সালের ১৬ নভেম্বর বিজ্ঞানী লিনাস পাউলিং একটি নোট লেখেন। তাতে তিনি আইনস্টাইনের কথা তুলে ধরেন: "আমি জীবনে একটি বড় ভুল করেছি। প্রেসিডেন্ট রুজভেল্টকে পরমাণু বোমা তৈরির চিঠিতে সই করেছিলাম। তবে তখন জার্মানদের নিয়ে ভয় ছিল।" সমালোচকরা এই চিঠিকে পরমাণু অস্ত্র প্রতিযোগিতার শুরুর সাথে যুক্ত করেন; ইতিহাসবিদরা বলেন তিনি বোমা তৈরির প্রকল্পে ছিলেন না এবং পরে অস্ত্র বন্ধের পক্ষে কাজ করেছেন।\n\nএছাড়া শান্তিবাদ, সমাজতান্ত্রিক অর্থনৈতিক ভাবনা ও নাগরিক অধিকার নিয়ে প্রকাশ্য অবস্থানের কারণে যুক্তরাষ্ট্রে এফবিআই তাঁর ওপর দীর্ঘ নজরদারি চালিয়েছিল (প্রায় ১,৮০০ পাতার নথি তৈরি হয়)। তাঁর প্রথম স্ত্রী পদার্থবিজ্ঞানী মিলেভা মারিচের সাথে দাম্পত্য টানাপোড়েন এবং ১৯১৯ সালের বিবাহবিচ্ছেদ নিয়েও জীবনিকারদের মধ্যে ভিন্ন আলোচনা রয়েছে।',
      en: 'On 2 August 1939, Einstein signed a letter drafted mainly by Leo Szilard warning President Roosevelt that Nazi Germany might build atomic weapons. In a 1954 note, Linus Pauling recorded Einstein calling this his one great mistake, though driven by fear of Germany. Critics tie the letter to the nuclear arms race, while historians note he never joined the bomb project and urged disarmament.\n\nHis pacifism, leftist economic views, and civil rights advocacy also drew decades of FBI surveillance, leaving roughly 1,800 pages of files. Biographers also discuss marital tensions with his first wife, physicist Mileva Marić, ending in their 1919 divorce.',
      hi: '2 अगस्त 1939 को आइंस्टीन ने राष्ट्रपति रूजवेल्ट को भेजे पत्र पर हस्ताक्षर किए जिसे मुख्यतः लियो स्जिलार्ड ने लिखा था। बाद में लिनस पॉलिंग के नोट के अनुसार उन्होंने जर्मनी के डर को वजह बताते हुए इसे बड़ी भूल कहा। आलोचक इसे परमाणु दौड़ से जोड़ते हैं, जबकि इतिहासकार बताते हैं कि वे बम निर्माण से नहीं जुड़े थे।\n\nउनके शांतिवादी, समाजवादी और नागरिक अधिकार विचारों के कारण अमेरिकी एफबीआई ने उन पर लंबी निगरानी रखी। उनकी पहली पत्नी मिलेवा मारिच के साथ संबंध और 1919 के तलाक पर भी जीवनीकार चर्चा करते हैं।',
      es: 'El 2 de agosto de 1939 firmó la carta redactada por Leo Szilard para advertir a Roosevelt sobre una posible bomba nazi, algo que años después llamó un gran error. Sus críticos la vinculan con la carrera nuclear; los historiadores recuerdan que no fabricó la bomba.\n\nSu pacifismo, ideas socialistas y defensa de derechos civiles provocaron vigilancia del FBI (unos 1.800 folios). Su matrimonio y divorcio en 1919 de Mileva Marić también son objeto de análisis.',
      ru: '2 августа 1939 года Эйнштейн подписал письмо Рузвельту, составленное Лео Силардом; позже в беседе с Полингом он назвал это ошибкой, объяснив страхом перед Германией. Историки отмечают, что в создании бомбы он не участвовал.\n\nИз-за пацифизма и левых взглядов ФБР вело за ним досье (около 1800 страниц). Биографы также обсуждают его сложный брак и развод с Милевой Марич в 1919 году.',
      zh: '1939年8月2日，他签署了主要由西拉德起草、致罗斯福的信，后来在鲍林的笔记中称其为重大错误，理由是担心德国先行造出核武。史学家指出他并未参与制造原子弹。\n\n因反战、社会主义倾向和民权立场，联邦调查局曾对他建档约1800页。他与第一任妻子米列娃·玛丽奇的婚姻与1919年离婚也是传记讨论的焦点。',
      ar: 'في 2 أغسطس 1939 وقّع رسالة صاغها سزيلارد للرئيس روزفلت محذرًا من قنبلة ألمانية، ووصفها لاحقًا بأنها خطأ دفعه إليه الخوف من ألمانيا. ويشير المؤرخون إلى أنه لم يشارك في صنع القنبلة.\n\nكما وضعته مواقفه السلمية والحقوقية تحت مراقبة مكتب التحقيقات الفيدرالي في ملف بلغ نحو 1800 صفحة، ويناقش المؤرخون أيضًا توترات زواجه من ميلفا ماريتش وطلاقهما عام 1919.',
      fr: 'Le 2 août 1939, il signa la lettre rédigée par Leo Szilard pour Roosevelt, qu’il regretta ensuite tout en rappelant la menace allemande ; les historiens soulignent qu’il ne participa pas à la bombe.\n\nSon pacifisme et ses prises de position civiques valurent à son dossier du FBI quelque 1 800 pages. Sa séparation d’avec Mileva Marić en 1919 reste également débattue.',
      pt: 'Em 2 de agosto de 1939 assinou a carta de Szilard a Roosevelt, que depois lamentou citando o medo da Alemanha; historiadores lembram que ele não participou da bomba.\n\nSeu pacifismo e ativismo geraram cerca de 1.800 páginas de arquivos no FBI. Seu casamento e divórcio de Mileva Marić em 1919 também são debatidos por biógrafos.',
      de: 'Am 2. August 1939 unterzeichnete er Szilards Brief an Roosevelt, den er später als Fehler bedauerte, begründet durch die Angst vor Deutschland; am Bombenbau wirkte er nicht mit.\n\nWegen seines Pazifismus und Engagements legte das FBI rund 1.800 Aktenseiten an. Auch die Ehe und Scheidung von Mileva Marić (1919) werden in Biografien kritisch beleuchtet.',
      ja: '1939年8月2日、シラード起草のルーズベルト宛て書簡に署名し、後にドイツへの恐れからだったと悔やみました。原爆開発には参加していません。\n\n平和主義や公民権運動のためFBIに約1,800ページの監視記録が残され、最初の妻ミレヴァ・マリッチとの離婚（1919年）も伝記で議論されます。',
      ko: '1939년 8월 2일 실라르드가 초안을 쓴 루스벨트 수신 서한에 서명했고, 훗날 독일의 위협 때문이었다며 후회했습니다. 폭탄 제작에는 참여하지 않았습니다.\n\n평화주의와 인권 옹호 활동으로 FBI 감시 문서 약 1,800쪽이 남았으며, 첫 아내 밀레바 마리치와의 결혼과 1919년 이혼도 전기에서 다뤄집니다.'
    },
    sources: [
      {
        title: 'Albert Einstein — Facts & Nobel Citation (1921)',
        authorOrOrg: 'NobelPrize.org',
        url: 'https://www.nobelprize.org/prizes/physics/1921/einstein/facts/',
        verifiedDate: '2026-12-31',
        note: {
          bn: '১৯২১ সালের নোবেল পুরস্কার (১৯২২ সালে প্রদত্ত) ও উদ্ধৃতি যাচাইকৃত।',
          en: 'Verified 1921 Nobel Prize (awarded 1922) and official photoelectric effect citation.'
        }
      },
      {
        title: 'Albert Einstein — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/Albert-Einstein',
        verifiedDate: '2026-12-31',
        note: {
          bn: 'শৈশবের কম্পাস, ১৯০৫ সালের গবেষণাপত্র, মিলেভা মারিচ ও জীবনকাল যাচাইকৃত।',
          en: 'Verified childhood compass, 1905 papers, Mileva Marić, and biography.'
        }
      }
    ]
  },

  'pers-apjadbul': {
    isLiving: false,
    openingHook: {
      bn: 'একটি মাত্র আসনের জন্য তাঁর স্বপ্ন ভেঙে গিয়েছিল। ভারতীয় বিমানবাহিনীতে পাইলট নেওয়ার পদ ছিল ৮টি, আর পরীক্ষায় তিনি হলেন ৯ম। সেই দিন তিনি জানতেন না, একদিন তাঁর নেতৃত্বে তৈরি রকেটই ভারতের উপগ্রহকে মহাকাশে পৌঁছে দেবে।',
      en: 'He missed his dream job by a single rank. The Indian Air Force had 8 pilot slots, and he finished 9th. Years later, a rocket project he led placed India’s satellite into orbit.',
      hi: 'एक ही स्थान से उनका सपना टूट गया था। वायुसेना में पायलट के 8 पद थे और वे 9वें स्थान पर रहे। बाद में उन्हीं के नेतृत्व वाले रॉकेट ने भारत के उपग्रह को अंतरिक्ष में पहुंचाया।',
      es: 'Perdió el trabajo de sus sueños por un solo puesto. Había 8 plazas de piloto en la Fuerza Aérea y quedó noveno. Años después, su cohete colocó el satélite indio en órbita.',
      ru: 'Он упустил мечту стать пилотом, заняв 9-е место при 8 вакансиях. Спустя годы ракета под его руководством вывела индийский спутник на орбиту.',
      zh: '他只差一个名额错失梦想——空军招8名飞行员，他考了第9名。多年后，他领导的火箭项目成功将印度卫星送入轨道。',
      ar: 'فقد حلم طفولته بفارق مرتبة واحدة، إذ كان هناك 8 مقاعد للطيارين وحل تاسعًا. وبعد سنوات وضع الصاروخ الذي قاده قمر الهند الصناعي في المدار.',
      fr: 'Il a raté son rêve pour une seule place : l’armée de l’air offrait 8 postes de pilote, il termina 9e. Des années plus tard, sa fusée plaça le satellite indien en orbite.',
      pt: 'Ele perdeu o sonho de ser piloto por uma única vaga: eram 8 posições e ficou em 9º lugar. Anos depois, seu foguete colocou o satélite indiano em órbita.',
      de: 'Nur ein einziger Platz fehlte ihm zum Traumberuf Pilot: Bei acht Stellen wurde er Neunter. Jahre später brachte eine von ihm geleitete Rakete Indiens Satelliten in den Orbit.',
      ja: 'たった1人の差でパイロットの夢は破れました。募集8名に対し彼は9位だったのです。しかし数年後、彼が率いたロケットがインドの衛星を軌道に乗せました。',
      ko: '단 한 자리 차이로 조종사의 꿈이 무너졌습니다. 모집 8명에 그는 9등이었습니다. 하지만 훗날 그가 이끈 로켓이 인도의 위성을 궤도에 올렸습니다.'
    },
    whyImportant: {
      bn: 'এ. পি. জে. আবদুল কালাম (১৯৩১–২০১৫) ছিলেন ভারতের মহাকাশ বিজ্ঞানী ও ১১তম রাষ্ট্রপতি। ভারতের নিজস্ব রকেট ও প্রতিরক্ষা প্রযুক্তি উন্নয়নে তিনি কাজ করেন। সহজ জীবন ও শিক্ষার্থীদের প্রতি আগ্রহের কারণে তিনি "জনগণের রাষ্ট্রপতি" নামে পরিচিত।',
      en: 'A. P. J. Abdul Kalam (1931–2015) was an Indian aerospace scientist and the 11th President of India (2002–2007). He played a central role in India’s satellite launch vehicle and missile programs and was widely called the "People’s President."',
      hi: 'ए. पी. जे. अब्दुल कलाम (1931–2015) भारत के अंतरिक्ष वैज्ञानिक और 11वें राष्ट्रपति (2002–2007) थे। सादे जीवन और विद्यार्थियों के प्रति जुड़ाव के कारण वे "जनता के राष्ट्रपति" कहलाए।',
      es: 'A. P. J. Abdul Kalam (1931–2015) fue científico aeroespacial y el 11.º presidente de la India (2002–2007). Lideró programas clave de cohetes y fue conocido como el "Presidente del Pueblo".',
      ru: 'А. П. Дж. Абдул Калам (1931–2015) — индийский учёный в области аэрокосмической техники и 11-й президент Индии (2002–2007), известный как «Народный президент».',
      zh: '阿卜杜勒·卡拉姆（1931–2015）是印度航天科学家和第11任总统（2002–2007）。因生活简朴且热爱与学生交流，他被称为“人民总统”。',
      ar: 'كان أ. ب. ج. عبد الكلام (1931–2015) عالم فضاء والرئيس الحادي عشر للهند (2002–2007)، واشتهر باسم "رئيس الشعب".',
      fr: 'A. P. J. Abdul Kalam (1931–2015) fut un scientifique aérospatial et le 11e président de l’Inde (2002–2007), surnommé le « Président du peuple ».',
      pt: 'A. P. J. Abdul Kalam (1931–2015) foi cientista aeroespacial e 11º presidente da Índia (2002–2007), conhecido como o "Presidente do Povo".',
      de: 'A. P. J. Abdul Kalam (1931–2015) war ein indischer Raumfahrtwissenschaftler und der 11. Präsident Indiens (2002–2007), bekannt als „Präsident des Volkes“.',
      ja: 'A・P・J・アブドゥル・カラム（1931–2015）はインドの航空宇宙科学者であり、第11代大統領（2002–2007）です。「国民の大統領」として親しまれました。',
      ko: 'A. P. J. 압둘 칼람(1931–2015)은 인도의 항공우주 과학자이자 제11대 대통령(2002–2007)으로, ‘국민의 대통령’으로 불렸습니다.'
    },
    lifeStory: {
      bn: '১৯৩১ সালের ১৫ অক্টোবর তামিলনাড়ুর রামেশ্বরমে সাধারণ এক পরিবারে তাঁর জন্ম। ছোটবেলায় পড়াশোনার পাশাপাশি তিনি খবরের কাগজ বিক্রি করতেন। পরে মাদ্রাজ ইনস্টিটিউট অব টেকনোলজিতে বিমান প্রকৌশল পড়েন।\n\nকর্মজীবনে তিনি ভারতের প্রতিরক্ষা গবেষণা সংস্থা ডিআরডিও এবং মহাকাশ সংস্থা ইসরোতে কাজ করেন। ১৯৭৯ সালের আগস্টে তাঁর নেতৃত্বে এসএলভি-৩ রকেটের প্রথম উৎক্ষেপণ ব্যর্থ হয়। কিন্তু ভুল শুধরে ১৯৮০ সালের ১৮ জুলাই রকেটটি সফলভাবে "রোহিণী" উপগ্রহকে মহাকাশে স্থাপন করে।\n\n১৯৮২ সালে তিনি ডিআরডিও-তে ফিরে আসেন এবং ১৯৮৩ সালে শুরু হওয়া সমন্বিত ক্ষেপণাস্ত্র উন্নয়ন কর্মসূচির নেতৃত্ব দেন। এই কর্মসূচির অধীনে ভারতের নিজস্ব প্রযুক্তিতে "পৃথ্বী" ও "অগ্নি" ক্ষেপণাস্ত্র তৈরি হয়। পাশাপাশি ১৯৯৮ সালের মে মাসে পোখরান-২ পারমাণবিক পরীক্ষায় তিনি প্রধান বৈজ্ঞানিক উপদেষ্টা হিসেবে সমন্বয়কের দায়িত্ব পালন করেন।\n\nমহাকাশ প্রযুক্তির ধারণা ব্যবহার করে তিনি চিকিৎসক ড. বি. সোমা রাজুর সাথে স্বল্পমূল্যের "কালাম-রাজু স্টেন্ট" (হৃদরোগীদের রক্তনালি খোলা রাখার নল) তৈরিতে যুক্ত ছিলেন; সূত্রভেদে এর সময়কাল ১৯৯৪ থেকে ১৯৯৮ সালের মধ্যে উল্লেখ করা হয়। পোলিও আক্রান্ত শিশুদের জন্য প্রায় ৩০০–৪০০ গ্রাম ওজনের হালকা কৃত্রিম পায়ের ব্রেস (ক্যালিপার) তৈরিতেও তিনি সহায়তা করেন।\n\n১৯৯৭ সালে তাঁকে ভারতের সর্বোচ্চ বেসামরিক সম্মাননা "ভারত রত্ন" দেওয়া হয়। ২০০২ থেকে ২০০৭ সাল পর্যন্ত তিনি ভারতের ১১তম রাষ্ট্রপতি ছিলেন। রাষ্ট্রপতি ভবন ছাড়ার পরও তিনি দেশজুড়ে অসংখ্য শিক্ষার্থীর সাথে কথা বলেছেন ও বই লিখেছেন। ২০১৫ সালের ২৭ জুলাই শিলংয়ের আইআইএম-এ বক্তব্য দেওয়ার সময় হৃদরোগে আক্রান্ত হয়ে তাঁর মৃত্যু হয়।',
      en: 'Born on 15 October 1931 in Rameswaram, Tamil Nadu, he sold newspapers as a boy before studying aeronautical engineering at the Madras Institute of Technology.\n\nHe worked with both DRDO and ISRO. After an early failure in 1979, his SLV-III rocket team placed India’s Rohini satellite into orbit on 18 July 1980. Returning to DRDO in 1982, he led the Integrated Guided Missile Development Programme launched in 1983, developing indigenous Prithvi and Agni missiles. In May 1998, he helped coordinate the Pokhran-II nuclear tests.\n\nHe also collaborated with cardiologist Dr. B. Soma Raju on the low-cost Kalam-Raju coronary stent (dated between 1994 and 1998 across sources) and helped create lightweight 300–400 gram leg braces for children with polio.\n\nHonored with the Bharat Ratna in 1997, he served as India’s 11th President from 2002 to 2007 and remained an active teacher. He suffered a fatal cardiac arrest while lecturing students at IIM Shillong on 27 July 2015.',
      hi: '15 अक्टूबर 1931 को रामेश्वरम में जन्मे कलाम ने बचपन में अखबार बेचे और विमानन अभियांत्रिकी पढ़ी। 1979 की विफलता के बाद 18 जुलाई 1980 को एसएलवी-3 ने रोहिणी उपग्रह को कक्षा में स्थापित किया। 1982 में डीआरडीओ लौटकर उन्होंने 1983 के समन्वित प्रक्षेपास्त्र कार्यक्रम (IGMDP) का नेतृत्व किया और पृथ्वी व अग्नि मिसाइलों का विकास आगे बढ़ाया। 1998 के पोखरण-2 परीक्षणों में भी उनकी प्रमुख भूमिका रही।\n\nउन्होंने कम कीमत वाले कलाम-राजू स्टेंट (1994–1998) और पोलियो बच्चों के लिए हल्के कैलिपर बनाने में सहयोग दिया। 1997 में भारत रत्न मिला, 2002–2007 तक राष्ट्रपति रहे और 27 जुलाई 2015 को शिलॉन्ग में व्याख्यान के दौरान उनका निधन हुआ।',
      es: 'Nació el 15 de octubre de 1931 en Rameswaram. Tras el fallo de 1979, su cohete SLV-III puso en órbita el satélite Rohini el 18 de julio de 1980. Al volver a DRDO en 1982 dirigió el programa de misiles guiados (1983), impulsando los sistemas Prithvi y Agni, y coordinó las pruebas de Pokhran-II en 1998.\n\nTambién colaboró en el stent Kalam-Raju (1994–1998) y férulas ligeras. Recibió el Bharat Ratna en 1997, fue presidente de 2002 a 2007 y falleció el 27 de julio de 2015 en una conferencia.',
      ru: 'Родился 15 октября 1931 года в Рамешвараме. После неудачи 1979 года ракета SLV-III вывела спутник Rohini на орбиту 18 июля 1980 года. Вернувшись в DRDO в 1982 году, он возглавил ракетную программу IGMDP (1983), курировал создание ракет «Притхви» и «Агни», а в 1998 году координировал испытания Покхран-II.\n\nТакже участвовал в создании стента Калам-Раджу и лёгких ортезов. В 1997 году получил Бхарат Ратна, был президентом в 2002–2007 гг. и умер 27 июля 2015 года во время лекции.',
      zh: '1931年10月15日生于拉梅什瓦勒姆。在1979年失败后，SLV-III火箭于1980年7月18日将罗希尼卫星送入轨道。1982年重返DRDO后，他领导1983年启动的导弹项目，推进“大地”与“烈火”导弹研发，并参与协调1998年波克兰二号核试验。\n\n他还参与低价心脏支架与轻便矫形器研发。1997年获印度国宝勋章，2002–2007年任总统，2015年7月27日讲学时去世。',
      ar: 'وُلد في 15 أكتوبر 1931 في راميشوارام. وبعد فشل 1979 أطلق الصاروخ SLV-III القمر روهيني في 18 يوليو 1980. وعاد إلى DRDO عام 1982 ليقود برنامج الصواريخ الموجهة (1983) وتطوير صواريخ بريثفي وأغني، وشارك في تنسيق تجارب بوخران-2 عام 1998.\n\nساهم أيضًا في دعامة كلام-راجو ودعامات خفيفة للأطفال. نال بهارات راتنا عام 1997 وكان رئيسًا للهند بين 2002 و2007 وتوفي في 27 يوليو 2015 أثناء محاضرة.',
      fr: 'Né le 15 octobre 1931 à Rameswaram, il lança le satellite Rohini avec la fusée SLV-III le 18 juillet 1980. Revenu à la DRDO en 1982, il dirigea le programme de missiles IGMDP (1983), supervisa Prithvi et Agni, et coordonna les essais de Pokhran-II en 1998.\n\nIl collabora aussi au stent Kalam-Raju et à des orthèses légères. Bharat Ratna en 1997, président de 2002 à 2007, il mourut le 27 juillet 2015 pendant une conférence.',
      pt: 'Nasceu em 15 de outubro de 1931 em Rameswaram. Após 1979, seu foguete SLV-III lançou o satélite Rohini em 18 de julho de 1980. Em 1982 voltou à DRDO e liderou o programa de mísseis IGMDP (1983), desenvolvendo Prithvi e Agni, além de coordenar Pokhran-II em 1998.\n\nTambém colaborou no stent Kalam-Raju e em órteses leves. Recebeu o Bharat Ratna em 1997, foi presidente (2002–2007) e morreu em 27 de julho de 2015.',
      de: 'Geboren am 15. Oktober 1931 in Rameswaram, brachte er 1980 den Satelliten Rohini ins All. 1982 kehrte er zur DRDO zurück, leitete ab 1983 das Raketenprogramm IGMDP (Prithvi und Agni) und koordinierte 1998 die Pokhran-II-Tests.\n\nEr wirkte am Kalam-Raju-Stent und leichten Orthesen mit. 1997 erhielt er den Bharat Ratna, war 2002–2007 Präsident und starb am 27. Juli 2015 bei einer Vorlesung.',
      ja: '1931年10月15日ラメシュワラム生まれ。1980年7月18日にSLV-IIIロケットで衛星ロヒニを軌道へ送りました。1982年にDRDOへ戻り、1983年開始のミサイル開発計画（IGMDP）でプリトヴィやアグニを牽引し、1998年のポカラン2核実験にも深く関わりました。\n\n低価格ステントや軽量装具の開発にも協力。1997年にバーラト・ラトナ賞、2002〜2007年に大統領を務め、2015年7月27日の講演中に死去。',
      ko: '1931년 10월 15일 라메슈와람에서 태어났습니다. 1980년 7월 18일 SLV-III 로켓으로 로히니 위성을 발사했고, 1982년 DRDO로 돌아와 1983년 시작된 통합유도미사일개발계획(IGMDP)을 이끌며 프리트비·아그니 미사일 개발과 1998년 포크란-2 실험을 주도했습니다.\n\n저가 스텐트와 경량 보조기 개발에도 참여했고 1997년 바라트 라트나를 받았습니다. 2002~2007년 대통령을 지낸 뒤 2015년 7월 27일 강연 중 별세했습니다.'
    },
    controversySummary: {
      bn: 'প্রমাণিত তথ্য হলো, ১৯৮০-এর দশকে অগ্নি ও পৃথ্বী ক্ষেপণাস্ত্র কর্মসূচি এবং ১৯৯৮ সালের মে মাসে পোখরান-২ ভূগর্ভস্থ পারমাণবিক পরীক্ষায় তিনি প্রধান সমন্বয়কের ভূমিকা রাখেন। সমর্থকদের মতে, বিদেশি প্রযুক্তি নিষেধাজ্ঞা ও সীমান্ত চাপের মুখে দেশের নিরাপত্তা এবং প্রযুক্তিতে স্বনির্ভরতার জন্য এটি জরুরি ছিল। অন্যদিকে আন্তর্জাতিক শান্তিবাদী সংগঠন ও দেশের ভেতরের কিছু অর্থনীতিবিদ ও সমালোচকের মতে, এতে দক্ষিণ এশিয়ায় অস্ত্র প্রতিযোগিতা বেড়েছে এবং দারিদ্র্য বিমোচন ও শিক্ষার বদলে বিপুল অর্থ প্রতিরক্ষা খাতে খরচ হয়েছে।',
      en: 'As a documented fact, Kalam led India’s 1980s missile development and coordinated the May 1998 Pokhran-II nuclear tests. Supporters argued that indigenous deterrence was essential for national security and self-reliance amid foreign technology embargoes. Critics—including international peace groups and some domestic commentators—warned it fueled a regional arms race and diverted funds from poverty relief and public welfare.',
      hi: '1980 के दशक के मिसाइल कार्यक्रम और मई 1998 के पोखरण-2 परमाणु परीक्षण में वे मुख्य समन्वयक रहे। समर्थकों ने विदेशी प्रतिबंधों के बीच सुरक्षा और आत्मनिर्भरता को जरूरी बताया, जबकि शांति संगठनों व कई आलोचकों ने क्षेत्रीय हथियार दौड़ और जनकल्याण के बजाय रक्षा खर्च बढ़ने की चिंता जताई।',
      es: 'Dirigió los misiles de los años 80 y coordinó Pokhran-II en mayo de 1998. Sus defensores destacan la seguridad y autosuficiencia ante embargos; sus críticos advierten sobre una carrera armamentista y el gasto militar frente al bienestar social.',
      ru: 'Он руководил ракетной программой 1980-х и координировал испытания Покхран-II в 1998 году. Сторонники подчеркивают безопасность и технологическую независимость, а критики указывают на риск гонки вооружений и отвлечение средств от социальных нужд.',
      zh: '他主导了20世纪80年代导弹计划并协调1998年波克兰二号核试验。支持者认为在技术封锁下这关乎安全与自主；批评者则指出其加剧地区军备竞赛并挤占民生预算。',
      ar: 'قاد برنامج الصواريخ في الثمانينيات ونسق تجارب بوخران-2 النووية عام 1998. يرى المؤيدون أنها عززت الأمن والاعتماد على الذات رغم الحظر، بينما انتقدتها جهات سلمية لزيادة سباق التسلح وتكاليف الدفاع على حساب الرفاه.',
      fr: 'Il dirigea le programme de missiles et coordonna Pokhran-II en 1998. Ses partisans invoquent la sécurité et l’autonomie face aux embargos ; ses critiques dénoncent une course aux armements et le coût au détriment du social.',
      pt: 'Liderou mísseis nos anos 80 e coordenou Pokhran-II em 1998. Apoiadores defendem segurança e autonomia tecnológica; críticos apontam corrida armamentista e desvio de recursos sociais.',
      de: 'Er leitete das Raketenprogramm der 1980er und koordinierte 1998 Pokhran-II. Befürworter verweisen auf Sicherheit und Unabhängigkeit bei Embargos; Kritiker bemängeln Wettrüsten und hohe Rüstungskosten.',
      ja: '1980年代のミサイル開発と1998年のポカラン2核実験を牽引しました。支持者は技術禁輸下での安全保障と自立を評価し、批判派は軍拡競争や福祉予算圧迫を懸念しました。',
      ko: '1980년대 미사일 개발과 1998년 포크란-2 핵실험을 주도했습니다. 지지자들은 기술 제재 속 안보와 자립을 강조했고, 비판론자들은 지역 군비 경쟁과 복지 예산 부담을 지적했습니다.'
    },
    sources: [
      {
        title: 'A. P. J. Abdul Kalam — Biography',
        authorOrOrg: 'Encyclopædia Britannica',
        url: 'https://www.britannica.com/biography/A-P-J-Abdul-Kalam',
        verifiedDate: '2026-12-31',
        note: {
          bn: 'জীবনকাল, ইসরো, ডিআরডিও, অগ্নি-পৃথ্বী ও পোখরান-২ (১৯৯৮) যাচাইকৃত।',
          en: 'Verified biography, ISRO/DRDO missile leadership, Pokhran-II (1998), and presidency.'
        }
      },
      {
        title: 'A. P. J. Abdul Kalam — Archival Overview',
        authorOrOrg: 'Wikipedia',
        url: 'https://en.wikipedia.org/wiki/A._P._J._Abdul_Kalam',
        verifiedDate: '2026-12-31',
        note: {
          bn: 'এসএলভি-৩ (১৯৮০), আইজিএমডিপি ও ২০০২–২০০৭ রাষ্ট্রপতিত্ব যাচাইকৃত।',
          en: 'Cross-checked SLV-III (1980), IGMDP (1983), and 2002–2007 presidency.'
        }
      }
    ]
  },

  // Explicit isLiving flags for historical personalities missing the boolean on their base profiles
  'pers-ibn-sina': { isLiving: false },
  'pers-galileo': { isLiving: false },
  'pers-newton': { isLiving: false },
  'pers-darwin': { isLiving: false },
  'pers-marie-curie': { isLiving: false },
  'pers-nikola-tesla': { isLiving: false },
  'pers-socrates': { isLiving: false },
  'pers-plato': { isLiving: false },
  'pers-aristotle': { isLiving: false },
  'pers-confucius': { isLiving: false },
  'pers-ibn-khaldun': { isLiving: false },
  'pers-rumi': { isLiving: false },
  'pers-shakespeare': { isLiving: false },
  'pers-ashoka': { isLiving: false },
  'pers-alexander': { isLiving: false },
  'pers-julius-caesar': { isLiving: false },
  'pers-genghis-khan': { isLiving: false },
  'pers-lincoln': { isLiving: false },
  'pers-gandhi': { isLiving: false },
  'pers-mandela': { isLiving: false },
  'pers-mother-teresa': { isLiving: false },
  'pers-da-vinci': { isLiving: false },
  'pers-muhammad': { isLiving: false },
  'pers-moses': { isLiving: false },
  'pers-jesus': { isLiving: false },
  'pers-buddha': { isLiving: false },
  'pers-mansa-musa': { isLiving: false },
  'pers-rockefeller': { isLiving: false },
  'pers-carnegie': { isLiving: false },
  'pers-laozi': { isLiving: false },
  'pers-sun-tzu': { isLiving: false },
  'pers-zoroaster': { isLiving: false },
  'pers-chanakya': { isLiving: false }
};
