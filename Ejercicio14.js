const productosArray = [
    { nombre: "Teléfono Móvil", precio: 1200 },
    { nombre: "Auriculares Inalámbricos", precio: 150 },
    { nombre: "Batería Externa", precio: 45 },
    { nombre: "Funda Protectora", precio: 20 }
];
console.log("1. Array de Objetos JS Original:", productosArray);
const productosJSON = JSON.stringify(productosArray);

console.log("\n2. Cadena JSON (Stringify):");
console.log(productosJSON);

const productosReconstruidos = JSON.parse(productosJSON);
console.log("\n3. Array Reconstruido con JSON.parse():", productosReconstruidos);

const container = document.getElementById('productsContainer');
const productList = document.createElement('ul');

productosReconstruidos.forEach(producto => {
    const listItem = document.createElement('li');
    listItem.textContent = `${producto.nombre} - Precio: $${producto.precio}`;
    productList.appendChild(listItem);
});

container.appendChild(productList);
console.log("\n4. Lista generada y visible en el DOM.");