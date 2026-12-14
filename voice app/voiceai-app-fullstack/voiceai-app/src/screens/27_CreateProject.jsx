import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'

export default function CreateProject() {
  const navigate = useNavigate()
  const { createProject } = useWorkspace()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [color, setColor] = useState('#6C63FF')
  const [startDate, setStartDate] = useState('')
  const [deadline, setDeadline] = useState('')
  const colors = ['#6C63FF', '#FF6584', '#43E97B', '#F59E0B', '#3B82F6', '#EF4444']

  const submit = async () => {
    if (!name.trim()) return
    await createProject({ name: name.trim(), description, color, startDate, deadline: deadline || 'Dec 31' })
    navigate('/projects')
  }

  return (
    <div className="form-container">
      <TopBar title="Create Project" />
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Project Name</p>
          <input className="input-field" placeholder="e.g. Product Launch" value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Description</p>
          <textarea className="input-field" style={{ height: 90, resize: 'none' }} placeholder="Brief description of the project..." value={description} onChange={e => setDescription(e.target.value)} />
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>Color</p>
          <div style={{ display: 'flex', gap: 12 }}>
            {colors.map(c => (
              <button key={c} onClick={() => setColor(c)} style={{ width: 36, height: 36, borderRadius: '50%', background: c, border: color === c ? '3px solid var(--text)' : 'none' }} />
            ))}
          </div>
        </div>
        <div className="grid-2">
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Start Date</p>
            <input className="input-field" type="date" value={startDate} onChange={e => setStartDate(e.target.value)} />
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Deadline</p>
            <input className="input-field" type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
          </div>
        </div>
        <button className="btn-primary" onClick={submit}>Create Project</button>
      </div>
    </div>
  )
}
