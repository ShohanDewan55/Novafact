import { initializeApp, setLogLevel as setAppLogLevel } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import { initializeFirestore, setLogLevel as setFirestoreLogLevel, disableNetwork } from 'firebase/firestore';

const firebaseConfig = {
  projectId: "orbital-grammar-140ks",
  appId: "1:57813778057:web:c29c2ae22146000f595058",
  apiKey: "AIzaSyDQv_MfwEDdCHoXdG4qZMOdF8WGBmacKGM",
  authDomain: "orbital-grammar-140ks.firebaseapp.com",
  storageBucket: "orbital-grammar-140ks.firebasestorage.app",
  messagingSenderId: "57813778057",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Silence internal Firebase & Firestore verbose backoff/retry logs
try {
  setAppLogLevel('silent');
} catch {}
try {
  setFirestoreLogLevel('silent');
} catch {}

// Export instances for use in other services
export const auth = getAuth(app);
export const storage = getStorage(app);
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
}, "ai-studio-novafact-3610ec68-4573-4a3f-8363-a33085026dbd");

// If quota was already exceeded today, immediately disable Firestore network
try {
  const today = new Date().toISOString().split('T')[0];
  const quotaDate = localStorage.getItem('novafact_firestore_quota_date');
  if (quotaDate === today || localStorage.getItem('novafact_firestore_quota_exceeded') === 'true') {
    disableNetwork(db).catch(() => {});
  }
} catch {}

// Global interceptor for unhandled Firestore quota warnings to keep UI clean and switch to offline
if (typeof window !== 'undefined') {
  const originalConsoleError = console.error;
  const safeArgToString = (a: any): string => {
    if (typeof a === 'object' && a !== null) {
      if (typeof a.message === 'string' && a.message) return a.message;
      if (typeof a.stack === 'string' && a.stack) return a.stack;
      try {
        return JSON.stringify(a);
      } catch {
        return Object.prototype.toString.call(a);
      }
    }
    return String(a);
  };

  console.error = (...args: any[]) => {
    let errorStr = '';
    try {
      errorStr = args.map(safeArgToString).join(' ');
    } catch {
      errorStr = '';
    }

    if (
      errorStr.includes('resource-exhausted') ||
      errorStr.includes('Quota limit exceeded') ||
      errorStr.includes('Free daily write units') ||
      errorStr.includes('maximum backoff delay')
    ) {
      try {
        const today = new Date().toISOString().split('T')[0];
        localStorage.setItem('novafact_firestore_quota_date', today);
        localStorage.setItem('novafact_firestore_quota_exceeded', 'true');
        disableNetwork(db).catch(() => {});
      } catch {}
      console.warn('[Firestore Offline Mode] App switched to resilient local offline mode due to daily write quota.');
      return;
    }
    originalConsoleError.apply(console, args);
  };
}

