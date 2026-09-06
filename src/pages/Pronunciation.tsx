import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Celebrate } from '../components/Celebrate';
import { MicButton } from '../components/MicButton';
import { ScoreFeedback } from '../components/ScoreFeedback';
import { SpeakButtons } from '../components/SpeakButtons';
import { PersianHint, SwedishText } from '../components/SwedishText';
import { Button, Card, Pill, ProgressBar, TileLink } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { useCanListen, useSpeech } from '../context/SpeechContext';
import { findSound, SOUND_DRILLS } from '../data/sounds';
import { useT } from '../i18n';
import { scorePronunciation, type PronunciationResult } from '../lib/scoring';

/** Grid of the seven sounds. */
export function PronunciationSounds() {
  const t = useT();
  const { progress } = useProgress();

  return (
    <AppShell title={t.pronunciation.title} subtitle={t.pronunciation.subtitle} showBack>
      <div className="grid grid-cols-2 gap-3">
        {SOUND_DRILLS.map((drill) => {
          const attempts = progress.soundAttempts[drill.id] ?? 0;
          return (
            <TileLink
              key={drill.id}
              to={`/uttal/${drill.id}`}
              icon={drill.icon}
              title={drill.label}
              subtitle={drill.fa}
              badge={attempts > 0 ? t.meta.num(attempts) : undefined}
            />
          );
        })}
      </div>
    </AppShell>
  );
}

/**
 * One sound drill.
 *
 * With a microphone: listen -> speak -> scored 0-100 with a Persian tip.
 * Without one (iOS Safari): the same words are practised by ear instead - the
 * app plays one of a minimal pair and she picks which one she heard. Same
 * learning goal, no dead buttons.
 */
