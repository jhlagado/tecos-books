import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import matter from 'gray-matter';
import { catalogue, CONTENT, markdownFiles } from '../scripts/catalogue.mjs';

test('the old book and chapter bookmarks forward to published LIVE pages', () => {
  const assembly = catalogue().find(book => book.id === 'ted');
  const live = assembly.parts.find(part => part.id === 'live');
  const destinations = new Set([live.link, ...live.chapters.map(chapter => chapter.link)]);
  for (const slug of ['index', '01-first-stop', '02-watch-the-stack', '03-breakpoints',
    '04-follow-data', '05-symbols', '06-reference']) {
    const { data, content } = matter(readFileSync(join(CONTENT, 'tbug', slug + '.md'), 'utf8'));
    assert.equal(data.search, false);
    const redirect = data.head.find(([, attrs]) => attrs['http-equiv'] === 'refresh');
    const target = redirect[1].content.replace(/^0; url=/, '');
    assert.ok(destinations.has(target), slug);
    const source = target === live.link ? 'index.md' : target.slice(live.link.length).replace(/\.html$/, '.md');
    assert.ok(content.includes('(../live/' + source + ')'), slug);
  }
});

test('the LIVE section keeps its LCD examples within four rows of twenty cells', () => {
  const examples = new Set();
  for (const path of markdownFiles(join(CONTENT, 'live'))) {
    const source = readFileSync(path, 'utf8');
    assert.doesNotMatch(source, /\b(?:TBUG|TEA)\b/i);
    for (const [, name, lcd] of source.matchAll(/<!-- live:(\w+) [^\n]+-->\n```text\n([\s\S]*?)\n```/g)) {
      assert.ok(!examples.has(name), name);
      examples.add(name);
      const rows = lcd.split('\n');
      assert.equal(rows.length, 4, name);
      for (const row of rows) assert.ok([...row].length <= 20, name);
    }
  }
  for (const name of ['empty', 'range', 'saved', 'address', 'undefined', 'entry', 'store',
    'breakpoint', 'memory', 'patch', 'constant']) assert.ok(examples.has(name), name);
});
