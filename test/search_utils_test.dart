import 'package:campustrust/utils/search_utils.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  group('SearchUtils.generateSearchKeywords', () {
    test('generates every lowercase prefix of every word, in order', () {
      final keywords = SearchUtils.generateSearchKeywords('Boda Rider');

      expect(
        keywords,
        ['b', 'bo', 'bod', 'boda', 'r', 'ri', 'rid', 'ride', 'rider'],
      );
    });

    test('deduplicates prefixes shared between words', () {
      final keywords = SearchUtils.generateSearchKeywords('cat car');

      expect(keywords, ['c', 'ca', 'cat', 'car']);
    });

    test('is case-insensitive and never emits uppercase tokens', () {
      final keywords = SearchUtils.generateSearchKeywords('UMU Nkozi');

      expect(keywords, contains('umu'));
      expect(keywords, contains('nko'));
      expect(keywords, isNot(contains('UMU')));
    });

    test('returns an empty list for blank input', () {
      expect(SearchUtils.generateSearchKeywords(''), isEmpty);
      expect(SearchUtils.generateSearchKeywords('   '), isEmpty);
    });
  });
}
