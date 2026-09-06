/** Shared language metadata. Kept separate so fa.ts can be the shape source. */

export type LangCode = 'fa' | 'sv';
export type Direction = 'rtl' | 'ltr';

export interface LangMeta {
  code: LangCode;
  /** Name of the language, written in that language. */
  name: string;
  dir: Direction;
  /** Value for the `lang` attribute on <html>. */
  htmlLang: string;
  /** Localised digits (Persian-Indic for fa, plain for sv). */
  num: (value: number | string) => string;
}
