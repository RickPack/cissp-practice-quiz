import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createVoice, isIOS, IOS_FINISH_MS, IOS_SETTLE_MS, isSupported, recognitionCtor, SETTLE_MS, LISTEN_TIMEOUT_MS, HINT_MS, INTERIM_MS, END_GRACE_MS, MAX_SILENT_RESTARTS } from '../lib/voice.js';
import { createSpeech } from '../lib/speech.js';
import { MESSAGES } from '../lib/voice-flow.js';

// ---------- Mocks ----------

function mockSynth() {
  const synth = {
    spoken: [],
    current: null,
    speak(u) { synth.spoken.push(u); synth.current = u; },
    cancel() { synth.current = null; },
    pause() {},
    resume() {},
    getVoices() { return []; },
    addEventListener() {},
    finish() { const u = synth.current; synth.current = null; u.onend(); },
  };
  return synth;
}
class MockUtterance { constructor(text) { this.text = text; } }
const memoryStorage = () => ({ getItem: () => null, setItem() {} });
const instantTimers = { setTimeout: (fn) => { fn(); return 1; }, clearTimeout() {} };

// Timers that wait until the test runs them, so the settle gap and listen timeout are controllable.
function manualTimers() {
  let queue = [];
  let id = 0;
  return {
    setTimeout(fn, ms) { queue.push({ id: ++id, fn, ms }); return id; },
    clearTimeout(i) { queue = queue.filter((t) => t.id !== i); },
    // Runs queued timers up to maxMs (the settle gap by default), leaving the long listen timeout alone.
    run(maxMs = SETTLE_MS) {
      const due = queue.filter((t) => t.ms <= maxMs);
      queue = queue.filter((t) => t.ms > maxMs);
      for (const t of due) t.fn();
    },
    get size() { return queue.length; },
  };
}

function makeResult(alts, isFinal) {
  const res = alts.map(([transcript, confidence]) => ({ transcript, confidence }));
  res.isFinal = isFinal;
  return { results: [res] };
}

function harness({ withSpeech = true, Recognition: Override, notify = true, options = {}, stopHook } = {}) {
  const synth = mockSynth();
  const timers = manualTimers();
  const recs = [];
  const startedWhileSpeaking = [];
  const views = [];
  let voice;
  const speech = withSpeech
    ? createSpeech({ synth, Utterance: MockUtterance, storage: memoryStorage(), timers: instantTimers, onChange: (s) => { if (notify) voice.onSpeechState(s); } })
    : null;

  class MockRecognition {
    constructor() {
      this.stopped = false;
      this.aborted = false;
      this.started = false;
      recs.push(this);
    }
    start() {
      this.started = true;
      startedWhileSpeaking.push(synth.current !== null || (speech ? speech.state !== 'idle' : false));
    }
    stop() { this.stopped = true; }
    abort() { this.aborted = true; }
    // Drives one full recognition session like a browser would.
    hear(alts, { interim } = {}) {
      this.onstart?.();
      if (interim) this.onresult?.(makeResult(interim, false));
      this.onresult?.(makeResult(alts, true));
      this.onend?.();
    }
    silence() { this.onstart?.(); this.onend?.(); }
    // Browsers do not fire start when permission is refused, so a denial passes started: false.
    fail(error, { started = true } = {}) { if (started) this.onstart?.(); this.onerror?.({ error }); this.onend?.(); }
  }

  const calls = { recorded: [], next: 0, previous: 0, flag: 0, submit: 0, read: 0 };
  let flagged = false;
  let nextResult = true;
  let recordReturn;
  let submitResult = { status: 'blocked', message: 'Answer at least 20 questions to submit (3 more to go).' };
  const actions = {
    readQuestion() {
      calls.read++;
      speech.play([{ text: 'Question 1.', pause: 0 }, { text: 'Option A. First thing.', pause: 0 }, { text: 'Option B. Second thing.', pause: 0 }]);
    },
    record(letter) { calls.recorded.push(letter); return recordReturn; },
    next() { calls.next++; if (nextResult && speech) speech.stop(); return nextResult; }, // goTo stops speech
    previous() { calls.previous++; return false; },
    toggleFlag() { calls.flag++; flagged = !flagged; return flagged; },
    submit() { calls.submit++; return submitResult; },
  };

  if (stopHook) actions.stop = stopHook;
  voice = createVoice({ Recognition: Override === undefined ? MockRecognition : Override, speech, actions, timers, onChange: (v) => views.push(v), ...options });
  const finishSpeech = () => { while (synth.current) synth.finish(); };
  return {
    voice, speech, synth, timers, recs, calls, views, startedWhileSpeaking, finishSpeech,
    setSubmit(r) { submitResult = r; },
    setNext(v) { nextResult = v; },
    setRecordReturn(v) { recordReturn = v; },
    spokenTexts: () => synth.spoken.map((u) => u.text),
    // Let the last utterance end and the settle gap pass, as in real time.
    settle() { finishSpeech(); timers.run(); },
  };
}

