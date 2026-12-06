export const locales = [
  { code: 'da', name: 'Dansk' },
  { code: 'de', name: 'Deutsch' },
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'it', name: 'Italiano' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
  { code: 'nb', name: 'Norsk bokmål' },
  { code: 'nl', name: 'Nederlands' },
  { code: 'pt-BR', name: 'Português (Brasil)' },
  { code: 'pt-PT', name: 'Português (Portugal)' },
  { code: 'sv', name: 'Svenska' },
  { code: 'zh-Hans', name: '简体中文' },
] as const;

export type Locale = typeof locales[number]['code'];
export const DEFAULT_LOCALE = 'en' satisfies Locale;
export const LANGUAGE_KEY = 'repbuzz:language';
const codes = new Map<string, Locale>(locales.map(({ code }) => [code.toLowerCase(), code]));

export function localePath(locale: Locale) {
  return `/${locale.toLowerCase()}/`;
}

export function preferredLocale(preferences: readonly string[]): Locale {
  for (const preference of preferences) {
    try {
      const request = new Intl.Locale(preference);
      if (!request.language || request.language === 'und') continue;
      const exact = codes.get(request.baseName.toLowerCase());
      if (exact) return exact;

      const { language, region, script } = request.maximize();
      if (language === 'zh') {
        if (script === 'Hans') return 'zh-Hans';
        continue;
      }
      if (language === 'pt') return region === 'BR' ? 'pt-BR' : 'pt-PT';
      if (language === 'no') return 'nb';
      const base = codes.get(language);
      if (base) return base;
    } catch {
      // An invalid preference must not hide a later supported one.
    }
  }
  return DEFAULT_LOCALE;
}

export function entryTarget(path: string, saved: string | null | undefined, preferences: readonly string[]) {
  if (path !== '/') return undefined;
  const manual = saved ? codes.get(saved.toLowerCase()) : undefined;
  return localePath(manual ?? preferredLocale(preferences));
}
