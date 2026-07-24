import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import { initializeFirestore } from 'firebase/firestore';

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

// Export instances for use in other services
export const auth = getAuth(app);
export const storage = getStorage(app);
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
}, "ai-studio-novafact-3610ec68-4573-4a3f-8363-a33085026dbd");
