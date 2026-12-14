import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'

export default function ProjectDetail() {
  const navigate = useNavigate()
  const { selectedProject } = useWorkspace()
  const [tab, setTab] = useState('tasks')
  const p = selectedProject || { name: 'Product Launch v2', emoji: '🚀', deadline: 'Oct 30, 2024', tasksCount: 12, doneCount: 8 }
  const pct = p.tasksCount ? Math.round((p.doneCount / p.tasksCount) * 100) : 67
  const tasks = ['Define MVP features', 'Design wireframes', 'Develop core features', 'QA testing', 'Launch preparation']

  return (
    <div className="form-container">
      <TopBar title="Project Detail" right={<button onClick={() => navigate('/create-project')} style={{ background: 'none', color: 'var(--primary)', fontWeight: 700 }}>Edit</button>} />

      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 18 }}>
          <div style={{ width: 60, height: 60, borderRadius: 16, background: '#EEF0FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>{p.emoji}</div>
          <div>
            <h2 style={{ fontSize: 20, fontWeight: 800 }}>{p.name}</h2>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 2 }}>📅 Deadline: {p.deadline}</p>
          </div>
        </div>
        <div style={{ marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Progress</span>
            <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--primary)' }}>{pct}%</span>
          </div>
          <div style={{ height: 8, background: 'var(--border)', borderRadius: 4 }}>
            <div style={{ width: `${pct}%`, height: '100%', background: 'var(--primary)', borderRadius: 4 }} />
          </div>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {['tasks', 'team', 'files'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                flex: 1,
                padding: '9px 0',
                borderRadius: 10,
                background: tab === t ? 'var(--primary)' : 'var(--bg)',
                color: tab === t ? '#fff' : 'var(--text-secondary)',
                fontWeight: 600,
                fontSize: 13.5,
                textTransform: 'capitalize',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {tab === 'tasks' && tasks.map((t, i) => (
          <div key={i} className="card" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ width: 20, height: 20, borderRadius: 6, background: 'var(--success)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 11 }}>✓</div>
            <p style={{ fontSize: 14, fontWeight: 500, textDecoration: 'line-through', color: 'var(--text-muted)' }}>{t}</p>
          </div>
        ))}
        {tab === 'team' && ['Sarah Chen · Designer', 'Mike Johnson · Developer', 'Priya Sharma · Manager'].map((m, i) => (
          <div key={i} className="card" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: '#EEF0FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 13 }}>{m.split(' ').slice(0, 2).map(n => n[0]).join('')}</div>
            <p style={{ fontSize: 14, fontWeight: 500 }}>{m}</p>
          </div>
        ))}
        {tab === 'files' && ['Project Brief.pdf', 'Design Assets.zip', 'API Docs.md'].map((f, i) => (
          <div key={i} className="card" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ fontSize: 22 }}>📄</span>
            <p style={{ fontSize: 14, fontWeight: 500 }}>{f}</p>
          </div>
        ))}
        <button className="btn-primary" style={{ marginTop: 8 }} onClick={() => navigate('/create-task')}>+ Add Task</button>
      </div>
    </div>
  )
}
