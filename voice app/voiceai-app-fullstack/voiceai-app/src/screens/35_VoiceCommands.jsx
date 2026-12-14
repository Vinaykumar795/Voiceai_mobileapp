import TopBar from '../components/TopBar'

export default function VoiceCommands() {
  const cmds = [
    { cat: 'Tasks', items: ['Add task [title] for [date]', 'Show my tasks for today', 'Mark [task name] as done', 'Delete task [task name]', 'What tasks are due today?'] },
    { cat: 'Calendar', items: ['Schedule meeting on [date] at [time]', 'Show my calendar for tomorrow', "What's on my schedule today?"] },
    { cat: 'Reminders', items: ['Remind me to [task] at [time]', 'Set reminder for [task] tomorrow'] },
    { cat: 'Navigation', items: ['Open analytics', 'Go to settings', 'Show team members', 'Open projects'] },
  ]
  return (
    <div>
      <TopBar title="Voice Commands" />
      <div className="card" style={{ background: 'var(--primary-light)', marginBottom: 22, display: 'flex', gap: 12, alignItems: 'center' }}>
        <span style={{ fontSize: 22 }}>💡</span>
        <p style={{ fontSize: 14, lineHeight: 1.6 }}>
          Say <strong>"Hey VoiceAI"</strong> followed by any command below. Our AI understands natural language — no need to memorize exact phrases!
        </p>
      </div>
      <div className="grid-2">
        {cmds.map(c => (
          <div key={c.cat} className="card">
            <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--primary)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>{c.cat}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {c.items.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, padding: '10px 14px', borderRadius: 10, background: 'var(--bg)', alignItems: 'center' }}>
                  <span>🎙️</span>
                  <p style={{ fontSize: 13.5 }}>"{item}"</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
