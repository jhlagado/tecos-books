import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const out = new URL('../public/images/live/', import.meta.url);
const W = 720;

const esc = (s) =>
  String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const r0 = (n) => (typeof n === 'number' ? Math.round(n * 100) / 100 : n);

const NARROW = new Set([...'ijltfr.,:;\'"|!()[] ']);
const monoW = (s, size) => String(s).length * size * 0.6;
const sansW = (s, size) => {
  let units = 0;
  for (const ch of String(s)) {
    if (ch >= 'A' && ch <= 'Z') units += 0.68;
    else if (ch >= '0' && ch <= '9') units += 0.56;
    else if (NARROW.has(ch)) units += 0.31;
    else units += 0.53;
  }
  return units * size;
};

/* ---------- Drafting-room SVG primitives (matches Tecos house theme) ---------- */

const rect = (cls, x, y, w, h, r = 4) =>
  `  <rect class="${cls}" x="${r0(x)}" y="${r0(y)}" width="${r0(w)}" height="${r0(h)}" rx="${r}"/>`;

const text = (cls, x, y, s, anchor = 'start') =>
  `  <text class="${cls}" x="${r0(x)}" y="${r0(y)}" text-anchor="${anchor}" xml:space="preserve">${esc(s)}</text>`;

const line = (cls, x1, y1, x2, y2, marker = '') =>
  `  <line class="${cls}" x1="${r0(x1)}" y1="${r0(y1)}" x2="${r0(x2)}" y2="${r0(y2)}"${
    marker ? ` marker-end="url(#${marker})"` : ''
  }/>`;

const eyebrow = (x, y, s, anchor = 'start') =>
  text('cap', x, y, String(s).toUpperCase(), anchor);

const hrule = (y, x1 = 40, x2 = W - 40) => line('rule', x1, y, x2, y);

/**
 * Memory byte strip with generous cells, address ticks above, and optional
 * sub-labels below.
 */
function strip({ x, y, cells, cw = 66, ch = 40 }) {
  const out = [];
  const draw = (c, i) => {
    const cx = x + i * cw;
    out.push(text(c.hi ? 'dim on-sig' : 'dim', cx + cw / 2, y - 9, c.addr, 'middle'));
    out.push(rect(c.hi ? 'bxs' : 'bx', cx, y, cw, ch, 0));
    out.push(text(c.hi ? 'tb on-sig' : 't', cx + cw / 2, y + ch / 2 + 4.5, c.val, 'middle'));
    if (c.sub) {
      out.push(text(c.hi ? 'ns on-sig' : 'dimn', cx + cw / 2, y + ch + 18, c.sub, 'middle'));
    }
  };
  cells.forEach((c, i) => { if (!c.hi) draw(c, i); });
  cells.forEach((c, i) => { if (c.hi) draw(c, i); });
  return out.join('\n');
}

