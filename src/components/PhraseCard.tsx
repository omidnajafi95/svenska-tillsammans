import { useState } from 'react';
import { useCanListen } from '../context/SpeechContext';
import { useT } from '../i18n';
import { scorePronunciation, type PronunciationResult } from '../lib/scoring';
import type { Phrase } from '../data/types';
import { MicButton } from './MicButton';
import { ScoreFeedback } from './ScoreFeedback';
import { SpeakButtons } from './SpeakButtons';
import { PersianHint, SwedishText } from './SwedishText';
import { Celebrate } from './Celebrate';

/**
 * One phrase: big Swedish text, Persian meaning, Persian pronunciation help,
 * the listen buttons, and - only where the phone can actually record - the
 * "say it after me" button.
 */
export function PhraseCard({
  phrase,
  onPractised,
}: {
  phrase: Phrase;
  /** Called the first time she listens to or speaks this phrase. */
  onPractised?: (phraseId: string) => void;
}) {
  const t = useT();
  const canListen = useCanListen();
  const [result, setResult] = useState<PronunciationResult | null>(null);
  const [transcript, setTranscript] = useState<string | null>(null);
  const [celebration, setCelebration] = useState(0);

  const handleTranscript = (heard: string) => {
    const scored = scorePronunciation(heard, phrase.sv);
    setTranscript(heard);
    setResult(scored);
    onPractised?.(phrase.id);
    if (scored.band === 'good') setCelebration((n) => n + 1);
  };

  return (
    <article className="card p-5">
      <Celebrate trigger={celebration} />

      <div className="flex items-start justify-between gap-3">
        <SwedishText as="p" className="min-w-0 flex-1 text-2xl font-bold leading-snug">
          {phrase.sv}
        </SwedishText>
        <div className="shrink-0" onClick={() => onPractised?.(phrase.id)}>
          <SpeakButtons text={phrase.sv} />
        </div>
      </div>

      <p className="mt-3 leading-relaxed">{phrase.fa}</p>

      <p className="mt-2 text-sm" style={{ color: 'var(--text-muted)' }}>
        <span className="font-bold">{t.phrases.pronunciationHelp}: </span>
        <PersianHint className="text-lg">{phrase.fahint}</PersianHint>
      </p>

      {phrase.note ? (
        <p
          className="mt-3 rounded-xl p-3 text-sm leading-relaxed"
          style={{ backgroundColor: 'var(--bg-sunken)' }}
        >
          💡 {phrase.note}
        </p>
      ) : null}

      {canListen ? (
        <div className="mt-4 space-y-3">
          <MicButton onTranscript={handleTranscript} />
          {result ? (
            <ScoreFeedback
              band={result.band}
              score={result.score}
              transcript={transcript ?? undefined}
            />
          ) : null}
        </div>
      ) : null}
    </article>
  );
}
