import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { copy } from '../src/content/copy.ts';
import { localePath, locales } from '../src/lib/locales.ts';
import { privacy, site } from '../src/lib/site.ts';

const dist = new URL('../dist/', import.meta.url);
const read = (file) => readFileSync(new URL(file, dist), 'utf8');

test('emits reciprocal hreflang, self-canonicals, and a sitemap for all static pages', () => {
  const pages = [['x-default', '/'], ...locales.map(({ code }) => [code, localePath(code)])];
  const sitemap = read('sitemap.xml');
  for (const [locale, path] of pages) {
    const html = read(`${path.slice(1)}index.html`);
    assert.ok(html.includes(`rel="canonical" href="${site}${path}"`), path);
    for (const [language, alternate] of pages) {
      assert.ok(html.includes(`hreflang="${language}" href="${site}${alternate}"`), `${path}: ${language}`);
    }
    assert.ok(sitemap.includes(`<loc>${site}${path}</loc>`), locale);
  }
  assert.ok(read('robots.txt').includes(`Sitemap: ${site}/sitemap.xml`));
});

test('each landing renders localized product content, both stores, and native imagery', () => {
  for (const { code } of locales) {
    const path = localePath(code).slice(1);
    const html = read(`${path}index.html`);
    assert.ok(html.includes(`<html lang="${code}"`), code);
    assert.ok(html.includes(copy[code].headline[0]), code);
    assert.equal(html.match(/href="https:\/\/apps\.apple\.com\/app\/id6757653183"/g)?.length, 2, code);
    assert.equal(html.match(/href="https:\/\/play\.google\.com\/store\/apps\/details\?/g)?.length, 2, code);
    assert.ok(html.includes(`href="${privacy}"`), code);
    assert.ok(html.includes('fetchpriority="high"'), code);
    assert.ok(html.includes('loading="lazy"'), code);
    assert.ok(html.includes('"@type":"MobileApplication"'), code);
    for (const file of [`screens/${path}timer.webp`, `screens/${path}timer-small.webp`,
      `screens/${path}routines.webp`, `screens/${path}progress.webp`,
      `badges/${path}apple.svg`, `badges/${path}play.png`, 'icon.webp', 'social.webp']) {
      assert.ok(existsSync(new URL(file, dist)), file);
    }
  }
});
