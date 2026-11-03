import React, { useContext, useMemo } from 'react';
import { AppContext } from '../context/AppContext';
import { SUBJECTS, SUBJECT_TOPICS } from '../services/learnData';
import { getSubjectSymbol } from './SymbolicIcons';
import { useScrollHeader } from '../hooks/useScrollHeader';
import type { TranslatedString, Language } from '../types';

interface SubjectDetailScreenProps {
  subjectId: string;
  onBack: () => void;
  onSelectTopic: (id: string) => void;
}

const getTranslated = (textObj?: TranslatedString, currentLang: Language = 'en'): string => {
  if (!textObj) return '';
  return textObj[currentLang] || textObj.en || textObj.bn || Object.values(textObj)[0] || '';
};

// Helper for Bengali numeral formatting
const toBnNumber = (num: number): string => {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return num.toString().replace(/\d/g, d => bnDigits[parseInt(d, 10)]);
};

const SubjectDetailScreen: React.FC<SubjectDetailScreenProps> = ({
  subjectId,
  onBack,
  onSelectTopic,
}) => {
  const { language } = useContext(AppContext);

  const subject = useMemo(() => {
    return SUBJECTS.find(s => s.id === subjectId);
  }, [subjectId]);

  const topics = useMemo(() => {
    return SUBJECT_TOPICS.filter(t => t.subjectId === subjectId).sort((a, b) => a.order - b.order);
  }, [subjectId]);

  const subjectTitle = subject ? getTranslated(subject.title, language) : subjectId;
  const subjectDescription = subject ? getTranslated(subject.description, language) : '';

  const { headerClasses, headerContentClasses, floatingBackButtonClasses } = useScrollHeader({ resetTrigger: subjectId });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-12">
      {/* Auto-Hiding Sticky Top Header on Scroll */}
      <div className={`${headerClasses} -mx-4 sm:-mx-6 px-4 sm:px-6 py-3.5 flex items-center gap-3`}>
        <button
          type="button"
          onClick={onBack}
          className={floatingBackButtonClasses}
          aria-label="Go back"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Title - Only visible when at top */}
        <div className={`flex items-center gap-2.5 min-w-0 flex-1 ${headerContentClasses}`}>
          <div className="text-blue-600 dark:text-blue-400 shrink-0">
            {getSubjectSymbol(subjectId, 'w-6 h-6')}
          </div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white truncate">
            {subjectTitle}
          </h1>
        </div>
      </div>

      {/* Subject Hero / Intro */}
      {subject && (
        <div className="mt-5 mb-6 p-5 sm:p-6 rounded-2xl bg-white dark:bg-slate-850 border-2 border-slate-200 dark:border-slate-700/90 shadow-[0_4px_16px_rgba(0,0,0,0.06)]">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-700/60 border border-slate-200/60 dark:border-slate-600/50 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 shadow-2xs">
              {getSubjectSymbol(subjectId, 'w-8 h-8')}
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {subjectTitle}
              </h2>
              {subjectDescription && (
                <p className="mt-1.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {subjectDescription}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Topics Header */}
      <div className="flex items-center justify-between mb-4 border-b border-slate-200/80 dark:border-slate-800 pb-2">
        <h2 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          <span>{language === 'bn' ? 'টপিক বা পাঠসমূহ' : 'Topics & Lessons'}</span>
        </h2>
        <span className="text-xs text-slate-500 dark:text-slate-400 font-bold">
          {language === 'bn' ? `${toBnNumber(topics.length)} টি পাঠ` : `${topics.length} lessons`}
        </span>
      </div>

      {/* Topics List */}
      {topics.length > 0 ? (
        <div className="space-y-3.5">
          {topics.map((topic, index) => {
            const title = getTranslated(topic.title, language);
            const content = getTranslated(topic.content, language);
            const previewText = content.replace(/\n+/g, ' ').slice(0, 110) + '...';
            const topicNum = language === 'bn' ? toBnNumber(topic.order || index + 1) : (topic.order || index + 1);

            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => onSelectTopic(topic.id)}
                className="w-full text-left p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-850 border-2 border-slate-200 dark:border-slate-700/90 shadow-[0_4px_16px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.1)] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] flex items-center justify-between gap-4 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <span className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 font-bold text-xs sm:text-sm flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {topicNum}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                      {title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {previewText}
                    </p>
                  </div>
                </div>

                <div className="p-2 rounded-xl text-slate-400 group-hover:text-blue-600 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 shrink-0 transition-colors rtl:rotate-180">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="p-8 sm:p-12 text-center rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 shadow-sm">
          <span className="text-4xl select-none">⏳</span>
          <h3 className="mt-3 text-lg font-bold text-slate-800 dark:text-slate-100">
            {language === 'bn' ? 'টপিকগুলো তৈরি হচ্ছে' : 'Topics Coming Soon'}
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
            {language === 'bn' 
              ? 'এই বিষয়ের পাঠগুলো শীঘ্রই যুক্ত করা হবে। অনুগ্রহ করে পদার্থবিজ্ঞান সেকশনটি দেখুন।'
              : 'Lessons for this subject will be added soon. Please check the Physics section in the meantime.'}
          </p>
        </div>
      )}
    </div>
  );
};

export default SubjectDetailScreen;
