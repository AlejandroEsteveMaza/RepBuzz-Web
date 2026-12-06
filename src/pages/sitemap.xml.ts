import { alternates } from '../lib/seo.ts';

export function GET() {
  const links = alternates.map(({ lang, href }) =>
    `<xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`).join('');
  const urls = alternates.map(({ href }) => `<url><loc>${href}</loc>${links}</url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
