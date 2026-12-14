import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthSplitLayout from '../components/AuthSplitLayout'
import { useWorkspace } from '../context/WorkspaceContext'

export default function ProfileSetup() {
  const navigate = useNavigate()
  const { profile, updateProfile } = useWorkspace()
  const [name, setName] = useState(`${profile.firstName || ''} ${profile.lastName || ''}`.trim())
  const [role, setRole] = useState(profile.roleTag || '')
  const roles = ['Student', 'Developer', 'Designer', 'Manager', 'Entrepreneur', 'Other']

  const handleContinue = async () => {
    const parts = name.trim().split(/\s+/)
    await updateProfile({
      firstName: parts[0] || profile.firstName,
      lastName: parts.slice(1).join(' ') || profile.lastName,
      roleTag: role,
    })
    navigate('/permissions')
  }

  return (
    <AuthSplitLayout emoji="👤" headline="Set Up Your Profile" tagline="Help us personalize your workspace across desktop web and Flutter mobile.">
      <div style={{ fontSize: 40, marginBottom: 16 }}>👤</div>
      <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>Set Up Your Profile</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: 14.5 }}>Help us personalize your experience</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ width: 84, height: 84, borderRadius: '50%', background: 'linear-gradient(135deg,#6C63FF,#C4B5FD)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, position: 'relative' }}>
            {profile.avatarEmoji || '😊'}
            <div style={{ position: 'absolute', bottom: 0, right: 0, width: 26, height: 26, borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, border: '2px solid #fff' }}>+</div>
          </div>
        </div>
        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, display: 'block' }}>Display Name</label>
          <input className="input-field" value={name} onChange={e => setName(e.target.value)} placeholder="John Doe" />
        </div>
        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 10, display: 'block' }}>I am a...</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {roles.map(r => (
              <button
                key={r}
                onClick={() => setRole(r)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 20,
                  border: `1.5px solid ${role === r ? 'var(--primary)' : 'var(--border)'}`,
                  background: role === r ? 'var(--primary-light)' : 'var(--card)',
                  color: role === r ? 'var(--primary)' : 'var(--text-secondary)',
                  fontWeight: 600,
                  fontSize: 13,
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <button className="btn-primary" onClick={handleContinue}>Continue →</button>
      </div>
    </AuthSplitLayout>
  )
}
