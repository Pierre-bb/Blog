import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyAVhgRrU-1jSzjWEgePhEdJObykLaFbEHQ",
  authDomain: "likha-blog.firebaseapp.com",
  projectId: "likha-blog",
  storageBucket: "likha-blog.firebasestorage.app",
  messagingSenderId: "543106645104",
  appId: "1:543106645104:web:acb8027251bce171a348b5",
  measurementId: "G-V3NFCXVB0C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);