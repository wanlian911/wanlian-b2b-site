// Generates one data-driven PDF specification sheet per EN product into
// public/assets/spec-sheets/<slug>.pdf. Deterministic: same products.ts -> same bytes.
//
// Why hand-rolled PDF: CI runs `npm install && npm run build` with no image/PDF
// libraries declared (see check-guide-images.mjs header), so the generator sticks
// to Node builtins (fs/vm/zlib) and base-14 Helvetica with WinAnsiEncoding.
//
// Content rules (B2, 2026-12-09):
// - Only fields present in products.ts are printed; missing fields are skipped.
// - No prices, no lead times, no MOQ: pricing lives in the quotation workflow.
// - Certification/standard strings are reproduced verbatim and marked as
//   manufacturer claims to verify at the issuing body.
// - Φ/≤/≥ are normalised to the diameter/ASCII equivalents the base fonts can
//   draw; CJK glosses inside EN data are stripped (and logged) because base-14
//   WinAnsi fonts have no CJK glyphs.
//
// Usage: node scripts/generate-spec-sheets.mjs [--out=public/assets/spec-sheets]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { deflateSync } from 'node:zlib';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_ARG = process.argv.find((a) => a.startsWith('--out='));
const OUT_DIR = join(ROOT, OUT_ARG ? OUT_ARG.slice(6) : join('public', 'assets', 'spec-sheets'));
const SITE = 'https://wanlian911.com';
const PUBLISHED_ON = '9 December 2026'; // frozen on purpose: byte-stable regeneration

// ---------- data (same loader convention as validate-products.mjs) ----------
const raw = readFileSync(join(ROOT, 'src', 'utils', 'products.ts'), 'utf8');
let js = raw.replace(/export\s+interface\s+Product\s*\{[\s\S]*?\n\}/, '');
js = js.replace(/export\s+const\s+products\s*:\s*Product\[\]\s*=/, 'const products =');
const products = vm.runInNewContext(js + '\n;products;', {}, { timeout: 5000 });
if (!Array.isArray(products) || products.length < 52) {
  console.error('spec-sheets: products loader broken, got ' + (products && products.length));
  process.exit(2);
}

