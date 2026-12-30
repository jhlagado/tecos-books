import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const CONTENT = join(ROOT, 'content');
export const SITE = 'https://tec-os.org';

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function markdownFiles(dir) {
  return readdirSync(dir).sort().flatMap(name => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? markdownFiles(path) : name.endsWith('.md') ? [path] : [];
  });
}

function loadPart(content, part) {
  const directory = join(content, part.id);
  const index = join(directory, 'index.md');
  readFileSync(index);
  const chapters = markdownFiles(directory).filter(path => path !== index).flatMap(path => {
    const { data } = matter(readFileSync(path, 'utf8'));
    if (data.head?.some(([tag, attrs]) => tag === 'meta' && attrs['http-equiv'] === 'refresh')) return [];
    if (data.parent !== part.parent || typeof data.title !== 'string' || !Number.isFinite(Number(data.nav_order))) {
      throw new Error('Invalid chapter front matter: ' + relative(content, path));
    }
    return {
      text: data.title,
      link: '/' + relative(content, path).replaceAll('\\', '/').replace(/\.md$/, '.html'),
      group: data.nav_group ?? 'Chapters',
      order: Number(data.nav_order)
    };
  }).sort((a, b) => a.order - b.order || a.link.localeCompare(b.link));
  return { ...part, link: '/' + part.id + '/', chapters };
}

function groupChapters(chapters, bookTitle) {
  const groups = new Map();
  for (const chapter of chapters) {
    const name = chapter.group === bookTitle ? 'Chapters' : chapter.group;
    let group = groups.get(name);
    if (!group) {
      group = { text: name, collapsed: false, items: [] };
      groups.set(name, group);
    }
    group.items.push({ text: chapter.text, link: chapter.link });
  }
  return [...groups.values()];
}

function buildMultiPartSidebar(book, parts) {
  const deferred = [];
  const sections = parts.map((part, index) => {
    const items = [];
    for (const chapter of part.chapters) {
      if (book.deferReference && chapter.group === 'Reference') {
        deferred.push({ text: chapter.text, link: chapter.link });
      } else {
        items.push({ text: chapter.text, link: chapter.link });
      }
    }
    return {
      text: index === 0 ? book.title : part.title,
      link: part.link,
      collapsed: false,
      items
    };
  });
  if (deferred.length > 0) {
    sections.push({ text: 'Reference', collapsed: false, items: deferred });
  }
  return sections;
}

export function catalogue(root = ROOT) {
  const books = JSON.parse(readFileSync(join(root, 'books.json'), 'utf8'));
  const bookIds = new Set();
  const partIds = new Set();
  const content = join(root, 'content');
  return books.map(book => {
    if (!SLUG.test(book.id) || bookIds.has(book.id)) throw new Error('Invalid or duplicate book id: ' + book.id);
    bookIds.add(book.id);
    if (![book.title, book.label, book.description].every(x => typeof x === 'string' && x.trim())) {
      throw new Error('Incomplete book: ' + book.id);
    }
    const rawParts = Array.isArray(book.parts)
      ? book.parts
      : [{ id: book.id, title: book.title, parent: book.parent }];
    if (rawParts.length === 0) throw new Error('Book has no parts: ' + book.id);
    if (rawParts[0].id !== book.id) throw new Error('First part must match book id: ' + book.id);

    const parts = rawParts.map(part => {
      if (!SLUG.test(part.id) || partIds.has(part.id)) throw new Error('Invalid or duplicate part id: ' + part.id);
      partIds.add(part.id);
      if (![part.title, part.parent].every(x => typeof x === 'string' && x.trim())) {
        throw new Error('Incomplete part: ' + part.id);
      }
      return loadPart(content, part);
    });

    const sidebar = book.linear
      ? parts.flatMap(part => [
          { text: part.title, link: part.link, order: part.order ?? 0 },
          ...part.chapters
        ]).sort((a, b) => a.order - b.order).map(({ text, link }) => ({ text, link }))
      : parts.length === 1
      ? [{ text: book.title, link: parts[0].link }, ...groupChapters(parts[0].chapters, book.title)]
      : buildMultiPartSidebar(book, parts);

    return {
      ...book,
      link: '/' + book.id + '/',
      routes: parts.map(part => part.link),
      parts,
      sidebar,
      chapters: parts.flatMap(part => part.chapters)
    };
  });
}
