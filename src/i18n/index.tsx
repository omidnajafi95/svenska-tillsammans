import { createContext, useContext, useMemo, type ReactNode } from 'react';
import fa, { type Dict } from './fa';
import sv from './sv';
import type { LangCode } from './types';

export type { Dict } from './fa';
export type { LangCode, Direction } from './types';

const DICTIONARIES: Record<LangCode, Dict> = { fa, sv };

export const AVAILABLE_LANGUAGES: LangCode[] = ['fa', 'sv'];

interface I18nContextValue {
  lang: LangCode;
  t: Dict;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ lang, children }: { lang: LangCode; children: ReactNode }) {
  const value = useMemo<I18nContextValue>(() => ({ lang, t: DICTIONARIES[lang] ?? fa }), [lang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/**
 * The only way components get text. Nothing user-facing is ever hard-coded in
 * a component - if you find yourself typing a Persian or Swedish string inside
 * a .tsx file, it belongs in fa.ts / sv.ts instead.
 */
export function useT(): Dict {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useT must be used inside <I18nProvider>');
  return context.t;
}

export function useLang(): LangCode {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useLang must be used inside <I18nProvider>');
  return context.lang;
}

/** Direction of the *interface*, never of the Swedish practice text. */
export function useDir(): 'rtl' | 'ltr' {
  return useT().meta.dir;
}

export function getDictionary(lang: LangCode): Dict {
  return DICTIONARIES[lang] ?? fa;
}
