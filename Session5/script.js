const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

const totalCount = document.getElementById("totalCount");
const activeCount = document.getElementById("activeCount");
const completedCount = document.getElementById("completedCount");

const emptyMessage = document.getElementById("emptyMessage");

const filters = document.querySelectorAll(".filter");

let taskCount = 0;
let activeCountValue = 0;
let completedCountValue = 0;

let currentFilter = "all";

/* =========================
   ADD TASK
========================= */

addBtn.addEventListener("click", () => {
  const taskText = input.value.trim();

  if (taskText === "") {
    return;
  }

  // Update counters

  taskCount++;
  activeCountValue++;

  totalCount.textContent = taskCount;
  activeCount.textContent = activeCountValue;

  // Create task

  const li = document.createElement("li");

  li.classList.add("task-item");

  // Create task text

  const span = document.createElement("span");

  span.classList.add("task-text");

  span.textContent = taskText;

  // Create delete button

  const deleteBtn = document.createElement("button");

  deleteBtn.classList.add("delete-btn");

  deleteBtn.textContent = "Delete";

  // Attach elements

  li.append(span, deleteBtn);

  taskList.append(li);

  // Mark complete

  span.addEventListener("click", () => {
    const wasCompleted = li.classList.contains("done");

    li.classList.toggle("done");

    if (wasCompleted) {
      completedCountValue--;
      activeCountValue++;
    } else {
      completedCountValue++;
      activeCountValue--;
    }

    completedCount.textContent = completedCountValue;

    activeCount.textContent = activeCountValue;

    updateFilter();
  });

  // Delete task

  deleteBtn.addEventListener("click", () => {
    const isCompleted = li.classList.contains("done");

    li.remove();

    taskCount--;

    if (isCompleted) {
      completedCountValue--;
    } else {
      activeCountValue--;
    }

    totalCount.textContent = taskCount;

    activeCount.textContent = activeCountValue;

    completedCount.textContent = completedCountValue;

    if (taskCount === 0) {
      emptyMessage.style.display = "block";
    }

    updateFilter();
  });

  // Clear input

  input.value = "";

  // Hide empty message

  emptyMessage.style.display = "none";
});

/* =========================
   FILTERS
========================= */

filters.forEach((filter) => {
  filter.addEventListener("click", () => {
    currentFilter = filter.dataset.filter;

    filters.forEach((button) => {
      button.classList.remove("active");
    });

    filter.classList.add("active");

    updateFilter();
  });
});

/* =========================
   UPDATE FILTER
========================= */

function updateFilter() {
  const tasks = document.querySelectorAll(".task-item");

  tasks.forEach((task) => {
    const isCompleted = task.classList.contains("done");

    if (currentFilter === "all") {
      task.style.display = "flex";
    } else if (currentFilter === "completed") {
      task.style.display = isCompleted ? "flex" : "none";
    } else if (currentFilter === "active") {
      task.style.display = isCompleted ? "none" : "flex";
    }
  });
}
