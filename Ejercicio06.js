function validateSimple(event) {
    event.preventDefault(); 
    const nombre = document.getElementById('nombre');
    const correo = document.getElementById('correo');
    const errorNombreSpan = document.getElementById('errorNombre');
    const errorCorreoSpan = document.getElementById('errorCorreo');
    const successMessage = document.getElementById('successMessage');
    let isValid = true;
    errorNombreSpan.textContent = '';
    errorCorreoSpan.textContent = '';
    successMessage.textContent = '';
    // --- VALIDACIÓN DE NOMBRE ---
    if (nombre.value.trim() === "") {
        errorNombreSpan.textContent = "El nombre no puede estar vacío.";
        isValid = false;
    }
    // --- VALIDACIÓN DE CORREO ---
    if (correo.value.trim() === "") {
        errorCorreoSpan.textContent = "El correo no puede estar vacío.";
        isValid = false;
    }
    // --- RESULTADO FINAL ---
    if (isValid) {
        successMessage.textContent = "¡Formulario válido!";
    }
    return isValid;
}