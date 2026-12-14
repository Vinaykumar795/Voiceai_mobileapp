import { useState } from 'react'
import { useWorkspace } from '../context/WorkspaceContext'

export default function HabitsTracker() {
  const { habits, toggleHabitDay, createHabit } = useWorkspace()
  const [newTitle, setNewTitle] = useState('')
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

  const add = async e => {
    e.preventDefault()
    if (!newTitle.trim()) return
    await createHabit(newTitle.trim())
    setNewTitle('')
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">Habits</h1>
          <p className="page-subtitle">Build daily consistency across web and mobile</p>
        </div>
        <form onSubmit={add} style={{ display: 'flex', gap: 8 }}>
          <input className="input-field" style={{ width: 220 }} placeholder="New habit title..." value={newTitle} onChange={e => setNewTitle(e.target.value)} />
          <button type="submit" className="btn-primary btn-primary-inline">+ New</button>
        </form>
      </div>

      <div className="card" style={{ background: 'linear-gradient(135deg,#EEF0FF,#E0DBFF)', border: 'none' }}>
        <p style={{ fontWeight: 700, fontSize: 15, marginBottom: 14, color: '#1A1D2E' }}>This Week Overview</p>
        <div style={{ display: 'flex', justifyContent: 'space-around' }}>
          {days.map((d, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <p style={{ fontSize: 12, color: '#6B7280', marginBottom: 6 }}>{d}</p>
              <div style={{ width: 34, height: 34, borderRadius: '50%', background: i < 5 ? 'var(--primary)' : '#E5E7EB', display: 'flex', alignItems: 'center', justifyContent: 'center', color: i < 5 ? '#fff' : '#6B7280', fontSize: 14 }}>
                {i < 5 ? '✓' : '·'}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid-2">
        {habits.map(h => (
          <div key={h.id} className="card">
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 14 }}>
              <span style={{ fontSize: 26 }}>{h.emoji}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 700, fontSize: 15 }}>{h.title}</p>
                <p style={{ fontSize: 12.5, color: 'var(--warning)', fontWeight: 600 }}>🔥 {h.streak} day streak</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {h.done.map((d, i) => (
                <button
                  key={i}
                  onClick={() => toggleHabitDay(h.id, i)}
                  style={{
                    flex: 1,
                    height: 36,
                    borderRadius: 8,
                    background: d ? 'var(--primary)' : 'var(--bg)',
                    border: `1px solid ${d ? 'var(--primary)' : 'var(--border)'}`,
                    color: d ? '#fff' : 'var(--text-muted)',
                    fontSize: 12,
                    fontWeight: 600,
                  }}
                >
                  {days[i]}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
