import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore"; // Firestore database import

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDV3nOZjeIy97KmVEVUdAiXJyZn3jfOZME",
  authDomain: "student-profile-ec8f8.firebaseapp.com",
  projectId: "student-profile-ec8f8",
  storageBucket: "student-profile-ec8f8.firebasestorage.app",
  messagingSenderId: "508986661952",
  appId: "1:508986661952:web:6a2af8cd1c1760ffbc13a5",
  measurementId: "G-KZEM0SWPDG"
};

const app = initializeApp(firebaseConfig); // Firebase chalu kora
export const auth = getAuth(app);          // login er jonno auth object
export const db = getFirestore(app);       // database er jonno db object