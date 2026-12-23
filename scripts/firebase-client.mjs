export {initializeApp} from 'firebase/app';
export { getAuth, setPersistence, browserLocalPersistence, onAuthStateChanged, sendPasswordResetEmail, createUserWithEmailAndPassword, updateProfile, sendEmailVerification, signOut, signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
export { getFirestore, doc, runTransaction, serverTimestamp } from 'firebase/firestore';
