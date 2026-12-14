import { useRef, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import AuthSplitLayout from '../components/AuthSplitLayout'

export default function OTPVerify() {
  const navigate = useNavigate()
  const location = useLocation()
  const { verifyCode, resendCode } = useAuth()
  const email = location.state?.email
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [demoCode, setDemoCode] = useState(location.state?.demoCode ?? null)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')
  const [busy, setBusy] = useState(false)
  const refs = useRef([])

  if (!email) return <Navigate to="/register" replace />

  const handleChange = (i, v) => {
    if (!/^\d?$/.test(v)) return
    const n = [...otp]
    n[i] = v
    setOtp(n)
    setError('')
    if (v && i < 5) refs.current[i + 1]?.focus()
  }

  const handleKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !otp[i] && i > 0) refs.current[i - 1]?.focus()
  }

  const submit = async () => {
    setError('')
    const code = otp.join('')
    if (code.length < 6) return setError('Please enter the 6-digit code.')
    setBusy(true)
    try {
      await verifyCode(email, code)
      navigate('/profile-setup', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const resend = async () => {
    setError('')
    try {
      const res = await resendCode(email)
      setDemoCode(res.demoCode ?? null)
      setInfo('A new code has been sent.')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <AuthSplitLayout emoji="📱" headline="Verify Your Email" tagline="Enter the 6-digit verification code to activate your account and sync across devices.">
      <div style={{ fontSize: 48, marginBottom: 16 }}>📱</div>
      <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>Verify Email</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: 20, fontSize: 14.5, lineHeight: 1.6 }}>
        Enter the 6-digit code sent to <strong>{email}</strong>
      </p>
      {demoCode && (
        <div style={{ background: 'var(--bg)', borderRadius: 12, padding: '12px 14px', marginBottom: 20, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          No email service is connected in this build, so your code is shown here: <strong style={{ color: 'var(--text)', letterSpacing: 2 }}>{demoCode}</strong>
        </div>
      )}
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 22 }}>
        {otp.map((v, i) => (
          <input
            key={i}
            ref={el => { refs.current[i] = el }}
            value={v}
            inputMode="numeric"
            onChange={e => handleChange(i, e.target.value)}
            onKeyDown={e => handleKeyDown(i, e)}
            maxLength={1}
            aria-label={`Digit ${i + 1}`}
            style={{ width: 48, height: 56, borderRadius: 12, border: `2px solid ${v ? 'var(--primary)' : 'var(--border)'}`, textAlign: 'center', fontSize: 22, fontWeight: 700, outline: 'none', background: 'var(--card)' }}
          />
        ))}
      </div>
      {error && <p role="alert" style={{ color: 'var(--danger)', fontSize: 14, textAlign: 'center', marginBottom: 14 }}>{error}</p>}
      {info && !error && <p style={{ color: 'var(--text-secondary)', fontSize: 14, textAlign: 'center', marginBottom: 14 }}>{info}</p>}
      <button className="btn-primary" onClick={submit} disabled={busy}>Verify →</button>
      <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: 14, marginTop: 20 }}>
        Didn't receive it?{' '}
        <button onClick={resend} style={{ background: 'none', color: 'var(--primary)', fontWeight: 700, fontSize: 14 }}>Resend Code</button>
      </p>
    </AuthSplitLayout>
  )
}
