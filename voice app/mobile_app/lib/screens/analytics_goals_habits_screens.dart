import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../services/alarm_service.dart';
import '../state/app_scope.dart';
import '../theme/app_theme.dart';
import '../widgets/common_widgets.dart';
import '../widgets/top_bar.dart';

// 28_AnalyticsDashboard
class AnalyticsDashboardScreen extends StatelessWidget {
  const AnalyticsDashboardScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final summary = (state.dashboard['summary'] as Map?) ?? {};
    final total = summary['totalTasks'] ?? state.tasks.length;
    final completed = summary['completedTasks'] ?? state.tasks.where((t) => t['done'] == true).length;
    final inProgress = summary['inProgressTasks'] ?? ((total as int) - (completed as int));
    final overdue = summary['overdueTasks'] ?? 2;
    final score = summary['productivityScore'] ?? 82;

    final rawBars = (summary['weeklyBars'] as List?)?.map((e) => (e as num).toInt()).toList() ?? [6, 8, 5, 9, 7, 4, 3];
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    final mx = math.max(1, rawBars.reduce(math.max));

    final rawCats = (state.dashboard['byCategory'] as List?)?.map((e) => Map<String, dynamic>.from(e as Map)).toList() ??
        [
          {'name': 'Work', 'color': '#6C63FF', 'pct': 65},
          {'name': 'Personal', 'color': '#FF6584', 'pct': 20},
          {'name': 'Meeting', 'color': '#43E97B', 'pct': 15},
        ];

