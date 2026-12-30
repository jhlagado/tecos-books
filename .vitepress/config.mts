import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import redirects from '../scripts/chapter-redirects.json';
import { defineConfig } from 'vitepress';
import { catalogue, ROOT, SITE } from '../scripts/catalogue.mjs';

const books = catalogue();

export default defineConfig({
  title: 'Tecos',
  description: 'Books and reference material for Tecos and its tools on the TEC-1G.',
  lang: 'en-AU',
  srcDir: 'content',
  base: '/',
  cleanUrls: false,
  appearance: false,
  lastUpdated: false,
  ignoreDeadLinks: false,
  sitemap: { hostname: SITE },
  vite: { publicDir: ROOT + '/public' },
  markdown: {
    languageAlias: { z80: 'asm' },
    theme: 'github-light'
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#236c4a' }],
    ['meta', { property: 'og:site_name', content: 'Tecos' }],
    ['meta', { property: 'og:type', content: 'website' }]
  ],
  themeConfig: {
    siteTitle: 'Tecos',
    nav: [{ text: 'Library', link: '/' }, { text: 'Books', items: books.map(book => ({ text: book.label, link: book.link })) }, { text: 'Tools', link: '/tools/' }],
    sidebar: Object.fromEntries(books.flatMap(book => book.routes.map(route => [route, book.sidebar]))),
    search: { provider: 'local' },
    outline: { level: [2, 3] },
    footer: { message: 'Tecos and its tools' }
  },
  buildEnd({ outDir }) {
    const chapters = new Set(books.flatMap(book => book.chapters.map(chapter => chapter.link)));
    for (const [from, to] of Object.entries(redirects)) {
      if (!/^\/[a-z0-9-]+\/[a-z0-9-]+\.html$/.test(from) || !chapters.has(to)) {
        throw new Error(`Invalid chapter redirect: ${from} to ${to}`);
      }
      writeFileSync(join(outDir, from), `<!doctype html>
<html lang="en-AU"><head>
<meta charset="utf-8">
<title>Page moved | Tecos</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${SITE}${to}">
<meta property="og:site_name" content="Tecos">
<meta property="og:url" content="${SITE}${to}">
<script>location.replace('${to}' + location.search + location.hash)</script>
<noscript><meta http-equiv="refresh" content="0; url=${to}"></noscript>
</head><body><a href="${to}">Continue to the chapter</a></body></html>`, { flag: 'wx' });
    }
  },
  transformPageData(pageData) {
    if (['default', 'home'].includes(pageData.frontmatter.layout)) delete pageData.frontmatter.layout;
    const path = pageData.relativePath.replace(/index\.md$/, '').replace(/\.md$/, '.html');
    pageData.frontmatter.head = [
      ...(pageData.frontmatter.head ?? []),
      ['link', { rel: 'canonical', href: SITE + '/' + path }],
      ['meta', { property: 'og:url', content: SITE + '/' + path }]
    ];
  }
});
