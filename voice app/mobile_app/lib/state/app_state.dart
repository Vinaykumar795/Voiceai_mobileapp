import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../services/alarm_service.dart';
import '../services/api_client.dart';

class AppState extends ChangeNotifier {
  static const _tokenKey = 'voiceai.token';
  final ApiClient _api = ApiClient();

  String? _token;
  Map<String, dynamic>? _user;
  bool _loading = true;
  bool _offlineMode = false;

  Map<String, dynamic> profile = {
    'firstName': 'John',
    'lastName': 'Doe',
    'email': 'john@example.com',
    'phone': '+1 (555) 000-1234',
    'jobTitle': 'Product Manager',
    'company': 'Acme Corp',
    'bio': 'Passionate about productivity and building great products.',
    'roleTag': 'Manager',
    'avatarEmoji': '😊',
    'plan': 'Free Plan',
  };
  Map<String, dynamic> profileStats = {'tasks': 6, 'projects': 4, 'score': 82, 'streak': 20};
  Map<String, dynamic> preferences = {
    'theme': 'light',
    'accent': '#6C63FF',
    'fontSize': 'medium',
    'compactMode': false,
    'animations': true,
    'highContrast': false,
    'notifications': <String, dynamic>{
      'taskReminders': true,
      'aiInsights': true,
      'teamUpdates': true,
      'weeklyReport': false,
      'sound': true,
      'vibration': true,
    },
    'privacy': <String, dynamic>{
      'analytics': true,
      'aiLearning': true,
      'shareData': false,
    },
    'permissions': <String, dynamic>{
      'mic': false,
      'notif': false,
      'cal': false,
    },
    'integrations': <String, dynamic>{
      'google': true,
      'calendar': true,
      'slack': false,
      'notion': false,
      'trello': false,
      'github': false,
    },
  };

  List<Map<String, dynamic>> tasks = [];
  List<Map<String, dynamic>> projects = [];
  List<Map<String, dynamic>> goals = [];
  List<Map<String, dynamic>> habits = [];
  List<Map<String, dynamic>> reminders = [];
  List<Map<String, dynamic>> teamMembers = [];
  List<Map<String, dynamic>> teamInvites = [];
  List<Map<String, dynamic>> notifications = [];
  Map<String, dynamic> dashboard = {};

  int? selectedTaskId;
  int? selectedProjectId;
  Map<String, dynamic>? selectedMember;

  Map<String, dynamic>? get user => _user;
  String? get token => _token;
  bool get loading => _loading;
  bool get isAuthenticated => _user != null && _token != null;
  bool get offlineMode => _offlineMode;

  Color get accentColor {
    final hex = (preferences['accent'] as String?) ?? '#6C63FF';
    final clean = hex.replaceFirst('#', '');
    if (clean.length == 6) {
      return Color(int.parse('FF$clean', radix: 16));
    }
    return const Color(0xFF6C63FF);
  }

  bool get isDark => preferences['theme'] == 'dark';

  Map<String, dynamic>? get selectedTask {
    if (selectedTaskId != null) {
      for (final t in tasks) {
        if (t['id'] == selectedTaskId) return t;
      }
    }
    return tasks.isNotEmpty ? tasks.first : null;
  }

  Map<String, dynamic>? get selectedProject {
    if (selectedProjectId != null) {
      for (final p in projects) {
        if (p['id'] == selectedProjectId) return p;
      }
    }
    return projects.isNotEmpty ? projects.first : null;
  }

  Future<void> restoreSession() async {
    _loading = true;
    notifyListeners();
    try {
      final prefs = await SharedPreferences.getInstance();
      final saved = prefs.getString(_tokenKey);
      if (saved == null || saved.isEmpty) {
        _loading = false;
        notifyListeners();
        return;
      }
      _token = saved;
      final res = await _api.request('/auth/me', token: saved);
      _user = Map<String, dynamic>.from(res['user'] as Map);
      await refreshAll();
    } on ApiException catch (e) {
      if (e.status == 401) {
        await _clearToken();
      }
    } catch (_) {
    } finally {
      _loading = false;
      notifyListeners();
    }
  }

