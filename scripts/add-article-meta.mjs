// Inserts <ArticleMeta /> right after each guide page's <h1>, so the Article JSON-LD dates and
// author emitted by Layout are also visible to readers (structured-data policy: don't mark up
// content that is not visible on the page).
//
// Idempotent: files that already reference ArticleMeta are skipped, so it can be re-run whenever a
// new guide is added.
//   node scripts/add-article-meta.mjs [--dry]
import { execFileSync } from 'node:child_process';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';

const ROOT = 'src/pages';
const DRY = process.argv.includes('--dry');

function walk(dir) {
  const out = [];
  for (const ent of readdirSync(dir, { withFileTypes: true })) {
    const abs = join(dir, ent.name);
    if (ent.isDirectory()) out.push(...walk(abs));
    // Match on a path SEGMENT: 'guides/x.astro' has no leading slash, so a '/guides/' substring
    // test would silently drop both the English pages and every /xx/guides/ locale page.
    else if (ent.name.endsWith('.astro') && relative(ROOT, abs).split(sep).includes('guides')) out.push(abs);
  }
  return out;
}

const files = walk(ROOT).sort();
const changed = [];
const skipped = [];
const problems = [];

for (const file of files) {
  const text = readFileSync(file, 'utf8');
  if (text.includes('ArticleMeta')) { skipped.push(file); continue; }

  const h1Count = (text.match(/<h1\b/g) || []).length;
  if (h1Count !== 1) { problems.push(`${file}: ${h1Count} <h1> tags (expected exactly 1)`); continue; }

  // Match the component's relative depth to the page's existing Layout import, so en pages get
  // ../../ and /xx/ localized pages get ../../../ automatically.
  const layoutImp = text.match(/import\s+Layout\s+from\s+(['"])([^'"]*layouts\/Layout\.astro)\1/);
  if (!layoutImp) { problems.push(`${file}: Layout import not found`); continue; }
  const metaPath = layoutImp[2].replace('layouts/Layout.astro', 'components/shared/ArticleMeta.astro');

  const at = text.indexOf('</h1>');
  const tail = text.slice(at + 5);
  const eol = tail.match(/^[ \t]*(\r?\n)/);
  const indent = (text.slice(0, text.indexOf('<h1')).match(/\n([ \t]*)$/) || [, ''])[1];
  const body = eol
    ? `</h1>${eol[1]}${indent}<ArticleMeta />`
    : `</h1><ArticleMeta />`;

  // Import goes on the line after the Layout import, reusing that line's terminator.
  const layoutLine = text.match(/import\s+Layout\s+from\s+['"][^'"]*layouts\/Layout\.astro['"];?[ \t]*(\r?\n)/);
  if (!layoutLine) { problems.push(`${file}: Layout import line shape unexpected`); continue; }
  const withImport = text.replace(
    layoutLine[0],
    `${layoutLine[0]}import ArticleMeta from '${metaPath}';${layoutLine[1]}`
  );

  const next = withImport.replace(`</h1>`, body);
  if (!DRY) writeFileSync(file, next, 'utf8');
  changed.push(file);
}

console.log(`${DRY ? '[dry] ' : ''}guide pages=${files.length} inserted=${changed.length} already=${skipped.length} problems=${problems.length}`);
for (const p of problems) console.log('  PROBLEM ' + p);
if (problems.length) process.exitCode = 1;
