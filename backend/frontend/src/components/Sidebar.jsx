import { LayoutDashboard, ListTodo, LogOut } from "lucide-react"

export default function Sidebar() {
  return (
    <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col">

      <div className="p-6 text-xl font-bold border-b border-slate-800">
        Task Manager
      </div>

      <nav className="flex-1 p-4 space-y-2">

        <button className="flex items-center gap-3 w-full p-3 rounded-lg bg-slate-800">
          <LayoutDashboard size={20} />
          Dashboard
        </button>

        <button className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-slate-800">
          <ListTodo size={20} />
          Tasks
        </button>

      </nav>

      <div className="p-4 border-t border-slate-800">
        <button className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-red-500/20 text-red-400">
          <LogOut size={20} />
          Logout
        </button>
      </div>

    </aside>
  )
}
