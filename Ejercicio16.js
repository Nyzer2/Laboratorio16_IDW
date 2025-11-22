const librosJSON = `
[
    {
        "titulo": "Cien años de soledad",
        "autor": "Gabriel García Márquez",
        "año": 1967
    },
    {
        "titulo": "1984",
        "autor": "George Orwell",
        "año": 1949
    },
    {
        "titulo": "Orgullo y prejuicio",
        "autor": "Jane Austen",
        "año": 1813
    },
    {
        "titulo": "Don Quijote de la Mancha",
        "autor": "Miguel de Cervantes",
        "año": 1605
    }
]
`;
const container = document.getElementById('bookTableContainer');
const librosArray = JSON.parse(librosJSON); 
const table = document.createElement('table');
const thead = document.createElement('thead');
const headerRow = document.createElement('tr');
const headers = ["Título", "Autor"];
headers.forEach(text => {
    const th = document.createElement('th');
    th.textContent = text;
    headerRow.appendChild(th);
});
thead.appendChild(headerRow);
table.appendChild(thead);
const tbody = document.createElement('tbody');
librosArray.forEach(libro => {
    const row = document.createElement('tr');
    const tituloCell = document.createElement('td');
    tituloCell.textContent = libro.titulo;
    const autorCell = document.createElement('td');
    autorCell.textContent = libro.autor;
    row.appendChild(tituloCell);
    row.appendChild(autorCell);
    tbody.appendChild(row);
});
table.appendChild(tbody);
container.appendChild(table);