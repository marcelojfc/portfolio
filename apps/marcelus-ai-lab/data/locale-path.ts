// Locale and URL helpers with no translation tables, safe for small client islands.
export const locales = ['en', 'it', 'es'] as const;
export type Locale = typeof locales[number];
export function isLocale(value: string): value is Locale { return locales.some(locale => locale === value); }
export function localeFromPath(path: string): Locale {
  const first = path.split('/')[1];
  return isLocale(first) ? first : 'en';
}
export function unlocalizedPath(path: string) { return path.replace(/^\/(it|es)(?=\/|$)/, '') || '/'; }
export function localizedPath(path: string, locale: Locale) {
  const clean = unlocalizedPath(path);
  return locale === 'en' ? clean : `/${locale}${clean}`;
}
