const userData = {
    nombre: "Elara Vásquez",
    correo: "elara.vazquez@ejemplo.com",
    rol: "Administradora"
};
const STORAGE_KEY = 'currentUserData';
const saveButton = document.getElementById('saveBtn');
const loadButton = document.getElementById('loadBtn');
const outputDiv = document.getElementById('dataOutput');
function saveUserToStorage() {
    console.log("Datos a guardar (Objeto JS):", userData);
    const jsonString = JSON.stringify(userData);
    localStorage.setItem(STORAGE_KEY, jsonString);
    alert(`Datos guardados con éxito en localStorage bajo la clave: "${STORAGE_KEY}"`);
    console.log("Datos guardados (String JSON):", jsonString);
}
function loadUserFromStorage() {
    const jsonString = localStorage.getItem(STORAGE_KEY);
    if (!jsonString) {
        outputDiv.innerHTML = 'No se encontraron datos de usuario en LocalStorage.';
        alert('Por favor, presiona primero el botón "Guardar".');
        return;
    }
    console.log("Datos recuperados (String JSON):", jsonString);
    try {
        const userObject = JSON.parse(jsonString);
        console.log("Objeto JavaScript resultante:", userObject);
        outputDiv.innerHTML = `
            <h3>Datos del Usuario Recuperados:</h3>
            <p><strong>Nombre:</strong> ${userObject.nombre}</p>
            <p><strong>Correo:</strong> ${userObject.correo}</p>
            <p><strong>Rol:</strong> ${userObject.rol}</p>
        `;
    } catch (e) {
        outputDiv.innerHTML = 'Error al parsear los datos de LocalStorage. El formato es inválido.';
        console.error("Error de JSON.parse:", e);
    }
}
document.addEventListener('DOMContentLoaded', () => {
    saveButton.addEventListener('click', saveUserToStorage);
    loadButton.addEventListener('click', loadUserFromStorage);
});