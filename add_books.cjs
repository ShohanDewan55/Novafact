const fs = require('fs');

let content = fs.readFileSync('services/initialContent.ts', 'utf8');

const newBooks = `  {
    id: 'book-psychology-of-money',
    category: 'Book Summaries',
    title: { bn: 'দ্য সাইকোলজি অফ মানি', en: 'The Psychology of Money' },
    subtitle: { bn: 'লেখক: মরগান হাউজেল (Morgan Housel)', en: 'Author: Morgan Housel' },
    imageUrl: '',
    date: '2026-01-01',
    text: {
      bn: 'Core Takeaway: সম্পদ অর্জন এবং তা ধরে রাখা কেবল বুদ্ধিমত্তা বা গণিতের বিষয় নয়, বরং এটি মানুষের আচরণ ও মানসিকতার ওপর নির্ভরশীল। অর্থ উপার্জনের চেয়ে অর্থ পরিচালনার মানসিকতাই বেশি গুরুত্বপূর্ণ।\\n\\n১. ধনী হওয়া বনাম ধনী থাকা\\nMain Idea: অর্থ উপার্জন এবং তা ধরে রাখার জন্য আলাদা দক্ষতার প্রয়োজন।\\nTakeaways: ধনী হতে ঝুঁকি নিতে হয়, কিন্তু ধনী থাকতে নম্রতা এবং মিতব্যয়িতা প্রয়োজন।\\nExample: অনেক বুদ্ধিমান মানুষ অতিরিক্ত ঝুঁকি নিয়ে দেউলিয়া হয়, আবার সাধারণ মানুষ সঞ্চয় করে কোটিপতি হতে পারে।\\n\\n২. কম্পাউন্ডিংয়ের জাদুকরী শক্তি\\nMain Idea: ছোট ছোট সঞ্চয় সময়ের সাথে সাথে বিশাল সম্পদে পরিণত হয়।\\nTakeaways: সবচেয়ে বড় বিনিয়োগ হলো ধৈর্য। যত আগে সঞ্চয় শুরু করবেন, ফলাফল তত ভালো হবে।\\nExample: ওয়ারেন বাফেটের সম্পদের ৯৯% এসেছে তার বয়স ৫০ পার হওয়ার পর।\\n\\n৩. পর্যাপ্ততা বা "Enough" বুঝতে পারা\\nMain Idea: মানুষের চাহিদার কোনো শেষ নেই।\\nTakeaways: কখন থামতে হবে তা জানা সবচেয়ে গুরুত্বপূর্ণ। অন্যের সাথে নিজের তুলনা করা বন্ধ করুন।\\nExample: অতিরিক্ত লোভ করতে গিয়ে অনেকেই নিজেদের অর্জিত সবকিছু হারায়।',
      en: 'Core Takeaway: Doing well with money isn\\'t necessarily about what you know. It\\'s about how you behave. Financial success is a soft skill, where how you act is more important than what you know.\\n\\n1. Getting Wealthy vs. Staying Wealthy\\nMain Idea: Gaining money requires taking risks, but keeping money requires humility and fear.\\nTakeaways: You must balance the drive to make money with the paranoia of losing it.\\nExample: Many brilliant investors go bankrupt because they lack the survival mindset to hold onto their wealth.\\n\\n2. The Magic of Compounding\\nMain Idea: Time is the most powerful force in investing.\\nTakeaways: Good investing isn\\'t about earning the highest returns, but earning decent returns that can stick for a long period.\\nExample: Warren Buffett earned 99% of his wealth after his 50th birthday simply due to the length of time he stayed invested.\\n\\n3. Knowing What is "Enough"\\nMain Idea: There is no reason to risk what you have and need for what you don\\'t have and don\\'t need.\\nTakeaways: Stop moving the goalposts and avoid comparing yourself to others.\\nExample: Risking your reputation and freedom for more money when you already have enough is a fool\\'s game.'
    }
  },
  {
    id: 'book-ikigai',
    category: 'Book Summaries',
    title: { bn: 'ইকিগাই (Ikigai)', en: 'Ikigai' },
    subtitle: { bn: 'লেখক: হেক্টর গার্সিয়া ও ফ্রান্সেস মিরালেস', en: 'Author: Héctor García & Francesc Miralles' },
    imageUrl: '',
    date: '2026-01-01',
    text: {
      bn: 'Core Takeaway: ইকিগাই হলো জাপানি ধারণা, যার অর্থ "বেঁচে থাকার কারণ"। আপনি যা ভালোবাসেন, যে কাজে আপনি পারদর্শী, পৃথিবী যা চায় এবং যার মাধ্যমে আপনি অর্থ উপার্জন করতে পারেন—এই চারটি বিষয়ের সম্মিলনই হলো আপনার ইকিগাই।\\n\\n১. নিজের ইকিগাই খুঁজে বের করুন\\nMain Idea: জীবনের অর্থ খুঁজে পেলে মানুষ দীর্ঘ ও সুখী জীবন লাভ করে।\\nTakeaways: নিজের প্যাশন, পেশা, দক্ষতা এবং পৃথিবীর প্রয়োজনের মাঝে ভারসাম্য খুঁজুন।\\nExample: জাপানের ওকিনাওয়া দ্বীপের মানুষ তাদের ইকিগাইয়ের কারণে ১০০ বছরেরও বেশি সময় বাঁচে।\\n\\n২. সবসময় সক্রিয় থাকুন, কখনো অবসর নেবেন না\\nMain Idea: কাজ বন্ধ করে দিলে জীবনের উদ্দেশ্য হারিয়ে যায়।\\nTakeaways: নিজের পছন্দের কাজের সাথে যুক্ত থাকুন, তা যতই ছোট হোক না কেন।\\nExample: বয়স্ক মানুষরাও ছোট বাগান করা বা সম্প্রদায়ের কাজ করার মাধ্যমে নিজেদের ব্যস্ত ও সুখী রাখেন।\\n\\n৩. প্রবাহ বা "Flow" এ থাকুন\\nMain Idea: এমন কাজ করুন যা আপনাকে এতটাই মগ্ন করে যে আপনি সময়ের কথা ভুলে যান।\\nTakeaways: মাল্টিটাস্কিং এড়িয়ে চলুন এবং বর্তমান মুহূর্তের কাজে সম্পূর্ণ মনোযোগ দিন।\\nExample: একজন শিল্পী যখন তার শিল্পকর্মে ডুবে থাকেন, তখন তিনি প্রবাহ বা ফ্লো অনুভব করেন।',
      en: 'Core Takeaway: Ikigai is a Japanese concept meaning "a reason for being." It is found at the intersection of what you love, what you are good at, what the world needs, and what you can be paid for.\\n\\n1. Find Your Ikigai\\nMain Idea: Having a clear purpose in life leads to longevity and happiness.\\nTakeaways: Discover the sweet spot between your passion, mission, vocation, and profession.\\nExample: The residents of Okinawa, Japan, live remarkably long lives because they have a strong sense of Ikigai.\\n\\n2. Stay Active; Don\\'t Retire\\nMain Idea: Giving up the things you love doing and do well loses your purpose in life.\\nTakeaways: Keep doing things of value, making progress, and bringing beauty or utility to others, even after official retirement.\\nExample: Older generations in Japan stay engaged by gardening, socializing, and continuing to work on small crafts.\\n\\n3. Find Flow in Everything You Do\\nMain Idea: Flow is the state in which people are so involved in an activity that nothing else seems to matter.\\nTakeaways: Avoid multitasking. Focus entirely on the present moment and the task at hand.\\nExample: An artist painting or a programmer coding can experience flow, losing all sense of time.'
    }
  },
  {
    id: 'book-deep-work',
    category: 'Book Summaries',
    title: { bn: 'ডিপ ওয়ার্ক (Deep Work)', en: 'Deep Work' },
    subtitle: { bn: 'লেখক: ক্যাল নিউপোর্ট (Cal Newport)', en: 'Author: Cal Newport' },
    imageUrl: '',
    date: '2026-01-01',
    text: {
      bn: 'Core Takeaway: ডিস্ট্রাকশন বা মনোযোগ বিক্ষিপ্ত হওয়ার এই যুগে, কোনো বাধা ছাড়াই সম্পূর্ণ মনোযোগ দিয়ে কাজ করার ক্ষমতাই হলো সবচেয়ে মূল্যবান দক্ষতা। ডিপ ওয়ার্ক আপনাকে অল্প সময়ে সেরা ফলাফল এনে দেয়।\\n\\n১. ডিপ ওয়ার্ক বনাম শ্যালো ওয়ার্ক\\nMain Idea: গভীর মনোযোগের কাজ হলো অমূল্য, আর অগভীর কাজ হলো সময় নষ্ট।\\nTakeaways: ইমেইল চেক করা বা সোশ্যাল মিডিয়া ব্যবহারের মতো অগভীর কাজ কমিয়ে সম্পূর্ণ মনোযোগ দিয়ে জটিল কাজ করুন।\\nExample: বিখ্যাত লেখকরা বই লেখার সময় ফোন বা ইন্টারনেট থেকে সম্পূর্ণ বিচ্ছিন্ন হয়ে যান।\\n\\n২. মনোযোগ হলো নতুন আইকিউ\\nMain Idea: বর্তমান বিশ্বে মনোযোগ ধরে রাখার ক্ষমতাই সফলতার মাপকাঠি।\\nTakeaways: মাল্টিটাস্কিং মস্তিষ্কের জন্য ক্ষতিকর। একটানা একটি কাজেই মনোযোগ দিন।\\nExample: বিল গেটস বছরে দুই সপ্তাহ একটি নির্জন কেবিনে গিয়ে শুধু পড়া ও চিন্তাভাবনা করতেন।\\n\\n৩. একঘেয়েমিকে গ্রহণ করুন\\nMain Idea: সবসময় বিনোদন বা ব্যস্ত থাকার প্রয়োজন নেই।\\nTakeaways: মস্তিষ্ককে একা এবং শান্ত থাকার সুযোগ দিন। এটি সৃজনশীলতা বাড়ায়।\\nExample: লাইনে দাঁড়িয়ে বা বাসে বসে সাথে সাথে ফোন বের করার অভ্যাস ত্যাগ করুন।',
      en: 'Core Takeaway: In an age of constant distraction, the ability to focus without interruption on a cognitively demanding task is a rare and highly valuable skill. Deep work produces massive productivity and quality.\\n\\n1. Deep Work vs. Shallow Work\\nMain Idea: Deep work creates new value, while shallow work just keeps you busy.\\nTakeaways: Minimize shallow tasks like checking emails or scrolling social media to free up time for intense, focused work.\\nExample: Influential authors often retreat to isolated cabins without internet access to write their books.\\n\\n2. Focus is the New IQ\\nMain Idea: The ability to concentrate is the defining skill of the modern economy.\\nTakeaways: Multitasking damages your brain\\'s ability to focus. Train yourself to sustain attention on a single task.\\nExample: Bill Gates famously took "Think Weeks" twice a year where he isolated himself to read and think deeply.\\n\\n3. Embrace Boredom\\nMain Idea: Your brain needs downtime to function optimally.\\nTakeaways: Stop looking for constant stimulation. Allow yourself to be bored to improve your concentration.\\nExample: Instead of pulling out your smartphone while waiting in line, simply wait and let your mind wander.'
    }
  }
`;

