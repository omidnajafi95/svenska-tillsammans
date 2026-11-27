import { AppShell } from '../components/AppShell';
import { Card } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { ALL_PHRASES } from '../data/phrases';
import { GRAMMAR_RULES } from '../data/grammar';
import { SOCIETY_TOPICS } from '../data/society';
import { COMPREHENSION_TEXTS } from '../data/texts';
import { WRITING_EXERCISES } from '../data/writing';
import { ALL_WORDS } from '../data/words';
import { useT } from '../i18n';
import { addDays } from '../lib/date';
import { summarizeDeck } from '../lib/srs';

/**
 * Progress page. Encouragement only - there is no target to miss here, and
 * nothing turns red.
 */
export function Stats() {
  const t = useT();
  const { progress, srs, today } = useProgress();

  const deck = summarizeDeck(ALL_WORDS, srs, today);
  // A grammar lesson counts as done at 80 % - the same bar the drill uses.
  const grammarDone = GRAMMAR_RULES.filter((r) => (progress.grammarScores[r.id] ?? 0) >= 80).length;
  // Texts, writing tasks and society topics all record completion under the
  // same key, so each counter must filter to its own ids - otherwise a
  // finished writing task would inflate the reading counter past its total.
  const countDone = (ids: string[]) =>
    ids.filter((id) => progress.textsCompleted.includes(id)).length;
  const textsDone = countDone(COMPREHENSION_TEXTS.map((t) => t.id));
  const writingDone = countDone(WRITING_EXERCISES.map((w) => w.id));
  const societyDone = countDone(SOCIETY_TOPICS.map((t) => t.id));

  const days = Object.values(progress.days);
  const totalReviews = days.reduce((sum, day) => sum + day.reviews, 0);
  const attempts = days.reduce((sum, day) => sum + day.pronunciationAttempts, 0);
  const scoreSum = days.reduce((sum, day) => sum + day.pronunciationScoreSum, 0);
  const averageScore = attempts > 0 ? Math.round(scoreSum / attempts) : 0;

  // Last seven days, oldest first, for the little bar chart.
  const week = Array.from({ length: 7 }, (_, i) => {
    const key = addDays(today, i - 6);
    const day = progress.days[key];
    const activity = day
      ? day.reviews + day.phrases + day.pronunciationAttempts + day.grammar + day.texts
      : 0;
    return { key, activity };
  });
  const weekMax = Math.max(1, ...week.map((d) => d.activity));

  const hasAnything = days.length > 0;

  const stats: { label: string; value: string }[] = [
    { label: t.stats.currentStreak, value: t.common.days(progress.currentStreak) },
    { label: t.stats.longestStreak, value: t.common.days(progress.longestStreak) },
    { label: t.stats.daysStudied, value: t.meta.num(days.length) },
    { label: t.stats.wordsIntroduced, value: t.common.counter(deck.introduced, deck.total) },
    { label: t.stats.wordsMastered, value: t.meta.num(deck.mastered) },
    { label: t.stats.totalReviews, value: t.meta.num(totalReviews) },
    {
      label: t.stats.phrasesPracticed,
      value: t.common.counter(progress.phrasesSeen.length, ALL_PHRASES.length),
    },
    { label: t.stats.pronunciationAttempts, value: t.meta.num(attempts) },
    { label: t.stats.averageScore, value: attempts > 0 ? t.common.percent(averageScore) : '—' },
    { label: t.stats.dialoguesDone, value: t.meta.num(progress.dialoguesCompleted.length) },
    { label: t.stats.grammarDone, value: t.common.counter(grammarDone, GRAMMAR_RULES.length) },
    { label: t.stats.textsDone, value: t.common.counter(textsDone, COMPREHENSION_TEXTS.length) },
    { label: t.stats.writingDone, value: t.common.counter(writingDone, WRITING_EXERCISES.length) },
    { label: t.stats.societyDone, value: t.common.counter(societyDone, SOCIETY_TOPICS.length) },
  ];

  return (
    <AppShell title={t.stats.title} subtitle={t.stats.subtitle} showBack>
      {!hasAnything ? (
        <Card>
          <p>{t.stats.emptyBody}</p>
        </Card>
      ) : (
        <>
          <Card className="mb-4">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
              {t.stats.lastSevenDays}
            </h2>
            <div className="flex h-28 items-end justify-between gap-2" dir="ltr">
              {week.map((day) => (
                <div key={day.key} className="flex flex-1 flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t-lg transition-[height] duration-300"
                    style={{
                      height: `${Math.max(4, (day.activity / weekMax) * 88)}px`,
                      backgroundColor:
                        day.activity > 0 ? 'var(--accent)' : 'var(--bg-sunken)',
                    }}
                    title={`${day.key}: ${day.activity}`}
                  />
                  <span className="text-[10px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                    {t.meta.num(day.key.slice(8))}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            {stats.map((stat) => (
              <Card key={stat.label} className="!p-4">
                <p className="text-xs leading-snug" style={{ color: 'var(--text-muted)' }}>
                  {stat.label}
                </p>
                <p className="mt-1 text-xl font-bold">{stat.value}</p>
              </Card>
            ))}
          </div>
        </>
      )}
    </AppShell>
  );
}
