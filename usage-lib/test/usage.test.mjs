import { test } from 'node:test';
import assert from 'node:assert/strict';
import { billableUnits } from '../src/usage.mjs';

test('count the first copy of each workspace event once', () => {
  const event = { workspace: 'a', id: 'r1', units: 3 };
  assert.equal(billableUnits([event, { ...event, units: 4 }, { ...event, id: 'r2' }]), 6);
});
