import test from 'node:test';
import assert from 'node:assert/strict';
import { recordDay, currentStreak, streakLine, sanitizeStreak, emptyStreak, loadStreak, saveStreak, STREAK_KEY } from '../lib/streak.js';
import { localDate, addDays } from '../lib/review-deck.js';

const study = (days, start = emptyStreak()) => days.reduce(recordDay, start);

test('consecutive days add up, once per day, across month and year ends', () => {
  const s = study(['2026-12-30', '2026-12-31', '2026-12-31', '2027-01-01']);
  assert.deepEqual(s, { last: '2027-01-01', count: 3, best: 3 });
  assert.equal(recordDay(s, '2027-01-01'), s, 'nothing to save the second time');
  assert.equal(study(['2028-02-28', '2028-02-29', '2028-03-01']).count, 3);
});

test('a missed day starts again at 1 and keeps the best', () => {
  const s = study(['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-05']);
  assert.deepEqual(s, { last: '2026-12-05', count: 1, best: 3 });
});

test('the run is alive until a whole day is missed', () => {
  const s = study(['2026-12-21', '2026-12-22']);
  assert.equal(currentStreak(s, '2026-12-22'), 2);
  assert.equal(currentStreak(s, '2026-12-23'), 2);
  assert.equal(currentStreak(s, '2026-12-24'), 0);
  assert.equal(currentStreak(emptyStreak(), '2026-12-24'), 0);
});

test('daylight-saving changes and late nights use the local calendar date', () => {
  // US clocks change on 2026-03-08 and 2026-11-01. Whatever zone the tests run in, noon to noon is one calendar day.
  for (const [y, m, d] of [[2026, 2, 7], [2026, 9, 31]]) {
    const dates = [0, 1, 2].map((n) => localDate(new Date(y, m, d + n, 12)));
    assert.equal(study(dates).count, 3);
  }
  const night = localDate(new Date(2026, 11, 22, 23, 59));
  const after = localDate(new Date(2026, 11, 23, 0, 1));
  assert.equal(study([night, after]).count, 2);
});

test('flying west does not break the run or count a day twice', () => {
  const s = study(['2026-12-21', '2026-12-22']);
  const landed = recordDay(s, '2026-12-21');
  assert.equal(landed, s);
  assert.equal(study(['2026-12-22', '2026-12-23'], landed).count, 3);
  assert.equal(currentStreak(s, '2026-12-21'), 2);
});

test('a clock that was wrong does not freeze the streak in the future', () => {
  const s = { last: '2030-01-01', count: 5, best: 5 };
  const fixed = recordDay(s, '2026-12-22');
  assert.deepEqual(fixed, { last: '2026-12-22', count: 5, best: 5 });
  assert.equal(recordDay(fixed, addDays('2026-12-22', 1)).count, 6);
});

test('the line says whether today is done, and shows the best only when it is longer', () => {
  assert.equal(streakLine(study(['2026-12-22']), '2026-12-22'), 'Streak: 1 day. Today is done.');
  assert.equal(streakLine({ last: '2026-12-22', count: 3, best: 8 }, '2026-12-23'), 'Streak: 3 days. Answer one question today to keep it. Best: 8.');
  assert.equal(streakLine({ last: '2026-12-20', count: 3, best: 8 }, '2026-12-23'), '');
});

test('saved streaks round-trip; corrupt, hostile, or blocked storage starts from nothing', () => {
  const data = {};
  const storage = { getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = v; } };
  const s = study(['2026-12-21', '2026-12-22']);
  saveStreak(s, storage);
  assert.deepEqual(loadStreak(storage), s);
  for (const bad of ['{bad', 'null', '[]', '{"last":"x","count":2}', '{"last":"2026-12-22","count":-1}', '{"last":"2026-12-22","count":"9"}']) {
    data[STREAK_KEY] = bad;
    assert.deepEqual(loadStreak(storage), emptyStreak(), bad);
  }
  assert.deepEqual(sanitizeStreak({ last: '2026-12-22', count: 1e9, best: 1 }), { last: '2026-12-22', count: 36500, best: 36500 });
  assert.deepEqual(loadStreak(null), emptyStreak());
  assert.doesNotThrow(() => saveStreak(s, null));
});
