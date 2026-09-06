import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Celebrate } from '../components/Celebrate';
import { GrammarDrill } from '../components/GrammarDrill';
import { SpeakButtons } from '../components/SpeakButtons';
import { SwedishText } from '../components/SwedishText';
import { Button, Card, Pill, ProgressBar } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { GRAMMAR_RULES, SFI_LEVELS, findGrammarRule, grammarRulesByLevel } from '../data/grammar';
import { useLang, useT } from '../i18n';

/** All lessons, grouped by SFI course level. */
export function GrammarIndex() {
  const t = useT();
  const lang = useLang();
  const { progress } = useProgress();

  const done = GRAMMAR_RULES.filter((r) => (progress.grammarScores[r.id] ?? 0) >= 80).length;

  return (
    <AppShell title={t.grammar.title} subtitle={t.grammar.subtitle} showBack>
      <Card className="mb-5">
        <ProgressBar value={done} max={GRAMMAR_RULES.length} label={t.a11y.progressBar} />
        <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
          {t.common.counter(done, GRAMMAR_RULES.length)}
        </p>
      </Card>

      <div className="space-y-6">
        {SFI_LEVELS.map((level) => {
          const rules = grammarRulesByLevel(level.id);
          if (rules.length === 0) return null;

          return (
            <section key={level.id}>
              <div className="mb-2 flex items-baseline gap-2">
                <span aria-hidden="true" className="text-xl">
                  {level.icon}
                </span>
                <h2 className="text-lg font-bold">
                  <SwedishText>{level.sv}</SwedishText>
                </h2>
                <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  {lang === 'fa' ? level.fa : level.cefr}
                </span>
              </div>

              <div className="space-y-2">
                {rules.map((rule) => {
                  const score = progress.grammarScores[rule.id] ?? 0;
                  return (
                    <Link
                      key={rule.id}
                      to={`/grammatik/${rule.id}`}
                      className="card flex items-center gap-3 p-4 no-underline transition active:scale-[0.99]"
                      style={{ color: 'var(--text)' }}
                    >
                      <span aria-hidden="true" className="text-2xl">
                        {rule.icon}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-bold leading-tight">{rule.titleFa}</span>
                        <SwedishText
                          className="block text-sm"
                          as="span"
                        >
                          {rule.title}
                        </SwedishText>
                      </span>
                      {score > 0 ? (
                        <Pill tone={score >= 80 ? 'good' : 'accent'}>{t.common.percent(score)}</Pill>
                      ) : null}
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </AppShell>
  );
}

/** One lesson: read the rule, then drill it. */
function GrammarLessonView({ ruleId }: { ruleId?: string }) {
  const t = useT();
  const rule = ruleId ? findGrammarRule(ruleId) : undefined;
  const { progress, recordGrammar } = useProgress();

  const [drilling, setDrilling] = useState(false);
  const [index, setIndex] = useState(0);
  const [rightCount, setRightCount] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [celebration, setCelebration] = useState(0);

  if (!rule) {
    return (
      <AppShell title={t.grammar.title} showBack>
        <p>{t.phrases.noResults}</p>
      </AppShell>
    );
  }

  const best = progress.grammarScores[rule.id] ?? 0;

  /* ------------------------------------------------------------- exercises */
  if (drilling) {
    if (index >= rule.exercises.length) {
      const score = Math.round((rightCount / rule.exercises.length) * 100);
      return (
        <AppShell title={rule.titleFa} showBack onBack={() => setDrilling(false)}>
          <Celebrate trigger={celebration + 1} />
          <Card className="text-center">
            <p className="text-5xl" aria-hidden="true">
              {score >= 80 ? '🎉' : '🌿'}
            </p>
            <h2 className="mt-3 text-2xl font-bold">{t.grammar.finishTitle}</h2>
            <p className="mt-2 text-lg font-semibold">{t.grammar.yourScore(score)}</p>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
              {t.grammar.againOrBack}
            </p>
            <div className="mt-5 grid gap-2">
              <Button
                onClick={() => {
                  setIndex(0);
                  setRightCount(0);
                  setAnswered(false);
                }}
              >
                {t.common.tryAgain}
              </Button>
              <Button variant="secondary" onClick={() => setDrilling(false)}>
                {t.common.back}
              </Button>
            </div>
          </Card>
        </AppShell>
      );
    }

    const exercise = rule.exercises[index];
    return (
      <AppShell
        title={rule.titleFa}
        subtitle={t.common.counter(index + 1, rule.exercises.length)}
        showBack
        onBack={() => setDrilling(false)}
      >
        <Celebrate trigger={celebration} />
        <div className="mb-4">
          <ProgressBar value={index} max={rule.exercises.length} label={t.a11y.progressBar} />
        </div>

        <Card>
          <GrammarDrill
            exercise={exercise}
            onAnswered={(correct) => {
              setAnswered(true);
              if (correct) {
                setRightCount((n) => n + 1);
                setCelebration((n) => n + 1);
              }
              // Count the exercise towards today's activity as soon as it is
              // answered, so a half-finished lesson still shows up as work done.
              recordGrammar(
                rule.id,
                Math.round(((correct ? rightCount + 1 : rightCount) / rule.exercises.length) * 100),
                1,
              );
            }}
          />
        </Card>

        {answered ? (
          <Button
            className="mt-4 w-full text-lg"
            onClick={() => {
              setAnswered(false);
              setIndex((i) => i + 1);
            }}
          >
            {index + 1 >= rule.exercises.length ? t.common.done : t.grammar.next}
          </Button>
        ) : null}
      </AppShell>
    );
  }

  /* ---------------------------------------------------------------- lesson */
  return (
    <AppShell title={rule.titleFa} subtitle={rule.title} showBack>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Pill tone="accent">
          <SwedishText>Kurs {rule.level}</SwedishText>
        </Pill>
        <Pill>{t.grammar.exerciseCount(rule.exercises.length)}</Pill>
        {best > 0 ? <Pill tone="good">{t.grammar.bestScore(best)}</Pill> : null}
      </div>

      <Card className="mb-4">
        <p className="font-semibold leading-relaxed">{rule.summaryFa}</p>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
          {t.grammar.explanation}
        </h2>
        <div className="space-y-3">
          {rule.explanationFa.map((paragraph, i) => (
            <p key={i} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </Card>

      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
          {t.grammar.keyPoints}
        </h2>
        <ul className="space-y-2">
          {rule.keyPointsFa.map((point, i) => (
            <li key={i} className="flex gap-2 leading-relaxed">
              <span aria-hidden="true" style={{ color: 'var(--accent)' }}>
                •
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </Card>

      {rule.table ? (
        <Card className="mb-4">
          <h2 className="mb-2 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
            {t.grammar.table}
          </h2>
          {rule.table.captionFa ? (
            <p className="mb-3 text-sm" style={{ color: 'var(--text-muted)' }}>
              {rule.table.captionFa}
            </p>
          ) : null}
          {/* Wide tables scroll inside their own box - the page never does. */}
          <div className="-mx-2 overflow-x-auto px-2">
            <table className="w-full min-w-[280px] border-collapse text-sm" dir="ltr">
              <thead>
                <tr>
                  {rule.table.headers.map((header) => (
                    <th
                      key={header}
                      scope="col"
                      className="border-b px-2 py-2 text-start font-bold"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <SwedishText>{header}</SwedishText>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rule.table.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((cell, j) => (
                      <td
                        key={j}
                        className="border-b px-2 py-2 align-top"
                        style={{ borderColor: 'var(--border)' }}
                      >
                        {/* Persian glosses stay RTL; Swedish cells stay LTR. */}
                        {/[؀-ۿ]/.test(cell) ? (
                          <span dir="rtl">{cell}</span>
                        ) : (
                          <SwedishText>{cell}</SwedishText>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      ) : null}

      <Card className="mb-4">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
          {t.grammar.examples}
        </h2>
        <ul className="space-y-3">
          {rule.examples.map((example, i) => (
            <li key={i} className="rounded-xl p-3" style={{ backgroundColor: 'var(--bg-sunken)' }}>
              <div className="flex items-start justify-between gap-2">
                <SwedishText as="p" className="min-w-0 flex-1 text-lg font-semibold leading-snug">
                  {example.highlight ? highlight(example.sv, example.highlight) : example.sv}
                </SwedishText>
                <div className="shrink-0">
                  <SpeakButtons text={example.sv} />
                </div>
              </div>
              <p className="mt-1 text-sm">{example.fa}</p>
            </li>
          ))}
        </ul>
      </Card>

      {rule.pitfallFa ? (
        <Card
          className="mb-4"
          // Amber, never red: this is a heads-up, not a telling-off.
        >
          <h2 className="mb-2 font-bold" style={{ color: 'var(--almost)' }}>
            ⚠️ {t.grammar.pitfall}
          </h2>
          <p className="leading-relaxed">{rule.pitfallFa}</p>
        </Card>
      ) : null}

      <Button
        className="w-full text-lg"
        onClick={() => {
          setDrilling(true);
          setIndex(0);
          setRightCount(0);
          setAnswered(false);
        }}
      >
        {t.grammar.startExercises} · {t.grammar.exerciseCount(rule.exercises.length)}
      </Button>
    </AppShell>
  );
}

/** Wrap the part of the sentence the rule is about in a coloured span. */
function highlight(sentence: string, part: string) {
  const at = sentence.indexOf(part);
  if (at < 0) return sentence;
  return (
    <>
      {sentence.slice(0, at)}
      <mark
        className="rounded px-1"
        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
      >
        {part}
      </mark>
      {sentence.slice(at + part.length)}
    </>
  );
}

/** Public route component: see the comment inside. */
export function GrammarLesson() {
  const { ruleId } = useParams<{ ruleId: string }>();
  // Remounting when the id changes resets every piece of state below.
  // React Router reuses the same component instance for two ids on the same
  // route, so without this a half-finished exercise leaks into the next one.
  return <GrammarLessonView key={ruleId ?? 'none'} ruleId={ruleId} />;
}
