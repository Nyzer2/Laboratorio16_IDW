const productos = [
    { nombre: "Laptop", precio: 3500 },
    { nombre: "Mouse", precio: 80 },
    { nombre: "Teclado Mecánico", precio: 250 },
    { nombre: "Monitor Curvo", precio: 1800 }
];
function generateProductTable() {
    const container = document.getElementById('tableContainer');
    const table = document.createElement('table');

    const thead = document.createElement('thead');
    const headerRow = document.createElement('tr');
 
    const thNombre = document.createElement('th');
    thNombre.textContent = "Nombre del Producto";
    
    const thPrecio = document.createElement('th');
    thPrecio.textContent = "Precio (Soles)";

    headerRow.appendChild(thNombre);
    headerRow.appendChild(thPrecio);
    thead.appendChild(headerRow);
    table.appendChild(thead);
    const tbody = document.createElement('tbody');
    productos.forEach(producto => {
        const row = document.createElement('tr');
        const tdNombre = document.createElement('td');
        tdNombre.textContent = producto.nombre;
        const tdPrecio = document.createElement('td');
        tdPrecio.textContent = `$ ${producto.precio.toFixed(2)}`; 
        row.appendChild(tdNombre);
        row.appendChild(tdPrecio);
        tbody.appendChild(row);
    });
    table.appendChild(tbody);
    container.appendChild(table);
}
document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('generateTableBtn');
    button.addEventListener('click', generateProductTable);
});