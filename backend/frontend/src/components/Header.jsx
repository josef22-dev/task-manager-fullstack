export default function Header() {
  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6">

      <h2 className="text-lg font-semibold">
        Welcome back 👋
      </h2>

      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center font-bold">
          G
        </div>
        <span className="text-sm">
          Guilherme
        </span>
      </div>

    </header>
  )
}
