import 'package:flutter/material.dart';

class AppColors {
  static const Color primary = Color(0xFF6C63FF);
  static const Color primaryDark = Color(0xFF5A52E0);
  static const Color primaryLight = Color(0xFFEEF0FF);
  static const Color secondary = Color(0xFFFF6584);
  static const Color accent = Color(0xFF43E97B);

  static const Color bg = Color(0xFFF7F8FC);
  static const Color card = Color(0xFFFFFFFF);
  static const Color text = Color(0xFF1A1D2E);
  static const Color textSecondary = Color(0xFF6B7280);
  static const Color textMuted = Color(0xFF9CA3AF);
  static const Color border = Color(0xFFE5E7EB);

  static const Color danger = Color(0xFFEF4444);
  static const Color dangerBg = Color(0xFFFEF2F2);
  static const Color warning = Color(0xFFF59E0B);
  static const Color warningBg = Color(0xFFFFFBEB);
  static const Color success = Color(0xFF10B981);
  static const Color successBg = Color(0xFFECFDF5);
  static const Color info = Color(0xFF3B82F6);
  static const Color infoBg = Color(0xFFEFF6FF);

  static const LinearGradient primaryGradient = LinearGradient(
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
    colors: [Color(0xFF6C63FF), Color(0xFF9C8FFF)],
  );

  static const LinearGradient splashGradient = LinearGradient(
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
    colors: [Color(0xFF6C63FF), Color(0xFF9C8FFF), Color(0xFFC4B5FD)],
  );

  static const LinearGradient darkStudioGradient = LinearGradient(
    begin: Alignment.topLeft,
    end: Alignment.bottomRight,
    colors: [Color(0xFF1A1D2E), Color(0xFF2D2B5E)],
  );
}

class AppTheme {
  static ThemeData build({Color accentColor = AppColors.primary, bool dark = false}) {
    final base = dark ? ThemeData.dark() : ThemeData.light();
    return base.copyWith(
      scaffoldBackgroundColor: dark ? const Color(0xFF111322) : AppColors.bg,
      primaryColor: accentColor,
      colorScheme: base.colorScheme.copyWith(
        primary: accentColor,
        secondary: AppColors.secondary,
        surface: dark ? const Color(0xFF1A1D2E) : AppColors.card,
      ),
      textTheme: base.textTheme.apply(
        bodyColor: dark ? Colors.white : AppColors.text,
        displayColor: dark ? Colors.white : AppColors.text,
      ),
      appBarTheme: const AppBarTheme(
        backgroundColor: AppColors.card,
        foregroundColor: AppColors.text,
        elevation: 0,
      ),
    );
  }
}
