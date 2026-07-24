import { 
    onAuthStateChanged, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signInWithPopup,
    GoogleAuthProvider,
    signOut as firebaseSignOut,
    updateProfile,
    type User as FirebaseUser 
} from 'firebase/auth';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import { auth, storage } from './firebase'; // Import centralized instances
import { firestoreService } from './firestoreService'; // Import firestore service
import type { User } from '../types';

const googleProvider = new GoogleAuthProvider();

const MAX_IMAGE_SIZE_MB = 5;
const MAX_IMAGE_SIZE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024;

class AuthService {

    private mapFirebaseUser(firebaseUser: FirebaseUser): User {
        return {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            photoURL: firebaseUser.photoURL,
        };
    }

    onAuthStateChanged(callback: (user: User | null) => void): () => void {
        return onAuthStateChanged(auth, (firebaseUser) => {
            if (firebaseUser) {
                callback(this.mapFirebaseUser(firebaseUser));
            } else {
                callback(null);
            }
        });
    }

    async signUpWithEmail(email: string, password: string, displayName: string): Promise<User> {
        try {
            if (!displayName.trim()) {
                throw new Error('auth/username-required');
            }
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(userCredential.user, { displayName });
            
            const newUser = {
                uid: userCredential.user.uid,
                email: userCredential.user.email,
                displayName: displayName,
                photoURL: null
            };

            await firestoreService.ensureUserDocument(newUser);
            return newUser;
        } catch (error: any) {
             if (error.message === 'auth/username-required') {
                throw error;
            }
            throw new Error(error.code || "auth/signup-failed");
        }
    }

    async signInWithEmail(email: string, password: string): Promise<User> {
        try {
            const userCredential = await signInWithEmailAndPassword(auth, email, password);
            return this.mapFirebaseUser(userCredential.user);
        } catch (error: any) {
            throw new Error(error.code || "auth/signin-failed");
        }
    }

    async signInWithGoogle(): Promise<User> {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;
            let finalDisplayName = user.displayName;

            if (user.displayName) {
                const originalName = user.displayName;
                const sanitizedName = originalName.replace(/^[0-9\s._-]+/, '').trim();
                if (sanitizedName === '') {
                    finalDisplayName = user.email?.split('@')[0] || `user_${user.uid.substring(0, 5)}`;
                } else if (originalName !== sanitizedName) {
                    finalDisplayName = sanitizedName;
                }
            } else {
                finalDisplayName = user.email?.split('@')[0] || `user_${user.uid.substring(0, 5)}`;
            }

            if (finalDisplayName !== user.displayName) {
                await updateProfile(user, { displayName: finalDisplayName });
            }
            
            const appUser = {
                uid: user.uid,
                email: user.email,
                displayName: finalDisplayName,
                photoURL: user.photoURL,
            };

            await firestoreService.ensureUserDocument(appUser);
            return appUser;
        } catch (error: any) {
             throw new Error(error.code || "auth/google-signin-failed");
        }
    }
    
    async updateUserProfilePicture(uid: string, file: File): Promise<User> {
        if (!file.type.startsWith('image/')) {
            throw new Error('storage/invalid-file-type');
        }

        try {
            const currentUser = auth.currentUser;
            if (!currentUser || currentUser.uid !== uid) {
                throw new Error("auth/user-not-found");
            }

            // Compress image to a base64 string
            const compressedBase64 = await new Promise<string>((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const img = new Image();
                    img.onload = () => {
                        const canvas = document.createElement('canvas');
                        const MAX_WIDTH = 128; // Small size to avoid photoURL length limits
                        const MAX_HEIGHT = 128;
                        let width = img.width;
                        let height = img.height;

                        if (width > height) {
                            if (width > MAX_WIDTH) {
                                height *= MAX_WIDTH / width;
                                width = MAX_WIDTH;
                            }
                        } else {
                            if (height > MAX_HEIGHT) {
                                width *= MAX_HEIGHT / height;
                                height = MAX_HEIGHT;
                            }
                        }
                        canvas.width = width;
                        canvas.height = height;
                        const ctx = canvas.getContext('2d');
                        if (ctx) {
                            ctx.drawImage(img, 0, 0, width, height);
                            resolve(canvas.toDataURL('image/jpeg', 0.6));
                        } else {
                            reject(new Error("Failed to get canvas context"));
                        }
                    };
                    img.onerror = () => reject(new Error("Failed to load image"));
                    if (typeof e.target?.result === 'string') {
                        img.src = e.target.result;
                    }
                };
                reader.onerror = () => reject(new Error("Failed to read file"));
                reader.readAsDataURL(file);
            });

            await updateProfile(currentUser, { photoURL: compressedBase64 });
            
            // Also store in user's firestore document just in case
            await firestoreService.ensureUserDocument({
                uid: currentUser.uid,
                email: currentUser.email,
                displayName: currentUser.displayName,
                photoURL: compressedBase64,
            });
            
            return {
                uid: currentUser.uid,
                email: currentUser.email,
                displayName: currentUser.displayName,
                photoURL: compressedBase64,
            };
        } catch (error: any) {
            console.error("Error updating profile picture:", error);
            throw new Error(error.code || "storage/upload-failed");
        }
    }


    async signOut(): Promise<void> {
        try {
            await firebaseSignOut(auth);
        } catch (error: any) {
            console.error("Error signing out:", error);
            throw new Error(error.code || "auth/signout-failed");
        }
    }
}

export const authService = new AuthService();
