// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getAuth } from "firebase/auth";



// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD38C0_PH3CRSLhq6o4-OB-rurhuvRqWiE",
  authDomain: "practise-auth-41e58.firebaseapp.com",
  projectId: "practise-auth-41e58",
  storageBucket: "practise-auth-41e58.firebasestorage.app",
  messagingSenderId: "15581607881",
  appId: "1:15581607881:web:3ed576e8356d1459641a18",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
 export const auth = getAuth(app);
