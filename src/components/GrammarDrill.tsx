import { useEffect, useMemo, useState } from 'react';
import { useT } from '../i18n';
import type { GrammarExercise } from '../data/grammar/types';
import { normalizeSwedish } from '../lib/levenshtein';
import { SwedishText } from './SwedishText';
import { Button } from './ui';

/**
 * One grammar exercise, self-correcting.
 *
 * Three formats, chosen to drill what SFI actually marks:
 *  - choice     the right form of a word
 *  - wordorder  V2 and BIFF, which is where word order goes wrong
 *  - transform  producing a form rather than recognising it
 *
 * The explanation is always shown after answering - including when she got it
 * right, because knowing *why* is the point.
 */
export function GrammarDrill({
  exercise,
  onAnswered,
}: {
  exercise: GrammarExercise;
  /** Called once, with whether the first attempt was correct. */
  onAnswered: (correct: boolean) => void;
}) {
  const t = useT();
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);

  // Reset whenever a new exercise arrives.
  const exerciseKey = JSON.stringify(exercise);
  useEffect(() => {
    setChecked(false);
    setCorrect(false);
  }, [exerciseKey]);

  const finish = (isCorrect: boolean) => {
    if (checked) return;
    setCorrect(isCorrect);
    setChecked(true);
    onAnswered(isCorrect);
  };

  return (
    <div className="space-y-4">
      {exercise.kind === 'choice' ? (
        <ChoiceDrill exercise={exercise} checked={checked} onAnswer={finish} />
      ) : exercise.kind === 'wordorder' ? (
        <WordOrderDrill exercise={exercise} checked={checked} onAnswer={finish} />
      ) : (
        <TransformDrill exercise={exercise} checked={checked} onAnswer={finish} />
      )}

      {checked ? (
        <div
          role="status"
          aria-live="polite"
          className="animate-pop-in rounded-2xl p-4"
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
              <SwedishText className="font-bold">{expectedAnswer(exercise)}</SwedishText>
            </p>
          ) : null}

          <p className="mt-2 text-sm leading-relaxed">{exercise.explainFa}</p>
        </div>
      ) : null}
    </div>
  );
}

/** The model answer, used in the feedback box. */
function expectedAnswer(exercise: GrammarExercise): string {
  if (exercise.kind === 'choice') return exercise.answer;
  if (exercise.kind === 'wordorder') return exercise.answer.join(' ');
  return exercise.answers[0];
}

/* -------------------------------------------------------------------------- */

function ChoiceDrill({
  exercise,
  checked,
  onAnswer,
}: {
  exercise: Extract<GrammarExercise, { kind: 'choice' }>;
  checked: boolean;
  onAnswer: (correct: boolean) => void;
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const [before, after] = exercise.sentence.split('___');

  return (
    <div>
      <p className="text-xl leading-relaxed">
        <SwedishText>{before}</SwedishText>
        <span
          className="mx-1 inline-block min-w-[72px] rounded-lg px-2 text-center font-bold"
          style={{ backgroundColor: 'var(--bg-sunken)', color: 'var(--accent)' }}
        >
          <SwedishText>{picked ?? '___'}</SwedishText>
        </span>
        <SwedishText>{after}</SwedishText>
      </p>

      <div className="mt-4 grid gap-2">
        {exercise.options.map((option) => {
          const isPicked = picked === option;
          const isAnswer = option === exercise.answer;
          // After checking, mark the right answer green and a wrong pick amber.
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
              onClick={() => {
                setPicked(option);
                onAnswer(option === exercise.answer);
              }}
              className="card tap-target px-4 py-3 text-start text-lg font-semibold transition active:scale-[0.99]"
              style={style}
            >
              <SwedishText>{option}</SwedishText>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function WordOrderDrill({
  exercise,
  checked,
  onAnswer,
}: {
  exercise: Extract<GrammarExercise, { kind: 'wordorder' }>;
  checked: boolean;
  onAnswer: (correct: boolean) => void;
}) {
  const t = useT();
  const [built, setBuilt] = useState<string[]>([]);

  // Shuffle once per exercise, deterministically enough to feel random but
  // stable across re-renders so chips do not jump while she is tapping.
  const shuffled = useMemo(() => {
    const words = [...exercise.answer];
    for (let i = words.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [words[i], words[j]] = [words[j], words[i]];
    }
    // A shuffle that happens to produce the answer would give it away.
    if (words.join(' ') === exercise.answer.join(' ') && words.length > 1) {
      [words[0], words[1]] = [words[1], words[0]];
    }
    return words;
  }, [exercise]);

  useEffect(() => setBuilt([]), [exercise]);

  const remaining = useMemo(() => {
    const pool = [...shuffled];
    for (const word of built) {
      const index = pool.indexOf(word);
      if (index >= 0) pool.splice(index, 1);
    }
    return pool;
  }, [shuffled, built]);

  const complete = built.length === exercise.answer.length;

  return (
    <div>
      <p className="mb-1">{exercise.promptFa}</p>
      <p className="mb-3 text-sm" style={{ color: 'var(--text-muted)' }}>
        {exercise.fa}
      </p>

      {/* What she has built so far */}
      <div
        className="min-h-[64px] rounded-2xl p-3"
        style={{ backgroundColor: 'var(--bg-sunken)' }}
        dir="ltr"
      >
        {built.length === 0 ? (
          <p className="text-center text-sm" style={{ color: 'var(--text-muted)' }} dir="rtl">
            {t.grammar.tapWordsHint}
          </p>
        ) : (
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
        )}
      </div>

      {/* The pool left to place */}
      {remaining.length > 0 && !checked ? (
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
      ) : null}

      {!checked ? (
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Button variant="secondary" onClick={() => setBuilt([])} disabled={built.length === 0}>
            {t.grammar.clearAnswer}
          </Button>
          <Button
            disabled={!complete}
            onClick={() => onAnswer(built.join(' ') === exercise.answer.join(' '))}
          >
            {t.grammar.checkAnswer}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

/* -------------------------------------------------------------------------- */

function TransformDrill({
  exercise,
  checked,
  onAnswer,
}: {
  exercise: Extract<GrammarExercise, { kind: 'transform' }>;
  checked: boolean;
  onAnswer: (correct: boolean) => void;
}) {
  const t = useT();
  const [value, setValue] = useState('');

  useEffect(() => setValue(''), [exercise]);

  const check = () => {
    // Forgiving: casing, punctuation and stray spaces never cost a point.
    const given = normalizeSwedish(value);
    onAnswer(exercise.answers.some((answer) => normalizeSwedish(answer) === given));
  };

  return (
    <div>
      <p className="mb-2">{exercise.promptFa}</p>
      <p
        className="mb-3 rounded-xl p-3 text-lg font-semibold"
        style={{ backgroundColor: 'var(--bg-sunken)' }}
      >
        <SwedishText>{exercise.from}</SwedishText>
      </p>

      <label className="block">
        <span className="sr-only">{t.grammar.typeAnswerHint}</span>
        <input
          type="text"
          lang="sv"
          dir="ltr"
          value={value}
          disabled={checked}
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && value.trim() && !checked) check();
          }}
          placeholder={t.grammar.typeAnswerHint}
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          className="w-full rounded-2xl border px-4 py-3 text-lg"
          style={{
            backgroundColor: 'var(--bg-raised)',
            borderColor: 'var(--border)',
            color: 'var(--text)',
            minHeight: 52,
          }}
        />
      </label>

      {!checked ? (
        <Button className="mt-3 w-full" disabled={!value.trim()} onClick={check}>
          {t.grammar.checkAnswer}
        </Button>
      ) : null}
    </div>
  );
}
