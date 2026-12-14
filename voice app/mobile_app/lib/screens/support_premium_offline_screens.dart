import 'package:flutter/material.dart';
import '../state/app_scope.dart';
import '../theme/app_theme.dart';
import '../widgets/common_widgets.dart';
import '../widgets/top_bar.dart';

// 45_HelpSupport
class HelpSupportScreen extends StatelessWidget {
  const HelpSupportScreen({super.key});

  @override
  Widget build(BuildContext context) {
    const faqs = [
      'How do I use voice commands?',
      'How to create recurring tasks?',
      'Can I share tasks with my team?',
      'How does AI scheduling work?',
    ];
    const items = [
      {'icon': '📖', 'label': 'User Guide', 'desc': 'Learn all features'},
      {'icon': '🎥', 'label': 'Video Tutorials', 'desc': 'Step-by-step videos'},
      {'icon': '📧', 'label': 'Contact Support', 'desc': 'support@voiceai.app'},
      {'icon': '🐛', 'label': 'Report a Bug', 'desc': 'Help us improve'},
    ];

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          const VoiceTopBar(title: 'Help & Support'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                GestureDetector(
                  onTap: () => Navigator.of(context).pushNamed('/ai-chat'),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 18),
                    decoration: BoxDecoration(gradient: AppColors.primaryGradient, borderRadius: BorderRadius.circular(20)),
                    child: Row(
                      children: [
                        const Text('🤖', style: TextStyle(fontSize: 28)),
                        const SizedBox(width: 14),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              const Text('Ask AI Assistant', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w700, fontSize: 15)),
                              Text('Get instant help from your AI', style: TextStyle(color: Colors.white.withOpacity(0.75), fontSize: 12)),
                            ],
                          ),
                        ),
                        Text('›', style: TextStyle(color: Colors.white.withOpacity(0.75), fontSize: 18)),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 16),
                VoiceCard(
                  padding: EdgeInsets.zero,
                  child: Column(
                    children: items.asMap().entries.map((e) {
                      final item = e.value;
                      return InkWell(
                        onTap: () => ScaffoldMessenger.of(context).showSnackBar(
                          SnackBar(content: Text('${item['label']}: ${item['desc']}')),
                        ),
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
                          decoration: BoxDecoration(
                            border: e.key < items.length - 1 ? const Border(bottom: BorderSide(color: AppColors.border)) : null,
                          ),
                          child: Row(
                            children: [
                              Container(
                                width: 40,
                                height: 40,
                                decoration: BoxDecoration(color: AppColors.bg, borderRadius: BorderRadius.circular(12)),
                                alignment: Alignment.center,
                                child: Text(item['icon']!, style: const TextStyle(fontSize: 18)),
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
                              const Text('›', style: TextStyle(color: AppColors.textMuted, fontSize: 16)),
                            ],
                          ),
                        ),
                      );
                    }).toList(),
                  ),
                ),
                const SizedBox(height: 16),
                const Text('Popular FAQs', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                const SizedBox(height: 10),
                ...faqs.map((q) => Padding(
                      padding: const EdgeInsets.only(bottom: 8),
                      child: VoiceCard(
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 13),
                        onTap: () => Navigator.of(context).pushNamed('/faq'),
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Expanded(child: Text(q, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w500))),
                            const Text('›', style: TextStyle(color: AppColors.primary, fontSize: 16)),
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

// 46_FAQScreen
class FaqScreen extends StatefulWidget {
  const FaqScreen({super.key});

  @override
  State<FaqScreen> createState() => _FaqScreenState();
}

class _FaqScreenState extends State<FaqScreen> {
  int _open = 0;

  static const _faqs = [
    {'q': 'How do I use voice commands?', 'a': 'Tap the microphone button on the Voice screen or say "Hey VoiceAI" to activate. Then speak naturally — "Add a meeting tomorrow at 3pm" or "Show my tasks for today". The AI understands natural language.'},
    {'q': 'How to create recurring tasks?', 'a': 'When creating a task, toggle on "Repeat task" and choose your frequency: daily, weekly, monthly, or custom. Recurring tasks automatically appear in your list on the scheduled days.'},
    {'q': 'Can I share tasks with my team?', 'a': 'Yes! Go to the Team section, invite members via email or link, then assign any task to them from the task creation screen. Team members get notified instantly.'},
    {'q': 'How does AI scheduling work?', 'a': 'Our AI analyzes your productivity patterns — when you complete tasks fastest, your peak focus hours, and your workload. It then suggests the best times to schedule new tasks for maximum efficiency.'},
    {'q': 'Is my data backed up?', 'a': 'Your data syncs automatically to secure cloud servers. You can also manually export your data as CSV or JSON from Settings > Privacy > Download My Data.'},
    {'q': 'How do I cancel my subscription?', 'a': 'Go to Settings > Premium > Manage Subscription. You can cancel anytime and continue using premium features until the end of your billing period.'},
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          const VoiceTopBar(title: 'FAQs'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                ..._faqs.asMap().entries.map((e) {
                  final i = e.key;
                  final f = e.value;
                  final isOpen = _open == i;
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 10),
                    child: VoiceCard(
                      onTap: () => setState(() => _open = isOpen ? -1 : i),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Row(
                            children: [
                              Expanded(child: Text(f['q']!, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w700, height: 1.4))),
                              Text(isOpen ? '×' : '+', style: const TextStyle(fontSize: 20, color: AppColors.primary)),
                            ],
                          ),
                          if (isOpen) ...[
                            const SizedBox(height: 12),
                            const Divider(height: 1, color: AppColors.border),
                            const SizedBox(height: 12),
                            Text(f['a']!, style: const TextStyle(fontSize: 13, color: AppColors.textSecondary, height: 1.7)),
                          ],
                        ],
                      ),
                    ),
                  );
                }),
                const SizedBox(height: 8),
                VoiceCard(
                  color: AppColors.primaryLight,
                  child: Column(
                    children: [
                      const Text('Still need help?', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                      const SizedBox(height: 6),
                      const Text('Our support team is here for you', style: TextStyle(fontSize: 13, color: AppColors.textSecondary)),
                      const SizedBox(height: 12),
                      GestureDetector(
                        onTap: () => ScaffoldMessenger.of(context).showSnackBar(
                          const SnackBar(content: Text('Contact us at support@voiceai.app')),
                        ),
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 10),
                          decoration: BoxDecoration(color: AppColors.primary, borderRadius: BorderRadius.circular(12)),
                          child: const Text('📧 Contact Support', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w700, fontSize: 13)),
                        ),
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

// 47_AboutScreen
class AboutScreen extends StatelessWidget {
  const AboutScreen({super.key});

  @override
  Widget build(BuildContext context) {
    const info = [
      {'label': 'Version', 'value': '2.5.0'},
      {'label': 'Build', 'value': '250'},
      {'label': 'Released', 'value': 'October 2024'},
      {'label': 'Platform', 'value': 'Android / iOS / Web'},
    ];
    const links = ['Privacy Policy', 'Terms of Service', 'Open Source Licenses', 'Rate the App'];

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          const VoiceTopBar(title: 'About'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                Column(
                  children: [
                    const SizedBox(height: 10),
                    Container(
                      width: 80,
                      height: 80,
                      decoration: BoxDecoration(gradient: AppColors.primaryGradient, borderRadius: BorderRadius.circular(22)),
                      alignment: Alignment.center,
                      child: const Text('🎙️', style: TextStyle(fontSize: 36)),
                    ),
                    const SizedBox(height: 14),
                    const Text('VoiceAI Task Manager', style: TextStyle(fontSize: 22, fontWeight: FontWeight.w800)),
                    const SizedBox(height: 4),
                    const Text('Version 2.5.0 · Build 250', style: TextStyle(color: AppColors.textMuted, fontSize: 13)),
                    const SizedBox(height: 20),
                  ],
                ),
                const VoiceCard(
                  child: Text(
                    'VoiceAI is an AI-powered task management app that lets you manage your work, goals, and habits using the power of your voice. Built for productivity-focused individuals and teams.',
                    textAlign: TextAlign.center,
                    style: TextStyle(fontSize: 14, color: AppColors.textSecondary, height: 1.8),
                  ),
                ),
                const SizedBox(height: 16),
                VoiceCard(
                  padding: EdgeInsets.zero,
                  child: Column(
                    children: info.asMap().entries.map((e) {
                      return Container(
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                        decoration: BoxDecoration(
                          border: e.key < info.length - 1 ? const Border(bottom: BorderSide(color: AppColors.border)) : null,
                        ),
                        child: Row(
                          mainAxisAlignment: MainAxisAlignment.spaceBetween,
                          children: [
                            Text(e.value['label']!, style: const TextStyle(fontSize: 13, color: AppColors.textSecondary, fontWeight: FontWeight.w500)),
                            Text(e.value['value']!, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w600)),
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
                    children: links.asMap().entries.map((e) {
                      return InkWell(
                        onTap: () => ScaffoldMessenger.of(context).showSnackBar(
                          SnackBar(content: Text('${e.value} — VoiceAI v2.5.0')),
                        ),
                        child: Container(
                          padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 13),
                          decoration: BoxDecoration(
                            border: e.key < links.length - 1 ? const Border(bottom: BorderSide(color: AppColors.border)) : null,
                          ),
                          child: Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Text(e.value, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w500)),
                              const Text('›', style: TextStyle(color: AppColors.textMuted, fontSize: 16)),
                            ],
                          ),
                        ),
                      );
                    }).toList(),
                  ),
                ),
                const SizedBox(height: 16),
                const Text(
                  'Made with ❤️ for productivity enthusiasts\n© 2024 VoiceAI Inc. All rights reserved.',
                  textAlign: TextAlign.center,
                  style: TextStyle(fontSize: 12, color: AppColors.textMuted),
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

// 48_PremiumScreen
class PremiumScreen extends StatefulWidget {
  const PremiumScreen({super.key});

  @override
  State<PremiumScreen> createState() => _PremiumScreenState();
}

class _PremiumScreenState extends State<PremiumScreen> {
  String _plan = 'yearly';

  static const _features = [
    'Unlimited tasks & projects',
    'Advanced AI scheduling',
    'Voice commands in all languages',
    'Team collaboration (up to 20)',
    'Priority support 24/7',
    'Analytics & custom reports',
    'Integrations with 50+ apps',
    'Offline mode',
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          const VoiceTopBar(title: 'Go Premium'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 32),
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 28),
                  decoration: const BoxDecoration(gradient: AppColors.primaryGradient),
                  child: Column(
                    children: [
                      const Text('💎', style: TextStyle(fontSize: 48)),
                      const SizedBox(height: 12),
                      const Text('VoiceAI Premium', style: TextStyle(color: Colors.white, fontSize: 22, fontWeight: FontWeight.w800)),
                      const SizedBox(height: 6),
                      Text('Unlock your full productivity potential', style: TextStyle(color: Colors.white.withOpacity(0.8), fontSize: 13)),
                    ],
                  ),
                ),
                Padding(
                  padding: const EdgeInsets.all(20),
                  child: Column(
                    children: [
                      Row(
                        children: [
                          {'k': 'monthly', 'price': '₹199', 'label': 'Monthly', 'sub': '/month'},
                          {'k': 'yearly', 'price': '₹999', 'label': 'Yearly', 'sub': '/year', 'badge': 'Save 58%'},
                        ].map((p) {
                          final active = _plan == p['k'];
                          return Expanded(
                            child: GestureDetector(
                              onTap: () => setState(() => _plan = p['k']!),
                              child: Stack(
                                clipBehavior: Clip.none,
                                children: [
                                  Container(
                                    margin: EdgeInsets.only(right: p['k'] == 'monthly' ? 12 : 0),
                                    padding: const EdgeInsets.symmetric(vertical: 16, horizontal: 12),
                                    decoration: BoxDecoration(
                                      color: active ? AppColors.primaryLight : Colors.white,
                                      borderRadius: BorderRadius.circular(16),
                                      border: Border.all(color: active ? AppColors.primary : AppColors.border, width: 2),
                                    ),
                                    child: Column(
                                      children: [
                                        Text(p['label']!, style: const TextStyle(fontSize: 11, color: AppColors.textMuted)),
                                        const SizedBox(height: 4),
                                        Text(p['price']!, style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800, color: AppColors.primary)),
                                        Text(p['sub']!, style: const TextStyle(fontSize: 11, color: AppColors.textMuted)),
                                      ],
                                    ),
                                  ),
                                  if (p['badge'] != null)
                                    Positioned(
                                      top: -10,
                                      left: 0,
                                      right: 0,
                                      child: Center(
                                        child: Container(
                                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 2),
                                          decoration: BoxDecoration(color: AppColors.success, borderRadius: BorderRadius.circular(10)),
                                          child: Text(p['badge']!, style: const TextStyle(color: Colors.white, fontSize: 10, fontWeight: FontWeight.w700)),
                                        ),
                                      ),
                                    ),
                                ],
                              ),
                            ),
                          );
                        }).toList(),
                      ),
                      const SizedBox(height: 24),
                      VoiceCard(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            const Text('Everything included:', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                            const SizedBox(height: 12),
                            ..._features.map((f) => Padding(
                                  padding: const EdgeInsets.only(bottom: 10),
                                  child: Row(
                                    children: [
                                      Container(
                                        width: 20,
                                        height: 20,
                                        decoration: const BoxDecoration(color: AppColors.successBg, shape: BoxShape.circle),
                                        alignment: Alignment.center,
                                        child: const Text('✓', style: TextStyle(fontSize: 11, color: AppColors.success)),
                                      ),
                                      const SizedBox(width: 10),
                                      Text(f, style: const TextStyle(fontSize: 13)),
                                    ],
                                  ),
                                )),
                          ],
                        ),
                      ),
                      const SizedBox(height: 20),
                      PrimaryButton(
                        label: 'Start 7-Day Free Trial',
                        onPressed: () async {
                          await AppScope.of(context).updateProfile({'plan': 'Premium Trial'});
                          if (context.mounted) Navigator.of(context).pushNamedAndRemoveUntil('/home', (_) => false);
                        },
                      ),
                      const SizedBox(height: 10),
                      const Text('No credit card required · Cancel anytime', style: TextStyle(fontSize: 11, color: AppColors.textMuted)),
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

// 50_OfflineScreen
class OfflineScreen extends StatelessWidget {
  const OfflineScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 28, vertical: 40),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              const Text('📡', style: TextStyle(fontSize: 80)),
              const SizedBox(height: 24),
              const Text("You're Offline", style: TextStyle(fontSize: 26, fontWeight: FontWeight.w800)),
              const SizedBox(height: 8),
              const Text(
                "No internet connection detected. Don't worry — your tasks and data are saved locally and will sync when you're back online.",
                textAlign: TextAlign.center,
                style: TextStyle(color: AppColors.textSecondary, fontSize: 15, height: 1.7),
              ),
              const SizedBox(height: 32),
              VoiceCard(
                color: AppColors.warningBg,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Text('Available Offline:', style: TextStyle(fontWeight: FontWeight.w700, fontSize: 14)),
                    const SizedBox(height: 8),
                    ...['View saved tasks', 'Create new tasks', 'Mark tasks complete', 'View your calendar'].map((item) => Padding(
                          padding: const EdgeInsets.only(bottom: 6),
                          child: Row(
                            children: [
                              const Text('✓', style: TextStyle(color: AppColors.success, fontWeight: FontWeight.w700)),
                              const SizedBox(width: 8),
                              Text(item, style: const TextStyle(fontSize: 13, color: AppColors.textSecondary)),
                            ],
                          ),
                        )),
                  ],
                ),
              ),
              const SizedBox(height: 24),
              PrimaryButton(
                label: 'Continue Offline',
                onPressed: () {
                  state.enterOfflineMode();
                  Navigator.of(context).pushReplacementNamed('/home');
                },
              ),
              const SizedBox(height: 16),
              TextButton(
                onPressed: () async {
                  await state.restoreSession();
                  if (context.mounted && state.isAuthenticated) {
                    Navigator.of(context).pushReplacementNamed('/home');
                  }
                },
                child: const Text('🔄 Try to Reconnect', style: TextStyle(color: AppColors.primary, fontWeight: FontWeight.w600, fontSize: 14)),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
