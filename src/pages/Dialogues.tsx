import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { Celebrate } from '../components/Celebrate';
import { MicButton } from '../components/MicButton';
import { SpeakButtons } from '../components/SpeakButtons';
import { PersianHint, SwedishText } from '../components/SwedishText';
import { Button, Card, Pill, TileLink } from '../components/ui';
import { useProgress } from '../context/ProgressContext';
import { useCanListen, useSpeech } from '../context/SpeechContext';
import { DIALOGUES, findDialogue } from '../data/dialogues';
import type { DialogueOption } from '../data/types';
import { useLang, useT } from '../i18n';
import { scoreDialogueReply } from '../lib/scoring';

/** Scenario picker. */
export function DialogueList() {
  const t = useT();
  const lang = useLang();
  const { progress } = useProgress();

  return (
    <AppShell title={t.dialogues.title} subtitle={t.dialogues.subtitle} showBack>
      <div className="grid grid-cols-1 gap-3">
        {DIALOGUES.map((dialogue) => (
          <TileLink
            key={dialogue.id}
            to={`/samtal/${dialogue.id}`}
            icon={dialogue.icon}
            title={lang === 'fa' ? dialogue.fa : dialogue.sv}
            subtitle={dialogue.introFa}
            badge={
              progress.dialoguesCompleted.includes(dialogue.id)
                ? t.dialogues.completedBadge
                : dialogue.difficulty === 'easy'
                  ? t.dialogues.difficultyEasy
                  : t.dialogues.difficultyMedium
            }
          />
        ))}
      </div>
    </AppShell>
  );
}

/**
 * The conversation player.
 *
 * A spoken reply is matched generously against every option on the node: best
 * of edit distance and keyword coverage. Anything at 50 % or better is
 * accepted and moves the conversation on - being understood is the goal, not
 * perfect diction. Below that she is invited (not told off) to pick an option.
 */
