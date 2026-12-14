import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'

export default function AppearanceScreen() {
  const navigate = useNavigate()
  const { preferences, updatePreferences } = useWorkspace()
  const [theme, setTheme] = useState(preferences.theme || 'light')
  const [accent, setAccent] = useState(preferences.accent || '#6C63FF')
  const [fontSize, setFontSize] = useState(preferences.fontSize || 'medium')
  const [compactMode, setCompactMode] = useState(Boolean(preferences.compactMode))
  const [animations, setAnimations] = useState(preferences.animations !== false)
  const [highContrast, setHighContrast] = useState(Boolean(preferences.highContrast))
  const accents = ['#6C63FF', '#FF6584', '#43E97B', '#F59E0B', '#3B82F6', '#EF4444']

  const save = async () => {
    await updatePreferences({ theme, accent, fontSize, compactMode, animations, highContrast })
    navigate('/settings')
  }

  return (
    <div className="form-container">
      <TopBar title="Appearance" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="card">
          <p style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 14 }}>Theme</p>
          <div style={{ display: 'flex', gap: 12 }}>
            {['light', 'dark', 'system'].map(t => (
              <button key={t} onClick={() => setTheme(t)} style={{ flex: 1, padding: '14px 0', borderRadius: 12, border: `2px solid ${theme === t ? 'var(--primary)' : 'var(--border)'}`, background: theme === t ? 'var(--primary-light)' : 'var(--card)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 22 }}>{t === 'light' ? '☀️' : t === 'dark' ? '🌙' : '📱'}</span>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: theme === t ? 'var(--primary)' : 'var(--text-secondary)', textTransform: 'capitalize' }}>{t}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="card">
          <p style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 14 }}>Accent Color</p>
          <div style={{ display: 'flex', gap: 12 }}>
            {accents.map(c => (
              <button key={c} onClick={() => setAccent(c)} style={{ width: 38, height: 38, borderRadius: '50%', background: c, border: accent === c ? '3px solid var(--text)' : '3px solid transparent', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {accent === c && <span style={{ color: '#fff', fontSize: 14, fontWeight: 700 }}>✓</span>}
              </button>
            ))}
          </div>
        </div>
        <div className="card">
          <p style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 14 }}>Font Size</p>
          <div style={{ display: 'flex', gap: 10 }}>
            {['small', 'medium', 'large'].map(s => (
              <button key={s} onClick={() => setFontSize(s)} style={{ flex: 1, padding: '10px 0', borderRadius: 12, border: `1.5px solid ${fontSize === s ? 'var(--primary)' : 'var(--border)'}`, background: fontSize === s ? 'var(--primary-light)' : 'var(--card)', color: fontSize === s ? 'var(--primary)' : 'var(--text-secondary)', fontWeight: 600, fontSize: s === 'small' ? 11 : s === 'medium' ? 13 : 15, textTransform: 'capitalize' }}>{s}</button>
            ))}
          </div>
        </div>
        <div className="card">
          {[
            ['Compact Mode', 'Show more content on screen', compactMode, setCompactMode],
            ['Animations', 'Enable smooth transitions', animations, setAnimations],
            ['High Contrast', 'Improve readability', highContrast, setHighContrast],
          ].map(([label, desc, val, setter], i) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: i < 2 ? 14 : 0, marginBottom: i < 2 ? 14 : 0, borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 600 }}>{label}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{desc}</p>
              </div>
              <button onClick={() => setter(!val)} style={{ width: 46, height: 26, borderRadius: 13, background: val ? 'var(--primary)' : 'var(--border)', position: 'relative' }}>
                <span style={{ position: 'absolute', top: 3, left: val ? 22 : 3, width: 20, height: 20, borderRadius: '50%', background: '#fff', transition: 'all 0.2s', display: 'block' }} />
              </button>
            </div>
          ))}
        </div>
        <button className="btn-primary" onClick={save}>Save Preferences</button>
      </div>
    </div>
  )
}
