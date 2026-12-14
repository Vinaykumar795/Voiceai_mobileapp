import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api } from './api'

const TOKEN_KEY = 'voiceai.token'
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY))
  const [loading, setLoading] = useState(true)

  // Restore the session on page load.
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY)
    if (!token) {
      setLoading(false)
      return
    }
    api('/auth/me', { token })
      .then(data => setUser(data.user))
      .catch(err => {
        if (err.status === 401) localStorage.removeItem(TOKEN_KEY)
      })
      .finally(() => setLoading(false))
  }, [])

  const startSession = useCallback(({ token, user }) => {
    localStorage.setItem(TOKEN_KEY, token)
    setToken(token)
    setUser(user)
  }, [])

  const register = useCallback(fields => api('/auth/register', { method: 'POST', body: fields }), [])

  const login = useCallback(async (email, password) => {
    startSession(await api('/auth/login', { method: 'POST', body: { email, password } }))
  }, [startSession])

  const verifyCode = useCallback(async (email, code) => {
    startSession(await api('/auth/verify', { method: 'POST', body: { email, code } }))
  }, [startSession])

  const resendCode = useCallback(email => api('/auth/resend', { method: 'POST', body: { email } }), [])

  const logout = useCallback(() => {
    const token = localStorage.getItem(TOKEN_KEY)
    localStorage.removeItem(TOKEN_KEY)
    setToken(null)
    setUser(null)
    if (token) api('/auth/logout', { method: 'POST', token }).catch(() => {})
  }, [])

  const value = useMemo(
    () => ({ user, token, loading, register, login, logout, verifyCode, resendCode }),
    [user, token, loading, register, login, logout, verifyCode, resendCode]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
