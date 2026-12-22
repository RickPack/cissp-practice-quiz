// Spaced review deck (Leitner boxes). Pure: no DOM; storage and the clock are passed in.
// Stored in this browser only, as { [questionId]: { box, due, added } }: IDs, a box number, and dates. No question text.
import { mulberry32, seedFromString, shuffle, makePermutation } from './core.js';

export const DECK_KEY = 'cissp-diagnostic:review';

// Days until a card in box 1, 2, 3, 4 is due again. A correct answer in the last box graduates the card.
// To change the schedule, edit this list; cards in a box past the end of a shorter list are treated as the last box.
export const INTERVALS = [1, 3, 7, 14];

export const COMMUTE_CAP = 20;
export const TOP_UP = 10; // a review with fewer due cards than this can be topped up to it

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const pad = (n, w = 2) => String(n).padStart(w, '0');

/** Local calendar date of a Date, as YYYY-MM-DD. Uses the device's time zone, so a day starts at local midnight. */
export function localDate(d) {
  return `${pad(d.getFullYear(), 4)}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function isDate(s) {
  if (typeof s !== 'string') return false;
  const m = DATE_RE.exec(s);
  if (!m) return false;
  const t = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return t.getUTCFullYear() === +m[1] && t.getUTCMonth() === +m[2] - 1 && t.getUTCDate() === +m[3];
}

/** Calendar arithmetic on YYYY-MM-DD strings. Done in UTC, so daylight-saving changes never shift a date. */
export function addDays(ymd, n) {
  const m = DATE_RE.exec(ymd);
  const t = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3] + n));
  return `${pad(t.getUTCFullYear(), 4)}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
}

const intervalFor = (box) => INTERVALS[Math.min(box, INTERVALS.length) - 1];

/**
 * Keeps only well-formed cards for questions still in the bank. Anything else (corrupt JSON, hostile values,
 * IDs the bank no longer has) is dropped. If the clock went backwards, dates in the future are pulled back:
 * `added` to today, `due` to at most one interval from today.
 */
export function sanitizeDeck(raw, knownIds, today) {
  const out = {};
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
  for (const [id, e] of Object.entries(raw)) {
    if (!knownIds.has(id) || !e || typeof e !== 'object') continue;
    if (!Number.isInteger(e.box) || e.box < 1 || !isDate(e.due) || !isDate(e.added)) continue;
    const box = Math.min(e.box, INTERVALS.length);
    const latest = addDays(today, intervalFor(box));
    out[id] = { box, due: e.due > latest ? latest : e.due, added: e.added > today ? today : e.added };
  }
  return out;
}

// key: each quiz track keeps its own deck (see lib/tracks.js); the CISSP track uses DECK_KEY.
export function loadDeck(storage, knownIds, today, key = DECK_KEY) {
  try {
    return sanitizeDeck(JSON.parse(storage.getItem(key) || 'null'), knownIds, today);
  } catch {
    return {};
  }
}

export function saveDeck(deck, storage, key = DECK_KEY) {
  try {
    storage.setItem(key, JSON.stringify(deck));
    return true;
  } catch {
    return false; // storage full or blocked: the deck lasts for this page view only
  }
}

export function clearDeck(storage, key = DECK_KEY) {
  try {
    storage.removeItem(key);
  } catch {
    // Nothing stored to clear.
  }
}

export const isDue = (card, today) => card.due <= today;

/** IDs due today or earlier: most overdue first, then lowest box, then by ID so the order is stable. */
export function dueIds(deck, today) {
  return Object.entries(deck)
    .filter(([, c]) => isDue(c, today))
    .sort(([a, x], [b, y]) => (x.due < y.due ? -1 : x.due > y.due ? 1 : x.box - y.box || (a < b ? -1 : 1)))
    .map(([id]) => id);
}

/**
 * Applies one result to the deck in place and returns what changed:
 * 'added', 'reset' (back to box 1), 'up' (next box), 'graduated' (removed), or 'none'.
 * outcome: 'missed' | 'correct' | 'open' (flagged and left unanswered) | 'skipped'.
 * A correct answer moves a card up only when it is due, so answering early never skips a step.
 */
export function recordResult(deck, id, outcome, today) {
  const card = Object.hasOwn(deck, id) ? deck[id] : null;
  if (outcome === 'missed') {
    deck[id] = { box: 1, due: addDays(today, intervalFor(1)), added: card ? card.added : today };
    return card ? 'reset' : 'added';
  }
  if (outcome === 'open') {
    if (card) return 'none';
    deck[id] = { box: 1, due: addDays(today, intervalFor(1)), added: today };
    return 'added';
  }
  if (outcome === 'correct' && card && isDue(card, today)) {
    if (card.box >= INTERVALS.length) {
      delete deck[id];
      return 'graduated';
    }
    deck[id] = { ...card, box: card.box + 1, due: addDays(today, intervalFor(card.box + 1)) };
    return 'up';
  }
  return 'none';
}

