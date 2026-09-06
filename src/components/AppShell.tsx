import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { useT } from '../i18n';

/**
 * Page frame: one narrow column, a back button when the page is not the home
 * screen, and generous bottom padding so nothing hides behind a phone's
 * gesture bar.
 */
export function AppShell({
  title,
  subtitle,
  onBack,
  showBack = true,
  action,
  children,
}: {
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  showBack?: boolean;
  action?: ReactNode;
  children: ReactNode;
}) {
  const t = useT();
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) onBack();
    else navigate(-1);
  };

  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-xl flex-col px-4 pb-24 pt-4">
      {(showBack || title || action) && (
        <header className="mb-5 flex items-start gap-3">
          {showBack ? (
            <button
              type="button"
              onClick={handleBack}
              aria-label={t.a11y.goBack}
              className="tap-target -ms-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-2xl transition active:scale-95"
              style={{ backgroundColor: 'var(--bg-sunken)' }}
            >
              {/* The chevron must point "backwards" in the reading direction. */}
              <span aria-hidden="true" className="rtl:rotate-180">
                ‹
              </span>
            </button>
          ) : null}

          <div className="min-w-0 flex-1">
            {title ? <h1 className="text-2xl font-bold leading-tight">{title}</h1> : null}
            {subtitle ? (
              <p className="mt-1 text-sm leading-snug" style={{ color: 'var(--text-muted)' }}>
                {subtitle}
              </p>
            ) : null}
          </div>

          {action ? <div className="shrink-0">{action}</div> : null}
        </header>
      )}

      <main className="flex-1">{children}</main>
    </div>
  );
}