  Future<void> _saveToken(String token, Map<String, dynamic> user) async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setString(_tokenKey, token);
    _token = token;
    _user = user;
    _offlineMode = false;
    notifyListeners();
  }

  Future<void> _clearToken() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.remove(_tokenKey);
    _token = null;
    _user = null;
  }

  Future<Map<String, dynamic>> register({
    required String firstName,
    required String lastName,
    required String email,
    required String password,
  }) {
    return _api.request(
      '/auth/register',
      method: 'POST',
      body: {
        'firstName': firstName,
        'lastName': lastName,
        'email': email,
        'password': password,
      },
    );
  }

  Future<void> login(String email, String password) async {
    final res = await _api.request(
      '/auth/login',
      method: 'POST',
      body: {'email': email, 'password': password},
    );
    await _saveToken(
      res['token'] as String,
      Map<String, dynamic>.from(res['user'] as Map),
    );
    await refreshAll();
  }

  Future<void> verifyCode(String email, String code) async {
    final res = await _api.request(
      '/auth/verify',
      method: 'POST',
      body: {'email': email, 'code': code},
    );
    await _saveToken(
      res['token'] as String,
      Map<String, dynamic>.from(res['user'] as Map),
    );
    await refreshAll();
  }

  Future<Map<String, dynamic>> resendCode(String email) {
    return _api.request(
      '/auth/resend',
      method: 'POST',
      body: {'email': email},
    );
  }

  Future<void> logout() async {
    final t = _token;
    await _clearToken();
    tasks = [];
    projects = [];
    goals = [];
    habits = [];
    reminders = [];
    teamMembers = [];
    teamInvites = [];
    notifications = [];
    AlarmService.instance.cancelAllScheduled();
    notifyListeners();
    if (t != null) {
      try {
        await _api.request('/auth/logout', method: 'POST', token: t);
      } catch (_) {}
    }
  }

  void enterOfflineMode() {
    _offlineMode = true;
    notifyListeners();
  }

  Future<void> refreshAll() async {
    if (_token == null) return;
    final results = await Future.wait([
      _api.request('/profile', token: _token),
      _api.request('/preferences', token: _token),
      _api.request('/tasks', token: _token),
      _api.request('/projects', token: _token),
      _api.request('/goals', token: _token),
      _api.request('/habits', token: _token),
      _api.request('/reminders', token: _token),
      _api.request('/team', token: _token),
      _api.request('/notifications', token: _token),
      _api.request('/dashboard', token: _token),
    ]);

    profile = Map<String, dynamic>.from(results[0]['profile'] as Map);
    profileStats = Map<String, dynamic>.from(results[0]['stats'] as Map);
    preferences = Map<String, dynamic>.from(results[1]['preferences'] as Map);
    tasks = _listOfMaps(results[2]['tasks']);
    projects = _listOfMaps(results[3]['projects']);
    goals = _listOfMaps(results[4]['goals']);
    habits = _listOfMaps(results[5]['habits']);
    reminders = _listOfMaps(results[6]['reminders']);
    teamMembers = _listOfMaps(results[7]['members']);
    teamInvites = _listOfMaps(results[7]['invites']);
    notifications = _listOfMaps(results[8]['notifications']);
    dashboard = results[9];
    _syncAlarms();
    notifyListeners();
  }

  void _syncAlarms() {
    AlarmService.instance.syncFromWorkspace(
      tasks: tasks,
      reminders: reminders,
      notifPrefs: preferences,
    );
  }

  List<Map<String, dynamic>> _listOfMaps(dynamic raw) {
    if (raw is! List) return [];
    return raw.map((e) => Map<String, dynamic>.from(e as Map)).toList();
  }

  Future<void> updateProfile(Map<String, dynamic> patch) async {
    profile = {...profile, ...patch};
    notifyListeners();
    if (_token == null) return;
    final res = await _api.request('/profile', method: 'PUT', body: patch, token: _token);
    profile = Map<String, dynamic>.from(res['profile'] as Map);
    _user = {
      'email': profile['email'],
      'firstName': profile['firstName'],
      'lastName': profile['lastName'],
    };
    notifyListeners();
  }

  Future<void> updatePreferences(Map<String, dynamic> patch) async {
    preferences = {...preferences, ...patch};
    notifyListeners();
    if (_token == null) return;
    final res = await _api.request('/preferences', method: 'PUT', body: patch, token: _token);
    preferences = Map<String, dynamic>.from(res['preferences'] as Map);
    _syncAlarms();
    notifyListeners();
  }

  Future<Map<String, dynamic>> createTask(Map<String, dynamic> payload) async {
    final res = await _api.request('/tasks', method: 'POST', body: payload, token: _token);
    final task = Map<String, dynamic>.from(res['task'] as Map);
    tasks = [task, ...tasks];
    selectedTaskId = task['id'] as int?;
    await refreshDashboardOnly();
    _syncAlarms();
    notifyListeners();
    return task;
  }

  Future<void> updateTask(int id, Map<String, dynamic> patch) async {
    final res = await _api.request('/tasks/$id', method: 'PUT', body: patch, token: _token);
    final updated = Map<String, dynamic>.from(res['task'] as Map);
    tasks = tasks.map((t) => t['id'] == id ? updated : t).toList();
    await refreshDashboardOnly();
    _syncAlarms();
    notifyListeners();
  }

  Future<void> deleteTask(int id) async {
    await _api.request('/tasks/$id', method: 'DELETE', token: _token);
    tasks = tasks.where((t) => t['id'] != id).toList();
    if (selectedTaskId == id) selectedTaskId = tasks.isNotEmpty ? tasks.first['id'] as int? : null;
    await refreshDashboardOnly();
    _syncAlarms();
    notifyListeners();
  }

  Future<void> createProject(Map<String, dynamic> payload) async {
    final res = await _api.request('/projects', method: 'POST', body: payload, token: _token);
    final project = Map<String, dynamic>.from(res['project'] as Map);
    projects = [project, ...projects];
    notifyListeners();
  }

  Future<void> createGoal(Map<String, dynamic> payload) async {
    final res = await _api.request('/goals', method: 'POST', body: payload, token: _token);
    final goal = Map<String, dynamic>.from(res['goal'] as Map);
    goals = [goal, ...goals];
    notifyListeners();
  }

  Future<void> toggleHabitDay(int habitId, int dayIndex) async {
    final target = habits.firstWhere((h) => h['id'] == habitId);
    final done = List<bool>.from(target['done'] as List);
    done[dayIndex] = !done[dayIndex];
    target['done'] = done;
    notifyListeners();
    if (_token == null) return;
    final res = await _api.request('/habits/$habitId', method: 'PUT', body: {'done': done}, token: _token);
    final updated = Map<String, dynamic>.from(res['habit'] as Map);
    habits = habits.map((h) => h['id'] == habitId ? updated : h).toList();
    notifyListeners();
  }

  Future<void> createHabit(String title) async {
    final res = await _api.request('/habits', method: 'POST', body: {'title': title, 'emoji': '✨'}, token: _token);
    habits = [...habits, Map<String, dynamic>.from(res['habit'] as Map)];
    notifyListeners();
  }

  Future<void> toggleReminder(int id) async {
    final idx = reminders.indexWhere((r) => r['id'] == id);
    if (idx == -1) return;
    final nextOn = !(reminders[idx]['on'] == true);
    reminders[idx] = {...reminders[idx], 'on': nextOn};
    notifyListeners();
    if (_token == null) return;
    final res = await _api.request('/reminders/$id', method: 'PUT', body: {'on': nextOn}, token: _token);
    reminders[idx] = Map<String, dynamic>.from(res['reminder'] as Map);
    _syncAlarms();
    notifyListeners();
  }

  Future<void> createReminder(Map<String, dynamic> payload) async {
    final res = await _api.request('/reminders', method: 'POST', body: payload, token: _token);
    reminders = [Map<String, dynamic>.from(res['reminder'] as Map), ...reminders];
    _syncAlarms();
    notifyListeners();
  }

  Future<void> inviteTeamMember(String email, String role) async {
    final res = await _api.request('/team/invite', method: 'POST', body: {'email': email, 'role': role}, token: _token);
    teamInvites = [Map<String, dynamic>.from(res['invite'] as Map), ...teamInvites];
    notifyListeners();
  }

  Future<void> clearNotifications() async {
    notifications = [];
    AlarmService.instance.cancelAllScheduled();
    notifyListeners();
    if (_token != null) {
      await _api.request('/notifications/clear', method: 'POST', token: _token);
    }
  }

  Future<List<Map<String, dynamic>>> search(String q) async {
    if (_token == null || q.trim().isEmpty) return [];
    final res = await _api.request('/search?q=${Uri.encodeQueryComponent(q)}', token: _token);
    return _listOfMaps(res['results']);
  }

  Future<String> sendAiChat(String message, List<Map<String, String>> history) async {
    final res = await _api.request(
      '/ai/chat',
      method: 'POST',
      body: {'message': message, 'history': history},
      token: _token,
    );
    await refreshAll();
    return (res['reply'] as String?) ?? "I'm here to help!";
  }

  Future<void> refreshDashboardOnly() async {
    if (_token == null) return;
    try {
      dashboard = await _api.request('/dashboard', token: _token);
    } catch (_) {}
  }
}
