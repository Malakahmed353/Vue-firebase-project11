import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyBs0Okps5BodSQj3k99l06x2PlVrUEKTNM",
    authDomain: "blog-8d4a8.firebaseapp.com",
    projectId: "blog-8d4a8",
    storageBucket: "blog-8d4a8.firebasestorage.app",
    messagingSenderId: "370021719129",
    appId: "1:370021719129:web:764f8b30d8c9da30382548"  
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

