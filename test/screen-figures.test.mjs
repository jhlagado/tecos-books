import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { checkRelease } from '../scripts/screen-figures.mjs';
import { displays, screenCells } from '../scripts/lib/screen-cells.mjs';
import { screenSvg } from '../scripts/lib/screen-svg.mjs';

const read = path => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const current = JSON.parse(read('figures/current.json'));

test('release checks reject a changed ROM or starter independently', () => {
  const pins = { rom: current.rom.sha256, starter: current.starter.sha256 };
  checkRelease(pins, current);
  for (const field of ['rom', 'starter']) {
    const next = { ...current, [field]: { sha256: 'f'.repeat(64) } };
    assert.throws(() => checkRelease(pins, next), new RegExp(`stale ${field}`));
  }
});

test('the recorded figures match their release, recipes and SVGs', () => {
  const recipes = readdirSync(new URL('../figures/recipes/', import.meta.url));
  for (const file of recipes.filter(file => file.endsWith('.json'))) {
    const name = file.slice(0, -5);
    const recipe = read(`figures/recipes/${file}`);
    const capture = JSON.parse(read(`figures/captures/${file}`));
    checkRelease(JSON.parse(recipe), current);
    checkRelease(capture.provenance, current);
    assert.equal(capture.provenance.recipe, createHash('sha256').update(recipe).digest('hex'), name);
    for (const frame of capture.frames) {
      assert.equal(frame.cols, displays[frame.display].cols, name);
      assert.equal(frame.rows, displays[frame.display].rows, name);
      assert.equal(frame.chars.length, frame.rows, name);
      assert.ok(frame.chars.every(row => row.length === frame.cols), name);
      assert.ok(frame.inverse.every(i => i >= 0 && i < frame.cols * frame.rows), name);
    }
    assert.equal(screenSvg(capture), read(`public/images/sessions/${name}.svg`), name);
  }
  const live = JSON.parse(read('figures/captures/live-hello.json')).frames;
  assert.equal(live[0].cursor.mode, 'underline');
  assert.equal(live[1].chars[0][0], '\x04');
  assert.ok(live[1].glyphs[4].some(Boolean));
  const commander = JSON.parse(read('figures/captures/commander-glcd.json')).frames[0];
  assert.equal(commander.inverse.map(i => commander.chars[0][i]).join(''), 'A:BASIC');
});

test('VDP capture keeps screen edges, reversal and the cursor at every width', () => {
  const base = 1024;
  for (const cols of [32, 40, 80]) {
    const vram = new Uint8Array(base + cols * 24).fill(32);
    vram[base] = 0x41;
    vram[vram.length - 1] = 0xda;
    const ram = { VWID: cols, VROW: 23, VCOL: cols - 1, VCURV: 1 };
    const machine = {
      consoleDisplay: () => 'vdp',
      tmsLayout: () => ({ cols, base }),
      tec1g: { state: { display: { tms9918: { stateSnapshot: () => ({ vram }) } } } },
      sym: name => name,
      read: name => ram[name]
    };
    const cells = screenCells(machine, `vdp${cols}`);
    assert.equal(cells.chars[0], 'A'.padEnd(cols));
    assert.equal(cells.chars[23], 'Z'.padStart(cols));
    assert.deepEqual(cells.inverse, [cols * 24 - 1]);
    assert.deepEqual(cells.cursor, { row: 23, col: cols - 1, mode: 'inverse' });
    assert.throws(() => screenCells(machine, cols === 40 ? 'vdp80' : 'vdp40'), /hardware columns/);
  }
});
