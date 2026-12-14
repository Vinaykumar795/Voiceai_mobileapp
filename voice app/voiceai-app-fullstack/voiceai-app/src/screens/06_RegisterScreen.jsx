import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import AuthSplitLayout from '../components/AuthSplitLayout'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const labelStyle = { fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, display: 'block' }

export default function RegisterScreen() {
  const navigate = useNavigate()
  const { user, loading, register } = useAuth()
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const set = field => e => setForm(f => ({ ...f, [field]: e.target.value }))

  if (loading) return null
  if (user) return <Navigate to="/home" replace />

  const submit = async () => {
    setError('')
    const { firstName, lastName, email, password, confirm } = form
    if (!firstName.trim() || !lastName.trim()) return setError('Please enter your first and last name.')
    if (!EMAIL_RE.test(email.trim())) return setError('Please enter a valid email address.')
    if (password.length < 8) return setError('Password must be at least 8 characters.')
    if (password !== confirm) return setError('Passwords do not match.')
    setBusy(true)
    try {
      const res = await register({ firstName, lastName, email, password })
      navigate('/otp-verify', { state: { email: email.trim().toLowerCase(), demoCode: res.demoCode } })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthSplitLayout emoji="🚀" headline="Create your VoiceAI account" tagline="Start your 14-day free trial and sync your tasks across desktop and mobile.">
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Create Account</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: 14.5 }}>Start your 14-day free trial today</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="grid-2" style={{ gap: 12 }}>
          <div>
            <label style={labelStyle}>First Name</label>
            <input className="input-field" type="text" placeholder="John" value={form.firstName} onChange={set('firstName')} />
          </div>
          <div>
            <label style={labelStyle}>Last Name</label>
            <input className="input-field" type="text" placeholder="Doe" value={form.lastName} onChange={set('lastName')} />
          </div>
        </div>
        <div>
          <label style={labelStyle}>Email</label>
          <input className="input-field" type="email" placeholder="you@example.com" value={form.email} onChange={set('email')} />
        </div>
        <div>
          <label style={labelStyle}>Password</label>
          <input className="input-field" type="password" placeholder="Min. 8 characters" value={form.password} onChange={set('password')} />
        </div>
        <div>
          <label style={labelStyle}>Confirm Password</label>
          <input className="input-field" type="password" placeholder="Repeat password" value={form.confirm} onChange={set('confirm')} onKeyDown={e => e.key === 'Enter' && submit()} />
        </div>
        <p style={{ fontSize: 12, color: 'var(--text-muted)', lineHeight: 1.6 }}>
          By signing up, you agree to our <span style={{ color: 'var(--primary)', fontWeight: 600 }}>Terms of Service</span> and <span style={{ color: 'var(--primary)', fontWeight: 600 }}>Privacy Policy</span>
        </p>
        {error && <p role="alert" style={{ color: 'var(--danger)', fontSize: 13.5 }}>{error}</p>}
        <button className="btn-primary" onClick={submit} disabled={busy}>
          {busy ? 'Creating account…' : 'Create Account →'}
        </button>
      </div>
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: 14, marginTop: 18 }}>
        Already have an account?{' '}
        <button onClick={() => navigate('/login')} style={{ background: 'none', color: 'var(--primary)', fontWeight: 700, fontSize: 14 }}>Sign In</button>
      </p>
    </AuthSplitLayout>
  )
}
