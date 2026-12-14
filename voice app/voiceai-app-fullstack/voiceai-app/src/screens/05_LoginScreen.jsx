import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import AuthSplitLayout from '../components/AuthSplitLayout'

const labelStyle = { fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, display: 'block' }

export default function LoginScreen() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, loading, login } = useAuth()
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (loading) return null
  if (user) return <Navigate to="/home" replace />

  const submit = async () => {
    setError('')
    if (!email.trim() || !pass) return setError('Please enter your email and password.')
    setBusy(true)
    try {
      await login(email, pass)
      navigate(location.state?.from?.pathname || '/home', { replace: true })
    } catch (err) {
      if (err.code === 'UNVERIFIED') navigate('/otp-verify', { state: { email: err.email, demoCode: err.demoCode } })
      else setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthSplitLayout emoji="👋" headline="Welcome back to VoiceAI" tagline="Sign in to access your desktop workspace and mobile companion data.">
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Welcome back 👋</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: 14.5 }}>Sign in to continue your productivity journey</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={labelStyle}>Email</label>
          <input className="input-field" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <label style={labelStyle}>Password</label>
          <div style={{ position: 'relative' }}>
            <input
              className="input-field"
              style={{ paddingRight: 44 }}
              type={show ? 'text' : 'password'}
              placeholder="••••••••"
              value={pass}
              onChange={e => setPass(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && submit()}
            />
            <button onClick={() => setShow(!show)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', fontSize: 16 }}>
              {show ? '🙈' : '👁'}
            </button>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <button onClick={() => navigate('/forgot-password')} style={{ background: 'none', color: 'var(--primary)', fontSize: 13, fontWeight: 600 }}>
            Forgot Password?
          </button>
        </div>
        {error && <p role="alert" style={{ color: 'var(--danger)', fontSize: 13.5 }}>{error}</p>}
        <button className="btn-primary" onClick={submit} disabled={busy}>
          {busy ? 'Signing in…' : 'Sign In'}
        </button>
      </div>
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: 14, marginTop: 22 }}>
        Don't have an account?{' '}
        <button onClick={() => navigate('/register')} style={{ background: 'none', color: 'var(--primary)', fontWeight: 700, fontSize: 14 }}>Sign Up</button>
      </p>
    </AuthSplitLayout>
  )
}
