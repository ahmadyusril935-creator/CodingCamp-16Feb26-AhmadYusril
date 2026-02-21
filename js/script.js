const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const dateInput = document.getElementById('date-input');
const todoList = document.getElementById('todo-list');
const filterSelect = document.getElementById('filter-select');
const errorMsg = document.getElementById('error-msg');

let todos = [];

// 1. Add & Validate
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simple Validation
    if (todoInput.value.trim() === "" || dateInput.value === "") {
        errorMsg.textContent = "Semua field harus diisi!";
        errorMsg.style.display = "block";
        return;
    }
    
    errorMsg.style.display = "none";
    
    const newTodo = {
        id: Date.now(),
        text: todoInput.value,
        date: dateInput.value,
        completed: false
    };

    todos.push(newTodo);
    renderTodos();
    todoForm.reset();
});

// 2. Render & Filter
function renderTodos() {
    const filter = filterSelect.value;
    todoList.innerHTML = '';

    const filteredTodos = todos.filter(todo => {
        if (filter === 'completed') return todo.completed;
        if (filter === 'uncompleted') return !todo.completed;
        return true;
    });

    filteredTodos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <div class="todo-info">
                <span>${todo.text}</span>
                <small class="todo-date">${todo.date}</small>
            </div>
            <div class="actions">
                <button class="complete-btn" onclick="toggleComplete(${todo.id})">
                    ${todo.completed ? 'Batal' : 'Selesai'}
                </button>
                <button class="delete-btn" onclick="deleteTodo(${todo.id})">Hapus</button>
            </div>
        `;
        todoList.appendChild(li);
    });
}

// 3. Delete
window.deleteTodo = (id) => {
    todos = todos.filter(t => t.id !== id);
    renderTodos();
};

// 4. Toggle Status
window.toggleComplete = (id) => {
    todos = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    renderTodos();
};

// Filter Event
filterSelect.addEventListener('change', renderTodos);