    return RefreshIndicator(
      onRefresh: state.refreshAll,
      child: ListView(
        padding: EdgeInsets.zero,
        children: [
          Container(
            padding: EdgeInsets.fromLTRB(20, MediaQuery.of(context).padding.top + 20, 20, 16),
            decoration: const BoxDecoration(color: Colors.white, border: Border(bottom: BorderSide(color: AppColors.border))),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Expanded(child: Text('Analytics', style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800))),
                const SizedBox(width: 8),
                GestureDetector(
                  onTap: () => Navigator.of(context).pushNamed('/productivity-report'),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                    decoration: BoxDecoration(color: AppColors.primaryLight, borderRadius: BorderRadius.circular(10)),
                    child: const Text('Full Report', style: TextStyle(color: AppColors.primary, fontWeight: FontWeight.w700, fontSize: 13)),
                  ),
                ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(20),
            child: Column(
              children: [
                GridView.count(
                  crossAxisCount: 2,
                  shrinkWrap: true,
                  physics: const NeverScrollableScrollPhysics(),
                  mainAxisSpacing: 12,
                  crossAxisSpacing: 12,
                  childAspectRatio: 1.2,
                  children: [
                    {'label': 'Total Tasks', 'value': '$total', 'icon': '📋', 'color': const Color(0xFFEEF0FF)},
                    {'label': 'Completed', 'value': '$completed', 'icon': '✅', 'color': const Color(0xFFECFDF5)},
                    {'label': 'In Progress', 'value': '$inProgress', 'icon': '⏳', 'color': const Color(0xFFFFFBEB)},
                    {'label': 'Overdue', 'value': '$overdue', 'icon': '⚠️', 'color': const Color(0xFFFEF2F2)},
                  ].map((s) {
                    return VoiceCard(
                      color: s['color'] as Color,
                      padding: const EdgeInsets.all(14),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Text(s['icon'] as String, style: const TextStyle(fontSize: 22)),
                          const SizedBox(height: 4),
                          Text(s['value'] as String, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.w800)),
                          Text(s['label'] as String, style: const TextStyle(fontSize: 11, color: AppColors.textSecondary)),
                        ],
                      ),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 20),
                VoiceCard(
                  child: Column(
                    children: [
                      const Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Expanded(child: Text('Tasks This Week', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700))),
                          SizedBox(width: 8),
                          Text('Oct 9–15', style: TextStyle(fontSize: 12, color: AppColors.textMuted)),
                        ],
                      ),
                      const SizedBox(height: 16),
                      SizedBox(
                        height: 130,
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.end,
                          children: List.generate(rawBars.length, (i) {
                            final v = rawBars[i];
                            final barH = math.max(8.0, (v / mx) * 86.0);
                            return Expanded(
                              child: Padding(
                                padding: const EdgeInsets.symmetric(horizontal: 5),
                                child: Column(
                                  mainAxisAlignment: MainAxisAlignment.end,
                                  children: [
                                    Text('$v', style: const TextStyle(fontSize: 10, color: AppColors.textMuted, fontWeight: FontWeight.w600)),
                                    const SizedBox(height: 4),
                                    Container(
                                      height: barH,
                                      decoration: BoxDecoration(
                                        color: v == mx ? AppColors.primary : AppColors.border,
                                        borderRadius: BorderRadius.circular(6),
                                      ),
                                    ),
                                    const SizedBox(height: 4),
                                    Text(days[i % days.length], style: const TextStyle(fontSize: 10, color: AppColors.textMuted)),
                                  ],
                                ),
                              ),
                            );
                          }),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),
                VoiceCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('By Category', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 14),
                      ...rawCats.map((cat) {
                        final hex = ((cat['color'] as String?) ?? '#6C63FF').replaceFirst('#', '');
                        final color = hex.length == 6 ? Color(int.parse('FF$hex', radix: 16)) : AppColors.primary;
                        final pct = (cat['pct'] as num?)?.toInt() ?? 0;
                        return Padding(
                          padding: const EdgeInsets.only(bottom: 12),
                          child: Column(
                            children: [
                              Row(
                                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                children: [
                                  Text((cat['name'] as String?) ?? 'Work', style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w500)),
                                  Text('$pct%', style: const TextStyle(fontSize: 12, color: AppColors.textMuted)),
                                ],
                              ),
                              const SizedBox(height: 5),
                              ClipRRect(
                                borderRadius: BorderRadius.circular(3),
                                child: LinearProgressIndicator(
                                  value: pct / 100.0,
                                  minHeight: 6,
                                  backgroundColor: AppColors.border,
                                  valueColor: AlwaysStoppedAnimation<Color>(color),
                                ),
                              ),
                            ],
                          ),
                        );
                      }),
                    ],
                  ),
                ),
                const SizedBox(height: 16),
                VoiceCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('Productivity Score', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 12),
                      Row(
                        children: [
                          Container(
                            width: 80,
                            height: 80,
                            decoration: BoxDecoration(
                              shape: BoxShape.circle,
                              border: Border.all(color: AppColors.primary, width: 6),
                            ),
                            alignment: Alignment.center,
                            child: Text('$score', style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800, color: AppColors.primary)),
                          ),
                          const SizedBox(width: 16),
                          const Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text('Good performance!', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
                                SizedBox(height: 4),
                                Text(
                                  "You're in the top 25% of users. Keep it up to reach 90+!",
                                  style: TextStyle(fontSize: 12, color: AppColors.textMuted, height: 1.5),
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// 29_ProductivityReport
class ProductivityReportScreen extends StatelessWidget {
  const ProductivityReportScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final summary = (AppScope.of(context).dashboard['summary'] as Map?) ?? {};
    final done = summary['completedTasks'] ?? 42;
    final items = [
      {'title': 'Best Day', 'body': 'Wednesday with 9 tasks completed', 'icon': '🏆'},
      {'title': 'Peak Hours', 'body': '9:00 AM – 11:00 AM was your most productive window', 'icon': '⏰'},
      {'title': 'Most Productive Category', 'body': 'Work tasks (65% of total) completed on time', 'icon': '💼'},
      {'title': 'Improvement Area', 'body': 'Personal tasks had a 75% completion rate. Try setting reminders.', 'icon': '💡'},
    ];

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          VoiceTopBar(
            title: 'Weekly Report',
            right: GestureDetector(
              onTap: () => ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Report downloaded'))),
              child: const Text('⬇️', style: TextStyle(fontSize: 18)),
            ),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                Container(
                  padding: const EdgeInsets.all(20),
                  margin: const EdgeInsets.only(bottom: 20),
                  decoration: BoxDecoration(gradient: AppColors.primaryGradient, borderRadius: BorderRadius.circular(20)),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('Oct 9 – Oct 15, 2024', style: TextStyle(color: Colors.white.withOpacity(0.7), fontSize: 12)),
                      const SizedBox(height: 4),
                      const Text('Weekly Productivity Report', style: TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.w800)),
                      const SizedBox(height: 16),
                      Row(
                        children: [
                          ['$done', 'Tasks Done'],
                          ['87%', 'Rate'],
                          ['14h', 'Focus Time'],
                        ].map((s) => Padding(
                              padding: const EdgeInsets.only(right: 24),
                              child: Column(
                                children: [
                                  Text(s[0], style: const TextStyle(color: Colors.white, fontSize: 22, fontWeight: FontWeight.w800)),
                                  Text(s[1], style: TextStyle(color: Colors.white.withOpacity(0.7), fontSize: 11)),
                                ],
                              ),
                            )).toList(),
                      ),
                    ],
                  ),
                ),
                ...items.map((item) => Padding(
                      padding: const EdgeInsets.only(bottom: 12),
                      child: VoiceCard(
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(item['icon']!, style: const TextStyle(fontSize: 22)),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(item['title']!, style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14)),
                                  const SizedBox(height: 3),
                                  Text(item['body']!, style: const TextStyle(fontSize: 13, color: AppColors.textSecondary, height: 1.5)),
                                ],
                              ),
                            ),
                          ],
                        ),
                      ),
                    )),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// 30_GoalsScreen