// ---------- Support detection ----------

test('feature detection', () => {
  assert.equal(isSupported({}), false);
  assert.equal(isSupported({ webkitSpeechRecognition: class {} }), true);
  assert.equal(isSupported({ SpeechRecognition: class {} }), true);
  assert.equal(recognitionCtor({}), null);
});

test('without recognition support the controller does nothing and does not throw', () => {
  const h = harness({ Recognition: null });
  h.voice.enable();
  h.voice.pushToTalk();
  h.voice.setHandsFree(true);
  h.settle();
  assert.equal(h.recs.length, 0);
  assert.equal(h.voice.view.supported, false);
});

test('voice is off until enabled: push-to-talk does nothing', () => {
  const h = harness();
  h.voice.pushToTalk();
  assert.equal(h.recs.length, 0);
  assert.equal(h.voice.enabled, false);
  assert.equal(h.voice.handsFree, false);
});

// ---------- Answering and confirmation ----------

test('a heard letter is read back and recorded only after "yes"', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].hear([['bee', 0.9]]);
  assert.deepEqual(h.calls.recorded, [], 'not recorded before confirmation');
  assert.equal(h.spokenTexts()[0], 'You said B. Say yes to confirm, or say a different letter.');
  assert.equal(h.voice.view.heard, 'bee');
  assert.equal(h.voice.view.parsed, 'Letter B');
  h.settle();
  assert.equal(h.recs.length, 2, 'listens again for the confirmation');
  h.recs[1].hear([['yes', 0.9]]);
  assert.deepEqual(h.calls.recorded, ['B']);
  h.settle();
  assert.equal(h.recs.length, 2, 'push-to-talk does not keep listening after saving');
});

test('"no" discards the pending letter and asks again', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].hear([['see', 0.9]]);
  h.settle();
  h.recs[1].hear([['no', 0.9]]);
  assert.deepEqual(h.calls.recorded, []);
  assert.equal(h.spokenTexts().at(-1), MESSAGES.which);
  h.settle();
  h.recs[2].hear([['dee', 0.9]]);
  h.settle();
  h.recs[3].hear([['confirm', 0.9]]);
  assert.deepEqual(h.calls.recorded, ['D']);
});

test('interim text rescues a garbled final transcript', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].hear([['beam', 0.5]], { interim: [['bee', 0.5]] });
  assert.equal(h.voice.view.parsed, 'Letter B');
});

test('unrecognised speech re-listens twice, then falls back to tapping', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].hear([['banana', 0.9]]);
  assert.equal(h.spokenTexts().at(-1), MESSAGES.noCatch);
  h.settle();
  h.recs[1].hear([['b or c', 0.9]]);
  assert.equal(h.spokenTexts().at(-1), MESSAGES.noCatch);
  h.settle();
  assert.equal(h.recs.length, 3);
  h.recs[2].hear([['banana', 0.9]]);
  assert.equal(h.spokenTexts().at(-1), MESSAGES.fallback);
  h.settle();
  assert.equal(h.recs.length, 3, 'no fourth attempt');
  assert.equal(h.voice.view.message, MESSAGES.tapToTalk);
  assert.deepEqual(h.calls.recorded, []);
});

test('the no-speech error counts as a miss', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].fail('no-speech');
  assert.equal(h.spokenTexts().at(-1), MESSAGES.noCatch);
  h.settle();
  assert.equal(h.recs.length, 2);
});

// ---------- Mic never listens while speaking ----------

test('hands-free: reads the question, and the mic opens only after the last utterance and the settle gap', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setHandsFree(true);
  assert.deepEqual(h.spokenTexts(), ['Question 1.']);
  assert.equal(h.recs.length, 0);
  h.synth.finish();
  assert.equal(h.recs.length, 0);
  h.synth.finish();
  assert.equal(h.recs.length, 0);
  assert.equal(h.spokenTexts().length, 3);
  h.synth.finish(); // last utterance ends
  assert.equal(h.recs.length, 0, 'still waiting for the settle gap');
  h.timers.run();
  assert.equal(h.recs.length, 1);
  assert.deepEqual(h.startedWhileSpeaking, [false]);
});

test('the settle gap is re-checked: speech that restarts in the gap keeps the mic closed', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setHandsFree(true);
  h.finishSpeech();
  h.speech.play([{ text: 'Reading again.', pause: 0 }]); // user taps Read aloud inside the gap
  h.timers.run();
  assert.equal(h.recs.length, 0);
  h.settle();
  assert.deepEqual(h.startedWhileSpeaking.every((x) => x === false), true);
});

