const STORAGE_KEY = 'simpleUserProfile';
function guardarPerfil(nombre, edad, pais) {
    console.log("--- Guardando Perfil ---");

    const profileData = {
        nombre: nombre,
        edad: edad,
        pais: pais
    };
    const jsonString = JSON.stringify(profileData);
    localStorage.setItem(STORAGE_KEY, jsonString);
    console.log("Datos guardados en localStorage (JSON):", jsonString);
    console.log("-----------------------------------------\n");
}
function cargarPerfil() {
    console.log("--- Simulación de Recarga de Página ---");
    const jsonString = localStorage.getItem(STORAGE_KEY);
    if (jsonString) {
        console.log("Datos JSON encontrados:", jsonString);
        const userProfile = JSON.parse(jsonString);
        console.log("\n PERFIL RECUPERADO EXITOSAMENTE:");
        console.log(`Nombre: ${userProfile.nombre}`);
        console.log(`Edad: ${userProfile.edad}`);
        console.log(`País: ${userProfile.pais}`);
    } else {
        console.log(" No hay perfil guardado en LocalStorage.");
    }
    console.log("-----------------------------------------\n");
}

guardarPerfil("Santos Chipayo", 18, "Peru");
cargarPerfil();