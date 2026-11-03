const fs = require('fs');

const content = fs.readFileSync('components/AdminScreen.tsx', 'utf-8');

const targetStr = `      let personalityDetailObj: PersonalityDetail | undefined = undefined;

      if (contentType === 'personality') {
        const achievementsArr = achievements
          .split('\\n')
          .map(s => s.trim())
          .filter(Boolean);

        personalityDetailObj = {
          biodata: {
            lifespan: { bn: lifespan.trim() || 'বিখ্যাত ঐতিহাসিক ব্যক্তিত্ব', en: lifespan.trim() || 'Famous Historical Figure' },
            profession: { bn: profession.trim() || mainSub || 'বিখ্যাত ব্যক্তিত্ব', en: profession.trim() || mainSub || 'Prominent Leader' },
            nationality: { bn: nationality.trim() || 'বাঙালি / আন্তর্জাতিক', en: nationality.trim() || 'Bengali / Global' },
            keyContribution: { bn: keyContribution.trim() || mainSub || 'বিশেষ অবদান', en: keyContribution.trim() || mainSub || 'Notable Contribution' },
          },
          personalityTraits: {
            bn: personalityTraits.trim() || mainText || \`\${mainTitle} ছিলেন একজন অনন্য ও মহৎ ব্যক্তিত্ব।\`,
            en: personalityTraits.trim() || mainText || \`\${mainTitle} was a noble and extraordinary figure.\`,
          },
          mainWork: {
            bn: mainWork.trim() || mainText || \`\${mainTitle} সমাজে বহু স্মরণীয় ভূমিকা পালন করেছেন।\`,
            en: mainWork.trim() || mainText || \`\${mainTitle} accomplished landmark works.\`,
          },
          achievements: {
            bn: achievementsArr.length > 0 ? achievementsArr : [mainSub || \`\${mainTitle} হিসেবে বিশ্বজুড়ে সম্মানিত\`],
            en: achievementsArr.length > 0 ? achievementsArr : [mainSub || \`Recognized as \${mainTitle}\`],
          },
          challengesAndCriticisms: {
            bn: challengesAndCriticisms.trim() || 'জীবনের নানা বাধা-বিপত্তি ও সীমাবদ্ধতা পেরিয়ে তিনি সামনে এগিয়েছেন।',
            en: challengesAndCriticisms.trim() || 'Overcame life struggles and hardships with strength.',
          },
          legacy: {
            bn: legacy.trim() || 'তাঁর সৃষ্টি, কর্ম ও অবদান বিশ্বজুড়ে নতুন প্রজন্মকে অনুপ্রাণিত করে।',
            en: legacy.trim() || 'Their legacy and contributions continue to inspire generations worldwide.',
          },
        };
      }

      const factId = editingFactId || \`custom_\${Date.now()}_\${Math.random().toString(36).substring(2, 7)}\`;
      const existingFact = editingFactId ? customFacts.find(f => f.id === editingFactId) : undefined;
      
      let finalTitleBn = mainTitle;
      let finalTitleEn = existingFact?.title?.en || mainTitle;
      let finalSubBn = mainSub;
      let finalSubEn = existingFact?.subtitle?.en || mainSub;
      let finalTextBn = contentType === 'personality' && mainWork.trim() ? mainWork.trim() : mainText;
      let finalTextEn = existingFact?.text?.en || finalTextBn;

      if (contentType === 'book') {
        const containsBengali = /[\\u0980-\\u09FF]/.test(mainText);
        const sourceLang = containsBengali ? 'bn' : 'en';
        const targetLang = sourceLang === 'bn' ? 'en' : 'bn';

        const translateText = async (text: string) => {
          if (!text) return text;
          try {
            const res = await fetch('/api/translate', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ text, targetLanguage: targetLang })
            });
            if (res.ok) {
              const data = await res.json();
              return data.translation;
            }
          } catch (e) {
            console.error('Translation error:', e);
          }
          return text;
        };
        
        setActionMsg(isBn ? 'স্বয়ংক্রিয়ভাবে অনুবাদ করা হচ্ছে...' : 'Automatically translating content...');

        if (sourceLang === 'bn') {
          finalTitleBn = mainTitle;
          finalTitleEn = await translateText(mainTitle);
          finalSubBn = mainSub;
          finalSubEn = await translateText(mainSub);
          finalTextBn = mainText;
          finalTextEn = await translateText(mainText);
        } else {
          finalTitleBn = await translateText(mainTitle);
          finalTitleEn = mainTitle;
          finalSubBn = await translateText(mainSub);
          finalSubEn = mainSub;
          finalTextBn = await translateText(mainText);
          finalTextEn = mainText;
        }
      }

      const newFact: Fact = {
        id: factId,
        category: cat,
        title: finalTitleBn || finalTitleEn ? { bn: finalTitleBn, en: finalTitleEn } : undefined,
        subtitle: finalSubBn || finalSubEn ? { bn: finalSubBn, en: finalSubEn } : undefined,
        imageUrl: finalImageUrl || undefined,
        text: {
          bn: finalTextBn,
          en: finalTextEn,
        },
        date: existingFact?.date || new Date().toISOString().split('T')[0],
        personalityDetail: personalityDetailObj || existingFact?.personalityDetail,
        bookDetail: existingFact?.bookDetail,
      };`;
console.log(content.indexOf(targetStr));