test('speech starting while the mic is open closes the mic, then it reopens after the speech', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].onstart();
  assert.equal(h.voice.mic, 'listening');
  h.speech.play([{ text: 'Read aloud pressed.', pause: 0 }]);
  assert.equal(h.recs[0].aborted, true);
  assert.equal(h.voice.mic, 'idle');
  assert.equal(h.recs.length, 1, 'no new session while speaking');
  h.settle();
  assert.equal(h.recs.length, 2);
  assert.ok(h.startedWhileSpeaking.every((x) => x === false));
});

test('push-to-talk silences read-aloud before it listens', () => {
  const h = harness();
  h.voice.enable();
  h.speech.play([{ text: 'Reading.', pause: 0 }]);
  h.voice.pushToTalk();
  assert.equal(h.speech.state, 'idle');
  assert.equal(h.recs.length, 1);
  assert.deepEqual(h.startedWhileSpeaking, [false]);
});

test('a paused read-aloud also keeps the mic closed', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setHandsFree(true);
  h.speech.pause();
  h.timers.run();
  assert.equal(h.recs.length, 0);
});

test('without speech output the mic starts without waiting', () => {
  const h = harness({ withSpeech: false });
  h.voice.enable();
  h.voice.pushToTalk();
  assert.equal(h.recs.length, 1);
  assert.equal(h.voice.setHandsFree(true), false, 'hands-free needs speech output');
});

// ---------- Stop on navigate, submit, unload ----------

test('interrupt (navigation, unload, hide) closes an open mic', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].onstart();
  h.voice.interrupt();
  assert.equal(h.recs[0].aborted, true);
  assert.equal(h.voice.mic, 'idle');
});

test('interrupt cancels a queued listen so the mic never opens after navigating', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setHandsFree(true);
  h.finishSpeech(); // reading done, listen is queued behind the settle gap
  h.voice.interrupt(); // user moved to another question
  h.timers.run();
  assert.equal(h.recs.length, 0);
});

test('a late event from an aborted session is ignored', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  const old = h.recs[0];
  const { onend, onresult } = old;
  h.voice.interrupt();
  onresult?.(makeResult([['bee', 0.9]], true));
  onend?.();
  assert.equal(h.spokenTexts().length, 0);
  assert.deepEqual(h.calls.recorded, []);
});

test('"next" voice command stops the mic before navigating', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].hear([['next', 0.9]]);
  assert.equal(h.calls.next, 1);
  h.settle();
  assert.equal(h.recs.length, 1);
});

test('"previous" on the first question says so', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].hear([['previous', 0.9]]);
  assert.equal(h.spokenTexts().at(-1), MESSAGES.firstQuestion);
});

test('"submit" respects the answer gate: blocked submit speaks the reason and records nothing', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setHandsFree(true);
  h.settle();
  h.recs[0].hear([['submit', 0.9]]);
  assert.equal(h.calls.submit, 1);
  assert.equal(h.spokenTexts().at(-1), 'Answer at least 20 questions to submit (3 more to go).');
  assert.deepEqual(h.calls.recorded, []);
});

test('"submit" that needs the dialog leaves the decision on screen and does not listen', () => {
  const h = harness();
  h.setSubmit({ status: 'confirm' });
  h.voice.enable();
  h.voice.setHandsFree(true);
  h.settle();
  h.recs[0].hear([['submit', 0.9]]);
  assert.equal(h.spokenTexts().at(-1), MESSAGES.confirmOnScreen);
  h.settle();
  assert.equal(h.recs.length, 1, 'the mic stays closed while the dialog is open');
});

test('flag, repeat, and stop listening commands', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].hear([['flag', 0.9]]);
  assert.equal(h.calls.flag, 1);
  assert.equal(h.spokenTexts().at(-1), MESSAGES.flagged);
  h.voice.pushToTalk();
  h.recs[1].hear([['repeat', 0.9]]);
  assert.equal(h.calls.read, 1);
  h.settle();
  assert.equal(h.recs.length, 3, 'repeat reads, then listens');
  h.recs[2].hear([['stop listening', 0.9]]);
  assert.equal(h.voice.handsFree, false);
  h.settle();
  assert.equal(h.recs.length, 3);
});

// ---------- Browser quirks ----------

test('hands-free reopens the mic when Chrome ends a session without a result', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setHandsFree(true);
  h.settle();
  const spokenBefore = h.spokenTexts().length;
  h.recs[0].silence();
  assert.equal(h.recs.length, 2, 'restarted');
  assert.equal(h.spokenTexts().length, spokenBefore, 'silently, with no "didn\'t catch that"');
  for (let i = 1; i < MAX_SILENT_RESTARTS; i++) h.recs[i].silence();
  assert.equal(h.recs.length, MAX_SILENT_RESTARTS + 1);
  h.recs[MAX_SILENT_RESTARTS].silence();
  assert.equal(h.spokenTexts().at(-1), MESSAGES.noCatch, 'then it counts as a miss');
});

test('the listen timeout stops a session that hears nothing', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].onstart();
  h.timers.run(LISTEN_TIMEOUT_MS);
  assert.equal(h.recs[0].stopped, true);
});

