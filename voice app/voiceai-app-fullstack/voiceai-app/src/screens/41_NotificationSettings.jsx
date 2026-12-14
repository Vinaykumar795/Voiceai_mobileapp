import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'

export default function NotificationSettings() {
  const { preferences, updatePreferences } = useWorkspace()
  const settings = preferences.notifications || {}
  const toggle = k => updatePreferences({ notifications: { ...settings, [k]: !settings[k] } })
  const items = [
    { k: 'taskReminders', icon: '⏰', label: 'Task Reminders', desc: 'Get notified before tasks are due' },
    { k: 'aiInsights', icon: '🤖', label: 'AI Insights', desc: 'Smart suggestions from your AI assistant' },
    { k: 'teamUpdates', icon: '👥', label: 'Team Updates', desc: 'Activity from your team members' },
    { k: 'weeklyReport', icon: '📊', label: 'Weekly Report', desc: 'Summary of your weekly productivity' },
    { k: 'sound', icon: '🔊', label: 'Sound', desc: 'Play notification sounds' },
    { k: 'vibration', icon: '📳', label: 'Vibration', desc: 'Vibrate for notifications' },
  ]
  return (
    <div className="form-container">
      <TopBar title="Notifications" />
      <div className="card" style={{ marginBottom: 16, background: '#FFFBEB' }}>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <span style={{ fontSize: 20 }}>⚡</span>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 13.5, fontWeight: 700, color: '#1A1D2E' }}>Quiet Hours</p>
            <p style={{ fontSize: 12.5, color: '#6B7280', marginTop: 2 }}>10:00 PM – 8:00 AM · No notifications</p>
          </div>
          <button style={{ padding: '6px 12px', borderRadius: 8, background: 'var(--warning)', color: '#fff', fontSize: 12, fontWeight: 700 }}>Edit</button>
        </div>
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {items.map((item, i) => (
          <div key={item.k} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', borderBottom: i < items.length - 1 ? '1px solid var(--border)' : 'none' }}>
            <span style={{ fontSize: 20 }}>{item.icon}</span>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: 14, fontWeight: 600 }}>{item.label}</p>
              <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{item.desc}</p>
            </div>
            <button onClick={() => toggle(item.k)} style={{ width: 46, height: 26, borderRadius: 13, background: settings[item.k] ? 'var(--primary)' : 'var(--border)', position: 'relative', flexShrink: 0 }}>
              <span style={{ position: 'absolute', top: 3, left: settings[item.k] ? 22 : 3, width: 20, height: 20, borderRadius: '50%', background: '#fff', transition: 'all 0.2s', display: 'block' }} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
