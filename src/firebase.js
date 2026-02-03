import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
    apiKey: "AIzaSyB1234567890",
    authDomain: "officially-connect-nassau-taxi.firebaseapp.com",
    projectId: "officially-connect-nassau-taxi",
    storageBucket: "officially-connect-nassau-taxi.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abc123def456"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
