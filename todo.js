const form = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const pendingList = document.getElementById('pending-list');
const completedList = document.getElementById('completed-list');

let tasks = [];
let completedTasks = [];

function renderTasks() {
    pendingList.innerHTML = '';
    completedList.innerHTML = '';

    // Pending Tasks
    tasks.forEach((task, idx) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${task.text}</span>
            <span class="task-date">Added: ${task.added}</span>
            <div class="task-actions">
                <button class="complete" onclick="completeTask(${idx})">Complete</button>
                <button class="edit" onclick="editTask(${idx})">Edit</button>
                <button class="delete" onclick="deleteTask(${idx}, false)">Delete</button>
            </div>
        `;
        pendingList.appendChild(li);
    });

    // Completed Tasks
    completedTasks.forEach((task, idx) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${task.text}</span>
            <span class="task-date">Added: ${task.added} | Completed: ${task.completed}</span>
            <div class="task-actions">
                <button class="edit" onclick="editTask(${idx}, true)">Edit</button>
                <button class="delete" onclick="deleteTask(${idx}, true)">Delete</button>
            </div>
        `;
        completedList.appendChild(li);
    });
}

form.onsubmit = function(e) {
    e.preventDefault();
    const text = taskInput.value.trim();
    if (text) {
        const now = new Date();
        tasks.push({
            text,
            added: now.toLocaleString()
        });
        taskInput.value = '';
        renderTasks();
    }
};

window.completeTask = function(idx) {
    const now = new Date();
    const task = tasks[idx];
    tasks.splice(idx, 1);
    completedTasks.push({
        ...task,
        completed: now.toLocaleString()
    });
    renderTasks();
};

window.deleteTask = function(idx, isCompleted) {
    if (isCompleted) {
        completedTasks.splice(idx, 1);
    } else {
        tasks.splice(idx, 1);
    }
    renderTasks();
};

window.editTask = function(idx, isCompleted = false) {
    const arr = isCompleted ? completedTasks : tasks;
    const newText = prompt("Edit your task:", arr[idx].text);
    if (newText !== null && newText.trim() !== "") {
        arr[idx].text = newText.trim();
        renderTasks();
    }
};

renderTasks();