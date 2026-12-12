import test from 'node:test';
import assert from 'node:assert/strict';
import { blockers } from '../src/dashboard/visibility.ts';

const expert = { id: '1', active: true, email_verified: true, display_name: 'Ada', has_directory_name: true };
test('public listing requires approval, verification and a confirmed public name', () => {
  assert.deepEqual(blockers(expert), []);
  assert.deepEqual(blockers({ ...expert, active: false, email_verified: false, has_directory_name: false }),
    ['Approval pending', 'Email unverified', 'Public name unconfirmed']);
  for (const display_name of ['   ', ' a@example.test ']) {
    assert.deepEqual(blockers({ ...expert, display_name }), ['Valid display name required']);
  }
  assert.deepEqual(blockers({ ...expert, display_name: '@Editorial' }), []);
});
