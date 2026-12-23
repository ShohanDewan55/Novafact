// Helper function to resolve automatic iconic cover images for books based on title
export function getAutomaticBookCoverImage(title: string): string {
  if (!title) return 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600';
  
  const lower = title.normalize('NFC').toLowerCase();

  // Specific famous books mapping
  if (lower.includes('thinking, fast') || lower.includes('thinking-fast') || lower.includes('থিংকিং') || lower.includes('kahneman')) {
    return 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('factfulness') || lower.includes('ফ্যাক্টফুলনেস') || lower.includes('rosling')) {
    return 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('cosmos') || lower.includes('কসমস')) {
    return 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('selfish gene') || lower.includes('selfish-gene') || lower.includes('সেলফিশ জিন') || lower.includes('dawkins')) {
    return 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('demon-haunted') || lower.includes('demon haunted') || lower.includes('ডেমন-হন্টেড')) {
    return 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('righteous mind') || lower.includes('righteous-mind') || lower.includes('রাইচাস মাইন্ড') || lower.includes('haidt')) {
    return 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('1984') || lower.includes('১৯৮৪') || lower.includes('orwell')) {
    return 'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('wealth of nations') || lower.includes('wealth-of-nations') || lower.includes('ওয়েলথ অব নেশনস') || lower.includes('adam smith')) {
    return 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('7 habits') || lower.includes('7-habits') || lower.includes('৭ হ্যাবিটস') || lower.includes('covey')) {
    return 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('power of habit') || lower.includes('power-of-habit') || lower.includes('পাওয়ার অফ হ্যাবিট') || lower.includes('duhigg')) {
    return 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('atomic') || lower.includes('এটমিক')) {
    return 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('psychology of money') || lower.includes('psychology-of-money') || lower.includes('সাইকোলজি অফ মানি') || lower.includes('housel')) {
    return 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('ikigai') || lower.includes('ইকিগাই')) {
    return 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('deep work') || lower.includes('deep-work') || lower.includes('ডিপ ওয়ার্ক') || lower.includes('newport')) {
    return 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('search for meaning') || lower.includes('mans-search') || lower.includes('ম্যানস সার্চ') || lower.includes('frankl')) {
    return 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('meditations') || lower.includes('মেডিটেশনস') || lower.includes('marcus')) {
    return 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('gitanjali') || lower.includes('গীতাঞ্জলি')) {
    return 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('alchemist') || lower.includes('অ্যালকেমিস্ট')) {
    return 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('sapiens') || lower.includes('স্যাপিয়েন্স')) {
    return 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('think and grow') || lower.includes('think-and-grow') || lower.includes('থিঙ্ক অ্যান্ড গ্রো') || lower.includes('ভাবুন ও ধনী')) {
    return 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('rich dad') || lower.includes('rich-dad') || lower.includes('রিচ ড্যাড') || lower.includes('kiyosaki')) {
    return 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('win friends') || lower.includes('win-friends') || lower.includes('হাউ টু উইন') || lower.includes('carnegie')) {
    return 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('subconscious') || lower.includes('সাবকনশাস') || lower.includes('joseph murphy')) {
    return 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('babylon') || lower.includes('ব্যাবিলন') || lower.includes('clason')) {
    return 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('brief history of time') || lower.includes('brief-history-of-time') || lower.includes('ব্রিফ হিস্ট্রি') || lower.includes('hawking')) {
    return 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('power of now') || lower.includes('power-of-now') || lower.includes('পাওয়ার অফ নাও') || lower.includes('tolle')) {
    return 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('mindset') || lower.includes('মাইন্ডসেট') || lower.includes('dweck')) {
    return 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('influence') || lower.includes('ইনফ্লুয়েন্স') || lower.includes('cialdini')) {
    return 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('outliers') || lower.includes('আউটলায়ার্স') || lower.includes('gladwell')) {
    return 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('animal farm') || lower.includes('animal-farm') || lower.includes('অ্যানিমাল ফার্ম')) {
    return 'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('art of war') || lower.includes('art-of-war') || lower.includes('আর্ট অফ ওয়ার') || lower.includes('sun tzu')) {
    return 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('homo deus') || lower.includes('homo-deus') || lower.includes('হোমো ডেউস') || lower.includes('harari')) {
    return 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('the prophet') || lower.includes('the-prophet') || lower.includes('দ্য প্রফেট') || lower.includes('gibran')) {
    return 'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('ego is the enemy') || lower.includes('ego-is-the-enemy') || lower.includes('ইগো ইজ দ্য এনিমি') || lower.includes('ryan holiday')) {
    return 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('zero to one') || lower.includes('zero-to-one') || lower.includes('জিরো টু ওয়ান') || lower.includes('peter thiel')) {
    return 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('lean startup') || lower.includes('lean-startup') || lower.includes('লিন স্টার্টআপ') || lower.includes('eric ries')) {
    return 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('siddhartha') || lower.includes('সিদ্ধার্থ') || lower.includes('hermann hesse')) {
    return 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('guns, germs') || lower.includes('guns-germs') || lower.includes('গান্স, জার্মস') || lower.includes('jared diamond')) {
    return 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('book-flow') || /\bflow\b/.test(lower) || lower.includes('ফ্লো') || lower.includes('csikszentmihalyi')) {
    return 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('predictably irrational') || lower.includes('predictably-irrational') || lower.includes('প্রেডিক্টেবলি') || lower.includes('dan ariely')) {
    return 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('letters from a stoic') || lower.includes('letters-from-a-stoic') || lower.includes('লেটার্স ফ্রম') || lower.includes('seneca')) {
    return 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('dopamine nation') || lower.includes('dopamine-nation') || lower.includes('ডোপামিন নেশন') || lower.includes('anna lembke')) {
    return 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('black swan') || lower.includes('black-swan') || lower.includes('ব্ল্যাক সো') || lower.includes('taleb')) {
    return 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('book-range') || /\brange\b/.test(lower) || lower.includes('রেঞ্জ') || lower.includes('david epstein')) {
    return 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('wings of fire') || lower.includes('wings-of-fire') || lower.includes('উইংস অফ') || lower.includes('abdul kalam')) {
    return 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('pather panchali') || lower.includes('pather-panchali') || lower.includes('পথের পাঁচালী') || lower.includes('bibhutibhushan')) {
    return 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('science') || lower.includes('বিজ্ঞান') || lower.includes('physics') || lower.includes('math')) {
    return 'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('novel') || lower.includes('উপন্যাস') || lower.includes('story') || lower.includes('গল্প')) {
    return 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=600';
  }
  if (lower.includes('poem') || lower.includes('কবিতা') || lower.includes('poetry')) {
    return 'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?auto=format&fit=crop&q=80&w=600';
  }

  // Curated list of aesthetic book cover photos for general books
  const bookCovers = [
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=600',
  ];

  let hash = 0;
  for (let i = 0; i < title.length; i++) {
    hash = title.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % bookCovers.length;
  return bookCovers[index];
}
