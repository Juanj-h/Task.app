import { saveTasks, loadTasks } from "./persistence.js";
import { fetchTasksFromAPI } from "./api.js";
import { renderTasks } from "./ui.js";

let tasks = loadTasks();

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const apiButton = document.getElementById("load-api");

function updateUI() {
    renderTasks(tasks, toggleTask, deleteTask);
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks(tasks);
    updateUI();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks(tasks);
    updateUI();
}

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const value = input.value.trim();
    if (!value) return;

    tasks.push({
        title: value,
        completed: false,
    });

    input.value = "";
    saveTasks(tasks);
    updateUI();
});

apiButton.addEventListener("click", async () => {
    try {
        const apiTasks = await fetchTasksFromAPI();

        apiTasks.forEach((t) => {
            tasks.push({
                title: t.title,
                completed: t.completed,
            });
        });

        saveTasks(tasks);
        updateUI();
    } catch (error) {
        alert("Error cargando tareas");
    }
});

updateUI();