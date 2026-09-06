import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Celebrate } from '../components/Celebrate';
import { SwedishText } from '../components/SwedishText';
import { Button, Card, Pill, ProgressBar } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { useSpeech } from '../context/SpeechContext';
import { COMPREHENSION_TEXTS, findText } from '../data/texts';
import { useT } from '../i18n';

/** All reading and listening texts, grouped by kind. */
export function TextList() {
  const t = useT();
  const { progress } = useProgress();

  const groups = [
    { kind: 'reading' as const, label: t.texts.reading, icon: '📖' },
    { kind: 'listening' as const, label: t.texts.listening, icon: '🎧' },
  ];

  return (
    <AppShell title={t.texts.title} subtitle={t.texts.subtitle} showBack>
      <div className="space-y-6">
        {groups.map((group) => (
          <section key={group.kind}>
            <h2 className="mb-2 flex items-center gap-2 text-lg font-bold">
              <span aria-hidden="true">{group.icon}</span>
              {group.label}
            </h2>
            <div className="space-y-2">
              {COMPREHENSION_TEXTS.filter((text) => text.kind === group.kind).map((text) => (
                <Link
                  key={text.id}
                  to={`/texter/${text.id}`}
                  className="card flex items-center gap-3 p-4 no-underline transition active:scale-[0.99]"
                  style={{ color: 'var(--text)' }}
                >
                  <span aria-hidden="true" className="text-2xl">
                    {text.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-bold leading-tight">{text.titleFa}</span>
                    <SwedishText as="span" className="block text-sm">
                      {text.title}
                    </SwedishText>
                    <span className="mt-1 block text-xs" style={{ color: 'var(--text-muted)' }}>
                      Kurs {text.level} · {t.texts.minutes(text.minutes)}
                    </span>
                  </span>
                  {progress.textsCompleted.includes(text.id) ? (
                    <Pill tone="good">{t.texts.done}</Pill>
                  ) : null}
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </AppShell>
  );
}

/**
 * One text plus its questions.
 *
 * For a listening text the words start hidden and are read aloud instead -
 * that is the whole exercise. She can always reveal them afterwards, because
 * checking what you missed is how listening improves.
 */
function TextExerciseView({ textId }: { textId?: string }) {
  const t = useT();
  const text = textId ? findText(textId) : undefined;
  const { speak, speakingText, stopSpeaking, capabilities } = useSpeech();
  const { markTextCompleted } = useProgress();

  const isListening = text?.kind === 'listening';
  const [showText, setShowText] = useState(!isListening);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState(false);
  const [celebration, setCelebration] = useState(0);

  if (!text) {
    return (
      <AppShell title={t.texts.title} showBack>
        <p>{t.phrases.noResults}</p>
      </AppShell>
    );
  }

  const fullText = text.body.join(' ');
  const speaking = speakingText === fullText;
  const canPlay = capabilities.ttsSupported && capabilities.swedishVoiceAvailable;

  const rightCount = text.questions.filter((q, i) => answers[i] === q.answer).length;
  const allAnswered = text.questions.every((_, i) => answers[i] !== undefined);

  const check = () => {
    setChecked(true);
    markTextCompleted(text.id);
    if (rightCount === text.questions.length) setCelebration((n) => n + 1);
    // Reveal the text afterwards so she can see what she missed.
    setShowText(true);
  };

  return (
    <AppShell title={text.titleFa} subtitle={text.title} showBack>
      <Celebrate trigger={celebration} />

      <div className="mb-4 flex flex-wrap gap-2">
        <Pill tone="accent">
          <SwedishText>Kurs {text.level}</SwedishText>
        </Pill>
        <Pill>{t.texts.questionCount(text.questions.length)}</Pill>
        <Pill>{t.texts.minutes(text.minutes)}</Pill>
      </div>

      {/* Glossary first - meeting the hard words before the text is fairer. */}
      <Card className="mb-4">
        <h2 className="mb-2 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
          {t.texts.glossary}
        </h2>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-2">
          {text.glossary.map((item) => (
            <li key={item.sv} className="text-sm leading-snug">
              <SwedishText className="font-semibold">{item.sv}</SwedishText>
              <span className="mx-1" aria-hidden="true">
                –
              </span>
              {item.fa}
            </li>
          ))}
        </ul>
      </Card>

      {/* The text itself */}
      <Card className="mb-4">
        {isListening ? (
          <p className="mb-3 text-sm" style={{ color: 'var(--text-muted)' }}>
            🎧 {t.texts.listenFirst}
          </p>
        ) : null}

        {canPlay ? (
          <Button
            className="mb-3 w-full"
            variant={isListening ? 'primary' : 'secondary'}
            onClick={() => (speaking ? stopSpeaking() : speak(fullText))}
          >
            {speaking ? '⏹' : '🔊'} {speaking ? t.common.stopSpeaking : t.texts.playText}
          </Button>
        ) : null}

        {showText ? (
          <div className="space-y-3">
            {text.body.map((paragraph, i) => (
              <div key={i}>
                <SwedishText as="p" className="text-lg leading-relaxed">
                  {paragraph}
                </SwedishText>
                {checked ? (
                  <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                    {text.bodyFa[i]}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        ) : (
          <p className="py-6 text-center" style={{ color: 'var(--text-muted)' }}>
            🙈
          </p>
        )}

        {isListening ? (
          <Button variant="quiet" className="mt-3 w-full" onClick={() => setShowText((v) => !v)}>
            {showText ? t.texts.hideText : t.texts.showText}
          </Button>
        ) : null}
      </Card>

      {/* Questions */}
      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
        {t.texts.questions}
      </h2>

      <div className="space-y-4">
        {text.questions.map((question, i) => (
          <Card key={i}>
            <SwedishText as="p" className="font-bold leading-snug">
              {i + 1}. {question.sv}
            </SwedishText>
            <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
              {question.fa}
            </p>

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
          </Card>
        ))}
      </div>

      {!checked ? (
        <Button className="mt-5 w-full text-lg" disabled={!allAnswered} onClick={check}>
          {t.texts.checkAnswers}
        </Button>
      ) : (
        <Card className="mt-5 text-center">
          <h2 className="text-lg font-bold">{t.texts.resultTitle}</h2>
          <p className="mt-1 text-2xl font-bold" style={{ color: 'var(--accent)' }}>
            {t.texts.resultBody(rightCount, text.questions.length)}
          </p>
          <div className="mt-4">
            <ProgressBar
              value={rightCount}
              max={text.questions.length}
              label={t.a11y.progressBar}
            />
          </div>
          <Button
            variant="secondary"
            className="mt-4 w-full"
            onClick={() => {
              setAnswers({});
              setChecked(false);
              setShowText(!isListening);
            }}
          >
            {t.texts.tryAgain}
          </Button>
        </Card>
      )}
    </AppShell>
  );
}

/** Public route component: see the comment inside. */
export function TextExercise() {
  const { textId } = useParams<{ textId: string }>();
  // Remounting when the id changes resets every piece of state below.
  // React Router reuses the same component instance for two ids on the same
  // route, so without this a half-finished exercise leaks into the next one.
  return <TextExerciseView key={textId ?? 'none'} textId={textId} />;
}