class GoalsScreen extends StatelessWidget {
  const GoalsScreen({super.key});

  Color _parseColor(String? hex) {
    final c = (hex ?? '#6C63FF').replaceFirst('#', '');
    if (c.length == 6) return Color(int.parse('FF$c', radix: 16));
    return AppColors.primary;
  }

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final goals = state.goals;
    final onTrack = goals.where((g) => ((g['progress'] as num?)?.toInt() ?? 0) >= 60).length;
    final atRisk = goals.where((g) => ((g['progress'] as num?)?.toInt() ?? 0) < 50).length;

    return RefreshIndicator(
      onRefresh: state.refreshAll,
      child: ListView(
        padding: EdgeInsets.zero,
        children: [
          Container(
            padding: EdgeInsets.fromLTRB(20, MediaQuery.of(context).padding.top + 20, 20, 16),
            color: Colors.white,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Text('Goals', style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800)),
                GestureDetector(
                  onTap: () => Navigator.of(context).pushNamed('/create-goal'),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                    decoration: BoxDecoration(color: AppColors.primary, borderRadius: BorderRadius.circular(10)),
                    child: const Text('+ Add Goal', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w700, fontSize: 13)),
                  ),
                ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
            child: Column(
              children: [
                GridView.count(
                  crossAxisCount: 2,
                  shrinkWrap: true,
                  physics: const NeverScrollableScrollPhysics(),
                  mainAxisSpacing: 12,
                  crossAxisSpacing: 12,
                  childAspectRatio: 1.55,
                  children: [
                    ['${goals.length}', 'Active Goals'],
                    ['$onTrack', 'On Track'],
                    ['$atRisk', 'At Risk'],
                    ['8', 'Completed'],
                  ].map((s) {
                    return VoiceCard(
                      padding: const EdgeInsets.all(14),
                      child: Column(
                        mainAxisAlignment: MainAxisAlignment.center,
                        children: [
                          Text(s[0], style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800, color: AppColors.primary)),
                          Text(s[1], style: const TextStyle(fontSize: 11, color: AppColors.textMuted)),
                        ],
                      ),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 20),
                ...goals.map((g) {
                  final color = _parseColor(g['color'] as String?);
                  final progress = (g['progress'] as num?)?.toInt() ?? 0;
                  final pctColor = progress >= 70 ? AppColors.success : progress >= 40 ? AppColors.warning : AppColors.danger;
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    child: VoiceCard(
                      onTap: () => Navigator.of(context).pushNamed('/create-goal'),
                      child: Column(
                        children: [
                          Row(
                            children: [
                              Container(
                                width: 48,
                                height: 48,
                                decoration: BoxDecoration(color: color.withOpacity(0.13), borderRadius: BorderRadius.circular(14)),
                                alignment: Alignment.center,
                                child: Text((g['emoji'] as String?) ?? '🎯', style: const TextStyle(fontSize: 22)),
                              ),
                              const SizedBox(width: 12),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text((g['title'] as String?) ?? '', style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14)),
                                    const SizedBox(height: 2),
                                    Text('📅 ${g['targetDate'] ?? 'Ongoing'}', style: const TextStyle(fontSize: 12, color: AppColors.textMuted)),
                                  ],
                                ),
                              ),
                              Text('$progress%', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: pctColor)),
                            ],
                          ),
                          const SizedBox(height: 14),
                          ClipRRect(
                            borderRadius: BorderRadius.circular(3),
                            child: LinearProgressIndicator(
                              value: progress / 100.0,
                              minHeight: 6,
                              backgroundColor: AppColors.border,
                              valueColor: AlwaysStoppedAnimation<Color>(color),
                            ),
                          ),
                        ],
                      ),
                    ),
                  );
                }),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// 31_CreateGoal
class CreateGoalScreen extends StatefulWidget {
  const CreateGoalScreen({super.key});

