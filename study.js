/* ==========================
   STUDY PLANNER
========================== */

const plannerForm = document.getElementById("plannerForm");
const plannerTaskList = document.getElementById("plannerTaskList");

let plannerTasks = [];
let plannerEditingId = null;
let plannerFilter = "all";
let plannerStorageKey = "";

/* Local Date */

function getPlannerDate(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

/* Student-wise Storage */

function getPlannerStorageKey() {
    const student = localStorage.getItem("smartHubCurrentStudent");

    return `smartHubPlannerTasks_${student || "guest"}`;
}

function loadPlannerTasks() {
    plannerStorageKey = getPlannerStorageKey();

    try {
        const saved = JSON.parse(
            localStorage.getItem(plannerStorageKey) || "[]"
        );

        plannerTasks = Array.isArray(saved) ? saved : [];
    } catch {
        plannerTasks = [];
    }

    plannerFilter = "all";
    document.getElementById("plannerView").value = "all";

    document.querySelectorAll(".planner-filter").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.filter === "all");
    });

    resetPlannerForm();
    renderPlannerTasks();
}

function savePlannerTasks() {
    localStorage.setItem(
        plannerStorageKey,
        JSON.stringify(plannerTasks)
    );
}

/* Format Date */

function formatPlannerDate(date) {
    return new Date(`${date}T00:00:00`).toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );
}

/* Format Time */

function formatPlannerTime(time) {
    const [hours, minutes] = time.split(":").map(Number);

    const period = hours >= 12 ? "PM" : "AM";
    const hour = hours % 12 || 12;

    return `${hour}:${String(minutes).padStart(2, "0")} ${period}`;
}

/* Escape User Input */

function escapePlannerHTML(value) {
    const element = document.createElement("div");
    element.textContent = String(value);
    return element.innerHTML;
}

/* Add or Update Task */

plannerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const title = document.getElementById("plannerTitle").value.trim();

    if (!title) return;

    const task = {
        id: plannerEditingId || crypto.randomUUID(),

        title: title,

        subject: document.getElementById("plannerSubject").value,

        date: document.getElementById("plannerDate").value,

        duration: Number(
            document.getElementById("plannerDuration").value
        ),

        priority: document.getElementById("plannerPriority").value,

        time: document.getElementById("plannerTime").value,

        notes: document.getElementById("plannerNotes").value.trim(),

        completed: false
    };

    if (plannerEditingId) {

        const index = plannerTasks.findIndex(
            item => item.id === plannerEditingId
        );

        if (index !== -1) {
            task.completed = plannerTasks[index].completed;
            plannerTasks[index] = task;
        }

    } else {

        plannerTasks.push(task);

    }

    savePlannerTasks();
    resetPlannerForm();
    renderPlannerTasks();
});

/* Reset Form */

function resetPlannerForm() {
    plannerForm.reset();

    plannerEditingId = null;

    document.getElementById("plannerDate").value =
        getPlannerDate();

    document.getElementById("plannerTime").value = "16:00";

    document.getElementById("savePlannerTask").textContent =
        "+ Add Study Task";

    document.getElementById("cancelPlannerEdit").hidden = true;
}

/* Edit Task */

function editPlannerTask(id) {
    const task = plannerTasks.find(item => item.id === id);

    if (!task) return;

    plannerEditingId = id;

    document.getElementById("plannerTitle").value = task.title;
    document.getElementById("plannerSubject").value = task.subject;
    document.getElementById("plannerDate").value = task.date;
    document.getElementById("plannerDuration").value = task.duration;
    document.getElementById("plannerPriority").value = task.priority;
    document.getElementById("plannerTime").value = task.time;
    document.getElementById("plannerNotes").value = task.notes;

    document.getElementById("savePlannerTask").textContent =
        "✓ Update Task";

    document.getElementById("cancelPlannerEdit").hidden = false;

    plannerForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    document.getElementById("plannerTitle").focus();
}

/* Cancel Edit */

document.getElementById("cancelPlannerEdit")
    .addEventListener("click", resetPlannerForm);

/* Delete Task */

function deletePlannerTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    plannerTasks = plannerTasks.filter(task => task.id !== id);

    if (plannerEditingId === id) {
        resetPlannerForm();
    }

    savePlannerTasks();
    renderPlannerTasks();
}

/* Complete Task */

function togglePlannerTask(id) {
    const task = plannerTasks.find(item => item.id === id);

    if (!task) return;

    task.completed = !task.completed;

    savePlannerTasks();
    renderPlannerTasks();
}

