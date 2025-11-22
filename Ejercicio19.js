const tasksJSON = `
[
    {
        "titulo": "Preparar presentación de ventas",
        "completada": false
    },
    {
        "titulo": "Responder correos pendientes",
        "completada": true
    },
    {
        "titulo": "Actualizar hoja de cálculo de presupuestos",
        "completada": true
    },
    {
        "titulo": "Investigar herramienta de análisis de datos",
        "completada": false
    },
    {
        "titulo": "Llamar al proveedor X",
        "completada": true
    }
]
`;
const taskListContainer = document.getElementById('taskList');
const tasksArray = JSON.parse(tasksJSON);
console.log("Tareas parseadas:", tasksArray);
tasksArray.forEach(task => {
    const listItem = document.createElement('li');
    listItem.textContent = task.titulo;
    if (task.completada) {
        listItem.classList.add('completed');
        listItem.textContent += " (Completada)";
    } else {
        listItem.classList.add('pending');
        listItem.textContent += " (Pendiente)";
    }

    taskListContainer.appendChild(listItem);
});
console.log("Lista generada y estilos aplicados en el DOM.");