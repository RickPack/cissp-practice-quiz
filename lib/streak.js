// Daily study streak: one answered question in any mode, in either bank, counts the day. No DOM; the date is passed in.
// Stored as { last, count, best }: the last study day (local YYYY-MM-DD), the run of days ending there, and the longest run.
import { addDays, isDate } from './review-deck.js';

export const STREAK_KEY = 'cissp-diagnostic:streak';
const MAX_DAYS = 36500;

export const emptyStreak = () => ({ last: null, count: 0, best: 0 });

const days = (v) => (Number.isInteger(v) && v > 0 ? Math.min(v, MAX_DAYS) : 0);

export function sanitizeStreak(raw) {
  if (!raw || typeof raw !== 'object' || !isDate(raw.last) || !days(raw.count)) return emptyStreak();
  return { last: raw.last, count: days(raw.count), best: Math.max(days(raw.best), days(raw.count)) };
}

/** Counts today. Returns the same object when nothing changes, so callers can skip saving. */
export function recordDay(streak, today) {
  // One day ahead is ordinary: flying west moves the local date back. Leave it, so the same day is not counted twice.
  if (streak.last && (streak.last === today || streak.last === addDays(today, 1))) return streak;
  // Further ahead means the clock was wrong, so carry the run on from today instead of freezing it until that date.
  if (streak.last && streak.last > today) return { ...streak, last: today };
  const count = streak.last === addDays(today, -1) ? streak.count + 1 : 1;
  return { last: today, count, best: Math.max(streak.best, count) };
}

/** The run still alive today: a missed day ends it, but today not being done yet does not. */
export const currentStreak = (streak, today) => (streak.last && streak.last >= addDays(today, -1) ? streak.count : 0);

/** The start-screen line, or '' when there is no run to show. */
export function streakLine(streak, today) {
  const n = currentStreak(streak, today);
  if (!n) return '';
  const best = streak.best > n ? ` Best: ${streak.best}.` : '';
  return `Streak: ${n} day${n === 1 ? '' : 's'}. ${streak.last >= today ? 'Today is done.' : 'Answer one question today to keep it.'}${best}`;
}

export function loadStreak(storage) {
  try {
    return sanitizeStreak(JSON.parse(storage.getItem(STREAK_KEY) || 'null'));
  } catch {
    return emptyStreak();
  }
}

export function saveStreak(streak, storage) {
  try {
    storage.setItem(STREAK_KEY, JSON.stringify(streak));
  } catch {
    // Storage is full or blocked: the streak is not kept.
  }
}