function DialoguePlayerView({ dialogueId }: { dialogueId?: string }) {
  const t = useT();
  const lang = useLang();
  const dialogue = dialogueId ? findDialogue(dialogueId) : undefined;
  const canListen = useCanListen();
  const { speak } = useSpeech();
  const { markDialogueCompleted } = useProgress();

  const [started, setStarted] = useState(false);
  const [nodeId, setNodeId] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);
  const [usedPhrases, setUsedPhrases] = useState<DialogueOption[]>([]);
  const [speakMode, setSpeakMode] = useState(canListen);
  const [hint, setHint] = useState<string | null>(null);
  const [celebration, setCelebration] = useState(0);
  const lastSpokenNode = useRef<string | null>(null);

  const node = useMemo(
    () => (dialogue && nodeId ? dialogue.nodes.find((n) => n.id === nodeId) : undefined),
    [dialogue, nodeId],
  );

  // Read the partner's line aloud when the conversation moves on. The audio
  // engine was already unlocked by the "start" tap, so this is allowed even on
  // iOS; a manual replay button covers the cases where it is not.
  useEffect(() => {
    if (!node || !started) return;
    if (lastSpokenNode.current === node.id) return;
    lastSpokenNode.current = node.id;
    if (node.partnerSv) speak(node.partnerSv);
  }, [node, started, speak]);

  const advance = useCallback(
    (option: DialogueOption) => {
      setUsedPhrases((prev) => [...prev, option]);
      setHint(null);
      if (option.next === null) {
        setFinished(true);
        if (dialogue) markDialogueCompleted(dialogue.id);
      } else {
        setNodeId(option.next);
      }
    },
    [dialogue, markDialogueCompleted],
  );

  const handleTranscript = (heard: string) => {
    if (!node) return;
    let best: { option: DialogueOption; score: number } | null = null;
    for (const option of node.options) {
      const scored = scoreDialogueReply(heard, [option.sv], option.keywords);
      if (!best || scored.score > best.score) best = { option, score: scored.score };
    }
    if (best && best.score >= 50) {
      setHint(best.score >= 80 ? t.dialogues.goodEnough : t.dialogues.closeEnough);
      if (best.score >= 80) setCelebration((n) => n + 1);
      // Give her a moment to read the feedback before the next line plays.
      const chosen = best.option;
      window.setTimeout(() => advance(chosen), 900);
    } else {
      setHint(t.dialogues.letsTryChoice);
      setSpeakMode(false);
    }
  };

  if (!dialogue) {
    return (
      <AppShell title={t.dialogues.title} showBack>
        <p>{t.phrases.noResults}</p>
      </AppShell>
    );
  }

  const title = lang === 'fa' ? dialogue.fa : dialogue.sv;

  /* ---------------------------------------------------------------- intro */
  if (!started) {
    return (
      <AppShell title={title} showBack>
        <Card>
          <p className="text-5xl" aria-hidden="true">
            {dialogue.icon}
          </p>
          <p className="mt-3 leading-relaxed">{dialogue.introFa}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Pill>{t.dialogues.turnsLabel(dialogue.nodes.length)}</Pill>
            <Pill tone="accent">
              {dialogue.difficulty === 'easy'
                ? t.dialogues.difficultyEasy
                : t.dialogues.difficultyMedium}
            </Pill>
          </div>
          <Button
            className="mt-5 w-full text-lg"
            onClick={() => {
              setStarted(true);
              setNodeId(dialogue.startNode);
              setFinished(false);
              setUsedPhrases([]);
              setSpeakMode(canListen);
              lastSpokenNode.current = null;
            }}
          >
            {t.dialogues.startDialogue}
          </Button>
        </Card>
      </AppShell>
    );
  }

  /* -------------------------------------------------------------- summary */
  if (finished) {
    return (
      <AppShell title={title} showBack>
        <Celebrate trigger={celebration + 1} />
        <Card>
          <h2 className="text-2xl font-bold">🎉 {t.dialogues.summaryTitle}</h2>
          <p className="mt-1" style={{ color: 'var(--text-muted)' }}>
            {t.dialogues.summarySubtitle}
          </p>
          <ul className="mt-4 space-y-3">
            {usedPhrases.map((option, i) => (
              <li key={`${option.sv}-${i}`} className="rounded-xl p-3" style={{ backgroundColor: 'var(--bg-sunken)' }}>
                <div className="flex items-start justify-between gap-2">
                  <SwedishText as="p" className="min-w-0 flex-1 font-bold">
                    {option.sv}
                  </SwedishText>
                  <div className="shrink-0">
                    <SpeakButtons text={option.sv} />
                  </div>
                </div>
                <p className="mt-1 text-sm">{option.fa}</p>
              </li>
            ))}
          </ul>
          <Button
            className="mt-5 w-full"
            onClick={() => {
              setStarted(false);
              setFinished(false);
              setNodeId(null);
              setUsedPhrases([]);
              lastSpokenNode.current = null;
            }}
          >
            {t.dialogues.replay}
          </Button>
        </Card>
      </AppShell>
    );
  }

  if (!node) {
    return (
      <AppShell title={title} showBack>
        <p>{t.phrases.noResults}</p>
      </AppShell>
    );
  }

  /* ------------------------------------------------------------ in dialogue */
  return (
    <AppShell title={title} showBack>
      <Celebrate trigger={celebration} />

      {/* The other person's line */}
      <Card className="mb-4">
        <p className="text-xs font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
          {t.dialogues.partnerSays}
        </p>
        <div className="mt-2 flex items-start justify-between gap-3">
          <SwedishText as="p" className="min-w-0 flex-1 text-xl font-bold leading-snug">
            {node.partnerSv}
          </SwedishText>
          <div className="shrink-0">
            <SpeakButtons text={node.partnerSv} />
          </div>
        </div>
        <p className="mt-2">{node.partnerFa}</p>
        <PersianHint className="text-sm">{node.partnerFahint}</PersianHint>
      </Card>

      {hint ? (
        <p
          role="status"
          aria-live="polite"
          className="mb-4 animate-pop-in rounded-2xl p-3 text-center font-semibold"
          style={{ backgroundColor: 'var(--good-soft)', color: 'var(--good)' }}
        >
          {hint}
        </p>
      ) : null}

      {/* Her turn */}
      <h2 className="mb-2 text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
        {t.dialogues.youSay}
      </h2>

      {canListen && speakMode ? (
        <div className="space-y-3">
          <MicButton onTranscript={handleTranscript} />
          <Button variant="quiet" className="w-full" onClick={() => setSpeakMode(false)}>
            {t.dialogues.chooseInstead}
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {node.options.map((option) => (
            <button
              key={option.sv}
              type="button"
              onClick={() => advance(option)}
              className="card tap-target w-full p-4 text-start transition active:scale-[0.99]"
            >
              <SwedishText as="p" className="text-lg font-bold leading-snug">
                {option.sv}
              </SwedishText>
              <p className="mt-1 text-sm">{option.fa}</p>
              <PersianHint className="text-sm">{option.fahint}</PersianHint>
            </button>
          ))}

          {canListen ? (
            <Button variant="quiet" className="w-full" onClick={() => setSpeakMode(true)}>
              🎤 {t.dialogues.speakInstead}
            </Button>
          ) : null}
        </div>
      )}
    </AppShell>
  );
}

/** Public route component: see the comment inside. */
export function DialoguePlayer() {
  const { dialogueId } = useParams<{ dialogueId: string }>();
  // Remounting when the id changes resets every piece of state below.
  // React Router reuses the same component instance for two ids on the same
  // route, so without this a half-finished exercise leaks into the next one.
  return <DialoguePlayerView key={dialogueId ?? 'none'} dialogueId={dialogueId} />;
}
