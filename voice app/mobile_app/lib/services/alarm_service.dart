import 'dart:io' show Platform;
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:timezone/data/latest_all.dart' as tz_data;
import 'package:timezone/timezone.dart' as tz;

class AlarmService {
  AlarmService._();
  static final AlarmService instance = AlarmService._();

  static const String _alarmChannelId = 'voiceai_task_alarm_v1';
  static const String _alarmChannelName = 'Task Reminder Alarms';
  static const String _alarmChannelDesc = 'Audible alarms for scheduled task and reminder notifications';

  static const String _silentChannelId = 'voiceai_task_silent_v1';
  static const String _silentChannelName = 'Task Reminders (Silent)';

  final FlutterLocalNotificationsPlugin _plugin = FlutterLocalNotificationsPlugin();
  bool _initialized = false;
  final Set<int> _scheduledIds = <int>{};

  Future<void> init() async {
    if (_initialized || kIsWeb || !Platform.isAndroid) return;
    try {
      tz_data.initializeTimeZones();
      const androidInit = AndroidInitializationSettings('@mipmap/ic_launcher');
      const initSettings = InitializationSettings(android: androidInit);
      await _plugin.initialize(initSettings);

      final androidPlugin = _plugin.resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>();
      if (androidPlugin != null) {
        await androidPlugin.createNotificationChannel(
          const AndroidNotificationChannel(
            _alarmChannelId,
            _alarmChannelName,
            description: _alarmChannelDesc,
            importance: Importance.max,
            playSound: true,
            sound: RawResourceAndroidNotificationSound('task_alarm'),
            audioAttributesUsage: AudioAttributesUsage.alarm,
            enableVibration: true,
          ),
        );
        await androidPlugin.createNotificationChannel(
          const AndroidNotificationChannel(
            _silentChannelId,
            _silentChannelName,
            description: 'Silent task reminders when sound is disabled',
            importance: Importance.high,
            playSound: false,
          ),
        );
        await androidPlugin.requestNotificationsPermission();
        await androidPlugin.requestExactAlarmsPermission();
      }
      _initialized = true;
    } catch (_) {
      // Safe no-op in unsupported/test environments
    }
  }

  NotificationDetails _details({required bool soundEnabled, required bool vibrationEnabled}) {
    final android = AndroidNotificationDetails(
      soundEnabled ? _alarmChannelId : _silentChannelId,
      soundEnabled ? _alarmChannelName : _silentChannelName,
      channelDescription: _alarmChannelDesc,
      importance: Importance.max,
      priority: Priority.max,
      playSound: soundEnabled,
      sound: soundEnabled ? const RawResourceAndroidNotificationSound('task_alarm') : null,
      audioAttributesUsage: AudioAttributesUsage.alarm,
      category: AndroidNotificationCategory.alarm,
      visibility: NotificationVisibility.public,
      enableVibration: vibrationEnabled,
      fullScreenIntent: false,
      autoCancel: true,
    );
    return NotificationDetails(android: android);
  }

  Future<void> scheduleAlarm({
    required int id,
    required String title,
    required String body,
    required DateTime scheduledAt,
    bool soundEnabled = true,
    bool vibrationEnabled = true,
  }) async {
    await init();
    if (!_initialized) return;

    await _plugin.cancel(id);
    final when = tz.TZDateTime.from(scheduledAt.toUtc(), tz.UTC);
    if (!when.isAfter(tz.TZDateTime.now(tz.UTC))) return;

    final details = _details(soundEnabled: soundEnabled, vibrationEnabled: vibrationEnabled);
    try {
      await _plugin.zonedSchedule(
        id,
        title,
        body,
        when,
        details,
        androidScheduleMode: AndroidScheduleMode.exactAllowWhileIdle,
        uiLocalNotificationDateInterpretation: UILocalNotificationDateInterpretation.absoluteTime,
      );
    } catch (_) {
      await _plugin.zonedSchedule(
        id,
        title,
        body,
        when,
        details,
        androidScheduleMode: AndroidScheduleMode.inexactAllowWhileIdle,
        uiLocalNotificationDateInterpretation: UILocalNotificationDateInterpretation.absoluteTime,
      );
    }
    _scheduledIds.add(id);
  }

  Future<void> scheduleTestAlarmInSeconds(
    int seconds, {
    String title = '⏰ Task Reminder Alarm',
    String body = 'Your scheduled task reminder is due now.',
    bool soundEnabled = true,
  }) {
    return scheduleAlarm(
      id: 99001,
      title: title,
      body: body,
      scheduledAt: DateTime.now().add(Duration(seconds: seconds)),
      soundEnabled: soundEnabled,
    );
  }

