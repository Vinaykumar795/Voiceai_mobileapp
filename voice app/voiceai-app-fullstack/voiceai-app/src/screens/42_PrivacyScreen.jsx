import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'

export default function PrivacyScreen() {
  const { preferences, updatePreferences } = useWorkspace()
  const settings = preferences.privacy || {}
  const toggle = k => updatePreferences({ privacy: { ...settings, [k]: !settings[k] } })
  return (
    <div className="form-container">
      <TopBar title="Privacy" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card" style={{ background: '#EFF6FF' }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <span style={{ fontSize: 20 }}>🔒</span>
            <p style={{ fontSize: 13.5, color: '#1A1D2E', lineHeight: 1.6 }}>Your data is encrypted end-to-end. We never sell your personal information to third parties.</p>
          </div>
        </div>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {[
            { k: 'analytics', label: 'Usage Analytics', desc: 'Help improve the app by sharing anonymous usage data' },
            { k: 'aiLearning', label: 'AI Personalization', desc: 'Allow AI to learn from your habits for better suggestions' },
            { k: 'shareData', label: 'Share with Team', desc: 'Allow team members to see your task statistics' },
          ].map((item, i) => (
            <div key={item.k} style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 600 }}>{item.label}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{item.desc}</p>
              </div>
              <button onClick={() => toggle(item.k)} style={{ width: 46, height: 26, borderRadius: 13, background: settings[item.k] ? 'var(--primary)' : 'var(--border)', position: 'relative', flexShrink: 0 }}>
                <span style={{ position: 'absolute', top: 3, left: settings[item.k] ? 22 : 3, width: 20, height: 20, borderRadius: '50%', background: '#fff', display: 'block', transition: 'all 0.2s' }} />
              </button>
            </div>
          ))}
        </div>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {['Download My Data', 'Delete My Account'].map((label, i) => (
            <button key={label} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', background: 'transparent', borderBottom: i === 0 ? '1px solid var(--border)' : 'none', color: i === 1 ? 'var(--danger)' : 'var(--text)', fontSize: 14, fontWeight: 600 }}>
              {label} <span style={{ fontSize: 16 }}>›</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
