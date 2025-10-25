// src/firebase.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"; // Asegúrate de que esta línea esté aquí
import { getStorage } from "firebase/storage";

// La configuración de Firebase de tu aplicación web
const firebaseConfig = {
  apiKey: "AIzaSyApOukD9MnzpFdiVlG6RljLgFnNiakKcxk",
  authDomain: "cotam-app.firebaseapp.com",
  projectId: "cotam-app",
  storageBucket: "cotam-app.firebasestorage.app",
  messagingSenderId: "220227083443",
  appId: "1:220227083443:web:55fd61b0b827e8b5baa4c6"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar y exportar los servicios de Firebase
export const db = getFirestore(app);
export const storage = getStorage(app);
export const auth = getAuth(app); // <-- Esta es la línea que faltaba