// Writes dist/indexnow-manifest.json after each build: one content hash for
// each page in the sitemap. The IndexNow workflow (.github/workflows/indexnow.yaml)
// compares the live manifest before and after a deploy, and tells search engines
// only about the pages that were added, changed or removed.
//
// It also sets each page's <lastmod> in dist/sitemap.xml to the date the page last
// really changed, not the build date. It reads the live manifest (the previous
// deploy): a page whose hash is the same keeps its old date, and a new or changed
// page gets today's date. Blog posts keep the post date from the sitemap. If the
// live manifest cannot be read, the sitemap keeps the build date for every page.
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

// Read the previous deploy's manifest. LIVE_MANIFEST can name a local file, for tests.
async function readLiveManifest() {
  const source = process.env.LIVE_MANIFEST ?? `${SITE}/indexnow-manifest.json`;
  if (!source.startsWith('http')) return JSON.parse(readFileSync(source, 'utf8'));
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(source, { signal: AbortSignal.timeout(15000), cache: 'no-store' });
      if (res.ok) return await res.json();
      console.log(`Live manifest: HTTP ${res.status} (attempt ${attempt})`);
    } catch (err) {
      console.log(`Live manifest: ${err.message} (attempt ${attempt})`);
    }
    await new Promise((r) => setTimeout(r, 2000 * attempt));
  }
  return null;
}

const today = new Date().toISOString().split('T')[0];
const live = await readLiveManifest();
const lastmod = {};
let sitemapOut = sitemap;
if (live?.pages) {
  let kept = 0;
  for (const [url, hash] of Object.entries(pages)) {
    const same = live.pages[url] === hash && live.lastmod?.[url];
    lastmod[url] = same ? live.lastmod[url] : today;
    if (same) kept++;
  }
  // Blog posts already carry their post date; leave those entries as they are.
  sitemapOut = sitemap.replace(/<loc>([^<]+)<\/loc>(\s*)<lastmod>[^<]*<\/lastmod>/g, (whole, url, gap) =>
    url.includes('/blog/') && url !== `${SITE}/blog/` ? whole : `<loc>${url}</loc>${gap}<lastmod>${lastmod[url] ?? today}</lastmod>`
  );
  writeFileSync(`${DIST}/sitemap.xml`, sitemapOut);
  console.log(`sitemap.xml lastmod: ${kept} pages kept their date, ${Object.keys(pages).length - kept} set to ${today}`);
} else {
  for (const url of Object.keys(pages)) lastmod[url] = today;
  console.log('Live manifest not read: sitemap.xml keeps the build date.');
}

const manifest = { commit: process.env.GITHUB_SHA ?? 'local', pages, lastmod };
writeFileSync(`${DIST}/indexnow-manifest.json`, `${JSON.stringify(manifest, null, 1)}\n`);
console.log(`indexnow-manifest.json: ${Object.keys(pages).length} pages`);
