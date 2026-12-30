<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import books from '../../books.json';

type PartEntry = { id: string; title: string; parent: string };
type BookEntry = { id: string; title: string; parent?: string; linear?: boolean; deferReference?: boolean; parts?: PartEntry[] };

const partLookup = new Map<string, { book: BookEntry; part: PartEntry | null }>();
for (const book of books as BookEntry[]) {
  if (Array.isArray(book.parts) && book.parts.length > 0) {
    for (const part of book.parts) partLookup.set(part.id, { book, part });
  } else {
    partLookup.set(book.id, { book, part: null });
  }
}

const { frontmatter, page } = useData();

const location = computed(() => {
  const path = page.value.relativePath ?? '';
  const dir = path.split('/')[0] ?? '';
  return partLookup.get(dir) ?? null;
});

const volume = computed(() => {
  const parent = String(frontmatter.value.parent ?? '').trim();
  if (!parent) return '';
  const entry = location.value;
  if (!entry) return parent;
  const { book, part } = entry;
  if (book.linear) return book.title;
  const group = String(frontmatter.value.nav_group ?? '').trim();
  if (book.deferReference && group === 'Reference') return `${book.title} · Reference`;
  const section = part && part.id !== book.id
    ? part.title
    : (group && group !== book.title ? group : '');
  return section && section !== book.title ? `${book.title} · ${section}` : book.title;
});

const folio = computed(() => {
  const explicit = frontmatter.value.folio;
  if (explicit === false || explicit === '') return '';
  if (explicit !== undefined && explicit !== null) {
    const num = Number(explicit);
    if (Number.isFinite(num) && num > 0) return String(num).padStart(2, '0');
    return String(explicit).trim();
  }
  const file = (page.value.relativePath ?? '').split('/').pop() ?? '';
  const match = file.match(/^(\d+)-/);
  return match ? match[1].padStart(2, '0') : '';
});

const show = computed(() => volume.value !== '' && !page.value.frontmatter.layout?.includes('home'));
</script>

<template>
  <p v-if="show" class="page-eyebrow" :data-folio="folio">
    <span class="page-eyebrow__volume">{{ volume }}</span>
    <span v-if="folio" class="page-eyebrow__folio">{{ folio }}</span>
  </p>
</template>
