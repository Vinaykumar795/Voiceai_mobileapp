import 'dart:async';
import 'package:flutter/material.dart';
import '../services/api_client.dart';
import '../state/app_scope.dart';
import '../theme/app_theme.dart';
import '../widgets/common_widgets.dart';

// 01_SplashScreen
class SplashScreen extends StatefulWidget {
  const SplashScreen({super.key});

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen> {
  Timer? _timer;

  @override
  void initState() {
    super.initState();
    _timer = Timer(const Duration(milliseconds: 2500), () {
      if (!mounted) return;
      final state = AppScope.of(context);
      if (state.isAuthenticated) {
        Navigator.of(context).pushReplacementNamed('/home');
      } else {
        Navigator.of(context).pushReplacementNamed('/onboarding-1');
      }
    });
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        width: double.infinity,
        height: double.infinity,
        decoration: const BoxDecoration(gradient: AppColors.splashGradient),
        child: Stack(
          children: [
            Center(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Container(
                    width: 100,
                    height: 100,
                    decoration: BoxDecoration(
                      color: Colors.white.withOpacity(0.2),
                      borderRadius: BorderRadius.circular(28),
                      boxShadow: const [
                        BoxShadow(color: Color(0x26000000), blurRadius: 32, offset: Offset(0, 8)),
                      ],
                    ),
                    alignment: Alignment.center,
                    child: const Text('🎙️', style: TextStyle(fontSize: 48)),
                  ),
                  const SizedBox(height: 24),
                  const Text(
                    'VoiceAI',
                    style: TextStyle(
                      color: Colors.white,
                      fontSize: 32,
                      fontWeight: FontWeight.w800,
                      letterSpacing: -0.5,
                    ),
                  ),
                  const SizedBox(height: 8),
                  Text(
                    'Task Manager',
                    style: TextStyle(color: Colors.white.withOpacity(0.8), fontSize: 15),
                  ),
                ],
              ),
            ),
            Positioned(
              bottom: 60,
              left: 0,
              right: 0,
              child: Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [0, 1, 2].map((i) {
                  return Container(
                    margin: const EdgeInsets.symmetric(horizontal: 4),
                    width: i == 0 ? 24 : 8,
                    height: 8,
                    decoration: BoxDecoration(
                      color: Colors.white.withOpacity(0.8),
                      borderRadius: BorderRadius.circular(4),
                    ),
                  );
                }).toList(),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

// 02_OnboardingOne
class OnboardingOneScreen extends StatelessWidget {
  const OnboardingOneScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return _OnboardingTemplate(
      emoji: '🎙️',
      gradient: const LinearGradient(colors: [Color(0xFFEEF0FF), Color(0xFFE0DBFF)]),
      title: 'Speak to Manage\nYour Tasks',
      subtitle: 'Just say "Add a meeting with John tomorrow at 3pm" and it\'s done. Your voice is your command.',
      activeDot: 0,
      primaryLabel: 'Next →',
      onPrimary: () => Navigator.of(context).pushNamed('/onboarding-2'),
    );
  }
}

// 03_OnboardingTwo
class OnboardingTwoScreen extends StatelessWidget {
  const OnboardingTwoScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return _OnboardingTemplate(
      emoji: '🤖',
      gradient: const LinearGradient(colors: [Color(0xFFFFF0F5), Color(0xFFFFD6E4)]),
      title: 'AI Learns Your\nWork Patterns',
      subtitle: 'Our AI analyzes your productivity patterns and automatically suggests the best time for each task.',
      activeDot: 1,
      primaryLabel: 'Next →',
      onPrimary: () => Navigator.of(context).pushNamed('/onboarding-3'),
      secondaryLabel: '← Back',
      onSecondary: () => Navigator.of(context).pop(),
    );
  }
}

// 04_OnboardingThree
class OnboardingThreeScreen extends StatelessWidget {
  const OnboardingThreeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return _OnboardingTemplate(
      emoji: '📊',
      gradient: const LinearGradient(colors: [Color(0xFFECFDF5), Color(0xFFD1FAE5)]),
      title: 'Track Progress &\nBoost Focus',
      subtitle: 'Real-time dashboards, focus timers, and team collaboration — all in one place.',
      activeDot: 2,
      primaryLabel: 'Get Started →',
      onPrimary: () => Navigator.of(context).pushNamed('/register'),
      secondaryLabel: 'Already have account',
      onSecondary: () => Navigator.of(context).pushNamed('/login'),
    );
  }
}

class _OnboardingTemplate extends StatelessWidget {
  final String emoji;
  final LinearGradient gradient;
  final String title;
  final String subtitle;
  final int activeDot;
  final String primaryLabel;
  final VoidCallback onPrimary;
  final String? secondaryLabel;
  final VoidCallback? onSecondary;

