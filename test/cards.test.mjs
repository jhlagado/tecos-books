import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';

function listing(chapter, filename) {
  return execFileSync('python3', ['-B', '-c',
    'import sys; from scripts.cards import listing; print(listing(*sys.argv[1:]))',
    chapter, filename], { cwd: new URL('../', import.meta.url), encoding: 'utf8' });
}

test('the capture cards use the complete lesson programs', () => {
  const banner = listing('tec-os/02-make-a-small-program.md', 'BANNER.ASM');
  assert.match(banner, /"Hello from Tecos"/);
  const line = listing('tec-os/09-call-tec-os.md', 'LINE.ASM');
  assert.match(line, /ld de,BUF\b[\s\S]*ld c,10\b[\s\S]*ld de,GOT\b/);
  assert.match(line, /^GOT:.*"GOT"/m);
  assert.match(line, /^BUF: db 20,0/m);
});
