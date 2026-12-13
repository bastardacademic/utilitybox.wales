// Tells search engines about changed pages through IndexNow (https://www.indexnow.org/).
// Run by .github/workflows/indexnow.yaml when a commit is pushed to main.
//
// 1. Read the live manifest (dist/indexnow-manifest.json from the last deploy).
// 2. Wait until the live manifest names this commit, which means the new deploy is live.
// 3. Compare the two manifests and submit the pages that were added, changed or removed.
//
// With no earlier manifest (the first run), it submits every page once.
//
// Manual mode: with URLS set (space- or newline-separated), it submits those URLs
// at once and skips the manifest steps. Used by the workflow's "Run workflow" button.
//
// Environment:
//   GITHUB_SHA     the commit to wait for (required, except in manual mode)
//   URLS           manual mode: the URLs to submit
//   SITE           default https://utilitybox.wales
//   DRY_RUN=1      print the URLs, do not submit
//   WAIT_MINUTES   how long to wait for the deploy, default 30
//   POLL_SECONDS   time between checks, default 30

const KEY = '996ed8ba9ab7dcc1627517f3621e104e'; // also public/<KEY>.txt
const SITE = process.env.SITE ?? 'https://utilitybox.wales';
const HOST = new URL(SITE).host;
const COMMIT = process.env.GITHUB_SHA;
const DRY_RUN = process.env.DRY_RUN === '1';
const WAIT_MS = Number(process.env.WAIT_MINUTES ?? 30) * 60_000;
const POLL_MS = Number(process.env.POLL_SECONDS ?? 30) * 1000;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

const MANUAL = (process.env.URLS ?? '').split(/\s+/).filter(Boolean);
if (!COMMIT && MANUAL.length === 0) throw new Error('GITHUB_SHA is not set');

async function liveManifest() {
  const res = await fetch(`${SITE}/indexnow-manifest.json?t=${Date.now()}`, { cache: 'no-store' });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Manifest request failed: HTTP ${res.status}`);
  return res.json();
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function submit(urlList) {
  // The API takes up to 10,000 URLs per request.
  for (let i = 0; i < urlList.length; i += 10_000) {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urlList.slice(i, i + 10_000) }),
    });
    console.log(`IndexNow response: HTTP ${res.status} ${await res.text()}`);
    if (res.status !== 200 && res.status !== 202) process.exit(1);
  }
}

if (MANUAL.length) {
  const bad = MANUAL.filter((u) => { try { return new URL(u).host !== HOST; } catch { return true; } });
  if (bad.length) throw new Error(`Not URLs on ${HOST}: ${bad.join(' ')}`);
  console.log(`Manual mode: submitting ${MANUAL.length} URLs.`);
  for (const u of MANUAL) console.log(`  ${u}`);
  if (DRY_RUN) { console.log('DRY_RUN: not submitted.'); process.exit(0); }
  await submit(MANUAL);
  process.exit(0);
}

// The first read must work, or there is nothing to compare with later.
// The server sometimes fails a single request (a TLS error, 13 Dec 2026), so try a few times.
let before;
for (let attempt = 1; ; attempt++) {
  try {
    before = await liveManifest();
    break;
  } catch (e) {
    if (attempt === 5) throw e;
    console.log(`Reading the live manifest failed (${e.cause?.code ?? e.message}), try ${attempt} of 5. Trying again.`);
    await sleep(attempt * 5000);
  }
}
if (before?.commit === COMMIT) {
  console.log('This commit was already live before the check started. Nothing to compare, so nothing is submitted.');
  process.exit(0);
}
console.log(before ? `Live manifest before deploy: commit ${before.commit}` : 'No live manifest yet: first run.');

let after = null;
const deadline = Date.now() + WAIT_MS;
while (Date.now() < deadline) {
  try {
    const m = await liveManifest();
    if (m?.commit === COMMIT) { after = m; break; }
  } catch (e) {
    console.log(`Check failed, trying again: ${e.message}`);
  }
  await sleep(POLL_MS);
}
if (!after) {
  console.log(`Commit ${COMMIT} did not go live within ${WAIT_MS / 60_000} minutes. Nothing submitted.`);
  process.exit(0);
}

const old = before?.pages ?? {};
const now = after.pages;
const changed = Object.keys(now).filter((u) => old[u] !== now[u]); // added or changed
const removed = before ? Object.keys(old).filter((u) => !(u in now)) : [];
console.log(`Added or changed: ${changed.length}. Removed: ${removed.length}.`);
for (const u of [...changed, ...removed]) console.log(`  ${u}`);
// The API refuses URLs from another host, so leave those out.
const urlList = [...changed, ...removed].filter((u) => new URL(u).host === HOST);
const skipped = changed.length + removed.length - urlList.length;
if (skipped) console.log(`Skipped ${skipped} URLs that are not on ${HOST}.`);
if (urlList.length === 0) process.exit(0);
if (DRY_RUN) { console.log('DRY_RUN: not submitted.'); process.exit(0); }
await submit(urlList);