test('permission denied turns voice off with a friendly message', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].fail('not-allowed', { started: false });
  assert.equal(h.voice.enabled, false);
  assert.equal(h.voice.view.message, MESSAGES.denied);
  assert.match(h.voice.view.message, /still tap or type/);
  h.voice.pushToTalk();
  assert.equal(h.recs.length, 1);
});

test('missing microphone and network errors turn voice off', () => {
  for (const [error, expected] of [['audio-capture', MESSAGES.noMic], ['network', MESSAGES.network]]) {
    const h = harness();
    h.voice.enable();
    h.voice.pushToTalk();
    h.recs[0].fail(error);
    assert.equal(h.voice.enabled, false, error);
    assert.equal(h.voice.view.message, expected);
  }
});

test('a browser that wants a gesture after permission was granted asks for a tap instead of switching off', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setHandsFree(true);
  h.settle();
  h.recs[0].hear([['bee', 0.9]]); // permission worked in this session
  h.settle();
  h.recs[1].fail('not-allowed'); // the automatic restart is blocked
  assert.equal(h.voice.enabled, true);
  assert.equal(h.voice.view.message, MESSAGES.needTap);
  h.voice.pushToTalk(); // the tap
  assert.equal(h.recs.length, 3);
});

// ---------- No correctness leak ----------

test('no-correctness-leak: nothing spoken or shown mentions correctness across a full session', () => {
  const h = harness();
  const banned = /\b(correct|incorrect|right|wrong|congrat\w*|well done|good job|nice|missed)\b/i;
  h.voice.enable();
  h.voice.setHandsFree(true);
  h.settle();
  const script = [['bee'], ['yes'], ['flag'], ['banana'], ['dee'], ['no'], ['alpha'], ['alpha'], ['previous'], ['submit']];
  for (const [text] of script) {
    h.settle();
    const rec = h.recs.at(-1);
    if (!rec || rec.stopped || rec.aborted || rec.done) {
      h.voice.pushToTalk();
    }
    h.recs.at(-1).done = true;
    h.recs.at(-1).hear([[text, 0.9]]);
  }
  h.settle();
  for (const text of h.spokenTexts()) assert.ok(!banned.test(text), `spoken: ${text}`);
  for (const v of h.views) {
    assert.ok(!banned.test(v.message), `message: ${v.message}`);
    assert.ok(!banned.test(v.parsed), `parsed: ${v.parsed}`);
  }
  assert.ok(h.spokenTexts().length > 5);
});

test('no-correctness-leak: voice modules take no scoring or answer-key input', () => {
  for (const file of ['voice.js', 'voice-flow.js', 'voice-parse.js']) {
    const src = readFileSync(new URL(`../lib/${file}`, import.meta.url), 'utf8');
    assert.ok(!/from ['"]\.\/core\.js['"]/.test(src), `${file} must not import scoring`);
    assert.ok(!/\.answer\b|explanation|rationale|isCorrect|\bcorrectLetter\b/i.test(src), `${file} must not touch answer data`);
  }
});

test('no-correctness-leak: the app wiring hands voice no answer data', () => {
  const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
  const block = app.slice(app.indexOf('function setupVoice'), app.indexOf('function readExplanation'));
  assert.ok(block.length > 100, 'setupVoice block found');
  assert.ok(!/\.answer|explanation|rationale|scoreSession|view\.correct|q\./.test(block), 'voice wiring must not read answers or questions');
});

test('voice answers go through the same recordAnswer path as taps', () => {
  const app = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
  assert.match(app, /record: selectByLetter/);
  assert.match(app, /function selectByKey\(index, opts\)[\s\S]*?recordAnswer\(input\.value, opts\)/);
});

test('a duplicate end event from the browser does not process the result twice', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  const rec = h.recs[0];
  rec.hear([['bee', 0.9]]);
  h.settle();
  rec.onend?.(); // stray second end event for the first session
  assert.deepEqual(h.calls.recorded, []);
  assert.equal(h.recs.length, 2);
});

test('confirm off: the letter is recorded immediately and nothing is read back', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setConfirm(false);
  h.voice.pushToTalk();
  h.recs[0].hear([['bee', 0.9]]);
  assert.deepEqual(h.calls.recorded, ['B']);
  assert.equal(h.spokenTexts().length, 0);
  h.settle();
  assert.equal(h.recs.length, 1, 'push-to-talk stops after recording');
});

test('confirm off in hands-free: records and advances', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setConfirm(false);
  h.voice.setHandsFree(true);
  h.settle();
  h.recs[0].hear([['dee', 0.9]]);
  assert.deepEqual(h.calls.recorded, ['D']);
  assert.equal(h.calls.next, 1, 'moves on to the next question');
  h.timers.run();
  assert.equal(h.recs.length, 1, 'the app starts the next question; the mic waits for its reading');
});

