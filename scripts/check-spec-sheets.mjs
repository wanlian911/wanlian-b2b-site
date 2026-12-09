// Build gate: every EN product must ship a matching spec-sheet PDF.
// Pair to scripts/generate-spec-sheets.mjs (run that first when products.ts changes).
// Node builtins only, same convention as validate-products.mjs.
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const raw = readFileSync(join(ROOT, 'src', 'utils', 'products.ts'), 'utf8');
let js = raw.replace(/export\s+interface\s+Product\s*\{[\s\S]*?\n\}/, '');
js = js.replace(/export\s+const\s+products\s*:\s*Product\[\]\s*=/, 'const products =');
const products = vm.runInNewContext(js + '\n;products;', {}, { timeout: 5000 });
if (!Array.isArray(products) || products.length < 52) {
  console.error('spec-sheet gate: products loader broken, got ' + (products && products.length));
  process.exit(2);
}

const DIR = join(ROOT, 'public', 'assets', 'spec-sheets');
const problems = [];
for (const p of products) {
  if (!/^[a-z0-9-]+$/.test(p.slug)) { problems.push(p.slug + ': slug not filename-safe'); continue; }
  const file = join(DIR, p.slug + '.pdf');
  if (!existsSync(file)) { problems.push(p.slug + ': missing public/assets/spec-sheets/' + p.slug + '.pdf (run scripts/generate-spec-sheets.mjs)'); continue; }
  const size = statSync(file).size;
  if (size < 900) { problems.push(p.slug + '.pdf is only ' + size + ' bytes - too thin to be a real sheet'); continue; }
  const head = readFileSync(file).subarray(0, 9).toString('latin1');
  if (!head.startsWith('%PDF-1.')) problems.push(p.slug + '.pdf: bad header ' + JSON.stringify(head));
  const tail = readFileSync(file).subarray(-16).toString('latin1');
  if (!tail.includes('%%EOF')) problems.push(p.slug + '.pdf: missing %%EOF (truncated write?)');
}
if (problems.length) {
  console.error('spec-sheet gate: ' + problems.length + ' problem(s)');
  for (const m of problems) console.error('  ' + m);
  process.exit(1);
}
console.log('spec-sheet gate: ' + products.length + '/' + products.length + ' product spec sheets present and structurally valid');
