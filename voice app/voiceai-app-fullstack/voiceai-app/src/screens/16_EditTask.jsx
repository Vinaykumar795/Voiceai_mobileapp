import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'
import { combineLocalDateTimeToIso, formatDueAt, isoToLocalInputs } from '../utils/taskDate'

export default function EditTask() {
  const navigate = useNavigate()
  const { selectedTask, updateTask } = useWorkspace()
  const initialInputs = isoToLocalInputs(selectedTask?.dueAt)
  const [title, setTitle] = useState(selectedTask?.title || 'Review Q3 Financial Report')
  const [dueDate, setDueDate] = useState(initialInputs.date || selectedTask?.dueDate || '')
  const [dueTime, setDueTime] = useState(initialInputs.time || selectedTask?.dueTime || '')
  const [priority, setPriority] = useState(selectedTask?.priority || 'high')
  const [description, setDescription] = useState(selectedTask?.description || '')
  const [error, setError] = useState('')

  const save = async () => {
    setError('')
    const parsed = combineLocalDateTimeToIso(dueDate, dueTime)
    if (!parsed.ok) return setError(parsed.error)
    try {
      if (selectedTask) {
        await updateTask(selectedTask.id, {
          title,
          dueDate,
          dueTime,
          dueAt: parsed.value,
          timeLabel: parsed.value ? formatDueAt(parsed.value) : 'No due date',
          priority,
          description,
        })
      }
      navigate('/task-detail')
    } catch (err) {
      setError(err.message || 'Could not update task.')
    }
  }

  return (
    <div className="form-container">
      <TopBar
        title="Edit Task"
        right={<button onClick={save} className="btn-primary btn-primary-inline">Update</button>}
      />
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Task Title</p>
          <input className="input-field" value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div className="grid-2">
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Date</p>
            <input className="input-field" type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Time</p>
            <input className="input-field" type="time" value={dueTime} onChange={e => setDueTime(e.target.value)} />
          </div>
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>Priority</p>
          <div style={{ display: 'flex', gap: 10 }}>
            {[['high', 'High', 'var(--danger)'], ['med', 'Medium', 'var(--warning)'], ['low', 'Low', 'var(--success)']].map(([k, l, c]) => (
              <button
                key={k}
                onClick={() => setPriority(k)}
                style={{
                  flex: 1,
                  padding: '10px 0',
                  borderRadius: 12,
                  border: `2px solid ${priority === k ? c : 'var(--border)'}`,
                  background: priority === k ? '#FEF2F2' : 'var(--card)',
                  color: priority === k ? c : 'var(--text-secondary)',
                  fontWeight: 700,
                  fontSize: 13,
                }}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Notes</p>
          <textarea className="input-field" style={{ height: 96, resize: 'none', lineHeight: 1.6 }} value={description} onChange={e => setDescription(e.target.value)} />
        </div>
        {error && <p role="alert" style={{ color: 'var(--danger)', fontSize: 13.5, fontWeight: 600 }}>{error}</p>}
        <button className="btn-primary" onClick={save}>Save Changes</button>
      </div>
    </div>
  )
}
