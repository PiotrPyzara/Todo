// client/js/main.js
const token = localStorage.getItem("token"); // Pobieramy token JWT z localStorage

if (!token) {
  window.location.href = "/login.html";
}

const taskList = document.getElementById("taskList");
const form = document.getElementById("taskForm");

async function fetchTasks() {
  const res = await fetch("/api/tasks", {
    headers: { Authorization: `Bearer ${token}` },
  });
  const tasks = await res.json();
  taskList.innerHTML = "";
  tasks.forEach((t) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div style="">
        <strong>${t.title}</strong>
        <span class="desc">${t.description ? t.description : ""}</span>
      </div>
      <button onclick="deleteTask('${t._id}')">Usuń</button>
    `;
    taskList.appendChild(li);
  });
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;

  await fetch("/api/tasks", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ title, description }),
  });

  form.reset();
  fetchTasks();
});

async function deleteTask(id) {
  await fetch(`/api/tasks/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  fetchTasks();
}

document.getElementById("logoutBtn").addEventListener("click", () => {
  localStorage.removeItem("token");
  window.location.href = "/login.html";
});

fetchTasks();
