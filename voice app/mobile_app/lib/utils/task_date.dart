import 'package:flutter/material.dart';

String? combineLocalDateTimeToIso(DateTime? date, TimeOfDay? time) {
  if (date == null) return null;
  final hh = time?.hour ?? 9;
  final mm = time?.minute ?? 0;
  final local = DateTime(date.year, date.month, date.day, hh, mm);
  return local.toUtc().toIso8601String();
}

String formatDateInput(DateTime? date) {
  if (date == null) return '';
  final y = date.year.toString().padLeft(4, '0');
  final m = date.month.toString().padLeft(2, '0');
  final d = date.day.toString().padLeft(2, '0');
  return '$y-$m-$d';
}

String formatTimeInput(TimeOfDay? time) {
  if (time == null) return '';
  final h = time.hour.toString().padLeft(2, '0');
  final m = time.minute.toString().padLeft(2, '0');
  return '$h:$m';
}

String formatTimeDisplay(TimeOfDay? time) {
  if (time == null) return '';
  final hour12 = time.hourOfPeriod == 0 ? 12 : time.hourOfPeriod;
  final min = time.minute.toString().padLeft(2, '0');
  final period = time.period == DayPeriod.am ? 'AM' : 'PM';
  return '$hour12:$min $period';
}

DateTime? parseDueAtLocal(String? dueAt) {
  if (dueAt == null || dueAt.trim().isEmpty) return null;
  return DateTime.tryParse(dueAt)?.toLocal();
}

String formatDueAt(String? dueAt, [String? fallbackLabel]) {
  final dt = parseDueAtLocal(dueAt);
  if (dt == null) return (fallbackLabel != null && fallbackLabel.isNotEmpty) ? fallbackLabel : 'No due date';

  final now = DateTime.now();
  final today = DateTime(now.year, now.month, now.day);
  final target = DateTime(dt.year, dt.month, dt.day);
  final diffDays = target.difference(today).inDays;

  final timeStr = formatTimeDisplay(TimeOfDay(hour: dt.hour, minute: dt.minute));
  if (diffDays == 0) return 'Today, $timeStr';
  if (diffDays == 1) return 'Tomorrow, $timeStr';
  if (diffDays == -1) return 'Yesterday, $timeStr';

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  final dateStr = dt.year == now.year
      ? '${months[dt.month - 1]} ${dt.day}'
      : '${months[dt.month - 1]} ${dt.day}, ${dt.year}';
  return '$dateStr, $timeStr';
}

bool isTaskOverdue(Map<String, dynamic> task) {
  if (task['done'] == true) return false;
  final dt = parseDueAtLocal(task['dueAt'] as String?);
  if (dt == null) return false;
  return dt.isBefore(DateTime.now());
}

bool isTaskDueToday(Map<String, dynamic> task) {
  final dt = parseDueAtLocal(task['dueAt'] as String?);
  if (dt == null) {
    return ((task['timeLabel'] as String?) ?? '').toLowerCase().contains('today');
  }
  final now = DateTime.now();
  return dt.year == now.year && dt.month == now.month && dt.day == now.day;
}

bool isTaskUpcoming(Map<String, dynamic> task) {
  if (task['done'] == true) return false;
  final dt = parseDueAtLocal(task['dueAt'] as String?);
  if (dt == null) {
    return !((task['timeLabel'] as String?) ?? '').toLowerCase().contains('today');
  }
  return !isTaskDueToday(task) && !dt.isBefore(DateTime.now());
}

List<Map<String, dynamic>> sortTasksChronologically(List<Map<String, dynamic>> list) {
  final copy = List<Map<String, dynamic>>.from(list);
  copy.sort((a, b) {
    final aDone = a['done'] == true;
    final bDone = b['done'] == true;
    if (aDone != bDone) return aDone ? 1 : -1;
    final aDt = parseDueAtLocal(a['dueAt'] as String?);
    final bDt = parseDueAtLocal(b['dueAt'] as String?);
    if (aDt != null && bDt != null) {
      final cmp = aDt.compareTo(bDt);
      if (cmp != 0) return cmp;
    } else if (aDt != null) {
      return -1;
    } else if (bDt != null) {
      return 1;
    }
    return ((b['id'] as num?)?.toInt() ?? 0).compareTo((a['id'] as num?)?.toInt() ?? 0);
  });
  return copy;
}
