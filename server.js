const express = require("express");
const app = express();

app.use(express.json());

// Add Task
app.post("/tasks", (req, res) => {
  const { title, description } = req.body;
  const newTask = { id: Date.now(), title, description, completed: false };
  res.status(201).json(newTask);
});

// Get All Tasks
app.get("/tasks", (req, res) => {
  res.json([{ id: 1, title: "Sample Task", completed: false }]);
});

// Get Single Task
app.get("/tasks/:id", (req, res) => {
  res.json({ id: req.params.id, title: "Sample Task" });
});

// Update Task
app.put("/tasks/:id", (req, res) => {
  res.json({ id: req.params.id, ...req.body });
});

// Delete Task
app.delete("/tasks/:id", (req, res) => {
  res.json({ message: `Task ${req.params.id} deleted` });
});

app.listen(3000, () => console.log("Server running on port 3000"));
