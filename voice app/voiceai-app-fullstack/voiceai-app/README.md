# VoiceAI Task Manager

React + Vite frontend with an Express + SQLite backend. Accounts, passwords and sessions are stored on the server.

## Run locally

Two terminals:

```bash
npm install
npm run server       # backend on http://localhost:4000
npm run dev          # frontend on http://localhost:5173 (proxies /api to the backend)
```

Open http://localhost:5173, sign up, and enter the code shown on the verification screen.

## Production build (one server)

```bash
npm install
npm run build        # builds the frontend into dist/
npm start            # serves the app and the API on $PORT (default 4000)
```

The server serves `dist/` and `/api` from the same address, so no CORS or extra config is needed.

## Environment variables

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `4000` | HTTP port (hosts usually set this) |
| `DB_FILE` | `data/voiceai.sqlite` | SQLite database file. Put it on a persistent disk in production |
| `DEMO_OTP` | `true` | Returns the verification code to the app, since no email service is connected. Set to `false` once emails are sent |
| `CLIENT_ORIGIN` | (any) | Only needed if the frontend is hosted on a different domain. Comma-separated list |
| `VITE_API_URL` | (empty) | Build-time only. Only needed if the frontend is on a different domain from the API |

## API

| Method | Path | Body / header | Result |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | `firstName, lastName, email, password` | Creates an unverified account, issues a code |
| POST | `/api/auth/verify` | `email, code` | Verifies the account, returns `token` and `user` |
| POST | `/api/auth/resend` | `email` | Issues a new code |
| POST | `/api/auth/login` | `email, password` | Returns `token` and `user`. Unverified accounts get a new code |
| GET | `/api/auth/me` | `Authorization: Bearer <token>` | Returns the current `user` |
| POST | `/api/auth/logout` | `Authorization: Bearer <token>` | Ends the session |

## Security

- Passwords are hashed with scrypt and a random salt. They are never stored in plain text.
- Session tokens are random, expire after 30 days, and are stored only as SHA-256 hashes.
- A verification code is locked after 5 wrong attempts and expires after 10 minutes.
- Use HTTPS in production (hosts like Render and Railway provide it automatically).

## Deploy (Render, free tier)

1. Push this folder to a GitHub repo.
2. On render.com, create a **Web Service** from the repo.
3. Build command: `npm install && npm run build`
4. Start command: `npm start`
5. Add the environment variable `DB_FILE=/var/data/voiceai.sqlite` and attach a persistent disk at `/var/data`. Without a disk, accounts are lost on each redeploy.

Railway works the same way. Netlify and Vercel alone cannot run this backend.

## Next steps for production

- Send verification codes by email (for example Resend or SendGrid) and set `DEMO_OTP=false`.
- Add a Forgot Password flow that sends a reset link.
- Store tasks and projects on the server (currently they are sample data in the app).
