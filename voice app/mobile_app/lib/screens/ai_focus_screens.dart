import 'dart:async';
import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../state/app_scope.dart';
import '../theme/app_theme.dart';
import '../widgets/common_widgets.dart';
import '../widgets/top_bar.dart';

// 20_AIInsights
class AiInsightsScreen extends StatelessWidget {
  const AiInsightsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final summary = (state.dashboard['summary'] as Map?) ?? {};
    final score = summary['productivityScore'] ?? state.profileStats['score'] ?? 82;

    const insights = [
      {'icon': '⏰', 'title': 'Peak Productivity', 'body': 'Your best focus time is 9–11 AM. Schedule high-priority tasks then.', 'color': Color(0xFFEEF0FF), 'action': 'Schedule now', 'route': '/calendar'},
      {'icon': '📈', 'title': 'Completion Rate Up', 'body': 'You completed 87% of tasks this week, up 12% from last week!', 'color': Color(0xFFECFDF5), 'action': 'View report', 'route': '/productivity-report'},
      {'icon': '⚠️', 'title': 'Overdue Tasks', 'body': 'Review high-priority tasks due today and focus on completing them first.', 'color': Color(0xFFFEF2F2), 'action': 'Review tasks', 'route': '/tasks'},
      {'icon': '🎯', 'title': 'Goal on Track', 'body': '"Launch product v2" goal is 68% complete. You\'re on schedule!', 'color': Color(0xFFFFFBEB), 'action': 'View goal', 'route': '/goals'},
    ];

    return ListView(
      padding: EdgeInsets.zero,
      children: [
        const VoiceTopBar(title: 'AI Insights', showBack: false),
        Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                padding: const EdgeInsets.all(20),
                margin: const EdgeInsets.only(bottom: 24),
                decoration: BoxDecoration(gradient: AppColors.primaryGradient, borderRadius: BorderRadius.circular(20)),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        const Text('🤖', style: TextStyle(fontSize: 28)),
                        const SizedBox(width: 12),
                        Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text('AI Assistant', style: TextStyle(color: Colors.white.withOpacity(0.8), fontSize: 12)),
                            const Text('Your Productivity Score', style: TextStyle(color: Colors.white, fontSize: 15, fontWeight: FontWeight.w700)),
                          ],
                        ),
                      ],
                    ),
                    const SizedBox(height: 12),
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.baseline,
                      textBaseline: TextBaseline.alphabetic,
                      children: [
                        Text('$score', style: const TextStyle(fontSize: 48, fontWeight: FontWeight.w800, color: Colors.white)),
                        const SizedBox(width: 8),
                        Text('/100', style: TextStyle(color: Colors.white.withOpacity(0.7), fontSize: 14)),
                        const SizedBox(width: 10),
                        const Text('▲ +8 this week', style: TextStyle(color: Color(0xFFA7F3D0), fontSize: 13, fontWeight: FontWeight.w600)),
                      ],
                    ),
                    const SizedBox(height: 12),
                    ClipRRect(
                      borderRadius: BorderRadius.circular(4),
                      child: LinearProgressIndicator(
                        value: (score as num).toDouble() / 100.0,
                        minHeight: 8,
                        backgroundColor: Colors.white.withOpacity(0.2),
                        valueColor: const AlwaysStoppedAnimation<Color>(Colors.white),
                      ),
                    ),
                  ],
                ),
              ),
              const Text('Smart Insights', style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700)),
              const SizedBox(height: 14),
              ...insights.map((ins) => Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    child: VoiceCard(
                      child: Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Container(
                            width: 48,
                            height: 48,
                            decoration: BoxDecoration(color: ins['color'] as Color, borderRadius: BorderRadius.circular(14)),
                            alignment: Alignment.center,
                            child: Text(ins['icon'] as String, style: const TextStyle(fontSize: 22)),
                          ),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(ins['title'] as String, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                                const SizedBox(height: 4),
                                Text(ins['body'] as String, style: const TextStyle(fontSize: 13, color: AppColors.textSecondary, height: 1.5)),
                                const SizedBox(height: 8),
                                GestureDetector(
                                  onTap: () => Navigator.of(context).pushNamed(ins['route'] as String),
                                  child: Text('${ins['action']} →', style: const TextStyle(color: AppColors.primary, fontWeight: FontWeight.w700, fontSize: 12)),
                                ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                  )),
              const SizedBox(height: 4),
              VoiceCard(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('This Week vs Last Week', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                    const SizedBox(height: 12),
                    ...[
                      ['Tasks completed', '87%', '75%'],
                      ['Focus time', '14h', '11h'],
                      ['Goals progress', '68%', '50%'],
                    ].map((row) => Padding(
                          padding: const EdgeInsets.only(bottom: 8),
                          child: Row(
                            children: [
                              Expanded(child: Text(row[0], style: const TextStyle(fontSize: 13, color: AppColors.textSecondary))),
                              Text(row[1], style: const TextStyle(fontWeight: FontWeight.w700, color: AppColors.success, fontSize: 13)),
                              const Padding(
                                padding: EdgeInsets.symmetric(horizontal: 6),
                                child: Text('vs', style: TextStyle(color: AppColors.textMuted, fontSize: 12)),
                              ),
                              Text(row[2], style: const TextStyle(color: AppColors.textMuted, fontSize: 13)),
                            ],
                          ),
                        )),
                  ],
                ),
              ),
              const SizedBox(height: 20),
              PrimaryButton(
                label: '💬 Ask AI Assistant',
                onPressed: () => Navigator.of(context).pushNamed('/ai-chat'),
              ),
            ],
          ),
        ),
      ],
    );
  }
}

