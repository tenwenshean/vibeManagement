// src/firebase.ts
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyCK2aHQpudY3sH3Bwa63qZ3Hsww-hsFIgc",
  authDomain: "gojob-62f2b.firebaseapp.com",
  projectId: "gojob-62f2b",
  storageBucket: "gojob-62f2b.firebasestorage.app",
  messagingSenderId: "547027128038",
  appId: "1:547027128038:web:ee32ff7e7441c4c22b7527",
  measurementId: "G-J5NG3R6Q43"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

export default app;