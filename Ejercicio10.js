document.addEventListener('DOMContentLoaded', () => {
    const box = document.getElementById('box');
    const moveBtn = document.getElementById('moveBtn');
    const resetBtn = document.getElementById('resetBtn');
    function startMovement() {
        // Uso de classList.add()
        box.classList.add('mover');
        console.log("Animación iniciada: Clase 'mover' añadida.");
    }
    function resetMovement() {
        box.classList.remove('mover');
        console.log("Animación detenida: Clase 'mover' quitada.");
    }
    moveBtn.addEventListener('click', startMovement);
    resetBtn.addEventListener('click', resetMovement);
});