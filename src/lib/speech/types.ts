/**
 * The speech abstraction.
 *
 * The whole app talks to these two interfaces and nothing else. Swapping the
 * free browser engines for a paid cloud pair later (OpenAiTts / WhisperStt)
 * means writing two new classes and changing one line in `index.ts` - no UI
 * component ever imports `speechSynthesis` or `SpeechRecognition` directly.
 */

export interface SpeakOptions {
  /** 0.1-2. The app uses 1 for normal and 0.6 for the "turtle" button. */
  rate?: number;
  /** BCP-47 tag. Defaults to sv-SE. */
  lang?: string;
}

export interface TtsEngine {
  /** Resolves when the utterance finishes (or immediately if it cannot play). */
  speak(text: string, opts?: SpeakOptions): Promise<void>;
  stop(): void;
  isAvailable(): boolean;
}

export interface SttResult {
  transcript: string;
  /** 0-1 as reported by the engine; 0 when the engine gives us nothing. */
  confidence: number;
}

export interface SttEngine {
  listen(lang: string): Promise<SttResult>;
  /** Stop an in-flight recognition and resolve with whatever was heard. */
  abort(): void;
  isAvailable(): boolean;
}

/**
 * What the app discovered about this particular phone. Every microphone button
 * and every "listen" button is rendered from these flags, so the app never
 * shows a control that cannot work.
 */
export interface SpeechCapabilities {
  /** speechSynthesis exists at all. */
  ttsSupported: boolean;
  /** A Swedish voice is actually installed. */
  swedishVoiceAvailable: boolean;
  /** Name of the chosen Swedish voice, for the settings page. */
  swedishVoiceName: string | null;
  /** SpeechRecognition exists AND the page is a secure context. */
  sttSupported: boolean;
  /**
   * True when the only thing standing in the way of the microphone is that the
   * page is served over plain http. Lets the UI say "open the https link"
   * instead of "your browser cannot record".
   */
  sttBlockedByHttp: boolean;
  /** Microphone permission was refused at some point this session. */
  micDenied: boolean;
}

export const UNKNOWN_CAPABILITIES: SpeechCapabilities = {
  ttsSupported: false,
  swedishVoiceAvailable: false,
  swedishVoiceName: null,
  sttSupported: false,
  sttBlockedByHttp: false,
  micDenied: false,
};

/** Why a listen attempt ended without a usable transcript. */
export type SttFailure =
  | 'not-supported'
  | 'not-allowed'
  | 'no-speech'
  | 'aborted'
  | 'network'
  | 'unknown';

export class SttError extends Error {
  readonly reason: SttFailure;
  constructor(reason: SttFailure, message?: string) {
    super(message ?? reason);
    this.name = 'SttError';
    this.reason = reason;
  }
}