test('silence after a saved answer on the last question ends quietly, with no "didn\'t catch that"', () => {
  for (const confirm of [false, true]) {
    const h = harness();
    h.setNext(false); // last question: nowhere to advance, so it listens for a command
    h.voice.enable();
    h.voice.setConfirm(confirm);
    h.voice.setHandsFree(true);
    h.settle();
    h.recs[0].hear([['answer dee', 0.9]]);
    if (confirm) {
      h.settle();
      h.recs.at(-1).hear([['yes', 0.9]]);
    }
    h.settle();
    const follow = h.recs.at(-1);
    const spoken = h.spokenTexts().length;
    assert.deepEqual(h.calls.recorded, ['D']);
    follow.fail('no-speech');
    assert.equal(h.spokenTexts().length, spoken, `confirm=${confirm}: nothing spoken`);
    h.settle();
    assert.equal(h.recs.at(-1), follow, 'and no further listening');
  }
});

test('a saved answer is shown on screen', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setConfirm(false);
  h.voice.pushToTalk();
  h.recs[0].hear([['answer', 0.9]], { interim: [['answer dee', 0.5]] });
  assert.deepEqual(h.calls.recorded, ['D']);
  assert.equal(h.voice.view.message, 'Answer D saved.');
});

test('hands-free: tapping Next while the follow-up listen is open reads the next question, then listens', () => {
  const h = harness();
  h.setNext(false); // last question, so a follow-up listen is open
  h.voice.enable();
  h.voice.setConfirm(false);
  h.voice.setHandsFree(true);
  h.settle();
  h.recs[0].hear([['answer dee', 0.9]]);
  h.settle();
  const follow = h.recs.at(-1);
  follow.onstart();
  // What goTo does in the app: interrupt, stop speech, then begin the new question.
  h.voice.interrupt();
  h.speech.stop();
  h.voice.beginQuestion();
  assert.equal(follow.aborted, true);
  const before = h.recs.length;
  h.settle();
  assert.equal(h.recs.length, before + 1, 'a new listen opens after the question is read');
  assert.ok(h.startedWhileSpeaking.every((x) => x === false));
});

test('hands-free: a saved answer advances to the next question, with or without the read-back', () => {
  for (const confirm of [false, true]) {
    const h = harness();
    h.voice.enable();
    h.voice.setConfirm(confirm);
    h.voice.setHandsFree(true);
    h.settle();
    h.recs[0].hear([['bee', 0.9]]);
    if (confirm) {
      assert.equal(h.calls.next, 0, 'not before confirming');
      h.settle();
      h.recs.at(-1).hear([['yes', 0.9]]);
    }
    assert.deepEqual(h.calls.recorded, ['B']);
    assert.equal(h.calls.next, 1);
  }
});

test('push-to-talk does not advance by itself', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setConfirm(false);
  h.voice.pushToTalk();
  h.recs[0].hear([['bee', 0.9]]);
  assert.equal(h.calls.next, 0);
});

test('an unexpected recognition error is shown, not swallowed', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].fail('service-unavailable');
  assert.match(h.voice.view.message, /service-unavailable/);
});

test('the mic stays closed while the confirmation prompt plays', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].hear([['bee', 0.9]]);
  assert.equal(h.recs.length, 1);
  assert.equal(h.spokenTexts().at(-1), MESSAGES.confirm('B'));
});

// ---------- Speech supplied by the app after a saved answer (immediate feedback) ----------

test('hands-free: speech supplied for a saved answer is played, with the mic closed, before moving on', () => {
  const h = harness();
  h.setRecordReturn({ chunks: [{ text: 'Supplied line.', pause: 0 }] });
  h.voice.enable();
  h.voice.setConfirm(false);
  h.voice.setHandsFree(true);
  h.settle();
  h.recs[0].hear([['bee', 0.9]]);
  assert.deepEqual(h.calls.recorded, ['B']);
  assert.equal(h.spokenTexts().at(-1), 'Supplied line.');
  assert.equal(h.calls.next, 0, 'waits for the speech to finish');
  h.timers.run();
  assert.equal(h.calls.next, 0, 'still speaking');
  h.synth.finish();
  h.timers.run();
  assert.equal(h.calls.next, 1);
  assert.equal(h.recs.length, 1, 'mic never opened while it spoke');
});

test('push-to-talk: supplied speech replaces the "saved" line and nothing else is spoken', () => {
  const h = harness();
  h.setRecordReturn({ chunks: [{ text: 'Supplied line.', pause: 0 }] });
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].hear([['bee', 0.9]]);
  h.settle();
  h.recs[1].hear([['yes', 0.9]]);
  assert.equal(h.spokenTexts().at(-1), 'Supplied line.');
  assert.ok(!h.spokenTexts().some((t) => t.startsWith('Saved')));
});

test('without supplied speech nothing changes', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setConfirm(false);
  h.voice.setHandsFree(true);
  h.settle();
  h.recs[0].hear([['bee', 0.9]]);
  assert.equal(h.calls.next, 1);
});