// ---------- text normalisation ----------
const CJK = /[\u3000-\u303F\u3400-\u4DBF\u4E00-\u9FFF\uFF01-\uFF5E]/g;
const HAS_CJK = new RegExp(CJK.source); // stateless copy: .test on /g leaks lastIndex
const WINANSI = {
  '\u20AC': 0x80, '\u201A': 0x82, '\u0192': 0x83, '\u201E': 0x84, '\u2026': 0x85,
  '\u2020': 0x86, '\u2021': 0x87, '\u02C6': 0x88, '\u2030': 0x89, '\u0160': 0x8A,
  '\u2039': 0x8B, '\u0152': 0x8C, '\u017D': 0x8E, '\u2018': 0x91, '\u2019': 0x92,
  '\u201C': 0x93, '\u201D': 0x94, '\u2022': 0x95, '\u2013': 0x96, '\u2014': 0x97,
  '\u02DC': 0x98, '\u2122': 0x99, '\u0161': 0x9A, '\u203A': 0x9B, '\u0153': 0x9C,
  '\u017E': 0x9E, '\u0178': 0x9F,
};
const normalize = (label, s, log) => {
  let out = String(s)
    .replace(/[\u03A6\u03C6]/g, '\u00D8') // Phi -> O with stroke (draws as diameter mark)
    .replace(/\u2264/g, '<=').replace(/\u2265/g, '>=')
    .replace(/[\u2032\u2033]/g, '');
  if (HAS_CJK.test(out)) {
    const before = out;
    out = out.replace(CJK, '').replace(/\(\s*\)/g, '').replace(/\s{2,}/g, ' ')
      .replace(/\s+([,;.])/g, '$1').trim();
    log.push(`${label}: stripped CJK gloss (${before} -> ${out})`);
  }
  return out;
};
const encode = (s, where) => {
  let bytes = '';
  for (const ch of s) {
    const c = ch.codePointAt(0);
    if (c === 0x0A || c === 0x0D) throw new Error(where + ': raw newline in inline text');
    if (c >= 32 && c <= 126) bytes += ch;
    else if (c >= 0xA1 && c <= 0xFF) bytes += ch;
    else if (WINANSI[ch] !== undefined) bytes += String.fromCharCode(WINANSI[ch]);
    else throw new Error(where + ': char U+' + c.toString(16) + ' not drawable: ' + JSON.stringify(s));
  }
  return bytes;
};
// ---------- widths + wrapping (Helvetica AFM) ----------
const HW = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,
556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,
667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,
278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
const XW = { 0x2013:556,0x2014:1000,0x2018:190,0x2019:190,0x201C:333,0x201D:333,0x2022:350,0x2026:1000,0x2122:980,0x00B0:400,0x00D8:778,0x00B1:584,0x00D7:584,0x00B5:556,0x20AC:1000 };
const textWidth = (s, size) => {
  let w = 0;
  for (const ch of s) {
    const c = ch.codePointAt(0);
    w += c >= 32 && c <= 126 ? HW[c - 32] : (XW[c] ?? 556);
  }
  return (w * size) / 1000;
};
const wrap = (s, maxW, size) => {
  const words = String(s).split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (let word of words) {
    while (textWidth(word, size) > maxW) { // hard-break pathological tokens
      let cut = word.length;
      while (cut > 1 && textWidth(word.slice(0, cut), size) > maxW) cut--;
      if (line) { lines.push(line); line = ''; }
      lines.push(word.slice(0, cut));
      word = word.slice(cut);
    }
    const cand = line ? line + ' ' + word : word;
    if (textWidth(cand, size) <= maxW) line = cand;
    else { lines.push(line); line = word; }
  }
  if (line) lines.push(line);
  return lines.length ? lines : [''];
};

// ---------- PDF writer ----------
const PAGE_W = 595, PAGE_H = 842, M = 48;
const esc = (s) => s.replace(/([\\()])/g, '\\$1');
const BLUE = '0.07 0.20 0.42 rg', RED = '0.78 0.06 0.18 rg', DARK = '0.10 0.11 0.13 rg',
  GRAY = '0.42 0.44 0.47 rg', LIGHT = '0.96 0.97 0.98 rg', LINE = '0.82 0.84 0.86 rg';
