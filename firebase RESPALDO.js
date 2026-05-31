import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";

import {
    getFirestore,
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.2.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDBlRVmXvNSFEpizbQwIatjFy2qQUHVuyE",
  authDomain: "tienda-de-laptops.firebaseapp.com",
  projectId: "tienda-de-laptops",
  storageBucket: "tienda-de-laptops.firebasestorage.app",
  messagingSenderId: "960054286626",
  appId: "1:960054286626:web:b19cd4e03bfd16ddc26d7b",
  measurementId: "G-6LPDHZQB55"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export { db };
console.log("Firebase conectado correctamente");

async function leerProductos() {

    const consulta = await getDocs(
        collection(db, "productos")
    );

    consulta.forEach((doc) => {
        console.log(doc.data());
    });
}

leerProductos();