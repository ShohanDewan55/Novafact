import React, { useState, useCallback, useEffect, useMemo, useContext, useRef } from 'react';
import HomeScreen from './components/HomeScreen';
import CategoryScreen from './components/CategoryScreen';
import Header from './components/Header';
import HistoryScreen from './components/HistoryScreen';
import FavoritesScreen from './components/FavoritesScreen';
import ConfirmationModal from './components/ConfirmationModal';
import Toast from './components/Toast';
import ResearchModal from './components/ResearchModal';
import AuthModal from './components/AuthModal';
import { fetchFacts, fetchFactOfTheDay } from './services/geminiService';
import { trackEvent } from './services/analyticsService';
import { firestoreService } from './services/firestoreService';
import type { View, Fact, Language, TranslatedString, HistoryData, Source, Theme } from './types';
import { CATEGORY_DATA, UI_TEXT } from './components/constants';
import { AppContext } from './context/AppContext';
import { AuthContext, AuthProvider } from './context/AuthContext';
import { useInteractiveAI } from './hooks/useInteractiveAI';

const MAX_RECENT_HISTORY = 100;
const FOTD_BACKUP_CACHE_KEY = 'novafact_fotd_backup_cache';
const MAX_BACKUP_FOTD = 10;
const LANGUAGE_STORAGE_KEY = 'novafact_language';
const THEME_STORAGE_KEY = 'novafact_theme';

