import * as core from './lib/core.js';
import { renderBarChart } from './lib/charts.js';
import { createSpeech, isSupported as speechSupported, RATE_MIN, RATE_MAX } from './lib/speech.js';
import { questionChunks, codeQuestionChunks, explanationChunks, feedbackChunks, skippedChunks, lineChunks } from './lib/speech-text.js';
import { createVoice, isIOS, isSupported as voiceSupported, recognitionCtor } from './lib/voice.js';
import { createVoiceLog } from './lib/voice-log.js';
import { versionLine } from './lib/version.js';
import { loadPrefs, readAndTapPrefs, savePrefs } from './lib/voice-prefs.js';
import { resumeIndex } from './lib/resume.js';
import {
  localDate, loadDeck, saveDeck, clearDeck, dueIds, applySession, createReviewSession,
  recordResult, tallyChange, emptySummary, commuteQueue, weakestDomains, topUpIds, TOP_UP,
} from './lib/review-deck.js';
import { createCommute } from './lib/commute.js';
import { createMediaKeys, isSupported as mediaKeysSupported } from './lib/media-keys.js';
import { loadTotals, saveTotals, addSession, scoreTotals } from './lib/totals.js';
import { TRACKS, loadTrack, saveTrack, sanitizeTrack, trackKeys, sprintKey, totalsKey, unitLabel } from './lib/tracks.js';
import { inlineRuns } from './lib/rich-text.js';
import { glossaryFor } from './lib/glossary.js';
import { createOffline, offlineLine } from './lib/offline.js';
import { makeBackup, parseBackup, applyBackup, collect, describe, sendFile, upgradeStore, MAX_BACKUP_CHARS } from './lib/store.js';
import { loadStreak, saveStreak, recordDay, streakLine } from './lib/streak.js';

const $ = (id) => document.getElementById(id);

const state = { track: 'cissp', bank: [], lookup: new Map(), taxonomy: null, bankVersion: '?', session: null, report: null, deckSummary: null, totals: {} };

const track = () => TRACKS[state.track];

// Each track saves its session under its own key; the CISSP key is unchanged from earlier versions.
// A Quick Sprint has a second slot, so it never overwrites an unfinished practice exam.
const isSprint = (session) => session?.mode === 'sprint';
const slotKey = (sprint) => (sprint ? sprintKey(state.track) : trackKeys(state.track).session);
const storage = {
  load({ sprint = false } = {}) {
    try {
      const raw = localStorage.getItem(slotKey(sprint));
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },
  save(session) {
    try {
      localStorage.setItem(slotKey(isSprint(session)), JSON.stringify(session));
    } catch {
      // Storage unavailable (private mode, quota): the session continues in memory.
    }
  },
  clear({ sprint = false } = {}) {
    try {
      localStorage.removeItem(slotKey(sprint));
    } catch {
      // Nothing stored to clear.
    }
  },
};

// ---------- Helpers ----------

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of children.flat()) if (c != null) node.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return node;
}

function richText(node, text) {
  node.replaceChildren(
    ...inlineRuns(text, { code: track().inlineCode }).map((r) =>
      r.code ? el('code', { text: r.text }) : r.strong ? el('strong', { text: r.text }) : document.createTextNode(r.text),
    ),
  );
  return node;
}

// A question's code block, shown as plain text (textContent), never as HTML.
function codeBlock(code, label) {
  return el('pre', { class: 'code-block', tabindex: '0', 'aria-label': label }, el('code', { text: code }));
}

// The abbreviations used in a question, its options, and the explanation, spelled out. Only ever shown next to the explanation, so after answering.
function glossaryList(q, ...texts) {
  const terms = track().glossary ? glossaryFor([q.stem, ...Object.values(q.options), ...texts], q.domain) : [];
  if (!terms.length) return null;
  return el('ul', { class: 'glossary', 'aria-label': 'Abbreviations' }, terms.map((g) => el('li', {}, el('strong', { text: `${g.abbr}: ` }), `${g.name}. ${g.meaning}`)));
}

const fmtPct = (v) => (v == null ? '–' : `${Math.round(v * 100)}%`);
const fmtCI = (ci) => (ci ? `${fmtPct(ci[0])}–${fmtPct(ci[1])}` : '–');
const domainLabel = (d) => unitLabel(state.track, d, state.taxonomy.domains[d].name);
const unitShort = (d) => `${track().unitShort}${d}`;
const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const STATUS = {
  strength: { icon: '✓', label: 'Strength' },
  adequate: { icon: '◐', label: 'Adequate' },
  weakness: { icon: '!', label: 'Weakness' },
  insufficient: { icon: '?', label: 'Insufficient data' },
};

function statusBadge(status) {
  const s = STATUS[status];
  return el('span', { class: `status status-${status}` }, el('span', { class: 'status-icon', 'aria-hidden': 'true', text: s.icon }), s.label);
}

function show(id) {
  voice?.interrupt();
  commute?.leave();
  speech?.stop();
  for (const sec of ['start', 'quiz', 'report', 'commute']) $(sec).hidden = sec !== id;
  placeVoiceControls(id === 'commute');
  $('loading').hidden = true;
  window.scrollTo(0, 0);
}

// ---------- Loading ----------

