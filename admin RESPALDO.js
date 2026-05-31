import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc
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

window.agregarProducto = async function(){

    const nombre =
    document.getElementById("nombre").value;

    const precio =
    document.getElementById("precio").value;

    const descripcion =
    document.getElementById("descripcion").value;

    const categoria =
    document.getElementById("categoria").value;

    const imagen =
    document.getElementById("imagen").value;

    try{

        await addDoc(
            collection(db, "productos"),
            {
                nombre,
                precio,
                descripcion,
                categoria,
                imagen
            }
        );

        alert("Producto agregado correctamente");

        document.getElementById("nombre").value = "";
        document.getElementById("precio").value = "";
        document.getElementById("descripcion").value = "";
        document.getElementById("imagen").value = "";

    }

    catch(error){

        console.error(error);

        alert("Error al guardar producto");

    }

}