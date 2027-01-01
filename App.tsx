import React, { useState, useCallback, useEffect, useLayoutEffect, useMemo, useContext, useRef, Suspense, lazy } from 'react';
import HomeScreen from './components/HomeScreen';
import Header from './components/Header';
import ConfirmationModal from './components/ConfirmationModal';
import Toast from './components/Toast';
import AuthModal from './components/AuthModal';
import { BottomNav, type BottomNavTab } from './components/BottomNav';
import FloatingBackButton from './components/FloatingBackButton';
import type { FavoritesTabType } from './components/FavoritesScreen';

const CategoryScreen = lazy(() => import('./components/CategoryScreen'));
const PersonalitiesScreen = lazy(() => import('./components/PersonalitiesScreen').then(m => ({ default: m.PersonalitiesScreen })));
const BookSummariesScreen = lazy(() => import('./components/BookSummariesScreen').then(m => ({ default: m.BookSummariesScreen })));
const AdminScreen = lazy(() => import('./components/AdminScreen').then(m => ({ default: m.AdminScreen })));
const HistoryScreen = lazy(() => import('./components/HistoryScreen'));
const FavoritesScreen = lazy(() => import('./components/FavoritesScreen'));
const ResearchModal = lazy(() => import('./components/ResearchModal'));
const SubjectsScreen = lazy(() => import('./components/SubjectsScreen').then(m => ({ default: m.SubjectsScreen })));
const ExploreScreen = lazy(() => import('./components/ExploreScreen').then(m => ({ default: m.ExploreScreen })));
const SubjectDetailScreen = lazy(() => import('./components/SubjectDetailScreen'));
const TopicDetailScreen = lazy(() => import('./components/TopicDetailScreen'));
const CreatureDetailScreen = lazy(() => import('./components/CreatureDetailScreen'));

const ScrollCommitAnchor: React.FC<{ syncKey: string; onCommit: () => void }> = ({ syncKey, onCommit }) => {
  useLayoutEffect(() => {
    onCommit();
  }, [syncKey, onCommit]);
  return null;
};
import { fetchFacts, fetchFactOfTheDay } from './services/geminiService';
import { trackEvent } from './services/analyticsService';
import { firestoreService } from './services/firestoreService';
import { authService } from './services/authService';
import type { View, Fact, Language, TranslatedString, HistoryData, Source, Theme, FactReadStats } from './types';
import { CATEGORY_DATA, UI_TEXT } from './components/constants';
import { isTextInLanguage } from './services/languageUtils';
import { getFallbackFacts } from './services/fallbackData';
import { getCategorySources } from './services/categorySources';
import { AppContext } from './context/AppContext';
import { AuthContext, AuthProvider } from './context/AuthContext';
import { useInteractiveAI } from './hooks/useInteractiveAI';

