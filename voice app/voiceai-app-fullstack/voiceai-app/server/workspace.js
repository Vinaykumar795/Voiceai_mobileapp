import express from 'express'

const DEFAULT_NOTIFICATIONS_PREFS = {
  taskReminders: true,
  aiInsights: true,
  teamUpdates: true,
  weeklyReport: false,
  sound: true,
  vibration: true,
}

const DEFAULT_PRIVACY_PREFS = {
  analytics: true,
  aiLearning: true,
  shareData: false,
}

const DEFAULT_PERMISSIONS_PREFS = {
  mic: false,
  notif: false,
  cal: false,
}

const DEFAULT_INTEGRATIONS_PREFS = {
  google: true,
  calendar: true,
  slack: false,
  notion: false,
  trello: false,
  github: false,
}

const safeParse = (str, fallback) => {
  try {
    return JSON.parse(str)
  } catch {
    return fallback
  }
}

export function initWorkspaceSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS seeded_users (
      email TEXT PRIMARY KEY,
      seeded_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS user_profiles (
      email TEXT PRIMARY KEY,
      phone TEXT NOT NULL DEFAULT '',
      job_title TEXT NOT NULL DEFAULT '',
      company TEXT NOT NULL DEFAULT '',
      bio TEXT NOT NULL DEFAULT '',
      role_tag TEXT NOT NULL DEFAULT '',
      avatar_emoji TEXT NOT NULL DEFAULT '😊',
      plan TEXT NOT NULL DEFAULT 'Free Plan'
    );
    CREATE TABLE IF NOT EXISTS user_preferences (
      email TEXT PRIMARY KEY,
      theme TEXT NOT NULL DEFAULT 'light',
      accent TEXT NOT NULL DEFAULT '#6C63FF',
      font_size TEXT NOT NULL DEFAULT 'medium',
      compact_mode INTEGER NOT NULL DEFAULT 0,
      animations INTEGER NOT NULL DEFAULT 1,
      high_contrast INTEGER NOT NULL DEFAULT 0,
      notifications_json TEXT NOT NULL,
      privacy_json TEXT NOT NULL,
      permissions_json TEXT NOT NULL,
      integrations_json TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_email TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      due_date TEXT NOT NULL DEFAULT '',
      due_time TEXT NOT NULL DEFAULT '',
      time_label TEXT NOT NULL DEFAULT 'Today, 10:00 AM',
      priority TEXT NOT NULL DEFAULT 'med',
      category TEXT NOT NULL DEFAULT 'Work',
      tags_json TEXT NOT NULL DEFAULT '[]',
      done INTEGER NOT NULL DEFAULT 0,
      reminder_before TEXT NOT NULL DEFAULT '30 min before',
      repeat_rule TEXT NOT NULL DEFAULT 'None',
      subtasks_json TEXT NOT NULL DEFAULT '[]',
      activity_json TEXT NOT NULL DEFAULT '[]',
      project_id INTEGER,
      due_at TEXT,
      created_at INTEGER NOT NULL,
      updated_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_email TEXT NOT NULL,
      name TEXT NOT NULL,
      description TEXT NOT NULL DEFAULT '',
      color TEXT NOT NULL DEFAULT '#6C63FF',
      emoji TEXT NOT NULL DEFAULT '🚀',
      start_date TEXT NOT NULL DEFAULT '',
      deadline TEXT NOT NULL DEFAULT '',
      tasks_count INTEGER NOT NULL DEFAULT 0,
      done_count INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS goals (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_email TEXT NOT NULL,
      title TEXT NOT NULL,
      motivation TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT 'Career',
      target_date TEXT NOT NULL DEFAULT '',
      measure_by TEXT NOT NULL DEFAULT 'Percentage',
      progress INTEGER NOT NULL DEFAULT 0,
      color TEXT NOT NULL DEFAULT '#6C63FF',
      emoji TEXT NOT NULL DEFAULT '🎯',
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS habits (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_email TEXT NOT NULL,
      title TEXT NOT NULL,
      emoji TEXT NOT NULL DEFAULT '✨',
      streak INTEGER NOT NULL DEFAULT 0,
      done_days_json TEXT NOT NULL DEFAULT '[false,false,false,false,false,false,false]',
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS reminders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_email TEXT NOT NULL,
      title TEXT NOT NULL,
      date_label TEXT NOT NULL DEFAULT 'Today',
      time_label TEXT NOT NULL DEFAULT '9:00 AM',
      repeat_rule TEXT NOT NULL DEFAULT 'None',
      alert_before TEXT NOT NULL DEFAULT '30 min',
      icon TEXT NOT NULL DEFAULT '⏰',
      enabled INTEGER NOT NULL DEFAULT 1,
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS team_members (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_email TEXT NOT NULL,
      name TEXT NOT NULL,
      role TEXT NOT NULL,
      avatar TEXT NOT NULL,
      color TEXT NOT NULL,
      tasks_count INTEGER NOT NULL DEFAULT 0,
      online INTEGER NOT NULL DEFAULT 1
    );
    CREATE TABLE IF NOT EXISTS team_invites (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_email TEXT NOT NULL,
      invite_email TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'Member',
      status TEXT NOT NULL DEFAULT 'Pending',
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS notifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_email TEXT NOT NULL,
      icon TEXT NOT NULL,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      time_label TEXT NOT NULL,
      type TEXT NOT NULL DEFAULT 'info',
      unread INTEGER NOT NULL DEFAULT 1,
      created_at INTEGER NOT NULL
    );
  `)
  try {
    db.exec('ALTER TABLE tasks ADD COLUMN due_at TEXT')
  } catch {
    // Column already exists
  }
}

export function createWorkspaceRouter(db, requireAuth) {
  const router = express.Router()

  const stmts = {
    isSeeded: db.prepare('SELECT email FROM seeded_users WHERE email = ?'),
    markSeeded: db.prepare('INSERT OR IGNORE INTO seeded_users (email, seeded_at) VALUES (?, ?)'),
    getUser: db.prepare('SELECT email, first_name, last_name FROM users WHERE email = ?'),
    updateUserNames: db.prepare('UPDATE users SET first_name = ?, last_name = ? WHERE email = ?'),
    getProfile: db.prepare('SELECT * FROM user_profiles WHERE email = ?'),
    upsertProfile: db.prepare(`
      INSERT INTO user_profiles (email, phone, job_title, company, bio, role_tag, avatar_emoji, plan)
      VALUES (@email, @phone, @job_title, @company, @bio, @role_tag, @avatar_emoji, @plan)
      ON CONFLICT(email) DO UPDATE SET
        phone = excluded.phone,
        job_title = excluded.job_title,
        company = excluded.company,
        bio = excluded.bio,
        role_tag = excluded.role_tag,
        avatar_emoji = excluded.avatar_emoji,
        plan = excluded.plan
    `),
    getPrefs: db.prepare('SELECT * FROM user_preferences WHERE email = ?'),
    upsertPrefs: db.prepare(`
      INSERT INTO user_preferences (
        email, theme, accent, font_size, compact_mode, animations, high_contrast,
        notifications_json, privacy_json, permissions_json, integrations_json
      )
      VALUES (
        @email, @theme, @accent, @font_size, @compact_mode, @animations, @high_contrast,
        @notifications_json, @privacy_json, @permissions_json, @integrations_json
      )
      ON CONFLICT(email) DO UPDATE SET
        theme = excluded.theme,
        accent = excluded.accent,
        font_size = excluded.font_size,
        compact_mode = excluded.compact_mode,
        animations = excluded.animations,
        high_contrast = excluded.high_contrast,
        notifications_json = excluded.notifications_json,
        privacy_json = excluded.privacy_json,
        permissions_json = excluded.permissions_json,
        integrations_json = excluded.integrations_json
    `),

    listTasks: db.prepare(`
      SELECT * FROM tasks WHERE user_email = ?
      ORDER BY done ASC, CASE WHEN due_at IS NULL THEN 1 ELSE 0 END ASC, due_at ASC, id DESC
    `),
    getTask: db.prepare('SELECT * FROM tasks WHERE id = ? AND user_email = ?'),
    insertTask: db.prepare(`
      INSERT INTO tasks (
        user_email, title, description, due_date, due_time, time_label, priority,
        category, tags_json, done, reminder_before, repeat_rule, subtasks_json,
        activity_json, project_id, due_at, created_at, updated_at
      )
      VALUES (
        @user_email, @title, @description, @due_date, @due_time, @time_label, @priority,
        @category, @tags_json, @done, @reminder_before, @repeat_rule, @subtasks_json,
        @activity_json, @project_id, @due_at, @created_at, @updated_at
      )
    `),
    updateTask: db.prepare(`
      UPDATE tasks SET
        title = @title, description = @description, due_date = @due_date, due_time = @due_time,
        time_label = @time_label, priority = @priority, category = @category, tags_json = @tags_json,
        done = @done, reminder_before = @reminder_before, repeat_rule = @repeat_rule,
        subtasks_json = @subtasks_json, activity_json = @activity_json, project_id = @project_id,
        due_at = @due_at, updated_at = @updated_at
      WHERE id = @id AND user_email = @user_email
    `),
    deleteTask: db.prepare('DELETE FROM tasks WHERE id = ? AND user_email = ?'),

    listProjects: db.prepare('SELECT * FROM projects WHERE user_email = ? ORDER BY id DESC'),
    getProject: db.prepare('SELECT * FROM projects WHERE id = ? AND user_email = ?'),
    insertProject: db.prepare(`
      INSERT INTO projects (user_email, name, description, color, emoji, start_date, deadline, tasks_count, done_count, created_at)
      VALUES (@user_email, @name, @description, @color, @emoji, @start_date, @deadline, @tasks_count, @done_count, @created_at)
    `),
    updateProject: db.prepare(`
      UPDATE projects SET name = @name, description = @description, color = @color, emoji = @emoji,
      start_date = @start_date, deadline = @deadline, tasks_count = @tasks_count, done_count = @done_count
      WHERE id = @id AND user_email = @user_email
    `),
    deleteProject: db.prepare('DELETE FROM projects WHERE id = ? AND user_email = ?'),

    listGoals: db.prepare('SELECT * FROM goals WHERE user_email = ? ORDER BY id DESC'),
    getGoal: db.prepare('SELECT * FROM goals WHERE id = ? AND user_email = ?'),
    insertGoal: db.prepare(`
      INSERT INTO goals (user_email, title, motivation, category, target_date, measure_by, progress, color, emoji, created_at)
      VALUES (@user_email, @title, @motivation, @category, @target_date, @measure_by, @progress, @color, @emoji, @created_at)
    `),
    updateGoal: db.prepare(`
      UPDATE goals SET title = @title, motivation = @motivation, category = @category,
      target_date = @target_date, measure_by = @measure_by, progress = @progress, color = @color, emoji = @emoji
      WHERE id = @id AND user_email = @user_email
    `),
    deleteGoal: db.prepare('DELETE FROM goals WHERE id = ? AND user_email = ?'),

    listHabits: db.prepare('SELECT * FROM habits WHERE user_email = ? ORDER BY id ASC'),
    getHabit: db.prepare('SELECT * FROM habits WHERE id = ? AND user_email = ?'),
    insertHabit: db.prepare(`
      INSERT INTO habits (user_email, title, emoji, streak, done_days_json, created_at)
      VALUES (@user_email, @title, @emoji, @streak, @done_days_json, @created_at)
    `),
    updateHabit: db.prepare(`
      UPDATE habits SET title = @title, emoji = @emoji, streak = @streak, done_days_json = @done_days_json
      WHERE id = @id AND user_email = @user_email
    `),
    deleteHabit: db.prepare('DELETE FROM habits WHERE id = ? AND user_email = ?'),

    listReminders: db.prepare('SELECT * FROM reminders WHERE user_email = ? ORDER BY id DESC'),
    getReminder: db.prepare('SELECT * FROM reminders WHERE id = ? AND user_email = ?'),
    insertReminder: db.prepare(`
      INSERT INTO reminders (user_email, title, date_label, time_label, repeat_rule, alert_before, icon, enabled, created_at)
      VALUES (@user_email, @title, @date_label, @time_label, @repeat_rule, @alert_before, @icon, @enabled, @created_at)
    `),
    updateReminder: db.prepare(`
      UPDATE reminders SET title = @title, date_label = @date_label, time_label = @time_label,
      repeat_rule = @repeat_rule, alert_before = @alert_before, icon = @icon, enabled = @enabled
      WHERE id = @id AND user_email = @user_email
    `),
    deleteReminder: db.prepare('DELETE FROM reminders WHERE id = ? AND user_email = ?'),

    listTeamMembers: db.prepare('SELECT * FROM team_members WHERE user_email = ? ORDER BY id ASC'),
    insertTeamMember: db.prepare(`
      INSERT INTO team_members (user_email, name, role, avatar, color, tasks_count, online)
      VALUES (@user_email, @name, @role, @avatar, @color, @tasks_count, @online)
    `),
    listTeamInvites: db.prepare('SELECT * FROM team_invites WHERE user_email = ? ORDER BY id DESC'),
    insertTeamInvite: db.prepare(`
      INSERT INTO team_invites (user_email, invite_email, role, status, created_at)
      VALUES (@user_email, @invite_email, @role, @status, @created_at)
    `),

    listNotifications: db.prepare('SELECT * FROM notifications WHERE user_email = ? ORDER BY unread DESC, id DESC'),
    insertNotification: db.prepare(`
      INSERT INTO notifications (user_email, icon, title, body, time_label, type, unread, created_at)
      VALUES (@user_email, @icon, @title, @body, @time_label, @type, @unread, @created_at)
    `),
    clearNotifications: db.prepare('DELETE FROM notifications WHERE user_email = ?'),
  }

  const seedUserIfNeeded = db.transaction(email => {
    if (stmts.isSeeded.get(email)) return
    const now = Date.now()
    stmts.markSeeded.run(email, now)

    stmts.upsertProfile.run({
      email,
      phone: '+1 (555) 000-1234',
      job_title: 'Product Manager',
      company: 'Acme Corp',
      bio: 'Passionate about productivity and building great products.',
      role_tag: 'Manager',
      avatar_emoji: '😊',
      plan: 'Free Plan',
    })

    stmts.upsertPrefs.run({
      email,
      theme: 'light',
      accent: '#6C63FF',
      font_size: 'medium',
      compact_mode: 0,
      animations: 1,
      high_contrast: 0,
      notifications_json: JSON.stringify(DEFAULT_NOTIFICATIONS_PREFS),
      privacy_json: JSON.stringify(DEFAULT_PRIVACY_PREFS),
      permissions_json: JSON.stringify(DEFAULT_PERMISSIONS_PREFS),
      integrations_json: JSON.stringify(DEFAULT_INTEGRATIONS_PREFS),
    })

    const starterTasks = [
      {
        title: 'Review Q3 financial report',
        description: 'Review and analyze the Q3 financial report. Make sure all numbers are accurate and prepare a summary for the board meeting.',
        due_date: '2024-10-15',
        due_time: '10:00',
        time_label: 'Today, 10:00 AM',
        priority: 'high',
        category: 'Work',
        tags: ['Finance', 'Urgent'],
        done: 0,
        subtasks: [
          { id: 1, title: 'Gather financial data', done: true },
          { id: 2, title: 'Create charts and graphs', done: true },
          { id: 3, title: 'Write executive summary', done: false },
          { id: 4, title: 'Review with manager', done: false },
        ],
        activity: [
          { text: 'Created this task', time: 'Today 8:32 AM' },
          { text: 'Added 4 subtasks', time: 'Today 8:35 AM' },
          { text: 'Set reminder for 9:30 AM', time: 'Today 8:40 AM' },
        ],
      },
      {
        title: 'Design new landing page mockup',
        description: 'Create high-fidelity responsive frames for the upcoming product launch.',
        due_date: '2024-10-15',
        due_time: '13:00',
        time_label: 'Today, 1:00 PM',
        priority: 'med',
        category: 'Design',
        tags: ['UI'],
        done: 0,
        subtasks: [
          { id: 1, title: 'Wireframe hero section', done: true },
          { id: 2, title: 'Review typography scale', done: false },
        ],
        activity: [{ text: 'Created this task', time: 'Today 9:00 AM' }],
      },
      {
        title: 'Team standup meeting',
        description: 'Daily sync with engineering and design.',
        due_date: '2024-10-15',
        due_time: '11:30',
        time_label: 'Today, 11:30 AM',
        priority: 'med',
        category: 'Meeting',
        tags: [],
        done: 1,
        subtasks: [],
        activity: [{ text: 'Marked complete', time: 'Today 11:45 AM' }],
      },
      {
        title: 'Send proposal to client',
        description: 'Finalize scope, timeline, and pricing slides before sending.',
        due_date: '2024-10-16',
        due_time: '09:00',
        time_label: 'Tomorrow, 9:00 AM',
        priority: 'high',
        category: 'Work',
        tags: ['Client'],
        done: 0,
        subtasks: [],
        activity: [{ text: 'Created this task', time: 'Yesterday' }],
      },
      {
        title: 'Update project documentation',
        description: 'Document API endpoints and onboarding steps.',
        due_date: '2024-10-16',
        due_time: '14:00',
        time_label: 'Tomorrow, 2:00 PM',
        priority: 'low',
        category: 'Work',
        tags: [],
        done: 0,
        subtasks: [],
        activity: [{ text: 'Created this task', time: 'Yesterday' }],
      },
      {
        title: 'Weekly grocery shopping',
        description: 'Fresh vegetables, coffee beans, and snacks.',
        due_date: '2024-10-19',
        due_time: '10:00',
        time_label: 'Sat, 10:00 AM',
        priority: 'low',
        category: 'Personal',
        tags: [],
        done: 0,
        subtasks: [],
        activity: [{ text: 'Created this task', time: '2 days ago' }],
      },
    ]

    for (const [idx, t] of starterTasks.entries()) {
      const offsetHours = idx === 0 ? 2 : idx === 1 ? 5 : idx === 2 ? -1 : idx * 24
      const starterDueAt = new Date(now + offsetHours * 60 * 60 * 1000).toISOString()
      stmts.insertTask.run({
        user_email: email,
        title: t.title,
        description: t.description,
        due_date: t.due_date,
        due_time: t.due_time,
        time_label: t.time_label,
        priority: t.priority,
        category: t.category,
        tags_json: JSON.stringify(t.tags),
        done: t.done,
        reminder_before: '30 min before',
        repeat_rule: 'None',
        subtasks_json: JSON.stringify(t.subtasks),
        activity_json: JSON.stringify(t.activity),
        project_id: null,
        due_at: starterDueAt,
        created_at: now,
        updated_at: now,
      })
    }

    const starterProjects = [
      { name: 'Product Launch v2', description: 'Major feature rollout and marketing launch.', color: '#6C63FF', emoji: '🚀', start_date: '2024-10-01', deadline: 'Oct 30', tasks_count: 12, done_count: 8 },
      { name: 'Website Redesign', description: 'Desktop-first responsive web experience.', color: '#FF6584', emoji: '🎨', start_date: '2024-10-05', deadline: 'Nov 15', tasks_count: 18, done_count: 14 },
      { name: 'Mobile App', description: 'Native Flutter mobile companion app.', color: '#43E97B', emoji: '📱', start_date: '2024-10-10', deadline: 'Dec 1', tasks_count: 25, done_count: 10 },
      { name: 'Marketing Campaign', description: 'Q4 outreach and social assets.', color: '#F59E0B', emoji: '📣', start_date: '2024-09-15', deadline: 'Completed', tasks_count: 9, done_count: 9 },
    ]
    for (const p of starterProjects) {
      stmts.insertProject.run({ user_email: email, ...p, created_at: now })
    }

    const starterGoals = [
      { title: 'Launch Product v2', motivation: 'Ship core collaboration features on schedule.', category: 'Career', target_date: 'Oct 30', measure_by: 'Percentage', progress: 68, color: '#6C63FF', emoji: '🚀' },
      { title: 'Learn TypeScript', motivation: 'Improve type safety across frontend modules.', category: 'Learning', target_date: 'Nov 30', measure_by: 'Percentage', progress: 45, color: '#3B82F6', emoji: '💻' },
      { title: 'Run 5K daily', motivation: 'Build endurance and morning energy.', category: 'Health', target_date: 'Ongoing', measure_by: 'Count', progress: 80, color: '#10B981', emoji: '🏃' },
      { title: 'Read 12 books', motivation: 'Read 1 book every month this year.', category: 'Personal', target_date: 'Dec 31', measure_by: 'Count', progress: 58, color: '#F59E0B', emoji: '📚' },
    ]
    for (const g of starterGoals) {
      stmts.insertGoal.run({ user_email: email, ...g, created_at: now })
    }

    const starterHabits = [
      { title: 'Morning meditation', emoji: '🧘', streak: 12, done: [true, true, true, true, true, false, false] },
      { title: 'Exercise 30 mins', emoji: '💪', streak: 7, done: [true, true, false, true, true, true, false] },
      { title: 'Read 20 pages', emoji: '📖', streak: 5, done: [true, false, true, true, false, true, true] },
      { title: 'Drink 8 glasses water', emoji: '💧', streak: 20, done: [true, true, true, true, true, true, false] },
    ]
    for (const h of starterHabits) {
      stmts.insertHabit.run({
        user_email: email,
        title: h.title,
        emoji: h.emoji,
        streak: h.streak,
        done_days_json: JSON.stringify(h.done),
        created_at: now,
      })
    }

    const starterReminders = [
      { title: 'Team standup', date_label: 'Today', time_label: '11:30 AM', repeat_rule: 'Weekdays', alert_before: '15 min', icon: '👥', enabled: 1 },
      { title: 'Take medication', date_label: 'Daily', time_label: '12:00 PM', repeat_rule: 'Daily', alert_before: '5 min', icon: '💊', enabled: 1 },
      { title: 'Client call', date_label: 'Today', time_label: '4:00 PM', repeat_rule: 'None', alert_before: '30 min', icon: '📞', enabled: 1 },
      { title: 'Gym session', date_label: 'Mon/Wed/Fri', time_label: '6:30 PM', repeat_rule: 'Weekly', alert_before: '30 min', icon: '🏋️', enabled: 0 },
      { title: 'Weekly review', date_label: 'Every Friday', time_label: '9:00 AM', repeat_rule: 'Weekly', alert_before: '1 hour', icon: '📊', enabled: 1 },
    ]
    for (const r of starterReminders) {
      stmts.insertReminder.run({ user_email: email, ...r, created_at: now })
    }

    const starterTeam = [
      { name: 'Sarah Chen', role: 'Designer', avatar: 'SC', color: '#EEF0FF', tasks_count: 5, online: 1 },
      { name: 'Mike Johnson', role: 'Developer', avatar: 'MJ', color: '#ECFDF5', tasks_count: 8, online: 1 },
      { name: 'Priya Sharma', role: 'Manager', avatar: 'PS', color: '#FFFBEB', tasks_count: 3, online: 0 },
      { name: 'Alex Rivera', role: 'Marketer', avatar: 'AR', color: '#FFF0F5', tasks_count: 6, online: 0 },
    ]
    for (const m of starterTeam) {
      stmts.insertTeamMember.run({ user_email: email, ...m })
    }
    stmts.insertTeamInvite.run({ user_email: email, invite_email: 'david@company.com', role: 'Member', status: 'Pending', created_at: now })
    stmts.insertTeamInvite.run({ user_email: email, invite_email: 'emma@startup.io', role: 'Member', status: 'Pending', created_at: now })

    const starterNotifications = [
      { icon: '✅', title: 'Task Completed!', body: 'You completed "Team standup meeting"', time_label: 'Just now', type: 'success', unread: 1 },
      { icon: '⏰', title: 'Reminder', body: '"Review Q3 Report" starts in 30 minutes', time_label: '9:30 AM', type: 'warning', unread: 1 },
      { icon: '🤖', title: 'AI Suggestion', body: 'Best time for deep work today: 2–4 PM', time_label: '8:00 AM', type: 'info', unread: 1 },
      { icon: '👥', title: 'Team Update', body: 'Sarah assigned you a new task', time_label: 'Yesterday', type: 'info', unread: 0 },
      { icon: '🎯', title: 'Goal Progress', body: "You're 80% towards your weekly goal!", time_label: 'Yesterday', type: 'success', unread: 0 },
      { icon: '📊', title: 'Weekly Report Ready', body: 'Your productivity report for this week is ready', time_label: 'Mon', type: 'info', unread: 0 },
    ]
    for (const n of starterNotifications) {
      stmts.insertNotification.run({ user_email: email, ...n, created_at: now })
    }
  })

  const ISO_DT_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/
  const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/
  const TIME_RE = /^(\d{2}):(\d{2})$/

  function parseAndValidateDueAt({ dueAt, dueDate, dueTime }) {
    if (dueAt !== undefined && dueAt !== null && String(dueAt).trim() !== '') {
      const raw = String(dueAt).trim()
      if (!ISO_DT_RE.test(raw)) {
        return { ok: false, error: 'Please enter a valid due date and time (ISO-8601 timestamp).' }
      }
      const ms = Date.parse(raw)
      if (!Number.isFinite(ms)) {
        return { ok: false, error: 'Please enter a valid due date and time.' }
      }
      const [y, m, d] = raw.slice(0, 10).split('-').map(Number)
      const check = new Date(Date.UTC(y, m - 1, d))
      if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) {
        return { ok: false, error: 'Please enter a valid calendar date.' }
      }
      return { ok: true, value: new Date(ms).toISOString() }
    }

    const dStr = String(dueDate || '').trim()
    const tStr = String(dueTime || '').trim()
    if (!dStr && !tStr) return { ok: true, value: null }
    if (!dStr && tStr) {
      return { ok: false, error: 'Please select a due date along with the time.' }
    }

    const dm = DATE_RE.exec(dStr)
    if (!dm) {
      return { ok: false, error: 'Please enter a valid due date (YYYY-MM-DD).' }
    }
    const y = Number(dm[1])
    const m = Number(dm[2])
    const d = Number(dm[3])
    const calCheck = new Date(y, m - 1, d)
    if (calCheck.getFullYear() !== y || calCheck.getMonth() !== m - 1 || calCheck.getDate() !== d) {
      return { ok: false, error: 'Please enter a valid calendar date.' }
    }

    let hh = 9
    let mm = 0
    if (tStr) {
      const tm = TIME_RE.exec(tStr)
      if (!tm) {
        return { ok: false, error: 'Please enter a valid time (HH:MM).' }
      }
      hh = Number(tm[1])
      mm = Number(tm[2])
      if (hh > 23 || mm > 59) {
        return { ok: false, error: 'Time must be between 00:00 and 23:59.' }
      }
    }
    return { ok: true, value: new Date(y, m - 1, d, hh, mm, 0, 0).toISOString() }
  }

  const mapTask = row => {
    const dueAt = row.due_at || null
    const dueMs = dueAt ? Date.parse(dueAt) : NaN
    const overdue = Boolean(!row.done && Number.isFinite(dueMs) && dueMs < Date.now())
    return {
      id: row.id,
      title: row.title,
      description: row.description,
      dueDate: row.due_date,
      dueTime: row.due_time,
      dueAt,
      overdue,
      timeLabel: row.time_label,
      priority: row.priority,
      category: row.category,
      tags: safeParse(row.tags_json, []),
      done: Boolean(row.done),
      reminderBefore: row.reminder_before,
      repeatRule: row.repeat_rule,
      subtasks: safeParse(row.subtasks_json, []),
      activity: safeParse(row.activity_json, []),
      projectId: row.project_id,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    }
  }

  const mapProject = row => ({
    id: row.id,
    name: row.name,
    description: row.description,
    color: row.color,
    emoji: row.emoji,
    startDate: row.start_date,
    deadline: row.deadline,
    tasksCount: row.tasks_count,
    doneCount: row.done_count,
  })

  const mapGoal = row => ({
    id: row.id,
    title: row.title,
    motivation: row.motivation,
    category: row.category,
    targetDate: row.target_date,
    measureBy: row.measure_by,
    progress: row.progress,
    color: row.color,
    emoji: row.emoji,
  })

  const mapHabit = row => ({
    id: row.id,
    title: row.title,
    emoji: row.emoji,
    streak: row.streak,
    done: safeParse(row.done_days_json, [false, false, false, false, false, false, false]),
  })

  const mapReminder = row => ({
    id: row.id,
    title: row.title,
    date: row.date_label,
    time: row.time_label,
    repeatRule: row.repeat_rule,
    alertBefore: row.alert_before,
    icon: row.icon,
    on: Boolean(row.enabled),
  })

  const mapPrefs = row => ({
    theme: row.theme,
    accent: row.accent,
    fontSize: row.font_size,
    compactMode: Boolean(row.compact_mode),
    animations: Boolean(row.animations),
    highContrast: Boolean(row.high_contrast),
    notifications: safeParse(row.notifications_json, DEFAULT_NOTIFICATIONS_PREFS),
    privacy: safeParse(row.privacy_json, DEFAULT_PRIVACY_PREFS),
    permissions: safeParse(row.permissions_json, DEFAULT_PERMISSIONS_PREFS),
    integrations: safeParse(row.integrations_json, DEFAULT_INTEGRATIONS_PREFS),
  })

  router.use(requireAuth, (req, _res, next) => {
    seedUserIfNeeded(req.user.email)
    next()
  })

  // ---------- Profile ----------
  router.get('/profile', (req, res) => {
    const userRow = stmts.getUser.get(req.user.email)
    const profile = stmts.getProfile.get(req.user.email)
    const tasks = stmts.listTasks.all(req.user.email)
    const projects = stmts.listProjects.all(req.user.email)
    const habits = stmts.listHabits.all(req.user.email)
    const maxStreak = habits.reduce((m, h) => Math.max(m, h.streak), 0)
    const doneTasks = tasks.filter(t => t.done).length
    const score = tasks.length ? Math.min(99, Math.round(50 + (doneTasks / tasks.length) * 45)) : 82

    res.json({
      profile: {
        email: userRow.email,
        firstName: userRow.first_name,
        lastName: userRow.last_name,
        phone: profile?.phone || '',
        jobTitle: profile?.job_title || '',
        company: profile?.company || '',
        bio: profile?.bio || '',
        roleTag: profile?.role_tag || '',
        avatarEmoji: profile?.avatar_emoji || '😊',
        plan: profile?.plan || 'Free Plan',
      },
      stats: {
        tasks: tasks.length,
        projects: projects.length,
        score,
        streak: maxStreak,
      },
    })
  })

  router.put('/profile', (req, res) => {
    const email = req.user.email
    const currentUser = stmts.getUser.get(email)
    const currentProfile = stmts.getProfile.get(email)
    const body = req.body || {}

    const firstName = String(body.firstName ?? currentUser.first_name).trim() || currentUser.first_name
    const lastName = String(body.lastName ?? currentUser.last_name).trim() || currentUser.last_name
    stmts.updateUserNames.run(firstName, lastName, email)

    stmts.upsertProfile.run({
      email,
      phone: String(body.phone ?? currentProfile?.phone ?? ''),
      job_title: String(body.jobTitle ?? currentProfile?.job_title ?? ''),
      company: String(body.company ?? currentProfile?.company ?? ''),
      bio: String(body.bio ?? currentProfile?.bio ?? ''),
      role_tag: String(body.roleTag ?? currentProfile?.role_tag ?? ''),
      avatar_emoji: String(body.avatarEmoji ?? currentProfile?.avatar_emoji ?? '😊'),
      plan: String(body.plan ?? currentProfile?.plan ?? 'Free Plan'),
    })

    const updated = stmts.getProfile.get(email)
    res.json({
      profile: {
        email,
        firstName,
        lastName,
        phone: updated.phone,
        jobTitle: updated.job_title,
        company: updated.company,
        bio: updated.bio,
        roleTag: updated.role_tag,
        avatarEmoji: updated.avatar_emoji,
        plan: updated.plan,
      },
    })
  })

  // ---------- Preferences ----------
  router.get('/preferences', (req, res) => {
    const row = stmts.getPrefs.get(req.user.email)
    res.json({ preferences: mapPrefs(row) })
  })

  router.put('/preferences', (req, res) => {
    const email = req.user.email
    const current = mapPrefs(stmts.getPrefs.get(email))
    const b = req.body || {}
    stmts.upsertPrefs.run({
      email,
      theme: String(b.theme ?? current.theme),
      accent: String(b.accent ?? current.accent),
      font_size: String(b.fontSize ?? current.fontSize),
      compact_mode: (b.compactMode ?? current.compactMode) ? 1 : 0,
      animations: (b.animations ?? current.animations) ? 1 : 0,
      high_contrast: (b.highContrast ?? current.highContrast) ? 1 : 0,
      notifications_json: JSON.stringify({ ...current.notifications, ...(b.notifications || {}) }),
      privacy_json: JSON.stringify({ ...current.privacy, ...(b.privacy || {}) }),
      permissions_json: JSON.stringify({ ...current.permissions, ...(b.permissions || {}) }),
      integrations_json: JSON.stringify({ ...current.integrations, ...(b.integrations || {}) }),
    })
    res.json({ preferences: mapPrefs(stmts.getPrefs.get(email)) })
  })

  // ---------- Tasks ----------
  router.get('/tasks', (req, res) => {
    let tasks = stmts.listTasks.all(req.user.email).map(mapTask)
    const filter = String(req.query.filter || 'all').toLowerCase()
    const query = String(req.query.q || '').trim().toLowerCase()
    if (filter === 'today') tasks = tasks.filter(t => t.timeLabel.toLowerCase().includes('today'))
    else if (filter === 'upcoming') tasks = tasks.filter(t => !t.done && !t.timeLabel.toLowerCase().includes('today'))
    else if (filter === 'done') tasks = tasks.filter(t => t.done)
    if (query) {
      tasks = tasks.filter(t =>
        t.title.toLowerCase().includes(query) ||
        t.category.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query)
      )
    }
    res.json({ tasks })
  })

  router.get('/tasks/:id', (req, res) => {
    const row = stmts.getTask.get(Number(req.params.id), req.user.email)
    if (!row) return res.status(404).json({ error: 'Task not found' })
    res.json({ task: mapTask(row) })
  })

  router.post('/tasks', (req, res) => {
    const b = req.body || {}
    const title = String(b.title || '').trim()
    if (!title) return res.status(400).json({ error: 'Task title is required.' })
    const parsedDue = parseAndValidateDueAt({ dueAt: b.dueAt, dueDate: b.dueDate, dueTime: b.dueTime })
    if (!parsedDue.ok) {
      return res.status(400).json({ error: parsedDue.error, code: 'INVALID_DUE_AT' })
    }
    const now = Date.now()
    const dueDate = String(b.dueDate || '')
    const dueTime = String(b.dueTime || '')
    const timeLabel = String(b.timeLabel || (dueDate ? `${dueDate}${dueTime ? `, ${dueTime}` : ''}` : 'Today, 10:00 AM'))
    const info = stmts.insertTask.run({
      user_email: req.user.email,
      title,
      description: String(b.description || ''),
      due_date: dueDate,
      due_time: dueTime,
      time_label: timeLabel,
      priority: ['high', 'med', 'low'].includes(b.priority) ? b.priority : 'med',
      category: String(b.category || 'Work'),
      tags_json: JSON.stringify(Array.isArray(b.tags) ? b.tags : []),
      done: b.done ? 1 : 0,
      reminder_before: String(b.reminderBefore || '30 min before'),
      repeat_rule: String(b.repeatRule || 'None'),
      subtasks_json: JSON.stringify(Array.isArray(b.subtasks) ? b.subtasks : []),
      activity_json: JSON.stringify([{ text: 'Created this task', time: 'Just now' }]),
      project_id: b.projectId ? Number(b.projectId) : null,
      due_at: parsedDue.value,
      created_at: now,
      updated_at: now,
    })
    const created = stmts.getTask.get(info.lastInsertRowid, req.user.email)
    res.status(201).json({ task: mapTask(created) })
  })

  router.put('/tasks/:id', (req, res) => {
    const existingRow = stmts.getTask.get(Number(req.params.id), req.user.email)
    if (!existingRow) return res.status(404).json({ error: 'Task not found' })
    const existing = mapTask(existingRow)
    const b = req.body || {}
    let nextDueAt = existing.dueAt
    if (b.dueAt !== undefined || b.dueDate !== undefined || b.dueTime !== undefined) {
      const parsedDue = parseAndValidateDueAt({
        dueAt: b.dueAt,
        dueDate: b.dueDate !== undefined ? b.dueDate : existing.dueDate,
        dueTime: b.dueTime !== undefined ? b.dueTime : existing.dueTime,
      })
      if (!parsedDue.ok) {
        return res.status(400).json({ error: parsedDue.error, code: 'INVALID_DUE_AT' })
      }
      nextDueAt = parsedDue.value
    }
    const nextDone = b.done !== undefined ? Boolean(b.done) : existing.done
    const activity = Array.isArray(b.activity) ? b.activity : [...existing.activity]
    if (b.done !== undefined && nextDone !== existing.done) {
      activity.unshift({ text: nextDone ? 'Marked complete' : 'Reopened task', time: 'Just now' })
    }
    const dueDate = b.dueDate !== undefined ? String(b.dueDate) : existing.dueDate
    const dueTime = b.dueTime !== undefined ? String(b.dueTime) : existing.dueTime
    const timeLabel = b.timeLabel !== undefined
      ? String(b.timeLabel)
      : (b.dueDate !== undefined || b.dueTime !== undefined)
        ? (dueDate ? `${dueDate}${dueTime ? `, ${dueTime}` : ''}` : existing.timeLabel)
        : existing.timeLabel

    stmts.updateTask.run({
      id: existing.id,
      user_email: req.user.email,
      title: b.title !== undefined ? String(b.title).trim() || existing.title : existing.title,
      description: b.description !== undefined ? String(b.description) : existing.description,
      due_date: dueDate,
      due_time: dueTime,
      time_label: timeLabel,
      priority: ['high', 'med', 'low'].includes(b.priority) ? b.priority : existing.priority,
      category: b.category !== undefined ? String(b.category) : existing.category,
      tags_json: JSON.stringify(Array.isArray(b.tags) ? b.tags : existing.tags),
      done: nextDone ? 1 : 0,
      reminder_before: b.reminderBefore !== undefined ? String(b.reminderBefore) : existing.reminderBefore,
      repeat_rule: b.repeatRule !== undefined ? String(b.repeatRule) : existing.repeatRule,
      subtasks_json: JSON.stringify(Array.isArray(b.subtasks) ? b.subtasks : existing.subtasks),
      activity_json: JSON.stringify(activity.slice(0, 20)),
      project_id: b.projectId !== undefined ? (b.projectId ? Number(b.projectId) : null) : existing.projectId,
      due_at: nextDueAt,
      updated_at: Date.now(),
    })

    res.json({ task: mapTask(stmts.getTask.get(existing.id, req.user.email)) })
  })

  router.delete('/tasks/:id', (req, res) => {
    const info = stmts.deleteTask.run(Number(req.params.id), req.user.email)
    if (!info.changes) return res.status(404).json({ error: 'Task not found' })
    res.json({ ok: true })
  })

  // ---------- Projects ----------
  router.get('/projects', (req, res) => {
    res.json({ projects: stmts.listProjects.all(req.user.email).map(mapProject) })
  })

  router.get('/projects/:id', (req, res) => {
    const row = stmts.getProject.get(Number(req.params.id), req.user.email)
    if (!row) return res.status(404).json({ error: 'Project not found' })
    res.json({ project: mapProject(row) })
  })

  router.post('/projects', (req, res) => {
    const b = req.body || {}
    const name = String(b.name || '').trim()
    if (!name) return res.status(400).json({ error: 'Project name is required.' })
    const info = stmts.insertProject.run({
      user_email: req.user.email,
      name,
      description: String(b.description || ''),
      color: String(b.color || '#6C63FF'),
      emoji: String(b.emoji || '🚀'),
      start_date: String(b.startDate || ''),
      deadline: String(b.deadline || 'TBD'),
      tasks_count: Number(b.tasksCount) || 5,
      done_count: Number(b.doneCount) || 0,
      created_at: Date.now(),
    })
    res.status(201).json({ project: mapProject(stmts.getProject.get(info.lastInsertRowid, req.user.email)) })
  })

  router.put('/projects/:id', (req, res) => {
    const existingRow = stmts.getProject.get(Number(req.params.id), req.user.email)
    if (!existingRow) return res.status(404).json({ error: 'Project not found' })
    const existing = mapProject(existingRow)
    const b = req.body || {}
    stmts.updateProject.run({
      id: existing.id,
      user_email: req.user.email,
      name: b.name !== undefined ? String(b.name).trim() || existing.name : existing.name,
      description: b.description !== undefined ? String(b.description) : existing.description,
      color: b.color !== undefined ? String(b.color) : existing.color,
      emoji: b.emoji !== undefined ? String(b.emoji) : existing.emoji,
      start_date: b.startDate !== undefined ? String(b.startDate) : existing.startDate,
      deadline: b.deadline !== undefined ? String(b.deadline) : existing.deadline,
      tasks_count: b.tasksCount !== undefined ? Number(b.tasksCount) : existing.tasksCount,
      done_count: b.doneCount !== undefined ? Number(b.doneCount) : existing.doneCount,
    })
    res.json({ project: mapProject(stmts.getProject.get(existing.id, req.user.email)) })
  })

  router.delete('/projects/:id', (req, res) => {
    const info = stmts.deleteProject.run(Number(req.params.id), req.user.email)
    if (!info.changes) return res.status(404).json({ error: 'Project not found' })
    res.json({ ok: true })
  })

  // ---------- Goals ----------
  router.get('/goals', (req, res) => {
    res.json({ goals: stmts.listGoals.all(req.user.email).map(mapGoal) })
  })

  router.post('/goals', (req, res) => {
    const b = req.body || {}
    const title = String(b.title || '').trim()
    if (!title) return res.status(400).json({ error: 'Goal title is required.' })
    const info = stmts.insertGoal.run({
      user_email: req.user.email,
      title,
      motivation: String(b.motivation || ''),
      category: String(b.category || 'Career'),
      target_date: String(b.targetDate || 'Dec 31'),
      measure_by: String(b.measureBy || 'Percentage'),
      progress: Math.max(0, Math.min(100, Number(b.progress) || 10)),
      color: String(b.color || '#6C63FF'),
      emoji: String(b.emoji || '🎯'),
      created_at: Date.now(),
    })
    res.status(201).json({ goal: mapGoal(stmts.getGoal.get(info.lastInsertRowid, req.user.email)) })
  })

  router.put('/goals/:id', (req, res) => {
    const row = stmts.getGoal.get(Number(req.params.id), req.user.email)
    if (!row) return res.status(404).json({ error: 'Goal not found' })
    const existing = mapGoal(row)
    const b = req.body || {}
    stmts.updateGoal.run({
      id: existing.id,
      user_email: req.user.email,
      title: b.title !== undefined ? String(b.title) : existing.title,
      motivation: b.motivation !== undefined ? String(b.motivation) : existing.motivation,
      category: b.category !== undefined ? String(b.category) : existing.category,
      target_date: b.targetDate !== undefined ? String(b.targetDate) : existing.targetDate,
      measure_by: b.measureBy !== undefined ? String(b.measureBy) : existing.measureBy,
      progress: b.progress !== undefined ? Math.max(0, Math.min(100, Number(b.progress))) : existing.progress,
      color: b.color !== undefined ? String(b.color) : existing.color,
      emoji: b.emoji !== undefined ? String(b.emoji) : existing.emoji,
    })
    res.json({ goal: mapGoal(stmts.getGoal.get(existing.id, req.user.email)) })
  })

  router.delete('/goals/:id', (req, res) => {
    const info = stmts.deleteGoal.run(Number(req.params.id), req.user.email)
    if (!info.changes) return res.status(404).json({ error: 'Goal not found' })
    res.json({ ok: true })
  })

  // ---------- Habits ----------
  router.get('/habits', (req, res) => {
    res.json({ habits: stmts.listHabits.all(req.user.email).map(mapHabit) })
  })

  router.post('/habits', (req, res) => {
    const b = req.body || {}
    const title = String(b.title || '').trim()
    if (!title) return res.status(400).json({ error: 'Habit title is required.' })
    const info = stmts.insertHabit.run({
      user_email: req.user.email,
      title,
      emoji: String(b.emoji || '✨'),
      streak: Number(b.streak) || 1,
      done_days_json: JSON.stringify(Array.isArray(b.done) ? b.done : [true, false, false, false, false, false, false]),
      created_at: Date.now(),
    })
    res.status(201).json({ habit: mapHabit(stmts.getHabit.get(info.lastInsertRowid, req.user.email)) })
  })

  router.put('/habits/:id', (req, res) => {
    const row = stmts.getHabit.get(Number(req.params.id), req.user.email)
    if (!row) return res.status(404).json({ error: 'Habit not found' })
    const existing = mapHabit(row)
    const b = req.body || {}
    const nextDone = Array.isArray(b.done) ? b.done.map(Boolean) : existing.done
    const doneCount = nextDone.filter(Boolean).length
    const nextStreak = b.streak !== undefined ? Number(b.streak) : Math.max(doneCount, existing.streak)
    stmts.updateHabit.run({
      id: existing.id,
      user_email: req.user.email,
      title: b.title !== undefined ? String(b.title) : existing.title,
      emoji: b.emoji !== undefined ? String(b.emoji) : existing.emoji,
      streak: nextStreak,
      done_days_json: JSON.stringify(nextDone),
    })
    res.json({ habit: mapHabit(stmts.getHabit.get(existing.id, req.user.email)) })
  })

  router.delete('/habits/:id', (req, res) => {
    const info = stmts.deleteHabit.run(Number(req.params.id), req.user.email)
    if (!info.changes) return res.status(404).json({ error: 'Habit not found' })
    res.json({ ok: true })
  })

  // ---------- Reminders ----------
  router.get('/reminders', (req, res) => {
    res.json({ reminders: stmts.listReminders.all(req.user.email).map(mapReminder) })
  })

  router.post('/reminders', (req, res) => {
    const b = req.body || {}
    const title = String(b.title || '').trim()
    if (!title) return res.status(400).json({ error: 'Reminder title is required.' })
    const info = stmts.insertReminder.run({
      user_email: req.user.email,
      title,
      date_label: String(b.date || 'Today'),
      time_label: String(b.time || '9:00 AM'),
      repeat_rule: String(b.repeatRule || 'None'),
      alert_before: String(b.alertBefore || '30 min'),
      icon: String(b.icon || '⏰'),
      enabled: b.on === false ? 0 : 1,
      created_at: Date.now(),
    })
    res.status(201).json({ reminder: mapReminder(stmts.getReminder.get(info.lastInsertRowid, req.user.email)) })
  })

  router.put('/reminders/:id', (req, res) => {
    const row = stmts.getReminder.get(Number(req.params.id), req.user.email)
    if (!row) return res.status(404).json({ error: 'Reminder not found' })
    const existing = mapReminder(row)
    const b = req.body || {}
    stmts.updateReminder.run({
      id: existing.id,
      user_email: req.user.email,
      title: b.title !== undefined ? String(b.title) : existing.title,
      date_label: b.date !== undefined ? String(b.date) : existing.date,
      time_label: b.time !== undefined ? String(b.time) : existing.time,
      repeat_rule: b.repeatRule !== undefined ? String(b.repeatRule) : existing.repeatRule,
      alert_before: b.alertBefore !== undefined ? String(b.alertBefore) : existing.alertBefore,
      icon: b.icon !== undefined ? String(b.icon) : existing.icon,
      enabled: (b.on !== undefined ? Boolean(b.on) : existing.on) ? 1 : 0,
    })
    res.json({ reminder: mapReminder(stmts.getReminder.get(existing.id, req.user.email)) })
  })

  router.delete('/reminders/:id', (req, res) => {
    const info = stmts.deleteReminder.run(Number(req.params.id), req.user.email)
    if (!info.changes) return res.status(404).json({ error: 'Reminder not found' })
    res.json({ ok: true })
  })

  // ---------- Team ----------
  router.get('/team', (req, res) => {
    const members = stmts.listTeamMembers.all(req.user.email).map(m => ({
      id: m.id,
      name: m.name,
      role: m.role,
      avatar: m.avatar,
      color: m.color,
      tasks: m.tasks_count,
      online: Boolean(m.online),
    }))
    const invites = stmts.listTeamInvites.all(req.user.email).map(i => ({
      id: i.id,
      email: i.invite_email,
      role: i.role,
      status: i.status,
    }))
    res.json({ members, invites })
  })

  router.post('/team/invite', (req, res) => {
    const inviteEmail = String(req.body?.email || '').trim().toLowerCase()
    const role = String(req.body?.role || 'Member')
    if (!inviteEmail || !inviteEmail.includes('@')) {
      return res.status(400).json({ error: 'Please enter a valid email address.' })
    }
    const info = stmts.insertTeamInvite.run({
      user_email: req.user.email,
      invite_email: inviteEmail,
      role,
      status: 'Pending',
      created_at: Date.now(),
    })
    res.status(201).json({
      invite: { id: info.lastInsertRowid, email: inviteEmail, role, status: 'Pending' },
    })
  })

  // ---------- Notifications ----------
  router.get('/notifications', (req, res) => {
    const notifications = stmts.listNotifications.all(req.user.email).map(n => ({
      id: n.id,
      icon: n.icon,
      title: n.title,
      body: n.body,
      time: n.time_label,
      type: n.type,
      unread: Boolean(n.unread),
    }))
    res.json({ notifications })
  })

  router.post('/notifications/clear', (req, res) => {
    stmts.clearNotifications.run(req.user.email)
    res.json({ ok: true })
  })

  // ---------- Dashboard / Analytics / Search / AI Chat ----------
  router.get('/dashboard', (req, res) => {
    const tasks = stmts.listTasks.all(req.user.email).map(mapTask)
    const projects = stmts.listProjects.all(req.user.email).map(mapProject)
    const goals = stmts.listGoals.all(req.user.email).map(mapGoal)
    const habits = stmts.listHabits.all(req.user.email).map(mapHabit)
    const reminders = stmts.listReminders.all(req.user.email).map(mapReminder)

    const total = tasks.length
    const completed = tasks.filter(t => t.done).length
    const inProgress = total - completed
    const overdueCount = tasks.filter(t => t.overdue).length
    const score = total ? Math.min(99, Math.round(50 + (completed / total) * 45)) : 82

    const catCounts = {}
    for (const t of tasks) {
      catCounts[t.category] = (catCounts[t.category] || 0) + 1
    }
    const palette = { Work: '#6C63FF', Personal: '#FF6584', Meeting: '#43E97B', Design: '#3B82F6', Health: '#10B981', Learning: '#F59E0B' }
    const byCategory = Object.entries(catCounts).map(([name, count]) => ({
      name,
      count,
      pct: total ? Math.round((count / total) * 100) : 0,
      color: palette[name] || '#6C63FF',
    }))

    res.json({
      summary: {
        totalTasks: total,
        completedTasks: completed,
        inProgressTasks: inProgress,
        overdueTasks: overdueCount,
        productivityScore: score,
        projectsCount: projects.length,
        goalsCount: goals.length,
        habitsCount: habits.length,
        activeRemindersCount: reminders.filter(r => r.on).length,
        weeklyBars: [6, 8, 5, 9, 7, 4, completed],
      },
      byCategory,
      recentTasks: tasks.slice(0, 6),
    })
  })

  router.get('/search', (req, res) => {
    const q = String(req.query.q || '').trim().toLowerCase()
    if (!q) return res.json({ results: [] })
    const tasks = stmts.listTasks.all(req.user.email).map(mapTask)
      .filter(t => t.title.toLowerCase().includes(q) || t.category.toLowerCase().includes(q))
      .map(t => ({ id: t.id, type: 'task', title: t.title, subtitle: `${t.category} · ${t.timeLabel}`, route: '/task-detail' }))
    const projects = stmts.listProjects.all(req.user.email).map(mapProject)
      .filter(p => p.name.toLowerCase().includes(q))
      .map(p => ({ id: p.id, type: 'project', title: p.name, subtitle: `Project · ${p.doneCount}/${p.tasksCount} done`, route: '/project-detail' }))
    const goals = stmts.listGoals.all(req.user.email).map(mapGoal)
      .filter(g => g.title.toLowerCase().includes(q))
      .map(g => ({ id: g.id, type: 'goal', title: g.title, subtitle: `Goal · ${g.progress}%`, route: '/goals' }))

    res.json({ results: [...tasks, ...projects, ...goals] })
  })

  router.post('/ai/chat', async (req, res) => {
    const message = String(req.body?.message || '').trim()
    const history = Array.isArray(req.body?.history) ? req.body.history : []
    if (!message) return res.status(400).json({ error: 'Message is required.' })

    const tasks = stmts.listTasks.all(req.user.email).map(mapTask)
    const openTasks = tasks.filter(t => !t.done)
    const highTasks = openTasks.filter(t => t.priority === 'high')

    if (process.env.ANTHROPIC_API_KEY) {
      try {
        const apiRes = await fetch('https://api.anthropic.com/v1/messages', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': process.env.ANTHROPIC_API_KEY,
            'anthropic-version': '2023-06-01',
          },
          body: JSON.stringify({
            model: 'claude-sonnet-4-6',
            max_tokens: 400,
            system: `You are VoiceAI, a concise task management assistant. User has ${openTasks.length} open tasks (${highTasks.length} high priority): ${openTasks.slice(0, 5).map(t => t.title).join('; ')}. Keep replies under 100 words.`,
            messages: [
              ...history.slice(-8).map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: String(m.text || '') })),
              { role: 'user', content: message },
            ],
          }),
        })
        const data = await apiRes.json()
        const reply = data?.content?.[0]?.text
        if (reply) return res.json({ reply })
      } catch {
        // Fallback to local workspace-aware assistant below.
      }
    }

    const lower = message.toLowerCase()
    let reply
    if (lower.includes('add task') || lower.startsWith('create ')) {
      const title = message.replace(/^(add task:?|create task:?|create)\s*/i, '').trim() || 'Follow up on action item'
      const now = Date.now()
      stmts.insertTask.run({
        user_email: req.user.email,
        title,
        description: 'Added via VoiceAI Assistant',
        due_date: '',
        due_time: '',
        time_label: 'Today, 3:00 PM',
        priority: 'med',
        category: 'Work',
        tags_json: JSON.stringify(['VoiceAI']),
        done: 0,
        reminder_before: '30 min before',
        repeat_rule: 'None',
        subtasks_json: JSON.stringify([]),
        activity_json: JSON.stringify([{ text: 'Created via VoiceAI', time: 'Just now' }]),
        project_id: null,
        created_at: now,
        updated_at: now,
      })
      reply = `I've added "${title}" to your task list for today at 3:00 PM.`
    } else if (lower.includes('focus') || lower.includes('priorit')) {
      const top = highTasks[0] || openTasks[0]
      reply = top
        ? `You have ${openTasks.length} open tasks. Start with "${top.title}" (${top.priority} priority, ${top.timeLabel}) during your peak focus window.`
        : 'All your tasks are completed! Consider reviewing your goals or taking a short break.'
    } else if (lower.includes('schedule') || lower.includes('meeting') || lower.includes('today')) {
      const list = openTasks.slice(0, 3).map(t => `• ${t.title} (${t.timeLabel})`).join('\n')
      reply = list
        ? `Here are your top upcoming items (${openTasks.length} total open):\n${list}`
        : 'Your schedule looks clear! Say "Add task: <title>" anytime to schedule something.'
    } else {
      reply = `You currently have ${openTasks.length} open tasks (${highTasks.length} high priority) and ${tasks.length - openTasks.length} completed. Ask me to prioritize your day, summarize today's schedule, or type "Add task: <title>" to create one.`
    }

    res.json({ reply })
  })

  return router
}
