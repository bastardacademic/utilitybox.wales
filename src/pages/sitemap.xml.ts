import type { APIRoute } from 'astro';
import { TOOL_GROUPS } from '../utils/toolCatalog';
import { getPosts, postPath } from '../utils/blog';

const SITE = 'https://utilitybox.wales';

const PAGES: { path: string; priority: string; changefreq: string }[] = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/faq/', priority: '0.6', changefreq: 'monthly' },
  { path: '/faq/money/', priority: '0.6', changefreq: 'monthly' },
  { path: '/faq/developer/', priority: '0.6', changefreq: 'monthly' },
  { path: '/privacy/', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms/', priority: '0.3', changefreq: 'yearly' },
  { path: '/tools/scientific/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/currency/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/measurements/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/uk-salary/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/hourly-rate/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/pro-rata-salary/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/pay-rise/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/network/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/ipv6-subnet/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/ip-converter/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/dns-lookup/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/dns-records/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/is-it-down/', priority: '0.8', changefreq: 'daily' },
  { path: '/tools/bandwidth/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/unscrambler/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/welsh-word-unscrambler/', priority: '0.7', changefreq: 'monthly' },
  { path: '/cy/offer/datryswr-geiriau/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/word-builder/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/random-string/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/uuid-generator/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/lorem/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/json-formatter/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/data-converter/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/regex-tester/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/diff-viewer/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/base64/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/jwt-decoder/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/cron-parser/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/percentage/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/vat/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/tip/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/loan/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/budget/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/land-transaction-tax/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/stamp-duty/', priority: '0.9', changefreq: 'monthly' },
  { path: '/tools/http-status/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/port-lookup/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/mac-address/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/word-counter/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/case-converter/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/palindrome/', priority: '0.6', changefreq: 'monthly' },
  { path: '/tools/anagram/', priority: '0.6', changefreq: 'monthly' },
  { path: '/tools/color-converter/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/slug/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/placeholder-image/', priority: '0.6', changefreq: 'monthly' },
  { path: '/tools/qr-code/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/hash-generator/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/rsa-key-generator/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/bcrypt/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/url-encoder/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/timestamp/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/html-entities/', priority: '0.6', changefreq: 'monthly' },
  { path: '/tools/git-cheatsheet/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/bash-cheatsheet/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/regex-cheatsheet/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/excel-cheatsheet/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/sql-cheatsheet/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/cisco-ios-cheatsheet/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/python-cheatsheet/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/powershell-cheatsheet/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/html-css-cheatsheet/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/kql-cheatsheet/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/dice-roller/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/card-randomiser/', priority: '0.7', changefreq: 'monthly' },
  { path: '/tools/excuse-haiku/', priority: '0.6', changefreq: 'daily' },
  { path: '/cy/', priority: '0.8', changefreq: 'monthly' },
  { path: '/cy/offer/treth-trafodiadau-tir/', priority: '0.8', changefreq: 'monthly' },
  { path: '/cy/offer/cyfrifiannell-cyflog/', priority: '0.8', changefreq: 'monthly' },
  { path: '/tools/si-units-cheatsheet/', priority: '0.7', changefreq: 'monthly' },
  ...TOOL_GROUPS.map((g) => ({ path: `/${g.slug}/`, priority: '0.8', changefreq: 'monthly' }))
];

type Entry = { path: string; priority: string; changefreq: string; lastmod?: string };

export const GET: APIRoute = async () => {
  const lastmod = new Date().toISOString().split('T')[0];
  const posts = await getPosts();
  const day = (d: Date) => d.toISOString().split('T')[0];
  const entries: Entry[] = [
    ...PAGES,
    { path: '/blog/', priority: '0.7', changefreq: 'weekly' },
    // A post's lastmod is the date it last really changed, not the build date.
    ...posts.map((p) => ({ path: postPath(p), priority: '0.6', changefreq: 'yearly', lastmod: day(p.data.updated ?? p.data.date) }))
  ];

  const urlEntries = entries.map(
    (page) => `  <url>
    <loc>${SITE}${page.path}</loc>
    <lastmod>${page.lastmod ?? lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  ).join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
