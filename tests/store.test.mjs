import test from 'node:test';
import assert from 'node:assert/strict';
import {
  KEYS, BACKUP_FORMAT, STORE_VERSION, MAX_BACKUP_CHARS,
  collect, makeBackup, parseBackup, applyBackup, migrate, describe as summarise, sendFile, upgradeStore, VERSION_KEY,
} from '../lib/store.js';
import { createReviewSession, loadDeck } from '../lib/review-deck.js';
import { createSession } from '../lib/core.js';
import { loadPrefs, DEFAULT_PREFS } from '../lib/voice-prefs.js';
import { taxonomy, makeBank } from './fixtures.mjs';

const memory = (init = {}, { failAfter = Infinity } = {}) => {
  const data = { ...init };
  let writes = 0;
  return {
    data,
    getItem: (k) => (Object.hasOwn(data, k) ? data[k] : null),
    setItem: (k, v) => { if (++writes > failAfter) throw new Error('QuotaExceededError'); data[k] = String(v); },
    removeItem: (k) => { delete data[k]; },
  };
};

const card = (box = 2) => ({ box, due: '2026-12-25', added: '2026-12-20' });
const session = () => {
  const s = createSession(makeBank(250), taxonomy, { length: 20, seed: 'abc', bankVersion: '1.0' });
  s.responses[s.items[0].id] = 'B';
  s.flagged[s.items[1].id] = true;
  s.current = 3;
  s.startedAt = '2026-12-20T08:00:00.000Z';
  return s;
};
const filled = () => ({
  'cissp-diagnostic:session': JSON.stringify(session()),
  'cissp-diagnostic:review': JSON.stringify({ 'D1-0001': card(), 'D2-0002': card(4) }),
  'cissp-diagnostic:python:session': JSON.stringify({ ...session(), submittedAt: '2026-12-21T10:00:00.000Z' }),
  'cissp-diagnostic:python:review': JSON.stringify({ 'P1-0001': card(1) }),
  'cissp-diagnostic:prefs': JSON.stringify({ ...DEFAULT_PREFS, autoRead: true }),
  'cissp-diagnostic:speech': JSON.stringify({ voiceURI: 'Sam', rate: 1.25, volume: 0.5 }),
  'cissp-diagnostic:track': 'python',
});
// Keys added since: the sprint slots, the streak, and the running totals.
const sprint = () => ({ ...session(), mode: 'sprint', items: session().items.slice(0, 10) });
const current = () => ({
  ...filled(),
  'cissp-diagnostic:sprint': JSON.stringify(sprint()),
  'cissp-diagnostic:python:sprint': JSON.stringify(sprint()),
  'cissp-diagnostic:streak': JSON.stringify({ last: '2026-12-22', count: 4, best: 9 }),
  'cissp-diagnostic:totals': JSON.stringify({ 'D1-0001': { ok: true, at: '2026-12-20T10:00:00.000Z' } }),
  'cissp-diagnostic:python:totals': JSON.stringify({ 'P1-0001': { ok: false, at: '2026-12-20T10:00:00.000Z' } }),
});
const wrap = (data, extra = {}) => JSON.stringify({ format: BACKUP_FORMAT, version: STORE_VERSION, data, ...extra });

test('the saved keys are the ones earlier versions used, plus the sprint slots, the streak, and the totals', () => {
  assert.deepEqual(Object.keys(KEYS).sort(), Object.keys(current()).sort());
});

test('a backup made before sprints and streaks still imports, and leaves those alone', () => {
  const to = memory(current());
  const { data } = parseBackup(wrap(collect(memory(filled()))));
  assert.equal(applyBackup(to, data), true);
  assert.deepEqual(JSON.parse(to.data['cissp-diagnostic:streak']), { last: '2026-12-22', count: 4, best: 9 });
  assert.ok('cissp-diagnostic:sprint' in to.data);
});

test('sprints and the streak survive a backup, and a session cannot land in the wrong slot', () => {
  const to = memory();
  applyBackup(to, parseBackup(makeBackup(memory(current()))).data);
  assert.deepEqual(collect(to), collect(memory(current())));
  const { data } = parseBackup(wrap({
    'cissp-diagnostic:session': sprint(),
    'cissp-diagnostic:sprint': session(),
    'cissp-diagnostic:streak': { last: '2026-13-01', count: 3 },
    'cissp-diagnostic:review': { 'D1-0001': card() },
  }));
  assert.deepEqual(Object.keys(data), ['cissp-diagnostic:review']);
});

