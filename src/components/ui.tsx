import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

/** Small shared building blocks. Nothing here contains user-facing text. */

type Variant = 'primary' | 'secondary' | 'quiet';

export function Button({
  variant = 'primary',
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  const variantClass =
    variant === 'primary' ? 'btn-primary' : variant === 'secondary' ? 'btn-secondary' : 'btn-quiet';
  return (
    <button type="button" className={`btn ${variantClass} ${className}`} {...rest}>
      {children}
    </button>
  );
}

/**
 * Icon-only button. `label` is mandatory - it becomes the aria-label, so an
 * icon button without a spoken name cannot be created by accident.
 */
export function IconButton({
  label,
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`tap-target inline-flex h-12 w-12 items-center justify-center rounded-2xl text-2xl transition active:scale-95 ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Card({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`card p-5 ${className}`}>{children}</div>;
}

export function Section({
  title,
  children,
  className = '',
}: {
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`space-y-3 ${className}`}>
      {title ? (
        <h2 className="text-sm font-bold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
          {title}
        </h2>
      ) : null}
      {children}
    </section>
  );
}

export function ProgressBar({
  value,
  max,
  label,
}: {
  value: number;
  max: number;
  label: string;
}) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={max}
      className="h-2 w-full overflow-hidden rounded-full"
      style={{ backgroundColor: 'var(--bg-sunken)' }}
    >
      <div
        className="h-full rounded-full transition-[width] duration-300"
        style={{ width: `${percent}%`, backgroundColor: 'var(--accent)' }}
      />
    </div>
  );
}

/** A large tappable tile used for the module grid and category lists. */
export function TileLink({
  to,
  icon,
  title,
  subtitle,
  ariaLabel,
  badge,
}: {
  to: string;
  icon: string;
  title: string;
  subtitle?: string;
  ariaLabel?: string;
  badge?: string;
}) {
  return (
    <Link
      to={to}
      aria-label={ariaLabel ?? title}
      className="card flex min-h-[104px] flex-col justify-between p-4 no-underline transition active:scale-[0.98]"
      style={{ color: 'var(--text)' }}
    >
      <div className="flex items-start justify-between gap-2">
        <span aria-hidden="true" className="text-3xl leading-none">
          {icon}
        </span>
        {badge ? (
          <span
            className="rounded-full px-2 py-0.5 text-xs font-bold"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            {badge}
          </span>
        ) : null}
      </div>
      <div className="mt-3">
        <div className="text-lg font-bold leading-tight">{title}</div>
        {subtitle ? (
          <div className="mt-0.5 text-sm leading-snug" style={{ color: 'var(--text-muted)' }}>
            {subtitle}
          </div>
        ) : null}
      </div>
    </Link>
  );
}

export function Pill({
  children,
  tone = 'neutral',
}: {
  children: ReactNode;
  tone?: 'neutral' | 'accent' | 'good';
}) {
  const style =
    tone === 'accent'
      ? { backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }
      : tone === 'good'
        ? { backgroundColor: 'var(--good-soft)', color: 'var(--good)' }
        : { backgroundColor: 'var(--bg-sunken)', color: 'var(--text-muted)' };
  return (
    <span className="inline-block rounded-full px-3 py-1 text-sm font-semibold" style={style}>
      {children}
    </span>
  );
}
