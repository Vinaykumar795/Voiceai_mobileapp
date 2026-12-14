import { useAuth } from '../auth/AuthContext'
import { useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/WorkspaceContext'

export default function SettingsScreen() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const { profile } = useWorkspace()
  const handleSignOut = () => { logout(); navigate('/login', { replace: true }) }

  const sections = [
    {
      title: 'Account',
      items: [
        { icon: '👤', label: 'Profile', path: '/profile' },
        { icon: '🎨', label: 'Appearance', path: '/appearance' },
        { icon: '💎', label: 'Premium', path: '/premium', badge: 'PRO' },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { icon: '🔔', label: 'Notifications', path: '/notification-settings' },
        { icon: '🔐', label: 'Privacy', path: '/privacy' },
        { icon: '🛡️', label: 'Security', path: '/security' },
      ],
    },
    {
      title: 'More',
      items: [
        { icon: '🔗', label: 'Integrations', path: '/integrations' },
        { icon: '❓', label: 'Help & Support', path: '/help' },
        { icon: 'ℹ️', label: 'About', path: '/about' },
      ],
    },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage your account, appearance, and workspace preferences</p>
        </div>
        <button onClick={handleSignOut} style={{ padding: '10px 18px', borderRadius: 10, border: '1.5px solid var(--danger)', background: '#FEF2F2', color: 'var(--danger)', fontWeight: 700, fontSize: 13.5 }}>
          Sign Out
        </button>
      </div>

      <div
        onClick={() => navigate('/profile')}
        style={{ padding: 24, background: 'linear-gradient(135deg,#6C63FF,#9C8FFF)', borderRadius: 20, display: 'flex', gap: 16, alignItems: 'center', cursor: 'pointer', color: '#fff' }}
      >
        <div style={{ width: 60, height: 60, borderRadius: 16, background: 'rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>
          {profile.avatarEmoji || '😊'}
        </div>
        <div>
          <p style={{ fontWeight: 800, fontSize: 18 }}>{profile.firstName} {profile.lastName}</p>
          <p style={{ opacity: 0.8, fontSize: 13 }}>{profile.email} · {profile.plan}</p>
        </div>
        <span style={{ marginLeft: 'auto', opacity: 0.8, fontSize: 20 }}>›</span>
      </div>

      <div className="grid-3">
        {sections.map(sec => (
          <div key={sec.title} className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.5, padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
              {sec.title}
            </p>
            {sec.items.map((item, i) => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '14px 16px',
                  background: 'transparent',
                  borderBottom: i < sec.items.length - 1 ? '1px solid var(--border)' : 'none',
                  textAlign: 'left',
                  color: 'var(--text)',
                }}
              >
                <span style={{ fontSize: 18 }}>{item.icon}</span>
                <span style={{ flex: 1, fontSize: 14, fontWeight: 500 }}>{item.label}</span>
                {item.badge && <span className="tag tag-purple">{item.badge}</span>}
                <span style={{ color: 'var(--text-muted)', fontSize: 16 }}>›</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
