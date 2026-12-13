// Writes dist/indexnow-manifest.json after each build: one content hash for
// each page in the sitemap. The IndexNow workflow (.github/workflows/indexnow.yaml)
// compares the live manifest before and after a deploy, and tells search engines
// only about the pages that were added, changed or removed.
//
// The hash covers the page title, the meta description and the <main> element.
// It leaves out the header, the footer and the build's asset file names, so a
// style-only change or a new year in the footer does not count as a page change.

import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const DIST = 'dist';
const SITE = 'https://utilitybox.wales';

const sitemap = readFileSync(`${DIST}/sitemap.xml`, 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

function pageFile(url) {
  const path = new URL(url).pathname;
  return `${DIST}${path}${path.endsWith('/') ? 'index.html' : ''}`;
}

function contentHash(html) {
  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '';
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  const main = html.match(/<main[\s\S]*<\/main>/)?.[0] ?? html;
  const stable = main
    .replace(/\/_astro\/[^"'\s)]+/g, '/_astro/*') // hashed asset file names
    .replace(/\sdata-astro-cid-[a-z0-9]+(="[^"]*")?/g, '') // scoped-style ids
    .replace(/\suid="[^"]*"/g, ''); // island ids
  return createHash('sha256').update(`${title}\n${description}\n${stable}`).digest('hex').slice(0, 16);
}

const pages = {};
for (const url of urls) {
  if (!url.startsWith(`${SITE}/`)) continue;
  const file = pageFile(url);
  if (!existsSync(file)) throw new Error(`Sitemap page has no built file: ${url} (${file})`);
  pages[url] = contentHash(readFileSync(file, 'utf8'));
}

const manifest = { commit: process.env.GITHUB_SHA ?? 'local', pages };
writeFileSync(`${DIST}/indexnow-manifest.json`, `${JSON.stringify(manifest, null, 1)}\n`);
console.log(`indexnow-manifest.json: ${Object.keys(pages).length} pages`);
