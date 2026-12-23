import React, { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { UI_TEXT } from './constants';
import { useModalBehavior } from '../hooks/useModalBehavior';

interface ConfirmationModalProps {
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ title, message, onConfirm, onCancel }) => {
  const { language } = useContext(AppContext);
  const TEXT = UI_TEXT[language];
  useModalBehavior(true, onCancel);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4" role="alertdialog" aria-modal="true" aria-labelledby="confirm-title" onClick={onCancel}>
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-sm p-6 text-center" onClick={e => e.stopPropagation()}>
            <h2 id="confirm-title" className="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">{title}</h2>
            <p className="text-slate-600 dark:text-slate-300 mb-6">{message}</p>
            <div className="flex justify-center gap-4">
                <button onClick={onCancel} className="px-6 py-2 bg-slate-200 dark:bg-slate-600 text-slate-800 dark:text-slate-200 font-semibold rounded-lg hover:bg-slate-300 dark:hover:bg-slate-500 transition-colors">{TEXT.cancel}</button>
                <button onClick={onConfirm} className="px-6 py-2 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors">{TEXT.confirm}</button>
            </div>
        </div>
    </div>
  );
};

export default ConfirmationModal;