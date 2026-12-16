import 'package:firebase_auth/firebase_auth.dart';
import 'package:material_ui/material_ui.dart';
import '../services/auth_service.dart';

class AuthProvider extends ChangeNotifier {
  final AuthService _service = AuthService();

  User? _user;
  bool _loading = false;
  String? _error;

  User?   get user          => _user;
  bool    get isAuthenticated => _user != null;
  bool    get isLoading     => _loading;
  String? get error         => _error;

  AuthProvider() {
    _service.authStateChanges.listen((u) {
      _user = u;
      notifyListeners();
    });
  }

  Future<bool> signInWithGoogle() async {
    _loading = true;
    _error   = null;
    notifyListeners();
    try {
      final result = await _service.signInWithGoogle();
      _loading = false;
      notifyListeners();
      return result != null;
    } on SignInCancelledException {
      // Account picker dismissed — not an error; _error stays null so the
      // UI can stay silent instead of showing a fake failure.
      _loading = false;
      notifyListeners();
      return false;
    } on ProfileSaveException catch (e) {
      // Google sign-in succeeded; Firestore profile write failed.
      _error = 'profile-save: $e';
      debugPrint('Profile save after sign-in failed: $e');
      _loading = false;
      notifyListeners();
      return false;
    } catch (e) {
      // Google Sign-In itself failed (e.g. signing fingerprint not
      // registered in the Firebase console → PlatformException 10).
      _error = e.toString();
      debugPrint('Google sign-in failed: $e');
      _loading = false;
      notifyListeners();
      return false;
    }
  }

  Future<void> signOut() async {
    await _service.signOut();
  }
}
