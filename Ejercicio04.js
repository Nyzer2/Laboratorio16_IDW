const contadorSpan = document.getElementById("contador");
const incrementarBtn = document.getElementById("incrementarBtn");
const decrementarBtn = document.getElementById("decrementarBtn");
const mensaje = document.getElementById("mensaje");
let contador = 0;
function actualizarContador() {
    contadorSpan.textContent = contador;
}
incrementarBtn.addEventListener("click", () => {
    contador++;
    actualizarContador();   
    mensaje.textContent = "+1";
});
decrementarBtn.addEventListener("click", () => {
    if (contador > 0){
    contador--;
    actualizarContador();   
    mensaje.textContent = "-1";
    }else{
        mensaje.textContent = "El contador no puede ser negativo";
    }
});