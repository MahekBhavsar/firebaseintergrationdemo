// src/app/firebaseconfig.ts
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

export const firebaseConfig = {
  apiKey: "AIzaSyAu0X38AO2Ykz2Wnyfd1EkhnXik7RMl4Q0",
  authDomain: "fir-integration-2a365.firebaseapp.com",
  projectId: "fir-integration-2a365",
  storageBucket: "fir-integration-2a365.appspot.com",
  messagingSenderId: "761070639620",
  appId: "1:761070639620:web:82c002b9c3dd63611d7351",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
// Export the database instance too if you want to use it directly
export const db = getFirestore(app);
