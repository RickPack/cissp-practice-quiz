// Quick Sprint and review top-up. The screens are covered by browser runs; these cover the choices and guard the wiring.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { weakestDomains, topUpIds, createReviewSession, applySession, TOP_UP } from '../lib/review-deck.js';
import { createSession, scoreSession, canSubmit, mulberry32 } from '../lib/core.js';
import { trackKeys, sprintKey } from '../lib/tracks.js';
import { taxonomy, makeBank } from './fixtures.mjs';

const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const between = (a, b) => app.slice(app.indexOf(a), app.indexOf(b, app.indexOf(a)));
const TODAY = '2026-12-22';
const due = { box: 2, due: TODAY, added: '2026-12-01' };

test('weakest domains: low scores first, then where the deck\'s cards are', () => {
  const report = { target: 0.7, minN: 4, domains: { 1: { n: 10, pct: 0.6 }, 2: { n: 10, pct: 0.9 }, 3: { n: 8, pct: 0.25 }, 4: { n: 2, pct: 0 }, 5: { n: 0, pct: null } } };
  assert.deepEqual(weakestDomains({ report }), ['3', '1']);
  assert.deepEqual(weakestDomains({ report, deckDomains: [7, 8, 8, 3] }), ['3', '1', '8']);
  assert.deepEqual(weakestDomains({ deckDomains: [7, 8, 8, 2] }), ['8', '2', '7']);
  assert.deepEqual(weakestDomains({}), []);
});

test('top-up takes turns between the domains and never repeats an excluded question', () => {
  const bank = makeBank(250);
  const exclude = new Set(bank.filter((q) => q.domain === 3).slice(0, 5).map((q) => q.id));
  const ids = topUpIds({ bank, domains: ['3', '8'], need: 7, exclude, rng: mulberry32(1) });
  assert.equal(new Set(ids).size, 7);
  assert.ok(ids.every((id) => !exclude.has(id)));
  const count = (d) => ids.filter((id) => id.startsWith(`D${d}-`)).length;
  assert.deepEqual([count(3), count(8)], [4, 3]);
  assert.deepEqual(topUpIds({ bank: bank.slice(0, 2), domains: ['1'], need: 9, exclude: new Set(), rng: mulberry32(1) }).length, 2);
  assert.deepEqual(topUpIds({ bank, domains: [], need: 3, exclude, rng: mulberry32(1) }), []);
});

test('a topped-up review holds the due cards plus the extras; extras answered correctly leave the deck as it was', () => {
  const deck = { 'D1-0001': { ...due }, 'D1-0002': { ...due, due: '2026-12-30' } };
  const extra = Array.from({ length: TOP_UP - 1 }, (_, i) => `D2-000${i + 1}`);
  const s = createReviewSession(deck, TODAY, { cap: 100, seed: 'x', bankVersion: '1.0', extra });
  assert.deepEqual(s.items.map((i) => i.id).sort(), ['D1-0001', ...extra].sort());
  assert.equal(s.topUp, 9);
  const before = structuredClone(deck);
  applySession(deck, extra.map((id) => ({ id, answered: true, correct: true })), TODAY);
  assert.deepEqual(deck, before);
  applySession(deck, [{ id: extra[0], answered: true, correct: false }], TODAY);
  assert.equal(deck[extra[0]].box, 1);
});

test('without a top-up, a review session is exactly what it was before', () => {
  const s = createReviewSession({ 'D1-0001': { ...due } }, TODAY, { cap: 100, seed: 'x', bankVersion: '1.0', startedAt: 't' });
  assert.deepEqual(Object.keys(s), ['schema', 'seed', 'bankVersion', 'mode', 'focusDomains', 'items', 'responses', 'flagged', 'current', 'startedAt', 'submittedAt']);
});

test('a sprint is a normal 10-question session that needs all 10 answers and scores as usual', () => {
  const bank = makeBank(1000);
  const s = createSession(bank, taxonomy, { length: 10, seed: 'a', mode: 'sprint', bankVersion: '1.0' });
  assert.equal(s.items.length, 10);
  for (const it of s.items.slice(0, 9)) s.responses[it.id] = 'A';
  assert.equal(canSubmit(s), false);
  s.responses[s.items[9].id] = 'A';
  assert.equal(canSubmit(s), true);
  assert.equal(scoreSession(s, new Map(bank.map((q) => [q.id, q])), taxonomy).answered, 10);
});

test('sprints are saved in their own slot for each bank', () => {
  const keys = ['cissp', 'python'].flatMap((id) => [...Object.values(trackKeys(id)), sprintKey(id)]);
  assert.equal(new Set(keys).size, 6);
  assert.equal(sprintKey('cissp'), 'cissp-diagnostic:sprint');
});

test('sprint wiring: no exam questions, first answer locks, and the saved feedback choice is left alone', () => {
  assert.match(between('function sprintPool', 'function renderSprintCard'), /restoreOpen\(\)\?\.items[\s\S]*!open\.has\(q\.id\)/);
  const record = between('function recordAnswer', 'function revealFeedback');
  assert.ok(record.indexOf('answerLocked()') < record.indexOf('s.responses[it.id] ='), 'the lock is checked before anything is saved');
  assert.match(between('function restoreFeedback', 'function submitTip'), /if \(isSprint\(state\.session\)\) \{\s*sprintFeedback = [^}]*\} else \{\s*feedbackOn = [^}]*persistPrefs\(\);/);
});

test('exam wiring: an answer locks once its feedback has been shown, and hiding the feedback does not unlock it', () => {
  const lock = between('const answerLocked', 'function renderFeedbackToggle');
  assert.match(lock, /revealed\?\.\[id\]/);
  assert.doesNotMatch(lock, /feedbackShown|feedbackOn/, 'the lock depends on what was shown, not on the setting now');
  const render = between('function renderFeedback()', 'function restoreFeedback');
  assert.ok(render.indexOf('!feedbackShown()') < render.indexOf('lockAnswer(it.id)'), 'an answer without feedback stays open');
});

test('every answered question counts toward the streak, and skipped commute questions do not', () => {
  assert.equal(app.match(/markStudyDay\(\);/g).length, 2);
  assert.match(between('function recordAnswer', 'function revealFeedback'), /markStudyDay\(\)/);
  assert.match(between('function commuteResult', 'function finishCommute'), /if \(outcome !== 'skipped'\) \{\s*markStudyDay\(\);/);
});
