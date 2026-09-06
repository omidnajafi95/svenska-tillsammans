import { SttError, type SttEngine, type SttResult } from './types';

/**
 * Speech-to-text on top of the Web Speech API.
 *
 * NOTE: `SpeechRecognition` does not exist in Safari on iOS/iPadOS. That is not
 * a bug to work around here - `isAvailable()` returns false and the UI hides
 * every microphone button, offering multiple choice instead.
 *
 * Microphone permission is requested by the browser the first time `start()`
 * runs. The app only ever calls `listen()` from a tap handler, which is what
 * makes that prompt legal (and not silently blocked).
 */

// The constructor is not in lib.dom for the webkit-prefixed variant, so we
// describe just the surface we use.
interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  onspeechend: (() => void) | null;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<
    ArrayLike<{ transcript: string; confidence: number }> & { isFinal: boolean }
  >;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getConstructor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/** How long we listen before giving up on silence. */
const LISTEN_TIMEOUT_MS = 8000;

/**
 * Microphone access needs a secure context: https, or localhost during
 * development. On a plain-http LAN address (http://192.168.x.x:5173, the usual
 * way to test on a phone) the constructor still exists but `start()` fails
 * immediately with `not-allowed` - so checking for the constructor alone would
 * put a dead microphone button on the screen.
 */
export function isSecureEnoughForMic(): boolean {
  if (typeof window === 'undefined') return false;
  return window.isSecureContext === true;
}

export class BrowserStt implements SttEngine {
  private recognition: SpeechRecognitionLike | null = null;

  isAvailable(): boolean {
    return getConstructor() !== null && isSecureEnoughForMic();
  }

  listen(lang = 'sv-SE'): Promise<SttResult> {
    const Ctor = getConstructor();
    if (!Ctor) return Promise.reject(new SttError('not-supported'));

    // Only one recognition may run at a time; a second start() throws.
    this.abort();

    return new Promise<SttResult>((resolve, reject) => {
      const recognition = new Ctor();
      this.recognition = recognition;

      recognition.lang = lang;
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.maxAlternatives = 3;

      let settled = false;
      let best: SttResult | null = null;

      const cleanup = () => {
        window.clearTimeout(timer);
        recognition.onresult = null;
        recognition.onerror = null;
        recognition.onend = null;
        recognition.onspeechend = null;
        if (this.recognition === recognition) this.recognition = null;
      };

      const succeed = (result: SttResult) => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(result);
      };

      const fail = (error: SttError) => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(error);
      };

      const timer = window.setTimeout(() => {
        try {
          recognition.stop();
        } catch {
          /* already stopped */
        }
        if (best) succeed(best);
        else fail(new SttError('no-speech'));
      }, LISTEN_TIMEOUT_MS);

      recognition.onresult = (event) => {
        // Take the highest-confidence alternative across all results.
        for (let i = 0; i < event.results.length; i++) {
          const alternatives = event.results[i];
          for (let j = 0; j < alternatives.length; j++) {
            const alt = alternatives[j];
            if (!alt?.transcript) continue;
            const candidate: SttResult = {
              transcript: alt.transcript,
              confidence: typeof alt.confidence === 'number' ? alt.confidence : 0,
            };
            if (!best || candidate.confidence > best.confidence) best = candidate;
          }
        }
      };

      recognition.onerror = (event) => {
        switch (event.error) {
          case 'not-allowed':
          case 'service-not-allowed':
            fail(new SttError('not-allowed'));
            break;
          case 'no-speech':
            fail(new SttError('no-speech'));
            break;
          case 'aborted':
            // An abort after we already heard something is still a success.
            if (best) succeed(best);
            else fail(new SttError('aborted'));
            break;
          case 'network':
            fail(new SttError('network'));
            break;
          default:
            fail(new SttError('unknown', event.error));
        }
      };

      recognition.onend = () => {
        if (best) succeed(best);
        else fail(new SttError('no-speech'));
      };

      try {
        recognition.start();
      } catch (error) {
        fail(new SttError('unknown', String(error)));
      }
    });
  }

  abort(): void {
    if (!this.recognition) return;
    try {
      this.recognition.abort();
    } catch {
      /* nothing in flight */
    }
    this.recognition = null;
  }
}
