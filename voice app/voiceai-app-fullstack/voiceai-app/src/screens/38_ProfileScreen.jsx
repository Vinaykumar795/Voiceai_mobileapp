import { useAuth } from '../auth/AuthContext'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'

export default function ProfileScreen() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const { profile, profileStats } = useWorkspace()
  const handleSignOut = () => { logout(); navigate('/login', { replace: true }) }

  const stats = [
    [profileStats.tasks ?? 48, 'Tasks'],
    [profileStats.projects ?? 12, 'Projects'],
    [profileStats.score ?? 82, 'Score'],
    [profileStats.streak ?? 20, 'Streak'],
  ]
  const menu = [
    { icon: '✏️', label: 'Edit Profile', path: '/edit-profile' },
    { icon: '🎯', label: 'My Goals', path: '/goals' },
    { icon: '📊', label: 'Analytics', path: '/analytics' },
    { icon: '🔗', label: 'Integrations', path: '/integrations' },
    { icon: '💎', label: 'Go Premium', path: '/premium' },
  ]

  return (
    <div className="form-container">
      <TopBar title="Profile" right={<button onClick={() => navigate('/edit-profile')} className="btn-outline" style={{ width: 'auto', padding: '7px 14px' }}>Edit</button>} />
      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 20 }}>
        <div style={{ background: 'linear-gradient(135deg,#6C63FF,#9C8FFF)', padding: '32px 24px', textAlign: 'center', color: '#fff' }}>
          <div style={{ width: 84, height: 84, borderRadius: '50%', background: 'rgba(255,255,255,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, margin: '0 auto 12px', border: '3px solid rgba(255,255,255,0.5)' }}>
            {profile.avatarEmoji || '😊'}
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 800 }}>{profile.firstName} {profile.lastName}</h2>
          <p style={{ opacity: 0.85, fontSize: 13.5, marginTop: 4 }}>{profile.email}</p>
          <span style={{ display: 'inline-block', marginTop: 10, padding: '4px 14px', borderRadius: 20, background: 'rgba(255,255,255,0.2)', fontSize: 12, fontWeight: 600 }}>
            {profile.plan}
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center', padding: 20 }}>
          {stats.map(([v, l]) => (
            <div key={l}>
              <p style={{ fontSize: 22, fontWeight: 800, color: 'var(--primary)' }}>{v}</p>
              <p style={{ fontSize: 12, color: 'var(--text-muted)' }}>{l}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 18 }}>
        {menu.map((m, i) => (
          <button
            key={m.path}
            onClick={() => navigate(m.path)}
            style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', background: 'transparent', borderBottom: i < menu.length - 1 ? '1px solid var(--border)' : 'none', textAlign: 'left', color: 'var(--text)' }}
          >
            <span style={{ fontSize: 20 }}>{m.icon}</span>
            <span style={{ flex: 1, fontSize: 14.5, fontWeight: 500 }}>{m.label}</span>
            <span style={{ color: 'var(--text-muted)', fontSize: 16 }}>›</span>
          </button>
        ))}
      </div>

      <button onClick={handleSignOut} style={{ width: '100%', padding: 13, borderRadius: 14, border: '1.5px solid var(--danger)', background: '#FEF2F2', color: 'var(--danger)', fontWeight: 700, fontSize: 14 }}>
        Sign Out
      </button>
    </div>
  )
}
