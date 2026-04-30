// Store selected status (default)
let selectedStatus = "Pending";

// Set status from UI buttons
function setStatus(status, btn) {
    selectedStatus = status;

    document.querySelectorAll(".status-btn").forEach(b => {
        b.classList.remove("active");
    });

    btn.classList.add("active");
}

// Fetch and display tasks
async function fetchTasks() {
    const res = await fetch("/tasks");
    const tasks = await res.json();

    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "task-card";

        div.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description || "No description"}</p>

            <div class="status-badge ${task.status.toLowerCase()}">
                ${task.status}
            </div>

            <div class="task-actions">
                <button onclick="updateStatus('${task._id}', 'Pending')">Pending</button>
                <button onclick="updateStatus('${task._id}', 'Working')">Working</button>
                <button onclick="updateStatus('${task._id}', 'Done')">Done</button>
                <button class="delete-btn" onclick="deleteTask('${task._id}')">Delete</button>
            </div>
        `;

        list.appendChild(div);
    });
}

// Add new task
async function addTask() {
    const title = document.getElementById("taskInput").value;
    const description = document.getElementById("descInput").value;

    if (!title.trim()) {
        alert("Task title required");
        return;
    }

    await fetch("/tasks", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            title,
            description,
            status: selectedStatus
        })
    });

    // Clear inputs
    document.getElementById("taskInput").value = "";
    document.getElementById("descInput").value = "";

    // Reset status to default
    selectedStatus = "Pending";
    document.querySelectorAll(".status-btn").forEach(b => {
        b.classList.remove("active");
    });
    document.querySelector(".status-btn").classList.add("active");

    fetchTasks();
}

// Update task status
async function updateStatus(id, status) {
    await fetch(`/tasks/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ status })
    });

    fetchTasks();
}

// Delete task
async function deleteTask(id) {
    await fetch(`/tasks/${id}`, {
        method: "DELETE"
    });

    fetchTasks();
}

// Load tasks on page load
fetchTasks();