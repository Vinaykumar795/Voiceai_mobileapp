import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'
import { combineLocalDateTimeToIso, formatDueAt } from '../utils/taskDate'

export default function CreateTask() {
  const navigate = useNavigate()
  const { createTask } = useWorkspace()
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [priority, setPriority] = useState('med')
  const [category, setCategory] = useState('Work')
  const [notes, setNotes] = useState('')
  const [recording, setRecording] = useState(false)
  const [setReminder, setSetReminder] = useState(false)
  const [repeatTask, setRepeatTask] = useState(false)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const cats = ['Work', 'Personal', 'Meeting', 'Health', 'Learning']
  const priorities = [
    { k: 'high', label: 'High', color: 'var(--danger)' },
    { k: 'med', label: 'Medium', color: 'var(--warning)' },
    { k: 'low', label: 'Low', color: 'var(--success)' },
  ]

  const save = async () => {
    setError('')
    if (!title.trim()) return setError('Please enter a task title.')
    const parsed = combineLocalDateTimeToIso(date, time)
    if (!parsed.ok) return setError(parsed.error)
    if (saving) return
    setSaving(true)
    try {
      await createTask({
        title: title.trim(),
        description: notes.trim(),
        dueDate: date,
        dueTime: time,
        dueAt: parsed.value,
        timeLabel: parsed.value ? formatDueAt(parsed.value) : 'No due date',
        priority,
        category,
        reminderBefore: setReminder ? '30 min before' : 'None',
        repeatRule: repeatTask ? 'Daily' : 'None',
      })
      navigate('/task-complete')
    } catch (err) {
      setError(err.message || 'Could not create task.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="form-container">
      <TopBar
        title="Create Task"
        right={<button onClick={save} className="btn-primary btn-primary-inline">{saving ? 'Saving…' : 'Save'}</button>}
      />
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ position: 'relative' }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Task Title</p>
          <input className="input-field" style={{ paddingRight: 52 }} placeholder="What needs to be done?" value={title} onChange={e => setTitle(e.target.value)} />
          <button onClick={() => setRecording(!recording)} style={{ position: 'absolute', right: 10, bottom: 7, width: 32, height: 32, borderRadius: '50%', background: recording ? 'var(--danger)' : 'var(--primary)', fontSize: 14 }}>🎙️</button>
        </div>
        {recording && (
          <div style={{ padding: 12, borderRadius: 12, background: '#FEF2F2', display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--danger)', animation: 'pulse 1s infinite' }} />
            <p style={{ fontSize: 13, color: 'var(--danger)', fontWeight: 600 }}>Listening... speak your task</p>
          </div>
        )}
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
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>Priority</p>
          <div style={{ display: 'flex', gap: 10 }}>
            {priorities.map(p => (
              <button
                key={p.k}
                onClick={() => setPriority(p.k)}
                style={{
                  flex: 1,
                  padding: '10px 0',
                  borderRadius: 12,
                  border: `2px solid ${priority === p.k ? p.color : 'var(--border)'}`,
                  background: priority === p.k ? p.color + '18' : 'var(--card)',
                  color: priority === p.k ? p.color : 'var(--text-secondary)',
                  fontWeight: 700,
                  fontSize: 13,
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>Category</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {cats.map(c => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                style={{
                  padding: '7px 16px',
                  borderRadius: 20,
                  border: `1.5px solid ${category === c ? 'var(--primary)' : 'var(--border)'}`,
                  background: category === c ? 'var(--primary-light)' : 'var(--card)',
                  color: category === c ? 'var(--primary)' : 'var(--text-secondary)',
                  fontWeight: 600,
                  fontSize: 13,
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Notes (optional)</p>
          <textarea className="input-field" style={{ height: 96, resize: 'none', lineHeight: 1.6 }} placeholder="Add any additional notes..." value={notes} onChange={e => setNotes(e.target.value)} />
        </div>
        <div className="grid-2">
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', borderRadius: 12, background: 'var(--bg)', border: '1.5px solid var(--border)', cursor: 'pointer' }}>
            <input type="checkbox" checked={setReminder} onChange={e => setSetReminder(e.target.checked)} style={{ accentColor: 'var(--primary)' }} />
            <span style={{ fontSize: 13, fontWeight: 600 }}>Set reminder</span>
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', borderRadius: 12, background: 'var(--bg)', border: '1.5px solid var(--border)', cursor: 'pointer' }}>
            <input type="checkbox" checked={repeatTask} onChange={e => setRepeatTask(e.target.checked)} style={{ accentColor: 'var(--primary)' }} />
            <span style={{ fontSize: 13, fontWeight: 600 }}>Repeat task</span>
          </label>
        </div>
        {error && <p role="alert" style={{ color: 'var(--danger)', fontSize: 13.5, fontWeight: 600 }}>{error}</p>}
        <button className="btn-primary" onClick={save} disabled={saving}>{saving ? 'Saving…' : '✅ Create Task'}</button>
      </div>
    </div>
  )
}
