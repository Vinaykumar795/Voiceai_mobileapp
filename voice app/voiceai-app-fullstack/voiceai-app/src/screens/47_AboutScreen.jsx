import TopBar from '../components/TopBar'

export default function AboutScreen() {
  return (
    <div className="form-container">
      <TopBar title="About" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card" style={{ textAlign: 'center', padding: 28 }}>
          <div style={{ width: 80, height: 80, borderRadius: 22, background: 'linear-gradient(135deg,#6C63FF,#9C8FFF)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, margin: '0 auto 14px' }}>🎙️</div>
          <h2 style={{ fontSize: 22, fontWeight: 800 }}>VoiceAI Task Manager</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: 13.5, marginTop: 4 }}>Version 2.5.0 · Build 250</p>
          <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.8, marginTop: 16, maxWidth: 560, marginInline: 'auto' }}>
            VoiceAI is an AI-powered task management app that lets you manage your work, goals, and habits using the power of your voice. Built for productivity-focused individuals and teams.
          </p>
        </div>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {[
            { label: 'Version', value: '2.5.0' },
            { label: 'Build', value: '250' },
            { label: 'Released', value: 'October 2024' },
            { label: 'Platform', value: 'Android / iOS / Web' },
          ].map((item, i) => (
            <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '13px 18px', borderBottom: i < 3 ? '1px solid var(--border)' : 'none' }}>
              <span style={{ fontSize: 13.5, color: 'var(--text-secondary)', fontWeight: 500 }}>{item.label}</span>
              <span style={{ fontSize: 13.5, fontWeight: 600 }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
