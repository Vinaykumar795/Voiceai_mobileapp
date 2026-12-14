import { useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/WorkspaceContext'

export default function ProjectsList() {
  const navigate = useNavigate()
  const { projects, setSelectedProjectId } = useWorkspace()

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Projects</h1>
          <p className="page-subtitle">Track milestones and team deliverables</p>
        </div>
        <button onClick={() => navigate('/create-project')} className="btn-primary btn-primary-inline">+ New Project</button>
      </div>

      <div className="grid-auto">
        {projects.map(p => {
          const pct = p.tasksCount ? Math.round((p.doneCount / p.tasksCount) * 100) : 0
          return (
            <div
              key={p.id}
              className="card"
              onClick={() => { setSelectedProjectId(p.id); navigate('/project-detail') }}
              style={{ cursor: 'pointer' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                <div style={{ width: 52, height: 52, borderRadius: 16, background: p.color + '20', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>{p.emoji}</div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700, fontSize: 16 }}>{p.name}</p>
                  <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>📅 {p.deadline}</p>
                </div>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: p.doneCount === p.tasksCount ? 'var(--success)' : 'var(--text-muted)' }}>
                  {p.doneCount}/{p.tasksCount}
                </span>
              </div>
              <div style={{ height: 6, background: 'var(--border)', borderRadius: 3 }}>
                <div style={{ width: `${pct}%`, height: '100%', background: p.color, borderRadius: 3 }} />
              </div>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 8 }}>{pct}% complete</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
