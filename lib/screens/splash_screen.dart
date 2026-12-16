import 'dart:async';

import 'package:material_ui/material_ui.dart';

import '../theme/app_theme.dart';
import 'home_screen.dart';

/// Launch screen showing the README's splash design — logo mark,
/// CampusTrust wordmark, tagline and "UMU Nkozi" on the brand navy —
/// while the home screen loads, then handing over to [HomeScreen].
///
/// The native Android splash (flutter_native_splash) uses the same
/// artwork (`assets/icons/splash_art.png`), so the hand-off from the
/// system splash to this screen is seamless.
class SplashScreen extends StatefulWidget {
  const SplashScreen({super.key});

  @override
  State<SplashScreen> createState() => _SplashScreenState();
}

class _SplashScreenState extends State<SplashScreen> {
  static const _displayFor = Duration(milliseconds: 1500);

  @override
  void initState() {
    super.initState();
    Timer(_displayFor, () {
      if (!mounted) return;
      Navigator.of(context).pushReplacement(
        MaterialPageRoute<void>(builder: (_) => const HomeScreen()),
      );
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: AppColors.bgPrimary,
      // No fade-in: the system splash already shows this exact artwork,
      // so the first frame must match it instantly.
      body: SizedBox.expand(
        child: Image.asset(
          'assets/icons/splash_art.png',
          fit: BoxFit.contain,
          filterQuality: FilterQuality.medium,
        ),
      ),
    );
  }
}
