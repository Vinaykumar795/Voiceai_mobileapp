import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'

export default function ProductivityReport() {
  const { dashboard } = useWorkspace()
  const done = dashboard?.summary?.completedTasks ?? 42
  return (
    <div className="form-container">
      <TopBar title="Weekly Report" right={<button style={{ background: 'none', color: 'var(--primary)', fontSize: 18 }}>⬇️</button>} />
      <div style={{ background: 'linear-gradient(135deg,#6C63FF,#9C8FFF)', borderRadius: 20, padding: 28, marginBottom: 20, color: '#fff' }}>
        <p style={{ opacity: 0.8, fontSize: 12.5, marginBottom: 4 }}>Oct 9 – Oct 15, 2024</p>
        <h2 style={{ fontSize: 22, fontWeight: 800, marginBottom: 18 }}>Weekly Productivity Report</h2>
        <div style={{ display: 'flex', gap: 32 }}>
          {[[done, 'Tasks Done'], ['87%', 'Rate'], ['14h', 'Focus Time']].map(([v, l]) => (
            <div key={l}>
              <p style={{ fontSize: 24, fontWeight: 800 }}>{v}</p>
              <p style={{ opacity: 0.75, fontSize: 12 }}>{l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid-2">
        {[
          { title: 'Best Day', body: 'Wednesday with 9 tasks completed', icon: '🏆' },
          { title: 'Peak Hours', body: '9:00 AM – 11:00 AM was your most productive window', icon: '⏰' },
          { title: 'Most Productive Category', body: 'Work tasks (65% of total) completed on time', icon: '💼' },
          { title: 'Improvement Area', body: 'Personal tasks had a 75% completion rate. Try setting reminders.', icon: '💡' },
        ].map((item, i) => (
          <div key={i} className="card" style={{ display: 'flex', gap: 14 }}>
            <span style={{ fontSize: 24 }}>{item.icon}</span>
            <div>
              <p style={{ fontWeight: 700, fontSize: 14.5 }}>{item.title}</p>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5, marginTop: 4 }}>{item.body}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
