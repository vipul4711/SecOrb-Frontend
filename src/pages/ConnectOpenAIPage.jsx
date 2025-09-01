import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Layout from '../components/Layout.jsx'
import api from '../services/api.js'

export default function ConnectOpenAIPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState('')
  const [err, setErr] = useState('')
  const navigate = useNavigate()

  async function handleSave(e) {
    e.preventDefault()
    setLoading(true); setMsg(''); setErr('')
    try {
      await api.post('/platforms/openai/connect', { username, password })
      setMsg('OpenAI platform connected. You can start chatting!')
      setTimeout(()=>navigate('/chat'), 600)
    } catch (e) {
      setErr(e.response?.data?.error || e.message)
    } finally { setLoading(false) }
  }

  return (
    <Layout title="Connect OpenAI">
      <form onSubmit={handleSave} className="max-w-xl space-y-4">
        <div>
          <label className="label">Username</label>
          <input className="input" type="text" placeholder="username" value={username} onChange={e=>setUsername(e.target.value)} required />
        </div>
        <div>
          <label className="label">Password</label>
          <input className="input" type="password" placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)} required />
          <p className="text-xs text-slate-500 mt-1">Your platform credentials are stored encrypted server-side.</p>
        </div>
        {msg && <div className="text-green-700 text-sm">{msg}</div>}
        {err && <div className="text-red-600 text-sm">{err}</div>}
        <div className="flex gap-2">
          <button className="btn" disabled={loading}>{loading? 'Saving...' : 'Save & Continue'}</button>
          <button type="button" className="btn-outline" onClick={()=>navigate('/')}>Cancel</button>
        </div>
      </form>
    </Layout>
  )
}
