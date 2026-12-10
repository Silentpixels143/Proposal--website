
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBrQMv-uhfLYrDxhZd6WSe0OA17UesZBlo",
  authDomain: "lovequiz143l.firebaseapp.com",
  projectId: "lovequiz143l",
  storageBucket: "lovequiz143l.firebasestorage.app",
  messagingSenderId: "105991227790",
  appId: "1:105991227790:web:5bbc60ecfa8c8286073cdf",
  measurementId: "G-BG47WETGW0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const db = getFirestore(app);
export const auth = getAuth(app);

console.log("Firebase Connected Successfully!");
