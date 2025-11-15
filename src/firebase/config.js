import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyClpYSrlKAfdwZjlTEfQRnYi6UgENfyCUI",
  authDomain: "my-shop-aebf3.firebaseapp.com",
  projectId: "my-shop-aebf3",
  storageBucket: "my-shop-aebf3.firebasestorage.app",
  messagingSenderId: "21273794557",
  appId: "1:21273794557:web:11abaf274a5498e96aab94",
  measurementId: "G-E15BNS53P5",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);
export default app;
