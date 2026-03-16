import { doc, getDoc, setDoc, updateDoc, serverTimestamp, FieldValue } from 'firebase/firestore';
import { db } from './firebase';
import type { User, HistoryData, Fact, Language } from '../types';

interface UserData {
    uid: string;
    email: string | null;
    displayName: string | null;
    createdAt: FieldValue;
    history: HistoryData;
    favorites: Fact[];
}

// A list of all valid language keys to ensure only expected data is processed.
const VALID_LANGUAGES: Language[] = ['en', 'bn', 'ru', 'es', 'zh', 'hi', 'ar', 'fr', 'pt', 'de', 'ja', 'ko'];


/**
 * Creates a clean, plain JavaScript object from a Fact object.
 * This function is critical for preventing "circular structure" errors by ensuring
 * that only serializable data defined in the Fact type is sent to Firestore.
 * It explicitly reconstructs the `text` object to strip any extraneous properties
 * that may have been attached to the state objects during React's lifecycle.
 * @param fact The potentially "dirty" fact object from the application state.
 * @returns A clean Fact object suitable for Firestore.
 */
const sanitizeFact = (fact: Fact): Fact => {
    const cleanFact: Fact = {
        id: fact.id,
        text: {}, // Initialize as an empty object
        category: fact.category,
    };
    if (fact.date) {
        cleanFact.date = fact.date;
    }

    // Explicitly copy only valid language strings to the text object.
    // This is a more robust sanitization that prevents non-serializable properties
    // attached to the state object from being sent to Firestore.
    if (fact.text && typeof fact.text === 'object') {
        for (const lang of VALID_LANGUAGES) {
            if (typeof fact.text[lang] === 'string') {
                cleanFact.text[lang] = fact.text[lang];
            }
        }
    }

    return cleanFact;
};


class FirestoreService {
    
    async ensureUserDocument(user: User): Promise<void> {
        const userRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(userRef);

        if (!docSnap.exists()) {
            try {
                await setDoc(userRef, {
                    uid: user.uid,
                    email: user.email,
                    displayName: user.displayName,
                    createdAt: serverTimestamp(),
                    history: {},
                    favorites: []
                });
            } catch (error) {
                console.error("Error creating user document:", error);
            }
        }
    }

    async getUserData(uid: string): Promise<{ history: HistoryData, favorites: Fact[] } | null> {
        try {
            const docRef = doc(db, 'users', uid);
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                const data = docSnap.data();
                return {
                    history: data.history || {},
                    favorites: data.favorites || []
                };
            }
            return null;
        } catch (error) {
            console.error("Error fetching user data:", error);
            return null;
        }
    }

    async updateUserHistory(uid: string, history: HistoryData): Promise<void> {
        try {
            const sanitizedHistory: HistoryData = {};
            for (const category in history) {
                // Ensure we only process own properties, not from prototype chain
                if (Object.prototype.hasOwnProperty.call(history, category)) {
                    // Sanitize each fact in the category array
                    sanitizedHistory[category] = history[category].map(sanitizeFact);
                }
            }
            const docRef = doc(db, 'users', uid);
            await updateDoc(docRef, { history: sanitizedHistory });
        } catch (error) {
            console.error("Error updating history:", error);
        }
    }

    async updateUserFavorites(uid: string, favorites: Fact[]): Promise<void> {
        try {
            const sanitizedFavorites = favorites.map(sanitizeFact);
            const docRef = doc(db, 'users', uid);
            await updateDoc(docRef, { favorites: sanitizedFavorites });
        } catch (error) {
            console.error("Error updating favorites:", error);
        }
    }

    async clearUserHistory(uid: string): Promise<void> {
        try {
            const docRef = doc(db, 'users', uid);
            await updateDoc(docRef, { history: {} });
        } catch (error) {
            console.error("Error clearing history:", error);
        }
    }
}

export const firestoreService = new FirestoreService();