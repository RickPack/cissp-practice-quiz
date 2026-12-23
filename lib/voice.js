// Voice-answer controller. Owns the microphone and coordinates it with read-aloud speech.
// It never receives question data or answer keys: only the actions listed in createVoice.
// Recognition, speech, and timers are injectable so tests can pass mocks.
import { interpret } from './voice-parse.js';
import { initialFlow, step, MESSAGES } from './voice-flow.js';

export const SETTLE_MS = 250; // quiet gap after speech ends, so the mic does not hear the speaker tail
// iOS: after a session, later ones can start normally yet hear nothing for a while (https://bugs.webkit.org/show_bug.cgi?id=321436).
// In two real voice logs that lasted about a minute after the last answer heard, whether or not a session was cut short.
// Nothing here can prevent it, so voice is labelled unreliable on iOS, and nothing waits forever for an event that may never come.
export const LISTEN_TIMEOUT_MS = 30000; // long, so time to think does not cut the session
export const HINT_MS = 8000; // nothing heard yet: say that tapping works too
export const INTERIM_MS = 2500; // words arrived, then nothing more, and no final result: use what was heard
export const END_GRACE_MS = 1500; // how long to wait for the browser to report the end
// iPhone and iPad: finishing a session can take the browser longer, so wait longer before stepping in, leave a bigger gap
// after speech, and speak a short line before every session (the same bug report found that sessions with no speech before
// them can be deaf too).
export const IOS_SETTLE_MS = 400;
export const IOS_FINISH_MS = 10000;
export const MAX_SILENT_RESTARTS = 3;
export const POLL_MS = 1000; // safety net if a speech 'ended' event is lost
export const STALE_REC_MS = LISTEN_TIMEOUT_MS + 3000;
const MIN_WINDOW_MS = 1000; // an auto-skip listen always gets at least this long
const WINDOW_SLACK_MS = 250; // close enough to the end of the window to skip rather than reopen the mic

export function recognitionCtor(g = globalThis) {
  return g.SpeechRecognition || g.webkitSpeechRecognition || null;
}

// iPadOS calls itself a Mac, but no Mac has a touch screen.
export function isIOS(nav = globalThis.navigator) {
  return /iPhone|iPad|iPod/.test(nav?.userAgent || '') || (nav?.platform === 'MacIntel' && nav.maxTouchPoints > 1);
}

export function isSupported(g = globalThis) {
  return !!recognitionCtor(g);
}

const FATAL_ERRORS = {
  'audio-capture': MESSAGES.noMic,
  network: MESSAGES.network,
  'language-not-supported': MESSAGES.unavailable,
  'bad-grammar': MESSAGES.unavailable,
};
const PERMISSION_ERRORS = ['not-allowed', 'service-not-allowed'];

const describe = (intent) => {
  if (intent.type === 'letter') return `Letter ${intent.letter}`;
  if (intent.type === 'command') return `Command: ${intent.name}`;
  if (intent.type === 'yes') return 'Confirmed';
  if (intent.type === 'no') return 'Change';
  if (intent.type === 'ambiguous') return 'Not clear';
  return 'Not recognised';
};

