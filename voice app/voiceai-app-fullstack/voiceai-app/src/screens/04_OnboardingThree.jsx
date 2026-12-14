import { useNavigate } from 'react-router-dom'
import AuthSplitLayout from '../components/AuthSplitLayout'

export default function OnboardingThree() {
  const navigate = useNavigate()
  return (
    <AuthSplitLayout emoji="📊" headline="Track Progress & Boost Focus" tagline="Real-time dashboards, focus timers, and team collaboration — all in one place.">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {[0, 1, 2].map(i => <div key={i} style={{ width: i === 2 ? 24 : 8, height: 8, borderRadius: 4, background: i === 2 ? 'var(--primary)' : 'var(--border)' }} />)}
        </div>
        <button onClick={() => navigate('/login')} style={{ background: 'none', color: 'var(--text-secondary)', fontSize: 14, fontWeight: 600 }}>Skip</button>
      </div>
      <div style={{ width: 120, height: 120, borderRadius: 28, background: 'linear-gradient(135deg,#ECFDF5,#D1FAE5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56, margin: '0 auto 24px' }}>📊</div>
      <h2 style={{ fontSize: 26, fontWeight: 800, textAlign: 'center', marginBottom: 12 }}>Track Progress & Boost Focus</h2>
      <p style={{ color: 'var(--text-secondary)', textAlign: 'center', fontSize: 14.5, lineHeight: 1.7, marginBottom: 28 }}>
        Real-time dashboards, focus timers, and team collaboration — all in one place.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="btn-primary" onClick={() => navigate('/register')}>Get Started →</button>
        <button className="btn-outline" onClick={() => navigate('/login')}>Already have account</button>
      </div>
    </AuthSplitLayout>
  )
}
