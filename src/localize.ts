import en from './translations/en.json';
import es from './translations/es.json';

type Strings = Record<string, string>;
const LANGS: Record<string, Strings> = { en, es };

/** Picks the strings for a language, falling back to English. */
export function pick(langs: Record<string, Strings>, lang: string | undefined): Strings {
  return langs[lang ?? ''] ?? langs[(lang ?? '').split('-')[0]] ?? langs.en;
}

/** Translates a card string; `{0}` is replaced by `value`. */
export function localize(lang: string | undefined, key: string, value?: string | number): string {
  const text = pick(LANGS, lang)[key] ?? (en as Strings)[key] ?? key;
  return value === undefined ? text : text.replace('{0}', String(value));
}
