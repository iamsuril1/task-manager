import express from "express";
import Task from "../models/Task.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// @route GET /api/tasks
router.get("/", protect, async (req, res) => {
  const tasks = await Task.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json(tasks);
});

// @route POST /api/tasks
router.post("/", protect, async (req, res) => {
  const { title, priority } = req.body;
  if (!title) return res.status(400).json({ message: "Title is required" });

  const task = await Task.create({
    title,
    priority: priority || "Low",
    user: req.user._id
  });

  res.status(201).json(task);
});

// @route PUT /api/tasks/:id
router.put("/:id", protect, async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user._id });
  if (!task) return res.status(404).json({ message: "Task not found" });

  task.title = req.body.title ?? task.title;
  task.priority = req.body.priority ?? task.priority;
  if (req.body.completed !== undefined) task.completed = req.body.completed;

  await task.save();
  res.json(task);
});

// @route DELETE /api/tasks/:id
router.delete("/:id", protect, async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!task) return res.status(404).json({ message: "Task not found" });

  res.json({ message: "Task deleted" });
});

export default router;
