import { useNavigate } from 'react-router-dom'

export default function TopBar({ title, back, right }) {
  const navigate = useNavigate()
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingBottom: 18,
      marginBottom: 22,
      borderBottom: '1px solid var(--border)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {back !== false && (
          <button
            onClick={() => navigate(-1)}
            style={{
              background: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: 10,
              width: 36,
              height: 36,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 16,
              color: 'var(--text)',
            }}
          >
            ←
          </button>
        )}
        <h1 style={{ fontSize: 22, fontWeight: 800, color: 'var(--text)' }}>{title}</h1>
      </div>
      <div>{right}</div>
    </div>
  )
}
