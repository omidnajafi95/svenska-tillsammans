/**
 * Levenshtein distance + a 0-100 similarity score.
 *
 * Used in two places:
 *  - the pronunciation lab, to score a spoken word against the target word
 *  - the dialogue module, to match a spoken reply against expected answers
 *
 * The scoring is deliberately forgiving: speech recognition on a phone is
 * noisy, and a beginner who is understood should be told she did well.
 */

/** Two-row (O(min(a,b)) memory) Levenshtein implementation. */
export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  // Keep the shorter string on the "row" axis to minimise allocation.
  if (a.length > b.length) [a, b] = [b, a];

  let previous = new Array<number>(a.length + 1);
  let current = new Array<number>(a.length + 1);

  for (let i = 0; i <= a.length; i++) previous[i] = i;

  for (let j = 1; j <= b.length; j++) {
    current[0] = j;
    for (let i = 1; i <= a.length; i++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      current[i] = Math.min(
        current[i - 1] + 1, // insertion
        previous[i] + 1, // deletion
        previous[i - 1] + cost, // substitution
      );
    }
    [previous, current] = [current, previous];
  }

  return previous[a.length];
}

/**
 * Normalise before comparing so that punctuation, casing and stray whitespace
 * from the recogniser never cost the learner points.
 *
 * Swedish å/ä/ö are intentionally *kept* - they are the whole point of the
 * pronunciation lab, so folding them to a/o would hide real mistakes.
 */
export function normalizeSwedish(input: string): string {
  return input
    .toLocaleLowerCase('sv-SE')
    .replace(/[.,!?;:"'`´’«»…]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Similarity as a whole percentage, 0-100. Identical strings score 100. */
export function similarityPercent(spoken: string, target: string): number {
  const a = normalizeSwedish(spoken);
  const b = normalizeSwedish(target);
  if (!a && !b) return 100;
  if (!a || !b) return 0;
  const distance = levenshtein(a, b);
  const longest = Math.max(a.length, b.length);
  return Math.round(Math.max(0, 1 - distance / longest) * 100);
}

/**
 * Best score across several acceptable targets - used by the dialogue module
 * where a reply may be phrased in more than one correct way.
 */
export function bestSimilarity(spoken: string, targets: string[]): number {
  return targets.reduce((best, t) => Math.max(best, similarityPercent(spoken, t)), 0);
}

/**
 * Generous keyword matching for conversations. If the learner said the words
 * that carry the meaning, she gets credit even if the sentence is imperfect.
 * Returns the share of keywords found, 0-100.
 */
export function keywordCoverage(spoken: string, keywords: string[]): number {
  if (keywords.length === 0) return 0;
  const haystackWords = normalizeSwedish(spoken).split(' ').filter(Boolean);
  if (haystackWords.length === 0) return 0;

  let hits = 0;
  for (const keyword of keywords) {
    const needle = normalizeSwedish(keyword);
    if (!needle) continue;
    // A keyword counts as found if any spoken word is close enough to it.
    // Short words must match almost exactly; longer ones may be off by more.
    const tolerance = needle.length <= 4 ? 1 : 2;
    const found = haystackWords.some(
      (word) => word === needle || levenshtein(word, needle) <= tolerance,
    );
    if (found) hits++;
  }
  return Math.round((hits / keywords.length) * 100);
}
