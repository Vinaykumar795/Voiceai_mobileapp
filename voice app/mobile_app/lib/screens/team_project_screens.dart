import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../state/app_scope.dart';
import '../theme/app_theme.dart';
import '../widgets/common_widgets.dart';
import '../widgets/top_bar.dart';

// 22_TeamScreen
class TeamScreen extends StatelessWidget {
  const TeamScreen({super.key});

  Color _parseHex(String? hex) {
    final c = (hex ?? '#EEF0FF').replaceFirst('#', '');
    if (c.length == 6) return Color(int.parse('FF$c', radix: 16));
    return AppColors.primaryLight;
  }

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final members = state.teamMembers;
    final onlineCount = members.where((m) => m['online'] == true).length;

    return RefreshIndicator(
      onRefresh: state.refreshAll,
      child: ListView(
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
                    const Text('Team', style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800)),
                    GestureDetector(
                      onTap: () => Navigator.of(context).pushNamed('/invite-team'),
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
                        decoration: BoxDecoration(color: AppColors.primary, borderRadius: BorderRadius.circular(10)),
                        child: const Text('+ Invite', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w700, fontSize: 13)),
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                Row(
                  children: [
                    _TeamStatChip(label: 'Members', value: '${members.length}'),
                    const SizedBox(width: 12),
                    _TeamStatChip(label: 'Active Now', value: '$onlineCount'),
                    const SizedBox(width: 12),
                    _TeamStatChip(label: 'Tasks Today', value: '${state.tasks.length}'),
                  ],
                ),
              ],
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text('Team Members', style: TextStyle(fontSize: 15, fontWeight: FontWeight.w700)),
                const SizedBox(height: 14),
                ...members.map((m) {
                  final online = m['online'] == true;
                  return Padding(
                    padding: const EdgeInsets.only(bottom: 10),
                    child: VoiceCard(
                      onTap: () {
                        state.selectedMember = m;
                        Navigator.of(context).pushNamed('/team-member');
                      },
                      child: Row(
                        children: [
                          Stack(
                            children: [
                              Container(
                                width: 52,
                                height: 52,
                                decoration: BoxDecoration(color: _parseHex(m['color'] as String?), borderRadius: BorderRadius.circular(16)),
                                alignment: Alignment.center,
                                child: Text((m['avatar'] as String?) ?? 'TM', style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 16, color: AppColors.primary)),
                              ),
                              if (online)
                                Positioned(
                                  bottom: 2,
                                  right: 2,
                                  child: Container(
                                    width: 10,
                                    height: 10,
                                    decoration: BoxDecoration(
                                      color: AppColors.success,
                                      shape: BoxShape.circle,
                                      border: Border.all(color: Colors.white, width: 2),
                                    ),
                                  ),
                                ),
                            ],
                          ),
                          const SizedBox(width: 14),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text((m['name'] as String?) ?? '', style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 14)),
                                const SizedBox(height: 2),
                                Text('${m['role']} · ${m['tasks']} tasks', style: const TextStyle(fontSize: 12, color: AppColors.textMuted)),
                              ],
                            ),
                          ),
                          Text(
                            online ? 'Online' : 'Away',
                            style: TextStyle(fontSize: 12, color: online ? AppColors.success : AppColors.textMuted, fontWeight: FontWeight.w600),
                          ),
                        ],
                      ),
                    ),
                  );
                }),
                const SizedBox(height: 10),
                const VoiceCard(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('Recent Activity', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                      SizedBox(height: 12),
                      _TeamActivityRow(text: 'Sarah completed "Homepage design"'),
                      SizedBox(height: 10),
                      _TeamActivityRow(text: 'Mike pushed new build'),
                      SizedBox(height: 10),
                      _TeamActivityRow(text: 'Priya assigned 2 tasks to Alex'),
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

class _TeamStatChip extends StatelessWidget {
  final String label;
  final String value;
  const _TeamStatChip({required this.label, required this.value});

  @override
  Widget build(BuildContext context) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
        decoration: BoxDecoration(color: AppColors.bg, borderRadius: BorderRadius.circular(12)),
        child: Column(
          children: [
            Text(value, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.w800, color: AppColors.primary)),
            Text(label, style: const TextStyle(fontSize: 10, color: AppColors.textMuted, fontWeight: FontWeight.w500)),
          ],
        ),
      ),
    );
  }
}

