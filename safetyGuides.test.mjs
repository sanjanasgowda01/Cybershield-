import test from 'node:test';
import assert from 'node:assert/strict';
import { safetyGuides } from './src/data/safetyGuides.mjs';

test('safety guides include the core account-safety topics', () => {
  assert.deepEqual(safetyGuides.map((guide) => guide.title), [
    'Phishing attacks',
    'Weak passwords',
    'Reused passwords',
    'Suspicious logins',
  ]);
});

test('every safety guide has actionable prevention advice', () => {
  for (const guide of safetyGuides) {
    assert.ok(guide.prevent.length >= 3);
    assert.ok(guide.prevent.every((step) => step.trim().length > 0));
  }
});
