// Fails the build if any built HTML page is marked Japanese (lang attribute) or contains Japanese characters.
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve(process.argv[2] ?? 'dist');
// Hiragana, Katakana, CJK symbols/punctuation, Katakana extensions, CJK ideographs (incl. ext. A),
// half-/full-width forms. Written as escapes so this file itself contains no Japanese characters.
const JAPANESE = /[\u3000-\u303F\u3040-\u309F\u30A0-\u30FF\u31F0-\u31FF\u3400-\u4DBF\u4E00-\u9FFF\uFF00-\uFFEF]/u;
const LANG_JA = /\b(?:xml:)?lang\s*=\s*["']?ja(?:[-_][a-z]+)?["'\s>]/i;

function* htmlFiles(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(p);
    else if (entry.name.endsWith('.html')) yield p;
  }
}

if (!fs.existsSync(DIST)) {
  console.error(`check-language: ${DIST} does not exist; run the build first.`);
  process.exit(1);
}

const failures = [];
let count = 0;
for (const file of htmlFiles(DIST)) {
  count++;
  const html = fs.readFileSync(file, 'utf8');
  const lang = html.match(LANG_JA);
  const ch = html.match(JAPANESE);
  if (lang) failures.push(`${path.relative(DIST, file)}: ${lang[0].trim()}`);
  if (ch) {
    const i = ch.index;
    const context = html.slice(Math.max(0, i - 30), i + 30).replace(/\s+/g, ' ');
    failures.push(`${path.relative(DIST, file)}: Japanese character U+${ch[0].codePointAt(0).toString(16).toUpperCase().padStart(4, '0')} near "${context}"`);
  }
}

if (failures.length) {
  console.error(`check-language: FAILED. ${failures.length} problem(s) in built HTML:`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(`check-language: OK. ${count} HTML files, no Japanese lang attribute and no Japanese characters.`);