test('hands-free carries on after an answer entered by keyboard or tap', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setHandsFree(true);
  h.settle();
  h.recs[0].onstart(); // mic open, waiting for a spoken answer
  assert.equal(h.voice.answeredByHand(null), true);
  assert.equal(h.recs[0].aborted, true, 'the open mic is closed');
  assert.equal(h.calls.next, 1, 'moves to the next question, which reads and listens again');
});

test('answeredByHand does nothing unless hands-free is on', () => {
  const h = harness();
  h.voice.enable();
  assert.equal(h.voice.answeredByHand(null), false);
  assert.equal(h.calls.next, 0);
});

// ---------- Safety nets for lost browser events ----------

test('a lost "speech ended" event is recovered by the poll, so the mic still starts', () => {
  const h = harness({ notify: false }); // the controller is never told when speech changes state
  h.voice.enable();
  h.voice.setHandsFree(true);
  h.finishSpeech(); // speech is idle again, but nobody was told
  assert.equal(h.recs.length, 0);
  h.timers.run(1000); // the poll notices
  h.timers.run(); // settle gap
  assert.equal(h.recs.length, 1);
  assert.deepEqual(h.startedWhileSpeaking, [false]);
});

test('a flush that finds speech playing again says what it is waiting for', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setHandsFree(true);
  h.finishSpeech(); // idle: settle gap queued
  h.speech.play([{ text: 'More speech.', pause: 0 }]); // speech restarts inside the gap
  h.timers.run();
  assert.match(h.voice.view.message, /Waiting for the speech to finish/);
  assert.equal(h.recs.length, 0);
});

test('a session that never reported its end is reset so the next listen can start', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setHandsFree(true);
  h.settle();
  const stuck = h.recs[0]; // opened, then the browser never sends another event
  const realNow = Date.now;
  try {
    Date.now = () => realNow() + 60000;
    h.voice.beginQuestion(); // next question: read it, then listen
    h.settle();
  } finally {
    Date.now = realNow;
  }
  assert.equal(stuck.aborted, true);
  assert.equal(h.recs.length, 2);
  assert.equal(h.startedWhileSpeaking.every((x) => x === false), true);
});

test('hands-free resumes after the tab was hidden: reads the question again, then listens', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setHandsFree(true);
  h.settle();
  h.voice.interrupt(); // tab hidden
  assert.equal(h.recs[0].aborted, true);
  assert.equal(h.voice.resume(), true); // tab visible again
  h.settle();
  assert.equal(h.recs.length, 2);
  assert.equal(h.voice.handsFree, true);
});

test('resume does nothing when hands-free is off', () => {
  const h = harness();
  h.voice.enable();
  assert.equal(h.voice.resume(), false);
  assert.equal(h.recs.length, 0);
});

// ---------- Commute-mode options (off by default) ----------

test('defaults are unchanged: quiz voice honours every command and silence uses the normal miss flow', () => {
  const h = harness();
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].hear([['flag', 0.9]]);
  assert.equal(h.calls.flag, 1);
  h.voice.pushToTalk();
  h.recs[1].fail('no-speech');
  assert.equal(h.spokenTexts().at(-1), MESSAGES.noCatch);
  assert.equal(h.calls.next, 0, 'silence never skips in the quiz');
});

test('allowedCommands: a command outside the list counts as not understood', () => {
  const h = harness({ options: { allowedCommands: ['repeat', 'next', 'skip', 'stop'] } });
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].hear([['flag', 0.9]]);
  assert.equal(h.calls.flag, 0);
  assert.equal(h.spokenTexts().at(-1), MESSAGES.noCatch);
  h.settle();
  h.recs[1].hear([['skip', 0.9]]);
  assert.equal(h.calls.next, 1);
});

test('actions.stop, when given, is called after the stop command closes the mic', () => {
  let stopped = 0;
  const h = harness({ stopHook: () => { stopped++; } });
  h.voice.enable();
  h.voice.pushToTalk();
  h.recs[0].hear([['stop', 0.9]]);
  assert.equal(stopped, 1);
  assert.equal(h.voice.mic, 'idle');
});

test('autoSkipMs: silence for the whole window runs the skip command', () => {
  let t = 0;
  const h = harness({ options: { autoSkipMs: 8000, now: () => t } });
  h.voice.enable();
  h.voice.pushToTalk();
  t = 8000;
  h.recs[0].fail('no-speech');
  assert.equal(h.calls.next, 1);
  assert.ok(!h.spokenTexts().includes(MESSAGES.noCatch));
});

