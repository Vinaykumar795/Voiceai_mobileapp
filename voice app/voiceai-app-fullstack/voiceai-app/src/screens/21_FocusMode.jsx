import { useState, useEffect } from 'react'
import { useWorkspace } from '../context/WorkspaceContext'

export default function FocusMode() {
  const { selectedTask } = useWorkspace()
  const [running, setRunning] = useState(false)
  const [seconds, setSeconds] = useState(25 * 60)
  const [mode, setMode] = useState('pomodoro')
  const modes = { pomodoro: 25 * 60, short: 5 * 60, long: 15 * 60 }

  useEffect(() => {
    if (!running) return
    if (seconds <= 0) { setRunning(false); return }
    const t = setInterval(() => setSeconds(s => s - 1), 1000)
    return () => clearInterval(t)
  }, [running, seconds])

  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
  const pct = (1 - seconds / modes[mode]) * 100
  const r = 90
  const circ = 2 * Math.PI * r

  return (
    <div style={{
      minHeight: 540,
      background: 'linear-gradient(145deg,#1A1D2E,#2D2B5E)',
      borderRadius: 24,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 36,
      color: '#fff',
    }}>
      <h1 style={{ fontSize: 22, fontWeight: 800, marginBottom: 20 }}>Focus Mode</h1>
      <div style={{ display: 'flex', gap: 8, marginBottom: 32 }}>
        {Object.keys(modes).map(m => (
          <button
            key={m}
            onClick={() => { setMode(m); setSeconds(modes[m]); setRunning(false) }}
            style={{
              padding: '8px 18px',
              borderRadius: 20,
              background: mode === m ? 'rgba(255,255,255,0.2)' : 'transparent',
              color: 'rgba(255,255,255,0.8)',
              fontWeight: 600,
              fontSize: 13,
            }}
          >
            {m === 'pomodoro' ? 'Focus' : m === 'short' ? 'Short Break' : 'Long Break'}
          </button>
        ))}
      </div>

      <div style={{ position: 'relative', width: 220, height: 220 }}>
        <svg width={220} height={220} style={{ transform: 'rotate(-90deg)' }}>
          <circle cx={110} cy={110} r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={10} />
          <circle cx={110} cy={110} r={r} fill="none" stroke="#6C63FF" strokeWidth={10} strokeDasharray={circ} strokeDashoffset={circ * (1 - pct / 100)} strokeLinecap="round" style={{ transition: 'stroke-dashoffset 1s linear' }} />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ fontSize: 48, fontWeight: 800, letterSpacing: 2 }}>{fmt(seconds)}</p>
          <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13 }}>{mode === 'pomodoro' ? 'Focus Time' : 'Break Time'}</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 20, marginTop: 32, alignItems: 'center' }}>
        <button onClick={() => { setSeconds(modes[mode]); setRunning(false) }} style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', color: '#fff', fontSize: 20 }}>↺</button>
        <button onClick={() => setRunning(!running)} style={{ width: 76, height: 76, borderRadius: '50%', background: 'linear-gradient(135deg,#6C63FF,#9C8FFF)', color: '#fff', fontSize: 28, boxShadow: '0 8px 24px rgba(108,99,255,0.5)' }}>{running ? '⏸' : '▶'}</button>
        <button onClick={() => { const next = mode === 'pomodoro' ? 'short' : 'pomodoro'; setMode(next); setSeconds(modes[next]); setRunning(false) }} style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(255,255,255,0.1)', color: '#fff', fontSize: 20 }}>⏭</button>
      </div>

      <div style={{ width: '100%', maxWidth: 420, marginTop: 32, padding: 16, borderRadius: 16, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, marginBottom: 4 }}>Current Task</p>
        <p style={{ fontWeight: 700, fontSize: 14 }}>{selectedTask?.title || 'Review Q3 Financial Report'}</p>
      </div>
    </div>
  )
}
