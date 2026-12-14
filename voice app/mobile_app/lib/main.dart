import 'package:flutter/material.dart';
import 'screens/ai_focus_screens.dart';
import 'screens/analytics_goals_habits_screens.dart';
import 'screens/auth_onboarding_screens.dart';
import 'screens/calendar_notif_search_screens.dart';
import 'screens/home_voice_screens.dart';
import 'screens/settings_profile_screens.dart';
import 'screens/support_premium_offline_screens.dart';
import 'screens/task_screens.dart';
import 'screens/team_project_screens.dart';
import 'services/alarm_service.dart';
import 'state/app_scope.dart';
import 'state/app_state.dart';
import 'theme/app_theme.dart';
import 'widgets/top_bar.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await AlarmService.instance.init();
  final state = AppState()..restoreSession();
  runApp(VoiceAiApp(state: state));
}

class VoiceAiApp extends StatelessWidget {
  final AppState state;

  const VoiceAiApp({super.key, required this.state});

  static const _showNavRoutes = {
    '/home',
    '/tasks',
    '/voice',
    '/analytics',
    '/settings',
    '/calendar',
    '/notifications',
    '/search',
    '/ai-insights',
    '/projects',
    '/team',
    '/goals',
    '/habits',
    '/reminders',
  };

  @override
  Widget build(BuildContext context) {
    return AppScope(
      state: state,
      child: AnimatedBuilder(
        animation: state,
        builder: (context, _) {
          return MaterialApp(
            title: 'VoiceAI Task Manager',
            debugShowCheckedModeBanner: false,
            theme: AppTheme.build(accentColor: state.accentColor, dark: state.isDark),
            initialRoute: '/',
            onGenerateRoute: (settings) {
              final name = settings.name ?? '/';
              final args = (settings.arguments as Map<String, dynamic>?) ?? {};

              Widget buildScreen() {
                switch (name) {
                  case '/':
                    return const SplashScreen();
                  case '/onboarding-1':
                    return const OnboardingOneScreen();
                  case '/onboarding-2':
                    return const OnboardingTwoScreen();
                  case '/onboarding-3':
                    return const OnboardingThreeScreen();
                  case '/login':
                    return const LoginScreen();
                  case '/register':
                    return const RegisterScreen();
                  case '/forgot-password':
                    return const ForgotPasswordScreen();
                  case '/otp-verify':
                    return OtpVerifyScreen(
                      email: args['email'] as String?,
                      demoCode: args['demoCode'] as String?,
                    );
                  case '/profile-setup':
                    return _protected(state, const ProfileSetupScreen());
                  case '/permissions':
                    return _protected(state, const PermissionsScreen());
                  case '/home':
                    return _protected(state, const HomeScreen());
                  case '/voice':
                    return _protected(state, const VoiceAssistantScreen());
                  case '/tasks':
                    return _protected(state, const TaskDashboardScreen());
                  case '/create-task':
                    return _protected(state, const CreateTaskScreen());
                  case '/task-detail':
                    return _protected(state, const TaskDetailScreen());
                  case '/edit-task':
                    return _protected(state, const EditTaskScreen());
                  case '/calendar':
                    return _protected(state, const CalendarViewScreen());
                  case '/notifications':
                    return _protected(state, const NotificationsScreen());
                  case '/search':
                    return _protected(state, const SearchScreen());
                  case '/ai-insights':
                    return _protected(state, const AiInsightsScreen());
                  case '/focus-mode':
                    return _protected(state, const FocusModeScreen());
                  case '/team':
                    return _protected(state, const TeamScreen());
                  case '/invite-team':
                    return _protected(state, const InviteTeamScreen());
                  case '/team-member':
                    return _protected(state, const TeamMemberDetailScreen());
                  case '/projects':
                    return _protected(state, const ProjectsListScreen());
                  case '/project-detail':
                    return _protected(state, const ProjectDetailScreen());
                  case '/create-project':
                    return _protected(state, const CreateProjectScreen());
                  case '/analytics':
                    return _protected(state, const AnalyticsDashboardScreen());
                  case '/productivity-report':
                    return _protected(state, const ProductivityReportScreen());
                  case '/goals':
                    return _protected(state, const GoalsScreen());
                  case '/create-goal':
                    return _protected(state, const CreateGoalScreen());
                  case '/habits':
                    return _protected(state, const HabitsTrackerScreen());
                  case '/reminders':
                    return _protected(state, const RemindersScreen());
                  case '/create-reminder':
                    return _protected(state, const CreateReminderScreen());
                  case '/voice-commands':
                    return _protected(state, const VoiceCommandsScreen());
                  case '/ai-chat':
                    return _protected(state, const AiChatScreen());
                  case '/settings':
                    return _protected(state, const SettingsScreen());
                  case '/profile':
                    return _protected(state, const ProfileScreen());
                  case '/edit-profile':
                    return _protected(state, const EditProfileScreen());
                  case '/appearance':
                    return _protected(state, const AppearanceScreen());
                  case '/notification-settings':
                    return _protected(state, const NotificationSettingsScreen());
                  case '/privacy':
                    return _protected(state, const PrivacyScreen());
                  case '/security':
                    return _protected(state, const SecurityScreen());
                  case '/integrations':
                    return _protected(state, const IntegrationsScreen());
                  case '/help':
                    return const HelpSupportScreen();
                  case '/faq':
                    return const FaqScreen();
                  case '/about':
                    return const AboutScreen();
                  case '/premium':
                    return _protected(state, const PremiumScreen());
                  case '/task-complete':
                    return _protected(state, const TaskCompleteScreen());
                  case '/offline':
                    return const OfflineScreen();
                  default:
                    return const SplashScreen();
                }
              }

              final screen = buildScreen();
              final withShell = _showNavRoutes.contains(name) && name != '/voice' && name != '/search' && name != '/notifications'
                  ? _MobileShell(currentRoute: name, child: screen)
                  : screen;

              return MaterialPageRoute(builder: (_) => withShell, settings: settings);
            },
          );
        },
      ),
    );
  }

  Widget _protected(AppState state, Widget child) {
    if (state.loading) {
      return const Scaffold(body: Center(child: CircularProgressIndicator()));
    }
    if (!state.isAuthenticated && !state.offlineMode) {
      return const LoginScreen();
    }
    return child;
  }
}

class _MobileShell extends StatelessWidget {
  final String currentRoute;
  final Widget child;

  const _MobileShell({required this.currentRoute, required this.child});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: child,
      bottomNavigationBar: VoiceBottomNav(
        currentRoute: currentRoute,
        onNavigate: (path) {
          if (path == currentRoute) return;
          if (path == '/voice') {
            Navigator.of(context).pushNamed('/voice');
          } else {
            Navigator.of(context).pushReplacementNamed(path);
          }
        },
      ),
    );
  }
}
