import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'

export default function CreateReminder() {
  const navigate = useNavigate()
  const { createReminder } = useWorkspace()
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [repeatRule, setRepeatRule] = useState('None')
  const [alertBefore, setAlertBefore] = useState('30 min')

  const submit = async () => {
    if (!title.trim()) return
    await createReminder({ title: title.trim(), date: date || 'Today', time: time || '9:00 AM', repeatRule, alertBefore })
    navigate('/reminders')
  }

  return (
    <div className="form-container">
      <TopBar title="Set Reminder" />
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Reminder Title</p>
          <input className="input-field" placeholder="What should I remind you about?" value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div className="grid-2">
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Date</p>
            <input className="input-field" type="date" value={date} onChange={e => setDate(e.target.value)} />
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Time</p>
            <input className="input-field" type="time" value={time} onChange={e => setTime(e.target.value)} />
          </div>
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>Repeat</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {['None', 'Daily', 'Weekdays', 'Weekly', 'Monthly'].map(r => (
              <button
                key={r}
                onClick={() => setRepeatRule(r)}
                style={{
                  padding: '7px 16px',
                  borderRadius: 20,
                  border: `1.5px solid ${repeatRule === r ? 'var(--primary)' : 'var(--border)'}`,
                  background: repeatRule === r ? 'var(--primary-light)' : 'var(--card)',
                  color: repeatRule === r ? 'var(--primary)' : 'var(--text-secondary)',
                  fontWeight: 600,
                  fontSize: 12.5,
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>Alert Before</p>
          <div style={{ display: 'flex', gap: 8 }}>
            {['5 min', '15 min', '30 min', '1 hour'].map(t => (
              <button
                key={t}
                onClick={() => setAlertBefore(t)}
                style={{
                  flex: 1,
                  padding: '9px 0',
                  borderRadius: 10,
                  border: `1.5px solid ${alertBefore === t ? 'var(--primary)' : 'var(--border)'}`,
                  background: alertBefore === t ? 'var(--primary-light)' : 'var(--card)',
                  color: alertBefore === t ? 'var(--primary)' : 'var(--text-secondary)',
                  fontWeight: 600,
                  fontSize: 12,
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <button className="btn-primary" onClick={submit}>Set Reminder 🔔</button>
      </div>
    </div>
  )
}
