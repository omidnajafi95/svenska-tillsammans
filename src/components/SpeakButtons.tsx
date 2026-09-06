import { useSettings } from '../context/SettingsContext';
import { SLOW_RATE, useSpeech } from '../context/SpeechContext';
import { useT } from '../i18n';
import { IconButton } from './ui';

/**
 * The 🔊 / 🐢 pair.
 *
 * Both buttons disappear completely when the phone has no Swedish voice - the
 * brief is explicit that the app must never show a control that cannot work.
 * The "no voice" explanation is shown once, by <VoiceNotice>, not here.
 */
export function SpeakButtons({
  text,
  size = 'md',
}: {
  text: string;
  /** `lg` is used on the big practice cards, `md` in lists. */
  size?: 'md' | 'lg';
}) {
  const t = useT();
  const { speak, speakingText, capabilities, stopSpeaking } = useSpeech();
  const { settings } = useSettings();

  if (!capabilities.ttsSupported || !capabilities.swedishVoiceAvailable) return null;

  const isSpeaking = speakingText === text;
  const dimension = size === 'lg' ? 'h-14 w-14 text-3xl' : 'h-12 w-12 text-2xl';

  return (
    <div className="flex items-center gap-2">
      <IconButton
        label={isSpeaking ? t.common.stopSpeaking : t.a11y.listenTo(text)}
        className={dimension}
        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
        onClick={() => (isSpeaking ? stopSpeaking() : speak(text, { rate: settings.speechRate }))}
      >
        <span aria-hidden="true">{isSpeaking ? '⏹' : '🔊'}</span>
      </IconButton>

      <IconButton
        label={t.a11y.listenSlowlyTo(text)}
        className={dimension}
        style={{ backgroundColor: 'var(--bg-sunken)', color: 'var(--text-muted)' }}
        onClick={() => speak(text, { rate: SLOW_RATE })}
      >
        <span aria-hidden="true">🐢</span>
      </IconButton>
    </div>
  );
}
