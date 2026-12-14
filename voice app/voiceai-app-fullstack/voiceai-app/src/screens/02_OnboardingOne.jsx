import { useNavigate } from 'react-router-dom'
import AuthSplitLayout from '../components/AuthSplitLayout'

export default function OnboardingOne() {
  const navigate = useNavigate()
  return (
    <AuthSplitLayout emoji="🎙️" headline="Speak to Manage Your Tasks" tagline='Just say "Add a meeting with John tomorrow at 3pm" and it is done. Your voice is your command.'>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {[0, 1, 2].map(i => <div key={i} style={{ width: i === 0 ? 24 : 8, height: 8, borderRadius: 4, background: i === 0 ? 'var(--primary)' : 'var(--border)' }} />)}
        </div>
        <button onClick={() => navigate('/login')} style={{ background: 'none', color: 'var(--text-secondary)', fontSize: 14, fontWeight: 600 }}>Skip</button>
      </div>
      <div style={{ width: 120, height: 120, borderRadius: 28, background: 'linear-gradient(135deg,#EEF0FF,#E0DBFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 56, margin: '0 auto 24px' }}>🎙️</div>
      <h2 style={{ fontSize: 26, fontWeight: 800, textAlign: 'center', marginBottom: 12 }}>Speak to Manage Your Tasks</h2>
      <p style={{ color: 'var(--text-secondary)', textAlign: 'center', fontSize: 14.5, lineHeight: 1.7, marginBottom: 28 }}>
        Just say "Add a meeting with John tomorrow at 3pm" and it's done. Your voice is your command.
      </p>
      <button className="btn-primary" onClick={() => navigate('/onboarding-2')}>Next →</button>
    </AuthSplitLayout>
  )
}
