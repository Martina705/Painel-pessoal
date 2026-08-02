(function () {
  "use strict";

  const TASKS_KEY = "painel-pessoal:tasks";
  const NOTES_KEY = "painel-pessoal:notes";
  const LINKS_KEY = "painel-pessoal:links";

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  // ---------- Tasks ----------

  let tasks = loadJSON(TASKS_KEY, []);

  const taskForm = document.getElementById("task-form");
  const taskInput = document.getElementById("task-input");
  const taskList = document.getElementById("task-list");

  function renderTasks() {
    taskList.innerHTML = "";

    if (tasks.length === 0) {
      const li = document.createElement("li");
      li.className = "empty-hint";
      li.textContent = "Nenhuma tarefa ainda. Adicione uma acima.";
      taskList.appendChild(li);
      return;
    }

    tasks.forEach((task) => {
      const li = document.createElement("li");
      li.className = "task-item" + (task.done ? " done" : "");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "task-checkbox";
      checkbox.checked = task.done;
      checkbox.setAttribute("aria-label", "Concluir tarefa");
      checkbox.addEventListener("change", () => toggleTask(task.id));

      const text = document.createElement("span");
      text.className = "task-text";
      text.textContent = task.text;
      text.addEventListener("click", () => toggleTask(task.id));

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-btn";
      removeBtn.innerHTML = "&times;";
      removeBtn.setAttribute("aria-label", "Remover tarefa");
      removeBtn.addEventListener("click", () => removeTask(task.id));

      li.appendChild(checkbox);
      li.appendChild(text);
      li.appendChild(removeBtn);
      taskList.appendChild(li);
    });
  }

  function addTask(text) {
    tasks.push({ id: uid(), text: text, done: false });
    saveJSON(TASKS_KEY, tasks);
    renderTasks();
  }

  function toggleTask(id) {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      task.done = !task.done;
      saveJSON(TASKS_KEY, tasks);
      renderTasks();
    }
  }

  function removeTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    saveJSON(TASKS_KEY, tasks);
    renderTasks();
  }

  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const value = taskInput.value.trim();
    if (!value) return;
    addTask(value);
    taskInput.value = "";
    taskInput.focus();
  });

  renderTasks();

  // ---------- Notes ----------

  const notesArea = document.getElementById("notes-area");
  const notesStatus = document.getElementById("notes-status");
  let notesTimer = null;

  notesArea.value = loadJSON(NOTES_KEY, "");

  notesArea.addEventListener("input", () => {
    notesStatus.textContent = "Salvando...";
    clearTimeout(notesTimer);
    notesTimer = setTimeout(() => {
      saveJSON(NOTES_KEY, notesArea.value);
      notesStatus.textContent = "Salvo";
      setTimeout(() => {
        notesStatus.textContent = "";
      }, 1500);
    }, 400);
  });

  // ---------- Links ----------

  let links = loadJSON(LINKS_KEY, []);

  const linkForm = document.getElementById("link-form");
  const linkTitleInput = document.getElementById("link-title-input");
  const linkUrlInput = document.getElementById("link-url-input");
  const linkList = document.getElementById("link-list");

  function normalizeUrl(url) {
    if (!/^https?:\/\//i.test(url)) {
      return "https://" + url;
    }
    return url;
  }

  function renderLinks() {
    linkList.innerHTML = "";

    if (links.length === 0) {
      const li = document.createElement("li");
      li.className = "empty-hint";
      li.textContent = "Nenhum link ainda. Adicione um acima.";
      linkList.appendChild(li);
      return;
    }

    links.forEach((link) => {
      const li = document.createElement("li");
      li.className = "link-item";

      const a = document.createElement("a");
      a.href = link.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = link.title;

      const small = document.createElement("span");
      small.className = "link-url";
      small.textContent = link.url;
      a.appendChild(document.createElement("br"));
      a.appendChild(small);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-btn";
      removeBtn.innerHTML = "&times;";
      removeBtn.setAttribute("aria-label", "Remover link");
      removeBtn.addEventListener("click", () => removeLink(link.id));

      li.appendChild(a);
      li.appendChild(removeBtn);
      linkList.appendChild(li);
    });
  }

  function addLink(title, url) {
    links.push({ id: uid(), title: title, url: normalizeUrl(url) });
    saveJSON(LINKS_KEY, links);
    renderLinks();
  }

  function removeLink(id) {
    links = links.filter((l) => l.id !== id);
    saveJSON(LINKS_KEY, links);
    renderLinks();
  }

  linkForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = linkTitleInput.value.trim();
    const url = linkUrlInput.value.trim();
    if (!title || !url) return;
    addLink(title, url);
    linkTitleInput.value = "";
    linkUrlInput.value = "";
    linkTitleInput.focus();
  });

  renderLinks();
})();
