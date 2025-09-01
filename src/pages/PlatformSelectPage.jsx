import { Link } from 'react-router-dom'
import Layout from '../components/Layout.jsx'

export default function PlatformSelectPage() {
  return (
    <Layout title="Welcome to SECOrb" actions={<Link to="/chat" className="btn">Go to Chat</Link>}>
      <div className="grid md:grid-cols-2 gap-6 items-start">
        <div className="p-6">
          <div className="mx-auto w-16 h-16 rounded-xl bg-brand-100 grid place-items-center mb-4">
            <span className="text-3xl">{`</>`}</span>
          </div>
          <h2 className="text-2xl font-semibold mb-2">Start monitoring your repositories for AI Acts compliance</h2>
          <p className="text-slate-600 mb-6">Connect your AI platform to enable the SECOrb assistant. For now, connect your OpenAI account using your platform username and password.</p>
          <div className="flex gap-3">
            <Link to="/platforms/openai" className="btn">Connect OpenAI</Link>
            <a href="#" className="btn-outline" onClick={(e)=>e.preventDefault()}>Connect GitHub Repositories</a>
          </div>
        </div>
        <div className="card p-6">
          <h3 className="font-semibold text-slate-800 mb-3">Supported Platforms</h3>
          <ul className="space-y-3">
            <li className="flex items-center justify-between p-3 rounded-md border border-slate-200">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-md bg-slate-100 grid place-items-center">🔷</div>
                <div>
                  <div className="font-medium">OpenAI</div>
                  <div className="text-xs text-slate-500">Login with username/password</div>
                </div>
              </div>
              <Link to="/platforms/openai" className="btn-outline">Connect</Link>
            </li>
          </ul>
        </div>
      </div>
    </Layout>
  )
}
