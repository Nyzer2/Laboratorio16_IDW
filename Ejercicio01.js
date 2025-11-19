const parrafo = document.getElementById("Mi Párrafo");
const boton = document.getElementById("cambiarBtn");   
boton.addEventListener("click", () => {
    parrafo.textContent = "Texto02";
});