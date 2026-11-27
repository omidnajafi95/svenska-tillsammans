/**
 * Shapes for all learning content.
 *
 * Everything below is *data*, kept out of the components on purpose: you can
 * add words, phrases and dialogues without touching a single .tsx file.
 *
 * ---------------------------------------------------------------------------
 * THE PERSIAN PRONUNCIATION SCHEME (`fahint`)
 * ---------------------------------------------------------------------------
 * `fahint` writes a Swedish word using Persian letters, because a beginner who
 * cannot yet read Latin script reliably still needs to know how a word sounds.
 * It is an approximation, not IPA. The scheme is consistent across every file:
 *
 *   a (long, "tal")   -> آ            a (short, "tack") -> َ
 *   e                 -> ِ  / اِ       i                 -> ی / ای
 *   o, u              -> و / او       y                 -> ی  (with rounded lips)
 *   å                 -> ُ  / اُ       ä                 -> َ  / اَ
 *   ö                 -> ؤ            (the one invented symbol - see below)
 *   sj-ljud (sj, stj, sk+e/i/y/ä/ö, skj)  -> ش
 *   tj-ljud (tj, k+e/i/y/ä/ö, kj)         -> ش   (NEVER چ - that is the classic error)
 *   g + e/i/y/ä/ö     -> ی            rs                -> ش
 *   ng                -> نگ           double consonant  = short vowel before it
 *
 * «ؤ» is used for ö because Persian has no such vowel and reusing «اُ» would
 * make å and ö look identical - which is exactly the confusion the
 * pronunciation lab exists to fix. The legend is shown in the app.
 */

/* -------------------------------------------------------------------------- */
/* Phrases                                                                     */
/* -------------------------------------------------------------------------- */

export type PhraseCategoryId =
  | 'greetings'
  | 'groceries'
  | 'appointments'
  | 'transport'
  | 'neighbours'
  | 'restaurant'
  | 'emergency'
  | 'authorities';

export interface Phrase {
  /** Stable id - used as the SRS key. Never renumber existing ids. */
  id: string;
  /** Swedish, exactly as it should be spoken. */
  sv: string;
  /** Persian translation. */
  fa: string;
  /** Swedish pronunciation written in Persian letters. See scheme above. */
  fahint: string;
  /** Optional extra note in Persian (when to use it, how formal it is). */
  note?: string;
}

export interface PhraseCategory {
  id: PhraseCategoryId;
  /** Emoji shown on the category tile. */
  icon: string;
  /** Category name in Persian. */
  fa: string;
  /** Category name in Swedish. */
  sv: string;
  phrases: Phrase[];
}

/* -------------------------------------------------------------------------- */
/* Vocabulary (flashcards)                                                     */
/* -------------------------------------------------------------------------- */

export type WordTheme =
  | 'mat'
  | 'kropp'
  | 'hem'
  | 'familj'
  | 'tid'
  | 'siffror'
  | 'farger'
  | 'vader'
  | 'klader'
  | 'kanslor'
  | 'verb'
  | 'adjektiv'
  // Added for the SFI syllabus - the vocabulary the courses actually build on.
  | 'arbete'
  | 'ekonomi'
  | 'samhalle'
  | 'utbildning'
  | 'halsa'
  | 'stad'
  | 'resa'
  | 'hushall'
  | 'natur'
  | 'fritid'
  | 'teknik'
  | 'egenskaper'
  | 'smaord';

/** Persian labels for word classes, kept short so they fit on a card. */
export type PartOfSpeech =
  | 'substantiv'
  | 'verb'
  | 'adjektiv'
  | 'räkneord'
  | 'adverb'
  | 'uttryck';

export interface Word {
  /** Stable id - used as the SRS key. */
  id: string;
  sv: string;
  fa: string;
  fahint: string;
  pos: PartOfSpeech;
  theme: WordTheme;
  /**
   * Which SFI course first needs this word. Missing means the starter set,
   * which is all Kurs A material.
   */
  level?: 'A' | 'B' | 'C' | 'D';
  /** One short Swedish example sentence. */
  exampleSv: string;
  /** Persian translation of the example. */
  exampleFa: string;
}

export interface ThemeInfo {
  id: WordTheme;
  icon: string;
  fa: string;
  sv: string;
}

/* -------------------------------------------------------------------------- */
/* Pronunciation lab                                                           */
/* -------------------------------------------------------------------------- */

export type SoundId = 'a-ring' | 'a-umlaut' | 'o-umlaut' | 'y' | 'sj' | 'tj' | 'length';

export interface MinimalPair {
  /** The two words that differ in exactly one sound. */
  a: { sv: string; fa: string; fahint: string };
  b: { sv: string; fa: string; fahint: string };
}

export interface SoundDrill {
  id: SoundId;
  /** How the sound is written, e.g. "å" or "sj-ljudet". */
  label: string;
  icon: string;
  /** What this sound is, in Persian. */
  fa: string;
  /** The mistake Persian speakers usually make, in Persian. */
  mistakeFa: string;
  /** Concrete mouth instructions, in Persian. */
  howToFa: string;
  /** Words to practise, easiest first. */
  words: { sv: string; fa: string; fahint: string }[];
  /** Meaning-changing pairs. These are the heart of the drill. */
  pairs: MinimalPair[];
  /**
   * Tips shown after an imperfect attempt, in Persian. The lab cycles through
   * them so the same sentence is not repeated over and over.
   */
  tipsFa: string[];
}

/* -------------------------------------------------------------------------- */
/* Dialogues                                                                   */
/* -------------------------------------------------------------------------- */

export interface DialogueOption {
  /** What the learner says, in Swedish. */
  sv: string;
  fa: string;
  fahint: string;
  /** Id of the next node, or null to end the conversation. */
  next: string | null;
  /**
   * Words that carry the meaning. A spoken answer containing these counts as
   * correct even if the rest of the sentence is imperfect.
   */
  keywords: string[];
}

export interface DialogueNode {
  id: string;
  /** What the other person says. Empty string when the learner opens. */
  partnerSv: string;
  partnerFa: string;
  partnerFahint: string;
  /** Always 2-3 options, so multiple choice works when the mic does not. */
  options: DialogueOption[];
}

export interface Dialogue {
  id: string;
  icon: string;
  /** Scenario title. */
  fa: string;
  sv: string;
  /** One line of Persian setting the scene. */
  introFa: string;
  difficulty: 'easy' | 'medium';
  startNode: string;
  nodes: DialogueNode[];
}
