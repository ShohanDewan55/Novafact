import React, { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { UI_TEXT } from './constants';
import { authService } from '../services/authService';

interface AuthModalProps {
    onClose: () => void;
}

type AuthView = 'signIn' | 'signUp';

const AuthModal: React.FC<AuthModalProps> = ({ onClose }) => {
    const { language } = useContext(AppContext);
    const [view, setView] = useState<AuthView>('signIn');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [displayName, setDisplayName] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const TEXT = UI_TEXT[language];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (view === 'signUp' && password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        
        if (view === 'signUp' && !displayName.trim()) {
            setError("Username is required.");
            return;
        }

        setIsLoading(true);
        try {
            if (view === 'signIn') {
                await authService.signInWithEmail(email, password);
            } else {
                await authService.signUpWithEmail(email, password, displayName);
            }
            onClose();
        } catch (err) {
            if (err instanceof Error) {
                const errorCode = err.message;
                console.error("Auth Error:", errorCode); // Log for debugging
                if (errorCode.includes('auth/email-already-in-use')) {
                    setError('An account with this email already exists.');
                } else if (errorCode.includes('auth/invalid-credential')) {
                    setError('Invalid email or password.');
                } else if (errorCode.includes('auth/weak-password')) {
                    setError('Password must be at least 6 characters long.');
                } else if (errorCode.includes('auth/invalid-email')) {
                    setError('Please enter a valid email address.');
                } else if (errorCode.includes('auth/username-required')) {
                    setError('Username is required.');
                } else if (errorCode.includes('auth/operation-not-allowed')) {
                    // This error is for the developer, but we can show a user-friendly message.
                    setError('Sign-in service is not configured correctly. Please try again later.');
                } else {
                    setError('An unexpected error occurred. Please try again.');
                }
            } else {
                 setError('An unexpected error occurred. Please try again.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        setIsLoading(true);
        setError(null);
        try {
            await authService.signInWithGoogle();
            onClose();
        } catch (err) {
            setError('Failed to sign in with Google. Please try again.');
        } finally {
            setIsLoading(false);
        }
    }

    const switchView = (newView: AuthView) => {
        setView(newView);
        setError(null);
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        setDisplayName('');
    }

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 animate-fade-in-scale" style={{animationDuration: '200ms'}} onClick={onClose}>
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-md" onClick={e => e.stopPropagation()}>
                <header className="flex items-center justify-end p-2">
                    <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700" aria-label={TEXT.close}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-500 dark:text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </header>

                <div className="px-8 pb-8">
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 text-center mb-2">{view === 'signIn' ? TEXT.signIn : TEXT.signUp}</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-center mb-6">{TEXT.signInToSync}</p>
                    
                    <button onClick={handleGoogleSignIn} disabled={isLoading} className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50">
                        <svg className="w-5 h-5" viewBox="0 0 48 48">
                            <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
                            <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
                            <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
                            <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.022,35.37,44,30.038,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
                        </svg>
                        <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">{TEXT.signInWithGoogle}</span>
                    </button>
                    <div className="flex items-center my-6">
                        <div className="flex-grow border-t border-slate-200 dark:border-slate-600"></div>
                        <span className="flex-shrink mx-4 text-xs text-slate-400 font-semibold">OR</span>
                        <div className="flex-grow border-t border-slate-200 dark:border-slate-600"></div>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {view === 'signUp' && (
                            <div>
                                <label htmlFor="displayName" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{TEXT.username}</label>
                                <input id="displayName" type="text" value={displayName} onChange={e => setDisplayName(e.target.value)} required className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100" />
                            </div>
                        )}
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{TEXT.email}</label>
                            <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100" />
                        </div>
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{TEXT.password}</label>
                            <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required minLength={6} className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100" />
                        </div>
                        {view === 'signUp' && (
                            <div>
                                <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{TEXT.confirmPassword}</label>
                                <input id="confirmPassword" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required minLength={6} className="w-full px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100" />
                            </div>
                        )}
                        {error && <p className="text-sm text-red-600">{error}</p>}
                        <button type="submit" disabled={isLoading} className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 disabled:bg-blue-300 disabled:cursor-not-allowed flex justify-center items-center">
                            {isLoading && <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white mr-3"></div>}
                            {view === 'signIn' ? TEXT.signIn : TEXT.signUp}
                        </button>
                    </form>

                    <div className="text-center mt-6 text-sm">
                        {view === 'signIn' ? (
                            <p className="text-slate-600 dark:text-slate-400">
                                {TEXT.dontHaveAccount} <button onClick={() => switchView('signUp')} className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">{TEXT.signUp}</button>
                            </p>
                        ) : (
                            <p className="text-slate-600 dark:text-slate-400">
                                {TEXT.alreadyHaveAccount} <button onClick={() => switchView('signIn')} className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">{TEXT.signIn}</button>
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthModal;