import { useEffect, useState } from "react";
import {
  getTasks,
  addTask as addTaskApi,
  updateTask as updateTaskApi,
  deleteTask as deleteTaskApi,
} from "../utils/api.js";
import TaskForm from "../components/TaskForm.jsx";
import TaskList from "../components/TaskList.jsx";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch tasks from API
  const fetchTasks = async () => {
    try {
      const res = await getTasks();
      setTasks(res.data);
    } catch (err) {
      console.error("Error fetching tasks", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const addTask = async (task) => {
    try {
      const res = await addTaskApi(task);
      setTasks([res.data, ...tasks]);
    } catch (err) {
      console.error("Error adding task", err);
    }
  };

  // Update task (toggle or edit)
  const updateTask = async (id, updates) => {
    try {
      const res = await updateTaskApi(id, updates);
      setTasks(tasks.map((t) => (t._id === id ? res.data : t)));
    } catch (err) {
      console.error("Error updating task", err);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await deleteTaskApi(id);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Error deleting task", err);
    }
  };

  if (loading) return <p>Loading tasks...</p>;

  const pendingTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <TaskForm addTask={addTask} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <TaskList
          title="Pending Tasks"
          tasks={pendingTasks}
          updateTask={updateTask}
          deleteTask={deleteTask}
        />
        <TaskList
          title="Completed Tasks"
          tasks={completedTasks}
          updateTask={updateTask}
          deleteTask={deleteTask}
        />
      </div>
    </div>
  );
}
