//App State
let tasks = [];

const STORAGE_KEY = "task-tracker.tasks";

function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];

    // Basic sanity check: ensure an array
    tasks = Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    // If localStorage is corrupted / invalid JSON, reset safely
    tasks = [];
  }
}

//DOM
const taskForm = document.getElementById("taskForm")
const taskTable = document.getElementById("taskTable")

function generateId() {
    // Modern browsers
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    // Fallback
    return String(Date.now()) + "-" + String(Math.random()).slice(2);
  }

function handleSubmission(event) {
    event.preventDefault();

    // TODO: Get form input values
    const taskName = document.getElementById('taskName').value.trim();
    const taskDescription = document.getElementById('taskDescription').value.trim();
    const taskDeadline = document.getElementById('taskDeadline').value;

    // TODO: Validate input fields
    if (taskName === "" || taskDeadline === "") {
        alert('Task name and deadline are required!');
        return;
    }

    // TODO: Update the tasks array
    tasks.push({ 
        id: generateId(),
        name: taskName,
        description: taskDescription, 
        deadline: taskDeadline,
        completed: false,
    });

    taskForm.reset();

    saveTasks();
    render();
}

function toggleTaskComplete(taskId){
    tasks = tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      );
      saveTasks();
      render();
}

function deleteTask(taskId) {
    tasks = tasks.filter((t) => t.id !== taskId);
    saveTasks();
    render();
}

function onTableClick(event) {
    const button = event.target.closest("button");
    if (!button) return;
  
    const action = button.dataset.action;
    if (!action) return;
  
    const row = button.closest("tr");
    if (!row) return;
  
    const taskId = row.dataset.id;
    if (!taskId) return;
  
    if (action === "toggle") toggleTaskComplete(taskId);
    if (action === "delete") deleteTask(taskId);
}

function render() {
    // Build rows
    taskTable.innerHTML = `
      <tr>
        <th>Task</th>
        <th>Description</th>
        <th>Deadline</th>
        <th>Status</th>
        <th>Actions</th>
      </tr>
      ${tasks
        .map(
          (task) => `
        <tr data-id="${task.id}" class="${task.completed ? "completed" : ""}">
          <td>${task.name}</td>
          <td>${task.description}</td>
          <td>${task.deadline}</td>
          <td>${task.completed ? "Completed" : "Active"}</td>
          <td>
            <button type="button" data-action="toggle">
              ${task.completed ? "Uncomplete" : "Complete"}
            </button>
            <button type="button" data-action="delete">Remove</button>
          </td>
        </tr>
      `
        )
        .join("")}
    `;
}

function init() {
    loadTasks();
    render();
}

taskForm.addEventListener('submit', handleSubmission);
taskTable.addEventListener("click", onTableClick);
init();