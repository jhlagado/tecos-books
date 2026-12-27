import { displays } from './screen-cells.mjs';

const esc = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const cellWidth = 9, cellHeight = 16, inset = 12;

function wrap(value, columns) {
  const lines = [];
  let line = '';
  for (const word of value.split(/\s+/)) {
    if (line && line.length + 1 + word.length > columns) {
      lines.push(line);
      line = '';
    }
    let rest = word;
    while (rest.length > columns) {
      lines.push(rest.slice(0, columns));
      rest = rest.slice(columns);
    }
    line += (line ? ' ' : '') + rest;
  }
  if (line) lines.push(line);
  return lines;
}

const text = (cls, x, y, value) =>
  `<text class="${cls}" x="${x}" y="${y}">${esc(value)}</text>`;
const rect = (cls, x, y, w, h) =>
  `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;

function bitmapPath(bitmap, x, y, width, invert) {
  let d = '';
  for (const [row, bits] of bitmap.entries()) {
    for (let col = 0; col < width; col++) {
      if (bits & (128 >> col)) d += `M${x + col} ${y + row * 1.5}h1v1.5h-1z`;
    }
  }
  return d ? `<path class="pixel${invert ? ' inverted' : ''}" d="${d}"/>` : '';
}

export function screenSvg({ title, frames }) {
  const width = Math.max(264, ...frames.map(frame => frame.cols * cellWidth + inset * 4));
  const labelWidth = Math.floor((width - inset * 2) / cellWidth);
  const description = ['Tecos emulator.'];
  const body = [];
  let y = 6;

  for (const frame of frames) {
    const { chars, inverse, cols, rows, cursor, glyphs = {}, bitmaps = {} } = frame;
    const reversed = new Set(inverse);
    const label = `${frame.label} · ${displays[frame.display].label}`;
    for (const line of wrap(label, labelWidth)) {
      body.push(text('label', inset, y + 15, line));
      y += 18;
    }
    y += 5;
    const height = rows * cellHeight + inset * 2;
    body.push(rect('panel', inset, y, cols * cellWidth + inset * 2, height));
    chars.forEach((line, row) => {
      for (let col = 0; col < cols; col++) {
        const i = row * cols + col;
        const ch = line[col], code = ch.charCodeAt(0);
        const x = inset * 2 + col * cellWidth, top = y + inset + row * cellHeight;
        const invert = reversed.has(i);
        const atCursor = cursor.row === row && cursor.col === col;
        const dark = invert || (atCursor && cursor.mode === 'blink');
        if (dark) {
          body.push(rect('reverse', x, top, cellWidth, cellHeight));
        }
        if (bitmaps[i] || glyphs[code]) {
          body.push(bitmapPath(bitmaps[i] ?? glyphs[code], x + 1, top + 2, bitmaps[i] ? 6 : 5, dark));
        } else if (code > 32 && code <= 255 && !(code >= 127 && code < 160)) {
          body.push(text(dark ? 'cell inverted' : 'cell', x, top + 12, ch));
        }
        if (atCursor && cursor.mode === 'underline') {
          body.push(rect('pixel', x, top + 14, cellWidth, 2));
        }
      }
    });
    y += height;
    if (frame.note) {
      y += 4;
      for (const line of wrap(frame.note, labelWidth)) {
        body.push(text('note', inset, y + 15, line));
        y += 17;
      }
    }
    y += 18;
    const spokenRows = chars.map(line => line.replace(/[\x00-\x1f\x7f-\x9f]/g, ' ').trimEnd()).filter(Boolean);
    description.push(`${label}. ${spokenRows.join('\n')}`);
    if (cursor.mode !== 'off' && cursor.row >= 0 && cursor.col >= 0) {
      description.push(`Cursor at row ${cursor.row + 1}, column ${cursor.col + 1}.`);
    }
    if (frame.note) description.push(frame.note);
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${y}" viewBox="0 0 ${width} ${y}" role="img" aria-labelledby="title description">
<title id="title">${esc(title)}</title>
<desc id="description">${esc(description.join('\n'))}</desc>
<style>
  .paper { fill: #f8f8f4; }
  .panel { fill: #ecf3e6; stroke: #537054; }
  .label, .note, .cell { font: 14px monospace; fill: #17291e; }
  .label { font-weight: bold; }
  .note { font-size: 13px; }
  .reverse, .pixel { fill: #17291e; }
  .inverted { fill: #ecf3e6; }
  @media (prefers-color-scheme: dark) {
    .paper { fill: #181d19; }
    .panel { fill: #222f26; stroke: #78947f; }
    .label, .note, .cell, .reverse, .pixel { fill: #d9eddc; }
    .inverted { fill: #222f26; }
  }
</style>
${rect('paper', 0, 0, width, y)}
${body.join('\n')}
</svg>
`;
}
