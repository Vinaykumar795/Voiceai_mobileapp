import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { useState } from 'react'
import Sidebar from './components/Sidebar'
import HeaderBar from './components/HeaderBar'
import BottomNav from './components/BottomNav'
import ProtectedRoute from './components/ProtectedRoute'

// Screens
import SplashScreen from './screens/01_SplashScreen'
import OnboardingOne from './screens/02_OnboardingOne'
import OnboardingTwo from './screens/03_OnboardingTwo'
import OnboardingThree from './screens/04_OnboardingThree'
import LoginScreen from './screens/05_LoginScreen'
import RegisterScreen from './screens/06_RegisterScreen'
import ForgotPassword from './screens/07_ForgotPassword'
import OTPVerify from './screens/08_OTPVerify'
import ProfileSetup from './screens/09_ProfileSetup'
import PermissionsScreen from './screens/10_PermissionsScreen'
import HomeScreen from './screens/11_HomeScreen'
import VoiceAssistant from './screens/12_VoiceAssistant'
import TaskDashboard from './screens/13_TaskDashboard'
import CreateTask from './screens/14_CreateTask'
import TaskDetail from './screens/15_TaskDetail'
import EditTask from './screens/16_EditTask'
import CalendarView from './screens/17_CalendarView'
import NotificationsScreen from './screens/18_NotificationsScreen'
import SearchScreen from './screens/19_SearchScreen'
import AIInsights from './screens/20_AIInsights'
import FocusMode from './screens/21_FocusMode'
import TeamScreen from './screens/22_TeamScreen'
import InviteTeam from './screens/23_InviteTeam'
import TeamMemberDetail from './screens/24_TeamMemberDetail'
import ProjectsList from './screens/25_ProjectsList'
import ProjectDetail from './screens/26_ProjectDetail'
import CreateProject from './screens/27_CreateProject'
import AnalyticsDashboard from './screens/28_AnalyticsDashboard'
import ProductivityReport from './screens/29_ProductivityReport'
import GoalsScreen from './screens/30_GoalsScreen'
import CreateGoal from './screens/31_CreateGoal'
import HabitsTracker from './screens/32_HabitsTracker'
import RemindersScreen from './screens/33_RemindersScreen'
import CreateReminder from './screens/34_CreateReminder'
import VoiceCommands from './screens/35_VoiceCommands'
import AIChat from './screens/36_AIChat'
import SettingsScreen from './screens/37_SettingsScreen'
import ProfileScreen from './screens/38_ProfileScreen'
import EditProfile from './screens/39_EditProfile'
import AppearanceScreen from './screens/40_AppearanceScreen'
import NotificationSettings from './screens/41_NotificationSettings'
import PrivacyScreen from './screens/42_PrivacyScreen'
import SecurityScreen from './screens/43_SecurityScreen'
import IntegrationsScreen from './screens/44_IntegrationsScreen'
import HelpSupport from './screens/45_HelpSupport'
import FAQScreen from './screens/46_FAQScreen'
import AboutScreen from './screens/47_AboutScreen'
import PremiumScreen from './screens/48_PremiumScreen'
import TaskComplete from './screens/49_TaskComplete'
import OfflineScreen from './screens/50_OfflineScreen'

const STANDALONE_ROUTES = [
  '/', '/onboarding-1', '/onboarding-2', '/onboarding-3',
  '/login', '/register', '/forgot-password', '/otp-verify',
  '/profile-setup', '/permissions', '/offline',
]

