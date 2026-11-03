import React, { useState, useCallback, useEffect, useMemo, useContext, useRef } from 'react';
import HomeScreen from './components/HomeScreen';
import CategoryScreen from './components/CategoryScreen';
import { PersonalitiesScreen } from './components/PersonalitiesScreen';
import { BookSummariesScreen } from './components/BookSummariesScreen';
import Header from './components/Header';
import HistoryScreen from './components/HistoryScreen';
import FavoritesScreen from './components/FavoritesScreen';
import { AdminScreen } from './components/AdminScreen';
import ConfirmationModal from './components/ConfirmationModal';
import Toast from './components/Toast';
import ResearchModal from './components/ResearchModal';
import AuthModal from './components/AuthModal';
import LearnScreen from './components/LearnScreen';
import { SubjectsScreen } from './components/SubjectsScreen';
import { ExploreScreen } from './components/ExploreScreen';
import SubjectDetailScreen from './components/SubjectDetailScreen';
import TopicDetailScreen from './components/TopicDetailScreen';
import CreatureDetailScreen from './components/CreatureDetailScreen';
import { BottomNav, type BottomNavTab } from './components/BottomNav';
import { fetchFacts, fetchFactOfTheDay } from './services/geminiService';
import { trackEvent } from './services/analyticsService';
import { firestoreService } from './services/firestoreService';
import { authService } from './services/authService';
import type { View, Fact, Language, TranslatedString, HistoryData, Source, Theme, FactReadStats } from './types';
import { CATEGORY_DATA, UI_TEXT } from './components/constants';
import { DEFAULT_CUSTOM_FACTS } from './services/initialContent';
import { isTextInLanguage } from './services/languageUtils';
import { getFallbackFacts } from './services/fallbackData';
import { getCategorySources } from './services/categorySources';
import { AppContext } from './context/AppContext';
import { AuthContext, AuthProvider } from './context/AuthContext';
import { useInteractiveAI } from './hooks/useInteractiveAI';

const MAX_RECENT_HISTORY = 100;
const LEGACY_FOTD_BACKUP_CACHE_KEY = 'novafact_fotd_backup_cache';
const FOTD_BACKUP_CACHE_PREFIX = 'novafact_fotd_backup_cache';
const MAX_BACKUP_FOTD = 10;
const LANGUAGE_STORAGE_KEY = 'novafact_language';
const THEME_STORAGE_KEY = 'novafact_theme';

const getFotdBackupCacheKey = (lang: Language) => `${FOTD_BACKUP_CACHE_PREFIX}_${lang}`;

const migrateLegacyFotdBackupCache = () => {
    try {
        const savedLegacy = localStorage.getItem(LEGACY_FOTD_BACKUP_CACHE_KEY);
        if (!savedLegacy) return;
        const parsed = JSON.parse(savedLegacy);
        if (Array.isArray(parsed)) {
            parsed.forEach((fact: TranslatedString) => {
                if (!fact || typeof fact !== 'object') return;
                Object.entries(fact).forEach(([langKey, text]) => {
                    if (typeof text === 'string' && text.trim().length > 0) {
                        const cacheKey = getFotdBackupCacheKey(langKey as Language);
                        const raw = localStorage.getItem(cacheKey);
                        let langFacts: TranslatedString[] = raw ? JSON.parse(raw) : [];
                        const isDup = langFacts.some(f => f[langKey] === text || Object.values(f).includes(text));
                        if (!isDup) {
                            langFacts.unshift({ [langKey]: text } as TranslatedString);
                            if (langFacts.length > MAX_BACKUP_FOTD) {
                                langFacts = langFacts.slice(0, MAX_BACKUP_FOTD);
                            }
                            localStorage.setItem(cacheKey, JSON.stringify(langFacts));
                        }
                    }
                });
            });
        }
        localStorage.removeItem(LEGACY_FOTD_BACKUP_CACHE_KEY);
    } catch (e) {
        console.error("Failed to migrate legacy FOTD backup cache", e);
    }
};

const getBackupFotd = (language: Language): TranslatedString | null => {
    try {
        migrateLegacyFotdBackupCache();
        const cacheKey = getFotdBackupCacheKey(language);
        const savedCache = localStorage.getItem(cacheKey);
        if (savedCache) {
            const backupFacts: TranslatedString[] = JSON.parse(savedCache);
            const usableFacts = backupFacts.filter(f => 
                f && typeof f === 'object' && 
                typeof f[language] === 'string' && 
                f[language].trim().length > 0
            );
            if (usableFacts.length > 0) {
                const randomIndex = Math.floor(Math.random() * usableFacts.length);
                return usableFacts[randomIndex];
            }
        }
    } catch (e) {
        console.error("Failed to get backup FOTD", e);
    }
    return null;
};

