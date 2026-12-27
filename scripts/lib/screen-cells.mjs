export const displays = {
  lcd: { board: 'lcd', cols: 20, rows: 4, label: '20 × 4 LCD' },
  glcd: { board: 'glcd', cols: 21, rows: 8, label: '21 × 8 GLCD' },
  'vdp32': { board: 'vdp', cols: 32, rows: 24, label: '32-column VDP' },
  'vdp40': { board: 'vdp', cols: 40, rows: 24, label: '40-column VDP' },
  'vdp80': { board: 'vdp', cols: 80, rows: 24, label: '80-column VDP' }
};

function glcdCells(gdram, font, cols, rows) {
  const glyphs = new Map();
  for (let i = 0; i < font.length; i += 8) {
    const bitmap = font.slice(i, i + 8).join(',');
    if (!glyphs.has(bitmap)) glyphs.set(bitmap, 32 + i / 8);
  }
  const inverse = [], bitmaps = {};
  const chars = Array.from({ length: rows }, (_, row) => {
    let line = '';
    for (let col = 0; col < cols; col++) {
      // The sixth column of every normal glyph is clear.
      const x = col * 6, index = row * cols + col;
      const bitmap = Array.from({ length: 8 }, (_, r) => {
        const offset = (row * 8 + r) * 16 + (x >> 3);
        return ((gdram[offset] * 256 + (gdram[offset + 1] ?? 0)) >> (8 - (x & 7))) & 0xfc;
      });
      const reversed = Boolean(bitmap[0] & 4);
      const normal = reversed ? bitmap.map(bits => bits ^ 0xfc) : bitmap;
      const code = glyphs.get(normal.join(','));
      if (code === undefined) {
        bitmaps[index] = bitmap;
      } else if (reversed) {
        inverse.push(index);
      }
      line += code === undefined ? '\ufffd' : String.fromCharCode(code);
    }
    return line;
  });
  return { chars, inverse, bitmaps };
}

export function screenCells(machine, display, font) {
  const { board, cols, rows } = displays[display];
  if (machine.consoleDisplay() !== board) {
    throw new Error(`expected ${board} console, got ${machine.consoleDisplay()}`);
  }
  const state = machine.tec1g.state;
  if (board === 'lcd') {
    const { lcd, lcdCgram } = state.lcdCtrl;
    const chars = Array.from({ length: rows }, (_, row) =>
      String.fromCharCode(...lcd.slice(row * cols, (row + 1) * cols)));
    const glyphs = {};
    for (const ch of chars.join('')) {
      const code = ch.charCodeAt(0);
      if (code < 16) {
        const start = (code & 7) * 8;
        glyphs[code] = Array.from(lcdCgram.slice(start, start + 8), bits => (bits & 31) << 3);
      }
    }
    return { cols, rows, chars, cursor: machine.lcdCursor(), inverse: [], glyphs };
  }

  const read = name => machine.read(machine.sym(name));
  const row = read('VROW'), col = read('VCOL');
  const cursor = { mode: read('VCURV') === 1 && row < rows && col < cols ? 'inverse' : 'off', row, col };
  if (board === 'glcd') {
    return { cols, rows, cursor, ...glcdCells(state.display.glcdCtrl.glcd, font, cols, rows) };
  }

  const layout = machine.tmsLayout();
  if (layout.cols !== cols || read('VWID') !== cols) {
    throw new Error(`expected ${cols}-column VDP, got ${layout.cols} hardware columns and ${read('VWID')} console columns`);
  }
  const { vram } = state.display.tms9918.stateSnapshot();
  const inverse = [];
  const chars = Array.from({ length: rows }, (_, row) =>
    Array.from(vram.slice(layout.base + row * cols, layout.base + (row + 1) * cols), (byte, col) => {
      if (byte & 0x80) inverse.push(row * cols + col);
      return String.fromCharCode(byte & 0x7f);
    }).join(''));
  return { cols, rows, chars, cursor, inverse };
}
