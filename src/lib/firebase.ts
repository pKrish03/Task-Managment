
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: "AIzaSyC_zdIGAyLKVv3Qe21MwYEZlhq-nOr_XW4",
  authDomain: "taskaura-boost.firebaseapp.com",
  databaseURL: "https://taskaura-boost-default-rtdb.firebaseio.com",
  projectId: "taskaura-boost",
  storageBucket: "taskaura-boost.firebasestorage.app",
  messagingSenderId: "639711074710",
  appId: "1:639711074710:web:7561b46935dc261bc5a5b7"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export const googleProvider = new GoogleAuthProvider();

