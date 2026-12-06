import type { Locale } from './locales.ts';

export const site = 'https://repbuzz.alejandro-esteve.com';
export const privacy = 'https://alejandroestevemaza.github.io/GymTimerPro-privacy/';
export const support = 'mailto:alex.esteve98@gmail.com';
export const terms = 'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';
export const socialImage = `${site}/social.webp`;

export function appleUrl() {
  return 'https://apps.apple.com/app/id6757653183';
}

export function playUrl(locale: Locale) {
  const language = locale === 'zh-Hans' ? 'zh-CN' : locale;
  const url = new URL('https://play.google.com/store/apps/details');
  url.searchParams.set('id', 'com.alejandroestevemaza.gymtimerpro');
  url.searchParams.set('hl', language);
  return url.href;
}
