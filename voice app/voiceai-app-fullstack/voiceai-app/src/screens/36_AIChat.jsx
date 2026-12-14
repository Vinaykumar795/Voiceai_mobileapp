import { useState } from 'react'
import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'

const INITIAL = [
  { role: 'ai', text: "Hi! I'm your VoiceAI assistant. I can help you manage tasks, plan your day, and boost productivity. What would you like help with today?" },
]

export default function AIChat() {
  const { sendAiChat } = useWorkspace()
  const [msgs, setMsgs] = useState(INITIAL)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const send = async () => {
    if (!input.trim() || loading) return
    const userMsg = input.trim()
    setInput('')
    const nextMsgs = [...msgs, { role: 'user', text: userMsg }]
    setMsgs(nextMsgs)
    setLoading(true)
    try {
      const reply = await sendAiChat(userMsg, nextMsgs)
      setMsgs(m => [...m, { role: 'ai', text: reply || "I'm here to help!" }])
    } catch {
      setMsgs(m => [...m, { role: 'ai', text: "I'm having trouble connecting right now. Please try again shortly!" }])
    }
    setLoading(false)
  }

  const suggestions = [
    'What should I focus on today?',
    'Add task: Prepare weekly sprint summary',
    'Help me prioritize my tasks',
  ]

  return (
    <div className="form-container">
      <TopBar title="AI Assistant" />
      <div className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: 560 }}>
        <div style={{ flex: 1, overflowY: 'auto', padding: 20, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {msgs.map((m, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start', gap: 10, alignItems: 'flex-end' }}>
              {m.role === 'ai' && <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#6C63FF,#9C8FFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, flexShrink: 0 }}>🤖</div>}
              <div style={{
                maxWidth: '75%',
                padding: '12px 16px',
                borderRadius: m.role === 'user' ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                background: m.role === 'user' ? 'var(--primary)' : 'var(--bg)',
                color: m.role === 'user' ? '#fff' : 'var(--text)',
                fontSize: 14,
                lineHeight: 1.6,
                whiteSpace: 'pre-line',
              }}>
                {m.text}
              </div>
            </div>
          ))}
          {loading && <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>🤖 Thinking...</p>}
          {msgs.length === 1 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
              {suggestions.map(s => (
                <button key={s} onClick={() => setInput(s)} style={{ padding: '9px 14px', borderRadius: 12, border: '1.5px solid var(--primary)', background: 'var(--primary-light)', color: 'var(--primary)', fontWeight: 600, fontSize: 13 }}>
                  💬 {s}
                </button>
              ))}
            </div>
          )}
        </div>
        <div style={{ padding: '14px 16px', borderTop: '1px solid var(--border)', display: 'flex', gap: 10, alignItems: 'center', background: 'var(--card)' }}>
          <input className="input-field" style={{ borderRadius: 24 }} value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Ask me anything..." />
          <button onClick={send} disabled={!input.trim() || loading} style={{ width: 44, height: 44, borderRadius: '50%', background: input.trim() ? 'var(--primary)' : 'var(--border)', color: '#fff', fontSize: 18, flexShrink: 0 }}>→</button>
        </div>
      </div>
    </div>
  )
}
