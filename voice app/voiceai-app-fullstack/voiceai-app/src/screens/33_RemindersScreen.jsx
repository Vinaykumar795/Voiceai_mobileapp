import { useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/WorkspaceContext'

export default function RemindersScreen() {
  const navigate = useNavigate()
  const { reminders, toggleReminder } = useWorkspace()

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Reminders</h1>
          <p className="page-subtitle">Stay on top of recurring meetings and alerts</p>
        </div>
        <button onClick={() => navigate('/create-reminder')} className="btn-primary btn-primary-inline">+ Add Reminder</button>
      </div>

      <div className="grid-auto">
        {reminders.map(r => (
          <div key={r.id} className="card" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{r.icon}</div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 700, fontSize: 15 }}>{r.title}</p>
              <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>🕐 {r.time} · {r.date}</p>
            </div>
            <button
              onClick={() => toggleReminder(r.id)}
              style={{ width: 46, height: 26, borderRadius: 13, background: r.on ? 'var(--primary)' : 'var(--border)', position: 'relative', flexShrink: 0, transition: 'all 0.2s' }}
            >
              <span style={{ position: 'absolute', top: 3, left: r.on ? 22 : 3, width: 20, height: 20, borderRadius: '50%', background: '#fff', transition: 'all 0.2s', display: 'block' }} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
