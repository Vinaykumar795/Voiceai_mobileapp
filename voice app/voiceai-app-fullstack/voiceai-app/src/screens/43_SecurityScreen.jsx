import TopBar from '../components/TopBar'

export default function SecurityScreen() {
  return (
    <div className="form-container">
      <TopBar title="Security" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {[
            { icon: '🔑', label: 'Change Password', desc: 'Last changed 30 days ago' },
            { icon: '📱', label: 'Two-Factor Auth', desc: 'Not enabled', badge: 'Recommended' },
            { icon: '👁', label: 'Active Sessions', desc: '2 active sessions' },
          ].map((item, i) => (
            <button key={item.label} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', background: 'transparent', borderBottom: i < 2 ? '1px solid var(--border)' : 'none', textAlign: 'left', color: 'var(--text)' }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{item.icon}</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 600 }}>{item.label}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{item.desc}</p>
              </div>
              {item.badge && <span className="tag tag-yellow">{item.badge}</span>}
              <span style={{ color: 'var(--text-muted)', fontSize: 16 }}>›</span>
            </button>
          ))}
        </div>
        <div className="card">
          <p style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>Recent Login Activity</p>
          {[
            { device: 'iPhone 14 Pro · iOS 17', loc: 'Mumbai, India', time: 'Now · Active' },
            { device: 'Chrome · macOS', loc: 'Hyderabad, India', time: '2 hours ago' },
            { device: 'Firefox · Windows', loc: 'Unknown', time: '3 days ago' },
          ].map((s, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, paddingBottom: i < 2 ? 12 : 0, marginBottom: i < 2 ? 12 : 0, borderBottom: i < 2 ? '1px solid var(--border)' : 'none' }}>
              <span style={{ fontSize: 18 }}>{i === 0 ? '📱' : '💻'}</span>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13.5, fontWeight: 600 }}>{s.device}</p>
                <p style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>{s.loc} · {s.time}</p>
              </div>
              {i > 0 && <button style={{ background: 'none', color: 'var(--danger)', fontSize: 12, fontWeight: 600 }}>Revoke</button>}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
