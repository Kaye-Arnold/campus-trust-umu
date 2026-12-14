import 'package:campustrust/models/user_model.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  group('UserModel', () {
    test('toMap serializes every field for Firestore', () {
      const user = UserModel(
        uid: 'user-1',
        name: 'Joana Belle',
        email: 'joana.belle@stu.umu.ac.ug',
      );

      expect(user.toMap(), {
        'uid': 'user-1',
        'name': 'Joana Belle',
        'email': 'joana.belle@stu.umu.ac.ug',
      });
    });
  });
}
