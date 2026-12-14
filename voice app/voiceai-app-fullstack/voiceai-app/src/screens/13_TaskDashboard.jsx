import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/WorkspaceContext'
import { formatDueAt, isTaskDueToday, isTaskOverdue, isTaskUpcoming, sortTasksChronologically } from '../utils/taskDate'

export default function TaskDashboard() {
  const navigate = useNavigate()
  const { tasks, updateTask, setSelectedTaskId } = useWorkspace()
  const [tab, setTab] = useState('all')
  const [search, setSearch] = useState('')

  const tabs = ['all', 'today', 'upcoming', 'overdue', 'done']
  const filtered = sortTasksChronologically(tasks).filter(t => {
    const matchTab =
      tab === 'all' ||
      (tab === 'today' && isTaskDueToday(t)) ||
      (tab === 'upcoming' && isTaskUpcoming(t)) ||
      (tab === 'overdue' && isTaskOverdue(t)) ||
      (tab === 'done' && t.done)
    const matchSearch = !search.trim() || t.title.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase())
    return matchTab && matchSearch
  })

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">My Tasks</h1>
          <p className="page-subtitle">{tasks.filter(t => !t.done).length} open · {tasks.filter(t => t.done).length} completed</p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <input
            className="input-field"
            style={{ width: 240 }}
            placeholder="Filter tasks..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button onClick={() => navigate('/create-task')} className="btn-primary btn-primary-inline">
            + Add Task
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {tabs.map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              padding: '8px 18px',
              borderRadius: 20,
              background: tab === t ? 'var(--primary)' : 'var(--card)',
              color: tab === t ? '#fff' : 'var(--text-secondary)',
              border: `1px solid ${tab === t ? 'var(--primary)' : 'var(--border)'}`,
              fontWeight: 600,
              fontSize: 13,
              textTransform: 'capitalize',
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid-auto">
        {filtered.map(t => (
          <div
            key={t.id}
            className="card"
            onClick={() => { setSelectedTaskId(t.id); navigate('/task-detail') }}
            style={{ display: 'flex', gap: 14, cursor: 'pointer', opacity: t.done ? 0.65 : 1 }}
          >
            <button
              onClick={e => { e.stopPropagation(); updateTask(t.id, { done: !t.done }) }}
              style={{
                width: 22,
                height: 22,
                marginTop: 2,
                borderRadius: 6,
                border: `2px solid ${t.done ? 'var(--success)' : 'var(--border)'}`,
                background: t.done ? 'var(--success)' : 'transparent',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 12,
                color: '#fff',
                flexShrink: 0,
              }}
            >
              {t.done ? '✓' : ''}
            </button>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <p style={{ fontSize: 15, fontWeight: 600, textDecoration: t.done ? 'line-through' : 'none', lineHeight: 1.4 }}>{t.title}</p>
                <span className={`priority-dot p-${t.priority}`} style={{ marginTop: 6, flexShrink: 0 }} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 12, color: isTaskOverdue(t) ? 'var(--danger)' : 'var(--text-muted)', fontWeight: isTaskOverdue(t) ? 700 : 400 }}>
                  🕐 {formatDueAt(t.dueAt, t.timeLabel)}
                </span>
                {isTaskOverdue(t) && <span className="tag tag-red">Overdue</span>}
                <span className="tag tag-purple">{t.category}</span>
                {(t.tags || []).map(tag => <span key={tag} className="tag tag-blue">{tag}</span>)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
