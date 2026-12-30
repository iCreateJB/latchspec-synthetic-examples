import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nextJob } from '../src/queue.mjs';

test('highest priority ready job wins', () => {
  const jobs = [{ priority: 3, readyAt: 20 }, { priority: 1, readyAt: 1 }];
  assert.equal(nextJob(jobs, 15).priority, 1);
  assert.equal(nextJob(jobs, 0), null);
});
