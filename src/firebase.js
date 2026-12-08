import { initializeApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env?.VITE_FIREBASE_API_KEY || "AIzaSyDJqovefeZEXMn4OAs3ykDXFhMBqmgsznk",
  authDomain: import.meta.env?.VITE_FIREBASE_AUTH_DOMAIN || "pweb-final.firebaseapp.com",
  projectId: import.meta.env?.VITE_FIREBASE_PROJECT_ID || "pweb-final",
  storageBucket: import.meta.env?.VITE_FIREBASE_STORAGE_BUCKET || "pweb-final.firebasestorage.app",
  messagingSenderId: import.meta.env?.VITE_FIREBASE_MESSAGING_SENDER_ID || "421250038585",
  appId: import.meta.env?.VITE_FIREBASE_APP_ID || "1:421250038585:web:046990c41fd6e049e586e8"
};

export const isFirebaseConfigured =
  firebaseConfig.apiKey !== "TU_API_KEY" &&
  firebaseConfig.projectId !== "TU_PROJECT_ID";

const app = initializeApp(firebaseConfig);
export const db = initializeFirestore(app, {
  experimentalAutoDetectLongPolling: true
});
