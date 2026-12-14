import { useNavigate } from 'react-router-dom'
import AuthSplitLayout from '../components/AuthSplitLayout'

export default function OfflineScreen() {
  const navigate = useNavigate()
  return (
    <AuthSplitLayout emoji="📡" headline="Offline Mode Ready" tagline="No internet connection detected. You can keep viewing your cached workspace and reconnect anytime.">
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>📡</div>
        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>You're Offline</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: 14.5, lineHeight: 1.7, marginBottom: 24 }}>
          No internet connection detected. Don't worry — your tasks and data are saved locally and will sync when you're back online.
        </p>
        <div className="card" style={{ marginBottom: 24, background: '#FFFBEB', textAlign: 'left' }}>
          <p style={{ fontWeight: 700, fontSize: 14, marginBottom: 8 }}>Available Offline:</p>
          {['View saved tasks', 'Create new tasks', 'Mark tasks complete', 'View your calendar'].map((item, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: i < 3 ? 6 : 0 }}>
              <span style={{ color: 'var(--success)', fontWeight: 700 }}>✓</span>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{item}</p>
            </div>
          ))}
        </div>
        <button className="btn-primary" onClick={() => navigate('/home')}>Continue Offline</button>
        <button onClick={() => window.location.reload()} style={{ background: 'none', color: 'var(--primary)', fontWeight: 600, fontSize: 14, marginTop: 16 }}>
          🔄 Try to Reconnect
        </button>
      </div>
    </AuthSplitLayout>
  )
}
