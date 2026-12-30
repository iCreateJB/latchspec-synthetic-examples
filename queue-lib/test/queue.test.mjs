import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nextJob } from '../src/queue.mjs';

test('highest priority ready job wins', () => {
  const jobs = [{ priority: 3, readyAt: 20 }, { priority: 1, readyAt: 1 }];
  assert.equal(nextJob(jobs, 15).priority, 1);
  assert.equal(nextJob(jobs, 0), null);
});

test('issue-007: does not reorder the input', () => {
  const first = { priority: 1, readyAt: 5 };
  const second = { priority: 2, readyAt: 5 };
  const jobs = [first, second];
  assert.equal(nextJob(jobs, 5), second);
  assert.equal(jobs[0], first);
  assert.equal(jobs[1], second);
});

test('issue-007: accepts frozen input, ties, negative priorities and no match', () => {
  const low = { priority: -5, readyAt: 0 };
  const tieA = { priority: -1, readyAt: 5 };
  const tieB = { priority: -1, readyAt: 5 };
  const later = { priority: 9, readyAt: 6 };
  const jobs = Object.freeze([low, tieA, tieB, later]);
  assert.equal(nextJob(jobs, 5), tieA);
  assert.equal(nextJob(jobs, 4), low);
  assert.equal(nextJob(jobs, -1), null);
  assert.equal(nextJob(Object.freeze([]), 5), null);
});
