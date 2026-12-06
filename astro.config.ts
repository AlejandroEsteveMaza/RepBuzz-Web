import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';
import { DEFAULT_LOCALE, locales } from './src/lib/locales.ts';
import { site } from './src/lib/site.ts';

export default defineConfig({
  site,
  output: 'static',
  trailingSlash: 'always',
  vite: { plugins: [tailwind()] },
  i18n: {
    defaultLocale: DEFAULT_LOCALE,
    locales: locales.map(({ code }) => code),
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