test('losing the connection turns voice off for now but keeps the saved choice', () => {
  const h = harness();
  h.voice.enable();
  h.voice.setHandsFree(true);
  h.settle();
  h.recs.at(-1).fail('network');
  assert.equal(h.voice.enabled, false);
  assert.deepEqual(h.voice.saved, { enabled: true, handsFree: true });
  h.voice.disable(); // a choice made by hand always wins
  assert.deepEqual(h.voice.saved, { enabled: false, handsFree: false });

  const denied = harness();
  denied.voice.enable();
  denied.voice.pushToTalk();
  denied.recs[0].fail('not-allowed', { started: false });
  assert.deepEqual(denied.voice.saved, { enabled: false, handsFree: false });
});

// ---------- iOS: a session that is cut short can leave later ones deaf, and end events can go missing ----------

const handsFree = () => {
  const h = harness();
  h.voice.enable();
  h.voice.setConfirm(false);
  h.voice.setHandsFree(true);
  h.settle();
  h.recs[0].onstart();
  return h;
};

test('a session that ends by itself after a final result is never cut short', () => {
  const h = handsFree();
  h.recs[0].onresult(makeResult([['bee', 0.9]], true));
  assert.equal(h.recs[0].stopped, false);
  h.recs[0].onend();
  assert.deepEqual(h.calls.recorded, ['B']);
  h.timers.run(LISTEN_TIMEOUT_MS);
  assert.equal(h.recs[0].stopped, false);
  assert.equal(h.recs[0].aborted, false);
});

test('a final result still counts when the browser never reports the end', () => {
  const h = handsFree();
  h.recs[0].onresult(makeResult([['bee', 0.9]], true));
  h.timers.run(END_GRACE_MS);
  assert.equal(h.recs[0].stopped, true, 'asked to stop first');
  h.timers.run(END_GRACE_MS);
  assert.deepEqual(h.calls.recorded, ['B']);
  assert.equal(h.recs[0].aborted, true);
});

test('words with no final result are used after a short pause', () => {
  const h = handsFree();
  h.recs[0].onresult(makeResult([['bee', 0.9]], false));
  h.timers.run(INTERIM_MS);
  h.recs[0].onend();
  assert.deepEqual(h.calls.recorded, ['B']);
});

test('nothing heard: a hint first, then it stops and says so, even if the browser never reports the end', () => {
  const h = handsFree();
  h.timers.run(HINT_MS);
  assert.equal(h.voice.view.message, MESSAGES.stillListening);
  assert.equal(h.recs[0].stopped, false, 'time to think does not cut the session');
  h.timers.run(LISTEN_TIMEOUT_MS);
  h.timers.run(END_GRACE_MS);
  assert.equal(h.voice.view.mic, 'idle');
  assert.equal(h.voice.view.message, MESSAGES.notHearing);
  assert.equal(h.spokenTexts().at(-1), MESSAGES.notHearingSpoken);
  h.settle();
  assert.equal(h.recs.length, 1, 'the mic is not quietly reopened');
  assert.equal(h.voice.handsFree, true);
  h.voice.answeredByHand(null);
  assert.equal(h.calls.next, 1, 'a tapped answer carries on');
});

test('the hint goes away once something is heard', () => {
  const h = handsFree();
  h.timers.run(HINT_MS);
  h.recs[0].onresult(makeResult([['bee', 0.9]], false));
  assert.equal(h.voice.view.message, '');
});

// ---------- iPhone and iPad ----------

const onIPhone = () => {
  const log = [];
  const h = harness({ options: { ios: true, onLog: (t) => log.push(t) } });
  h.settle = () => { h.finishSpeech(); h.timers.run(IOS_SETTLE_MS); };
  h.log = log;
  h.voice.enable();
  h.voice.setConfirm(false);
  return h;
};

