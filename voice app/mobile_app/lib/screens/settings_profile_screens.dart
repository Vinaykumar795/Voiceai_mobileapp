import 'package:flutter/material.dart';
import '../state/app_scope.dart';
import '../theme/app_theme.dart';
import '../widgets/common_widgets.dart';
import '../widgets/top_bar.dart';

// 37_SettingsScreen
class SettingsScreen extends StatelessWidget {
  const SettingsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final p = state.profile;
    final fullName = '${p['firstName'] ?? 'John'} ${p['lastName'] ?? 'Doe'}'.trim();
    final email = (p['email'] as String?) ?? 'john@example.com';
    final plan = (p['plan'] as String?) ?? 'Free Plan';

    final sections = [
      {
        'title': 'Account',
        'items': [
          {'icon': '👤', 'label': 'Profile', 'path': '/profile'},
          {'icon': '🎨', 'label': 'Appearance', 'path': '/appearance'},
          {'icon': '💎', 'label': 'Premium', 'path': '/premium', 'badge': 'PRO'},
        ],
      },
      {
        'title': 'Preferences',
        'items': [
          {'icon': '🔔', 'label': 'Notifications', 'path': '/notification-settings'},
          {'icon': '🔐', 'label': 'Privacy', 'path': '/privacy'},
          {'icon': '🛡️', 'label': 'Security', 'path': '/security'},
        ],
      },
      {
        'title': 'More',
        'items': [
          {'icon': '🔗', 'label': 'Integrations', 'path': '/integrations'},
          {'icon': '❓', 'label': 'Help & Support', 'path': '/help'},
          {'icon': 'ℹ️', 'label': 'About', 'path': '/about'},
        ],
      },
    ];

