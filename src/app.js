// src/app.js
import express from "express";
import {
  getAllTasks,
  createTask,
  getTaskById,
  deleteTask,
} from "./tasks.js";

const app = express();
app.use(express.json());

app.get("/tasks", (req, res) => {
  res.json(getAllTasks());
});

app.post("/tasks", (req, res) => {
  const task = createTask(req.body.title);
  res.status(201).json(task);
});

app.get("/tasks/:id", (req, res) => {
  const task = getTaskById(Number(req.params.id));
  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

app.delete("/tasks/:id", (req, res) => {
  const removed = deleteTask(Number(req.params.id));
  if (!removed) return res.status(404).json({ error: "Task not found" });
  res.status(204).send();
});

export default app;