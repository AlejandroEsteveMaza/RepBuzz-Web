import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { copy } from '../src/content/copy.ts';
import { localePath, locales } from '../src/lib/locales.ts';
import { privacy, site, terms } from '../src/lib/site.ts';

const dist = new URL('../dist/', import.meta.url);
const read = (file) => readFileSync(new URL(file, dist), 'utf8');

test('suppresses only the root language picker before paint and restores it if navigation stalls', () => {
  const root = read('index.html');
  const main = root.match(/<main\b([^>]*)>\s*<script>([\s\S]*?)<\/script>([\s\S]*?)<\/main>/);
  assert.ok(main, 'the classic script must run before the first visible picker content');
  assert.doesNotMatch(main[1], /\bhidden\b/, 'the picker must start visible without JavaScript');
  for (const { code } of locales) assert.ok(main[3].includes(`href="${localePath(code)}"`), code);

  const picker = { hidden: false };
  let restore;
  runInNewContext(main[2], {
    document: { currentScript: { parentElement: picker } },
    setTimeout(callback, delay) {
      assert.ok(delay > 0 && delay <= 1000, 'the picker must not remain hidden indefinitely');
      restore = callback;
    },
  });
  assert.equal(picker.hidden, true);
  assert.equal(typeof restore, 'function');
  restore();
  assert.equal(picker.hidden, false);

  for (const { code } of locales) {
    const localized = read(`${localePath(code).slice(1)}index.html`);
    assert.ok(!localized.includes(main[2]), code);
  }
});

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

test('declares RepBuzz as the site name only on the canonical homepage', () => {
  const jsonLd = (html) => Array.from(
    html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g),
    ([, json]) => JSON.parse(json),
  );
  assert.deepEqual(jsonLd(read('index.html')), [{
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'RepBuzz',
    url: `${site}/`,
  }]);

  for (const { code } of locales) {
    const entities = jsonLd(read(`${localePath(code).slice(1)}index.html`));
    assert.deepEqual(entities.map((entity) => entity['@type']), ['MobileApplication'], code);
  }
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

test('links the shared privacy policy without labeling it iOS-only and preserves the iOS terms label', () => {
  for (const { code } of locales) {
    const html = read(`${localePath(code).slice(1)}index.html`);
    const label = html.split(`href="${privacy}">`)[1]?.split('</a>')[0];
    assert.ok(label, code);
    assert.doesNotMatch(label, /iOS/u, code);
    assert.ok(html.includes(`href="${terms}">${copy[code].terms}</a>`), code);
  }
});

test('ships the unmodified official Hindi App Store badge with a localized accessible name', () => {
  const badge = readFileSync(new URL('badges/hi/apple.svg', dist));
  assert.equal(createHash('sha256').update(badge).digest('hex'),
    'da5019bc161cc5a7ce3b7af50cdbc219d5a739e15b2b0cbd1cc93a57d5468ed3');
  const html = read('hi/index.html');
  assert.equal(html.split(`src="/badges/hi/apple.svg" alt="${copy.hi.apple}"`).length - 1, 2);
  assert.ok(!html.includes(`<span aria-hidden="true">${copy.hi.apple}</span>`));
});
