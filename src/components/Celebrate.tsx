import { useEffect, useMemo, useState } from 'react';
import { useSettings } from '../context/SettingsContext';

/**
 * A short, soft confetti burst for correct answers.
 *
 * Deliberately cheap: a handful of absolutely positioned dots animated with a
 * CSS transform, no canvas and no library. Respects the app's animation switch
 * *and* the OS reduce-motion setting (the latter via index.css).
 */

const COLORS = ['var(--accent)', 'var(--good)', 'var(--almost)', 'var(--again)'];

export function Celebrate({ trigger }: { trigger: number }) {
  const { settings } = useSettings();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (trigger === 0 || !settings.animations) return;
    setVisible(true);
    const timer = window.setTimeout(() => setVisible(false), 1100);
    return () => window.clearTimeout(timer);
  }, [trigger, settings.animations]);

  // Fixed pseudo-random layout per burst so the dots do not jump on re-render.
  const pieces = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        left: 8 + ((i * 37) % 84),
        delay: (i % 5) * 40,
        drift: ((i * 53) % 40) - 20,
        color: COLORS[i % COLORS.length],
        size: 6 + (i % 3) * 3,
      })),
    [],
  );

  if (!visible || !settings.animations) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {pieces.map((piece, i) => (
        <span
          key={i}
          className="absolute block rounded-full"
          style={{
            left: `${piece.left}%`,
            top: '28%',
            width: piece.size,
            height: piece.size,
            backgroundColor: piece.color,
            animation: `celebrate-fall 1000ms ${piece.delay}ms ease-out forwards`,
            // Custom property read by the keyframes below.
            ['--drift' as string]: `${piece.drift}vw`,
          }}
        />
      ))}
      <style>{`
        @keyframes celebrate-fall {
          0%   { transform: translate3d(0, 0, 0) scale(0.6); opacity: 0; }
          20%  { opacity: 1; }
          100% { transform: translate3d(var(--drift), 46vh, 0) scale(1); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
