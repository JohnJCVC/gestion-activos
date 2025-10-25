// Importa las funciones que necesitas de Firebase
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; // <-- importante

const firebaseConfig = {
  apiKey: "AIzaSyBEtim0ZEHKGqfIHq71KxBdaym_ZXYoniA",
  authDomain: "gestion-activos-e0f60.firebaseapp.com",
  projectId: "gestion-activos-e0f60",
  storageBucket: "gestion-activos-e0f60.firebasestorage.app",
  messagingSenderId: "362082369327",
  appId: "1:362082369327:web:37e148960ddd8a405a6bda",
  measurementId: "G-H0FSSYN78G",
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Inicializa Firestore
export const db = getFirestore(app); // <-- exporta db
