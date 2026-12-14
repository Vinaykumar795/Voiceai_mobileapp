import 'dart:async';
import 'package:flutter/material.dart';
import '../services/api_client.dart';
import '../state/app_scope.dart';
import '../theme/app_theme.dart';
import '../utils/task_date.dart';
import '../widgets/common_widgets.dart';
import '../widgets/top_bar.dart';

// 13_TaskDashboard
class TaskDashboardScreen extends StatefulWidget {
  const TaskDashboardScreen({super.key});

  @override
  State<TaskDashboardScreen> createState() => _TaskDashboardScreenState();
}

class _TaskDashboardScreenState extends State<TaskDashboardScreen> {
  String _tab = 'all';

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final tasks = sortTasksChronologically(state.tasks);
    final filtered = tasks.where((t) {
      final done = t['done'] == true;
      if (_tab == 'today') return isTaskDueToday(t);
      if (_tab == 'upcoming') return isTaskUpcoming(t);
      if (_tab == 'overdue') return isTaskOverdue(t);
      if (_tab == 'done') return done;
      return true;
    }).toList();

    return RefreshIndicator(
      onRefresh: state.refreshAll,
      child: ListView(
        padding: EdgeInsets.zero,
        children: [
          Container(
            padding: EdgeInsets.fromLTRB(20, MediaQuery.of(context).padding.top + 20, 20, 20),
            color: Colors.white,
            child: Column(
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    const Expanded(child: Text('My Tasks', overflow: TextOverflow.ellipsis, style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800))),
                    const SizedBox(width: 8),
                    Row(
                      children: [
                        GestureDetector(
                          onTap: () => Navigator.of(context).pushNamed('/search'),
                          child: Container(
                            width: 38,
                            height: 38,
                            decoration: BoxDecoration(color: AppColors.bg, borderRadius: BorderRadius.circular(10)),
                            alignment: Alignment.center,
                            child: const Text('🔍', style: TextStyle(fontSize: 16)),
                          ),
                        ),
                        const SizedBox(width: 8),
                        GestureDetector(
                          onTap: () => Navigator.of(context).pushNamed('/create-task'),
                          child: Container(
                            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                            decoration: BoxDecoration(color: AppColors.primary, borderRadius: BorderRadius.circular(10)),
                            child: const Text('+ Add', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w700, fontSize: 13)),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: Row(
                    children: ['all', 'today', 'upcoming', 'overdue', 'done'].map((t) {
                      final active = _tab == t;
                      return GestureDetector(
                        onTap: () => setState(() => _tab = t),
                        child: Container(
                          margin: const EdgeInsets.only(right: 6),
                          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
                          decoration: BoxDecoration(
                            color: active ? AppColors.primary : AppColors.bg,
                            borderRadius: BorderRadius.circular(20),
                          ),
                          child: Text(
                            t[0].toUpperCase() + t.substring(1),
                            style: TextStyle(
                              color: active ? Colors.white : AppColors.textSecondary,
                              fontWeight: FontWeight.w600,
                              fontSize: 12,
                            ),
                          ),
                        ),
                      );
                    }).toList(),
                  ),
                ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
            child: Column(
              children: [
                ...filtered.map((t) {
                  final done = t['done'] == true;
                  final tags = (t['tags'] as List?)?.cast<String>() ?? [];
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 10),
                    child: Opacity(
                      opacity: done ? 0.65 : 1.0,
                      child: VoiceCard(
                        onTap: () {
                          state.selectedTaskId = t['id'] as int?;
                          Navigator.of(context).pushNamed('/task-detail');
                        },
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            GestureDetector(
                              onTap: () => state.updateTask(t['id'] as int, {'done': !done}),
                              child: Container(
                                margin: const EdgeInsets.only(top: 2),
                                width: 22,
                                height: 22,
                                decoration: BoxDecoration(
                                  borderRadius: BorderRadius.circular(6),
                                  color: done ? AppColors.success : Colors.transparent,
                                  border: Border.all(color: done ? AppColors.success : AppColors.border, width: 2),
                                ),
                                alignment: Alignment.center,
                                child: done ? const Text('✓', style: TextStyle(color: Colors.white, fontSize: 12)) : null,
                              ),
                            ),
                            const SizedBox(width: 12),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Row(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                      Expanded(
                                        child: Text(
                                          (t['title'] as String?) ?? '',
                                          style: TextStyle(
                                            fontSize: 14,
                                            fontWeight: FontWeight.w600,
                                            decoration: done ? TextDecoration.lineThrough : TextDecoration.none,
                                            color: done ? AppColors.textMuted : AppColors.text,
                                            height: 1.4,
                                          ),
                                        ),
                                      ),
                                      const SizedBox(width: 8),
                                      Padding(
                                        padding: const EdgeInsets.only(top: 4),
                                        child: PriorityDot(priority: (t['priority'] as String?) ?? 'med'),
                                      ),
                                    ],
                                  ),
                                  const SizedBox(height: 6),
                                  Wrap(
                                    spacing: 8,
                                    runSpacing: 4,
                                    crossAxisAlignment: WrapCrossAlignment.center,
                                    children: [
                                      Text(
                                        '🕐 ${formatDueAt(t['dueAt'] as String?, t['timeLabel'] as String?)}',
                                        style: TextStyle(
                                          fontSize: 11,
                                          color: isTaskOverdue(t) ? AppColors.danger : AppColors.textMuted,
                                          fontWeight: isTaskOverdue(t) ? FontWeight.w700 : FontWeight.w400,
                                        ),
                                      ),
                                      if (isTaskOverdue(t)) const TagChip(label: 'Overdue', bg: AppColors.dangerBg, fg: AppColors.danger),
                                      TagChip(label: (t['category'] as String?) ?? 'Work'),
                                      ...tags.map((tag) => TagChip(label: tag, bg: AppColors.infoBg, fg: AppColors.info)),
                                    ],
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  );
                }),
                const SizedBox(height: 4),
                GestureDetector(
                  onTap: () => Navigator.of(context).pushNamed('/create-task'),
                  child: Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: AppColors.border, width: 2),
                    ),
                    alignment: Alignment.center,
                    child: const Text('＋ Add new task', style: TextStyle(color: AppColors.textMuted, fontSize: 14)),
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

// 14_CreateTask
class CreateTaskScreen extends StatefulWidget {
  const CreateTaskScreen({super.key});

  @override
  State<CreateTaskScreen> createState() => _CreateTaskScreenState();
}

class _CreateTaskScreenState extends State<CreateTaskScreen> {
  final _titleCtrl = TextEditingController();
  final _dateCtrl = TextEditingController();
  final _timeCtrl = TextEditingController();
  final _notesCtrl = TextEditingController();
  DateTime? _selectedDate;
  TimeOfDay? _selectedTime;
  String _priority = 'med';
  String _category = 'Work';
  bool _recording = false;
  bool _setReminder = false;
  bool _repeatTask = false;
  bool _saving = false;
  String _error = '';

  @override
  void dispose() {
    _titleCtrl.dispose();
    _dateCtrl.dispose();
    _timeCtrl.dispose();
    _notesCtrl.dispose();
    super.dispose();
  }

  Future<void> _pickDate() async {
    final now = DateTime.now();
    final picked = await showDatePicker(
      context: context,
      initialDate: _selectedDate ?? now,
      firstDate: DateTime(now.year - 2),
      lastDate: DateTime(now.year + 5),
    );
    if (picked != null && mounted) {
      setState(() {
        _selectedDate = picked;
        _dateCtrl.text = formatDateInput(picked);
        _error = '';
      });
    }
  }

  Future<void> _pickTime() async {
    final picked = await showTimePicker(
      context: context,
      initialTime: _selectedTime ?? TimeOfDay.now(),
    );
    if (picked != null && mounted) {
      setState(() {
        _selectedTime = picked;
        _timeCtrl.text = formatTimeDisplay(picked);
        _error = '';
      });
    }
  }

  Future<void> _save() async {
    setState(() => _error = '');
    final title = _titleCtrl.text.trim();
    if (title.isEmpty) {
      setState(() => _error = 'Please enter a task title.');
      return;
    }
    if (_selectedDate == null && _selectedTime != null) {
      setState(() => _error = 'Please select a date along with the time.');
      return;
    }
    final dueAt = combineLocalDateTimeToIso(_selectedDate, _selectedTime);
    setState(() => _saving = true);
    try {
      await AppScope.of(context).createTask({
        'title': title,
        'description': _notesCtrl.text.trim(),
        'dueDate': formatDateInput(_selectedDate),
        'dueTime': formatTimeInput(_selectedTime),
        if (dueAt != null) 'dueAt': dueAt,
        'timeLabel': dueAt != null ? formatDueAt(dueAt) : 'No due date',
        'priority': _priority,
        'category': _category,
        'reminderBefore': _setReminder ? '30 min before' : 'None',
        'repeatRule': _repeatTask ? 'Daily' : 'None',
      });
      if (!mounted) return;
      Navigator.of(context).pushReplacementNamed('/task-complete');
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    } catch (_) {
      if (mounted) setState(() => _error = 'Could not create task.');
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    const cats = ['Work', 'Personal', 'Meeting', 'Health', 'Learning'];
    const priorities = [
      {'k': 'high', 'label': 'High', 'color': AppColors.danger},
      {'k': 'med', 'label': 'Medium', 'color': AppColors.warning},
      {'k': 'low', 'label': 'Low', 'color': AppColors.success},
    ];

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          VoiceTopBar(
            title: 'Create Task',
            right: GestureDetector(
              onTap: _saving ? null : _save,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                decoration: BoxDecoration(color: AppColors.primary, borderRadius: BorderRadius.circular(8)),
                child: const Text('Save', style: TextStyle(color: Colors.white, fontSize: 13, fontWeight: FontWeight.w700)),
              ),
            ),
          ),
          Expanded(
            child: ListView(
              padding: EdgeInsets.fromLTRB(20, 20, 20, MediaQuery.of(context).padding.bottom + 32),
              children: [
                const Text('Task Title', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 6),
                TextField(
                  controller: _titleCtrl,
                  decoration: voiceInputDecoration(
                    'What needs to be done?',
                    suffixIcon: IconButton(
                      onPressed: () => setState(() => _recording = !_recording),
                      icon: Container(
                        width: 32,
                        height: 32,
                        decoration: BoxDecoration(
                          shape: BoxShape.circle,
                          color: _recording ? AppColors.danger : AppColors.primary,
                        ),
                        alignment: Alignment.center,
                        child: const Text('🎙️', style: TextStyle(fontSize: 14)),
                      ),
                    ),
                  ),
                ),
                if (_recording)
                  Container(
                    margin: const EdgeInsets.only(top: 10),
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(color: AppColors.dangerBg, borderRadius: BorderRadius.circular(12)),
                    child: const Row(
                      children: [
                        Icon(Icons.circle, size: 8, color: AppColors.danger),
                        SizedBox(width: 10),
                        Text('Listening... speak your task', style: TextStyle(fontSize: 13, color: AppColors.danger, fontWeight: FontWeight.w600)),
                      ],
                    ),
                  ),
                const SizedBox(height: 18),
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
                            onTap: _pickDate,
                            decoration: voiceInputDecoration('Select date', suffixIcon: const Icon(Icons.calendar_today, size: 18, color: AppColors.textMuted)),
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
                            onTap: _pickTime,
                            decoration: voiceInputDecoration('Select time', suffixIcon: const Icon(Icons.access_time, size: 18, color: AppColors.textMuted)),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 18),
                const Text('Priority', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 8),
                Row(
                  children: priorities.map((p) {
                    final k = p['k'] as String;
                    final color = p['color'] as Color;
                    final active = _priority == k;
                    return Expanded(
                      child: GestureDetector(
                        onTap: () => setState(() => _priority = k),
                        child: Container(
                          margin: const EdgeInsets.only(right: 8),
                          padding: const EdgeInsets.symmetric(vertical: 10),
                          decoration: BoxDecoration(
                            color: active ? color.withOpacity(0.1) : Colors.white,
                            borderRadius: BorderRadius.circular(12),
                            border: Border.all(color: active ? color : AppColors.border, width: 2),
                          ),
                          alignment: Alignment.center,
                          child: Text(
                            p['label'] as String,
                            style: TextStyle(color: active ? color : AppColors.textSecondary, fontWeight: FontWeight.w700, fontSize: 13),
                          ),
                        ),
                      ),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 18),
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
                        child: Text(c, style: TextStyle(color: active ? AppColors.primary : AppColors.textSecondary, fontWeight: FontWeight.w600, fontSize: 13)),
                      ),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 18),
                const Text('Notes (optional)', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 6),
                TextField(controller: _notesCtrl, maxLines: 3, decoration: voiceInputDecoration('Add any additional notes...')),
                const SizedBox(height: 18),
                Row(
                  children: [
                    Expanded(
                      child: GestureDetector(
                        onTap: () => setState(() => _setReminder = !_setReminder),
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
                          decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(12), border: Border.all(color: AppColors.border, width: 1.5)),
                          child: Row(
                            children: [
                              Checkbox(
                                value: _setReminder,
                                activeColor: AppColors.primary,
                                visualDensity: VisualDensity.compact,
                                materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
                                onChanged: (v) => setState(() => _setReminder = v ?? false),
                              ),
                              const SizedBox(width: 6),
                              const Expanded(child: Text('Set reminder', overflow: TextOverflow.ellipsis, style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600))),
                            ],
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: GestureDetector(
                        onTap: () => setState(() => _repeatTask = !_repeatTask),
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
                          decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(12), border: Border.all(color: AppColors.border, width: 1.5)),
                          child: Row(
                            children: [
                              Checkbox(
                                value: _repeatTask,
                                activeColor: AppColors.primary,
                                visualDensity: VisualDensity.compact,
                                materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
                                onChanged: (v) => setState(() => _repeatTask = v ?? false),
                              ),
                              const SizedBox(width: 6),
                              const Expanded(child: Text('Repeat task', overflow: TextOverflow.ellipsis, style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600))),
                            ],
                          ),
                        ),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                if (_error.isNotEmpty) ...[
                  Text(_error, style: const TextStyle(color: AppColors.danger, fontSize: 13.5, fontWeight: FontWeight.w600)),
                  const SizedBox(height: 12),
                ],
                PrimaryButton(label: _saving ? 'Saving…' : '✅ Create Task', loading: _saving, onPressed: _save),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// 15_TaskDetail
class TaskDetailScreen extends StatelessWidget {
  const TaskDetailScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final task = state.selectedTask;
    if (task == null) {
      return Scaffold(
        backgroundColor: AppColors.bg,
        body: Column(
          children: [
            const VoiceTopBar(title: 'Task Detail'),
            const Expanded(child: Center(child: Text('No task selected.'))),
          ],
        ),
      );
    }

    final subtasks = (task['subtasks'] as List?)?.map((e) => Map<String, dynamic>.from(e as Map)).toList() ?? [];
    final activity = (task['activity'] as List?)?.map((e) => Map<String, dynamic>.from(e as Map)).toList() ?? [];
    final doneSub = subtasks.where((s) => s['done'] == true).length;
    final priority = (task['priority'] as String?) ?? 'med';
    final pLabel = priority == 'high' ? 'High' : priority == 'med' ? 'Medium' : 'Low';
    final pBg = priority == 'high' ? AppColors.dangerBg : priority == 'med' ? AppColors.warningBg : AppColors.successBg;
    final pFg = priority == 'high' ? AppColors.danger : priority == 'med' ? AppColors.warning : AppColors.success;

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          VoiceTopBar(
            title: 'Task Detail',
            right: GestureDetector(
              onTap: () => Navigator.of(context).pushNamed('/edit-task'),
              child: const Text('Edit', style: TextStyle(color: AppColors.primary, fontWeight: FontWeight.w700)),
            ),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                VoiceCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Expanded(
                            child: Text(
                              (task['title'] as String?) ?? '',
                              style: const TextStyle(fontSize: 19, fontWeight: FontWeight.w800, height: 1.4),
                            ),
                          ),
                          const SizedBox(width: 8),
                          if (isTaskOverdue(task)) ...[
                            const TagChip(label: 'Overdue', bg: AppColors.dangerBg, fg: AppColors.danger),
                            const SizedBox(width: 6),
                          ],
                          TagChip(label: pLabel, bg: pBg, fg: pFg),
                        ],
                      ),
                      const SizedBox(height: 12),
                      Wrap(
                        spacing: 8,
                        runSpacing: 8,
                        children: [
                          '📅 ${formatDueAt(task['dueAt'] as String?, task['timeLabel'] as String?)}',
                          '📁 ${task['category'] ?? 'Work'}',
                          '🔔 ${task['reminderBefore'] ?? '30 min before'}',
                        ].map((meta) {
                          return Container(
                            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                            decoration: BoxDecoration(color: AppColors.bg, borderRadius: BorderRadius.circular(8)),
                            child: Text(meta, style: const TextStyle(fontSize: 12, color: AppColors.textSecondary)),
                          );
                        }).toList(),
                      ),
                      const SizedBox(height: 14),
                      Text(
                        ((task['description'] as String?) ?? '').isNotEmpty
                            ? task['description'] as String
                            : 'No description added yet.',
                        style: const TextStyle(fontSize: 14, color: AppColors.textSecondary, height: 1.7),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),
                VoiceCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          const Text('Subtasks', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
                          Text('$doneSub/${subtasks.length} done', style: const TextStyle(fontSize: 12, color: AppColors.textMuted)),
                        ],
                      ),
                      const SizedBox(height: 14),
                      ClipRRect(
                        borderRadius: BorderRadius.circular(2),
                        child: LinearProgressIndicator(
                          value: subtasks.isEmpty ? 0 : doneSub / subtasks.length,
                          minHeight: 4,
                          backgroundColor: AppColors.border,
                          valueColor: const AlwaysStoppedAnimation<Color>(AppColors.success),
                        ),
                      ),
                      const SizedBox(height: 14),
                      ...subtasks.asMap().entries.map((entry) {
                        final idx = entry.key;
                        final s = entry.value;
                        final sDone = s['done'] == true;
                        return GestureDetector(
                          onTap: () {
                            final next = List<Map<String, dynamic>>.from(subtasks);
                            next[idx] = {...s, 'done': !sDone};
                            state.updateTask(task['id'] as int, {'subtasks': next});
                          },
                          child: Container(
                            padding: EdgeInsets.only(bottom: idx < subtasks.length - 1 ? 12 : 0),
                            margin: EdgeInsets.only(bottom: idx < subtasks.length - 1 ? 12 : 0),
                            decoration: BoxDecoration(
                              border: idx < subtasks.length - 1
                                  ? const Border(bottom: BorderSide(color: AppColors.border))
                                  : null,
                            ),
                            child: Row(
                              children: [
                                Container(
                                  width: 20,
                                  height: 20,
                                  decoration: BoxDecoration(
                                    borderRadius: BorderRadius.circular(6),
                                    color: sDone ? AppColors.success : Colors.transparent,
                                    border: Border.all(color: sDone ? AppColors.success : AppColors.border, width: 2),
                                  ),
                                  alignment: Alignment.center,
                                  child: sDone ? const Text('✓', style: TextStyle(color: Colors.white, fontSize: 11)) : null,
                                ),
                                const SizedBox(width: 12),
                                Expanded(
                                  child: Text(
                                    (s['title'] as String?) ?? '',
                                    style: TextStyle(
                                      fontSize: 13,
                                      fontWeight: FontWeight.w500,
                                      decoration: sDone ? TextDecoration.lineThrough : TextDecoration.none,
                                      color: sDone ? AppColors.textMuted : AppColors.text,
                                    ),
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
                const SizedBox(height: 16),
                VoiceCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('Activity', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 12),
                      ...activity.asMap().entries.map((entry) {
                        final i = entry.key;
                        final a = entry.value;
                        return Padding(
                          padding: EdgeInsets.only(bottom: i < activity.length - 1 ? 12 : 0),
                          child: Row(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Container(
                                margin: const EdgeInsets.only(top: 4),
                                width: 8,
                                height: 8,
                                decoration: const BoxDecoration(color: AppColors.primary, shape: BoxShape.circle),
                              ),
                              const SizedBox(width: 10),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text((a['text'] as String?) ?? '', style: const TextStyle(fontSize: 13, color: AppColors.text)),
                                    const SizedBox(height: 2),
                                    Text((a['time'] as String?) ?? '', style: const TextStyle(fontSize: 11, color: AppColors.textMuted)),
                                  ],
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
                Row(
                  children: [
                    Expanded(
                      child: OutlineButton(
                        label: '🗑 Delete',
                        color: AppColors.danger,
                        onPressed: () async {
                          await state.deleteTask(task['id'] as int);
                          if (context.mounted) Navigator.of(context).pop();
                        },
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      flex: 2,
                      child: PrimaryButton(
                        label: '✅ Mark Complete',
                        onPressed: () async {
                          await state.updateTask(task['id'] as int, {'done': true});
                          if (context.mounted) Navigator.of(context).pushReplacementNamed('/task-complete');
                        },
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// 16_EditTask
class EditTaskScreen extends StatefulWidget {
  const EditTaskScreen({super.key});

  @override
  State<EditTaskScreen> createState() => _EditTaskScreenState();
}

class _EditTaskScreenState extends State<EditTaskScreen> {
  final _titleCtrl = TextEditingController();
  final _dateCtrl = TextEditingController();
  final _timeCtrl = TextEditingController();
  final _notesCtrl = TextEditingController();
  DateTime? _selectedDate;
  TimeOfDay? _selectedTime;
  String _priority = 'high';
  String _error = '';
  bool _initialized = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (!_initialized) {
      final t = AppScope.of(context).selectedTask;
      _titleCtrl.text = (t?['title'] as String?) ?? 'Review Q3 Financial Report';
      final dt = parseDueAtLocal(t?['dueAt'] as String?);
      if (dt != null) {
        _selectedDate = DateTime(dt.year, dt.month, dt.day);
        _selectedTime = TimeOfDay(hour: dt.hour, minute: dt.minute);
        _dateCtrl.text = formatDateInput(_selectedDate);
        _timeCtrl.text = formatTimeDisplay(_selectedTime);
      } else {
        _dateCtrl.text = (t?['dueDate'] as String?) ?? '';
        _timeCtrl.text = (t?['dueTime'] as String?) ?? '';
      }
      _notesCtrl.text = (t?['description'] as String?) ?? '';
      _priority = (t?['priority'] as String?) ?? 'high';
      _initialized = true;
    }
  }

  @override
  void dispose() {
    _titleCtrl.dispose();
    _dateCtrl.dispose();
    _timeCtrl.dispose();
    _notesCtrl.dispose();
    super.dispose();
  }

  Future<void> _pickDate() async {
    final now = DateTime.now();
    final picked = await showDatePicker(
      context: context,
      initialDate: _selectedDate ?? now,
      firstDate: DateTime(now.year - 2),
      lastDate: DateTime(now.year + 5),
    );
    if (picked != null && mounted) {
      setState(() {
        _selectedDate = picked;
        _dateCtrl.text = formatDateInput(picked);
        _error = '';
      });
    }
  }

  Future<void> _pickTime() async {
    final picked = await showTimePicker(
      context: context,
      initialTime: _selectedTime ?? TimeOfDay.now(),
    );
    if (picked != null && mounted) {
      setState(() {
        _selectedTime = picked;
        _timeCtrl.text = formatTimeDisplay(picked);
        _error = '';
      });
    }
  }

  Future<void> _save() async {
    setState(() => _error = '');
    if (_selectedDate == null && _selectedTime != null) {
      setState(() => _error = 'Please select a date along with the time.');
      return;
    }
    final t = AppScope.of(context).selectedTask;
    final dueAt = combineLocalDateTimeToIso(_selectedDate, _selectedTime);
    try {
      if (t != null) {
        await AppScope.of(context).updateTask(t['id'] as int, {
          'title': _titleCtrl.text.trim(),
          'dueDate': formatDateInput(_selectedDate),
          'dueTime': formatTimeInput(_selectedTime),
          'dueAt': dueAt,
          'timeLabel': dueAt != null ? formatDueAt(dueAt) : 'No due date',
          'description': _notesCtrl.text.trim(),
          'priority': _priority,
        });
      }
      if (mounted) Navigator.of(context).pop();
    } on ApiException catch (e) {
      if (mounted) setState(() => _error = e.message);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          VoiceTopBar(
            title: 'Edit Task',
            right: GestureDetector(
              onTap: _save,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                decoration: BoxDecoration(color: AppColors.primary, borderRadius: BorderRadius.circular(8)),
                child: const Text('Update', style: TextStyle(color: Colors.white, fontSize: 13, fontWeight: FontWeight.w700)),
              ),
            ),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                const Text('Task Title', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 6),
                TextField(controller: _titleCtrl, decoration: voiceInputDecoration('Task title')),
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
                            onTap: _pickDate,
                            decoration: voiceInputDecoration('Select date', suffixIcon: const Icon(Icons.calendar_today, size: 18, color: AppColors.textMuted)),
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
                            onTap: _pickTime,
                            decoration: voiceInputDecoration('Select time', suffixIcon: const Icon(Icons.access_time, size: 18, color: AppColors.textMuted)),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                const Text('Priority', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 8),
                Row(
                  children: [
                    {'k': 'high', 'l': 'High', 'c': AppColors.danger},
                    {'k': 'med', 'l': 'Medium', 'c': AppColors.warning},
                    {'k': 'low', 'l': 'Low', 'c': AppColors.success},
                  ].map((p) {
                    final active = _priority == p['k'];
                    final color = p['c'] as Color;
                    return Expanded(
                      child: GestureDetector(
                        onTap: () => setState(() => _priority = p['k'] as String),
                        child: Container(
                          margin: const EdgeInsets.only(right: 8),
                          padding: const EdgeInsets.symmetric(vertical: 10),
                          decoration: BoxDecoration(
                            color: active ? color.withOpacity(0.1) : Colors.white,
                            borderRadius: BorderRadius.circular(12),
                            border: Border.all(color: active ? color : AppColors.border, width: 2),
                          ),
                          alignment: Alignment.center,
                          child: Text(p['l'] as String, style: TextStyle(color: active ? color : AppColors.textSecondary, fontWeight: FontWeight.w700, fontSize: 13)),
                        ),
                      ),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 16),
                const Text('Notes', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 6),
                TextField(controller: _notesCtrl, maxLines: 3, decoration: voiceInputDecoration('Notes')),
                const SizedBox(height: 16),
                if (_error.isNotEmpty) ...[
                  Text(_error, style: const TextStyle(color: AppColors.danger, fontSize: 13.5, fontWeight: FontWeight.w600)),
                  const SizedBox(height: 12),
                ],
                PrimaryButton(label: 'Save Changes', onPressed: _save),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// 49_TaskComplete
class TaskCompleteScreen extends StatefulWidget {
  const TaskCompleteScreen({super.key});

  @override
  State<TaskCompleteScreen> createState() => _TaskCompleteScreenState();
}

class _TaskCompleteScreenState extends State<TaskCompleteScreen> {
  int _count = 0;
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    _timer = Timer.periodic(const Duration(milliseconds: 100), (t) {
      if (_count >= 5) {
        t.cancel();
        return;
      }
      if (mounted) setState(() => _count++);
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final doneCount = state.tasks.where((t) => t['done'] == true).length;

    return Scaffold(
      backgroundColor: Colors.white,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 28, vertical: 40),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              Container(
                width: 110,
                height: 110,
                decoration: const BoxDecoration(
                  shape: BoxShape.circle,
                  gradient: LinearGradient(colors: [Color(0xFFECFDF5), Color(0xFFD1FAE5)]),
                ),
                alignment: Alignment.center,
                child: const Text('✅', style: TextStyle(fontSize: 52)),
              ),
              const SizedBox(height: 24),
              const Text('Task Completed!', style: TextStyle(fontSize: 28, fontWeight: FontWeight.w800, color: AppColors.text)),
              const SizedBox(height: 8),
              const Text(
                "Amazing work! You're building great momentum.",
                textAlign: TextAlign.center,
                style: TextStyle(fontSize: 15, color: AppColors.textSecondary, height: 1.6),
              ),
              const SizedBox(height: 32),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceEvenly,
                children: [
                  _CelebrateStat(icon: '🔥', val: '5', label: 'Day Streak'),
                  _CelebrateStat(icon: '✅', val: '${doneCount + _count}', label: 'Tasks Done'),
                  _CelebrateStat(icon: '⭐', val: '${state.profileStats['score'] ?? 82}', label: 'Your Score'),
                ],
              ),
              const SizedBox(height: 32),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 14),
                decoration: BoxDecoration(color: AppColors.primaryLight, borderRadius: BorderRadius.circular(16)),
                child: const Text(
                  "🤖 AI says: You're most productive in the mornings. Schedule your next important task before noon!",
                  textAlign: TextAlign.center,
                  style: TextStyle(fontSize: 13, color: AppColors.primary, fontWeight: FontWeight.w600),
                ),
              ),
              const SizedBox(height: 28),
              PrimaryButton(
                label: 'Back to Tasks',
                onPressed: () => Navigator.of(context).pushNamedAndRemoveUntil('/tasks', (_) => false),
              ),
              const SizedBox(height: 12),
              OutlineButton(
                label: 'Add Another Task',
                onPressed: () => Navigator.of(context).pushReplacementNamed('/create-task'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class _CelebrateStat extends StatelessWidget {
  final String icon;
  final String val;
  final String label;
  const _CelebrateStat({required this.icon, required this.val, required this.label});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text(icon, style: const TextStyle(fontSize: 24)),
        const SizedBox(height: 4),
        Text(val, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800, color: AppColors.primary)),
        Text(label, style: const TextStyle(fontSize: 11, color: AppColors.textMuted)),
      ],
    );
  }
}
