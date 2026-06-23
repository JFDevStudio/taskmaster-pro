// ==========================================================================
// 1. CAPTURA DE ELEMENTOS DEL DOM
// ==========================================================================
const listTodo = document.getElementById('list-todo');
const listInProgress = document.getElementById('list-in-progress');
const listDone = document.getElementById('list-done');

const countTodo = document.getElementById('count-todo');
const countInProgress = document.getElementById('count-in-progress');
const countDone = document.getElementById('count-done');

const modal = document.getElementById('task-modal');
const btnOpenModal = document.getElementById('btn-open-modal');
const btnCloseModal = document.getElementById('btn-close-modal');
const btnCancelTask = document.getElementById('btn-cancel-task');
const taskForm = document.getElementById('task-form');

const deleteModal = document.getElementById('delete-modal');
const btnCancelDelete = document.getElementById('btn-cancel-delete');
const btnConfirmDelete = document.getElementById('btn-confirm-delete');

let taskIdToDelete = null;

// ==========================================================================
// 2. INICIALIZACION DE LA APLICACION
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    const tasks = loadTasksFromStorage();
    renderBoard(tasks);

    btnOpenModal.addEventListener('click', () => modal.classList.add('is-active'));

    const closeModal = () => {
        modal.classList.remove('is-active');
        taskForm.reset();
    };

    btnCloseModal.addEventListener('click', closeModal);
    btnCancelTask.addEventListener('click', closeModal);

    taskForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const title = document.getElementById('task-title').value.trim();
        const description = document.getElementById('task-desc').value.trim();

        if (title) {
            addTaskToState(title, description);
            renderBoard(loadTasksFromStorage());
            closeModal();
        }
    });

    btnCancelDelete.addEventListener('click', () => {
        deleteModal.classList.remove('is-active');
        taskIdToDelete = null;
    });

    btnConfirmDelete.addEventListener('click', () => {
        if (taskIdToDelete) {
            deleteTaskFromState(taskIdToDelete);
            renderBoard(loadTasksFromStorage());
            deleteModal.classList.remove('is-active');
            taskIdToDelete = null;
        }
    });

    // ==========================================================================
    // CONFIGURACION DEL MOTOR DRAG & DROP
    // ==========================================================================
    const columns = document.querySelectorAll('.kanban-column');

    columns.forEach(column => {
        const listContainer = column.querySelector('.task-list');

        listContainer.addEventListener('dragover', (e) => {
            e.preventDefault();
            listContainer.classList.add('drag-over');
        });

        listContainer.addEventListener('dragleave', () => {
            listContainer.classList.remove('drag-over');
        });

        listContainer.addEventListener('drop', (e) => {
            e.preventDefault();
            listContainer.classList.remove('drag-over');

            const taskId = e.dataTransfer.getData('text/plain');
            const newStatus = column.getAttribute('data-status');

            if (taskId && newStatus) {
                updateTaskStatusInState(taskId, newStatus);
                renderBoard(loadTasksFromStorage());
            }
        });
    });
});

// ==========================================================================
// 3. FUNCIONES DE RENDERIZADO
// ==========================================================================
function renderBoard(tasks) {
    listTodo.innerHTML = '';
    listInProgress.innerHTML = '';
    listDone.innerHTML = '';

    let todoCount = 0;
    let inProgressCount = 0;
    let doneCount = 0;

    tasks.forEach(task => {
        const taskCard = createTaskCardDOM(task);

        if (task.status === 'todo') {
            listTodo.appendChild(taskCard);
            todoCount++;
        } else if (task.status === 'in-progress') {
            listInProgress.appendChild(taskCard);
            inProgressCount++;
        } else if (task.status === 'done') {
            listDone.appendChild(taskCard);
            doneCount++;
        }
    });

    countTodo.textContent = todoCount;
    countInProgress.textContent = inProgressCount;
    countDone.textContent = doneCount;
}

function createTaskCardDOM(task) {
    const card = document.createElement('div');
    card.classList.add('task-card');
    card.setAttribute('id', task.id);
    card.setAttribute('draggable', 'true');

    card.innerHTML = `
        <div class="card-body">
            <h3>${escapeHTML(task.title)}</h3>
            <p>${escapeHTML(task.description)}</p>
        </div>
        <button class="btn-delete" onclick="handleDeleteTask('${task.id}')">X</button>
    `;

    card.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', task.id);
        e.dataTransfer.effectAllowed = 'move';
    });

    return card;
}

function escapeHTML(str) {
    return str.replace(/[&<>'"]/g,
        tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
}

// ==========================================================================
// 4. CONTROLADORES DE EVENTOS DE ACCION
// ==========================================================================
function handleDeleteTask(taskId) {
    taskIdToDelete = taskId;
    deleteModal.classList.add('is-active');
}
