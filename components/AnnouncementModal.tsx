import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { UI_TEXT } from './constants';
import { useModalBehavior } from '../hooks/useModalBehavior';

interface AnnouncementModalProps {
    announcement: string | null;
    onClose: () => void;
}

const AnnouncementModal: React.FC<AnnouncementModalProps> = ({ announcement, onClose }) => {
  const { language } = useContext(AppContext);
  const TEXT = UI_TEXT[language];
  useModalBehavior(true, onClose);

  const titleText = TEXT.systemAnnouncement;
  const emptyText = TEXT.noActiveAnnouncements;

  return (
    <div 
      id="announcement-modal-backdrop"
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-center items-center p-4 animate-fade-in" 
      role="dialog" 
      aria-modal="true" 
      aria-labelledby="announcement-title"
      onClick={onClose}
    >
      <div 
        id="announcement-modal-container"
        className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/50 rounded-2xl shadow-2xl w-full max-w-lg p-6 sm:p-8 relative transform transition-all animate-scale-in" 
        onClick={e => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          id="announcement-modal-close-btn"
          onClick={onClose}
          className="absolute top-4 end-4 p-2 rounded-full text-slate-400 dark:text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          aria-label="Close modal"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>

        {/* Icon & Title */}
        <div id="announcement-header" className="flex items-center gap-3.5 pb-4 border-b border-slate-100 dark:border-slate-700/80 mb-5">
          <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 dark:text-amber-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            </svg>
          </div>
          <div>
            <h2 id="announcement-title" className="text-xl font-bold text-slate-800 dark:text-slate-100">{titleText}</h2>
            <p className="text-xs text-slate-400 dark:text-slate-500">{TEXT.officialUpdatesSub}</p>
          </div>
        </div>

        {/* Content */}
        <div id="announcement-body-content" className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed text-sm max-h-[60vh] overflow-y-auto pe-2 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700">
          {announcement ? (
            <div className="whitespace-pre-wrap font-sans bg-amber-500/5 dark:bg-amber-500/10 border-s-4 border-amber-500 p-4 rounded-e-xl">
              {announcement}
            </div>
          ) : (
            <div className="text-center py-8 text-slate-400 dark:text-slate-500 flex flex-col items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-300 dark:text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0a2 2 0 01-2 2H6a2 2 0 01-2-2m16 0V9a2 2 0 00-2-2H6a2 2 0 00-2 2v2m16 4h-2a2 2 0 00-2 2v1a2 2 0 01-2 2H8a2 2 0 01-2-2v-1a2 2 0 00-2-2H2" />
              </svg>
              <span>{emptyText}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div id="announcement-modal-footer" className="flex justify-end gap-3 pt-2">
          <button 
            id="announcement-modal-ok-btn"
            onClick={onClose} 
            className="px-6 py-2.5 bg-slate-800 dark:bg-slate-200 hover:bg-slate-900 dark:hover:bg-white text-white dark:text-slate-900 font-bold text-xs rounded-xl shadow-sm transition-all duration-200"
          >
            {TEXT.close}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementModal;
