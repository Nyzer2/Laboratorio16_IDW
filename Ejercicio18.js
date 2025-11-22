document.addEventListener('DOMContentLoaded', () => {
    const nameInput = document.getElementById('userName');
    const saveButton = document.getElementById('saveButton');
    function processUserData() {
        const userName = nameInput.value.trim();
        if (userName === "") {
            alert("Por favor, ingresa tu nombre antes de guardar.");
            return;
        }
        const userDataObject = {
            nombre: userName,
            fechaRegistro: new Date().toISOString() 
        };
        console.log("-----------------------------------------");
        console.log("Objeto JavaScript creado:");
        console.log(userDataObject);

        const userDataJSON = JSON.stringify(userDataObject);

        console.log("\nCadena JSON resultante (Lista para enviar/guardar):");
        console.log(userDataJSON);
        console.log("-----------------------------------------");
    }
    saveButton.addEventListener('click', processUserData);
});