import type { SpeakOptions, TtsEngine } from './types';

/**
 * Text-to-speech on top of the Web Speech API.
 *
 * Handles the things that reliably break speechSynthesis on phones:
 *  1. getVoices() is empty on first call - we wait for `voiceschanged`.
 *  2. The queue jams after an interrupted utterance - we cancel() before speak().
 *  3. Chrome pauses long utterances after ~15 s - we ping resume() while speaking.
 *  4. iOS/Safari only allows speak() from inside a user gesture, and `await`
 *     ends that gesture. See the note on speak() - nothing may be awaited
 *     between the tap and synth.speak().
 */
export class BrowserTts implements TtsEngine {
  private voices: SpeechSynthesisVoice[] = [];
  private voicesReady: Promise<SpeechSynthesisVoice[]> | null = null;
  /** Resolved once and then read synchronously by speak(). */
  private swedishVoice: SpeechSynthesisVoice | null = null;
  private current: SpeechSynthesisUtterance | null = null;
  private keepAlive: number | null = null;
  /** Last engine error, for the settings page. */
  private lastError: string | null = null;

  isAvailable(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  getLastError(): string | null {
    return this.lastError;
  }

  /**
   * Resolve the voice list, waiting for `voiceschanged` when the first call
   * comes back empty. Times out rather than hanging forever on browsers that
   * never fire the event.
   */
  async getVoices(): Promise<SpeechSynthesisVoice[]> {
    if (!this.isAvailable()) return [];
    if (this.voices.length > 0) return this.voices;

    if (!this.voicesReady) {
      this.voicesReady = new Promise<SpeechSynthesisVoice[]>((resolve) => {
        const collect = () => {
          const list = window.speechSynthesis.getVoices();
          if (list.length > 0) {
            this.voices = list;
            this.swedishVoice = pickSwedish(list);
            window.speechSynthesis.removeEventListener('voiceschanged', collect);
            window.clearTimeout(timeout);
            resolve(list);
          }
        };

        const timeout = window.setTimeout(() => {
          window.speechSynthesis.removeEventListener('voiceschanged', collect);
          this.voices = window.speechSynthesis.getVoices();
          this.swedishVoice = pickSwedish(this.voices);
          resolve(this.voices);
        }, 2500);

        window.speechSynthesis.addEventListener('voiceschanged', collect);
        collect();
      });
    }

    return this.voicesReady;
  }

  /** The best available Swedish voice, or null when none is installed. */
  async getSwedishVoice(): Promise<SpeechSynthesisVoice | null> {
    await this.getVoices();
    return this.swedishVoice;
  }

  /**
   * Synchronous read of the already-resolved Swedish voice.
   * Returns null until the startup probe has finished - speak() copes with
   * that by falling back to `utterance.lang`, which every engine understands.
   */
  getSwedishVoiceSync(): SpeechSynthesisVoice | null {
    if (!this.swedishVoice && this.voices.length === 0 && this.isAvailable()) {
      // Cheap opportunistic refresh: by the time of a tap the list is usually
      // populated even if the `voiceschanged` event never fired.
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) {
        this.voices = list;
        this.swedishVoice = pickSwedish(list);
      }
    }
    return this.swedishVoice;
  }

  /**
   * IMPORTANT: this method is deliberately NOT `async`.
   *
   * Safari on iOS only permits speechSynthesis.speak() while the browser is
   * still inside the user gesture that triggered it. Any `await` before the
   * call ends that gesture and the utterance is silently dropped - no error,
   * no sound. The Promise executor below runs synchronously, so synth.speak()
   * still happens in the same task as the tap.
   *
   * That is also why the voice is read from the cache rather than awaited.
   */
  speak(text: string, opts: SpeakOptions = {}): Promise<void> {
    if (!this.isAvailable() || !text.trim()) return Promise.resolve();

    const synth = window.speechSynthesis;
    const lang = opts.lang ?? 'sv-SE';

    // Pitfall 2: always clear the queue first, otherwise a second tap can jam
    // the engine until the page is reloaded.
    this.stop();

    const voice = lang.startsWith('sv') ? this.getSwedishVoiceSync() : null;

    return new Promise<void>((resolve) => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = opts.rate ?? 1;
      utterance.pitch = 1;
      utterance.volume = 1;
      // With no cached voice the engine still picks one from `lang`.
      if (voice) utterance.voice = voice;

      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        this.stopKeepAlive();
        if (this.current === utterance) this.current = null;
        resolve();
      };

      utterance.onend = finish;
      // An error here is not worth interrupting a lesson for - remember it for
      // the settings page, resolve quietly, and let the UI carry on.
      utterance.onerror = (event) => {
        const reason = (event as SpeechSynthesisErrorEvent).error;
        // "interrupted"/"canceled" just means a newer tap won the race.
        if (reason && reason !== 'interrupted' && reason !== 'canceled') {
          this.lastError = reason;
        }
        finish();
      };

      this.current = utterance;

      // Pitfall 3: Chrome silently pauses after ~15 s. Only long utterances can
      // reach that, and pause()/resume() is itself flaky on some engines, so we
      // only arm it for text that could actually run that long.
      if (text.length > 90) this.startKeepAlive();

      // Safety net: if the engine never fires onend (it happens), free the UI.
      const estimatedMs = Math.min(30_000, 1800 + text.length * 110);
      window.setTimeout(finish, estimatedMs);

      synth.speak(utterance);
    });
  }

  stop(): void {
    if (!this.isAvailable()) return;
    this.stopKeepAlive();
    this.current = null;
    try {
      window.speechSynthesis.cancel();
    } catch {
      /* some engines throw when cancelling an empty queue */
    }
  }

  private startKeepAlive(): void {
    this.stopKeepAlive();
    this.keepAlive = window.setInterval(() => {
      const synth = window.speechSynthesis;
      if (!synth.speaking) {
        this.stopKeepAlive();
        return;
      }
      synth.pause();
      synth.resume();
    }, 10_000);
  }

  private stopKeepAlive(): void {
    if (this.keepAlive !== null) {
      window.clearInterval(this.keepAlive);
      this.keepAlive = null;
    }
  }
}

/**
 * Prefer an exact sv-SE match, then any Swedish variant, then a voice whose
 * name gives it away (some Android builds report an empty `lang`).
 */
function pickSwedish(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  return (
    voices.find((v) => v.lang?.toLowerCase() === 'sv-se') ??
    voices.find((v) => v.lang?.toLowerCase().replace('_', '-').startsWith('sv')) ??
    voices.find((v) => /swedish|svensk/i.test(v.name)) ??
    null
  );
}
