
import React, { useContext, useState, useRef, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import { AuthContext } from '../context/AuthContext';
import { authService } from '../services/authService';
import type { Language } from '../types';
import { UI_TEXT } from './constants';
import { trackEvent } from '../services/analyticsService';
import AnnouncementModal from './AnnouncementModal';
import UpgradeModal from './UpgradeModal';
import { useScrollDirection } from '../hooks/useScrollDirection';

interface HeaderProps {
  onNavigateToHistory: () => void;
  onNavigateToFavorites: () => void;
  onSignInClick: () => void;
  onNavigateToAdmin?: () => void;
  systemNotice?: string | null;
  resetScrollTrigger?: any;
}

const LANGUAGES: { code: Language; name: string; englishName: string; }[] = [
    { code: 'en', name: 'English', englishName: 'English' },
    { code: 'bn', name: 'বাংলা', englishName: 'Bengali' },
    { code: 'ru', name: 'Русский', englishName: 'Russian' },
    { code: 'es', name: 'Español', englishName: 'Spanish' },
    { code: 'zh', name: '中文', englishName: 'Chinese' },
    { code: 'hi', name: 'हिन्दी', englishName: 'Hindi' },
    { code: 'ar', name: 'العربية', englishName: 'Arabic' },
    { code: 'fr', name: 'Français', englishName: 'French' },
    { code: 'pt', name: 'Português', englishName: 'Portuguese' },
    { code: 'de', name: 'Deutsch', englishName: 'German' },
    { code: 'ja', name: '日本語', englishName: 'Japanese' },
    { code: 'ko', name: '한국어', englishName: 'Korean' },
];

const Header: React.FC<HeaderProps> = ({ 
  onNavigateToHistory, 
  onNavigateToFavorites,
  onSignInClick,
  onNavigateToAdmin,
  systemNotice = null,
  resetScrollTrigger,
}) => {
  const { language, setLanguage, onShowToast, theme, setTheme } = useContext(AppContext);
  const { user, setUser } = useContext(AuthContext);

  const scrollDirection = useScrollDirection({
    threshold: 8,
    topThreshold: 80,
    resetTrigger: resetScrollTrigger,
  });

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuView, setMenuView] = useState<'main' | 'language'>('main');
  const [isUploading, setIsUploading] = useState(false);
  const [isAnnouncementModalOpen, setIsAnnouncementModalOpen] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);

  // If menu is open, keep header visible
  const isHeaderVisible = isMenuOpen || scrollDirection === 'up';
  
  const menuRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const languageListRef = useRef<HTMLDivElement>(null);

  const [isLanguageListScrollable, setIsLanguageListScrollable] = useState(false);
  const [showMoreIndicator, setShowMoreIndicator] = useState(false);

  const TEXT = {
    ...UI_TEXT[language],
    announcement: language === 'bn' ? 'ঘোষণা' : 'Announcement'
  };

  useEffect(() => {
    if (systemNotice) {
      const lastSeen = localStorage.getItem('novafact_last_seen_announcement');
      if (lastSeen !== systemNotice) {
        setHasUnread(true);
      } else {
        setHasUnread(false);
      }
    } else {
      setHasUnread(false);
    }
  }, [systemNotice]);

  const handleAnnouncementClick = () => {
    setIsAnnouncementModalOpen(true);
    setIsMenuOpen(false);
    if (systemNotice) {
      localStorage.setItem('novafact_last_seen_announcement', systemNotice);
      setHasUnread(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuRef]);

  useEffect(() => {
    const checkScrollable = () => {
        if (languageListRef.current) {
            const { scrollHeight, clientHeight } = languageListRef.current;
            const isScrollable = scrollHeight > clientHeight;
            setIsLanguageListScrollable(isScrollable);
            setShowMoreIndicator(isScrollable);
        }
    };

    if (menuView === 'language') {
        setTimeout(checkScrollable, 50);
    } else {
        setIsLanguageListScrollable(false);
        setShowMoreIndicator(false);
    }
  }, [menuView]);
  
  const handleLanguageSelect = (langCode: Language) => {
    trackEvent('change_language', { language_code: langCode });
    setLanguage(langCode);
    setIsMenuOpen(false); 
  };
  
  const handleToggleMenu = () => {
    if (isMenuOpen) {
        setIsMenuOpen(false);
    } else {
        setMenuView('main');
        setIsMenuOpen(true);
    }
  };

  const handleSignOut = async () => {
    await authService.signOut();
    setIsMenuOpen(false);
  };

  const handleSignIn = () => {
    onSignInClick();
    setIsMenuOpen(false);
  };

  const handleProfileClick = () => {
    if (!isUploading) {
        fileInputRef.current?.click();
    }
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file || !user) return;

      setIsUploading(true);
      try {
          const updatedUser = await authService.updateUserProfilePicture(user.uid, file);
          setUser(updatedUser);
      } catch (error) {
          console.error("Failed to upload image:", error);
          if (error instanceof Error) {
            if (error.message.includes('storage/file-too-large')) {
                onShowToast(TEXT.fileTooLarge);
            } else if (error.message.includes('storage/invalid-file-type')) {
                onShowToast(TEXT.invalidFileType);
            } else {
                onShowToast(TEXT.profileUpdateFailed);
            }
          } else {
            onShowToast(TEXT.profileUpdateFailed);
          }
      } finally {
          setIsUploading(false);
          if (event.target) {
              event.target.value = '';
          }
      }
  };
  
  const handleLanguageListScroll = (event: React.UIEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    const isNearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 10;
    
    if (showMoreIndicator && isNearBottom) {
      setShowMoreIndicator(false);
    } else if (!showMoreIndicator && !isNearBottom) {
      setShowMoreIndicator(true);
    }
  };

  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    trackEvent('toggle_theme', { theme: newTheme });
    setTheme(newTheme);
  };

  const currentLanguageName = LANGUAGES.find(l => l.code === language)?.name || 'English';
  
  const getUserInitials = (name: string | null | undefined): string => {
    if (!name) return 'U';
    const nameParts = name.trim().split(' ');
    if (nameParts.length > 1) {
      return `${nameParts[0][0]}${nameParts[nameParts.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  return (
    <header className={`bg-white dark:bg-slate-800 shadow-md sticky top-0 z-50 transition-all duration-300 ease-in-out ${
      isHeaderVisible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
    }`}>
      <div className="container mx-auto px-4 sm:px-6 md:px-8 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
            Novafact
          </h1>
        </div>
        <div className="flex items-center gap-2 sm:gap-4">
           <input type="file" ref={fileInputRef} onChange={handleFileChange} style={{ display: 'none' }} accept="image/*" />
           <button 
            onClick={onNavigateToFavorites}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label={TEXT.favoritesTitle || "View favorites"}
            title={TEXT.favoritesTitle || "View favorites"}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-600 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
          </button>
          <button 
            onClick={onNavigateToHistory}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            aria-label={TEXT.historyTitle || "View history"}
            title={TEXT.historyTitle || "View history"}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-600 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
          <div id="menu-button" className="relative" ref={menuRef}>
            <button
              onClick={handleToggleMenu}
              className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              aria-label="More options"
              aria-haspopup="true"
              aria-expanded={isMenuOpen}
            >
              {user ? (
                 user.photoURL ? (
                  <img src={user.photoURL} alt="Profile" className="h-8 w-8 rounded-full" />
                ) : (
                  <div className="h-8 w-8 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-sm">
                    {getUserInitials(user.displayName)}
                  </div>
                )
              ) : (
                <div className="p-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-600 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v.01M12 12v.01M12 19v.01M12 12a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0-14a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                </div>
              )}
            </button>
            {hasUnread && (
              <span id="menu-badge" className="absolute top-0 right-0 h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-white dark:border-slate-800 animate-pulse pointer-events-none" />
            )}
            {isMenuOpen && (
                <div 
                  className="absolute right-0 mt-2 w-64 bg-white dark:bg-slate-700 rounded-md shadow-lg z-30 ring-1 ring-black ring-opacity-5 animate-fade-in-scale"
                  style={{ animationDuration: '150ms' }}
                >
                  {menuView === 'main' && (
                    <div role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                        {user && (
                           <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-600 flex items-center gap-4">
                                <button
                                    onClick={handleProfileClick}
                                    disabled={isUploading}
                                    className="relative group rounded-full flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                    aria-label="Change profile picture"
                                >
                                    {user.photoURL ? (
                                        <img src={user.photoURL} alt="Profile" className="h-12 w-12 rounded-full" />
                                    ) : (
                                        <div className="h-12 w-12 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-xl">
                                            {getUserInitials(user.displayName)}
                                        </div>
                                    )}
                                    <div className="absolute inset-0 rounded-full bg-black bg-opacity-0 group-hover:bg-opacity-40 flex items-center justify-center transition-all duration-200">
                                        {!isUploading && (
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                        )}
                                    </div>
                                    {isUploading && (
                                        <div className="absolute inset-0 rounded-full bg-black bg-opacity-50 flex items-center justify-center">
                                            <div className="animate-spin rounded-full h-6 w-6 border-t-2 border-b-2 border-white"></div>
                                        </div>
                                    )}
                                </button>
                                <div className="overflow-hidden">
                                   <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate" title={user.displayName || ''}>{user.displayName || 'User'}</p>
                                   <p className="text-xs text-slate-500 dark:text-slate-400 truncate" title={user.email || ''}>{user.email}</p>
                                </div>
                           </div>
                        )}
                        <div className="p-1 space-y-1">
                            <button onClick={() => { setIsMenuOpen(false); setIsUpgradeModalOpen(true); }} className="w-full text-left flex items-center justify-between px-3 py-2.5 text-sm font-bold text-blue-700 dark:text-blue-300 bg-blue-100/90 hover:bg-blue-200/90 dark:bg-blue-900/50 dark:hover:bg-blue-900/75 rounded-md transition-colors" role="menuitem">
                                <div className="flex items-center gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                    </svg>
                                    <span>Upgrade to Novafact Pro</span>
                                </div>
                                <span className="shiny-white-btn text-black font-extrabold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs border border-slate-200 dark:border-slate-700">Upgrade</span>
                            </button>

                            <div className="border-t border-slate-200 dark:border-slate-600 !my-1"></div>
                            
                            {user ? (
                              <button onClick={handleSignOut} className="w-full text-left flex items-center gap-3 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-md" role="menuitem">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                                <span>{TEXT.signOut}</span>
                              </button>
                            ) : (
                               <button onClick={handleSignIn} className="w-full text-left flex items-center gap-3 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-md" role="menuitem">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 003 3h4a3 3 0 003-3V7a3 3 0 00-3-3h-4a3 3 0 00-3 3v1" />
                                </svg>
                                <span>{TEXT.signInOrUp}</span>
                               </button>
                            )}
                            
                            <div className="border-t border-slate-200 dark:border-slate-600 !my-1"></div>

                            <button onClick={handleThemeToggle} className="w-full text-left flex justify-between items-center px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-md" role="menuitem">
                                <div className="flex items-center gap-3">
                                  {theme === 'light' ? (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                    </svg>
                                  ) : (
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                  )}
                                  <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
                                </div>
                            </button>

                            <button onClick={handleAnnouncementClick} className="w-full text-left flex justify-between items-center px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-md" role="menuitem">
                                <div className="flex items-center gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                                    </svg>
                                    <span className="flex items-center gap-2">
                                      {TEXT.announcement}
                                      {hasUnread && (
                                        <span className="flex h-2 w-2 relative">
                                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                        </span>
                                      )}
                                    </span>
                                </div>
                            </button>

                            {(user?.email === 'shohandewan415@gmail.com' || user?.role === 'admin') && (
                              <button onClick={() => { setIsMenuOpen(false); onNavigateToAdmin?.(); }} className="w-full text-left flex items-center justify-between px-3 py-2 text-sm font-semibold text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-900/30 rounded-md transition-colors" role="menuitem">
                                  <div className="flex items-center gap-3">
                                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                      </svg>
                                      <span>{language === 'bn' ? 'এডমিন প্যানেল' : 'Admin Panel'}</span>
                                  </div>
                              </button>
                            )}

                            <button onClick={() => setMenuView('language')} className="w-full text-left flex justify-between items-center px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-md" role="menuitem">
                                <div className="flex items-center gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502" />
                                    </svg>
                                    <span>Language</span>
                                </div>
                                <span className="text-sm text-slate-500 dark:text-slate-400">{currentLanguageName}</span>
                            </button>
                            <a 
                              href="mailto:your-email@example.com?subject=Novafact App Feedback" 
                              className="w-full text-left flex justify-between items-center px-3 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-md"
                              role="menuitem"
                            >
                                <div className="flex items-center gap-3">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
                                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>{TEXT.feedback}</span>
                                </div>
                            </a>
                        </div>
                    </div>
                  )}

                  {menuView === 'language' && (
                    <div>
                        <div className="flex items-center p-2 border-b dark:border-slate-600">
                            <button onClick={() => setMenuView('main')} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-600 rtl:rotate-180">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-slate-600 dark:text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                            </button>
                            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 text-center flex-grow pe-8">Select Language</h3>
                        </div>
                        <div className="relative">
                            <div 
                                ref={languageListRef} 
                                onScroll={handleLanguageListScroll}
                                className="p-2 max-h-60 overflow-y-auto" 
                                role="menu" 
                                aria-orientation="vertical" 
                                aria-labelledby="language-menu"
                            >
                                {LANGUAGES.map(({ code, name, englishName }) => (
                                    <button
                                    key={code}
                                    onClick={() => handleLanguageSelect(code)}
                                    className={`w-full text-left flex items-center justify-between px-3 py-2.5 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-600 rounded-md ${language === code ? 'bg-slate-100 dark:bg-slate-600' : ''}`}
                                    role="menuitem"
                                    >
                                    <div>
                                        <p className="font-semibold">{name}</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">{englishName}</p>
                                    </div>
                                    {language === code && (
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-blue-600" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    )}
                                    </button>
                                ))}
                            </div>
                            <div className={`absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-white dark:from-slate-700 to-transparent pointer-events-none flex items-end justify-center pb-1 transition-opacity duration-300 ${isLanguageListScrollable && showMoreIndicator ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true">
                                <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-semibold bg-white/80 dark:bg-slate-700/80 backdrop-blur-sm px-2 py-1 rounded-full shadow-sm">
                                    <span>{TEXT.more}</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                  )}
                </div>
            )}
          </div>
        </div>
      </div>
      {isAnnouncementModalOpen && (
        <AnnouncementModal 
          announcement={systemNotice} 
          onClose={() => setIsAnnouncementModalOpen(false)} 
        />
      )}
      {isUpgradeModalOpen && (
        <UpgradeModal onClose={() => setIsUpgradeModalOpen(false)} />
      )}
    </header>
  );
};

export default Header;
