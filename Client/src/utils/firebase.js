// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "aiagent-e9a43.firebaseapp.com",
  projectId: "aiagent-e9a43",
  storageBucket: "aiagent-e9a43.firebasestorage.app",
  messagingSenderId: "649252127978",
  appId: "1:649252127978:web:c5448cc419d3e6cca24393",
  measurementId: "G-GG154PE9HX",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export { auth, provider };
