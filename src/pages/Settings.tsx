import { useRef, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Button, Card } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { useSettings, type ThemeChoice } from '../context/SettingsContext';
import { useSpeech } from '../context/SpeechContext';
import { useT } from '../i18n';
import type { LangCode } from '../i18n/types';
import { clearAll, exportAll, importAll, isEphemeral } from '../lib/storage';

/** A row of mutually exclusive choices, rendered as big tappable pills. */
function ChoiceRow<T extends string>({
  label,
  hint,
  value,
  options,
  onChange,
}: {
  label: string;
  hint?: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="mb-5">
      <p className="font-semibold">{label}</p>
      {hint ? (
        <p className="mb-2 text-sm leading-snug" style={{ color: 'var(--text-muted)' }}>
          {hint}
        </p>
      ) : null}
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={label}>
        {options.map((option) => {
          const active = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(option.value)}
              className="tap-target rounded-2xl px-4 py-2 font-semibold"
              style={
                active
                  ? { backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)' }
                  : { backgroundColor: 'var(--bg-sunken)', color: 'var(--text-muted)' }
              }
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Settings() {
  const t = useT();
  const { settings, update } = useSettings();
  const { capabilities, speak } = useSpeech();
  const { reload, resetAll } = useProgress();
  const fileInput = useRef<HTMLInputElement>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  /** Download the whole progress bundle as a JSON file. */
  const handleExport = () => {
    const bundle = exportAll();
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `svenska-tillsammans-${bundle.exportedAt.slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    // Give the browser a moment to start the download before revoking.
    window.setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  const handleImportFile = async (file: File) => {
    try {
      const text = await file.text();
      const ok = importAll(JSON.parse(text));
      if (ok) {
        reload();
        setMessage(t.settings.importSuccess);
      } else {
        setMessage(t.settings.importFail);
      }
    } catch {
      setMessage(t.settings.importFail);
    }
  };

  return (
    <AppShell title={t.settings.title} showBack>
      {message ? (
        <p
          role="status"
          aria-live="polite"
          className="mb-4 rounded-2xl p-3 text-center font-semibold"
          style={{ backgroundColor: 'var(--good-soft)', color: 'var(--good)' }}
        >
          {message}
        </p>
      ) : null}

      <Card className="mb-4">
        <ChoiceRow<LangCode>
          label={t.settings.language}
          value={settings.lang}
          options={[
            { value: 'fa', label: t.settings.languageFa },
            { value: 'sv', label: t.settings.languageSv },
          ]}
          onChange={(lang) => update({ lang })}
        />

        <ChoiceRow<ThemeChoice>
          label={t.settings.theme}
          value={settings.theme}
          options={[
            { value: 'auto', label: t.settings.themeAuto },
            { value: 'light', label: t.settings.themeLight },
            { value: 'dark', label: t.settings.themeDark },
          ]}
          onChange={(theme) => update({ theme })}
        />

        <ChoiceRow<'on' | 'off'>
          label={t.settings.animations}
          hint={t.settings.animationsHint}
          value={settings.animations ? 'on' : 'off'}
          options={[
            { value: 'on', label: t.settings.on },
            { value: 'off', label: t.settings.off },
          ]}
          onChange={(value) => update({ animations: value === 'on' })}
        />

        <div>
          <p className="font-semibold">{t.settings.speechRate}</p>
          <p className="mb-2 text-sm leading-snug" style={{ color: 'var(--text-muted)' }}>
            {t.settings.speechRateHint}
          </p>
          <input
            type="range"
            min={0.6}
            max={1.2}
            step={0.05}
            value={settings.speechRate}
            onChange={(event) => update({ speechRate: Number(event.target.value) })}
            aria-label={t.settings.speechRate}
            className="w-full"
            style={{ accentColor: 'var(--accent)', minHeight: 44 }}
          />
          <p className="text-center text-sm tabular-nums" style={{ color: 'var(--text-muted)' }}>
            {t.meta.num(settings.speechRate.toFixed(2))}×
          </p>
        </div>
      </Card>

      {/* Backup - localStorage can be cleared, so this matters. */}
      <Card className="mb-4">
        <h2 className="font-bold">{t.settings.dataTitle}</h2>
        <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {t.settings.dataHint}
        </p>
        {isEphemeral() ? (
          <p
            className="mt-3 rounded-xl p-3 text-sm"
            style={{ backgroundColor: 'var(--almost-soft)', color: 'var(--almost)' }}
          >
            {t.settings.storageEphemeral}
          </p>
        ) : null}
        <Button variant="secondary" className="mt-3 w-full" onClick={handleExport}>
          ⬇️ {t.settings.exportButton}
        </Button>
        <Button
          variant="secondary"
          className="mt-2 w-full"
          onClick={() => fileInput.current?.click()}
        >
          ⬆️ {t.settings.importButton}
        </Button>
        <input
          ref={fileInput}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void handleImportFile(file);
            event.target.value = '';
          }}
        />
      </Card>

      {/* What this phone can and cannot do. */}
      <Card className="mb-4">
        <h2 className="font-bold">{t.settings.deviceTitle}</h2>
        <ul className="mt-3 space-y-2 text-sm">
          <li>
            {capabilities.ttsSupported
              ? capabilities.swedishVoiceAvailable
                ? `✅ ${t.settings.voiceOk(capabilities.swedishVoiceName ?? '')}`
                : `⚠️ ${t.settings.voiceMissing}`
              : `⚠️ ${t.settings.ttsMissing}`}
          </li>
          <li>{capabilities.sttSupported ? `✅ ${t.settings.sttOk}` : `⚠️ ${t.settings.sttMissing}`}</li>
        </ul>
        {capabilities.ttsSupported ? (
          <>
            <Button
              variant="secondary"
              className="mt-3 w-full"
              onClick={() => speak(t.settings.testSoundText)}
            >
              🔊 {t.settings.testSound}
            </Button>
            <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {t.settings.testSoundHint}
            </p>
          </>
        ) : null}

        {!capabilities.swedishVoiceAvailable ? (
          <p className="mt-3 rounded-xl p-3 text-sm leading-relaxed" style={{ backgroundColor: 'var(--bg-sunken)' }}>
            {/iPad|iPhone|iPod/.test(navigator.userAgent)
              ? t.speech.noVoiceIos
              : t.speech.noVoiceAndroid}
          </p>
        ) : null}
      </Card>

      <Card className="mb-4">
        <h2 className="font-bold">{t.settings.installTitle}</h2>
        <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {t.settings.installBody}
        </p>
      </Card>

      <Card className="mb-4">
        <h2 className="font-bold">{t.settings.aboutTitle}</h2>
        <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {t.settings.aboutBody}
        </p>
      </Card>

      <Card>
        <h2 className="font-bold">{t.settings.resetTitle}</h2>
        {!confirmReset ? (
          <Button variant="quiet" className="mt-2 w-full" onClick={() => setConfirmReset(true)}>
            {t.settings.resetButton}
          </Button>
        ) : (
          <>
            <p className="mt-2 text-sm">{t.settings.resetConfirm}</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button variant="secondary" onClick={() => setConfirmReset(false)}>
                {t.common.cancel}
              </Button>
              <Button
                onClick={() => {
                  clearAll();
                  resetAll();
                  setConfirmReset(false);
                  setMessage(t.settings.resetDone);
                }}
              >
                {t.common.yes}
              </Button>
            </div>
          </>
        )}
      </Card>
    </AppShell>
  );
}
