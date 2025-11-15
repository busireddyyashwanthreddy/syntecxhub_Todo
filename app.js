let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function updateDateTime() {
  const now = new Date();
  const options = {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  };
  const dateStr = now.toLocaleDateString("en-US", options);
  const timeStr = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  document.getElementById("dateTime").textContent = `${dateStr} ${timeStr}`;
}

function generateWeekDays() {
  const weekDaysContainer = document.getElementById("weekDays");
  const today = new Date();
  const currentDay = today.getDay();
  const days = ["s", "m", "t", "w", "t", "f", "s"];

  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - currentDay);

  weekDaysContainer.innerHTML = "";

  for (let i = 0; i < 7; i++) {
    const date = new Date(startOfWeek);
    date.setDate(startOfWeek.getDate() + i);

    const dayDiv = document.createElement("div");
    dayDiv.className = `day ${i === currentDay ? "active" : ""}`;
    dayDiv.innerHTML = `
                    <span class="day-name">${days[i]}</span>
                    <span class="day-number">${date.getDate()}</span>
                `;
    weekDaysContainer.appendChild(dayDiv);
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (text === "") return;

  const now = new Date();
  const time = now.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const task = {
    id: Date.now(),
    text: text,
    time: time,
    completed: false,
  };

  tasks.push(task);
  saveTasks();
  renderTasks();
  input.value = "";
}

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks();
    renderTasks();
  }
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  renderTasks();
}

function renderTasks() {
  const taskList = document.getElementById("taskList");

  if (tasks.length === 0) {
    taskList.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-state-icon">📝</div>
                        <p>No tasks yet. Add one to get started!</p>
                    </div>
                `;
    return;
  }

  taskList.innerHTML = tasks
    .map(
      (task) => `
                <div class="task-item">
                    <div class="checkbox ${
                      task.completed ? "checked" : ""
                    }" onclick="toggleTask(${task.id})"></div>
                    <div class="task-content">
                        <span class="task-text ${
                          task.completed ? "completed" : ""
                        }">${task.text}</span>
                        <span class="task-time">${task.time}</span>
                    </div>
                    <button class="delete-btn" onclick="deleteTask(${
                      task.id
                    })">🗑️</button>
                </div>
            `
    )
    .join("");
}

document.getElementById("taskInput").addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

updateDateTime();
generateWeekDays();
renderTasks();
setInterval(updateDateTime, 60000);
