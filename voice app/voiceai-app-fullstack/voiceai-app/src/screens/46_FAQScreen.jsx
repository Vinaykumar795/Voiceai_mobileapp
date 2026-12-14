import { useState } from 'react'
import TopBar from '../components/TopBar'

export default function FAQScreen() {
  const [open, setOpen] = useState(0)
  const faqs = [
    { q: 'How do I use voice commands?', a: 'Tap the microphone button on the Voice screen or say "Hey VoiceAI" to activate. Then speak naturally — "Add a meeting tomorrow at 3pm" or "Show my tasks for today". The AI understands natural language.' },
    { q: 'How to create recurring tasks?', a: 'When creating a task, toggle on "Repeat task" and choose your frequency: daily, weekly, monthly, or custom. Recurring tasks automatically appear in your list on the scheduled days.' },
    { q: 'Can I share tasks with my team?', a: 'Yes! Go to the Team section, invite members via email or link, then assign any task to them from the task creation screen. Team members get notified instantly.' },
    { q: 'How does AI scheduling work?', a: 'Our AI analyzes your productivity patterns — when you complete tasks fastest, your peak focus hours, and your workload. It then suggests the best times to schedule new tasks for maximum efficiency.' },
    { q: 'Is my data backed up?', a: 'Your data syncs automatically to secure cloud servers. You can also manually export your data as CSV or JSON from Settings > Privacy > Download My Data.' },
    { q: 'How do I cancel my subscription?', a: 'Go to Settings > Premium > Manage Subscription. You can cancel anytime and continue using premium features until the end of your billing period.' },
  ]
  return (
    <div className="form-container">
      <TopBar title="FAQs" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {faqs.map((f, i) => (
          <div key={i} className="card" style={{ cursor: 'pointer' }} onClick={() => setOpen(open === i ? -1 : i)}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <p style={{ fontSize: 14.5, fontWeight: 700, flex: 1, paddingRight: 10 }}>{f.q}</p>
              <span style={{ fontSize: 18, color: 'var(--primary)', transform: open === i ? 'rotate(45deg)' : 'none', transition: 'all 0.2s' }}>+</span>
            </div>
            {open === i && <p style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.7, marginTop: 12, paddingTop: 12, borderTop: '1px solid var(--border)' }}>{f.a}</p>}
          </div>
        ))}
      </div>
    </div>
  )
}
