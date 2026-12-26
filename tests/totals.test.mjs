import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { addSession, loadTotals, sanitizeTotals, saveTotals, scoreTotals } from '../lib/totals.js';
import { createSession, scoreSession } from '../lib/core.js';
import { collect, makeBackup, parseBackup, applyBackup } from '../lib/store.js';
import { totalsKey } from '../lib/tracks.js';
import { taxonomy, makeBank } from './fixtures.mjs';

const bank = makeBank(1000);
const lookup = new Map(bank.map((q) => [q.id, q]));
const wrong = (q) => (q.answer === 'A' ? 'B' : 'A');
const memory = (init = {}) => {
  const data = { ...init };
  return { data, getItem: (k) => data[k] ?? null, setItem: (k, v) => { data[k] = String(v); }, removeItem: (k) => { delete data[k]; } };
};

function finished({ seed, length = 10, mode = 'sprint', at = '2026-12-20T10:00:00.000Z', right = () => true }) {
  const s = createSession(bank, taxonomy, { length, seed, mode, bankVersion: '1' });
  s.items.forEach((it, i) => { const q = lookup.get(it.id); s.responses[it.id] = right(i) ? q.answer : wrong(q); });
  s.submittedAt = at;
  return s;
}

test('one sprint clears no domain, and several sprints add up until every domain clears', () => {
  const totals = {};
  addSession(totals, finished({ seed: 's0' }), lookup);
  assert.equal(scoreTotals(totals, lookup, taxonomy).ready, 0);
  for (let i = 1; i < 8; i++) addSession(totals, finished({ seed: `s${i}` }), lookup);
  const t = scoreTotals(totals, lookup, taxonomy);
  assert.equal(t.ready, 8);
  assert.equal(t.answered, Object.keys(totals).length);
});

test('totals from one session match that session\'s own report', () => {
  const s = finished({ seed: 'x', length: 100, mode: 'standard', right: (i) => i % 3 !== 0 });
  delete s.responses[s.items[0].id]; // unanswered: left out of both
  const totals = {};
  addSession(totals, s, lookup);
  const t = scoreTotals(totals, lookup, taxonomy);
  const r = scoreSession(s, lookup, taxonomy);
  assert.equal(t.answered, 99);
  assert.deepEqual(t.weakDomains, r.weakDomains);
  for (const [d, x] of Object.entries(t.domains)) {
    const y = r.domains[d];
    assert.deepEqual(x, { name: y.name, n: y.n, correct: y.correct, pct: y.pct, ci: y.ci, status: y.status });
  }
});

test('a repeated question counts once, by its latest answer, and adding a session twice changes nothing', () => {
  const totals = {};
  const first = finished({ seed: 'same', right: () => false });
  const later = finished({ seed: 'same', at: '2026-12-21T10:00:00.000Z' });
  assert.equal(addSession(totals, first, lookup), true);
  assert.equal(addSession(totals, first, lookup), false);
  addSession(totals, later, lookup);
  assert.equal(addSession(totals, first, lookup), false, 'an older session never replaces a newer answer');
  const t = scoreTotals(totals, lookup, taxonomy);
  assert.equal(t.answered, 10);
  assert.equal(Object.values(t.domains).reduce((n, x) => n + x.correct, 0), 10);
  assert.equal(t.since, later.submittedAt);
});

test('reviews, unfinished sessions, and a missing session are not counted', () => {
  const totals = {};
  assert.equal(addSession(totals, finished({ seed: 'r', mode: 'review' }), lookup), false);
  assert.equal(addSession(totals, { ...finished({ seed: 'u' }), submittedAt: null }, lookup), false);
  assert.equal(addSession(totals, null, lookup), false);
  assert.deepEqual(totals, {});
});

test('bad stored data is dropped, and questions no longer in the bank are not scored', () => {
  const at = '2026-12-20T10:00:00.000Z';
  assert.deepEqual(sanitizeTotals({ 'D1-0001': { ok: true, at, extra: 1 }, 'D1-0002': { ok: 1, at }, 'D1-0003': { ok: true, at: 'x' }, bad: { ok: true, at } }), { 'D1-0001': { ok: true, at } });
  assert.deepEqual(loadTotals(memory({ k: '{oops' }), 'k'), {});
  assert.deepEqual(loadTotals(null, 'k'), {});
  assert.equal(saveTotals({}, null, 'k'), false);
  assert.equal(scoreTotals({ 'D9-9999': { ok: true, at } }, lookup, taxonomy).answered, 0);
});

test('totals survive a backup, and a backup without them leaves them alone', () => {
  const key = totalsKey('cissp');
  const totals = {};
  addSession(totals, finished({ seed: 'b' }), lookup);
  const from = memory({ [key]: JSON.stringify(totals) });
  const to = memory();
  applyBackup(to, parseBackup(makeBackup(from)).data);
  assert.deepEqual(collect(to), collect(from));
  applyBackup(to, parseBackup(makeBackup(memory({ 'cissp-diagnostic:track': 'cissp' }))).data);
  assert.deepEqual(loadTotals(to, key), totals);
});

test('the app counts a session when it is submitted, and the saved report when a bank loads', () => {
  const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
  assert.match(app, /renderTotalsBlock\(\{ saved: !submitted \|\| countSession\(session\) \}\)/);
  assert.match(app, /countSession\(restore\(storage\.load\(\)\)\)/);
});