  @override
  State<CreateGoalScreen> createState() => _CreateGoalScreenState();
}

class _CreateGoalScreenState extends State<CreateGoalScreen> {
  final _titleCtrl = TextEditingController();
  final _motCtrl = TextEditingController();
  final _dateCtrl = TextEditingController();
  String _category = 'Career';
  String _measure = 'Percentage';

  @override
  void dispose() {
    _titleCtrl.dispose();
    _motCtrl.dispose();
    _dateCtrl.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    final title = _titleCtrl.text.trim();
    if (title.isEmpty) return;
    await AppScope.of(context).createGoal({
      'title': title,
      'motivation': _motCtrl.text.trim(),
      'category': _category,
      'targetDate': _dateCtrl.text.trim().isEmpty ? 'Dec 31' : _dateCtrl.text.trim(),
      'measureBy': _measure,
      'progress': 15,
    });
    if (mounted) Navigator.of(context).pop();
  }

  @override
  Widget build(BuildContext context) {
    const cats = ['Career', 'Health', 'Learning', 'Finance', 'Personal'];
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          const VoiceTopBar(title: 'New Goal'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                const Text('Goal Title', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 6),
                TextField(controller: _titleCtrl, decoration: voiceInputDecoration('What do you want to achieve?')),
                const SizedBox(height: 16),
                const Text('Why this goal matters', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 6),
                TextField(controller: _motCtrl, maxLines: 2, decoration: voiceInputDecoration('Motivation helps you stay on track...')),
                const SizedBox(height: 16),
                const Text('Category', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 8),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: cats.map((c) {
                    final active = _category == c;
                    return GestureDetector(
                      onTap: () => setState(() => _category = c),
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 7),
                        decoration: BoxDecoration(
                          color: active ? AppColors.primaryLight : Colors.white,
                          borderRadius: BorderRadius.circular(20),
                          border: Border.all(color: active ? AppColors.primary : AppColors.border, width: 1.5),
                        ),
                        child: Text(c, style: TextStyle(color: active ? AppColors.primary : AppColors.textSecondary, fontWeight: FontWeight.w600, fontSize: 12)),
                      ),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 16),
                Row(
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text('Target Date', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                          const SizedBox(height: 6),
                          TextField(controller: _dateCtrl, decoration: voiceInputDecoration('YYYY-MM-DD')),
                        ],
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text('Measure By', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                          const SizedBox(height: 6),
                          DropdownButtonFormField<String>(
                            value: _measure,
                            decoration: voiceInputDecoration('Measure'),
                            items: ['Percentage', 'Count', 'Yes/No'].map((m) => DropdownMenuItem(value: m, child: Text(m))).toList(),
                            onChanged: (v) => setState(() => _measure = v ?? 'Percentage'),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 20),
                PrimaryButton(label: 'Set Goal 🎯', onPressed: _submit),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// 32_HabitsTracker
class HabitsTrackerScreen extends StatelessWidget {
  const HabitsTrackerScreen({super.key});

  Future<void> _addHabitDialog(BuildContext context) async {
    final ctrl = TextEditingController();
    final title = await showDialog<String>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: const Text('New Habit'),
        content: TextField(controller: ctrl, decoration: const InputDecoration(hintText: 'e.g. Evening walk')),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx), child: const Text('Cancel')),
          TextButton(onPressed: () => Navigator.pop(ctx, ctrl.text.trim()), child: const Text('Add')),
        ],
      ),
    );
    if (title != null && title.isNotEmpty && context.mounted) {
      await AppScope.of(context).createHabit(title);
    }
  }

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final habits = state.habits;
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

