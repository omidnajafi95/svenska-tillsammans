import type { ElementType, ReactNode } from 'react';

/**
 * Renders Swedish text.
 *
 * This component exists for exactly one reason: Persian is right-to-left and
 * Swedish is left-to-right, and a Swedish word dropped into a Persian sentence
 * will otherwise render with its punctuation and neighbouring digits in the
 * wrong place. `dir="ltr"` plus `unicode-bidi: isolate` (from the [lang="sv"]
 * rule in index.css) makes the Swedish a self-contained island that cannot be
 * reordered by the surrounding paragraph.
 *
 * Rule for the whole codebase: no Swedish string is ever rendered without
 * going through this component.
 */
export function SwedishText({
  children,
  as: Tag = 'span',
  className = '',
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}) {
  return (
    <Tag lang="sv" dir="ltr" className={className}>
      {children}
    </Tag>
  );
}

/**
 * Persian pronunciation help ("Hej" -> «هِی»).
 *
 * It is Persian script, so it is RTL, but it is also isolated so that it never
 * merges with an adjacent Swedish word into one confusing run of text.
 */
export function PersianHint({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span lang="fa" dir="rtl" style={{ unicodeBidi: 'isolate' }} className={className}>
      {children}
    </span>
  );
}