  Future<void> cancelAllScheduled() async {
    if (!_initialized) return;
    for (final id in _scheduledIds.toList()) {
      await _plugin.cancel(id);
    }
    _scheduledIds.clear();
  }

  Future<void> syncFromWorkspace({
    required List<Map<String, dynamic>> tasks,
    required List<Map<String, dynamic>> reminders,
    required Map<String, dynamic> notifPrefs,
  }) async {
    await init();
    if (!_initialized) return;

    await cancelAllScheduled();

    final enabled = notifPrefs['taskReminders'] != false;
    if (!enabled) return;
    final soundEnabled = notifPrefs['sound'] != false;
    final vibrationEnabled = notifPrefs['vibration'] != false;
    final now = DateTime.now();

    for (final t in tasks) {
      if (t['done'] == true) continue;
      final id = (t['id'] as num?)?.toInt();
      final dueStr = t['dueAt'] as String?;
      if (id == null || dueStr == null || dueStr.isEmpty) continue;
      final dueLocal = DateTime.tryParse(dueStr)?.toLocal();
      if (dueLocal == null) continue;

      final remBefore = ((t['reminderBefore'] as String?) ?? '').toLowerCase();
      Duration offset = Duration.zero;
      if (remBefore.contains('30 min')) offset = const Duration(minutes: 30);
      if (remBefore.contains('15 min')) offset = const Duration(minutes: 15);
      if (remBefore.contains('5 min')) offset = const Duration(minutes: 5);
      if (remBefore.contains('1 hour')) offset = const Duration(hours: 1);

      var fireAt = dueLocal.subtract(offset);
      if (!fireAt.isAfter(now) && dueLocal.isAfter(now)) {
        fireAt = dueLocal;
      }
      if (!fireAt.isAfter(now)) continue;

      await scheduleAlarm(
        id: 10000 + id,
        title: '⏰ Task Reminder: ${t['title'] ?? 'Task'}',
        body: 'Due ${t['timeLabel'] ?? ''}',
        scheduledAt: fireAt,
        soundEnabled: soundEnabled,
        vibrationEnabled: vibrationEnabled,
      );
    }

    for (final r in reminders) {
      if (r['on'] != true) continue;
      final id = (r['id'] as num?)?.toInt();
      if (id == null) continue;
      final fireAt = _parseReminderDateTime(r['date'] as String?, r['time'] as String?);
      if (fireAt == null || !fireAt.isAfter(now)) continue;

      await scheduleAlarm(
        id: 20000 + id,
        title: '🔔 Reminder: ${r['title'] ?? 'Reminder'}',
        body: '${r['time'] ?? ''} · ${r['date'] ?? ''}',
        scheduledAt: fireAt,
        soundEnabled: soundEnabled,
        vibrationEnabled: vibrationEnabled,
      );
    }
  }

  DateTime? _parseReminderDateTime(String? dateStr, String? timeStr) {
    if (timeStr == null || timeStr.trim().isEmpty) return null;
    final now = DateTime.now();
    DateTime baseDate = DateTime(now.year, now.month, now.day);

    final dClean = (dateStr ?? '').trim();
    if (RegExp(r'^\d{4}-\d{2}-\d{2}$').hasMatch(dClean)) {
      final parsed = DateTime.tryParse(dClean);
      if (parsed != null) baseDate = DateTime(parsed.year, parsed.month, parsed.day);
    } else if (dClean.toLowerCase() == 'tomorrow') {
      baseDate = baseDate.add(const Duration(days: 1));
    }

    final tClean = timeStr.trim();
    int? hour;
    int? minute;

    final m12 = RegExp(r'^(\d{1,2}):(\d{2})\s*(AM|PM)$', caseSensitive: false).firstMatch(tClean);
    if (m12 != null) {
      var h = int.parse(m12.group(1)!);
      final min = int.parse(m12.group(2)!);
      final ampm = m12.group(3)!.toUpperCase();
      if (ampm == 'PM' && h < 12) h += 12;
      if (ampm == 'AM' && h == 12) h = 0;
      hour = h;
      minute = min;
    } else {
      final m24 = RegExp(r'^(\d{1,2}):(\d{2})$').firstMatch(tClean);
      if (m24 != null) {
        hour = int.parse(m24.group(1)!);
        minute = int.parse(m24.group(2)!);
      }
    }
    if (hour == null || minute == null) return null;
    return DateTime(baseDate.year, baseDate.month, baseDate.day, hour, minute);
  }
}
