import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { KEYS, load, save } from '../lib/storage';
import type { LangCode } from '../i18n/types';

export type ThemeChoice = 'auto' | 'light' | 'dark';

export interface Settings {
  lang: LangCode;
  theme: ThemeChoice;
  /** Micro-animations on/off. The brief requires them to be switchable. */
  animations: boolean;
  /** Rate for the normal "listen" button. The turtle button is always slower. */
  speechRate: number;
  /** Set once the "no Swedish voice" notice has been dismissed. */
  voiceNoticeDismissed: boolean;
}

const DEFAULT_SETTINGS: Settings = {
  lang: 'fa',
  theme: 'auto',
  animations: true,
  speechRate: 1,
  voiceNoticeDismissed: false,
};

interface SettingsContextValue {
  settings: Settings;
  update: (patch: Partial<Settings>) => void;
  reset: () => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(() => ({
    ...DEFAULT_SETTINGS,
    ...load<Partial<Settings>>(KEYS.settings, {}),
  }));

  const update = useCallback((patch: Partial<Settings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...patch };
      save(KEYS.settings, next);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
    save(KEYS.settings, DEFAULT_SETTINGS);
  }, []);

  // Reflect language, direction, theme and motion on <html> so plain CSS and
  // the browser's own UI (scrollbars, form controls) follow along.
  useEffect(() => {
    const root = document.documentElement;
    const isFa = settings.lang === 'fa';
    root.setAttribute('lang', isFa ? 'fa' : 'sv');
    root.setAttribute('dir', isFa ? 'rtl' : 'ltr');
    root.setAttribute('data-motion', settings.animations ? 'on' : 'off');

    if (settings.theme === 'auto') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', settings.theme);
    }
  }, [settings.lang, settings.theme, settings.animations]);

  const value = useMemo(() => ({ settings, update, reset }), [settings, update, reset]);
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings(): SettingsContextValue {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used inside <SettingsProvider>');
  return context;
}
