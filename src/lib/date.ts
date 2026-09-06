/**
 * Day handling for streaks and spaced repetition.
 *
 * Everything is expressed as a local "day key" (YYYY-MM-DD) rather than a
 * timestamp, so a card due "tomorrow" becomes available at midnight in her own
 * timezone and a late-night session still counts for the right day.
 */

export type DayKey = string; // 'YYYY-MM-DD'

export function toDayKey(date: Date = new Date()): DayKey {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function fromDayKey(key: DayKey): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
}

export function addDays(key: DayKey, days: number): DayKey {
  const date = fromDayKey(key);
  date.setDate(date.getDate() + days);
  return toDayKey(date);
}

/** Whole days between two day keys (b - a). Negative when b is before a. */
export function daysBetween(a: DayKey, b: DayKey): number {
  const msPerDay = 86_400_000;
  const diff = fromDayKey(b).getTime() - fromDayKey(a).getTime();
  return Math.round(diff / msPerDay);
}

export function isToday(key: DayKey): boolean {
  return key === toDayKey();
}

export function isYesterday(key: DayKey): boolean {
  return key === addDays(toDayKey(), -1);
}

/** A card is due when its next review day is today or already past. */
export function isDue(dueDay: DayKey, today: DayKey = toDayKey()): boolean {
  return daysBetween(dueDay, today) >= 0;
}
