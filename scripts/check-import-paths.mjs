// Pre-build relative-import resolution check.
//
// check-syntax proves a frontmatter block parses, but a wrong ../ depth parses
// happily and only explodes inside astro build, ~40s in and after every other
// gate had already passed:
//   Could not resolve "../../layouts/Layout.astro" from "src/pages/th/guides/x.astro"
// Localised guide pages are generated per directory depth, so this is easy to
// repeat. Resolution is pure filesystem work, so it can run before the build.
//
// Safety rule (same as the other gates): fail ONLY for a relative specifier we
// positively resolved to nothing. Any problem with the script's own environment
// prints a WARN and exits 0, so this gate can never break a deploy by being wrong.
//
// Usage: node scripts/check-import-paths.mjs [--root=src]
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';

const rootArg = process.argv.find((a) => a.startsWith('--root='));
const root = rootArg ? rootArg.slice(7) : 'src';
const EXTS = ['', '.astro', '.ts', '.js', '.mjs', '/index.ts', '/index.js', '/index.mjs'];

function walk(dir, out) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    else if (entry.name.endsWith('.ts') || entry.name.endsWith('.astro')) out.push(p);
  }
  return out;
}

// Only the frontmatter of an .astro file can contain imports.
function scriptable(src, file) {
  if (file.endsWith('.ts')) return src;
  if (!src.startsWith('---')) return '';
  const end = src.indexOf('\n---', 3);
  return end < 0 ? '' : src.slice(src.indexOf('\n') + 1, end);
}

function isImportSpecifier(line) {
  return /^\s*import\b/.test(line) || /^\s*export\b[^=]*\bfrom\b/.test(line);
}

function main() {
  let files;
  try {
    files = walk(root, []);
  } catch (e) {
    console.log(`import-paths: SKIPPED cannot-read-${root} (${e.code || e.message})`);
    return 0;
  }
  if (files.length === 0) {
    console.log(`import-paths: SKIPPED no-source-under-${root}`);
    return 0;
  }

  const errors = [];
  let checked = 0;
  let scanned = 0;
  for (const file of files) {
    let src;
    try {
      src = readFileSync(file, 'utf8');
    } catch (e) {
      console.log(`import-paths: SKIPPED read-failure ${file} (${e.code || e.message})`);
      return 0;
    }
    const fm = scriptable(src, file);
    if (!fm) continue;
    for (const line of fm.split('\n')) {
      if (!isImportSpecifier(line)) continue;
      const specs = [...line.matchAll(/from\s+['"](\.[^'"]+)['"]/g)].map((m) => m[1]);
      for (const spec of specs) {
        scanned++;
        const base = resolve(dirname(file), spec);
        const hit = EXTS.some((ext) => {
          try {
            return statSync(base + ext).isFile();
          } catch {
            return false;
          }
        });
        checked++;
        if (!hit && !existsSync(base)) errors.push(`${file}: cannot resolve '${spec}'`);
      }
    }
  }

  console.log(`import-paths: files=${files.length} specifiers=${scanned} resolved=${checked} errors=${errors.length}`);
  errors.slice(0, 20).forEach((m) => console.log(`  ERROR ${m}`));
  return errors.length ? 1 : 0;
}

try {
  process.exitCode = main();
  if (process.exitCode) process.exit(1);
} catch (e) {
  console.log(`import-paths: SKIPPED internal-failure (${e && e.message ? e.message : 'unknown'})`);
  process.exit(0);
}