test('startup upgrade: version 1 data is untouched today, and later versions migrate it once', () => {
  const s = memory(filled());
  assert.equal(upgradeStore(s), false);
  assert.deepEqual(s.data, filled());

  const steps = { 1: (d) => ({ ...d, 'cissp-diagnostic:review': { ...d['cissp-diagnostic:review'], 'D5-0005': card(1) } }) };
  assert.equal(upgradeStore(s, { to: 2, steps }), true);
  assert.equal(s.data[VERSION_KEY], '2');
  assert.deepEqual(Object.keys(JSON.parse(s.data['cissp-diagnostic:review'])), ['D1-0001', 'D2-0002', 'D5-0005']);
  assert.equal(JSON.parse(s.data['cissp-diagnostic:session']).items.length, 20);
  assert.equal(upgradeStore(s, { to: 2, steps }), false);
});

test('an upgrade that cannot be saved leaves the old data and tries again next time', () => {
  const s = memory(filled(), { failAfter: 0 });
  assert.equal(upgradeStore(s, { to: 2, steps: {} }), false);
  assert.deepEqual(s.data, filled());
  assert.equal(upgradeStore(null, { to: 2 }), false);
});

test('export then import onto an empty device reproduces every key exactly', () => {
  const from = memory(filled());
  const { data, error, exportedAt } = parseBackup(makeBackup(from, '2026-12-22T09:00:00.000Z'));
  assert.equal(error, undefined);
  assert.equal(exportedAt, '2026-12-22T09:00:00.000Z');
  const to = memory();
  assert.equal(applyBackup(to, data), true);
  for (const [key, value] of Object.entries(filled())) {
    if (key.endsWith(':track')) assert.equal(to.data[key], value);
    else assert.deepEqual(Object.keys(JSON.parse(to.data[key])).sort(), Object.keys(JSON.parse(value)).sort(), key);
  }
  assert.deepEqual(collect(to), collect(from));
});

test('pasting with stray spaces and line breaks around the text still works', () => {
  assert.ok(parseBackup(`\n  ${makeBackup(memory(filled()))} \n`).data);
});

test('export leaves out other sites\' keys, corrupt values, and blocked storage', () => {
  const s = memory({ ...filled(), 'other-site:token': 'x', 'cissp-diagnostic:review': '{bad' });
  const data = collect(s);
  assert.ok(!('other-site:token' in data) && !('cissp-diagnostic:review' in data));
  assert.deepEqual(collect(null), {});
  assert.match(parseBackup(makeBackup(null)).error, /no saved progress/);
});

test('import leaves anything the backup does not hold alone', () => {
  const to = memory(filled());
  const before = { ...to.data };
  const { data } = parseBackup(wrap({ 'cissp-diagnostic:review': { 'D3-0003': card() } }));
  applyBackup(to, data);
  assert.deepEqual(JSON.parse(to.data['cissp-diagnostic:review']), { 'D3-0003': card() });
  for (const key of Object.keys(before)) if (key !== 'cissp-diagnostic:review') assert.equal(to.data[key], before[key]);
});

test('wrong files are refused with a reason', () => {
  assert.match(parseBackup('').error, /nothing to import/);
  assert.match(parseBackup(makeBackup(memory(filled())).slice(0, -20)).error, /not a complete/);
  assert.match(parseBackup('{"tool":"CISSP Practice Diagnostic (unofficial)","scores":{}}').error, /Export results/);
  for (const bad of ['[]', 'null', '7', wrap([]), wrap({}, { version: '1' }), wrap({}, { version: 0 })]) assert.ok(parseBackup(bad).error, bad);
  assert.match(parseBackup(wrap({}, { version: STORE_VERSION + 1 })).error, /newer version/);
  assert.match(parseBackup('x'.repeat(MAX_BACKUP_CHARS + 1)).error, /too large/);
});

test('hostile values are dropped or rebuilt, and unknown keys are never written', () => {
  const good = session();
  const text = wrap({
    'other-site:token': 'stolen',
    'cissp-diagnostic:review': { 'D1-0001': card(), 'D1-0002': { box: '9' }, '<img>': card(), 'D1-0003': { box: 1, due: '2026-02-31', added: '2026-01-01' } },
    'cissp-diagnostic:session': {
      ...good,
      extra: 'x',
      current: 999,
      mode: 'evil',
      items: [...good.items, { id: 'D1-9999', perm: ['A', 'A', 'B', 'C'] }, { id: good.items[0].id, perm: ['A', 'B', 'C', 'D'] }, null],
      responses: { ...good.responses, [good.items[2].id]: 'Z', 'D9-1': 'A' },
    },
    'cissp-diagnostic:prefs': { voiceEnabled: 'yes', autoRead: true },
    'cissp-diagnostic:speech': { rate: 99, volume: -3, voiceURI: {} },
    'cissp-diagnostic:track': 'constructor',
  }).replace('"D1-0002"', '"__proto__"');
  const { data } = parseBackup(text);
  assert.ok(!('other-site:token' in data));
  assert.deepEqual(data['cissp-diagnostic:review'], { 'D1-0001': card() });
  const s = data['cissp-diagnostic:session'];
  assert.equal(s.items.length, 20);
  assert.equal(s.current, 19);
  assert.equal(s.mode, 'standard');
  assert.deepEqual(s.responses, good.responses);
  assert.ok(!('extra' in s));
  assert.deepEqual(data['cissp-diagnostic:prefs'], { ...DEFAULT_PREFS, autoRead: true });
  assert.deepEqual(data['cissp-diagnostic:speech'], { voiceURI: '', rate: 1.75, volume: 0 });
  assert.equal(data['cissp-diagnostic:track'], 'cissp');
});

