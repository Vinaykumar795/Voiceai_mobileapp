import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../auth/api'
import { useAuth } from '../auth/AuthContext'

const WorkspaceContext = createContext(null)

export function WorkspaceProvider({ children }) {
  const { user, token } = useAuth()
  const [profile, setProfile] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '+1 (555) 000-1234',
    jobTitle: 'Product Manager',
    company: 'Acme Corp',
    bio: 'Passionate about productivity and building great products.',
    roleTag: 'Manager',
    avatarEmoji: '😊',
    plan: 'Free Plan',
  })
  const [profileStats, setProfileStats] = useState({ tasks: 6, projects: 4, score: 82, streak: 20 })
  const [preferences, setPreferences] = useState({
    theme: 'light',
    accent: '#6C63FF',
    fontSize: 'medium',
    compactMode: false,
    animations: true,
    highContrast: false,
    notifications: { taskReminders: true, aiInsights: true, teamUpdates: true, weeklyReport: false, sound: true, vibration: true },
    privacy: { analytics: true, aiLearning: true, shareData: false },
    permissions: { mic: false, notif: false, cal: false },
    integrations: { google: true, calendar: true, slack: false, notion: false, trello: false, github: false },
  })
  const [tasks, setTasks] = useState([])
  const [projects, setProjects] = useState([])
  const [goals, setGoals] = useState([])
  const [habits, setHabits] = useState([])
  const [reminders, setReminders] = useState([])
  const [teamMembers, setTeamMembers] = useState([])
  const [teamInvites, setTeamInvites] = useState([])
  const [notifications, setNotifications] = useState([])
  const [dashboard, setDashboard] = useState({ summary: {}, byCategory: [], recentTasks: [] })
  const [syncing, setSyncing] = useState(false)

  const [selectedTaskId, setSelectedTaskId] = useState(null)
  const [selectedProjectId, setSelectedProjectId] = useState(null)
  const [selectedMember, setSelectedMember] = useState(null)

  const getToken = useCallback(() => token || localStorage.getItem('voiceai.token'), [token])

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', preferences.theme === 'dark' ? 'dark' : 'light')
    if (preferences.accent) root.style.setProperty('--primary', preferences.accent)
  }, [preferences.theme, preferences.accent])

  const refreshAll = useCallback(async () => {
    const t = getToken()
    if (!t || !user) return
    setSyncing(true)
    try {
      const [prof, prefs, tks, projs, gls, hbs, rems, team, notifs, dash] = await Promise.all([
        api('/profile', { token: t }),
        api('/preferences', { token: t }),
        api('/tasks', { token: t }),
        api('/projects', { token: t }),
        api('/goals', { token: t }),
        api('/habits', { token: t }),
        api('/reminders', { token: t }),
        api('/team', { token: t }),
        api('/notifications', { token: t }),
        api('/dashboard', { token: t }),
      ])
      setProfile(prof.profile)
      setProfileStats(prof.stats)
      setPreferences(prefs.preferences)
      setTasks(tks.tasks || [])
      setProjects(projs.projects || [])
      setGoals(gls.goals || [])
      setHabits(hbs.habits || [])
      setReminders(rems.reminders || [])
      setTeamMembers(team.members || [])
      setTeamInvites(team.invites || [])
      setNotifications(notifs.notifications || [])
      setDashboard(dash)
    } catch {
      // Ignore transient errors during refresh
    } finally {
      setSyncing(false)
    }
  }, [getToken, user])

  useEffect(() => {
    if (user) refreshAll()
  }, [user, refreshAll])

  const refreshDashboard = useCallback(async () => {
    const t = getToken()
    if (!t) return
    try {
      const dash = await api('/dashboard', { token: t })
      setDashboard(dash)
    } catch {}
  }, [getToken])

  const updateProfile = useCallback(async patch => {
    setProfile(p => ({ ...p, ...patch }))
    const t = getToken()
    if (!t) return
    const res = await api('/profile', { method: 'PUT', body: patch, token: t })
    setProfile(res.profile)
  }, [getToken])

  const updatePreferences = useCallback(async patch => {
    setPreferences(p => ({ ...p, ...patch }))
    const t = getToken()
    if (!t) return
    const res = await api('/preferences', { method: 'PUT', body: patch, token: t })
    setPreferences(res.preferences)
  }, [getToken])

  const createTask = useCallback(async payload => {
    const t = getToken()
    const res = await api('/tasks', { method: 'POST', body: payload, token: t })
    setTasks(prev => [res.task, ...prev])
    setSelectedTaskId(res.task.id)
    refreshDashboard()
    return res.task
  }, [getToken, refreshDashboard])

  const updateTask = useCallback(async (id, patch) => {
    const t = getToken()
    const res = await api(`/tasks/${id}`, { method: 'PUT', body: patch, token: t })
    setTasks(prev => prev.map(item => (item.id === id ? res.task : item)))
    refreshDashboard()
    return res.task
  }, [getToken, refreshDashboard])

  const deleteTask = useCallback(async id => {
    const t = getToken()
    await api(`/tasks/${id}`, { method: 'DELETE', token: t })
    setTasks(prev => prev.filter(item => item.id !== id))
    refreshDashboard()
  }, [getToken, refreshDashboard])

  const createProject = useCallback(async payload => {
    const t = getToken()
    const res = await api('/projects', { method: 'POST', body: payload, token: t })
    setProjects(prev => [res.project, ...prev])
    return res.project
  }, [getToken])

  const createGoal = useCallback(async payload => {
    const t = getToken()
    const res = await api('/goals', { method: 'POST', body: payload, token: t })
    setGoals(prev => [res.goal, ...prev])
    return res.goal
  }, [getToken])

  const toggleHabitDay = useCallback(async (habitId, dayIndex) => {
    const target = habits.find(h => h.id === habitId)
    if (!target) return
    const nextDone = target.done.map((d, i) => (i === dayIndex ? !d : d))
    setHabits(prev => prev.map(h => (h.id === habitId ? { ...h, done: nextDone } : h)))
    const t = getToken()
    const res = await api(`/habits/${habitId}`, { method: 'PUT', body: { done: nextDone }, token: t })
    setHabits(prev => prev.map(h => (h.id === habitId ? res.habit : h)))
  }, [habits, getToken])

  const createHabit = useCallback(async title => {
    const t = getToken()
    const res = await api('/habits', { method: 'POST', body: { title, emoji: '✨' }, token: t })
    setHabits(prev => [...prev, res.habit])
  }, [getToken])

  const toggleReminder = useCallback(async id => {
    const target = reminders.find(r => r.id === id)
    if (!target) return
    const nextOn = !target.on
    setReminders(prev => prev.map(r => (r.id === id ? { ...r, on: nextOn } : r)))
    const t = getToken()
    const res = await api(`/reminders/${id}`, { method: 'PUT', body: { on: nextOn }, token: t })
    setReminders(prev => prev.map(r => (r.id === id ? res.reminder : r)))
  }, [reminders, getToken])

  const createReminder = useCallback(async payload => {
    const t = getToken()
    const res = await api('/reminders', { method: 'POST', body: payload, token: t })
    setReminders(prev => [res.reminder, ...prev])
    return res.reminder
  }, [getToken])

  const inviteTeamMember = useCallback(async (email, role) => {
    const t = getToken()
    const res = await api('/team/invite', { method: 'POST', body: { email, role }, token: t })
    setTeamInvites(prev => [res.invite, ...prev])
    return res.invite
  }, [getToken])

  const clearNotifications = useCallback(async () => {
    setNotifications([])
    const t = getToken()
    if (t) await api('/notifications/clear', { method: 'POST', token: t })
  }, [getToken])

  const searchWorkspace = useCallback(async q => {
    const t = getToken()
    if (!t || !q.trim()) return []
    const res = await api(`/search?q=${encodeURIComponent(q)}`, { token: t })
    return res.results || []
  }, [getToken])

  const sendAiChat = useCallback(async (message, history = []) => {
    const t = getToken()
    const res = await api('/ai/chat', { method: 'POST', body: { message, history }, token: t })
    await refreshAll()
    return res.reply
  }, [getToken, refreshAll])

  const selectedTask = useMemo(
    () => tasks.find(t => t.id === selectedTaskId) || tasks[0] || null,
    [tasks, selectedTaskId]
  )

  const selectedProject = useMemo(
    () => projects.find(p => p.id === selectedProjectId) || projects[0] || null,
    [projects, selectedProjectId]
  )

  const value = useMemo(() => ({
    profile, profileStats, preferences,
    tasks, projects, goals, habits, reminders, teamMembers, teamInvites, notifications, dashboard,
    syncing,
    selectedTask, selectedTaskId, setSelectedTaskId,
    selectedProject, selectedProjectId, setSelectedProjectId,
    selectedMember, setSelectedMember,
    refreshAll, updateProfile, updatePreferences,
    createTask, updateTask, deleteTask,
    createProject, createGoal,
    toggleHabitDay, createHabit,
    toggleReminder, createReminder,
    inviteTeamMember, clearNotifications,
    searchWorkspace, sendAiChat,
  }), [
    profile, profileStats, preferences,
    tasks, projects, goals, habits, reminders, teamMembers, teamInvites, notifications, dashboard,
    syncing, selectedTask, selectedTaskId, selectedProject, selectedProjectId, selectedMember,
    refreshAll, updateProfile, updatePreferences,
    createTask, updateTask, deleteTask, createProject, createGoal,
    toggleHabitDay, createHabit, toggleReminder, createReminder,
    inviteTeamMember, clearNotifications, searchWorkspace, sendAiChat,
  ])

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>
}

export function useWorkspace() {
  const ctx = useContext(WorkspaceContext)
  if (!ctx) throw new Error('useWorkspace must be used inside <WorkspaceProvider>')
  return ctx
}
