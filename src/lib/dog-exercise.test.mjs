import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateExercise, BREEDS, BANDS } from './dog-exercise.mjs';

test('every breed points at a real band and an https source', () => {
  for (const [k, b] of Object.entries(BREEDS)) {
    assert.ok(BANDS[b.band], k);
    assert.match(b.source, /^https:\/\//, k);
  }
});

test('walk splits stay inside the Kennel Club band', () => {
  for (const [k, B] of Object.entries(BANDS)) {
    for (const [n, each] of [[B.walks, B.each], [B.seniorWalks, B.seniorEach]]) {
      if (B.maxPerDay) assert.ok(n * each[1] <= B.maxPerDay, k);
      else assert.ok(n * each[1] >= B.minPerDay || B.extra, k);
    }
  }
});

test('Labrador adult: more than 2 hours, 2 walks of 45–60 plus play', () => {
  const r = calculateExercise({ breed: 'labrador', stage: 'adult' });
  assert.equal(r.band, 'b120');
  assert.deepEqual(r.walks.each, [45, 60]);
  assert.ok(r.walks.extra);
});

test('puppy rule: 4-month Lab = 20 min up to twice a day', () => {
  const r = calculateExercise({ breed: 'labrador', stage: 'puppy', months: 4 });
  assert.deepEqual(r.walks.each, [20, 20]);
  assert.equal(r.puppyRule.capped, false);
});

test('puppy never exceeds the adult band: 6-month Yorkie capped at 15 per session', () => {
  const r = calculateExercise({ breed: 'yorkie', stage: 'puppy', months: 6 });
  assert.deepEqual(r.walks.each, [15, 15]);
  assert.equal(r.perDay.max, 30);
  assert.equal(r.puppyRule.capped, true);
});

test('flat-faced breeds flagged; checkbox can override; type fallback works', () => {
  assert.ok(calculateExercise({ breed: 'pug', stage: 'adult' }).notes.includes('flat'));
  assert.ok(!calculateExercise({ breed: 'pug', stage: 'adult', flatFaced: false }).notes.includes('flat'));
  const t = calculateExercise({ type: 'toy', stage: 'senior', arthritis: true });
  assert.equal(t.walks.count, 3);
  assert.ok(t.notes.includes('arthritis'));
});

test('exercise validation', () => {
  assert.throws(() => calculateExercise({ stage: 'adult' }));
  assert.throws(() => calculateExercise({ breed: 'nope', stage: 'adult' }));
  assert.throws(() => calculateExercise({ breed: 'pug', stage: 'old' }));
  assert.throws(() => calculateExercise({ breed: 'pug', stage: 'puppy', months: 1 }));
  assert.throws(() => calculateExercise({ breed: 'pug', stage: 'puppy', months: 3.5 }));
});