content = content.replace(/\];$/, newBooks + '];');
fs.writeFileSync('services/initialContent.ts', content);

let summaries = fs.readFileSync('components/BookSummariesScreen.tsx', 'utf8');
const newSvgCode = `  if (text.includes('psychology of money') || text.includes('সাইকোলজি অফ মানি')) {
    return {
      bg: 'from-emerald-900 via-green-950 to-slate-900',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-emerald-400 drop-shadow-[0_0_20px_rgba(52,211,153,0.6)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="4 4" />
          <path d="M50 20 V80 M35 35 H65 M35 65 H65" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <path d="M50 25 C35 25 35 45 50 50 C65 55 65 75 50 75" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" />
        </svg>
      )
    };
  }

  if (text.includes('ikigai') || text.includes('ইকিগাই')) {
    return {
      bg: 'from-rose-950 via-pink-950 to-slate-900',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-rose-400 drop-shadow-[0_0_20px_rgba(251,113,133,0.6)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* 4 overlapping circles for Ikigai */}
          <circle cx="50" cy="35" r="22" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.8" />
          <circle cx="35" cy="58" r="22" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.8" />
          <circle cx="65" cy="58" r="22" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.8" />
          <circle cx="50" cy="50" r="22" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.2" strokeDasharray="2 4" />
          <circle cx="50" cy="50" r="5" fill="currentColor" />
        </svg>
      )
    };
  }

  if (text.includes('deep work') || text.includes('ডিপ ওয়ার্ক')) {
    return {
      bg: 'from-indigo-950 via-blue-950 to-slate-900',
      svg: (
        <svg className="w-16 h-16 sm:w-20 sm:h-20 text-blue-400 drop-shadow-[0_0_20px_rgba(96,165,250,0.6)]" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" />
          <circle cx="50" cy="50" r="30" stroke="currentColor" strokeWidth="2" strokeOpacity="0.4" />
          <circle cx="50" cy="50" r="20" stroke="currentColor" strokeWidth="3" strokeOpacity="0.6" />
          <circle cx="50" cy="50" r="10" fill="currentColor" />
          <line x1="50" y1="10" x2="50" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="50" y1="80" x2="50" y2="90" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="10" y1="50" x2="20" y2="50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <line x1="80" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    };
  }
`;

summaries = summaries.replace(/  return {\n    bg: 'from-slate-900 via-slate-800 to-black',/, newSvgCode + "\n  return {\n    bg: 'from-slate-900 via-slate-800 to-black',");
fs.writeFileSync('components/BookSummariesScreen.tsx', summaries);

