const boton = document.getElementById("cambiarBtn");
const body = document.body;
boton.addEventListener("click", () => {
    body.classList.toggle("oscuro");
});