async function fetchJSON(path) {
  const res = await fetch(path, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${path} returned HTTP ${res.status}`);
  return res.json();
}

function usable(q, taxonomy) {
  return (
    q && typeof q.id === 'string' && typeof q.stem === 'string' && q.options &&
    core.LETTERS.every((L) => typeof q.options[L] === 'string') &&
    core.LETTERS.includes(q.answer) && String(q.domain) in taxonomy.domains &&
    core.DIFFICULTIES.includes(q.difficulty)
  );
}

async function loadBank() {
  const dir = track().dataDir;
  const [manifest, taxonomy] = await Promise.all([fetchJSON(`${dir}/manifest.json`), fetchJSON(`${dir}/taxonomy.json`)]);
  const batches = await Promise.all(manifest.batches.map((b) => fetchJSON(`${dir}/${b.file}`)));
  const seen = new Set();
  const bank = [];
  for (const q of batches.flat()) {
    if (usable(q, taxonomy) && !seen.has(q.id)) {
      seen.add(q.id);
      bank.push(q);
    }
  }
  state.taxonomy = taxonomy;
  state.bank = bank;
  state.lookup = new Map(bank.map((q) => [q.id, q]));
  state.bankVersion = String(manifest.bank_version);
  $('bank-info').textContent = `Bank v${state.bankVersion}, ${bank.length} questions`;
  // The last report may predate the totals, or have come from a backup. Adding it twice changes nothing.
  state.totals = loadTotals(browserStorage(), totalsKey(state.track));
  countSession(restore(storage.load()));
}

function restore(saved) {
  if (!saved || saved.schema !== 1 || !Array.isArray(saved.items)) return null;
  const items = saved.items.filter((it) => state.lookup.has(it.id) && Array.isArray(it.perm) && it.perm.length === 4);
  if (!items.length) return null;
  const ids = new Set(items.map((it) => it.id));
  const keep = (obj) => Object.fromEntries(Object.entries(obj || {}).filter(([id]) => ids.has(id)));
  return {
    ...saved,
    items,
    responses: keep(saved.responses),
    flagged: keep(saved.flagged),
    ...(saved.revealed ? { revealed: keep(saved.revealed) } : {}),
    current: Math.min(Math.max(0, saved.current | 0), items.length - 1),
    dropped: saved.items.length - items.length,
  };
}

// An unfinished session, positioned on the first open question at or after where it was left.
function restoreOpen(slot) {
  const saved = restore(storage.load(slot));
  if (!saved || saved.submittedAt) return null;
  saved.current = resumeIndex(saved);
  return saved;
}

// ---------- Tracks ----------

const CISSP_SAMPLING = "Questions are drawn at random in proportion to the exam's domain weights and a 30/45/25 easy/medium/hard mix. You can submit once you have answered at least 20.";
const PYTHON_SAMPLING = 'Questions are drawn at random, evenly across the six topics, with a 30/45/25 easy/medium/hard mix. You can submit once you have answered at least 20.';
const CISSP_TYPE_SUB = 'Managerial questions ask for the best, first, or most appropriate action, not the most technical one. Bars show percent correct. Whiskers show the 95% interval.';
const PYTHON_TYPE_SUB = 'Knowledge questions ask what the code does and why; application questions ask what a snippet prints. Bars show percent correct. Whiskers show the 95% interval.';

// Text that differs between the CISSP and Python tracks. Everything else on the page is shared.
function applyTrackChrome() {
  const t = track();
  const python = t.id === 'python';
  const unit = t.unitName;
  document.title = t.brand;
  $('brand').textContent = t.brand;
  $('start-title').textContent = t.title;
  $('disclaimer').hidden = python;
  $('python-intro').hidden = !python;
  $('sampling-hint').textContent = python ? PYTHON_SAMPLING : CISSP_SAMPLING;
  for (const input of document.querySelectorAll('input[name="track"]')) input.checked = input.value === t.id;
  $('report-title').textContent = python ? 'Python practice report' : 'Diagnostic report';
  $('report-notice').hidden = python;
  $('report-python-notice').hidden = !python;
  $('results-by-unit').textContent = `This session by ${unit}`;
  $('domain-table-caption').textContent = `This session by ${unit}`;
  $('unit-col').textContent = capitalize(unit);
  $('domain-chart-title').textContent = `This session: percent correct by ${unit}`;
  $('totals-card-title').textContent = `Your ${unit} totals`;
  $('totals-card-summary').textContent = `Show each ${unit}`;
  $('totals-title').textContent = `Your ${unit} totals, all sessions`;
  $('sprint-unit').textContent = unit;
  for (const th of document.querySelectorAll('.totals-unit')) th.textContent = capitalize(unit);
  $('type-chart-sub').textContent = python ? PYTHON_TYPE_SUB : CISSP_TYPE_SUB;
  $('filter-domain-label').textContent = capitalize(unit);
  $('retake-btn').textContent = `Retake focusing on weak ${unit}s`;
}

// Track choice is only offered on the start screen, so no quiz, report, or commute run is ever open here.
async function switchTrack(id) {
  const next = sanitizeTrack(id);
  if (next === state.track) return;
  const prev = state.track;
  $('track-error').hidden = true;
  state.track = next;
  try {
    await loadBank();
    saveTrack(next);
  } catch (err) {
    state.track = prev;
    $('track-error').textContent = `The ${TRACKS[next].label} questions could not be loaded (${err.message}). Staying with ${TRACKS[prev].label}.`;
    $('track-error').hidden = false;
  }
  setupStart();
}

// ---------- Start screen ----------

function setupStart() {
  applyTrackChrome();
  const max = core.maxSessionLength(state.bank.length);
  const range = $('length-range');
  const num = $('length-number');
  const enough = state.bank.length >= core.MIN_SESSION;
  for (const input of [range, num]) {
    input.min = String(core.MIN_SESSION);
    input.max = String(Math.max(core.MIN_SESSION, max));
    input.value = String(max);
    input.disabled = !enough;
  }
  $('length-help').textContent = enough
    ? `Choose ${core.MIN_SESSION} to ${max}. The bank currently holds ${state.bank.length} questions.`
    : `The bank has only ${state.bank.length} questions; at least ${core.MIN_SESSION} are needed.`;
  $('start-btn').disabled = !enough;

  const saved = restore(storage.load());
  $('resume-card').hidden = !(saved && !saved.submittedAt);
  $('last-report-card').hidden = !(saved && saved.submittedAt);
  if (saved && !saved.submittedAt) {
    const answered = core.answeredCount(saved);
    $('resume-text').textContent =
      `${answered} of ${saved.items.length} answered, started ${new Date(saved.startedAt).toLocaleString()}.` +
      (saved.dropped ? ` ${saved.dropped} question(s) no longer in the bank were removed.` : '');
  }
  if (saved && saved.submittedAt) {
    $('last-report-text').textContent = `Submitted ${new Date(saved.submittedAt).toLocaleString()}, ${core.answeredCount(saved)} of ${saved.items.length} answered.`;
  }
  renderTotalsCard();
  renderDeckCard();
  renderSprintCard();
  renderStreak();
  renderOffline();
  show('start');
}

// ---------- Totals across sessions ----------

// Adds a submitted session to the running totals. Returns false only if the browser could not save them.
function countSession(session) {
  if (!addSession(state.totals, session, state.lookup)) return true;
  return saveTotals(state.totals, browserStorage(), totalsKey(state.track));
}

const scoredTotals = () => scoreTotals(state.totals, state.lookup, state.taxonomy);

function totalsRows(t, { interval }) {
  return Object.entries(t.domains).map(([d, x]) =>
    el('tr', {},
      el('th', { scope: 'row', text: domainLabel(d) }),
      el('td', { class: 'num' }, x.n ? [`${x.correct} of ${x.n} `, el('span', { class: 'totals-pct', text: `(${fmtPct(x.pct)})` })] : '–'),
      el('td', {}, x.status === 'insufficient' ? `Needs ${t.minN - x.n} more` : statusBadge(x.status)),
      interval ? el('td', { class: 'num', text: fmtCI(x.ci) }) : null,
    ),
  );
}

const countedQuestions = (t) => `${t.answered} question${t.answered === 1 ? '' : 's'}`;

function totalsProgress(t) {
  const all = Object.keys(t.domains).length;
  const units = `${track().unitName}s`;
  return t.ready === all
    ? `All ${all} ${units} have at least ${t.minN} answers, enough for a status.`
    : `${t.ready} of ${all} ${units} have the ${t.minN} answers needed for a status.`;
}

const weakTotals = (t) => (t.weakDomains.length ? `Clear weaknesses across all sessions: ${t.weakDomains.map(domainLabel).join('; ')}.` : '');

function renderTotalsCard() {
  const t = scoredTotals();
  $('totals-card').hidden = !t.answered;
  if (!t.answered) return;
  $('totals-card-text').textContent = [`${countedQuestions(t)} counted since ${new Date(t.since).toLocaleDateString()}.`, totalsProgress(t), weakTotals(t)].filter(Boolean).join(' ');
  $('totals-card-table').querySelector('tbody').replaceChildren(...totalsRows(t, { interval: false }));
}

function renderTotalsBlock({ saved }) {
  const t = scoredTotals();
  $('totals-block').hidden = !t.answered;
  if (!t.answered) return;
  $('totals-text').replaceChildren(...[
    el('p', {}, el('strong', { text: 'These add up across sessions. ' }),
      `They cover ${countedQuestions(t)} from finished sprints and practice exams since ${new Date(t.since).toLocaleDateString()}. ${totalsProgress(t)}`),
    el('p', { text: 'Each question counts once, by your latest answer. Review-deck and commute answers do not count, because they mostly repeat questions you missed.' }),
    saved ? null : el('p', { text: 'This browser could not save the totals, so this session will be missing from them next time.' }),
  ].filter(Boolean));
  $('totals-table').querySelector('tbody').replaceChildren(...totalsRows(t, { interval: true }));
}

// ---------- Review deck ----------

// The deck lives in this browser only: question IDs, a box number, and dates.
function browserStorage() {
  try {
    return window.localStorage;
  } catch {
    return null; // blocked: loadDeck and saveDeck catch the failure and fall back
  }
}

const today = () => localDate(new Date());
const deckKey = () => trackKeys(state.track).review;
const currentDeck = () => loadDeck(browserStorage(), state.lookup, today(), deckKey());
const displayDate = (ymd) => new Date(Number(ymd.slice(0, 4)), Number(ymd.slice(5, 7)) - 1, Number(ymd.slice(8, 10))).toLocaleDateString();

function renderDeckCard() {
  const deck = currentDeck();
  const cards = Object.values(deck);
  const due = dueIds(deck, today()).length;
  $('deck-card').hidden = !cards.length;
  if (!cards.length) return;
  $('deck-due').hidden = !due;
  $('deck-due').textContent = `${due} due today`;
  $('review-btn').hidden = !due;
  const next = cards.map((c) => c.due).filter((d) => d > today()).sort()[0];
  $('deck-text').textContent =
    `${cards.length} question${cards.length === 1 ? '' : 's'} in your review deck.` +
    (!due && next ? ` The next one is due ${displayDate(next)}.` : '');
  const short = due > 0 && due < TOP_UP;
  $('topup-btn').hidden = !short;
  $('topup-hint').hidden = !short;
  if (short) {
    const weak = planTopUp(deck).domains.map(unitShort).join(', ');
    $('topup-hint').textContent = `Top up adds questions from your weakest ${track().unitName}s (${weak}) to make ${TOP_UP}. They do not change your due dates, and any you miss join the deck.`;
  }
}

// The weakest domains come from the last submitted report, then from where the deck's cards are.
function planTopUp(deck) {
  const last = restore(storage.load());
  const done = last && last.submittedAt ? last : null;
  const domains = weakestDomains({
    report: done && core.scoreSession(done, state.lookup, state.taxonomy),
    deckDomains: Object.keys(deck).map((id) => state.lookup.get(id).domain),
  });
  return { domains, exclude: new Set([...Object.keys(deck), ...(done ? done.items.map((it) => it.id) : [])]) };
}

function startReview({ topUp = false } = {}) {
  const deck = currentDeck();
  const due = dueIds(deck, today()).length;
  if (!due) return;
  const extra = topUp ? topUpIds({ bank: state.bank, need: TOP_UP - due, rng: Math.random, ...planTopUp(deck) }) : [];
  state.session = createReviewSession(deck, today(), {
    cap: core.maxSessionLength(state.bank.length),
    seed: core.newSeedString(),
    bankVersion: state.bankVersion,
    extra,
  });
  storage.save(state.session);
  showQuiz();
}

// Called once, when a session is submitted.
function updateDeck(report) {
  const deck = currentDeck();
  const results = [...report.rows, ...report.unanswered].map((row) => ({
    id: row.q.id,
    answered: !!row.response,
    correct: row.correct,
    flagged: row.flagged,
  }));
  const summary = applySession(deck, results, today());
  summary.saved = saveDeck(deck, browserStorage(), deckKey());
  return summary;
}

function renderDeckLine() {
  const box = $('deck-line');
  const d = state.deckSummary;
  box.hidden = !d;
  if (!d) return;
  box.textContent =
    `Review deck: ${d.added} new card${d.added === 1 ? '' : 's'} added, ${d.up} moved up, ${d.graduated} graduated` +
    (d.reset ? `, ${d.reset} back to box 1.` : '.') +
    (d.saved ? '' : ' This browser could not save the deck.');
}

function confirmClearDeck() {
  const n = Object.keys(currentDeck()).length;
  $('clear-deck-text').textContent = `This removes all ${n} question${n === 1 ? '' : 's'} and their review dates from this browser. It cannot be undone.`;
  $('clear-deck-dialog').showModal();
}

function clampLength(v) {
  const max = core.maxSessionLength(state.bank.length);
  const n = Number.parseInt(v, 10);
  if (Number.isNaN(n)) return max;
  return Math.min(max, Math.max(core.MIN_SESSION, n));
}

function startSession({ length, seed, mode = 'standard', focusDomains = [] }) {
  state.session = core.createSession(state.bank, state.taxonomy, {
    length,
    seed: seed || core.newSeedString(),
    mode,
    focusDomains,
    bankVersion: state.bankVersion,
  });
  storage.save(state.session);
  showQuiz();
}

// ---------- Quick Sprint ----------

const SPRINT_LENGTH = 10;
let sprintFeedback = true; // on for every sprint, and separate from the practice exam's saved choice

// A sprint shows answers, so it leaves out the questions of an unfinished practice exam.
function sprintPool() {
  const open = new Set((restoreOpen()?.items || []).map((it) => it.id));
  return state.bank.filter((q) => !open.has(q.id));
}

function renderSprintCard() {
  const open = restoreOpen({ sprint: true });
  const enough = sprintPool().length >= SPRINT_LENGTH;
  $('sprint-resume').hidden = !open;
  $('sprint-start').textContent = open ? 'Start a new one' : 'Start a sprint';
  $('sprint-start').disabled = !enough;
  $('sprint-text').hidden = !open && enough;
  $('sprint-text').textContent = open
    ? `Unfinished sprint: ${core.answeredCount(open)} of ${open.items.length} answered.`
    : 'Your unfinished session uses nearly every question in this bank. Finish or discard it to start a sprint.';
}

function openSprint(session) {
  state.session = session;
  sprintFeedback = true;
  storage.save(session);
  showQuiz();
}

function startSprint() {
  const pool = sprintPool();
  if (pool.length < SPRINT_LENGTH) return;
  openSprint(core.createSession(pool, state.taxonomy, { length: SPRINT_LENGTH, seed: core.newSeedString(), mode: 'sprint', bankVersion: state.bankVersion }));
}

// ---------- Streak ----------

function renderStreak() {
  const line = streakLine(loadStreak(browserStorage()), today());
  $('streak').hidden = !line;
  $('streak').textContent = line;
}

// Called for every answered question, in any mode.
function markStudyDay() {
  const before = loadStreak(browserStorage());
  const after = recordDay(before, today());
  if (after !== before) saveStreak(after, browserStorage());
}

// ---------- Quiz ----------

function currentQuestion() {
  const it = state.session.items[state.session.current];
  return { it, q: state.lookup.get(it.id) };
}

function showQuiz() {
  show('quiz');
  renderFeedbackToggle();
  renderQuestion();
  autoRead();
}

function renderQuestion({ focusOptions = false } = {}) {
  const s = state.session;
  const { it, q } = currentQuestion();
  const view = core.viewQuestion(q, it.perm);
  const chosen = core.displayLetterFor(it.perm, s.responses[it.id]);

  $('q-index').textContent = String(s.current + 1);
  $('q-total').textContent = String(s.items.length);
  $('q-live').textContent = `Question ${s.current + 1} of ${s.items.length}`;
  richText($('stem'), q.stem);
  $('code').hidden = !q.code;
  $('code-text').textContent = q.code || '';

  const fieldset = $('options');
  fieldset.querySelectorAll('.option').forEach((n) => n.remove());
  for (const [i, o] of view.options.entries()) {
    const input = el('input', {
      type: 'radio',
      name: 'answer',
      value: o.letter,
      id: `opt-${o.letter}`,
      'aria-keyshortcuts': `${i + 1} ${o.letter}`,
    });
    input.checked = o.letter === chosen;
    input.disabled = answerLocked();
    input.addEventListener('change', () => recordAnswer(o.letter));
    const text = el('span');
    richText(text, o.text);
    fieldset.append(el('label', { class: 'option', for: `opt-${o.letter}` }, input, el('span', { class: 'letter', text: `${o.letter}.` }), text));
  }

  const flagged = !!s.flagged[it.id];
  $('flag-btn').setAttribute('aria-pressed', String(flagged));
  $('flag-btn').textContent = flagged ? 'Flagged' : 'Flag for review';
  $('flag-badge').hidden = !flagged;
  $('prev-btn').disabled = s.current === 0;

  renderNavigator();
  updateStatus();
  renderFeedback();
  if (focusOptions) (fieldset.querySelector('input:checked') || fieldset.querySelector('input'))?.focus();
}

function renderNavigator() {
  const s = state.session;
  const list = $('navigator');
  list.replaceChildren(
    ...s.items.map((it, i) => {
      const answered = !!s.responses[it.id];
      const flagged = !!s.flagged[it.id];
      const desc = [`Question ${i + 1}`, answered ? 'answered' : 'not answered', flagged ? 'flagged' : null].filter(Boolean).join(', ');
      return el(
        'li',
        {},
        el('button', {
          type: 'button',
          class: [answered ? 'answered' : '', flagged ? 'flagged' : ''].join(' ').trim() || null,
          'aria-label': desc,
          'aria-current': i === s.current ? 'true' : null,
          text: String(i + 1),
          onclick: () => goTo(i),
        }),
      );
    }),
  );
}

// ---------- Immediate feedback ----------

// On by default, and can be turned off. The voice controller never sees any of this: it only plays the speech recordAnswer returns.
let feedbackOn = true;
const feedbackShown = () => (isSprint(state.session) ? sprintFeedback : feedbackOn);

// The first answer counts in a sprint, and anywhere else once its feedback has been shown.
// Otherwise tapping the right answer after seeing it would hide a miss from the score and the review deck.
const answerLocked = () => {
  const { id } = currentQuestion().it;
  return !!state.session.revealed?.[id] || (isSprint(state.session) && !!state.session.responses[id]);
};

// Saved with the session, so hiding the feedback or reloading does not open the answer again.
function lockAnswer(id) {
  const s = state.session;
  if (!s.revealed?.[id]) {
    s.revealed = { ...s.revealed, [id]: true };
    storage.save(s);
  }
  for (const input of $('options').querySelectorAll('input')) input.disabled = true;
}

function renderFeedbackToggle() {
  $('feedback-toggle').checked = feedbackShown();
  $('feedback-hint').textContent = isSprint(state.session)
    ? 'On for every sprint. Your practice exam setting is not changed.'
    : 'Your first answer counts once feedback is shown.';
}

function renderFeedback() {
  const box = $('feedback');
  const { it, q } = currentQuestion();
  const response = state.session.responses[it.id];
  if (!feedbackShown() || !response) {
    box.hidden = true;
    box.replaceChildren();
    return;
  }
  lockAnswer(it.id);
  const view = core.viewQuestion(q, it.perm);
  const chosen = core.displayLetterFor(it.perm, response);
  const ok = response === q.answer;
  const correctText = view.options.find((o) => o.letter === view.correct).text;
  const answerLine = el('p', {}, el('strong', { text: `Correct answer: ${view.correct}. ` }));
  answerLine.append(richText(el('span'), correctText));
  box.className = `feedback ${ok ? 'feedback-ok' : 'feedback-miss'}`;
  box.replaceChildren(...[
    el('p', { class: 'feedback-verdict' }, el('span', { class: 'status-icon', 'aria-hidden': 'true', text: ok ? '\u2713 ' : '\u2717 ' }), ok ? 'Correct' : 'Not correct'),
    ok ? null : answerLine,
    el('p', {}, el('strong', { text: `Why ${view.correct} is correct: ` }), q.explanation),
    ok ? null : el('p', { class: 'why', text: `Why ${chosen} is not: ${view.rationales[chosen]}` }),
    glossaryList(q, q.explanation, ok ? '' : view.rationales[chosen]),
    speech
      ? el('button', {
          type: 'button',
          class: 'btn read-expl',
          'aria-pressed': 'false',
          'aria-label': 'Read explanation aloud',
          text: 'Read explanation',
          onclick: (e) => readExplanation(q, view, e.currentTarget),
        })
      : null,
  ].filter(Boolean));
  box.hidden = false;
}

function restoreFeedback() {
  feedbackOn = loadPrefs().showFeedback;
  $('feedback-toggle').addEventListener('change', (e) => {
    if (isSprint(state.session)) {
      sprintFeedback = e.target.checked;
    } else {
      feedbackOn = e.target.checked;
      persistPrefs();
    }
    if (!$('quiz').hidden) renderFeedback();
  });
}

function submitTip(s) {
  const threshold = core.submitThreshold(s);
  return `Answer at least ${threshold} questions to submit (${threshold - core.answeredCount(s)} more to go).`;
}

function updateStatus() {
  const s = state.session;
  const answered = core.answeredCount(s);
  const total = s.items.length;
  const pctDone = total ? Math.round((answered / total) * 100) : 0;
  $('answered-count').textContent = `${answered} of ${total}`;
  $('progress').setAttribute('aria-valuenow', String(pctDone));
  $('progress').setAttribute('aria-valuetext', `${answered} of ${total} answered`);
  $('progress-fill').style.width = `${pctDone}%`;

  const ok = core.canSubmit(s);
  const last = s.current === total - 1;
  const finishHere = last && ok && isSprint(s); // saves scrolling to the submit button after the tenth question
  $('next-btn').disabled = last && !finishHere;
  $('next-btn').textContent = finishHere ? 'Finish' : 'Next \u2192';
  const threshold = core.submitThreshold(s);
  const btn = $('submit-btn');
  btn.setAttribute('aria-disabled', String(!ok));
  const wrap = $('submit-wrap');
  if (ok) {
    delete wrap.dataset.tip;
    const left = total - answered;
    $('submit-help').textContent = left
      ? `${left} unanswered question${left === 1 ? '' : 's'} will be excluded from scoring.`
      : 'All questions answered.';
  } else {
    const tip = submitTip(s);
    wrap.dataset.tip = tip;
    $('submit-help').textContent = tip;
  }
}

// Returns { chunks } with the spoken verdict when immediate feedback is on, otherwise null.
// speak: false leaves playing it to the caller (voice plays it before moving on).
function recordAnswer(displayLetter, { speak = true, byVoice = false } = {}) {
  const s = state.session;
  const { it, q } = currentQuestion();
  if (answerLocked()) {
    renderQuestion(); // a key press may have moved the selection
    const text = isSprint(s) ? 'Your first answer counts in a sprint.' : 'Your first answer counts once feedback is shown.';
    return { chunks: lineChunks(text), message: text };
  }
  s.responses[it.id] = core.originalLetterFor(it.perm, displayLetter);
  storage.save(s);
  markStudyDay();
  renderNavigator();
  updateStatus();
  renderFeedback();
  if (isSprint(s)) {
    for (const input of $('options').querySelectorAll('input')) input.disabled = true;
    revealFeedback();
  }
  // Hands-free carries on after a tapped or typed answer just as after a spoken one.
  const handsFreeHand = !byVoice && !!voice?.handsFree;
  if (!feedbackShown()) {
    if (handsFreeHand) voice.answeredByHand(null);
    return null;
  }
  const view = core.viewQuestion(q, it.perm);
  const fb = { chunks: feedbackChunks({ isCorrect: s.responses[it.id] === q.answer, correct: view.correct, explanation: q.explanation }) };
  if (speak && speech && (autoReadOn || voice?.handsFree) && !handsFreeHand) speech.play(fb.chunks);
  if (handsFreeHand) voice.answeredByHand(fb.chunks);
  return fb;
}

// On a phone the explanation can open below the screen. Bring it up, starting at the verdict if it is too tall to fit.
function revealFeedback() {
  const box = $('feedback');
  if (box.hidden) return;
  box.scrollIntoView({ block: box.offsetHeight < window.innerHeight * 0.7 ? 'nearest' : 'start' });
}

function selectByLetter(letter) {
  return selectByKey(core.LETTERS.indexOf(letter), { speak: false, byVoice: true });
}

function selectByKey(index, opts) {
  const input = $('options').querySelectorAll('input[type="radio"]')[index];
  if (!input) return null;
  input.checked = true;
  return recordAnswer(input.value, opts);
}

function goTo(i, opts) {
  const s = state.session;
  if (i < 0 || i >= s.items.length) return false;
  voice?.interrupt();
  speech?.stop();
  s.current = i;
  storage.save(s);
  renderQuestion(opts);
  autoRead();
  return true;
}

function toggleFlag() {
  const s = state.session;
  const { it } = currentQuestion();
  if (s.flagged[it.id]) delete s.flagged[it.id];
  else s.flagged[it.id] = true;
  storage.save(s);
  renderQuestion();
}

// Returns 'blocked' (under the answer gate), 'confirm' (dialog opened), or 'submitted'. Voice uses the same path as a tap.
function trySubmit() {
  voice?.interrupt();
  const s = state.session;
  if (!core.canSubmit(s)) return 'blocked';
  const left = s.items.length - core.answeredCount(s);
  if (left > 0) {
    $('confirm-text').textContent = `You have ${left} unanswered question${left === 1 ? '' : 's'}. ${left === 1 ? 'It' : 'They'} will be excluded from scoring and listed separately in the report.`;
    $('confirm-dialog').showModal();
    return 'confirm';
  }
  finish();
  return 'submitted';
}

function finish() {
  voice?.interrupt();
  speech?.stop();
  const s = state.session;
  s.submittedAt = new Date().toISOString();
  if (isSprint(s)) storage.clear({ sprint: true }); // the last-report card stays with the practice exam
  else storage.save(s);
  showReport(s, { updateDeck: true });
}

function onKey(e) {
  if ($('quiz').hidden || $('confirm-dialog').open) return;
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const t = e.target;
  if (t instanceof HTMLElement && (t.tagName === 'SELECT' || t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && !['radio', 'checkbox'].includes(t.type)))) return;
  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  const idx = ['1', '2', '3', '4'].indexOf(key) >= 0 ? ['1', '2', '3', '4'].indexOf(key) : ['a', 'b', 'c', 'd'].indexOf(key);
  const inOptions = $('options').contains(document.activeElement);
  if (idx >= 0) {
    e.preventDefault();
    selectByKey(idx);
  } else if (key === 'ArrowLeft') {
    e.preventDefault();
    goTo(state.session.current - 1, { focusOptions: inOptions });
  } else if (key === 'ArrowRight') {
    e.preventDefault();
    goTo(state.session.current + 1, { focusOptions: inOptions });
  } else if ((key === 'ArrowUp' || key === 'ArrowDown') && inOptions && (feedbackShown() || isSprint(state.session)) && !answerLocked()) {
    // Radio buttons pick an option as the arrow keys pass over it, which would lock it. Move the focus only; Space picks.
    e.preventDefault();
    const inputs = [...$('options').querySelectorAll('input')];
    const step = key === 'ArrowDown' ? 1 : inputs.length - 1;
    inputs[(inputs.indexOf(document.activeElement) + step) % inputs.length].focus();
  } else if (key === 'f') {
    e.preventDefault();
    toggleFlag();
  } else if (key === 'r' && speech) {
    e.preventDefault();
    if (speech.state === 'idle') readQuestion();
    else speech.stop();
  } else if (key === 'v' && voice?.enabled) {
    e.preventDefault();
    if (!e.repeat) voice.pushToTalk();
  }
}

// ---------- Read aloud ----------

// Quiz speech is built from the stem and the shown options only. Answers and explanations never reach it.
let speech = null;
let autoReadOn = false;

function readQuestion() {
  const { it, q } = currentQuestion();
  const view = core.viewQuestion(q, it.perm);
  const number = state.session.current + 1;
  // Code read aloud is noise: for a question with code, read the stem and point to the screen.
  speech.play(q.code ? codeQuestionChunks({ number, stem: q.stem }) : questionChunks({ number, stem: q.stem, options: view.options }));
}

// After a reload, browsers block speech and mic starts until the first tap or key press.
let coldStart = true;

function autoRead() {
  if (coldStart) return;
  if (voice?.handsFree) voice.beginQuestion();
  else if (speech && autoReadOn) readQuestion();
}

function renderSpeechControls() {
  if (!speech) return;
  const st = speech.state;
  const play = $('speech-play');
  play.textContent = st === 'playing' ? 'Pause' : st === 'paused' ? 'Resume' : 'Read aloud';
  play.setAttribute('aria-label', st === 'playing' ? 'Pause reading' : st === 'paused' ? 'Resume reading' : 'Read question aloud');
  $('speech-stop').disabled = st === 'idle';
  if (st === 'idle') document.querySelectorAll('.read-expl[aria-pressed="true"]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
  const sel = $('speech-voice');
  const chosen = speech.voice;
  if (sel.options.length !== speech.voices.length || sel.dataset.voice !== (chosen?.voiceURI || '')) {
    sel.replaceChildren(...speech.voices.map((v) => el('option', { value: v.voiceURI, text: `${v.name} (${v.lang})${v.localService ? '' : ' - online'}` })));
    if (chosen) sel.value = chosen.voiceURI;
    sel.dataset.voice = chosen?.voiceURI || '';
  }
  sel.disabled = !speech.voices.length;
}

function setupSpeech() {
  if (!speechSupported()) return;
  speech = createSpeech({
    synth: window.speechSynthesis,
    onChange: (st) => {
      renderSpeechControls();
      if (commuteActive()) commute.onSpeechState(st);
      else voice?.onSpeechState(st);
    },
  });
  speech.init();
  const rate = $('speech-rate');
  const vol = $('speech-volume');
  rate.min = String(RATE_MIN);
  rate.max = String(RATE_MAX);
  rate.value = String(speech.settings.rate);
  vol.value = String(speech.settings.volume);
  const outputs = () => {
    $('speech-rate-out').textContent = `${Number(rate.value).toFixed(2)}x`;
    $('speech-volume-out').textContent = `${Math.round(Number(vol.value) * 100)}%`;
  };
  outputs();
  rate.addEventListener('input', () => { speech.set('rate', rate.value); outputs(); });
  vol.addEventListener('input', () => { speech.set('volume', vol.value); outputs(); });
  $('speech-voice').addEventListener('change', (e) => speech.set('voiceURI', e.target.value));
  $('speech-auto').addEventListener('change', (e) => { autoReadOn = e.target.checked; persistPrefs(); });
  $('speech-play').addEventListener('click', () => {
    if (speech.state === 'playing') speech.pause();
    else if (speech.state === 'paused') speech.resume();
    else readQuestion();
  });
  $('speech-stop').addEventListener('click', () => speech.stop());
  window.addEventListener('pagehide', () => speech.stop());
  window.addEventListener('beforeunload', () => speech.stop());
  $('speech-controls').hidden = false;
  renderSpeechControls();
}

// ---------- Voice answers ----------

// Voice is opt-in. It sees only the actions below: it never receives answer keys, and nothing it says or shows reveals whether an answer is right.
let voice = null;
let prefsReady = false;

const MIC_LABELS = { idle: 'Mic idle', listening: 'Listening', processing: 'Processing' };

// Commute mode shares these choices, except hands-free: commute always runs hands-free, so it keeps the quiz's saved choice.
function persistPrefs() {
  const v = activeVoice();
  savePrefs({
    voiceEnabled: v ? v.saved.enabled : false,
    handsFree: v && v !== voice ? loadPrefs().handsFree : v ? v.saved.handsFree : false,
    autoRead: autoReadOn,
    showFeedback: feedbackOn,
  });
}

function renderVoice(v) {
  $('voice-intro').hidden = v.enabled;
  $('voice-active').hidden = !v.enabled;
  $('voice-key-hint').hidden = !v.enabled;
  $('voice-indicator').dataset.state = v.mic;
  $('voice-state-text').textContent = MIC_LABELS[v.mic];
  $('voice-live').textContent = v.enabled ? `Microphone ${v.mic}` : '';
  const talk = $('voice-talk');
  talk.textContent = v.mic === 'idle' ? 'Talk' : 'Stop listening';
  talk.setAttribute('aria-pressed', String(v.mic !== 'idle'));
  const hf = $('voice-handsfree');
  hf.checked = v.handsFree;
  hf.disabled = !v.canSpeak;
  $('voice-heard').textContent = v.heard ? `Heard: \u201c${v.heard}\u201d${v.parsed ? ` \u2192 ${v.parsed}` : ''}` : v.parsed || '';
  $('voice-message').textContent = v.message;
  if (prefsReady) persistPrefs();
}

// ---------- Voice log ----------

const voiceLog = createVoiceLog({ onChange: renderVoiceLog });

function voiceLogText() {
  const device = isIOS() ? `iPhone or iPad, ${navigator.standalone ? 'Home Screen app' : 'browser'}` : 'not an iPhone or iPad';
  return voiceLog.text(`${versionLine(offlineState.status?.version)} · ${device}`);
}

function renderVoiceLog() {
  $('voice-log').textContent = voiceLogText();
}

async function copyVoiceLog() {
  try {
    await navigator.clipboard.writeText(voiceLogText());
    $('voice-log-status').textContent = 'Copied.';
  } catch {
    getSelection().selectAllChildren($('voice-log'));
    $('voice-log-status').textContent = 'This browser blocked copying. The log is selected: copy it from there.';
  }
}

// On iPhone and iPad the main way to study is "it reads, you tap". Voice is still there to turn on, labelled as unreliable.
// Call before any code reads the saved choices.
function setupReadAndTap() {
  if (!isIOS()) return;
  savePrefs(readAndTapPrefs(loadPrefs()));
  $('speech-auto-label').textContent = 'It reads, you tap: read each question automatically';
  $('voice-handsfree-label').textContent = 'Hands-free (unreliable on iOS)';
  $('commute-card-hint').textContent = 'It reads, you tap. Questions are read aloud, you tap A, B, C, or D, and you hear straight away whether you were right, with the explanation. A separate study mode: it is never scored and never touches your practice exam.';
  $('commute-how').textContent = 'Each question and its options are read aloud. Then tap A, B, C, or D.';
  $('commute-silence').textContent = 'If you do not tap within about 8 seconds, the question is skipped and the answer is read.';
  $('voice-ios-note').hidden = false;
}

function setupVoice() {
  if (!voiceSupported()) return;
  voice = createVoice({
    speech,
    ios: isIOS(),
    onLog: voiceLog.add,
    onChange: (v) => { if (!commuteActive()) renderVoice(v); },
    actions: {
      readQuestion,
      record: selectByLetter,
      next: () => goTo(state.session.current + 1),
      previous: () => goTo(state.session.current - 1),
      toggleFlag: () => {
        toggleFlag();
        return !!state.session.flagged[currentQuestion().it.id];
      },
      submit: () => {
        const status = trySubmit();
        return status === 'blocked' ? { status, message: submitTip(state.session) } : { status };
      },
    },
  });
  // The same controls (and the same privacy notice and Enable click) serve commute mode, so they act on whichever controller is on screen.
  $('voice-enable').addEventListener('click', () => { activeVoice().enable(); voiceToggled(); });
  $('voice-disable').addEventListener('click', () => { activeVoice().disable(); voiceToggled(); });
  $('voice-log-copy').addEventListener('click', copyVoiceLog);
  $('voice-talk').addEventListener('click', () => activeVoice().pushToTalk());
  $('voice-handsfree').addEventListener('change', (e) => {
    if (!voice.setHandsFree(e.target.checked)) e.target.checked = false;
  });
  renderVoiceLog();
  const stopMic = () => voice.interrupt();
  window.addEventListener('pagehide', stopMic);
  window.addEventListener('beforeunload', stopMic);
  document.addEventListener('visibilitychange', () => {
    if (voice.enabled) voiceLog.add(document.hidden ? 'app left the screen' : 'app came back');
    if (document.hidden) stopMic();
    else if (!coldStart && !$('quiz').hidden && !$('confirm-dialog').open) voice.resume();
  });
  $('voice-controls').hidden = false;
  voice.restore(loadPrefs());
  prefsReady = true;
  renderVoice(voice.view);
}

function restoreAutoRead() {
  if (!speech) return;
  autoReadOn = loadPrefs().autoRead;
  $('speech-auto').checked = autoReadOn;
}

function readExplanation(q, view, button) {
  const wasReading = button.getAttribute('aria-pressed') === 'true';
  speech.stop();
  document.querySelectorAll('.read-expl[aria-pressed="true"]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
  if (wasReading) return;
  button.setAttribute('aria-pressed', 'true');
  speech.play(explanationChunks({ correct: view.correct, explanation: q.explanation }));
}

// ---------- Report ----------

// updateDeck is true only straight after submitting, so reopening a report never changes the deck twice.
function showReport(session, { updateDeck: submitted = false } = {}) {
  state.session = session;
  state.report = core.scoreSession(session, state.lookup, state.taxonomy);
  state.deckSummary = submitted ? updateDeck(state.report) : null;
  renderTotalsBlock({ saved: !submitted || countSession(session) });
  renderReport();
  show('report');
  $('report-title').focus();
}

function tile(label, value, note) {
  return el('div', { class: 'tile' }, el('p', { class: 'tile-label', text: label }), el('p', { class: 'tile-value', text: value }), el('p', { class: 'tile-note', text: note }));
}

function renderReport() {
  const s = state.session;
  const r = state.report;
  const tax = state.taxonomy;
  const target = Math.round(r.target * 100);
  const unit = track().unitName;

  const meta = [
    `Bank v${s.bankVersion}`,
    `${r.answered} of ${r.total} answered`,
    `seed ${s.seed}`,
    s.submittedAt ? `submitted ${new Date(s.submittedAt).toLocaleString()}` : null,
    s.mode === 'focus' ? `focused on ${s.focusDomains.map(unitShort).join(', ')}` : null,
    s.mode === 'review' ? (s.topUp ? `review of due questions, topped up with ${s.topUp}` : 'review of due questions only') : null,
    isSprint(s) ? 'quick sprint' : null,
  ];
  $('report-meta').textContent = meta.filter(Boolean).join(' · ');
  renderDeckLine();

  // The exam-weight tile only makes sense for the CISSP track, whose domains carry exam weights.
  $('score-tiles').replaceChildren(...[
    tile('Raw score', fmtPct(r.overall.pct), `${r.overall.correct} of ${r.overall.n} correct`),
    tile('Difficulty-weighted', fmtPct(r.overall.weightedPct), 'Easy 1, medium 1.5, hard 2 points'),
    track().examWeighted ? tile('Exam-weight adjusted', fmtPct(r.examWeighted), 'Each domain counted by its exam weight') : null,
    tile('Answered', `${r.answered}/${r.total}`, r.unanswered.length ? `${r.unanswered.length} unanswered, excluded` : 'None left unanswered'),
  ].filter(Boolean));

  $('rule-text').replaceChildren(
    el('p', {}, el('strong', { text: `How ${unit}s are classified. ` }),
      `Each ${unit} gets a 95% interval: the range of true scores that fits your answers. The fewer questions you answered in a ${unit}, the wider its interval. `),
    el('ul', { class: 'plain-list' },
      el('li', {}, el('strong', { text: 'Strength: ' }), `the whole interval is at or above ${target}%.`),
      el('li', {}, el('strong', { text: 'Weakness: ' }), `the whole interval is below ${target}%.`),
      el('li', {}, el('strong', { text: 'Adequate: ' }), `the interval crosses ${target}%, so the data cannot yet say either way.`),
      el('li', {}, el('strong', { text: 'Insufficient data: ' }), `fewer than ${r.minN} questions answered in the ${unit}. It is never called a strength or a weakness. The table below covers this session only${isSprint(s) ? ', and a sprint is too short to judge most ' + unit + 's on its own' : ''}. The totals above keep adding up.`),
    ),
    el('p', { text: `${target}% is a study target chosen for this tool, not an official passing mark.` }),
  );

  const tbody = $('domain-table').querySelector('tbody');
  tbody.replaceChildren(
    ...Object.entries(r.domains).map(([d, x]) =>
      el('tr', {},
        el('th', { scope: 'row', text: domainLabel(d) }),
        el('td', { class: 'num', text: String(x.n) }),
        el('td', { class: 'num', text: x.n ? `${x.correct} (${fmtPct(x.pct)})` : '–' }),
        el('td', { class: 'num', text: fmtCI(x.ci) }),
        el('td', { class: 'num', text: fmtPct(x.weightedPct) }),
        el('td', {}, statusBadge(x.status)),
      ),
    ),
  );

  renderBarChart(
    $('domain-chart'),
    Object.entries(r.domains).map(([d, x]) => {
      const insufficient = x.status === 'insufficient';
      const valueText = !x.n ? 'not answered' : `${fmtPct(x.pct)} (n=${x.n})${insufficient ? ', insufficient data' : ''}`;
      return {
        label: domainLabel(d),
        value: x.n ? x.pct : null,
        ci: x.n ? x.ci : null,
        muted: insufficient,
        valueText,
        description: x.n
          ? `${domainLabel(d)}: ${fmtPct(x.pct)} correct, 95% interval ${fmtCI(x.ci)}, ${x.n} answered, ${STATUS[x.status].label}`
          : `${domainLabel(d)}: no questions answered`,
      };
    }),
    { target: r.target },
  );

  renderBarChart(
    $('difficulty-chart'),
    core.DIFFICULTIES.map((k) => {
      const x = r.byDifficulty[k];
      return {
        label: capitalize(k),
        value: x.n ? x.pct : null,
        ci: x.n ? x.ci : null,
        muted: false,
        valueText: x.n ? `${fmtPct(x.pct)} (n=${x.n})` : 'not answered',
        description: x.n ? `${capitalize(k)}: ${fmtPct(x.pct)} correct, 95% interval ${fmtCI(x.ci)}, ${x.n} answered` : `${capitalize(k)}: none answered`,
      };
    }),
  );

  renderBarChart(
    $('type-chart'),
    track().types.map((k) => {
      const x = r.byType[k];
      const label = typeLabel(k);
      return {
        label,
        value: x.n ? x.pct : null,
        ci: x.n ? x.ci : null,
        muted: false,
        valueText: x.n ? `${fmtPct(x.pct)} (n=${x.n})` : 'not answered',
        description: x.n ? `${label}: ${fmtPct(x.pct)} correct, 95% interval ${fmtCI(x.ci)}, ${x.n} answered` : `${label}: none answered`,
      };
    }),
  );
  if (track().managerialHint) renderTypeHint(r);
  else $('type-hint').hidden = true;

  renderGuidance();
  renderUnanswered();

  const domainFilter = $('filter-domain');
  domainFilter.replaceChildren(el('option', { value: '', text: `All ${unit}s` }), ...Object.keys(tax.domains).map((d) => el('option', { value: d, text: domainLabel(d) })));
  $('filter-kind').value = 'missed-flagged';
  $('filter-difficulty').value = '';
  renderReview();

  const weak = isSprint(s) ? [] : r.weakDomains;
  $('retake-btn').setAttribute('aria-disabled', String(!weak.length));
  $('retake-help').textContent = isSprint(s)
    ? 'A focused retake needs a longer session than a sprint.'
    : weak.length
    ? `The retake draws about 60% of its questions from ${weak.map(unitShort).join(', ')}.`
    : `No ${unit} is classified as a Weakness in this session, so a focused retake is not available. Start a new session instead.`;
}

const TYPE_LABELS = {
  knowledge: 'Knowledge (recall)',
  application: 'Application (scenario)',
  managerial_best_first_most: 'Managerial (best / first / most)',
};
const PYTHON_TYPE_LABELS = { knowledge: 'Knowledge (how and why)', application: 'Application (what it prints)' };
const typeLabel = (k) => (state.track === 'python' ? PYTHON_TYPE_LABELS[k] : TYPE_LABELS[k]);

// Only speaks up when there is enough data and a clear gap. Otherwise it says nothing.
function renderTypeHint(r) {
  const box = $('type-hint');
  const gap = core.managerialGap(r.byType);
  if (!gap || !gap.behind) {
    box.hidden = true;
    box.textContent = '';
    return;
  }
  box.textContent = `Managerial questions: ${fmtPct(gap.managerial)} correct, against ${fmtPct(gap.technical)} on the technical ones. On "best", "first" and "most" questions, think like a manager: protect the business and its people, follow the process, and pick the answer that fits the risk and the role before the one that is most technical.`;
  box.hidden = false;
}

function renderGuidance() {
  const r = state.report;
  const box = $('guidance');
  const overall = weakTotals(scoredTotals());
  $('guidance-totals').hidden = !overall;
  $('guidance-totals').textContent = overall;
  if (!r.guidance.length) {
    const adequate = Object.entries(r.domains)
      .filter(([, x]) => x.status === 'adequate')
      .sort((a, b) => a[1].pct - b[1].pct)
      .slice(0, 3)
      .map(([d]) => domainLabel(d));
    box.replaceChildren(...[
      el('p', { text: `No ${track().unitName} is a clear weakness in this session.` }),
      adequate.length
        ? el('p', { text: `Lowest-scoring ${track().unitName}s with too little evidence to call: ${adequate.join('; ')}. A longer session narrows their intervals.` })
        : null,
    ].filter(Boolean));
    return;
  }
  box.replaceChildren(
    ...r.guidance.map((g) => {
      const x = r.domains[g.domain];
      return el('div', { class: 'guidance-card' },
        el('h3', {}, el('span', { class: 'status-icon', 'aria-hidden': 'true', text: '! ' }), `${domainLabel(g.domain)}: ${x.correct} of ${x.n} correct`),
        el('p', { class: 'hint', text: 'Missed subtopics' }),
        el('ul', {}, ...g.missedSubtopics.map((m) => el('li', { text: `${m.name} (${m.count} missed)` }))),
        el('p', { class: 'hint', text: 'Study focus' }),
        el('ul', {}, ...g.focus.map((f) => el('li', { text: f }))),
        g.concepts.length ? el('p', {}, el('strong', { text: 'Concepts to review: ' }), g.concepts.join('; ')) : null,
      );
    }),
  );
}

function renderUnanswered() {
  const r = state.report;
  $('unanswered-block').hidden = !r.unanswered.length;
  const order = new Map(state.session.items.map((it, i) => [it.id, i + 1]));
  $('unanswered-list').replaceChildren(
    ...r.unanswered.map((row) =>
      el('li', { text: `Question ${order.get(row.q.id)}: ${unitShort(row.q.domain)}, ${row.q.subtopic} (${row.q.difficulty})${row.flagged ? ', flagged' : ''}` }),
    ),
  );
}

function renderReview() {
  const r = state.report;
  const kind = $('filter-kind').value;
  const dom = $('filter-domain').value;
  const diff = $('filter-difficulty').value;
  const order = new Map(state.session.items.map((it, i) => [it.id, i + 1]));
  const all = [...r.rows, ...r.unanswered].sort((a, b) => order.get(a.q.id) - order.get(b.q.id));
  const rows = all.filter((row) => {
    const missed = row.response && !row.correct;
    if (kind === 'missed' && !missed) return false;
    if (kind === 'flagged' && !row.flagged) return false;
    if (kind === 'missed-flagged' && !(missed || row.flagged)) return false;
    if (dom && String(row.q.domain) !== dom) return false;
    if (diff && row.q.difficulty !== diff) return false;
    return true;
  });
  $('review-count').textContent = `Showing ${rows.length} question${rows.length === 1 ? '' : 's'}.`;
  $('review-list').replaceChildren(...rows.map((row) => reviewItem(row, order.get(row.q.id))));
}

function reviewItem(row, number) {
  const { q, item } = row;
  const view = core.viewQuestion(q, item.perm);
  const chosen = core.displayLetterFor(item.perm, row.response);
  const outcome = !row.response ? 'Unanswered' : row.correct ? 'Correct' : 'Missed';
  const stem = el('p', { class: 'stem' });
  richText(stem, q.stem);
  const options = el('ul', { class: 'review-options' },
    ...view.options.map((o) => {
      const isCorrect = o.letter === view.correct;
      const isChosen = o.letter === chosen;
      const text = el('span');
      richText(text, o.text);
      return el('li', { class: [isCorrect ? 'is-correct' : '', isChosen ? 'is-chosen' : ''].join(' ').trim() || null },
        el('strong', { text: `${o.letter}. ` }), text,
        isChosen ? el('span', { class: 'marker marker-chosen', text: '← your answer' }) : null,
        isCorrect ? el('span', { class: 'marker marker-correct', text: '✓ correct answer' }) : null,
        !isCorrect ? el('span', { class: 'why', text: `Why not: ${view.rationales[o.letter]}` }) : null,
      );
    }),
  );
  return el('li', { class: 'review-item' },
    el('div', { class: 'review-tags' },
      el('span', { class: 'tag tag-strong', text: `Question ${number}` }),
      el('span', { class: 'tag tag-strong', text: outcome }),
      row.flagged ? el('span', { class: 'tag tag-strong', text: '⚑ Flagged' }) : null,
      el('span', { class: 'tag', text: domainLabel(q.domain) }),
      el('span', { class: 'tag', text: q.subtopic }),
      el('span', { class: 'tag', text: capitalize(q.difficulty) }),
    ),
    stem,
    q.code ? codeBlock(q.code, `Code for question ${number}`) : null,
    options,
    el('p', { text: `Your answer: ${chosen || 'none'}. Correct answer: ${view.correct}.` }),
    el('p', { class: 'review-expl' }, el('strong', { text: `Why ${view.correct} is correct: ` }), q.explanation),
    glossaryList(q, q.explanation, ...Object.values(view.rationales)),
    speech
      ? el('button', {
          type: 'button',
          class: 'btn read-expl',
          'aria-pressed': 'false',
          'aria-label': `Read explanation for question ${number} aloud`,
          text: 'Read explanation',
          onclick: (e) => readExplanation(q, view, e.currentTarget),
        })
      : null,
    el('p', { class: 'hint', text: `Concept: ${q.references_topic} · ${q.id}` }),
  );
}

function downloadFile(file) {
  const url = URL.createObjectURL(file);
  const a = el('a', { href: url, download: file.name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportJSON() {
  const data = core.exportResults(state.session, state.report, { tool: track().exportTool, track: state.track, exported_at: new Date().toISOString() });
  const name = `${track().exportPrefix}-${(state.session.submittedAt || '').slice(0, 10)}-${state.session.seed}.json`;
  downloadFile(new File([JSON.stringify(data, null, 2)], name, { type: 'application/json' }));
}

function retakeFocused() {
  const weak = state.report.weakDomains;
  if (!weak.length || isSprint(state.session)) return;
  // A review session can be shorter than the minimum, so the retake never drops below it.
  startSession({ length: Math.max(core.MIN_SESSION, state.session.items.length), mode: 'focus', focusDomains: weak });
}

// ---------- Commute mode ----------

// A separate study mode where feedback is the point. It never runs inside a quiz session: it does not read or write
// the session's answers, and it writes nothing to the report. Its results only update the review deck.
let commute = null;
let mediaKeys = null;
let voiceAnchor = null;
const run = { ids: [], perms: [], tally: null, deckSummary: null, counts: null };

const commuteActive = () => !!commute && !$('commute').hidden;
const activeVoice = () => (commuteActive() ? commute.voice : voice);
const voiceToggled = () => { if (commuteActive()) commute.voiceChanged(); };

// The voice block (privacy notice, Enable button, mic indicator, live region) moves into commute mode and back.
function placeVoiceControls(inCommute) {
  const box = $('voice-controls');
  const slot = $('commute-voice-slot');
  if (!commute || !voice || !voiceAnchor) return;
  const there = box.parentElement === slot;
  if (inCommute && !there) {
    slot.append(box);
    $('voice-handsfree').closest('label').hidden = true;
    commute.voice.restore({ ...loadPrefs(), handsFree: false });
    renderVoice(commute.voice.view);
  } else if (!inCommute && there) {
    voiceAnchor.before(box);
    $('voice-handsfree').closest('label').hidden = false;
    voice.restore(loadPrefs());
    renderVoice(voice.view);
  }
}

function commuteView(i) {
  const q = state.lookup.get(run.ids[i]);
  return { q, view: core.viewQuestion(q, run.perms[i]) };
}

function commuteQuestion(i) {
  const { q, view } = commuteView(i);
  return questionChunks({ number: i + 1, stem: q.stem, options: view.options });
}

function renderCommuteQuestion(i) {
  const { q, view } = commuteView(i);
  $('commute-index').textContent = String(i + 1);
  $('commute-total').textContent = String(run.ids.length);
  $('commute-live').textContent = `Question ${i + 1} of ${run.ids.length}`;
  richText($('commute-stem'), q.stem);
  $('commute-options').replaceChildren(
    ...view.options.map((o) => el('li', {}, el('strong', { text: `${o.letter}. ` }), richText(el('span'), o.text))),
  );
  $('commute-feedback').hidden = true;
  $('commute-feedback').replaceChildren();
}

// Records the result, updates the review deck, shows it, and returns the speech that reveals it.
function commuteResult(i, letter) {
  const { q, view } = commuteView(i);
  const correctText = view.options.find((o) => o.letter === view.correct).text;
  let outcome = 'skipped';
  if (letter) outcome = core.originalLetterFor(run.perms[i], letter) === q.answer ? 'correct' : 'missed';
  run.tally[outcome] += 1;
  if (outcome !== 'skipped') {
    markStudyDay();
    const deck = currentDeck();
    tallyChange(run.deckSummary, recordResult(deck, q.id, outcome, today()));
    saveDeck(deck, browserStorage(), deckKey());
  }
  const verdict = { correct: 'Correct', missed: 'Not correct', skipped: 'Skipped' }[outcome];
  const answerLine = el('p', {}, el('strong', { text: `Correct answer: ${view.correct}. ` }), richText(el('span'), correctText));
  const box = $('commute-feedback');
  box.className = `feedback ${outcome === 'correct' ? 'feedback-ok' : 'feedback-miss'}`;
  box.replaceChildren(
    el('p', { class: 'feedback-verdict', text: letter ? `${verdict} (you said ${letter})` : verdict }),
    ...[answerLine, el('p', { text: q.explanation }), glossaryList(q, q.explanation)].filter(Boolean),
  );
  box.hidden = false;
  return letter
    ? feedbackChunks({ isCorrect: outcome === 'correct', correct: view.correct, explanation: q.explanation })
    : skippedChunks({ correct: view.correct, explanation: q.explanation });
}

function finishCommute({ stopped }) {
  const t = run.tally;
  const d = run.deckSummary;
  const counts = `${t.correct} correct, ${t.missed} missed, ${t.skipped} skipped.`;
  $('commute-run').hidden = true;
  $('commute-summary').hidden = false;
  $('commute-summary-title').textContent = stopped ? 'Commute mode stopped' : 'Commute mode finished';
  $('commute-summary-text').textContent = counts;
  $('commute-summary-deck').textContent = `Review deck: ${d.added} added, ${d.up} moved up, ${d.graduated} graduated${d.reset ? `, ${d.reset} back to box 1` : ''}.`;
  $('commute-live').textContent = `${stopped ? 'Stopped' : 'Finished'}. ${counts}`;
  return lineChunks(`Commute mode ${stopped ? 'stopped' : 'finished'}. ${counts}`);
}

function renderCommuteState({ phase }) {
  if (phase === 'done' || phase === 'idle') mediaKeys?.stop();
  const asking = phase === 'question';
  for (const b of $('commute-letters').querySelectorAll('button')) b.disabled = !asking;
  $('commute-repeat').disabled = !asking;
  $('commute-next').textContent = phase === 'reveal' ? 'Next question' : 'Skip';
}

// Due cards, then recent misses from the last submitted report, then random. An unfinished quiz session's
// questions are left out, so commute mode never reveals answers to a session still in progress.
function planCommute() {
  const last = restore(storage.load());
  const open = last && !last.submittedAt ? last : null;
  const recentMissed = last && last.submittedAt
    ? last.items.filter((it) => last.responses[it.id] && last.responses[it.id] !== state.lookup.get(it.id).answer).map((it) => it.id)
    : [];
  const { ids, counts } = commuteQueue({
    deck: currentDeck(),
    today: today(),
    recentMissed,
    bankIds: state.bank.filter((q) => !q.code).map((q) => q.id), // code cannot be read aloud
    rng: Math.random,
    exclude: new Set(open ? open.items.map((it) => it.id) : []),
  });
  run.ids = ids;
  run.perms = ids.map(() => core.makePermutation(Math.random));
  run.counts = counts;
  $('commute-plan').textContent = ids.length
    ? `${ids.length} questions: ${counts.due} due for review, ${counts.recent} missed recently, ${counts.random} at random.`
    : 'No questions in this bank can be read aloud yet.';
  $('commute-start').disabled = !ids.length;
}

function openCommute() {
  show('commute');
  planCommute();
  $('commute-intro').hidden = false;
  $('commute-run').hidden = true;
  $('commute-summary').hidden = true;
  $('commute-no-voice').hidden = !!commute.voice;
  $('commute-title').focus();
}

function startCommute() {
  if (!run.ids.length) planCommute();
  run.tally = { correct: 0, missed: 0, skipped: 0 };
  run.deckSummary = emptySummary();
  $('commute-intro').hidden = true;
  $('commute-summary').hidden = true;
  $('commute-run').hidden = false;
  mediaKeys?.start(); // from the Start tap, so iOS allows the silent audio that carries the headphone buttons
  commute.start(run.ids.length);
}

function setupCommute() {
  if (!speech) return; // commute mode needs speech output; recognition is optional
  voiceAnchor = $('voice-controls').nextElementSibling;
  commute = createCommute({
    speech,
    ios: isIOS(),
    onLog: voiceLog.add,
    Recognition: voiceSupported() ? recognitionCtor() : null,
    app: { question: commuteQuestion, result: commuteResult, show: renderCommuteQuestion, finish: finishCommute },
    onChange: renderCommuteState,
    onVoiceChange: (v) => { if (commuteActive()) renderVoice(v); },
  });
  if (mediaKeysSupported()) {
    mediaKeys = createMediaKeys({
      audio: new Audio('silence.wav'),
      mediaSession: navigator.mediaSession,
      Metadata: globalThis.MediaMetadata || null,
      handlers: {
        next: () => commute.next(),
        repeat: () => commute.repeat(),
        pause: () => commute.pause(),
        resume: () => commute.resume(),
      },
    });
  }
  $('commute-card').hidden = false;
  $('commute-open').addEventListener('click', openCommute);
  $('commute-start').addEventListener('click', startCommute);
  $('commute-again').addEventListener('click', () => { planCommute(); startCommute(); });
  for (const id of ['commute-back', 'commute-done']) $(id).addEventListener('click', setupStart);
  $('commute-repeat').addEventListener('click', () => commute.repeat());
  $('commute-next').addEventListener('click', () => commute.next());
  $('commute-stop').addEventListener('click', () => commute.stop());
  for (const b of $('commute-letters').querySelectorAll('button')) b.addEventListener('click', () => commute.answer(b.dataset.letter));
  // Locked screen or hidden tab: stop the mic and speech, then pick up again when visible.
  document.addEventListener('visibilitychange', () => {
    if (!commuteActive()) return;
    if (document.hidden) commute.pause();
    else commute.resume();
  });
  window.addEventListener('pagehide', () => commute.pause());
}

// ---------- Offline copy and updates ----------

let offline = null;
let offlineState = { name: 'unknown', status: null };

function renderOffline() {
  const { name, status } = offlineState;
  $('offline-status').textContent = {
    saving: 'Saving questions for offline use\u2026',
    failed: 'The offline copy could not be saved. Reopen this page online to try again.',
    ready: offlineLine(status, track().dataDir),
  }[name] || '';
  $('app-version').textContent = versionLine(status?.version);
  renderVoiceLog();
}

async function checkForUpdate() {
  const button = $('update-check');
  button.disabled = true;
  $('update-result').textContent = 'Checking\u2026';
  const result = await offline.check({ force: true });
  button.disabled = false;
  $('update-result').textContent = {
    latest: 'This is the latest version.',
    updating: 'A newer version is available. Go to the start screen and tap the update message when it appears.',
    failed: 'Could not check. Are you online?',
  }[result];
}

function setupOffline() {
  renderOffline();
  if (!('serviceWorker' in navigator) || !location.protocol.startsWith('http')) return;
  offline = createOffline({
    container: navigator.serviceWorker,
    reload: () => location.reload(),
    onStatus: (name, status) => {
      offlineState = { name, status };
      renderOffline();
    },
    onUpdate: () => { $('update-banner').hidden = false; }, // inside the start screen, so it never interrupts a quiz
  });
  $('update-banner').addEventListener('click', () => offline.apply());
  document.addEventListener('visibilitychange', () => { if (!document.hidden) offline.check(); });
  $('update-check').addEventListener('click', checkForUpdate);
  $('update-check').hidden = false;
  offline.start('sw.js');
}

// ---------- Progress backup ----------

let importing = null; // checked data waiting for the person to confirm
let imported = false;

const backupStatus = (text) => { $('backup-status').textContent = text; };

async function exportProgress() {
  const file = new File([makeBackup(browserStorage())], `cissp-progress-${today()}.json`, { type: 'application/json' });
  // The share sheet is for phones and tablets. A computer gets a plain download.
  const nav = window.matchMedia('(pointer: coarse)').matches ? navigator : null;
  const result = await sendFile({ file, nav, download: downloadFile });
  backupStatus({ shared: 'Progress exported.', downloaded: `Progress exported as ${file.name}.`, cancelled: '' }[result]);
}

async function copyProgress() {
  const text = makeBackup(browserStorage());
  try {
    await navigator.clipboard.writeText(text);
    backupStatus('Progress copied. Open the other copy of this site, paste it into the box there, and import it.');
  } catch {
    const box = $('paste-progress');
    box.value = text;
    box.focus();
    box.select();
    backupStatus('This browser blocked copying. Your progress is selected in the box above: copy it from there.');
  }
}

function askImport(text) {
  const { data, exportedAt, error } = parseBackup(text);
  if (error) {
    backupStatus(error);
    return;
  }
  backupStatus('');
  importing = data;
  const list = (lines, none) => el('ul', { class: 'plain-list' }, (lines.length ? lines : [none]).map((line) => el('li', { text: line })));
  $('import-text').replaceChildren(
    el('p', { text: `In the backup${exportedAt ? `, saved ${new Date(exportedAt).toLocaleString()}` : ''}:` }),
    list(describe(data, today()), 'Settings only'),
    el('p', { text: 'On this device now:' }),
    list(describe(collect(browserStorage()), today()), 'No saved progress'),
    el('p', { text: 'Importing replaces each deck, set of totals, session, and setting that the backup holds. It cannot be undone.' }),
  );
  $('import-dialog').showModal();
}

async function importFile(e) {
  const file = e.target.files[0];
  e.target.value = ''; // so choosing the same file again still counts as a change
  if (!file) return;
  if (file.size > MAX_BACKUP_CHARS * 4) {
    backupStatus('That file is too large to be a progress backup.');
    return;
  }
  try {
    askImport(await file.text());
  } catch {
    backupStatus('That file could not be read. Try choosing it again.');
  }
}

function confirmImport() {
  if (imported) {
    $('import-dialog').close();
    return;
  }
  if (!applyBackup(browserStorage(), importing)) {
    $('import-dialog').close();
    backupStatus('This browser could not save the import (its storage is full or blocked). Your progress here is unchanged.');
    return;
  }
  imported = true;
  prefsReady = false; // the page still holds the old settings, so stop it saving them over the imported ones
  $('import-title').textContent = 'Progress imported';
  $('import-text').replaceChildren(el('p', { text: 'Continue to load it.' }));
  $('import-cancel').hidden = true;
  $('import-ok').textContent = 'Continue';
}

function setupBackup() {
  $('export-progress').addEventListener('click', exportProgress);
  $('copy-progress').addEventListener('click', copyProgress);
  $('import-progress').addEventListener('click', () => $('import-file').click());
  $('import-file').addEventListener('change', importFile);
  $('import-pasted').addEventListener('click', () => askImport($('paste-progress').value));
  $('import-cancel').addEventListener('click', () => $('import-dialog').close());
  $('import-ok').addEventListener('click', confirmImport);
  // However the dialog is closed (Continue or Escape), an import that went through needs a fresh start.
  $('import-dialog').addEventListener('close', () => { if (imported) location.reload(); });
}

// ---------- Wiring ----------

function wire() {
  setupReadAndTap();
  setupSpeech();
  restoreAutoRead();
  restoreFeedback();
  setupVoice();
  setupCommute();
  setupBackup();
  const warm = () => {
    if (!coldStart) return;
    coldStart = false;
    if (!$('quiz').hidden && (voice?.handsFree || autoReadOn)) autoRead();
  };
  document.addEventListener('pointerdown', warm, { capture: true, once: true });
  document.addEventListener('keydown', warm, { capture: true, once: true });
  const range = $('length-range');
  const num = $('length-number');
  range.addEventListener('input', () => { num.value = range.value; });
  num.addEventListener('change', () => { num.value = String(clampLength(num.value)); range.value = num.value; });
  $('start-form').addEventListener('submit', (e) => {
    e.preventDefault();
    startSession({ length: clampLength(num.value), seed: $('seed-input').value.trim() });
  });
  $('resume-btn').addEventListener('click', () => {
    state.session = restoreOpen();
    if (state.session) showQuiz();
  });
  $('discard-btn').addEventListener('click', () => { storage.clear(); setupStart(); });
  for (const input of document.querySelectorAll('input[name="track"]')) {
    input.addEventListener('change', () => { if (input.checked) switchTrack(input.value); });
  }
  $('view-last-btn').addEventListener('click', () => {
    const saved = restore(storage.load());
    if (saved) showReport(saved);
  });
  $('review-btn').addEventListener('click', () => startReview());
  $('topup-btn').addEventListener('click', () => startReview({ topUp: true }));
  $('sprint-start').addEventListener('click', startSprint);
  $('sprint-resume').addEventListener('click', () => {
    const open = restoreOpen({ sprint: true });
    if (open) openSprint(open);
  });
  // An installed app can stay open overnight, so refresh what depends on the date when it comes back.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || $('start').hidden) return;
    renderDeckCard();
    renderStreak();
  });
  $('clear-deck-btn').addEventListener('click', confirmClearDeck);
  $('clear-deck-cancel').addEventListener('click', () => $('clear-deck-dialog').close());
  $('clear-deck-ok').addEventListener('click', () => {
    $('clear-deck-dialog').close();
    clearDeck(browserStorage(), deckKey());
    renderDeckCard();
  });

  $('prev-btn').addEventListener('click', () => goTo(state.session.current - 1));
  $('next-btn').addEventListener('click', () => {
    if (state.session.current < state.session.items.length - 1) goTo(state.session.current + 1);
    else trySubmit();
  });
  $('flag-btn').addEventListener('click', toggleFlag);
  $('submit-btn').addEventListener('click', trySubmit);
  $('exit-btn').addEventListener('click', setupStart);
  $('confirm-cancel').addEventListener('click', () => $('confirm-dialog').close());
  $('confirm-ok').addEventListener('click', () => { $('confirm-dialog').close(); finish(); });
  document.addEventListener('keydown', onKey);

  for (const id of ['filter-kind', 'filter-domain', 'filter-difficulty']) $(id).addEventListener('change', renderReview);
  $('export-btn').addEventListener('click', exportJSON);
  $('print-btn').addEventListener('click', () => window.print());
  $('new-btn').addEventListener('click', setupStart);
  $('retake-btn').addEventListener('click', retakeFocused);
}

async function main() {
  upgradeStore(browserStorage());
  wire();
  state.track = loadTrack();
  try {
    try {
      await loadBank();
    } catch (err) {
      if (state.track === 'cissp') throw err;
      state.track = 'cissp'; // the other bank failed to load: fall back to CISSP rather than show nothing
      await loadBank();
    }
  } catch (err) {
    $('loading').hidden = true;
    const box = $('load-error');
    box.hidden = false;
    box.textContent = `The question bank could not be loaded (${err.message}). If you opened index.html directly from disk, serve the folder over HTTP instead, for example: python -m http.server`;
    return;
  }
  applyTrackChrome();
  // Pick up where the last visit stopped. With both a session and a sprint open, let the person choose.
  const saved = restoreOpen();
  const sprint = restoreOpen({ sprint: true });
  if (saved && !sprint) {
    state.session = saved;
    showQuiz();
  } else if (sprint && !saved) {
    openSprint(sprint);
  } else {
    setupStart();
  }
  setupOffline();
}

main();
