// Runs the real sw.js against the real site files, with stand-ins for the browser's caches and network.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const SCOPE = 'https://example.test/quiz/';
const source = readFileSync(new URL('sw.js', root), 'utf8');
const stamped = (version) => source.replace("const VERSION = 'dev';", `const VERSION = '${version}';`);

const localPath = (url) => new URL(url).pathname.slice('/quiz/'.length) || 'index.html';

function network() {
  const net = {
    online: true,
    missing: new Set(),
    log: [],
    async fetch(req, opts = {}) {
      const url = typeof req === 'string' ? req : req.url;
      net.log.push({ url, cache: opts.cache });
      if (!net.online) throw new TypeError('offline');
      const file = localPath(url);
      if (net.missing.has(file) || !existsSync(new URL(file, root))) return new Response('no', { status: 404 });
      const type = file.endsWith('.wav') ? 'audio/wav' : file.endsWith('.json') ? 'application/json' : 'text/plain';
      return new Response(readFileSync(new URL(file, root)), { status: 200, headers: { 'Content-Type': type } });
    },
  };
  return net;
}

function cacheStorage() {
  const all = new Map();
  const clean = (u) => u.split(/[?#]/)[0];
  return {
    all,
    async open(name) {
      if (!all.has(name)) all.set(name, new Map());
      const store = all.get(name);
      return {
        async put(url, res) {
          if (res.status === 206) throw new TypeError('partial responses cannot be cached');
          store.set(url, { body: await res.arrayBuffer(), headers: [...res.headers] });
        },
        async match(url) {
          const hit = store.get(clean(url));
          return hit && new Response(hit.body.slice(0), { status: 200, headers: hit.headers });
        },
      };
    },
    async keys() { return [...all.keys()]; },
    async delete(name) { return all.delete(name); },
  };
}

function worker({ version = 'v1', net = network(), caches = cacheStorage() } = {}) {
  const handlers = {};
  const calls = { skipWaiting: 0, claim: 0 };
  const self = {
    registration: { scope: SCOPE },
    addEventListener: (type, fn) => { handlers[type] = fn; },
    skipWaiting: () => { calls.skipWaiting += 1; },
    clients: { claim: async () => { calls.claim += 1; } },
  };
  new Function('self', 'caches', 'fetch', stamped(version))(self, caches, net.fetch);
  const lifecycle = async (type) => { let p; handlers[type]({ waitUntil: (x) => { p = x; } }); await p; };
  return {
    net, caches, calls,
    install: () => lifecycle('install'),
    activate: () => lifecycle('activate'),
    async get(path, { range, mode = 'cors', method = 'GET', url = new URL(path, SCOPE).href } = {}) {
      let answer = null;
      handlers.fetch({ request: { url, method, mode, headers: new Headers(range ? { range } : {}) }, respondWith: (p) => { answer = p; } });
      return answer && (await answer);
    },
    async message(data) {
      const replies = [];
      let p = null;
      handlers.message({ data, ports: [{ postMessage: (m) => replies.push(m) }], waitUntil: (x) => { p = x; } });
      await p;
      return replies;
    },
  };
}

const questions = (dir) => JSON.parse(readFileSync(new URL(`${dir}/manifest.json`, root), 'utf8')).batches;

test('install caches the site and every batch of both banks, bypassing old copies', async () => {
  const w = worker();
  await w.install();
  const store = w.caches.all.get('cissp-diagnostic-v1');
  for (const dir of ['data', 'data-python']) for (const b of questions(dir)) assert.ok(store.has(`${SCOPE}${dir}/${b.file}`), b.file);
  assert.ok(store.has(SCOPE) && store.has(`${SCOPE}manifest.json`) && store.has(`${SCOPE}silence.wav`));
  assert.ok(w.net.log.every((r) => r.cache === 'reload' && r.url.endsWith('?v=v1')));
  assert.equal(w.calls.skipWaiting, 0, 'an update must wait for the banner');
});

test('one missing file fails the install and leaves the working copy alone', async () => {
  const caches = cacheStorage();
  const old = worker({ version: 'v1', caches });
  await old.install();
  await old.activate();
  for (const lost of ['data/batches/D8_5.json', 'silence.wav', 'data-python/manifest.json']) {
    const next = worker({ version: 'v2', caches });
    next.net.missing.add(lost);
    await assert.rejects(next.install(), new RegExp(lost));
  }
  assert.deepEqual(await caches.keys(), ['cissp-diagnostic-v1']);
  old.net.online = false;
  assert.equal((await old.get('data/batches/D8_5.json')).status, 200);
});

test('activate removes only this site\'s older caches', async () => {
  const caches = cacheStorage();
  for (const name of ['cissp-diagnostic-v9', 'another-site-v1']) await caches.open(name);
  const w = worker({ caches });
  await w.install();
  await w.activate();
  assert.deepEqual((await caches.keys()).sort(), ['another-site-v1', 'cissp-diagnostic-v1']);
  assert.equal(w.calls.claim, 1);
});

test('a deployed worker answers from the cache without touching the network', async () => {
  const w = worker();
  await w.install();
  w.net.log.length = 0;
  assert.equal((await w.get('data/manifest.json')).status, 200);
  assert.equal((await w.get('./?source=icon', { mode: 'navigate' })).status, 200);
  assert.equal(w.net.log.length, 0);
  w.net.online = false;
  assert.match(await (await w.get('some/old/link', { mode: 'navigate' })).text(), /<!doctype html>/i);
  assert.equal((await w.get('not-a-file.json')).type, 'error');
});

test('requests outside this site, and anything but GET, are left to the browser', async () => {
  const w = worker();
  assert.equal(await w.get('', { url: 'https://example.test/other-site/' }), null);
  assert.equal(await w.get('', { url: 'https://elsewhere.test/quiz/' }), null);
  assert.equal(await w.get('data/manifest.json', { method: 'POST' }), null);
});

test('an evicted file is fetched and stored again', async () => {
  const w = worker();
  await w.install();
  const store = w.caches.all.get('cissp-diagnostic-v1');
  store.delete(`${SCOPE}app.js`);
  assert.equal((await w.get('app.js')).status, 200);
  assert.ok(store.has(`${SCOPE}app.js`));
});

test('left unstamped, the network comes first so local edits show, with the cache as the fallback', async () => {
  const w = worker({ version: 'dev' });
  await w.install();
  w.net.log.length = 0;
  await w.get('app.js');
  assert.equal(w.net.log.length, 1);
  w.net.online = false;
  assert.equal((await w.get('app.js')).status, 200);
});

test('byte ranges: the Safari probe, open-ended, slices, and suffixes', async () => {
  const w = worker();
  await w.install();
  w.net.online = false;
  const wav = readFileSync(new URL('silence.wav', root));
  const size = wav.length;
  for (const [range, from, to] of [
    ['bytes=0-1', 0, 1],
    ['bytes=0-', 0, size - 1],
    ['bytes=100-199', 100, 199],
    [`bytes=${size - 1}-`, size - 1, size - 1],
    ['bytes=0-99999999', 0, size - 1],
    ['bytes=-10', size - 10, size - 1],
    ['bytes=-99999999', 0, size - 1],
  ]) {
    const res = await w.get('silence.wav', { range });
    assert.equal(res.status, 206, range);
    assert.equal(res.headers.get('accept-ranges'), 'bytes', range);
    assert.equal(res.headers.get('content-range'), `bytes ${from}-${to}/${size}`, range);
    assert.equal(res.headers.get('content-length'), String(to - from + 1), range);
    assert.equal(res.headers.get('content-type'), 'audio/wav', range);
    assert.deepEqual(Buffer.from(await res.arrayBuffer()), wav.subarray(from, to + 1), range);
  }
});

test('byte ranges past the end are refused, and unusable headers get the whole file', async () => {
  const w = worker();
  await w.install();
  const size = readFileSync(new URL('silence.wav', root)).length;
  for (const range of [`bytes=${size}-`, `bytes=${size + 5}-${size + 9}`, 'bytes=-0']) {
    const res = await w.get('silence.wav', { range });
    assert.equal(res.status, 416, range);
    assert.equal(res.headers.get('content-range'), `bytes */${size}`, range);
  }
  for (const range of ['bytes=5-2', 'bytes=-', 'bytes=0-1,5-6', 'items=0-1']) {
    const res = await w.get('silence.wav', { range });
    assert.equal(res.status, 200, range);
    assert.equal((await res.arrayBuffer()).byteLength, size, range);
  }
});

test('STATUS counts what is really cached, and repairs a copy with files missing', async () => {
  const w = worker();
  await w.install();
  const full = { version: 'v1', missing: 0, banks: { data: { cached: 1000, total: 1000 }, 'data-python': { cached: 60, total: 60 } } };
  assert.deepEqual(await w.message('STATUS'), [full]);

  const store = w.caches.all.get('cissp-diagnostic-v1');
  const lost = questions('data')[0];
  store.delete(`${SCOPE}data/${lost.file}`);
  store.delete(`${SCOPE}icons/icon-192.png`);
  w.net.online = false;
  const [offline, ...rest] = await w.message('STATUS');
  assert.equal(offline.missing, 1);
  assert.equal(offline.banks.data.cached, 1000 - lost.count);
  assert.equal(rest.length, 0);
  w.net.online = true;
  assert.deepEqual((await w.message('STATUS'))[1], full);
});

test('only the banner\'s message makes a waiting worker take over', async () => {
  const w = worker();
  await w.message('something else');
  assert.equal(w.calls.skipWaiting, 0);
  await w.message('SKIP_WAITING');
  assert.equal(w.calls.skipWaiting, 1);
});

test('every file the worker needs exists and is copied by the deploy step', () => {
  const shell = source.match(/const SHELL = \[([\s\S]*?)\];/)[1].match(/'[^']+'/g).map((s) => s.slice(1, -1));
  const ci = readFileSync(new URL('.github/workflows/ci.yml', root), 'utf8');
  const files = ci.match(/cp (index\.html .*) _site\//)[1].split(' ');
  const dirs = [...ci.matchAll(/cp -r (.*) _site\//g)].flatMap((m) => m[1].split(' '));
  assert.ok(files.includes('sw.js'));
  for (const path of shell.map((p) => (p === './' ? 'index.html' : p))) {
    assert.ok(existsSync(new URL(path, root)), `${path} does not exist`);
    assert.ok(files.includes(path) || dirs.includes(path.split('/')[0]), `ci.yml does not deploy ${path}`);
  }
  assert.ok(source.includes("\nconst VERSION = 'dev';\n"), 'ci.yml stamps this exact line');
});

test('the web app manifest works from a subfolder and its icons are the sizes it says', () => {
  const m = JSON.parse(readFileSync(new URL('manifest.json', root), 'utf8'));
  const page = 'https://example.test/quiz/manifest.json';
  assert.equal(new URL(m.start_url, page).href, SCOPE);
  assert.equal(new URL(m.scope, page).href, SCOPE);
  assert.equal(m.display, 'standalone');
  assert.ok(m.name && m.short_name.length <= 12 && m.theme_color && m.background_color);
  assert.deepEqual([...new Set(m.icons.map((i) => i.sizes))], ['180x180', '192x192', '512x512']);
  for (const icon of m.icons) {
    const png = readFileSync(new URL(icon.src, root));
    assert.equal(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, icon.sizes);
    assert.equal(png[25], 2, 'opaque RGB: iOS shows transparent icons on black');
  }
  const html = readFileSync(new URL('index.html', root), 'utf8');
  assert.match(html, /<link rel="manifest" href="manifest\.json">/);
  assert.match(html, /<link rel="apple-touch-icon" href="icons\/icon-180\.png">/);
  assert.match(html, /<meta name="apple-mobile-web-app-capable" content="yes">/);
});
