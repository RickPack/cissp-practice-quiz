// What to do with each thing heard. Pure: (flow, intent) -> { flow, effects }.
// It never sees question data, so it cannot say or show whether an answer is correct.

export const MAX_RETRIES = 2;

// Everything the app may say or show from voice lives here, so one test can check the wording.
export const MESSAGES = {
  noCatch: "I didn't catch that. Try Alpha, Bravo, Charlie, or Delta.",
  goAhead: 'Go ahead.',
  fallback: "I didn't catch that. Please tap your answer.",
  resumeHint: 'Hands-free is on. Tap or press any key to start.',
  waitingSpeech: (state) => `Waiting for the speech to finish (${state}). Press Talk to start the microphone now.`,
  micBusy: 'The microphone was still busy, so it was reset. Press Talk if it does not start.',
  stillListening: 'Still listening. Say A, B, C, or D, or tap your answer.',
  maybeDeaf: 'Nothing heard yet. If you have already spoken, tap your answer. To reset the iPhone microphone, close the app fully and open it again.',
  micTaken: 'The iPhone took the microphone back, which can happen when you switch apps. Tap your answer, or press Talk to try again. If it still does not hear you, close the app fully and open it again.',
  notHearing: 'Nothing was heard, so listening has stopped. Tap your answer, or press Talk to try again. On iPhone, if this keeps happening, close the app fully and open it again: that resets the microphone.',
  notHearingSpoken: "I can't hear you. Please tap your answer.",
  lastSaved: 'That was the last question. Say submit when you are done.',
  reading: 'Reading the question, then listening.',
  micStopped: (code) => `The microphone stopped (${code}). Press Talk to try again.`,
  recorded: (letter) => `Answer ${letter} saved.`,
  flagged: 'Flagged for review.',
  unflagged: 'Flag removed.',
  firstQuestion: 'This is the first question.',
  lastQuestion: 'This is the last question.',
  confirmOnScreen: 'Please choose on screen whether to submit.',
  stopped: 'Voice listening is off.',
  tapToTalk: 'Voice paused for this question. Tap an answer, or press V to talk.',
  enabled: 'Voice answers are on. Press V or the Talk button, then say A, B, C, or D.',
  denied: 'Microphone access was blocked, so voice answers are off. You can still tap or type your answers. To use voice, allow the microphone for this site in your browser settings, then enable voice again.',
  noMic: 'No microphone was found, so voice answers are off. You can still tap or type your answers.',
  network: 'The speech service could not be reached, so voice answers are off. You can still tap or type your answers.',
  unavailable: 'Voice recognition stopped working in this browser. You can still tap or type your answers.',
  needTap: 'This browser needs a tap to start the microphone. Press the Talk button when you are ready.',
  waiting: 'Waiting for microphone permission. Choose Allow if your browser asks.',
};

export const initialFlow = () => ({ retries: 0 });

const say = (text, listen = false) => ({ do: 'say', text, listen });

function miss(flow) {
  const retries = flow.retries + 1;
  if (retries > MAX_RETRIES) {
    return { flow: initialFlow(), effects: [say(MESSAGES.fallback), { do: 'fallback' }] };
  }
  return { flow: { retries }, effects: [say(MESSAGES.noCatch, true)] };
}

// intent: { type: 'letter' | 'command' | 'ambiguous' | 'none' | 'silence', letter?, name? }
// A heard letter is recorded at once and nothing is spoken. Hands-free then listens again.
export function step(flow, intent) {
  switch (intent.type) {
    case 'letter':
      return { flow: initialFlow(), effects: [{ do: 'record', letter: intent.letter }, { do: 'listen' }] };
    case 'command':
      return { flow: initialFlow(), effects: [{ do: 'command', name: intent.name }] };
    default:
      return miss(flow);
  }
}
