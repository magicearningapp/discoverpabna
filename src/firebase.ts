import { initializeApp } from "firebase/app";
import { 
  initializeFirestore, 
  collection, 
  getDocs, 
  doc, 
  setDoc, 
  addDoc, 
  deleteDoc, 
  updateDoc,
  query,
  orderBy,
  onSnapshot,
  increment
} from "firebase/firestore";

// Firebase configuration from firebase-applet-config.json
const firebaseConfig = {
  projectId: "ai-studio-applet-webapp-90b75",
  appId: "1:52373774975:web:33b94ad58dc8d82b7a954a",
  apiKey: "AIzaSyAufIzYvcAHO0vyWeQEKEa8qI5N1XEN-bo",
  authDomain: "ai-studio-applet-webapp-90b75.firebaseapp.com",
  // Note the database ID provided in config is custom or default
  firestoreDatabaseId: "ai-studio-discoverpabna-0be40c85-111d-42ed-b81e-678e4b9d330e",
  storageBucket: "ai-studio-applet-webapp-90b75.firebasestorage.app",
  messagingSenderId: "52373774975"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore with the custom database ID from config and force long polling
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
}, firebaseConfig.firestoreDatabaseId);

export { 
  collection, 
  getDocs, 
  doc, 
  setDoc, 
  addDoc, 
  deleteDoc, 
  updateDoc,
  query,
  orderBy,
  onSnapshot,
  increment
};
