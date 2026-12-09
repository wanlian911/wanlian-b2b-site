// Pre-build gate for src/utils/guide-images.ts, plus an optional post-build
// re-read of the emitted HTML (`node scripts/check-guide-images.mjs dist`).
//
// Why this exists: Article.image / og:image are invisible to every other check.
// A typo'd path is a silent 404 in a search result, an -overlay variant puts a
// wall of text into a Google Images thumbnail, and an SVG in og:image can render
// as an empty card in WhatsApp - the channel this business sells through. None of
// those fail a build, so they have to fail here instead.
//
// Node builtins only: CI runs `npm install && npm run build`, and image libraries
// such as sharp are not declared dependencies, so dimensions come from the file
// headers themselves.
//
// Usage: node scripts/check-guide-images.mjs [dist]
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, sep } from 'node:path';

const MIN_PX = 50_000; // Google Article.image: "minimum of 50K pixels when multiplying width and height"
const TEXT_BEARING = /-(overlay|infographic)\.[a-z0-9]+$/i;
const PUBLIC_DIR = 'public';
const LOCALES = ['es', 'ru', 'fr', 'ar', 'pt', 'de', 'tr', 'id', 'vi', 'th'];
const SITE = 'https://wanlian911.com';

const fwd = (p) => p.split(sep).join('/');
const problems = [];
const fail = (msg) => problems.push(msg);

function block(text, marker, label) {
  const start = text.indexOf(marker);
  if (start < 0) { fail('guide-images: ' + label + ' block not found'); return null; }
  const open = text.indexOf('{', start);
  const close = text.indexOf('\n};', open);
  if (open < 0 || close < 0) { fail('guide-images: ' + label + ' block is unbalanced'); return null; }
  return text.slice(open + 1, close);
}

const srcText = readFileSync(join('src', 'utils', 'guide-images.ts'), 'utf8');

const images = new Map();
const imgBlock = block(srcText, 'const GUIDE_IMAGES', 'GUIDE_IMAGES');
if (imgBlock !== null) {
  for (const m of imgBlock.matchAll(/"((?:[^"\\]|\\.)*)":\s*\{\s*src:\s*"((?:[^"\\]|\\.)*)",\s*alt:\s*"((?:[^"\\]|\\.)*)",\s*width:\s*(\d+),\s*height:\s*(\d+)\s*\}/g)) {
    images.set(JSON.parse('"' + m[1] + '"'), {
      src: JSON.parse('"' + m[2] + '"'),
      alt: JSON.parse('"' + m[3] + '"'),
      width: Number(m[4]),
      height: Number(m[5]),
    });
  }
}

const exempt = new Map();
const exemptBlock = block(srcText, 'export const GUIDE_IMAGE_EXEMPTIONS', 'GUIDE_IMAGE_EXEMPTIONS');
if (exemptBlock !== null) {
  for (const m of exemptBlock.matchAll(/^\t"((?:[^"\\]|\\.)*)":\s*"((?:[^"\\]|\\.)*)",/gm)) {
    exempt.set(JSON.parse('"' + m[1] + '"'), JSON.parse('"' + m[2] + '"'));
  }
}

// A parser that silently matched nothing must never report a clean run.
if (images.size < 40) {
  console.error('guide-image gate: only ' + images.size + ' entries parsed - the scanner is broken, not the data');
  process.exit(1);
}

// Registry is the authority on which guides exist at all.
const regText = readFileSync(join('src', 'utils', 'guides.ts'), 'utf8');
const registry = new Set([...regText.matchAll(/href:\s*(['"])([^'"]*\/guides\/([^/'"]+)\/?)\1/g)].map((m) => m[3]));
if (registry.size < 40) {
  console.error('guide-image gate: only ' + registry.size + ' registry hrefs parsed - the scanner is broken, not the data');
  process.exit(1);
}

for (const slug of registry) {
  if (images.has(slug) && exempt.has(slug)) fail(slug + ': listed as both mapped and exempt');
  if (!images.has(slug) && !exempt.has(slug)) fail(slug + ': published guide with neither an image nor a documented exemption');
}
for (const slug of images.keys()) if (!registry.has(slug)) fail(slug + ': mapped but not present in the guides registry');
for (const [slug, why] of exempt) {
  if (!why || why.trim().length < 20) fail(slug + ': exemption reason is too thin to survive review');
  if (!registry.has(slug)) fail(slug + ': exempted but not present in the guides registry');
}

