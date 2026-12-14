import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'

export default function CreateGoal() {
  const navigate = useNavigate()
  const { createGoal } = useWorkspace()
  const [title, setTitle] = useState('')
  const [motivation, setMotivation] = useState('')
  const [category, setCategory] = useState('Career')
  const [targetDate, setTargetDate] = useState('')
  const [measureBy, setMeasureBy] = useState('Percentage')

  const submit = async () => {
    if (!title.trim()) return
    await createGoal({ title: title.trim(), motivation, category, targetDate: targetDate || 'Dec 31', measureBy, progress: 15 })
    navigate('/goals')
  }

  return (
    <div className="form-container">
      <TopBar title="New Goal" />
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Goal Title</p>
          <input className="input-field" placeholder="What do you want to achieve?" value={title} onChange={e => setTitle(e.target.value)} />
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Why this goal matters</p>
          <textarea className="input-field" style={{ height: 80, resize: 'none' }} placeholder="Motivation helps you stay on track..." value={motivation} onChange={e => setMotivation(e.target.value)} />
        </div>
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 8 }}>Category</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {['Career', 'Health', 'Learning', 'Finance', 'Personal'].map(c => (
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
                  fontSize: 12.5,
                }}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="grid-2">
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Target Date</p>
            <input className="input-field" type="date" value={targetDate} onChange={e => setTargetDate(e.target.value)} />
          </div>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6 }}>Measure By</p>
            <select className="input-field" value={measureBy} onChange={e => setMeasureBy(e.target.value)}>
              <option>Percentage</option>
              <option>Count</option>
              <option>Yes/No</option>
            </select>
          </div>
        </div>
        <button className="btn-primary" onClick={submit}>Set Goal 🎯</button>
      </div>
    </div>
  )
}
