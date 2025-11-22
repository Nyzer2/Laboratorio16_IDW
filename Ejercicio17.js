const personaJSON = '{"nombre": "Carlos Soto", "edad": 25, "ciudad": "Bogotá"}';
console.log("1. JSON Inicial (String):", personaJSON);

const personaObjeto = JSON.parse(personaJSON);
console.log("\n2. Objeto JS Parseado:", personaObjeto);

personaObjeto.edad = 26;
personaObjeto.ciudad = "Medellín";

console.log("\n3. Objeto JS Modificado (edad actualizada):", personaObjeto);
const personaJSONActualizado = JSON.stringify(personaObjeto);
console.log("\n4. JSON Final Actualizado (String):", personaJSONActualizado);
