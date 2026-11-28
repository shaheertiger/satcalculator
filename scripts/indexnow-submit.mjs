// Submits every sitemap URL, plus every removed Japanese URL (so Bing recrawls them and sees 410 Gone),
// to IndexNow. Runs as `postbuild`, but only does anything on Vercel production builds.
// Run by hand after a deploy with: npm run indexnow
// A failed submission never fails the build.
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'satcalculator.co';
const KEY = 'c8eb8cfc958d4015b8c839ad4b46e682';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const DIST = path.resolve('dist');
const REMOVED = path.resolve('docs/removed-japanese-urls.txt');

const isProduction = process.env.VERCEL_ENV === 'production' || process.env.INDEXNOW_FORCE === '1';
if (!isProduction) {
  console.log(`indexnow: skipped (VERCEL_ENV=${process.env.VERCEL_ENV ?? 'unset'}; only production builds submit).`);
  process.exit(0);
}

function sitemapUrls() {
  const urls = [];
  for (const f of fs.readdirSync(DIST).filter((n) => /^sitemap-\d+\.xml$/.test(n))) {
    const xml = fs.readFileSync(path.join(DIST, f), 'utf8');
    for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.push(m[1].trim());
  }
  return urls;
}

function goneUrls() {
  if (!fs.existsSync(REMOVED)) return [];
  return fs
    .readFileSync(REMOVED, 'utf8')
    .split('\n')
    .map((l) => l.match(/^410\s+(https:\/\/\S+)/)?.[1])
    .filter(Boolean);
}

async function main() {
  const urlList = [...new Set([...sitemapUrls(), ...goneUrls()])].filter((u) => new URL(u).host === HOST);
  if (!urlList.length) {
    console.log('indexnow: no URLs found; nothing submitted.');
    return;
  }
  // IndexNow accepts up to 10,000 URLs per request.
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
    signal: AbortSignal.timeout(20000),
  });
  const body = (await res.text()).slice(0, 300);
  console.log(`indexnow: submitted ${urlList.length} URLs, HTTP ${res.status}${body ? ` ${body}` : ''}`);
}

main().catch((err) => console.warn(`indexnow: submission failed (build continues): ${err.message}`));
