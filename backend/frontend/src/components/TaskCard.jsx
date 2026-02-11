export default function TaskCard({ task, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between bg-slate-800 p-4 rounded-lg">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id, task.completed)}
          className="w-5 h-5"
        />

        <span
          className={`${
            task.completed ? "line-through text-slate-500" : ""
          }`}
        >
          {task.title}
        </span>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        className="text-red-400 hover:text-red-600"
      >
        Excluir
      </button>
    </div>
  )
}
