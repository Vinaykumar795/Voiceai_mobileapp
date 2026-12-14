import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'

export default function InviteTeam() {
  const navigate = useNavigate()
  const { teamInvites, inviteTeamMember } = useWorkspace()
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('Member')
  const [copied, setCopied] = useState(false)

  const send = async () => {
    if (!email.trim()) return
    await inviteTeamMember(email.trim(), role)
    setEmail('')
    navigate('/team')
  }

  return (
    <div className="form-container">
      <TopBar title="Invite Team Members" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
        <div className="card" style={{ background: 'linear-gradient(135deg,#EEF0FF,#E0DBFF)', textAlign: 'center' }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>👥</div>
          <p style={{ fontWeight: 700, fontSize: 16 }}>Invite via Link</p>
          <div style={{ display: 'flex', gap: 10, marginTop: 14, background: '#fff', borderRadius: 12, padding: '8px 14px', alignItems: 'center', maxWidth: 460, marginInline: 'auto' }}>
            <p style={{ flex: 1, fontSize: 12.5, color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>https://voiceai.app/invite/abc123</p>
            <button
              onClick={() => { navigator.clipboard?.writeText('https://voiceai.app/invite/abc123'); setCopied(true) }}
              style={{ background: 'var(--primary)', borderRadius: 8, color: '#fff', padding: '7px 14px', fontSize: 12.5, fontWeight: 700 }}
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Invite by Email</p>
            <input className="input-field" type="email" placeholder="colleague@company.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>Role</p>
            <div style={{ display: 'flex', gap: 10 }}>
              {['Admin', 'Member', 'Viewer'].map(r => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  style={{
                    flex: 1,
                    padding: '10px 0',
                    borderRadius: 10,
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
          <button className="btn-primary" onClick={send}>Send Invitation</button>
        </div>

        <div className="card">
          <p style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>Pending Invites ({teamInvites.length})</p>
          {teamInvites.map((inv, idx) => (
            <div key={inv.id || idx} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: idx < teamInvites.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <span>📧</span>
              <p style={{ flex: 1, fontSize: 13.5 }}>{inv.email}</p>
              <span style={{ fontSize: 12, color: 'var(--warning)', fontWeight: 600 }}>{inv.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