    return RefreshIndicator(
      onRefresh: state.refreshAll,
      child: ListView(
        padding: EdgeInsets.zero,
        children: [
          Container(
            padding: EdgeInsets.fromLTRB(20, MediaQuery.of(context).padding.top + 20, 20, 16),
            color: Colors.white,
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                const Text('Habits', style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800)),
                GestureDetector(
                  onTap: () => _addHabitDialog(context),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                    decoration: BoxDecoration(color: AppColors.primary, borderRadius: BorderRadius.circular(10)),
                    child: const Text('+ New', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w700, fontSize: 13)),
                  ),
                ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
            child: Column(
              children: [
                Container(
                  padding: const EdgeInsets.all(16),
                  margin: const EdgeInsets.only(bottom: 20),
                  decoration: BoxDecoration(
                    gradient: const LinearGradient(colors: [Color(0xFFEEF0FF), Color(0xFFE0DBFF)]),
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('This Week', style: TextStyle(fontWeight: FontWeight.w700, fontSize: 15)),
                      const SizedBox(height: 12),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: List.generate(7, (i) {
                          final active = i < 5;
                          return Column(
                            children: [
                              Text(days[i], style: const TextStyle(fontSize: 11, color: AppColors.textMuted)),
                              const SizedBox(height: 6),
                              Container(
                                width: 28,
                                height: 28,
                                decoration: BoxDecoration(
                                  color: active ? AppColors.primary : AppColors.border,
                                  shape: BoxShape.circle,
                                ),
                                alignment: Alignment.center,
                                child: Text(active ? '✓' : '·', style: TextStyle(color: active ? Colors.white : AppColors.textMuted, fontSize: 13)),
                              ),
                            ],
                          );
                        }),
                      ),
                    ],
                  ),
                ),
                ...habits.map((h) {
                  final done = (h['done'] as List?)?.map((e) => e == true).toList() ?? List.filled(7, false);
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    child: VoiceCard(
                      child: Column(
                        children: [
                          Row(
                            children: [
                              Text((h['emoji'] as String?) ?? '✨', style: const TextStyle(fontSize: 24)),
                              const SizedBox(width: 12),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text((h['title'] as String?) ?? '', style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14)),
                                    Text('🔥 ${h['streak'] ?? 0} day streak', style: const TextStyle(fontSize: 12, color: AppColors.warning, fontWeight: FontWeight.w600)),
                                  ],
                                ),
                              ),
                            ],
                          ),
                          const SizedBox(height: 12),
                          Row(
                            children: List.generate(7, (i) {
                              final d = i < done.length && done[i];
                              return Expanded(
                                child: GestureDetector(
                                  onTap: () => state.toggleHabitDay(h['id'] as int, i),
                                  child: Container(
                                    height: 32,
                                    margin: EdgeInsets.only(right: i < 6 ? 6 : 0),
                                    decoration: BoxDecoration(
                                      color: d ? AppColors.primary : AppColors.border,
                                      borderRadius: BorderRadius.circular(8),
                                    ),
                                    alignment: Alignment.center,
                                    child: Text(days[i], style: TextStyle(color: d ? Colors.white : AppColors.textMuted, fontSize: 11, fontWeight: FontWeight.w600)),
                                  ),
                                ),
                              );
                            }),
                          ),
                        ],
                      ),
                    ),
                  );
                }),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// 33_RemindersScreen
