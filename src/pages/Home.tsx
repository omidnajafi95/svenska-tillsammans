import { Link } from 'react-router-dom';
import { Celebrate } from '../components/Celebrate';
import { SpeechInputNotice, VoiceNotice } from '../components/DeviceNotices';
import { SpeakButtons } from '../components/SpeakButtons';
import { PersianHint, SwedishText } from '../components/SwedishText';
import { Card, TileLink } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { phraseOfTheDay } from '../data/daily';
import { useT } from '../i18n';

/**
 * Home - "dagens pass".
 *
 * One clear call to action, a gentle streak counter, and four big module
 * tiles. Nothing here nags: a broken streak simply reads as an invitation.
 */
export function Home() {
  const t = useT();
  const { progress, today, todayActivity } = useProgress();
  const phrase = phraseOfTheDay(today);

  const hour = new Date().getHours();
  const greeting =
    hour < 11 ? t.home.greetingMorning : hour < 18 ? t.home.greetingDay : t.home.greetingEvening;

  const streak = progress.currentStreak;
  const sessionDone = todayActivity.sessionDone;

  return (
    <div className="mx-auto w-full max-w-xl px-4 pb-24 pt-8">
      <Celebrate trigger={0} />

      <header className="mb-6">
        <h1 className="text-3xl font-bold leading-tight">{greeting}</h1>
        <p className="mt-1" style={{ color: 'var(--text-muted)' }}>
          {t.home.subtitle}
        </p>
      </header>

      {/* Streak - encouragement only, never a scolding. */}
      <div className="mb-5 flex items-center gap-3">
        <div
          className="flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl"
          style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
        >
          <span aria-hidden="true" className="text-xl leading-none">
            🌿
          </span>
          <span className="text-sm font-bold tabular-nums leading-tight">
            {t.meta.num(streak)}
          </span>
        </div>
        <div className="min-w-0">
          <p className="font-semibold leading-tight">
            {streak > 0 ? t.home.streakLabel : t.home.streakZero}
          </p>
          <p className="text-sm leading-snug" style={{ color: 'var(--text-muted)' }}>
            {t.home.streakNudge}
          </p>
        </div>
      </div>

      {/* Phrase of the day */}
      <Card className="mb-5">
        <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
          {t.home.phraseOfDay}
        </p>
        <div className="mt-2 flex items-start justify-between gap-3">
          <SwedishText as="p" className="min-w-0 flex-1 text-2xl font-bold leading-snug">
            {phrase.sv}
          </SwedishText>
          <div className="shrink-0">
            <SpeakButtons text={phrase.sv} />
          </div>
        </div>
        <p className="mt-2">{phrase.fa}</p>
        <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
          <PersianHint className="text-base">{phrase.fahint}</PersianHint>
        </p>
      </Card>

      {/* The one big button */}
      <Link
        to="/pass"
        className="btn btn-primary mb-2 w-full text-xl no-underline"
        style={{ minHeight: 64 }}
      >
        {sessionDone ? t.home.doneTodayAgain : t.home.startSession}
      </Link>
      <p className="mb-7 text-center text-sm" style={{ color: 'var(--text-muted)' }}>
        {sessionDone ? t.home.doneToday : t.home.sessionHint}
      </p>

      {/* Modules */}
      <h2 className="mb-3 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
        {t.home.modules}
      </h2>
      <div className="grid grid-cols-2 gap-3">
        <TileLink
          to="/fraser"
          icon="💬"
          title={t.modules.phrases.title}
          subtitle={t.modules.phrases.subtitle}
          ariaLabel={t.a11y.openModule(t.modules.phrases.title)}
        />
        <TileLink
          to="/ordkort"
          icon="🗂️"
          title={t.modules.flashcards.title}
          subtitle={t.modules.flashcards.subtitle}
          ariaLabel={t.a11y.openModule(t.modules.flashcards.title)}
        />
        <TileLink
          to="/uttal"
          icon="🎤"
          title={t.modules.pronunciation.title}
          subtitle={t.modules.pronunciation.subtitle}
          ariaLabel={t.a11y.openModule(t.modules.pronunciation.title)}
        />
        <TileLink
          to="/samtal"
          icon="🗣️"
          title={t.modules.dialogues.title}
          subtitle={t.modules.dialogues.subtitle}
          ariaLabel={t.a11y.openModule(t.modules.dialogues.title)}
        />
        <TileLink
          to="/grammatik"
          icon="📐"
          title={t.modules.grammar.title}
          subtitle={t.modules.grammar.subtitle}
          ariaLabel={t.a11y.openModule(t.modules.grammar.title)}
        />
        <TileLink
          to="/texter"
          icon="📖"
          title={t.modules.texts.title}
          subtitle={t.modules.texts.subtitle}
          ariaLabel={t.a11y.openModule(t.modules.texts.title)}
        />
        <TileLink
          to="/skriva"
          icon="✍️"
          title={t.modules.writing.title}
          subtitle={t.modules.writing.subtitle}
          ariaLabel={t.a11y.openModule(t.modules.writing.title)}
        />
        <TileLink
          to="/samhalle"
          icon="🇸🇪"
          title={t.modules.society.title}
          subtitle={t.modules.society.subtitle}
          ariaLabel={t.a11y.openModule(t.modules.society.title)}
        />
      </div>

      {/* The full run-through gets its own row - it is a bigger commitment. */}
      <Link
        to="/prov"
        className="btn btn-secondary mt-3 w-full no-underline"
        style={{ color: 'var(--text)' }}
      >
        📝 {t.modules.exam.title}
      </Link>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <Link
          to="/framsteg"
          className="btn btn-secondary no-underline"
          style={{ color: 'var(--text)' }}
        >
          📈 {t.common.stats}
        </Link>
        <Link
          to="/installningar"
          className="btn btn-secondary no-underline"
          style={{ color: 'var(--text)' }}
        >
          ⚙️ {t.common.settings}
        </Link>
      </div>

      <div className="mt-6 space-y-3">
        <VoiceNotice />
        <SpeechInputNotice />
      </div>
    </div>
  );
}
