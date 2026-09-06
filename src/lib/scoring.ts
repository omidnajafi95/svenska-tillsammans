import { bestSimilarity, keywordCoverage } from './levenshtein';

/**
 * Three-band pronunciation feedback.
 *
 * Product rule from the brief: never red, never the word "wrong". The lowest
 * band is a calm blue "try again - you can do this", not a failure state.
 */
export type ScoreBand = 'good' | 'almost' | 'again';

export interface PronunciationResult {
  /** 0-100 */
  score: number;
  band: ScoreBand;
}

export const SCORE_THRESHOLDS = {
  good: 80,
  almost: 50,
} as const;

export function bandForScore(score: number): ScoreBand {
  if (score >= SCORE_THRESHOLDS.good) return 'good';
  if (score >= SCORE_THRESHOLDS.almost) return 'almost';
  return 'again';
}

/**
 * Score a spoken attempt against a target word or phrase.
 * `alternatives` lets a phrase accept small legitimate variations
 * (e.g. "hej" vs "hej hej").
 */
export function scorePronunciation(
  transcript: string,
  target: string,
  alternatives: string[] = [],
): PronunciationResult {
  const score = bestSimilarity(transcript, [target, ...alternatives]);
  return { score, band: bandForScore(score) };
}

/**
 * Conversation scoring: blend edit distance with keyword coverage and lean
 * towards whichever is kinder. Being understood matters more than being exact.
 */
export function scoreDialogueReply(
  transcript: string,
  expected: string[],
  keywords: string[],
): PronunciationResult {
  const literal = bestSimilarity(transcript, expected);
  const semantic = keywordCoverage(transcript, keywords);
  const score = Math.max(literal, semantic);
  return { score, band: bandForScore(score) };
}

/** CSS custom-property names for each band, so colours stay in one place. */
export const BAND_STYLE: Record<ScoreBand, { fg: string; bg: string }> = {
  good: { fg: 'var(--good)', bg: 'var(--good-soft)' },
  almost: { fg: 'var(--almost)', bg: 'var(--almost-soft)' },
  again: { fg: 'var(--again)', bg: 'var(--again-soft)' },
};
