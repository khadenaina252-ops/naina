import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA3GZADu00ILnwsIqKbrscgxuY9CmxzxWg",
  authDomain: "smarthomeautomation-6995d.firebaseapp.com",
  projectId: "smarthomeautomation-6995d",
  storageBucket: "smarthomeautomation-6995d.firebasestorage.app",
  messagingSenderId: "521826554921",
  appId: "1:521826554921:web:59894db429def20601f838",
};

const app = initializeApp(firebaseConfig);

// Authentication
export const auth = getAuth(app);

// Firestore Database
export const db = getFirestore(app);