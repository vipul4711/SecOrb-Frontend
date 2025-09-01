import { useEffect, useRef, useState } from 'react'
import Layout from '../components/Layout.jsx'
import api from '../services/api.js'

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! I\'m the SECOrb assistant. How can I help you today?' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, loading])

  async function send() {
    if (!input.trim()) return
    const userMsg = { role: 'user', content: input.trim() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)
    try {
      const payload = { messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content })) }
      const { data } = await api.post('/chat/send', payload)
      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }])
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: `Error: ${e.response?.data?.error || e.message}` }])
    } finally { setLoading(false) }
  }

  function handleKey(e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() }
  }

  return (
    <Layout title="Chat Assistant" actions={null}>
      <div className="grid grid-rows-[1fr_auto] h-[65vh]">
        <div className="overflow-y-auto pr-2 space-y-3">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex ${m.role==='user'?'justify-end':''}`}>
              <div className={`max-w-[75%] px-4 py-2 rounded-lg whitespace-pre-wrap ${m.role==='user'?'bg-brand-500 text-white rounded-br-none':'bg-white border border-slate-200 text-slate-800 rounded-bl-none'}`}>
                {m.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex"><div className="text-slate-500 text-sm">Thinking...</div></div>
          )}
          <div ref={bottomRef} />
        </div>
        <form className="mt-3 flex gap-2" onSubmit={(e)=>{e.preventDefault(); send()}}>
          <textarea className="input h-12 resize-none" value={input} onChange={e=>setInput(e.target.value)} onKeyDown={handleKey} placeholder="Ask SECOrb..." />
          <button className="btn" type="submit" disabled={loading}>Send</button>
        </form>
      </div>
    </Layout>
  )
}
