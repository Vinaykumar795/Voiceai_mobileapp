import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthSplitLayout from '../components/AuthSplitLayout'

export default function ForgotPassword() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  return (
    <AuthSplitLayout emoji="🔐" headline="Reset Your Password" tagline="Enter your email address and we will help you verify and recover your account.">
      <div style={{ fontSize: 48, marginBottom: 16 }}>🔐</div>
      <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>Forgot Password?</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 24, fontSize: 14.5, lineHeight: 1.6 }}>
        No worries! Enter your email and we'll send you a reset link.
      </p>
      <label style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 6, display: 'block' }}>Email Address</label>
      <input className="input-field" style={{ marginBottom: 20 }} type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
      <button className="btn-primary" onClick={() => navigate('/otp-verify', { state: { email: email || 'you@example.com' } })}>Send Reset Link</button>
      <div style={{ textAlign: 'center', marginTop: 20 }}>
        <button onClick={() => navigate('/login')} style={{ background: 'none', color: 'var(--primary)', fontWeight: 600, fontSize: 14 }}>← Back to Sign In</button>
      </div>
    </AuthSplitLayout>
  )
}
