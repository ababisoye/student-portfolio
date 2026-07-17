// =========================================================
// planner.js — Academic Planner task management system
// Demonstrates: arrays & functions, DOM manipulation,
// event handling, dynamic content updates, localStorage
// =========================================================

const STORAGE_KEY = 'academicPlannerTasks';

// ---- state: an array of task objects ----
let tasks = [];
let currentFilter = 'all';

// ---- DOM references ----
const taskForm      = document.getElementById('taskForm');
const taskTitleEl   = document.getElementById('taskTitle');
const taskDueEl     = document.getElementById('taskDue');
const taskPriorityEl= document.getElementById('taskPriority');
const taskListEl    = document.getElementById('taskList');
const taskSummaryEl = document.getElementById('taskSummary');
const filterButtons = document.querySelectorAll('.filter-tabs button');
const clearBtn      = document.getElementById('clearCompleted');

// Guard: only run planner logic on the planner page
if (taskForm) {
  loadTasks();
  render();

  taskForm.addEventListener('submit', handleAddTask);
  clearBtn.addEventListener('click', clearCompleted);
  filterButtons.forEach(btn => btn.addEventListener('click', () => setFilter(btn)));
}

// ---- persistence ----
function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    tasks = raw ? JSON.parse(raw) : seedTasks();
  } catch (e) {
    console.warn('Could not read saved tasks, starting fresh.', e);
    tasks = seedTasks();
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (e) {
    console.warn('Could not save tasks to this browser.', e);
  }
}

// a couple of example tasks so the planner isn't empty on first load
function seedTasks() {
  return [
    { id: crypto.randomUUID(), title: 'Complete VPC + subnet lab', due: '', priority: 'high', done: false },
    { id: crypto.randomUUID(), title: 'Push Terraform module to GitHub', due: '', priority: 'medium', done: true }
  ];
}

// ---- core actions ----
function handleAddTask(e) {
  e.preventDefault();
  const title = taskTitleEl.value.trim();
  if (!title) {
    taskTitleEl.focus();
    return;
  }

  const newTask = {
    id: crypto.randomUUID(),
    title,
    due: taskDueEl.value,
    priority: taskPriorityEl.value,
    done: false
  };

  tasks.push(newTask); // arrays
  saveTasks();
  render();

  taskForm.reset();
  taskPriorityEl.value = 'medium';
  taskTitleEl.focus();
}

function toggleTask(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, done: !t.done } : t);
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter(t => t.id !== id);
  saveTasks();
  render();
}

function clearCompleted() {
  tasks = tasks.filter(t => !t.done);
  saveTasks();
  render();
}

function setFilter(button) {
  filterButtons.forEach(b => b.classList.remove('active'));
  button.classList.add('active');
  currentFilter = button.dataset.filter;
  render();
}

// ---- derived data ----
function getVisibleTasks() {
  if (currentFilter === 'active') return tasks.filter(t => !t.done);
  if (currentFilter === 'completed') return tasks.filter(t => t.done);
  return tasks;
}

function formatDue(dateStr) {
  if (!dateStr) return 'No due date';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

// ---- rendering (DOM manipulation) ----
function render() {
  const visible = getVisibleTasks();
  taskListEl.innerHTML = '';

  if (visible.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.textContent = currentFilter === 'completed'
      ? 'Nothing completed yet — check a task off when you finish it.'
      : 'No tasks here. Add one above to get started.';
    taskListEl.appendChild(empty);
  } else {
    visible.forEach(task => taskListEl.appendChild(buildTaskNode(task)));
  }

  const total = tasks.length;
  const completed = tasks.filter(t => t.done).length;
  taskSummaryEl.textContent = `${completed}/${total} completed`;
}

function buildTaskNode(task) {
  const row = document.createElement('div');
  row.className = 'task' + (task.done ? ' done' : '');

  const check = document.createElement('button');
  check.className = 'task-check';
  check.setAttribute('aria-label', task.done ? 'Mark as not done' : 'Mark as done');
  check.textContent = task.done ? '✓' : '';
  check.addEventListener('click', () => toggleTask(task.id));

  const main = document.createElement('div');
  main.className = 'task-main';

  const title = document.createElement('div');
  title.className = 'task-title';
  title.textContent = task.title;

  const meta = document.createElement('div');
  meta.className = 'task-meta';
  meta.innerHTML = `<span class="priority ${task.priority}">${task.priority}</span>${formatDue(task.due)}`;

  main.appendChild(title);
  main.appendChild(meta);

  const del = document.createElement('button');
  del.className = 'task-delete';
  del.setAttribute('aria-label', `Delete "${task.title}"`);
  del.textContent = '✕';
  del.addEventListener('click', () => deleteTask(task.id));

  row.appendChild(check);
  row.appendChild(main);
  row.appendChild(del);
  return row;
}