    return ListView(
      padding: EdgeInsets.zero,
      children: [
        Container(
          padding: EdgeInsets.fromLTRB(20, MediaQuery.of(context).padding.top + 20, 20, 16),
          color: Colors.white,
          child: const Text('Settings', style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800)),
        ),
        Padding(
          padding: const EdgeInsets.fromLTRB(20, 0, 20, 24),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              GestureDetector(
                onTap: () => Navigator.of(context).pushNamed('/profile'),
                child: Container(
                  margin: const EdgeInsets.symmetric(vertical: 16),
                  padding: const EdgeInsets.all(20),
                  decoration: BoxDecoration(gradient: AppColors.primaryGradient, borderRadius: BorderRadius.circular(20)),
                  child: Row(
                    children: [
                      Container(
                        width: 56,
                        height: 56,
                        decoration: BoxDecoration(color: Colors.white.withOpacity(0.25), borderRadius: BorderRadius.circular(16)),
                        alignment: Alignment.center,
                        child: Text((p['avatarEmoji'] as String?) ?? '😊', style: const TextStyle(fontSize: 24)),
                      ),
                      const SizedBox(width: 14),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(fullName, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.w800, fontSize: 16)),
                            Text('$email · $plan', style: TextStyle(color: Colors.white.withOpacity(0.75), fontSize: 12)),
                          ],
                        ),
                      ),
                      Text('›', style: TextStyle(color: Colors.white.withOpacity(0.75), fontSize: 20)),
                    ],
                  ),
                ),
              ),
              ...sections.map((sec) {
                final items = sec['items'] as List<Map<String, String>>;
                return Padding(
                  padding: const EdgeInsets.only(bottom: 20),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        (sec['title'] as String).toUpperCase(),
                        style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppColors.textMuted, letterSpacing: 0.5),
                      ),
                      const SizedBox(height: 8),
                      VoiceCard(
                        padding: EdgeInsets.zero,
                        child: Column(
                          children: items.asMap().entries.map((e) {
                            final item = e.value;
                            return InkWell(
                              onTap: () => Navigator.of(context).pushNamed(item['path']!),
                              child: Container(
                                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                                decoration: BoxDecoration(
                                  border: e.key < items.length - 1 ? const Border(bottom: BorderSide(color: AppColors.border)) : null,
                                ),
                                child: Row(
                                  children: [
                                    Text(item['icon']!, style: const TextStyle(fontSize: 20)),
                                    const SizedBox(width: 14),
                                    Expanded(child: Text(item['label']!, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w500))),
                                    if (item['badge'] != null) ...[
                                      TagChip(label: item['badge']!),
                                      const SizedBox(width: 8),
                                    ],
                                    const Text('›', style: TextStyle(color: AppColors.textMuted, fontSize: 18)),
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
              }),
              GestureDetector(
                onTap: () async {
                  await state.logout();
                  if (context.mounted) Navigator.of(context).pushNamedAndRemoveUntil('/login', (_) => false);
                },
                child: Container(
                  width: double.infinity,
                  padding: const EdgeInsets.symmetric(vertical: 13),
                  decoration: BoxDecoration(
                    color: AppColors.dangerBg,
                    borderRadius: BorderRadius.circular(14),
                    border: Border.all(color: AppColors.danger, width: 1.5),
                  ),
                  alignment: Alignment.center,
                  child: const Text('Sign Out', style: TextStyle(color: AppColors.danger, fontWeight: FontWeight.w700, fontSize: 14)),
                ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}

// 38_ProfileScreen
class ProfileScreen extends StatelessWidget {
  const ProfileScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final p = state.profile;
    final st = state.profileStats;
    final fullName = '${p['firstName'] ?? 'John'} ${p['lastName'] ?? 'Doe'}'.trim();
    final email = (p['email'] as String?) ?? 'john@example.com';

    const menu = [
      {'icon': '✏️', 'label': 'Edit Profile', 'path': '/edit-profile'},
      {'icon': '🎯', 'label': 'My Goals', 'path': '/goals'},
      {'icon': '📊', 'label': 'Analytics', 'path': '/analytics'},
      {'icon': '🔗', 'label': 'Integrations', 'path': '/integrations'},
      {'icon': '💎', 'label': 'Go Premium', 'path': '/premium'},
    ];

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          VoiceTopBar(
            title: 'Profile',
            right: GestureDetector(
              onTap: () => Navigator.of(context).pushNamed('/edit-profile'),
              child: const Text('Edit', style: TextStyle(color: AppColors.primary, fontWeight: FontWeight.w700, fontSize: 13)),
            ),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 32),
              children: [
                Container(
                  padding: const EdgeInsets.fromLTRB(20, 28, 20, 48),
                  decoration: const BoxDecoration(gradient: AppColors.primaryGradient),
                  child: Column(
                    children: [
                      Container(
                        width: 84,
                        height: 84,
                        decoration: BoxDecoration(
                          color: Colors.white.withOpacity(0.25),
                          shape: BoxShape.circle,
                          border: Border.all(color: Colors.white.withOpacity(0.5), width: 3),
                        ),
                        alignment: Alignment.center,
                        child: Text((p['avatarEmoji'] as String?) ?? '😊', style: const TextStyle(fontSize: 36)),
                      ),
                      const SizedBox(height: 12),
                      Text(fullName, style: const TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.w800)),
                      const SizedBox(height: 4),
                      Text(email, style: TextStyle(color: Colors.white.withOpacity(0.75), fontSize: 13)),
                      const SizedBox(height: 8),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 4),
                        decoration: BoxDecoration(color: Colors.white.withOpacity(0.2), borderRadius: BorderRadius.circular(20)),
                        child: Text((p['plan'] as String?) ?? 'Free Plan', style: const TextStyle(color: Colors.white, fontSize: 12, fontWeight: FontWeight.w600)),
                      ),
                    ],
                  ),
                ),
                Transform.translate(
                  offset: const Offset(0, -24),
                  child: Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 20),
                    child: Column(
                      children: [
                        VoiceCard(
                          padding: const EdgeInsets.all(20),
                          child: Row(
                            mainAxisAlignment: MainAxisAlignment.spaceAround,
                            children: [
                              ['${st['tasks'] ?? 48}', 'Tasks'],
                              ['${st['projects'] ?? 12}', 'Projects'],
                              ['${st['score'] ?? 82}', 'Score'],
                              ['${st['streak'] ?? 20}', 'Streak'],
                            ].map((s) => Column(
                                  children: [
                                    Text(s[0], style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800, color: AppColors.primary)),
                                    Text(s[1], style: const TextStyle(fontSize: 11, color: AppColors.textMuted)),
                                  ],
                                )).toList(),
                          ),
                        ),
                        const SizedBox(height: 16),
                        VoiceCard(
                          padding: EdgeInsets.zero,
                          child: Column(
                            children: menu.asMap().entries.map((e) {
                              final m = e.value;
                              return InkWell(
                                onTap: () => Navigator.of(context).pushNamed(m['path']!),
                                child: Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                                  decoration: BoxDecoration(
                                    border: e.key < menu.length - 1 ? const Border(bottom: BorderSide(color: AppColors.border)) : null,
                                  ),
                                  child: Row(
                                    children: [
                                      Text(m['icon']!, style: const TextStyle(fontSize: 20)),
                                      const SizedBox(width: 14),
                                      Expanded(child: Text(m['label']!, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w500))),
                                      const Text('›', style: TextStyle(color: AppColors.textMuted, fontSize: 18)),
                                    ],
                                  ),
                                ),
                              );
                            }).toList(),
                          ),
                        ),
                        const SizedBox(height: 16),
                        GestureDetector(
                          onTap: () async {
                            await state.logout();
                            if (context.mounted) Navigator.of(context).pushNamedAndRemoveUntil('/login', (_) => false);
                          },
                          child: Container(
                            width: double.infinity,
                            padding: const EdgeInsets.symmetric(vertical: 13),
                            decoration: BoxDecoration(
                              color: AppColors.dangerBg,
                              borderRadius: BorderRadius.circular(14),
                              border: Border.all(color: AppColors.danger, width: 1.5),
                            ),
                            alignment: Alignment.center,
                            child: const Text('Sign Out', style: TextStyle(color: AppColors.danger, fontWeight: FontWeight.w700, fontSize: 14)),
                          ),
                        ),
                      ],
                    ),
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

// 39_EditProfile
class EditProfileScreen extends StatefulWidget {
  const EditProfileScreen({super.key});

  @override
  State<EditProfileScreen> createState() => _EditProfileScreenState();
}

class _EditProfileScreenState extends State<EditProfileScreen> {
  final _firstCtrl = TextEditingController();
  final _lastCtrl = TextEditingController();
  final _emailCtrl = TextEditingController();
  final _phoneCtrl = TextEditingController();
  final _jobCtrl = TextEditingController();
  final _companyCtrl = TextEditingController();
  final _bioCtrl = TextEditingController();
  bool _initialized = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (!_initialized) {
      final p = AppScope.of(context).profile;
      _firstCtrl.text = (p['firstName'] as String?) ?? 'John';
      _lastCtrl.text = (p['lastName'] as String?) ?? 'Doe';
      _emailCtrl.text = (p['email'] as String?) ?? 'john@example.com';
      _phoneCtrl.text = (p['phone'] as String?) ?? '+1 (555) 000-1234';
      _jobCtrl.text = (p['jobTitle'] as String?) ?? 'Product Manager';
      _companyCtrl.text = (p['company'] as String?) ?? 'Acme Corp';
      _bioCtrl.text = (p['bio'] as String?) ?? 'Passionate about productivity and building great products.';
      _initialized = true;
    }
  }

  @override
  void dispose() {
    _firstCtrl.dispose();
    _lastCtrl.dispose();
    _emailCtrl.dispose();
    _phoneCtrl.dispose();
    _jobCtrl.dispose();
    _companyCtrl.dispose();
    _bioCtrl.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    await AppScope.of(context).updateProfile({
      'firstName': _firstCtrl.text.trim(),
      'lastName': _lastCtrl.text.trim(),
      'phone': _phoneCtrl.text.trim(),
      'jobTitle': _jobCtrl.text.trim(),
      'company': _companyCtrl.text.trim(),
      'bio': _bioCtrl.text.trim(),
    });
    if (mounted) Navigator.of(context).pop();
  }

  @override
  Widget build(BuildContext context) {
    final fields = [
      ['First Name', _firstCtrl, false],
      ['Last Name', _lastCtrl, false],
      ['Email', _emailCtrl, true],
      ['Phone', _phoneCtrl, false],
      ['Job Title', _jobCtrl, false],
      ['Company', _companyCtrl, false],
    ];

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          VoiceTopBar(
            title: 'Edit Profile',
            right: GestureDetector(
              onTap: _save,
              child: Container(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                decoration: BoxDecoration(color: AppColors.primary, borderRadius: BorderRadius.circular(8)),
                child: const Text('Save', style: TextStyle(color: Colors.white, fontSize: 13, fontWeight: FontWeight.w700)),
              ),
            ),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                Center(
                  child: Stack(
                    children: [
                      Container(
                        width: 84,
                        height: 84,
                        decoration: const BoxDecoration(shape: BoxShape.circle, gradient: AppColors.primaryGradient),
                        alignment: Alignment.center,
                        child: const Text('😊', style: TextStyle(fontSize: 36)),
                      ),
                      Positioned(
                        bottom: 0,
                        right: 0,
                        child: Container(
                          width: 28,
                          height: 28,
                          decoration: BoxDecoration(
                            color: AppColors.primary,
                            shape: BoxShape.circle,
                            border: Border.all(color: Colors.white, width: 2),
                          ),
                          alignment: Alignment.center,
                          child: const Text('+', style: TextStyle(color: Colors.white, fontSize: 13)),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 18),
                ...fields.map((f) {
                  final label = f[0] as String;
                  final ctrl = f[1] as TextEditingController;
                  final ro = f[2] as bool;
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 16),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(label, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                        const SizedBox(height: 6),
                        TextField(controller: ctrl, readOnly: ro, decoration: voiceInputDecoration(label)),
                      ],
                    ),
                  );
                }),
                const Text('Bio', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 6),
                TextField(controller: _bioCtrl, maxLines: 3, decoration: voiceInputDecoration('Bio')),
                const SizedBox(height: 20),
                PrimaryButton(label: 'Save Changes', onPressed: _save),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// 40_AppearanceScreen
class AppearanceScreen extends StatefulWidget {
  const AppearanceScreen({super.key});

  @override
  State<AppearanceScreen> createState() => _AppearanceScreenState();
}

class _AppearanceScreenState extends State<AppearanceScreen> {
  String _theme = 'light';
  String _accent = '#6C63FF';
  String _fontSize = 'medium';
  bool _compact = false;
  bool _animations = true;
  bool _highContrast = false;
  bool _init = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (!_init) {
      final p = AppScope.of(context).preferences;
      _theme = (p['theme'] as String?) ?? 'light';
      _accent = (p['accent'] as String?) ?? '#6C63FF';
      _fontSize = (p['fontSize'] as String?) ?? 'medium';
      _compact = p['compactMode'] == true;
      _animations = p['animations'] != false;
      _highContrast = p['highContrast'] == true;
      _init = true;
    }
  }

  Future<void> _save() async {
    await AppScope.of(context).updatePreferences({
      'theme': _theme,
      'accent': _accent,
      'fontSize': _fontSize,
      'compactMode': _compact,
      'animations': _animations,
      'highContrast': _highContrast,
    });
    if (mounted) Navigator.of(context).pop();
  }

  @override
  Widget build(BuildContext context) {
    const accents = ['#6C63FF', '#FF6584', '#43E97B', '#F59E0B', '#3B82F6', '#EF4444'];
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          const VoiceTopBar(title: 'Appearance'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                VoiceCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('Theme', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 14),
                      Row(
                        children: ['light', 'dark', 'system'].map((t) {
                          final active = _theme == t;
                          return Expanded(
                            child: GestureDetector(
                              onTap: () => setState(() => _theme = t),
                              child: Container(
                                margin: const EdgeInsets.only(right: 10),
                                padding: const EdgeInsets.symmetric(vertical: 14),
                                decoration: BoxDecoration(
                                  color: active ? AppColors.primaryLight : Colors.white,
                                  borderRadius: BorderRadius.circular(12),
                                  border: Border.all(color: active ? AppColors.primary : AppColors.border, width: 2),
                                ),
                                child: Column(
                                  children: [
                                    Text(t == 'light' ? '☀️' : t == 'dark' ? '🌙' : '📱', style: const TextStyle(fontSize: 22)),
                                    const SizedBox(height: 8),
                                    Text(
                                      t[0].toUpperCase() + t.substring(1),
                                      style: TextStyle(fontSize: 12, fontWeight: FontWeight.w600, color: active ? AppColors.primary : AppColors.textSecondary),
                                    ),
                                  ],
                                ),
                              ),
                            ),
                          );
                        }).toList(),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),
                VoiceCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('Accent Color', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 14),
                      Wrap(
                        spacing: 12,
                        runSpacing: 12,
                        children: accents.map((hex) {
                          final c = Color(int.parse('FF${hex.substring(1)}', radix: 16));
                          final active = _accent == hex;
                          return GestureDetector(
                            onTap: () => setState(() => _accent = hex),
                            child: Container(
                              width: 38,
                              height: 38,
                              decoration: BoxDecoration(
                                color: c,
                                shape: BoxShape.circle,
                                border: active ? Border.all(color: AppColors.text, width: 3) : null,
                              ),
                              alignment: Alignment.center,
                              child: active ? const Text('✓', style: TextStyle(color: Colors.white, fontSize: 14, fontWeight: FontWeight.w700)) : null,
                            ),
                          );
                        }).toList(),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),
                VoiceCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('Font Size', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 14),
                      Row(
                        children: ['small', 'medium', 'large'].map((s) {
                          final active = _fontSize == s;
                          return Expanded(
                            child: GestureDetector(
                              onTap: () => setState(() => _fontSize = s),
                              child: Container(
                                margin: const EdgeInsets.only(right: 8),
                                padding: const EdgeInsets.symmetric(vertical: 10),
                                decoration: BoxDecoration(
                                  color: active ? AppColors.primaryLight : Colors.white,
                                  borderRadius: BorderRadius.circular(12),
                                  border: Border.all(color: active ? AppColors.primary : AppColors.border, width: 1.5),
                                ),
                                alignment: Alignment.center,
                                child: Text(
                                  s[0].toUpperCase() + s.substring(1),
                                  style: TextStyle(
                                    color: active ? AppColors.primary : AppColors.textSecondary,
                                    fontWeight: FontWeight.w600,
                                    fontSize: s == 'small' ? 11 : s == 'medium' ? 13 : 15,
                                  ),
                                ),
                              ),
                            ),
                          );
                        }).toList(),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),
                VoiceCard(
                  child: Column(
                    children: [
                      _ToggleRow(label: 'Compact Mode', desc: 'Show more content on screen', value: _compact, onChanged: (v) => setState(() => _compact = v), border: true),
                      _ToggleRow(label: 'Animations', desc: 'Enable smooth transitions', value: _animations, onChanged: (v) => setState(() => _animations = v), border: true),
                      _ToggleRow(label: 'High Contrast', desc: 'Improve readability', value: _highContrast, onChanged: (v) => setState(() => _highContrast = v), border: false),
                    ],
                  ),
                ),
                const SizedBox(height: 20),
                PrimaryButton(label: 'Save Preferences', onPressed: _save),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _ToggleRow extends StatelessWidget {
  final String label;
  final String desc;
  final bool value;
  final ValueChanged<bool> onChanged;
  final bool border;

  const _ToggleRow({required this.label, required this.desc, required this.value, required this.onChanged, required this.border});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: EdgeInsets.only(bottom: border ? 14 : 0),
      margin: EdgeInsets.only(bottom: border ? 14 : 0),
      decoration: BoxDecoration(border: border ? const Border(bottom: BorderSide(color: AppColors.border)) : null),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(label, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
                const SizedBox(height: 2),
                Text(desc, style: const TextStyle(fontSize: 12, color: AppColors.textMuted)),
              ],
            ),
          ),
          TogglePill(value: value, onChanged: onChanged),
        ],
      ),
    );
  }
}

// 41_NotificationSettings
class NotificationSettingsScreen extends StatelessWidget {
  const NotificationSettingsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final prefs = Map<String, dynamic>.from((state.preferences['notifications'] as Map?) ?? {});
    const items = [
      {'k': 'taskReminders', 'icon': '⏰', 'label': 'Task Reminders', 'desc': 'Get notified before tasks are due'},
      {'k': 'aiInsights', 'icon': '🤖', 'label': 'AI Insights', 'desc': 'Smart suggestions from your AI assistant'},
      {'k': 'teamUpdates', 'icon': '👥', 'label': 'Team Updates', 'desc': 'Activity from your team members'},
      {'k': 'weeklyReport', 'icon': '📊', 'label': 'Weekly Report', 'desc': 'Summary of your weekly productivity'},
      {'k': 'sound', 'icon': '🔊', 'label': 'Sound', 'desc': 'Play notification sounds'},
      {'k': 'vibration', 'icon': '📳', 'label': 'Vibration', 'desc': 'Vibrate for notifications'},
    ];

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          const VoiceTopBar(title: 'Notifications'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                VoiceCard(
                  color: AppColors.warningBg,
                  child: Row(
                    children: [
                      const Text('⚡', style: TextStyle(fontSize: 20)),
                      const SizedBox(width: 10),
                      const Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text('Quiet Hours', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
                            Text('10:00 PM – 8:00 AM · No notifications', style: TextStyle(fontSize: 12, color: AppColors.textSecondary)),
                          ],
                        ),
                      ),
                      GestureDetector(
                        onTap: () => ScaffoldMessenger.of(context).showSnackBar(
                          const SnackBar(content: Text('Quiet hours set to 10:00 PM – 8:00 AM')),
                        ),
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                          decoration: BoxDecoration(color: AppColors.warning, borderRadius: BorderRadius.circular(8)),
                          child: const Text('Edit', style: TextStyle(color: Colors.white, fontSize: 12, fontWeight: FontWeight.w700)),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),
                VoiceCard(
                  padding: EdgeInsets.zero,
                  child: Column(
                    children: items.asMap().entries.map((e) {
                      final item = e.value;
                      final k = item['k']!;
                      final val = prefs[k] == true;
                      return Container(
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                        decoration: BoxDecoration(
                          border: e.key < items.length - 1 ? const Border(bottom: BorderSide(color: AppColors.border)) : null,
                        ),
                        child: Row(
                          children: [
                            Text(item['icon']!, style: const TextStyle(fontSize: 20)),
                            const SizedBox(width: 14),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(item['label']!, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
                                  Text(item['desc']!, style: const TextStyle(fontSize: 12, color: AppColors.textMuted)),
                                ],
                              ),
                            ),
                            TogglePill(
                              value: val,
                              onChanged: (v) => state.updatePreferences({
                                'notifications': {...prefs, k: v},
                              }),
                            ),
                          ],
                        ),
                      );
                    }).toList(),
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

// 42_PrivacyScreen
class PrivacyScreen extends StatelessWidget {
  const PrivacyScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final prefs = Map<String, dynamic>.from((state.preferences['privacy'] as Map?) ?? {});
    const items = [
      {'k': 'analytics', 'label': 'Usage Analytics', 'desc': 'Help improve the app by sharing anonymous usage data'},
      {'k': 'aiLearning', 'label': 'AI Personalization', 'desc': 'Allow AI to learn from your habits for better suggestions'},
      {'k': 'shareData', 'label': 'Share with Team', 'desc': 'Allow team members to see your task statistics'},
    ];

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          const VoiceTopBar(title: 'Privacy'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                VoiceCard(
                  color: AppColors.infoBg,
                  child: const Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('🔒', style: TextStyle(fontSize: 20)),
                      SizedBox(width: 10),
                      Expanded(
                        child: Text(
                          'Your data is encrypted end-to-end. We never sell your personal information to third parties.',
                          style: TextStyle(fontSize: 13, height: 1.6),
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 16),
                VoiceCard(
                  padding: EdgeInsets.zero,
                  child: Column(
                    children: items.asMap().entries.map((e) {
                      final item = e.value;
                      final k = item['k']!;
                      return Container(
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                        decoration: BoxDecoration(
                          border: e.key < items.length - 1 ? const Border(bottom: BorderSide(color: AppColors.border)) : null,
                        ),
                        child: Row(
                          children: [
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(item['label']!, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
                                  Text(item['desc']!, style: const TextStyle(fontSize: 12, color: AppColors.textMuted)),
                                ],
                              ),
                            ),
                            TogglePill(
                              value: prefs[k] == true,
                              onChanged: (v) => state.updatePreferences({
                                'privacy': {...prefs, k: v},
                              }),
                            ),
                          ],
                        ),
                      );
                    }).toList(),
                  ),
                ),
                const SizedBox(height: 16),
                VoiceCard(
                  padding: EdgeInsets.zero,
                  child: Column(
                    children: ['Download My Data', 'Delete My Account'].asMap().entries.map((e) {
                      return InkWell(
                        onTap: () => ScaffoldMessenger.of(context).showSnackBar(
                          SnackBar(content: Text(e.key == 0 ? 'Preparing workspace data export...' : 'Contact support@voiceai.app to delete account')),
                        ),
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                          decoration: BoxDecoration(
                            border: e.key == 0 ? const Border(bottom: BorderSide(color: AppColors.border)) : null,
                          ),
                          child: Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Text(e.value, style: TextStyle(fontSize: 14, fontWeight: FontWeight.w600, color: e.key == 1 ? AppColors.danger : AppColors.text)),
                              const Text('›', style: TextStyle(fontSize: 16)),
                            ],
                          ),
                        ),
                      );
                    }).toList(),
                  ),
                ),
                const SizedBox(height: 16),
                const Center(
                  child: Text('Read our full Privacy Policy to learn how we protect your data.', style: TextStyle(fontSize: 12, color: AppColors.textMuted)),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// 43_SecurityScreen
class SecurityScreen extends StatelessWidget {
  const SecurityScreen({super.key});

  @override
  Widget build(BuildContext context) {
    const options = [
      {'icon': '🔑', 'label': 'Change Password', 'desc': 'Last changed 30 days ago'},
      {'icon': '📱', 'label': 'Two-Factor Auth', 'desc': 'Not enabled', 'badge': 'Recommended'},
      {'icon': '👁', 'label': 'Active Sessions', 'desc': '2 active sessions'},
    ];
    const sessions = [
      {'device': 'iPhone 14 Pro · iOS 17', 'loc': 'Mumbai, India', 'time': 'Now · Active'},
      {'device': 'Chrome · macOS', 'loc': 'Hyderabad, India', 'time': '2 hours ago'},
      {'device': 'Firefox · Windows', 'loc': 'Unknown', 'time': '3 days ago'},
    ];

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          const VoiceTopBar(title: 'Security'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                VoiceCard(
                  padding: EdgeInsets.zero,
                  child: Column(
                    children: options.asMap().entries.map((e) {
                      final item = e.value;
                      return InkWell(
                        onTap: () => ScaffoldMessenger.of(context).showSnackBar(
                          SnackBar(content: Text('${item['label']} opened')),
                        ),
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                          decoration: BoxDecoration(
                            border: e.key < options.length - 1 ? const Border(bottom: BorderSide(color: AppColors.border)) : null,
                          ),
                          child: Row(
                            children: [
                              Container(
                                width: 42,
                                height: 42,
                                decoration: BoxDecoration(color: AppColors.bg, borderRadius: BorderRadius.circular(12)),
                                alignment: Alignment.center,
                                child: Text(item['icon']!, style: const TextStyle(fontSize: 20)),
                              ),
                              const SizedBox(width: 14),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(item['label']!, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w600)),
                                    Text(item['desc']!, style: const TextStyle(fontSize: 12, color: AppColors.textMuted)),
                                  ],
                                ),
                              ),
                              if (item['badge'] != null) ...[
                                TagChip(label: item['badge']!, bg: AppColors.warningBg, fg: AppColors.warning),
                                const SizedBox(width: 8),
                              ],
                              const Text('›', style: TextStyle(color: AppColors.textMuted, fontSize: 16)),
                            ],
                          ),
                        ),
                      );
                    }).toList(),
                  ),
                ),
                const SizedBox(height: 16),
                VoiceCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text('Recent Login Activity', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 12),
                      ...sessions.asMap().entries.map((e) {
                        final s = e.value;
                        return Container(
                          padding: EdgeInsets.only(bottom: e.key < sessions.length - 1 ? 12 : 0),
                          margin: EdgeInsets.only(bottom: e.key < sessions.length - 1 ? 12 : 0),
                          decoration: BoxDecoration(
                            border: e.key < sessions.length - 1 ? const Border(bottom: BorderSide(color: AppColors.border)) : null,
                          ),
                          child: Row(
                            children: [
                              Text(e.key == 0 ? '📱' : '💻', style: const TextStyle(fontSize: 18)),
                              const SizedBox(width: 10),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(s['device']!, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
                                    Text('${s['loc']} · ${s['time']}', style: const TextStyle(fontSize: 11, color: AppColors.textMuted)),
                                  ],
                                ),
                              ),
                              if (e.key > 0)
                                const Text('Revoke', style: TextStyle(color: AppColors.danger, fontSize: 12, fontWeight: FontWeight.w600)),
                            ],
                          ),
                        );
                      }),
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

// 44_IntegrationsScreen
class IntegrationsScreen extends StatelessWidget {
  const IntegrationsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final connected = Map<String, dynamic>.from((state.preferences['integrations'] as Map?) ?? {});
    const apps = [
      {'k': 'google', 'name': 'Google Drive', 'icon': '📁', 'desc': 'Sync files and attachments', 'color': Color(0xFFEFF6FF)},
      {'k': 'calendar', 'name': 'Google Calendar', 'icon': '📅', 'desc': 'Sync tasks with calendar', 'color': Color(0xFFECFDF5)},
      {'k': 'slack', 'name': 'Slack', 'icon': '💬', 'desc': 'Get task notifications in Slack', 'color': Color(0xFFFEF3C7)},
      {'k': 'notion', 'name': 'Notion', 'icon': '📓', 'desc': 'Import/export tasks and projects', 'color': Color(0xFFF3F4F6)},
      {'k': 'trello', 'name': 'Trello', 'icon': '📋', 'desc': 'Sync boards and cards', 'color': Color(0xFFEEF0FF)},
      {'k': 'github', 'name': 'GitHub', 'icon': '💻', 'desc': 'Link tasks to issues and PRs', 'color': Color(0xFFF9FAFB)},
    ];

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          const VoiceTopBar(title: 'Integrations'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                const Text(
                  'Connect your favorite tools to supercharge your productivity workflow.',
                  style: TextStyle(fontSize: 13, color: AppColors.textSecondary, height: 1.6),
                ),
                const SizedBox(height: 16),
                ...apps.map((app) {
                  final k = app['k'] as String;
                  final isOn = connected[k] == true;
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 10),
                    child: VoiceCard(
                      child: Row(
                        children: [
                          Container(
                            width: 48,
                            height: 48,
                            decoration: BoxDecoration(color: app['color'] as Color, borderRadius: BorderRadius.circular(14)),
                            alignment: Alignment.center,
                            child: Text(app['icon'] as String, style: const TextStyle(fontSize: 24)),
                          ),
                          const SizedBox(width: 14),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(app['name'] as String, style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14)),
                                Text(app['desc'] as String, style: const TextStyle(fontSize: 12, color: AppColors.textMuted)),
                              ],
                            ),
                          ),
                          GestureDetector(
                            onTap: () => state.updatePreferences({
                              'integrations': {...connected, k: !isOn},
                            }),
                            child: Container(
                              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 7),
                              decoration: BoxDecoration(
                                color: isOn ? AppColors.successBg : AppColors.primaryLight,
                                borderRadius: BorderRadius.circular(20),
                                border: Border.all(color: isOn ? AppColors.success : AppColors.primary, width: 1.5),
                              ),
                              child: Text(
                                isOn ? '✓ Connected' : 'Connect',
                                style: TextStyle(color: isOn ? AppColors.success : AppColors.primary, fontWeight: FontWeight.w700, fontSize: 12),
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
        ],
      ),
    );
  }
}
