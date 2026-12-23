import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { UI_TEXT } from './constants';
import { authService } from '../services/authService';
import { useModalBehavior } from '../hooks/useModalBehavior';

interface AuthModalProps {
    onClose: () => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ onClose }) => {
    const { language } = useContext(AppContext);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const TEXT = UI_TEXT[language];

    useModalBehavior(true, onClose);

    const handleGoogleSignIn = async () => {
        setIsLoading(true);
        setError(null);
        try {
            await authService.signInWithGoogle();
            onClose();
        } catch (err) {
            setError(TEXT.googleSignInError);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 animate-fade-in-scale"
            style={{animationDuration: '200ms'}}
            onClick={onClose}
            role="dialog"
            aria-modal="true"
        >
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
                <header className="flex items-center justify-end">
                    <button onClick={onClose} disabled={isLoading} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors" aria-label={TEXT.close}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </header>

                <div className="px-4 pb-4">
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 text-center mb-2">{TEXT.signIn}</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-center mb-8">{TEXT.signInToSync}</p>
                    
                    <button onClick={handleGoogleSignIn} disabled={isLoading} className="w-full flex items-center justify-center gap-3 py-3.5 px-4 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-xl shadow-sm hover:bg-slate-50 dark:hover:bg-slate-600 transition-all disabled:opacity-50">
                        {isLoading ? (
                             <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-slate-500 me-2"></div>
                        ) : (
                            <svg className="w-5 h-5" viewBox="0 0 48 48">
                                <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
                                <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
                                <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
                                <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.022,35.37,44,30.038,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
                            </svg>
                        )}
                        <span className="text-base font-semibold text-slate-700 dark:text-slate-200">{TEXT.signInWithGoogle}</span>
                    </button>
                    
                    {error && <p className="text-sm text-red-500 mt-4 text-center">{error}</p>}
                </div>
            </div>
        </div>
    );
};

export default AuthModal;