import re

with open('components/AdminScreen.tsx', 'r', encoding='utf-8') as f:
    content = f.read()

start_marker = "      let personalityDetailObj: PersonalityDetail | undefined = undefined;"
end_marker = "        bookDetail: existingFact?.bookDetail,\n      };"

start_idx = content.find(start_marker)
end_idx = content.find(end_marker) + len(end_marker)

if start_idx == -1 or end_idx == -1:
    print("Could not find markers")
    exit(1)

new_code = """      let personalityDetailObj: PersonalityDetail | undefined = undefined;
      let bookDetailObj: BookDetail | undefined = undefined;

      const factId = editingFactId || `custom_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const existingFact = editingFactId ? customFacts.find(f => f.id === editingFactId) : undefined;
      
      let finalTitleBn = mainTitle;
      let finalTitleEn = existingFact?.title?.en || mainTitle;
      let finalSubBn = mainSub;
      let finalSubEn = existingFact?.subtitle?.en || mainSub;
      let finalTextBn = contentType === 'personality' && mainWork.trim() ? mainWork.trim() : mainText;
      let finalTextEn = existingFact?.text?.en || finalTextBn;

      // Translate common fields
      const containsBengali = /[\\u0980-\\u09FF]/.test(mainText || mainTitle || '');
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

      if (contentType === 'book') {
        let bOriginalNameBn = mainTitle || 'বইয়ের নাম';
        let bOriginalNameEn = mainTitle || 'Book Name';
        let bAuthorNameBn = mainSub || 'লেখক';
        let bAuthorNameEn = mainSub || 'Author';
        let bPublishYearBn = 'অজানা';
        let bPublishYearEn = 'Unknown';
        let bPublisherBn = 'প্রকাশক';
        let bPublisherEn = 'Publisher';
        let bOriginalLanguageBn = 'মূল ভাষা';
        let bOriginalLanguageEn = 'Original Language';
        let bGenreBn = 'বইয়ের ধরণ';
        let bGenreEn = 'Book Genre';
        let bPurposeBn = 'বইটির উদ্দেশ্য মানুষের মধ্যে সচেতনতা বৃদ্ধি করা।';
        let bPurposeEn = 'The purpose of the book is to raise awareness.';
        let bMainThemeBn = 'সামাজিক, ঐতিহাসিক এবং দার্শনিক প্রেক্ষাপট।';
        let bMainThemeEn = 'Social, historical, and philosophical context.';
        let bChapterStructureBn = 'বইটি একাধিক অধ্যায়ে বিন্যস্ত।';
        let bChapterStructureEn = 'The book is divided into multiple chapters.';
        let bTargetAudienceBn = 'সকল শ্রেণীর মানুষের জন্য।';
        let bTargetAudienceEn = 'For people of all classes.';
        let bKeyIdeasBn = 'বইয়ের মূল ধারণা বাস্তব জীবনের সাথে সম্পর্কিত।';
        let bKeyIdeasEn = 'The key ideas of the book relate to real life.';
        let bHistoricalImportanceBn = 'এটি সময়ের একটি গুরুত্বপূর্ণ দলিল।';
        let bHistoricalImportanceEn = 'It is an important document of its time.';

        if (sourceLang === 'bn') {
           bOriginalNameEn = await translateText(bOriginalNameBn);
           bAuthorNameEn = await translateText(bAuthorNameBn);
           bPublishYearEn = await translateText(bPublishYearBn);
           bPublisherEn = await translateText(bPublisherBn);
           bOriginalLanguageEn = await translateText(bOriginalLanguageBn);
           bGenreEn = await translateText(bGenreBn);
           bPurposeEn = await translateText(bPurposeBn);
           bMainThemeEn = await translateText(bMainThemeBn);
           bChapterStructureEn = await translateText(bChapterStructureBn);
           bTargetAudienceEn = await translateText(bTargetAudienceBn);
           bKeyIdeasEn = await translateText(bKeyIdeasBn);
           bHistoricalImportanceEn = await translateText(bHistoricalImportanceBn);
        } else {
           bOriginalNameBn = await translateText(bOriginalNameEn);
           bAuthorNameBn = await translateText(bAuthorNameEn);
           bPublishYearBn = await translateText(bPublishYearEn);
           bPublisherBn = await translateText(bPublisherEn);
           bOriginalLanguageBn = await translateText(bOriginalLanguageEn);
           bGenreBn = await translateText(bGenreEn);
           bPurposeBn = await translateText(bPurposeEn);
           bMainThemeBn = await translateText(bMainThemeEn);
           bChapterStructureBn = await translateText(bChapterStructureEn);
           bTargetAudienceBn = await translateText(bTargetAudienceEn);
           bKeyIdeasBn = await translateText(bKeyIdeasEn);
           bHistoricalImportanceBn = await translateText(bHistoricalImportanceEn);
        }

        bookDetailObj = {
          originalName: { bn: bOriginalNameBn, en: bOriginalNameEn },
          authorName: { bn: bAuthorNameBn, en: bAuthorNameEn },
          publishYear: { bn: bPublishYearBn, en: bPublishYearEn },
          publisher: { bn: bPublisherBn, en: bPublisherEn },
          originalLanguage: { bn: bOriginalLanguageBn, en: bOriginalLanguageEn },
          genre: { bn: bGenreBn, en: bGenreEn },
          purpose: { bn: bPurposeBn, en: bPurposeEn },
          mainTheme: { bn: bMainThemeBn, en: bMainThemeEn },
          chapterStructure: { bn: bChapterStructureBn, en: bChapterStructureEn },
          targetAudience: { bn: bTargetAudienceBn, en: bTargetAudienceEn },
          keyIdeas: { bn: bKeyIdeasBn, en: bKeyIdeasEn },
          historicalImportance: { bn: bHistoricalImportanceBn, en: bHistoricalImportanceEn },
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
        bookDetail: bookDetailObj || existingFact?.bookDetail,
      };"""

with open('components/AdminScreen.tsx', 'w', encoding='utf-8') as f:
    f.write(content[:start_idx] + new_code + content[end_idx:])
print("Success replacing in AdminScreen.tsx")
