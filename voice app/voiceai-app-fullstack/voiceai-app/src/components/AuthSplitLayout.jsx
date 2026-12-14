export default function AuthSplitLayout({
  emoji = '🎙️',
  headline = 'VoiceAI Task Manager',
  tagline = 'Speak naturally, organize effortlessly, and stay synchronized across web and mobile.',
  bullets = [
    'Voice-powered task & reminder creation',
    'AI productivity insights & focus timer',
    'Real-time sync across Web & Flutter Mobile',
  ],
  children,
}) {
  return (
    <div className="auth-split">
      <div className="auth-hero">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 44, height: 44, borderRadius: 14, background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>
            🎙️
          </div>
          <div>
            <p style={{ fontSize: 18, fontWeight: 800 }}>VoiceAI</p>
            <p style={{ fontSize: 12, opacity: 0.8 }}>Task Manager</p>
          </div>
        </div>

        <div style={{ maxWidth: 480 }}>
          <div style={{ width: 88, height: 88, borderRadius: 24, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44, marginBottom: 28 }}>
            {emoji}
          </div>
          <h1 style={{ fontSize: 38, fontWeight: 800, lineHeight: 1.2, marginBottom: 16 }}>{headline}</h1>
          <p style={{ fontSize: 16, lineHeight: 1.7, opacity: 0.9, marginBottom: 28 }}>{tagline}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {bullets.map(b => (
              <div key={b} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(255,255,255,0.22)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 12 }}>✓</span>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{b}</span>
              </div>
            ))}
          </div>
        </div>

        <p style={{ fontSize: 12, opacity: 0.7 }}>© 2024 VoiceAI Inc. · Web & Mobile Workspace</p>
      </div>

      <div className="auth-panel">
        <div className="auth-card">{children}</div>
      </div>
    </div>
  )
}