test('a failed write puts every old value back', () => {
  const to = memory({ 'cissp-diagnostic:review': '{"D9-0001":1}' }, { failAfter: 3 });
  const { data } = parseBackup(makeBackup(memory(filled())));
  let blocked = true;
  const set = to.setItem;
  to.setItem = (k, v) => { try { set(k, v); } catch (e) { if (blocked) { blocked = false; throw e; } to.data[k] = v; } };
  assert.equal(applyBackup(to, data), false);
  assert.deepEqual(to.data, { 'cissp-diagnostic:review': '{"D9-0001":1}' });
  assert.equal(applyBackup(null, data), false);
});

test('older backups are brought up to date one version at a time', () => {
  const steps = { 1: (d) => ({ ...d, a: 1 }), 2: (d) => ({ ...d, b: d.a + 1 }) };
  assert.deepEqual(migrate({}, 1, { to: 3, steps }), { a: 1, b: 2 });
  assert.deepEqual(migrate({ a: 5 }, 2, { to: 3, steps }), { a: 5, b: 6 });
  assert.deepEqual(migrate({ a: 5 }, 3, { to: 3, steps }), { a: 5 });
});

test('imported data loads through the app\'s normal readers', () => {
  const to = memory();
  applyBackup(to, parseBackup(makeBackup(memory(filled()))).data);
  const deck = loadDeck(to, new Set(['D1-0001', 'D2-0002']), '2026-12-25');
  assert.deepEqual(Object.keys(deck), ['D1-0001', 'D2-0002']);
  assert.equal(createReviewSession(deck, '2026-12-25', { cap: 100, seed: 's', bankVersion: '1.0' }).items.length, 2);
  assert.equal(loadPrefs(to).autoRead, true);
});

test('the summary says what a backup holds', () => {
  assert.deepEqual(summarise(collect(memory(filled()))), [
    'CISSP: 2 review cards, an unfinished session (1 of 20 answered)',
    'Python: 1 review card, a finished report (1 of 20 answered)',
  ]);
  assert.deepEqual(summarise({}), []);
  assert.deepEqual(summarise(collect(memory(current())), '2026-12-23'), [
    'CISSP: 2 review cards, domain totals from 1 question, an unfinished session (1 of 20 answered), an unfinished sprint (1 of 10 answered)',
    'Python: 1 review card, topic totals from 1 question, a finished report (1 of 20 answered), an unfinished sprint (1 of 10 answered)',
    'Streak: 4 days',
  ]);
});

test('export shares the file alone when the device can, and downloads it otherwise', async () => {
  const file = { name: 'p.json' };
  const run = async (nav) => {
    const got = [];
    const result = await sendFile({ file, nav, download: (f) => got.push(f) });
    return [result, got.length];
  };
  const shared = [];
  const checked = [];
  const nav = { canShare: (d) => { checked.push(d); return true; }, share: async (d) => { shared.push(d); } };
  assert.deepEqual(await run(nav), ['shared', 0]);
  assert.deepEqual(checked, [{ files: [file] }]);
  assert.deepEqual(shared, [{ files: [file] }], 'no title or text');
  const failing = (name) => ({ ...nav, share: async () => { throw Object.assign(new Error(name), { name }); } });
  assert.deepEqual(await run(failing('AbortError')), ['cancelled', 0]);
  assert.deepEqual(await run(failing('NotAllowedError')), ['downloaded', 1]);
  assert.deepEqual(await run({ ...nav, canShare: () => false }), ['downloaded', 1]);
  assert.deepEqual(await run({ share: nav.share }), ['downloaded', 1]);
  assert.deepEqual(await run(null), ['downloaded', 1]);
});

test('answers locked by their feedback stay locked through a backup, and bad lock values are dropped', () => {
  const s = session();
  const id = s.items[0].id;
  const back = (revealed) => {
    const { data } = parseBackup(wrap({ 'cissp-diagnostic:session': { ...s, revealed } }));
    const to = memory();
    applyBackup(to, data);
    return JSON.parse(to.data['cissp-diagnostic:session']);
  };
  assert.deepEqual(back({ [id]: true, 'D9-9999': true, [s.items[1].id]: 'yes' }).revealed, { [id]: true });
  assert.equal('revealed' in back('x'), false);
});
