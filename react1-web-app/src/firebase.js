import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAzc09MOLaRtCh_OojGdQiS70nisTRt8qM",
  authDomain: "fluke-chayakorn67.firebaseapp.com",
  projectId: "fluke-chayakorn67",
  storageBucket: "fluke-chayakorn67.firebasestorage.app",
  messagingSenderId: "73131100130",
  appId: "1:73131100130:web:434187efd214384b3c9bbb",
  measurementId: "G-5SDDY836X6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);