import { ALL_PHRASES } from './phrases';
import type { Phrase } from './types';

/**
 * "Phrase of the day".
 *
 * Chosen deterministically from the date so it is the same all day, changes at
 * midnight, and needs no storage. A simple hash over the day key spreads the
 * choices out instead of walking the list in order.
 */
export function phraseOfTheDay(dayKey: string): Phrase {
  let hash = 0;
  for (let i = 0; i < dayKey.length; i++) {
    hash = (hash * 31 + dayKey.charCodeAt(i)) % 2147483647;
  }
  return ALL_PHRASES[hash % ALL_PHRASES.length];
}
