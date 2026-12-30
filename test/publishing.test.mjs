import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { catalogue } from '../scripts/catalogue.mjs';
import { checkLinks } from '../scripts/site-links.mjs';
import { checkBranding } from '../scripts/branding.mjs';

function temporary(run) {
  const root = mkdtempSync(join(tmpdir(), 'tec-os-publishing-'));
  try { run(root); } finally { rmSync(root, { recursive: true, force: true }); }
}

test('an additional book gets its own ordered navigation and chapter groups', () => temporary(root => {
  const books = [{ id: 'first', title: 'First', label: 'First book', parent: 'First', description: 'First volume' }, { id: 'second', title: 'Second', label: 'Second book', parent: 'Second', description: 'Second volume' }];
  writeFileSync(join(root, 'books.json'), JSON.stringify(books));
  for (const book of books) {
    const dir = join(root, 'content', book.id);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.md'), '# ' + book.title);
    for (const n of [2, 1]) writeFileSync(join(dir, `${n}.md`), `---\ntitle: Chapter ${n}\nparent: ${book.parent}\nnav_order: ${n}\nnav_group: Reading\n---\n# Chapter ${n}`);
  }
  const result = catalogue(root);
  assert.deepEqual(result.map(book => book.link), ['/first/', '/second/']);
  assert.deepEqual(result[1].sidebar[1].items.map(item => item.link), ['/second/1.html', '/second/2.html']);
  assert.ok(!JSON.stringify(result[1].sidebar).includes('/first/'));
  books[1].id = '../private';
  writeFileSync(join(root, 'books.json'), JSON.stringify(books));
  assert.throws(() => catalogue(root), /Invalid or duplicate/);
}));

test('built link checks distinguish pages, assets, encoded fragments and absent targets', () => temporary(root => {
  mkdirSync(join(root, 'book'));
  writeFileSync(join(root, 'index.html'), '<a href="/book/">Book</a><a href="https://tec-os.org/book/#a%20b">Section</a><img src="/mark.svg"><a href="https://example.org/">External</a>');
  writeFileSync(join(root, 'book/index.html'), '<h1 id="a b">A</h1><a href="../">Home</a>');
  writeFileSync(join(root, 'mark.svg'), '<svg/>');
  assert.deepEqual(checkLinks(root, 'https://tec-os.org').errors, []);
  writeFileSync(join(root, 'index.html'), '<a href="/book/#missing">Missing fragment</a><img src="/missing.svg"><a href="/absent.html">Missing page</a>');
  const errors = checkLinks(root, 'https://tec-os.org').errors;
  assert.equal(errors.length, 3);
  assert.ok(errors.some(error => error.includes('missing fragment')));
  assert.ok(errors.some(error => error.includes('/missing.svg')));
  assert.ok(errors.some(error => error.includes('/absent.html')));
}));

test('rendered branding rejects misspellings in titles, metadata, marks and ordinary text', () => {
  const page = '<html><head><title>First session | Tecos</title><meta property="og:site_name" content="Tecos"></head><body><svg class="mark" aria-label="Tecos"></svg><h1>Tecos library</h1><p>https://tec-os.org · content/tec-os/ · tec-os-documentation</p><pre>historical literal: TechOS</pre><pre>TEC-OS 0.1 for TEC-1G</pre><code>Hello from TEC-OS.</code><script>const old = "Tech-OS";</script></body></html>';
  assert.deepEqual(checkBranding(page), []);
  for (const [from, to] of [
    ['First session | Tecos', 'First session | TechOS'],
    ['content="Tecos"', 'content="Tech-OS"'],
    ['aria-label="Tecos"', 'aria-label="TechOS"'],
    ['Tecos library', 'TechOS library'],
    ['First session | Tecos', 'First session | TEC-OS'],
    ['content="Tecos"', 'content="TEC-OS"'],
    ['aria-label="Tecos"', 'aria-label="TEC-OS"'],
    ['Tecos library', 'TEC-OS library'],
    ['Tecos library', 'tec-os library']
  ]) assert.ok(checkBranding(page.replace(from, to)).length, `${from}: the incorrect spelling must fail`);
});

function flattenSidebar(items) {
  const links = [];
  for (const item of items) {
    if (item.link) links.push(item.link);
    if (item.items) links.push(...flattenSidebar(item.items));
  }
  return links;
}

