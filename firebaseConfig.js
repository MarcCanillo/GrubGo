// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDeBqA1o8GSdSuPJoW7ifpCTpw9mAwlqqg",
  authDomain: "grubgo-d762b.firebaseapp.com",
  projectId: "grubgo-d762b",
  storageBucket: "grubgo-d762b.firebasestorage.app",
  messagingSenderId: "796625671392",
  appId: "1:796625671392:web:f262285f67cca29b30ac85",
  measurementId: "G-29FCSW71SH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)