// 21_FocusMode
class FocusModeScreen extends StatefulWidget {
  const FocusModeScreen({super.key});

  @override
  State<FocusModeScreen> createState() => _FocusModeScreenState();
}

class _FocusModeScreenState extends State<FocusModeScreen> {
  static const _modes = {'pomodoro': 25 * 60, 'short': 5 * 60, 'long': 15 * 60};
  String _mode = 'pomodoro';
  int _seconds = 25 * 60;
  bool _running = false;
  Timer? _timer;

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  void _toggle() {
    if (_running) {
      _timer?.cancel();
      setState(() => _running = false);
      return;
    }
    setState(() => _running = true);
    _timer = Timer.periodic(const Duration(seconds: 1), (t) {
      if (!mounted) return;
      if (_seconds <= 0) {
        t.cancel();
        setState(() => _running = false);
      } else {
        setState(() => _seconds--);
      }
    });
  }

  void _setMode(String m) {
    _timer?.cancel();
    setState(() {
      _mode = m;
      _seconds = _modes[m]!;
      _running = false;
    });
  }

  @override
  Widget build(BuildContext context) {
    final total = _modes[_mode]!;
    final progress = 1.0 - (_seconds / total);
    final mm = (_seconds ~/ 60).toString().padLeft(2, '0');
    final ss = (_seconds % 60).toString().padLeft(2, '0');
    final currentTask = AppScope.of(context).selectedTask?['title'] ?? 'Review Q3 Financial Report';

    return Scaffold(
      body: Container(
        width: double.infinity,
        height: double.infinity,
        decoration: const BoxDecoration(gradient: AppColors.darkStudioGradient),
        child: SafeArea(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(24, 16, 24, 32),
            child: Column(
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    GestureDetector(
                      onTap: () => Navigator.of(context).maybePop(),
                      child: Container(
                        width: 40,
                        height: 40,
                        decoration: BoxDecoration(color: Colors.white.withOpacity(0.1), shape: BoxShape.circle),
                        alignment: Alignment.center,
                        child: const Text('←', style: TextStyle(color: Colors.white, fontSize: 18)),
                      ),
                    ),
                    const Text('Focus Mode', style: TextStyle(color: Colors.white, fontSize: 17, fontWeight: FontWeight.w700)),
                    const SizedBox(width: 40),
                  ],
                ),
                const SizedBox(height: 30),
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    {'k': 'pomodoro', 'label': 'Focus'},
                    {'k': 'short', 'label': 'Short Break'},
                    {'k': 'long', 'label': 'Long Break'},
                  ].map((m) {
                    final active = _mode == m['k'];
                    return GestureDetector(
                      onTap: () => _setMode(m['k']!),
                      child: Container(
                        margin: const EdgeInsets.symmetric(horizontal: 4),
                        padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 8),
                        decoration: BoxDecoration(
                          color: active ? Colors.white.withOpacity(0.2) : Colors.transparent,
                          borderRadius: BorderRadius.circular(20),
                        ),
                        child: Text(
                          m['label']!,
                          style: TextStyle(color: Colors.white.withOpacity(0.8), fontWeight: FontWeight.w600, fontSize: 13),
                        ),
                      ),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 40),
                SizedBox(
                  width: 220,
                  height: 220,
                  child: Stack(
                    alignment: Alignment.center,
                    children: [
                      CustomPaint(
                        size: const Size(220, 220),
                        painter: _RingPainter(progress: progress),
                      ),
                      Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Text(
                            '$mm:$ss',
                            style: const TextStyle(fontSize: 48, fontWeight: FontWeight.w800, color: Colors.white, letterSpacing: 2),
                          ),
                          Text(
                            _mode == 'pomodoro' ? 'Focus Time' : 'Break Time',
                            style: TextStyle(color: Colors.white.withOpacity(0.5), fontSize: 13),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 40),
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    GestureDetector(
                      onTap: () => _setMode(_mode),
                      child: Container(
                        width: 56,
                        height: 56,
                        decoration: BoxDecoration(color: Colors.white.withOpacity(0.1), shape: BoxShape.circle),
                        alignment: Alignment.center,
                        child: const Text('↺', style: TextStyle(color: Colors.white, fontSize: 20)),
                      ),
                    ),
                    const SizedBox(width: 20),
                    GestureDetector(
                      onTap: _toggle,
                      child: Container(
                        width: 80,
                        height: 80,
                        decoration: const BoxDecoration(
                          shape: BoxShape.circle,
                          gradient: AppColors.primaryGradient,
                          boxShadow: [BoxShadow(color: Color(0x806C63FF), blurRadius: 24, offset: Offset(0, 8))],
                        ),
                        alignment: Alignment.center,
                        child: Text(_running ? '⏸' : '▶', style: const TextStyle(color: Colors.white, fontSize: 28)),
                      ),
                    ),
                    const SizedBox(width: 20),
                    GestureDetector(
                      onTap: () => _setMode(_mode == 'pomodoro' ? 'short' : 'pomodoro'),
                      child: Container(
                        width: 56,
                        height: 56,
                        decoration: BoxDecoration(color: Colors.white.withOpacity(0.1), shape: BoxShape.circle),
                        alignment: Alignment.center,
                        child: const Text('⏭', style: TextStyle(color: Colors.white, fontSize: 20)),
                      ),
                    ),
                  ],
                ),
                const Spacer(),
                Container(
                  width: double.infinity,
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: Colors.white.withOpacity(0.08),
                    borderRadius: BorderRadius.circular(16),
                    border: Border.all(color: Colors.white.withOpacity(0.1)),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('Current Task', style: TextStyle(color: Colors.white.withOpacity(0.6), fontSize: 12)),
                      const SizedBox(height: 6),
                      Text('$currentTask', style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w700, fontSize: 14)),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _RingPainter extends CustomPainter {
  final double progress;
  _RingPainter({required this.progress});

  @override
  void paint(Canvas canvas, Size size) {
    final center = Offset(size.width / 2, size.height / 2);
    const radius = 95.0;
    final bgPaint = Paint()
      ..color = Colors.white.withOpacity(0.1)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 10;
    final fgPaint = Paint()
      ..color = AppColors.primary
      ..style = PaintingStyle.stroke
      ..strokeWidth = 10
      ..strokeCap = StrokeCap.round;

    canvas.drawCircle(center, radius, bgPaint);
    canvas.drawArc(
      Rect.fromCircle(center: center, radius: radius),
      -math.pi / 2,
      2 * math.pi * progress.clamp(0.0, 1.0),
      false,
      fgPaint,
    );
  }

  @override
  bool shouldRepaint(covariant _RingPainter oldDelegate) => oldDelegate.progress != progress;
}