class RemindersScreen extends StatelessWidget {
  const RemindersScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final reminders = state.reminders;

    return RefreshIndicator(
      onRefresh: state.refreshAll,
      child: ListView(
        padding: EdgeInsets.zero,
        children: [
          Container(
            padding: EdgeInsets.fromLTRB(20, MediaQuery.of(context).padding.top + 20, 20, 16),
            color: Colors.white,
            child: Wrap(
              alignment: WrapAlignment.spaceBetween,
              crossAxisAlignment: WrapCrossAlignment.center,
              spacing: 8,
              runSpacing: 8,
              children: [
                const Text('Reminders', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w800)),
                Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    GestureDetector(
                      onTap: () async {
                        final soundEnabled = state.preferences['soundEnabled'] != false;
                        await AlarmService.instance.scheduleTestAlarmInSeconds(
                          5,
                          title: 'Task Reminder Alarm',
                          body: 'Test reminder alarm ringing automatically.',
                          soundEnabled: soundEnabled,
                        );
                        if (!context.mounted) return;
                        ScaffoldMessenger.of(context).showSnackBar(
                          const SnackBar(content: Text('Test alarm scheduled for 5 seconds from now.')),
                        );
                      },
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
                        decoration: BoxDecoration(
                          color: AppColors.primaryLight,
                          borderRadius: BorderRadius.circular(10),
                          border: Border.all(color: AppColors.primary.withValues(alpha: 0.3)),
                        ),
                        child: const Text('Test 5s', style: TextStyle(color: AppColors.primary, fontWeight: FontWeight.w700, fontSize: 12)),
                      ),
                    ),
                    const SizedBox(width: 8),
                    GestureDetector(
                      onTap: () => Navigator.of(context).pushNamed('/create-reminder'),
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
                        decoration: BoxDecoration(color: AppColors.primary, borderRadius: BorderRadius.circular(10)),
                        child: const Text('+ Add', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w700, fontSize: 13)),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
            child: Column(
              children: reminders.map((r) {
                final isOn = r['on'] == true;
                return Padding(
                  padding: const EdgeInsets.only(bottom: 10),
                  child: VoiceCard(
                    child: Row(
                      children: [
                        Container(
                          width: 46,
                          height: 46,
                          decoration: BoxDecoration(color: AppColors.primaryLight, borderRadius: BorderRadius.circular(14)),
                          alignment: Alignment.center,
                          child: Text((r['icon'] as String?) ?? '⏰', style: const TextStyle(fontSize: 22)),
                        ),
                        const SizedBox(width: 14),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text((r['title'] as String?) ?? '', style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14)),
                              const SizedBox(height: 2),
                              Text('🕐 ${r['time'] ?? ''} · ${r['date'] ?? ''}', style: const TextStyle(fontSize: 12, color: AppColors.textMuted)),
                            ],
                          ),
                        ),
                        TogglePill(
                          value: isOn,
                          onChanged: (_) => state.toggleReminder(r['id'] as int),
                        ),
                      ],
                    ),
                  ),
                );
              }).toList(),
            ),
          ),
        ],
      ),
    );
  }
}

// 34_CreateReminder
class CreateReminderScreen extends StatefulWidget {
  const CreateReminderScreen({super.key});

  @override
  State<CreateReminderScreen> createState() => _CreateReminderScreenState();
}

class _CreateReminderScreenState extends State<CreateReminderScreen> {
  final _titleCtrl = TextEditingController();
  final _dateCtrl = TextEditingController();
  final _timeCtrl = TextEditingController();
  String _repeat = 'None';
  String _alert = '30 min';

