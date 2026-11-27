import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Celebrate } from '../components/Celebrate';
import { SpeakButtons } from '../components/SpeakButtons';
import { SwedishText } from '../components/SwedishText';
import { Button, Card, Pill, ProgressBar } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { WRITING_EXERCISES, findWritingExercise, type WritingTask } from '../data/writing';
import { useT } from '../i18n';
import { load, save } from '../lib/storage';

/** All writing exercises. */
export function WritingList() {
  const t = useT();
  const { progress } = useProgress();

  return (
    <AppShell title={t.writing.title} subtitle={t.writing.subtitle} showBack>
      <div className="space-y-2">
        {WRITING_EXERCISES.map((exercise) => (
          <Link
            key={exercise.id}
            to={`/skriva/${exercise.id}`}
            className="card flex items-center gap-3 p-4 no-underline transition active:scale-[0.99]"
            style={{ color: 'var(--text)' }}
          >
            <span aria-hidden="true" className="text-2xl">
              {exercise.icon}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold leading-tight">{exercise.titleFa}</span>
              <SwedishText as="span" className="block text-sm">
                {exercise.title}
              </SwedishText>
              <span className="mt-1 block text-xs" style={{ color: 'var(--text-muted)' }}>
                Kurs {exercise.level}
              </span>
            </span>
            {progress.textsCompleted.includes(exercise.id) ? (
              <Pill tone="good">{t.texts.done}</Pill>
            ) : null}
          </Link>
        ))}
      </div>
    </AppShell>
  );
}

function WritingExerciseView({ exerciseId }: { exerciseId?: string }) {
  const t = useT();
  const exercise = exerciseId ? findWritingExercise(exerciseId) : undefined;
  const { markTextCompleted } = useProgress();
  const [index, setIndex] = useState(0);
  const [celebration, setCelebration] = useState(0);

  if (!exercise) {
    return (
      <AppShell title={t.writing.title} showBack>
        <p>{t.phrases.noResults}</p>
      </AppShell>
    );
  }

  if (index >= exercise.tasks.length) {
    return (
      <AppShell title={exercise.titleFa} showBack>
        <Celebrate trigger={celebration + 1} />
        <Card className="text-center">
          <p className="text-5xl" aria-hidden="true">
            ✍️
          </p>
          <h2 className="mt-3 text-2xl font-bold">{t.writing.finishTitle}</h2>
          <p className="mt-2" style={{ color: 'var(--text-muted)' }}>
            {t.writing.finishBody}
          </p>
          <Button className="mt-5 w-full" onClick={() => setIndex(0)}>
            {t.common.tryAgain}
          </Button>
        </Card>
      </AppShell>
    );
  }

  const task = exercise.tasks[index];
  const advance = () => {
    if (index + 1 >= exercise.tasks.length) markTextCompleted(exercise.id);
    setIndex((i) => i + 1);
  };

  return (
    <AppShell
      title={exercise.titleFa}
      subtitle={t.writing.taskOf(index + 1, exercise.tasks.length)}
      showBack
    >
      <Celebrate trigger={celebration} />
      <div className="mb-4">
        <ProgressBar value={index} max={exercise.tasks.length} label={t.a11y.progressBar} />
      </div>

      {index === 0 ? (
        <Card className="mb-4">
          <p className="leading-relaxed">{exercise.introFa}</p>
        </Card>
      ) : null}

      <TaskView
        key={`${exercise.id}-${index}`}
        task={task}
        exerciseId={exercise.id}
        onDone={(perfect) => {
          if (perfect) setCelebration((n) => n + 1);
          advance();
        }}
      />
    </AppShell>
  );
}

function TaskView({
  task,
  exerciseId,
  onDone,
}: {
  task: WritingTask;
  exerciseId: string;
  onDone: (perfect: boolean) => void;
}) {
  if (task.kind === 'gapfill') return <GapFill task={task} onDone={onDone} />;
  if (task.kind === 'order') return <OrderTaskView task={task} onDone={onDone} />;
  return <Guided task={task} exerciseId={exerciseId} onDone={onDone} />;
}

/* -------------------------------------------------------------------------- */

