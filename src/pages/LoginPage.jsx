import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mode, setMode] = useState('login')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { setToken, setUser } = useAuth()

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true); setError('')
    try {
      const url = mode === 'login' ? '/auth/login' : '/auth/register'
      const { data } = await api.post(url, { email, password })
      setToken(data.token); setUser(data.user)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.error || err.message)
    } finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-b from-emerald-50 to-white">
      <div className="card p-8 w-full max-w-md">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-9 h-9 rounded-full bg-brand-500 grid place-items-center text-white font-bold">S</div>
          <div>
            <div className="text-slate-900 font-semibold">SECOrb</div>
            <div className="text-xs text-slate-500 -mt-1">AI ACTS COMPLIANCE</div>
          </div>
        </div>
        <h1 className="text-xl font-semibold mb-4">{mode==='login'?'Welcome back':'Create your account'}</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label">Email</label>
            <input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="label">Password</label>
            <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
          </div>
          {error && <div className="text-red-600 text-sm">{error}</div>}
          <button className="btn w-full" disabled={loading}>{loading? 'Please wait...' : (mode==='login'?'Login':'Register')}</button>
        </form>
        <div className="text-sm text-slate-600 mt-4 text-center">
          {mode==='login'? (
            <>Don't have an account? <button onClick={()=>setMode('register')} className="text-brand-600">Register</button></>
          ) : (
            <>Already have an account? <button onClick={()=>setMode('login')} className="text-brand-600">Login</button></>
          )}
        </div>
      </div>
    </div>
  )
}
