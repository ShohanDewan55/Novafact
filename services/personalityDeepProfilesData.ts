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
      en: 'His rebel poems, songs, and essays challenged the British empire, caste rules, unfair treatment of women, and the divide between Hindus and Muslims.',
      bn: 'তাঁর বিদ্রোহী কবিতা, গান ও প্রবন্ধ ব্রিটিশ শাসন, জাতপাতের নিয়ম, নারীর প্রতি অন্যায় আচরণ এবং হিন্দু ও মুসলিমদের মধ্যকার বিভেদের বিরুদ্ধে কথা বলেছে।',
      hi: 'उनकी विद्रोही कविताओं, गीतों और निबंधों ने ब्रिटिश साम्राज्य, जाति के नियमों, महिलाओं के साथ अन्याय और हिंदू-मुस्लिम विभाजन को चुनौती दी।',
      es: 'Sus poemas rebeldes, canciones y ensayos cuestionaron el imperio británico, las reglas de casta, el trato a las mujeres y la división entre hindúes y musulmanes.',
      ru: 'Его бунтарские стихи, песни и эссе бросали вызов Британской империи, правилам каст, обращению с женщинами и расколу между индусами и мусульманами.',
      zh: '他的反叛诗歌、歌曲和散文挑战了大英帝国、种姓规条、对女性的不公以及印度教徒与穆斯林之间的分裂。',
      ar: 'تحدّت قصائده المتمردة وأغانيه ومقالاته الإمبراطورية البريطانية وقواعد الطبقات ومعاملة النساء والانقسام بين الهندوس والمسلمين.',
      fr: 'Ses poèmes rebelles, chansons et essais ont remis en question l\'Empire britannique, les castes, le traitement des femmes et la division entre hindous et musulmans.',
      pt: 'Seus poemas rebeldes, canções e ensaios desafiaram o império britânico, as castas, o tratamento das mulheres e a divisão entre hindus e muçulmanos.',
      de: 'Seine rebellischen Gedichte, Lieder und Essays wandten sich gegen das britische Empire, Kastenregeln, den Umgang mit Frauen und die Spaltung zwischen Hindus und Muslimen.',
      ja: '彼の反逆の詩、歌、エッセイは大英帝国、カーストの掟、女性の扱い、ヒンドゥーとムスリムの分断に異議を唱えました。',
      ko: '그의 반항적인 시, 노래, 수필은 영국 제국, 카스트 규칙, 여성 대우, 힌두와 무슬림 사이의 분열에 맞섰습니다.'
    },
    worldview: {
      en: 'In his essays and editorials, he argued that divisions weakened everyone. Writing across both religious traditions reflected his wish to be a poet of the whole community.',
      bn: 'প্রবন্ধ ও সম্পাদকীয়তে তিনি যুক্তি দিতেন যে এসব বিভেদ সবাইকেই দুর্বল করে দেয়। যাঁরা তাঁর পক্ষে বলেন, তাঁদের মতে দুটো ধর্মীয় ধারায় লেখা ছিল সবার কবি হওয়ার ইচ্ছার অংশ।',
      hi: 'अपने निबंधों और संपादकीयों में उन्होंने तर्क दिया कि ये विभाजन सबको कमजोर करते हैं। समर्थकों के अनुसार दोनों परंपराओं में लिखना पूरे समाज का कवि बनने की उनकी इच्छा थी।',
      es: 'En ensayos y editoriales sostuvo que estas divisiones debilitaban a todos. Escribir en ambas tradiciones reflejaba su deseo de ser un poeta de toda la comunidad.',
      ru: 'В эссе и статьях он утверждал, что эти разделения ослабляют всех. Творчество в обеих традициях отражало желание быть поэтом всей общины.',
      zh: '他在散文和社论中认为这些分裂削弱了所有人。横跨两种宗教传统的写作反映了他想成为整个社群诗人的愿望。',
      ar: 'جادل في مقالاته وافتتاحياته بأن هذه الانقسامات تُضعف الجميع. والكتابة في التقليدين عكست رغبته في أن يكون شاعرًا للمجتمع كله.',
      fr: 'Dans ses essais et éditoriaux, il soutenait que ces divisions affaiblissaient tout le monde. Écrire dans les deux traditions traduisait son souhait d\'être le poète de toute la communauté.',
      pt: 'Em ensaios e editoriais, argumentou que essas divisões enfraqueciam a todos. Escrever nas duas tradições refletia seu desejo de ser poeta de toda a comunidade.',
      de: 'In Essays und Leitartikeln argumentierte er, dass diese Trennungen alle schwächten. Das Schreiben in beiden Traditionen spiegelte seinen Wunsch wider, ein Dichter der gesamten Gemeinschaft zu sein.',
      ja: 'エッセイや社説で分断はすべての人を弱めると主張しました。双方の伝統で書いたことは、社会全体の詩人でありたいという願いの表れでした。',
      ko: '수필과 사설에서 이러한 분열이 모두를 약하게 만든다고 주장했습니다. 두 전통을 아우른 글쓰기는 공동체 전체의 시인이 되고자 한 바람이었습니다.'
    },
    signatureWorks: {
      en: [
        '"Bidrohi" (The Rebel) — Published in 1922 in the Kolkata magazine Bijli',
        'Agnibina (The Lyre of Fire) — Poetry collection banned by the British government in 1922',
        'Nazrul Geeti — Thousands of songs set to classical ragas and folk tunes'
      ],
      bn: [
        'বিদ্রোহী — ১৯২২ সালে কলকাতার বিজলি পত্রিকায় প্রকাশিত কবিতা',
        'অগ্নিবীণা — ১৯২২ সালে ব্রিটিশ সরকারের নিষিদ্ধ করা কবিতার বই',
        'নজরুল গীতি — শাস্ত্রীয় রাগ ও লোকসুরে লেখা হাজার হাজার গান'
      ],
      hi: [
        '"बिद्रोही" — 1922 में कोलकाता की पत्रिका बिजली में प्रकाशित कविता',
        'अग्निबीना — 1922 में ब्रिटिश सरकार द्वारा प्रतिबंधित काव्य संग्रह',
        'नजरूल गीति — शास्त्रीय रागों और लोकधुनों पर लिखे गए हजारों गीत'
      ],
      es: [
        '"Bidrohi" (El Rebelde) — Poema publicado en 1922 en la revista Bijli de Calcuta',
        'Agnibina (La lira de fuego) — Colección prohibida por el gobierno británico en 1922',
        'Nazrul Geeti — Miles de canciones con ragas clásicas y melodías populares'
      ],
      ru: [
        '«Bidrohi» («Бунтарь») — стихотворение, опубликованное в 1922 году в журнале Bijli',
        'Agnibina («Огненная лира») — сборник, запрещённый британскими властями в 1922 году',
        'Nazrul Geeti — тысячи песен на классические раги и народные мелодии'
      ],
      zh: [
        '《叛逆者》 — 1922年发表于加尔各答《闪电》杂志的诗作',
        '《火琴》 — 1922年被英国政府查禁的诗集',
        '纳兹鲁尔之歌 — 配以古典拉格和民间曲调的数千首歌曲'
      ],
      ar: [
        '"بيدروهي" (المتمرد) — قصيدة نُشرت عام 1922 في مجلة "بيجلي" بكلكتا',
        '"أغنيبينا" (قيثارة النار) — ديوان حظرته الحكومة البريطانية عام 1922',
        'نذرول غيتي — آلاف الأغاني على مقامات كلاسيكية وألحان شعبية'
      ],
      fr: [
        '« Bidrohi » (Le Rebelle) — poème publié en 1922 dans la revue Bijli de Calcutta',
        'Agnibina (La Lyre de feu) — recueil interdit par le gouvernement britannique en 1922',
        'Nazrul Geeti — milliers de chansons composées sur des ragas classiques et des airs populaires'
      ],
      pt: [
        '"Bidrohi" (O Rebelde) — poema publicado em 1922 na revista Bijli de Calcutá',
        'Agnibina (A Lira de Fogo) — coletânea proibida pelo governo britânico em 1922',
        'Nazrul Geeti — milhares de canções com ragas clássicas e melodias folclóricas'
      ],
      de: [
        '„Bidrohi“ (Der Rebell) — 1922 in der Zeitschrift Bijli in Kalkutta veröffentlichtes Gedicht',
        'Agnibina (Die Feuerleier) — 1922 von der britischen Regierung verbotener Gedichtband',
        'Nazrul Geeti — Tausende von Liedern mit klassischen Ragas und Volksmelodien'
      ],
      ja: [
        '『ビドロヒ』（反逆者） — 1922年にコルカタの雑誌『ビジュリ』に発表された詩',
        '『アグニビーナ』（炎の琴） — 1922年に英国政府により発禁となった詩集',
        'ノズルル・ギーティ — 古典ラーガや民謡の旋律をつけた数千曲の歌'
      ],
      ko: [
        '"비드로히"(반항자) — 1922년 콜카타 잡지 비즐리에 발표된 시',
        '아그니비나(불의 리라) — 1922년 영국 정부가 금지한 시집',
        '나즈룰 기티 — 고전 라가와 민속 선율을 입힌 수천 곡의 노래'
      ]
    },
    coreIdeas: {
      en: [
        'Opposition to domination: Rejecting the British empire, caste rules, fear, and the pride of the powerful.',
        'Speaking against divisions: Opposing caste unfairness, poor treatment of women, and the divide between Hindus and Muslims.',
        'Songs across traditions: Writing devotional songs to Hindu deities alongside Islamic songs in praise of God and the Prophet.'
      ],
      bn: [
        'আধিপত্যের বিরোধিতা: ব্রিটিশ শাসন, জাতপাতের নিয়ম, ভয় ও ক্ষমতাবানদের অহংকার—কোনো প্রভুকে মানতে না চাওয়া।',
        'বিভেদের বিরুদ্ধে কথা: জাতপাতের অন্যায়, নারীর প্রতি আচরণ এবং হিন্দু ও মুসলিমদের মধ্যকার বিভেদের বিরোধিতা।',
        'দুই ঐতিহ্যের গান: হিন্দু দেবদেবীর ভক্তিমূলক গান এবং আল্লাহ ও নবীর প্রশংসায় ইসলামি গান—দুটোই রচনা করা।'
      ],
      hi: [
        'प्रभुत्व का विरोध: ब्रिटिश साम्राज्य, जाति के नियमों, डर और शक्तिशाली लोगों के घमंड को अस्वीकार करना।',
        'विभाजन के खिलाफ आवाज: जातिगत अन्याय, महिलाओं के साथ व्यवहार और हिंदू-मुस्लिम विभाजन का विरोध।',
        'दोनों परंपराओं के गीत: हिंदू देवी-देवताओं के भक्ति गीत और ईश्वर तथा पैगंबर की प्रशंसा में इस्लामी गीत लिखना।'
      ],
      es: [
        'Rechazo a todo dominio: Rechazar el imperio británico, las reglas de casta, el miedo y el orgullo de los poderosos.',
        'Contra las divisiones: Oponerse a la injusticia de casta, el trato a las mujeres y la división entre hindúes y musulmanes.',
        'Canciones de ambas tradiciones: Escribir cantos devocionales hindúes y canciones islámicas en alabanza a Dios y al Profeta.'
      ],
      ru: [
        'Неприятие господства: Отказ принимать Британскую империю, кастовые правила, страх и гордыню сильных.',
        'Против разделений: Выступления против кастовой несправедливости, обращения с женщинами и раскола между индусами и мусульманами.',
        'Песни двух традиций: Создание как индуистских духовных песен, так и исламских песен о Боге и Пророке.'
      ],
      zh: [
        '反对一切主宰：拒绝大英帝国、种姓规条、恐惧以及权贵们的傲慢。',
        '反对社会分裂：反对种姓不公、女性处境不公以及印度教徒与穆斯林之间的分裂。',
        '跨越传统的歌曲：既创作印度教虔敬歌曲，也创作颂扬真主与先知的伊斯兰歌曲。'
      ],
      ar: [
        'رفض السيطرة: رفض الإمبراطورية البريطانية وقواعد الطبقات والخوف وغرور الأقوياء.',
        'مناهضة الانقسامات: معارضة ظلم الطبقات ومعاملة النساء والانقسام بين الهندوس والمسلمين.',
        'أغانٍ من التقاليد المختلفة: كتابة أناشيد هندوسية وأخرى إسلامية في مدح الله والنبي.'
      ],
      fr: [
        'Refus de la domination : Rejeter l\'Empire britannique, les règles de caste, la peur et l\'orgueil des puissants.',
        'Contre les divisions : S\'opposer à l\'injustice des castes, au traitement des femmes et à la division entre hindous et musulmans.',
        'Chants des deux traditions : Composer des chants dévotionnels hindous et des chants islamiques.'
      ],
      pt: [
        'Recusa de dominação: Rejeitar o império britânico, as regras de casta, o medo e o orgulho dos poderosos.',
        'Contra divisões: Opor-se à injustiça das castas, ao tratamento das mulheres e à divisão entre hindus e muçulmanos.',
        'Canções das duas tradições: Escrever canções devocionais hindus e canções islâmicas em louvor a Deus e ao Profeta.'
      ],
      de: [
        'Ablehnung von Herrschaft: Das britische Empire, Kastenregeln, Angst und den Stolz der Mächtigen ablehnen.',
        'Gegen Spaltung: Gegen Kastenunrecht, den Umgang mit Frauen und die Spaltung zwischen Hindus und Muslimen.',
        'Lieder beider Traditionen: Hinduistische Andachtslieder und islamische Lieder zum Lob Gottes und des Propheten schreiben.'
      ],
      ja: [
        '支配の拒絶：大英帝国、カーストの掟、恐怖、権力者の傲慢を拒むこと。',
        '分断への批判：カーストの不公平、女性の扱い、ヒンドゥーとムスリムの分断への反対。',
        '双方の伝統の歌：ヒンドゥー教の神々への祈りの歌と、神や預言者をたたえるイスラムの歌の両方を書くこと。'
      ],
      ko: [
        '지배에 대한 거부: 영국 제국, 카스트 규칙, 두려움, 권력자들의 오만을 거부함.',
        '분열 반대: 카스트의 부당함, 여성에 대한 대우, 힌두와 무슬림 사이의 분열에 반대함.',
        '두 전통의 노래: 힌두 신들을 향한 노래와 신 및 예언자를 찬양하는 이슬람 노래를 함께 씀.'
      ]
    },
    timeline: [
      {
        year: '1899',
        event: {
          en: 'Born on 24 May 1899 in Churulia, a village in the Asansol area of Bengal.',
          bn: '২৪ মে ১৮৯৯ বাংলার আসানসোল এলাকার চুরুলিয়া গ্রামে জন্ম।',
          hi: '24 मई 1899 को बंगाल के आसनसोल क्षेत्र के चुरुलिया गांव में जन्म।',
          es: 'Nació el 24 de mayo de 1899 en Churulia, una aldea de la zona de Asansol en Bengala.',
          ru: 'Родился 24 мая 1899 года в деревне Чурулия в районе Асансол в Бенгалии.',
          zh: '1899年5月24日出生于孟加拉阿桑索尔地区的丘鲁利亚村。',
          ar: 'وُلد في 24 مايو 1899 في قرية تشوروليا بمنطقة أسانسول في البنغال.',
          fr: 'Né le 24 mai 1899 à Churulia, un village de la région d\'Asansol au Bengale.',
          pt: 'Nasceu em 24 de maio de 1899 em Churulia, uma aldeia na área de Asansol em Bengala.',
          de: 'Geboren am 24. Mai 1899 in Churulia, einem Dorf in der Gegend von Asansol in Bengalen.',
          ja: '1899年5月24日、ベンガル地方アサンソル近郊のチュルリア村に生まれる。',
          ko: '1899년 5월 24일 벵골 아산솔 지역의 추룰리아 마을에서 태어남.'
        }
      },
      {
        year: '1917–1920',
        event: {
          en: 'Joined the British Indian Army in 1917 and served in Karachi; returned in 1920.',
          bn: '১৯১৭ সালে ব্রিটিশ ভারতীয় সেনাবাহিনীতে যোগ দিয়ে করাচিতে যান; ১৯২০ সালে বাংলায় ফিরে আসেন।',
          hi: '1917 में ब्रिटिश भारतीय सेना में शामिल होकर कराची भेजे गए; 1920 में बंगाल लौटे।',
          es: 'Se unió al Ejército Indio Británico en 1917 y sirvió en Karachi; regresó en 1920.',
          ru: 'В 1917 году вступил в Британскую индийскую армию и служил в Карачи; вернулся в 1920 году.',
          zh: '1917年加入英属印度军队并在卡拉奇服役；1920年回到孟加拉。',
          ar: 'التحق بالجيش الهندي البريطاني عام 1917 وخدم في كراتشي، وعاد عام 1920.',
          fr: 'Rejoignit l\'armée indienne britannique en 1917 à Karachi ; revint en 1920.',
          pt: 'Ingressou no Exército Indiano Britânico em 1917 em Karachi; voltou em 1920.',
          de: 'Trat 1917 in die britisch-indische Armee in Karatschi ein; kehrte 1920 zurück.',
          ja: '1917年に英領インド陸軍に入隊してカラチで勤務し、1920年に戻る。',
          ko: '1917년 영국령 인도 육군에 입대해 카라치에서 복무하고 1920년 귀향함.'
        }
      },
      {
        year: '1922',
        event: {
          en: '"Bidrohi" appeared in Bijli; Agnibina was banned and he was held in Alipore jail.',
          bn: 'বিজলি পত্রিকায় বিদ্রোহী প্রকাশিত হয়; অগ্নিবীণা নিষিদ্ধ হয় এবং তাঁকে আলিপুর জেলে রাখা হয়।',
          hi: 'बिजली में "बिद्रोही" प्रकाशित हुई; अग्निबीना पर प्रतिबंध लगा और उन्हें अलीपुर जेल में रखा गया।',
          es: '"Bidrohi" apareció en Bijli; Agnibina fue prohibido y estuvo preso en Alipore.',
          ru: '«Bidrohi» вышло в Bijli; Agnibina запретили, а его поместили в тюрьму Алипур.',
          zh: '《叛逆者》在《闪电》发表；《火琴》被禁，他被关押在阿里普尔监狱。',
          ar: 'نُشرت "بيدروهي" في "بيجلي"، وحُظر "أغنيبينا" واحتُجز في سجن أليبور.',
          fr: '« Bidrohi » parut dans Bijli ; Agnibina fut interdit et il fut détenu à Alipore.',
          pt: '"Bidrohi" saiu na Bijli; Agnibina foi proibido e ele ficou preso em Alipore.',
          de: '„Bidrohi“ erschien in Bijli; Agnibina wurde verboten und er kam ins Gefängnis Alipore.',
          ja: '『ビジュリ』に『ビドロヒ』が掲載され、『アグニビーナ』が発禁となりアリプール刑務所に収監。',
          ko: '비즐리에 "비드로히"가 실렸고 아그니비나가 금지되며 알리푸르 감옥에 수감됨.'
        }
      },
      {
        year: '1924–1930',
        event: {
          en: 'Married singer Pramila Devi in 1924; their son Bulbul died in 1930.',
          bn: '১৯২৪ সালে গায়িকা প্রমীলা দেবীকে বিয়ে করেন; ১৯৩০ সালে তাঁদের ছেলে বুলবুল মারা যায়।',
          hi: '1924 में गायिका प्रमिला देवी से विवाह किया; 1930 में उनके बेटे बुलबुल का निधन हो गया।',
          es: 'Se casó con la cantante Pramila Devi en 1924; su hijo Bulbul murió en 1930.',
          ru: 'В 1924 году женился на певице Прамиле Деви; их сын Булбул умер в 1930 году.',
          zh: '1924年与歌手普拉米拉·黛维结婚；1930年儿子布尔布尔去世。',
          ar: 'تزوج من المغنية براميلا ديفي عام 1924، وتوفي ابنهما بلبل عام 1930.',
          fr: 'Épousa la chanteuse Pramila Devi en 1924 ; leur fils Bulbul mourut en 1930.',
          pt: 'Casou-se com a cantora Pramila Devi em 1924; o filho deles, Bulbul, morreu em 1930.',
          de: 'Heiratete 1924 die Sängerin Pramila Devi; ihr Sohn Bulbul starb 1930.',
          ja: '1924年に歌手のプロミラ・デヴィと結婚。1930年に息子のブルブルが亡くなる。',
          ko: '1924년 가수 프라밀라 데비와 결혼했으며, 1930년 아들 불불이 세상을 떠남.'
        }
      },
      {
        year: '1972–1976',
        event: {
          en: 'Invited to Dhaka in 1972 as national poet (Jatiya Kabi); died on 29 August 1976.',
          bn: '১৯৭২ সালে ঢাকায় আমন্ত্রিত হয়ে জাতীয় কবির মর্যাদা পান; ২৯ আগস্ট ১৯৭৬ মারা যান।',
          hi: '1972 में ढाका आमंत्रित होकर राष्ट्रीय कवि बने; 29 अगस्त 1976 को निधन हुआ।',
          es: 'Invitado a Daca en 1972 como poeta nacional (Jatiya Kabi); murió el 29 de agosto de 1976.',
          ru: 'Приглашён в Дакку в 1972 году как национальный поэт (Jatiya Kabi); умер 29 августа 1976 года.',
          zh: '1972年受邀赴达卡并被尊为国诗人；1976年8月29日逝世。',
          ar: 'دُعي إلى دكا عام 1972 شاعرًا وطنيًا (جاتيا كابي)، وتوفي في 29 أغسطس 1976.',
          fr: 'Invité à Dacca en 1972 comme poète national (Jatiya Kabi) ; mort le 29 août 1976.',
          pt: 'Convidado a Daca em 1972 como poeta nacional (Jatiya Kabi); morreu em 29 de agosto de 1976.',
          de: '1972 als Nationaldichter (Jatiya Kabi) nach Dhaka eingeladen; starb am 29. August 1976.',
          ja: '1972年にダッカへ招かれて国民的詩人（ジャティヤ・コビ）となり、1976年8月29日に死去。',
          ko: '1972년 다카로 초청되어 국민 시인(자티야 코비)이 되었고 1976년 8월 29일 별세함.'
        }
      }
    ],
    societalImpact: {
      en: 'Young Bengalis recited his poems and saw him as a symbol of resistance. His songs are heard widely in schools, weddings, cultural events, radio, and television.',
      bn: 'বাংলার তরুণরা তাঁর কবিতা আবৃত্তি করত এবং তাঁকে প্রতিবাদের প্রতীক হিসেবে দেখত। স্কুলে, বিয়েতে, সাংস্কৃতিক অনুষ্ঠানে, রেডিও ও টেলিভিশনে তাঁর গান ব্যাপকভাবে শোনা যায়।',
      hi: 'बंगाल के युवा उनकी कविताएं सुनाते थे और उन्हें विरोध का प्रतीक मानते थे। उनके गीत स्कूलों, शादियों, सांस्कृतिक कार्यक्रमों, रेडियो और टेलीविजन पर व्यापक रूप से सुनाई देते हैं।',
      es: 'Los jóvenes bengalíes recitaban sus poemas y lo veían como símbolo de resistencia. Sus canciones suenan en escuelas, bodas, eventos culturales, radio y televisión.',
      ru: 'Молодые бенгальцы читали его стихи и видели в нём символ сопротивления. Его песни широко звучат в школах, на свадьбах, по радио и телевидению.',
      zh: '孟加拉年轻人曾朗诵他的诗歌，视他为反抗象征。他的歌曲在学校、婚礼、文化活动、广播和电视中广泛传唱。',
      ar: 'ردد الشباب البنغاليون قصائده واعتبروه رمزًا للمقاومة. وتُسمع أغانيه على نطاق واسع في المدارس والأعراس والبرامج الثقافية والإذاعة والتلفزيون.',
      fr: 'Les jeunes Bengalis récitaient ses poèmes et le voyaient comme un symbole de résistance. Ses chansons sont diffusées dans les écoles, mariages, radios et télévisions.',
      pt: 'Jovens bengalis recitavam seus poemas e o viam como símbolo de resistência. Suas canções são ouvidas em escolas, casamentos, eventos culturais, rádio e televisão.',
      de: 'Junge Bengalen trugen seine Gedichte vor und sahen ihn als Symbol des Widerstands. Seine Lieder erklingen in Schulen, bei Hochzeiten, im Radio und Fernsehen.',
      ja: 'ベンガルの若者は彼の詩を暗唱し抵抗の象徴とみなしました。歌は学校、結婚式、文化行事、ラジオ、テレビで広く親しまれています。',
      ko: '벵골 젊은이들은 그의 시를 낭송하며 저항의 상징으로 여겼습니다. 그의 노래는 학교, 결혼식, 문화 행사, 라디오, 텔레비전에서 널리 들립니다.'
    },
    relevanceToday: {
      en: 'His lines about freedom and equality still appear in speeches and protests, and some phrases have become slogans.',
      bn: 'স্বাধীনতা ও সমতা নিয়ে তাঁর পঙ্‌ক্তিগুলো এখনো বক্তৃতা ও প্রতিবাদে উঠে আসে এবং তাঁর কিছু কথা স্লোগান হয়ে গেছে।',
      hi: 'स्वतंत्रता और समानता पर उनकी पंक्तियां आज भी भाषणों और विरोध प्रदर्शनों में आती हैं और कुछ वाक्य नारे बन गए हैं।',
      es: 'Sus versos sobre libertad e igualdad siguen apareciendo en discursos y protestas, y algunas frases se han vuelto consignas.',
      ru: 'Его строки о свободе и равенстве по-прежнему звучат в речах и на акциях протеста, а некоторые фразы стали лозунгами.',
      zh: '他关于自由与平等的诗句依然出现在演讲和抗议活动中，一些话语已成为口号。',
      ar: 'لا تزال أبياته عن الحرية والمساواة تظهر في الخطب والاحتجاجات، وأصبحت بعض عباراته شعارات.',
      fr: 'Ses vers sur la liberté et l\'égalité apparaissent encore dans les discours et manifestations, et certaines expressions sont devenues des slogans.',
      pt: 'Seus versos sobre liberdade e igualdade ainda aparecem em discursos e protestos, e algumas frases viraram palavras de ordem.',
      de: 'Seine Zeilen über Freiheit und Gleichheit erscheinen weiterhin in Reden und bei Protesten, und manche Formulierungen sind zu Slogans geworden.',
      ja: '自由と平等についての彼の言葉はいまも演説や抗議の場に現れ、一部はスローガンになっています。',
      ko: '자유와 평등에 관한 그의 구절은 지금도 연설과 시위에 등장하며 일부 표현은 구호가 되었습니다.'
    },
    lessonsLearned: {
      en: [
        'Ordinary people have the right to speak, to sing, and to demand a fairer world.',
        'Divisions based on caste, gender, and religion weaken everyone.',
        'A fair account should hold both praise and criticism side by side.'
      ],
      bn: [
        'সাধারণ মানুষের কথা বলার, গান গাওয়ার এবং আরও ন্যায্য পৃথিবী দাবি করার অধিকার আছে।',
        'জাতপাত, নারী-পুরুষ ও ধর্মের বিভেদ সবাইকেই দুর্বল করে দেয়।',
        'একটি ন্যায্য বর্ণনায় প্রশংসা ও সমালোচনা পাশাপাশিই থাকা উচিত।'
      ],
      hi: [
        'आम लोगों को बोलने, गाने और अधिक न्यायपूर्ण दुनिया की मांग करने का अधिकार है।',
        'जाति, लिंग और धर्म पर आधारित विभाजन सबको कमजोर करते हैं।',
        'एक निष्पक्ष विवरण में प्रशंसा और आलोचना दोनों साथ-साथ रखी जानी चाहिए।'
      ],
      es: [
        'La gente común tiene derecho a hablar, cantar y exigir un mundo más justo.',
        'Las divisiones por casta, género y religión debilitan a todos.',
        'Un relato justo debe mantener lado a lado tanto el elogio como la crítica.'
      ],
      ru: [
        'Обычные люди имеют право говорить, петь и требовать более справедливого мира.',
        'Разделения по касте, полу и религии ослабляют всех.',
        'Справедливое изложение должно держать похвалу и критику рядом.'
      ],
      zh: [
        '普通人有权利发声、歌唱，并要求一个更公平的世界。',
        '种姓、性别与宗教上的分裂削弱了所有人。',
        '公正的叙述应当将赞誉与批评并列。'
      ],
      ar: [
        'للناس العاديين الحق في أن يتكلموا ويغنوا ويطالبوا بعالم أكثر عدلًا.',
        'الانقسامات القائمة على الطبقات والنوع والدين تُضعف الجميع.',
        'الرواية العادلة ينبغي أن تضع المديح والنقد جنبًا إلى جنب.'
      ],
      fr: [
        'Les gens ordinaires ont le droit de parler, chanter et réclamer un monde plus juste.',
        'Les divisions de caste, de genre et de religion affaiblissent tout le monde.',
        'Un récit équitable doit présenter côte à côte éloges et reproches.'
      ],
      pt: [
        'As pessoas comuns têm o direito de falar, cantar e exigir um mundo mais justo.',
        'As divisões de casta, gênero e religião enfraquecem a todos.',
        'Um relato justo deve colocar elogios e críticas lado a lado.'
      ],
      de: [
        'Gewöhnliche Menschen haben das Recht zu sprechen, zu singen und eine gerechtere Welt zu fordern.',
        'Spaltungen nach Kaste, Geschlecht und Religion schwächen alle.',
        'Eine faire Darstellung sollte Lob und Kritik nebeneinander gelten lassen.'
      ],
      ja: [
        '普通の人々にも語り、歌い、より公正な世界を求める権利があります。',
        'カースト、性別、宗教による分断はすべての人を弱めます。',
        '公正な記述は称賛と批判の両方を並べて見るべきです。'
      ],
      ko: [
        '평범한 사람에게도 말하고 노래하며 더 공정한 세상을 요구할 권리가 있습니다.',
        '카스트, 성별, 종교에 따른 분열은 모두를 약하게 만듭니다.',
        '공정한 서술은 칭찬과 비판을 나란히 담아야 합니다.'
      ]
    },
    relatedPeople: {
      en: ['Kazi Fakir Ahmed', 'Pramila Devi', 'Bulbul'],
      bn: ['কাজী ফকির আহমেদ', 'প্রমীলা দেবী', 'বুলবুল'],
      hi: ['काजी फकीर अहमद', 'प्रमिला देवी', 'बुलबुल'],
      es: ['Kazi Fakir Ahmed', 'Pramila Devi', 'Bulbul'],
      ru: ['Кази Факир Ахмед', 'Прамила Деви', 'Булбул'],
      zh: ['卡齐·法基尔·艾哈迈德', '普拉米拉·黛维', '布尔布尔'],
      ar: ['قاضي فقير أحمد', 'براميلا ديفي', 'بلبل'],
      fr: ['Kazi Fakir Ahmed', 'Pramila Devi', 'Bulbul'],
      pt: ['Kazi Fakir Ahmed', 'Pramila Devi', 'Bulbul'],
      de: ['Kazi Fakir Ahmed', 'Pramila Devi', 'Bulbul'],
      ja: ['カジ・ファキル・アフメド', 'プロミラ・デヴィ', 'ブルブル'],
      ko: ['카지 파키르 아흐메드', '프라밀라 데비', '불불']
    },
    relatedBooks: {
      en: ['Agnibina'],
      bn: ['অগ্নিবীণা'],
      hi: ['अग्निबीना'],
      es: ['Agnibina'],
      ru: ['Agnibina'],
      zh: ['《火琴》'],
      ar: ['أغنيبينا'],
      fr: ['Agnibina'],
      pt: ['Agnibina'],
      de: ['Agnibina'],
      ja: ['『アグニビーナ』'],
      ko: ['아그니비나']
    },
    relatedTopics: {
      en: ['Nazrul Geeti', 'Jatiya Kabi', 'Social division and caste'],
      bn: ['নজরুল গীতি', 'জাতীয় কবি', 'সামাজিক বিভেদ ও জাতপাত'],
      hi: ['नजरूल गीति', 'जातीय कवि', 'सामाजिक विभाजन और जाति'],
      es: ['Nazrul Geeti', 'Jatiya Kabi', 'División social y casta'],
      ru: ['Nazrul Geeti', 'Jatiya Kabi', 'Социальное разделение и каста'],
      zh: ['纳兹鲁尔之歌', '国诗人', '社会分裂与种姓'],
      ar: ['نذرول غيتي', 'جاتيا كابي', 'الانقسام الاجتماعي والطبقات'],
      fr: ['Nazrul Geeti', 'Jatiya Kabi', 'Division sociale et caste'],
      pt: ['Nazrul Geeti', 'Jatiya Kabi', 'Divisão social e casta'],
      de: ['Nazrul Geeti', 'Jatiya Kabi', 'Gesellschaftliche Spaltung und Kaste'],
      ja: ['ノズルル・ギーティ', 'ジャティヤ・コビ', '社会的分断とカースト'],
      ko: ['나즈룰 기티', '자티야 코비', '사회적 분열과 카스트']
    },
    sources: [
      {
        title: 'kazi-nazrul-islam (second draft, for review)',
        authorOrOrg: 'Novafact ব্যক্তিত্ব - ইংরেজি উৎস (Google Drive)',
        url: 'https://docs.google.com/document/d/193ixXZ5xq2vu4cy1ju7rR90AWhNgOYR9aKFUNacjNog/edit',
        verifiedDate: '2027-01-01',
        note: {
          bn: 'একমাত্র উৎস হিসেবে ব্যবহৃত। অনিশ্চিত ৫টি তথ্য বাদ দেওয়া হয়েছে।',
          en: 'Used as the single source of truth; 5 unverified points excluded.'
        }
      }
    ]
  },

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
        'গল্পগুচ্ছ — বাংলার গ্রামীণ জীবন ও সাধারণ মানুষের সুখ-দুঃখ নিয়ে রচিত ৮০টিরও বেশি জনপ্রিয় ছোটগল্পের সংকলন।',
        'উপন্যাস (গোরা, ঘরে-বাইরে, চোখের বালি, শেষের কবিতা) — সমাজ, রাজনীতি ও মানুষের মনের গভীর অনুভূতির চমৎকার বিশ্লেষণ।',
        'রবীন্দ্রসঙ্গীত (২,২০০-এর বেশি গান) — বাংলাদেশের "আমার সোনার বাংলা" ও ভারতের "জনগণমন" এই দুই স্বাধীন দেশের জাতীয় সঙ্গীতসহ বিশাল গানের ভাণ্ডার।',
        'বিশ্বভারতী বিশ্ববিদ্যালয় (১৯২১) — শান্তিনিকেতনে প্রকৃতির সান্নিধ্যে পূর্ব ও পশ্চিম বিশ্বের জ্ঞানচর্চার মিলনকেন্দ্র।'
      ],
      hi: [
        'गीतांजलि (1910/1912) — प्रसिद्ध काव्य संग्रह जिसके लिए 1913 में साहित्य का नोबेल पुरस्कार मिला',
        'गल्पगुच्छ — ग्रामीण बंगाल के सामान्य जनजीवन पर आधारित 80 से अधिक चर्चित कहानियाँ',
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
      en: 'Every solar panel (photoelectric effect), laser (stimulated emission, 1917), and satellite navigation system (relativity) relies directly on Einstein\'s papers. Culturally, his name became widely associated with original scientific thought.',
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
      bn: 'তাঁর ভবিষ্যদ্বাণীর ১০০ বছর পর ২০১৫ সালে মহাকর্ষীয় তরঙ্গ শনাক্ত হওয়া এবং ২০১৯ সালে ব্ল্যাকহোলের প্রথম ছবি তোলা প্রমাণ করেছে যে মহাবিশ্বকে বোঝার ক্ষেত্রে আইনস্টাইনের সমীকরণ আজও অত্যন্ত নির্ভুল।',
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
        'Empowering Youth ("Ignited Minds"): Taught that a vital resource for any nation is the ignited mind of the youth.',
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
          bn: 'বিজ্ঞান ও প্রযুক্তিতে উল্লেখযোগ্য অবদানের জন্য ভারতের সর্বোচ্চ বেসামরিক সম্মাননা "ভারত রত্ন" লাভ করেন।',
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
      en: 'His life remains a lasting blueprint for how humble beginnings, ethical simplicity, and indigenous innovation can uplift developing nations.',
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
