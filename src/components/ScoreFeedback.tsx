import { useT } from '../i18n';
import { BAND_STYLE, type ScoreBand } from '../lib/scoring';
import { SwedishText } from './SwedishText';

/**
 * Result of a spoken attempt.
 *
 * Colour rules from the brief: green / yellow / blue. Never red, and the word
 * "wrong" appears nowhere - the lowest band is phrased as encouragement.
 * A concrete Persian tip is always shown, so she knows what to adjust.
 */
export function ScoreFeedback({
  band,
  score,
  transcript,
  tip,
}: {
  band: ScoreBand;
  score: number;
  /** What the recogniser thought it heard, shown so she can see the difference. */
  transcript?: string;
  /** One concrete adjustment, written in Persian, from the data files. */
  tip?: string;
}) {
  const t = useT();
  const style = BAND_STYLE[band];

  const message =
    band === 'good'
      ? t.pronunciation.resultGood
      : band === 'almost'
        ? t.pronunciation.resultAlmost
        : t.pronunciation.resultAgain;

  return (
    <div
      role="status"
      aria-live="polite"
      className="animate-pop-in rounded-2xl p-4"
      style={{ backgroundColor: style.bg, color: style.fg }}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-lg font-bold">{message}</p>
        <span className="text-sm font-bold tabular-nums">{t.common.percent(score)}</span>
      </div>

      {transcript ? (
        <p className="mt-2 text-sm opacity-90">
          {t.pronunciation.iHeard}:{' '}
          <SwedishText className="font-semibold">«{transcript}»</SwedishText>
        </p>
      ) : null}

      {tip && band !== 'good' ? (
        <p className="mt-3 text-sm leading-relaxed">
          <span className="font-bold">{t.pronunciation.tipLabel}: </span>
          {tip}
        </p>
      ) : null}
    </div>
  );
}
