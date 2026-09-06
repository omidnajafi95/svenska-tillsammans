import { useSettings } from '../context/SettingsContext';
import { useSpeech } from '../context/SpeechContext';
import { useT } from '../i18n';
import { Button } from './ui';

/**
 * Friendly explanations for the two things that commonly do not work on a
 * phone. Both are shown as calm information, never as an error.
 *
 * They appear once on the home screen. Every other screen simply hides the
 * controls that would not work.
 */

/** "No Swedish voice installed" - with the exact settings path per platform. */
export function VoiceNotice() {
  const t = useT();
  const { capabilities, ready } = useSpeech();
  const { settings, update } = useSettings();

  if (!ready) return null;
  if (settings.voiceNoticeDismissed) return null;
  if (capabilities.ttsSupported && capabilities.swedishVoiceAvailable) return null;

  const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent);

  return (
    <div
      className="card animate-fade-up p-4"
      style={{ backgroundColor: 'var(--almost-soft)', borderColor: 'transparent' }}
    >
      <h2 className="text-base font-bold" style={{ color: 'var(--almost)' }}>
        🔈 {t.speech.noVoiceTitle}
      </h2>
      <p className="mt-2 text-sm leading-relaxed">{t.speech.noVoiceBody}</p>
      <p className="mt-3 rounded-xl p-3 text-sm leading-relaxed" style={{ backgroundColor: 'var(--bg-raised)' }}>
        {isIos ? t.speech.noVoiceIos : t.speech.noVoiceAndroid}
      </p>
      <Button
        variant="secondary"
        className="mt-3 w-full"
        onClick={() => update({ voiceNoticeDismissed: true })}
      >
        {t.speech.noVoiceDismiss}
      </Button>
    </div>
  );
}

/**
 * "This browser cannot record" - shown only on iOS Safari and friends, where
 * SpeechRecognition does not exist. Everything still works; the microphone
 * buttons are simply replaced by multiple choice.
 */
export function SpeechInputNotice() {
  const t = useT();
  const { capabilities, ready } = useSpeech();

  if (!ready || capabilities.sttSupported) return null;

  // Two very different reasons, two very different fixes: an http link can be
  // swapped for the https one, a missing engine cannot.
  const blockedByHttp = capabilities.sttBlockedByHttp;

  return (
    <div className="card p-4" style={{ backgroundColor: 'var(--again-soft)', borderColor: 'transparent' }}>
      <h2 className="text-base font-bold" style={{ color: 'var(--again)' }}>
        🎤 {blockedByHttp ? t.speech.httpTitle : t.speech.sttUnsupportedTitle}
      </h2>
      <p className="mt-2 text-sm leading-relaxed">
        {blockedByHttp ? t.speech.httpBody : t.speech.sttUnsupportedBody}
      </p>
    </div>
  );
}
