import { useNavigate, useLocation } from 'react-router-dom'

const tabs = [
  { path: '/home', icon: '🏠', label: 'Home' },
  { path: '/tasks', icon: '✅', label: 'Tasks' },
  { path: '/voice', icon: '🎙️', label: 'Voice', special: true },
  { path: '/analytics', icon: '📊', label: 'Stats' },
  { path: '/settings', icon: '⚙️', label: 'Settings' },
]

export default function BottomNav() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="mobile-bottom-nav">
      <nav style={{
        height: 'var(--nav-height)',
        background: 'var(--card)',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-around',
        padding: '0 8px',
        boxShadow: '0 -4px 20px rgba(0,0,0,0.06)',
      }}>
        {tabs.map(tab => {
          const active = location.pathname === tab.path
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 3,
                background: tab.special ? 'linear-gradient(135deg,#6C63FF,#9C8FFF)' : 'transparent',
                border: 'none',
                borderRadius: tab.special ? '50%' : 8,
                width: 52,
                height: 52,
                justifyContent: 'center',
                boxShadow: tab.special ? '0 4px 14px rgba(108,99,255,0.45)' : 'none',
                marginTop: tab.special ? -18 : 0,
                position: 'relative',
              }}
            >
              <span style={{ fontSize: tab.special ? 20 : 18 }}>{tab.icon}</span>
              {!tab.special && (
                <span style={{
                  fontSize: 10,
                  fontWeight: active ? 700 : 400,
                  color: active ? 'var(--primary)' : 'var(--text-muted)',
                }}>{tab.label}</span>
              )}
            </button>
          )
        })}
      </nav>
    </div>
  )
}