const getBackupFotd = (language: Language): TranslatedString | null => {
    try {
        const savedCache = localStorage.getItem(FOTD_BACKUP_CACHE_KEY);
        if (savedCache) {
            const backupFacts: TranslatedString[] = JSON.parse(savedCache);
            const usableFacts = backupFacts.filter(f => f[language] || Object.keys(f).length > 0);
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

const updateBackupFotdCache = (newFact: TranslatedString) => {
    if (!newFact || Object.keys(newFact).length === 0) return;
    try {
        const savedCache = localStorage.getItem(FOTD_BACKUP_CACHE_KEY);
        let backupFacts: TranslatedString[] = savedCache ? JSON.parse(savedCache) : [];
        
        const newFactText = Object.values(newFact).find(v => v);
        if (!newFactText) return;

        const isDuplicate = backupFacts.some(f => Object.values(f).includes(newFactText));

        if (!isDuplicate) {
            backupFacts.unshift(newFact);
            if (backupFacts.length > MAX_BACKUP_FOTD) {
                backupFacts = backupFacts.slice(0, MAX_BACKUP_FOTD);
            }
            localStorage.setItem(FOTD_BACKUP_CACHE_KEY, JSON.stringify(backupFacts));
        }
    } catch (e) {
        console.error("Failed to update backup FOTD cache", e);
    }
};


const getRecentFactsFromHistory = (history: HistoryData): string[] => {
  const allFacts = Object.values(history).flat();
  return allFacts.slice(-MAX_RECENT_HISTORY).map(fact => fact.text[Object.keys(fact.text)[0] as Language] || '');
};

const AppContent: React.FC = () => {
  const { user } = useContext(AuthContext);
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [facts, setFacts] = useState<Fact[]>([]);
  const [sources, setSources] = useState<Source[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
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
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
    } catch (e) {
        console.error("Failed to read theme from localStorage", e);
    }
    return 'light';
  });
  const [history, setHistory] = useState<HistoryData>({});
  const [favorites, setFavorites] = useState<Fact[]>([]);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isMedicalCategory, setIsMedicalCategory] = useState<boolean>(false);
  const [researchFact, setResearchFact] = useState<Fact | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [systemNotice, setSystemNotice] = useState<string | null>(null);
  
  const historyRef = useRef(history);
  const previousLangRef = useRef(language);
  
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
        if (user) {
            firestoreService.updateUserHistory(user.uid, updatedHistory);
        }
        return updatedHistory;
    });
  }, [user]);

  const handleSelectCategory = useCallback(async (category: string, forceRefresh = false) => {
    if (!category) return;
    
    trackEvent('select_category', { category_name: category });
    setSelectedCategory(category);
    setCurrentView('category');
    setIsLoading(true);
    setError(null);
    setFacts([]);
    setSources([]);
    setIsMedicalCategory(false);

    try {
      const recentFacts = getRecentFactsFromHistory(historyRef.current);
      const { facts: fetchedFacts, sources: fetchedSources, isMedical } = await fetchFacts(category, language, recentFacts);
      
      let combinedFacts = [...fetchedFacts];
      try {
        const customDbFacts = await firestoreService.getCustomFacts();
        const matchingCustomFacts = customDbFacts.filter(
          f => f.category.toLowerCase() === category.toLowerCase()
        );
        combinedFacts = [...matchingCustomFacts, ...combinedFacts];
      } catch (err) {
        console.error("Error loading custom facts for category:", err);
      }

      setFacts(combinedFacts);
      setSources(fetchedSources);
      setIsMedicalCategory(isMedical);
      
      if (combinedFacts.length > 0) {
        updateHistory(category, combinedFacts);
      }
    } catch (err) {
      if (err instanceof Error && err.message === 'RATE_LIMIT_EXCEEDED') {
        setError(UI_TEXT[language].rateLimitError);
      } else {
        setError(UI_TEXT[language].genericError);
      }
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [language, updateHistory]);

  useEffect(() => {
    if (currentView === 'category' && selectedCategory && previousLangRef.current !== language) {
      handleSelectCategory(selectedCategory, false);
    }
    previousLangRef.current = language;
  }, [language, currentView, selectedCategory, handleSelectCategory]);
  

  useEffect(() => {
    const loadUserData = async (uid: string) => {
        const userData = await firestoreService.getUserData(uid);
        if (userData) {
            setHistory(userData.history || {});
            setFavorites(userData.favorites || []);
        } else {
            // This might be a new user, ensure their doc exists for future writes
            if(user) await firestoreService.ensureUserDocument(user);
            setHistory({});
            setFavorites([]);
        }
    };

    if (user) {
        loadUserData(user.uid);
    } else {
        // Clear data on sign out
        setHistory({});
        setFavorites([]);
    }
  }, [user]);

  const handleToggleFavorite = useCallback((factToToggle: Fact) => {
    if (!user) {
        setIsAuthModalOpen(true);
        return;
    };
    setFavorites(prevFavorites => {
      const isFavorite = prevFavorites.some(f => f.id === factToToggle.id);
      const newFavorites = isFavorite
        ? prevFavorites.filter(f => f.id !== factToToggle.id)
        : [...prevFavorites, factToToggle];
      
      firestoreService.updateUserFavorites(user.uid, newFavorites);
      return newFavorites;
    });
  }, [user]);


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
      updateBackupFotdCache(newFactPart);
      
      const factToSave: Fact = {
        id: crypto.randomUUID(),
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

  const handleBackToHome = () => {
    setCurrentView('home');
    setSelectedCategory(null);
    setFacts([]);
    setSources([]);
    setError(null);
    setIsMedicalCategory(false);
  };
  
  const handleNavigateToHistory = () => {
      if(!user) {
          setIsAuthModalOpen(true);
          return;
      }
      setCurrentView('history');
  }
  const handleNavigateToFavorites = () => {
      if(!user) {
          setIsAuthModalOpen(true);
          return;
      }
      setCurrentView('favorites');
  }

  const handleConfirmClearHistory = () => {
    if(user) {
        firestoreService.clearUserHistory(user.uid);
    }
    setHistory({});
    setShowClearConfirm(false);
    setToastMessage(UI_TEXT[language]?.historyCleared || 'History cleared.');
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
    explanations,
    researchData,
    onGetExplanation: handleGetExplanation,
    onGetDeepResearch: handleTriggerDeepResearch,
    onShowToast: handleShowToast,
  }), [language, theme, favorites, handleToggleFavorite, explanations, researchData, handleGetExplanation, handleTriggerDeepResearch, handleShowToast]);

  return (
    <AppContext.Provider value={contextValue}>
      <div className="bg-slate-100 dark:bg-slate-900 min-h-screen text-slate-800 dark:text-slate-300 transition-colors duration-300">
        <Header 
          onNavigateToHistory={handleNavigateToHistory}
          onNavigateToFavorites={handleNavigateToFavorites}
          onSignInClick={() => setIsAuthModalOpen(true)}
          systemNotice={systemNotice}
        />
        <main className="container mx-auto p-4 sm:p-6 md:p-8">
          <div key={currentView}>
            {currentView === 'home' && (
              <HomeScreen
                onSelectCategory={handleSelectCategory}
                systemNotice={systemNotice}
              />
            )}
            {currentView === 'category' && selectedCategory && (
              <CategoryScreen
                category={selectedCategory}
                facts={facts}
                sources={sources}
                isLoading={isLoading}
                error={error}
                isMedical={isMedicalCategory}
                onBack={handleBackToHome}
                onRefresh={handleRefreshCategory}
              />
            )}
            {currentView === 'history' && (
              <HistoryScreen
                history={history}
                onBack={handleBackToHome}
                onClearHistory={() => setShowClearConfirm(true)}
              />
            )}
            {currentView === 'favorites' && (
              <FavoritesScreen
                onBack={handleBackToHome}
              />
            )}
          </div>
        </main>
        {showClearConfirm && (
          <ConfirmationModal 
            title={UI_TEXT[language]?.clearHistoryTitle}
            message={UI_TEXT[language]?.clearHistoryConfirm}
            onConfirm={handleConfirmClearHistory}
            onCancel={() => setShowClearConfirm(false)}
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