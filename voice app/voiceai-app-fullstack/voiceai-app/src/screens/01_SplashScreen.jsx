import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function SplashScreen() {
  const navigate = useNavigate()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (loading) return
    const t = setTimeout(() => navigate(user ? '/home' : '/onboarding-1', { replace: true }), 1400)
    return () => clearTimeout(t)
  }, [user, loading, navigate])

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(145deg, #6C63FF 0%, #9C8FFF 50%, #C4B5FD 100%)',
      padding: 24,
    }}>
      <div style={{ animation: 'fadeIn 0.8s ease both', textAlign: 'center' }}>
        <div style={{
          width: 108,
          height: 108,
          borderRadius: 28,
          background: 'rgba(255,255,255,0.2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 52,
          margin: '0 auto 24px',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
        }}>🎙️</div>
        <h1 style={{ color: '#fff', fontSize: 40, fontWeight: 800, letterSpacing: -0.5 }}>VoiceAI</h1>
        <p style={{ color: 'rgba(255,255,255,0.85)', marginTop: 8, fontSize: 16 }}>
          AI-Powered Task & Productivity Workspace
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 32 }}>
          {[0, 1, 2].map(i => (
            <div key={i} style={{
              width: i === 0 ? 24 : 8,
              height: 8,
              borderRadius: 4,
              background: 'rgba(255,255,255,0.85)',
              animation: `pulse 1.2s ease ${i * 0.2}s infinite`,
            }} />
          ))}
        </div>
      </div>
    </div>
  )
}
