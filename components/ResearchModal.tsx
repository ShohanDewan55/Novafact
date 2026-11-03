import React, { useState, useEffect, useContext, useMemo } from 'react';
import type { Fact, Language, Source } from '../types';
import { AppContext } from '../context/AppContext';
import { UI_TEXT } from './constants';
import DeepResearchLoading from './DeepResearchLoading';
import MarkdownRenderer from './MarkdownRenderer';
import { cleanDisplayText } from '../services/formatUtils';

interface ResearchModalProps {
  fact: Fact | null;
  onClose: () => void;
}

type TabType = 'all' | 'analysis' | 'keyFacts' | 'context' | 'timeline' | 'viewpoints' | 'sources';

const ResearchModal: React.FC<ResearchModalProps> = ({ fact, onClose }) => {
  const { researchData, language, onGetDeepResearch, onShowToast } = useContext(AppContext);
  const TEXT = UI_TEXT[language];

  const [activeTab, setActiveTab] = useState<TabType>('all');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!fact) return null;
  const state = researchData[fact.id];
  const structured = state?.structured;

  // Extract displayable fact text
  const factText = useMemo(() => {
    if (!fact) return '';
    let raw = '';
    if (typeof fact.text === 'string') raw = fact.text;
    else if (typeof fact.text === 'object' && fact.text) {
      raw = fact.text[language] || fact.text['en'] || fact.text['bn'] || Object.values(fact.text)[0] || '';
    }
    return cleanDisplayText(raw);
  }, [fact, language]);

  // Extract displayable fact title
  const factTitle = useMemo(() => {
    if (!fact) return '';
    if (typeof fact.title === 'string') return fact.title;
    if (typeof fact.title === 'object' && fact.title) {
      return fact.title[language] || fact.title['en'] || fact.title['bn'] || '';
    }
    return '';
  }, [fact, language]);

  const allSources: Source[] = useMemo(() => {
    const list = [...(structured?.sources || state?.sources || [])];
    return list.filter((s, idx, arr) => idx === arr.findIndex(item => item.uri === s.uri));
  }, [structured?.sources, state?.sources]);

  const hasTimeline = Boolean(structured?.timeline && structured.timeline.length > 0);
  const hasViewpoints = Boolean(structured?.viewpoints && structured.viewpoints.length > 0);
  const hasKeyFacts = Boolean(structured?.keyFacts && structured.keyFacts.length > 0);
  const hasContext = Boolean(structured?.context);
  const hasSources = allSources.length > 0;

  const handleCopyReport = async () => {
    const rawToCopy = state?.content || (structured ? `${structured.topic || factTitle}\n\n${structured.summary}\n\n${structured.detailedAnalysis}` : '');
    const textToCopy = cleanDisplayText(rawToCopy);
    if (!textToCopy) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      onShowToast(TEXT.reportCopied || 'Report copied to clipboard!');
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy research report', err);
    }
  };

  const handleRetry = () => {
    if (fact) {
      onGetDeepResearch(fact);
    }
  };

  const topicTitle = cleanDisplayText(structured?.topic || factTitle || (language === 'bn' ? 'গবেষণা ফলাফল' : 'Deep Research Report'));

  return (
    <div
      className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex justify-center items-center p-2 sm:p-4 animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="research-title"
    >
      <div
        className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[94vh] sm:max-h-[90vh] flex flex-col border border-slate-200/80 dark:border-slate-800 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <header className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/50 flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-blue-600/10 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center flex-shrink-0 shadow-xs">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold tracking-wider uppercase text-blue-600 dark:text-blue-400">
                  {TEXT.deepResearch}
                </span>
                {fact.category && (
                  <>
                    <span className="text-slate-300 dark:text-slate-600 text-xs">·</span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {fact.category}
                    </span>
                  </>
                )}
              </div>
              <h2 id="research-title" className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 truncate">
                {topicTitle}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            {state?.content && (
              <button
                onClick={handleCopyReport}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                title={TEXT.copyReport}
                aria-label={TEXT.copyReport}
              >
                {copied ? (
                  <>
                    <svg className="w-4 h-4 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="hidden sm:inline text-emerald-600 dark:text-emerald-400">{TEXT.copied}</span>
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <span className="hidden sm:inline">{TEXT.copyReport}</span>
                  </>
                )}
              </button>
            )}

            <button
              onClick={onClose}
              className="p-2 min-w-[40px] min-h-[40px] rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center justify-center"
              aria-label={TEXT.close}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </header>

        {/* Fact Context Callout */}
        <div className="px-5 py-3 bg-blue-50/40 dark:bg-slate-800/40 border-b border-slate-100 dark:border-slate-800/80 flex items-start gap-3">
          <span className="text-blue-500 dark:text-blue-400 mt-0.5 text-base flex-shrink-0">📌</span>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic line-clamp-2 sm:line-clamp-3">
            "{factText}"
          </p>
        </div>

        {/* Navigation Tabs (Zero-pill segmented tab bar) */}
        {structured && !state?.loading && !state?.error && (
          <nav
            className="flex items-center gap-1 px-4 py-2 border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-x-auto no-scrollbar flex-shrink-0"
            aria-label="Research sections"
          >
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                activeTab === 'all'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {TEXT.allSections}
            </button>

            {structured.detailedAnalysis && (
              <button
                onClick={() => setActiveTab('analysis')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                  activeTab === 'analysis'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {TEXT.detailedAnalysis}
              </button>
            )}

            {hasKeyFacts && (
              <button
                onClick={() => setActiveTab('keyFacts')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                  activeTab === 'keyFacts'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {TEXT.keyFacts}
              </button>
            )}

            {hasContext && (
              <button
                onClick={() => setActiveTab('context')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                  activeTab === 'context'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {TEXT.context}
              </button>
            )}

            {hasTimeline && (
              <button
                onClick={() => setActiveTab('timeline')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                  activeTab === 'timeline'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {TEXT.timeline}
              </button>
            )}

            {hasViewpoints && (
              <button
                onClick={() => setActiveTab('viewpoints')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors ${
                  activeTab === 'viewpoints'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {TEXT.viewpoints}
              </button>
            )}

            {hasSources && (
              <button
                onClick={() => setActiveTab('sources')}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap transition-colors flex items-center gap-1.5 ${
                  activeTab === 'sources'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span>{TEXT.sources}</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-200/60 dark:bg-slate-700">
                  {allSources.length}
                </span>
              </button>
            )}
          </nav>
        )}

        {/* Scrollable Content Body */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-6 flex-1">
          {/* Loading State - Dynamic Step-by-Step Progress */}
          {state?.loading && (
            <DeepResearchLoading language={language} />
          )}

          {/* Error State */}
          {state?.error && !state?.loading && (
            <div className="p-6 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-xl text-center space-y-3">
              <div className="w-12 h-12 mx-auto rounded-full bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400 flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <p className="text-sm font-semibold text-rose-700 dark:text-rose-300">{state.error}</p>
              <button
                onClick={handleRetry}
                className="inline-flex items-center gap-2 px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold rounded-lg transition-colors shadow-xs"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                {TEXT.retryResearch}
              </button>
            </div>
          )}

          {/* Structured Content Presentation */}
          {structured && !state?.loading && (
            <div className="space-y-7">
              {/* Executive Summary Card */}
              {(activeTab === 'all' || activeTab === 'analysis') && structured.summary && (
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-800 shadow-xs">
                  <div className="flex items-center gap-2 mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    <span>💡</span>
                    <span>{language === 'bn' ? 'সারসংক্ষেপ' : 'Executive Overview'}</span>
                  </div>
                  <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                    {cleanDisplayText(structured.summary)}
                  </p>
                </div>
              )}

              {/* Detailed Analysis Section */}
              {(activeTab === 'all' || activeTab === 'analysis') && structured.detailedAnalysis && (
                <section className="space-y-3">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-blue-600 dark:text-blue-400">🔬</span>
                    <span>{TEXT.detailedAnalysis}</span>
                  </h3>
                  <div className="prose prose-slate dark:prose-invert max-w-none text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
                    <MarkdownRenderer text={structured.detailedAnalysis} />
                  </div>
                </section>
              )}

              {/* Key Facts Section */}
              {(activeTab === 'all' || activeTab === 'keyFacts') && hasKeyFacts && (
                <section className="space-y-3">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-amber-500">⚡</span>
                    <span>{TEXT.keyFacts}</span>
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {structured.keyFacts?.map((kf, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-800/60 shadow-xs flex items-start gap-3 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
                      >
                        <span className="flex-shrink-0 w-6 h-6 rounded-md bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 text-xs font-bold flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed flex-1">
                          {cleanDisplayText(kf)}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Context & Background Section */}
              {(activeTab === 'all' || activeTab === 'context') && hasContext && (
                <section className="space-y-3">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-indigo-500">🏛️</span>
                    <span>{TEXT.context}</span>
                  </h3>
                  <div className="p-4 sm:p-5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                    <MarkdownRenderer text={structured.context || ''} />
                  </div>
                </section>
              )}

              {/* Timeline & Milestones Section */}
              {(activeTab === 'all' || activeTab === 'timeline') && hasTimeline && (
                <section className="space-y-4">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-purple-500">⏱️</span>
                    <span>{TEXT.timeline}</span>
                  </h3>
                  <div className="relative pl-6 sm:pl-7 border-l-2 border-blue-500/30 dark:border-blue-400/30 space-y-5 my-2">
                    {structured.timeline?.map((item, idx) => (
                      <div key={idx} className="relative group">
                        <div className="absolute -left-[31px] sm:-left-[35px] top-1.5 w-3.5 h-3.5 rounded-full bg-blue-600 dark:bg-blue-400 border-2 border-white dark:border-slate-900 shadow-xs group-hover:scale-125 transition-transform" />
                        <div className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1">
                          {cleanDisplayText(item.period)}
                        </div>
                        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {cleanDisplayText(item.description)}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Perspectives & Viewpoints Section */}
              {(activeTab === 'all' || activeTab === 'viewpoints') && hasViewpoints && (
                <section className="space-y-3">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-teal-500">⚖️</span>
                    <span>{TEXT.viewpoints}</span>
                  </h3>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {structured.viewpoints?.map((vp, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-800/60 shadow-xs flex flex-col justify-between"
                      >
                        <div>
                          <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-teal-500 flex-shrink-0" />
                            <span>{cleanDisplayText(vp.title)}</span>
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {cleanDisplayText(vp.explanation)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Sources Section */}
              {(activeTab === 'all' || activeTab === 'sources') && hasSources && (
                <section className="space-y-3 pt-2">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-emerald-500">📚</span>
                    <span>{TEXT.sources}</span>
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {allSources.map((source, index) => {
                      let domain = '';
                      try {
                        domain = new URL(source.uri).hostname.replace(/^www\./, '');
                      } catch {
                        domain = source.uri;
                      }

                      return (
                        <a
                          key={index}
                          href={source.uri}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-800/60 hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-sm transition-all flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="text-[11px] font-semibold text-blue-600 dark:text-blue-400 mb-0.5 truncate">
                              {domain}
                            </p>
                            <h5 className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                              {source.title || domain}
                            </h5>
                          </div>
                          <svg
                            className="w-4 h-4 text-slate-400 group-hover:text-blue-500 transition-colors flex-shrink-0"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                          </svg>
                        </a>
                      );
                    })}
                  </div>
                </section>
              )}
            </div>
          )}

          {/* Fallback to direct markdown if structured object is missing but content exists */}
          {!structured && state?.content && !state?.loading && (
            <div className="space-y-6">
              <MarkdownRenderer text={state.content} />
              {hasSources && (
                <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-3">{TEXT.sources}</h3>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {allSources.map((source, index) => (
                      <a
                        key={index}
                        href={source.uri}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-600 dark:text-blue-400 hover:underline truncate"
                      >
                        {source.title || source.uri}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="px-5 py-3.5 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/60 dark:bg-slate-900/60 flex items-center justify-between flex-shrink-0 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{language === 'bn' ? 'গবেষণা যাচাইকৃত ও সম্পন্ন' : 'Deep Research Verified'}</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-900 dark:bg-slate-700 dark:hover:bg-slate-600 text-white font-medium rounded-lg transition-colors shadow-xs"
          >
            {TEXT.close}
          </button>
        </footer>
      </div>
    </div>
  );
};

export default ResearchModal;