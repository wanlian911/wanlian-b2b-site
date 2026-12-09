// Codemod: make every guide registry `date` equal the git-derived publication date of the
// page it links to, so a list card can never contradict the article it points at.
//
// Why this exists: the registries carried a hand-maintained content-authoring batch month
// ('2026-09'), while a locale page's Article markup publishes its git add date
// ('Published Oct 11, 2026'). Both were true in isolation, but after the Article markup went
// live 246 of 572 cards disagreed with the article behind them - the same document showing two
// publication dates on one site. Publication dates are a factual claim, so there is exactly one
// source of truth: src/utils/guide-dates.json, written by scripts/gen-guide-dates.mjs.
//
// Run gen-guide-dates.mjs first when guide pages are added, then this script.
// Both are idempotent; the date is written as full ISO YYYY-MM-DD so it is locale-neutral and
// sorts correctly (the corpus is not sorted by date today, but a bare '2026' is not sortable).
//
// Usage: node scripts/sync-registry-dates.mjs [--dry|--check]
// --check is the npm-build gate form: reports drift, writes nothing, exit 1.
// Default form rewrites in place. Exit 1 if any registry href has no git date, or if the
// date/href counts disagree per file.

import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const U = join(ROOT, 'src', 'utils');
const DATES_PATH = join(U, 'guide-dates.json');
const DRY = process.argv.indexOf('--dry') >= 0;
const CHECK = process.argv.indexOf('--check') >= 0;
const NL = String.fromCharCode(10);

const problems = [];
if (!existsSync(DATES_PATH)) {
  problems.push('missing ' + relative(ROOT, DATES_PATH) + ' - run scripts/gen-guide-dates.mjs first');
}

let dates = {};
if (!problems.length) {
  try {
    dates = JSON.parse(readFileSync(DATES_PATH, 'utf8'));
  } catch (e) {
    problems.push('guide-dates.json is not valid JSON: ' + e.message);
  }
}

const HREF_RE = /href:\s*(["'])([^"']+)\1/g;
const DATE_RE = /date:\s*(["'])([^"']*)\1/g;
const ISO = /^\d{4}-\d{2}-\d{2}$/;

const files = existsSync(U)
  ? readdirSync(U).filter((f) => /^guides(\.[a-z]{2})?\.ts$/.test(f)).sort()
  : [];
if (files.length < 11) problems.push('expected 11+ registry files, found ' + files.length + ' - scanner is blind');

let changed = 0;
let already = 0;
let entries = 0;
const lines = [];

for (const f of files) {
  const abs = join(U, f);
  const text = readFileSync(abs, 'utf8');
  const eol = text.indexOf(String.fromCharCode(13) + NL) >= 0 ? String.fromCharCode(13) + NL : NL;
  const hrefs = [...text.matchAll(HREF_RE)];
  const dateMatches = [...text.matchAll(DATE_RE)];
  if (!hrefs.length) { problems.push(f + ': parsed 0 hrefs'); continue; }
  if (hrefs.length !== dateMatches.length) {
    problems.push(f + ': ' + hrefs.length + ' hrefs but ' + dateMatches.length + ' date fields - refusing to guess pairings');
    continue;
  }

  let out = '';
  let at = 0;
  let localChanged = 0;
  let hi = 0;
  for (const d of dateMatches) {
    while (hi + 1 < hrefs.length && hrefs[hi + 1].index < d.index) hi++;
    const href = hrefs[hi][2];
    const g = dates[href];
    if (!g) { problems.push(f + ': no git date for ' + href); continue; }
    const want = g.published;
    if (!ISO.test(want)) { problems.push(f + ': git date for ' + href + ' is not YYYY-MM-DD: ' + want); continue; }
    if (d[2] === want) { already++; continue; }
    entries++;
    if (CHECK) continue;
    out += text.slice(at, d.index) + 'date: ' + d[1] + want + d[1];
    at = d.index + d[0].length;
    localChanged++;
  }

  if (!localChanged) {
    if (CHECK && entries) lines.push('  ' + f.padEnd(16) + ' entries=' + hrefs.length + '  drift=' + entries);
    else lines.push('  ' + f.padEnd(16) + ' entries=' + hrefs.length + '  unchanged');
    continue;
  }
  out += text.slice(at);
  if (!DRY) writeFileSync(abs, out, 'utf8');
  changed += localChanged;
  lines.push('  ' + f.padEnd(16) + ' entries=' + hrefs.length + '  ' + (DRY ? 'wouldChange' : 'changed') + '=' + localChanged);
}

for (const l of lines) process.stdout.write(l + NL);
process.stdout.write(
  'registry date sync: files=' + files.length + ' ' + (CHECK ? 'drift' : (DRY ? 'would_change' : 'changed')) + '=' +
  (CHECK ? entries : changed) + ' already=' + already + ' problems=' + problems.length + NL);

if (problems.length) {
  for (const p of problems.slice(0, 40)) process.stdout.write('  PROBLEM ' + p + NL);
  process.exit(1);
}
if (CHECK && entries) {
  process.stdout.write('registry dates drift from git guide-dates.json - run: node scripts/sync-registry-dates.mjs' + NL);
  process.exit(1);
}
if (!changed && !already && !CHECK) {
  process.stdout.write('nothing matched - the codemod is inert' + NL);
  process.exit(1);
}
process.exit(0);