  @override
  void dispose() {
    _titleCtrl.dispose();
    _dateCtrl.dispose();
    _timeCtrl.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    final title = _titleCtrl.text.trim();
    if (title.isEmpty) return;
    await AppScope.of(context).createReminder({
      'title': title,
      'date': _dateCtrl.text.trim().isEmpty ? 'Today' : _dateCtrl.text.trim(),
      'time': _timeCtrl.text.trim().isEmpty ? '9:00 AM' : _timeCtrl.text.trim(),
      'repeatRule': _repeat,
      'alertBefore': _alert,
    });
    if (mounted) Navigator.of(context).pop();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          const VoiceTopBar(title: 'Set Reminder'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                const Text('Reminder Title', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 6),
                TextField(controller: _titleCtrl, decoration: voiceInputDecoration('What should I remind you about?')),
                const SizedBox(height: 16),
                Row(
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text('Date', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                          const SizedBox(height: 6),
                          TextField(
                            controller: _dateCtrl,
                            readOnly: true,
                            onTap: () async {
                              final now = DateTime.now();
                              final picked = await showDatePicker(
                                context: context,
                                initialDate: now,
                                firstDate: DateTime(now.year - 1),
                                lastDate: DateTime(now.year + 5),
                              );
                              if (picked != null) {
                                final m = picked.month.toString().padLeft(2, '0');
                                final d = picked.day.toString().padLeft(2, '0');
                                _dateCtrl.text = '${picked.year}-$m-$d';
                              }
                            },
                            decoration: voiceInputDecoration('YYYY-MM-DD').copyWith(
                              suffixIcon: const Icon(Icons.calendar_today_outlined, size: 18),
                            ),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text('Time', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                          const SizedBox(height: 6),
                          TextField(
                            controller: _timeCtrl,
                            readOnly: true,
                            onTap: () async {
                              final picked = await showTimePicker(
                                context: context,
                                initialTime: TimeOfDay.now(),
                              );
                              if (picked != null) {
                                final h12 = picked.hourOfPeriod == 0 ? 12 : picked.hourOfPeriod;
                                final min = picked.minute.toString().padLeft(2, '0');
                                final period = picked.period == DayPeriod.am ? 'AM' : 'PM';
                                _timeCtrl.text = '$h12:$min $period';
                              }
                            },
                            decoration: voiceInputDecoration('9:00 AM').copyWith(
                              suffixIcon: const Icon(Icons.access_time_outlined, size: 18),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                const Text('Repeat', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 8),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: ['None', 'Daily', 'Weekdays', 'Weekly', 'Monthly'].map((r) {
                    final active = _repeat == r;
                    return GestureDetector(
                      onTap: () => setState(() => _repeat = r),
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 7),
                        decoration: BoxDecoration(
                          color: active ? AppColors.primaryLight : Colors.white,
                          borderRadius: BorderRadius.circular(20),
                          border: Border.all(color: active ? AppColors.primary : AppColors.border, width: 1.5),
                        ),
                        child: Text(r, style: TextStyle(color: active ? AppColors.primary : AppColors.textSecondary, fontWeight: FontWeight.w600, fontSize: 12)),
                      ),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 16),
                const Text('Alert Before', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 8),
                Row(
                  children: ['5 min', '15 min', '30 min', '1 hour'].map((t) {
                    final active = _alert == t;
                    return Expanded(
                      child: GestureDetector(
                        onTap: () => setState(() => _alert = t),
                        child: Container(
                          margin: const EdgeInsets.only(right: 8),
                          padding: const EdgeInsets.symmetric(vertical: 8),
                          decoration: BoxDecoration(
                            color: active ? AppColors.primaryLight : Colors.white,
                            borderRadius: BorderRadius.circular(10),
                            border: Border.all(color: active ? AppColors.primary : AppColors.border, width: 1.5),
                          ),
                          alignment: Alignment.center,
                          child: Text(t, style: TextStyle(color: active ? AppColors.primary : AppColors.textSecondary, fontWeight: FontWeight.w600, fontSize: 11)),
                        ),
                      ),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 20),
                PrimaryButton(label: 'Set Reminder 🔔', onPressed: _submit),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
