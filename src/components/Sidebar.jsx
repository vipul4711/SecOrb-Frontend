import { Link, useLocation } from 'react-router-dom'

const nav = [
  { to: '/', label: 'Dashboard', icon: '🏠' },
  { to: '/', label: 'Repositories', icon: '🧑\u200d💻' },
  { to: '/', label: 'Compliance Reports', icon: '📑' },
  { to: '/', label: 'Security Center', icon: '🔐' },
  { to: '/', label: 'Settings', icon: '⚙️' },
]

export default function Sidebar() {
  const { pathname } = useLocation()
  return (
    <aside className="w-64 bg-white border-r border-slate-200 min-h-screen p-4 flex flex-col gap-4">
      <div className="flex items-center gap-2 px-2">
        <div className="w-8 h-8 rounded-full bg-brand-500 grid place-items-center text-white font-bold">S</div>
        <div>
          <div className="text-slate-900 font-semibold">SECOrb</div>
          <div className="text-xs text-slate-500 -mt-1">AI ACTS COMPLIANCE</div>
        </div>
      </div>
      <nav className="flex-1">
        <ul className="space-y-1">
          {nav.map(n => (
            <li key={n.label}>
              <Link to={n.to} className={`flex items-center gap-3 px-3 py-2 rounded-md hover:bg-slate-100 ${pathname===n.to? 'bg-slate-100 text-slate-900' : 'text-slate-700'}`}>
                <span>{n.icon}</span>
                <span>{n.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-auto">
        <div className="card p-3 text-xs text-slate-600">
          <div className="font-semibold text-slate-800 mb-1">SECOrb v1.0.0</div>
          Ensuring AI Acts compliance
        </div>
      </div>
    </aside>
  )
}
