import { localePath, locales } from './locales.ts';
import { site } from './site.ts';

export const alternates = [
  { lang: 'x-default', href: `${site}/` },
  ...locales.map(({ code }) => ({ lang: code, href: `${site}${localePath(code)}` })),
];
