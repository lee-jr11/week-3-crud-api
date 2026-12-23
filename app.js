require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware to enable CORS and parse incoming JSON bodies
app.use(cors());
app.use(express.json());

// In-memory todo store
let todos = [
  { id: 1, task: "Learn Node.js", completed: false },
  { id: 2, task: "Build CRUD API", completed: false },
];
let nextId = 3;

// Helper to verify a non-empty string
function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

// Helper to find a todo by positive integer ID
function findTodoById(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return todos.find((t) => t.id === id) || null;
}

// Health check route
app.get("/", (req, res) => {
  res.status(200).send("Week 3 Todo CRUD API is running! Go to /todos");
});

// GET All - Read all todos
app.get("/todos", (req, res) => {
  res.status(200).json(todos);
});

// GET Completed - Read only completed todos (placed before /todos/:id)
app.get("/todos/completed", (req, res) => {
  const completed = todos.filter((t) => t.completed === true);
  res.status(200).json(completed);
});

// GET Active (Bonus) - Read only active/incomplete todos (placed before /todos/:id)
app.get("/todos/active", (req, res) => {
  const active = todos.filter((t) => !t.completed);
  res.status(200).json(active);
});

// GET One - Read a single todo by ID
app.get("/todos/:id", (req, res) => {
  const todo = findTodoById(req.params.id);
  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }
  res.status(200).json(todo);
});

// POST New - Create a todo (requires non-empty task field)
app.post("/todos", (req, res) => {
  const { task, completed } = req.body || {};

  if (!isNonEmptyString(task)) {
    return res.status(400).json({
      error: "The 'task' field is required and must be a non-empty string.",
    });
  }

  if (completed !== undefined && typeof completed !== "boolean") {
    return res.status(400).json({
      error: "The 'completed' field must be a boolean (true or false).",
    });
  }

  const newTodo = {
    id: nextId++,
    task: task.trim(),
    completed: completed !== undefined ? completed : false,
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// PATCH Update - Partial update for an existing todo
app.patch("/todos/:id", (req, res) => {
  const todo = findTodoById(req.params.id);
  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  const { task, completed } = req.body || {};

  if (task === undefined && completed === undefined) {
    return res.status(400).json({
      error: "Provide at least 'task' or 'completed' to update.",
    });
  }

  if (task !== undefined && !isNonEmptyString(task)) {
    return res.status(400).json({
      error: "The 'task' field must be a non-empty string.",
    });
  }

  if (completed !== undefined && typeof completed !== "boolean") {
    return res.status(400).json({
      error: "The 'completed' field must be a boolean (true or false).",
    });
  }

  if (task !== undefined) {
    todo.task = task.trim();
  }
  if (completed !== undefined) {
    todo.completed = completed;
  }

  res.status(200).json(todo);
});

// DELETE Remove - Delete a todo by ID
app.delete("/todos/:id", (req, res) => {
  const todo = findTodoById(req.params.id);
  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  todos = todos.filter((t) => t.id !== todo.id);
  res.status(204).send();
});

// Handle unknown routes with 404
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Error-handling middleware (malformed JSON and unexpected errors)
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }
  console.error(err);
  res.status(500).json({ error: "Server error!" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
