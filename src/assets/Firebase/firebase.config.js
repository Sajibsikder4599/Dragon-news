// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA9cr6Vmlcw_2Rd9WWm1X084X3hvcJ3NrA",
  authDomain: "email-pass-auth-925be.firebaseapp.com",
  projectId: "email-pass-auth-925be",
  storageBucket: "email-pass-auth-925be.firebasestorage.app",
  messagingSenderId: "750397788363",
  appId: "1:750397788363:web:3d57a0fe3cb56b49460b4e",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);