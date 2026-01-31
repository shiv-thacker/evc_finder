import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBoqRekf5EbA0M5dgSy9ApzUvOj6eClQ_I",
  authDomain: "ev-charging-app-708d0.firebaseapp.com",
  projectId: "ev-charging-app-708d0",
  storageBucket: "ev-charging-app-708d0.appspot.com",
  messagingSenderId: "70900027177",
  appId: "1:70900027177:web:b31e67d4677bc89d7a3138",
  measurementId: "G-426N3MZLPR",
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
