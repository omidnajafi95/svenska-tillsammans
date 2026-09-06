import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Celebrate } from '../components/Celebrate';
import { Flashcard } from '../components/Flashcard';
import { MicButton } from '../components/MicButton';
import { ScoreFeedback } from '../components/ScoreFeedback';
import { SpeakButtons } from '../components/SpeakButtons';
import { PersianHint, SwedishText } from '../components/SwedishText';
import { Button, Card, Pill, ProgressBar } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { useCanListen } from '../context/SpeechContext';
import { SOUND_DRILLS } from '../data/sounds';
import { ALL_WORDS } from '../data/words';
import type { SoundDrill } from '../data/types';
import { useT } from '../i18n';
import { scorePronunciation, type PronunciationResult } from '../lib/scoring';
import { selectDue, selectNew, type Grade } from '../lib/srs';

/** How the five-minute session is put together. */
const NEW_WORDS = 3;
const REVIEWS = 5;

/**
 * "Dagens pass" - the one guided five-minute session from the home screen.
 *
 * Three new words, five repetitions, one pronunciation exercise, then done.
 * Everything is picked once when the page mounts so the session has a fixed
 * length and a visible end.
 */
export function DailySession() {
  const t = useT();
  const navigate = useNavigate();
  const canListen = useCanListen();
  const { srs, today, gradeCard, introduceCard, recordPronunciation, markSessionDone } =
    useProgress();

  // Built once per visit - deliberately not reactive to `srs`, or the queue
  // would reshuffle itself after every grade.
  const plan = useMemo(() => {
    const due = selectDue(ALL_WORDS, srs, today).slice(0, REVIEWS);
    const fresh = selectNew(ALL_WORDS, srs).slice(0, NEW_WORDS);
    const drill = SOUND_DRILLS[Math.floor(Math.random() * SOUND_DRILLS.length)];
    const drillWord = drill.words[Math.floor(Math.random() * drill.words.length)];
    return { cards: [...fresh, ...due], drill, drillWord };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [step, setStep] = useState(0);
  const [celebration, setCelebration] = useState(0);
  const [result, setResult] = useState<PronunciationResult | null>(null);
  const [transcript, setTranscript] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const totalSteps = plan.cards.length + 1; // cards + one pronunciation drill

  const handleGrade = (grade: Grade) => {
    const card = plan.cards[step];
    introduceCard(card.id);
    gradeCard(card.id, grade);
    if (grade === 'easy') setCelebration((n) => n + 1);
    setStep((s) => s + 1);
  };

  const finish = () => {
    markSessionDone();
    setDone(true);
  };

  /* --------------------------------------------------------------- finish */
  if (done) {
    return (
      <AppShell showBack={false}>
        <Celebrate trigger={celebration + 1} />
        <Card className="text-center">
          <p className="text-6xl" aria-hidden="true">
            🌿
          </p>
          <h1 className="mt-4 text-2xl font-bold">{t.session.finishTitle}</h1>
          <p className="mt-2" style={{ color: 'var(--text-muted)' }}>
            {t.session.finishSubtitle}
          </p>
          <Button className="mt-6 w-full text-lg" onClick={() => navigate('/')}>
            {t.session.backHome}
          </Button>
          <Button variant="quiet" className="mt-2 w-full" onClick={() => navigate('/ordkort')}>
            {t.session.keepGoing}
          </Button>
        </Card>
      </AppShell>
    );
  }

  /* ------------------------------------------------- nothing to study yet */
  if (plan.cards.length === 0 && step === 0) {
    // Every word has been introduced and nothing is due - go straight to the
    // pronunciation step rather than showing an empty session.
    return (
      <PronunciationStep
        drill={plan.drill}
        word={plan.drillWord}
        canListen={canListen}
        onScore={(score) => recordPronunciation(plan.drill.id, score)}
        onDone={finish}
        stepLabel={t.common.counter(1, 1)}
        progress={{ value: 0, max: 1 }}
      />
    );
  }

  /* ------------------------------------------------------------ flashcards */
  if (step < plan.cards.length) {
    const card = plan.cards[step];
    const isNew = !srs[card.id];
    return (
      <AppShell
        title={t.session.title}
        subtitle={t.session.stepOf(step + 1, totalSteps)}
        showBack
        onBack={() => navigate('/')}
      >
        <Celebrate trigger={celebration} />
        <div className="mb-4">
          <ProgressBar value={step} max={totalSteps} label={t.a11y.progressBar} />
        </div>
        <div className="mb-3">
          <Pill tone={isNew ? 'accent' : 'neutral'}>
            {isNew ? t.session.stepNewWords : t.session.stepReview}
          </Pill>
        </div>
        <Flashcard word={card} onGrade={handleGrade} />
      </AppShell>
    );
  }

  /* --------------------------------------------------------- pronunciation */
  return (
    <PronunciationStep
      drill={plan.drill}
      word={plan.drillWord}
      canListen={canListen}
      onScore={(score) => {
        recordPronunciation(plan.drill.id, score);
        if (score >= 80) setCelebration((n) => n + 1);
      }}
      onDone={finish}
      stepLabel={t.session.stepOf(totalSteps, totalSteps)}
      progress={{ value: plan.cards.length, max: totalSteps }}
      result={result}
      setResult={setResult}
      transcript={transcript}
      setTranscript={setTranscript}
    />
  );
}

/**
 * The single pronunciation exercise that closes the session.
 * Falls back to "just listen and repeat" when the phone cannot record.
 */
function PronunciationStep({
  drill,
  word,
  canListen,
  onScore,
  onDone,
  stepLabel,
  progress,
  result,
  setResult,
  transcript,
  setTranscript,
}: {
  drill: SoundDrill;
  word: { sv: string; fa: string; fahint: string };
  canListen: boolean;
  onScore: (score: number) => void;
  onDone: () => void;
  stepLabel: string;
  progress: { value: number; max: number };
  result?: PronunciationResult | null;
  setResult?: (value: PronunciationResult | null) => void;
  transcript?: string | null;
  setTranscript?: (value: string | null) => void;
}) {
  const t = useT();
  const [localResult, setLocalResult] = useState<PronunciationResult | null>(null);
  const [localTranscript, setLocalTranscript] = useState<string | null>(null);

  const shownResult = result !== undefined ? result : localResult;
  const shownTranscript = transcript !== undefined ? transcript : localTranscript;

  const handleTranscript = (heard: string) => {
    const scored = scorePronunciation(heard, word.sv);
    (setResult ?? setLocalResult)(scored);
    (setTranscript ?? setLocalTranscript)(heard);
    onScore(scored.score);
  };

  return (
    <AppShell title={t.session.stepPronunciation} subtitle={stepLabel} showBack>
      <div className="mb-4">
        <ProgressBar value={progress.value} max={progress.max} label={t.a11y.progressBar} />
      </div>

      <Card>
        <div className="flex items-center gap-2">
          <span aria-hidden="true" className="text-2xl">
            {drill.icon}
          </span>
          <span className="font-bold">
            <SwedishText>{drill.label}</SwedishText>
          </span>
        </div>

        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <SwedishText as="p" className="text-4xl font-bold leading-tight">
              {word.sv}
            </SwedishText>
            <p className="mt-1">{word.fa}</p>
            <PersianHint className="text-lg">{word.fahint}</PersianHint>
          </div>
          <div className="shrink-0">
            <SpeakButtons text={word.sv} size="lg" />
          </div>
        </div>

        <p className="mt-4 rounded-xl p-3 text-sm leading-relaxed" style={{ backgroundColor: 'var(--bg-sunken)' }}>
          {drill.howToFa}
        </p>

        {canListen ? (
          <div className="mt-4 space-y-3">
            <MicButton onTranscript={handleTranscript} />
            {shownResult ? (
              <ScoreFeedback
                band={shownResult.band}
                score={shownResult.score}
                transcript={shownTranscript ?? undefined}
                tip={drill.tipsFa[0]}
              />
            ) : null}
          </div>
        ) : (
          <p className="mt-4 text-sm" style={{ color: 'var(--text-muted)' }}>
            {t.pronunciation.listenChoiceHint}
          </p>
        )}
      </Card>

      <Button className="mt-5 w-full text-lg" onClick={onDone}>
        {t.common.done}
      </Button>
    </AppShell>
  );
}
