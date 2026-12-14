import { useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/WorkspaceContext'

export default function AIInsights() {
  const navigate = useNavigate()
  const { dashboard } = useWorkspace()
  const score = dashboard?.summary?.productivityScore ?? 82

  const insights = [
    { icon: '⏰', title: 'Peak Productivity', body: 'Your best focus time is 9–11 AM. Schedule high-priority tasks then.', color: '#EEF0FF', action: 'Schedule now', route: '/calendar' },
    { icon: '📈', title: 'Completion Rate Up', body: 'You completed 87% of tasks this week, up 12% from last week!', color: '#ECFDF5', action: 'View report', route: '/productivity-report' },
    { icon: '⚠️', title: 'High Priority Focus', body: 'Review open high-priority tasks and schedule focused time blocks.', color: '#FEF2F2', action: 'Review tasks', route: '/tasks' },
    { icon: '🎯', title: 'Goal on Track', body: '"Launch product v2" goal is 68% complete. You are on schedule!', color: '#FFFBEB', action: 'View goal', route: '/goals' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">AI Insights</h1>
          <p className="page-subtitle">Smart productivity analysis and recommendations</p>
        </div>
        <button className="btn-primary btn-primary-inline" onClick={() => navigate('/ai-chat')}>💬 Ask AI Assistant</button>
      </div>

      <div className="grid-sidebar-split">
        <div className="grid-2">
          {insights.map((ins, i) => (
            <div key={i} className="card" style={{ display: 'flex', gap: 14 }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: ins.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{ins.icon}</div>
              <div>
                <p style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{ins.title}</p>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{ins.body}</p>
                <button onClick={() => navigate(ins.route)} style={{ marginTop: 10, background: 'none', color: 'var(--primary)', fontWeight: 700, fontSize: 12.5 }}>{ins.action} →</button>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ background: 'linear-gradient(135deg,#6C63FF,#9C8FFF)', borderRadius: 20, padding: 24, color: '#fff' }}>
            <p style={{ opacity: 0.85, fontSize: 12 }}>AI Assistant</p>
            <p style={{ fontSize: 16, fontWeight: 700, marginBottom: 12 }}>Your Productivity Score</p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 12 }}>
              <span style={{ fontSize: 48, fontWeight: 800 }}>{score}</span>
              <span style={{ opacity: 0.7, fontSize: 14 }}>/100</span>
              <span style={{ color: '#A7F3D0', fontSize: 13, fontWeight: 600 }}>▲ +8 this week</span>
            </div>
            <div style={{ height: 8, background: 'rgba(255,255,255,0.2)', borderRadius: 4 }}>
              <div style={{ width: `${score}%`, height: '100%', background: '#fff', borderRadius: 4 }} />
            </div>
          </div>

          <div className="card">
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>This Week vs Last Week</h3>
            {[['Tasks completed', '87%', '75%'], ['Focus time', '14h', '11h'], ['Goals progress', '68%', '50%']].map(([label, a, b], i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: i < 2 ? 10 : 0 }}>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', flex: 1 }}>{label}</p>
                <span style={{ fontWeight: 700, color: 'var(--success)', fontSize: 13 }}>{a}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: 12 }}>vs</span>
                <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
