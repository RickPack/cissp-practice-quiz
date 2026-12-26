// Running domain totals across sessions. No DOM; storage is passed in.
// Stored in this browser only, as { [questionId]: { ok, at } }: whether the latest counted answer was right, and when its
// session was submitted. Each question counts once, so meeting it again replaces its result instead of adding a second one.
import { wilson, classify } from './core.js';

// Reviews and commute mode mostly repeat questions already missed, so counting them would skew the totals.
export const COUNTED_MODES = ['standard', 'focus', 'sprint'];

const ID_RE = /^[A-Z]\d{1,2}-\d{1,6}$/;
const isObject = (v) => !!v && typeof v === 'object' && !Array.isArray(v);

/** Keeps only well-formed entries. IDs the bank does not know are kept here and skipped by scoreTotals. */
export function sanitizeTotals(raw) {
  const out = {};
  if (!isObject(raw)) return out;
  for (const [id, e] of Object.entries(raw)) {
    if (!ID_RE.test(id) || !isObject(e) || typeof e.ok !== 'boolean') continue;
    const at = typeof e.at === 'string' ? Date.parse(e.at) : NaN;
    if (!Number.isNaN(at)) out[id] = { ok: e.ok, at: new Date(at).toISOString() };
  }
  return out;
}

export function loadTotals(storage, key) {
  try {
    return sanitizeTotals(JSON.parse(storage.getItem(key) || 'null'));
  } catch {
    return {};
  }
}

export function saveTotals(totals, storage, key) {
  try {
    storage.setItem(key, JSON.stringify(totals));
    return true;
  } catch {
    return false; // storage full or blocked
  }
}

/**
 * Adds a submitted session's answers in place and returns true if anything changed. Unanswered questions are skipped.
 * A result already held from the same time or later stays, so adding a session twice changes nothing.
 */
export function addSession(totals, session, lookup) {
  const at = Date.parse(session?.submittedAt ?? '');
  if (Number.isNaN(at) || !COUNTED_MODES.includes(session.mode)) return false;
  let changed = false;
  for (const { id } of session.items) {
    const response = session.responses[id];
    const q = lookup.get(id);
    if (!response || !q) continue;
    if (Object.hasOwn(totals, id) && Date.parse(totals[id].at) >= at) continue;
    totals[id] = { ok: response === q.answer, at: new Date(at).toISOString() };
    changed = true;
  }
  return changed;
}

/** Scores the totals with the same interval and labels as a session report. `since` is the oldest counted session. */
export function scoreTotals(totals, lookup, taxonomy) {
  const target = taxonomy.target_line ?? 0.7;
  const minN = taxonomy.min_domain_n ?? 4;
  const rows = Object.entries(totals).filter(([id]) => lookup.has(id)).map(([id, e]) => ({ ...e, domain: String(lookup.get(id).domain) }));
  const domains = {};
  for (const [d, spec] of Object.entries(taxonomy.domains)) {
    const mine = rows.filter((r) => r.domain === d);
    const n = mine.length;
    const correct = mine.filter((r) => r.ok).length;
    const ci = wilson(correct, n);
    domains[d] = { name: spec.name, n, correct, pct: n ? correct / n : null, ci, status: classify(n, ci, { target, minN }) };
  }
  const list = Object.entries(domains);
  return {
    answered: rows.length,
    since: rows.map((r) => r.at).sort()[0] ?? null,
    domains,
    ready: list.filter(([, x]) => x.n >= minN).length,
    weakDomains: list.filter(([, x]) => x.status === 'weakness').map(([d]) => d),
    minN,
  };
}