class _TeamActivityRow extends StatelessWidget {
  final String text;
  const _TeamActivityRow({required this.text});

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        const Text('📌', style: TextStyle(fontSize: 14)),
        const SizedBox(width: 10),
        Expanded(child: Text(text, style: const TextStyle(fontSize: 13, color: AppColors.textSecondary, height: 1.5))),
      ],
    );
  }
}

// 23_InviteTeam
class InviteTeamScreen extends StatefulWidget {
  const InviteTeamScreen({super.key});

  @override
  State<InviteTeamScreen> createState() => _InviteTeamScreenState();
}

class _InviteTeamScreenState extends State<InviteTeamScreen> {
  final _emailCtrl = TextEditingController();
  String _role = 'Member';

  @override
  void dispose() {
    _emailCtrl.dispose();
    super.dispose();
  }

  Future<void> _send() async {
    final email = _emailCtrl.text.trim();
    if (email.isEmpty) return;
    await AppScope.of(context).inviteTeamMember(email, _role);
    _emailCtrl.clear();
    if (mounted) Navigator.of(context).pop();
  }

  @override
  Widget build(BuildContext context) {
    final invites = AppScope.of(context).teamInvites;
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          const VoiceTopBar(title: 'Invite Team Members'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                Container(
                  padding: const EdgeInsets.all(20),
                  decoration: BoxDecoration(
                    gradient: const LinearGradient(colors: [Color(0xFFEEF0FF), Color(0xFFE0DBFF)]),
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: Column(
                    children: [
                      const Text('👥', style: TextStyle(fontSize: 36)),
                      const SizedBox(height: 8),
                      const Text('Invite via Link', style: TextStyle(fontWeight: FontWeight.w700, fontSize: 15)),
                      const SizedBox(height: 12),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                        decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(10)),
                        child: Row(
                          children: [
                            const Expanded(
                              child: Text(
                                'https://voiceai.app/invite/abc123',
                                overflow: TextOverflow.ellipsis,
                                style: TextStyle(fontSize: 11, color: AppColors.textMuted),
                              ),
                            ),
                            GestureDetector(
                              onTap: () {
                                Clipboard.setData(const ClipboardData(text: 'https://voiceai.app/invite/abc123'));
                                ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Invite link copied!')));
                              },
                              child: Container(
                                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
                                decoration: BoxDecoration(color: AppColors.primary, borderRadius: BorderRadius.circular(8)),
                                child: const Text('Copy', style: TextStyle(color: Colors.white, fontSize: 12, fontWeight: FontWeight.w700)),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(height: 20),
                const Text('Invite by Email', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 6),
                TextField(controller: _emailCtrl, keyboardType: TextInputType.emailAddress, decoration: voiceInputDecoration('colleague@company.com')),
                const SizedBox(height: 20),
                const Text('Role', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 8),
                Row(
                  children: ['Admin', 'Member', 'Viewer'].map((r) {
                    final active = _role == r;
                    return Expanded(
                      child: GestureDetector(
                        onTap: () => setState(() => _role = r),
                        child: Container(
                          margin: const EdgeInsets.only(right: 8),
                          padding: const EdgeInsets.symmetric(vertical: 10),
                          decoration: BoxDecoration(
                            color: active ? AppColors.primaryLight : Colors.white,
                            borderRadius: BorderRadius.circular(10),
                            border: Border.all(color: active ? AppColors.primary : AppColors.border, width: 1.5),
                          ),
                          alignment: Alignment.center,
                          child: Text(r, style: TextStyle(color: active ? AppColors.primary : AppColors.textSecondary, fontWeight: FontWeight.w600, fontSize: 13)),
                        ),
                      ),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 20),
                PrimaryButton(label: 'Send Invitation', onPressed: _send),
                const SizedBox(height: 20),
                Text('Pending Invites (${invites.length})', style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w700)),
                const SizedBox(height: 10),
                ...invites.map((inv) => Container(
                      padding: const EdgeInsets.symmetric(vertical: 10),
                      decoration: const BoxDecoration(border: Border(bottom: BorderSide(color: AppColors.border))),
                      child: Row(
                        children: [
                          const Text('📧', style: TextStyle(fontSize: 16)),
                          const SizedBox(width: 10),
                          Expanded(child: Text((inv['email'] as String?) ?? '', style: const TextStyle(fontSize: 13))),
                          Text((inv['status'] as String?) ?? 'Pending', style: const TextStyle(fontSize: 11, color: AppColors.warning, fontWeight: FontWeight.w600)),
                        ],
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

// 24_TeamMemberDetail
class TeamMemberDetailScreen extends StatelessWidget {
  const TeamMemberDetailScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final m = AppScope.of(context).selectedMember;
    final name = (m?['name'] as String?) ?? 'Sarah Chen';
    final role = (m?['role'] as String?) ?? 'UI/UX Designer';
    final avatar = (m?['avatar'] as String?) ?? 'SC';
    final online = m?['online'] ?? true;
    final assigned = ['Review homepage mockup', 'Update design system', 'Create icons for v2', 'Prepare presentation'];

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          const VoiceTopBar(title: 'Member Profile'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 32),
              children: [
                Container(
                  padding: const EdgeInsets.fromLTRB(20, 24, 20, 40),
                  decoration: const BoxDecoration(gradient: AppColors.primaryGradient),
                  child: Column(
                    children: [
                      Container(
                        width: 80,
                        height: 80,
                        decoration: BoxDecoration(color: Colors.white.withOpacity(0.25), shape: BoxShape.circle),
                        alignment: Alignment.center,
                        child: Text(avatar, style: const TextStyle(fontSize: 32, fontWeight: FontWeight.w700, color: Colors.white)),
                      ),
                      const SizedBox(height: 12),
                      Text(name, style: const TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.w800)),
                      const SizedBox(height: 4),
                      Text('$role · ${online == true ? 'Online' : 'Away'}', style: TextStyle(color: Colors.white.withOpacity(0.7), fontSize: 13)),
                    ],
                  ),
                ),
                Transform.translate(
                  offset: const Offset(0, -20),
                  child: Padding(
                    padding: const EdgeInsets.symmetric(horizontal: 20),
                    child: Column(
                      children: [
                        VoiceCard(
                          padding: const EdgeInsets.all(20),
                          child: Row(
                            mainAxisAlignment: MainAxisAlignment.spaceAround,
                            children: [
                              ['${m?['tasks'] ?? 5}', 'Tasks Today'],
                              ['12', 'This Week'],
                              ['94%', 'Completion'],
                            ].map((s) => Column(
                                  children: [
                                    Text(s[0], style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w800, color: AppColors.primary)),
                                    Text(s[1], style: const TextStyle(fontSize: 11, color: AppColors.textMuted)),
                                  ],
                                )).toList(),
                          ),
                        ),
                        const SizedBox(height: 14),
                        VoiceCard(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              const Text('Assigned Tasks', style: TextStyle(fontSize: 14, fontWeight: FontWeight.w700)),
                              const SizedBox(height: 12),
                              ...assigned.asMap().entries.map((e) => Container(
                                    padding: EdgeInsets.only(bottom: e.key < assigned.length - 1 ? 10 : 0),
                                    margin: EdgeInsets.only(bottom: e.key < assigned.length - 1 ? 10 : 0),
                                    decoration: BoxDecoration(
                                      border: e.key < assigned.length - 1 ? const Border(bottom: BorderSide(color: AppColors.border)) : null,
                                    ),
                                    child: Row(
                                      children: [
                                        Container(
                                          width: 18,
                                          height: 18,
                                          decoration: BoxDecoration(borderRadius: BorderRadius.circular(5), border: Border.all(color: AppColors.border, width: 2)),
                                        ),
                                        const SizedBox(width: 10),
                                        Expanded(child: Text(e.value, style: const TextStyle(fontSize: 13, fontWeight: FontWeight.w500))),
                                      ],
                                    ),
                                  )),
                            ],
                          ),
                        ),
                        const SizedBox(height: 16),
                        Row(
                          children: [
                            Expanded(child: OutlineButton(label: '💬 Message', onPressed: () => Navigator.of(context).pushNamed('/ai-chat'))),
                            const SizedBox(width: 12),
                            Expanded(child: PrimaryButton(label: '+ Assign Task', onPressed: () => Navigator.of(context).pushNamed('/create-task'))),
                          ],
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

// 25_ProjectsList
class ProjectsListScreen extends StatelessWidget {
  const ProjectsListScreen({super.key});

  Color _parseColor(String? hex) {
    final c = (hex ?? '#6C63FF').replaceFirst('#', '');
    if (c.length == 6) return Color(int.parse('FF$c', radix: 16));
    return AppColors.primary;
  }

  @override
  Widget build(BuildContext context) {
    final state = AppScope.of(context);
    final projects = state.projects;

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
                const Text('Projects', style: TextStyle(fontSize: 24, fontWeight: FontWeight.w800)),
                GestureDetector(
                  onTap: () => Navigator.of(context).pushNamed('/create-project'),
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
              children: projects.map((p) {
                final color = _parseColor(p['color'] as String?);
                final tasksCount = (p['tasksCount'] as num?)?.toInt() ?? 1;
                final doneCount = (p['doneCount'] as num?)?.toInt() ?? 0;
                final ratio = tasksCount > 0 ? doneCount / tasksCount : 0.0;
                return Padding(
                  padding: const EdgeInsets.only(bottom: 12),
                  child: VoiceCard(
                    onTap: () {
                      state.selectedProjectId = p['id'] as int?;
                      Navigator.of(context).pushNamed('/project-detail');
                    },
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Container(
                              width: 52,
                              height: 52,
                              decoration: BoxDecoration(color: color.withOpacity(0.13), borderRadius: BorderRadius.circular(16)),
                              alignment: Alignment.center,
                              child: Text((p['emoji'] as String?) ?? '🚀', style: const TextStyle(fontSize: 24)),
                            ),
                            const SizedBox(width: 14),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text((p['name'] as String?) ?? '', style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 15)),
                                  const SizedBox(height: 2),
                                  Text('📅 ${p['deadline'] ?? 'TBD'}', style: const TextStyle(fontSize: 12, color: AppColors.textMuted)),
                                ],
                              ),
                            ),
                            Text(
                              '$doneCount/$tasksCount',
                              style: TextStyle(
                                fontSize: 12,
                                fontWeight: FontWeight.w600,
                                color: doneCount == tasksCount ? AppColors.success : AppColors.textMuted,
                              ),
                            ),
                          ],
                        ),
                        const SizedBox(height: 14),
                        ClipRRect(
                          borderRadius: BorderRadius.circular(3),
                          child: LinearProgressIndicator(
                            value: ratio.clamp(0.0, 1.0),
                            minHeight: 6,
                            backgroundColor: AppColors.border,
                            valueColor: AlwaysStoppedAnimation<Color>(color),
                          ),
                        ),
                        const SizedBox(height: 6),
                        Text('${(ratio * 100).round()}% complete', style: const TextStyle(fontSize: 11, color: AppColors.textMuted)),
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

// 26_ProjectDetail
class ProjectDetailScreen extends StatefulWidget {
  const ProjectDetailScreen({super.key});

  @override
  State<ProjectDetailScreen> createState() => _ProjectDetailScreenState();
}

class _ProjectDetailScreenState extends State<ProjectDetailScreen> {
  String _tab = 'tasks';

  @override
  Widget build(BuildContext context) {
    final p = AppScope.of(context).selectedProject;
    final name = (p?['name'] as String?) ?? 'Product Launch v2';
    final deadline = (p?['deadline'] as String?) ?? 'Oct 30, 2024';
    final tasksCount = (p?['tasksCount'] as num?)?.toInt() ?? 12;
    final doneCount = (p?['doneCount'] as num?)?.toInt() ?? 8;
    final pct = tasksCount > 0 ? ((doneCount / tasksCount) * 100).round() : 67;
    const tasks = ['Define MVP features', 'Design wireframes', 'Develop core features', 'QA testing', 'Launch preparation'];

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          VoiceTopBar(
            title: 'Project Detail',
            right: GestureDetector(
              onTap: () => Navigator.of(context).pushNamed('/create-project'),
              child: const Text('Edit', style: TextStyle(color: AppColors.primary, fontWeight: FontWeight.w700)),
            ),
          ),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.only(bottom: 32),
              children: [
                Container(
                  padding: const EdgeInsets.all(20),
                  decoration: const BoxDecoration(color: Colors.white, border: Border(bottom: BorderSide(color: AppColors.border))),
                  child: Column(
                    children: [
                      Row(
                        children: [
                          Container(
                            width: 56,
                            height: 56,
                            decoration: BoxDecoration(color: AppColors.primaryLight, borderRadius: BorderRadius.circular(16)),
                            alignment: Alignment.center,
                            child: Text((p?['emoji'] as String?) ?? '🚀', style: const TextStyle(fontSize: 28)),
                          ),
                          const SizedBox(width: 14),
                          Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(name, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.w800)),
                              const SizedBox(height: 2),
                              Text('📅 Deadline: $deadline', style: const TextStyle(fontSize: 12, color: AppColors.textMuted)),
                            ],
                          ),
                        ],
                      ),
                      const SizedBox(height: 16),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          const Text('Progress', style: TextStyle(fontSize: 12, color: AppColors.textMuted)),
                          Text('$pct%', style: const TextStyle(fontSize: 12, fontWeight: FontWeight.w700, color: AppColors.primary)),
                        ],
                      ),
                      const SizedBox(height: 6),
                      ClipRRect(
                        borderRadius: BorderRadius.circular(4),
                        child: LinearProgressIndicator(
                          value: pct / 100.0,
                          minHeight: 8,
                          backgroundColor: AppColors.border,
                          valueColor: const AlwaysStoppedAnimation<Color>(AppColors.primary),
                        ),
                      ),
                      const SizedBox(height: 14),
                      Row(
                        children: ['tasks', 'team', 'files'].map((t) {
                          final active = _tab == t;
                          return Expanded(
                            child: GestureDetector(
                              onTap: () => setState(() => _tab = t),
                              child: Container(
                                margin: const EdgeInsets.only(right: 8),
                                padding: const EdgeInsets.symmetric(vertical: 8),
                                decoration: BoxDecoration(
                                  color: active ? AppColors.primary : AppColors.bg,
                                  borderRadius: BorderRadius.circular(10),
                                ),
                                alignment: Alignment.center,
                                child: Text(
                                  t[0].toUpperCase() + t.substring(1),
                                  style: TextStyle(
                                    color: active ? Colors.white : AppColors.textSecondary,
                                    fontWeight: FontWeight.w600,
                                    fontSize: 13,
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
                Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 16),
                  child: Column(
                    children: [
                      if (_tab == 'tasks')
                        ...tasks.map((t) => Padding(
                              padding: const EdgeInsets.only(bottom: 10),
                              child: VoiceCard(
                                child: Row(
                                  children: [
                                    Container(
                                      width: 20,
                                      height: 20,
                                      decoration: BoxDecoration(color: AppColors.success, borderRadius: BorderRadius.circular(6)),
                                      alignment: Alignment.center,
                                      child: const Text('✓', style: TextStyle(color: Colors.white, fontSize: 11)),
                                    ),
                                    const SizedBox(width: 12),
                                    Expanded(child: Text(t, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w500, decoration: TextDecoration.lineThrough, color: AppColors.textMuted))),
                                  ],
                                ),
                              ),
                            )),
                      if (_tab == 'team')
                        ...['Sarah Chen · Designer', 'Mike Johnson · Developer', 'Priya Sharma · Manager'].map((m) => Padding(
                              padding: const EdgeInsets.only(bottom: 10),
                              child: VoiceCard(
                                child: Row(
                                  children: [
                                    Container(
                                      width: 40,
                                      height: 40,
                                      decoration: BoxDecoration(color: AppColors.primaryLight, borderRadius: BorderRadius.circular(12)),
                                      alignment: Alignment.center,
                                      child: Text(m.split(' ').take(2).map((n) => n[0]).join(), style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 13)),
                                    ),
                                    const SizedBox(width: 12),
                                    Expanded(child: Text(m, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w500))),
                                  ],
                                ),
                              ),
                            )),
                      if (_tab == 'files')
                        ...['Project Brief.pdf', 'Design Assets.zip', 'API Docs.md'].map((f) => Padding(
                              padding: const EdgeInsets.only(bottom: 10),
                              child: VoiceCard(
                                child: Row(
                                  children: [
                                    const Text('📄', style: TextStyle(fontSize: 22)),
                                    const SizedBox(width: 12),
                                    Expanded(child: Text(f, style: const TextStyle(fontSize: 14, fontWeight: FontWeight.w500))),
                                  ],
                                ),
                              ),
                            )),
                      const SizedBox(height: 8),
                      PrimaryButton(label: '+ Add Task', onPressed: () => Navigator.of(context).pushNamed('/create-task')),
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

// 27_CreateProject
class CreateProjectScreen extends StatefulWidget {
  const CreateProjectScreen({super.key});

  @override
  State<CreateProjectScreen> createState() => _CreateProjectScreenState();
}

class _CreateProjectScreenState extends State<CreateProjectScreen> {
  final _nameCtrl = TextEditingController();
  final _descCtrl = TextEditingController();
  final _startCtrl = TextEditingController();
  final _endCtrl = TextEditingController();
  String _color = '#6C63FF';

  static const _colors = ['#6C63FF', '#FF6584', '#43E97B', '#F59E0B', '#3B82F6', '#EF4444'];

  @override
  void dispose() {
    _nameCtrl.dispose();
    _descCtrl.dispose();
    _startCtrl.dispose();
    _endCtrl.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    final name = _nameCtrl.text.trim();
    if (name.isEmpty) return;
    await AppScope.of(context).createProject({
      'name': name,
      'description': _descCtrl.text.trim(),
      'color': _color,
      'startDate': _startCtrl.text.trim(),
      'deadline': _endCtrl.text.trim().isEmpty ? 'Dec 31' : _endCtrl.text.trim(),
    });
    if (mounted) Navigator.of(context).pop();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: Column(
        children: [
          const VoiceTopBar(title: 'Create Project'),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.all(20),
              children: [
                const Text('Project Name', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 6),
                TextField(controller: _nameCtrl, decoration: voiceInputDecoration('e.g. Product Launch')),
                const SizedBox(height: 18),
                const Text('Description', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 6),
                TextField(controller: _descCtrl, maxLines: 3, decoration: voiceInputDecoration('Brief description of the project...')),
                const SizedBox(height: 18),
                const Text('Color', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                const SizedBox(height: 8),
                Row(
                  children: _colors.map((hex) {
                    final active = _color == hex;
                    final c = Color(int.parse('FF${hex.substring(1)}', radix: 16));
                    return GestureDetector(
                      onTap: () => setState(() => _color = hex),
                      child: Container(
                        width: 36,
                        height: 36,
                        margin: const EdgeInsets.only(right: 12),
                        decoration: BoxDecoration(
                          color: c,
                          shape: BoxShape.circle,
                          border: active ? Border.all(color: AppColors.text, width: 3) : null,
                        ),
                      ),
                    );
                  }).toList(),
                ),
                const SizedBox(height: 18),
                Row(
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text('Start Date', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                          const SizedBox(height: 6),
                          TextField(controller: _startCtrl, decoration: voiceInputDecoration('YYYY-MM-DD')),
                        ],
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text('Deadline', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                          const SizedBox(height: 6),
                          TextField(controller: _endCtrl, decoration: voiceInputDecoration('YYYY-MM-DD')),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 22),
                PrimaryButton(label: 'Create Project', onPressed: _submit),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
