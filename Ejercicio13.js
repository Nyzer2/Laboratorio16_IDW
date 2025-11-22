const jsonString = '{"producto": "Monitor Ultra HD", "precio": 450, "disponible": true}';
const productoObjeto = JSON.parse(jsonString);
console.log("Cadena JSON Original:", jsonString);
console.log("Objeto JavaScript Resultante:", productoObjeto);
const displayElement = document.getElementById('jsonDisplay');
displayElement.textContent = `Nombre del Producto: ${productoObjeto.producto} | Precio: $${productoObjeto.precio}`;