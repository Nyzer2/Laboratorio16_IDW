let users = []; 
let nextId = 1; 

const userForm = document.querySelector('#userForm');
const userList = document.querySelector('#userList');
const userIdInput = document.querySelector('#userId');
const nombreInput = document.querySelector('#nombre');
const edadInput = document.querySelector('#edad');
const addButton = document.querySelector('#addButton');

function createRow(user) {
    const row = document.createElement('tr');
    row.dataset.userId = user.id; 
    const idCell = document.createElement('td');
    idCell.textContent = user.id;
    const nombreCell = document.createElement('td');
    nombreCell.textContent = user.nombre;
    const edadCell = document.createElement('td');
    edadCell.textContent = user.edad;
    const actionsCell = document.createElement('td');
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Editar';
    editBtn.classList.add('editBtn');
    editBtn.dataset.action = 'edit';
    editBtn.dataset.userId = user.id; 
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Eliminar';
    deleteBtn.classList.add('deleteBtn');
    deleteBtn.dataset.action = 'delete';
    deleteBtn.dataset.userId = user.id;
    actionsCell.appendChild(editBtn);
    actionsCell.appendChild(deleteBtn);
    row.appendChild(idCell);
    row.appendChild(nombreCell);
    row.appendChild(edadCell);
    row.appendChild(actionsCell);
    return row;
}
function renderUsers() {
    userList.innerHTML = ''; 
    users.forEach(user => {
        const row = createRow(user);
        userList.appendChild(row); 
    });
}
userForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = userIdInput.value;
    const nombre = nombreInput.value.trim();
    const edad = parseInt(edadInput.value);
    if (!nombre || isNaN(edad)) {
        alert("Por favor, ingresa un nombre y una edad válida.");
        return;
    }
    if (id) {
        const userIndex = users.findIndex(u => u.id == id);
        if (userIndex !== -1) {
            users[userIndex].nombre = nombre;
            users[userIndex].edad = edad;
        }
    } else {
        const newUser = { id: nextId++, nombre, edad };
        users.push(newUser);
    }
    renderUsers(); 
    userForm.reset();
    userIdInput.value = '';
    addButton.textContent = 'Añadir Usuario';
});
userList.addEventListener('click', (e) => {
    const target = e.target;
    if (target.dataset.action) {
        const userId = parseInt(target.dataset.userId); 
        const action = target.dataset.action;

        if (action === 'delete') {
            deleteUser(userId);
        } else if (action === 'edit') {
            prepareEdit(userId);
        }
    }
});
function deleteUser(id) {
    users = users.filter(user => user.id !== id);
    renderUsers();
}
function prepareEdit(id) {
    const user = users.find(u => u.id === id);
    if (user) {
        userIdInput.value = user.id;
        nombreInput.value = user.nombre;
        edadInput.value = user.edad;
        
        addButton.textContent = 'Guardar Cambios';
    }
}

renderUsers();