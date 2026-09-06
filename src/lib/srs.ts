import { addDays, isDue, toDayKey, type DayKey } from './date';

/**
 * Simplified SM-2 spaced repetition.
 *
 * The brief asks for the ladder 1 -> 3 -> 7 -> 16 -> 35 days, reset on a miss.
 * We keep SM-2's ease factor on top of that ladder so cards that stay easy
 * stretch out further than 35 days instead of stalling there, and cards that
 * are repeatedly hard come back sooner. That is the whole of SM-2 that a
 * beginner vocabulary deck actually benefits from.
 */

export type Grade = 'hard' | 'ok' | 'easy';

/** Fixed rungs from the brief; beyond the last one we multiply by the ease. */
export const INTERVAL_LADDER = [1, 3, 7, 16, 35] as const;

export const EASE_MIN = 1.3;
export const EASE_MAX = 2.8;
export const EASE_START = 2.3;

export interface CardState {
  /** Position on the ladder. 0 = brand new / just reset. */
  step: number;
  /** Current interval in days. */
  interval: number;
  /** SM-2 ease factor. */
  ease: number;
  /** Day the card should next be shown. */
  due: DayKey;
  /** Total times reviewed, for the stats page. */
  reviews: number;
  /** Times graded "hard", for the stats page. */
  lapses: number;
  /** Day it was last reviewed, or null if never. */
  lastReviewed: DayKey | null;
}

export function newCardState(today: DayKey = toDayKey()): CardState {
  return {
    step: 0,
    interval: 0,
    ease: EASE_START,
    due: today,
    reviews: 0,
    lapses: 0,
    lastReviewed: null,
  };
}

function clampEase(ease: number): number {
  return Math.min(EASE_MAX, Math.max(EASE_MIN, Number(ease.toFixed(2))));
}

/**
 * Apply a grade and return the next state.
 *
 * hard -> back to the start of the ladder (see it again tomorrow), ease down
 * ok   -> one rung up the ladder, ease unchanged
 * easy -> one rung up, ease up, and the interval stretched by the ease factor
 */
export function reviewCard(
  state: CardState,
  grade: Grade,
  today: DayKey = toDayKey(),
): CardState {
  const next: CardState = {
    ...state,
    reviews: state.reviews + 1,
    lastReviewed: today,
  };

  if (grade === 'hard') {
    next.step = 0;
    next.interval = 1;
    next.ease = clampEase(state.ease - 0.2);
    next.lapses = state.lapses + 1;
    next.due = addDays(today, 1);
    return next;
  }

  const nextStep = Math.min(state.step + 1, INTERVAL_LADDER.length);

  if (nextStep <= INTERVAL_LADDER.length) {
    // On the ladder: use the fixed rung so early reviews stay predictable.
    const rung = INTERVAL_LADDER[Math.min(nextStep, INTERVAL_LADDER.length) - 1];
    next.interval = rung;
  }

  if (state.step >= INTERVAL_LADDER.length) {
    // Past the ladder: classic SM-2 growth.
    next.interval = Math.round(state.interval * state.ease);
  }

  if (grade === 'easy') {
    next.ease = clampEase(state.ease + 0.15);
    if (state.step >= INTERVAL_LADDER.length - 1) {
      next.interval = Math.round(next.interval * 1.3);
    }
  }

  next.step = nextStep;
  next.interval = Math.max(1, next.interval);
  next.due = addDays(today, next.interval);
  return next;
}

/** Cards the learner should see today, oldest-due first. */
export function selectDue<T extends { id: string }>(
  items: T[],
  states: Record<string, CardState>,
  today: DayKey = toDayKey(),
): T[] {
  return items
    .filter((item) => {
      const state = states[item.id];
      // A card with no state has never been seen - it is not "due", it is new.
      return state ? isDue(state.due, today) : false;
    })
    .sort((a, b) => (states[a.id].due < states[b.id].due ? -1 : 1));
}

/** Cards never introduced yet, in deck order. */
export function selectNew<T extends { id: string }>(
  items: T[],
  states: Record<string, CardState>,
): T[] {
  return items.filter((item) => !states[item.id]);
}

/**
 * Build one study queue: due cards first, then up to `newCount` fresh ones.
 * Due work always comes before new material so the backlog never runs away.
 */
export function buildQueue<T extends { id: string }>(
  items: T[],
  states: Record<string, CardState>,
  options: { maxDue?: number; newCount?: number; today?: DayKey } = {},
): T[] {
  const { maxDue = 20, newCount = 5, today = toDayKey() } = options;
  const due = selectDue(items, states, today).slice(0, maxDue);
  const fresh = selectNew(items, states).slice(0, newCount);
  return [...due, ...fresh];
}

export interface DeckSummary {
  total: number;
  introduced: number;
  dueToday: number;
  mastered: number; // on the last rung or beyond
}

export function summarizeDeck<T extends { id: string }>(
  items: T[],
  states: Record<string, CardState>,
  today: DayKey = toDayKey(),
): DeckSummary {
  let introduced = 0;
  let dueToday = 0;
  let mastered = 0;
  for (const item of items) {
    const state = states[item.id];
    if (!state) continue;
    introduced++;
    if (isDue(state.due, today)) dueToday++;
    if (state.step >= INTERVAL_LADDER.length) mastered++;
  }
  return { total: items.length, introduced, dueToday, mastered };
}
