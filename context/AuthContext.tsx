import React, { createContext, useState, useEffect, useContext } from 'react';
import type { User } from '../types';
import { authService } from '../services/authService';
import { firestoreService } from '../services/firestoreService';

interface AuthContextType {
    user: User | null;
    loading: boolean;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
}

export const AuthContext = createContext<AuthContextType>({
    user: null,
    loading: true,
    setUser: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let userDocUnsubscribe: (() => void) | null = null;

        const unsubscribeAuth = authService.onAuthStateChanged(currentUser => {
            if (userDocUnsubscribe) {
                userDocUnsubscribe();
                userDocUnsubscribe = null;
            }

            if (currentUser) {
                setUser(currentUser);
                setLoading(false);

                // Listen to Firestore user document for real-time status/role updates
                userDocUnsubscribe = firestoreService.subscribeToUserData(currentUser.uid, (userData) => {
                    if (userData) {
                        setUser(prev => {
                            if (!prev) return prev;
                            if (
                                prev.status === userData.status &&
                                prev.role === userData.role &&
                                prev.credits === userData.credits
                            ) {
                                return prev;
                            }
                            return {
                                ...prev,
                                status: userData.status,
                                role: userData.role,
                                credits: userData.credits,
                            };
                        });
                    }
                });
            } else {
                setUser(null);
                setLoading(false);
            }
        });

        // Cleanup subscriptions on unmount
        return () => {
            unsubscribeAuth();
            if (userDocUnsubscribe) userDocUnsubscribe();
        };
    }, []);

    const value = { user, loading, setUser };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
