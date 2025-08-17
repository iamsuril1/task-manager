import TaskItem from "./TaskItem.jsx";

export default function TaskList({ title, tasks, updateTask, deleteTask }) {
  return (
    <div className="bg-white shadow p-4 rounded-xl">
      <h2 className="text-lg font-semibold mb-3">{title}</h2>
      {tasks.length === 0 ? (
        <p className="text-gray-500 text-sm">No tasks</p>
      ) : (
        <div className="space-y-2">
          {tasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              updateTask={updateTask}
              deleteTask={deleteTask}
            />
          ))}
        </div>
      )}
    </div>
  );
}
