import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { displays, screenCells } from './lib/screen-cells.mjs';
import { screenSvg } from './lib/screen-svg.mjs';

const clock = '2026-11-01T12:00:00Z';
const root = resolve(import.meta.dirname, '..');
const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const json = file => JSON.parse(readFileSync(file, 'utf8'));
const cycleLimit = 800_000_000;

export function checkRelease(recipe, current) {
  for (const field of ['rom', 'starter']) {
    if (recipe[field] !== current[field].sha256) {
      throw new Error(`stale ${field}: recipe pins ${recipe[field]}, current is ${current[field].sha256}`);
    }
  }
}

function readPinned(base, { path, sha256 }) {
  const bytes = readFileSync(resolve(base, path));
  const actual = sha(bytes);
  if (actual !== sha256) throw new Error(`${path}: expected SHA-256 ${sha256}, found ${actual}`);
  return bytes;
}

async function loadMachine(tecos) {
  const load = file => import(pathToFileURL(resolve(tecos, file)).href);
  const { Machine, symbolsFromD8 } = await load('host/machine.mjs');
  const { fontBytes } = await load('tools/lib/font.mjs');
  const { CpmVolume } = await load('tools/lib/cpmfs.mjs');
  const { findVolume, parseContainer, volumePayload } = await load('tools/lib/container.mjs');
  const font = Machine.font = fontBytes(tecos);
  return { Machine, symbolsFromD8, font, CpmVolume, findVolume, parseContainer, volumePayload };
}

function settle(m, cycles) {
  const end = m.cycles + cycles;
  m.runUntil(() => m.cycles >= end, cycles + 100_000, 'settling time');
}

function key(m, step) {
  if (step.text !== undefined) {
    assert.match(step.text, /^[\x01-\x7f]+$/, 'type ASCII keys, including Return as \\r');
    m.enqueueInput(step.text, 'matrix');
  } else {
    const [key, mod] = step.matrix;
    assert.ok(step.matrix.length <= 2 && Number.isInteger(key) && key >= 0 && key < 64,
      'matrix key must be a key number from 0 to 63');
    assert.ok(mod === undefined || [0, 1, 2].includes(mod), 'modifier must be 0, 1 or 2');
    m.enqueueKey(key, mod);
  }
  while (m.pending.length) {
    const head = m.pending[0];
    m.runUntil(() => {
      m.pumpInput();
      assert.equal(head.via, 'matrix', 'key has no matrix mapping');
      return m.pending[0] !== head;
    }, 20_000_000, `release of ${JSON.stringify(head.code < 0 ? step.matrix : String.fromCharCode(head.code))}`);
  }
}

