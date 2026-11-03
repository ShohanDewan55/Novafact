import React, { useContext, useRef, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { AuthContext } from '../context/AuthContext';
import { authService } from '../services/authService';
import { UI_TEXT } from './constants';
import type { Language } from '../types';
import AnnouncementModal from './AnnouncementModal';

interface ProfileScreenProps {
  onNavigateToHistory: () => void;
  onNavigateToFavorites: () => void;
  onNavigateToAdmin?: () => void;
  onSignInClick: () => void;
  systemNotice?: string | null;
}

const LANGUAGES: { code: Language; name: string; englishName: string }[] = [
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

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  onNavigateToHistory,
  onNavigateToFavorites,
  onNavigateToAdmin,
  onSignInClick,
  systemNotice = null,
}) => {
  const { language, setLanguage, theme, setTheme, onShowToast } = useContext(AppContext);
  const { user, setUser } = useContext(AuthContext);

  const [isUploading, setIsUploading] = useState(false);
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const TEXT = UI_TEXT[language];

  const isAdmin = user && (user.email === 'shohandewan415@gmail.com' || user.role === 'admin');

  const handleProfileImageClick = () => {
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
      onShowToast(language === 'bn' ? 'প্রোফাইল ছবি সফলভাবে আপডেট হয়েছে' : 'Profile picture updated successfully');
    } catch (error) {
      console.error('Failed to upload image:', error);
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

  const handleThemeToggle = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleSignOut = async () => {
    await authService.signOut();
  };

  const currentLanguageObj = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6 pb-24">
      {/* 1. User Card */}
      <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-700/70 transition-colors">
        {user ? (
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <div className="relative group">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
                disabled={isUploading}
              />
              <div
                onClick={handleProfileImageClick}
                className="w-20 h-20 rounded-full overflow-hidden ring-4 ring-blue-500/20 cursor-pointer relative bg-slate-100 dark:bg-slate-700 flex items-center justify-center shadow-inner"
                title={language === 'bn' ? 'ছবি পরিবর্তন করুন' : 'Change photo'}
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || 'User'} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-2xl font-bold text-slate-500 dark:text-slate-300">
                    {user.displayName ? user.displayName.charAt(0).toUpperCase() : (user.email ? user.email.charAt(0).toUpperCase() : 'U')}
                  </span>
                )}
                {isUploading && (
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold">
                  <span>📷</span>
                </div>
              </div>
            </div>

            <div className="flex-1 text-center sm:text-start space-y-1">
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">
                {user.displayName || (language === 'bn' ? 'নোভাফ্যাক্ট ব্যবহারকারী' : 'Novafact User')}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 break-all">{user.email}</p>
              <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <button
                  type="button"
                  onClick={handleProfileImageClick}
                  disabled={isUploading}
                  className="px-3 py-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-lg transition-colors"
                >
                  {isUploading
                    ? (language === 'bn' ? 'আপলোড হচ্ছে...' : 'Uploading...')
                    : (language === 'bn' ? '📷 ছবি পরিবর্তন' : '📷 Change Photo')}
                </button>
                {isAdmin && (
                  <span className="px-2.5 py-1 text-xs font-bold text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/30 rounded-lg border border-amber-200 dark:border-amber-800">
                    👑 Admin
                  </span>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-4 space-y-3">
            <div className="w-16 h-16 mx-auto rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 flex items-center justify-center text-2xl font-bold">
              👤
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                {language === 'bn' ? 'লগইন বা সাইন আপ করুন' : 'Sign in to Novafact'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {language === 'bn'
                  ? 'আপনার প্রিয় তথ্য এবং হিস্ট্রি সংরক্ষণ করতে সাইন ইন করুন।'
                  : 'Sync your favorites, reading history, and personalized facts across devices.'}
              </p>
            </div>
            <button
              onClick={onSignInClick}
              type="button"
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm rounded-xl shadow-md transition-all active:scale-95"
            >
              {language === 'bn' ? 'সাইন ইন / সাইন আপ' : 'Sign In / Sign Up'}
            </button>
          </div>
        )}
      </div>

      {/* 2. Settings Section */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-2">
          {language === 'bn' ? 'সেটিংস' : 'Settings'}
        </h3>
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/70 divide-y divide-slate-100 dark:divide-slate-700/60 overflow-hidden">
          {/* Language Selector */}
          <button
            onClick={() => setShowLanguageModal(true)}
            type="button"
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors text-start"
          >
            <div className="flex items-center gap-3.5">
              <span className="text-xl">🌐</span>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {language === 'bn' ? 'ভাষা পরিবর্তন' : 'Language'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{currentLanguageObj.name} ({currentLanguageObj.englishName})</p>
              </div>
            </div>
            <div className="flex items-center gap-2 text-slate-400 dark:text-slate-500 text-sm">
              <span>›</span>
            </div>
          </button>

          {/* Dark / Light Mode Toggle */}
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3.5">
              <span className="text-xl">{theme === 'dark' ? '🌙' : '☀️'}</span>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {theme === 'dark' ? (language === 'bn' ? 'ডার্ক মোড' : 'Dark Mode') : (language === 'bn' ? 'লাইট মোড' : 'Light Mode')}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {language === 'bn' ? 'অ্যাপের থিম পরিবর্তন করুন' : 'Switch app theme'}
                </p>
              </div>
            </div>
            <button
              onClick={handleThemeToggle}
              type="button"
              className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
                theme === 'dark' ? 'bg-blue-600 justify-end' : 'bg-slate-300 dark:bg-slate-600 justify-start'
              }`}
              aria-label="Toggle Theme"
            >
              <div className="bg-white w-4 h-4 rounded-full shadow-md transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* 3. My Data Section */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-2">
          {language === 'bn' ? 'আমার ডাটা' : 'My Data'}
        </h3>
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/70 divide-y divide-slate-100 dark:divide-slate-700/60 overflow-hidden">
          {/* History */}
          <button
            onClick={onNavigateToHistory}
            type="button"
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors text-start"
          >
            <div className="flex items-center gap-3.5">
              <span className="text-xl">📜</span>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{TEXT.historyTitle}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {language === 'bn' ? 'আপনার পূর্বে দেখা তথ্যগুলো' : 'Recently viewed facts'}
                </p>
              </div>
            </div>
            <span className="text-slate-400 dark:text-slate-500 text-sm">›</span>
          </button>

          {/* Favorites */}
          <button
            onClick={onNavigateToFavorites}
            type="button"
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors text-start"
          >
            <div className="flex items-center gap-3.5">
              <span className="text-xl">⭐</span>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{TEXT.favoritesTitle}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {language === 'bn' ? 'আপনার সংরক্ষিত প্রিয় তথ্য' : 'Saved favorite facts'}
                </p>
              </div>
            </div>
            <span className="text-slate-400 dark:text-slate-500 text-sm">›</span>
          </button>
        </div>
      </div>

      {/* 4. Admin Section (Only for Admin) */}
      {isAdmin && onNavigateToAdmin && (
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider px-2">
            {language === 'bn' ? 'এডমিন সেকশন' : 'Admin Control'}
          </h3>
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-amber-200 dark:border-amber-800/60 overflow-hidden">
            <button
              onClick={onNavigateToAdmin}
              type="button"
              className="w-full flex items-center justify-between p-4 hover:bg-amber-50/50 dark:hover:bg-amber-950/20 transition-colors text-start"
            >
              <div className="flex items-center gap-3.5">
                <span className="text-xl">⚙️</span>
                <div>
                  <p className="text-sm font-semibold text-amber-800 dark:text-amber-300">
                    {language === 'bn' ? 'এডমিন মাস্টার কন্ট্রোল প্যানেল' : 'Admin Master Control Panel'}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {language === 'bn' ? 'ইউজার, অ্যানালিটিক্স ও ডাটাবেস ম্যানেজমেন্ট' : 'Manage users, custom facts & notices'}
                  </p>
                </div>
              </div>
              <span className="text-amber-500 font-bold text-sm">›</span>
            </button>
          </div>
        </div>
      )}

      {/* 5. Others */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-2">
          {language === 'bn' ? 'অন্যান্য' : 'More'}
        </h3>
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700/70 divide-y divide-slate-100 dark:divide-slate-700/60 overflow-hidden">
          {/* Announcement Modal trigger */}
          <button
            onClick={() => setShowAnnouncementModal(true)}
            type="button"
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors text-start"
          >
            <div className="flex items-center gap-3.5">
              <span className="text-xl">📢</span>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                  {language === 'bn' ? 'সিস্টেম ঘোষণা' : 'System Announcements'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {systemNotice ? (language === 'bn' ? 'নতুন বার্তা রয়েছে' : 'Active announcement available') : (language === 'bn' ? 'কোনো সক্রিয় বার্তা নেই' : 'No active announcements')}
                </p>
              </div>
            </div>
            <span className="text-slate-400 dark:text-slate-500 text-sm">›</span>
          </button>

          {/* Feedback */}
          <a
            href="mailto:shohandewan415@gmail.com?subject=Novafact App Feedback"
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors text-start"
          >
            <div className="flex items-center gap-3.5">
              <span className="text-xl">✉️</span>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{TEXT.feedback}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {language === 'bn' ? 'মতামত বা সহায়তা পেতে ইমেল করুন' : 'Send feedback or suggestions'}
                </p>
              </div>
            </div>
            <span className="text-slate-400 dark:text-slate-500 text-sm">›</span>
          </a>
        </div>
      </div>

      {/* 6. Sign Out Button (Only when logged in) */}
      {user && (
        <div className="pt-2">
          <button
            onClick={handleSignOut}
            type="button"
            className="w-full py-3.5 px-4 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/50 rounded-2xl font-bold text-sm transition-colors flex items-center justify-center gap-2"
          >
            <span>🚪</span>
            <span>{language === 'bn' ? 'সাইন আউট করুন' : 'Sign Out'}</span>
          </button>
        </div>
      )}

      {/* Language Selection Modal */}
      {showLanguageModal && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setShowLanguageModal(false)}
        >
          <div
            className="bg-white dark:bg-slate-800 rounded-2xl p-6 w-full max-w-md shadow-2xl border border-slate-200 dark:border-slate-700 space-y-4 max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <span>🌐</span>
                <span>{language === 'bn' ? 'ভাষা নির্বাচন করুন' : 'Select Language'}</span>
              </h3>
              <button
                onClick={() => setShowLanguageModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="overflow-y-auto space-y-1.5 flex-1 pe-1">
              {LANGUAGES.map(({ code, name, englishName }) => {
                const isSelected = language === code;
                return (
                  <button
                    key={code}
                    onClick={() => {
                      setLanguage(code);
                      setShowLanguageModal(false);
                    }}
                    type="button"
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-start transition-all ${
                      isSelected
                        ? 'bg-blue-50 dark:bg-blue-900/40 border border-blue-500/40 text-blue-600 dark:text-blue-400 font-bold'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold">{name}</p>
                      <p className="text-xs text-slate-400 dark:text-slate-500">{englishName}</p>
                    </div>
                    {isSelected && <span className="text-blue-600 dark:text-blue-400 font-bold">✓</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Announcement Modal */}
      {showAnnouncementModal && (
        <AnnouncementModal
          announcement={systemNotice}
          onClose={() => setShowAnnouncementModal(false)}
        />
      )}
    </div>
  );
};

export default ProfileScreen;
