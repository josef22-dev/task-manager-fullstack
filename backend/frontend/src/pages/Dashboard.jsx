import { useEffect, useState } from "react"
import api from "../services/api"
import TaskCard from "../components/TaskCard"
import Loader from "../components/Loader"
import Sidebar from "../components/Sidebar"

export default function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState("")
  const [loading, setLoading] = useState(true)

  async function loadTasks() {
    try {
      const { data } = await api.get("/tasks")
      setTasks(data)
    } catch (err) {
        console.error(err)
        alert("Erro ao carregar tasks")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTasks()
  }, [])

  async function handleCreateTask(e) {
    e.preventDefault()

    if (!title.trim()) return

    try {
      const { data } = await api.post("/tasks", { title })
      setTasks(prev => [...prev, data])
      setTitle("")
    } catch (err){
        console.error(err)
      alert("Erro ao criar task")
    }
  }

  async function toggleTask(id, completed) {
    try {
      await api.put(`/tasks/${id}`, { completed: !completed })

      setTasks(prev =>
        prev.map(task =>
          task.id === id ? { ...task, completed: !completed } : task
        )
      )
    } catch (err){
        console.error(err)
        alert("Erro ao atualizar task")
    }
  }

  async function handleDelete(id) {
    if (!confirm("Deseja remover essa task?")) return

    try {
      await api.delete(`/tasks/${id}`)
      setTasks(prev => prev.filter(task => task.id !== id))
    } catch (err){
        console.error(err)
        alert("Erro ao deletar task")
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 to-slate-800 flex">
      <Sidebar />

      <main className="flex-1 p-6">
        <div className="max-w-3xl mx-auto bg-slate-900 rounded-xl shadow-lg p-6">

          <h1 className="text-2xl font-bold mb-4">Minhas Tasks</h1>

          <form
            onSubmit={handleCreateTask}
            className="flex gap-3 mb-6"
          >
            <input
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Nova task..."
              className="flex-1 p-3 rounded bg-slate-800 focus:outline-none focus:ring focus:ring-blue-600"
            />

            <button
              className="bg-blue-600 hover:bg-blue-700 px-6 rounded font-semibold"
            >
              Criar
            </button>
          </form>

          {loading ? (
            <Loader />
          ) : tasks.length === 0 ? (
            <p className="text-center text-slate-400">
              Nenhuma task criada ainda.
            </p>
          ) : (
            <div className="space-y-3">
              {tasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={() => toggleTask(task.id, task.completed)}
                  onDelete={() => handleDelete(task.id)}
                />
              ))}
            </div>
          )}

        </div>
      </main>
    </div>
  )
}
