const taskInput = document.getElementById('input');
const addBtn = document.getElementById('add-btn');
const taskDiv = document.getElementById('tasks-div');
const darkBtn = document.getElementById("dark-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function displayTasks() {
  taskDiv.innerHTML = "";

  let filtered = tasks;

  if (currentFilter === "completed") {
    filtered = tasks.filter(t => t.completed);
  } else if (currentFilter === "active") {
    filtered = tasks.filter(t => !t.completed);
  }

  filtered.forEach(task => {
    let div = document.createElement("div");
    div.classList.add("task");
    div.dataset.id = task.id;

    div.innerHTML = `
      <input type="checkbox" class="task-checkbox" ${task.completed ? "checked" : ""}>
      <span class="task-label">${task.text}</span>
      <button class="delete-btn">🗑</button>
    `;

    taskDiv.appendChild(div);
  });
}

addBtn.addEventListener("click", () => {
  if (taskInput.value.trim() === "") return;

  tasks.push({
    id: Date.now(),
    text: taskInput.value,
    completed: false
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
  taskInput.value = "";
  displayTasks();
});

taskDiv.addEventListener("click", (e) => {
  let taskEl = e.target.closest(".task");
  if (!taskEl) return;

  let id = Number(taskEl.dataset.id);

  if (e.target.classList.contains("delete-btn")) {
    tasks = tasks.filter(t => t.id !== id);
  }

  if (e.target.classList.contains("task-checkbox")) {
    let task = tasks.find(t => t.id === id);
    task.completed = e.target.checked;
  }

  if (e.target.classList.contains("task-label")) {
    let task = tasks.find(t => t.id === id);
    task.completed = !task.completed;
  }

  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
});

function setFilter(type) {
  currentFilter = type;

  document.querySelectorAll(".filter-btn")
    .forEach(btn => btn.classList.remove("active"));

  document.getElementById(type + "Btn").classList.add("active");

  displayTasks();
}

// Dark Mode
function updateDarkBtn() {
  darkBtn.innerText = document.body.classList.contains("dark")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
}

if (localStorage.getItem("mode") === "dark") {
  document.body.classList.add("dark");
}

updateDarkBtn();
displayTasks();

darkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  localStorage.setItem(
    "mode",
    document.body.classList.contains("dark") ? "dark" : "light"
  );

  updateDarkBtn();
});