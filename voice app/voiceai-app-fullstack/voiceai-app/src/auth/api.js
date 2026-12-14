// In development Vite proxies /api to the local server. In production set VITE_API_URL
// only if the API is hosted on a different origin than the frontend.
const BASE = import.meta.env.VITE_API_URL || ''

export async function api(path, { method = 'GET', body, token } = {}) {
  const headers = {}
  if (body !== undefined) headers['Content-Type'] = 'application/json'
  if (token) headers.Authorization = `Bearer ${token}`

  let res
  try {
    res = await fetch(`${BASE}/api${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw Object.assign(new Error('Cannot reach the server. Please check your connection and try again.'), { code: 'NETWORK' })
  }

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw Object.assign(new Error(data.error || 'Something went wrong. Please try again.'), {
      status: res.status,
      code: data.code,
      email: data.email,
      demoCode: data.demoCode,
    })
  }
  return data
}
