// ===== LOCAL STORAGE =====
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const list = document.getElementById("taskList");
const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");

// Save
const saveTasks = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

// Render
const renderTasks = () => {
  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");

    li.className = task.completed ? "done" : "";

    li.innerHTML = `
      <span>${task.title}</span>
      <div>
        <button data-id="${task.id}" class="toggle">✔</button>
        <button data-id="${task.id}" class="delete">❌</button>
      </div>
    `;

    list.appendChild(li);
  });
};

// Add Task
addBtn.addEventListener("click", () => {
  if (!input.value.trim()) return;

  tasks.push({
    id: Date.now(),
    title: input.value,
    completed: false
  });

  input.value = "";
  saveTasks();
  renderTasks();
});

// Enter key support
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addBtn.click();
});

// Event Delegation (Toggle/Delete)
list.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);

  if (e.target.classList.contains("toggle")) {
    tasks = tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
  }

  if (e.target.classList.contains("delete")) {
    tasks = tasks.filter(task => task.id !== id);
  }

  saveTasks();
  renderTasks();
});

// ===== FETCH API (Quotes) =====
const quoteEl = document.getElementById("quote");
const refreshBtn = document.getElementById("refreshQuote");

const fetchQuote = async () => {
  try {
    quoteEl.textContent = "Loading...";

    const res = await fetch("https://dummyjson.com/quotes/random");

    if (!res.ok) throw new Error("Error fetching quote");

    const data = await res.json();

    quoteEl.textContent = `"${data.quote}" — ${data.author}`;

  } catch (error) {
    quoteEl.textContent = "Failed to load quote.";
    console.error(error);
  }
};

// Refresh button
refreshBtn.addEventListener("click", fetchQuote);


// ===== INIT =====
renderTasks();
fetchQuote();