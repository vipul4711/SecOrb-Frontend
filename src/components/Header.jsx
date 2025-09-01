import { useAuth } from '../context/AuthContext.jsx'

export default function Header() {
  const { user, logout } = useAuth()
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
      <div className="text-slate-600">Monitor your repositories for AI Acts compliance</div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-green-700 border border-green-200">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            All Systems Operational
          </span>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <div className="text-sm font-medium text-slate-900">{user?.email || 'User'}</div>
            <div className="text-xs text-slate-500">SECOrb</div>
          </div>
          <div className="w-9 h-9 rounded-full bg-slate-200 grid place-items-center text-slate-600 font-bold">
            {user?.email?.[0]?.toUpperCase() || 'M'}
          </div>
          <button className="btn-outline" onClick={logout}>Logout</button>
        </div>
      </div>
    </header>
  )
}
