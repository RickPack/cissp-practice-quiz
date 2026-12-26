// Offline cache. Install downloads the whole site and every question batch, or fails and changes nothing.
// After that everything is served from the cache first, so a weak signal never stalls loading.
//
// The deploy step in .github/workflows/ci.yml replaces 'dev' with a hash of the site's files. A new hash means a new
// worker and a new cache, which is how question fixes reach people. Left as 'dev' (local work), the network is tried
// first so edits show up straight away.
const VERSION = 'dev';
const PREFIX = 'cissp-diagnostic-'; // other sites on this origin have caches too: only touch our own
const CACHE = PREFIX + VERSION;
const BANKS = ['data', 'data-python'];
const SHELL = [
  './',
  'index.html',
  'manifest.json',
  'styles.css',
  'app.js',
  'icons/icon-180.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'lib/core.js',
  'lib/charts.js',
  'lib/speech.js',
  'lib/speech-text.js',
  'lib/pronunciations.js',
  'lib/voice.js',
  'lib/voice-parse.js',
  'lib/voice-flow.js',
  'lib/voice-prefs.js',
  'lib/resume.js',
  'lib/review-deck.js',
  'lib/commute.js',
  'lib/media-keys.js',
  'lib/offline.js',
  'lib/store.js',
  'lib/streak.js',
  'lib/totals.js',
  'lib/glossary.js',
  'lib/version.js',
  'lib/voice-log.js',
  'silence.wav',
  'lib/tracks.js',
  'lib/rich-text.js',
  'data/manifest.json',
  'data/taxonomy.json',
  'data-python/manifest.json',
  'data-python/taxonomy.json',
];

const absolute = (path) => new URL(path, self.registration.scope).href;

// The version in the query string skips copies of older files still held by the browser or the CDN.
async function download(path) {
  const res = await fetch(`${absolute(path)}?v=${VERSION}`, { cache: 'reload' });
  if (!res.ok) throw new Error(`${path} returned HTTP ${res.status}`);
  return [path, res];
}

async function precache() {
  const lists = await Promise.all(
    BANKS.map(async (dir) => {
      const [, res] = await download(`${dir}/manifest.json`);
      return (await res.json()).batches.map((b) => `${dir}/${b.file}`);
    }),
  );
  const files = await Promise.all([...SHELL, ...lists.flat()].map(download)); // any failure stops here, before the cache is touched
  const cache = await caches.open(CACHE);
  await Promise.all(files.map(([path, res]) => cache.put(absolute(path), res)));
}

// No skipWaiting here: an updated worker waits until the page asks for it (the "Update available" banner).
self.addEventListener('install', (event) => {
  event.waitUntil(precache());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)));
      await self.clients.claim();
    })(),
  );
});

const find = (cache, path) => cache.match(path, { ignoreSearch: true, ignoreVary: true });

// What is really in the cache, counted from the cache itself: { [bank]: { cached, total } } and the number of missing site files.
async function status() {
  const cache = await caches.open(CACHE);
  const have = await Promise.all(SHELL.map((path) => find(cache, absolute(path))));
  const banks = {};
  for (const dir of BANKS) {
    const manifest = await find(cache, absolute(`${dir}/manifest.json`));
    const counts = { cached: 0, total: 0 };
    for (const b of manifest ? (await manifest.json()).batches : []) {
      counts.total += b.count;
      if (await find(cache, absolute(`${dir}/${b.file}`))) counts.cached += b.count;
    }
    banks[dir] = counts;
  }
  return { version: VERSION, missing: have.filter((r) => !r).length, banks };
}

const complete = (s) => !s.missing && Object.values(s.banks).every((b) => b.total && b.cached === b.total);

// Phones can evict cached files. If any are gone, say so, download the site again, and report once more.
async function report(port) {
  try {
    const s = await status();
    port.postMessage(s);
    if (complete(s)) return;
    await precache();
    port.postMessage(await status());
  } catch {
    // Offline: the first report stands.
  }
}

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
  if (event.data === 'STATUS' && event.ports[0]) event.waitUntil(report(event.ports[0]));
});

// Safari plays audio only from a server that answers byte ranges: it asks for bytes=0-1 first, then bytes=0- or a slice.
// A header we cannot use (several ranges, wrong units, backwards) is ignored and the whole file is sent, as HTTP allows.
async function slice(res, header) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m || (!m[1] && !m[2]) || (m[1] && m[2] && Number(m[2]) < Number(m[1]))) return res;
  const body = await res.arrayBuffer();
  const size = body.byteLength;
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2])); // bytes=-N means the last N bytes
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  if (start >= size) {
    return new Response(null, { status: 416, statusText: 'Range Not Satisfiable', headers: { 'Accept-Ranges': 'bytes', 'Content-Range': `bytes */${size}` } });
  }
  return new Response(body.slice(start, end + 1), {
    status: 206,
    statusText: 'Partial Content',
    headers: {
      'Accept-Ranges': 'bytes',
      'Content-Length': String(end - start + 1),
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Type': res.headers.get('Content-Type') || 'application/octet-stream',
    },
  });
}

async function respond(req) {
  const range = req.headers.get('range');
  const cache = await caches.open(CACHE);
  const cached = async () => {
    const hit = (await find(cache, req.url)) || (req.mode === 'navigate' ? await find(cache, absolute('index.html')) : null);
    return hit && range ? slice(hit, range) : hit;
  };
  if (VERSION !== 'dev') {
    const hit = await cached();
    if (hit) return hit;
  }
  try {
    const fresh = await fetch(req);
    // Refill anything the browser evicted. A partial (206) answer cannot be stored.
    if (fresh.status === 200 && !range) await cache.put(req.url.split(/[?#]/)[0], fresh.clone()).catch(() => {});
    return fresh;
  } catch {
    return (await cached()) || Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  event.respondWith(respond(req));
});
