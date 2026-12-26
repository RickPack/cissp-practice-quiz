// Everything this site saves, in one place: which localStorage keys exist, and backup (export) and restore (import).
// No DOM: storage, the share sheet, and the download are passed in. The keys and their contents are unchanged from
// earlier versions, so progress saved before this module existed carries on working.
import { LETTERS, MAX_SESSION } from './core.js';
import { isDate } from './review-deck.js';
import { SETTINGS_KEY, sanitizeSettings } from './speech.js';
import { STREAK_KEY, sanitizeStreak, currentStreak } from './streak.js';
import { sanitizeTotals } from './totals.js';
import { TRACKS, TRACK_KEY, trackKeys, sprintKey, totalsKey, sanitizeTrack } from './tracks.js';
import { PREFS_KEY, sanitizePrefs } from './voice-prefs.js';

export const BACKUP_FORMAT = 'cissp-diagnostic-backup';
export const STORE_VERSION = 1; // raise this, and add a step to MIGRATIONS, when the shape of saved data changes
export const MAX_BACKUP_CHARS = 2_000_000;

// MIGRATIONS[n] turns version-n data (saved here, or in a backup) into version n+1. None are needed yet.
export const MIGRATIONS = {};

// Written the first time an upgrade runs. Data without it is version 1.
export const VERSION_KEY = 'cissp-diagnostic:version';

const isObject = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const ID_RE = /^[A-Z]\d{1,2}-\d{1,6}$/;
const text = (v, max = 60) => (typeof v === 'string' ? v.slice(0, max) : '');
const time = (v) => (typeof v === 'string' && !Number.isNaN(Date.parse(v)) ? v : null);

// ---------- Checking what a backup holds ----------

// A backup is a file anyone could have edited, so each value is rebuilt from the fields the app knows. Each cleaner
// returns null when nothing usable is left. Whether an ID is still in the bank is checked when the app loads it.

function cleanDeck(raw) {
  if (!isObject(raw)) return null;
  const out = {};
  for (const [id, c] of Object.entries(raw)) {
    if (!ID_RE.test(id) || !isObject(c)) continue;
    if (!Number.isInteger(c.box) || c.box < 1 || !isDate(c.due) || !isDate(c.added)) continue;
    out[id] = { box: c.box, due: c.due, added: c.added };
  }
  return out;
}

const isPermutation = (p) => Array.isArray(p) && p.length === LETTERS.length && LETTERS.every((L) => p.includes(L));

// The two slots hold different kinds of session, and a session is saved back to the slot its mode says.
const cleanSprint = (raw) => { const s = cleanSession(raw); return s && s.mode === 'sprint' ? s : null; };
const cleanMain = (raw) => { const s = cleanSession(raw); return s && s.mode !== 'sprint' ? s : null; };

function cleanStreak(raw) {
  const s = sanitizeStreak(raw);
  return s.count ? s : null;
}

function cleanTotals(raw) {
  const t = sanitizeTotals(raw);
  return Object.keys(t).length ? t : null;
}

function cleanSession(raw) {
  if (!isObject(raw) || raw.schema !== 1 || !Array.isArray(raw.items)) return null;
  const seen = new Set();
  const items = [];
  for (const it of raw.items.slice(0, MAX_SESSION)) {
    if (!isObject(it) || !ID_RE.test(it.id) || seen.has(it.id) || !isPermutation(it.perm)) continue;
    seen.add(it.id);
    items.push({ id: it.id, perm: [...it.perm] });
  }
  if (!items.length) return null;
  const pick = (obj, ok) => Object.fromEntries(Object.entries(isObject(obj) ? obj : {}).filter(([id, v]) => seen.has(id) && ok(v)));
  return {
    schema: 1,
    seed: text(raw.seed),
    bankVersion: text(raw.bankVersion),
    mode: ['standard', 'focus', 'review', 'sprint'].includes(raw.mode) ? raw.mode : 'standard',
    ...(Number.isInteger(raw.topUp) && raw.topUp > 0 ? { topUp: Math.min(raw.topUp, items.length) } : {}),
    focusDomains: (Array.isArray(raw.focusDomains) ? raw.focusDomains : []).map(String).filter((d) => /^\d{1,2}$/.test(d)),
    items,
    responses: pick(raw.responses, (v) => LETTERS.includes(v)),
    flagged: pick(raw.flagged, (v) => v === true),
    ...(isObject(raw.revealed) ? { revealed: pick(raw.revealed, (v) => v === true) } : {}),
    current: Number.isInteger(raw.current) ? Math.min(Math.max(0, raw.current), items.length - 1) : 0,
    startedAt: time(raw.startedAt) || new Date(0).toISOString(),
    submittedAt: time(raw.submittedAt),
  };
}

