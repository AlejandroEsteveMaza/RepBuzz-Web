import assert from 'node:assert/strict';
import test from 'node:test';
import { entryTarget } from '../src/lib/locales.ts';

test('an undetermined language never masks a later supported preference', () => {
  assert.deepEqual(
    [['und', 'fr-FR'], ['und-PT', 'ja-JP'], ['und']].map(languages => entryTarget('/', null, languages)),
    ['/fr/', '/ja/', '/en/'],
  );
});