  const _OnboardingTemplate({
    required this.emoji,
    required this.gradient,
    required this.title,
    required this.subtitle,
    required this.activeDot,
    required this.primaryLabel,
    required this.onPrimary,
    this.secondaryLabel,
    this.onSecondary,
  });

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(28, 16, 28, 28),
          child: Column(
            children: [
              Align(
                alignment: Alignment.centerRight,
                child: TextButton(
                  onPressed: () => Navigator.of(context).pushReplacementNamed('/login'),
                  child: const Text(
                    'Skip',
                    style: TextStyle(color: AppColors.textSecondary, fontSize: 14, fontWeight: FontWeight.w600),
                  ),
                ),
              ),
              Expanded(
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Container(
                      width: 220,
                      height: 220,
                      decoration: BoxDecoration(
                        gradient: gradient,
                        borderRadius: BorderRadius.circular(40),
                      ),
                      alignment: Alignment.center,
                      child: Text(emoji, style: const TextStyle(fontSize: 90)),
                    ),
                    const SizedBox(height: 40),
                    Text(
                      title,
                      textAlign: TextAlign.center,
                      style: const TextStyle(
                        fontSize: 26,
                        fontWeight: FontWeight.w800,
                        color: AppColors.text,
                        height: 1.3,
                      ),
                    ),
                    const SizedBox(height: 14),
                    Text(
                      subtitle,
                      textAlign: TextAlign.center,
                      style: const TextStyle(
                        color: AppColors.textSecondary,
                        fontSize: 15,
                        height: 1.7,
                      ),
                    ),
                  ],
                ),
              ),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [0, 1, 2].map((i) {
                  return Container(
                    margin: const EdgeInsets.symmetric(horizontal: 4),
                    width: i == activeDot ? 24 : 8,
                    height: 8,
                    decoration: BoxDecoration(
                      color: i == activeDot ? AppColors.primary : AppColors.border,
                      borderRadius: BorderRadius.circular(4),
                    ),
                  );
                }).toList(),
              ),
              const SizedBox(height: 20),
              PrimaryButton(label: primaryLabel, onPressed: onPrimary),
              if (secondaryLabel != null && onSecondary != null) ...[
                const SizedBox(height: 12),
                OutlineButton(label: secondaryLabel!, onPressed: onSecondary),
              ],
            ],
          ),
        ),
      ),
    );
  }
}

