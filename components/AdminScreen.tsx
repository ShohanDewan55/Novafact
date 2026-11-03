import React, { useState, useEffect, useContext } from 'react';
import { firestoreService } from '../services/firestoreService';
import { AppContext } from '../context/AppContext';
import { AuthContext } from '../context/AuthContext';
import type { Fact, PersonalityDetail, BookDetail } from '../types';
import { CATEGORY_DATA } from './constants';
import { getAutomaticBookCoverImage } from '../services/bookImageUtils';
import { getAutomaticPersonalityPortrait } from '../services/personalityImageUtils';
import { getPersonalityDetail } from '../services/personalityDetails';
import { ContentQualityCenter } from './ContentQualityCenter';
import { qualityPipeline } from '../services/qualityControl';
import { useScrollHeader } from '../hooks/useScrollHeader';
import { generatePersonalitySummary, generateBookSummary } from '../services/geminiService';

interface UserItem {
  uid: string;
  email: string | null;
  displayName: string | null;
  createdAt?: any;
  status?: 'active' | 'blocked';
  credits?: number;
  role?: string;
  factsCount: number;
}

interface AnalyticsData {
  totalUsers: number;
  activeUsers: number;
  blockedUsers: number;
  totalFactsGenerated: number;
  standardFactsCount: number;
  searchFactsCount: number;
  totalCreditsSpent: number;
  searchCreditsSpent: number;
  standardCreditsSpent: number;
  categoryBreakdown: Record<string, number>;
}

interface AdminScreenProps {
  onBack?: () => void;
}

