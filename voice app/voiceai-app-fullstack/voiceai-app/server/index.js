import express from 'express'
import cors from 'cors'
import crypto from 'node:crypto'
import { promisify } from 'node:util'
import path from 'node:path'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'
import { initWorkspaceSchema, createWorkspaceRouter } from './workspace.js'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const PORT = Number(process.env.PORT) || 4000
// No email service is connected, so the verification code is returned to the app.
// Set DEMO_OTP=false once a real email provider sends the code.
const DEMO_OTP = process.env.DEMO_OTP !== 'false'
const CODE_TTL_MS = 10 * 60 * 1000
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000
const MAX_CODE_ATTEMPTS = 5
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const scryptAsync = promisify(crypto.scrypt)

// ---------- database ----------
const dbFile = process.env.DB_FILE || path.join(ROOT, 'data', 'voiceai.sqlite')
fs.mkdirSync(path.dirname(dbFile), { recursive: true })

async function openDatabase(file) {
  try {
    const { default: BetterSqlite3 } = await import('better-sqlite3')
    return new BetterSqlite3(file)
  } catch {
    const { DatabaseSync } = await import('node:sqlite')
    const raw = new DatabaseSync(file)
    return {
      exec: sql => raw.exec(sql),
      pragma: p => raw.exec(`PRAGMA ${p}`),
      prepare: sql => {
        const stmt = raw.prepare(sql)
        stmt.setAllowBareNamedParameters?.(true)
        return stmt
      },
      transaction: fn => (...args) => {
        raw.exec('BEGIN')
        try {
          const out = fn(...args)
          raw.exec('COMMIT')
          return out
        } catch (err) {
          raw.exec('ROLLBACK')
          throw err
        }
      },
    }
  }
}

const db = await openDatabase(dbFile)
db.pragma('journal_mode = WAL')
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    email TEXT PRIMARY KEY,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    salt TEXT NOT NULL,
    hash TEXT NOT NULL,
    verified INTEGER NOT NULL DEFAULT 0,
    code TEXT,
    code_expires INTEGER,
    attempts INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    email TEXT NOT NULL,
    expires_at INTEGER NOT NULL
  );
