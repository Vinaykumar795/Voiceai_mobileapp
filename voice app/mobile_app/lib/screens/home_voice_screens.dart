import 'dart:async';
import 'package:flutter/material.dart';
import 'package:speech_to_text/speech_to_text.dart' as stt;
import '../state/app_scope.dart';
import '../theme/app_theme.dart';
import '../utils/task_date.dart';
import '../widgets/common_widgets.dart';
import '../widgets/top_bar.dart';

// 11_HomeScreen
class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final profile = state.profile;
    final fullName = '${profile['firstName'] ?? 'John'} ${profile['lastName'] ?? 'Doe'}'.trim();
    final tasks = state.tasks;
    final doneCount = tasks.where((t) => t['done'] == true).length;
    final totalCount = tasks.isEmpty ? 8 : tasks.length;
    final progress = totalCount > 0 ? doneCount / totalCount : 0.0;

    return RefreshIndicator(
      onRefresh: state.refreshAll,
      child: SingleChildScrollView(
        physics: const AlwaysScrollableScrollPhysics(),
        padding: const EdgeInsets.only(bottom: 24),
        child: Column(
          children: [
            Container(
              padding: EdgeInsets.fromLTRB(20, MediaQuery.of(context).padding.top + 20, 20, 20),
              decoration: const BoxDecoration(
                gradient: AppColors.primaryGradient,
                borderRadius: BorderRadius.vertical(bottom: Radius.circular(28)),
              ),
              child: Column(
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text('Good morning 👋', style: TextStyle(color: Colors.white.withOpacity(0.8), fontSize: 13)),
                            Text(fullName, overflow: TextOverflow.ellipsis, style: const TextStyle(color: Colors.white, fontSize: 22, fontWeight: FontWeight.w800)),
                          ],
                        ),
                      ),
                      Row(
                        children: [
                          _HeaderCircleButton(icon: '🔔', onTap: () => Navigator.of(context).pushNamed('/notifications')),
                          const SizedBox(width: 10),
                          _HeaderCircleButton(icon: '👤', onTap: () => Navigator.of(context).pushNamed('/profile')),
                        ],
                      ),
                    ],
                  ),
                  const SizedBox(height: 20),
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                    decoration: BoxDecoration(
                      color: Colors.white.withOpacity(0.15),
                      borderRadius: BorderRadius.circular(16),
                    ),
                    child: Column(
                      children: [
                        Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Expanded(child: Text("Today's Progress", overflow: TextOverflow.ellipsis, style: TextStyle(color: Colors.white.withOpacity(0.9), fontSize: 13, fontWeight: FontWeight.w600))),
                            const SizedBox(width: 8),
                            Text('$doneCount/$totalCount done', style: const TextStyle(color: Colors.white, fontSize: 13, fontWeight: FontWeight.w700)),
                          ],
                        ),
                        const SizedBox(height: 8),
                        ClipRRect(
                          borderRadius: BorderRadius.circular(4),
                          child: LinearProgressIndicator(
                            value: progress.clamp(0.0, 1.0),
                            minHeight: 8,
                            backgroundColor: Colors.white.withOpacity(0.2),
                            valueColor: const AlwaysStoppedAnimation<Color>(Colors.white),
                          ),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(20, 20, 20, 0),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      _StatMiniCard(icon: '✅', value: '$totalCount', label: 'Tasks Today'),
                      const SizedBox(width: 12),
                      _StatMiniCard(icon: '🎯', value: '$doneCount', label: 'Completed'),
                      const SizedBox(width: 12),
                      const _StatMiniCard(icon: '⏱️', value: '2.5', label: 'Focus Hrs'),
                    ],
                  ),
                  const SizedBox(height: 24),
                  GestureDetector(
                    onTap: () => Navigator.of(context).pushNamed('/voice'),
                    child: Container(
                      width: double.infinity,
                      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 18),
                      decoration: BoxDecoration(
                        gradient: AppColors.primaryGradient,
                        borderRadius: BorderRadius.circular(20),
                        boxShadow: const [BoxShadow(color: Color(0x666C63FF), blurRadius: 20, offset: Offset(0, 6))],
                      ),
                      child: Row(
                        children: [
                          Container(
                            width: 48,
                            height: 48,
                            decoration: BoxDecoration(color: Colors.white.withOpacity(0.25), shape: BoxShape.circle),
                            alignment: Alignment.center,
                            child: const Text('🎙️', style: TextStyle(fontSize: 22)),
                          ),
                          const SizedBox(width: 16),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                const Text('Talk to VoiceAI', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w700, fontSize: 15)),
                                Text('Tap to speak a command', style: TextStyle(color: Colors.white.withOpacity(0.8), fontSize: 12)),
                              ],
                            ),
                          ),
                          Container(
                            width: 32,
                            height: 32,
                            decoration: BoxDecoration(color: Colors.white.withOpacity(0.2), shape: BoxShape.circle),
                            alignment: Alignment.center,
                            child: const Text('→', style: TextStyle(color: Colors.white, fontSize: 16)),
                          ),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(height: 24),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      const Expanded(child: Text("Today's Tasks", overflow: TextOverflow.ellipsis, style: TextStyle(fontSize: 17, fontWeight: FontWeight.w700))),
                      const SizedBox(width: 8),
                      GestureDetector(
                        onTap: () => Navigator.of(context).pushNamed('/tasks'),
                        child: const Text('See all →', style: TextStyle(color: AppColors.primary, fontWeight: FontWeight.w600, fontSize: 13)),
                      ),
                    ],
                  ),
                  const SizedBox(height: 14),
                  ...sortTasksChronologically(tasks).take(4).map((t) {
                    final done = t['done'] == true;
                    final overdue = isTaskOverdue(t);
                    final dueLabel = formatDueAt(t['dueAt'] as String?, t['timeLabel'] as String?);
                    return Padding(
                      padding: const EdgeInsets.only(bottom: 10),
                      child: Opacity(
                        opacity: done ? 0.6 : 1.0,
                        child: VoiceCard(
                          onTap: () {
                            state.selectedTaskId = t['id'] as int?;
                            Navigator.of(context).pushNamed('/task-detail');
                          },
                          child: Row(
                            children: [
                              GestureDetector(
                                onTap: () => state.updateTask(t['id'] as int, {'done': !done}),
                                child: Container(
                                  width: 20,
                                  height: 20,
                                  decoration: BoxDecoration(
                                    shape: BoxShape.circle,
                                    color: done ? AppColors.success : Colors.transparent,
                                    border: Border.all(color: done ? AppColors.success : AppColors.border, width: 2),
                                  ),
                                  alignment: Alignment.center,
                                  child: done ? const Text('✓', style: TextStyle(color: Colors.white, fontSize: 11)) : null,
                                ),
                              ),
                              const SizedBox(width: 12),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      (t['title'] as String?) ?? '',
                                      style: TextStyle(
                                        fontSize: 14,
                                        fontWeight: FontWeight.w600,
                                        decoration: done ? TextDecoration.lineThrough : TextDecoration.none,
                                        color: done ? AppColors.textMuted : AppColors.text,
                                      ),
                                    ),
                                    const SizedBox(height: 2),
                                    Text(
                                      '$dueLabel · ${t['category'] ?? 'Work'}${overdue ? ' · Overdue' : ''}',
                                      style: TextStyle(
                                        fontSize: 12,
                                        color: overdue ? AppColors.danger : AppColors.textMuted,
                                        fontWeight: overdue ? FontWeight.w600 : FontWeight.w400,
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                              PriorityDot(priority: (t['priority'] as String?) ?? 'med'),
                            ],
                          ),
                        ),
                      ),
                    );
                  }),
                  const SizedBox(height: 10),
                  Row(
                    children: [
                      _QuickTile(icon: '📊', label: 'Analytics', onTap: () => Navigator.of(context).pushNamed('/analytics')),
                      const SizedBox(width: 12),
                      _QuickTile(icon: '📅', label: 'Calendar', onTap: () => Navigator.of(context).pushNamed('/calendar')),
                      const SizedBox(width: 12),
                      _QuickTile(icon: '👥', label: 'Team', onTap: () => Navigator.of(context).pushNamed('/team')),
                      const SizedBox(width: 12),
                      _QuickTile(icon: '🎯', label: 'Goals', onTap: () => Navigator.of(context).pushNamed('/goals')),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _HeaderCircleButton extends StatelessWidget {
  final String icon;
  final VoidCallback onTap;
  const _HeaderCircleButton({required this.icon, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        width: 40,
        height: 40,
        decoration: BoxDecoration(color: Colors.white.withOpacity(0.2), shape: BoxShape.circle),
        alignment: Alignment.center,
        child: Text(icon, style: const TextStyle(fontSize: 18)),
      ),
    );
  }
}

class _StatMiniCard extends StatelessWidget {
  final String icon;
  final String value;
  final String label;
  const _StatMiniCard({required this.icon, required this.value, required this.label});

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: VoiceCard(
        padding: const EdgeInsets.all(12),
        child: Column(
          children: [
            Text(icon, style: const TextStyle(fontSize: 22)),
            const SizedBox(height: 4),
            Text(value, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800, color: AppColors.primary)),
            Text(label, style: const TextStyle(fontSize: 10, color: AppColors.textMuted, fontWeight: FontWeight.w500)),
          ],
        ),
      ),
    );
  }
}

