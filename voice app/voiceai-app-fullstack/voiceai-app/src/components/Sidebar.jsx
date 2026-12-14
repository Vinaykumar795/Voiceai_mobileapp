import { useLocation, useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/WorkspaceContext'

const NAV_GROUPS = [
  {
    title: 'Workspace',
    items: [
      { path: '/home', icon: '🏠', label: 'Dashboard' },
      { path: '/tasks', icon: '✅', label: 'My Tasks' },
      { path: '/voice', icon: '🎙️', label: 'VoiceAI Studio' },
      { path: '/calendar', icon: '📅', label: 'Calendar' },
      { path: '/projects', icon: '🚀', label: 'Projects' },
    ],
  },
  {
    title: 'Productivity',
    items: [
      { path: '/goals', icon: '🎯', label: 'Goals' },
      { path: '/habits', icon: '🔥', label: 'Habits' },
      { path: '/reminders', icon: '⏰', label: 'Reminders' },
      { path: '/focus-mode', icon: '🧘', label: 'Focus Mode' },
    ],
  },
  {
    title: 'Intelligence & Team',
    items: [
      { path: '/analytics', icon: '📊', label: 'Analytics' },
      { path: '/ai-insights', icon: '🤖', label: 'AI Insights' },
      { path: '/ai-chat', icon: '💬', label: 'AI Assistant' },
      { path: '/team', icon: '👥', label: 'Team' },
    ],
  },
  {
    title: 'Account',
    items: [
      { path: '/settings', icon: '⚙️', label: 'Settings' },
      { path: '/help', icon: '❓', label: 'Help & Support' },
      { path: '/premium', icon: '💎', label: 'Premium' },
    ],
  },
]

export default function Sidebar({ open, onClose }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { profile } = useWorkspace()

  const go = path => {
    navigate(path)
    onClose?.()
  }

  return (
    <>
      <div className={`sidebar-backdrop ${open ? 'open' : ''}`} onClick={onClose} />
      <aside className={`web-sidebar ${open ? 'open' : ''}`}>
        <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 38, height: 38, borderRadius: 12, background: 'linear-gradient(135deg,#6C63FF,#9C8FFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>
            🎙️
          </div>
          <div>
            <p style={{ fontSize: 16, fontWeight: 800, color: 'var(--text)', lineHeight: 1.2 }}>VoiceAI</p>
            <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>Task Workspace</p>
          </div>
        </div>

        <nav style={{ flex: 1, overflowY: 'auto', padding: '14px 12px', display: 'flex', flexDirection: 'column', gap: 18 }}>
          {NAV_GROUPS.map(group => (
            <div key={group.title}>
              <p style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 0.6, padding: '0 10px', marginBottom: 6 }}>
                {group.title}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {group.items.map(item => {
                  const active = location.pathname === item.path
                  return (
                    <button
                      key={item.path}
                      onClick={() => go(item.path)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '9px 12px',
                        borderRadius: 10,
                        background: active ? 'var(--primary-light)' : 'transparent',
                        color: active ? 'var(--primary)' : 'var(--text-secondary)',
                        fontWeight: active ? 700 : 500,
                        fontSize: 13.5,
                        textAlign: 'left',
                        width: '100%',
                        transition: 'all 0.15s',
                      }}
                    >
                      <span style={{ fontSize: 16 }}>{item.icon}</span>
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        <div style={{ padding: 12, borderTop: '1px solid var(--border)' }}>
          <button
            onClick={() => go('/profile')}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 12px',
              borderRadius: 12,
              background: 'var(--bg)',
              textAlign: 'left',
            }}
          >
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,#6C63FF,#9C8FFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
              {profile.avatarEmoji || '😊'}
            </div>
            <div style={{ minWidth: 0, flex: 1 }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--text)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {profile.firstName} {profile.lastName}
              </p>
              <p style={{ fontSize: 11, color: 'var(--text-muted)' }}>{profile.plan}</p>
            </div>
          </button>
        </div>
      </aside>
    </>
  )
}
