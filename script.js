// ELEMENTS
const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const tasksBox = document.getElementById("tasks");
const empty = document.getElementById("empty");

const statTotal = document.getElementById("stat-total");
const statDone  = document.getElementById("stat-done");
const statLeft  = document.getElementById("stat-left");

const clearDone = document.getElementById("clear-done");
const clearAll  = document.getElementById("clear-all");
const sortBtn   = document.getElementById("sort-btn");
const compact   = document.getElementById("compact");

// LOAD SAVED TASKS
let todos = JSON.parse(localStorage.getItem("cuteTodos") || "[]");

render();

// EVENTS
addBtn.addEventListener("click", addTodo);
input.addEventListener("keydown", e => { if (e.key === "Enter") addTodo(); });

clearDone.addEventListener("click", () => {
  todos = todos.filter(t => !t.done);
  saveAndRender();
});

clearAll.addEventListener("click", () => {
  if (confirm("Delete all tasks?")) {
    todos = [];
    saveAndRender();
  }
});

sortBtn.addEventListener("click", () => {
  todos.sort((a, b) => a.done - b.done);
  saveAndRender();
});

compact.addEventListener("change", () => {
  document.body.classList.toggle("compact", compact.checked);
});

// ADD TASK
function addTodo() {
  let text = input.value.trim();
  if (!text) return;

  todos.push({
    id: Date.now(),
    text,
    done: false
  });

  input.value = "";
  saveAndRender();
}

// RENDER UI
function render() {
  tasksBox.innerHTML = "";

  empty.style.display = todos.length === 0 ? "block" : "none";

  todos.forEach(t => {
    const item = document.createElement("div");
    item.className = "task" + (t.done ? " done" : "");

    // checkbox
    const chk = document.createElement("input");
    chk.type = "checkbox";
    chk.checked = t.done;
    chk.addEventListener("change", () => {
      t.done = chk.checked;
      saveAndRender();
    });

    // text
    const text = document.createElement("div");
    text.className = "text";
    text.textContent = t.text;

    // delete
    const del = document.createElement("button");
    del.textContent = "🗑️";
    del.className = "del-btn";
    del.addEventListener("click", () => {
      todos = todos.filter(x => x.id !== t.id);
      saveAndRender();
    });

    // long press delete
    let timer;
    item.onpointerdown = () => timer = setTimeout(() => del.click(), 650);
    item.onpointerup = item.onpointerleave = () => clearTimeout(timer);

    // assemble
    const right = document.createElement("div");
    right.className = "actions";
    right.appendChild(del);

    item.appendChild(chk);
    item.appendChild(text);
    item.appendChild(right);

    tasksBox.appendChild(item);
  });

  updateStats();
}

// UPDATE STATS
function updateStats() {
  statTotal.textContent = todos.length;
  statDone.textContent  = todos.filter(t => t.done).length;
  statLeft.textContent  = todos.filter(t => !t.done).length;
}

// SAVE
function saveAndRender() {
  localStorage.setItem("cuteTodos", JSON.stringify(todos));
  render();
}
