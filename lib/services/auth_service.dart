import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:google_sign_in/google_sign_in.dart';
import '../models/user_model.dart';

/// Thrown when the Google account picker is dismissed without choosing an
/// account. This is a user cancel, not a failure — the UI stays silent.
class SignInCancelledException implements Exception {
  const SignInCancelledException();
}

/// Thrown when Google sign-in itself succeeded but writing the user's
/// profile document to Firestore failed (e.g. rules not deployed).
/// Distinguishes a Firestore problem from a Google Sign-In problem.
class ProfileSaveException implements Exception {
  ProfileSaveException(this.cause);
  final Object cause;
  @override
  String toString() => cause.toString();
}

class AuthService {
  final FirebaseAuth _auth = FirebaseAuth.instance;
  final GoogleSignIn _googleSignIn = GoogleSignIn();
  final FirebaseFirestore _db = FirebaseFirestore.instance;

  Stream<User?> get authStateChanges => _auth.authStateChanges();
  User? get currentUser => _auth.currentUser;

  /// Signs in with Google and saves user doc to Firestore on first login.
  Future<UserModel?> signInWithGoogle() async {
    // Open the Google account picker
    final GoogleSignInAccount? googleUser = await _googleSignIn.signIn();
    if (googleUser == null) throw const SignInCancelledException();

    final GoogleSignInAuthentication googleAuth =
        await googleUser.authentication;

    final credential = GoogleAuthProvider.credential(
      accessToken: googleAuth.accessToken,
      idToken: googleAuth.idToken,
    );

    final UserCredential userCred =
        await _auth.signInWithCredential(credential);
    final User? user = userCred.user;
    if (user == null) return null;

    final model = UserModel(
      uid: user.uid,
      name: user.displayName ?? 'CampusTrust User',
      email: user.email ?? '',
    );

    // Merge so existing data is never overwritten on repeat sign-ins.
    // Isolated so a Firestore rules failure is reported as a profile-save
    // error, not as a sign-in failure (the Google sign-in already worked).
    try {
      await _db
          .collection('users')
          .doc(user.uid)
          .set(model.toMap(), SetOptions(merge: true));
    } catch (e) {
      throw ProfileSaveException(e);
    }

    return model;
  }

  Future<void> signOut() async {
    await Future.wait([
      _googleSignIn.signOut(),
      _auth.signOut(),
    ]);
  }
}