function PronunciationDrillView({ soundId }: { soundId?: string }) {
  const t = useT();
  const drill = soundId ? findSound(soundId) : undefined;
  const canListen = useCanListen();
  const { speak, capabilities } = useSpeech();
  const { recordPronunciation } = useProgress();
  // The listen-and-choose fallback needs a Swedish voice to play. Without both
  // a microphone and a voice there is nothing to score, so the drill becomes a
  // reading exercise rather than a broken button.
  const canPlay = capabilities.ttsSupported && capabilities.swedishVoiceAvailable;

  const [index, setIndex] = useState(0);
  const [result, setResult] = useState<PronunciationResult | null>(null);
  const [transcript, setTranscript] = useState<string | null>(null);
  const [scores, setScores] = useState<number[]>([]);
  const [celebration, setCelebration] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);

  // Listening-only mode: which of the pair was played, and what she guessed.
  const [playedIsA, setPlayedIsA] = useState(true);
  const [choiceFeedback, setChoiceFeedback] = useState<'correct' | 'retry' | null>(null);

  const pairForIndex = useMemo(() => {
    if (!drill) return null;
    return drill.pairs[index % drill.pairs.length];
  }, [drill, index]);

  if (!drill) {
    return (
      <AppShell title={t.pronunciation.title} showBack>
        <p>{t.phrases.noResults}</p>
      </AppShell>
    );
  }

  const total = canListen ? drill.words.length : drill.pairs.length;
  const word = drill.words[Math.min(index, drill.words.length - 1)];

  const handleTranscript = (heard: string) => {
    const scored = scorePronunciation(heard, word.sv);
    setTranscript(heard);
    setResult(scored);
    setScores((prev) => [...prev, scored.score]);
    recordPronunciation(drill.id, scored.score);
    if (scored.band === 'good') setCelebration((n) => n + 1);
    else setTipIndex((i) => (i + 1) % drill.tipsFa.length);
  };

  const nextItem = () => {
    setResult(null);
    setTranscript(null);
    setChoiceFeedback(null);
    setPlayedIsA(Math.random() < 0.5);
    setIndex((i) => i + 1);
  };

  const handleChoice = (choseA: boolean) => {
    const correct = choseA === playedIsA;
    setChoiceFeedback(correct ? 'correct' : 'retry');
    const score = correct ? 100 : 40;
    if (correct) {
      setScores((prev) => [...prev, score]);
      recordPronunciation(drill.id, score);
      setCelebration((n) => n + 1);
    }
  };

  /* --------------------------------------------------------------- finish */
  if (index >= total) {
    const average =
      scores.length > 0 ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
    return (
      <AppShell title={drill.label} showBack>
        <Celebrate trigger={celebration + 1} />
        <Card className="text-center">
          <p className="text-5xl" aria-hidden="true">
            {drill.icon}
          </p>
          <h2 className="mt-3 text-2xl font-bold">{t.pronunciation.finishTitle}</h2>
          {scores.length > 0 ? (
            <p className="mt-2" style={{ color: 'var(--text-muted)' }}>
              {t.pronunciation.finishBody(average)}
            </p>
          ) : null}
          <Button
            className="mt-5 w-full"
            onClick={() => {
              setIndex(0);
              setScores([]);
              setResult(null);
              setChoiceFeedback(null);
            }}
          >
            {t.common.tryAgain}
          </Button>
        </Card>
      </AppShell>
    );
  }

  return (
    <AppShell
      title={drill.label}
      subtitle={t.common.counter(index + 1, total)}
      showBack
    >
      <Celebrate trigger={celebration} />

      <div className="mb-4">
        <ProgressBar value={index} max={total} label={t.a11y.progressBar} />
      </div>

      {/* What this sound is, and what usually goes wrong. */}
      <Card className="mb-4">
        <p className="leading-relaxed">{drill.fa}</p>
        <p
          className="mt-3 rounded-xl p-3 text-sm leading-relaxed"
          style={{ backgroundColor: 'var(--almost-soft)', color: 'var(--almost)' }}
        >
          <span className="font-bold">{t.pronunciation.commonMistake}: </span>
          {drill.mistakeFa}
        </p>
        <p
          className="mt-2 rounded-xl p-3 text-sm leading-relaxed"
          style={{ backgroundColor: 'var(--good-soft)', color: 'var(--good)' }}
        >
          <span className="font-bold">{t.pronunciation.howToSay}: </span>
          {drill.howToFa}
        </p>
      </Card>

      {canListen ? (
        /* ------------------------------------------------- speaking drill */
        <Card>
          <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
            {t.pronunciation.listenFirst}
          </p>
          <div className="mt-2 flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <SwedishText as="p" className="text-4xl font-bold leading-tight">
                {word.sv}
              </SwedishText>
              <p className="mt-1">{word.fa}</p>
              <PersianHint className="text-lg" >{word.fahint}</PersianHint>
            </div>
            <div className="shrink-0">
              <SpeakButtons text={word.sv} size="lg" />
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <p className="text-sm font-bold">{t.pronunciation.nowYouSay}</p>
            <MicButton onTranscript={handleTranscript} />
            {result ? (
              <>
                <ScoreFeedback
                  band={result.band}
                  score={result.score}
                  transcript={transcript ?? undefined}
                  tip={drill.tipsFa[tipIndex]}
                />
                <Button className="w-full" onClick={nextItem}>
                  {t.pronunciation.nextWord}
                </Button>
              </>
            ) : null}
          </div>
        </Card>
      ) : !canPlay ? (
        /* ------------------------ neither microphone nor a Swedish voice */
        <Card>
          <h2 className="font-bold">🔈 {t.speech.noVoiceTitle}</h2>
          <p className="mt-2 text-sm leading-relaxed">{t.speech.noVoiceBody}</p>
          <p
            className="mt-3 rounded-xl p-3 text-sm leading-relaxed"
            style={{ backgroundColor: 'var(--bg-sunken)' }}
          >
            {/iPad|iPhone|iPod/.test(navigator.userAgent)
              ? t.speech.noVoiceIos
              : t.speech.noVoiceAndroid}
          </p>
        </Card>
      ) : (
        /* ------------------------------------------ listening-only drill */
        <Card>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            {t.pronunciation.listenChoiceHint}
          </p>

          {pairForIndex ? (
            <>
              <Button
                className="mt-4 w-full"
                onClick={() => speak(playedIsA ? pairForIndex.a.sv : pairForIndex.b.sv)}
              >
                🔊 {t.common.listen}
              </Button>

              <p className="mt-5 text-sm font-bold">{t.pronunciation.listenChoicePrompt}</p>
              <div className="mt-2 grid grid-cols-2 gap-3">
                {[
                  { data: pairForIndex.a, isA: true },
                  { data: pairForIndex.b, isA: false },
                ].map(({ data, isA }) => (
                  <button
                    key={data.sv}
                    type="button"
                    onClick={() => handleChoice(isA)}
                    className="card tap-target p-4 text-center transition active:scale-[0.98]"
                  >
                    <SwedishText as="p" className="text-2xl font-bold">
                      {data.sv}
                    </SwedishText>
                    <p className="mt-1 text-sm">{data.fa}</p>
                    <PersianHint className="text-sm">{data.fahint}</PersianHint>
                  </button>
                ))}
              </div>

              {choiceFeedback ? (
                <div className="mt-4 space-y-3">
                  <div
                    role="status"
                    aria-live="polite"
                    className="animate-pop-in rounded-2xl p-4 text-center font-bold"
                    style={
                      choiceFeedback === 'correct'
                        ? { backgroundColor: 'var(--good-soft)', color: 'var(--good)' }
                        : { backgroundColor: 'var(--almost-soft)', color: 'var(--almost)' }
                    }
                  >
                    {choiceFeedback === 'correct'
                      ? t.pronunciation.correctChoice
                      : t.pronunciation.tryChoiceAgain}
                  </div>
                  <Button className="w-full" onClick={nextItem}>
                    {t.pronunciation.nextWord}
                  </Button>
                </div>
              ) : null}
            </>
          ) : null}
        </Card>
      )}

      {/* Minimal pairs - the reason the sound matters. */}
      <section className="mt-6">
        <h2 className="mb-1 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
          {t.pronunciation.minimalPairs}
        </h2>
        <p className="mb-3 text-sm" style={{ color: 'var(--text-muted)' }}>
          {t.pronunciation.minimalPairsHint}
        </p>
        <div className="space-y-3">
          {drill.pairs.map((pair) => (
            <Card key={`${pair.a.sv}-${pair.b.sv}`} className="!p-4">
              <div className="grid grid-cols-2 gap-3">
                {[pair.a, pair.b].map((item) => (
                  <div key={item.sv}>
                    <div className="flex items-center justify-between gap-2">
                      <SwedishText className="text-xl font-bold">{item.sv}</SwedishText>
                      <SpeakButtons text={item.sv} />
                    </div>
                    <p className="mt-1 text-sm">{item.fa}</p>
                    <PersianHint className="text-sm">{item.fahint}</PersianHint>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Every practice word, for browsing outside the drill. */}
      <section className="mt-6">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
          {t.pronunciation.exampleWords}
        </h2>
        <div className="flex flex-wrap gap-2">
          {drill.words.map((item) => (
            <span key={item.sv} className="inline-flex items-center gap-1">
              <Pill>
                <SwedishText>{item.sv}</SwedishText>
              </Pill>
            </span>
          ))}
        </div>
      </section>
    </AppShell>
  );
}

/** Public route component: see the comment inside. */
export function PronunciationDrill() {
  const { soundId } = useParams<{ soundId: string }>();
  // Remounting when the id changes resets every piece of state below.
  // React Router reuses the same component instance for two ids on the same
  // route, so without this a half-finished exercise leaks into the next one.
  return <PronunciationDrillView key={soundId ?? 'none'} soundId={soundId} />;
}
