import { useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/WorkspaceContext'

export default function TeamScreen() {
  const navigate = useNavigate()
  const { teamMembers, tasks, setSelectedMember } = useWorkspace()
  const onlineCount = teamMembers.filter(m => m.online).length

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">Team</h1>
          <p className="page-subtitle">Collaborate and track teammate workloads</p>
        </div>
        <button onClick={() => navigate('/invite-team')} className="btn-primary btn-primary-inline">+ Invite Member</button>
      </div>

      <div className="grid-3">
        {[{ label: 'Members', value: teamMembers.length }, { label: 'Active Now', value: onlineCount }, { label: 'Tasks Today', value: tasks.length }].map(s => (
          <div key={s.label} className="card" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: 28, fontWeight: 800, color: 'var(--primary)' }}>{s.value}</p>
            <p style={{ fontSize: 12.5, color: 'var(--text-muted)', fontWeight: 500, marginTop: 4 }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid-sidebar-split">
        <div className="grid-2">
          {teamMembers.map(m => (
            <div
              key={m.id || m.name}
              className="card"
              onClick={() => { setSelectedMember(m); navigate('/team-member') }}
              style={{ display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}
            >
              <div style={{ position: 'relative' }}>
                <div style={{ width: 52, height: 52, borderRadius: 16, background: m.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 16, color: 'var(--primary)' }}>{m.avatar}</div>
                {m.online && <span style={{ position: 'absolute', bottom: 2, right: 2, width: 10, height: 10, borderRadius: '50%', background: 'var(--success)', border: '2px solid #fff' }} />}
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: 700, fontSize: 15 }}>{m.name}</p>
                <p style={{ fontSize: 12.5, color: 'var(--text-muted)', marginTop: 2 }}>{m.role} · {m.tasks} tasks</p>
              </div>
              <span style={{ fontSize: 12, color: m.online ? 'var(--success)' : 'var(--text-muted)', fontWeight: 600 }}>{m.online ? 'Online' : 'Away'}</span>
            </div>
          ))}
        </div>

        <div className="card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Recent Activity</h3>
          {['Sarah completed "Homepage design"', 'Mike pushed new build', 'Priya assigned 2 tasks to Alex'].map((a, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, marginBottom: i < 2 ? 12 : 0 }}>
              <span>📌</span>
              <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