test('a grouped book exposes one ordered sidebar across all constituent routes', () => temporary(root => {
  const books = [{
    id: 'alpha',
    title: 'Alpha Course',
    label: 'Alpha Course',
    description: 'Two-part course',
    parts: [
      { id: 'alpha', title: 'Part Alpha', parent: 'Alpha' },
      { id: 'beta', title: 'Part Beta', parent: 'Beta' }
    ]
  }];
  writeFileSync(join(root, 'books.json'), JSON.stringify(books));
  for (const part of books[0].parts) {
    const dir = join(root, 'content', part.id);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.md'), '# ' + part.title);
    for (const n of [2, 1]) {
      writeFileSync(join(dir, `${n}.md`), `---\ntitle: ${part.parent} ${n}\nparent: ${part.parent}\nnav_order: ${n}\n---\n# ${part.parent} ${n}`);
    }
  }
  const [course] = catalogue(root);
  assert.deepEqual(course.routes, ['/alpha/', '/beta/']);
  assert.deepEqual(flattenSidebar(course.sidebar), [
    '/alpha/', '/alpha/1.html', '/alpha/2.html',
    '/beta/', '/beta/1.html', '/beta/2.html'
  ]);
  books[0].parts[1].id = '../private';
  writeFileSync(join(root, 'books.json'), JSON.stringify(books));
  assert.throws(() => catalogue(root), /Invalid or duplicate part id/);
  books[0].parts[1].id = 'alpha';
  writeFileSync(join(root, 'books.json'), JSON.stringify(books));
  assert.throws(() => catalogue(root), /Invalid or duplicate part id/);
}));

test('the five-book library groups all twelve guides with coherent traversal and excludes unpublished directories', () => {
  const books = catalogue();
  assert.deepEqual(
    books.map(book => ({ id: book.id, title: book.title, parts: book.parts.map(part => part.id) })),
    [
      { id: 'using', title: 'Using Tecos', parts: ['using', 'help', 'shell', 'commander', 'vol'] },
      { id: 'basic', title: 'Tecos BASIC', parts: ['basic', 'basc'] },
      { id: 'ted', title: 'Assembly language programming', parts: ['ted', 'tas', 'live'] },
      { id: 'tec-os', title: 'Inside Tecos', parts: ['tec-os'] },
      { id: 'workbench', title: 'Workbench', parts: ['workbench'] }
    ]
  );
  for (const book of books) {
    const flat = flattenSidebar(book.sidebar);
    const labels = book.sidebar.map(item => item.text);
    assert.equal(book.sidebar[0].text, book.title, 'First sidebar heading must be full book title: ' + book.id);
    assert.equal(new Set(labels).size, labels.length, 'Duplicate sidebar group label in ' + book.id);
    assert.equal(new Set(flat).size, flat.length, 'Duplicate sidebar link in ' + book.id);
    for (const part of book.parts) {
      assert.ok(book.routes.includes(part.link), 'Missing route ' + part.link);
      assert.ok(flat.includes(part.link), 'Missing part intro in sidebar: ' + part.link);
      for (const chapter of part.chapters) {
        assert.ok(flat.includes(chapter.link), 'Missing chapter in sidebar: ' + chapter.link);
      }
    }
    assert.ok(!flat.some(link => link.startsWith('/tbug/')), 'Unpublished redirect directory in sidebar: ' + book.id);
  }
  const manual = books.find(book => book.id === 'using');
  assert.ok(manual.sidebar.every(item => !item.items));
  const links = flattenSidebar(manual.sidebar);
  assert.deepEqual(links.slice(0, 6), [
    '/using/', '/using/install.html', '/help/', '/using/starter-card.html', '/using/console.html',
    '/using/services.html'
  ]);
  assert.ok(links.indexOf('/using/files.html') < links.indexOf('/shell/'));
  assert.ok(links.indexOf('/shell/') < links.indexOf('/vol/'));
  assert.equal(links.at(-4), '/commander/');
  assert.equal(links.at(-1), '/commander/commander-reference.html');
  const basic = books.find(book => book.id === 'basic');
  const basicFlat = flattenSidebar(basic.sidebar);
  assert.deepEqual(basicFlat.slice(-4), [
    '/basc/compiler-errors-and-run-time-errors.html',
    '/basic/keys-prompts-and-errors.html',
    '/basic/basic-language-reference.html',
    '/basc/commands-and-error-messages.html'
  ]);
  const ted = books.find(book => book.id === 'ted');
  assert.equal(ted.sidebar.at(-1).text, 'Editing and debugging with LIVE');
  const assembly = flattenSidebar(ted.sidebar);
  const live = assembly.indexOf('/live/');
  assert.deepEqual(assembly.slice(live - 1, live + 2), [
    '/tas/directives-operators-limits-and-errors.html', '/live/', '/live/a-greeting-for-mark.html'
  ]);
});

