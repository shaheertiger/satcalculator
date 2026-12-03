// IndexNow on every production deploy, with ONLY the changed URLs (Bing Playbook: no bulk resubmission).
//
// Changed = compared with the sitemap that is live right now on https://satcalculator.co:
//   - URLs that are new in this build's sitemap,
//   - URLs whose lastmod (from src/data/page-lastmod.json) changed,
//   - URLs that were in the live sitemap but are gone from this build (so Bing sees the 404/410).
// If the live sitemap can't be read, nothing is submitted (never fall back to "submit everything").
//
// Runs as `postbuild`; only acts on Vercel production builds.
// Manual submission of specific URLs:  node scripts/indexnow-submit.mjs https://satcalculator.co/page/ ...
// Manual submission of a list file (one URL or /path per line, # comments ok), e.g. removed URLs:
//   node scripts/indexnow-submit.mjs --urls-file docs/indexnow-removed-2026-12-03.txt
// Removed pages (now 301/404/410) are covered on every deploy by the "gone from this build" rule below;
// Bing Webmaster (Dec 3 2026) asked to "Notify IndexNow of dead links", and Bing recrawls them until told.
// Dry run (prints the list, submits nothing): INDEXNOW_DRY_RUN=1 VERCEL_ENV=production node scripts/indexnow-submit.mjs
// A failed submission never fails the build.
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'satcalculator.co';
const KEY = 'c8eb8cfc958d4015b8c839ad4b46e682';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const LIVE_SITEMAP = `https://${HOST}/sitemap-0.xml`;
const DIST = path.resolve('dist');

// Normalise lastmod to a full ISO timestamp so same-day edits (timestamped lastmod) are detected.
const day = (s) => (s ? new Date(s).toISOString() : '');

function parseSitemap(xml) {
  const map = new Map();
  for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = m[1].match(/<loc>([^<]+)<\/loc>/)?.[1]?.trim();
    const lastmod = m[1].match(/<lastmod>([^<]+)<\/lastmod>/)?.[1]?.trim();
    if (loc) map.set(loc, day(lastmod));
  }
  return map;
}

function builtSitemap() {
  const map = new Map();
  for (const f of fs.readdirSync(DIST).filter((n) => /^sitemap-\d+\.xml$/.test(n))) {
    for (const [k, v] of parseSitemap(fs.readFileSync(path.join(DIST, f), 'utf8'))) map.set(k, v);
  }
  return map;
}

async function submit(urlList) {
  urlList = [...new Set(urlList)].filter((u) => new URL(u).host === HOST);
  if (!urlList.length) {
    console.log('indexnow: no changed URLs; nothing submitted.');
    return;
  }
  if (process.env.INDEXNOW_DRY_RUN === '1') {
    console.log(`indexnow: dry run, would submit ${urlList.length} URL(s):`);
    for (const u of urlList) console.log(`  ${u}`);
    return;
  }
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
    signal: AbortSignal.timeout(20000),
  });
  const body = (await res.text()).slice(0, 300);
  console.log(`indexnow: submitted ${urlList.length} URL(s), HTTP ${res.status}${body ? ` ${body}` : ''}`);
  for (const u of urlList) console.log(`  ${u}`);
}

async function main() {
  const manual = process.argv.slice(2).filter((a) => a.startsWith('https://'));
  const fileIdx = process.argv.indexOf('--urls-file');
  if (fileIdx > -1) {
    for (const l of fs.readFileSync(process.argv[fileIdx + 1], 'utf8').split('\n')) {
      const t = l.trim();
      if (t.startsWith('https://')) manual.push(t);
      else if (t.startsWith('/')) manual.push(`https://${HOST}${t}`);
    }
  }
  if (manual.length || fileIdx > -1) return submit(manual);

  if (process.env.VERCEL_ENV !== 'production') {
    console.log(`indexnow: skipped (VERCEL_ENV=${process.env.VERCEL_ENV ?? 'unset'}; only production builds submit).`);
    return;
  }

  const built = builtSitemap();
  let live;
  try {
    const res = await fetch(LIVE_SITEMAP, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    live = parseSitemap(await res.text());
  } catch (err) {
    console.warn(`indexnow: could not read the live sitemap (${err.message}); nothing submitted.`);
    return;
  }

  const changed = [];
  for (const [url, lastmod] of built) if (!live.has(url) || live.get(url) !== lastmod) changed.push(url);
  for (const url of live.keys()) if (!built.has(url)) changed.push(url);
  await submit(changed);
}

main().catch((err) => console.warn(`indexnow: submission failed (build continues): ${err.message}`));
