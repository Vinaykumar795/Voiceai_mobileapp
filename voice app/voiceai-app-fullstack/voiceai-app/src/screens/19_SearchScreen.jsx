import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useWorkspace } from '../context/WorkspaceContext'

export default function SearchScreen() {
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { searchWorkspace, setSelectedTaskId, setSelectedProjectId } = useWorkspace()
  const [q, setQ] = useState(params.get('q') || '')
  const [results, setResults] = useState([])

  useEffect(() => {
    if (!q.trim()) {
      setResults([])
      return
    }
    let cancelled = false
    searchWorkspace(q).then(res => {
      if (!cancelled) setResults(res)
    })
    return () => { cancelled = true }
  }, [q, searchWorkspace])

  return (
    <div className="form-container">
      <div className="page-header">
        <h1 className="page-title">Search Workspace</h1>
      </div>
      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ position: 'relative' }}>
          <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 16 }}>🔍</span>
          <input autoFocus className="input-field" style={{ paddingLeft: 42 }} value={q} onChange={e => setQ(e.target.value)} placeholder="Search tasks, projects, goals..." />
        </div>
      </div>

      {!q && (
        <div className="card">
          <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: 0.5 }}>Recent Searches</p>
          {['Q3 report', 'Proposal', 'Launch'].map(s => (
            <div key={s} onClick={() => setQ(s)} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 0', borderBottom: '1px solid var(--border)', cursor: 'pointer' }}>
              <span>🕐</span>
              <span style={{ fontSize: 14 }}>{s}</span>
            </div>
          ))}
        </div>
      )}

      {q && results.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>{results.length} Results</p>
          {results.map((r, i) => (
            <div
              key={`${r.type}-${r.id}-${i}`}
              className="card"
              onClick={() => {
                if (r.type === 'task') setSelectedTaskId(r.id)
                if (r.type === 'project') setSelectedProjectId(r.id)
                navigate(r.route || '/task-detail')
              }}
              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 14 }}
            >
              <span style={{ fontSize: 20 }}>{r.type === 'project' ? '🚀' : r.type === 'goal' ? '🎯' : '✅'}</span>
              <div>
                <p style={{ fontSize: 14.5, fontWeight: 600 }}>{r.title}</p>
                <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>{r.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {q && results.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: 48 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
          <p style={{ fontSize: 16, fontWeight: 600 }}>No results found</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 6 }}>Try different keywords</p>
        </div>
      )}
    </div>
  )
}