// 05_LoginScreen
class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _emailCtrl = TextEditingController();
  final _passCtrl = TextEditingController();
  bool _show = false;
  bool _busy = false;
  String _error = '';

  @override
  void dispose() {
    _emailCtrl.dispose();
    _passCtrl.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    setState(() => _error = '');
    final email = _emailCtrl.text.trim();
    final pass = _passCtrl.text;
    if (email.isEmpty || pass.isEmpty) {
      setState(() => _error = 'Please enter your email and password.');
      return;
    }
    setState(() => _busy = true);
    try {
      await AppScope.of(context).login(email, pass);
      if (!mounted) return;
      Navigator.of(context).pushNamedAndRemoveUntil('/home', (_) => false);
    } on ApiException catch (err) {
      if (err.code == 'UNVERIFIED' && mounted) {
        Navigator.of(context).pushNamed('/otp-verify', arguments: {
          'email': err.email ?? email.toLowerCase(),
          'demoCode': err.demoCode,
        });
      } else {
        setState(() => _error = err.message);
      }
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(28, 24, 28, 32),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              InkWell(
                onTap: () => Navigator.of(context).maybePop(),
                borderRadius: BorderRadius.circular(10),
                child: Container(
                  width: 36,
                  height: 36,
                  decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(10)),
                  alignment: Alignment.center,
                  child: const Text('←', style: TextStyle(fontSize: 18)),
                ),
              ),
              const SizedBox(height: 24),
              const Text('Welcome back 👋', style: TextStyle(fontSize: 28, fontWeight: FontWeight.w800)),
              const SizedBox(height: 6),
              const Text(
                'Sign in to continue your productivity journey',
                style: TextStyle(color: AppColors.textSecondary, fontSize: 15),
              ),
              const SizedBox(height: 32),
              const Text('Email', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
              const SizedBox(height: 6),
              TextField(
                controller: _emailCtrl,
                keyboardType: TextInputType.emailAddress,
                decoration: voiceInputDecoration('you@example.com'),
              ),
              const SizedBox(height: 16),
              const Text('Password', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
              const SizedBox(height: 6),
              TextField(
                controller: _passCtrl,
                obscureText: !_show,
                onSubmitted: (_) => _submit(),
                decoration: voiceInputDecoration(
                  '••••••••',
                  suffixIcon: IconButton(
                    onPressed: () => setState(() => _show = !_show),
                    icon: Text(_show ? '🙈' : '👁', style: const TextStyle(fontSize: 16)),
                  ),
                ),
              ),
              Align(
                alignment: Alignment.centerRight,
                child: TextButton(
                  onPressed: () => Navigator.of(context).pushNamed('/forgot-password'),
                  child: const Text('Forgot Password?', style: TextStyle(color: AppColors.primary, fontSize: 13, fontWeight: FontWeight.w600)),
                ),
              ),
              if (_error.isNotEmpty) ...[
                Text(_error, style: const TextStyle(color: AppColors.danger, fontSize: 14)),
                const SizedBox(height: 12),
              ],
              const SizedBox(height: 8),
              PrimaryButton(
                label: _busy ? 'Signing in…' : 'Sign In',
                loading: _busy,
                onPressed: _submit,
              ),
              const SizedBox(height: 24),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const Text("Don't have an account? ", style: TextStyle(color: AppColors.textSecondary, fontSize: 14)),
                  GestureDetector(
                    onTap: () => Navigator.of(context).pushNamed('/register'),
                    child: const Text('Sign Up', style: TextStyle(color: AppColors.primary, fontWeight: FontWeight.w700, fontSize: 14)),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}

// 06_RegisterScreen
class RegisterScreen extends StatefulWidget {
  const RegisterScreen({super.key});

  @override
  State<RegisterScreen> createState() => _RegisterScreenState();
}

class _RegisterScreenState extends State<RegisterScreen> {
  final _firstCtrl = TextEditingController();
  final _lastCtrl = TextEditingController();
  final _emailCtrl = TextEditingController();
  final _passCtrl = TextEditingController();
  final _confirmCtrl = TextEditingController();
  String _error = '';
  bool _busy = false;

  @override
  void dispose() {
    _firstCtrl.dispose();
    _lastCtrl.dispose();
    _emailCtrl.dispose();
    _passCtrl.dispose();
    _confirmCtrl.dispose();
    super.dispose();
  }

  Future<void> _submit() async {
    setState(() => _error = '');
    final first = _firstCtrl.text.trim();
    final last = _lastCtrl.text.trim();
    final email = _emailCtrl.text.trim();
    final pass = _passCtrl.text;
    final confirm = _confirmCtrl.text;

    if (first.isEmpty || last.isEmpty) return setState(() => _error = 'Please enter your first and last name.');
    if (!RegExp(r'^[^\s@]+@[^\s@]+\.[^\s@]+$').hasMatch(email)) {
      return setState(() => _error = 'Please enter a valid email address.');
    }
    if (pass.length < 8) return setState(() => _error = 'Password must be at least 8 characters.');
    if (pass != confirm) return setState(() => _error = 'Passwords do not match.');

    setState(() => _busy = true);
    try {
      final res = await AppScope.of(context).register(
        firstName: first,
        lastName: last,
        email: email,
        password: pass,
      );
      if (!mounted) return;
      Navigator.of(context).pushNamed('/otp-verify', arguments: {
        'email': email.toLowerCase(),
        'demoCode': res['demoCode'],
      });
    } on ApiException catch (e) {
      setState(() => _error = e.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(28, 24, 28, 32),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              InkWell(
                onTap: () => Navigator.of(context).maybePop(),
                borderRadius: BorderRadius.circular(10),
                child: Container(
                  width: 36,
                  height: 36,
                  decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(10)),
                  alignment: Alignment.center,
                  child: const Text('←', style: TextStyle(fontSize: 18)),
                ),
              ),
              const SizedBox(height: 24),
              const Text('Create Account', style: TextStyle(fontSize: 28, fontWeight: FontWeight.w800)),
              const SizedBox(height: 6),
              const Text('Start your 14-day free trial today', style: TextStyle(color: AppColors.textSecondary, fontSize: 15)),
              const SizedBox(height: 28),
              Row(
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text('First Name', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                        const SizedBox(height: 6),
                        TextField(controller: _firstCtrl, decoration: voiceInputDecoration('John')),
                      ],
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Text('Last Name', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
                        const SizedBox(height: 6),
                        TextField(controller: _lastCtrl, decoration: voiceInputDecoration('Doe')),
                      ],
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 14),
              const Text('Email', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
              const SizedBox(height: 6),
              TextField(controller: _emailCtrl, keyboardType: TextInputType.emailAddress, decoration: voiceInputDecoration('you@example.com')),
              const SizedBox(height: 14),
              const Text('Password', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
              const SizedBox(height: 6),
              TextField(controller: _passCtrl, obscureText: true, decoration: voiceInputDecoration('Min. 8 characters')),
              const SizedBox(height: 14),
              const Text('Confirm Password', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
              const SizedBox(height: 6),
              TextField(controller: _confirmCtrl, obscureText: true, onSubmitted: (_) => _submit(), decoration: voiceInputDecoration('Repeat password')),
              const SizedBox(height: 14),
              RichText(
                text: const TextSpan(
                  style: TextStyle(fontSize: 12, color: AppColors.textMuted, height: 1.6),
                  children: [
                    TextSpan(text: 'By signing up, you agree to our '),
                    TextSpan(text: 'Terms of Service', style: TextStyle(color: AppColors.primary, fontWeight: FontWeight.w600)),
                    TextSpan(text: ' and '),
                    TextSpan(text: 'Privacy Policy', style: TextStyle(color: AppColors.primary, fontWeight: FontWeight.w600)),
                  ],
                ),
              ),
              if (_error.isNotEmpty) ...[
                const SizedBox(height: 10),
                Text(_error, style: const TextStyle(color: AppColors.danger, fontSize: 14)),
              ],
              const SizedBox(height: 16),
              PrimaryButton(label: _busy ? 'Creating account…' : 'Create Account →', loading: _busy, onPressed: _submit),
              const SizedBox(height: 16),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const Text('Already have an account? ', style: TextStyle(color: AppColors.textSecondary, fontSize: 14)),
                  GestureDetector(
                    onTap: () => Navigator.of(context).pushNamed('/login'),
                    child: const Text('Sign In', style: TextStyle(color: AppColors.primary, fontWeight: FontWeight.w700, fontSize: 14)),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}

// 07_ForgotPassword
class ForgotPasswordScreen extends StatefulWidget {
  const ForgotPasswordScreen({super.key});

  @override
  State<ForgotPasswordScreen> createState() => _ForgotPasswordScreenState();
}

class _ForgotPasswordScreenState extends State<ForgotPasswordScreen> {
  final _emailCtrl = TextEditingController();

  @override
  void dispose() {
    _emailCtrl.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(28, 24, 28, 32),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              InkWell(
                onTap: () => Navigator.of(context).maybePop(),
                borderRadius: BorderRadius.circular(10),
                child: Container(
                  width: 36,
                  height: 36,
                  decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(10)),
                  alignment: Alignment.center,
                  child: const Text('←', style: TextStyle(fontSize: 18)),
                ),
              ),
              const SizedBox(height: 24),
              const Text('🔐', style: TextStyle(fontSize: 56)),
              const SizedBox(height: 20),
              const Text('Forgot Password?', style: TextStyle(fontSize: 26, fontWeight: FontWeight.w800)),
              const SizedBox(height: 8),
              const Text(
                "No worries! Enter your email and we'll send you a reset link.",
                style: TextStyle(color: AppColors.textSecondary, fontSize: 15, height: 1.6),
              ),
              const SizedBox(height: 32),
              const Text('Email Address', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
              const SizedBox(height: 6),
              TextField(controller: _emailCtrl, keyboardType: TextInputType.emailAddress, decoration: voiceInputDecoration('you@example.com')),
              const SizedBox(height: 24),
              PrimaryButton(
                label: 'Send Reset Link',
                onPressed: () {
                  final email = _emailCtrl.text.trim();
                  Navigator.of(context).pushNamed('/otp-verify', arguments: {'email': email.isEmpty ? 'you@example.com' : email});
                },
              ),
              const Spacer(),
              Center(
                child: TextButton(
                  onPressed: () => Navigator.of(context).pushReplacementNamed('/login'),
                  child: const Text('← Back to Sign In', style: TextStyle(color: AppColors.primary, fontWeight: FontWeight.w600, fontSize: 14)),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

// 08_OTPVerify
class OtpVerifyScreen extends StatefulWidget {
  final String? email;
  final String? demoCode;

  const OtpVerifyScreen({super.key, this.email, this.demoCode});

  @override
  State<OtpVerifyScreen> createState() => _OtpVerifyScreenState();
}

class _OtpVerifyScreenState extends State<OtpVerifyScreen> {
  final List<TextEditingController> _ctrls = List.generate(6, (_) => TextEditingController());
  final List<FocusNode> _nodes = List.generate(6, (_) => FocusNode());
  String? _demoCode;
  String _error = '';
  String _info = '';
  bool _busy = false;

  @override
  void initState() {
    super.initState();
    _demoCode = widget.demoCode;
  }

  @override
  void dispose() {
    for (final c in _ctrls) {
      c.dispose();
    }
    for (final n in _nodes) {
      n.dispose();
    }
    super.dispose();
  }

  Future<void> _submit() async {
    final email = widget.email ?? '';
    final code = _ctrls.map((c) => c.text).join();
    if (code.length < 6) return setState(() => _error = 'Please enter the 6-digit code.');
    setState(() {
      _error = '';
      _busy = true;
    });
    try {
      await AppScope.of(context).verifyCode(email, code);
      if (!mounted) return;
      Navigator.of(context).pushReplacementNamed('/profile-setup');
    } on ApiException catch (e) {
      setState(() => _error = e.message);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _resend() async {
    final email = widget.email ?? '';
    setState(() => _error = '');
    try {
      final res = await AppScope.of(context).resendCode(email);
      setState(() {
        _demoCode = res['demoCode'] as String?;
        _info = 'A new code has been sent.';
      });
    } on ApiException catch (e) {
      setState(() => _error = e.message);
    }
  }

  @override
  Widget build(BuildContext context) {
    final email = widget.email ?? 'you@example.com';
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: SafeArea(
        child: SingleChildScrollView(
          padding: const EdgeInsets.fromLTRB(28, 24, 28, 32),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              InkWell(
                onTap: () => Navigator.of(context).maybePop(),
                borderRadius: BorderRadius.circular(10),
                child: Container(
                  width: 36,
                  height: 36,
                  decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(10)),
                  alignment: Alignment.center,
                  child: const Text('←', style: TextStyle(fontSize: 18)),
                ),
              ),
              const SizedBox(height: 24),
              const Text('📱', style: TextStyle(fontSize: 56)),
              const SizedBox(height: 20),
              const Text('Verify Email', style: TextStyle(fontSize: 26, fontWeight: FontWeight.w800)),
              const SizedBox(height: 8),
              RichText(
                text: TextSpan(
                  style: const TextStyle(color: AppColors.textSecondary, fontSize: 15, height: 1.6),
                  children: [
                    const TextSpan(text: 'Enter the 6-digit code sent to '),
                    TextSpan(text: email, style: const TextStyle(fontWeight: FontWeight.w700, color: AppColors.text)),
                  ],
                ),
              ),
              const SizedBox(height: 24),
              if (_demoCode != null)
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 12),
                  margin: const EdgeInsets.only(bottom: 24),
                  decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(12)),
                  child: RichText(
                    text: TextSpan(
                      style: const TextStyle(fontSize: 13, color: AppColors.textSecondary, height: 1.5),
                      children: [
                        const TextSpan(text: 'No email service is connected in this build, so your code is shown here: '),
                        TextSpan(text: _demoCode, style: const TextStyle(fontWeight: FontWeight.w800, color: AppColors.text, letterSpacing: 2)),
                      ],
                    ),
                  ),
                ),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: List.generate(6, (i) {
                  return Container(
                    width: 46,
                    height: 56,
                    margin: const EdgeInsets.symmetric(horizontal: 4),
                    child: TextField(
                      controller: _ctrls[i],
                      focusNode: _nodes[i],
                      maxLength: 1,
                      keyboardType: TextInputType.number,
                      textAlign: TextAlign.center,
                      style: const TextStyle(fontSize: 22, fontWeight: FontWeight.w700),
                      decoration: InputDecoration(
                        counterText: '',
                        filled: true,
                        fillColor: Colors.white,
                        contentPadding: EdgeInsets.zero,
                        enabledBorder: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(12),
                          borderSide: BorderSide(
                            color: _ctrls[i].text.isNotEmpty ? AppColors.primary : AppColors.border,
                            width: 2,
                          ),
                        ),
                        focusedBorder: OutlineInputBorder(
                          borderRadius: BorderRadius.circular(12),
                          borderSide: const BorderSide(color: AppColors.primary, width: 2),
                        ),
                      ),
                      onChanged: (v) {
                        setState(() => _error = '');
                        if (v.isNotEmpty && i < 5) {
                          _nodes[i + 1].requestFocus();
                        } else if (v.isEmpty && i > 0) {
                          _nodes[i - 1].requestFocus();
                        }
                      },
                    ),
                  );
                }),
              ),
              const SizedBox(height: 20),
              if (_error.isNotEmpty)
                Center(child: Text(_error, style: const TextStyle(color: AppColors.danger, fontSize: 14))),
              if (_info.isNotEmpty && _error.isEmpty)
                Center(child: Text(_info, style: const TextStyle(color: AppColors.textSecondary, fontSize: 14))),
              const SizedBox(height: 16),
              PrimaryButton(label: 'Verify →', loading: _busy, onPressed: _submit),
              const SizedBox(height: 24),
              Row(
                mainAxisAlignment: MainAxisAlignment.center,
                children: [
                  const Text("Didn't receive it? ", style: TextStyle(color: AppColors.textSecondary, fontSize: 14)),
                  GestureDetector(
                    onTap: _resend,
                    child: const Text('Resend Code', style: TextStyle(color: AppColors.primary, fontWeight: FontWeight.w700, fontSize: 14)),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}

// 09_ProfileSetup
class ProfileSetupScreen extends StatefulWidget {
  const ProfileSetupScreen({super.key});

  @override
  State<ProfileSetupScreen> createState() => _ProfileSetupScreenState();
}

class _ProfileSetupScreenState extends State<ProfileSetupScreen> {
  final _nameCtrl = TextEditingController();
  String _role = '';
  bool _initialized = false;

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (!_initialized) {
      final p = AppScope.of(context).profile;
      _nameCtrl.text = '${p['firstName'] ?? ''} ${p['lastName'] ?? ''}'.trim();
      _role = (p['roleTag'] as String?) ?? '';
      _initialized = true;
    }
  }

  @override
  void dispose() {
    _nameCtrl.dispose();
    super.dispose();
  }

  Future<void> _continue() async {
    final parts = _nameCtrl.text.trim().split(RegExp(r'\s+'));
    final first = parts.isNotEmpty && parts.first.isNotEmpty ? parts.first : 'John';
    final last = parts.length > 1 ? parts.sublist(1).join(' ') : '';
    await AppScope.of(context).updateProfile({
      'firstName': first,
      'lastName': last.isEmpty ? 'Doe' : last,
      'roleTag': _role,
    });
    if (mounted) Navigator.of(context).pushNamed('/permissions');
  }

  @override
  Widget build(BuildContext context) {
    const roles = ['Student', 'Developer', 'Designer', 'Manager', 'Entrepreneur', 'Other'];
    return Scaffold(
      backgroundColor: AppColors.bg,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(28, 24, 28, 32),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text('👤', style: TextStyle(fontSize: 40)),
              const SizedBox(height: 20),
              const Text('Set Up Your Profile', style: TextStyle(fontSize: 26, fontWeight: FontWeight.w800)),
              const SizedBox(height: 8),
              const Text('Help us personalize your experience', style: TextStyle(color: AppColors.textSecondary, fontSize: 15)),
              const SizedBox(height: 28),
              Center(
                child: Stack(
                  children: [
                    Container(
                      width: 90,
                      height: 90,
                      decoration: const BoxDecoration(
                        shape: BoxShape.circle,
                        gradient: LinearGradient(colors: [Color(0xFF6C63FF), Color(0xFFC4B5FD)]),
                      ),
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
                        child: const Text('+', style: TextStyle(color: Colors.white, fontSize: 14, fontWeight: FontWeight.bold)),
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 20),
              const Text('Display Name', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
              const SizedBox(height: 6),
              TextField(controller: _nameCtrl, decoration: voiceInputDecoration('John Doe')),
              const SizedBox(height: 20),
              const Text('I am a...', style: TextStyle(fontSize: 13, fontWeight: FontWeight.w600, color: AppColors.textSecondary)),
              const SizedBox(height: 10),
              Wrap(
                spacing: 10,
                runSpacing: 10,
                children: roles.map((r) {
                  final selected = _role == r;
                  return GestureDetector(
                    onTap: () => setState(() => _role = r),
                    child: Container(
                      padding: const EdgeInsets.symmetric(horizontal: 18, vertical: 8),
                      decoration: BoxDecoration(
                        color: selected ? AppColors.primaryLight : Colors.white,
                        borderRadius: BorderRadius.circular(20),
                        border: Border.all(color: selected ? AppColors.primary : AppColors.border, width: 1.5),
                      ),
                      child: Text(
                        r,
                        style: TextStyle(
                          fontSize: 13,
                          fontWeight: FontWeight.w600,
                          color: selected ? AppColors.primary : AppColors.textSecondary,
                        ),
                      ),
                    ),
                  );
                }).toList(),
              ),
              const Spacer(),
              PrimaryButton(label: 'Continue →', onPressed: _continue),
            ],
          ),
        ),
      ),
    );
  }
}

// 10_PermissionsScreen
class PermissionsScreen extends StatefulWidget {
  const PermissionsScreen({super.key});

  @override
  State<PermissionsScreen> createState() => _PermissionsScreenState();
}

class _PermissionsScreenState extends State<PermissionsScreen> {
  Map<String, bool> _granted = {'mic': false, 'notif': false, 'cal': false};

  Future<void> _saveAndGo(bool allowAll) async {
    final next = allowAll ? {'mic': true, 'notif': true, 'cal': true} : _granted;
    await AppScope.of(context).updatePreferences({'permissions': next});
    if (mounted) Navigator.of(context).pushNamedAndRemoveUntil('/home', (_) => false);
  }

  @override
  Widget build(BuildContext context) {
    const perms = [
      {'key': 'mic', 'icon': '🎙️', 'title': 'Microphone', 'desc': 'Required for voice commands and dictation', 'color': Color(0xFFEEF0FF)},
      {'key': 'notif', 'icon': '🔔', 'title': 'Notifications', 'desc': 'Get reminders and task alerts on time', 'color': Color(0xFFFFFBEB)},
      {'key': 'cal', 'icon': '📅', 'title': 'Calendar Access', 'desc': 'Sync tasks with your device calendar', 'color': Color(0xFFECFDF5)},
    ];

    return Scaffold(
      backgroundColor: AppColors.bg,
      body: SafeArea(
        child: Padding(
          padding: const EdgeInsets.fromLTRB(28, 24, 28, 32),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Text('🔒', style: TextStyle(fontSize: 48)),
              const SizedBox(height: 20),
              const Text('App Permissions', style: TextStyle(fontSize: 26, fontWeight: FontWeight.w800)),
              const SizedBox(height: 8),
              const Text(
                'We need a few permissions to give you the best experience',
                style: TextStyle(color: AppColors.textSecondary, fontSize: 15),
              ),
              const SizedBox(height: 28),
              ...perms.map((p) {
                final key = p['key'] as String;
                final val = _granted[key] ?? false;
                return Padding(
                  padding: const EdgeInsets.only(bottom: 14),
                  child: VoiceCard(
                    child: Row(
                      children: [
                        Container(
                          width: 52,
                          height: 52,
                          decoration: BoxDecoration(color: p['color'] as Color, borderRadius: BorderRadius.circular(14)),
                          alignment: Alignment.center,
                          child: Text(p['icon'] as String, style: const TextStyle(fontSize: 24)),
                        ),
                        const SizedBox(width: 16),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(p['title'] as String, style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 15)),
                              const SizedBox(height: 2),
                              Text(p['desc'] as String, style: const TextStyle(fontSize: 12, color: AppColors.textSecondary, height: 1.5)),
                            ],
                          ),
                        ),
                        TogglePill(
                          value: val,
                          onChanged: (v) => setState(() => _granted = {..._granted, key: v}),
                        ),
                      ],
                    ),
                  ),
                );
              }),
              const Spacer(),
              PrimaryButton(label: 'Allow All & Continue →', onPressed: () => _saveAndGo(true)),
              const SizedBox(height: 12),
              OutlineButton(label: 'Skip for Now', onPressed: () => _saveAndGo(false)),
            ],
          ),
        ),
      ),
    );
  }
}
