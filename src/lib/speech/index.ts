import { BrowserStt, isSecureEnoughForMic } from './BrowserStt';
import { BrowserTts } from './BrowserTts';
import { UNKNOWN_CAPABILITIES, type SpeechCapabilities, type SttEngine, type TtsEngine } from './types';

export * from './types';
export { BrowserTts } from './BrowserTts';
export { BrowserStt } from './BrowserStt';

/**
 * The one place engines are chosen.
 *
 * To move to paid cloud speech later, implement OpenAiTts / WhisperStt against
 * the same interfaces and swap these two lines. No component changes.
 */
const ttsEngineInstance: TtsEngine = new BrowserTts();
const sttEngineInstance: SttEngine = new BrowserStt();

export function getTts(): TtsEngine {
  return ttsEngineInstance;
}

export function getStt(): SttEngine {
  return sttEngineInstance;
}

/**
 * Probe the device once at startup. Runs before any UI renders microphone or
 * speaker buttons, so we never show a control that cannot work.
 */
/** Does the browser ship SpeechRecognition at all, secure context aside? */
function hasRecognitionCtor(): boolean {
  if (typeof window === 'undefined') return false;
  return 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window;
}

export async function detectCapabilities(): Promise<SpeechCapabilities> {
  if (typeof window === 'undefined') return UNKNOWN_CAPABILITIES;

  const tts = ttsEngineInstance;
  const stt = sttEngineInstance;

  const ttsSupported = tts.isAvailable();
  let swedishVoiceAvailable = false;
  let swedishVoiceName: string | null = null;

  if (ttsSupported && tts instanceof BrowserTts) {
    const voice = await tts.getSwedishVoice();
    swedishVoiceAvailable = voice !== null;
    swedishVoiceName = voice?.name ?? null;
  }

  return {
    ttsSupported,
    swedishVoiceAvailable,
    swedishVoiceName,
    sttSupported: stt.isAvailable(),
    // The engine exists, but the page is plain http - an https link fixes it.
    sttBlockedByHttp: !stt.isAvailable() && hasRecognitionCtor() && !isSecureEnoughForMic(),
    micDenied: false,
  };
}
