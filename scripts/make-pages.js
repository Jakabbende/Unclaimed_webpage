// Runs after "vite build".
//
// GitHub Pages only knows real files. Without this script, opening /tutorial
// directly would show "404". So we copy index.html into a folder for every page
// and give each copy its own title, description and link preview.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { site } from '../src/config/site.js'
import { notFound, pages } from '../src/content/pages.js'

const dist = join(import.meta.dirname, '..', 'dist')
const template = readFileSync(join(dist, 'index.html'), 'utf8')

const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')

function makeHtml(page) {
  const title = escape(page.title)
  const description = escape(page.description)
  const tags = [
    `<meta name="description" content="${description}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Unclaimed" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ]
  // A preview picture only works with a full address, so we need site.url for it.
  if (site.url) {
    tags.push(`<meta property="og:image" content="${site.url}/preview.jpg" />`)
    if (page.path) tags.push(`<meta property="og:url" content="${site.url}${page.path}" />`)
  }
  return template
    .replace(/<title>.*?<\/title>/, () => `<title>${title}</title>`)
    .replace(/<meta name="description"[^>]*>/, () => tags.join('\n    '))
}

for (const page of Object.values(pages)) {
  const folder = join(dist, page.path)
  mkdirSync(folder, { recursive: true })
  writeFileSync(join(folder, 'index.html'), makeHtml(page))
  console.log('made', page.path)
}

// GitHub Pages shows this file for every address that does not exist.
writeFileSync(join(dist, '404.html'), makeHtml(notFound))
console.log('made /404.html')
if (!site.url) console.log('Note: site.url in src/config/site.js is empty, so link previews have no picture yet.')
