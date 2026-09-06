/**
 * The grammar module - the part SFI actually tests hardest.
 *
 * Every rule is written for a Persian-speaking beginner: the explanation is in
 * Persian, the examples are Swedish, and the exercises are self-correcting so
 * she can practise alone without anyone marking her work.
 *
 * TO ADD A RULE: append a GrammarRule to the right file in this folder. Ids are
 * stable SRS keys - never renumber an existing one.
 */

/** SFI course levels. A/B are beginner, C ≈ CEFR A2, D ≈ CEFR B1. */
export type SfiLevel = 'A' | 'B' | 'C' | 'D';

export type GrammarCategory =
  | 'pronomen'
  | 'substantiv'
  | 'verb'
  | 'adjektiv'
  | 'ordfoljd'
  | 'ovrigt';

/** A Swedish example with its Persian translation. */
export interface GrammarExample {
  sv: string;
  fa: string;
  /**
   * The substring of `sv` the rule is about, rendered highlighted.
   * Must appear verbatim in `sv` or it is simply not highlighted.
   */
  highlight?: string;
}

/** An inflection table (en/ett forms, verb conjugations, and so on). */
export interface GrammarTable {
  /** Column headers, in Swedish - short enough for a phone. */
  headers: string[];
  rows: string[][];
  /** Optional Persian caption explaining how to read the table. */
  captionFa?: string;
}

/** Pick the missing word from 2-4 options. */
export interface ChoiceExercise {
  kind: 'choice';
  /** The sentence with `___` where the answer goes. */
  sentence: string;
  options: string[];
  answer: string;
  /** Why that answer is right, in Persian. Always shown after answering. */
  explainFa: string;
}

/** Put the scrambled words into the right order - drills V2 and BIFF. */
export interface WordOrderExercise {
  kind: 'wordorder';
  /** Persian instruction, e.g. "این جمله را مرتب کن". */
  promptFa: string;
  /** Shuffled at runtime; this is the correct sequence. */
  answer: string[];
  /** The finished sentence in Persian, so she knows what she is building. */
  fa: string;
  explainFa: string;
}

/** Rewrite one form into another (singular → plural, presens → preteritum). */
export interface TransformExercise {
  kind: 'transform';
  promptFa: string;
  /** What she starts from. */
  from: string;
  /** Accepted answers; the first is the model answer. */
  answers: string[];
  explainFa: string;
}

export type GrammarExercise = ChoiceExercise | WordOrderExercise | TransformExercise;

export interface GrammarRule {
  /** Stable id, e.g. 'verb-presens'. Used as the SRS/progress key. */
  id: string;
  level: SfiLevel;
  category: GrammarCategory;
  icon: string;
  /** Swedish grammatical term - she will meet it in class. */
  title: string;
  /** The same thing in Persian. */
  titleFa: string;
  /** One line on what this rule is for. */
  summaryFa: string;
  /** The full explanation. Short paragraphs, no jargon without translation. */
  explanationFa: string[];
  /** The three or four things worth memorising. */
  keyPointsFa: string[];
  examples: GrammarExample[];
  table?: GrammarTable;
  /**
   * The mistake Persian speakers make most often with this rule. Naming it
   * explicitly is more useful than another correct example.
   */
  pitfallFa?: string;
  exercises: GrammarExercise[];
}

export interface LevelInfo {
  id: SfiLevel;
  /** What the level is called in the Swedish system. */
  sv: string;
  fa: string;
  /** Roughly which CEFR level this corresponds to. */
  cefr: string;
  icon: string;
}

export const SFI_LEVELS: LevelInfo[] = [
  { id: 'A', sv: 'Kurs A', fa: 'دورهٔ A — شروع', cefr: 'A1', icon: '🌱' },
  { id: 'B', sv: 'Kurs B', fa: 'دورهٔ B — پایه', cefr: 'A1+', icon: '🌿' },
  { id: 'C', sv: 'Kurs C', fa: 'دورهٔ C — متوسط', cefr: 'A2', icon: '🌳' },
  { id: 'D', sv: 'Kurs D', fa: 'دورهٔ D — پیش از آزمون', cefr: 'B1', icon: '🎓' },
];

export const GRAMMAR_CATEGORIES: { id: GrammarCategory; sv: string; fa: string; icon: string }[] = [
  { id: 'pronomen', sv: 'Pronomen', fa: 'ضمیرها', icon: '👤' },
  { id: 'substantiv', sv: 'Substantiv', fa: 'اسم‌ها', icon: '📦' },
  { id: 'verb', sv: 'Verb', fa: 'فعل‌ها', icon: '🏃' },
  { id: 'adjektiv', sv: 'Adjektiv', fa: 'صفت‌ها', icon: '✨' },
  { id: 'ordfoljd', sv: 'Ordföljd', fa: 'ترتیب کلمات', icon: '🔀' },
  { id: 'ovrigt', sv: 'Övrigt', fa: 'موارد دیگر', icon: '🧩' },
];
