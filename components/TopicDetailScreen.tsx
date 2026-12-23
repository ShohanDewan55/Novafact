import React, { useContext, useMemo } from 'react';
import { AppContext } from '../context/AppContext';
import { SUBJECT_TOPICS, SUBJECTS } from '../services/learnData';
import { useScrollHeader } from '../hooks/useScrollHeader';
import { isUniversalTopicCardEnabled, getSubjectTheme } from '../services/subjectThemeConfig';
import { adaptTopicToUniversalCard } from '../services/topicCardAdapter';
import { UniversalTopicCard } from './UniversalTopicCard';
import type { TranslatedString, Language } from '../types';

interface TopicDetailScreenProps {
  topicId: string;
  onBack: () => void;
  onSelectTopic?: (id: string) => void;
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

const TopicDetailScreen: React.FC<TopicDetailScreenProps> = ({
  topicId,
  onBack,
  onSelectTopic,
}) => {
  const { language } = useContext(AppContext);

  const topic = useMemo(() => {
    return SUBJECT_TOPICS.find(t => t.id === topicId);
  }, [topicId]);

  const parentSubject = useMemo(() => {
    if (!topic) return undefined;
    return SUBJECTS.find(s => s.id === topic.subjectId);
  }, [topic]);

  const allSubjectTopics = useMemo(() => {
    if (!topic) return [];
    return SUBJECT_TOPICS.filter(t => t.subjectId === topic.subjectId).sort((a, b) => a.order - b.order);
  }, [topic]);

  const useUniversalCard = useMemo(() => {
    return topic ? isUniversalTopicCardEnabled(topic.subjectId) : false;
  }, [topic]);

  const universalCardData = useMemo(() => {
    if (!topic || !useUniversalCard) return null;
    return adaptTopicToUniversalCard(topic, parentSubject, allSubjectTopics, language);
  }, [topic, parentSubject, allSubjectTopics, language, useUniversalCard]);

  const { prevTopic, nextTopic } = useMemo(() => {
    if (!topic || allSubjectTopics.length === 0) {
      return { prevTopic: null, nextTopic: null };
    }
    const idx = allSubjectTopics.findIndex(t => t.id === topic.id);
    if (idx === -1) return { prevTopic: null, nextTopic: null };
    const isBn = language === 'bn';
    const prevRaw = idx > 0 ? allSubjectTopics[idx - 1] : null;
    const nextRaw = idx < allSubjectTopics.length - 1 ? allSubjectTopics[idx + 1] : null;

    const toLink = (item: typeof topic | null) => {
      if (!item) return null;
      const num = item.topicNumber ?? item.order;
      const formattedNum = isBn
        ? `পাঠ ${toBnNumber(Number(num)).padStart(2, '০')}`
        : `Topic ${String(num).padStart(2, '0')}`;
      return {
        id: item.id,
        topicNumberLabel: formattedNum,
        title: getTranslated(item.title, language),
      };
    };

    return {
      prevTopic: toLink(prevRaw),
      nextTopic: toLink(nextRaw),
    };
  }, [topic, allSubjectTopics, language]);

  const topicTitle = topic ? getTranslated(topic.title, language) : topicId;
  const topicContent = topic ? getTranslated(topic.content, language) : '';
  const subjectName = parentSubject ? getTranslated(parentSubject.title, language) : '';
  const subjectTheme = getSubjectTheme(topic?.subjectId);

  // Split into paragraphs by double newlines or single newlines (for legacy fallback)
  const paragraphs = useMemo(() => {
    if (!topicContent) return [];
    return topicContent
      .split(/\n\s*\n/)
      .map(p => p.trim())
      .filter(p => p.length > 0);
  }, [topicContent]);

  const { headerClasses, headerContentClasses } = useScrollHeader({ resetTrigger: topicId });

  return (
    <div
      className={
        useUniversalCard
          ? 'min-h-screen -mx-4 sm:-mx-6 md:-mx-8 px-4 sm:px-6 md:px-8 pb-16 bg-[#F4F6F9] dark:bg-slate-900'
          : 'max-w-3xl mx-auto px-4 sm:px-6 pb-16'
      }
    >
      <div className="max-w-3xl mx-auto">
        {/* Auto-Hiding Sticky Top Header on Scroll */}
        <div className={`${headerClasses} -mx-4 sm:-mx-6 md:-mx-8 px-4 sm:px-6 md:px-8 py-3.5 flex items-center gap-3`}>
          {/* Title - Only visible when at top */}
          <div className={`min-w-0 flex-1 ${headerContentClasses}`}>
            <h2 className="text-base sm:text-lg font-bold text-[#172638] dark:text-white truncate">
              {topicTitle}
            </h2>
            {subjectName && (
              <p
                className="text-xs font-medium truncate"
                style={{ color: useUniversalCard ? subjectTheme.accent : undefined }}
              >
                {subjectName}
              </p>
            )}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="mt-4 sm:mt-5">
          {topic ? (
            useUniversalCard && universalCardData ? (
              <UniversalTopicCard
                data={universalCardData}
                language={language}
                onSelectTopic={onSelectTopic}
                onBack={onBack}
                prevTopic={prevTopic}
                nextTopic={nextTopic}
              />
            ) : (
              <article className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 shadow-sm space-y-6">
                {/* Header / Meta */}
                <div className="border-b border-slate-100 dark:border-slate-700/70 pb-5">
                  {parentSubject && (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 mb-3">
                      <span>{parentSubject.icon}</span>
                      <span>{subjectName}</span>
                      {topic.order && (
                        <span>• {language === 'bn' ? `পাঠ ${toBnNumber(topic.order)}` : `Lesson ${topic.order}`}</span>
                      )}
                    </div>
                  )}
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
                    {topicTitle}
                  </h1>
                </div>

                {/* Paragraphs with large, readable text and generous line-height */}
                <div className="space-y-5">
                  {paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-base sm:text-lg md:text-xl text-slate-700 dark:text-slate-200 leading-relaxed sm:leading-loose font-normal"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Bottom Actions / Completed Indicator */}
                <div className="pt-6 border-t border-slate-100 dark:border-slate-700/70 flex items-center justify-between">
                  <span className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 font-medium flex items-center gap-1.5">
                    <span>✨</span>
                    <span>{language === 'bn' ? 'পাঠ সম্পন্ন হয়েছে' : 'Lesson completed'}</span>
                  </span>
                  <button
                    type="button"
                    onClick={onBack}
                    className="px-4 py-2 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span aria-hidden="true" className="inline-block rtl:rotate-180">←</span>
                      <span>{language === 'bn' ? 'ফিরে যান' : 'Back'}</span>
                    </span>
                  </button>
                </div>
              </article>
            )
          ) : (
            <div className="p-8 sm:p-12 text-center rounded-2xl bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700/80 shadow-sm">
              <span className="text-4xl select-none">🔍</span>
              <h3 className="mt-3 text-lg font-bold text-slate-800 dark:text-slate-100">
                {language === 'bn' ? 'টপিকটি খুঁজে পাওয়া যায়নি' : 'Topic Not Found'}
              </h3>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {language === 'bn' 
                  ? 'অনুরোধকৃত টপিকটি পাওয়া যায়নি।'
                  : 'The requested topic could not be found.'}
              </p>
              <button
                type="button"
                onClick={onBack}
                className="mt-4 px-5 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors"
              >
                {language === 'bn' ? 'ফিরে যান' : 'Go Back'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TopicDetailScreen;
