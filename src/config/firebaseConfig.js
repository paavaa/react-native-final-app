import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyDHNldMeo017dioMOAcAkR8NbZx5Sk2kXo",
    authDomain: "react-native-app-aad45.firebaseapp.com",
    projectId: "react-native-app-aad45",
    storageBucket: "react-native-app-aad45.firebasestorage.app",
    messagingSenderId: "395207365028",
    appId: "1:395207365028:web:69182796ae7e284d967131"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
