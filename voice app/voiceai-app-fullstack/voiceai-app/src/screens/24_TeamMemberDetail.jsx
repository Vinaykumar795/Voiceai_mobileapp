import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'

export default function TeamMemberDetail() {
  const navigate = useNavigate()
  const { selectedMember } = useWorkspace()
  const m = selectedMember || { name: 'Sarah Chen', role: 'UI/UX Designer', avatar: 'SC', online: true, tasks: 5 }
  const tasks = ['Review homepage mockup', 'Update design system', 'Create icons for v2', 'Prepare presentation']

  return (
    <div className="form-container">
      <TopBar title="Member Profile" />
      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 20 }}>
        <div style={{ background: 'linear-gradient(135deg,#6C63FF,#9C8FFF)', padding: '32px 24px', textAlign: 'center', color: '#fff' }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, fontWeight: 700, margin: '0 auto 12px' }}>{m.avatar}</div>
          <h2 style={{ fontSize: 22, fontWeight: 800 }}>{m.name}</h2>
          <p style={{ opacity: 0.85, fontSize: 13.5, marginTop: 4 }}>{m.role} · {m.online ? 'Online' : 'Away'}</p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center', padding: 20 }}>
          {[[m.tasks || 5, 'Tasks Today'], ['12', 'This Week'], ['94%', 'Completion']].map(([v, l]) => (
            <div key={l}>
              <p style={{ fontSize: 22, fontWeight: 800, color: 'var(--primary)' }}>{v}</p>
              <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ marginBottom: 20 }}>
        <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Assigned Tasks</h3>
        {tasks.map((t, i) => (
          <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '10px 0', borderBottom: i < tasks.length - 1 ? '1px solid var(--border)' : 'none' }}>
            <div style={{ width: 18, height: 18, borderRadius: 5, border: '2px solid var(--border)' }} />
            <p style={{ fontSize: 14, fontWeight: 500 }}>{t}</p>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <button className="btn-outline" onClick={() => navigate('/ai-chat')}>💬 Message</button>
        <button className="btn-primary" onClick={() => navigate('/create-task')}>+ Assign Task</button>
      </div>
    </div>
  )
}
