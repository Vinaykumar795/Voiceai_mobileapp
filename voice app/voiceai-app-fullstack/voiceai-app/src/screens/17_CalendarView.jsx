import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/WorkspaceContext'

const MONTHS = [
  'January 2024', 'February 2024', 'March 2024', 'April 2024',
  'May 2024', 'June 2024', 'July 2024', 'August 2024',
  'September 2024', 'October 2024', 'November 2024', 'December 2024',
]

export default function CalendarView() {
  const navigate = useNavigate()
  const { tasks, setSelectedTaskId } = useWorkspace()
  const [selected, setSelected] = useState(15)
  const [monthIdx, setMonthIdx] = useState(9)
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const dates = Array.from({ length: 31 }, (_, i) => i + 1)
  const hasTasks = [3, 5, 8, 10, 12, 15, 18, 20, 22, 25, 28]
  const palette = ['var(--primary)', 'var(--danger)', 'var(--warning)', 'var(--success)']
  const monthLabel = MONTHS[monthIdx]
  const monthName = monthLabel.split(' ')[0]

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Calendar</h1>
          <p className="page-subtitle">{monthLabel} schedule and upcoming deadlines</p>
        </div>
        <button onClick={() => navigate('/create-reminder')} className="btn-primary btn-primary-inline">+ Event</button>
      </div>

      <div className="grid-sidebar-split">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <button onClick={() => setMonthIdx(i => (i - 1 + 12) % 12)} style={{ background: 'var(--bg)', width: 32, height: 32, borderRadius: 8, fontSize: 16 }}>‹</button>
            <p style={{ fontWeight: 700, fontSize: 16 }}>{monthLabel}</p>
            <button onClick={() => setMonthIdx(i => (i + 1) % 12)} style={{ background: 'var(--bg)', width: 32, height: 32, borderRadius: 8, fontSize: 16 }}>›</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 6, marginBottom: 10 }}>
            {days.map(d => <p key={d} style={{ textAlign: 'center', fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', padding: '4px 0' }}>{d}</p>)}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 6 }}>
            {[...Array(2)].map((_, i) => <div key={i} />)}
            {dates.map(d => (
              <button
                key={d}
                onClick={() => setSelected(d)}
                style={{
                  aspectRatio: '1.2',
                  borderRadius: 12,
                  background: selected === d ? 'var(--primary)' : 'var(--bg)',
                  color: selected === d ? '#fff' : 'var(--text)',
                  fontWeight: selected === d ? 700 : 500,
                  fontSize: 13.5,
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {d}
                {hasTasks.includes(d) && (
                  <span style={{ position: 'absolute', bottom: 4, width: 5, height: 5, borderRadius: '50%', background: selected === d ? '#fff' : 'var(--primary)' }} />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>{monthName} {selected} · {tasks.slice(0, 4).length} events</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {tasks.slice(0, 4).map((e, i) => (
              <div
                key={e.id}
                onClick={() => { setSelectedTaskId(e.id); navigate('/task-detail') }}
                style={{ display: 'flex', gap: 12, padding: '12px 14px', borderRadius: 12, background: 'var(--bg)', cursor: 'pointer' }}
              >
                <div style={{ width: 4, borderRadius: 2, background: palette[i % palette.length], flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, fontWeight: 700 }}>{e.title}</p>
                  <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>🕐 {e.timeLabel} · {e.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