function headerDims(buf) {
  if (buf.length > 24 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) {
    return { type: 'png', w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  }
  if (buf.length > 30 && buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') {
    const fcc = buf.toString('ascii', 12, 16);
    if (fcc === 'VP8 ') return { type: 'webp', w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
    if (fcc === 'VP8X') return { type: 'webp', w: 1 + buf.readUIntLE(24, 3, true), h: 1 + buf.readUIntLE(27, 3, true) };
    if (fcc === 'VP8L') {
      return {
        type: 'webp',
        w: 1 + ((buf[21] | (buf[22] << 8) | (buf[23] << 16)) & 0x3fff),
        h: 1 + (((buf[23] >> 6) | (buf[24] << 2) | (buf[25] << 10)) & 0x3fff),
      };
    }
    return { type: 'webp/' + fcc.trim(), w: null, h: null };
  }
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let i = 2;
    while (i + 9 < buf.length) {
      if (buf[i] !== 0xff) { i += 1; continue; }
      const marker = buf[i + 1];
      const isSof = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
      if (isSof) return { type: 'jpg', w: buf.readUInt16BE(i + 7), h: buf.readUInt16BE(i + 5) };
      if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
      i += 2 + buf.readUInt16BE(i + 2);
    }
    return { type: 'jpg', w: null, h: null };
  }
  return null;
}

for (const [slug, e] of images) {
  if (!e.src || !e.src.startsWith('/')) { fail(slug + ': src is not site-relative: ' + e.src); continue; }
  if (/\ssvg$/i.test(e.src) || e.src.toLowerCase().endsWith('.svg')) { fail(slug + ': SVG cannot be used for og:image: ' + e.src); continue; }
  if (TEXT_BEARING.test(e.src)) fail(slug + ': annotated/text-bearing asset cannot be the social card image: ' + e.src);
  if (!e.alt || e.alt.trim().length < 3) fail(slug + ': empty alt: ' + e.src);
  if (/^wanlian/i.test(e.alt) && !/valve|hydrant|coupling|nozzle|hose|cannon|monitor|sprinkler|meter|strainer|extinguisher|preventer|indicator|gate|butterfly|check/i.test(e.alt)) {
    fail(slug + ': alt looks like a brand placeholder rather than a photo description: ' + e.alt);
  }
  const disk = join(PUBLIC_DIR, fwd(e.src));
  if (!existsSync(disk)) { fail(slug + ': image file missing: ' + e.src); continue; }
  const d = headerDims(readFileSync(disk));
  if (!d || !d.w || !d.h) { fail(slug + ': image dimensions unparsable (' + e.src + '), it is not a format Google indexes'); continue; }
  if (d.w * d.h < MIN_PX) fail(slug + ': image is below Google\'s 50k px minimum: ' + e.src + ' ' + d.w + 'x' + d.h);
  // The recorded box must still describe these bytes, otherwise og:image:width
  // is a lie and the file was swapped under the same name.
  if (d.w !== e.width || d.h !== e.height) fail(slug + ': recorded ' + e.width + 'x' + e.height + ' but ' + e.src + ' is ' + d.w + 'x' + d.h);
}

if (problems.length) {
  console.error('guide images need fixing:');
  for (const p of problems) console.error('   ' + p);
  process.exit(1);
}
console.log('guide-image gate: registry=' + registry.size + ' mapped=' + images.size + ' exempt=' + exempt.size + ' findings=' + problems.length);

// Post-build: confirm the pages actually emitted the tags the data promises.
const distArg = process.argv[2];
if (distArg) {
  const htmlProblems = [];
  const checkHtml = (file, slug, entry) => {
    const html = readFileSync(file, 'utf8');
    const wantOg = SITE + entry.src;
    if (!html.includes('property="og:image" content="' + wantOg + '"')) htmlProblems.push(fwd(file) + ': og:image is not ' + wantOg);
    if (!html.includes('property="og:image:alt"')) htmlProblems.push(fwd(file) + ': og:image:alt missing');
    if (!html.includes('"@type":"Article"')) htmlProblems.push(fwd(file) + ': Article JSON-LD missing');
    if (!html.includes('"@type":"ImageObject"')) htmlProblems.push(fwd(file) + ': Article.image ImageObject missing');
  };
  let pages = 0;
  for (const [slug, entry] of images) {
    const en = join(distArg, 'guides', slug, 'index.html');
    if (!existsSync(en)) { htmlProblems.push('guide page missing from dist: ' + fwd(en)); continue; }
    pages++;
    checkHtml(en, slug, entry);
    for (const loc of LOCALES) {
      const p = join(distArg, loc, 'guides', slug, 'index.html');
      if (!existsSync(p)) continue; // this locale does not publish the guide
      pages++;
      checkHtml(p, slug, entry);
    }
  }
  // And the inverse: an exempt guide must not be shipping a fake Article.image.
  for (const slug of exempt.keys()) {
    const en = join(distArg, 'guides', slug, 'index.html');
    if (!existsSync(en)) continue;
    if (readFileSync(en, 'utf8').includes('"@type":"ImageObject"')) htmlProblems.push(fwd(en) + ': exempt guide still emits an Article.image');
  }
  if (htmlProblems.length) {
    console.error('emitted guide HTML is wrong:');
    for (const p of htmlProblems.slice(0, 40)) console.error('   ' + p);
    if (htmlProblems.length > 40) console.error('   ... and ' + (htmlProblems.length - 40) + ' more');
    process.exit(1);
  }
  console.log('guide-image gate: checked ' + pages + ' emitted guide pages across all locales');
}
