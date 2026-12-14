import 'package:flutter/material.dart';
import '../state/app_scope.dart';
import '../theme/app_theme.dart';
import '../widgets/common_widgets.dart';
import '../widgets/top_bar.dart';

// 17_CalendarView
class CalendarViewScreen extends StatefulWidget {
  const CalendarViewScreen({super.key});

  @override
  State<CalendarViewScreen> createState() => _CalendarViewScreenState();
}

class _CalendarViewScreenState extends State<CalendarViewScreen> {
  int _selected = 15;
  int _monthIndex = 9; // October (0-based)
  static const _months = [
    'January 2024', 'February 2024', 'March 2024', 'April 2024',
    'May 2024', 'June 2024', 'July 2024', 'August 2024',
    'September 2024', 'October 2024', 'November 2024', 'December 2024',
  ];
  static const _days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  static const _hasTasks = [3, 5, 8, 10, 12, 15, 18, 20, 22, 25, 28];

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final events = state.tasks.take(4).toList();
    final colors = [AppColors.primary, AppColors.danger, AppColors.warning, AppColors.success];
    final monthName = _months[_monthIndex].split(' ').first;

    return ListView(
      padding: EdgeInsets.zero,
      children: [
        Container(
          padding: EdgeInsets.fromLTRB(20, MediaQuery.of(context).padding.top + 20, 20, 16),
          color: Colors.white,
          child: Column(
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  const Text('Calendar', style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800)),
                  GestureDetector(
                    onTap: () => Navigator.of(context).pushNamed('/create-reminder'),
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                      decoration: BoxDecoration(color: AppColors.primary, borderRadius: BorderRadius.circular(10)),
                      child: const Text('+ Event', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w700, fontSize: 13)),
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 20),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  InkWell(
                    onTap: () => setState(() => _monthIndex = (_monthIndex - 1 + 12) % 12),
                    borderRadius: BorderRadius.circular(8),
                    child: const Padding(padding: EdgeInsets.symmetric(horizontal: 10, vertical: 4), child: Text('‹', style: TextStyle(fontSize: 22))),
                  ),
                  Text(_months[_monthIndex], style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 16)),
                  InkWell(
                    onTap: () => setState(() => _monthIndex = (_monthIndex + 1) % 12),
                    borderRadius: BorderRadius.circular(8),
                    child: const Padding(padding: EdgeInsets.symmetric(horizontal: 10, vertical: 4), child: Text('›', style: TextStyle(fontSize: 22))),
                  ),
                ],
              ),
              const SizedBox(height: 16),
              Row(
                children: _days
                    .map((d) => Expanded(
                          child: Center(
                            child: Text(d, style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppColors.textMuted)),
                          ),
                        ))
                    .toList(),
              ),
              const SizedBox(height: 10),
              GridView.builder(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 7, mainAxisSpacing: 3, crossAxisSpacing: 3),
                itemCount: 33,
                itemBuilder: (context, idx) {
                  if (idx < 2) return const SizedBox.shrink();
                  final d = idx - 1;
                  final active = _selected == d;
                  final hasDot = _hasTasks.contains(d);
                  return GestureDetector(
                    onTap: () => setState(() => _selected = d),
                    child: Container(
                      decoration: BoxDecoration(
                        color: active ? AppColors.primary : Colors.transparent,
                        shape: BoxShape.circle,
                      ),
                      child: Stack(
                        alignment: Alignment.center,
                        children: [
                          Text(
                            '$d',
                            style: TextStyle(
                              color: active ? Colors.white : AppColors.text,
                              fontWeight: active ? FontWeight.w700 : FontWeight.w400,
                              fontSize: 13,
                            ),
                          ),
                          if (hasDot)
                            Positioned(
                              bottom: 4,
                              child: Container(
                                width: 4,
                                height: 4,
                                decoration: BoxDecoration(
                                  shape: BoxShape.circle,
                                  color: active ? Colors.white.withOpacity(0.8) : AppColors.primary,
                                ),
                              ),
                            ),
                        ],
                      ),
                    ),
                  );
                },
              ),
            ],
          ),
        ),
        Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('$monthName $_selected · ${events.length} events', style: const TextStyle(fontSize: 16, fontWeight: FontWeight.w700)),
              const SizedBox(height: 14),
              ...events.asMap().entries.map((entry) {
                final i = entry.key;
                final e = entry.value;
                return Padding(
                  padding: const EdgeInsets.only(bottom: 10),
                  child: VoiceCard(
                    onTap: () {
                      state.selectedTaskId = e['id'] as int?;
                      Navigator.of(context).pushNamed('/task-detail');
                    },
                    child: Row(
                      children: [
                        Container(width: 4, height: 40, decoration: BoxDecoration(color: colors[i % colors.length], borderRadius: BorderRadius.circular(2))),
                        const SizedBox(width: 14),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text((e['title'] as String?) ?? '', style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                              const SizedBox(height: 3),
                              Text('🕐 ${e['timeLabel'] ?? ''}', style: const TextStyle(fontSize: 12, color: AppColors.textMuted)),
                            ],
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
    );
  }
}

// 18_NotificationsScreen
class NotificationsScreen extends StatelessWidget {
  const NotificationsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final notifs = state.notifications;
    final unread = notifs.where((n) => n['unread'] == true).toList();
    final earlier = notifs.where((n) => n['unread'] != true).toList();

    Color bgFor(String type) => type == 'success'
        ? AppColors.successBg
        : type == 'warning'
            ? AppColors.warningBg
            : AppColors.infoBg;

    Color accentFor(String type) => type == 'success'
        ? AppColors.success
        : type == 'warning'
            ? AppColors.warning
            : AppColors.info;

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          VoiceTopBar(
            title: 'Notifications',
            right: GestureDetector(
              onTap: state.clearNotifications,
              child: const Text('Clear all', style: TextStyle(color: AppColors.primary, fontSize: 12, fontWeight: FontWeight.w600)),
            ),
          ),
          Expanded(
            child: notifs.isEmpty
                ? const Center(child: Text('All caught up!', style: TextStyle(color: AppColors.textMuted, fontSize: 15)))
                : ListView(
                    padding: const EdgeInsets.fromLTRB(20, 12, 20, 40),
                    children: [
                      if (unread.isNotEmpty) ...[
                        const Text('NEW', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppColors.textMuted, letterSpacing: 0.5)),
                        const SizedBox(height: 8),
                        ...unread.map((n) {
                          final type = (n['type'] as String?) ?? 'info';
                          return Padding(
                            padding: const EdgeInsets.only(bottom: 8),
                            child: VoiceCard(
                              border: Border(left: BorderSide(color: accentFor(type), width: 3)),
                              child: Row(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Container(
                                    width: 44,
                                    height: 44,
                                    decoration: BoxDecoration(color: bgFor(type), borderRadius: BorderRadius.circular(12)),
                                    alignment: Alignment.center,
                                    child: Text((n['icon'] as String?) ?? '🔔', style: const TextStyle(fontSize: 20)),
                                  ),
                                  const SizedBox(width: 12),
                                  Expanded(
                                    child: Column(
                                      crossAxisAlignment: CrossAxisAlignment.start,
                                      children: [
                                        Text((n['title'] as String?) ?? '', style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                                        const SizedBox(height: 3),
                                        Text((n['body'] as String?) ?? '', style: const TextStyle(fontSize: 13, color: AppColors.textSecondary, height: 1.5)),
                                        const SizedBox(height: 4),
                                        Text((n['time'] as String?) ?? '', style: const TextStyle(fontSize: 11, color: AppColors.textMuted)),
                                      ],
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          );
                        }),
                      ],
                      if (earlier.isNotEmpty) ...[
                        const SizedBox(height: 12),
                        const Text('EARLIER', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppColors.textMuted, letterSpacing: 0.5)),
                        const SizedBox(height: 8),
                        ...earlier.map((n) {
                          final type = (n['type'] as String?) ?? 'info';
                          return Padding(
                            padding: const EdgeInsets.only(bottom: 8),
                            child: Opacity(
                              opacity: 0.7,
                              child: VoiceCard(
                                child: Row(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Container(
                                      width: 44,
                                      height: 44,
                                      decoration: BoxDecoration(color: bgFor(type), borderRadius: BorderRadius.circular(12)),
                                      alignment: Alignment.center,
                                      child: Text((n['icon'] as String?) ?? '🔔', style: const TextStyle(fontSize: 20)),
                                    ),
                                    const SizedBox(width: 12),
                                    Expanded(
                                      child: Column(
                                        crossAxisAlignment: CrossAxisAlignment.start,
                                        children: [
                                          Text((n['title'] as String?) ?? '', style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
                                          const SizedBox(height: 3),
                                          Text((n['body'] as String?) ?? '', style: const TextStyle(fontSize: 13, color: AppColors.textSecondary, height: 1.5)),
                                          const SizedBox(height: 4),
                                          Text((n['time'] as String?) ?? '', style: const TextStyle(fontSize: 11, color: AppColors.textMuted)),
                                        ],
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                            ),
                          );
                        }),
                      ],
                    ],
                  ),
          ),
        ],
      ),
    );
  }
}

// 19_SearchScreen
class SearchScreen extends StatefulWidget {
  const SearchScreen({super.key});

  @override
  State<SearchScreen> createState() => _SearchScreenState();
}

class _SearchScreenState extends State<SearchScreen> {
  final _ctrl = TextEditingController();
  List<Map<String, dynamic>> _results = [];

  @override
  void dispose() {
    _ctrl.dispose();
    super.dispose();
  }

  Future<void> _onQuery(String q) async {
    if (q.trim().isEmpty) {
      setState(() => _results = []);
      return;
    }
    final res = await AppScope.of(context).search(q);
    if (mounted) setState(() => _results = res);
  }

  @override
  Widget build(BuildContext context) {
    final q = _ctrl.text.trim();
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(20, 20, 20, 20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Expanded(
                    child: TextField(
                      controller: _ctrl,
                      autofocus: true,
                      onChanged: _onQuery,
                      decoration: voiceInputDecoration(
                        'Search tasks, projects...',
                        prefixIcon: const Padding(
                          padding: EdgeInsets.only(left: 12, right: 8),
                          child: Text('🔍', style: TextStyle(fontSize: 16)),
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(width: 12),
                  GestureDetector(
                    onTap: () => Navigator.of(context).maybePop(),
                    child: const Text('Cancel', style: TextStyle(color: AppColors.textSecondary, fontSize: 14, fontWeight: FontWeight.w600)),
                  ),
                ],
              ),
              const SizedBox(height: 20),
              if (q.isEmpty) ...[
                const Text('RECENT SEARCHES', style: TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppColors.textMuted, letterSpacing: 0.5)),
                const SizedBox(height: 12),
                ...['Q3 report', 'Proposal', 'Team'].map((s) => InkWell(
                      onTap: () {
                        _ctrl.text = s;
                        _onQuery(s);
                      },
                      child: Container(
                        padding: const EdgeInsets.symmetric(vertical: 12),
                        decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: AppColors.border))),
                        child: Row(
                          children: [
                            const Text('🕐', style: TextStyle(fontSize: 14)),
                            const SizedBox(width: 10),
                            Text(s, style: const TextStyle(fontSize: 14, color: AppColors.text)),
                          ],
                        ),
                      ),
                    )),
              ],
              if (q.isNotEmpty && _results.isNotEmpty) ...[
                Text('${_results.length} RESULTS', style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppColors.textMuted, letterSpacing: 0.5)),
                const SizedBox(height: 12),
                Expanded(
                  child: ListView(
                    children: _results.map((r) {
                      return Padding(
                        padding: const EdgeInsets.only(bottom: 8),
                        child: VoiceCard(
                          onTap: () {
                            final state = AppScope.of(context);
                            if (r['type'] == 'task') state.selectedTaskId = r['id'] as int?;
                            if (r['type'] == 'project') state.selectedProjectId = r['id'] as int?;
                            Navigator.of(context).pushNamed((r['route'] as String?) ?? '/task-detail');
                          },
                          child: Row(
                            children: [
                              Text(r['type'] == 'project' ? '🚀' : r['type'] == 'goal' ? '🎯' : '✅', style: const TextStyle(fontSize: 18)),
                              const SizedBox(width: 12),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text((r['title'] as String?) ?? '', style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
                                    const SizedBox(height: 2),
                                    Text((r['subtitle'] as String?) ?? '', style: const TextStyle(fontSize: 12, color: AppColors.textMuted)),
                                  ],
                                ),
                              ),
                            ],
                          ),
                        ),
                      );
                    }).toList(),
                  ),
                ),
              ],
              if (q.isNotEmpty && _results.isEmpty)
                const Expanded(
                  child: Center(
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Text('🔍', style: TextStyle(fontSize: 56)),
                        SizedBox(height: 16),
                        Text('No results found', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w600)),
                        SizedBox(height: 6),
                        Text('Try different keywords', style: TextStyle(fontSize: 14, color: AppColors.textMuted)),
                      ],
                    ),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
  }
}
