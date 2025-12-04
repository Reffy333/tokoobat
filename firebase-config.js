// Import Firebase modules
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Konfigurasi Firebase Anda
// GANTI dengan konfigurasi dari Firebase Console Anda
const firebaseConfig = {
 apiKey: "AIzaSyBwhHfaicPOQXC69I3X4pqdcvwAvfUHMCM",
  authDomain: "apotek-app-26402.firebaseapp.com",
  projectId: "apotek-app-26402",
  storageBucket: "apotek-app-26402.firebasestorage.app",
  messagingSenderId: "1016233955126",
  appId: "1:1016233955126:web:93e09381340a436997ad97",
  measurementId: "G-Q5NPHQHRK1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
const db = getFirestore(app);
const auth = getAuth(app);

// Export untuk digunakan di file lain
export { db, auth };