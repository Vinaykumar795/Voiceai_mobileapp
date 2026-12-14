import { useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/WorkspaceContext'
import { formatDueAt, isTaskOverdue, sortTasksChronologically } from '../utils/taskDate'

export default function HomeScreen() {
  const navigate = useNavigate()
  const { profile, tasks, projects, dashboard, updateTask, setSelectedTaskId } = useWorkspace()

  const doneCount = tasks.filter(t => t.done).length
  const totalCount = tasks.length
  const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0
  const score = dashboard?.summary?.productivityScore ?? 82

  const stats = [
    { label: 'Total Tasks', value: totalCount, icon: '✅', color: '#EEF0FF' },
    { label: 'Completed', value: doneCount, icon: '🎯', color: '#ECFDF5' },
    { label: 'Active Projects', value: projects.length, icon: '🚀', color: '#EFF6FF' },
    { label: 'Productivity Score', value: score, icon: '⭐', color: '#FFFBEB' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div style={{
        padding: '28px 32px',
        background: 'linear-gradient(135deg,#6C63FF,#9C8FFF)',
        borderRadius: 24,
        color: '#fff',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 24,
        boxShadow: 'var(--shadow-md)',
      }}>
        <div>
          <p style={{ opacity: 0.85, fontSize: 14, marginBottom: 4 }}>Good morning 👋</p>
          <h1 style={{ fontSize: 28, fontWeight: 800 }}>
            {profile.firstName} {profile.lastName}
          </h1>
          <p style={{ opacity: 0.85, fontSize: 14, marginTop: 6 }}>
            You have {totalCount - doneCount} open tasks remaining today.
          </p>
        </div>

        <div style={{ minWidth: 260, flex: '0 1 340px', background: 'rgba(255,255,255,0.16)', borderRadius: 16, padding: '16px 20px', backdropFilter: 'blur(10px)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
            <span style={{ fontSize: 13.5, fontWeight: 600 }}>Today's Progress</span>
            <span style={{ fontSize: 13.5, fontWeight: 700 }}>{doneCount}/{totalCount} done ({pct}%)</span>
          </div>
          <div style={{ height: 8, background: 'rgba(255,255,255,0.25)', borderRadius: 4 }}>
            <div style={{ width: `${pct}%`, height: '100%', background: '#fff', borderRadius: 4, transition: 'width 0.3s' }} />
          </div>
        </div>
      </div>

      <div className="grid-4">
        {stats.map(s => (
          <div key={s.label} className="card" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 48, height: 48, borderRadius: 14, background: s.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>
              {s.icon}
            </div>
            <div>
              <p style={{ fontSize: 24, fontWeight: 800, color: 'var(--text)' }}>{s.value}</p>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 500 }}>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-sidebar-split">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700 }}>Today's Tasks</h2>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => navigate('/create-task')} className="btn-primary btn-primary-inline">+ Add Task</button>
              <button onClick={() => navigate('/tasks')} style={{ background: 'var(--bg)', padding: '8px 14px', borderRadius: 10, color: 'var(--primary)', fontWeight: 600, fontSize: 13 }}>
                See all →
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {sortTasksChronologically(tasks).slice(0, 6).map(t => (
              <div
                key={t.id}
                onClick={() => { setSelectedTaskId(t.id); navigate('/task-detail') }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '14px 16px',
                  borderRadius: 14,
                  border: '1px solid var(--border)',
                  background: 'var(--bg)',
                  cursor: 'pointer',
                  opacity: t.done ? 0.65 : 1,
                }}
              >
                <button
                  onClick={e => { e.stopPropagation(); updateTask(t.id, { done: !t.done }) }}
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    border: `2px solid ${t.done ? 'var(--success)' : 'var(--border)'}`,
                    background: t.done ? 'var(--success)' : 'var(--card)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 12,
                    color: '#fff',
                    flexShrink: 0,
                  }}
                >
                  {t.done ? '✓' : ''}
                </button>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 14.5, fontWeight: 600, textDecoration: t.done ? 'line-through' : 'none', color: t.done ? 'var(--text-muted)' : 'var(--text)' }}>
                    {t.title}
                  </p>
                  <p style={{ fontSize: 12, color: isTaskOverdue(t) ? 'var(--danger)' : 'var(--text-muted)', marginTop: 2, fontWeight: isTaskOverdue(t) ? 700 : 400 }}>
                    {formatDueAt(t.dueAt, t.timeLabel)} · {t.category}{isTaskOverdue(t) ? ' · Overdue' : ''}
                  </p>
                </div>
                <span className={`priority-dot p-${t.priority}`} />
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <button
            onClick={() => navigate('/voice')}
            style={{
              width: '100%',
              padding: '22px',
              borderRadius: 20,
              background: 'linear-gradient(135deg,#6C63FF,#9C8FFF)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              textAlign: 'left',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'rgba(255,255,255,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>
              🎙️
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 700, fontSize: 16 }}>Talk to VoiceAI</p>
              <p style={{ opacity: 0.85, fontSize: 13, marginTop: 2 }}>Speak or type a command</p>
            </div>
            <span style={{ fontSize: 18 }}>→</span>
          </button>

          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Quick Access</h3>
            <div className="grid-2" style={{ gap: 10 }}>
              {[
                { icon: '📊', label: 'Analytics', path: '/analytics' },
                { icon: '📅', label: 'Calendar', path: '/calendar' },
                { icon: '👥', label: 'Team', path: '/team' },
                { icon: '🎯', label: 'Goals', path: '/goals' },
                { icon: '🔥', label: 'Habits', path: '/habits' },
                { icon: '🧘', label: 'Focus Mode', path: '/focus-mode' },
              ].map(q => (
                <button
                  key={q.path}
                  onClick={() => navigate(q.path)}
                  style={{
                    padding: '14px 12px',
                    borderRadius: 12,
                    background: 'var(--bg)',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    fontWeight: 600,
                    fontSize: 13,
                    color: 'var(--text)',
                  }}
                >
                  <span style={{ fontSize: 18 }}>{q.icon}</span>
                  <span>{q.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
