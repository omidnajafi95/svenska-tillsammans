import { useSpeech } from '../context/SpeechContext';
import { useT } from '../i18n';

/**
 * The 🎤 "say it after me" button.
 *
 * Renders nothing at all when SpeechRecognition is missing (iOS Safari) or the
 * microphone was refused. Callers must therefore always provide a multiple
 * choice fallback next to it - see `useCanListen()`.
 *
 * Recognition is only ever started from this click handler, which is what makes
 * the browser's permission prompt appear at a legal moment.
 */
export function MicButton({
  onTranscript,
  onFailure,
  disabled = false,
}: {
  onTranscript: (transcript: string) => void;
  onFailure?: (reason: string) => void;
  disabled?: boolean;
}) {
  const t = useT();
  const { listen, listening, cancelListening, capabilities, lastSttFailure, clearSttFailure } =
    useSpeech();

  if (!capabilities.sttSupported || capabilities.micDenied) return null;

  const handleClick = async () => {
    if (listening) {
      cancelListening();
      return;
    }
    try {
      const result = await listen();
      onTranscript(result.transcript);
    } catch (error) {
      onFailure?.(error instanceof Error ? error.message : 'unknown');
    }
  };

  // Speech recognition fails for mundane reasons - silence, a refused prompt,
  // or no route to the recogniser's servers. Saying so beats a button that
  // looks like it did nothing.
  const failureMessage =
    lastSttFailure === 'no-speech'
      ? t.speech.noSpeechHeard
      : lastSttFailure === 'network'
        ? t.speech.networkError
        : lastSttFailure === 'not-allowed'
          ? t.speech.micDeniedShort
          : lastSttFailure && lastSttFailure !== 'aborted'
            ? t.speech.genericError
            : null;

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={() => {
          clearSttFailure();
          void handleClick();
        }}
        disabled={disabled}
        aria-label={listening ? t.common.stopListening : t.a11y.recordYourVoice}
        className="btn btn-primary w-full text-lg"
        style={
          listening
            ? { backgroundColor: 'var(--good)', color: 'var(--accent-contrast)' }
            : undefined
        }
      >
        <span aria-hidden="true" className={listening ? 'animate-soft-pulse' : ''}>
          {listening ? '⏺' : '🎤'}
        </span>
        <span>{listening ? t.common.listening : t.common.sayIt}</span>
      </button>

      {failureMessage ? (
        <p
          role="status"
          aria-live="polite"
          className="rounded-xl p-3 text-sm leading-relaxed"
          style={{ backgroundColor: 'var(--again-soft)', color: 'var(--again)' }}
        >
          {failureMessage}
        </p>
      ) : null}
    </div>
  );
}
