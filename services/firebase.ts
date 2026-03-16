import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getStorage } from 'firebase/storage';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCzWh6dMar4-U35oZa0P-dS8XsCThxO1KA",
  authDomain: "gen-lang-client-0470311370.firebaseapp.com",
  projectId: "gen-lang-client-0470311370",
  storageBucket: "gen-lang-client-0470311370.firebasestorage.app",
  messagingSenderId: "927824504118",
  appId: "1:927824504118:web:93d1d974040000081e3f97",
  measurementId: "G-5998VTCSZP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export instances for use in other services
export const auth = getAuth(app);
export const storage = getStorage(app);
export const db = getFirestore(app);