// key -> how to check it. Only these keys are ever exported or imported. raw: the value is a plain string, not JSON.
export const KEYS = {
  ...Object.fromEntries(
    Object.keys(TRACKS).flatMap((id) => {
      const k = trackKeys(id);
      return [[k.session, { clean: cleanMain }], [k.review, { clean: cleanDeck }], [sprintKey(id), { clean: cleanSprint }], [totalsKey(id), { clean: cleanTotals }]];
    }),
  ),
  [PREFS_KEY]: { clean: (v) => (isObject(v) ? sanitizePrefs(v) : null) },
  [SETTINGS_KEY]: { clean: (v) => (isObject(v) ? sanitizeSettings(v) : null) },
  [STREAK_KEY]: { clean: cleanStreak },
  [TRACK_KEY]: { clean: (v) => (typeof v === 'string' ? sanitizeTrack(v) : null), raw: true },
};

// ---------- Export ----------

function readKey(storage, key) {
  try {
    const value = storage.getItem(key);
    if (value == null) return null;
    return KEYS[key].clean(KEYS[key].raw ? value : JSON.parse(value));
  } catch {
    return null; // blocked or corrupt: leave it out
  }
}

export function collect(storage) {
  const data = {};
  for (const key of Object.keys(KEYS)) {
    const value = readKey(storage, key);
    if (value != null) data[key] = value;
  }
  return data;
}

export function makeBackup(storage, exportedAt = new Date().toISOString()) {
  return JSON.stringify({ format: BACKUP_FORMAT, version: STORE_VERSION, exported_at: exportedAt, data: collect(storage) });
}

// ---------- Import ----------

export function migrate(data, from, { to = STORE_VERSION, steps = MIGRATIONS } = {}) {
  let out = data;
  for (let v = from; v < to; v++) if (steps[v]) out = steps[v](out);
  return out;
}

// Keeps the known keys whose values pass their check.
function cleanAll(raw) {
  const data = {};
  for (const key of Object.keys(KEYS)) {
    if (!Object.hasOwn(raw, key)) continue;
    const value = KEYS[key].clean(raw[key]);
    if (value != null) data[key] = value;
  }
  return data;
}

/** Checks a backup's text. Returns { data, exportedAt } or { error } with a message to show. */
export function parseBackup(source) {
  const trimmed = String(source ?? '').trim();
  if (!trimmed) return { error: 'There is nothing to import. Paste the copied progress first.' };
  if (trimmed.length > MAX_BACKUP_CHARS) return { error: 'That is too large to be a progress backup.' };
  let raw;
  try {
    raw = JSON.parse(trimmed);
  } catch {
    return { error: 'That is not a complete progress backup. Copy or export it again, and include all of it.' };
  }
  if (!isObject(raw) || raw.format !== BACKUP_FORMAT || !isObject(raw.data) || !Number.isInteger(raw.version) || raw.version < 1) {
    return { error: 'That file is not a progress backup from this site. (A report from "Export results" cannot be imported.)' };
  }
  if (raw.version > STORE_VERSION) return { error: 'That backup came from a newer version of this site. Update this copy, then import again.' };
  const data = cleanAll(migrate(raw.data, raw.version));
  if (!Object.keys(data).length) return { error: 'That backup has no saved progress in it.' };
  return { data, exportedAt: time(raw.exported_at) };
}

