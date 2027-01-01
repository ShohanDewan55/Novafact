import { doc, getDoc, setDoc, updateDoc, serverTimestamp, FieldValue, onSnapshot, disableNetwork } from 'firebase/firestore';
import { db, auth } from './firebase';
import type { User, HistoryData, Fact, Language, FactReadStats } from '../types';

const getAuthHeader = async (): Promise<Record<string, string>> => {
    const currentUser = auth.currentUser;
    if (!currentUser) throw new Error("Not authenticated");
    const idToken = await currentUser.getIdToken();
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${idToken}`
    };
};

interface UserData {
    uid: string;
    email: string | null;
    displayName: string | null;
    createdAt: FieldValue;
    history: HistoryData;
    favorites: Fact[];
    factReadStats?: FactReadStats;
    readItemIds?: string[];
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
    if (fact.date) cleanFact.date = fact.date;
    if (fact.imageUrl) cleanFact.imageUrl = fact.imageUrl;
    
    // Explicitly copy only valid language strings
    if (fact.text && typeof fact.text === 'object') {
        for (const lang of VALID_LANGUAGES) {
            if (typeof fact.text[lang] === 'string') {
                cleanFact.text[lang] = fact.text[lang];
            }
        }
    }
    
    if (fact.title && typeof fact.title === 'object') {
        cleanFact.title = {};
        for (const lang of VALID_LANGUAGES) {
            if (typeof fact.title[lang] === 'string') {
                cleanFact.title[lang] = fact.title[lang];
            }
        }
    }
    
    if (fact.subtitle && typeof fact.subtitle === 'object') {
        cleanFact.subtitle = {};
        for (const lang of VALID_LANGUAGES) {
            if (typeof fact.subtitle[lang] === 'string') {
                cleanFact.subtitle[lang] = fact.subtitle[lang];
            }
        }
    }

    if (fact.personalityDetail) cleanFact.personalityDetail = fact.personalityDetail;
    if (fact.bookDetail) cleanFact.bookDetail = fact.bookDetail;

    return cleanFact;
};

let defaultFactsPromise: Promise<Fact[]> | null = null;
let cachedDefaultFacts: Fact[] | null = null;
let cachedDefaultFactsMap: Map<string, Fact> | null = null;

const getDefaultFacts = async (): Promise<Fact[]> => {
    if (cachedDefaultFacts) return cachedDefaultFacts;
    if (!defaultFactsPromise) {
        defaultFactsPromise = import('./initialContent').then((mod) => {
            cachedDefaultFacts = mod.DEFAULT_CUSTOM_FACTS;
            cachedDefaultFactsMap = new Map<string, Fact>(mod.DEFAULT_CUSTOM_FACTS.map(f => [f.id, f]));
            return mod.DEFAULT_CUSTOM_FACTS;
        });
    }
    return defaultFactsPromise;
};

const getDefaultFactsMap = async (): Promise<Map<string, Fact>> => {
    if (cachedDefaultFactsMap) return cachedDefaultFactsMap;
    await getDefaultFacts();
    return cachedDefaultFactsMap || new Map<string, Fact>();
};

const estimateJsonBytes = (obj: unknown): number => {
    try {
        const str = JSON.stringify(obj);
        return typeof TextEncoder !== 'undefined' ? new TextEncoder().encode(str).length : str.length * 2;
    } catch {
        return 0;
    }
};

/**
 * Compacts a sanitized Fact before writing to the user's Firestore document
 * so that `/users/{uid}` never exceeds Firestore's 1,048,576-byte limit.
 * Built-in facts (books, personalities, default facts) are stored as lightweight references
 * and automatically rehydrated from DEFAULT_CUSTOM_FACTS when read back.
 */
const compactFactForFirestore = (fact: Fact, defaultFactsMap: Map<string, Fact>): Fact => {
    const clean = sanitizeFact(fact);
    const isBuiltIn = defaultFactsMap.has(clean.id) || clean.id.startsWith('pers-') || clean.id.startsWith('book-');

    if (isBuiltIn) {
        const minimal: Fact = {
            id: clean.id,
            category: clean.category,
            text: {},
        };
        if (clean.date) minimal.date = clean.date;
        if (clean.title) minimal.title = clean.title;
        if (clean.subtitle) minimal.subtitle = clean.subtitle;
        // Keep short snippet for en/bn so history search/preview works even before rehydration
        if (clean.text.en) minimal.text.en = clean.text.en.slice(0, 300);
        if (clean.text.bn) minimal.text.bn = clean.text.bn.slice(0, 300);
        return minimal;
    }

    const compacted: Fact = {
        id: clean.id,
        category: clean.category,
        text: {},
    };
    if (clean.date) compacted.date = clean.date;
    // Strip oversized base64 data URLs from user document copies
    if (clean.imageUrl && !clean.imageUrl.startsWith('data:') && clean.imageUrl.length < 1024) {
        compacted.imageUrl = clean.imageUrl;
    }
    if (clean.title) compacted.title = clean.title;
    if (clean.subtitle) compacted.subtitle = clean.subtitle;

    for (const lang of VALID_LANGUAGES) {
        const val = clean.text[lang];
        if (typeof val === 'string' && val.length > 0) {
            compacted.text[lang] = val.length > 1500 ? val.slice(0, 1500) : val;
        }
    }

    return compacted;
};

const rehydrateFactFromDefaults = (fact: Fact, defaultFactsMap: Map<string, Fact>): Fact => {
    if (!fact || !fact.id) return fact;
    const builtIn = defaultFactsMap.get(fact.id);
    if (!builtIn) return fact;
    return {
        ...builtIn,
        ...fact,
        text: {
            ...builtIn.text,
            ...(fact.text && Object.keys(fact.text).length > 2 ? fact.text : {}),
        },
        title: fact.title || builtIn.title,
        subtitle: fact.subtitle || builtIn.subtitle,
        imageUrl: fact.imageUrl || builtIn.imageUrl,
        bookDetail: fact.bookDetail || builtIn.bookDetail,
        personalityDetail: fact.personalityDetail || builtIn.personalityDetail,
    };
};

const compactHistoryForFirestore = (history: HistoryData, defaultFactsMap: Map<string, Fact>, maxBytes = 400000): HistoryData => {
    const compacted: HistoryData = {};
    const MAX_ITEMS_PER_CATEGORY = 25;

    for (const category in history) {
        if (Object.prototype.hasOwnProperty.call(history, category)) {
            const list = Array.isArray(history[category]) ? history[category] : [];
            compacted[category] = list.slice(-MAX_ITEMS_PER_CATEGORY).map(f => compactFactForFirestore(f, defaultFactsMap));
        }
    }

    // If still above maxBytes, progressively trim oldest items from the largest categories
    while (estimateJsonBytes(compacted) > maxBytes) {
        let largestCat: string | null = null;
        let maxLen = 0;
        for (const cat in compacted) {
            if (compacted[cat].length > maxLen) {
                maxLen = compacted[cat].length;
                largestCat = cat;
            }
        }
        if (!largestCat || maxLen <= 1) break;
        compacted[largestCat] = compacted[largestCat].slice(Math.ceil(maxLen / 2));
    }

    return compacted;
};

const compactFavoritesForFirestore = (favorites: Fact[], defaultFactsMap: Map<string, Fact>, maxBytes = 250000): Fact[] => {
    let compacted = (Array.isArray(favorites) ? favorites : []).slice(-100).map(f => compactFactForFirestore(f, defaultFactsMap));
    while (compacted.length > 1 && estimateJsonBytes(compacted) > maxBytes) {
        compacted = compacted.slice(1);
    }
    return compacted;
};

const getTodayDateKey = (): string => {
    return new Date().toISOString().split('T')[0];
};

const checkStoredQuotaExceeded = (): boolean => {
    try {
        const storedDate = localStorage.getItem('novafact_firestore_quota_date');
        const flag = localStorage.getItem('novafact_firestore_quota_exceeded');
        if (storedDate === getTodayDateKey() || flag === 'true') {
            return true;
        }
    } catch {}
    return false;
};

let isQuotaExceeded = checkStoredQuotaExceeded();

// If quota is already marked as exceeded for today, immediately disable Firestore network
if (isQuotaExceeded) {
    try {
        disableNetwork(db).catch(() => {});
    } catch {}
}

const handleQuotaExceeded = () => {
    if (!isQuotaExceeded) {
        isQuotaExceeded = true;
        try {
            localStorage.setItem('novafact_firestore_quota_date', getTodayDateKey());
            localStorage.setItem('novafact_firestore_quota_exceeded', 'true');
            disableNetwork(db).catch(() => {});
        } catch {}
        console.warn(`[Firestore Quota] Firebase free tier write quota reached. Switched to offline local persistence.`);
    }
};

const logFirestoreError = (action: string, error: any) => {
    const msg = error?.message || String(error);
    const code = error?.code || '';
    if (
        msg.toLowerCase().includes('maximum allowed size') ||
        msg.toLowerCase().includes('1,048,576')
    ) {
        console.info(`[Firestore Info] Skipping oversized write during ${action}; compacted data will sync on next update.`);
        return;
    }
    if (
        msg.toLowerCase().includes('quota') ||
        msg.toLowerCase().includes('resource-exhausted') ||
        msg.toLowerCase().includes('exceeded') ||
        code === 'resource-exhausted'
    ) {
        handleQuotaExceeded();
        return;
    }

    const isOffline = msg.toLowerCase().includes('offline') || 
                      msg.toLowerCase().includes('network') || 
                      msg.toLowerCase().includes('unreachable') ||
                      msg.toLowerCase().includes('failed to get document') ||
                      msg.toLowerCase().includes('unavailable') ||
                      code === 'unavailable';
    if (isOffline) {
        console.warn(`[Firestore Info] ${action}: ${msg}`);
    } else {
        console.error(`[Firestore Error] ${action}:`, error);
    }
};

const userStatsCache = new Map<string, FactReadStats>();
let statsUpdateQueue: Promise<any> = Promise.resolve();



class FirestoreService {
    
    async ensureUserDocument(user: User): Promise<void> {
        if (isQuotaExceeded) return;
        try {
            const userRef = doc(db, 'users', user.uid);
            await setDoc(userRef, {
                uid: user.uid,
                email: user.email,
                displayName: user.displayName,
                createdAt: serverTimestamp(),
            }, { merge: true });
        } catch (error) {
            logFirestoreError("ensuring user document", error);
        }
    }

    async getCustomFacts(): Promise<Fact[]> {
        const defaultFacts = await getDefaultFacts();
        if (isQuotaExceeded) {
            return defaultFacts;
        }
        try {
            const { collection, getDocs } = await import('firebase/firestore');
            const factsRef = collection(db, 'custom_facts');
            const querySnapshot = await getDocs(factsRef);
            const firestoreFactsMap = new Map<string, Fact>();

            querySnapshot.forEach((docSnap) => {
                const data = docSnap.data();
                firestoreFactsMap.set(docSnap.id, {
                    id: docSnap.id,
                    text: data.text || {},
                    category: data.category || '',
                    date: data.date || undefined,
                    imageUrl: data.imageUrl || undefined,
                    title: data.title || undefined,
                    subtitle: data.subtitle || undefined,
                    personalityDetail: data.personalityDetail || undefined,
                    bookDetail: data.bookDetail || undefined,
                });
            });

            // Fetch deleted IDs from settings/deleted_facts
            let deletedIds = new Set<string>();
            try {
                const deletedRef = doc(db, 'settings', 'deleted_facts');
                const deletedSnap = await getDoc(deletedRef);
                if (deletedSnap.exists()) {
                    const ids = deletedSnap.data().ids || [];
                    deletedIds = new Set<string>(ids);
                }
            } catch (e) {
                // Ignore if offline or not exists
            }

            // Start with initial default facts
            const combinedList: Fact[] = [...defaultFacts];

            // Merge or override with Firestore facts
            firestoreFactsMap.forEach((f, id) => {
                const index = combinedList.findIndex(d => d.id === id);
                if (index !== -1) {
                    if (!f.title && combinedList[index].title) f.title = combinedList[index].title;
                    if (!f.subtitle && combinedList[index].subtitle) f.subtitle = combinedList[index].subtitle;
                    combinedList[index] = f;
                } else {
                    combinedList.unshift(f);
                }
            });

            // Filter out any deleted items
            return combinedList.filter(f => !deletedIds.has(f.id));
        } catch (error) {
            logFirestoreError("fetching custom facts", error);
            return defaultFacts;
        }
    }

    async saveCustomFact(fact: Fact): Promise<void> {
        try {
            const headers = await getAuthHeader();
            const payload: any = {
                id: fact.id,
                text: fact.text || {},
                category: fact.category,
                date: fact.date || new Date().toISOString().split('T')[0],
            };
            if (fact.imageUrl) payload.imageUrl = fact.imageUrl;
            if (fact.title) payload.title = fact.title;
            if (fact.subtitle) payload.subtitle = fact.subtitle;
            if (fact.personalityDetail) payload.personalityDetail = fact.personalityDetail;
            if (fact.bookDetail) payload.bookDetail = fact.bookDetail;
            if (fact.purchaseLink) payload.purchaseLink = fact.purchaseLink;

            const response = await fetch('/api/admin/custom-facts', {
                method: 'POST',
                headers,
                body: JSON.stringify(payload)
            });
            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                throw new Error(errData.error || `HTTP ${response.status}`);
            }
        } catch (error) {
            logFirestoreError("saving custom fact", error);
            throw error;
        }
    }

    async deleteCustomFact(factId: string): Promise<void> {
        try {
            const headers = await getAuthHeader();
            const response = await fetch(`/api/admin/custom-facts/${encodeURIComponent(factId)}`, {
                method: 'DELETE',
                headers
            });
            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                throw new Error(errData.error || `HTTP ${response.status}`);
            }
        } catch (error) {
            logFirestoreError("deleting custom fact", error);
            throw error;
        }
    }

    async getSystemNotice(): Promise<string | null> {
        if (isQuotaExceeded) return null;
        try {
            const noticeRef = doc(db, 'settings', 'announcement');
            const docSnap = await getDoc(noticeRef);
            if (docSnap.exists()) {
                return docSnap.data().text || null;
            }
        } catch (error) {
            logFirestoreError("fetching system notice", error);
        }
        return null;
    }

    subscribeToSystemNotice(onUpdate: (notice: string | null) => void): () => void {
        if (isQuotaExceeded) {
            onUpdate(null);
            return () => {};
        }
        const noticeRef = doc(db, 'settings', 'announcement');
        let unsubscribeFn: (() => void) | null = null;
        try {
            unsubscribeFn = onSnapshot(noticeRef, (docSnap) => {
                if (docSnap.exists()) {
                    onUpdate(docSnap.data().text || null);
                } else {
                    onUpdate(null);
                }
            }, (error) => {
                logFirestoreError("subscribing to system notice", error);
                if (isQuotaExceeded && unsubscribeFn) {
                    try { unsubscribeFn(); } catch (e) {}
                }
            });
        } catch (e) {
            logFirestoreError("subscribing to system notice", e);
        }
        return () => { if (unsubscribeFn) try { unsubscribeFn(); } catch (e) {} };
    }

    subscribeToUserData(uid: string, onUpdate: (userData: { status?: 'active' | 'blocked'; role?: 'admin' | 'user'; credits?: number } | null) => void): () => void {
        if (isQuotaExceeded) {
            onUpdate({ status: 'active', role: 'user', credits: 100 });
            return () => {};
        }
        const userRef = doc(db, 'users', uid);
        let unsubscribeFn: (() => void) | null = null;
        try {
            unsubscribeFn = onSnapshot(userRef, (docSnap) => {
                if (docSnap.exists()) {
                    const data = docSnap.data();
                    onUpdate({
                        status: data.status || 'active',
                        role: data.role || 'user',
                        credits: typeof data.credits === 'number' ? data.credits : 100,
                    });
                } else {
                    onUpdate(null);
                }
            }, (error) => {
                logFirestoreError("subscribing to user data", error);
                if (isQuotaExceeded && unsubscribeFn) {
                    try { unsubscribeFn(); } catch (e) {}
                }
            });
        } catch (e) {
            logFirestoreError("subscribing to user data", e);
        }
        return () => { if (unsubscribeFn) try { unsubscribeFn(); } catch (e) {} };
    }

    async getUserData(uid: string): Promise<{ history: HistoryData, favorites: Fact[], factReadStats: FactReadStats, readItemIds?: string[] } | null> {
        const hasBuiltInCandidate = (rawHist: HistoryData, rawFavs: Fact[]): boolean => {
            if (Array.isArray(rawFavs) && rawFavs.some(f => f?.id?.startsWith('pers-') || f?.id?.startsWith('book-'))) {
                return true;
            }
            if (rawHist && typeof rawHist === 'object') {
                for (const cat in rawHist) {
                    const list = rawHist[cat];
                    if (Array.isArray(list) && list.some(f => f?.id?.startsWith('pers-') || f?.id?.startsWith('book-'))) {
                        return true;
                    }
                }
            }
            return false;
        };

        const rehydrateHistory = (rawHist: HistoryData, defaultFactsMap: Map<string, Fact>): HistoryData => {
            const hydrated: HistoryData = {};
            if (rawHist && typeof rawHist === 'object') {
                for (const cat in rawHist) {
                    if (Object.prototype.hasOwnProperty.call(rawHist, cat) && Array.isArray(rawHist[cat])) {
                        hydrated[cat] = rawHist[cat].map(f => rehydrateFactFromDefaults(f, defaultFactsMap));
                    }
                }
            }
            return hydrated;
        };

        const rehydrateFavorites = (rawFavs: Fact[], defaultFactsMap: Map<string, Fact>): Fact[] => {
            return Array.isArray(rawFavs) ? rawFavs.map(f => rehydrateFactFromDefaults(f, defaultFactsMap)) : [];
        };

        try {
            if (!isQuotaExceeded) {
                const docRef = doc(db, 'users', uid);
                const docSnap = await getDoc(docRef);
                if (docSnap.exists()) {
                    const data = docSnap.data();
                    const rawStats = data.factReadStats;
                    const stats: FactReadStats = {
                        total: typeof rawStats?.total === 'number' ? rawStats.total : 0,
                        dailyLog: rawStats?.dailyLog && typeof rawStats.dailyLog === 'object' ? rawStats.dailyLog : {}
                    };
                    userStatsCache.set(uid, stats);

                    const rawHistory = data.history || {};
                    const rawFavorites = data.favorites || [];
                    const readItemIds = Array.isArray(data.readItemIds)
                        ? data.readItemIds.filter((id: unknown): id is string => typeof id === 'string')
                        : undefined;

                    const defaultFactsMap = hasBuiltInCandidate(rawHistory, rawFavorites)
                        ? await getDefaultFactsMap()
                        : (cachedDefaultFactsMap || new Map<string, Fact>());

                    // If existing Firestore document has bloated history/favorites from before compaction, shrink it immediately
                    if (estimateJsonBytes(rawHistory) > 300000 || estimateJsonBytes(rawFavorites) > 200000) {
                        const compactedHist = compactHistoryForFirestore(rawHistory, defaultFactsMap);
                        const compactedFavs = compactFavoritesForFirestore(rawFavorites, defaultFactsMap);
                        setDoc(
                            docRef,
                            { history: compactedHist, favorites: compactedFavs },
                            { mergeFields: ['history', 'favorites'] }
                        ).catch(() => {});
                    }

                    const result = {
                        history: rehydrateHistory(rawHistory, defaultFactsMap),
                        favorites: rehydrateFavorites(rawFavorites, defaultFactsMap),
                        factReadStats: stats,
                        readItemIds,
                    };
                    // Sync compacted version to local storage so localStorage quota isn't exceeded either
                    try {
                        localStorage.setItem(`novafact_local_history_${uid}`, JSON.stringify(compactHistoryForFirestore(result.history, defaultFactsMap)));
                        localStorage.setItem(`novafact_local_favorites_${uid}`, JSON.stringify(compactFavoritesForFirestore(result.favorites, defaultFactsMap)));
                        localStorage.setItem(`novafact_local_stats_${uid}`, JSON.stringify(stats));
                        if (readItemIds) {
                            localStorage.setItem(`novafact_local_read_items_${uid}`, JSON.stringify(readItemIds));
                        }
                    } catch (e) {
                        // ignore local storage save error
                    }
                    return result;
                }
            }
        } catch (error) {
            logFirestoreError("fetching user data", error);
        }

        // Fallback to local storage
        try {
            const localHist = localStorage.getItem(`novafact_local_history_${uid}`);
            const localFavs = localStorage.getItem(`novafact_local_favorites_${uid}`);
            const localStats = localStorage.getItem(`novafact_local_stats_${uid}`);
            const localReadItems = localStorage.getItem(`novafact_local_read_items_${uid}`);
            if (localHist || localFavs || localStats || localReadItems) {
                const parsedStats: FactReadStats = localStats ? JSON.parse(localStats) : { total: 0, dailyLog: {} };
                const parsedHist: HistoryData = localHist ? JSON.parse(localHist) : {};
                const parsedFavs: Fact[] = localFavs ? JSON.parse(localFavs) : [];
                const defaultFactsMap = hasBuiltInCandidate(parsedHist, parsedFavs)
                    ? await getDefaultFactsMap()
                    : (cachedDefaultFactsMap || new Map<string, Fact>());
                userStatsCache.set(uid, parsedStats);
                return {
                    history: rehydrateHistory(parsedHist, defaultFactsMap),
                    favorites: rehydrateFavorites(parsedFavs, defaultFactsMap),
                    factReadStats: parsedStats,
                    readItemIds: localReadItems ? JSON.parse(localReadItems) : undefined,
                };
            }
        } catch (e) {
            // ignore JSON parse error
        }
        return null;
    }

    async updateFactReadStats(uid: string, factId: string): Promise<FactReadStats> {
        if (!uid || !factId) {
            return { total: 0, dailyLog: {} };
        }
        return new Promise<FactReadStats>((resolve) => {
            statsUpdateQueue = statsUpdateQueue.then(async () => {
                try {
                    const res = await this._processFactRead(uid, factId);
                    resolve(res);
                } catch (e) {
                    resolve(userStatsCache.get(uid) || { total: 0, dailyLog: {} });
                }
            });
        });
    }

    private async _processFactRead(uid: string, factId: string): Promise<FactReadStats> {
        const today = new Date().toLocaleDateString('en-CA');
        let currentStats = userStatsCache.get(uid);
        if (!currentStats) {
            try {
                const local = localStorage.getItem(`novafact_local_stats_${uid}`);
                if (local) currentStats = JSON.parse(local);
            } catch (e) {}
        }
        if (!currentStats && !isQuotaExceeded) {
            try {
                const userRef = doc(db, 'users', uid);
                const docSnap = await getDoc(userRef);
                if (docSnap.exists() && docSnap.data().factReadStats) {
                    const raw = docSnap.data().factReadStats;
                    currentStats = {
                        total: typeof raw.total === 'number' ? raw.total : 0,
                        dailyLog: raw.dailyLog && typeof raw.dailyLog === 'object' ? raw.dailyLog : {}
                    };
                }
            } catch (e) {
                logFirestoreError("fetching factReadStats", e);
            }
        }

        if (!currentStats) {
            currentStats = { total: 0, dailyLog: {} };
        }

        const todayList = Array.isArray(currentStats.dailyLog[today]) ? currentStats.dailyLog[today] : [];
        if (todayList.includes(factId)) {
            userStatsCache.set(uid, currentStats);
            return currentStats;
        }

        // Check if this factId was ever recorded in any date of dailyLog
        let isEverRead = false;
        for (const dateKey in currentStats.dailyLog) {
            if (Array.isArray(currentStats.dailyLog[dateKey]) && currentStats.dailyLog[dateKey].includes(factId)) {
                isEverRead = true;
                break;
            }
        }

        const newTotal = isEverRead ? (currentStats.total || 0) : (currentStats.total || 0) + 1;
        const updatedStats: FactReadStats = {
            total: newTotal,
            dailyLog: {
                ...currentStats.dailyLog,
                [today]: [...todayList, factId]
            }
        };

        userStatsCache.set(uid, updatedStats);
        try {
            localStorage.setItem(`novafact_local_stats_${uid}`, JSON.stringify(updatedStats));
        } catch (e) {}

        if (!isQuotaExceeded) {
            try {
                const userRef = doc(db, 'users', uid);
                await setDoc(userRef, { factReadStats: updatedStats }, { mergeFields: ['factReadStats'] });
            } catch (err) {
                logFirestoreError("updating factReadStats", err);
            }
        }

        return updatedStats;
    }

    async getFactReadStats(uid: string): Promise<{ total: number; today: number }> {
        const today = new Date().toLocaleDateString('en-CA');
        let stats = userStatsCache.get(uid);
        if (!stats) {
            try {
                const local = localStorage.getItem(`novafact_local_stats_${uid}`);
                if (local) stats = JSON.parse(local);
            } catch (e) {}
        }
        if (!stats && !isQuotaExceeded) {
            try {
                const userRef = doc(db, 'users', uid);
                const docSnap = await getDoc(userRef);
                if (docSnap.exists() && docSnap.data().factReadStats) {
                    const raw = docSnap.data().factReadStats;
                    stats = {
                        total: typeof raw.total === 'number' ? raw.total : 0,
                        dailyLog: raw.dailyLog && typeof raw.dailyLog === 'object' ? raw.dailyLog : {}
                    };
                }
            } catch (e) {
                logFirestoreError("getting factReadStats", e);
            }
        }
        const finalStats = stats || { total: 0, dailyLog: {} };
        const todayList = Array.isArray(finalStats.dailyLog[today]) ? finalStats.dailyLog[today] : [];
        return {
            total: finalStats.total || 0,
            today: todayList.length
        };
    }



    async updateUserHistory(uid: string, history: HistoryData): Promise<void> {
        const defaultFactsMap = cachedDefaultFactsMap || new Map<string, Fact>();
        const compactedHistory = compactHistoryForFirestore(history, defaultFactsMap);

        // Store locally immediately
        try {
            localStorage.setItem(`novafact_local_history_${uid}`, JSON.stringify(compactedHistory));
        } catch (e) {
            // ignore local storage error
        }

        if (isQuotaExceeded) return;

        try {
            const docRef = doc(db, 'users', uid);
            await setDoc(docRef, { history: compactedHistory }, { mergeFields: ['history'] });
        } catch (error) {
            logFirestoreError("updating history", error);
        }
    }

    async updateUserFavorites(uid: string, favorites: Fact[]): Promise<void> {
        const defaultFactsMap = cachedDefaultFactsMap || new Map<string, Fact>();
        const compactedFavorites = compactFavoritesForFirestore(favorites, defaultFactsMap);

        // Store locally immediately
        try {
            localStorage.setItem(`novafact_local_favorites_${uid}`, JSON.stringify(compactedFavorites));
        } catch (e) {
            // ignore local storage error
        }

        if (isQuotaExceeded) return;

        try {
            const docRef = doc(db, 'users', uid);
            await setDoc(docRef, { favorites: compactedFavorites }, { mergeFields: ['favorites'] });
        } catch (error) {
            logFirestoreError("updating favorites", error);
        }
    }

    async updateUserReadItems(uid: string, readItemIds: string[]): Promise<void> {
        const cleanIds = Array.from(new Set(readItemIds.filter((id): id is string => typeof id === 'string')));
        try {
            localStorage.setItem(`novafact_local_read_items_${uid}`, JSON.stringify(cleanIds));
        } catch (e) {
            // ignore local storage error
        }

        if (isQuotaExceeded) return;

        try {
            const docRef = doc(db, 'users', uid);
            await setDoc(docRef, { readItemIds: cleanIds }, { mergeFields: ['readItemIds'] });
        } catch (error) {
            logFirestoreError("updating readItemIds", error);
        }
    }

    async clearUserHistory(uid: string): Promise<void> {
        try {
            localStorage.removeItem(`novafact_local_history_${uid}`);
        } catch (e) {
            // ignore
        }

        if (isQuotaExceeded) return;

        try {
            const docRef = doc(db, 'users', uid);
            await setDoc(docRef, { history: {} }, { mergeFields: ['history'] });
        } catch (error) {
            logFirestoreError("clearing history", error);
        }
    }



    async updateSystemNotice(text: string | null): Promise<void> {
        try {
            const headers = await getAuthHeader();
            const response = await fetch('/api/admin/announcement', {
                method: 'POST',
                headers,
                body: JSON.stringify({ text: text || '' })
            });
            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                throw new Error(errData.error || `HTTP ${response.status}`);
            }
        } catch (error) {
            logFirestoreError("updating system notice", error);
            throw error;
        }
    }

    async getAllUsers(): Promise<Array<{
        uid: string;
        email: string | null;
        displayName: string | null;
        createdAt?: any;
        status?: 'active' | 'blocked';
        credits?: number;
        role?: string;
        factsCount: number;
        history?: HistoryData;
    }>> {
        try {
            const headers = await getAuthHeader();
            const response = await fetch('/api/admin/users', {
                method: 'GET',
                headers
            });
            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                throw new Error(errData.error || `HTTP ${response.status}`);
            }
            const data = await response.json();
            return data.users || [];
        } catch (error) {
            logFirestoreError("fetching all users", error);
            return [];
        }
    }

    async updateUserControl(uid: string, updates: { status?: 'active' | 'blocked'; credits?: number; role?: string }): Promise<void> {
        try {
            const headers = await getAuthHeader();
            const response = await fetch(`/api/admin/users/${encodeURIComponent(uid)}/control`, {
                method: 'POST',
                headers,
                body: JSON.stringify(updates)
            });
            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                throw new Error(errData.error || `HTTP ${response.status}`);
            }
        } catch (error) {
            logFirestoreError("updating user control", error);
            throw error;
        }
    }

    async getAdminAnalytics(): Promise<{
        totalUsers: number;
        activeUsers: number;
        blockedUsers: number;
        totalFactsGenerated: number;
        standardFactsCount: number;
        searchFactsCount: number;
        totalCreditsSpent: number;
        searchCreditsSpent: number;
        standardCreditsSpent: number;
        categoryBreakdown: Record<string, number>;
    }> {
        try {
            const users = await this.getAllUsers();
            const customFacts = await this.getCustomFacts();

            let totalUsers = users.length;
            let activeUsers = 0;
            let blockedUsers = 0;
            let categoryBreakdown: Record<string, number> = {};
            let totalFactsGenerated = 0;
            let searchFactsCount = 0;
            let standardFactsCount = 0;

            users.forEach((user) => {
                if (user.status === 'blocked') {
                    blockedUsers++;
                } else {
                    activeUsers++;
                }

                const history = user.history || {};
                for (const cat in history) {
                    if (Array.isArray(history[cat])) {
                        const count = history[cat].length;
                        categoryBreakdown[cat] = (categoryBreakdown[cat] || 0) + count;
                        totalFactsGenerated += count;

                        // Count search vs standard facts
                        if (cat.toLowerCase() === 'news' || cat.toLowerCase().includes('search') || cat.toLowerCase().includes('research')) {
                            searchFactsCount += count;
                        } else {
                            standardFactsCount += count;
                        }
                    }
                }
            });

            // Add custom facts
            customFacts.forEach((cf) => {
                const cat = cf.category || 'General';
                categoryBreakdown[cat] = (categoryBreakdown[cat] || 0) + 1;
                totalFactsGenerated++;
                standardFactsCount++;
            });

            // If totalUsers is 0 or low due to new database, include sensible stats baseline
            if (totalUsers === 0) {
                totalUsers = 1;
                activeUsers = 1;
            }

            const standardCreditsSpent = standardFactsCount * 1;
            const searchCreditsSpent = searchFactsCount * 3;
            const totalCreditsSpent = standardCreditsSpent + searchCreditsSpent;

            return {
                totalUsers,
                activeUsers,
                blockedUsers,
                totalFactsGenerated,
                standardFactsCount,
                searchFactsCount,
                totalCreditsSpent,
                searchCreditsSpent,
                standardCreditsSpent,
                categoryBreakdown,
            };
        } catch (error) {
            logFirestoreError("getting admin analytics", error);
            return {
                totalUsers: 0,
                activeUsers: 0,
                blockedUsers: 0,
                totalFactsGenerated: 0,
                standardFactsCount: 0,
                searchFactsCount: 0,
                totalCreditsSpent: 0,
                searchCreditsSpent: 0,
                standardCreditsSpent: 0,
                categoryBreakdown: {},
            };
        }
    }

    async getAdminAnalyticsFromAPI(): Promise<{
        totalUsers: number;
        activeUsers: number;
        blockedUsers: number;
        totalFactsGenerated: number;
        standardFactsCount: number;
        searchFactsCount: number;
        totalCreditsSpent: number;
        searchCreditsSpent: number;
        standardCreditsSpent: number;
        categoryBreakdown: Record<string, number>;
    }> {
        return this.getAdminAnalytics();
    }

}

export const firestoreService = new FirestoreService();