test('multi-part BASIC defers Reference sections and supports fractional nav_order, while engineering starts at 09 without interleaving', () => temporary(root => {
  const books = [
    {
      id: 'basic',
      title: 'Tecos BASIC',
      label: 'Tecos BASIC',
      description: 'BASIC course',
      deferReference: true,
      parts: [
        { id: 'basic', title: 'Tecos BASIC', parent: 'BASIC' },
        { id: 'basc', title: 'From BASIC listing to Tecos command', parent: 'BASC' }
      ]
    },
    {
      id: 'tec-os',
      title: 'Inside Tecos',
      label: 'Inside Tecos',
      parent: 'Tecos',
      description: 'Internals'
    }
  ];
  writeFileSync(join(root, 'books.json'), JSON.stringify(books));
  for (const dir of ['basic', 'basc', 'tec-os']) {
    mkdirSync(join(root, 'content', dir), { recursive: true });
    writeFileSync(join(root, 'content', dir, 'index.md'), `# ${dir}`);
  }
  writeFileSync(join(root, 'content/basic/01-start.md'), '---\ntitle: Start\nparent: BASIC\nnav_order: 1\nnav_group: Lessons\n---\n');
  writeFileSync(join(root, 'content/basic/02-save.md'), '---\ntitle: Save\nparent: BASIC\nnav_order: 2\nnav_group: Lessons\n---\n');
  writeFileSync(join(root, 'content/basic/loops.md'), '---\ntitle: Loops\nparent: BASIC\nnav_order: 2.5\nnav_group: Lessons\n---\n');
  writeFileSync(join(root, 'content/basic/03-ref.md'), '---\ntitle: Keys\nparent: BASIC\nnav_order: 3\nnav_group: Reference\n---\n');
  writeFileSync(join(root, 'content/basic/04-lang.md'), '---\ntitle: Language\nparent: BASIC\nnav_order: 4\nnav_group: Reference\n---\n');
  writeFileSync(join(root, 'content/basc/01-build.md'), '---\ntitle: Build\nparent: BASC\nnav_order: 1\nnav_group: BASC\n---\n');
  writeFileSync(join(root, 'content/basc/02-errors.md'), '---\ntitle: Errors\nparent: BASC\nnav_order: 2\nnav_group: BASC\n---\n');
  writeFileSync(join(root, 'content/basc/03-ref.md'), '---\ntitle: BASC ref\nparent: BASC\nnav_order: 3\nnav_group: Reference\n---\n');

  writeFileSync(join(root, 'content/tec-os/01-setup.md'), '---\ntitle: Setup\nparent: Tecos\nnav_order: 101\nnav_group: Machine setup and exercises\n---\n');
  writeFileSync(join(root, 'content/tec-os/02-banner.md'), '---\ntitle: Banner\nparent: Tecos\nnav_order: 102\nnav_group: Machine setup and exercises\n---\n');
  writeFileSync(join(root, 'content/tec-os/09-call.md'), '---\ntitle: Call Tecos\nparent: Tecos\nnav_order: 9\nnav_group: Writing programs\n---\n');
  writeFileSync(join(root, 'content/tec-os/15-state.md'), '---\ntitle: State\nparent: Tecos\nnav_order: 15\nnav_group: Operating system internals\n---\n');
  writeFileSync(join(root, 'content/tec-os/appendix-a.md'), '---\ntitle: BDOS\nparent: Tecos\nnav_order: 101\nnav_group: Reference\n---\n');
  writeFileSync(join(root, 'content/tec-os/appendix-b.md'), '---\ntitle: ROM\nparent: Tecos\nnav_order: 102\nnav_group: Reference\n---\n');

  const [basic, tecos] = catalogue(root);
  assert.deepEqual(flattenSidebar(basic.sidebar), [
    '/basic/', '/basic/01-start.html', '/basic/02-save.html', '/basic/loops.html',
    '/basc/', '/basc/01-build.html', '/basc/02-errors.html',
    '/basic/03-ref.html', '/basic/04-lang.html', '/basc/03-ref.html'
  ]);
  assert.deepEqual(tecos.sidebar.map(item => item.text), [
    'Inside Tecos', 'Writing programs', 'Operating system internals', 'Machine setup and exercises', 'Reference'
  ]);
  assert.deepEqual(flattenSidebar(tecos.sidebar), [
    '/tec-os/', '/tec-os/09-call.html', '/tec-os/15-state.html',
    '/tec-os/01-setup.html', '/tec-os/02-banner.html',
    '/tec-os/appendix-a.html', '/tec-os/appendix-b.html'
  ]);
}));
