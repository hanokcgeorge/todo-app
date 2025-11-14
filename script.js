const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task");
const todosList = document.getElementById("todos-list");
const itemsLeft = document.getElementById("items-left");
const clearCompletedBtn = document.getElementById("clear-completed");
const emptyState = document.querySelector(".empty-state");
const dateElement = document.getElementById("date");
const filters = document.querySelectorAll(".filter");

let todos = [];
let currentFilter = "all";

// When clicking ADD button
addTaskBtn.addEventListener("click", () => {
    addTodo(taskInput.value);
});

// When pressing Enter
taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTodo(taskInput.value);
});

function addTodo(text) {
    const clean = text.trim();
    if (clean === "") return;

    const todo = {
        id: Date.now(),
        text: clean,
        completed: false,
    };

    todos.push(todo);
    updateUI();
    taskInput.value = "";
}

function updateUI() {
    saveTodos();
    renderTodos();
    updateItemsCount();
    checkEmptyState();
}

function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function renderTodos() {
    todosList.innerHTML = "";
    const filtered = filterTodos(currentFilter);

    filtered.forEach((todo) => {
        const li = document.createElement("li");
        li.classList.add("todo-item");
        if (todo.completed) li.classList.add("completed");

        const label = document.createElement("label");
        label.classList.add("checkbox-container");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("todo-checkbox");
        checkbox.checked = todo.completed;
        checkbox.addEventListener("change", () => toggleTodo(todo.id));

        const checkmark = document.createElement("span");
        checkmark.classList.add("checkmark");

        label.appendChild(checkbox);
        label.appendChild(checkmark);

        const span = document.createElement("span");
        span.classList.add("todo-item-text");
        span.textContent = todo.text;

        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");
        deleteBtn.innerHTML = `<i class="fa-solid fa-xmark"></i>`;
        deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

        li.appendChild(label);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        todosList.appendChild(li);
    });
}

function filterTodos(filter) {
    if (filter === "active") return todos.filter(t => !t.completed);
    if (filter === "completed") return todos.filter(t => t.completed);
    return todos;
}

function toggleTodo(id) {
    todos = todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    updateUI();
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    updateUI();
}

function updateItemsCount() {
    const activeCount = todos.filter(todo => !todo.completed).length;
    itemsLeft.textContent = `${activeCount} item${activeCount === 1 ? "" : "s"} left`;
}

function clearCompleted() {
    todos = todos.filter(todo => !todo.completed);
    updateUI();
}

clearCompletedBtn.addEventListener("click", clearCompleted);

filters.forEach(filter => {
    filter.addEventListener("click", () => {
        document.querySelector(".filter.active")?.classList.remove("active");
        filter.classList.add("active");

        currentFilter = filter.dataset.filter;
        renderTodos();
        checkEmptyState();
    });
});

function checkEmptyState() {
    if (todos.length === 0) emptyState.classList.remove("hidden");
    else emptyState.classList.add("hidden");
}

function loadTodos() {
    const saved = localStorage.getItem("todos");
    if (saved) todos = JSON.parse(saved);
    updateUI();
}

function setDate() {
    if (!dateElement) return;
    const options = { weekday: "long", month: "short", day: "numeric" };
    const today = new Date();
    dateElement.textContent = today.toLocaleDateString("en-US", options);
}

window.addEventListener("DOMContentLoaded", () => {
    loadTodos();
    setDate();
});
