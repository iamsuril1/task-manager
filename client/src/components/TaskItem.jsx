export default function TaskItem({ task, updateTask, deleteTask }) {
  const priorityColors = {
    High: "bg-red-500",
    Medium: "bg-orange-400",
    Low: "bg-green-500",
  };

  return (
    <div className="flex items-center justify-between border p-3 rounded-lg">
      <div>
        <h3
          className={`font-medium ${
            task.completed ? "line-through text-gray-500" : ""
          }`}
        >
          {task.title}
        </h3>
        <span
          className={`inline-block text-xs text-white px-2 py-1 rounded ${priorityColors[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>
      <div className="space-x-2">
        <button
          onClick={() =>
            updateTask(task._id, { completed: !task.completed })
          }
          className="text-xs px-2 py-1 rounded bg-blue-500 text-white"
        >
          {task.completed ? "Undo" : "Complete"}
        </button>
        <button
          onClick={() => deleteTask(task._id)}
          className="text-xs px-2 py-1 rounded bg-red-600 text-white"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
