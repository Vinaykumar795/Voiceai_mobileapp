import { useNavigate } from 'react-router-dom'
import TopBar from '../components/TopBar'
import { useWorkspace } from '../context/WorkspaceContext'
import { formatDueAt, isTaskOverdue } from '../utils/taskDate'

export default function TaskDetail() {
  const navigate = useNavigate()
  const { selectedTask, updateTask, deleteTask } = useWorkspace()

  if (!selectedTask) {
    return (
      <div>
        <TopBar title="Task Detail" />
        <div className="card">No task selected.</div>
      </div>
    )
  }

  const subtasks = selectedTask.subtasks || []
  const activity = selectedTask.activity || []
  const doneSub = subtasks.filter(s => s.done).length
  const pClass = selectedTask.priority === 'high' ? 'tag-red' : selectedTask.priority === 'med' ? 'tag-yellow' : 'tag-green'
  const pLabel = selectedTask.priority === 'high' ? 'High' : selectedTask.priority === 'med' ? 'Medium' : 'Low'

  const toggleSub = idx => {
    const next = subtasks.map((s, i) => (i === idx ? { ...s, done: !s.done } : s))
    updateTask(selectedTask.id, { subtasks: next })
  }

  const handleDelete = async () => {
    await deleteTask(selectedTask.id)
    navigate('/tasks')
  }

  const handleComplete = async () => {
    await updateTask(selectedTask.id, { done: true })
    navigate('/task-complete')
  }

  return (
    <div>
      <TopBar
        title="Task Detail"
        right={<button onClick={() => navigate('/edit-task')} className="btn-outline" style={{ width: 'auto', padding: '8px 16px' }}>Edit Task</button>}
      />

      <div className="grid-sidebar-split">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14, gap: 12 }}>
              <h2 style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.4 }}>{selectedTask.title}</h2>
              <div style={{ display: 'flex', gap: 8 }}>
                {isTaskOverdue(selectedTask) && <span className="tag tag-red">Overdue</span>}
                <span className={`tag ${pClass}`}>{pLabel}</span>
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
              {[`📅 ${formatDueAt(selectedTask.dueAt, selectedTask.timeLabel)}`, `📁 ${selectedTask.category}`, `🔔 ${selectedTask.reminderBefore || '30 min before'}`].map(t => (
                <span key={t} style={{ fontSize: 12.5, color: 'var(--text-secondary)', background: 'var(--bg)', padding: '5px 12px', borderRadius: 8 }}>{t}</span>
              ))}
            </div>
            <p style={{ fontSize: 14.5, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {selectedTask.description || 'No description added yet.'}
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700 }}>Subtasks</h3>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{doneSub}/{subtasks.length} done</span>
            </div>
            <div style={{ height: 6, background: 'var(--border)', borderRadius: 3, marginBottom: 16 }}>
              <div style={{ width: `${subtasks.length ? (doneSub / subtasks.length) * 100 : 0}%`, height: '100%', background: 'var(--success)', borderRadius: 3 }} />
            </div>
            {subtasks.length === 0 && <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>No subtasks added.</p>}
            {subtasks.map((s, i) => (
              <div
                key={s.id || i}
                onClick={() => toggleSub(i)}
                style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < subtasks.length - 1 ? '1px solid var(--border)' : 'none', cursor: 'pointer' }}
              >
                <div style={{ width: 20, height: 20, borderRadius: 6, border: `2px solid ${s.done ? 'var(--success)' : 'var(--border)'}`, background: s.done ? 'var(--success)' : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#fff' }}>
                  {s.done ? '✓' : ''}
                </div>
                <p style={{ fontSize: 14, fontWeight: 500, textDecoration: s.done ? 'line-through' : 'none', color: s.done ? 'var(--text-muted)' : 'var(--text)' }}>{s.title}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card">
            <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>Activity</h3>
            {activity.map((a, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: i < activity.length - 1 ? 12 : 0 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)', marginTop: 5, flexShrink: 0 }} />
                <div>
                  <p style={{ fontSize: 13.5, color: 'var(--text)' }}>{a.text}</p>
                  <p style={{ fontSize: 11.5, color: 'var(--text-muted)', marginTop: 2 }}>{a.time}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button className="btn-primary" onClick={handleComplete}>✅ Mark Complete</button>
            <button className="btn-outline" style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={handleDelete}>🗑 Delete Task</button>
          </div>
        </div>
      </div>
    </div>
  )
}