function GapFill({
  task,
  onDone,
}: {
  task: Extract<WritingTask, { kind: 'gapfill' }>;
  onDone: (perfect: boolean) => void;
}) {
  const t = useT();
  const [picked, setPicked] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);

  // Blanks are numbered across the whole letter, left to right.
  let blankCounter = -1;
  const total = task.blanks.length;
  const rightCount = task.blanks.filter((b, i) => picked[i] === b.answer).length;
  const allPicked = task.blanks.every((_, i) => picked[i] !== undefined);

  return (
    <>
      <Card className="mb-4">
        <p className="mb-3 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
          {t.writing.fillBlanks}
        </p>
        <div className="space-y-3">
          {task.body.map((paragraph, pi) => {
            const parts = paragraph.split('___');
            return (
              <p key={pi} className="text-lg leading-relaxed">
                {parts.map((part, si) => {
                  const isLast = si === parts.length - 1;
                  if (isLast) return <SwedishText key={si}>{part}</SwedishText>;
                  blankCounter += 1;
                  const at = blankCounter;
                  return (
                    <span key={si}>
                      <SwedishText>{part}</SwedishText>
                      <span
                        className="mx-1 inline-block min-w-[80px] rounded-lg px-2 text-center font-bold"
                        style={{
                          backgroundColor: checked
                            ? picked[at] === task.blanks[at].answer
                              ? 'var(--good-soft)'
                              : 'var(--almost-soft)'
                            : 'var(--bg-sunken)',
                          color: checked
                            ? picked[at] === task.blanks[at].answer
                              ? 'var(--good)'
                              : 'var(--almost)'
                            : 'var(--accent)',
                        }}
                      >
                        <SwedishText>{picked[at] ?? '___'}</SwedishText>
                      </span>
                    </span>
                  );
                })}
              </p>
            );
          })}
        </div>
      </Card>

      <div className="space-y-4">
        {task.blanks.map((blank, i) => (
          <Card key={i}>
            <p className="mb-2 text-sm font-bold" style={{ color: 'var(--text-muted)' }}>
              {t.common.counter(i + 1, total)}
            </p>
            <div className="grid gap-2">
              {blank.options.map((option) => {
                const isPicked = picked[i] === option;
                const isAnswer = option === blank.answer;
                const style = checked
                  ? isAnswer
                    ? { backgroundColor: 'var(--good-soft)', color: 'var(--good)' }
                    : isPicked
                      ? { backgroundColor: 'var(--almost-soft)', color: 'var(--almost)' }
                      : undefined
                  : isPicked
                    ? { backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }
                    : undefined;
                return (
                  <button
                    key={option}
                    type="button"
                    disabled={checked}
                    onClick={() => setPicked((prev) => ({ ...prev, [i]: option }))}
                    className="card tap-target px-4 py-3 text-start font-semibold transition active:scale-[0.99]"
                    style={style}
                  >
                    <SwedishText>{option}</SwedishText>
                  </button>
                );
              })}
            </div>
            {checked ? (
              <p className="mt-2 text-sm leading-relaxed">{blank.explainFa}</p>
            ) : null}
          </Card>
        ))}
      </div>

      {!checked ? (
        <Button className="mt-5 w-full text-lg" disabled={!allPicked} onClick={() => setChecked(true)}>
          {t.writing.checkAnswer}
        </Button>
      ) : (
        <Button className="mt-5 w-full text-lg" onClick={() => onDone(rightCount === total)}>
          {t.writing.next}
        </Button>
      )}
    </>
  );
}

/* -------------------------------------------------------------------------- */

function OrderTaskView({
  task,
  onDone,
}: {
  task: Extract<WritingTask, { kind: 'order' }>;
  onDone: (perfect: boolean) => void;
}) {
  const t = useT();
  const [built, setBuilt] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  const shuffled = useMemo(() => {
    const words = [...task.answer];
    for (let i = words.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [words[i], words[j]] = [words[j], words[i]];
    }
    if (words.join(' ') === task.answer.join(' ') && words.length > 1) {
      [words[0], words[1]] = [words[1], words[0]];
    }
    return words;
  }, [task]);

  const remaining = useMemo(() => {
    const pool = [...shuffled];
    for (const word of built) {
      const at = pool.indexOf(word);
      if (at >= 0) pool.splice(at, 1);
    }
    return pool;
  }, [shuffled, built]);

  const correct = built.join(' ') === task.answer.join(' ');

  return (
    <Card>
      <p>{task.promptFa}</p>
      <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
        {task.fa}
      </p>

      <div className="mt-3 min-h-[60px] rounded-2xl p-3" style={{ backgroundColor: 'var(--bg-sunken)' }} dir="ltr">
        <div className="flex flex-wrap gap-2">
          {built.map((word, i) => (
            <button
              key={`${word}-${i}`}
              type="button"
              disabled={checked}
              onClick={() => setBuilt((prev) => prev.filter((_, index) => index !== i))}
              className="tap-target rounded-xl px-3 py-2 font-semibold"
              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
            >
              <SwedishText>{word}</SwedishText>
            </button>
          ))}
        </div>
      </div>

      {!checked ? (
        <>
          <div className="mt-3 flex flex-wrap gap-2" dir="ltr">
            {remaining.map((word, i) => (
              <button
                key={`${word}-${i}`}
                type="button"
                onClick={() => setBuilt((prev) => [...prev, word])}
                className="card tap-target px-3 py-2 font-semibold"
              >
                <SwedishText>{word}</SwedishText>
              </button>
            ))}
          </div>
          <Button
            className="mt-4 w-full"
            disabled={built.length !== task.answer.length}
            onClick={() => setChecked(true)}
          >
            {t.writing.checkAnswer}
          </Button>
        </>
      ) : (
        <>
          <div
            role="status"
            aria-live="polite"
            className="mt-4 animate-pop-in rounded-2xl p-4"
            style={
              correct
                ? { backgroundColor: 'var(--good-soft)', color: 'var(--good)' }
                : { backgroundColor: 'var(--almost-soft)', color: 'var(--almost)' }
            }
          >
            <p className="font-bold">{correct ? t.grammar.correct : t.grammar.notQuite}</p>
            {!correct ? (
              <p className="mt-2 text-sm">
                {t.grammar.correctAnswer}:{' '}
                <SwedishText className="font-bold">{task.answer.join(' ')}</SwedishText>
              </p>
            ) : null}
            <p className="mt-2 text-sm leading-relaxed">{task.explainFa}</p>
          </div>
          <Button className="mt-4 w-full" onClick={() => onDone(correct)}>
            {t.writing.next}
          </Button>
        </>
      )}
    </Card>
  );
}