const draw = (ops, x, y, size, bold, color, text) => {
  ops.push(color, `BT /${bold ? 'F2' : 'F1'} ${size} Tf 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${esc(text)}) Tj ET`);
};
const rect = (ops, color, x, y, w, h, stroke) => {
  ops.push(color, stroke ? `${x} ${y} ${w} ${h} re S` : `${x} ${y} ${w} ${h} re f`);
};
function buildPdf(pages) {
  const bodies = [];
  const firstPage = 5;
  bodies[1] = Buffer.from('<< /Type /Catalog /Pages 2 0 R >>', 'latin1');
  bodies[2] = Buffer.from(`<< /Type /Pages /Kids [${pages.map((_, i) => `${firstPage + 2 * i} 0 R`).join(' ')}] /Count ${pages.length} >>`, 'latin1');
  bodies[3] = Buffer.from('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>', 'latin1');
  bodies[4] = Buffer.from('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>', 'latin1');
  pages.forEach((ops, i) => {
    const pageNo = firstPage + 2 * i, contNo = pageNo + 1;
    bodies[pageNo] = Buffer.from(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contNo} 0 R >>`, 'latin1');
    const data = deflateSync(Buffer.from(ops.join('\n') + '\n', 'latin1'));
    bodies[contNo] = Buffer.concat([
      Buffer.from(`<< /Filter /FlateDecode /Length ${data.length} >>\nstream\n`, 'latin1'),
      data,
      Buffer.from('\nendstream', 'latin1'),
    ]);
  });
  const chunks = [Buffer.from('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n', 'latin1')];
  const offsets = [];
  let pos = chunks[0].length;
  for (let n = 1; n < bodies.length; n++) {
    offsets[n] = pos;
    const head = Buffer.from(`${n} 0 obj\n`, 'latin1');
    const tail = Buffer.from('\nendobj\n', 'latin1');
    chunks.push(head, bodies[n], tail);
    pos += head.length + bodies[n].length + tail.length;
  }
  const xrefAt = pos;
  let xref = `xref\n0 ${bodies.length}\n0000000000 65535 f \n`;
  for (let n = 1; n < bodies.length; n++) xref += String(offsets[n]).padStart(10, '0') + ' 00000 n \n';
  xref += `trailer\n<< /Size ${bodies.length} /Root 1 0 R >>\nstartxref\n${xrefAt}\n%%EOF\n`;
  chunks.push(Buffer.from(xref, 'latin1'));
  return Buffer.concat(chunks);
}

// ---------- per-product layout ----------
function specSheet(product, log) {
  const pages = [];
  let ops = null, y = 0;
  const startPage = (cont) => { pages.push(ops = []); y = PAGE_H - M; if (cont) { draw(ops, M, y, 8, false, GRAY, product.name + ' - specification sheet (continued)'); y -= 16; } };
  const ensure = (h) => { if (y - h < 88) { startPage(true); } };
  startPage(false);

  rect(ops, BLUE, 0, PAGE_H - 58, PAGE_W, 58);
  draw(ops, M, PAGE_H - 26, 11, true, '1 1 1 rg', 'QUANZHOU WANLIAN FLUID EQUIPMENT CO., LTD.');
  draw(ops, M, PAGE_H - 42, 8, false, '0.75 0.83 0.95 rg', 'PRODUCT SPECIFICATION SHEET - FIRE PROTECTION & FLUID EQUIPMENT');
  const tag = 'WANLIAN911.COM';
  draw(ops, PAGE_W - M - textWidth(tag, 8), PAGE_H - 42, 8, true, '1 1 1 rg', tag);
  y = PAGE_H - 84;

  for (const line of wrap(normalize('name', product.name, log), PAGE_W - 2 * M, 15)) { draw(ops, M, y, 15, true, DARK, encode(line, product.slug + '.name')); y -= 19; }
  y -= 2;
  const meta = [
    `Category: ${product.category}    Model/SKU ref: ${product.id}`,
    `Reference page: ${SITE}/products/${product.slug}/`,
    `Specification data reproduced from wanlian911.com as published on ${PUBLISHED_ON}.`,
  ];
  for (const mLine of meta) { draw(ops, M, y, 8.5, false, GRAY, encode(normalize('meta', mLine, log), 'meta')); y -= 12; }
  y -= 4; rect(ops, LINE, M, y, PAGE_W - 2 * M, 0.8); y -= 18;

  const desc = wrap(normalize('description', product.description, log), PAGE_W - 2 * M, 9);
  ensure(desc.length * 12 + 8);
  for (const d of desc) { draw(ops, M, y, 9, false, DARK, encode(d, product.slug + '.desc')); y -= 12; }
  y -= 10;

  const section = (title) => {
    ensure(46);
    rect(ops, RED, M, y - 1.5, 14, 3);
    draw(ops, M + 20, y - 3, 10, true, DARK, title.toUpperCase());
    y -= 12; rect(ops, LINE, M, y, PAGE_W - 2 * M, 0.6); y -= 15;
  };
  const kvRows = (rows) => {
    for (const [k, v] of rows) {
      const key = normalize('key:' + k, k, log), val = normalize('val:' + k, v, log);
      const lines = wrap(val, PAGE_W - M - 190, 9);
      const h = Math.max(15, lines.length * 11.5 + 3);
      ensure(h);
      draw(ops, M, y - 1, 7.5, true, GRAY, encode(key.toUpperCase(), 'key'));
      lines.forEach((ln, i) => draw(ops, 190, y - 1 - i * 11.5, 9, i === 0, DARK, encode(ln, 'val')));
      y -= h;
    }
    y -= 6;
  };

  const specs = Object.entries(product.specs ?? {});
  if (specs.length) { section('Technical Specifications'); kvRows(specs); }
  const mats = Object.entries(product.materials ?? {});
  if (mats.length) { section('Parts & Materials'); kvRows(mats); }

  if (product.dimensions && product.dimensions.rows.length) {
    section('Standard Dimensions');
    const { headers, rows } = product.dimensions;
    const colw = (PAGE_W - 2 * M) / headers.length;
    const line = (texts, bold, color, size) => {
      texts.forEach((t, i) => {
        const cx = M + colw * i + (colw - textWidth(String(t), size)) / 2;
        draw(ops, cx, y - size * 0.75, size, bold, color, encode(normalize('dim', String(t), log), 'dim'));
      });
    };
    const header = () => {
      ensure(28);
      rect(ops, LIGHT, M, y - 13, PAGE_W - 2 * M, 15);
      line(headers.map((xh) => xh.toUpperCase()), true, DARK, 6.8);
      y -= 17;
    };
    header();
    rows.forEach((r, ri) => {
      if (y - 13 < 88) { startPage(true); section('Standard Dimensions (continued)'); header(); }
      if (ri % 2 === 1) rect(ops, LIGHT, M, y - 11, PAGE_W - 2 * M, 12);
      line(r, false, DARK, 8);
      y -= 13;
    });
    y -= 10;
  }

  const feats = product.features ?? [];
  if (feats.length) {
    section('Key Features');
    for (const f of feats) {
      const lines = wrap(normalize('feature', f, log), PAGE_W - 2 * M - 14, 8.5);
      ensure(lines.length * 11 + 4);
      draw(ops, M, y, 8.5, false, RED, '\x96'); // en dash in WinAnsi
      lines.forEach((ln, i) => draw(ops, M + 14, y - i * 11, 8.5, false, DARK, encode(ln, 'feature')));
      y -= lines.length * 11 + 3;
    }
    y -= 6;
  }

  section('Notes, Verification and Commercial Terms');
  const notes = [
    'Certification, listing and standard references above reproduce Wanlian\'s published product data. Approval scopes attach to specific models, sizes and end connections: verify each claim against the issuing body (UL, FM, ULC, CE, CCCF or the named standard owner) before specification, and request the per-valve test and material records described at ' + SITE + '/guides/fire-valve-compliance-documents/.',
    'This sheet is a specification summary for project planning. It is not an offer, a quotation or a certification. Pricing, delivery terms and MOQ are handled exclusively through a request for quotation: ' + SITE + '/contact/',
  ];
  for (const n of notes) {
    const lines = wrap(n, PAGE_W - 2 * M - 4, 7.5);
    ensure(lines.length * 10 + 6);
    lines.forEach((ln) => { draw(ops, M + 2, y, 7.5, false, GRAY, encode(ln, 'note')); y -= 10; });
    y -= 6;
  }

  pages.forEach((pageOps, i) => {
    rect(pageOps, LINE, M, 52, PAGE_W - 2 * M, 0.6);
    draw(pageOps, M, 40, 7, false, GRAY, 'Quanzhou Wanlian Fluid Equipment Co., Ltd. - wanlian911.com - ' + normalize('fn', product.name, log).slice(0, 70));
    const pg = `Page ${i + 1} of ${pages.length}`;
    draw(pageOps, PAGE_W - M - textWidth(pg, 7), 40, 7, false, GRAY, pg);
  });
  return buildPdf(pages);
}

// ---------- main ----------
mkdirSync(OUT_DIR, { recursive: true });
const allLog = [];
for (const product of products) {
  const log = [];
  const pdf = specSheet(product, log);
  writeFileSync(join(OUT_DIR, product.slug + '.pdf'), pdf);
  allLog.push(...log);
}
console.log('spec-sheets: ' + products.length + ' PDFs written under ' + OUT_DIR);
if (allLog.length) { console.log('normalisations (' + allLog.length + '):'); for (const l of allLog) console.log('  ' + l); }
