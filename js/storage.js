// ==========================================================================
// CONTROL DE ESTADO Y PERSISTENCIA (STORAGE)
// ==========================================================================

// Variable global en memoria que almacena todas las tareas de la aplicación
let tasksState = [];

/**
 * Carga las tareas guardadas desde LocalStorage al iniciar la aplicación.
 * @returns {Array} Arreglo de objetos de tareas
 */
function loadTasksFromStorage() {
    const savedTasks = localStorage.getItem('taskmaster_tasks');
    if (savedTasks) {
        tasksState = JSON.parse(savedTasks);
    } else {
        tasksState = []; // Estado inicial vacío si es un usuario nuevo
    }
    return tasksState;
}

/**
 * Guarda el estado actual de las tareas en LocalStorage.
 */
function saveTasksToStorage() {
    localStorage.setItem('taskmaster_tasks', JSON.stringify(tasksState));
}

/**
 * Añade una nueva tarea al estado de la aplicación.
 * @param {string} title - Título de la tarea
 * @param {string} description - Breve descripción
 * @returns {Object} La tarea creada
 */
function addTaskToState(title, description) {
    const newTask = {
        id: `task-${Date.now()}`, // Genera un ID único usando la estampa de tiempo actual
        title: title,
        description: description,
        status: 'todo' // Todas las tareas nuevas inician por defecto en "Pendientes"
    };
    
    tasksState.push(newTask);
    saveTasksToStorage();
    return newTask;
}

/**
 * Actualiza el estado (columna) de una tarea específica cuando es arrastrada.
 * @param {string} taskId - El ID único de la tarea
 * @param {string} newStatus - El nuevo estado ('todo', 'in-progress', 'done')
 */
function updateTaskStatusInState(taskId, newStatus) {
    // Buscamos la tarea dentro de nuestro arreglo de estado
    const task = tasksState.find(t => t.id === taskId);
    if (task) {
        task.status = newStatus;
        saveTasksToStorage();
    }
}

/**
 * Elimina una tarea permanentemente del estado.
 * @param {string} taskId - El ID único de la tarea a eliminar
 */
function deleteTaskFromState(taskId) {
    // Filtramos el arreglo para conservar todas las tareas excepto la que queremos borrar
    tasksState = tasksState.filter(t => t.id !== taskId);
    saveTasksToStorage();
}