/** Writes checked data. Anything the backup does not hold is left alone. All or nothing: if a write fails, the old values go back. */
export function applyBackup(storage, data) {
  const before = [];
  try {
    for (const key of Object.keys(KEYS)) {
      if (!Object.hasOwn(data, key)) continue;
      before.push([key, storage.getItem(key)]);
      storage.setItem(key, KEYS[key].raw ? data[key] : JSON.stringify(data[key]));
    }
    return true;
  } catch {
    for (const [key, value] of before.reverse()) {
      try {
        if (value == null) storage.removeItem(key);
        else storage.setItem(key, value);
      } catch {
        // Storage is blocked altogether, so nothing was written either.
      }
    }
    return false;
  }
}

/**
 * Brings progress saved by an older version up to date. Call once at startup, before anything is read.
 * Returns true if it changed anything. If it cannot finish, the old data stays and the next start tries again.
 */
export function upgradeStore(storage, { to = STORE_VERSION, steps = MIGRATIONS } = {}) {
  try {
    const from = Number(storage.getItem(VERSION_KEY)) || 1;
    if (from >= to) return false;
    const raw = {};
    for (const key of Object.keys(KEYS)) {
      const value = storage.getItem(key);
      if (value == null) continue;
      try {
        raw[key] = KEYS[key].raw ? value : JSON.parse(value);
      } catch {
        // Corrupt: the app ignores it too.
      }
    }
    if (!applyBackup(storage, cleanAll(migrate(raw, from, { to, steps })))) return false;
    storage.setItem(VERSION_KEY, String(to));
    return true;
  } catch {
    return false;
  }
}

/** What some data holds, one line per bank that has anything: "CISSP: 12 review cards, an unfinished session (5 of 20 answered)". */
export function describe(data, today) {
  const lines = [];
  for (const [id, track] of Object.entries(TRACKS)) {
    const keys = trackKeys(id);
    const parts = [];
    const cards = Object.keys(data[keys.review] || {}).length;
    if (cards) parts.push(`${cards} review card${cards === 1 ? '' : 's'}`);
    const counted = Object.keys(data[totalsKey(id)] || {}).length;
    if (counted) parts.push(`${track.unitName} totals from ${counted} question${counted === 1 ? '' : 's'}`);
    const s = data[keys.session];
    if (s) {
      const answered = `${Object.keys(s.responses).length} of ${s.items.length} answered`;
      parts.push(s.submittedAt ? `a finished report (${answered})` : `an unfinished session (${answered})`);
    }
    const sprint = data[sprintKey(id)];
    if (sprint) parts.push(`an unfinished sprint (${Object.keys(sprint.responses).length} of ${sprint.items.length} answered)`);
    if (parts.length) lines.push(`${track.label}: ${parts.join(', ')}`);
  }
  const streak = data[STREAK_KEY] ? currentStreak(data[STREAK_KEY], today) : 0;
  if (streak) lines.push(`Streak: ${streak} day${streak === 1 ? '' : 's'}`);
  return lines;
}

// ---------- Getting the file out ----------

/**
 * Hands a file to the share sheet when this device can share files, and otherwise downloads it.
 * Returns 'shared', 'cancelled' (the person closed the sheet), or 'downloaded'.
 */
export async function sendFile({ file, nav, download }) {
  let can = false;
  try {
    can = !!nav?.share && !!nav.canShare?.({ files: [file] });
  } catch {
    can = false;
  }
  if (can) {
    try {
      await nav.share({ files: [file] }); // files alone: with a title or text, iOS can save those as a second item
      return 'shared';
    } catch (err) {
      if (err?.name === 'AbortError') return 'cancelled';
    }
  }
  download(file);
  return 'downloaded';
}