function document(title, desc, height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${height}" viewBox="0 0 ${W} ${height}" role="img" aria-labelledby="figTitle figDesc">
  <title id="figTitle">${esc(title)}</title>
  <desc id="figDesc">${esc(desc)}</desc>
  <defs>
    <style>
      :root {
        --ink:    #111417;
        --ink-2:  #3a4148;
        --dim:    #656d75;
        --rule:   #d0d4d8;
        --fill:   #ffffff;
        --fill-2: #f1f3f2;
        --sig:    #236c4a;
        --sig-bg: #eef6f1;
      }
      @media (prefers-color-scheme: dark) {
        :root {
          --ink:    #e8ecea;
          --ink-2:  #b5beb9;
          --dim:    #828d87;
          --rule:   #38403c;
          --fill:   #1c1f22;
          --fill-2: #24292c;
          --sig:    #6ec996;
          --sig-bg: #182b22;
        }
      }

      .bx      { fill: var(--fill);   stroke: var(--ink);  stroke-width: 1.4; }
      .bxq     { fill: var(--fill-2); stroke: var(--rule); stroke-width: 1.3; }
      .bxs     { fill: var(--sig-bg); stroke: var(--sig);  stroke-width: 1.9; }
      .pill    { fill: var(--fill-2); stroke: var(--rule); stroke-width: 1.1; }
      .pill-s  { fill: var(--fill);   stroke: var(--sig);  stroke-width: 1.2; }
      .sig-dot { fill: var(--sig);    stroke: none; }
      .ink-dot { fill: var(--ink);    stroke: none; }

      .rule    { fill: none; stroke: var(--rule); stroke-width: 1; }
      .tick    { fill: none; stroke: var(--dim);  stroke-width: 1; }
      .ln      { fill: none; stroke: var(--ink);  stroke-width: 1.4; }
      .sline   { fill: none; stroke: var(--sig);  stroke-width: 1.8; }
      .dash    { fill: none; stroke: var(--dim);  stroke-width: 1.2; stroke-dasharray: 4 3; }

      .t       { font: 12.5px ui-monospace, SFMono-Regular, Menlo, monospace; fill: var(--ink); }
      .tb      { font: 600 13px ui-monospace, SFMono-Regular, Menlo, monospace; fill: var(--ink); }
      .ts      { font: 11.5px ui-monospace, SFMono-Regular, Menlo, monospace; fill: var(--ink-2); }
      .nb      { font: 600 13.5px system-ui, -apple-system, "Segoe UI", sans-serif; fill: var(--ink); }
      .ns      { font: 12px system-ui, -apple-system, "Segoe UI", sans-serif; fill: var(--ink-2); }
      .dim     { font: 11px ui-monospace, SFMono-Regular, Menlo, monospace; fill: var(--dim); }
      .dimn    { font: 11.5px system-ui, -apple-system, "Segoe UI", sans-serif; fill: var(--dim); }
      .cap     { font: 700 10px ui-monospace, SFMono-Regular, Menlo, monospace; fill: var(--sig); letter-spacing: 0.12em; }
      .dim-cap { font: 600 9.5px ui-monospace, SFMono-Regular, Menlo, monospace; fill: var(--dim); letter-spacing: 0.1em; }
      .pill-t  { font: 600 11px ui-monospace, SFMono-Regular, Menlo, monospace; fill: var(--ink); }
      .pill-ts { font: 600 11px ui-monospace, SFMono-Regular, Menlo, monospace; fill: var(--sig); }
      .inv     { font: 700 11px ui-monospace, SFMono-Regular, Menlo, monospace; fill: var(--fill); }
      .on-sig  { fill: var(--sig); }
    </style>
    <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
      <path d="M0,0.8 L10,5 L0,9.2 Z" fill="var(--ink)"/>
    </marker>
    <marker id="arS" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
      <path d="M0,0.8 L10,5 L0,9.2 Z" fill="var(--sig)"/>
    </marker>
  </defs>
${body}
</svg>
`;
}

export const figures = new Map();
function add(name, title, desc, height, parts) {
  figures.set(name + '.svg', document(title, desc, height, parts.filter(Boolean).join('\n')));
}

// Two paths through the same Editor and Debugger.
function panel(x, y, title, action, detail, hi = false) {
  return [rect(hi ? 'bxs' : 'bx', x, y, 284, 94),
    eyebrow(x + 16, y + 23, title),
    text('nb', x + 16, y + 49, action),
    text('ns', x + 16, y + 73, detail)].join('\n');
}

add('session', 'From a blank project to a running program',
  'Enter lines in the Editor and save with Ctrl+S. F5 opens the Debugger at 0100h. F5 there runs the program. F2 takes the selection back to the Editor.',
  282, [
    eyebrow(40, 30, 'GREET   /   one project on the card'),
    panel(40, 46, '1   Editor', 'Type the program', 'Save the project with Ctrl+S.', true),
    line('ln', 324, 92, 395, 92, 'ar'), text('tb', 360, 82, 'F5', 'middle'),
    panel(396, 46, '2   Debugger', 'Stop at 0100h', 'The first instruction is ready to run.'),
    line('ln', 538, 140, 538, 168, 'ar'), text('tb', 550, 158, 'F5'),
    panel(396, 169, '3   Console', 'Read the three greetings', 'The LCD shows Program ended.'),
    line('ln', 396, 214, 325, 214, 'ar'), text('tb', 360, 205, 'F2', 'middle'),
    panel(40, 169, '4   Editor', 'Return to the listing', 'Find LEFT and inspect its value.', true)
  ]);

add('counter', 'The address and the value of LEFT',
  'The two bytes 1A 01 in LD (LEFT),A specify address 011Ah. At the second step the Z80 writes 03 to that address. MSG begins in the next byte.',
  284, [
    eyebrow(40, 30, 'Program   /   before the first step'),
    strip({x:40, y:70, cw:74, cells:[
      {addr:'0100',val:'3E',sub:'LD A,n'}, {addr:'0101',val:'03',sub:'count'},
      {addr:'0102',val:'32',sub:'store A'}, {addr:'0103',val:'1A',hi:true,sub:'low'},
      {addr:'0104',val:'01',hi:true,sub:'high'}
    ]}),
    text('nb', 440, 83, 'LD (LEFT),A'),
    text('ns', 440, 104, 'The low byte comes first.'),
    hrule(149),
    eyebrow(40, 174, 'Data   /   after the second step'),
    strip({x:40, y:210, cw:74, ch:30, cells:[
      {addr:'011A',val:'03',hi:true,sub:'LEFT'}, {addr:'011B',val:'48',sub:'H'},
      {addr:'011C',val:'65',sub:'e'}, {addr:'011D',val:'6C',sub:'l'},
      {addr:'011E',val:'6C',sub:'l'}
    ]}),
    text('nb', 440, 218, 'LEFT now holds 03.'),
    text('ns', 440, 239, 'MSG starts at 011Bh.')
  ]);

add('resume', 'The same edit gives two different runs',
  'At AGAIN the count is already 03. After changing the first instruction to LD A,02, resuming leaves three greetings to print. Restarting executes the new instruction and prints two.',
  314, [
    eyebrow(40, 30, 'Editor   /   change the count, save and press F6 to return to AGAIN'),
    rect('bxs', 40, 48, 640, 55),
    text('tb', 360, 80, '0100   LD A,03   →   LD A,02      Ctrl+S', 'middle'),
    ...[182,538].map(x => line('ln',x,103,x,140,'ar')),
    panel(40, 141, 'Resume   /   F5', 'Continue at 0105h', 'LD A,(LEFT) reads the old count.'),
    panel(396, 141, 'Restart   /   F10, Y then F5', 'Start again at 0100h', 'LD A,02 loads the new count.'),
    text('nb', 182, 270, 'LEFT = 03    ·    Three greetings', 'middle'),
    text('nb', 538, 270, 'LEFT = 02    ·    Two greetings', 'middle'),
    text('dimn', 360, 297, 'Each run decrements LEFT to zero.', 'middle')
  ]);

function verifyGeometry(name, src) {
  const problems = [];
  const attrs = (tag) => {
    const map = {};
    for (const m of tag.matchAll(/([\w-]+)="([^"]*)"/g)) map[m[1]] = m[2];
    return map;
  };
  const unesc = (s) => s.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
  const svgAttrs = attrs(src.match(/<svg[^>]*>/)[0]);
  const sw = Number(svgAttrs.width);
  const sh = Number(svgAttrs.height);

  const fonts = {};
  const style = src.match(/<style>([\s\S]*?)<\/style>/)?.[1] ?? '';
  for (const m of style.matchAll(/\.([\w-]+)\s*\{[^}]*?font:\s*([^;]+);/g)) {
    const decl = m[2];
    const size = Number(decl.match(/(\d+(?:\.\d+)?)px/)?.[1] ?? 13);
    fonts[m[1]] = { size, mono: /mono/i.test(decl) };
  }

  const texts = [];
  for (const m of src.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)) {
    const a = attrs(`<text${m[1]}>`);
    const cls = (a.class ?? 't').split(/\s+/)[0];
    const { size, mono } = fonts[cls] ?? { size: 12.5, mono: true };
    const content = unesc(m[2]);
    const w = mono ? monoW(content, size) : sansW(content, size);
    const x = Number(a.x);
    const y = Number(a.y);
    const anchor = a['text-anchor'] ?? 'start';
    const left = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    texts.push({ x: left, y: y - size * 0.78, w, h: size * 1.02, s: content, cls });
  }

  const boxes = [];
  for (const m of src.matchAll(/<rect([^>]*)\/>/g)) {
    const a = attrs(m[0]);
    boxes.push({
      x: Number(a.x),
      y: Number(a.y),
      w: Number(a.width),
      h: Number(a.height),
      cls: a.class ?? '',
    });
  }

  // Canvas bounds with generous outer margin
  for (const el of [...texts, ...boxes]) {
    if (el.x < 16 || el.x + el.w > sw - 16) {
      problems.push(`${name}: horizontal margin tight for "${el.s ?? el.cls}" (${el.x.toFixed(0)}..${(el.x + el.w).toFixed(0)})`);
    }
    if (el.y < 12 || el.y + el.h > sh - 10) {
      problems.push(`${name}: vertical margin tight for "${el.s ?? el.cls}" (${el.y.toFixed(0)}..${(el.y + el.h).toFixed(0)})`);
    }
  }

  // No text collisions
  for (let i = 0; i < texts.length; i += 1) {
    for (let j = i + 1; j < texts.length; j += 1) {
      const a = texts[i];
      const b = texts[j];
      if (a.x + a.w - 2 > b.x && b.x + b.w - 2 > a.x && a.y + a.h - 2 > b.y && b.y + b.h - 2 > a.y) {
        problems.push(`${name}: text overlap "${a.s}" and "${b.s}"`);
      }
    }
  }

  // Generous horizontal padding inside enclosing boxes
  for (const t of texts) {
    if (t.cls === 'inv') continue;
    const cx = t.x + t.w / 2;
    const cy = t.y + t.h / 2;
    const holder = boxes
      .filter((b) => cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h)
      .sort((a, b) => a.w * a.h - b.w * b.h)[0];
    if (!holder) continue;
    const minPad = /pill/.test(holder.cls) ? 5 : 10;
    const leftPad = t.x - holder.x;
    const rightPad = holder.x + holder.w - (t.x + t.w);
    if (leftPad < minPad || rightPad < minPad) {
      problems.push(
        `${name}: tight padding (${leftPad.toFixed(1)}px L, ${rightPad.toFixed(1)}px R) for "${t.s}" in ${holder.w}px ${holder.cls}`,
      );
    }
  }

  assert.deepEqual(problems, [], problems.join('\n'));
}

assert.equal(figures.size, 3);
const check = process.argv.includes('--check');
if (!check) mkdirSync(out, { recursive: true });
for (const [name, svg] of figures) {
  verifyGeometry(name, svg);
  const target = new URL(name, out);
  if (check) assert.equal(readFileSync(target, 'utf8'), svg, `Regenerate ${name}`);
  else writeFileSync(target, svg);
}
console.log(`${check ? 'Verified' : 'Generated'} ${figures.size} LIVE figures in ${fileURLToPath(out)}`);
