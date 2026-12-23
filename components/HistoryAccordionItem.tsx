import React, { useState, memo, useContext } from 'react';
import FactCard from './FactCard';
import type { Fact } from '../types';
import { AppContext } from '../context/AppContext';
import { UI_TEXT } from './constants';

interface HistoryAccordionItemProps {
  title: string;
  facts: Fact[];
}

const HistoryAccordionItem: React.FC<HistoryAccordionItemProps> = ({ title, facts }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { language } = useContext(AppContext);
  const TEXT = UI_TEXT[language];
  
  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-5 flex justify-between items-center text-start hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
      >
        <h3 className="text-xl font-semibold text-slate-700 dark:text-slate-200">{title}</h3>
        <div className="flex items-center">
            <span className="text-sm font-medium text-slate-500 dark:text-slate-400 me-3">{facts.length} {TEXT.factsCount}</span>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-6 w-6 text-slate-500 dark:text-slate-400 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
            >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
        </div>
      </button>
      {isOpen && (
        <div className="p-5 border-t border-slate-200 dark:border-slate-700">
          <div className="space-y-4">
            {facts.map((fact, index) => (
              <FactCard 
                key={fact.id} 
                fact={fact} 
                index={index} 
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default memo(HistoryAccordionItem);