// actions: { readQuestion(), record(letter), next() -> bool, previous() -> bool, toggleFlag() -> bool, submit() -> { status, message? }, stop()? }
// speech: the read-aloud controller ({ state, play(chunks), stop() }), or null when speech output is unavailable.
// ios: work around the iOS microphone bug described above.
// onLog(text): what the microphone did, for the on-screen voice log.
// Commute mode only (off by default, so the quiz behaves exactly as before):
//   autoSkipMs: if nothing is heard this long after a prompt, or unclear answers use up the retries, run the 'skip' command.
//   allowedCommands: the voice commands to honour; any other command counts as not understood.
//   actions.stop: called after the 'stop' command has closed the mic.
export function createVoice({
  Recognition = recognitionCtor(),
  speech = null,
  actions,
  timers = { setTimeout: (...a) => setTimeout(...a), clearTimeout: (...a) => clearTimeout(...a) },
  onChange = () => {},
  lang = 'en-US',
  ios = false,
  settleMs = ios ? IOS_SETTLE_MS : SETTLE_MS,
  onLog = () => {},
  autoSkipMs = null,
  allowedCommands = null,
  now = () => Date.now(),
} = {}) {
  let enabled = false;
  let handsFree = false;
  let confirmAnswers = true;
  let mic = 'idle';
  let heard = '';
  let parsed = '';
  let message = '';
  let flow = initialFlow();
  let rec = null;
  let gen = 0;
  let pending = null;
  let flushToken = 0;
  let starting = false;
  let granted = false;
  let silentRestarts = 0;
  let pollToken = 0;
  let recStartedAt = 0;
  let quietNext = false; // the next listen is an optional follow-up, so silence is not an error
  let listenTimer = null; // the overall limit, then the wait for the end
  let hintTimer = null;
  let windowStart = 0; // auto-skip: when the current answer window opened
  let windowRestart = false; // auto-skip: the next listen continues the current window

  // Saved choices to keep when voice went off only because there is no connection, so it is back on next time.
  let kept = null;

  const finishMs = ios ? IOS_FINISH_MS : END_GRACE_MS;
  const interimMs = ios ? IOS_FINISH_MS : INTERIM_MS;

  const speechState = () => (speech ? speech.state : 'idle');
  const snapshot = () => ({ supported: !!Recognition, canSpeak: !!speech, enabled, handsFree, confirmAnswers, mic, heard, parsed, message });
  const emit = () => onChange(snapshot());
  const setMic = (m) => { mic = m; emit(); };
  const setMessage = (m) => { message = m; emit(); };

  function clearListenTimer() {
    if (listenTimer != null) timers.clearTimeout(listenTimer);
    if (hintTimer != null) timers.clearTimeout(hintTimer);
    listenTimer = null;
    hintTimer = null;
  }

  const silence = (r) => { r.onstart = r.onaudiostart = r.onspeechstart = r.onresult = r.onerror = r.onend = null; };

  function abortRec() {
    gen++;
    clearListenTimer();
    if (rec) {
      const r = rec;
      rec = null;
      silence(r);
      onLog('app cut the session');
      try { r.abort(); } catch { /* already stopped */ }
    }
    if (mic !== 'idle') setMic('idle');
  }

  // Stop the mic and drop anything queued. Called on navigation, submit, hide, and unload.
  function interrupt() {
    flushToken++;
    pending = null;
    flow = initialFlow();
    silentRestarts = 0;
    windowRestart = false;
    abortRec();
  }

  // Runs the queued action once speech is idle again, after a short settle gap.
  function scheduleFlush() {
    const token = ++flushToken;
    timers.setTimeout(() => {
      if (token !== flushToken) return;
      if (speechState() !== 'idle') {
        if (pending) setMessage(MESSAGES.waitingSpeech(speechState()));
        return;
      }
      const fn = pending;
      pending = null;
      if (fn) fn();
    }, settleMs);
  }

  // Safety net: if the 'speech ended' event is ever lost, notice that speech is idle and run the queued action anyway.
  function watchPending() {
    const token = ++pollToken;
    const poll = () => {
      if (token !== pollToken || !pending) return;
      if (speechState() === 'idle') scheduleFlush();
      timers.setTimeout(poll, POLL_MS);
    };
    timers.setTimeout(poll, POLL_MS);
  }

  // Speak a short line, then run `after` once speech has fully ended.
  function speakThen(text, after) {
    pending = after || null;
    if (!speech) {
      const fn = pending;
      pending = null;
      if (fn) fn();
      return;
    }
    starting = true;
    try { speech.play([{ text, pause: 0 }]); } finally { starting = false; }
    if (speech.state === 'idle' && pending) scheduleFlush();
    else if (pending) watchPending();
  }

  function playThenListen(play) {
    pending = listen;
    if (!speech) {
      pending = null;
      play();
      listen();
      return;
    }
    starting = true;
    try { play(); } finally { starting = false; }
    if (speech.state === 'idle') scheduleFlush();
    else watchPending();
  }

  function permissionProblem() {
    abortRec();
    if (granted) {
      // Permission was fine earlier, so this is a browser that wants a tap before each start (mobile Safari).
      pending = null;
      setMessage(MESSAGES.needTap);
      return;
    }
    fatal(MESSAGES.denied);
  }

  function fatal(text) {
    interrupt();
    enabled = false;
    handsFree = false;
    setMessage(text);
  }

  function listen() {
    if (!enabled || !Recognition) return false;
    if (rec && Date.now() - recStartedAt > STALE_REC_MS) {
      abortRec(); // a session that never reported its end would block every later listen
      message = MESSAGES.micBusy;
    }
    if (rec) return false;
    if (speechState() !== 'idle') {
      pending = listen; // never open the mic while speech is playing or paused
      watchPending();
      return false;
    }
    const myGen = ++gen;
    const quiet = quietNext;
    quietNext = false;
    // Auto-skip applies while waiting for an answer, not during the read-back or an optional follow-up.
    const windowed = autoSkipMs != null && flow.phase === 'answering' && !quiet;
    if (windowed && !windowRestart) windowStart = now();
    windowRestart = false;
    let finalAlts = null;
    let interimAlts = null;
    let error = null;
    let cut = false; // this page ended the session, not the browser
    let noticed = false; // the browser reported speech
    const r = new Recognition();
    const live = () => myGen === gen && rec === r;
    const conclude = () => {
      if (!live()) return; // ignore aborted sessions and duplicate end events
      clearListenTimer();
      rec = null;
      onLog(cut ? 'ended after a cut' : 'ended by itself');
      finished({ finalAlts, interimAlts, error, quiet, windowed, cut });
    };
    const after = (ms, fn) => {
      clearListenTimer();
      listenTimer = timers.setTimeout(() => { if (live()) fn(); }, ms);
    };
    // Ask the browser to stop. If it never reports the end, carry on without it.
    const cutShort = () => {
      cut = true;
      onLog('app cut the session: it took too long');
      try { r.stop(); } catch { /* ends on its own */ }
      if (live()) after(END_GRACE_MS, giveUp);
    };
    const giveUp = () => {
      silence(r);
      try { r.abort(); } catch { /* already stopped */ }
      conclude();
    };
    r.lang = lang;
    r.continuous = false;
    r.interimResults = true;
    r.maxAlternatives = 5;
    r.onstart = () => {
      if (myGen !== gen) return;
      granted = true;
      message = '';
      onLog('mic started');
      setMic('listening');
    };
    r.onaudiostart = () => { if (live()) onLog('sound arriving'); };
    r.onspeechstart = () => {
      if (!live()) return;
      noticed = true;
      onLog('speech noticed');
    };
    r.onresult = (e) => {
      if (myGen !== gen) return;
      const last = e.results[e.results.length - 1];
      if (!last) return;
      noticed = true;
      const alts = Array.from({ length: last.length }, (_, i) => ({ transcript: last[i].transcript, confidence: last[i].confidence }));
      onLog(`${last.isFinal ? 'final' : 'partial'}: ${alts.map((a) => a.transcript.trim()).join(' / ')}`);
      if (last.isFinal) {
        finalAlts = alts;
        setMic('processing');
        after(finishMs, cutShort); // it ends by itself after a final result; step in only if it does not
      } else {
        interimAlts = alts.map((a) => ({ ...a, interim: true }));
        heard = alts[0] ? alts[0].transcript : heard;
        if ([MESSAGES.stillListening, MESSAGES.maybeDeaf].includes(message)) message = '';
        emit();
        // Steady background talk cannot hold the mic open much past the limit.
        if (!finalAlts) after(Math.min(interimMs, Math.max(0, deadline + interimMs - now())), cutShort);
      }
    };
    r.onerror = (e) => {
      const code = (e && e.error) || 'unknown';
      onLog(live() ? `error: ${code}` : `error after the session ended: ${code}`);
      error = error || code; // the first one is the cause; iOS follows it with 'aborted'
    };
    r.onend = conclude;
    const timeout = windowed ? Math.max(MIN_WINDOW_MS, autoSkipMs - (now() - windowStart)) : LISTEN_TIMEOUT_MS;
    const deadline = now() + timeout;
    rec = r;
    recStartedAt = Date.now();
    onLog('opening the mic');
    try {
      r.start();
    } catch {
      rec = null;
      setMessage(MESSAGES.needTap);
      return false;
    }
    setMessage(granted ? '' : MESSAGES.waiting);
    after(timeout, cutShort);
    if (!windowed && !quiet) {
      hintTimer = timers.setTimeout(() => {
        if (live() && mic === 'listening') setMessage(ios && !noticed ? MESSAGES.maybeDeaf : MESSAGES.stillListening);
      }, HINT_MS);
    }
    return true;
  }

  // Open the mic with no speech just before it. iOS needs some, so say a short line first there.
  function listenCold() {
    if (ios && speech) speakThen(MESSAGES.goAhead, listen);
    else listen();
  }

  function listenQuietly() {
    quietNext = true;
    return listen();
  }

  function finished({ finalAlts, interimAlts, error, quiet, windowed, cut }) {
    if (mic !== 'idle') setMic('idle');
    if (PERMISSION_ERRORS.includes(error)) return permissionProblem();
    if (ios && granted && error === 'audio-capture' && !finalAlts && !interimAlts) {
      // iOS took the microphone back, for example because the person switched apps. It is not missing, so voice stays on.
      if (!windowed) {
        silentRestarts = 0;
        flow = initialFlow();
        setMessage(MESSAGES.micTaken);
        return;
      }
      error = null; // auto-skip: treat it as silence, so the run carries on
    }
    if (error && FATAL_ERRORS[error] && !(ios && granted && error === 'audio-capture')) {
      if (error === 'network') kept = { enabled, handsFree };
      return fatal(FATAL_ERRORS[error]);
    }

    const alts = [...(finalAlts || []), ...(interimAlts || [])];
    if (!alts.length && error && !['no-speech', 'aborted'].includes(error)) message = MESSAGES.micStopped(error);
    if (!alts.length && windowed) {
      // Auto-skip: reopen quietly while the answer window lasts, then skip.
      if (now() - windowStart + WINDOW_SLACK_MS < autoSkipMs && silentRestarts < MAX_SILENT_RESTARTS) {
        silentRestarts++;
        windowRestart = true;
        listenCold();
        return;
      }
      silentRestarts = 0;
      heard = '';
      parsed = 'Nothing heard';
      emit();
      return run({ flow: initialFlow(), effects: [{ do: 'command', name: 'skip' }] });
    }
    if (!alts.length && cut && !quiet) {
      // The whole limit passed without a word. Reopening would look like listening and may hear nothing, so say so instead.
      silentRestarts = 0;
      heard = '';
      parsed = 'Nothing heard';
      flow = initialFlow();
      if (handsFree) speakThen(MESSAGES.notHearingSpoken, null);
      setMessage(MESSAGES.notHearing);
      return;
    }
    if (!alts.length) {
      // Chrome ends a session on its own after a while. Quietly reopen it while hands-free is on.
      const sessionEnded = !cut && (!error || error === 'aborted');
      if (sessionEnded && handsFree && silentRestarts < MAX_SILENT_RESTARTS) {
        silentRestarts++;
        listenCold();
        return;
      }
      silentRestarts = 0;
      if (quiet) {
        flow = initialFlow();
        return; // nothing said after a saved answer: just stop listening
      }
      heard = '';
      parsed = 'Nothing heard';
      emit();
      return run(step(flow, { type: 'silence' }, { confirm: confirmAnswers }));
    }
    silentRestarts = 0;
    let intent = interpret(alts, flow.phase);
    if (intent.type === 'command' && allowedCommands && !allowedCommands.includes(intent.name)) {
      intent = { type: 'none', heard: intent.heard };
    }
    heard = intent.heard;
    parsed = describe(intent);
    emit();
    return run(step(flow, intent, { confirm: confirmAnswers }));
  }

  // Speak prepared chunks, then run `after` once speech has fully ended.
  function playChunksThen(chunks, after) {
    pending = after || null;
    starting = true;
    try { speech.play(chunks); } finally { starting = false; }
    if (speech.state === 'idle' && pending) scheduleFlush();
    else if (pending) watchPending();
  }

  // In hands-free mode a saved answer moves on to the next question, after any speech the app supplied for it.
  function advanceAfterSave(extra) {
    interrupt();
    const go = () => {
      if (!actions.next()) {
        setMessage(MESSAGES.lastSaved);
        speakThen(MESSAGES.lastSaved, listenQuietly);
      }
    };
    if (extra && extra.length && speech) playChunksThen(extra, go);
    else go();
  }

  function run(result) {
    if (autoSkipMs != null && result.effects.some((fx) => fx.do === 'fallback')) {
      // Eyes-free: instead of asking for a tap, move on.
      result = { flow: initialFlow(), effects: [{ do: 'command', name: 'skip' }] };
    }
    flow = result.flow;
    let suppliedSpeech = false;
    for (const fx of result.effects) {
      if (fx.do === 'record') {
        // record() may return { chunks }: speech the app wants played next. It is opaque here.
        // { message } replaces the "saved" line, for an answer the app did not take.
        const result = actions.record(fx.letter) || {};
        const extra = result.chunks;
        message = result.message || MESSAGES.recorded(fx.letter);
        emit();
        if (handsFree) return advanceAfterSave(extra);
        if (extra && extra.length && speech) {
          suppliedSpeech = true;
          playChunksThen(extra, null);
        }
      } else if (fx.do === 'say' && suppliedSpeech && fx.listen === 'handsfree') {
        continue; // the app's speech replaces the "saved" line
      } else if (fx.do === 'say') {
        const after = fx.listen === true ? listen : fx.listen === 'handsfree' && handsFree ? listenQuietly : null;
        speakThen(fx.text, after);
      } else if (fx.do === 'listen') {
        if (handsFree) {
          pending = listenQuietly;
          scheduleFlush();
        }
      } else if (fx.do === 'command') {
        runCommand(fx.name);
      } else if (fx.do === 'fallback') {
        setMessage(MESSAGES.tapToTalk);
      }
    }
  }

  function afterNotice(text) {
    speakThen(text, handsFree ? listen : null);
  }

  function runCommand(name) {
    switch (name) {
      case 'next':
      case 'skip':
        interrupt();
        if (!actions.next()) afterNotice(MESSAGES.lastQuestion);
        break;
      case 'previous':
        interrupt();
        if (!actions.previous()) afterNotice(MESSAGES.firstQuestion);
        break;
      case 'repeat':
        interrupt();
        playThenListen(() => actions.readQuestion());
        break;
      case 'flag':
        afterNotice(actions.toggleFlag() ? MESSAGES.flagged : MESSAGES.unflagged);
        break;
      case 'stop':
        interrupt();
        handsFree = false;
        if (speech) speech.stop();
        setMessage(MESSAGES.stopped);
        if (actions.stop) actions.stop();
        break;
      case 'submit': {
        interrupt();
        const result = actions.submit();
        if (result.status === 'blocked') afterNotice(result.message);
        else if (result.status === 'confirm') speakThen(MESSAGES.confirmOnScreen, null);
        break;
      }
      default:
        break;
    }
  }

  // Call from the read-aloud controller's change callback.
  let loggedSpeech = 'idle';
  function onSpeechState(state) {
    if (enabled && state !== loggedSpeech) onLog({ playing: 'speaking', paused: 'speech paused', idle: 'speech ended' }[state]);
    loggedSpeech = state;
    if (starting) return;
    if (state === 'idle') {
      if (pending) scheduleFlush();
    } else if (rec) {
      // Speech started while the mic was open: close the mic and come back afterwards.
      abortRec();
      pending = pending || listen;
    }
  }

  function beginQuestion() {
    if (!enabled || !handsFree) return false;
    flow = initialFlow();
    silentRestarts = 0;
    heard = '';
    parsed = '';
    emit();
    message = MESSAGES.reading;
    emit();
    playThenListen(() => actions.readQuestion());
    return true;
  }

  // Hands-free was paused (tab hidden, window switched) and the user is back: read the question again, then listen.
  function resume() {
    if (!enabled || !handsFree || rec) return false;
    return beginQuestion();
  }

  // The answer was entered by keyboard or tap while hands-free is on: carry on exactly as for a spoken one.
  function answeredByHand(extra) {
    if (!enabled || !handsFree) return false;
    message = '';
    advanceAfterSave(extra);
    return true;
  }

  // Push-to-talk. Call from a click or key press so browsers that need a gesture allow the mic.
  function pushToTalk() {
    if (!enabled) return;
    onLog(rec ? 'Stop listening pressed' : 'Talk pressed');
    if (rec) {
      interrupt();
      return;
    }
    interrupt();
    const wasSpeaking = speechState() !== 'idle';
    if (speech) speech.stop();
    heard = '';
    parsed = '';
    emit();
    if (ios && wasSpeaking) {
      pending = listenCold; // a line spoken in the same instant as a cancel can be dropped, so leave a gap
      scheduleFlush();
      return;
    }
    listenCold();
  }

  function enable() {
    kept = null;
    enabled = true;
    setMessage(MESSAGES.enabled);
  }

  function disable() {
    kept = null;
    interrupt();
    if (speech) speech.stop();
    enabled = false;
    handsFree = false;
    setMessage('');
  }

  function setConfirm(on) {
    confirmAnswers = !!on;
    emit();
  }

  // Restores saved choices after a reload. Opens no mic and plays no speech: browsers need a tap first.
  function restore(prefs) {
    if (!Recognition) return;
    kept = null;
    enabled = !!prefs.voiceEnabled;
    handsFree = enabled && !!speech && !!prefs.handsFree;
    confirmAnswers = prefs.confirm !== false;
    message = handsFree ? MESSAGES.resumeHint : '';
    emit();
  }

  function setHandsFree(on) {
    if (!enabled || !speech) return false;
    handsFree = !!on;
    if (handsFree) {
      beginQuestion();
    } else {
      interrupt();
      speech.stop();
    }
    emit();
    return true;
  }

  return {
    enable,
    disable,
    setHandsFree,
    setConfirm,
    restore,
    pushToTalk,
    beginQuestion,
    answeredByHand,
    resume,
    interrupt,
    onSpeechState,
    get enabled() { return enabled; },
    get handsFree() { return handsFree; },
    get confirmAnswers() { return confirmAnswers; },
    get mic() { return mic; },
    get saved() { return kept || { enabled, handsFree }; },
    get view() { return snapshot(); },
  };
}
