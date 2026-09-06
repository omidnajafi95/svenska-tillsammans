import { useEffect, useState } from 'react';
import { useT } from '../i18n';
import type { Word } from '../data/types';
import type { Grade } from '../lib/srs';
import { SpeakButtons } from './SpeakButtons';
import { PersianHint, SwedishText } from './SwedishText';
import { Button } from './ui';

/**
 * One flashcard: Swedish on the front, everything else on the back.
 *
 * The grade buttons only appear once the card has been flipped - grading a
 * card you have not looked at would corrupt the schedule.
 */
export function Flashcard({
  word,
  onGrade,
}: {
  word: Word;
  onGrade: (grade: Grade) => void;
}) {
  const t = useT();
  const [flipped, setFlipped] = useState(false);

  // A new word means a fresh, unflipped card.
  useEffect(() => setFlipped(false), [word.id]);

  const bodyId = `flashcard-body-${word.id}`;

  return (
    <div className="space-y-4">
      {/*
        The card is a plain div, not a button: it contains the speaker buttons,
        and a button inside a button is invalid HTML. Tapping the card is a
        touch convenience; the keyboard-accessible control is the full-width
        flip button underneath, which is always present.
      */}
      <div
        onClick={() => setFlipped((f) => !f)}
        className="card animate-pop-in w-full cursor-pointer p-6 text-start transition active:scale-[0.99]"
        style={{ minHeight: 260 }}
      >
        <div className="flex min-h-[60px] items-start justify-between gap-3">
          <SwedishText as="p" className="min-w-0 flex-1 text-4xl font-bold leading-tight">
            {word.sv}
          </SwedishText>
          {/* The speaker must not flip the card, so it stops the click here. */}
          <div
            className="shrink-0"
            onClick={(event) => event.stopPropagation()}
            role="presentation"
          >
            <SpeakButtons text={word.sv} size="lg" />
          </div>
        </div>

        {!flipped ? (
          <p className="mt-8 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
            👆 {t.flashcards.tapToFlip}
          </p>
        ) : (
          <div id={bodyId} className="mt-5 animate-fade-up space-y-4">
            <p className="text-2xl font-bold">{word.fa}</p>

            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              <span className="font-bold">{t.phrases.pronunciationHelp}: </span>
              <PersianHint className="text-lg">{word.fahint}</PersianHint>
              <span className="mx-2">·</span>
              <SwedishText>{word.pos}</SwedishText>
            </p>

            <div className="rounded-xl p-3" style={{ backgroundColor: 'var(--bg-sunken)' }}>
              <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                {t.flashcards.example}
              </p>
              <div className="mt-1 flex items-start justify-between gap-2">
                <SwedishText as="p" className="min-w-0 flex-1 text-lg font-semibold leading-snug">
                  {word.exampleSv}
                </SwedishText>
                <div
                  className="shrink-0"
                  onClick={(event) => event.stopPropagation()}
                  role="presentation"
                >
                  <SpeakButtons text={word.exampleSv} />
                </div>
              </div>
              <p className="mt-1 text-sm">{word.exampleFa}</p>
            </div>
          </div>
        )}
      </div>

      {flipped ? (
        <div className="grid grid-cols-3 gap-2">
          <Button
            variant="secondary"
            onClick={() => onGrade('hard')}
            className="flex-col !gap-0.5 !px-2 text-sm"
          >
            <span aria-hidden="true" className="text-xl">
              😕
            </span>
            {t.flashcards.hard}
          </Button>
          <Button
            variant="secondary"
            onClick={() => onGrade('ok')}
            className="flex-col !gap-0.5 !px-2 text-sm"
          >
            <span aria-hidden="true" className="text-xl">
              🙂
            </span>
            {t.flashcards.ok}
          </Button>
          <Button
            variant="secondary"
            onClick={() => onGrade('easy')}
            className="flex-col !gap-0.5 !px-2 text-sm"
            style={{ backgroundColor: 'var(--good-soft)', color: 'var(--good)', borderColor: 'transparent' }}
          >
            <span aria-hidden="true" className="text-xl">
              😄
            </span>
            {t.flashcards.easy}
          </Button>
        </div>
      ) : null}

      {/* The keyboard-accessible flip control, always present. */}
      <Button
        variant={flipped ? 'quiet' : 'secondary'}
        className="w-full"
        aria-expanded={flipped}
        aria-controls={bodyId}
        onClick={() => setFlipped((f) => !f)}
      >
        {flipped ? t.a11y.flipCard : t.common.showAnswer}
      </Button>
    </div>
  );
}
