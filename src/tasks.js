// src/tasks.js
const tasks = [];
let nextId = 1;

function getAllTasks() {
  return tasks;
}

function createTask(title) {
  const task = { id: nextId++, title, done: false };
  tasks.push(task);
  return task;
}

function getTaskById(id) {
  return tasks.find((t) => t.id === id) || null;
}

function deleteTask(id) {
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}

function resetTasks() {
  tasks.length = 0;
  nextId = 1;
}

export { getAllTasks, createTask, getTaskById, deleteTask, resetTasks };