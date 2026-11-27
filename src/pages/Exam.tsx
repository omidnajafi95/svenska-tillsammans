import { useEffect, useMemo, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Celebrate } from '../components/Celebrate';
import { SwedishText } from '../components/SwedishText';
import { Button, Card, Pill, ProgressBar } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { useSpeech } from '../context/SpeechContext';
import { GRAMMAR_RULES } from '../data/grammar';
import { COMPREHENSION_TEXTS } from '../data/texts';
import { ALL_WORDS } from '../data/words';
import { useT } from '../i18n';

/**
 * A full SFI-style run-through, assembled from the content already in the app:
 * one reading text, one listening text, grammar and vocabulary.
 *
 * The timer is deliberately soft. It exists so the pace feels like the real
 * thing, but running out never locks her out - the point is practice, and a
 * clock that punishes would work against everything else in this app.
 */

const EXAM_MINUTES = 45;
const GRAMMAR_QUESTIONS = 8;
const VOCAB_QUESTIONS = 8;

type Part = 'reading' | 'listening' | 'grammar' | 'vocabulary';

interface ExamQuestion {
  part: Part;
  /** Swedish prompt, or empty when the Persian one carries the question. */
  sv: string;
  fa: string;
  options: string[];
  answer: string;
  /** Text read aloud before answering, for the listening part. */
  audio?: string;
  /** The passage this question belongs to, shown once per group. */
  passage?: string[];
}

/** Fisher-Yates on a copy. */
function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pick<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

/** Build one paper. Fresh every time she starts. */
function buildExam(): ExamQuestion[] {
  const questions: ExamQuestion[] = [];

  const readingText = pick(COMPREHENSION_TEXTS.filter((t) => t.kind === 'reading'));
  for (const q of readingText.questions) {
    questions.push({
      part: 'reading',
      sv: q.sv,
      fa: q.fa,
      options: shuffle(q.options),
      answer: q.answer,
      passage: readingText.body,
    });
  }

  const listeningText = pick(COMPREHENSION_TEXTS.filter((t) => t.kind === 'listening'));
  for (const q of listeningText.questions) {
    questions.push({
      part: 'listening',
      sv: q.sv,
      fa: q.fa,
      options: shuffle(q.options),
      answer: q.answer,
      audio: listeningText.body.join(' '),
    });
  }

  // Grammar: only the multiple-choice drills, so the exam stays tappable.
  const grammarPool = GRAMMAR_RULES.flatMap((rule) =>
    rule.exercises
      .filter((e): e is Extract<typeof e, { kind: 'choice' }> => e.kind === 'choice')
      .map((e) => ({ rule, exercise: e })),
  );
  for (const { exercise } of shuffle(grammarPool).slice(0, GRAMMAR_QUESTIONS)) {
    questions.push({
      part: 'grammar',
      sv: exercise.sentence,
      fa: '',
      options: shuffle(exercise.options),
      answer: exercise.answer,
    });
  }

  // Vocabulary: show the Persian meaning, pick the Swedish word. Distractors
  // come from the same theme so the choice is real rather than obvious.
  const vocabPool = shuffle(ALL_WORDS).slice(0, VOCAB_QUESTIONS);
  for (const word of vocabPool) {
    const sameTheme = ALL_WORDS.filter((w) => w.theme === word.theme && w.id !== word.id);
    const pool = sameTheme.length >= 3 ? sameTheme : ALL_WORDS.filter((w) => w.id !== word.id);
    const distractors = shuffle(pool).slice(0, 3).map((w) => w.sv);
    questions.push({
      part: 'vocabulary',
      sv: '',
      fa: word.fa,
      options: shuffle([word.sv, ...distractors]),
      answer: word.sv,
    });
  }

  return questions;
}