`)
initWorkspaceSchema(db)

const q = {
  getUser: db.prepare('SELECT * FROM users WHERE email = ?'),
  upsertPending: db.prepare(`
    INSERT INTO users (email, first_name, last_name, salt, hash, verified, code, code_expires, attempts, created_at)
    VALUES (@email, @first_name, @last_name, @salt, @hash, 0, @code, @code_expires, 0, @created_at)
    ON CONFLICT(email) DO UPDATE SET
      first_name = excluded.first_name, last_name = excluded.last_name,
      salt = excluded.salt, hash = excluded.hash, verified = 0,
      code = excluded.code, code_expires = excluded.code_expires, attempts = 0`),
  setCode: db.prepare('UPDATE users SET code = ?, code_expires = ?, attempts = 0 WHERE email = ?'),
  markVerified: db.prepare('UPDATE users SET verified = 1, code = NULL, code_expires = NULL, attempts = 0 WHERE email = ?'),
  bumpAttempts: db.prepare('UPDATE users SET attempts = attempts + 1 WHERE email = ?'),
  insertSession: db.prepare('INSERT INTO sessions (token_hash, email, expires_at) VALUES (?, ?, ?)'),
  getSession: db.prepare('SELECT email, expires_at FROM sessions WHERE token_hash = ?'),
  deleteSession: db.prepare('DELETE FROM sessions WHERE token_hash = ?'),
  deleteExpiredSessions: db.prepare('DELETE FROM sessions WHERE expires_at < ?'),
}

// ---------- helpers ----------
const normalizeEmail = e => String(e || '').trim().toLowerCase()
const newCode = () => String(crypto.randomInt(100000, 1000000))
const hashToken = t => crypto.createHash('sha256').update(t).digest('hex')
const publicUser = u => ({ email: u.email, firstName: u.first_name, lastName: u.last_name })
const withDemoCode = (body, code) => (DEMO_OTP ? { ...body, demoCode: code } : body)

async function hashPassword(password, saltHex) {
  return (await scryptAsync(password, saltHex, 64)).toString('hex')
}

async function checkPassword(password, row) {
  const actual = await scryptAsync(password, row.salt, 64)
  const expected = Buffer.from(row.hash, 'hex')
  return actual.length === expected.length && crypto.timingSafeEqual(actual, expected)
}

function createSession(email) {
  const token = crypto.randomBytes(32).toString('hex')
  q.insertSession.run(hashToken(token), email, Date.now() + SESSION_TTL_MS)
  return token
}

function validateRegistration({ firstName, lastName, email, password }) {
  if (!String(firstName || '').trim() || !String(lastName || '').trim()) return 'Please enter your first and last name.'
  if (String(firstName).length > 50 || String(lastName).length > 50) return 'Names must be 50 characters or fewer.'
  if (!EMAIL_RE.test(normalizeEmail(email)) || normalizeEmail(email).length > 254) return 'Please enter a valid email address.'
  if (typeof password !== 'string' || password.length < 8 || password.length > 128) return 'Password must be 8 to 128 characters.'
  return null
}

function requireAuth(req, res, next) {
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '')
  const session = token && q.getSession.get(hashToken(token))
  if (!session || session.expires_at < Date.now()) {
    return res.status(401).json({ error: 'Please sign in again.', code: 'UNAUTHENTICATED' })
  }
  req.user = q.getUser.get(session.email)
  req.token = token
  next()
}

// ---------- app ----------
const app = express()
app.use(express.json({ limit: '10kb' }))
// Same-origin in production (server serves the app). CLIENT_ORIGIN is only needed for a separately hosted frontend.
app.use(cors({ origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : true }))

app.get('/api/health', (_req, res) => res.json({ ok: true }))

app.post('/api/auth/register', async (req, res) => {
  const { firstName, lastName, email, password } = req.body || {}
  const error = validateRegistration({ firstName, lastName, email, password })
  if (error) return res.status(400).json({ error })

  const key = normalizeEmail(email)
  const existing = q.getUser.get(key)
  if (existing?.verified) return res.status(409).json({ error: 'An account with this email already exists.', code: 'EXISTS' })

  const salt = crypto.randomBytes(16).toString('hex')
  const code = newCode()
  q.upsertPending.run({
    email: key,
    first_name: firstName.trim(),
    last_name: lastName.trim(),
    salt,
    hash: await hashPassword(password, salt),
    code,
    code_expires: Date.now() + CODE_TTL_MS,
    created_at: Date.now(),
  })
  res.status(201).json(withDemoCode({ ok: true }, code))
})

app.post('/api/auth/resend', (req, res) => {
  const key = normalizeEmail(req.body?.email)
  const row = q.getUser.get(key)
  if (!row || row.verified) return res.status(404).json({ error: 'No pending verification for this email.', code: 'NOT_FOUND' })
  const code = newCode()
  q.setCode.run(code, Date.now() + CODE_TTL_MS, key)
  res.json(withDemoCode({ ok: true }, code))
})

app.post('/api/auth/verify', (req, res) => {
  const key = normalizeEmail(req.body?.email)
  const code = String(req.body?.code || '')
  const row = q.getUser.get(key)
  if (!row) return res.status(404).json({ error: 'No account found for this email.', code: 'NOT_FOUND' })
  if (row.verified) return res.status(400).json({ error: 'This account is already verified. Please sign in.', code: 'ALREADY_VERIFIED' })
  if (!row.code || row.code_expires < Date.now()) return res.status(410).json({ error: 'This code has expired. Please request a new one.', code: 'EXPIRED' })
  if (row.attempts >= MAX_CODE_ATTEMPTS) return res.status(429).json({ error: 'Too many wrong attempts. Please request a new code.', code: 'TOO_MANY_ATTEMPTS' })
  if (code !== row.code) {
    q.bumpAttempts.run(key)
    return res.status(401).json({ error: 'Incorrect code. Please try again.', code: 'BAD_CODE' })
  }
  q.markVerified.run(key)
  res.json({ token: createSession(key), user: publicUser({ ...row, verified: 1 }) })
})

app.post('/api/auth/login', async (req, res) => {
  const key = normalizeEmail(req.body?.email)
  const password = String(req.body?.password || '')
  const row = q.getUser.get(key)
  if (!row || !(await checkPassword(password, row))) {
    return res.status(401).json({ error: 'Incorrect email or password.', code: 'INVALID' })
  }
  if (!row.verified) {
    const code = newCode()
    q.setCode.run(code, Date.now() + CODE_TTL_MS, key)
    return res.status(403).json(withDemoCode({
      error: 'Please verify your email first. A new code has been issued.',
      code: 'UNVERIFIED',
      email: key,
    }, code))
  }
  res.json({ token: createSession(key), user: publicUser(row) })
})

app.get('/api/auth/me', requireAuth, (req, res) => {
  res.json({ user: publicUser(req.user) })
})

app.post('/api/auth/logout', (req, res) => {
  const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '')
  if (token) q.deleteSession.run(hashToken(token))
  res.json({ ok: true })
})

app.use('/api', createWorkspaceRouter(db, requireAuth))

app.use('/api', (_req, res) => res.status(404).json({ error: 'Not found', code: 'NOT_FOUND' }))

// Serve the built frontend from the same server when dist/ exists (single-host deployment).
const DIST = path.join(ROOT, 'dist')
if (fs.existsSync(DIST)) {
  app.use(express.static(DIST))
  app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api/')) return res.sendFile(path.join(DIST, 'index.html'))
    next()
  })
}

app.use((err, _req, res, _next) => {
  console.error(err)
  res.status(err.status || 500).json({ error: 'Something went wrong on the server.', code: 'SERVER_ERROR' })
})

setInterval(() => q.deleteExpiredSessions.run(Date.now()), 60 * 60 * 1000).unref()

app.listen(PORT, () => {
  console.log(`VoiceAI server running on http://localhost:${PORT}`)
  console.log(`Demo verification codes: ${DEMO_OTP ? 'ON (returned to app)' : 'OFF'}`)
})
