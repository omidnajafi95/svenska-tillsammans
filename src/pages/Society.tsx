import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Celebrate } from '../components/Celebrate';
import { SpeakButtons } from '../components/SpeakButtons';
import { SwedishText } from '../components/SwedishText';
import { Button, Card, Pill, ProgressBar } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { SOCIETY_TOPICS, findSocietyTopic } from '../data/society';
import { useT } from '../i18n';

/** All society topics. */
export function SocietyList() {
  const t = useT();
  const { progress } = useProgress();
  const done = SOCIETY_TOPICS.filter((topic) => progress.textsCompleted.includes(topic.id)).length;

  return (
    <AppShell title={t.society.title} subtitle={t.society.subtitle} showBack>
      <Card className="mb-5">
        <ProgressBar value={done} max={SOCIETY_TOPICS.length} label={t.a11y.progressBar} />
        <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
          {t.common.counter(done, SOCIETY_TOPICS.length)}
        </p>
      </Card>

      <div className="space-y-2">
        {SOCIETY_TOPICS.map((topic) => (
          <Link
            key={topic.id}
            to={`/samhalle/${topic.id}`}
            className="card flex items-center gap-3 p-4 no-underline transition active:scale-[0.99]"
            style={{ color: 'var(--text)' }}
          >
            <span aria-hidden="true" className="text-2xl">
              {topic.icon}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold leading-tight">{topic.titleFa}</span>
              <SwedishText as="span" className="block text-sm">
                {topic.title}
              </SwedishText>
            </span>
            {progress.textsCompleted.includes(topic.id) ? (
              <Pill tone="good">{t.society.topicsDone}</Pill>
            ) : null}
          </Link>
        ))}
      </div>
    </AppShell>
  );
}

function SocietyTopicView({ topicId }: { topicId?: string }) {
  const t = useT();
  const topic = topicId ? findSocietyTopic(topicId) : undefined;
  const { markTextCompleted } = useProgress();
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const [celebration, setCelebration] = useState(0);

  if (!topic) {
    return (
      <AppShell title={t.society.title} showBack>
        <p>{t.phrases.noResults}</p>
      </AppShell>
    );
  }

  const rightCount = topic.questions.filter((q, i) => answers[i] === q.answer).length;
  const allAnswered = topic.questions.every((_, i) => answers[i] !== undefined);

  return (
    <AppShell title={topic.titleFa} subtitle={topic.title} showBack>
      <Celebrate trigger={celebration} />

      <Card className="mb-4">
        <div className="space-y-3">
          {topic.bodyFa.map((paragraph, i) => (
            <p key={i} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </Card>

      {/* The Swedish terms she will meet on letters and signs. */}
      <Card className="mb-4">
        <h2 className="mb-3 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
          {t.society.terms}
        </h2>
        <ul className="space-y-2">
          {topic.terms.map((term) => (
            <li key={term.sv} className="flex items-center justify-between gap-3">
              <span className="min-w-0 flex-1">
                <SwedishText className="font-bold">{term.sv}</SwedishText>
                <span className="mx-2" aria-hidden="true">
                  –
                </span>
                <span className="text-sm">{term.fa}</span>
              </span>
              <div className="shrink-0">
                <SpeakButtons text={term.sv} />
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="mb-4" >
        <h2 className="mb-2 font-bold">✅ {t.society.practical}</h2>
        <ul className="space-y-2">
          {topic.practicalFa.map((item, i) => (
            <li key={i} className="flex gap-2 leading-relaxed">
              <span aria-hidden="true" style={{ color: 'var(--accent)' }}>
                •
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Card>

      {/* Quiz */}
      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
        {t.society.quiz}
      </h2>

      <div className="space-y-4">
        {topic.questions.map((question, i) => (
          <Card key={i}>
            <p className="font-semibold leading-snug">{question.fa}</p>
            <div className="mt-3 grid gap-2">
              {question.options.map((option) => {
                const picked = answers[i] === option;
                const isAnswer = option === question.answer;
                const style = checked
                  ? isAnswer
                    ? { backgroundColor: 'var(--good-soft)', color: 'var(--good)' }
                    : picked
                      ? { backgroundColor: 'var(--almost-soft)', color: 'var(--almost)' }
                      : undefined
                  : picked
                    ? { backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }
                    : undefined;
                return (
                  <button
                    key={option}
                    type="button"
                    disabled={checked}
                    onClick={() => setAnswers((prev) => ({ ...prev, [i]: option }))}
                    className="card tap-target px-4 py-3 text-start transition active:scale-[0.99]"
                    style={style}
                  >
                    <SwedishText>{option}</SwedishText>
                  </button>
                );
              })}
            </div>
            {checked ? (
              <p className="mt-3 text-sm leading-relaxed">{question.explainFa}</p>
            ) : null}
          </Card>
        ))}
      </div>

      {!checked ? (
        <Button
          className="mt-5 w-full text-lg"
          disabled={!allAnswered}
          onClick={() => {
            setChecked(true);
            markTextCompleted(topic.id);
            if (rightCount === topic.questions.length) setCelebration((n) => n + 1);
          }}
        >
          {t.texts.checkAnswers}
        </Button>
      ) : (
        <Card className="mt-5 text-center">
          <p className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>
            {t.society.result(rightCount, topic.questions.length)}
          </p>
          <Button
            variant="secondary"
            className="mt-4 w-full"
            onClick={() => {
              setAnswers({});
              setChecked(false);
            }}
          >
            {t.texts.tryAgain}
          </Button>
        </Card>
      )}
    </AppShell>
  );
}

/** Public route component - remounts when the topic id changes. */
export function SocietyTopicPage() {
  const { topicId } = useParams<{ topicId: string }>();
  return <SocietyTopicView key={topicId ?? 'none'} topicId={topicId} />;
}
