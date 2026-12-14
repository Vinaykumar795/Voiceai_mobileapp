import { useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/WorkspaceContext'

export default function AnalyticsDashboard() {
  const navigate = useNavigate()
  const { dashboard } = useWorkspace()
  const summary = dashboard?.summary || {}
  const vals = summary.weeklyBars || [6, 8, 5, 9, 7, 4, 3]
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  const mx = Math.max(1, ...vals)
  const categories = dashboard?.byCategory?.length
    ? dashboard.byCategory
    : [{ name: 'Work', color: '#6C63FF', pct: 65 }, { name: 'Personal', color: '#FF6584', pct: 20 }, { name: 'Meeting', color: '#43E97B', pct: 15 }]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">Analytics</h1>
          <p className="page-subtitle">Live productivity metrics from your shared workspace</p>
        </div>
        <button onClick={() => navigate('/productivity-report')} className="btn-primary btn-primary-inline">Full Report</button>
      </div>

      <div className="grid-4">
        {[
          { label: 'Total Tasks', value: summary.totalTasks ?? 48, icon: '📋', color: '#EEF0FF' },
          { label: 'Completed', value: summary.completedTasks ?? 41, icon: '✅', color: '#ECFDF5' },
          { label: 'In Progress', value: summary.inProgressTasks ?? 5, icon: '⏳', color: '#FFFBEB' },
          { label: 'High Priority', value: summary.overdueTasks ?? 2, icon: '⚠️', color: '#FEF2F2' },
        ].map(s => (
          <div key={s.label} className="card" style={{ background: s.color }}>
            <div style={{ fontSize: 22, marginBottom: 8 }}>{s.icon}</div>
            <p style={{ fontSize: 28, fontWeight: 800 }}>{s.value}</p>
            <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid-2">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h3 style={{ fontSize: 16, fontWeight: 700 }}>Tasks This Week</h3>
            <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>Oct 9–15</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 14, height: 160 }}>
            {vals.map((v, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 11, color: 'var(--text-muted)', fontWeight: 600 }}>{v}</span>
                <div style={{ width: '100%', borderRadius: 8, background: v === mx ? 'var(--primary)' : 'var(--border)', height: `${Math.max(12, (v / mx) * 110)}px`, transition: 'all 0.3s' }} />
                <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>{days[i % days.length]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 16 }}>By Category</h3>
          {categories.map(cat => (
            <div key={cat.name} style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 13.5, fontWeight: 500 }}>{cat.name}</span>
                <span style={{ fontSize: 12.5, color: 'var(--text-muted)' }}>{cat.pct}%</span>
              </div>
              <div style={{ height: 7, background: 'var(--border)', borderRadius: 4 }}>
                <div style={{ width: `${cat.pct}%`, height: '100%', background: cat.color, borderRadius: 4 }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Productivity Score</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 84, height: 84, borderRadius: '50%', border: '6px solid var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ fontSize: 24, fontWeight: 800, color: 'var(--primary)' }}>{summary.productivityScore ?? 82}</span>
          </div>
          <div>
            <p style={{ fontSize: 16, fontWeight: 700 }}>Good performance!</p>
            <p style={{ fontSize: 13.5, color: 'var(--text-muted)', lineHeight: 1.5, marginTop: 4 }}>
              You're in the top 25% of users. Keep completing tasks to reach 90+!
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