export default function App() {
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const isStandalone = STANDALONE_ROUTES.includes(location.pathname)

  const routes = (
    <Routes>
      <Route path="/" element={<SplashScreen />} />
      <Route path="/onboarding-1" element={<OnboardingOne />} />
      <Route path="/onboarding-2" element={<OnboardingTwo />} />
      <Route path="/onboarding-3" element={<OnboardingThree />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/register" element={<RegisterScreen />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/otp-verify" element={<OTPVerify />} />
      <Route path="/profile-setup" element={<ProtectedRoute><ProfileSetup /></ProtectedRoute>} />
      <Route path="/permissions" element={<ProtectedRoute><PermissionsScreen /></ProtectedRoute>} />
      <Route path="/home" element={<ProtectedRoute><HomeScreen /></ProtectedRoute>} />
      <Route path="/voice" element={<ProtectedRoute><VoiceAssistant /></ProtectedRoute>} />
      <Route path="/tasks" element={<ProtectedRoute><TaskDashboard /></ProtectedRoute>} />
      <Route path="/create-task" element={<ProtectedRoute><CreateTask /></ProtectedRoute>} />
      <Route path="/task-detail" element={<ProtectedRoute><TaskDetail /></ProtectedRoute>} />
      <Route path="/edit-task" element={<ProtectedRoute><EditTask /></ProtectedRoute>} />
      <Route path="/calendar" element={<ProtectedRoute><CalendarView /></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute><NotificationsScreen /></ProtectedRoute>} />
      <Route path="/search" element={<ProtectedRoute><SearchScreen /></ProtectedRoute>} />
      <Route path="/ai-insights" element={<ProtectedRoute><AIInsights /></ProtectedRoute>} />
      <Route path="/focus-mode" element={<ProtectedRoute><FocusMode /></ProtectedRoute>} />
      <Route path="/team" element={<ProtectedRoute><TeamScreen /></ProtectedRoute>} />
      <Route path="/invite-team" element={<ProtectedRoute><InviteTeam /></ProtectedRoute>} />
      <Route path="/team-member" element={<ProtectedRoute><TeamMemberDetail /></ProtectedRoute>} />
      <Route path="/projects" element={<ProtectedRoute><ProjectsList /></ProtectedRoute>} />
      <Route path="/project-detail" element={<ProtectedRoute><ProjectDetail /></ProtectedRoute>} />
      <Route path="/create-project" element={<ProtectedRoute><CreateProject /></ProtectedRoute>} />
      <Route path="/analytics" element={<ProtectedRoute><AnalyticsDashboard /></ProtectedRoute>} />
      <Route path="/productivity-report" element={<ProtectedRoute><ProductivityReport /></ProtectedRoute>} />
      <Route path="/goals" element={<ProtectedRoute><GoalsScreen /></ProtectedRoute>} />
      <Route path="/create-goal" element={<ProtectedRoute><CreateGoal /></ProtectedRoute>} />
      <Route path="/habits" element={<ProtectedRoute><HabitsTracker /></ProtectedRoute>} />
      <Route path="/reminders" element={<ProtectedRoute><RemindersScreen /></ProtectedRoute>} />
      <Route path="/create-reminder" element={<ProtectedRoute><CreateReminder /></ProtectedRoute>} />
      <Route path="/voice-commands" element={<ProtectedRoute><VoiceCommands /></ProtectedRoute>} />
      <Route path="/ai-chat" element={<ProtectedRoute><AIChat /></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><SettingsScreen /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><ProfileScreen /></ProtectedRoute>} />
      <Route path="/edit-profile" element={<ProtectedRoute><EditProfile /></ProtectedRoute>} />
      <Route path="/appearance" element={<ProtectedRoute><AppearanceScreen /></ProtectedRoute>} />
      <Route path="/notification-settings" element={<ProtectedRoute><NotificationSettings /></ProtectedRoute>} />
      <Route path="/privacy" element={<ProtectedRoute><PrivacyScreen /></ProtectedRoute>} />
      <Route path="/security" element={<ProtectedRoute><SecurityScreen /></ProtectedRoute>} />
      <Route path="/integrations" element={<ProtectedRoute><IntegrationsScreen /></ProtectedRoute>} />
      <Route path="/help" element={<HelpSupport />} />
      <Route path="/faq" element={<FAQScreen />} />
      <Route path="/about" element={<AboutScreen />} />
      <Route path="/premium" element={<ProtectedRoute><PremiumScreen /></ProtectedRoute>} />
      <Route path="/task-complete" element={<ProtectedRoute><TaskComplete /></ProtectedRoute>} />
      <Route path="/offline" element={<OfflineScreen />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )

  if (isStandalone) return routes

  return (
    <div className="web-shell">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="web-main">
        <HeaderBar onMenuClick={() => setSidebarOpen(true)} />
        <main className="web-content">
          {routes}
        </main>
      </div>
      <BottomNav />
    </div>
  )
}
