import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/WorkspaceContext'

export default function TaskComplete() {
  const navigate = useNavigate()
  const { tasks, profileStats } = useWorkspace()
  const [count, setCount] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setCount(c => (c >= 5 ? (clearInterval(t), c) : c + 1)), 100)
    return () => clearInterval(t)
  }, [])

  const doneCount = tasks.filter(t => t.done).length

  return (
    <div className="form-container">
      <div className="card" style={{ textAlign: 'center', padding: 40 }}>
        <div style={{ width: 100, height: 100, borderRadius: '50%', background: 'linear-gradient(135deg,#ECFDF5,#D1FAE5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, margin: '0 auto 20px' }}>✅</div>
        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>Task Completed!</h1>
        <p style={{ fontSize: 15, color: 'var(--text-secondary)', marginBottom: 28 }}>Amazing work! You're building great momentum.</p>

        <div className="grid-3" style={{ marginBottom: 28 }}>
          {[['🔥', '5', 'Day Streak'], ['✅', doneCount + count, 'Tasks Done'], ['⭐', profileStats.score || 82, 'Your Score']].map(([icon, val, label]) => (
            <div key={label} style={{ padding: 14, borderRadius: 14, background: 'var(--bg)' }}>
              <div style={{ fontSize: 22, marginBottom: 4 }}>{icon}</div>
              <p style={{ fontSize: 22, fontWeight: 800, color: 'var(--primary)' }}>{val}</p>
              <p style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{label}</p>
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--primary-light)', borderRadius: 16, padding: '14px 20px', marginBottom: 24 }}>
          <p style={{ fontSize: 13.5, color: 'var(--primary)', fontWeight: 600 }}>
            🤖 AI says: You're most productive in the mornings. Schedule your next important task before noon!
          </p>
        </div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button className="btn-primary btn-primary-inline" onClick={() => navigate('/tasks')}>Back to Tasks</button>
          <button className="btn-outline" style={{ width: 'auto' }} onClick={() => navigate('/create-task')}>Add Another Task</button>
        </div>
      </div>
    </div>
  )
}
