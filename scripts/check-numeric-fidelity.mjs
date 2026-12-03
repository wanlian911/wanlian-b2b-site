// Gate: a localized guide must not contain a numeric range whose second bound lost
// its leading digits compared with the English original.
//
// Why this exists: an Indonesian guide batch was generated with a lossy replacement
// that turned a range dash into "em dash + space" and dropped the first digit(s) of
// the upper bound. 40 instances reached production across 10 published pages:
//   EN  5-30 L/s     id  5-- 0 L/s        (reads as a five-fold lower flow spec)
//   EN  20-200 L/s   id  20-- 00 L/s
//   EN  2033-2036    id  2033-- 036
// No other gate noticed: check-locale-language only measures language purity,
// check-key-coverage only checks record keys, and every page still returned 200.
// A wrong engineering number is worse than a missing page, and it looks trustworthy.
//
// The rule is deliberately narrow and needs no baseline. A hit requires all of:
//   1. the locale text has <digits> <dash> <space> <digits>      (a space after a
//      range dash is not how this corpus is written)
//   2. the English sibling has a range with the SAME first bound
//   3. the English second bound is a strict extension of the locale one
// Real prose such as "costs - 2026 outlook" cannot match, because the English
// sibling offers no range whose upper bound ends with the locale fragment.
//
// Usage: node scripts/check-numeric-fidelity.mjs [--json]
// Proof that it can fail: WLFE_NUMFID_SELFTEST=1 truncates a known-good bound.

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = 'src/pages';
const NL = String.fromCharCode(10);
const SELFTEST = process.env.WLFE_NUMFID_SELFTEST === '1';
const AS_JSON = process.argv.indexOf('--json') >= 0;

// CRLF is normalised so results never depend on the checkout's line endings
const read = (p) => readFileSync(p, 'utf8').replace(/\r\n/g, NL);

// locale number text is comma-decimal and may carry thousands separators
const norm = (s) => s.replace(/[\s\u00a0]/g, '').replace(',', '.');

function guideFiles(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith('.astro')).sort();
}

// locales are discovered, not hardcoded: a newly launched language is covered by
// this gate without anyone remembering to edit it
const locales = readdirSync(ROOT)
  .filter((d) => /^[a-z]{2}$/.test(d) && existsSync(join(ROOT, d, 'guides')))
  .filter((d) => guideFiles(join(ROOT, d, 'guides')).length > 0)
  .sort();

const enDir = join(ROOT, 'guides');
const enFiles = guideFiles(enDir);
const enCache = new Map();
function enRanges(file) {
  if (enCache.has(file)) return enCache.get(file);
  const out = [];
  const p = join(enDir, file);
  if (existsSync(p)) {
    const t = read(p);
    // English ranges appear as "5-30", "5–30", "5 – 30" and "5 - 30" in this corpus
    const rx = /(\d[\d.,]*)\s*[—–-]\s*(\d[\d.,]*)/g;
    let m;
    while ((m = rx.exec(t))) out.push([m[1], m[2]]);
  }
  enCache.set(file, out);
  return out;
}

const DAMAGE = /(\d[\d.,]*)[—–][ \u00a0]+(\d[\d.,]*)/g;
const problems = [];
const per = [];
let scanned = 0, orphan = 0, hits = 0;

// Pick the selftest victim by requirement, not by position: it must be a localized
// guide whose English sibling actually offers a multi-digit range to damage.
let stLoc = null, stFile = null, stRange = null;
if (SELFTEST) {
  const stop = { done: false };
  for (const loc of locales) {
    for (const f of guideFiles(join(ROOT, loc, 'guides'))) {
      const good = enRanges(f).find(([, b]) => /^\d[\d.,]*$/.test(b) && /\d/.test(b.charAt(1)));
      if (good) { stLoc = loc; stFile = f; stRange = good; stop.done = true; break; }
    }
    if (stop.done) break;
  }
  if (!stLoc) problems.push('selftest found no English range to damage - the rule has nothing to prove');
}

for (const loc of locales) {
  const dir = join(ROOT, loc, 'guides');
  const files = guideFiles(dir);
  let flagged = 0;
  for (const f of files) {
    const en = enRanges(f);
    if (!en.length) { orphan++; continue; }
    let text = read(join(dir, f));
    // Self-test: write a known range back in damaged form and require detection.
    if (SELFTEST && stLoc === loc && stFile === f) {
      const a = stRange[0], b = stRange[1];
      const trimmed = b.slice(1);
      // the dash comes from its code point so the injected damage cannot be
      // silently flattened to a hyphen by an editor or a copy/paste step
      if (trimmed.length) text += NL + '<!-- selftest ' + a + String.fromCharCode(8212) + ' ' + trimmed + ' -->';
    }
    scanned++;
    let m;
    DAMAGE.lastIndex = 0;
    while ((m = DAMAGE.exec(text))) {
      const la = norm(m[1]), lb = norm(m[2]);
      const truth = en.find(([ea, eb]) => norm(ea) === la && norm(eb).endsWith(lb) && norm(eb) !== lb);
      if (truth) {
        hits++;
        flagged++;
        problems.push(loc + '/' + f.replace(/\.astro$/, '') + ': [' + m[0].trim() + ']  english original: ' + truth[0] + '-' + truth[1]);
      }
    }
  }
  per.push({ loc, files: files.length, flagged });
}

// A gate that silently scanned nothing must never look like a pass.
if (locales.length < 8) problems.push('only ' + locales.length + ' localized guide directories found - locale discovery is broken');
if (enFiles.length < 40) problems.push('only ' + enFiles.length + ' english guides found - the English source tree is not where this gate expects it');
if (scanned < 100) problems.push('only ' + scanned + ' pages compared - gate would be a no-op');
if (SELFTEST && hits === 0) problems.push('selftest injected damage but nothing was detected - the rule is blind');

if (AS_JSON) {
  process.stdout.write(JSON.stringify({ locales: per, scanned, orphaned: orphan, hits, problems }, null, 2) + NL);
} else {
  for (const p of per) process.stdout.write('  ' + p.loc + ' files=' + String(p.files).padStart(3) + ' flagged=' + p.flagged + NL);
  // english_without_ranges counts locale pages whose English sibling contains no
  // X-Y range at all (they use single values and standard codes), so this damage
  // class cannot occur there. It is coverage information, not a gap to fix.
  process.stdout.write('numeric-fidelity: locales=' + locales.length + ' compared=' + scanned + ' english_without_ranges=' + orphan + ' violations=' + hits + NL);
  for (const p of problems) process.stdout.write('  VIOLATION ' + p + NL);
}

if (problems.length) {
  process.stdout.write('numeric-fidelity: ' + problems.length + ' problem(s) - a localized number no longer matches its English original' + NL);
  process.exit(1);
}
process.stdout.write('numeric-fidelity: OK' + NL);