test('iPhone and iPad are recognised, and a Mac is not', () => {
  assert.equal(isIOS({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X)' }), true);
  assert.equal(isIOS({ userAgent: 'Macintosh', platform: 'MacIntel', maxTouchPoints: 5 }), true);
  assert.equal(isIOS({ userAgent: 'Macintosh', platform: 'MacIntel', maxTouchPoints: 0 }), false);
  assert.equal(isIOS(undefined), false);
});

test('iPhone: a slow finish is waited for, with partial or final words, so the session is never cut', () => {
  for (const isFinal of [false, true]) {
    const h = onIPhone();
    h.voice.setHandsFree(true);
    h.settle();
    h.recs[0].onstart();
    h.recs[0].onresult(makeResult([['respond', 0.9]], isFinal));
    h.timers.run(IOS_FINISH_MS - 1);
    assert.equal(h.recs[0].stopped || h.recs[0].aborted, false);
    h.recs[0].onend();
    assert.equal(h.spokenTexts().at(-1), MESSAGES.noCatch);
    h.settle();
    assert.equal(h.recs.length, 2, 'listens again');
    assert.ok(!h.log.some((l) => l.includes('cut')), h.log.join());
  }
});

test('iPhone: if the end never comes, the words still count', () => {
  const h = onIPhone();
  h.voice.setHandsFree(true);
  h.settle();
  h.recs[0].onstart();
  h.recs[0].onresult(makeResult([['charlie', 0.9]], true));
  h.timers.run(IOS_FINISH_MS);
  h.timers.run(END_GRACE_MS);
  assert.deepEqual(h.calls.recorded, ['C']);
});

test('iPhone: something is always spoken just before the mic opens', () => {
  const h = onIPhone();
  h.voice.pushToTalk();
  assert.equal(h.recs.length, 0);
  assert.equal(h.spokenTexts().at(-1), MESSAGES.goAhead);
  h.settle();
  assert.equal(h.recs.length, 1);
  h.recs[0].hear([['charlie', 0.9]]);
  assert.deepEqual(h.calls.recorded, ['C']);

  const quiet = onIPhone();
  quiet.voice.setHandsFree(true);
  quiet.settle();
  quiet.recs[0].silence();
  assert.equal(quiet.spokenTexts().at(-1), MESSAGES.goAhead);
  quiet.settle();
  assert.equal(quiet.recs.length, 2);
  assert.deepEqual(quiet.startedWhileSpeaking, [false, false]);
});

test('the voice log tells a natural end from a cut one', () => {
  const h = onIPhone();
  h.voice.pushToTalk();
  h.settle();
  h.recs[0].hear([['charlie', 0.9]]);
  assert.deepEqual(h.log.slice(-4), ['opening the mic', 'mic started', 'final: charlie', 'ended by itself']);
  h.voice.pushToTalk();
  h.settle();
  h.voice.interrupt();
  assert.equal(h.log.at(-1), 'app cut the session');
});

test('iPhone: losing the mic to another app keeps voice on and says what happened', () => {
  const h = onIPhone();
  h.voice.setHandsFree(true);
  h.settle();
  const r = h.recs[0];
  r.onstart();
  r.onerror({ error: 'audio-capture' });
  r.onerror({ error: 'aborted' }); // as in a real log: the second error must not hide the first
  r.onend();
  assert.equal(h.voice.enabled, true);
  assert.equal(h.voice.handsFree, true);
  assert.equal(h.voice.view.mic, 'idle');
  assert.equal(h.voice.view.message, MESSAGES.micTaken);
  h.settle();
  assert.equal(h.recs.length, 1, 'no silent retry');
  r.onerror({ error: 'audio-capture' });
  assert.equal(h.log.at(-1), 'error after the session ended: audio-capture');
});

test('iPhone: words heard before the mic was lost still count', () => {
  const h = onIPhone();
  h.voice.setHandsFree(true);
  h.settle();
  h.recs[0].onstart();
  h.recs[0].onresult(makeResult([['charlie', 0.9]], false));
  h.recs[0].onerror({ error: 'audio-capture' });
  h.recs[0].onend();
  assert.deepEqual(h.calls.recorded, ['C']);
});

test('iPhone: a mic that was never available still turns voice off', () => {
  const h = onIPhone();
  h.voice.pushToTalk();
  h.settle();
  h.recs[0].fail('audio-capture', { started: false });
  assert.equal(h.voice.enabled, false);
  assert.equal(h.voice.view.message, MESSAGES.noMic);
});

test('iPhone: Talk pressed while the question is being read leaves a gap before speaking', () => {
  const h = onIPhone();
  h.voice.setHandsFree(true);
  h.synth.finish(); // part way through the question
  h.voice.pushToTalk();
  assert.notEqual(h.spokenTexts().at(-1), MESSAGES.goAhead);
  h.timers.run(IOS_SETTLE_MS);
  assert.equal(h.spokenTexts().at(-1), MESSAGES.goAhead);
  assert.equal(h.recs.length, 0);
  h.settle();
  assert.equal(h.recs.length, 1);
  assert.deepEqual(h.startedWhileSpeaking, [false]);
  assert.deepEqual(h.log.slice(0, 6), ['speaking', 'Talk pressed', 'speech ended', 'speaking', 'speech ended', 'opening the mic']);
});

test('iPhone: after 8 quiet seconds the hint admits it may not be hearing', () => {
  const h = onIPhone();
  h.voice.pushToTalk();
  h.settle();
  h.recs[0].onstart();
  h.timers.run(HINT_MS);
  assert.equal(h.voice.view.message, MESSAGES.maybeDeaf);
  h.recs[0].onresult(makeResult([['charlie', 0.9]], false));
  assert.equal(h.voice.view.message, '');
});

test('iPhone commute mode: losing the mic counts as silence, so the run carries on', () => {
  let t = 0;
  const h = harness({ options: { ios: true, autoSkipMs: 8000, now: () => t } });
  h.voice.enable();
  h.voice.setHandsFree(true);
  h.finishSpeech();
  h.timers.run(IOS_SETTLE_MS);
  h.recs[0].onstart();
  t = 7900;
  h.recs[0].onerror({ error: 'audio-capture' });
  h.recs[0].onend();
  assert.equal(h.voice.enabled, true);
  assert.equal(h.calls.next, 1, 'moved on');
});
