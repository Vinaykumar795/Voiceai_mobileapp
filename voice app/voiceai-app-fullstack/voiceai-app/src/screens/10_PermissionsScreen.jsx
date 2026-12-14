import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthSplitLayout from '../components/AuthSplitLayout'
import { useWorkspace } from '../context/WorkspaceContext'

export default function PermissionsScreen() {
  const navigate = useNavigate()
  const { updatePreferences } = useWorkspace()
  const [granted, setGranted] = useState({ mic: false, notif: false, cal: false })
  const perms = [
    { key: 'mic', icon: '🎙️', title: 'Microphone', desc: 'Required for voice commands and dictation', color: '#EEF0FF' },
    { key: 'notif', icon: '🔔', title: 'Notifications', desc: 'Get reminders and task alerts on time', color: '#FFFBEB' },
    { key: 'cal', icon: '📅', title: 'Calendar Access', desc: 'Sync tasks with your device calendar', color: '#ECFDF5' },
  ]

  const finish = async allowAll => {
    await updatePreferences({ permissions: allowAll ? { mic: true, notif: true, cal: true } : granted })
    navigate('/home')
  }

  return (
    <AuthSplitLayout emoji="🔒" headline="App Permissions" tagline="Enable microphone, notifications, and calendar sync for the full VoiceAI experience.">
      <div style={{ fontSize: 42, marginBottom: 14 }}>🔒</div>
      <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>App Permissions</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 22, fontSize: 14.5 }}>We need a few permissions to give you the best experience</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 22 }}>
        {perms.map(p => (
          <div key={p.key} className="card" style={{ display: 'flex', alignItems: 'center', gap: 14, padding: 14 }}>
            <div style={{ width: 46, height: 46, borderRadius: 12, background: p.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{p.icon}</div>
            <div style={{ flex: 1 }}>
              <p style={{ fontWeight: 700, fontSize: 14 }}>{p.title}</p>
              <p style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.4 }}>{p.desc}</p>
            </div>
            <button onClick={() => setGranted(g => ({ ...g, [p.key]: !g[p.key] }))} style={{ width: 48, height: 26, borderRadius: 13, background: granted[p.key] ? 'var(--primary)' : 'var(--border)', position: 'relative', flexShrink: 0 }}>
              <span style={{ position: 'absolute', top: 3, left: granted[p.key] ? 24 : 3, width: 20, height: 20, borderRadius: '50%', background: '#fff', transition: 'all 0.2s', display: 'block' }} />
            </button>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button className="btn-primary" onClick={() => finish(true)}>Allow All & Continue →</button>
        <button className="btn-outline" onClick={() => finish(false)}>Skip for Now</button>
      </div>
    </AuthSplitLayout>
  )
}