class _QuickTile extends StatelessWidget {
  final String icon;
  final String label;
  final VoidCallback onTap;
  const _QuickTile({required this.icon, required this.label, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: GestureDetector(
        onTap: onTap,
        child: Container(
          padding: const EdgeInsets.symmetric(vertical: 12, horizontal: 8),
          decoration: BoxDecoration(
            color: Colors.white,
            borderRadius: BorderRadius.circular(14),
            border: Border.all(color: AppColors.border),
          ),
          child: Column(
            children: [
              Text(icon, style: const TextStyle(fontSize: 20)),
              const SizedBox(height: 6),
              Text(label, style: const TextStyle(fontSize: 11, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
            ],
          ),
        ),
      ),
    );
  }
}

// 12_VoiceAssistant
class VoiceAssistantScreen extends StatefulWidget {
  const VoiceAssistantScreen({super.key});

  @override
  State<VoiceAssistantScreen> createState() => _VoiceAssistantScreenState();
}

class _VoiceAssistantScreenState extends State<VoiceAssistantScreen> {
  final stt.SpeechToText _speech = stt.SpeechToText();
  final TextEditingController _manualCtrl = TextEditingController();
  String _state = 'idle'; // idle, listening, processing, response
  String _transcript = '';
  String _response = '';
  String _statusNote = '';
  bool _speechReady = false;

  @override
  void dispose() {
    _speech.stop();
    _manualCtrl.dispose();
    super.dispose();
  }

  Future<void> _submitCommand(String cmd) async {
    final clean = cmd.trim();
    if (clean.isEmpty) {
      setState(() {
        _state = 'idle';
        _statusNote = 'No speech detected. Try speaking again or type below.';
      });
      return;
    }
    setState(() {
      _transcript = clean;
      _state = 'processing';
      _statusNote = '';
    });
    try {
      final reply = await AppScope.of(context).sendAiChat(clean, []);
      if (!mounted) return;
      setState(() {
        _response = reply;
        _state = 'response';
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _response = 'Could not reach the server. Check your connection and try again.';
        _state = 'response';
      });
    }
  }

  Future<void> _handleListen([String? forcedCommand]) async {
    if (forcedCommand != null) {
      await _speech.stop();
      await _submitCommand(forcedCommand);
      return;
    }

    if (_state == 'listening') {
      await _speech.stop();
      await _submitCommand(_transcript);
      return;
    }

    setState(() {
      _transcript = '';
      _response = '';
      _statusNote = '';
      _state = 'listening';
    });

    if (!_speechReady) {
      _speechReady = await _speech.initialize(
        onStatus: (status) {
          if (!mounted) return;
          if ((status == 'done' || status == 'notListening') && _state == 'listening') {
            _submitCommand(_transcript);
          }
        },
        onError: (err) {
          if (!mounted) return;
          setState(() {
            _state = 'idle';
            _statusNote = 'Mic error: ${err.errorMsg}. You can type your command below.';
          });
        },
      );
    }

    if (!_speechReady) {
      if (!mounted) return;
      setState(() {
        _state = 'idle';
        _statusNote = 'Microphone permission or speech recognition unavailable. Type your command below.';
      });
      return;
    }

    await _speech.listen(
      listenFor: const Duration(seconds: 15),
      pauseFor: const Duration(seconds: 3),
      onResult: (result) {
        if (!mounted) return;
        setState(() => _transcript = result.recognizedWords);
        if (result.finalResult && _state == 'listening') {
          _submitCommand(result.recognizedWords);
        }
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        width: double.infinity,
        height: double.infinity,
        decoration: const BoxDecoration(gradient: AppColors.darkStudioGradient),
        child: SafeArea(
          child: Padding(
            padding: const EdgeInsets.fromLTRB(24, 16, 24, 16),
            child: Column(
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    _DarkCircleButton(icon: '←', onTap: () => Navigator.of(context).maybePop()),
                    const Expanded(child: Text('VoiceAI Assistant', textAlign: TextAlign.center, overflow: TextOverflow.ellipsis, style: TextStyle(color: Colors.white, fontSize: 17, fontWeight: FontWeight.w700))),
                    _DarkCircleButton(icon: '❓', onTap: () => Navigator.of(context).pushNamed('/voice-commands')),
                  ],
                ),
                const SizedBox(height: 12),
                Expanded(
                  child: SingleChildScrollView(
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      children: [
                        const SizedBox(height: 16),
                        if (_state == 'idle')
                          Padding(
                            padding: const EdgeInsets.only(bottom: 24),
                            child: Text(
                              _statusNote.isNotEmpty ? _statusNote : 'Tap the button and speak your command',
                              textAlign: TextAlign.center,
                              style: TextStyle(color: Colors.white.withOpacity(0.65), fontSize: 14),
                            ),
                          ),
                        if (_state == 'listening') ...[
                          Padding(
                            padding: const EdgeInsets.only(bottom: 16),
                            child: SizedBox(
                              height: 52,
                              child: Row(
                                mainAxisAlignment: MainAxisAlignment.center,
                                children: List.generate(20, (i) {
                                  final h = 14.0 + ((i * 17) % 38);
                                  return Container(
                                    width: 4,
                                    height: h,
                                    margin: const EdgeInsets.symmetric(horizontal: 1.5),
                                    decoration: BoxDecoration(color: AppColors.primary, borderRadius: BorderRadius.circular(2)),
                                  );
                                }),
                              ),
                            ),
                          ),
                          if (_transcript.isNotEmpty)
                            Container(
                              width: double.infinity,
                              padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 12),
                              margin: const EdgeInsets.only(bottom: 20),
                              decoration: BoxDecoration(color: Colors.white.withOpacity(0.08), borderRadius: BorderRadius.circular(16)),
                              child: Text('"$_transcript"', style: const TextStyle(color: Colors.white, fontSize: 14)),
                            ),
                        ],
                        if (_state == 'processing' || _state == 'response')
                          Container(
                            width: double.infinity,
                            padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 14),
                            margin: const EdgeInsets.only(bottom: 14),
                            decoration: BoxDecoration(
                              color: Colors.white.withOpacity(0.08),
                              borderRadius: BorderRadius.circular(18),
                            ),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text('You said:', style: TextStyle(color: Colors.white.withOpacity(0.5), fontSize: 12)),
                                const SizedBox(height: 4),
                                Text('"$_transcript"', style: const TextStyle(color: Colors.white, fontSize: 14.5, fontWeight: FontWeight.w500, height: 1.4)),
                              ],
                            ),
                          ),
                        if (_state == 'response')
                          Container(
                            width: double.infinity,
                            padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 14),
                            margin: const EdgeInsets.only(bottom: 20),
                            decoration: BoxDecoration(
                              color: AppColors.primary.withOpacity(0.3),
                              borderRadius: BorderRadius.circular(18),
                              border: Border.all(color: AppColors.primary.withOpacity(0.5)),
                            ),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Row(
                                  children: [
                                    const Text('🤖', style: TextStyle(fontSize: 16)),
                                    const SizedBox(width: 8),
                                    Text('VoiceAI', style: TextStyle(color: Colors.white.withOpacity(0.6), fontSize: 12)),
                                  ],
                                ),
                                const SizedBox(height: 6),
                                Text(_response, style: const TextStyle(color: Colors.white, fontSize: 13.5, height: 1.6)),
                              ],
                            ),
                          ),
                        GestureDetector(
                          onTap: () => _handleListen(),
                          child: Container(
                            width: 92,
                            height: 92,
                            decoration: BoxDecoration(
                              shape: BoxShape.circle,
                              gradient: _state == 'listening' ? null : AppColors.primaryGradient,
                              color: _state == 'listening' ? const Color(0xCCFF6384) : null,
                              boxShadow: [
                                BoxShadow(
                                  color: _state == 'listening' ? const Color(0x26FF6384) : const Color(0x806C63FF),
                                  blurRadius: _state == 'listening' ? 0 : 28,
                                  spreadRadius: _state == 'listening' ? 16 : 0,
                                  offset: _state == 'listening' ? Offset.zero : const Offset(0, 6),
                                ),
                              ],
                            ),
                            alignment: Alignment.center,
                            child: Text(
                              _state == 'listening' ? '⏹️' : _state == 'processing' ? '⌛' : '🎙️',
                              style: const TextStyle(fontSize: 34),
                            ),
                          ),
                        ),
                        const SizedBox(height: 14),
                        Text(
                          _state == 'idle'
                              ? 'Tap to speak'
                              : _state == 'listening'
                                  ? 'Listening... tap to stop'
                                  : _state == 'processing'
                                      ? 'Processing...'
                                      : 'Tap to speak again',
                          style: TextStyle(color: Colors.white.withOpacity(0.5), fontSize: 13),
                        ),
                        const SizedBox(height: 18),
                        Row(
                          children: [
                            Expanded(
                              child: TextField(
                                controller: _manualCtrl,
                                style: const TextStyle(color: Colors.white, fontSize: 13.5),
                                onSubmitted: (v) {
                                  _manualCtrl.clear();
                                  _handleListen(v);
                                },
                                decoration: InputDecoration(
                                  hintText: 'Or type command (e.g. Add task: Call Alex)',
                                  hintStyle: TextStyle(color: Colors.white.withOpacity(0.4), fontSize: 12.5),
                                  filled: true,
                                  fillColor: Colors.white.withOpacity(0.08),
                                  contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                                  enabledBorder: OutlineInputBorder(
                                    borderRadius: BorderRadius.circular(12),
                                    borderSide: BorderSide(color: Colors.white.withOpacity(0.15)),
                                  ),
                                  focusedBorder: OutlineInputBorder(
                                    borderRadius: BorderRadius.circular(12),
                                    borderSide: const BorderSide(color: AppColors.primary),
                                  ),
                                ),
                              ),
                            ),
                            const SizedBox(width: 8),
                            GestureDetector(
                              onTap: () {
                                final v = _manualCtrl.text;
                                _manualCtrl.clear();
                                _handleListen(v);
                              },
                              child: Container(
                                width: 42,
                                height: 42,
                                decoration: BoxDecoration(color: AppColors.primary, borderRadius: BorderRadius.circular(12)),
                                alignment: Alignment.center,
                                child: const Text('→', style: TextStyle(color: Colors.white, fontSize: 18)),
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 10),
                Text('Quick commands', style: TextStyle(color: Colors.white.withOpacity(0.4), fontSize: 12)),
                const SizedBox(height: 8),
                ...['Add task: Follow up with design team', "Show today's tasks", 'Prioritize my open tasks'].map((c) {
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 6),
                    child: GestureDetector(
                      onTap: () => _handleListen(c),
                      child: Container(
                        width: double.infinity,
                        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 9),
                        decoration: BoxDecoration(
                          color: Colors.white.withOpacity(0.07),
                          borderRadius: BorderRadius.circular(12),
                          border: Border.all(color: Colors.white.withOpacity(0.1)),
                        ),
                        child: Text('🎙️ "$c"', style: TextStyle(color: Colors.white.withOpacity(0.75), fontSize: 12.5)),
                      ),
                    ),
                  );
                }),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _DarkCircleButton extends StatelessWidget {
  final String icon;
  final VoidCallback onTap;
  const _DarkCircleButton({required this.icon, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return GestureDetector(
      onTap: onTap,
      child: Container(
        width: 40,
        height: 40,
        decoration: BoxDecoration(color: Colors.white.withOpacity(0.1), shape: BoxShape.circle),
        alignment: Alignment.center,
        child: Text(icon, style: const TextStyle(color: Colors.white, fontSize: 16)),
      ),
    );
  }
}

// 35_VoiceCommands
class VoiceCommandsScreen extends StatelessWidget {
  const VoiceCommandsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    const cmds = [
      {'cat': 'Tasks', 'items': ['Add task [title] for [date]', 'Show my tasks for today', 'Mark [task name] as done', 'Delete task [task name]', 'What tasks are due today?']},
      {'cat': 'Calendar', 'items': ['Schedule meeting on [date] at [time]', 'Show my calendar for tomorrow', "What's on my schedule today?"]},
      {'cat': 'Reminders', 'items': ['Remind me to [task] at [time]', 'Set reminder for [task] tomorrow']},
      {'cat': 'Navigation', 'items': ['Open analytics', 'Go to settings', 'Show team members', 'Open projects']},
    ];

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          const VoiceTopBar(title: 'Voice Commands'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
              children: [
                Container(
                  padding: const EdgeInsets.all(16),
                  margin: const EdgeInsets.only(bottom: 20),
                  decoration: BoxDecoration(color: AppColors.primaryLight, borderRadius: BorderRadius.circular(16)),
                  child: const Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('💡', style: TextStyle(fontSize: 22)),
                      SizedBox(width: 12),
                      Expanded(
                        child: Text(
                          'Say "Hey VoiceAI" followed by any command below. Our AI understands natural language — no need to memorize exact phrases!',
                          style: TextStyle(fontSize: 13, color: AppColors.text, height: 1.6),
                        ),
                      ),
                    ],
                  ),
                ),
                ...cmds.map((c) {
                  final items = c['items'] as List<String>;
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 20),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          (c['cat'] as String).toUpperCase(),
                          style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700, color: AppColors.primary, letterSpacing: 0.5),
                        ),
                        const SizedBox(height: 10),
                        ...items.map((item) => Container(
                              margin: const EdgeInsets.only(bottom: 6),
                              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                              decoration: BoxDecoration(
                                color: Colors.white,
                                borderRadius: BorderRadius.circular(10),
                                border: Border.all(color: AppColors.border),
                              ),
                              child: Row(
                                children: [
                                  const Text('🎙️', style: TextStyle(fontSize: 14)),
                                  const SizedBox(width: 10),
                                  Expanded(child: Text('"$item"', style: const TextStyle(fontSize: 13, color: AppColors.text, height: 1.5))),
                                ],
                              ),
                            )),
                      ],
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

// 36_AIChat
class AiChatScreen extends StatefulWidget {
  const AiChatScreen({super.key});

  @override
  State<AiChatScreen> createState() => _AiChatScreenState();
}

class _AiChatScreenState extends State<AiChatScreen> {
  final List<Map<String, String>> _msgs = [
    {
      'role': 'ai',
      'text': "Hi! I'm your VoiceAI assistant. I can help you manage tasks, plan your day, and boost productivity. What would you like help with today?",
    }
  ];
  final _ctrl = TextEditingController();
  bool _loading = false;

  @override
  void dispose() {
    _ctrl.dispose();
    super.dispose();
  }

  Future<void> _send() async {
    final text = _ctrl.text.trim();
    if (text.isEmpty || _loading) return;
    _ctrl.clear();
    setState(() {
      _msgs.add({'role': 'user', 'text': text});
      _loading = true;
    });
    try {
      final reply = await AppScope.of(context).sendAiChat(text, _msgs);
      if (!mounted) return;
      setState(() => _msgs.add({'role': 'ai', 'text': reply}));
    } catch (_) {
      if (!mounted) return;
      setState(() => _msgs.add({'role': 'ai', 'text': "I'm having trouble connecting right now. Please try again shortly!"}));
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    const suggestions = [
      'What should I focus on today?',
      'Schedule a meeting for tomorrow',
      'Help me prioritize my tasks',
    ];

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          const VoiceTopBar(title: 'AI Assistant'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
              children: [
                ..._msgs.map((m) {
                  final isUser = m['role'] == 'user';
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    child: Row(
                      mainAxisAlignment: isUser ? MainAxisAlignment.end : MainAxisAlignment.start,
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        if (!isUser) ...[
                          Container(
                            width: 32,
                            height: 32,
                            decoration: const BoxDecoration(shape: BoxShape.circle, gradient: AppColors.primaryGradient),
                            alignment: Alignment.center,
                            child: const Text('🤖', style: TextStyle(fontSize: 14)),
                          ),
                          const SizedBox(width: 8),
                        ],
                        Flexible(
                          child: Container(
                            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                            decoration: BoxDecoration(
                              color: isUser ? AppColors.primary : Colors.white,
                              borderRadius: BorderRadius.only(
                                topLeft: const Radius.circular(18),
                                topRight: const Radius.circular(18),
                                bottomLeft: Radius.circular(isUser ? 18 : 4),
                                bottomRight: Radius.circular(isUser ? 4 : 18),
                              ),
                              boxShadow: const [BoxShadow(color: Color(0x0F000000), blurRadius: 8, offset: Offset(0, 2))],
                            ),
                            child: Text(
                              m['text'] ?? '',
                              style: TextStyle(color: isUser ? Colors.white : AppColors.text, fontSize: 14, height: 1.6),
                            ),
                          ),
                        ),
                      ],
                    ),
                  );
                }),
                if (_loading)
                  Padding(
                    padding: const EdgeInsets.only(bottom: 12),
                    child: Row(
                      children: [
                        Container(
                          width: 32,
                          height: 32,
                          decoration: const BoxDecoration(shape: BoxShape.circle, gradient: AppColors.primaryGradient),
                          alignment: Alignment.center,
                          child: const Text('🤖', style: TextStyle(fontSize: 14)),
                        ),
                        const SizedBox(width: 8),
                        Container(
                          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                          decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(18)),
                          child: const Text('Thinking...', style: TextStyle(color: AppColors.textMuted, fontSize: 13)),
                        ),
                      ],
                    ),
                  ),
                if (_msgs.length == 1) ...[
                  const SizedBox(height: 8),
                  ...suggestions.map((s) => Padding(
                        padding: const EdgeInsets.only(bottom: 8),
                        child: GestureDetector(
                          onTap: () => _ctrl.text = s,
                          child: Container(
                            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                            decoration: BoxDecoration(
                              color: AppColors.primaryLight,
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(color: AppColors.primary, width: 1.5),
                            ),
                            child: Text('💬 $s', style: const TextStyle(color: AppColors.primary, fontWeight: FontWeight.w600, fontSize: 13)),
                          ),
                        ),
                      )),
                ],
              ],
            ),
          ),
          Container(
            padding: EdgeInsets.fromLTRB(16, 12, 16, MediaQuery.of(context).padding.bottom + 12),
            decoration: const BoxDecoration(
              color: Colors.white,
              border: Border(top: BorderSide(color: AppColors.border)),
            ),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _ctrl,
                    onChanged: (_) => setState(() {}),
                    onSubmitted: (_) => _send(),
                    decoration: InputDecoration(
                      hintText: 'Ask me anything...',
                      filled: true,
                      fillColor: AppColors.bg,
                      contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                      enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(24), borderSide: const BorderSide(color: AppColors.border, width: 1.5)),
                      focusedBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(24), borderSide: const BorderSide(color: AppColors.primary, width: 1.5)),
                    ),
                  ),
                ),
                const SizedBox(width: 10),
                GestureDetector(
                  onTap: _send,
                  child: Container(
                    width: 44,
                    height: 44,
                    decoration: BoxDecoration(
                      shape: BoxShape.circle,
                      color: _ctrl.text.trim().isNotEmpty ? AppColors.primary : AppColors.border,
                    ),
                    alignment: Alignment.center,
                    child: const Text('→', style: TextStyle(color: Colors.white, fontSize: 18)),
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
