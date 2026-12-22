// Page side of the offline cache (sw.js): registers the worker, reports what is cached, and applies updates.
// No DOM: the service worker container, reload, clock and timers are passed in.
export const CHECK_EVERY_MS = 60 * 60 * 1000;
const REPLY_MS = 3000;

/** The status line for one bank, from the worker's reply. '' when there is nothing useful to say. */
export function offlineLine(status, dir) {
  const bank = status?.banks?.[dir];
  if (!bank || !bank.total) return '';
  const n = (x) => x.toLocaleString('en-US');
  if (status.missing || bank.cached < bank.total) {
    return `Offline copy incomplete: ${n(bank.cached)} of ${n(bank.total)} questions cached. Open this page online to finish.`;
  }
  return `Offline ready: ${n(bank.total)} questions cached`;
}

// onStatus(state, status): state is 'saving' | 'failed' | 'ready' | 'unknown'; status is the worker's reply when 'ready'.
// onUpdate(): a newer version is downloaded and waiting.
export function createOffline({
  container,
  reload,
  onStatus = () => {},
  onUpdate = () => {},
  now = () => Date.now(),
  timers = { setTimeout: (...a) => setTimeout(...a), clearTimeout: (...a) => clearTimeout(...a) },
  makeChannel = () => new MessageChannel(),
  // HEAD is never answered from the offline cache, so this fails when the server cannot be reached.
  reach = async (url) => { if (!(await fetch(url, { method: 'HEAD', cache: 'no-store' })).ok) throw new Error('unreachable'); },
}) {
  let reg = null;
  let workerUrl = '';
  let checkedAt = 0;
  let applying = false;
  let reloaded = false;

  // The worker answers once, and again if it had to download missing files.
  function refresh() {
    if (!reg?.active) return;
    const channel = makeChannel();
    const timer = timers.setTimeout(() => onStatus('unknown', null), REPLY_MS); // a worker from before this feature never answers
    channel.port1.onmessage = (e) => {
      timers.clearTimeout(timer);
      onStatus('ready', e.data);
    };
    reg.active.postMessage('STATUS', [channel.port2]);
  }

  function track(worker) {
    if (!worker) return;
    const first = !reg.active;
    if (first) onStatus('saving', null);
    worker.addEventListener('statechange', () => {
      if (worker.state === 'installed' && reg.active) onUpdate();
      else if (worker.state === 'activated') refresh();
      else if (worker.state === 'redundant' && first && !reg.active) onStatus('failed', null);
    });
  }

  async function start(url) {
    workerUrl = url;
    try {
      reg = await container.register(url);
    } catch {
      return; // the site still works online
    }
    checkedAt = now();
    reg.addEventListener('updatefound', () => track(reg.installing));
    track(reg.installing);
    if (reg.waiting && reg.active) onUpdate();
    refresh();
  }

  // An installed app is resumed far more often than it is reloaded, so look for updates when it comes back too.
  // Returns 'latest', 'updating' (downloading or waiting for the banner), 'failed', or 'skipped' (checked recently).
  async function check({ force = false } = {}) {
    if (!reg) return 'failed';
    if (!force && now() - checkedAt < CHECK_EVERY_MS) return 'skipped';
    checkedAt = now();
    try {
      if (force) await reach(workerUrl); // update() can succeed with no connection, which would wrongly report 'latest'
      await reg.update();
      return reg.installing || reg.waiting ? 'updating' : 'latest';
    } catch {
      return 'failed'; // offline: try again later
    }
  }

  function reloadOnce() {
    if (reloaded) return;
    reloaded = true;
    reload();
  }

  // Only a tap on the banner gets here, so the first install (which also fires controllerchange) never reloads the page.
  function apply() {
    if (applying) return;
    applying = true;
    const worker = reg?.waiting;
    if (!worker) {
      reloadOnce(); // another tab already switched to the new version
      return;
    }
    container.addEventListener('controllerchange', reloadOnce, { once: true });
    worker.postMessage('SKIP_WAITING');
  }

  return { start, refresh, check, apply };
}
