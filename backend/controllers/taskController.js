import Task from "../models/Task.js";

// Get all tasks for logged-in user
export const getTasks = async (req, res) => {
  const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(tasks);
};

// Add new task
export const addTask = async (req, res) => {
  const { title, priority } = req.body;
  const task = await Task.create({
    user: req.user._id,
    title,
    priority,
  });
  res.status(201).json(task);
};

// Update task (title/priority/completed)
export const updateTask = async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) return res.status(404).json({ message: "Task not found" });

  Object.assign(task, req.body);
  await task.save();
  res.json(task);
};

// Delete task
export const deleteTask = async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted" });
};
