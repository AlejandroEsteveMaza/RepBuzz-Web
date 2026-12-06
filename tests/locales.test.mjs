import assert from 'node:assert/strict';
import test from 'node:test';
import { DEFAULT_LOCALE, locales, localePath, preferredLocale, entryTarget } from '../src/lib/locales.ts';
import { appleUrl, playUrl, site } from '../src/lib/site.ts';

test('preserves the intersection of real iOS and Android locales and the app fallback', () => {
  assert.deepEqual(locales.map(({ code }) => code), [
    'da', 'de', 'en', 'es', 'fr', 'hi', 'it', 'ja', 'ko', 'nb', 'nl', 'pt-BR', 'pt-PT', 'sv', 'zh-Hans',
  ]);
  assert.equal(DEFAULT_LOCALE, 'en');
  assert.equal(localePath('pt-BR'), '/pt-br/');
  assert.equal(localePath('zh-Hans'), '/zh-hans/');
});

test('honors ordered browser preferences and does not conflate Chinese scripts', () => {
  assert.equal(preferredLocale(['ar', 'pt-PT', 'fr']), 'pt-PT');
  assert.equal(preferredLocale(['es-MX', 'de']), 'es');
  assert.equal(preferredLocale(['pt-AO', 'en']), 'pt-PT');
  assert.equal(preferredLocale(['zh-SG']), 'zh-Hans');
  assert.equal(preferredLocale(['zh-TW', 'ja']), 'ja');
  assert.equal(preferredLocale(['no-NO']), 'nb');
  assert.equal(preferredLocale(['ar', 'not_a_locale']), 'en');
});

test('uses a stored manual choice only at the root and never redirects explicit locale routes', () => {
  assert.equal(entryTarget('/', 'it', ['fr-CA']), '/it/');
  assert.equal(entryTarget('/', 'invalid', ['fr-CA']), '/fr/');
  assert.equal(entryTarget('/es/', 'it', ['fr-CA']), undefined);
  assert.equal(entryTarget('/zh-hans', undefined, ['en']), undefined);
});

test('keeps App Store storefront selection automatic and never maps locale to Play country', () => {
  assert.equal(String(appleUrl()), 'https://apps.apple.com/app/id6757653183');
  const url = new URL(playUrl('pt-BR'));
  assert.equal(url.origin + url.pathname, 'https://play.google.com/store/apps/details');
  assert.equal(url.searchParams.get('id'), 'com.alejandroestevemaza.gymtimerpro');
  assert.equal(url.searchParams.get('hl'), 'pt-BR');
  assert.equal(url.searchParams.has('gl'), false);
  assert.equal(site, 'https://repbuzz.alejandro-esteve.com');
});
