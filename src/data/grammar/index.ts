import { ADJEKTIV_RULES } from './adjektiv';
import { ORDFOLJD_RULES } from './ordfoljd';
import { OVRIGT_RULES } from './ovrigt';
import { PRONOMEN_RULES } from './pronomen';
import { SUBSTANTIV_RULES } from './substantiv';
import { VERB_RULES } from './verb';
import type { GrammarRule, SfiLevel } from './types';

export * from './types';

/**
 * The full grammar syllabus, ordered the way SFI teaches it: everything a
 * Kurs A learner needs first, then B, C and finally the D-level rules that
 * separate a pass from a good grade on the national test.
 *
 * TO ADD A RULE: put it in the file for its category; it appears here
 * automatically.
 */
const LEVEL_ORDER: Record<SfiLevel, number> = { A: 0, B: 1, C: 2, D: 3 };

export const GRAMMAR_RULES: GrammarRule[] = [
  ...PRONOMEN_RULES,
  ...SUBSTANTIV_RULES,
  ...VERB_RULES,
  ...ADJEKTIV_RULES,
  ...ORDFOLJD_RULES,
  ...OVRIGT_RULES,
].sort((a, b) => LEVEL_ORDER[a.level] - LEVEL_ORDER[b.level]);

export function findGrammarRule(id: string): GrammarRule | undefined {
  return GRAMMAR_RULES.find((rule) => rule.id === id);
}

export function grammarRulesByLevel(level: SfiLevel): GrammarRule[] {
  return GRAMMAR_RULES.filter((rule) => rule.level === level);
}

/** Total exercises across the syllabus - used by the stats page. */
export function totalGrammarExercises(): number {
  return GRAMMAR_RULES.reduce((sum, rule) => sum + rule.exercises.length, 0);
}