let cachedDefaultCustomFacts: Fact[] | null = null;
let defaultCustomFactsPromise: Promise<Fact[]> | null = null;
const loadDefaultCustomFacts = (): Promise<Fact[]> => {
  if (cachedDefaultCustomFacts) return Promise.resolve(cachedDefaultCustomFacts);
  if (!defaultCustomFactsPromise) {
    defaultCustomFactsPromise = import('./services/initialContent').then((mod) => {
      cachedDefaultCustomFacts = mod.DEFAULT_CUSTOM_FACTS;
      return mod.DEFAULT_CUSTOM_FACTS;
    });
  }
  return defaultCustomFactsPromise;
};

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
                        const parsedCache = raw ? JSON.parse(raw) : [];
                        let langFacts: TranslatedString[] = Array.isArray(parsedCache) ? parsedCache : [];
                        const isDup = langFacts.some(f => f && (f[langKey] === text || Object.values(f).includes(text)));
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
            const parsed = JSON.parse(savedCache);
            const backupFacts: TranslatedString[] = Array.isArray(parsed) ? parsed : [];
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
            const parsedCache = savedCache ? JSON.parse(savedCache) : [];
            let backupFacts: TranslatedString[] = Array.isArray(parsedCache) ? parsedCache : [];

            const factTextInLang = newFact[lang];
            const isDuplicate = backupFacts.some(f => {
                if (!f || typeof f !== 'object') return false;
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
      if (savedLanguage && Object.prototype.hasOwnProperty.call(UI_TEXT, savedLanguage)) {
        return savedLanguage as Language;
      }
      return 'en';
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
  const [exploreAnimalSearch, setExploreAnimalSearch] = useState<string>('');
  const [favoritesTab, setFavoritesTab] = useState<FavoritesTabType>('all');
  const [readItemIds, setReadItemIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('novafact_read_items');
      const parsed = stored ? JSON.parse(stored) : [];
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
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
      if (user?.uid) {
        firestoreService.updateUserReadItems(user.uid, next);
      }
      setToastMessage(
        exists
          ? (UI_TEXT[language] || UI_TEXT.en).markedAsUnreadToast
          : (UI_TEXT[language] || UI_TEXT.en).markedAsReadToast
      );
      return next;
    });
  }, [language, user?.uid]);
  
  const historyRef = useRef(history);
  const previousLangRef = useRef(language);
  const currentRequestIdRef = useRef<number>(0);
  const lastNavigationTimeRef = useRef<number>(0);
  const currentViewRef = useRef<View>(currentView);
  const currentCategoryRef = useRef<string | null>(selectedCategory);
  const factsLengthRef = useRef<number>(facts.length);
  currentViewRef.current = currentView;
  currentCategoryRef.current = selectedCategory;
  factsLengthRef.current = facts.length;

  // Unified Scroll Position & Browser History Engine
  const navSeqRef = useRef<number>(1);
  const currentNavKeyRef = useRef<string>('nav_root');
  const currentNavIndexRef = useRef<number>(0);
  const scrollPositionsRef = useRef<Map<string, number>>(new Map());
  const navStackRef = useRef<Array<{ navKey: string; navIndex: number; scrollY: number; state?: Record<string, any> }>>([
    { navKey: 'nav_root', navIndex: 0, scrollY: 0, state: { view: 'home' } },
  ]);
  const popStateSeqRef = useRef<number>(0);
  const backFallbackTimerRef = useRef<number | null>(null);
  const restoreNavStateRef = useRef<((state: any) => void) | null>(null);
  const handleSelectCategoryRef = useRef<((category: string, forceRefresh?: boolean, fromHistory?: boolean) => Promise<void>) | null>(null);
  const resetToHomeStateRef = useRef<(() => void) | null>(null);
  const pendingScrollRef = useRef<{ type: 'top' | 'restore'; y: number } | null>(null);
  const categoryCacheRef = useRef<Map<string, { facts: Fact[]; sources: Source[]; isMedical: boolean }>>(new Map());

  const applyProgrammaticScroll = useCallback((y: number) => {
    if (typeof window === 'undefined') return;
    const doc = document.documentElement;
    const maxScroll = Math.max(0, (doc ? doc.scrollHeight : 0) - window.innerHeight);
    const targetY = y <= 0 ? 0 : Math.min(y, maxScroll);
    window.scrollTo({ top: targetY, behavior: 'instant' as ScrollBehavior });
    window.dispatchEvent(new CustomEvent('novafact:programmatic-scroll', { detail: { y: targetY } }));
  }, []);

  const flushPendingScroll = useCallback(() => {
    const pending = pendingScrollRef.current;
    if (!pending) return;

    const targetY = pending.type === 'top' ? 0 : pending.y;
    pendingScrollRef.current = null;
    applyProgrammaticScroll(targetY);

    window.requestAnimationFrame(() => {
      if (!pendingScrollRef.current) {
        const currentY = window.scrollY || 0;
        if (Math.abs(currentY - targetY) > 4) {
          applyProgrammaticScroll(targetY);
        }
      }
    });
  }, [applyProgrammaticScroll]);

  const pushNavEntry = useCallback((statePayload: Record<string, any>) => {
    lastNavigationTimeRef.current = Date.now();
    if (backFallbackTimerRef.current !== null) {
      window.clearTimeout(backFallbackTimerRef.current);
      backFallbackTimerRef.current = null;
    }
    if (typeof window !== 'undefined' && window.history) {
      const currentY = window.scrollY || window.pageYOffset || 0;
      const existingState = (window.history.state && typeof window.history.state === 'object')
        ? window.history.state
        : { view: currentViewRef.current };
      const prevKey = existingState.navKey || currentNavKeyRef.current;
      scrollPositionsRef.current.set(prevKey, currentY);
      if (navStackRef.current.length > 0) {
        navStackRef.current[navStackRef.current.length - 1].scrollY = currentY;
      }
      try {
        window.history.replaceState({ ...existingState, navKey: prevKey, scrollY: currentY }, '');
      } catch {
        // ignore replaceState restrictions
      }

      const nextKey = `nav_${Date.now()}_${++navSeqRef.current}`;
      const nextIndex = currentNavIndexRef.current + 1;
      currentNavKeyRef.current = nextKey;
      currentNavIndexRef.current = nextIndex;
      scrollPositionsRef.current.set(nextKey, 0);
      navStackRef.current.push({ navKey: nextKey, navIndex: nextIndex, scrollY: 0, state: statePayload });
      window.history.pushState({ ...statePayload, navKey: nextKey, navIndex: nextIndex, scrollY: 0 }, '');
    }
    pendingScrollRef.current = { type: 'top', y: 0 };
    applyProgrammaticScroll(0);
  }, [applyProgrammaticScroll]);

  const navigateBack = useCallback((fallbackFn: () => void) => {
    lastNavigationTimeRef.current = Date.now();
    if (backFallbackTimerRef.current !== null) {
      window.clearTimeout(backFallbackTimerRef.current);
      backFallbackTimerRef.current = null;
    }

    const executeFallback = () => {
      currentRequestIdRef.current++;
      setIsLoading(false);
      setSkeletonFacts(false);
      const hadStackParent = navStackRef.current.length > 1;
      if (hadStackParent) {
        navStackRef.current.pop();
      }
      const prevEntry = navStackRef.current[navStackRef.current.length - 1];
      const prevY = prevEntry
        ? (scrollPositionsRef.current.get(prevEntry.navKey) ?? prevEntry.scrollY ?? 0)
        : 0;
      if (prevEntry) {
        currentNavKeyRef.current = prevEntry.navKey;
        currentNavIndexRef.current = prevEntry.navIndex;
        try {
          window.history.replaceState(
            { ...(prevEntry.state || {}), navKey: prevEntry.navKey, navIndex: prevEntry.navIndex, scrollY: prevY },
            ''
          );
        } catch {
          // ignore
        }
      } else {
        currentNavIndexRef.current = Math.max(0, currentNavIndexRef.current - 1);
      }
      pendingScrollRef.current = { type: 'restore', y: prevY };
      if (hadStackParent && prevEntry?.state && restoreNavStateRef.current) {
        restoreNavStateRef.current(prevEntry.state);
      } else {
        fallbackFn();
      }
    };

    const stateNavIndex = typeof window !== 'undefined' ? window.history.state?.navIndex : undefined;
    const effectiveIndex = typeof stateNavIndex === 'number' ? stateNavIndex : currentNavIndexRef.current;

    if (typeof window !== 'undefined' && window.history && effectiveIndex > 0) {
      const seqBefore = popStateSeqRef.current;
      window.history.back();
      backFallbackTimerRef.current = window.setTimeout(() => {
        backFallbackTimerRef.current = null;
        if (popStateSeqRef.current === seqBefore) {
          executeFallback();
        }
      }, 120);
    } else {
      executeFallback();
    }
  }, []);

  const navigateToVerifiedParent = useCallback((
    matchesExpectedParent: (parentState: Record<string, any> | undefined) => boolean,
    explicitTargetState: Record<string, any>,
    applyTargetFn: () => void
  ) => {
    const prevEntry = navStackRef.current.length >= 2
      ? navStackRef.current[navStackRef.current.length - 2]
      : undefined;

    if (prevEntry && matchesExpectedParent(prevEntry.state)) {
      navigateBack(applyTargetFn);
      return;
    }

    // Previous stack entry is missing or does not match the intended parent screen (e.g. 'home'):
    // transition cleanly to the intended parent screen and align current history entry instead of popping to Home.
    lastNavigationTimeRef.current = Date.now();
    if (backFallbackTimerRef.current !== null) {
      window.clearTimeout(backFallbackTimerRef.current);
      backFallbackTimerRef.current = null;
    }
    currentRequestIdRef.current++;
    setIsLoading(false);
    setSkeletonFacts(false);

    const activeKey = currentNavKeyRef.current;
    const activeIndex = currentNavIndexRef.current;
    scrollPositionsRef.current.set(activeKey, 0);
    if (navStackRef.current.length > 0) {
      navStackRef.current[navStackRef.current.length - 1] = {
        navKey: activeKey,
        navIndex: activeIndex,
        scrollY: 0,
        state: explicitTargetState,
      };
    } else {
      navStackRef.current = [{ navKey: activeKey, navIndex: activeIndex, scrollY: 0, state: explicitTargetState }];
    }
    try {
      if (typeof window !== 'undefined' && window.history) {
        window.history.replaceState(
          { ...explicitTargetState, navKey: activeKey, navIndex: activeIndex, scrollY: 0 },
          ''
        );
      }
    } catch {
      // ignore
    }

    pendingScrollRef.current = { type: 'top', y: 0 };
    applyTargetFn();
    applyProgrammaticScroll(0);
  }, [navigateBack, applyProgrammaticScroll]);

  useEffect(() => {
    setIsSearching(false);
  }, [
    currentView,
    selectedCategory,
    selectedBookId,
    selectedPersonalityId,
    selectedExploreSection,
    selectedCreatureId,
    selectedSubjectId,
    selectedTopicId,
  ]);
  
  // Gently preload only lightweight navigation tabs on idle; keep multi-MB datasets on demand
  useEffect(() => {
    let isCancelled = false;
    const scheduleIdle = (cb: () => void, delayMs: number) => {
      if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
        return (window as unknown as { requestIdleCallback: (fn: () => void, opts?: { timeout: number }) => number }).requestIdleCallback(cb, { timeout: delayMs });
      }
      return setTimeout(cb, delayMs);
    };

    const timer1 = window.setTimeout(() => {
      if (isCancelled) return;
      scheduleIdle(() => {
        if (isCancelled) return;
        import('./components/ExploreScreen');
        import('./components/SubjectsScreen');
        import('./components/CategoryScreen');
        const humanImg = new Image();
        humanImg.src = '/assets/aistudio/human_inner_transparent.png';
      }, 600);
    }, 350);

    return () => {
      isCancelled = true;
      window.clearTimeout(timer1);
      if (backFallbackTimerRef.current !== null) {
        window.clearTimeout(backFallbackTimerRef.current);
      }
    };
  }, []);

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
    
    // Ignore accidental double-tap within 120ms on forward navigation
    if (!fromHistory && !forceRefresh && Date.now() - lastNavigationTimeRef.current < 120) {
      return;
    }

    const isPersonalityCat = category.toLowerCase().includes('personalit') || category.includes('ব্যক্তিত্ব') || category.toLowerCase().includes('minds');
    const isBookCat = category.toLowerCase().includes('book') || category.includes('বই');

    if (!fromHistory && !forceRefresh) {
      setSelectedBookId(null);
      setSelectedPersonalityId(null);
      pushNavEntry({ view: 'category', category, bookId: null, personId: null });
    }

    const requestId = ++currentRequestIdRef.current;

    trackEvent('select_category', { category_name: category });
    setSelectedCategory(category);
    setCurrentView('category');
    setError(null);
    setSources([]);
    setIsMedicalCategory(false);

    // Restore cached facts synchronously on back navigation to preserve scroll height
    if (fromHistory && !forceRefresh && !isPersonalityCat && !isBookCat) {
      const cached = categoryCacheRef.current.get(`${category}_${language}`);
      if (cached && cached.facts.length > 0) {
        setFacts(cached.facts);
        setSources(cached.sources);
        setIsMedicalCategory(cached.isMedical);
        setIsLoading(false);
        setSkeletonFacts(false);
        return;
      }
    }

    if (isPersonalityCat || isBookCat) {
      const customCacheKey = isBookCat ? '__custom_books__' : '__custom_personalities__';
      const cachedCustom = categoryCacheRef.current.get(customCacheKey);
      if (cachedCustom && cachedCustom.facts.length > 0) {
        setFacts(cachedCustom.facts);
        setIsLoading(false);
        setSkeletonFacts(false);
        if (fromHistory && !forceRefresh) {
          return;
        }
      } else if (cachedDefaultCustomFacts) {
        const initialCustom = cachedDefaultCustomFacts.filter(
          f => f.category.toLowerCase() === category.toLowerCase() ||
               (isPersonalityCat && (f.category.toLowerCase().includes('personalit') || f.category.includes('ব্যক্তিত্ব'))) ||
               (isBookCat && (f.category.toLowerCase().includes('book') || f.category.includes('বই')))
        );
        setFacts(initialCustom);
        setIsLoading(false);
        setSkeletonFacts(false);
      } else {
        setFacts([]);
        setIsLoading(true);
        setSkeletonFacts(false);
        loadDefaultCustomFacts().then((loadedDefaults) => {
          if (requestId !== currentRequestIdRef.current) return;
          const initialCustom = loadedDefaults.filter(
            f => f.category.toLowerCase() === category.toLowerCase() ||
                 (isPersonalityCat && (f.category.toLowerCase().includes('personalit') || f.category.includes('ব্যক্তিত্ব'))) ||
                 (isBookCat && (f.category.toLowerCase().includes('book') || f.category.includes('বই')))
          );
          setFacts(prev => (prev.length > 0 ? prev : initialCustom));
          setIsLoading(false);
        }).catch(() => {});
      }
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
        if (isBookCat || isPersonalityCat) {
          categoryCacheRef.current.set(isBookCat ? '__custom_books__' : '__custom_personalities__', {
            facts: combinedFacts,
            sources: initialSources,
            isMedical: false,
          });
        } else {
          categoryCacheRef.current.set(`${category}_${language}`, {
            facts: combinedFacts,
            sources: initialSources,
            isMedical,
          });
        }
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
  }, [language, updateHistory, pushNavEntry]);

  useEffect(() => {
    if (currentView === 'category' && selectedCategory && previousLangRef.current !== language) {
      handleSelectCategory(selectedCategory, false, true);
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
            if (Array.isArray(userData.readItemIds)) {
                setReadItemIds(userData.readItemIds);
                try {
                    localStorage.setItem('novafact_read_items', JSON.stringify(userData.readItemIds));
                } catch {}
            } else {
                // Migrate pre-existing local read marks once to Firestore
                setReadItemIds(prevLocal => {
                    if (prevLocal.length > 0) {
                        firestoreService.updateUserReadItems(uid, prevLocal);
                    }
                    return prevLocal;
                });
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
          const parsedFotd = JSON.parse(savedFotd);
          if (parsedFotd && typeof parsedFotd === 'object') {
            const { date, fact, sources } = parsedFotd;
            if (date === today && fact && typeof fact === 'object' && fact[language]) {
              setFactOfTheDay(fact);
              setFotdSources(Array.isArray(sources) ? sources : []);
              setIsFotdLoading(false);
              return;
            }
          }
        }
      } catch (e) {
        console.error("Failed to parse cached Fact of the Day", e);
      }
    }

    try {
      const { fact: newFactPart, sources } = await fetchFactOfTheDay(language);
      
      let currentCache: any = {};
      try {
        const rawCache = JSON.parse(localStorage.getItem('novafact_fotd') || '{}');
        if (rawCache && typeof rawCache === 'object') currentCache = rawCache;
      } catch {}
      const updatedFact = (currentCache.date === today && currentCache.fact && typeof currentCache.fact === 'object')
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
        const updatedSources = [...sources, ...appendedSources];
        setFacts(updatedFacts);
        setSources(updatedSources);
        categoryCacheRef.current.set(`${selectedCategory}_${language}`, {
          facts: updatedFacts,
          sources: updatedSources,
          isMedical: isMedicalCategory,
        });
        updateHistory(selectedCategory, updatedFacts);
      }
    } catch (err) {
      console.error("Error loading more facts:", err);
    } finally {
      setIsLoadingMore(false);
    }
  }, [selectedCategory, isLoadingMore, facts, sources, isMedicalCategory, language, updateHistory]);

  const resetToHomeState = useCallback(() => {
    currentRequestIdRef.current++;
    setIsLoading(false);
    setSkeletonFacts(false);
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
  }, []);

  const handleBackToHome = useCallback((fromHistory = false) => {
    if (fromHistory) {
      lastNavigationTimeRef.current = Date.now();
      resetToHomeState();
      return;
    }
    navigateBack(resetToHomeState);
  }, [navigateBack, resetToHomeState]);

  handleSelectCategoryRef.current = handleSelectCategory;
  resetToHomeStateRef.current = resetToHomeState;

  const handleBackToExploreHub = useCallback(() => {
    navigateToVerifiedParent(
      (parentState) => (parentState?.view === 'explore' || parentState?.view === 'learn') && !parentState?.exploreSection,
      { view: 'explore', exploreSection: null },
      () => {
        setSelectedCategory(null);
        setSelectedPersonalityId(null);
        setSelectedCreatureId(null);
        setSelectedExploreSection(null);
        setCurrentView('explore');
      }
    );
  }, [navigateToVerifiedParent]);

  const handleBackToLivingWorld = useCallback(() => {
    navigateToVerifiedParent(
      (parentState) => (parentState?.view === 'explore' || parentState?.view === 'learn') && parentState?.exploreSection === 'animals',
      { view: 'explore', exploreSection: 'animals' },
      () => {
        setSelectedCreatureId(null);
        setSelectedCategory(null);
        setSelectedExploreSection('animals');
        setCurrentView('explore');
      }
    );
  }, [navigateToVerifiedParent]);

  const handleNavigateToBook = useCallback((bookId: string, fromHistory = false) => {
    if (!fromHistory) {
      pushNavEntry({ view: 'books', bookId });
    }
    setSelectedPersonalityId(null);
    setSelectedBookId(bookId);
    handleSelectCategory('Book Summaries', false, true);
  }, [handleSelectCategory, pushNavEntry]);

  const handleNavigateToPersonality = useCallback((personId: string, fromHistory = false) => {
    if (!fromHistory) {
      pushNavEntry({ view: 'personalities', personId });
    }
    setSelectedBookId(null);
    setSelectedPersonalityId(personId);
    handleSelectCategory('Great Personalities', false, true);
  }, [handleSelectCategory, pushNavEntry]);
  
  const handleNavigateToHistory = async () => {
      if(!user) {
          setIsAuthModalOpen(true);
          return;
      }
      pushNavEntry({ view: 'history' });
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
      pushNavEntry({ view: 'favorites' });
      setCurrentView('favorites');
  };

  const handleBottomTabChange = (tab: BottomNavTab) => {
    const isBookCat = selectedCategory ? (selectedCategory.toLowerCase().includes('book') || selectedCategory.includes('বই')) : false;

    if (tab === 'home' && currentView === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (tab === 'books' && currentView === 'category' && isBookCat) {
      if (selectedBookId) {
        pushNavEntry({ view: 'category', category: 'Book Summaries', bookId: null });
        setSelectedBookId(null);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }
    if (tab === 'subjects' && currentView === 'subjects') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if ((tab === 'explore' || tab === 'discover' || tab === 'learn' || tab === 'personalities') && currentView === 'explore' && !selectedExploreSection) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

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

    if (tab === 'home') {
      pushNavEntry({ view: 'home' });
      setCurrentView('home');
    } else if (tab === 'books') {
      pushNavEntry({ view: 'category', category: 'Book Summaries', bookId: null });
      handleSelectCategory('Book Summaries', false, true);
    } else if (tab === 'subjects') {
      pushNavEntry({ view: 'subjects' });
      setCurrentView('subjects');
    } else if (tab === 'explore' || tab === 'discover' || tab === 'learn' || tab === 'personalities') {
      pushNavEntry({ view: 'explore', exploreSection: null });
      setCurrentView('explore');
    }
  };

  // Browser & Mobile Hardware Back Button Integration + Manual Scroll Restoration
  useEffect(() => {
    if (typeof window === 'undefined') return;

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    if (!window.history.state || !window.history.state.navKey || window.history.state.view !== 'home') {
      const rootKey = 'nav_root';
      currentNavKeyRef.current = rootKey;
      currentNavIndexRef.current = 0;
      navStackRef.current = [{ navKey: rootKey, navIndex: 0, scrollY: 0, state: { view: 'home' } }];
      window.history.replaceState({ view: 'home', navKey: rootKey, navIndex: 0, scrollY: 0 }, '');
    } else {
      currentNavKeyRef.current = window.history.state.navKey;
      currentNavIndexRef.current = typeof window.history.state.navIndex === 'number' ? window.history.state.navIndex : 0;
      navStackRef.current = [{
        navKey: currentNavKeyRef.current,
        navIndex: currentNavIndexRef.current,
        scrollY: typeof window.history.state.scrollY === 'number' ? window.history.state.scrollY : 0,
        state: window.history.state,
      }];
    }

    const restoreNavState = (state: any) => {
      if (!state || state.view === 'home') {
        resetToHomeStateRef.current?.();
      } else if (state.view === 'category' && state.category) {
        const sameCategoryLoaded =
          currentViewRef.current === 'category' &&
          currentCategoryRef.current === state.category &&
          factsLengthRef.current > 0;
        setSelectedBookId(state.bookId || null);
        setSelectedPersonalityId(state.personId || null);
        setSelectedSubjectId(null);
        setSelectedTopicId(null);
        setSelectedCreatureId(null);
        setSelectedExploreSection(null);
        if (!sameCategoryLoaded) {
          handleSelectCategoryRef.current?.(state.category, false, true);
        }
      } else if (state.view === 'books') {
        const booksAlreadyLoaded =
          currentViewRef.current === 'category' &&
          currentCategoryRef.current === 'Book Summaries' &&
          factsLengthRef.current > 0;
        setSelectedBookId(state.bookId || null);
        setSelectedPersonalityId(null);
        setSelectedSubjectId(null);
        setSelectedTopicId(null);
        setSelectedCreatureId(null);
        setSelectedExploreSection(null);
        if (!booksAlreadyLoaded) {
          handleSelectCategoryRef.current?.('Book Summaries', false, true);
        }
      } else if (state.view === 'personalities') {
        const personalitiesAlreadyLoaded =
          currentViewRef.current === 'category' &&
          currentCategoryRef.current === 'Great Personalities' &&
          factsLengthRef.current > 0;
        setSelectedPersonalityId(state.personId || null);
        setSelectedBookId(null);
        setSelectedSubjectId(null);
        setSelectedTopicId(null);
        setSelectedCreatureId(null);
        setSelectedExploreSection(null);
        if (!personalitiesAlreadyLoaded) {
          handleSelectCategoryRef.current?.('Great Personalities', false, true);
        }
      } else if (state.view === 'subjects') {
        setCurrentView('subjects');
        setSelectedSubjectId(null);
        setSelectedTopicId(null);
        setSelectedCategory(null);
        setSelectedBookId(null);
        setSelectedPersonalityId(null);
      } else if (state.view === 'subject-detail') {
        setCurrentView('subject-detail');
        setSelectedSubjectId(state.subjectId || null);
        setSelectedTopicId(null);
        setSelectedCategory(null);
      } else if (state.view === 'topic-detail') {
        setCurrentView('topic-detail');
        setSelectedTopicId(state.topicId || null);
        if (state.subjectId !== undefined) {
          setSelectedSubjectId(state.subjectId || null);
        }
      } else if (state.view === 'explore' || state.view === 'learn') {
        setCurrentView('explore');
        setSelectedExploreSection(state.exploreSection || null);
        setSelectedCreatureId(null);
        setSelectedCategory(null);
        setSelectedBookId(null);
        setSelectedPersonalityId(null);
      } else if (state.view === 'creature-detail') {
        setCurrentView('creature-detail');
        setSelectedCreatureId(state.creatureId || null);
        if (state.exploreSection !== undefined) {
          setSelectedExploreSection(state.exploreSection);
        }
      } else if (state.view === 'history') {
        setCurrentView('history');
        setSelectedCategory(null);
        setSelectedBookId(null);
        setSelectedPersonalityId(null);
      } else if (state.view === 'favorites') {
        setCurrentView('favorites');
        setSelectedCategory(null);
        setSelectedBookId(null);
        setSelectedPersonalityId(null);
      } else if (state.view === 'admin') {
        setCurrentView('admin');
        setSelectedCategory(null);
        setSelectedBookId(null);
        setSelectedPersonalityId(null);
      }
    };

    restoreNavStateRef.current = restoreNavState;

    const onPopState = (event: PopStateEvent) => {
      const state = event.state;
      // Ignore popstate transitions that only close/switch a modal on the current screen
      if (state?.navKey && state.navKey === currentNavKeyRef.current && state?.navIndex === currentNavIndexRef.current) {
        return;
      }
      popStateSeqRef.current++;
      if (backFallbackTimerRef.current !== null) {
        window.clearTimeout(backFallbackTimerRef.current);
        backFallbackTimerRef.current = null;
      }
      lastNavigationTimeRef.current = Date.now();
      currentRequestIdRef.current++;
      setIsLoading(false);
      setSkeletonFacts(false);

      const navKey = state?.navKey || 'nav_root';
      currentNavKeyRef.current = navKey;
      currentNavIndexRef.current = typeof state?.navIndex === 'number' ? state.navIndex : 0;

      const stackIdx = navStackRef.current.findIndex(entry => entry.navKey === navKey);
      if (stackIdx >= 0) {
        navStackRef.current = navStackRef.current.slice(0, stackIdx + 1);
      } else {
        navStackRef.current = [{
          navKey,
          navIndex: currentNavIndexRef.current,
          scrollY: typeof state?.scrollY === 'number' ? state.scrollY : 0,
          state: state || { view: 'home' },
        }];
      }

      const savedY = scrollPositionsRef.current.has(navKey)
        ? (scrollPositionsRef.current.get(navKey) ?? 0)
        : (typeof state?.scrollY === 'number' ? state.scrollY : 0);

      pendingScrollRef.current = { type: 'restore', y: savedY };
      restoreNavState(state);
    };

    window.addEventListener('popstate', onPopState);
    return () => {
      restoreNavStateRef.current = null;
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  const floatingBackConfig = useMemo(() => {
    // Top-level screens reachable directly from Home / BottomNav do not show a Back button
    if (currentView === 'home' || currentView === 'subjects') {
      return { visible: false, onBack: () => {}, widthClass: '' };
    }
    if (currentView === 'category' && selectedCategory) {
      const catLower = selectedCategory.toLowerCase();
      const isPersonalityCat = catLower.includes('personalit') || catLower.includes('ব্যক্তিত্ব') || catLower.includes('minds');
      const isBookCat = catLower.includes('book') || catLower.includes('বই');
      if (isBookCat) {
        if (selectedBookId) {
          return {
            visible: true,
            onBack: () => navigateBack(() => setSelectedBookId(null)),
            widthClass: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8',
          };
        }
        return { visible: false, onBack: () => {}, widthClass: '' };
      }
      if (isPersonalityCat) {
        if (selectedPersonalityId) {
          return {
            visible: true,
            onBack: () => navigateBack(() => setSelectedPersonalityId(null)),
            widthClass: 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8',
          };
        }
        return {
          visible: true,
          onBack: handleBackToExploreHub,
          widthClass: 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8',
        };
      }
      // Home Fact Card screens (CategoryScreen) show FloatingBackButton to return to Home
      return {
        visible: true,
        onBack: () => handleBackToHome(false),
        widthClass: '',
      };
    }
    if (currentView === 'subject-detail') {
      return {
        visible: true,
        onBack: () => navigateBack(() => { setSelectedSubjectId(null); setCurrentView('subjects'); }),
        widthClass: 'max-w-4xl mx-auto px-4 sm:px-6',
      };
    }
    if (currentView === 'topic-detail') {
      return {
        visible: true,
        onBack: () => navigateBack(() => { setSelectedTopicId(null); setCurrentView(selectedSubjectId ? 'subject-detail' : 'subjects'); }),
        widthClass: 'max-w-3xl mx-auto',
      };
    }
    if (currentView === 'explore' || currentView === 'learn') {
      if (selectedExploreSection === 'animals') {
        return {
          visible: true,
          onBack: handleBackToExploreHub,
          widthClass: 'max-w-6xl mx-auto px-4 sm:px-6',
        };
      }
      return { visible: false, onBack: () => {}, widthClass: '' };
    }
    if (currentView === 'creature-detail') {
      return {
        visible: true,
        onBack: handleBackToLivingWorld,
        widthClass: 'max-w-4xl mx-auto px-4 sm:px-6',
      };
    }
    if (currentView === 'admin') {
      return { visible: true, onBack: () => handleBackToHome(false), widthClass: 'max-w-5xl mx-auto px-4 sm:px-6' };
    }
    return { visible: true, onBack: () => handleBackToHome(false), widthClass: '' };
  }, [currentView, selectedCategory, selectedBookId, selectedPersonalityId, selectedSubjectId, selectedExploreSection, navigateBack, handleBackToHome, handleBackToExploreHub, handleBackToLivingWorld]);

  const getActiveBottomTab = (): BottomNavTab | null => {
    if (['favorites', 'history', 'admin'].includes(currentView)) {
      return null;
    }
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
          {(UI_TEXT[language] || UI_TEXT.en).accountSuspendedTitle}
        </h1>
        <p className="text-slate-300 max-w-md mb-8 text-sm sm:text-base leading-relaxed">
          {(UI_TEXT[language] || UI_TEXT.en).accountSuspendedDesc}
        </p>
        <button
          onClick={() => authService.signOut()}
          className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm rounded-xl transition-colors shadow-md hover:shadow-rose-900/50"
        >
          {(UI_TEXT[language] || UI_TEXT.en).signOut}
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
              pushNavEntry({ view: 'admin' });
              setCurrentView('admin');
            }}
            onSignInClick={() => setIsAuthModalOpen(true)}
            systemNotice={systemNotice}
            resetScrollTrigger={`${currentView}_${selectedCategory || ''}`}
          />
        )}
        <main className={`container mx-auto px-4 sm:px-6 md:px-8 ${currentView === 'home' ? 'py-4 sm:py-6 md:py-8' : 'pt-5 sm:pt-8'} transition-[padding] duration-300 ${isSearching ? 'pb-8 sm:pb-12' : floatingBackConfig.visible ? 'pb-28 sm:pb-32' : 'pb-24 sm:pb-28'}`}>
          <Suspense fallback={<div className="min-h-[40vh] flex items-center justify-center"><div className="w-6 h-6 rounded-full border-2 border-slate-300 dark:border-slate-700 border-t-blue-600 animate-spin" /></div>}>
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
                      onBack={handleBackToExploreHub}
                      customFacts={facts}
                      isLoading={isLoading}
                      onSignInClick={() => setIsAuthModalOpen(true)}
                      selectedPersonalityId={selectedPersonalityId}
                      onSelectPersonality={(personId) => {
                        pushNavEntry({ view: 'personalities', personId });
                        setSelectedPersonalityId(personId);
                      }}
                      onClosePersonality={() => navigateBack(() => setSelectedPersonalityId(null))}
                    />
                  );
                }

                if (isBookCat) {
                  return (
                    <BookSummariesScreen
                      onBack={() => handleBackToHome(false)}
                      customFacts={facts}
                      isLoading={isLoading}
                      onSignInClick={() => setIsAuthModalOpen(true)}
                      selectedBookId={selectedBookId}
                      onSelectBook={(bookId) => {
                        pushNavEntry({ view: 'books', bookId });
                        setSelectedBookId(bookId);
                      }}
                      onCloseBook={() => navigateBack(() => setSelectedBookId(null))}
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
                    onBack={() => handleBackToHome(false)}
                    onRefresh={handleRefreshCategory}
                    onLoadMore={handleLoadMoreFacts}
                  />
                );
              })()
            )}
            {currentView === 'admin' && (
              <AdminScreen onBack={() => handleBackToHome(false)} />
            )}

            {currentView === 'history' && (
              <HistoryScreen
                history={history}
                onBack={() => handleBackToHome(false)}
                onClearHistory={() => setClearModalType('facts-history')}
                factReadStats={factReadStats}
                isLoadingStats={isLoadingStats}
                isLoggedIn={!!user}
              />
            )}
            {currentView === 'subjects' && (
              <SubjectsScreen
                onSelectSubject={(id) => {
                  pushNavEntry({ view: 'subject-detail', subjectId: id });
                  setSelectedSubjectId(id);
                  setCurrentView('subject-detail');
                }}
                onBack={() => handleBackToHome(false)}
              />
            )}

            {(currentView === 'explore' || currentView === 'learn') && (
              <ExploreScreen
                selectedSubSection={selectedExploreSection}
                animalSearchQuery={exploreAnimalSearch}
                onAnimalSearchChange={setExploreAnimalSearch}
                onSelectAnimals={() => {
                  pushNavEntry({ view: 'explore', exploreSection: 'animals' });
                  setSelectedExploreSection('animals');
                }}
                onSelectPersonalities={() => handleSelectCategory('Great Personalities')}
                onBackToExploreHub={handleBackToExploreHub}
                onSelectCreature={(id) => {
                  pushNavEntry({ view: 'creature-detail', creatureId: id, exploreSection: selectedExploreSection });
                  setSelectedCreatureId(id);
                  setCurrentView('creature-detail');
                }}
                onBack={selectedExploreSection ? handleBackToExploreHub : () => handleBackToHome(false)}
              />
            )}

            {currentView === 'subject-detail' && selectedSubjectId && (
              <SubjectDetailScreen
                subjectId={selectedSubjectId}
                onBack={() => navigateBack(() => {
                  setSelectedSubjectId(null);
                  setCurrentView('subjects');
                })}
                onSelectTopic={(id) => {
                  pushNavEntry({ view: 'topic-detail', topicId: id, subjectId: selectedSubjectId });
                  setSelectedTopicId(id);
                  setCurrentView('topic-detail');
                }}
              />
            )}

            {currentView === 'topic-detail' && selectedTopicId && (
              <TopicDetailScreen
                topicId={selectedTopicId}
                onBack={() => navigateBack(() => {
                  setSelectedTopicId(null);
                  setCurrentView(selectedSubjectId ? 'subject-detail' : 'subjects');
                })}
                onSelectTopic={(id) => {
                  pushNavEntry({ view: 'topic-detail', topicId: id, subjectId: selectedSubjectId });
                  setSelectedTopicId(id);
                  setCurrentView('topic-detail');
                }}
              />
            )}

            {currentView === 'creature-detail' && selectedCreatureId && (
              <CreatureDetailScreen
                creatureId={selectedCreatureId}
                onBack={handleBackToLivingWorld}
              />
            )}
            {currentView === 'favorites' && (
              <FavoritesScreen
                onBack={() => handleBackToHome(false)}
                onClearFavorites={() => setClearModalType('facts-favorites')}
                onNavigateToBook={handleNavigateToBook}
                onNavigateToPersonality={handleNavigateToPersonality}
                activeTab={favoritesTab}
                onTabChange={setFavoritesTab}
              />
            )}
            <ScrollCommitAnchor
              syncKey={`${currentView}|${selectedCategory || ''}|${selectedBookId || ''}|${selectedPersonalityId || ''}|${selectedSubjectId || ''}|${selectedTopicId || ''}|${selectedCreatureId || ''}|${selectedExploreSection || ''}|${facts.length}|${isLoading}`}
              onCommit={flushPendingScroll}
            />
          </div>
          </Suspense>
        </main>

        <FloatingBackButton
          visible={floatingBackConfig.visible}
          onBack={floatingBackConfig.onBack}
          containerWidthClass={floatingBackConfig.widthClass}
          resetScrollTrigger={`${currentView}_${selectedSubjectId || ''}_${selectedTopicId || ''}_${selectedCreatureId || ''}_${selectedCategory || ''}_${selectedBookId || ''}_${selectedPersonalityId || ''}_${selectedExploreSection || ''}`}
        />

        <BottomNav
          activeTab={getActiveBottomTab()}
          onTabChange={handleBottomTabChange}
          resetScrollTrigger={`${currentView}_${selectedSubjectId || ''}_${selectedTopicId || ''}_${selectedCreatureId || ''}_${selectedCategory || ''}_${selectedBookId || ''}_${selectedPersonalityId || ''}_${selectedExploreSection || ''}`}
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
          <Suspense fallback={null}>
            <ResearchModal 
              fact={researchFact}
              onClose={() => setResearchFact(null)}
            />
          </Suspense>
        )}
        {isAuthModalOpen && (
            <AuthModal onClose={() => setIsAuthModalOpen(false)} />
        )}
        {toastMessage && <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />}
      </div>
    </AppContext.Provider>
  );
};

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  declare state: { hasError: boolean };
  declare readonly props: { children: React.ReactNode };

  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error('App render error caught by ErrorBoundary:', error);
  }

  render() {
    if (this.state.hasError) {
      let lang = 'en';
      try {
        lang = localStorage.getItem(LANGUAGE_STORAGE_KEY) || 'en';
      } catch {}
      const isBn = lang === 'bn';
      return (
        <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex flex-col items-center justify-center p-6 text-center">
          <h1 className="text-xl font-bold mb-2">
            {isBn ? 'অ্যাপটি লোড হতে সমস্যা হয়েছে' : 'Something went wrong'}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 max-w-md">
            {isBn
              ? 'দয়া করে পেজটি রিলোড করুন। সমস্যা থাকলে পুনরায় চেষ্টা করুন।'
              : 'Please reload the page to recover.'}
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow transition-colors"
          >
            {isBn ? 'রিলোড করুন' : 'Reload App'}
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const App: React.FC = () => {
    return (
        <AppErrorBoundary>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </AppErrorBoundary>
    );
};

export default App;