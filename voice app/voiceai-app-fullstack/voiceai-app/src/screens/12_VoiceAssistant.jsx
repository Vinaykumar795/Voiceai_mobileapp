import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/WorkspaceContext'

export default function VoiceAssistant() {
  const navigate = useNavigate()
  const { sendAiChat } = useWorkspace()
  const [state, setState] = useState('idle') // idle, listening, processing, response
  const [transcript, setTranscript] = useState('')
  const [response, setResponse] = useState('')
  const [manual, setManual] = useState('')
  const [statusNote, setStatusNote] = useState('')
  const recRef = useRef(null)

  const commands = [
    'Add task: Review quarterly report tomorrow at 9am',
    'Show my tasks for today',
    'Prioritize my open tasks',
    "What's on my schedule today?",
  ]

  const submitCommand = async text => {
    const clean = (text || '').trim()
    if (!clean) {
      setState('idle')
      setStatusNote('No speech detected. Try speaking again or type a command below.')
      return
    }
    setTranscript(clean)
    setStatusNote('')
    setState('processing')
    try {
      const reply = await sendAiChat(clean, [])
      setResponse(reply)
    } catch {
      setResponse('Could not reach the server. Please check your connection.')
    }
    setState('response')
  }

  const handleListen = forcedCommand => {
    if (forcedCommand) {
      recRef.current?.stop?.()
      submitCommand(forcedCommand)
      return
    }
    if (state === 'listening') {
      recRef.current?.stop?.()
      submitCommand(transcript)
      return
    }
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRec) {
      setStatusNote('Browser speech recognition is unavailable here. Type your command below.')
      return
    }

    setTranscript('')
    setResponse('')
    setStatusNote('')
    setState('listening')

    const rec = new SpeechRec()
    rec.lang = 'en-US'
    rec.interimResults = true
    rec.continuous = false
    let latest = ''
    rec.onresult = e => {
      latest = Array.from(e.results).map(r => r[0].transcript).join(' ')
      setTranscript(latest)
    }
    rec.onerror = () => {
      setState('idle')
      setStatusNote('Microphone error or permission denied. You can type your command below.')
    }
    rec.onend = () => {
      submitCommand(latest)
    }
    recRef.current = rec
    rec.start()
  }

  const bars = Array.from({ length: 24 }, (_, i) => i)

  return (
    <div className="grid-sidebar-split">
      <div style={{
        minHeight: 520,
        background: 'linear-gradient(145deg,#1A1D2E,#2D2B5E)',
        borderRadius: 24,
        padding: 36,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        color: '#fff',
      }}>
        <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: 20, fontWeight: 800 }}>🎙️ VoiceAI Studio</h1>
          <button onClick={() => navigate('/voice-commands')} style={{ padding: '8px 14px', borderRadius: 10, background: 'rgba(255,255,255,0.12)', color: '#fff', fontSize: 13, fontWeight: 600 }}>
            Command Guide ❓
          </button>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '100%', maxWidth: 520, padding: '24px 0' }}>
          {state === 'idle' && (
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 15, marginBottom: 28, textAlign: 'center' }}>
              {statusNote || 'Click the microphone button and speak your command'}
            </p>
          )}
          {state === 'listening' && (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginBottom: 20, height: 60 }}>
                {bars.map(i => (
                  <div key={i} style={{ width: 4, borderRadius: 2, background: '#6C63FF', height: Math.random() * 44 + 12, animation: `wave 0.8s ease ${i * 0.04}s infinite` }} />
                ))}
              </div>
              {transcript && (
                <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 14, padding: '12px 16px', marginBottom: 20, width: '100%' }}>
                  <p style={{ fontSize: 14 }}>"{transcript}"</p>
                </div>
              )}
            </>
          )}
          {(state === 'processing' || state === 'response') && (
            <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 16, padding: '14px 18px', marginBottom: 16, width: '100%' }}>
              <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 12, marginBottom: 4 }}>You said:</p>
              <p style={{ fontSize: 15, fontWeight: 500 }}>"{transcript}"</p>
            </div>
          )}
          {state === 'response' && (
            <div style={{ background: 'rgba(108,99,255,0.3)', borderRadius: 16, padding: '16px 18px', width: '100%', marginBottom: 24, border: '1px solid rgba(108,99,255,0.5)' }}>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginBottom: 6 }}>🤖 VoiceAI</p>
              <p style={{ fontSize: 14, lineHeight: 1.7, whiteSpace: 'pre-line' }}>{response}</p>
            </div>
          )}

          <button
            onClick={() => handleListen()}
            style={{
              width: 100,
              height: 100,
              borderRadius: '50%',
              background: state === 'listening' ? 'rgba(255,99,132,0.85)' : 'linear-gradient(135deg,#6C63FF,#9C8FFF)',
              fontSize: 36,
              color: '#fff',
              boxShadow: state === 'listening' ? '0 0 0 20px rgba(255,99,132,0.15)' : '0 8px 32px rgba(108,99,255,0.5)',
              position: 'relative',
            }}
          >
            {state === 'listening' ? '⏹️' : state === 'processing' ? '⌛' : '🎙️'}
          </button>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, marginTop: 18 }}>
            {state === 'idle' ? 'Click to speak' : state === 'listening' ? 'Listening... click to stop' : state === 'processing' ? 'Processing...' : 'Click to speak again'}
          </p>

          <form
            onSubmit={e => { e.preventDefault(); const v = manual; setManual(''); handleListen(v) }}
            style={{ display: 'flex', gap: 8, width: '100%', marginTop: 22 }}
          >
            <input
              value={manual}
              onChange={e => setManual(e.target.value)}
              placeholder="Or type a command (e.g. Add task: Call Alex)"
              style={{ flex: 1, padding: '10px 14px', borderRadius: 12, border: '1px solid rgba(255,255,255,0.18)', background: 'rgba(255,255,255,0.08)', color: '#fff', fontSize: 13.5, outline: 'none' }}
            />
            <button type="submit" style={{ padding: '0 16px', borderRadius: 12, background: 'var(--primary)', color: '#fff', fontWeight: 700 }}>→</button>
          </form>
        </div>
      </div>

      <div className="card">
        <h2 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>Quick Voice Commands</h2>
        <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 16, lineHeight: 1.5 }}>
          Trigger a command directly to add tasks or query your live SQLite workspace.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {commands.map(c => (
            <button
              key={c}
              onClick={() => handleListen(c)}
              style={{
                padding: '12px 14px',
                borderRadius: 12,
                background: 'var(--bg)',
                border: '1px solid var(--border)',
                color: 'var(--text)',
                fontSize: 13.5,
                textAlign: 'left',
              }}
            >
              🎙️ "{c}"
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
