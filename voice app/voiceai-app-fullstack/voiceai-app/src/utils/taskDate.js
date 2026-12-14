export function combineLocalDateTimeToIso(dateStr, timeStr) {
  const d = (dateStr || '').trim()
  const t = (timeStr || '').trim()
  if (!d && !t) return { ok: true, value: null }
  if (!d && t) return { ok: false, error: 'Please select a date along with the time.' }

  const dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d)
  if (!dm) return { ok: false, error: 'Please enter a valid date.' }
  const y = Number(dm[1])
  const m = Number(dm[2])
  const day = Number(dm[3])

  let hh = 9
  let mm = 0
  if (t) {
    const tm = /^(\d{2}):(\d{2})$/.exec(t)
    if (!tm) return { ok: false, error: 'Please enter a valid time.' }
    hh = Number(tm[1])
    mm = Number(tm[2])
  }

  const local = new Date(y, m - 1, day, hh, mm, 0, 0)
  if (
    Number.isNaN(local.getTime()) ||
    local.getFullYear() !== y ||
    local.getMonth() !== m - 1 ||
    local.getDate() !== day
  ) {
    return { ok: false, error: 'Please enter a valid calendar date.' }
  }
  return { ok: true, value: local.toISOString() }
}

export function isoToLocalInputs(dueAt) {
  if (!dueAt) return { date: '', time: '' }
  const dt = new Date(dueAt)
  if (Number.isNaN(dt.getTime())) return { date: '', time: '' }
  const y = dt.getFullYear()
  const m = String(dt.getMonth() + 1).padStart(2, '0')
  const d = String(dt.getDate()).padStart(2, '0')
  const hh = String(dt.getHours()).padStart(2, '0')
  const mm = String(dt.getMinutes()).padStart(2, '0')
  return { date: `${y}-${m}-${d}`, time: `${hh}:${mm}` }
}

export function formatDueAt(dueAt, fallbackLabel = '') {
  if (!dueAt) return fallbackLabel || 'No due date'
  const dt = new Date(dueAt)
  if (Number.isNaN(dt.getTime())) return fallbackLabel || 'No due date'

  const now = new Date()
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const startTarget = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate())
  const diffDays = Math.round((startTarget - startToday) / (24 * 60 * 60 * 1000))

  const timeText = dt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  if (diffDays === 0) return `Today, ${timeText}`
  if (diffDays === 1) return `Tomorrow, ${timeText}`
  if (diffDays === -1) return `Yesterday, ${timeText}`
  const dateText = dt.toLocaleDateString([], { month: 'short', day: 'numeric', year: dt.getFullYear() !== now.getFullYear() ? 'numeric' : undefined })
  return `${dateText}, ${timeText}`
}

export function isTaskOverdue(task) {
  if (!task || task.done || !task.dueAt) return false
  const ms = Date.parse(task.dueAt)
  return Number.isFinite(ms) && ms < Date.now()
}

export function isTaskDueToday(task) {
  if (!task?.dueAt) return (task?.timeLabel || '').toLowerCase().includes('today')
  const dt = new Date(task.dueAt)
  if (Number.isNaN(dt.getTime())) return false
  const now = new Date()
  return dt.getFullYear() === now.getFullYear() && dt.getMonth() === now.getMonth() && dt.getDate() === now.getDate()
}

export function isTaskUpcoming(task) {
  if (!task || task.done) return false
  if (!task.dueAt) return !(task.timeLabel || '').toLowerCase().includes('today')
  const dt = new Date(task.dueAt)
  if (Number.isNaN(dt.getTime())) return false
  return !isTaskDueToday(task) && dt.getTime() >= Date.now()
}

export function sortTasksChronologically(list) {
  return [...list].sort((a, b) => {
    if (Boolean(a.done) !== Boolean(b.done)) return a.done ? 1 : -1
    const aMs = a.dueAt ? Date.parse(a.dueAt) : Number.POSITIVE_INFINITY
    const bMs = b.dueAt ? Date.parse(b.dueAt) : Number.POSITIVE_INFINITY
    if (aMs !== bMs) return aMs - bMs
    return (b.id || 0) - (a.id || 0)
  })
}
