import re

with open('components/AdminScreen.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

start_marker = "      let personalityDetailObj: PersonalityDetail | undefined = undefined;"
end_marker = "        bookDetail: existingFact?.bookDetail,\n      };"

start_idx = content.find(start_marker)
end_idx = content.find(end_marker) + len(end_marker)

if start_idx == -1 or end_idx == -1:
    print("Could not find markers")
    print(start_idx, end_idx)
    exit(1)

new_code = """      let personalityDetailObj: PersonalityDetail | undefined = undefined;

      const factId = editingFactId || `custom_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const existingFact = editingFactId ? customFacts.find(f => f.id === editingFactId) : undefined;
      
      let finalTitleBn = mainTitle;
      let finalTitleEn = existingFact?.title?.en || mainTitle;
      let finalSubBn = mainSub;
      let finalSubEn = existingFact?.subtitle?.en || mainSub;
      let finalTextBn = contentType === 'personality' && mainWork.trim() ? mainWork.trim() : mainText;
      let finalTextEn = existingFact?.text?.en || finalTextBn;

      // Translate common fields
      const containsBengali = /[\\u0980-\\u09FF]/.test(mainText || title || '');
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
        finalTextBn = finalTextBn;
        finalTextEn = await translateText(finalTextBn);
      } else {
        finalTitleBn = await translateText(mainTitle);
        finalTitleEn = mainTitle;
        finalSubBn = await translateText(mainSub);
        finalSubEn = mainSub;
        finalTextBn = await translateText(finalTextBn);
        finalTextEn = finalTextBn;
      }

      if (contentType === 'personality') {
        const achievementsArr = achievements
          .split('\\n')
          .map(s => s.trim())
          .filter(Boolean);

        // Pre-fill fields assuming sourceLang, then translate
        let pLifespanBn = lifespan.trim() || 'বিখ্যাত ঐতিহাসিক ব্যক্তিত্ব';
        let pLifespanEn = lifespan.trim() || 'Famous Historical Figure';
        let pProfessionBn = profession.trim() || mainSub || 'বিখ্যাত ব্যক্তিত্ব';
        let pProfessionEn = profession.trim() || mainSub || 'Prominent Leader';
        let pNationalityBn = nationality.trim() || 'বাঙালি / আন্তর্জাতিক';
        let pNationalityEn = nationality.trim() || 'Bengali / Global';
        let pKeyContributionBn = keyContribution.trim() || mainSub || 'বিশেষ অবদান';
        let pKeyContributionEn = keyContribution.trim() || mainSub || 'Notable Contribution';
        
        let pTraitsBn = personalityTraits.trim() || mainText || `${mainTitle} ছিলেন একজন অনন্য ও মহৎ ব্যক্তিত্ব।`;
        let pTraitsEn = personalityTraits.trim() || mainText || `${mainTitle} was a noble and extraordinary figure.`;
        let pMainWorkBn = mainWork.trim() || mainText || `${mainTitle} সমাজে বহু স্মরণীয় ভূমিকা পালন করেছেন।`;
        let pMainWorkEn = mainWork.trim() || mainText || `${mainTitle} accomplished landmark works.`;
        
        let pChallengesBn = challengesAndCriticisms.trim() || 'জীবনের নানা বাধা-বিপত্তি ও সীমাবদ্ধতা পেরিয়ে তিনি সামনে এগিয়েছেন।';
        let pChallengesEn = challengesAndCriticisms.trim() || 'Overcame life struggles and hardships with strength.';
        let pLegacyBn = legacy.trim() || 'তাঁর সৃষ্টি, কর্ম ও অবদান বিশ্বজুড়ে নতুন প্রজন্মকে অনুপ্রাণিত করে।';
        let pLegacyEn = legacy.trim() || 'Their legacy and contributions continue to inspire generations worldwide.';
        
        if (sourceLang === 'bn') {
           pLifespanEn = await translateText(pLifespanBn);
           pProfessionEn = await translateText(pProfessionBn);
           pNationalityEn = await translateText(pNationalityBn);
           pKeyContributionEn = await translateText(pKeyContributionBn);
           pTraitsEn = await translateText(pTraitsBn);
           pMainWorkEn = await translateText(pMainWorkBn);
           pChallengesEn = await translateText(pChallengesBn);
           pLegacyEn = await translateText(pLegacyBn);
        } else {
           pLifespanBn = await translateText(pLifespanEn);
           pProfessionBn = await translateText(pProfessionEn);
           pNationalityBn = await translateText(pNationalityEn);
           pKeyContributionBn = await translateText(pKeyContributionEn);
           pTraitsBn = await translateText(pTraitsEn);
           pMainWorkBn = await translateText(pMainWorkEn);
           pChallengesBn = await translateText(pChallengesEn);
           pLegacyBn = await translateText(pLegacyEn);
        }

        // Achievements array translation
        let pAchievementsBn: string[] = [];
        let pAchievementsEn: string[] = [];
        
        if (achievementsArr.length > 0) {
           if (sourceLang === 'bn') {
              pAchievementsBn = achievementsArr;
              pAchievementsEn = await Promise.all(achievementsArr.map(a => translateText(a)));
           } else {
              pAchievementsEn = achievementsArr;
              pAchievementsBn = await Promise.all(achievementsArr.map(a => translateText(a)));
           }
        } else {
           pAchievementsBn = [finalSubBn || `${finalTitleBn} হিসেবে বিশ্বজুড়ে সম্মানিত`];
           pAchievementsEn = [finalSubEn || `Recognized as ${finalTitleEn}`];
        }

        personalityDetailObj = {
          biodata: {
            lifespan: { bn: pLifespanBn, en: pLifespanEn },
            profession: { bn: pProfessionBn, en: pProfessionEn },
            nationality: { bn: pNationalityBn, en: pNationalityEn },
            keyContribution: { bn: pKeyContributionBn, en: pKeyContributionEn },
          },
          personalityTraits: { bn: pTraitsBn, en: pTraitsEn },
          mainWork: { bn: pMainWorkBn, en: pMainWorkEn },
          achievements: { bn: pAchievementsBn, en: pAchievementsEn },
          challengesAndCriticisms: { bn: pChallengesBn, en: pChallengesEn },
          legacy: { bn: pLegacyBn, en: pLegacyEn },
        };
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
      };"""

with open('components/AdminScreen.tsx', 'w', encoding='utf-8') as f:
    f.write(content[:start_idx] + new_code + content[end_idx:])
print("Success")
