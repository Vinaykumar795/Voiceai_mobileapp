import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWorkspace } from '../context/WorkspaceContext'

export default function HeaderBar({ onMenuClick }) {
  const navigate = useNavigate()
  const { notifications, refreshAll, syncing } = useWorkspace()
  const [query, setQuery] = useState('')
  const unreadCount = notifications.filter(n => n.unread).length

  const handleSearch = e => {
    e.preventDefault()
    navigate(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/search')
  }

  return (
    <header className="web-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, maxWidth: 480 }}>
        <button className="mobile-menu-btn" onClick={onMenuClick} aria-label="Open navigation">
          ☰
        </button>
        <form onSubmit={handleSearch} style={{ flex: 1, position: 'relative' }}>
          <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 14 }}>🔍</span>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search tasks, projects, goals..."
            style={{
              width: '100%',
              padding: '9px 14px 9px 36px',
              borderRadius: 10,
              border: '1.5px solid var(--border)',
              background: 'var(--bg)',
              fontSize: 13.5,
              outline: 'none',
            }}
          />
        </form>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button
          onClick={refreshAll}
          title="Sync with server"
          style={{
            padding: '8px 12px',
            borderRadius: 10,
            background: 'var(--bg)',
            color: 'var(--text-secondary)',
            fontSize: 13,
            fontWeight: 600,
          }}
        >
          {syncing ? '⟳ Syncing…' : '⟳ Sync'}
        </button>
        <button
          onClick={() => navigate('/voice')}
          style={{
            padding: '8px 14px',
            borderRadius: 10,
            background: 'var(--primary-light)',
            color: 'var(--primary)',
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          🎙️ VoiceAI
        </button>
        <button
          onClick={() => navigate('/create-task')}
          className="btn-primary btn-primary-inline"
        >
          + New Task
        </button>
        <button
          onClick={() => navigate('/notifications')}
          style={{
            width: 38,
            height: 38,
            borderRadius: 10,
            background: 'var(--bg)',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 17,
          }}
        >
          🔔
          {unreadCount > 0 && (
            <span style={{
              position: 'absolute',
              top: 4,
              right: 4,
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'var(--danger)',
            }} />
          )}
        </button>
      </div>
    </header>
  )
}
