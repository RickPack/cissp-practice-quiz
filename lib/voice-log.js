// What the microphone did, for reporting problems. Kept in memory only: it is never saved or sent, and is gone on reload.
export const LOG_LIMIT = 80;

export function createVoiceLog({ now = () => Date.now(), onChange = () => {} } = {}) {
  let lines = [];
  let last = null;
  return {
    // Each line shows the seconds since the line before it, because gaps are what matter.
    add(text) {
      const t = now();
      const gap = last === null ? 0 : (t - last) / 1000;
      last = t;
      lines = [...lines, `+${gap.toFixed(1)}s ${text}`].slice(-LOG_LIMIT);
      onChange();
    },
    text: (heading) => [heading, ...(lines.length ? lines : ['Nothing yet.'])].join('\n'),
  };
}
