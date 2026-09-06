import type { Dialogue } from '../types';
import affaren from './affaren.json';
import bussen from './bussen.json';
import cafeet from './cafeet.json';
import grannen from './grannen.json';
import lakaren from './lakaren.json';
import presentera from './presentera.json';

/**
 * Branching conversation trees.
 *
 * TO ADD A SCENARIO: drop a new .json file in this folder following the shape
 * in ../types.ts, import it here and add it to the array. Nothing else needs
 * to change - the app renders whatever is in this list.
 *
 * Rules that keep a tree playable:
 *  - every node needs 2-3 options, so multiple choice works when the phone has
 *    no microphone;
 *  - `next: null` ends the conversation;
 *  - `keywords` are the meaning-carrying words, used for the generous spoken
 *    answer matching. Keep them short and lowercase.
 */
export const DIALOGUES: Dialogue[] = [
  affaren as Dialogue,
  cafeet as Dialogue,
  grannen as Dialogue,
  bussen as Dialogue,
  presentera as Dialogue,
  lakaren as Dialogue,
];

export function findDialogue(id: string): Dialogue | undefined {
  return DIALOGUES.find((d) => d.id === id);
}
