import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'

export default function HelpSupport() {
  const navigate = useNavigate()
  const faqs = ['How do I use voice commands?', 'How to create recurring tasks?', 'Can I share tasks with my team?', 'How does AI scheduling work?']
  return (
    <div className="form-container">
      <TopBar title="Help & Support" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <button onClick={() => navigate('/ai-chat')} style={{ width: '100%', padding: '20px 24px', borderRadius: 20, background: 'linear-gradient(135deg,#6C63FF,#9C8FFF)', display: 'flex', alignItems: 'center', gap: 16, textAlign: 'left', color: '#fff' }}>
          <span style={{ fontSize: 30 }}>🤖</span>
          <div>
            <p style={{ fontWeight: 700, fontSize: 16 }}>Ask AI Assistant</p>
            <p style={{ opacity: 0.8, fontSize: 13 }}>Get instant help from your AI</p>
          </div>
          <span style={{ marginLeft: 'auto', opacity: 0.8, fontSize: 20 }}>›</span>
        </button>

        <div className="grid-2">
          {[
            { icon: '📖', label: 'User Guide', desc: 'Learn all features' },
            { icon: '🎥', label: 'Video Tutorials', desc: 'Step-by-step videos' },
            { icon: '📧', label: 'Contact Support', desc: 'support@voiceai.app' },
            { icon: '🐛', label: 'Report a Bug', desc: 'Help us improve' },
          ].map(item => (
            <button key={item.label} className="card" style={{ display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left' }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{item.icon}</div>
              <div>
                <p style={{ fontSize: 14.5, fontWeight: 600 }}>{item.label}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{item.desc}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="card">
          <p style={{ fontSize: 15, fontWeight: 700, marginBottom: 12 }}>Popular FAQs</p>
          {faqs.map((q, i) => (
            <button key={i} onClick={() => navigate('/faq')} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', background: 'transparent', borderBottom: i < faqs.length - 1 ? '1px solid var(--border)' : 'none', textAlign: 'left', color: 'var(--text)' }}>
              <span style={{ fontSize: 13.5, fontWeight: 500 }}>{q}</span>
              <span style={{ color: 'var(--primary)', fontSize: 16 }}>›</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
