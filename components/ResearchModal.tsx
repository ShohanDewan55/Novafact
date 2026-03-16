import React, { useEffect, useContext } from 'react';
import type { Fact } from '../types';
import { AppContext } from '../context/AppContext';
import { UI_TEXT } from './constants';
import LoadingSpinner from './LoadingSpinner';
import MarkdownRenderer from './MarkdownRenderer';

interface ResearchModalProps {
    fact: Fact | null;
    onClose: () => void;
}

const ResearchModal: React.FC<ResearchModalProps> = ({ fact, onClose }) => {
    const { researchData, language } = useContext(AppContext);
    const TEXT = UI_TEXT[language];

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
           if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!fact) return null;
    const state = researchData[fact.id];

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="research-title">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <header className="flex items-center justify-between p-4 border-b dark:border-slate-700">
                    <h2 id="research-title" className="text-xl font-bold text-slate-700 dark:text-slate-200">{TEXT.researchResultTitle}</h2>
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-600" aria-label={TEXT.close}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </header>
                <div className="p-6 overflow-y-auto">
                    {state?.loading && <LoadingSpinner text={TEXT.conductingResearch} />}
                    {state?.error && <div className="text-center p-4 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg">{state.error}</div>}
                    {state?.content && (
                        <div>
                            <MarkdownRenderer text={state.content} />
                            {state.sources && state.sources.length > 0 && (
                                <div className="mt-6 pt-4 border-t dark:border-slate-700">
                                    <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200 mb-3">{TEXT.sources}</h3>
                                    <ul className="space-y-2 list-disc list-inside">
                                        {state.sources.map((source, index) => (
                                            <li key={index} className="text-slate-600 dark:text-slate-400">
                                                <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">{source.title || source.uri}</a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ResearchModal;