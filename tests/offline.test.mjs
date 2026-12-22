import test from 'node:test';
import assert from 'node:assert/strict';
import { createOffline, offlineLine, CHECK_EVERY_MS } from '../lib/offline.js';

const target = (props = {}) => {
  const listeners = {};
  return {
    ...props,
    listeners,
    addEventListener(type, fn, opts = {}) { (listeners[type] ||= []).push({ fn, once: !!opts.once }); },
    fire(type) {
      const now = listeners[type] || [];
      listeners[type] = now.filter((l) => !l.once);
      for (const l of now) l.fn();
    },
  };
};

const STATUS = { version: 'v1', missing: 0, banks: { data: { cached: 1000, total: 1000 }, 'data-python': { cached: 60, total: 60 } } };

function harness({ active = null, waiting = null, installing = null, fails = false } = {}) {
  const log = { status: [], updates: 0, reloads: 0, updateChecks: 0 };
  let clock = 0;
  let timeout = null;
  const reg = target({ active, waiting, installing, update: async () => { log.updateChecks += 1; } });
  const container = target({ register: async () => { if (fails) throw new Error('blocked'); return reg; } });
  const offline = createOffline({
    container,
    reload: () => { log.reloads += 1; },
    onStatus: (name, status) => log.status.push([name, status]),
    onUpdate: () => { log.updates += 1; },
    now: () => clock,
    timers: { setTimeout: (fn) => { timeout = fn; return 1; }, clearTimeout: () => { timeout = null; } },
    reach: async () => { if (log.unreachable) throw new Error('offline'); },
    makeChannel: () => { const port1 = {}; return { port1, port2: { reply: (data) => port1.onmessage({ data }) } }; },
  });
  return { offline, reg, container, log, tick: (ms) => { clock += ms; }, expire: () => timeout?.() };
}

const worker = (state, { answers = true } = {}) => {
  const w = target({ state, sent: [] });
  w.postMessage = (data, ports) => { w.sent.push(data); if (data === 'STATUS' && answers) ports[0].reply(STATUS); };
  return w;
};
const become = (w, state) => { w.state = state; w.fire('statechange'); };

test('the status line reports real counts for the bank on screen', () => {
  assert.equal(offlineLine(STATUS, 'data'), 'Offline ready: 1,000 questions cached');
  assert.equal(offlineLine(STATUS, 'data-python'), 'Offline ready: 60 questions cached');
  const part = { ...STATUS, banks: { data: { cached: 990, total: 1000 } } };
  assert.match(offlineLine(part, 'data'), /incomplete: 990 of 1,000/);
  assert.match(offlineLine({ ...STATUS, missing: 1 }, 'data'), /incomplete/);
  assert.equal(offlineLine(null, 'data'), '');
  assert.equal(offlineLine({ banks: { data: { cached: 0, total: 0 } } }, 'data'), '');
});

test('first visit: saving, then ready, with no update banner and no reload', async () => {
  const w = worker('installing');
  const h = harness({ installing: w });
  await h.offline.start('sw.js');
  assert.deepEqual(h.log.status, [['saving', null]]);
  become(w, 'installed');
  h.reg.installing = null;
  h.reg.active = w;
  become(w, 'activated');
  h.container.fire('controllerchange');
  assert.deepEqual(h.log.status.at(-1), ['ready', STATUS]);
  assert.equal(h.log.updates, 0);
  assert.equal(h.log.reloads, 0);
});

test('a failed first install says so; a failed update keeps quiet', async () => {
  const w = worker('installing');
  const first = harness({ installing: w });
  await first.offline.start('sw.js');
  become(w, 'redundant');
  assert.equal(first.log.status.at(-1)[0], 'failed');

  const next = worker('installing');
  const h = harness({ active: worker('activated'), installing: next });
  await h.offline.start('sw.js');
  become(next, 'redundant');
  assert.deepEqual(h.log.status, [['ready', STATUS]]);
  assert.equal(h.log.updates, 0);
});

test('an update shows the banner, whether it was already waiting or arrives later', async () => {
  const early = harness({ active: worker('activated'), waiting: worker('installed') });
  await early.offline.start('sw.js');
  assert.equal(early.log.updates, 1);

  const late = harness({ active: worker('activated') });
  await late.offline.start('sw.js');
  assert.equal(late.log.updates, 0);
  late.reg.installing = worker('installing');
  late.reg.fire('updatefound');
  become(late.reg.installing, 'installed');
  assert.equal(late.log.updates, 1);
});

test('tapping the banner switches workers and reloads exactly once', async () => {
  const waiting = worker('installed');
  const h = harness({ active: worker('activated'), waiting });
  await h.offline.start('sw.js');
  h.container.fire('controllerchange'); // another tab: not asked for here
  assert.equal(h.log.reloads, 0);
  h.offline.apply();
  h.offline.apply();
  assert.deepEqual(waiting.sent, ['SKIP_WAITING']);
  assert.equal(h.log.reloads, 0, 'waits for the new worker to take over');
  h.container.fire('controllerchange');
  h.container.fire('controllerchange');
  assert.equal(h.log.reloads, 1);
});

test('if another tab already applied the update, the banner just reloads', async () => {
  const h = harness({ active: worker('activated'), waiting: worker('installed') });
  await h.offline.start('sw.js');
  h.reg.waiting = null;
  h.offline.apply();
  h.offline.apply();
  assert.equal(h.log.reloads, 1);
});

test('a worker from before this feature, or no worker at all, shows nothing', async () => {
  const h = harness({ active: worker('activated', { answers: false }) });
  await h.offline.start('sw.js');
  h.expire();
  assert.deepEqual(h.log.status, [['unknown', null]]);

  const blocked = harness({ fails: true });
  await blocked.offline.start('sw.js');
  blocked.offline.apply();
  assert.deepEqual(blocked.log.status, []);
});

test('coming back to the app looks for updates at most once an hour, and survives being offline', async () => {
  const h = harness({ active: worker('activated') });
  await h.offline.check();
  await h.offline.start('sw.js');
  await h.offline.check();
  assert.equal(h.log.updateChecks, 0);
  h.tick(CHECK_EVERY_MS);
  await h.offline.check();
  await h.offline.check();
  assert.equal(h.log.updateChecks, 1);
  h.tick(CHECK_EVERY_MS);
  h.reg.update = async () => { throw new TypeError('offline'); };
  await assert.doesNotReject(h.offline.check());
});

test('a check on request skips the hourly limit and says what it found', async () => {
  const h = harness({ active: worker('activated') });
  assert.equal(await h.offline.check({ force: true }), 'failed', 'not registered yet');
  await h.offline.start('sw.js');
  assert.equal(await h.offline.check(), 'skipped');
  assert.equal(await h.offline.check({ force: true }), 'latest');
  h.reg.waiting = worker('installed');
  assert.equal(await h.offline.check({ force: true }), 'updating');
  h.reg.waiting = null;
  h.log.unreachable = true;
  assert.equal(await h.offline.check({ force: true }), 'failed', 'never claims to be the latest when it could not ask');
  h.log.unreachable = false;
  h.reg.update = async () => { throw new Error('offline'); };
  assert.equal(await h.offline.check({ force: true }), 'failed');
});
