import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'

export default function NotificationsScreen() {
  const { notifications, clearNotifications } = useWorkspace()
  const colors = { success: '#ECFDF5', warning: '#FFFBEB', info: '#EFF6FF' }
  const unread = notifications.filter(n => n.unread)
  const earlier = notifications.filter(n => !n.unread)

  return (
    <div className="form-container">
      <TopBar
        title="Notifications"
        right={<button onClick={clearNotifications} style={{ background: 'none', color: 'var(--primary)', fontSize: 13, fontWeight: 600 }}>Clear all</button>}
      />
      {notifications.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 48 }}>
          <p style={{ fontSize: 15, color: 'var(--text-muted)' }}>All caught up!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {unread.length > 0 && <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5 }}>New</p>}
          {unread.map(n => (
            <div key={n.id} className="card" style={{ display: 'flex', gap: 14, borderLeft: `3px solid ${n.type === 'success' ? 'var(--success)' : n.type === 'warning' ? 'var(--warning)' : 'var(--info)'}` }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: colors[n.type] || '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{n.icon}</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 700 }}>{n.title}</p>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 3, lineHeight: 1.5 }}>{n.body}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{n.time}</p>
              </div>
            </div>
          ))}
          {earlier.length > 0 && <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginTop: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>Earlier</p>}
          {earlier.map(n => (
            <div key={n.id} className="card" style={{ display: 'flex', gap: 14, opacity: 0.75 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: colors[n.type] || '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{n.icon}</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 600 }}>{n.title}</p>
                <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 3, lineHeight: 1.5 }}>{n.body}</p>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>{n.time}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