/* -------------------------------------------------------------------------- */

/**
 * Free writing. Nothing here pretends to grade her text - it gives her the
 * task, the checklist an examiner uses, and a model answer to compare against
 * once she has written her own. The draft is kept on the phone so a half
 * finished text survives closing the app.
 */
function Guided({
  task,
  exerciseId,
  onDone,
}: {
  task: Extract<WritingTask, { kind: 'guided' }>;
  exerciseId: string;
  onDone: (perfect: boolean) => void;
}) {
  const t = useT();
  const storageKey = `writing:${exerciseId}`;
  const [text, setText] = useState<string>(() => load<string>(storageKey, ''));
  const [showModel, setShowModel] = useState(false);
  const [ticked, setTicked] = useState<Record<number, boolean>>({});

  // Persist the draft, debounced - she may be writing on a bus.
  useEffect(() => {
    const timer = window.setTimeout(() => save(storageKey, text), 400);
    return () => window.clearTimeout(timer);
  }, [storageKey, text]);

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const longEnough = wordCount >= task.minWords;

  return (
    <>
      <Card className="mb-4">
        <p className="leading-relaxed">{task.promptFa}</p>
        <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
          {t.writing.needWords(task.minWords)}
        </p>
      </Card>

      <Card className="mb-4">
        <label className="block">
          <span className="sr-only">{t.writing.writeHere}</span>
          <textarea
            lang="sv"
            dir="ltr"
            rows={8}
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder={t.writing.writeHere}
            className="w-full rounded-2xl border p-3 text-lg leading-relaxed"
            style={{
              backgroundColor: 'var(--bg-sunken)',
              borderColor: 'var(--border)',
              color: 'var(--text)',
            }}
          />
        </label>
        <div className="mt-2 flex items-center justify-between text-sm">
          <span style={{ color: longEnough ? 'var(--good)' : 'var(--text-muted)' }}>
            {longEnough ? t.writing.enough : t.writing.words(wordCount)}
          </span>
          <span style={{ color: 'var(--text-muted)' }}>{t.writing.saved}</span>
        </div>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-1 font-bold">{t.writing.usefulPhrases}</h2>
        <ul className="mt-2 space-y-2">
          {task.phrasesSv.map((phrase) => (
            <li key={phrase} className="flex items-center justify-between gap-2">
              <SwedishText className="font-semibold">{phrase}</SwedishText>
              <SpeakButtons text={phrase} />
            </li>
          ))}
        </ul>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-2 font-bold">{t.writing.checklist}</h2>
        <ul className="space-y-2">
          {task.checklistFa.map((item, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => setTicked((prev) => ({ ...prev, [i]: !prev[i] }))}
                aria-pressed={!!ticked[i]}
                className="tap-target flex w-full items-start gap-3 rounded-xl p-2 text-start"
                style={ticked[i] ? { backgroundColor: 'var(--good-soft)', color: 'var(--good)' } : undefined}
              >
                <span aria-hidden="true" className="text-xl leading-none">
                  {ticked[i] ? '☑️' : '⬜'}
                </span>
                <span className="leading-snug">{item}</span>
              </button>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="mb-4">
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {t.writing.modelHint}
        </p>
        <Button
          variant="secondary"
          className="mt-3 w-full"
          disabled={!longEnough && !showModel}
          onClick={() => setShowModel((v) => !v)}
        >
          {showModel ? t.writing.hideModel : t.writing.showModel}
        </Button>

        {showModel ? (
          <div className="mt-4 animate-fade-up">
            <h2 className="mb-2 font-bold">{t.writing.modelAnswer}</h2>
            <div className="space-y-3">
              {task.modelSv.map((paragraph, i) => (
                <div key={i} className="rounded-xl p-3" style={{ backgroundColor: 'var(--bg-sunken)' }}>
                  <div className="flex items-start justify-between gap-2">
                    <SwedishText as="p" className="min-w-0 flex-1 leading-relaxed">
                      {paragraph}
                    </SwedishText>
                    <div className="shrink-0">
                      <SpeakButtons text={paragraph} />
                    </div>
                  </div>
                  <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                    {task.modelFa[i]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </Card>

      <Button className="w-full text-lg" onClick={() => onDone(longEnough)}>
        {t.writing.finish}
      </Button>
    </>
  );
}

/** Public route component - remounts when the exercise id changes. */
export function WritingExercisePage() {
  const { exerciseId } = useParams<{ exerciseId: string }>();
  return <WritingExerciseView key={exerciseId ?? 'none'} exerciseId={exerciseId} />;
}