const updateBackupFotdCache = (newFact: TranslatedString, activeLanguage?: Language) => {
    if (!newFact || typeof newFact !== 'object' || Object.keys(newFact).length === 0) return;
    try {
        migrateLegacyFotdBackupCache();
        const newVals = Object.values(newFact).filter((v): v is string => typeof v === 'string' && v.trim().length > 0);
        if (newVals.length === 0) return;

        const targetLangs = new Set<Language>();
        if (activeLanguage && typeof newFact[activeLanguage] === 'string' && newFact[activeLanguage].trim().length > 0) {
            targetLangs.add(activeLanguage);
        }
        Object.entries(newFact).forEach(([k, v]) => {
            if (typeof v === 'string' && v.trim().length > 0) {
                targetLangs.add(k as Language);
            }
        });

        targetLangs.forEach(lang => {
            const cacheKey = getFotdBackupCacheKey(lang);
            const savedCache = localStorage.getItem(cacheKey);
            let backupFacts: TranslatedString[] = savedCache ? JSON.parse(savedCache) : [];

            const factTextInLang = newFact[lang];
            const isDuplicate = backupFacts.some(f => {
                if (factTextInLang && f[lang] === factTextInLang) return true;
                return Object.values(f).some(v => typeof v === 'string' && newVals.includes(v));
            });

            if (!isDuplicate) {
                backupFacts.unshift(newFact);
                if (backupFacts.length > MAX_BACKUP_FOTD) {
                    backupFacts = backupFacts.slice(0, MAX_BACKUP_FOTD);
                }
                localStorage.setItem(cacheKey, JSON.stringify(backupFacts));
            }
        });
    } catch (e) {
        console.error("Failed to update backup FOTD cache", e);
    }
};


const getSeenFactsForCategory = (history: HistoryData, category: string, language: Language): string[] => {
  const categoryFacts = history[category] || [];
  return categoryFacts
    .map(fact => {
      if (!fact || !fact.text) return '';
      if (typeof fact.text === 'string') {
        return isTextInLanguage(fact.text, language) ? fact.text : '';
      }
      const langText = fact.text[language];
      if (langText && typeof langText === 'string' && isTextInLanguage(langText, language)) {
        return langText;
      }
      return '';
    })
    .filter(Boolean);
};

