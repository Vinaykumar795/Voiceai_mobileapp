import { useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/WorkspaceContext'

export default function GoalsScreen() {
  const navigate = useNavigate()
  const { goals } = useWorkspace()
  const onTrack = goals.filter(g => g.progress >= 60).length
  const atRisk = goals.filter(g => g.progress < 50).length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">Goals</h1>
          <p className="page-subtitle">Track long-term objectives and milestones</p>
        </div>
        <button onClick={() => navigate('/create-goal')} className="btn-primary btn-primary-inline">+ Add Goal</button>
      </div>

      <div className="grid-4">
        {[[goals.length, 'Active Goals'], [onTrack, 'On Track'], [atRisk, 'At Risk'], [8, 'Completed']].map(([v, l]) => (
          <div key={l} className="card" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: 26, fontWeight: 800, color: 'var(--primary)' }}>{v}</p>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 4 }}>{l}</p>
          </div>
        ))}
      </div>

      <div className="grid-2">
        {goals.map(g => (
          <div key={g.id} className="card" onClick={() => navigate('/create-goal')} style={{ cursor: 'pointer' }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 14 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: g.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{g.emoji}</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 700, fontSize: 15 }}>{g.title}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>📅 {g.targetDate}</p>
              </div>
              <span style={{ fontSize: 14, fontWeight: 700, color: g.progress >= 70 ? 'var(--success)' : g.progress >= 40 ? 'var(--warning)' : 'var(--danger)' }}>
                {g.progress}%
              </span>
            </div>
            <div style={{ height: 7, background: 'var(--border)', borderRadius: 4 }}>
              <div style={{ width: `${g.progress}%`, height: '100%', background: g.color, borderRadius: 4 }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
