import { useNavigate } from 'react-router-dom'
import AuthSplitLayout from '../components/AuthSplitLayout'

export default function OnboardingTwo() {
  const navigate = useNavigate()
  return (
    <AuthSplitLayout emoji="🤖" headline="AI Learns Your Work Patterns" tagline="Our AI analyzes your productivity patterns and automatically suggests the best time for each task.">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {[0, 1, 2].map(i => <div key={i} style={{ width: i === 1 ? 24 : 8, height: 8, borderRadius: 4, background: i === 1 ? 'var(--primary)' : 'var(--border)' }} />)}
        </div>
        <button onClick={() => navigate('/login')} style={{ background: 'none', color: 'var(--text-secondary)', fontSize: 14, fontWeight: 600 }}>Skip</button>
      </div>
      <div style={{ width: 120, height: 120, borderRadius: 28, background: 'linear-gradient(135deg,#FFF0F5,#FFD6E4)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56, margin: '0 auto 24px' }}>🤖</div>
      <h2 style={{ fontSize: 26, fontWeight: 800, textAlign: 'center', marginBottom: 12 }}>AI Learns Your Work Patterns</h2>
      <p style={{ color: 'var(--text-secondary)', textAlign: 'center', fontSize: 14.5, lineHeight: 1.7, marginBottom: 28 }}>
        Our AI analyzes your productivity patterns and automatically suggests the best time for each task.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="btn-primary" onClick={() => navigate('/onboarding-3')}>Next →</button>
        <button className="btn-outline" onClick={() => navigate('/onboarding-1')}>← Back</button>
      </div>
    </AuthSplitLayout>
  )
}
