import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'

export default function PremiumScreen() {
  const navigate = useNavigate()
  const { updateProfile } = useWorkspace()
  const [plan, setPlan] = useState('yearly')
  const features = ['Unlimited tasks & projects', 'Advanced AI scheduling', 'Voice commands in all languages', 'Team collaboration (up to 20)', 'Priority support 24/7', 'Analytics & custom reports', 'Integrations with 50+ apps', 'Offline mode']

  const activate = async () => {
    await updateProfile({ plan: 'Premium Trial' })
    navigate('/home')
  }

  return (
    <div className="form-container">
      <TopBar title="Go Premium" />
      <div className="card" style={{ padding: 0, overflow: 'hidden', marginBottom: 20 }}>
        <div style={{ background: 'linear-gradient(135deg,#6C63FF,#9C8FFF)', padding: '32px 24px', textAlign: 'center', color: '#fff' }}>
          <div style={{ fontSize: 48, marginBottom: 10 }}>💎</div>
          <h2 style={{ fontSize: 24, fontWeight: 800 }}>VoiceAI Premium</h2>
          <p style={{ opacity: 0.85, fontSize: 14, marginTop: 6 }}>Unlock your full productivity potential</p>
        </div>
        <div style={{ padding: 24 }}>
          <div className="grid-2" style={{ marginBottom: 22 }}>
            {[{ k: 'monthly', price: '₹199', label: 'Monthly', sub: '/month' }, { k: 'yearly', price: '₹999', label: 'Yearly', sub: '/year', badge: 'Save 58%' }].map(p => (
              <button key={p.k} onClick={() => setPlan(p.k)} style={{ padding: '18px 14px', borderRadius: 16, border: `2px solid ${plan === p.k ? 'var(--primary)' : 'var(--border)'}`, background: plan === p.k ? 'var(--primary-light)' : 'var(--card)', position: 'relative' }}>
                {p.badge && <span style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)', background: 'var(--success)', color: '#fff', fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 10 }}>{p.badge}</span>}
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>{p.label}</p>
                <p style={{ fontSize: 24, fontWeight: 800, color: 'var(--primary)' }}>{p.price}</p>
                <p style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{p.sub}</p>
              </button>
            ))}
          </div>
          <div className="grid-2" style={{ gap: 10, marginBottom: 22 }}>
            {features.map(f => (
              <div key={f} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ width: 20, height: 20, borderRadius: '50%', background: '#ECFDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: 'var(--success)', flexShrink: 0 }}>✓</span>
                <p style={{ fontSize: 13.5 }}>{f}</p>
              </div>
            ))}
          </div>
          <button className="btn-primary" onClick={activate}>Start 7-Day Free Trial</button>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', marginTop: 10 }}>No credit card required · Cancel anytime</p>
        </div>
      </div>
    </div>
  )
}