export const emptySummary = () => ({ added: 0, up: 0, graduated: 0, reset: 0 });

export function tallyChange(summary, change) {
  if (change in summary) summary[change] += 1;
  return summary;
}

/**
 * Updates the deck from a submitted session. results: [{ id, answered, correct, flagged }].
 * Missed questions are added (or reset), flagged unanswered ones are added, due cards answered correctly move up.
 */
export function applySession(deck, results, today) {
  const summary = emptySummary();
  for (const r of results) {
    const outcome = r.answered ? (r.correct ? 'correct' : 'missed') : r.flagged ? 'open' : 'skipped';
    tallyChange(summary, recordResult(deck, r.id, outcome, today));
  }
  return summary;
}

/**
 * Weakest domains first: those under target in the last report (lowest score first, skipping any with too few answers
 * to judge), then those with the most cards in the deck. `deckDomains` holds one entry per card.
 */
export function weakestDomains({ report = null, deckDomains = [], max = 3 }) {
  const low = report
    ? Object.entries(report.domains).filter(([, x]) => x.n >= report.minN && x.pct < report.target).sort(([, x], [, y]) => x.pct - y.pct).map(([d]) => d)
    : [];
  const cards = new Map();
  for (const d of deckDomains.map(String)) cards.set(d, (cards.get(d) || 0) + 1);
  const most = [...cards].sort(([a, x], [b, y]) => y - x || a.localeCompare(b)).map(([d]) => d);
  return [...new Set([...low, ...most])].slice(0, max);
}

/** Up to `need` questions from the given domains in turn, leaving out `exclude` (cards already in the deck, recent questions). */
export function topUpIds({ bank, domains, need, exclude, rng }) {
  const pools = domains.map((d) => shuffle(bank.filter((q) => String(q.domain) === d && !exclude.has(q.id)).map((q) => q.id), rng));
  const ids = [];
  while (ids.length < need && pools.some((p) => p.length)) {
    for (const p of pools) if (p.length && ids.length < need) ids.push(p.pop());
  }
  return ids;
}

/**
 * A session in the usual shape, built from due cards (no sampler), most overdue first, then shuffled.
 * `extra` holds questions that top up a short review. They are not in the deck, so a correct answer changes nothing.
 */
export function createReviewSession(deck, today, { cap, seed, bankVersion, extra = [], startedAt = new Date().toISOString() }) {
  const seedText = String(seed);
  const rng = mulberry32(seedFromString(seedText));
  const ids = shuffle([...dueIds(deck, today).slice(0, Math.max(0, cap)), ...extra], rng);
  return {
    schema: 1,
    seed: seedText,
    bankVersion,
    mode: 'review',
    ...(extra.length ? { topUp: extra.length } : {}),
    focusDomains: [],
    items: ids.map((id) => ({ id, perm: makePermutation(rng) })),
    responses: {},
    flagged: {},
    current: 0,
    startedAt,
    submittedAt: null,
  };
}

/**
 * Commute queue: due cards first, then recently missed questions (the caller's list, then deck cards by newest),
 * then a random fill from the bank. Only IDs in `bankIds` are used, so the caller can leave out questions that
 * cannot be read aloud. `exclude` keeps out questions of an unfinished quiz session.
 */
export function commuteQueue({ deck, today, recentMissed = [], bankIds, rng, cap = COMMUTE_CAP, exclude = new Set() }) {
  const ids = [];
  const seen = new Set(exclude);
  const counts = { due: 0, recent: 0, random: 0 };
  const known = new Set(bankIds);
  const take = (list, kind) => {
    for (const id of list) {
      if (ids.length >= cap) return;
      if (seen.has(id) || !known.has(id)) continue;
      seen.add(id);
      ids.push(id);
      counts[kind] += 1;
    }
  };
  take(dueIds(deck, today), 'due');
  const newest = Object.entries(deck)
    .filter(([, c]) => !isDue(c, today))
    .sort(([a, x], [b, y]) => (x.added > y.added ? -1 : x.added < y.added ? 1 : a < b ? -1 : 1))
    .map(([id]) => id);
  take([...recentMissed, ...newest], 'recent');
  if (ids.length < cap) take(shuffle(bankIds, rng), 'random');
  return { ids, counts };
}