const AppContent: React.FC = () => {
  const { user } = useContext(AuthContext);
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [facts, setFacts] = useState<Fact[]>([]);
  const [sources, setSources] = useState<Source[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [skeletonFacts, setSkeletonFacts] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [factOfTheDay, setFactOfTheDay] = useState<TranslatedString | null>(null);
  const [fotdSources, setFotdSources] = useState<Source[]>([]);
  const [isFotdLoading, setIsFotdLoading] = useState<boolean>(true);
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      return (savedLanguage as Language) || 'en';
    } catch (e) {
      console.error("Failed to read language from localStorage", e);
      return 'en';
    }
  });
  const [theme, setTheme] = useState<Theme>(() => {
    try {
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme === 'dark' || savedTheme === 'light') {
            return savedTheme;
        }
    } catch (e) {
        console.error("Failed to read theme from localStorage", e);
    }
    return 'light';
  });
  const [history, setHistory] = useState<HistoryData>({});
  const [favorites, setFavorites] = useState<Fact[]>([]);
  const [factReadStats, setFactReadStats] = useState<FactReadStats | null>(null);
  const [isLoadingStats, setIsLoadingStats] = useState<boolean>(false);
  const [clearModalType, setClearModalType] = useState<'facts-history' | 'facts-favorites' | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isMedicalCategory, setIsMedicalCategory] = useState<boolean>(false);
  const [researchFact, setResearchFact] = useState<Fact | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [systemNotice, setSystemNotice] = useState<string | null>(null);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [selectedPersonalityId, setSelectedPersonalityId] = useState<string | null>(null);
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [selectedCreatureId, setSelectedCreatureId] = useState<string | null>(null);
  const [selectedExploreSection, setSelectedExploreSection] = useState<'animals' | null>(null);
  const [readItemIds, setReadItemIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('novafact_read_items');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const handleToggleRead = useCallback((id: string) => {
    setReadItemIds(prev => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter(item => item !== id) : [...prev, id];
      try {
        localStorage.setItem('novafact_read_items', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      setToastMessage(
        exists
          ? (language === 'bn' ? 'পড়ার তালিকা থেকে সরানো হয়েছে' : 'Marked as unread')
          : (language === 'bn' ? 'পড়া হয়েছে হিসেবে চিহ্নিত করা হয়েছে' : 'Marked as read')
      );
      return next;
    });
  }, [language]);
  
  const historyRef = useRef(history);
  const previousLangRef = useRef(language);
  const currentRequestIdRef = useRef<number>(0);
  const lastNavigationTimeRef = useRef<number>(0);

  useEffect(() => {
    setIsSearching(false);
  }, [currentView, selectedCategory]);
  
  // Subscribe to system announcement in real-time
  useEffect(() => {
    const unsubscribe = firestoreService.subscribeToSystemNotice((notice) => {
      setSystemNotice(notice);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    historyRef.current = history;
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch (e) {
      console.error("Failed to save language to localStorage", e);
    }

    if (language === 'ar') {
      document.documentElement.dir = 'rtl';
      document.documentElement.lang = 'ar';
    } else {
      document.documentElement.dir = 'ltr';
      document.documentElement.lang = language;
    }
  }, [language]);

  useEffect(() => {
    try {
        localStorage.setItem(THEME_STORAGE_KEY, theme);
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    } catch (e) {
        console.error("Failed to save theme to localStorage", e);
    }
  }, [theme]);

  const {
    explanations,
    researchData,
    handleGetExplanation,
    handleGetDeepResearch,
  } = useInteractiveAI(language);

  const userId = user?.uid;

  const updateHistory = useCallback((category: string, newFacts: Fact[]) => {
    const newHistory = (prevHistory: HistoryData): HistoryData => {
        const categoryKey = CATEGORY_DATA.find(c => c.en.toLowerCase() === category.toLowerCase())?.en || category;
        const existingFacts = prevHistory[categoryKey] || [];
        
        const factMap = new Map<string, Fact>(existingFacts.map(fact => [fact.id, fact]));

        for (const newFact of newFacts) {
            const existingFact = factMap.get(newFact.id);
            if (existingFact) {
                // Manually create the updated fact to avoid spreading a potentially "dirty"
                // object from Firestore state and causing circular reference errors.
                const updatedFact: Fact = {
                    id: existingFact.id,
                    category: existingFact.category,
                    text: {
                        ...existingFact.text,
                        ...newFact.text,
                    },
                };
                if (existingFact.date) {
                    updatedFact.date = existingFact.date;
                }
                factMap.set(newFact.id, updatedFact);
            } else {
                factMap.set(newFact.id, newFact);
            }
        }
        
        const combinedFacts = Array.from(factMap.values());
        return { ...prevHistory, [categoryKey]: combinedFacts };
    };

    setHistory(prev => {
        const updatedHistory = newHistory(prev);
        if (userId) {
            firestoreService.updateUserHistory(userId, updatedHistory);
        }
        return updatedHistory;
    });
  }, [userId]);



  const handleSelectCategory = useCallback(async (category: string, forceRefresh = false, fromHistory = false) => {
    if (!category) return;
    
    // Ignore accidental clicks right after returning to Home (within 400ms)
    if (!fromHistory && Date.now() - lastNavigationTimeRef.current < 400) {
      return;
    }

    if (!fromHistory && typeof window !== 'undefined' && window.history) {
      window.history.pushState({ view: 'category', category }, '');
    }

    const requestId = ++currentRequestIdRef.current;

    trackEvent('select_category', { category_name: category });
    setSelectedCategory(category);
    setCurrentView('category');
    setError(null);
    setSources([]);
    setIsMedicalCategory(false);

    const isPersonalityCat = category.toLowerCase().includes('personalit') || category.includes('ব্যক্তিত্ব') || category.toLowerCase().includes('minds');
    const isBookCat = category.toLowerCase().includes('book') || category.includes('বই');

    // Instantly populate default custom facts synchronously so there is zero delay or "nothing found" flash
    const initialCustom = DEFAULT_CUSTOM_FACTS.filter(
      f => f.category.toLowerCase() === category.toLowerCase() ||
           (isPersonalityCat && (f.category.toLowerCase().includes('personalit') || f.category.includes('ব্যক্তিত্ব'))) ||
           (isBookCat && (f.category.toLowerCase().includes('book') || f.category.includes('বই')))
    );

    if (isPersonalityCat || isBookCat) {
      setFacts(initialCustom);
      setIsLoading(false);
      setSkeletonFacts(false);
    } else {
      setFacts([]);
      setIsLoading(true);
      setSkeletonFacts(true);
    }

    try {
      const [customDbFacts, fetchResult] = await Promise.all([
        firestoreService.getCustomFacts(),
        (isPersonalityCat || isBookCat)
          ? Promise.resolve({ facts: [] as Fact[], sources: [] as Source[], isMedical: false })
          : fetchFacts(category, language, getSeenFactsForCategory(historyRef.current, category, language)).catch(err => {
              console.warn("Gemini fetch failed:", err);
              return { facts: [] as Fact[], sources: [] as Source[], isMedical: false };
            })
      ]);

      if (requestId !== currentRequestIdRef.current) {
        console.log("Stale response ignored");
        return;
      }

      const matchingCustomFacts = customDbFacts.filter(
        f => {
          const catMatches = f.category.toLowerCase() === category.toLowerCase() ||
               (isPersonalityCat && (f.category.toLowerCase().includes('personalit') || f.category.includes('ব্যক্তিত্ব'))) ||
               (isBookCat && (f.category.toLowerCase().includes('book') || f.category.includes('বই')));
          if (!catMatches) return false;
          if (isPersonalityCat || isBookCat) return true;
          // For generic category facts, only include custom facts that have valid text in the requested language
          if (typeof f.text === 'object' && f.text) {
            return Boolean(f.text[language] && isTextInLanguage(f.text[language]!, language));
          }
          if (typeof f.text === 'string') {
            return isTextInLanguage(f.text, language);
          }
          return false;
        }
      );

      const rawFetched = fetchResult.facts || [];
      const validFetchedFacts = rawFetched.filter(f => {
        if (!f || !f.text) return false;
        if (typeof f.text === 'object') {
          const t = f.text[language];
          return Boolean(t && isTextInLanguage(t, language));
        }
        if (typeof f.text === 'string') {
          return isTextInLanguage(f.text, language);
        }
        return false;
      });

      const fetchedFacts = validFetchedFacts.length > 0 ? validFetchedFacts : rawFetched;
      const fetchedSources = fetchResult.sources || [];
      const isMedical = fetchResult.isMedical || false;

      let combinedFacts = [...matchingCustomFacts, ...fetchedFacts];

      if (combinedFacts.length === 0 && !isPersonalityCat && !isBookCat) {
        const fallbackList = getFallbackFacts(category.toLowerCase(), language);
        combinedFacts = fallbackList.map((text, idx) => ({
          id: `fallback_${category}_${language}_${idx}`,
          text: { [language]: text } as TranslatedString,
          category: category,
          createdAt: new Date().toISOString()
        }));
      }

      if (combinedFacts.length === 0) {
        if (!isPersonalityCat && !isBookCat) {
          setError(UI_TEXT[language].genericError);
        }
      } else {
        const initialSources = (fetchedSources && fetchedSources.length >= combinedFacts.length)
          ? fetchedSources.map((s, idx) => ({ ...s, factNumber: idx + 1 }))
          : getCategorySources(category, combinedFacts.length, 0);

        setFacts(combinedFacts);
        setSources(initialSources);
        setIsMedicalCategory(isMedical);
        updateHistory(category, combinedFacts);
      }
    } catch (err) {
      if (requestId !== currentRequestIdRef.current) return;
      if (err instanceof Error && err.message === 'RATE_LIMIT_EXCEEDED') {
        setError(UI_TEXT[language].rateLimitError);
      } else {
        if (!isPersonalityCat && !isBookCat) {
          setError(UI_TEXT[language].genericError);
        }
      }
      console.error(err);
    } finally {
      if (requestId === currentRequestIdRef.current) {
        setIsLoading(false);
        setSkeletonFacts(false);
      }
    }
  }, [language, updateHistory]);

  useEffect(() => {
    if (currentView === 'category' && selectedCategory && previousLangRef.current !== language) {
      handleSelectCategory(selectedCategory, false);
    }
    previousLangRef.current = language;
  }, [language, currentView, selectedCategory, handleSelectCategory]);
  

  useEffect(() => {
    let isMounted = true;
    const loadUserData = async (uid: string) => {
        setIsLoadingStats(true);
        const userData = await firestoreService.getUserData(uid);
        if (!isMounted) return;
        if (userData) {
            setHistory(userData.history || {});
            setFavorites(userData.favorites || []);
            setFactReadStats(userData.factReadStats || { total: 0, dailyLog: {} });
            if (Array.isArray((userData as any).readItemIds)) {
                setReadItemIds((userData as any).readItemIds);
            }
        } else {
            // This might be a new user, ensure their doc exists for future writes
            if (user) await firestoreService.ensureUserDocument(user);
            if (isMounted) {
                setHistory({});
                setFavorites([]);
                setFactReadStats({ total: 0, dailyLog: {} });
            }
        }
        if (isMounted) {
            setIsLoadingStats(false);
        }
    };

    if (userId) {
        loadUserData(userId);
    } else {
        // Clear data on sign out
        setHistory({});
        setFavorites([]);
        setFactReadStats(null);
    }

    return () => {
        isMounted = false;
    };
  }, [userId]);

  const handleToggleFavorite = useCallback((factToToggle: Fact) => {
    if (!userId) {
        setIsAuthModalOpen(true);
        return;
    };
    setFavorites(prevFavorites => {
      const isFavorite = prevFavorites.some(f => f.id === factToToggle.id);
      const newFavorites = isFavorite
        ? prevFavorites.filter(f => f.id !== factToToggle.id)
        : [...prevFavorites, factToToggle];
      
      firestoreService.updateUserFavorites(userId, newFavorites);
      return newFavorites;
    });
  }, [userId]);


  const getFactOfTheDay = useCallback(async (forceRefresh = false) => {
    setIsFotdLoading(true);
    const today = new Date().toISOString().split('T')[0];

    if (!forceRefresh) {
      try {
        const savedFotd = localStorage.getItem('novafact_fotd');
        if (savedFotd) {
          const { date, fact, sources } = JSON.parse(savedFotd);
          if (date === today && fact && fact[language]) {
            setFactOfTheDay(fact);
            setFotdSources(sources || []);
            setIsFotdLoading(false);
            return;
          }
        }
      } catch (e) {
        console.error("Failed to parse cached Fact of the Day", e);
      }
    }

    try {
      const { fact: newFactPart, sources } = await fetchFactOfTheDay(language);
      
      const currentCache = JSON.parse(localStorage.getItem('novafact_fotd') || '{}');
      const updatedFact = (currentCache.date === today)
        ? { ...currentCache.fact, ...newFactPart }
        : newFactPart;

      setFactOfTheDay(updatedFact);
      setFotdSources(sources);
      localStorage.setItem('novafact_fotd', JSON.stringify({ date: today, fact: updatedFact, sources }));
      updateBackupFotdCache(newFactPart, language);
      
      const fotdId = `fotd_${today}`;
      const factToSave: Fact = {
        id: fotdId,
        text: newFactPart,
        category: 'Fact of the Day',
      };
      updateHistory('Fact of the Day', [factToSave]);

    } catch (err) {
        setFotdSources([]);
        const isRateLimitError = (err instanceof Error && err.message === 'RATE_LIMIT_EXCEEDED');
        const backupFact = getBackupFotd(language);
        
        if (backupFact) {
            setFactOfTheDay(backupFact);
        } else {
            const errorMessageText = isRateLimitError
                ? UI_TEXT[language].rateLimitError
                : UI_TEXT[language].fotdError;
            setFactOfTheDay({ [language]: errorMessageText });
        }
    } finally {
      setIsFotdLoading(false);
    }
  }, [updateHistory, language]);

  useEffect(() => {
    getFactOfTheDay();
  }, [getFactOfTheDay, language]);
  
  const handleRefreshCategory = useCallback(() => {
    if (selectedCategory) {
      handleSelectCategory(selectedCategory, true);
    }
  }, [selectedCategory, handleSelectCategory]);

  const handleLoadMoreFacts = useCallback(async () => {
    if (!selectedCategory || isLoadingMore) return;
    setIsLoadingMore(true);

    try {
      const isPersonalityCat = selectedCategory.toLowerCase().includes('personalit') || selectedCategory.includes('ব্যক্তিত্ব') || selectedCategory.toLowerCase().includes('minds');
      const isBookCat = selectedCategory.toLowerCase().includes('book') || selectedCategory.includes('বই');

      if (isPersonalityCat || isBookCat) {
        setIsLoadingMore(false);
        return;
      }

      const seenFacts = facts.map(f => {
        if (typeof f.text === 'object' && f.text) {
          return f.text[language] || f.text['en'] || '';
        }
        return typeof f.text === 'string' ? f.text : '';
      }).filter(Boolean);

      const startIndex = facts.length;
      const fetchResult = await fetchFacts(selectedCategory, language, seenFacts, startIndex);
      let newFacts = fetchResult.facts || [];

      // Filter to only facts in requested language if possible
      const validNewFacts = newFacts.filter(f => {
        if (!f || !f.text) return false;
        const text = typeof f.text === 'object' ? f.text[language] : f.text;
        return Boolean(text && isTextInLanguage(text, language));
      });
      if (validNewFacts.length > 0) {
        newFacts = validNewFacts;
      }

      // Avoid duplicates
      const existingIds = new Set(facts.map(f => f.id));
      newFacts = newFacts.filter(f => !existingIds.has(f.id));

      if (newFacts.length === 0) {
        const fallbackList = getFallbackFacts(selectedCategory.toLowerCase(), language);
        const remainingFallbacks = fallbackList.filter(text => !seenFacts.includes(text));
        newFacts = remainingFallbacks.slice(0, 5).map((text, idx) => ({
          id: `more_${selectedCategory}_${language}_${startIndex + idx + 1}`,
          text: { [language]: text } as TranslatedString,
          category: selectedCategory,
          createdAt: new Date().toISOString()
        }));
      }

      if (newFacts.length > 0) {
        const appendedSources = (fetchResult.sources && fetchResult.sources.length >= newFacts.length)
          ? fetchResult.sources.map((s, idx) => ({ ...s, factNumber: startIndex + idx + 1 }))
          : getCategorySources(selectedCategory, newFacts.length, startIndex);

        const updatedFacts = [...facts, ...newFacts];
        setFacts(updatedFacts);
        setSources(prev => [...prev, ...appendedSources]);
        updateHistory(selectedCategory, updatedFacts);
      }
    } catch (err) {
      console.error("Error loading more facts:", err);
    } finally {
      setIsLoadingMore(false);
    }
  }, [selectedCategory, isLoadingMore, facts, language, updateHistory]);

  const handleBackToHome = useCallback((fromHistory = false) => {
    lastNavigationTimeRef.current = Date.now();
    window.scrollTo({ top: 0, behavior: 'instant' });

    setCurrentView('home');
    setSelectedCategory(null);
    setSelectedBookId(null);
    setSelectedPersonalityId(null);
    setSelectedSubjectId(null);
    setSelectedTopicId(null);
    setSelectedCreatureId(null);
    setSelectedExploreSection(null);
    setFacts([]);
    setSources([]);
    setError(null);
    setIsMedicalCategory(false);

    if (!fromHistory && typeof window !== 'undefined' && window.history && window.history.state?.view && window.history.state.view !== 'home') {
      window.history.back();
    }
  }, []);

  const handleNavigateToBook = useCallback((bookId: string, fromHistory = false) => {
    lastNavigationTimeRef.current = Date.now();
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (!fromHistory && typeof window !== 'undefined' && window.history) {
      window.history.pushState({ view: 'books', bookId }, '');
    }
    setSelectedBookId(bookId);
    handleSelectCategory('Book Summaries', false, true);
  }, [handleSelectCategory]);

  const handleNavigateToPersonality = useCallback((personId: string, fromHistory = false) => {
    lastNavigationTimeRef.current = Date.now();
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (!fromHistory && typeof window !== 'undefined' && window.history) {
      window.history.pushState({ view: 'personalities', personId }, '');
    }
    setSelectedPersonalityId(personId);
    handleSelectCategory('Great Personalities', false, true);
  }, [handleSelectCategory]);
  
  const handleNavigateToHistory = async () => {
      if(!user) {
          setIsAuthModalOpen(true);
          return;
      }
      if (typeof window !== 'undefined' && window.history) {
        window.history.pushState({ view: 'history' }, '');
      }
      lastNavigationTimeRef.current = Date.now();
      window.scrollTo({ top: 0, behavior: 'instant' });
      setCurrentView('history');
      if (user?.uid) {
          setIsLoadingStats(true);
          try {
              const freshData = await firestoreService.getUserData(user.uid);
              if (freshData?.factReadStats) {
                  setFactReadStats(freshData.factReadStats);
              }
          } catch (e) {
              console.error(e);
          } finally {
              setIsLoadingStats(false);
          }
      }
  };

  useEffect(() => {
    if (currentView === 'history' && user?.uid) {
      firestoreService.getUserData(user.uid).then(freshData => {
        if (freshData?.factReadStats) {
          setFactReadStats(freshData.factReadStats);
        }
      }).catch(console.error);
    }
  }, [currentView, user?.uid]);

  const handleNavigateToFavorites = () => {
      if (typeof window !== 'undefined' && window.history) {
        window.history.pushState({ view: 'favorites' }, '');
      }
      lastNavigationTimeRef.current = Date.now();
      window.scrollTo({ top: 0, behavior: 'instant' });
      setCurrentView('favorites');
  };

  const handleBottomTabChange = (tab: BottomNavTab, fromHistory = false) => {
    lastNavigationTimeRef.current = Date.now();
    window.scrollTo({ top: 0, behavior: 'instant' });

    setSelectedSubjectId(null);
    setSelectedTopicId(null);
    setSelectedCreatureId(null);
    setSelectedExploreSection(null);
    setSelectedCategory(null);
    setSelectedBookId(null);
    setSelectedPersonalityId(null);
    setFacts([]);
    setSources([]);
    setError(null);
    setIsMedicalCategory(false);

    if (!fromHistory && typeof window !== 'undefined' && window.history) {
      window.history.pushState({ view: tab }, '');
    }

    if (tab === 'home') {
      setCurrentView('home');
    } else if (tab === 'books') {
      handleSelectCategory('Book Summaries', false, true);
    } else if (tab === 'subjects') {
      setCurrentView('subjects');
    } else if (tab === 'explore' || tab === 'discover' || tab === 'learn' || tab === 'personalities') {
      setCurrentView('explore');
    }
  };

  // Browser & Mobile Hardware Back Button Integration
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (!window.history.state) {
      window.history.replaceState({ view: 'home' }, '');
    }

    const onPopState = (event: PopStateEvent) => {
      lastNavigationTimeRef.current = Date.now();
      window.scrollTo({ top: 0, behavior: 'instant' });

      const state = event.state;
      if (!state || state.view === 'home') {
        setCurrentView('home');
        setSelectedCategory(null);
        setSelectedBookId(null);
        setSelectedPersonalityId(null);
        setSelectedSubjectId(null);
        setSelectedTopicId(null);
        setSelectedCreatureId(null);
        setSelectedExploreSection(null);
        setFacts([]);
        setSources([]);
        setError(null);
        setIsMedicalCategory(false);
      } else if (state.view === 'category' && state.category) {
        if (state.bookId) setSelectedBookId(state.bookId);
        if (state.personId) setSelectedPersonalityId(state.personId);
        handleSelectCategory(state.category, false, true);
      } else if (state.view === 'books') {
        setSelectedBookId(state.bookId || null);
        handleSelectCategory('Book Summaries', false, true);
      } else if (state.view === 'personalities') {
        setSelectedPersonalityId(state.personId || null);
        handleSelectCategory('Great Personalities', false, true);
      } else if (state.view === 'subjects') {
        setCurrentView('subjects');
        setSelectedSubjectId(null);
        setSelectedTopicId(null);
      } else if (state.view === 'subject-detail') {
        setCurrentView('subject-detail');
        setSelectedSubjectId(state.subjectId || null);
        setSelectedTopicId(null);
      } else if (state.view === 'topic-detail') {
        setCurrentView('topic-detail');
        setSelectedTopicId(state.topicId || null);
      } else if (state.view === 'explore' || state.view === 'learn') {
        setCurrentView('explore');
        setSelectedExploreSection(state.exploreSection || null);
        setSelectedCreatureId(null);
      } else if (state.view === 'creature-detail') {
        setCurrentView('creature-detail');
        setSelectedCreatureId(state.creatureId || null);
      } else if (state.view === 'history') {
        setCurrentView('history');
      } else if (state.view === 'favorites') {
        setCurrentView('favorites');
      } else if (state.view === 'admin') {
        setCurrentView('admin');
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [handleSelectCategory]);

  const getActiveBottomTab = (): BottomNavTab => {
    if (['subjects', 'subject-detail', 'topic-detail'].includes(currentView)) {
      return 'subjects';
    }
    if (['explore', 'creature-detail', 'learn'].includes(currentView)) {
      return 'explore';
    }
    if (selectedCategory) {
      const catLower = selectedCategory.toLowerCase();
      if (catLower.includes('book') || catLower.includes('বই')) return 'books';
      if (catLower.includes('personalit') || catLower.includes('ব্যক্তিত্ব') || catLower.includes('minds')) return 'explore';
    }
    return 'home';
  };

  const handleConfirmClear = () => {
    if (!clearModalType) return;
    if (clearModalType === 'facts-history') {
      if (user) {
        firestoreService.clearUserHistory(user.uid);
      }
      setHistory({});
      setToastMessage(UI_TEXT[language]?.historyCleared || 'History cleared.');
    } else if (clearModalType === 'facts-favorites') {
      setFavorites([]);
      if (user) firestoreService.updateUserFavorites(user.uid, []);
      setToastMessage(UI_TEXT[language]?.favoritesCleared || 'Favorites cleared.');
    }
    setClearModalType(null);
  };

  const handleShowToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  const handleTriggerDeepResearch = useCallback((fact: Fact) => {
    handleGetDeepResearch(fact);
    setResearchFact(fact);
  }, [handleGetDeepResearch]);

  const contextValue = useMemo(() => ({
    language,
    setLanguage,
    theme,
    setTheme,
    favorites,
    onToggleFavorite: handleToggleFavorite,
    readItemIds,
    onToggleRead: handleToggleRead,
    explanations,
    researchData,
    onGetExplanation: handleGetExplanation,
    onGetDeepResearch: handleTriggerDeepResearch,
    onShowToast: handleShowToast,
    isSearching,
    setIsSearching,
  }), [language, theme, favorites, handleToggleFavorite, readItemIds, handleToggleRead, explanations, researchData, handleGetExplanation, handleTriggerDeepResearch, handleShowToast, isSearching, setIsSearching]);

  if (user?.status === 'blocked') {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-rose-500/20 text-rose-500 rounded-full flex items-center justify-center mb-6 border border-rose-500/30 shadow-lg shadow-rose-950/50">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m0 0v2m0-2h2m-2 0H10m11-3V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h14a2 2 0 002-2zM9 9a3 3 0 016 0" />
          </svg>
        </div>
        <h1 className="text-3xl font-extrabold mb-3 text-slate-100">
          {language === 'bn' ? 'অ্যাকাউন্ট ব্লক করা হয়েছে' : 'Account Suspended'}
        </h1>
        <p className="text-slate-300 max-w-md mb-8 text-sm sm:text-base leading-relaxed">
          {language === 'bn' 
            ? 'আপনার অ্যাকাউন্টটি এডমিন কর্তৃক স্থগিত / ব্লক করা হয়েছে। ফলে এই অ্যাকাউন্ট দিয়ে অ্যাপ ব্যবহার করা সম্ভব নয়। কোনো প্রশ্ন থাকলে সাপোর্টে যোগাযোগ করুন।' 
            : 'Your account has been suspended by the administrator. App access is restricted for this account.'}
        </p>
        <button
          onClick={() => authService.signOut()}
          className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm rounded-xl transition-colors shadow-md hover:shadow-rose-900/50"
        >
          {language === 'bn' ? 'সাইন আউট করুন' : 'Sign Out'}
        </button>
      </div>
    );
  }

  return (
    <AppContext.Provider value={contextValue}>
      <div className="bg-slate-100 dark:bg-slate-900 min-h-screen text-slate-800 dark:text-slate-300 transition-colors duration-300">
        {currentView === 'home' && (
          <Header 
            onNavigateToHistory={handleNavigateToHistory}
            onNavigateToFavorites={handleNavigateToFavorites}
            onNavigateToAdmin={() => {
              if (typeof window !== 'undefined' && window.history) {
                window.history.pushState({ view: 'admin' }, '');
              }
              lastNavigationTimeRef.current = Date.now();
              window.scrollTo({ top: 0, behavior: 'instant' });
              setCurrentView('admin');
            }}
            onSignInClick={() => setIsAuthModalOpen(true)}
            systemNotice={systemNotice}
            resetScrollTrigger={`${currentView}_${selectedCategory || ''}`}
          />
        )}
        <main className={`container mx-auto px-4 sm:px-6 md:px-8 ${currentView === 'home' ? 'py-4 sm:py-6 md:py-8' : 'pt-5 sm:pt-8'} transition-[padding] duration-300 ${isSearching ? 'pb-8 sm:pb-12' : 'pb-24 sm:pb-28'}`}>
          <div key={currentView}>
            {currentView === 'home' && (
              <HomeScreen
                onSelectCategory={handleSelectCategory}
                systemNotice={systemNotice}
              />
            )}
            {currentView === 'category' && selectedCategory && (
              (() => {
                const catLower = selectedCategory.toLowerCase();
                const isPersonalityCat = catLower.includes('personalit') || catLower.includes('ব্যক্তিত্ব') || catLower.includes('minds');
                const isBookCat = catLower.includes('book') || catLower.includes('বই');

                if (isPersonalityCat) {
                  return (
                    <PersonalitiesScreen
                      onBack={() => {
                        lastNavigationTimeRef.current = Date.now();
                        window.scrollTo({ top: 0, behavior: 'instant' });
                        if (typeof window !== 'undefined' && window.history && window.history.state?.view) {
                          window.history.back();
                        } else {
                          setSelectedCategory(null);
                          setSelectedPersonalityId(null);
                          setCurrentView('explore');
                        }
                      }}
                      customFacts={facts}
                      isLoading={isLoading}
                      onSignInClick={() => setIsAuthModalOpen(true)}
                      selectedPersonalityId={selectedPersonalityId}
                    />
                  );
                }

                if (isBookCat) {
                  return (
                    <BookSummariesScreen
                      onBack={handleBackToHome}
                      customFacts={facts}
                      isLoading={isLoading}
                      onSignInClick={() => setIsAuthModalOpen(true)}
                      selectedBookId={selectedBookId}
                    />
                  );
                }

                return (
                  <CategoryScreen
                    category={selectedCategory}
                    facts={facts}
                    sources={sources}
                    isLoading={isLoading}
                    isLoadingMore={isLoadingMore}
                    skeletonMode={skeletonFacts}
                    error={error}
                    isMedical={isMedicalCategory}
                    onBack={handleBackToHome}
                    onRefresh={handleRefreshCategory}
                    onLoadMore={handleLoadMoreFacts}
                  />
                );
              })()
            )}
            {currentView === 'admin' && (
              <AdminScreen onBack={handleBackToHome} />
            )}

            {currentView === 'history' && (
              <HistoryScreen
                history={history}
                onBack={handleBackToHome}
                onClearHistory={() => setClearModalType('facts-history')}
                factReadStats={factReadStats}
                isLoadingStats={isLoadingStats}
                isLoggedIn={!!user}
              />
            )}
            {currentView === 'subjects' && (
              <SubjectsScreen
                onSelectSubject={(id) => {
                  lastNavigationTimeRef.current = Date.now();
                  window.scrollTo({ top: 0, behavior: 'instant' });
                  if (typeof window !== 'undefined' && window.history) {
                    window.history.pushState({ view: 'subject-detail', subjectId: id }, '');
                  }
                  setSelectedSubjectId(id);
                  setCurrentView('subject-detail');
                }}
                onBack={handleBackToHome}
              />
            )}

            {(currentView === 'explore' || currentView === 'learn') && (
              <ExploreScreen
                selectedSubSection={selectedExploreSection}
                onSelectAnimals={() => {
                  lastNavigationTimeRef.current = Date.now();
                  window.scrollTo({ top: 0, behavior: 'instant' });
                  if (typeof window !== 'undefined' && window.history) {
                    window.history.pushState({ view: 'explore', exploreSection: 'animals' }, '');
                  }
                  setSelectedExploreSection('animals');
                }}
                onSelectPersonalities={() => handleSelectCategory('Great Personalities')}
                onBackToExploreHub={() => {
                  lastNavigationTimeRef.current = Date.now();
                  window.scrollTo({ top: 0, behavior: 'instant' });
                  if (typeof window !== 'undefined' && window.history && window.history.state?.exploreSection) {
                    window.history.back();
                  } else {
                    setSelectedExploreSection(null);
                  }
                }}
                onSelectCreature={(id) => {
                  lastNavigationTimeRef.current = Date.now();
                  window.scrollTo({ top: 0, behavior: 'instant' });
                  if (typeof window !== 'undefined' && window.history) {
                    window.history.pushState({ view: 'creature-detail', creatureId: id }, '');
                  }
                  setSelectedCreatureId(id);
                  setCurrentView('creature-detail');
                }}
                onBack={selectedExploreSection ? () => {
                  lastNavigationTimeRef.current = Date.now();
                  window.scrollTo({ top: 0, behavior: 'instant' });
                  if (typeof window !== 'undefined' && window.history && window.history.state?.exploreSection) {
                    window.history.back();
                  } else {
                    setSelectedExploreSection(null);
                  }
                } : handleBackToHome}
              />
            )}

            {currentView === 'subject-detail' && selectedSubjectId && (
              <SubjectDetailScreen
                subjectId={selectedSubjectId}
                onBack={() => {
                  lastNavigationTimeRef.current = Date.now();
                  window.scrollTo({ top: 0, behavior: 'instant' });
                  if (typeof window !== 'undefined' && window.history && window.history.state?.view === 'subject-detail') {
                    window.history.back();
                  } else {
                    setCurrentView('subjects');
                  }
                }}
                onSelectTopic={(id) => {
                  lastNavigationTimeRef.current = Date.now();
                  window.scrollTo({ top: 0, behavior: 'instant' });
                  if (typeof window !== 'undefined' && window.history) {
                    window.history.pushState({ view: 'topic-detail', topicId: id }, '');
                  }
                  setSelectedTopicId(id);
                  setCurrentView('topic-detail');
                }}
              />
            )}

            {currentView === 'topic-detail' && selectedTopicId && (
              <TopicDetailScreen
                topicId={selectedTopicId}
                onBack={() => {
                  lastNavigationTimeRef.current = Date.now();
                  window.scrollTo({ top: 0, behavior: 'instant' });
                  if (typeof window !== 'undefined' && window.history && window.history.state?.view === 'topic-detail') {
                    window.history.back();
                  } else {
                    setCurrentView('subject-detail');
                  }
                }}
              />
            )}

            {currentView === 'creature-detail' && selectedCreatureId && (
              <CreatureDetailScreen
                creatureId={selectedCreatureId}
                onBack={() => {
                  lastNavigationTimeRef.current = Date.now();
                  window.scrollTo({ top: 0, behavior: 'instant' });
                  if (typeof window !== 'undefined' && window.history && window.history.state?.view === 'creature-detail') {
                    window.history.back();
                  } else {
                    setCurrentView('explore');
                  }
                }}
              />
            )}
            {currentView === 'favorites' && (
              <FavoritesScreen
                onBack={handleBackToHome}
                onClearFavorites={() => setClearModalType('facts-favorites')}
                onNavigateToBook={handleNavigateToBook}
                onNavigateToPersonality={handleNavigateToPersonality}
              />
            )}
          </div>
        </main>

        <BottomNav
          activeTab={getActiveBottomTab()}
          onTabChange={handleBottomTabChange}
          resetScrollTrigger={`${currentView}_${selectedSubjectId || ''}_${selectedTopicId || ''}_${selectedCreatureId || ''}_${selectedCategory || ''}`}
        />
        {clearModalType && (
          <ConfirmationModal 
            title={UI_TEXT[language]?.clearHistoryTitle || 'Confirm Deletion'}
            message={
              clearModalType.includes('history')
                ? (UI_TEXT[language]?.clearHistoryConfirm || 'Are you sure you want to clear all history? This action cannot be undone.')
                : (UI_TEXT[language]?.clearFavoritesConfirm || 'Are you sure you want to clear your favorites? This action cannot be undone.')
            }
            onConfirm={handleConfirmClear}
            onCancel={() => setClearModalType(null)}
          />
        )}
        {researchFact && (
          <ResearchModal 
            fact={researchFact}
            onClose={() => setResearchFact(null)}
          />
        )}
        {isAuthModalOpen && (
            <AuthModal onClose={() => setIsAuthModalOpen(false)} />
        )}
        {toastMessage && <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />}
      </div>
    </AppContext.Provider>
  );
};

const App: React.FC = () => {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    )
}

export default App;