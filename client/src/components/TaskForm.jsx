import { useState } from "react";

export default function TaskForm({ addTask }) {
  const [form, setForm] = useState({ title: "", priority: "Low" });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    await addTask(form);
    setForm({ title: "", priority: "Low" });
  };

  return (
    <form onSubmit={submit} className="bg-white shadow p-4 rounded-xl space-y-3">
      <h2 className="text-lg font-semibold">Add New Task</h2>
      <input
        className="w-full border rounded px-3 py-2"
        placeholder="Task title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <select
        className="w-full border rounded px-3 py-2"
        value={form.priority}
        onChange={(e) => setForm({ ...form, priority: e.target.value })}
      >
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>
      <button className="w-full bg-gray-900 text-white py-2 rounded">
        Add Task
      </button>
    </form>
  );
}
