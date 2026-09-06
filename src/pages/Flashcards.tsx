import { useMemo, useState } from 'react';
import { AppShell } from '../components/AppShell';
import { Celebrate } from '../components/Celebrate';
import { Flashcard } from '../components/Flashcard';
import { Button, Card, Pill, ProgressBar } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { ALL_WORDS, WORD_THEMES } from '../data/words';
import type { WordTheme } from '../data/types';
import { useLang, useT } from '../i18n';
import { buildQueue, summarizeDeck, type Grade } from '../lib/srs';

/**
 * Flashcards driven by the simplified SM-2 scheduler.
 *
 * The queue is built once when a session starts (due cards first, then a few
 * new ones) and then worked through. Rebuilding it on every grade would make
 * cards reappear mid-session, which is confusing.
 */
export function Flashcards() {
  const t = useT();
  const lang = useLang();
  const { srs, today, gradeCard, introduceCard } = useProgress();

  const [theme, setTheme] = useState<WordTheme | 'all'>('all');
  const [queue, setQueue] = useState<string[] | null>(null);
  const [index, setIndex] = useState(0);
  const [celebration, setCelebration] = useState(0);

  const deck = useMemo(
    () => (theme === 'all' ? ALL_WORDS : ALL_WORDS.filter((w) => w.theme === theme)),
    [theme],
  );

  const summary = useMemo(() => summarizeDeck(deck, srs, today), [deck, srs, today]);

  const startSession = () => {
    const cards = buildQueue(deck, srs, { maxDue: 20, newCount: 5, today });
    // Make sure every card in the queue has a scheduling state from the start.
    cards.forEach((card) => introduceCard(card.id));
    setQueue(cards.map((card) => card.id));
    setIndex(0);
  };

  const handleGrade = (grade: Grade) => {
    if (!queue) return;
    gradeCard(queue[index], grade);
    if (grade === 'easy') setCelebration((n) => n + 1);
    setIndex((i) => i + 1);
  };

  /* ---------------------------------------------------------------- start */
  if (queue === null) {
    return (
      <AppShell title={t.flashcards.title} subtitle={t.flashcards.subtitle} showBack>
        <Card className="mb-4">
          <div className="flex flex-wrap gap-2">
            <Pill tone="accent">
              {t.flashcards.dueToday}: {t.meta.num(summary.dueToday)}
            </Pill>
            <Pill>
              {t.flashcards.introduced}: {t.meta.num(summary.introduced)}
            </Pill>
            <Pill tone="good">
              {t.flashcards.mastered}: {t.meta.num(summary.mastered)}
            </Pill>
          </div>
          <div className="mt-4">
            <ProgressBar
              value={summary.introduced}
              max={summary.total}
              label={t.a11y.progressBar}
            />
            <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
              {t.common.counter(summary.introduced, summary.total)}
            </p>
          </div>
        </Card>

        <section className="mb-4">
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
            {t.flashcards.chooseTheme}
          </h2>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setTheme('all')}
              className="tap-target rounded-full px-4 py-2 text-sm font-semibold"
              style={
                theme === 'all'
                  ? { backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)' }
                  : { backgroundColor: 'var(--bg-sunken)', color: 'var(--text-muted)' }
              }
            >
              {t.flashcards.allThemes}
            </button>
            {WORD_THEMES.map((info) => (
              <button
                key={info.id}
                type="button"
                onClick={() => setTheme(info.id)}
                className="tap-target rounded-full px-4 py-2 text-sm font-semibold"
                style={
                  theme === info.id
                    ? { backgroundColor: 'var(--accent)', color: 'var(--accent-contrast)' }
                    : { backgroundColor: 'var(--bg-sunken)', color: 'var(--text-muted)' }
                }
              >
                <span aria-hidden="true">{info.icon}</span>{' '}
                {lang === 'fa' ? info.fa : info.sv}
              </button>
            ))}
          </div>
        </section>

        <Button className="w-full text-lg" onClick={startSession}>
          {summary.dueToday > 0 ? t.common.start : t.flashcards.startNew}
        </Button>

        {summary.dueToday === 0 && summary.introduced > 0 ? (
          <p className="mt-3 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
            {t.flashcards.emptyBody}
          </p>
        ) : null}
      </AppShell>
    );
  }

  /* --------------------------------------------------------------- finish */
  if (index >= queue.length) {
    return (
      <AppShell title={t.flashcards.title} showBack>
        <Celebrate trigger={celebration + 1} />
        <Card className="text-center">
          <p className="text-5xl" aria-hidden="true">
            🌿
          </p>
          <h2 className="mt-3 text-2xl font-bold">{t.flashcards.finishTitle}</h2>
          <p className="mt-2" style={{ color: 'var(--text-muted)' }}>
            {t.flashcards.finishBody(queue.length)}
          </p>
          <Button className="mt-5 w-full" onClick={() => setQueue(null)}>
            {t.common.done}
          </Button>
        </Card>
      </AppShell>
    );
  }

  /* --------------------------------------------------------------- review */
  const word = ALL_WORDS.find((w) => w.id === queue[index]);
  if (!word) {
    // A word was removed from the data files while an old queue was open.
    // Offer a way back rather than crashing.
    return (
      <AppShell title={t.flashcards.title} showBack>
        <Card>
          <p>{t.flashcards.emptyBody}</p>
          <Button className="mt-4 w-full" onClick={() => setQueue(null)}>
            {t.common.back}
          </Button>
        </Card>
      </AppShell>
    );
  }

  return (
    <AppShell
      title={t.flashcards.title}
      subtitle={t.flashcards.remaining(queue.length - index)}
      showBack
      onBack={() => setQueue(null)}
    >
      <Celebrate trigger={celebration} />
      <div className="mb-4">
        <ProgressBar value={index} max={queue.length} label={t.a11y.progressBar} />
      </div>
      <Flashcard word={word} onGrade={handleGrade} />
    </AppShell>
  );
}
