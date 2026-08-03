(() => {
  "use strict";

  const STORAGE_KEYS = {
    tasks: "painel-tasks",
    notes: "painel-notes",
    links: "painel-links",
  };

  const escapeHtml = (str) =>
    str.replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]));

  const load = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  };

  const save = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
  };

  // ---------- Tarefas ----------
  const taskForm = document.getElementById("task-form");
  const taskInput = document.getElementById("task-input");
  const taskList = document.getElementById("task-list");
  const taskEmpty = document.getElementById("task-empty");

  let tasks = load(STORAGE_KEYS.tasks, []);

  function renderTasks() {
    taskList.innerHTML = "";
    taskEmpty.style.display = tasks.length ? "none" : "block";

    tasks.forEach((task) => {
      const li = document.createElement("li");
      li.className = "list-item task-item" + (task.done ? " done" : "");
      li.dataset.id = task.id;
      li.innerHTML = `
        <input type="checkbox" class="task-checkbox" ${task.done ? "checked" : ""} aria-label="Marcar como concluída">
        <span class="item-text">${escapeHtml(task.text)}</span>
        <button type="button" class="btn-icon task-remove" aria-label="Remover tarefa">&times;</button>
      `;
      taskList.appendChild(li);
    });
  }

  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = taskInput.value.trim();
    if (!text) return;
    tasks.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2), text, done: false });
    save(STORAGE_KEYS.tasks, tasks);
    taskInput.value = "";
    renderTasks();
    taskInput.focus();
  });

  taskList.addEventListener("click", (e) => {
    const li = e.target.closest(".task-item");
    if (!li) return;
    const id = li.dataset.id;

    if (e.target.classList.contains("task-remove")) {
      tasks = tasks.filter((t) => t.id !== id);
      save(STORAGE_KEYS.tasks, tasks);
      renderTasks();
    } else if (e.target.classList.contains("task-checkbox")) {
      const task = tasks.find((t) => t.id === id);
      if (task) {
        task.done = e.target.checked;
        save(STORAGE_KEYS.tasks, tasks);
        renderTasks();
      }
    }
  });

  renderTasks();

  // ---------- Notas ----------
  const notesArea = document.getElementById("notes-area");
  const notesStatus = document.getElementById("notes-status");
  const notesClear = document.getElementById("notes-clear");

  notesArea.value = load(STORAGE_KEYS.notes, "");

  let notesTimer = null;
  notesArea.addEventListener("input", () => {
    notesStatus.textContent = "Salvando...";
    clearTimeout(notesTimer);
    notesTimer = setTimeout(() => {
      save(STORAGE_KEYS.notes, notesArea.value);
      notesStatus.textContent = "Salvo";
    }, 400);
  });

  notesClear.addEventListener("click", () => {
    if (!notesArea.value.trim() || confirm("Limpar todas as notas?")) {
      notesArea.value = "";
      save(STORAGE_KEYS.notes, "");
      notesStatus.textContent = "Salvo";
    }
  });

  // ---------- Links ----------
  const linkForm = document.getElementById("link-form");
  const linkNameInput = document.getElementById("link-name");
  const linkUrlInput = document.getElementById("link-url");
  const linkList = document.getElementById("link-list");
  const linkEmpty = document.getElementById("link-empty");

  let links = load(STORAGE_KEYS.links, []);

  function normalizeUrl(url) {
    if (!/^https?:\/\//i.test(url)) {
      return "https://" + url;
    }
    return url;
  }

  function renderLinks() {
    linkList.innerHTML = "";
    linkEmpty.style.display = links.length ? "none" : "block";

    links.forEach((link) => {
      const li = document.createElement("li");
      li.className = "list-item link-item";
      li.dataset.id = link.id;
      li.innerHTML = `
        <div class="link-text-wrap">
          <a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.name)}</a>
          <span class="link-url">${escapeHtml(link.url)}</span>
        </div>
        <button type="button" class="btn-icon link-remove" aria-label="Remover link">&times;</button>
      `;
      linkList.appendChild(li);
    });
  }

  linkForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = linkNameInput.value.trim();
    const url = linkUrlInput.value.trim();
    if (!name || !url) return;
    links.push({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2),
      name,
      url: normalizeUrl(url),
    });
    save(STORAGE_KEYS.links, links);
    linkNameInput.value = "";
    linkUrlInput.value = "";
    renderLinks();
    linkNameInput.focus();
  });

  linkList.addEventListener("click", (e) => {
    if (!e.target.classList.contains("link-remove")) return;
    const li = e.target.closest(".link-item");
    const id = li.dataset.id;
    links = links.filter((l) => l.id !== id);
    save(STORAGE_KEYS.links, links);
    renderLinks();
  });

  renderLinks();
})();