export const AdminScreen: React.FC<AdminScreenProps> = ({ onBack }) => {
  const { language } = useContext(AppContext);
  const { user: currentUser } = useContext(AuthContext);
  const isBn = language === 'bn';

  const [activeTab, setActiveTab] = useState<'users' | 'content' | 'stats' | 'costs' | 'announcement' | 'audit'>('users');

  // Announcement state
  const [announcement, setAnnouncement] = useState('');
  const [isSavingAnnouncement, setIsSavingAnnouncement] = useState(false);
  const [announcementMsg, setAnnouncementMsg] = useState('');

  // Custom Content & Personalities/Books state
  const [customFacts, setCustomFacts] = useState<Fact[]>([]);
  const [contentType, setContentType] = useState<'personality' | 'book' | 'fact'>('personality');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [details, setDetails] = useState('');
  const [practicalApplication, setPracticalApplication] = useState('');
  const [purchaseLink, setPurchaseLink] = useState('');
  const [customCategory, setCustomCategory] = useState('General Knowledge');
  const [isPublishing, setIsPublishing] = useState(false);
  const [editingFactId, setEditingFactId] = useState<string | null>(null);
  const [showFormModal, setShowFormModal] = useState(false);
  const [contentFilter, setContentFilter] = useState<'all' | 'Great Personalities' | 'Book Summaries'>('Great Personalities');

  // Personality Detail Extended Fields
  const [lifespan, setLifespan] = useState('');
  const [profession, setProfession] = useState('');
  const [nationality, setNationality] = useState('');
  const [keyContribution, setKeyContribution] = useState('');
  const [personalityTraits, setPersonalityTraits] = useState('');
  const [mainWork, setMainWork] = useState('');
  const [achievements, setAchievements] = useState('');
  const [challengesAndCriticisms, setChallengesAndCriticisms] = useState('');
  const [legacy, setLegacy] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);

  const handleGenerateAiContent = async () => {
    if (!title.trim()) {
      setActionMsg(isBn ? 'অনুগ্রহ করে আগে নাম বা শিরোনাম লিখুন।' : 'Please enter a name or title first.');
      return;
    }
    setIsGeneratingAi(true);
    setActionMsg(isBn ? 'AI তথ্য ও রচনা তৈরি করছে...' : 'Generating with AI...');
    try {
      const targetLang = /[\u0980-\u09FF]/.test(title) || isBn ? 'bn' : 'en';
      if (contentType === 'personality') {
        const profile = await generatePersonalitySummary(title.trim(), subtitle.trim(), targetLang);
        if (profile) {
          if (profile.subtitle && !subtitle.trim()) setSubtitle(profile.subtitle);
          if (profile.lifespan) setLifespan(profile.lifespan);
          if (profile.profession) setProfession(profile.profession);
          if (profile.nationality) setNationality(profile.nationality);
          if (profile.keyContribution) setKeyContribution(profile.keyContribution);
          if (profile.personalityTraits) setPersonalityTraits(profile.personalityTraits);
          if (profile.mainWork) setMainWork(profile.mainWork);
          if (Array.isArray(profile.achievements) && profile.achievements.length > 0) {
            setAchievements(profile.achievements.join('\n'));
          }
          if (profile.challengesAndCriticisms) setChallengesAndCriticisms(profile.challengesAndCriticisms);
          if (profile.legacy) setLegacy(profile.legacy);
          if (profile.articleMarkdown) setDetails(profile.articleMarkdown);
          setActionMsg(isBn ? '✨ AI দিয়ে ব্যক্তিত্বের রচনা ও বায়োডাটা সফলভাবে তৈরি হয়েছে!' : '✨ AI personality essay and biodata generated!');
        } else {
          setActionMsg(isBn ? 'AI থেকে তথ্য পাওয়া যায়নি। আবার চেষ্টা করুন।' : 'Could not generate AI profile. Please try again.');
        }
      } else if (contentType === 'book') {
        const summary = await generateBookSummary(title.trim(), subtitle.trim(), targetLang);
        if (summary) {
          setDetails(summary);
          setActionMsg(isBn ? '✨ AI দিয়ে বইয়ের সারসংক্ষেপ সফলভাবে তৈরি হয়েছে!' : '✨ AI book summary generated!');
        } else {
          setActionMsg(isBn ? 'AI থেকে সারাংশ পাওয়া যায়নি। আবার চেষ্টা করুন।' : 'Could not generate book summary.');
        }
      }
    } catch (e) {
      console.error('AI generation error:', e);
      setActionMsg(isBn ? 'AI জেনারেশনে সমস্যা হয়েছে।' : 'Error generating with AI.');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const resetPersonalityFields = () => {
    setLifespan('');
    setProfession('');
    setNationality('');
    setKeyContribution('');
    setPersonalityTraits('');
    setMainWork('');
    setAchievements('');
    setChallengesAndCriticisms('');
    setLegacy('');
  };

  const resetFormFields = () => {
    setTitle('');
    setSubtitle('');
    setImageUrl('');
    setDetails('');
    setPracticalApplication('');
    setPurchaseLink('');
    resetPersonalityFields();
  };

  // User management state
  const [users, setUsers] = useState<UserItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [openMenuUid, setOpenMenuUid] = useState<string | null>(null);

  // Analytics state
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loadingAnalytics, setLoadingAnalytics] = useState(false);

  const [actionMsg, setActionMsg] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoadingUsers(true);
    setLoadingAnalytics(true);

    try {
      // 1. Fetch Announcement
      const notice = await firestoreService.getSystemNotice();
      if (notice) setAnnouncement(notice);

      // 2. Fetch Users
      const fetchedUsers = await firestoreService.getAllUsers();
      setUsers(fetchedUsers);

      // 3. Fetch Analytics
      const fetchedAnalytics = await firestoreService.getAdminAnalyticsFromAPI();
      if (fetchedAnalytics) setAnalytics(fetchedAnalytics);

      // 4. Fetch Custom Facts (Personalities, Books, Custom Facts)
      const fetchedCustomFacts = await firestoreService.getCustomFacts();
      setCustomFacts(fetchedCustomFacts);
    } catch (error) {
      console.error('Error loading admin data:', error);
    } finally {
      setLoadingUsers(false);
      setLoadingAnalytics(false);
    }
  };

  const handleOpenAddModal = (type: 'personality' | 'book' | 'fact') => {
    setContentType(type);
    setEditingFactId(null);
    setTitle('');
    setSubtitle('');
    setImageUrl('');
    setDetails('');
    setPracticalApplication('');
    setPurchaseLink('');
    resetPersonalityFields();
    setShowFormModal(true);
  };

  const handleGalleryFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setActionMsg(isBn ? 'ছবিটির সাইজ খুব বড়। অনুগ্রহ করে ১০MB এর কম সাইজের ছবি দিন।' : 'Image size is too large. Please select an image under 10MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        // Standard passport studio headshot square frame (320 x 320 px)
        const PASSPORT_SIZE = 320;
        canvas.width = PASSPORT_SIZE;
        canvas.height = PASSPORT_SIZE;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          // Center-crop to passport square aspect ratio
          const minDim = Math.min(img.width, img.height);
          const startX = (img.width - minDim) / 2;
          const startY = (img.height - minDim) / 2;

          // Draw cropped headshot onto passport square canvas
          ctx.drawImage(img, startX, startY, minDim, minDim, 0, 0, PASSPORT_SIZE, PASSPORT_SIZE);

          // Convert canvas image pixels to pure crisp Black & White (Grayscale)
          const imageData = ctx.getImageData(0, 0, PASSPORT_SIZE, PASSPORT_SIZE);
          const data = imageData.data;
          for (let i = 0; i < data.length; i += 4) {
            // Standard NTSC Grayscale weights formula
            const gray = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
            // Slight contrast enhancement for vintage studio passport look
            const contrastFactor = 1.1;
            const contrastGray = Math.min(255, Math.max(0, (gray - 128) * contrastFactor + 128));

            data[i] = contrastGray;     // Red
            data[i + 1] = contrastGray; // Green
            data[i + 2] = contrastGray; // Blue
          }
          ctx.putImageData(imageData, 0, 0);

          // Ultra low memory footprint: JPEG compressed quality 0.65 (~10 to 15 KB!)
          const dataUrl = canvas.toDataURL('image/jpeg', 0.65);
          setImageUrl(dataUrl);
        } else {
          setImageUrl(event.target?.result as string);
        }
      };
    };
    reader.readAsDataURL(file);
  };

  const handleSaveContent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!details.trim() && !title.trim() && !mainWork.trim()) {
      setActionMsg(isBn ? 'অনুগ্রহ করে বিষয়বস্তু বা বিবরণ লিখুন।' : 'Please fill in details or title.');
      return;
    }

    setIsPublishing(true);
    setActionMsg('');
    try {
      const cat = contentType === 'book' ? 'Book Summaries' : (contentType === 'personality' ? 'Great Personalities' : (customCategory || 'General Knowledge'));
      const factId = editingFactId || `custom_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
      const existingFact = editingFactId ? customFacts.find(f => f.id === editingFactId) : undefined;
      const finalImageUrl = imageUrl.trim() || existingFact?.imageUrl || '';

      const mainTitle = title.trim();
      const mainSub = subtitle.trim();
      let mainText = details.trim();
      
      if (contentType === 'book' && practicalApplication.trim()) {
        mainText = `${mainText}\n\n## বাস্তব জীবনে প্রয়োগ (Practical Application)\n${practicalApplication.trim()}`;
      }

      const containsBengali = /[\u0980-\u09FF]/.test(mainText || mainTitle || '');
      const sourceLang = containsBengali ? 'bn' : 'en';

      setActionMsg(isBn ? 'স্বয়ংক্রিয়ভাবে সব ভাষায় অনুবাদ করা হচ্ছে (একটু সময় লাগতে পারে)...' : 'Automatically translating to all languages (may take a moment)...');

      const translateBatch = async (textsToTranslate: string[]) => {
        try {
          const res = await fetch('/api/translate-batch', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ texts: textsToTranslate })
          });
          if (res.ok) {
            const data = await res.json();
            if (data.translations && data.translations.length === textsToTranslate.length) {
                return data.translations;
            }
          }
        } catch (e) {
          console.error('Batch translation error:', e);
        }
        // Do NOT pollute other language keys with source text. Only keep sourceLang.
        setActionMsg(isBn ? 'সতর্কতা: স্বয়ংক্রিয় অনুবাদ সম্পন্ন হয়নি। কেবল মূল ভাষার টেক্সট সংরক্ষিত হচ্ছে।' : 'Warning: Auto-translation could not complete. Only source language text is saved.');
        return textsToTranslate.map(t => ({ [sourceLang]: t } as any));
      };

      let textsToTranslate: string[] = [mainTitle, mainSub, mainText];
      
      let achievementsArr: string[] = [];
      if (contentType === 'personality') {
        achievementsArr = achievements.split('\n').map(s => s.trim()).filter(Boolean);
        
        const getDef = (val: string, oldObj: any, def: string) => val.trim() || oldObj?.[sourceLang as 'en'|'bn'] || def;
        
        textsToTranslate.push(
          getDef(lifespan, existingFact?.personalityDetail?.biodata?.lifespan, 'বিখ্যাত ঐতিহাসিক ব্যক্তিত্ব'),
          getDef(profession, existingFact?.personalityDetail?.biodata?.profession, mainSub || 'বিখ্যাত ব্যক্তিত্ব'),
          getDef(nationality, existingFact?.personalityDetail?.biodata?.nationality, 'বাঙালি / আন্তর্জাতিক'),
          getDef(keyContribution, existingFact?.personalityDetail?.biodata?.keyContribution, mainSub || 'বিশেষ অবদান'),
          getDef(personalityTraits, existingFact?.personalityDetail?.personalityTraits, mainText || `${mainTitle} ছিলেন একজন অনন্য ও মহৎ ব্যক্তিত্ব।`),
          getDef(mainWork, existingFact?.personalityDetail?.mainWork, mainText || `${mainTitle} সমাজে বহু স্মরণীয় ভূমিকা পালন করেছেন।`),
          getDef(challengesAndCriticisms, existingFact?.personalityDetail?.challengesAndCriticisms, 'জীবনের নানা বাধা-বিপত্তি ও সীমাবদ্ধতা পেরিয়ে তিনি সামনে এগিয়েছেন।'),
          getDef(legacy, existingFact?.personalityDetail?.legacy, 'তাঁর সৃষ্টি, কর্ম ও অবদান বিশ্বজুড়ে নতুন প্রজন্মকে অনুপ্রাণিত করে।')
        );
        let achvOld = existingFact?.personalityDetail?.achievements?.[sourceLang as 'en'|'bn'] as string[] | undefined;
        textsToTranslate.push(...(achievementsArr.length > 0 ? achievementsArr : (achvOld?.length ? achvOld : [mainSub || 'Recognized worldwide'])));
      } else if (contentType === 'book') {
        const getDef = (val: string, oldObj: any, def: string) => val.trim() || oldObj?.[sourceLang as 'en'|'bn'] || def;
        textsToTranslate.push(
          getDef('', existingFact?.bookDetail?.publishYear, 'অজানা'),
          getDef('', existingFact?.bookDetail?.publisher, 'প্রকাশক'),
          getDef('', existingFact?.bookDetail?.originalLanguage, 'মূল ভাষা'),
          getDef('', existingFact?.bookDetail?.genre, 'বইয়ের ধরণ'),
          getDef('', existingFact?.bookDetail?.purpose, 'বইটির উদ্দেশ্য মানুষের মধ্যে সচেতনতা বৃদ্ধি করা।'),
          getDef('', existingFact?.bookDetail?.mainTheme, 'সামাজিক, ঐতিহাসিক এবং দার্শনিক প্রেক্ষাপট।'),
          getDef('', existingFact?.bookDetail?.chapterStructure, 'বইটি একাধিক অধ্যায়ে বিন্যস্ত।'),
          getDef('', existingFact?.bookDetail?.targetAudience, 'সকল শ্রেণীর মানুষের জন্য।'),
          getDef('', existingFact?.bookDetail?.keyIdeas, 'বইয়ের মূল ধারণা বাস্তব জীবনের সাথে সম্পর্কিত।'),
          getDef('', existingFact?.bookDetail?.historicalImportance, 'এটি সময়ের একটি গুরুত্বপূর্ণ দলিল।')
        );
      }

      const translated = await translateBatch(textsToTranslate);

      // Preserve exact original text for the source language to prevent AI rephrasing
      translated.forEach((tr, idx) => {
         if (tr && textsToTranslate[idx] && textsToTranslate[idx].trim() !== '') {
            tr[sourceLang] = textsToTranslate[idx];
         }
      });

      const titleObj = translated[0];
      const subObj = translated[1];
      const textObj = translated[2];

      let personalityDetailObj: PersonalityDetail | undefined = undefined;
      let bookDetailObj: BookDetail | undefined = undefined;

      if (contentType === 'personality') {
         const pBaseCount = 11;
         let achvOld = existingFact?.personalityDetail?.achievements?.[sourceLang as 'en'|'bn'] as string[] | undefined;
         const numAchievements = achievementsArr.length > 0 ? achievementsArr.length : (achvOld?.length || 1);
         const achievementsTranslatedObj: any = { en: [], bn: [], ru: [], es: [], zh: [], hi: [], ar: [], fr: [], pt: [], de: [], ja: [], ko: [] };
         for(let i=0; i<numAchievements; i++){
             const tr = translated[pBaseCount + i];
             if(tr) {
                 ['en','bn','ru','es','zh','hi','ar','fr','pt','de','ja','ko'].forEach(lang => {
                     if (tr[lang]) achievementsTranslatedObj[lang].push(tr[lang]);
                 });
             }
         }

         personalityDetailObj = {
          biodata: {
            lifespan: translated[3],
            profession: translated[4],
            nationality: translated[5],
            keyContribution: translated[6],
          },
          personalityTraits: translated[7],
          mainWork: translated[8],
          achievements: achievementsTranslatedObj,
          challengesAndCriticisms: translated[9],
          legacy: translated[10],
         };
      } else if (contentType === 'book') {
         bookDetailObj = {
          originalName: titleObj,
          authorName: subObj,
          publishYear: translated[3],
          publisher: translated[4],
          originalLanguage: translated[5],
          genre: translated[6],
          purpose: translated[7],
          mainTheme: translated[8],
          chapterStructure: translated[9],
          targetAudience: translated[10],
          keyIdeas: translated[11],
          historicalImportance: translated[12],
          purchaseLink: purchaseLink.trim() || existingFact?.bookDetail?.purchaseLink || undefined,
         };
      }

      const newFact: Fact = {
        id: factId,
        category: cat,
        title: titleObj,
        subtitle: subObj,
        imageUrl: finalImageUrl || undefined,
        text: textObj,
        date: existingFact?.date || new Date().toISOString().split('T')[0],
        personalityDetail: personalityDetailObj || existingFact?.personalityDetail,
        bookDetail: bookDetailObj || existingFact?.bookDetail,
        purchaseLink: contentType === 'book' ? (purchaseLink.trim() || existingFact?.purchaseLink || undefined) : existingFact?.purchaseLink,
      };

      // UNIVERSAL QUALITY CONTROL & AUTO-FIX PIPELINE EXECUTION
      setActionMsg(isBn ? 'কোয়ালিটি অডিট ও স্বয়ংক্রিয় সংশোধন (Auto-Fix) পরীক্ষা চলছে...' : 'Running quality audit and auto-fix pipeline...');
      const { allowed, report, finalItem } = qualityPipeline.processContentForPublish(newFact, { allContent: customFacts });

      if (!allowed || report.status === 'failed') {
        const issuesSummary = report.issues.map((i) => `• ${i.message}`).join(' ');
        setActionMsg(
          isBn
            ? `কোয়ালিটি অডিট ব্যর্থ হয়েছে। অনুগ্রহ করে ঠিক করুন: ${issuesSummary}`
            : `Quality audit failed. Critical issues: ${issuesSummary}`
        );
        setIsPublishing(false);
        return;
      }

      await firestoreService.saveCustomFact(finalItem);

      // Refresh custom facts list
      const updated = await firestoreService.getCustomFacts();
      setCustomFacts(updated);

      // Reset form & close modal
      resetFormFields();
      setEditingFactId(null);
      setShowFormModal(false);

      let successText = editingFactId
        ? (isBn ? 'তথ্য সফলভাবে আপডেট করা হয়েছে!' : 'Content updated successfully!')
        : (isBn ? 'নতুন তথ্য সফলভাবে প্রকাশ করা হয়েছে!' : 'Content published successfully!');

      if (report.autoFixApplied) {
        successText += isBn
          ? ` (কোয়ালিটি সিস্টেম ${report.autoFixChanges.length}টি সংশোধন স্বয়ংক্রিয়ভাবে সম্পন্ন করেছে)`
          : ` (${report.autoFixChanges.length} quality auto-fixes applied)`;
      } else if (report.status === 'needs_review') {
        successText += isBn
          ? ' [কিছু বিষয় ম্যানুয়াল পর্যালোচনার জন্য চিহ্নিত রয়েছে]'
          : ' [Marked with review notes for factual verification]';
      }

      setActionMsg(successText);
      setTimeout(() => setActionMsg(''), 5000);
    } catch (err: any) {
      console.error('Error saving content:', err);
      const errorMessage = err?.message || 'Unknown error';
      setActionMsg(
        isBn
          ? `তথ্য সেভ করতে ব্যর্থ: ${errorMessage}`
          : `Failed to save content: ${errorMessage}`
      );
    } finally {
      setIsPublishing(false);
    }
  };

  const handleDeleteCustomFact = async (factId: string) => {
    if (!window.confirm(isBn ? 'আপনি কি নিশ্চিত যে এই তথ্যটি মুছে ফেলতে চান?' : 'Are you sure you want to delete this content?')) {
      return;
    }
    try {
      await firestoreService.deleteCustomFact(factId);
      setCustomFacts(prev => prev.filter(f => f.id !== factId));
      setActionMsg(isBn ? 'কনটেন্ট মুছে ফেলা হয়েছে।' : 'Content deleted.');
      setTimeout(() => setActionMsg(''), 3000);
    } catch (err: any) {
      console.error('Error deleting content:', err);
      const errorMessage = err?.message || 'Unknown error';
      setActionMsg(
        isBn
          ? `কনটেন্ট মুছতে সমস্যা: ${errorMessage}`
          : `Failed to delete content: ${errorMessage}`
      );
    }
  };

  const handleEditCustomFact = (fact: Fact) => {
    setEditingFactId(fact.id);
    setImageUrl(fact.imageUrl || '');

    const isPersonality = fact.category === 'Great Personalities' || fact.category === 'মহৎ ব্যক্তিত্ব';

    if (isPersonality) {
      setContentType('personality');
    } else if (fact.category === 'Book Summaries' || fact.category === 'বইয়ের সারসংক্ষেপ') {
      setContentType('book');
    } else {
      setContentType('fact');
      setCustomCategory(fact.category);
    }

    const itemTitle = fact.title ? (typeof fact.title === 'string' ? fact.title : (fact.title.bn || fact.title.en || '')) : '';
    const itemSubtitle = fact.subtitle ? (typeof fact.subtitle === 'string' ? fact.subtitle : (fact.subtitle.bn || fact.subtitle.en || '')) : '';
    const itemText = fact.text ? (typeof fact.text === 'string' ? fact.text : (fact.text.bn || fact.text.en || '')) : '';

    let displayDetails = itemText;
    let practicalApp = '';
    
    if (fact.category === 'Book Summaries' || fact.category === 'বইয়ের সারসংক্ষেপ') {
      const parts = itemText.split('## বাস্তব জীবনে প্রয়োগ (Practical Application)');
      if (parts.length > 1) {
        displayDetails = parts[0].trim();
        practicalApp = parts[1].trim();
      } else {
        const altParts = itemText.split('## Practical Application');
        if (altParts.length > 1) {
          displayDetails = altParts[0].trim();
          practicalApp = altParts[1].trim();
        }
      }
    }

    setTitle(itemTitle);
    setSubtitle(itemSubtitle);
    setDetails(displayDetails);
    setPracticalApplication(practicalApp);
    setPurchaseLink(fact.purchaseLink || fact.bookDetail?.purchaseLink || '');

    if (isPersonality) {
      const detail = getPersonalityDetail(fact.id, fact.text, fact.title, fact.personalityDetail);
      setLifespan(detail.biodata?.lifespan?.bn || '');
      setProfession(detail.biodata?.profession?.bn || '');
      setNationality(detail.biodata?.nationality?.bn || '');
      setKeyContribution(detail.biodata?.keyContribution?.bn || '');
      setPersonalityTraits(detail.personalityTraits?.bn || '');
      setMainWork(detail.mainWork?.bn || itemText || '');
      setAchievements((detail.achievements?.bn || []).join('\n'));
      setChallengesAndCriticisms(detail.challengesAndCriticisms?.bn || '');
      setLegacy(detail.legacy?.bn || '');
    } else {
      resetPersonalityFields();
    }

    setShowFormModal(true);
  };

  const handleSaveAnnouncement = async () => {
    setIsSavingAnnouncement(true);
    setAnnouncementMsg('');
    try {
      await firestoreService.updateSystemNotice(announcement.trim() || null);
      setAnnouncementMsg(isBn ? 'ঘোষণা সফলভাবে আপডেট করা হয়েছে!' : 'Announcement updated successfully!');
      setTimeout(() => setAnnouncementMsg(''), 4000);
    } catch (error: any) {
      console.error(error);
      const errorMessage = error?.message || 'Unknown error';
      setAnnouncementMsg(
        isBn
          ? `ব্যর্থ হয়েছে: ${errorMessage}`
          : `Failed: ${errorMessage}`
      );
    }
    setIsSavingAnnouncement(false);
  };

  const handleClearAnnouncement = async () => {
    setAnnouncement('');
    setIsSavingAnnouncement(true);
    setAnnouncementMsg('');
    try {
      await firestoreService.updateSystemNotice(null);
      setAnnouncementMsg(isBn ? 'ঘোষণা সরিয়ে ফেলা হয়েছে।' : 'Announcement cleared successfully!');
      setTimeout(() => setAnnouncementMsg(''), 4000);
    } catch (error: any) {
      console.error(error);
      const errorMessage = error?.message || 'Unknown error';
      setAnnouncementMsg(
        isBn
          ? `ব্যর্থ হয়েছে: ${errorMessage}`
          : `Failed: ${errorMessage}`
      );
    }
    setIsSavingAnnouncement(false);
  };

  const handleToggleUserStatus = async (user: UserItem) => {
    const newStatus = user.status === 'blocked' ? 'active' : 'blocked';
    try {
      await firestoreService.updateUserControl(user.uid, { status: newStatus });
      setUsers((prev) =>
        prev.map((u) => (u.uid === user.uid ? { ...u, status: newStatus } : u))
      );
      setActionMsg(
        isBn
          ? `ইউজার ${user.displayName || user.email || 'User'} এর স্ট্যাটাস ${newStatus === 'blocked' ? 'ব্লক' : 'অ্যাক্টিভ'} করা হয়েছে`
          : `Updated ${user.displayName || user.email || 'User'} status to ${newStatus}`
      );
      setTimeout(() => setActionMsg(''), 3000);
      // Reload analytics summary
      const freshAnalytics = await firestoreService.getAdminAnalyticsFromAPI();
      if (freshAnalytics) setAnalytics(freshAnalytics);
    } catch (err: any) {
      console.error(err);
      const errorMessage = err?.message || 'Unknown error';
      setActionMsg(
        isBn
          ? `আপডেট করতে সমস্যা: ${errorMessage}`
          : `Failed to update: ${errorMessage}`
      );
    }
  };

  const handleToggleRole = async (user: UserItem) => {
    const newRole = user.role === 'admin' ? 'user' : 'admin';
    try {
      await firestoreService.updateUserControl(user.uid, { role: newRole });
      setUsers((prev) =>
        prev.map((u) => (u.uid === user.uid ? { ...u, role: newRole } : u))
      );
      setActionMsg(
        isBn
          ? `ইউজার ${user.displayName || user.email} এর রোল ${newRole === 'admin' ? 'এডমিন' : 'সাধারণ ইউজার'} করা হয়েছে`
          : `Updated role for ${user.displayName || user.email} to ${newRole}`
      );
      setTimeout(() => setActionMsg(''), 3000);
    } catch (err: any) {
      console.error(err);
      const errorMessage = err?.message || 'Unknown error';
      setActionMsg(
        isBn
          ? `আপডেট করতে সমস্যা: ${errorMessage}`
          : `Failed to update: ${errorMessage}`
      );
    }
  };

  const filteredUsers = users.filter((u) => {
    const q = searchQuery.toLowerCase();
    return (
      (u.email && u.email.toLowerCase().includes(q)) ||
      (u.displayName && u.displayName.toLowerCase().includes(q)) ||
      u.uid.toLowerCase().includes(q)
    );
  });

  const { headerClasses, headerContentClasses, floatingBackButtonClasses } = useScrollHeader();

  return (
    <div className="max-w-5xl mx-auto p-4 sm:p-6 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 space-y-6">
      {/* Auto-Hiding Sticky Top Header on Scroll */}
      <div className={`${headerClasses} -mx-4 sm:-mx-6 -mt-4 sm:-mt-6 px-4 sm:px-6 py-4 rounded-t-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className={floatingBackButtonClasses}
              title={isBn ? 'হোমে ফিরে যান' : 'Back to Home'}
              aria-label="Go back"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          <div className={headerContentClasses}>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 sm:h-7 sm:w-7 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {isBn ? 'এডমিন মাস্টার কন্ট্রোল প্যানেল' : 'Admin Master Control Panel'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              {isBn
                ? 'ইউজার কন্ট্রোল, সিস্টেম স্ট্যাটিস্টিকস ও নোটিফিকেশন ম্যানেজমেন্ট'
                : 'User management, fact statistics & announcement control'}
            </p>
          </div>
        </div>

        <div className={`flex items-center gap-2 self-start sm:self-auto ${headerContentClasses}`}>
          <button
            onClick={loadData}
            className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            {isBn ? 'রিফ্রেশ ডাটা' : 'Refresh Data'}
          </button>
        </div>
      </div>

      {actionMsg && (
        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 dark:bg-amber-900/30 dark:border-amber-800/50 dark:text-amber-300 text-xs sm:text-sm font-medium flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {actionMsg}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-700 pb-2">
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 ${
            activeTab === 'users'
              ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
              : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          {isBn ? 'ইউজার কন্ট্রোল' : 'User Control'}
          {users.length > 0 && (
            <span className="ml-1 px-1.5 py-0.5 text-[10px] bg-white/20 rounded-full font-bold">
              {users.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('content')}
          className={`px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 ${
            activeTab === 'content'
              ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
              : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          {isBn ? 'ব্যক্তিত্ব ও বই প্রকাশ' : 'Publish Content'}
          {customFacts.length > 0 && (
            <span className="ml-1 px-1.5 py-0.5 text-[10px] bg-white/20 rounded-full font-bold">
              {customFacts.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('stats')}
          className={`px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 ${
            activeTab === 'stats'
              ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
              : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          {isBn ? 'ফ্যাক্ট পরিসংখ্যান' : 'Fact Analytics'}
        </button>

        <button
          onClick={() => setActiveTab('costs')}
          className={`px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 ${
            activeTab === 'costs'
              ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
              : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          {isBn ? 'এপিআই ইউসেজ ও খরচ' : 'API Usage & Costs'}
        </button>

        <button
          onClick={() => setActiveTab('announcement')}
          className={`px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 ${
            activeTab === 'announcement'
              ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
              : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c.41 0 .782-.241.942-.618l.158-.371a2 2 0 011.841-1.211h2.374a2 2 0 011.84 1.21l.159.372c.16.377.532.618.942.618H17a4 4 0 013.992 3.683M12 18.75a2.25 2.25 0 002.25-2.25H9.75A2.25 2.25 0 0012 18.75z" />
          </svg>
          {isBn ? 'সিস্টেম ঘোষণা' : 'Announcement'}
        </button>

        <button
          onClick={() => setActiveTab('audit')}
          className={`px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm transition-all flex items-center gap-2 ${
            activeTab === 'audit'
              ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
              : 'bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          {isBn ? 'কোয়ালিটি ও অডিট সেন্টার' : 'Quality & Audit'}
        </button>
      </div>

      {/* TAB 1: USER CONTROL */}
      {activeTab === 'users' && (
        <div className="space-y-6">
          {/* Top Quick Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-200/80 dark:border-slate-700 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {isBn ? 'মোট রেজিস্টার্ড ইউজার' : 'Total Registered Users'}
                </p>
                <p className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-1">
                  {analytics?.totalUsers ?? users.length}
                </p>
              </div>
              <div className="p-3 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>

            <div className="p-4 bg-emerald-50/60 dark:bg-emerald-950/30 rounded-xl border border-emerald-200/80 dark:border-emerald-800/40 flex items-center justify-between">
              <div>
                <p className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                  {isBn ? 'অ্যাক্টিভ ইউজার' : 'Active Users'}
                </p>
                <p className="text-2xl font-black text-emerald-800 dark:text-emerald-200 mt-1">
                  {analytics?.activeUsers ?? users.filter((u) => u.status !== 'blocked').length}
                </p>
              </div>
              <div className="p-3 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>

            <div className="p-4 bg-rose-50/60 dark:bg-rose-950/30 rounded-xl border border-rose-200/80 dark:border-rose-800/40 flex items-center justify-between">
              <div>
                <p className="text-xs text-rose-700 dark:text-rose-400 font-medium">
                  {isBn ? 'ব্লকড ইউজার' : 'Blocked Users'}
                </p>
                <p className="text-2xl font-black text-rose-800 dark:text-rose-200 mt-1">
                  {analytics?.blockedUsers ?? users.filter((u) => u.status === 'blocked').length}
                </p>
              </div>
              <div className="p-3 bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400 rounded-xl">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                </svg>
              </div>
            </div>
          </div>

          {/* Helper Callout Box */}
          <div className="p-4 bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 rounded-xl text-xs text-amber-900 dark:text-amber-200 space-y-1">
            <p className="font-bold flex items-center gap-1.5 text-amber-800 dark:text-amber-300">
              💡 {isBn ? 'ইউজার ম্যানেজমেন্ট নির্দেশিকা:' : 'User Control Guidelines:'}
            </p>
            <ul className="list-disc list-inside space-y-1 pl-1 text-slate-700 dark:text-slate-300">
              <li>
                <strong>{isBn ? 'ব্লক / আনব্লক:' : 'Block / Unblock:'}</strong> {isBn ? 'কোনো ইউজারকে ব্লক করলে তার ওই অ্যাকাউন্টে তাৎক্ষণিক অ্যাপ এক্সেস বন্ধ হয়ে যাবে এবং তিনি কোনো ফ্যাক্ট জেনারেট বা দেখতে পারবেন না।' : 'Blocking a user immediately locks their account out of the app.'}
              </li>
              <li>
                <strong>{isBn ? '👑 এডমিন বানান / 👤 ইউজার করুন:' : 'Role Toggle:'}</strong> {isBn ? 'কোনো সাধারণ ইউজারকে এডমিন বানালে তিনি এডমিন প্যানেল এক্সেস করতে পারবেন। পুনরায় সাধারণ ইউজার করলে এডমিন এক্সেস বাতিল হবে।' : 'Promote users to Admin or demote them back to regular User.'}
              </li>
              <li>
                <strong>{isBn ? 'প্রধান এডমিন সুরক্ষা:' : 'Primary Admin Protection:'}</strong> {isBn ? 'প্রধান এডমিন অ্যাকাউন্ট (shohandewan415@gmail.com) এবং আপনার নিজের অ্যাকাউন্ট ব্লক বা ডিমোট করা সম্ভব নয়।' : 'Primary admin and self-account are protected from block/demote.'}
              </li>
            </ul>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="relative w-full sm:w-80">
              <input
                type="text"
                placeholder={isBn ? 'ইমেইল বা নাম দিয়ে খুঁজুন...' : 'Search users by name, email or UID...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-slate-400 absolute left-3 top-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isBn ? `মোট প্রাপ্ত ইউজার: ${filteredUsers.length} জন` : `Showing ${filteredUsers.length} users`}
            </p>
          </div>

          {/* User List Table */}
          {loadingUsers ? (
            <div className="p-8 text-center text-slate-500 dark:text-slate-400 animate-pulse text-sm">
              {isBn ? 'ইউজার তালিকা লোড হচ্ছে...' : 'Loading users list...'}
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="p-8 text-center bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-sm">
              {isBn ? 'কোনো ইউজার পাওয়া যায়নি।' : 'No users found.'}
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-100 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 font-semibold border-b border-slate-200 dark:border-slate-700">
                  <tr>
                    <th className="p-3 sm:p-4">{isBn ? 'ইউজার তথ্য' : 'User Info'}</th>
                    <th className="p-3 sm:p-4">{isBn ? 'স্ট্যাটাস' : 'Status'}</th>
                    <th className="p-3 sm:p-4">{isBn ? 'রোল' : 'Role'}</th>
                    <th className="p-3 sm:p-4">{isBn ? 'ফ্যাক্টস তৈরি' : 'Facts Created'}</th>
                    <th className="p-3 sm:p-4 text-right">{isBn ? 'অ্যাকশন কন্ট্রোল' : 'Actions'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-700/60 bg-white dark:bg-slate-800">
                  {filteredUsers.map((u) => {
                    const isBlocked = u.status === 'blocked';
                    const isPrimaryOwner = u.email === 'shohandewan415@gmail.com';
                    const isSelf = currentUser && u.uid === currentUser.uid;
                    const isAdmin = u.role === 'admin' || isPrimaryOwner;

                    return (
                      <tr key={u.uid} className="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                        <td className="p-3 sm:p-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-300 font-bold text-xs flex items-center justify-center shrink-0">
                              {(u.displayName || u.email || 'U')[0].toUpperCase()}
                            </div>
                            <div>
                              <p className="font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                                {u.displayName || (isBn ? 'নামহীন ইউজার' : 'Anonymous User')}
                                {isPrimaryOwner && (
                                  <span className="text-[10px] bg-amber-500 text-white font-black px-1.5 py-0.5 rounded-full">
                                    {isBn ? 'প্রধান এডমিন' : 'Primary Admin'}
                                  </span>
                                )}
                              </p>
                              <p className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[180px] sm:max-w-xs">
                                {u.email || u.uid}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="p-3 sm:p-4">
                          <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                              isBlocked
                                ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-400'
                                : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400'
                            }`}
                          >
                            <span className={`w-1.5 h-1.5 rounded-full ${isBlocked ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                            {isBlocked ? (isBn ? 'ব্লকড' : 'Blocked') : (isBn ? 'অ্যাক্টিভ' : 'Active')}
                          </span>
                        </td>

                        <td className="p-3 sm:p-4">
                          <span
                            className={`px-2.5 py-0.5 rounded-md text-xs font-semibold ${
                              isAdmin
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                                : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                            }`}
                          >
                            {isAdmin ? 'ADMIN' : 'USER'}
                          </span>
                        </td>

                        <td className="p-3 sm:p-4 font-semibold text-slate-700 dark:text-slate-300">
                          {u.factsCount}
                        </td>

                        <td className="p-3 sm:p-4 text-right whitespace-nowrap relative">
                          <div className="relative inline-block text-left">
                            <button
                              onClick={() => setOpenMenuUid(openMenuUid === u.uid ? null : u.uid)}
                              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700/80 rounded-xl text-slate-600 dark:text-slate-300 transition-colors focus:outline-none border border-transparent hover:border-slate-200 dark:hover:border-slate-600"
                              title={isBn ? 'ইউজার অ্যাকশন অপশন' : 'User Actions Menu'}
                              aria-label="User Actions"
                            >
                              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                              </svg>
                            </button>

                            {openMenuUid === u.uid && (
                              <>
                                {/* Backdrop to catch clicks outside */}
                                <div
                                  className="fixed inset-0 z-20"
                                  onClick={() => setOpenMenuUid(null)}
                                />
                                <div className="absolute right-0 mt-1 w-56 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 z-30 py-1.5 text-xs text-slate-700 dark:text-slate-200 animate-in fade-in zoom-in-95 duration-100">
                                  <div className="px-3 py-1.5 border-b border-slate-100 dark:border-slate-700/60 font-bold text-[11px] text-slate-400 dark:text-slate-400 uppercase tracking-wider">
                                    {isBn ? 'ইউজার অ্যাকশন অপশন' : 'Account Actions'}
                                  </div>

                                  {/* Block / Unblock */}
                                  {!isPrimaryOwner && !isSelf ? (
                                    <button
                                      onClick={() => {
                                        setOpenMenuUid(null);
                                        handleToggleUserStatus(u);
                                      }}
                                      className={`w-full text-left px-3.5 py-2.5 flex items-center gap-2.5 font-medium transition-colors ${
                                        isBlocked
                                          ? 'hover:bg-emerald-50 dark:hover:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400'
                                          : 'hover:bg-rose-50 dark:hover:bg-rose-900/30 text-rose-600 dark:text-rose-400'
                                      }`}
                                    >
                                      <span>{isBlocked ? '✅' : '🚫'}</span>
                                      <span>
                                        {isBlocked
                                          ? (isBn ? 'ইউজার আনব্লক করুন' : 'Unblock Account')
                                          : (isBn ? 'অ্যাকাউন্ট ব্যান / ব্লক করুন' : 'Ban / Block Account')}
                                      </span>
                                    </button>
                                  ) : (
                                    <div className="px-3.5 py-2 text-slate-400 dark:text-slate-500 italic text-[11px] flex items-center gap-2 border-t border-slate-100 dark:border-slate-700/60">
                                      <span>🛡️</span>
                                      <span>{isBn ? 'অ্যাকাউন্ট সুরক্ষিত (ব্লক অসম্ভব)' : 'Protected Account'}</span>
                                    </div>
                                  )}

                                  {/* 3. Role Toggle (Admin / User) */}
                                  {!isPrimaryOwner && !isSelf && (
                                    <button
                                      onClick={() => {
                                        setOpenMenuUid(null);
                                        handleToggleRole(u);
                                      }}
                                      className="w-full text-left px-3.5 py-2.5 hover:bg-slate-100 dark:hover:bg-slate-700/60 flex items-center gap-2.5 font-medium transition-colors text-slate-700 dark:text-slate-200 border-t border-slate-100 dark:border-slate-700/60"
                                    >
                                      <span>👑</span>
                                      <span>
                                        {u.role === 'admin'
                                          ? (isBn ? 'সাধারণ ইউজার বানান' : 'Demote to Regular User')
                                          : (isBn ? 'এডমিন বানিয়ে দিন' : 'Make Admin')}
                                      </span>
                                    </button>
                                  )}
                                </div>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB: CONTENT & PERSONALITIES / BOOKS MANAGEMENT */}
      {activeTab === 'content' && (
        <div className="space-y-6">
          {/* Top Bar with Category Filter */}
          <div className="bg-slate-50 dark:bg-slate-900/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-700/60 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                  <span>✍️</span>
                  <span>{isBn ? 'মহৎ ব্যক্তিত্ব ও বইয়ের সারসংক্ষেপ ম্যানেজমেন্ট' : 'Manage Famous Personalities & Book Summaries'}</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {isBn
                    ? 'এডমিন প্যানেল থেকে সহজে নতুন ব্যক্তিত্ব ও বইয়ের তথ্য প্রফেশনালভাবে ফটোসহ ডাটাবেজে যুক্ত বা সম্পাদনা করুন।'
                    : 'Easily add or edit personality bios, book summaries, and images live in Firestore database.'}
                </p>
              </div>

              {/* Add Button */}
              <button
                type="button"
                onClick={() => handleOpenAddModal(contentFilter === 'Book Summaries' ? 'book' : 'personality')}
                className="px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-amber-500/25 transition-all flex items-center gap-2 shrink-0"
              >
                <span className="text-lg font-black">+</span>
                <span>
                  {contentFilter === 'Book Summaries'
                    ? (isBn ? 'নতুন বই যুক্ত করুন' : 'Add New Book')
                    : (isBn ? 'নতুন ব্যক্তিত্ব যুক্ত করুন' : 'Add New Personality')}
                </span>
              </button>
            </div>

            {/* Category Filter Pills */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-2 border-t border-slate-200 dark:border-slate-700/60">
              <button
                type="button"
                onClick={() => setContentFilter('Great Personalities')}
                className={`p-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 border transition-all ${
                  contentFilter === 'Great Personalities'
                    ? 'bg-amber-500 text-white border-amber-500 shadow-md shadow-amber-500/20'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400'
                }`}
              >
                <span className="text-base">👤</span>
                <span>{isBn ? 'মহৎ ব্যক্তিত্ব (Personalities)' : 'Great Personalities'}</span>
                <span className="ml-1 px-2 py-0.5 text-[10px] rounded-full bg-black/15 font-black">
                  {customFacts.filter(f => f.category === 'Great Personalities' || f.category === 'মহৎ ব্যক্তিত্ব').length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setContentFilter('Book Summaries')}
                className={`p-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 border transition-all ${
                  contentFilter === 'Book Summaries'
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-indigo-400'
                }`}
              >
                <span className="text-base">📚</span>
                <span>{isBn ? 'বইয়ের সারসংক্ষেপ (Book Summaries)' : 'Book Summaries'}</span>
                <span className="ml-1 px-2 py-0.5 text-[10px] rounded-full bg-black/15 font-black">
                  {customFacts.filter(f => f.category === 'Book Summaries' || f.category === 'বইয়ের সারসংক্ষেপ').length}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setContentFilter('all')}
                className={`p-3 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 border transition-all ${
                  contentFilter === 'all'
                    ? 'bg-slate-800 text-white dark:bg-slate-200 dark:text-slate-900 border-slate-800 shadow-md'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400'
                }`}
              >
                <span className="text-base">📂</span>
                <span>{isBn ? 'সব কনটেন্ট (All Content)' : 'All Content'}</span>
                <span className="ml-1 px-2 py-0.5 text-[10px] rounded-full bg-black/15 font-black">
                  {customFacts.length}
                </span>
              </button>
            </div>
          </div>

          {/* Grid of Cards List + Plus Add Box */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Item Cards List */}
              {customFacts
                .filter((f) => {
                  if (contentFilter === 'Great Personalities') {
                    return f.category === 'Great Personalities' || f.category === 'মহৎ ব্যক্তিত্ব';
                  }
                  if (contentFilter === 'Book Summaries') {
                    return f.category === 'Book Summaries' || f.category === 'বইয়ের সারসংক্ষেপ';
                  }
                  return true;
                })
                .map((fact) => {
                  const isPersonality = fact.category === 'Great Personalities' || fact.category === 'মহৎ ব্যক্তিত্ব';
                  const isBook = fact.category === 'Book Summaries' || fact.category === 'বইয়ের সারসংক্ষেপ';

                  const itemTitle = fact.title
                    ? (typeof fact.title === 'string' ? fact.title : (fact.title[language] || fact.title['bn'] || fact.title['en']))
                    : (isPersonality ? (isBn ? 'মহৎ ব্যক্তিত্ব' : 'Personality') : isBook ? (isBn ? 'বইয়ের সারসংক্ষেপ' : 'Book Summary') : fact.category);

                  const itemSubtitle = fact.subtitle
                    ? (typeof fact.subtitle === 'string' ? fact.subtitle : (fact.subtitle[language] || fact.subtitle['bn'] || fact.subtitle['en']))
                    : '';

                  const itemText = typeof fact.text === 'string' ? fact.text : (fact.text?.bn || fact.text?.en || '');

                  return (
                    <div
                      key={fact.id}
                      className="p-5 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/70 shadow-sm hover:shadow-md hover:border-amber-400 dark:hover:border-amber-500/60 transition-all flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-3">
                        {/* Header Badge & Date */}
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${
                              isPersonality
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300'
                                : isBook
                                ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/60 dark:text-indigo-300'
                                : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300'
                            }`}
                          >
                            {isPersonality
                              ? (isBn ? '👤 মহৎ ব্যক্তিত্ব' : '👤 Personality')
                              : isBook
                              ? (isBn ? '📚 বইয়ের সারসংক্ষেপ' : '📚 Book Summary')
                              : (isBn ? `💡 ${fact.category}` : `💡 ${fact.category}`)}
                          </span>

                          {fact.date && (
                            <span className="text-[11px] text-slate-400 dark:text-slate-500 font-medium flex items-center gap-1">
                              📅 {fact.date}
                            </span>
                          )}
                        </div>

                        {/* Image & Title Header */}
                        <div className="flex items-start gap-3">
                          {fact.imageUrl ? (
                            <img
                              src={fact.imageUrl}
                              alt={itemTitle}
                              className="w-16 h-16 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shrink-0 bg-slate-100"
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none';
                              }}
                            />
                          ) : (
                            <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 font-bold text-lg flex items-center justify-center shrink-0">
                              {isPersonality ? '👤' : isBook ? '📚' : '💡'}
                            </div>
                          )}

                          <div className="space-y-0.5 flex-1 min-w-0">
                            <h4 className="text-base font-bold text-slate-900 dark:text-slate-100 truncate">
                              {itemTitle}
                            </h4>
                            {itemSubtitle && (
                              <p className="text-xs font-semibold text-amber-600 dark:text-amber-400 truncate">
                                {itemSubtitle}
                              </p>
                            )}
                          </div>
                        </div>

                        {/* Body Text Excerpt */}
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-4 whitespace-pre-line bg-slate-50 dark:bg-slate-900/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                          {itemText}
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-700/60">
                        <button
                          type="button"
                          onClick={() => handleEditCustomFact(fact)}
                          className="px-3.5 py-1.5 bg-slate-100 dark:bg-slate-700 hover:bg-amber-100 dark:hover:bg-amber-900/40 text-slate-700 dark:text-slate-200 hover:text-amber-700 dark:hover:text-amber-300 font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5"
                        >
                          <span>✏️</span>
                          <span>{isBn ? 'সম্পাদনা করুন' : 'Edit'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleDeleteCustomFact(fact.id)}
                          className="px-3.5 py-1.5 bg-rose-50 dark:bg-rose-900/30 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-600 dark:text-rose-300 font-bold text-xs rounded-xl transition-colors flex items-center gap-1.5"
                        >
                          <span>🗑️</span>
                          <span>{isBn ? 'মুছে ফেলুন' : 'Delete'}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}

              {/* Plus Icon Empty Card Box (Placed at the end of all items) */}
              <div
                onClick={() => handleOpenAddModal(contentFilter === 'Book Summaries' ? 'book' : 'personality')}
                className="border-2 border-dashed border-amber-300 dark:border-amber-700/60 hover:border-amber-500 dark:hover:border-amber-400 bg-amber-50/40 dark:bg-slate-800/40 hover:bg-amber-100/60 dark:hover:bg-slate-800 rounded-2xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[220px] gap-3 group shadow-sm"
              >
                <div className="w-14 h-14 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-3xl group-hover:scale-110 transition-transform shadow-md shadow-amber-500/20">
                  +
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
                    {contentFilter === 'Book Summaries'
                      ? (isBn ? 'নতুন বইয়ের সারসংক্ষেপ যুক্ত করতে এখানে ক্লিক করুন' : 'Click here to add new book summary')
                      : (isBn ? 'নতুন ব্যক্তিত্ব যুক্ত করতে এখানে ক্লিক করুন' : 'Click here to add new personality')}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {isBn ? 'নতুন এন্ট্রি তৈরি করতে প্লাস ঘরটিতে চাপ দিন' : 'Click this plus box to create a new entry'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Modal Popup */}
          {showFormModal && (
            <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
              <div className="bg-white dark:bg-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 p-6 space-y-5 my-8 max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
                  <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                    <span>{contentType === 'personality' ? '👤' : contentType === 'book' ? '📚' : '💡'}</span>
                    <span>
                      {editingFactId
                        ? (isBn ? 'তথ্য পরিবর্তন ও এডিট করুন' : 'Edit Entry')
                        : contentType === 'personality'
                        ? (isBn ? 'নতুন মহৎ ব্যক্তিত্ব যুক্ত করুন' : 'Add New Personality Profile')
                        : contentType === 'book'
                        ? (isBn ? 'নতুন বইয়ের সারসংক্ষেপ যুক্ত করুন' : 'Add New Book Summary')
                        : (isBn ? 'নতুন কাস্টম তথ্য যুক্ত করুন' : 'Add New Custom Fact')}
                    </span>
                  </h3>
                  <button
                    onClick={() => setShowFormModal(false)}
                    className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-lg rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                  >
                    ✕
                  </button>
                </div>

                <form onSubmit={handleSaveContent} className="space-y-4">
                  {/* Photo / Image Upload Section */}
                  {contentType === 'book' ? (
                    /* Book Image Notice: Auto Generated based on Title */
                    <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-800 dark:text-amber-300 flex items-center gap-2.5">
                      <span className="text-xl shrink-0">📚</span>
                      <div>
                        <p className="font-bold">
                          {isBn ? 'স্বয়ংক্রিয় কভার ফটো সক্রিয়' : 'Automatic Cover Photo Enabled'}
                        </p>
                        <p className="text-[11px] text-amber-700/80 dark:text-amber-400/80 mt-0.5">
                          {isBn
                            ? 'বইয়ের জন্য আলাদা কোনো ছবি লিঙ্ক বা ফাইল দিতে হবে না। প্রকাশ করার পর বইয়ের নাম অনুযায়ী স্বয়ংক্রিয়ভাবে আকর্ষণীয় কভার ছবি যুক্ত হবে।'
                            : 'No image upload required for books. An iconic book cover image will be automatically set based on the book name.'}
                        </p>
                      </div>
                    </div>
                  ) : (
                    /* Personality / Custom Fact Gallery Image Upload */
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                          <span>🖼️</span>
                          <span>{isBn ? 'গ্যালারি থেকে ছবি আপলোড করুন' : 'Upload Photo from Gallery'}</span>
                        </label>
                      </div>

                      {/* Dimension and Size Requirements */}
                      <div className="mb-2.5 p-2.5 bg-amber-500/10 dark:bg-slate-800/90 rounded-xl border border-amber-500/20 dark:border-slate-700 text-[11px] text-slate-700 dark:text-slate-300 space-y-1">
                        <p className="font-semibold text-amber-700 dark:text-amber-400 flex items-center gap-1">
                          <span>📸</span>
                          <span>{isBn ? 'পাসপোর্ট সাইজ ফটো গাইডলাইন:' : 'Passport Photo Guidelines:'}</span>
                        </p>
                        <p>• {isBn ? 'পাসপোর্ট ফরম্যাট: ৩২০ × ৩২০ পিক্সেল (১:১ পাসপোর্ট স্কয়ার পোর্ট্রেট)' : 'Format: 320 × 320 pixels (1:1 square passport portrait)'}</p>
                        <p>• {isBn ? 'স্বয়ংক্রিয় প্রসেসিং: গ্যালারি থেকে যেকোনো ছবি বেছে নিলেই সেটি অটোমেটিক অরিজিনাল চেহারার মিল রেখে হাই-কোয়ালিটি ব্ল্যাক অ্যান্ড হোয়াইটে ক্রপ ও কনভার্ট হয়ে যাবে।' : 'Auto Processing: Selecting any photo will automatically center-crop and convert it into a crisp black & white studio passport photo.'}</p>
                        <p>• {isBn ? 'সাইজ অপটিমাইজেশন: সর্বোচ্চ কম মেমোরি খরচ (মাত্র ১০-১৫ KB), যা তাৎক্ষণিক লোড হয়।' : 'Ultra-light Storage: Highly compressed (~10-15 KB) for instant fast loading.'}</p>
                      </div>

                      {/* File Input button & URL Fallback */}
                      <div className="flex flex-col sm:flex-row gap-2">
                        <label className="flex-1 cursor-pointer flex items-center justify-center gap-2 px-3.5 py-2.5 bg-amber-50 dark:bg-slate-800 hover:bg-amber-100 dark:hover:bg-slate-700 border border-dashed border-amber-300 dark:border-amber-700/60 rounded-xl text-xs font-bold text-amber-800 dark:text-amber-300 transition-colors shadow-xs">
                          <span>📁</span>
                          <span>{isBn ? 'গ্যালারি / ডিভাইস থেকে ছবি বেছে নিন' : 'Select Photo from Gallery'}</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleGalleryFileUpload}
                            className="hidden"
                          />
                        </label>
                      </div>

                      {/* Image Preview */}
                      {imageUrl.trim() && (
                        <div className="mt-2.5 flex items-center justify-between p-2.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl">
                          <div className="flex items-center gap-3">
                            <img
                              src={imageUrl}
                              alt="Preview"
                              className="w-14 h-14 rounded-xl object-cover bg-slate-200 border border-slate-300 dark:border-slate-600 shrink-0 shadow-xs"
                              referrerPolicy="no-referrer"
                              onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none';
                              }}
                            />
                            <div>
                              <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                                {isBn ? 'ছবি সিলেক্ট করা হয়েছে' : 'Photo Selected'}
                              </p>
                              <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                                ✓ {isBn ? 'ছবি প্রদর্শনের জন্য তৈরি' : 'Ready for publication'}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setImageUrl('')}
                            className="px-3 py-1.5 text-xs text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg font-bold transition-colors"
                          >
                            {isBn ? 'ছবি সরান' : 'Remove'}
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Name / Title */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {contentType === 'personality'
                        ? (isBn ? 'ব্যক্তিত্বের নাম / শিরোনাম' : 'Personality Name / Title')
                        : contentType === 'book'
                        ? (isBn ? 'বইয়ের নাম / শিরোনাম' : 'Book Title / Name')
                        : (isBn ? 'শিরোনাম' : 'Title')}
                    </label>
                    <input
                      type="text"
                      placeholder={isBn ? 'যেমন: কাজী নজরুল ইসলাম / Atomic Habits / আলবার্ট আইনস্টাইন' : 'e.g. Kazi Nazrul Islam / Atomic Habits'}
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    />
                  </div>

                  {/* Role / Subtitle / Author */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      {contentType === 'personality'
                        ? (isBn ? 'পদবি / পরিচয় (যেমন: জাতীয় কবি ও দার্শনিক)' : 'Role / Title (e.g. National Poet)')
                        : contentType === 'book'
                        ? (isBn ? 'লেখকের নাম (যেমন: লেখক জেমস ক্লিয়ার)' : 'Author Name (e.g. James Clear)')
                        : (isBn ? 'উপশিরোনাম / সংক্ষিপ্ত পরিচয়' : 'Subtitle')}
                    </label>
                    <input
                      type="text"
                      placeholder={isBn ? 'যেমন: জাতীয় কবি ও বিদ্রোহী কবি / লেখক: জেমস ক্লিয়ার' : 'e.g. National Poet & Philosopher / Author: James Clear'}
                      value={subtitle}
                      onChange={(e) => setSubtitle(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    />
                  </div>

                  {/* AI Auto-Generate Button for Personality or Book */}
                  {(contentType === 'personality' || contentType === 'book') && (
                    <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-gradient-to-r from-amber-500/10 via-purple-500/10 to-blue-500/10 border border-amber-500/30">
                      <div className="text-xs text-slate-700 dark:text-slate-300">
                        <span className="font-bold block text-amber-800 dark:text-amber-300">
                          {contentType === 'personality'
                            ? (isBn ? '🤖 নাম লিখে AI দিয়ে সম্পূর্ণ জীবনী রচনা তৈরি করুন' : '🤖 Auto-generate full biography essay & biodata with AI')
                            : (isBn ? '🤖 বইয়ের নাম লিখে AI দিয়ে সারসংক্ষেপ তৈরি করুন' : '🤖 Auto-generate book summary with AI')}
                        </span>
                        <span className="text-[11px] text-slate-500 dark:text-slate-400">
                          {isBn ? 'টপিক শিরোনামসহ (##) ৫০০-৮০০ শব্দের সহজ ও প্রামাণ্য রচনা তৈরি হবে, যা আপনি এডিটও করতে পারবেন।' : 'Generates a 500–800 word structured essay with ## topic headings.'}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleGenerateAiContent}
                        disabled={isGeneratingAi || !title.trim()}
                        className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-bold text-xs shrink-0 flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                      >
                        {isGeneratingAi ? (
                          <>
                            <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            <span>{isBn ? 'তৈরি হচ্ছে...' : 'Generating...'}</span>
                          </>
                        ) : (
                          <>
                            <span>✨</span>
                            <span>{isBn ? 'AI দিয়ে লিখুন' : 'Generate with AI'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  {/* Personality Specific Detailed Fields */}
                  {contentType === 'personality' ? (
                    <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-4">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400 flex items-center gap-2">
                        <span>✨</span>
                        <span>{isBn ? 'ব্যক্তিত্বের বায়োডাটা ও রচনা (বইয়ের মতো টপিকভিত্তিক নিবন্ধ)' : 'Personality Biodata & Essay'}</span>
                      </h4>

                      {/* Full Topic-Headed Essay (Markdown with ## headings, like Books) */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                          <span>📖</span>
                          <span>{isBn ? 'সম্পূর্ণ জীবনী রচনা (## টপিক শিরোনামসহ ৫০০–৮০০ শব্দের নিবন্ধ)' : 'Full Biographical Essay (500–800 words with ## topic headings)'}</span>
                        </label>
                        <textarea
                          rows={8}
                          placeholder={isBn ? '## কেন তিনি গুরুত্বপূর্ণ?\n...\n\n## মানুষ হিসেবে কেমন ছিলেন ও তাঁর জীবনদর্শন\n...\n\n## প্রধান কাজ ও সৃষ্টি\n* ...' : '## Why Are They Important?\n...\n\n## Character & Worldview\n...'}
                          value={details}
                          onChange={(e) => setDetails(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500 focus:outline-none font-mono"
                        />
                        <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                          💡 {isBn ? 'এখানে ## শিরোনাম দিয়ে লেখা রচনাটি বইয়ের সারাংশের মতোই সুন্দর অনুচ্ছেদ ও পয়েন্ট আকারে প্রোফাইল পেজে দেখাবে।' : 'Markdown with ## headings renders as a clean book-style article.'}
                        </p>
                      </div>

                      {/* Quick Biodata Box */}
                      <div className="p-3 bg-amber-500/5 dark:bg-slate-800/80 rounded-xl border border-amber-500/20 dark:border-slate-700 space-y-3">
                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                          <span>📋</span>
                          <span>{isBn ? 'এক নজরে বায়োডাটা (প্রোফাইল পিকচারের নিচের বক্স)' : 'Quick Biodata (Box below photo)'}</span>
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                              {isBn ? 'আয়ুষ্কাল (কত বছর বেঁচে ছিলেন)' : 'Lifespan / Duration'}
                            </label>
                            <input
                              type="text"
                              placeholder={isBn ? 'যেমন: ২৪ মে ১৮৯৯ – ২৯ আগস্ট ১৯৭৬ (৭৭ বছর)' : 'e.g. May 24, 1899 – Aug 29, 1976 (77 yrs)'}
                              value={lifespan}
                              onChange={(e) => setLifespan(e.target.value)}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg text-xs text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                              {isBn ? 'পেশা ও প্রধান পরিচয়' : 'Profession & Identity'}
                            </label>
                            <input
                              type="text"
                              placeholder={isBn ? 'যেমন: জাতীয় কবি, সাংবাদিক ও সঙ্গীতসাধক' : 'e.g. National Poet, Journalist'}
                              value={profession}
                              onChange={(e) => setProfession(e.target.value)}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg text-xs text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                              {isBn ? 'দেশ / জাতীয়তা' : 'Country / Nationality'}
                            </label>
                            <input
                              type="text"
                              placeholder={isBn ? 'যেমন: বাংলাদেশ (বাঙালি)' : 'e.g. Bangladesh (Bengali)'}
                              value={nationality}
                              onChange={(e) => setNationality(e.target.value)}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg text-xs text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-400 mb-1">
                              {isBn ? 'প্রধান কাজ / অবদান' : 'Key Contribution'}
                            </label>
                            <input
                              type="text"
                              placeholder={isBn ? 'যেমন: ৩,০০০+ গান রচনা ও স্বাধীনতার প্রেরণা' : 'e.g. 3000+ Songs & Freedom Inspiration'}
                              value={keyContribution}
                              onChange={(e) => setKeyContribution(e.target.value)}
                              className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg text-xs text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Section 1: Personality Traits */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                          <span>👤</span>
                          <span>{isBn ? 'মানুষ হিসেবে তিনি কেমন ছিলেন? (মনস্তত্ত্ব ও চরিত্র)' : 'What kind of person were they? (Personality Traits)'}</span>
                        </label>
                        <textarea
                          rows={3}
                          placeholder={isBn ? 'যেমন: তিনি ছিলেন পরম দয়ালু, অসাম্প্রদায়িক ও স্পষ্টভাষী মানুষ...' : 'e.g. Kind-hearted, fearless, and empathetic personality...'}
                          value={personalityTraits}
                          onChange={(e) => setPersonalityTraits(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                        />
                      </div>

                      {/* Section 2: Main Work */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                          <span>💼</span>
                          <span>{isBn ? 'তিনি কী কাজ করেছিলেন? (প্রধান কর্মকাণ্ড ও সৃষ্টি)' : 'What work did they do? (Main Work & Contributions)'}</span>
                        </label>
                        <textarea
                          rows={4}
                          placeholder={isBn ? 'যেমন: কবিতা, গান, উপন্যাস রচনা এবং শোষিত মানুষের পক্ষে সাংবাদিকতা...' : 'e.g. Major writings, literary creations, social movements...'}
                          value={mainWork}
                          onChange={(e) => setMainWork(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                        />
                      </div>

                      {/* Section 3: Major Achievements */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                          <span>🏆</span>
                          <span>{isBn ? 'জীবনের বড় বড় সফলতা ও অর্জনসমূহ (প্রতি লাইনে ১টি করে লিখুন)' : 'Major Life Achievements (One per line)'}</span>
                        </label>
                        <textarea
                          rows={3}
                          placeholder={isBn ? 'জাতীয় কবির মর্যাদা লাভ\nজগত্তারিণী স্বর্ণপদক প্রাপ্তি\nএকুশে পদক (১৯৭৬)' : 'National Poet honor\nJagattarini Gold Medal\nEkushey Padak (1976)'}
                          value={achievements}
                          onChange={(e) => setAchievements(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                        />
                      </div>

                      {/* Section 4: Struggles, Controversies & Criticisms */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                          <span>⚡</span>
                          <span>{isBn ? 'বিতর্কিত সিদ্ধান্ত, নীতিগত ও মানবতা বিরোধী সমালোচনা এবং বিরোধী ক্ষোভ' : 'Controversial Actions, Anti-Humanitarian Criticisms & Opposition'}</span>
                        </label>
                        <textarea
                          rows={4}
                          placeholder={isBn ? 'শাসনকালের বিতর্কিত পদক্ষেপ, প্রশাসনিক ব্যর্থতা, বিরোধী পক্ষের ক্ষোভ এবং আন্তর্জাতিক বা সামাজিক সমালোচনা...' : 'e.g. Controversial policy decisions, administrative failures, opposition hatred/grievances, human rights criticisms...'}
                          value={challengesAndCriticisms}
                          onChange={(e) => setChallengesAndCriticisms(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                        />
                      </div>

                      {/* Section 5: Legacy & Why Famous */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                          <span>🌟</span>
                          <span>{isBn ? 'কেন বিখ্যাত এবং মানুষ কেন মনে রাখে? (চিরন্তন অবদান)' : 'Why Famous & Legacy'}</span>
                        </label>
                        <textarea
                          rows={3}
                          placeholder={isBn ? 'অন্যায়ের বিরুদ্ধে রুখে দাঁড়ানোর অদম্য প্রেরণা ও কালজয়ী গান-কবিতা...' : 'e.g. Timeless inspiring poetry, songs, and legacy...'}
                          value={legacy}
                          onChange={(e) => setLegacy(e.target.value)}
                          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  ) : (
                    /* General Text Details for Books / Facts */
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                          {contentType === 'book'
                            ? (isBn ? 'বইয়ের মূল সারসংক্ষেপ' : 'Book Summary')
                            : (isBn ? 'বিস্তারিত তথ্য' : 'Detailed Text')}
                        </label>
                        <textarea
                          rows={contentType === 'book' ? 4 : 6}
                          placeholder={
                            isBn
                              ? contentType === 'book'
                                ? 'বইটির মূল শিক্ষণীয় বিষয়, সারাংশ ও অধ্যায়ভিত্তিক গুরুত্বপূর্ণ অংশ লিখুন...'
                                : 'তথ্য বা বিষয়বস্তু বিস্তারিত লিখুন...'
                              : 'Write book summary or detailed facts...'
                          }
                          value={details}
                          onChange={(e) => setDetails(e.target.value)}
                          className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                        />
                        {contentType !== 'book' && (
                          <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                            💡 {isBn ? 'আপনি যেকোনো ভাষায় তথ্য দিতে পারেন। অ্যাপের ইউজাররা স্বয়ংক্রিয়ভাবে এটি দেখতে পাবেন।' : 'You can type in any language. App users will see this entry smoothly.'}
                          </p>
                        )}
                      </div>
                      
                      {contentType === 'book' && (
                        <>
                          <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                              <span>🌱</span>
                              <span>{isBn ? 'বাস্তব জীবনে প্রয়োগ' : 'Practical Application'}</span>
                            </label>
                            <textarea
                              rows={3}
                              placeholder={
                                isBn
                                  ? 'এই বইটি থেকে আমরা বাস্তব জীবনে কী শিক্ষা নিতে পারি তা লিখুন...'
                                  : 'Write practical lessons to apply in real life...'
                              }
                              value={practicalApplication}
                              onChange={(e) => setPracticalApplication(e.target.value)}
                              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
                              <span>🛒</span>
                              <span>{isBn ? 'বই কেনার অ্যাফিলিয়েট / পারচেজ লিঙ্ক (ঐচ্ছিক)' : 'Book Purchase / Affiliate Link (Optional)'}</span>
                            </label>
                            <input
                              type="url"
                              placeholder={
                                isBn
                                  ? 'যেমন: https://rokomari.com/... অথবা Amazon লিংক (ফাঁকা রাখলে স্বয়ংক্রিয় স্টোর লিংক ব্যবহৃত হবে)'
                                  : 'e.g. https://www.amazon.com/dp/... (leave empty for automatic store search link)'
                              }
                              value={purchaseLink}
                              onChange={(e) => setPurchaseLink(e.target.value)}
                              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-xl text-xs sm:text-sm text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-amber-500 focus:outline-none"
                            />
                            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                              💡 {isBn ? 'এই লিংকটি সারাংশের শেষে "Buy the Book" বাটনে ব্যবহৃত হবে।' : 'This link will be used for the "Buy the Book" button at the end of the summary.'}
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-700">
                    <button
                      type="button"
                      onClick={() => setShowFormModal(false)}
                      className="px-4 py-2 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs sm:text-sm rounded-xl transition-colors"
                    >
                      {isBn ? 'বাতিল' : 'Cancel'}
                    </button>

                    <button
                      type="submit"
                      disabled={isPublishing}
                      className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-amber-500/25 transition-all flex items-center gap-2 disabled:opacity-50"
                    >
                      {isPublishing ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>{isBn ? 'সংরক্ষণ হচ্ছে...' : 'Saving...'}</span>
                        </>
                      ) : (
                        <>
                          <span>💾</span>
                          <span>
                            {editingFactId
                              ? (isBn ? 'আপডেট সম্পন্ন করুন' : 'Save Changes')
                              : (isBn ? 'ডাটাবেজে প্রকাশ করুন' : 'Publish to Firestore')}
                          </span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: FACT ANALYTICS & CATEGORY REPORT */}
      {activeTab === 'stats' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 bg-gradient-to-br from-amber-500/10 to-amber-600/5 dark:from-amber-500/20 dark:to-amber-900/10 rounded-2xl border border-amber-200 dark:border-amber-700/50">
              <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                {isBn ? 'সর্বমোট জেনারেটকৃত ফ্যাক্ট' : 'Total Facts Generated'}
              </p>
              <p className="text-3xl font-black text-slate-800 dark:text-slate-100 mt-2">
                {analytics?.totalFactsGenerated ?? 0}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {isBn ? 'সিস্টেমের সমস্ত ইউজারের ইতিহাস থেকে গণনাকৃত' : 'Aggregated across all registered users'}
              </p>
            </div>

            <div className="p-5 bg-gradient-to-br from-blue-500/10 to-blue-600/5 dark:from-blue-500/20 dark:to-blue-900/10 rounded-2xl border border-blue-200 dark:border-blue-700/50">
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                {isBn ? 'মোট ক্যাটাগরি সংখ্যা' : 'Active Fact Categories'}
              </p>
              <p className="text-3xl font-black text-slate-800 dark:text-slate-100 mt-2">
                {analytics ? Object.keys(analytics.categoryBreakdown).length : 0}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {isBn ? 'বিজ্ঞান, ইতিহাস, মহাকাশ, প্রযুক্তি ইত্যাদি' : 'Science, History, Space, Tech, News, etc.'}
              </p>
            </div>
          </div>

          {/* Category Breakdown Progress Bars */}
          <div className="p-5 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-700/60 space-y-4">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
              </svg>
              {isBn ? 'ক্যাটাগরি ভিত্তিক ফ্যাক্ট জেনারেট রিপোর্ট' : 'Category Wise Fact Breakdown'}
            </h3>

            {loadingAnalytics ? (
              <p className="text-xs text-slate-400">{isBn ? 'ডাটা লোড হচ্ছে...' : 'Loading analytics...'}</p>
            ) : !analytics || Object.keys(analytics.categoryBreakdown).length === 0 ? (
              <p className="text-xs text-slate-500">{isBn ? 'এখনও কোনো ক্যাটাগরির ডাটা জমা হয়নি।' : 'No category breakdown available yet.'}</p>
            ) : (
              <div className="space-y-3 pt-2">
                {Object.entries(analytics.categoryBreakdown).map(([category, rawCount]) => {
                  const count = Number(rawCount) || 0;
                  const total = Number(analytics.totalFactsGenerated) || 0;
                  const percentage = total > 0
                    ? Math.round((count / total) * 100)
                    : 0;

                  return (
                    <div key={category} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                        <span className="capitalize">{category}</span>
                        <span>
                          {count} {isBn ? 'টি ফ্যাক্ট' : 'facts'} ({percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-500 rounded-full transition-all duration-500"
                          style={{ width: `${Math.max(percentage, 4)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: API USAGE & COSTS */}
      {activeTab === 'costs' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 bg-gradient-to-br from-amber-500/10 to-amber-600/5 dark:from-amber-500/20 dark:to-amber-900/10 rounded-2xl border border-amber-200 dark:border-amber-700/50">
              <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                {isBn ? 'সর্বমোট আনুমানিক ক্রেডিট/এপিআই খরচ' : 'Total Estimated API Credits Spent'}
              </p>
              <p className="text-3xl font-black text-slate-800 dark:text-slate-100 mt-2">
                ⚡ {analytics?.totalCreditsSpent ?? 0}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {isBn ? 'সমস্ত ইউজারের ফ্যাক্ট জেনারেটের মোট আনুমানিক ব্যবহার' : 'Estimated credits consumed across all facts'}
              </p>
            </div>

            <div className="p-5 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-700">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                {isBn ? 'সাধারণ ফ্যাক্ট জেনারেট খরচ' : 'Standard AI Facts Usage'}
              </p>
              <p className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-2">
                ⚡ {analytics?.standardCreditsSpent ?? 0}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {analytics?.standardFactsCount ?? 0} {isBn ? 'টি সাধারণ ফ্যাক্ট (১ পয়েন্ট/ফ্যাক্ট)' : 'Standard Facts (1 pt/fact)'}
              </p>
            </div>

            <div className="p-5 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-700">
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                {isBn ? 'লাইভ সার্চ ফ্যাক্ট খরচ' : 'Live Search Facts Usage'}
              </p>
              <p className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-2">
                ⚡ {analytics?.searchCreditsSpent ?? 0}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {analytics?.searchFactsCount ?? 0} {isBn ? 'টি লাইভ সার্চ ফ্যাক্ট (৩ পয়েন্ট/ফ্যাক্ট)' : 'Search Facts (3 pts/fact)'}
              </p>
            </div>
          </div>

          {/* Rate & Credit System Explanation */}
          <div className="p-5 bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {isBn ? 'সিস্টেম এপিআই খরচ হিসেব করার নিয়মাবলী' : 'System API Usage Calculation Standard'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700/60 space-y-1">
                <p className="font-bold text-slate-800 dark:text-slate-200">
                  🤖 {isBn ? 'সাধারণ ফ্যাক্ট জেনারেট:' : 'Standard Fact Generation:'}
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  {isBn ? 'প্রতি ফ্যাক্ট কার্ডে আনুমানিক ১ পয়েন্ট এপিআই ইউসেজ।' : 'Costs approx. 1 point per generated fact.'}
                </p>
              </div>

              <div className="p-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700/60 space-y-1">
                <p className="font-bold text-amber-600 dark:text-amber-400">
                  🔍 {isBn ? 'লাইভ ওয়েব সার্চ ফ্যাক্ট:' : 'Live Web Search Fact:'}
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  {isBn ? 'প্রতি সার্চ-গ্রাউন্ডেড ফ্যাক্টে ৩ পয়েন্ট এপিআই ইউসেজ।' : 'Costs approx. 3 points per search-grounded fact.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ANNOUNCEMENT */}
      {activeTab === 'announcement' && (
        <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-700/50 space-y-4">
          <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            {isBn ? 'সিস্টেম ঘোষণা বার্তা পাঠান বা আপডেট করুন' : 'Broadcast Global System Announcement'}
          </h3>

          <div>
            <label htmlFor="announcement" className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
              {isBn
                ? 'গ্লোবাল ঘোষণা লিখুন (যা সমস্ত ব্যবহারকারী রিয়েল-টাইমে নোটিফিকেশন হিসেবে দেখতে পাবেন):'
                : 'Enter global announcement (All connected users receive this notification in real-time):'}
            </label>
            <textarea
              id="announcement"
              rows={4}
              value={announcement}
              onChange={(e) => setAnnouncement(e.target.value)}
              placeholder={isBn
                ? 'এখানে আপনার ঘোষণার বিবরণ লিখুন...'
                : 'Enter announcement text here... Users will instantly receive this notification.'}
              className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 text-slate-800 dark:text-slate-200 resize-y text-xs sm:text-sm"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSaveAnnouncement}
              disabled={isSavingAnnouncement}
              className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-sm transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {isSavingAnnouncement
                ? (isBn ? 'সংরক্ষণ করা হচ্ছে...' : 'Saving...')
                : (isBn ? 'ঘোষণা প্রকাশ করুন' : 'Publish Announcement')}
            </button>

            <button
              onClick={handleClearAnnouncement}
              disabled={isSavingAnnouncement || !announcement}
              className="px-6 py-2.5 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 font-semibold text-xs sm:text-sm rounded-xl transition-colors disabled:opacity-50"
            >
              {isBn ? 'মুছুন' : 'Clear'}
            </button>
          </div>

          {announcementMsg && (
            <div
              className={`p-3 rounded-xl text-xs sm:text-sm font-medium ${
                announcementMsg.includes('failed') || announcementMsg.includes('ব্যর্থ') || announcementMsg.includes('Failed')
                  ? 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400'
                  : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'
              }`}
            >
              {announcementMsg}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: UNIVERSAL CONTENT QUALITY CONTROL & AUDIT CENTER */}
      {activeTab === 'audit' && (
        <ContentQualityCenter
          customFacts={customFacts}
          isBn={isBn}
          onEditItem={(item) => {
            handleEditCustomFact(item);
            setActiveTab('content');
          }}
        />
      )}
    </div>
  );
};

export default AdminScreen;
