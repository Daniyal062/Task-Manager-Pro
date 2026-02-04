/**
 * PROFESSIONAL TASK MANAGER
 * Features: LocalStorage, Objects, Timestamps, Animations, Filters, Clear All
 */

const inputField = document.getElementById("input-task");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("taskList");
const clearAllBtn = document.getElementById("clear-all-btn");

// 1. STARTUP: Load data from memory
document.addEventListener("DOMContentLoaded", loadTasks);

// 2. CREATE: Add a new task object
addBtn.addEventListener("click", () => {
    const text = inputField.value.trim();
    if (text !== "") {
        const taskObj = {
            id: Date.now(), // Unique ID for each task
            text: text,
            completed: false,
            timestamp: new Date().toLocaleString()
        };
        
        createTaskElement(taskObj);
        saveTasks();
        inputField.value = "";
    }
});

// 3. UI HELPER: Build the task element
function createTaskElement(taskObj) {
    const li = document.createElement("li");
    li.className = `task-item ${taskObj.completed ? 'completed' : ''}`;
    
    li.innerHTML = `
        <strong>${taskObj.text}</strong>
        <small>Added: ${taskObj.timestamp}</small>
    `;

    taskList.appendChild(li);
    checkEmptyState();
}

// 4. ACTION: Toggle Complete or Remove with Animation
taskList.addEventListener("click", (event) => {
    const li = event.target.closest("li");
    if (!li) return;

    // Toggle the completed class
    li.classList.toggle("completed");
    saveTasks();

    // If it's completed, we remove it after a delay for effect
    if (li.classList.contains("completed")) {
        setTimeout(() => {
            li.classList.add("removing");
            li.addEventListener("animationend", () => {
                li.remove();
                saveTasks();
                checkEmptyState();
            });
        }, 800);
    }
});

// 5. CLEAR ALL: Wipe everything
clearAllBtn.addEventListener("click", () => {
    if (taskList.children.length > 0 && confirm("Delete all tasks?")) {
        const items = document.querySelectorAll(".task-item");
        items.forEach(item => item.classList.add("removing"));

        setTimeout(() => {
            taskList.innerHTML = "";
            localStorage.removeItem("myPortfolioTasks");
            checkEmptyState();
        }, 300);
    }
});

// 6. FILTER: Show/Hide based on status
function filterTasks(type) {
    const items = document.querySelectorAll(".task-item");
    items.forEach(li => {
        switch(type) {
            case 'all': li.style.display = "flex"; break;
            case 'active': li.style.display = li.classList.contains("completed") ? "none" : "flex"; break;
            case 'completed': li.style.display = li.classList.contains("completed") ? "flex" : "none"; break;
        }
    });
}

// 7. MEMORY: LocalStorage Logic
function saveTasks() {
    const tasks = [];
    document.querySelectorAll(".task-item").forEach(li => {
        tasks.push({
            text: li.querySelector("strong").textContent,
            timestamp: li.querySelector("small").textContent.replace("Added: ", ""),
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("myPortfolioTasks", JSON.stringify(tasks));
}

function loadTasks() {
    const saved = localStorage.getItem("myPortfolioTasks");
    if (saved) {
        const tasks = JSON.parse(saved);
        tasks.forEach(task => createTaskElement(task));
    }
    checkEmptyState();
}

// 8. UX: Empty State Message
function checkEmptyState() {
    const existingMsg = document.getElementById("empty-msg");
    if (taskList.children.length === 0) {
        if (!existingMsg) {
            const msg = document.createElement("p");
            msg.id = "empty-msg";
            msg.textContent = "All caught up! ☕";
            taskList.after(msg);
        }
    } else if (existingMsg) {
        existingMsg.remove();
    }
}