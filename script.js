document.addEventListener("DOMContentLoaded", loadTasks);

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

addTaskBtn.addEventListener("click", addTask);
taskList.addEventListener("click", handleTaskClick);
filterButtons.forEach(button => button.addEventListener("click", filterTasks));

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    saveTask(task);
    renderTask(task);
    taskInput.value = "";
}

function handleTaskClick(e) {
    if (e.target.classList.contains("delete-btn")) {
        deleteTask(e.target.closest("li").dataset.id);
    } else if (e.target.classList.contains("edit-btn")) {
        editTask(e.target.closest("li").dataset.id);
    } else {
        toggleTaskCompletion(e.target.closest("li").dataset.id);
    }
}

function saveTask(task) {
    const tasks = getTasks();
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function renderTask(task) {
    const li = document.createElement("li");
    li.dataset.id = task.id;
    li.classList.toggle("completed", task.completed);
    li.innerHTML = `
        <span>${task.text}</span>
        <div>
            <button class="edit-btn">✏️</button>
            <button class="delete-btn">🗑️</button>
        </div>
    `;
    taskList.appendChild(li);
}

function loadTasks() {
    taskList.innerHTML = "";
    getTasks().forEach(renderTask);
}

function deleteTask(id) {
    let tasks = getTasks().filter(task => task.id != id);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}

function editTask(id) {
    let tasks = getTasks();
    let task = tasks.find(task => task.id == id);
    let newText = prompt("Edite a tarefa:", task.text);
    if (newText) {
        task.text = newText;
        localStorage.setItem("tasks", JSON.stringify(tasks));
        loadTasks();
    }
}

function toggleTaskCompletion(id) {
    let tasks = getTasks();
    let task = tasks.find(task => task.id == id);
    task.completed = !task.completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    loadTasks();
}

function filterTasks(e) {
    document.querySelector(".filter-btn.active").classList.remove("active");
    e.target.classList.add("active");

    const filter = e.target.dataset.filter;
    const tasks = getTasks();

    taskList.innerHTML = "";

    tasks.forEach(task => {
        if (filter === "all" || (filter === "completed" && task.completed) || (filter === "pending" && !task.completed)) {
            renderTask(task);
        }
    });
}