export function Exam() {
  const t = useT();
  const { speak, speakingText, stopSpeaking, capabilities } = useSpeech();
  const { recordGrammar } = useProgress();

  const [paper, setPaper] = useState<ExamQuestion[] | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [finished, setFinished] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(EXAM_MINUTES * 60);
  const [celebration, setCelebration] = useState(0);

  // The clock runs while the paper is open, and simply reaches zero.
  useEffect(() => {
    if (!paper || finished) return;
    const timer = window.setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [paper, finished]);

  const partLabels: Record<Part, string> = useMemo(
    () => ({
      reading: t.exam.partReading,
      listening: t.exam.partListening,
      grammar: t.exam.partGrammar,
      vocabulary: t.exam.partVocabulary,
    }),
    [t],
  );

  /* ----------------------------------------------------------------- intro */
  if (!paper) {
    return (
      <AppShell title={t.exam.title} subtitle={t.exam.subtitle} showBack>
        <Card>
          <p className="text-5xl" aria-hidden="true">
            📝
          </p>
          <p className="mt-3 leading-relaxed">{t.exam.intro}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Pill tone="accent">{partLabels.reading}</Pill>
            <Pill tone="accent">{partLabels.listening}</Pill>
            <Pill tone="accent">{partLabels.grammar}</Pill>
            <Pill tone="accent">{partLabels.vocabulary}</Pill>
            <Pill>{t.texts.minutes(EXAM_MINUTES)}</Pill>
          </div>
          <Button
            className="mt-5 w-full text-lg"
            onClick={() => {
              setPaper(buildExam());
              setIndex(0);
              setAnswers({});
              setFinished(false);
              setSecondsLeft(EXAM_MINUTES * 60);
            }}
          >
            {t.exam.startExam}
          </Button>
        </Card>
      </AppShell>
    );
  }

  /* --------------------------------------------------------------- results */
  if (finished) {
    const byPart: Record<Part, { right: number; total: number }> = {
      reading: { right: 0, total: 0 },
      listening: { right: 0, total: 0 },
      grammar: { right: 0, total: 0 },
      vocabulary: { right: 0, total: 0 },
    };
    paper.forEach((question, i) => {
      byPart[question.part].total += 1;
      if (answers[i] === question.answer) byPart[question.part].right += 1;
    });

    const right = paper.filter((q, i) => answers[i] === q.answer).length;
    const score = Math.round((right / paper.length) * 100);
    const weakest = (Object.keys(byPart) as Part[])
      .filter((p) => byPart[p].total > 0 && byPart[p].right / byPart[p].total < 0.7)
      .map((p) => partLabels[p]);

    return (
      <AppShell title={t.exam.resultTitle} showBack>
        <Celebrate trigger={celebration + (score >= 70 ? 1 : 0)} />
        <Card className="mb-4 text-center">
          <p className="text-5xl" aria-hidden="true">
            {score >= 70 ? '🎉' : score >= 50 ? '💪' : '🌿'}
          </p>
          <p className="mt-3 text-3xl font-bold" style={{ color: 'var(--accent)' }}>
            {t.exam.totalScore(score)}
          </p>
          <p className="mt-1">
            {score >= 70 ? t.exam.passed : score >= 50 ? t.exam.almostThere : t.exam.keepGoing}
          </p>
          <div className="mt-4">
            <ProgressBar value={right} max={paper.length} label={t.a11y.progressBar} />
          </div>
        </Card>

        <Card className="mb-4">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
            {t.exam.perPart}
          </h2>
          <ul className="space-y-3">
            {(Object.keys(byPart) as Part[]).map((part) => {
              const { right: r, total } = byPart[part];
              if (total === 0) return null;
              return (
                <li key={part}>
                  <div className="mb-1 flex items-baseline justify-between">
                    <span className="font-semibold">{partLabels[part]}</span>
                    <span className="text-sm tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      {t.common.counter(r, total)}
                    </span>
                  </div>
                  <ProgressBar value={r} max={total} label={partLabels[part]} />
                </li>
              );
            })}
          </ul>
        </Card>

        {weakest.length > 0 ? (
          <Card className="mb-4">
            <h2 className="mb-2 font-bold">{t.exam.whatToPractise}</h2>
            <div className="flex flex-wrap gap-2">
              {weakest.map((label) => (
                <Pill key={label} tone="accent">
                  {label}
                </Pill>
              ))}
            </div>
          </Card>
        ) : null}

        <Button className="w-full text-lg" onClick={() => setPaper(null)}>
          {t.exam.retry}
        </Button>
      </AppShell>
    );
  }

  /* ------------------------------------------------------------ in the exam */
  const question = paper[index];
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const canPlay = capabilities.ttsSupported && capabilities.swedishVoiceAvailable;
  // The passage only needs showing once at the top of its group.
  const showPassage =
    question.passage && (index === 0 || paper[index - 1].part !== question.part);

  const answerAndAdvance = (option: string) => {
    setAnswers((prev) => ({ ...prev, [index]: option }));
    if (option === question.answer && question.part === 'grammar') {
      // Exam grammar answers still count as practice for the day.
      recordGrammar('exam', 100, 1);
    }
    if (index + 1 < paper.length) {
      window.setTimeout(() => setIndex((i) => i + 1), 220);
    } else {
      window.setTimeout(() => {
        setCelebration((n) => n + 1);
        setFinished(true);
      }, 220);
    }
  };

  return (
    <AppShell
      title={partLabels[question.part]}
      subtitle={t.exam.question(index + 1, paper.length)}
      showBack
      onBack={() => setPaper(null)}
    >
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <ProgressBar value={index} max={paper.length} label={t.a11y.progressBar} />
        </div>
        <span
          className="shrink-0 rounded-full px-3 py-1 text-sm font-bold tabular-nums"
          style={
            secondsLeft === 0
              ? { backgroundColor: 'var(--almost-soft)', color: 'var(--almost)' }
              : { backgroundColor: 'var(--bg-sunken)', color: 'var(--text-muted)' }
          }
        >
          {t.meta.num(minutes)}:{t.meta.num(String(seconds).padStart(2, '0'))}
        </span>
      </div>

      {secondsLeft === 0 ? (
        <p
          role="status"
          className="mb-4 rounded-2xl p-3 text-center text-sm"
          style={{ backgroundColor: 'var(--almost-soft)', color: 'var(--almost)' }}
        >
          {t.exam.timeUp}
        </p>
      ) : null}

      {showPassage ? (
        <Card className="mb-4">
          <div className="space-y-2">
            {question.passage?.map((paragraph, i) => (
              <SwedishText key={i} as="p" className="leading-relaxed">
                {paragraph}
              </SwedishText>
            ))}
          </div>
        </Card>
      ) : null}

      {question.audio ? (
        <Card className="mb-4">
          <p className="mb-2 text-sm" style={{ color: 'var(--text-muted)' }}>
            🎧 {t.exam.listenThenAnswer}
          </p>
          {canPlay ? (
            <Button
              className="w-full"
              onClick={() =>
                speakingText === question.audio ? stopSpeaking() : speak(question.audio!)
              }
            >
              {speakingText === question.audio ? '⏹' : '🔊'}{' '}
              {speakingText === question.audio ? t.common.stopSpeaking : t.texts.playText}
            </Button>
          ) : (
            // No Swedish voice: show the words instead of a dead button, so the
            // listening part becomes a reading part rather than a blank page.
            <div className="space-y-2">
              {question.audio.split('. ').map((sentence, i) => (
                <SwedishText key={i} as="p" className="leading-relaxed">
                  {sentence}
                </SwedishText>
              ))}
            </div>
          )}
        </Card>
      ) : null}

      <Card>
        {question.part === 'vocabulary' ? (
          <>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {t.exam.whichWord}
            </p>
            <p className="mt-1 text-2xl font-bold">{question.fa}</p>
          </>
        ) : (
          <>
            <SwedishText as="p" className="text-xl font-bold leading-snug">
              {question.sv}
            </SwedishText>
            {question.fa ? (
              <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                {question.fa}
              </p>
            ) : null}
          </>
        )}

        <div className="mt-4 grid gap-2">
          {question.options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => answerAndAdvance(option)}
              className="card tap-target px-4 py-3 text-start text-lg transition active:scale-[0.99]"
              style={
                answers[index] === option
                  ? { backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }
                  : undefined
              }
            >
              <SwedishText>{option}</SwedishText>
            </button>
          ))}
        </div>
      </Card>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Button
          variant="secondary"
          disabled={index === 0}
          onClick={() => setIndex((i) => Math.max(0, i - 1))}
        >
          {t.common.previous}
        </Button>
        {index + 1 < paper.length ? (
          <Button variant="secondary" onClick={() => setIndex((i) => i + 1)}>
            {t.common.next}
          </Button>
        ) : (
          <Button onClick={() => setFinished(true)}>{t.exam.finish}</Button>
        )}
      </div>
    </AppShell>
  );
}