/* Update Statistics */

function updatePlannerStats() {
    const total = plannerTasks.length;

    const completed = plannerTasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    const totalMinutes = plannerTasks.reduce(
        (sum, task) => sum + Number(task.duration),
        0
    );

    const percentage = total
        ? Math.round((completed / total) * 100)
        : 0;

    document.getElementById("plannerTotal").textContent = total;

    document.getElementById("plannerCompleted").textContent =
        completed;

    document.getElementById("plannerPending").textContent =
        pending;

    document.getElementById("plannerHours").textContent =
        totalMinutes >= 60
            ? `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`
            : `${totalMinutes} min`;

    document.getElementById("plannerPercentage").textContent =
        `${percentage}%`;

    document.getElementById("plannerProgressBar").style.width =
        `${percentage}%`;
}

/* Render Tasks */

function renderPlannerTasks() {
    const view = document.getElementById("plannerView").value;

    const today = getPlannerDate();

    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 6);

    const weekEnd = getPlannerDate(endDate);

    let filteredTasks = plannerTasks.filter(task => {

        const matchesStatus =
            plannerFilter === "all" ||
            (plannerFilter === "completed" && task.completed) ||
            (plannerFilter === "pending" && !task.completed);

        let matchesDate = true;

        if (view === "today") {
            matchesDate = task.date === today;
        }

        if (view === "week") {
            matchesDate =
                task.date >= today && task.date <= weekEnd;
        }

        return matchesStatus && matchesDate;
    });

    filteredTasks.sort((a, b) =>
        `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`)
    );

    if (filteredTasks.length === 0) {

        plannerTaskList.innerHTML = `
            <div class="planner-empty">
                <span>📅</span>
                <h3>No Study Tasks Found</h3>
                <p>Add a task or change the selected filters.</p>
            </div>
        `;

        updatePlannerStats();
        return;
    }

    plannerTaskList.innerHTML = filteredTasks.map(task => `
        <article class="planner-task
            ${task.completed ? "is-completed" : ""}">

            <div class="planner-task-top">

                <h4>${escapePlannerHTML(task.title)}</h4>

                <span class="planner-tag
                    ${task.priority.toLowerCase()}">
                    ${task.priority} Priority
                </span>

            </div>

            <div class="planner-task-meta">

                <span class="planner-tag">
                    📖 ${escapePlannerHTML(task.subject)}
                </span>

                <span class="planner-tag">
                    📅 ${formatPlannerDate(task.date)}
                </span>

                <span class="planner-tag">
                    🕒 ${formatPlannerTime(task.time)}
                </span>

                <span class="planner-tag">
                    ⏱️ ${task.duration} min
                </span>

                <span class="planner-tag ${task.completed ? "done" : ""}">
                    ${task.completed ? "✓ Completed" : "Pending"}
                </span>

            </div>

            ${task.notes ? `
                <p class="planner-task-notes">
                    ${escapePlannerHTML(task.notes)}
                </p>
            ` : ""}

            <div class="planner-task-actions">

                <button class="planner-task-btn"
                    data-action="toggle"
                    data-id="${task.id}">
                    ${task.completed ? "↻ Undo" : "✓ Complete"}
                </button>

                <button class="planner-task-btn"
                    data-action="edit"
                    data-id="${task.id}">
                    ✏️ Edit
                </button>

                <button class="planner-task-btn delete"
                    data-action="delete"
                    data-id="${task.id}">
                    🗑 Delete
                </button>

            </div>

        </article>
    `).join("");

    updatePlannerStats();
}

/* Task Actions */

plannerTaskList.addEventListener("click", function(event) {
    const button = event.target.closest("[data-action]");

    if (!button) return;

    const id = button.dataset.id;
    const action = button.dataset.action;

    if (action === "toggle") togglePlannerTask(id);
    if (action === "edit") editPlannerTask(id);
    if (action === "delete") deletePlannerTask(id);
});

/* Status Filters */

document.querySelectorAll(".planner-filter").forEach(button => {

    button.addEventListener("click", function() {

        document.querySelectorAll(".planner-filter")
            .forEach(btn => btn.classList.remove("active"));

        this.classList.add("active");

        plannerFilter = this.dataset.filter;

        renderPlannerTasks();
    });

});

/* Date Filter */

document.getElementById("plannerView")
    .addEventListener("change", renderPlannerTasks);

/* Initialize */

loadPlannerTasks();