function replay(recipe, current, runtime, tecos, recipePath) {
  const card = recipe.card ?? current.starter;
  // readFileSync gives each session its own writable image, including any preparations.
  const sdImage = readPinned(recipe.card ? dirname(recipePath) : tecos, card);
  const { Machine, symbolsFromD8, font, CpmVolume, findVolume, parseContainer, volumePayload } = runtime;
  const prepared = (recipe.files ?? []).map(({ volume, name, path, text = false }) => {
    const bytes = readFileSync(resolve(dirname(recipePath), path));
    const v = findVolume(parseContainer(sdImage), volume);
    const disk = new CpmVolume(volumePayload(sdImage, v), v.g, { readOnly: false });
    disk.write(name, bytes, { text });
    return { volume, name, path, text, sha256: sha(bytes) };
  });
  const rom = readPinned(tecos, current.rom);
  const map = readPinned(tecos, current.symbols);
  const symbols = symbolsFromD8(JSON.parse(map));
  const preparedSha256 = sha(sdImage);
  const frames = [];
  for (const session of recipe.sessions) {
    assert.ok(Object.hasOwn(displays, session.display), `unknown display ${session.display}`);
    const board = displays[session.display].board;
    const m = new Machine({ rom, symbols, sdImage: sdImage.slice(), clock: new Date(clock),
      matrix: true, glcd: board === 'glcd', tms: board === 'vdp' });
    m.runUntil(() => m.ready(), cycleLimit, 'first shell prompt');
    for (const step of session.steps) {
      const actions = ['text', 'matrix', 'frame'].filter(action => Object.hasOwn(step, action));
      assert.equal(actions.length, 1, 'step needs a text, matrix or frame action');
      const cycles = step.cycles ?? 0;
      assert.ok(Number.isInteger(cycles) && cycles >= 0 && cycles <= cycleLimit, 'invalid settling cycles');
      if (actions[0] !== 'frame') key(m, step);
      settle(m, cycles);
      if (actions[0] === 'frame') {
        const cells = screenCells(m, session.display, font);
        for (const [row, text] of Object.entries(step.expect ?? {})) {
          assert.ok(cells.chars[row]?.includes(text),
            `${step.frame} row ${row}: expected ${JSON.stringify(text)}, got ${JSON.stringify(cells.chars[row])}\n${cells.chars.join('\n')}`);
        }
        frames.push({ label: step.frame, note: step.note, display: session.display, cycles: m.cycles, ...cells });
      }
    }
  }
  assert.ok(frames.length, 'recipe needs a frame');
  return {
    version: 1, title: recipe.title,
    provenance: { source: 'Tecos emulator', build: current.build, clock,
      rom: current.rom.sha256, symbols: current.symbols.sha256,
      starter: current.starter.sha256, starterRevision: current.starter.revision,
      card: card.sha256, preparedSha256, files: prepared, font: sha(font),
      recipe: sha(readFileSync(recipePath)) },
    frames
  };
}

function output(file, value, check) {
  let before;
  try {
    before = readFileSync(file, 'utf8');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  if (before === value) return false;
  if (!check) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, value);
  }
  return true;
}

async function main(args) {
  const check = args[0] === '--check';
  if (check) args.shift();
  assert.ok(args.length <= 1 && (!args.length || /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(args[0])),
    'usage: node scripts/screen-figures.mjs [--check] [figure-name]');
  // The RTC model reads local time. Pin it before constructing any Date used by it.
  process.env.TZ = 'UTC';
  const tecos = resolve(process.env.TECOS ?? resolve(root, '../tecos'));
  const dir = resolve(root, 'figures/recipes');
  const names = args.length ? args : readdirSync(dir).filter(file => file.endsWith('.json'))
    .sort().map(file => file.slice(0, -5));
  assert.ok(names.length, 'no figure recipes');
  const current = json(resolve(root, 'figures/current.json'));
  let runtime, failed = false;
  for (const name of names) {
    try {
      const recipePath = resolve(dir, `${name}.json`);
      const recipe = json(recipePath);
      checkRelease(recipe, current);
      const cellsFile = resolve(root, 'figures/captures', `${name}.json`);
      if (check) {
        let saved;
        try {
          saved = json(cellsFile);
        } catch (error) {
          if (error.code !== 'ENOENT') throw error;
        }
        if (saved) checkRelease(saved.provenance, current);
      }
      runtime ??= await loadMachine(tecos);
      const capture = replay(recipe, current, runtime, tecos, recipePath);
      const svg = screenSvg(capture);
      const changes = [
        output(cellsFile, JSON.stringify(capture, null, 2) + '\n', check) && 'cells',
        output(resolve(root, 'public/images/sessions', `${name}.svg`), svg, check) && 'SVG'
      ].filter(Boolean);
      if (!changes.length) console.log(`${name}: identical`);
      else console.log(`${name}: ${check ? 'differs' : 'updated'} (${changes.join(', ')})`);
      if (check && changes.length) failed = true;
    } catch (error) {
      console.error(`${name}: ${error.message}`);
      failed = true;
    }
  }
  if (failed) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  await main(process.argv.slice(2));
}
