import Sidebar from './Sidebar.jsx'
import Header from './Header.jsx'

export default function Layout({ title, children, actions }) {
  return (
    <div className="min-h-screen flex bg-slate-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="p-6">
          <div className="card p-6 bg-gradient-to-b from-emerald-50 to-white border-emerald-100">
            {title && (
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-semibold text-slate-800">{title}</h1>
                <div>{actions}</div>
              </div>
            )}
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
