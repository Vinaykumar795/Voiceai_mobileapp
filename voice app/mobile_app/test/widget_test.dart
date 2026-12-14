import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:voiceai_mobile/main.dart';
import 'package:voiceai_mobile/screens/analytics_goals_habits_screens.dart';
import 'package:voiceai_mobile/screens/calendar_notif_search_screens.dart';
import 'package:voiceai_mobile/screens/home_voice_screens.dart';
import 'package:voiceai_mobile/screens/settings_profile_screens.dart';
import 'package:voiceai_mobile/screens/support_premium_offline_screens.dart';
import 'package:voiceai_mobile/screens/task_screens.dart';
import 'package:voiceai_mobile/state/app_scope.dart';
import 'package:voiceai_mobile/state/app_state.dart';

void main() {
  AppState makeState() {
    final state = AppState();
    state.tasks = [
      {'id': 1, 'title': 'Review Q3 financial report', 'timeLabel': 'Today, 10:00 AM', 'priority': 'high', 'category': 'Work', 'done': false, 'tags': ['Finance']},
      {'id': 2, 'title': 'Team standup meeting', 'timeLabel': 'Today, 11:30 AM', 'priority': 'med', 'category': 'Meeting', 'done': true, 'tags': []},
    ];
    state.goals = [
      {'id': 1, 'title': 'Launch Product v2', 'progress': 68, 'targetDate': 'Oct 30', 'color': '#6C63FF', 'emoji': '🚀'},
    ];
    state.habits = [
      {'id': 1, 'title': 'Morning meditation', 'emoji': '🧘', 'streak': 12, 'done': [true, true, true, true, true, false, false]},
    ];
    state.reminders = [
      {'id': 1, 'title': 'Team standup', 'time': '11:30 AM', 'date': 'Today', 'icon': '👥', 'on': true},
    ];
    return state;
  }

  testWidgets('VoiceAiApp renders splash screen', (WidgetTester tester) async {
    final state = makeState();
    await tester.pumpWidget(VoiceAiApp(state: state));
    expect(find.text('VoiceAI'), findsOneWidget);
    await tester.pump(const Duration(seconds: 3));
  });

  final cases = <String, Widget>{
    'AnalyticsDashboardScreen': const Scaffold(body: AnalyticsDashboardScreen()),
    'CreateTaskScreen': const CreateTaskScreen(),
    'VoiceAssistantScreen': const VoiceAssistantScreen(),
    'HomeScreen': const Scaffold(body: HomeScreen()),
    'TaskDashboardScreen': const Scaffold(body: TaskDashboardScreen()),
    'CalendarViewScreen': const Scaffold(body: CalendarViewScreen()),
    'GoalsScreen': const Scaffold(body: GoalsScreen()),
    'HabitsTrackerScreen': const Scaffold(body: HabitsTrackerScreen()),
    'RemindersScreen': const Scaffold(body: RemindersScreen()),
    'SettingsScreen': const Scaffold(body: SettingsScreen()),
    'AppearanceScreen': const AppearanceScreen(),
    'HelpSupportScreen': const HelpSupportScreen(),
  };

  for (final entry in cases.entries) {
    testWidgets('${entry.key} renders with zero overflow at 360x780', (WidgetTester tester) async {
      tester.view.physicalSize = const Size(360, 780);
      tester.view.devicePixelRatio = 1.0;
      addTearDown(tester.view.resetPhysicalSize);
      addTearDown(tester.view.resetDevicePixelRatio);

      await tester.pumpWidget(
        AppScope(
          state: makeState(),
          child: MaterialApp(home: entry.value),
        ),
      );
      await tester.pump();
      expect(tester.takeException(), isNull);
    });
  }
}
