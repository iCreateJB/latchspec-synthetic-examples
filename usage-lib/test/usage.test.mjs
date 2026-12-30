import { test } from 'node:test';
import assert from 'node:assert/strict';
import { billableUnits } from '../src/usage.mjs';

test('count the first copy of each workspace event once', () => {
  const event = { workspace: 'a', id: 'r1', units: 3 };
  assert.equal(billableUnits([event, { ...event, units: 4 }, { ...event, id: 'r2' }]), 6);
});

test('issue-006: workspaces reusing an ID are billed separately', () => {
  const events = [
    { workspace: 'a', id: 'r1', units: 3 },
    { workspace: 'b', id: 'r1', units: 5 },
    { workspace: 'a', id: 'r1', units: 100 },
    { workspace: 'b', id: 'r1', units: 200 },
  ];
  const snapshot = structuredClone(events);
  assert.equal(billableUnits(events), 8);
  assert.deepEqual(events, snapshot);
});

test('issue-006: empty and delimiter-containing keys do not collide', () => {
  const pairs = [
    ['', ''], ['', 'a'], ['a', ''],
    ['a:b', 'c'], ['a', 'b:c'],
    ['a,b', 'c'], ['a', 'b,c'],
    ['a|b', 'c'], ['a', 'b|c'],
    ['a\0b', 'c'], ['a', 'b\0c'],
    ['a","b', 'c'], ['a', 'b","c'],
    ['__proto__', 'constructor'],
  ];
  const events = pairs.map(([workspace, id]) => ({ workspace, id, units: 1 }));
  assert.equal(billableUnits([...events, ...events]), pairs.length);
});
