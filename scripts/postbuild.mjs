#!/usr/bin/env node
/**
 * Post-build steps that GitHub Pages needs and Vite does not know about.
 *
 * 1. dist/404.html — the shell Pages serves for an unknown path, so the SPA can
 *    render the 404 route.
 * 2. dist/<section>/<slug>/index.html — one shell per real route, so a deep link
 *    is a found page (200) rather than a missing one that happens to render.
 * 3. dist/.nojekyll — stops Pages running Jekyll over the output.
 * 4. sitemap.xml, robots.txt, .well-known/ai-catalog.json — the discoverable set.
 * 5. dist/llms.txt — the machine entry, generated from the content tree.
 * 6. dist/feed.xml — a feed is a build artefact, not a service.
 */
import { execFileSync } from 'node:child_process'
import { writeFile, mkdir, readdir, readFile, access, rm } from 'node:fs/promises'
import { join, relative } from 'node:path'

const SITE = 'https://james-gibson.github.io/le.zz'
const REPO = 'https://github.com/james-gibson/le.zz'
const built = new Date().toISOString().slice(0, 10)
const commit = (() => {
  try {
    return execFileSync('git', ['rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim()
  } catch {
    return built
  }
})()
const DIST = 'dist'
const CONTENT = 'src/content'
const index = join(DIST, 'index.html')

try {
  await access(index)
} catch {
  console.error('postbuild: dist/index.html is missing — run vite build first')
  process.exit(1)
}

async function walk(dir) {
  const out = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) out.push(...(await walk(full)))
    else out.push(full)
  }
  return out
}

// Routes are the content tree plus the two static ones. Derived, so a new page
// gets its own 200 without editing this file.
const sectionDirs = (await readdir(CONTENT, { withFileTypes: true }))
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)

const contentFiles = (await walk(CONTENT)).filter((f) => f.endsWith('.md'))
const routes = [
  'design',
  ...sectionDirs,
  ...contentFiles.map((f) => relative(CONTENT, f).replace(/\.md$/, '')),
]

// --- prerendered shells ---------------------------------------------------
const template = await readFile(index, 'utf8')
const PRERENDER = join(DIST, '.prerender')
const markup = new Map()
try {
  for (const file of await readdir(PRERENDER)) {
    markup.set(file.replace(/\.html$/, ''), await readFile(join(PRERENDER, file), 'utf8'))
  }
} catch {
  console.warn('postbuild: no prerendered markup — shells will be empty')
}

const shellFor = (key) => {
  const content = markup.get(key)
  return content
    ? template.replace('<div id="root"></div>', `<div id="root">${content}</div>`)
    : template
}

// The build knows each page's title; the prerendered shell must say it. An
// effect that sets document.title runs after paint, so without this every page
// ships the same <title>.
const pageTitles = new Map()
const pageMeta = new Map()
for (const file of contentFiles) {
  const source = await readFile(file, 'utf8')
  const route = relative(CONTENT, file).replace(/\.md$/, '')
  const title = /^title:\s*(.+)$/m.exec(source)?.[1]?.trim().replace(/^["']|["']$/g, '')
  const description = /^description:\s*(.+)$/m.exec(source)?.[1]?.trim().replace(/^["']|["']$/g, '') ?? ''
  const updated = /^updated:\s*(.+)$/m.exec(source)?.[1]?.trim() ?? ''
  if (title) pageTitles.set(route, title)
  pageMeta.set(route, { title: title ?? route, description, updated })
}

const titleFor = (route) => {
  if (!route) return null
  if (pageTitles.has(route)) return `${pageTitles.get(route)} · le.zz`
  if (route === 'design') return 'Design · le.zz'
  if (route === '404') return 'Not found · le.zz'
  const section = route.split('/')[0]
  if (!route.includes('/') && section) {
    return `${section.charAt(0).toUpperCase()}${section.slice(1)} · le.zz`
  }
  return null
}

const withTitle = (html, route) => {
  const title = titleFor(route)
  if (!title) return html
  return html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`)
}

for (const route of routes) {
  const dir = join(DIST, route)
  await mkdir(dir, { recursive: true })
  await writeFile(
    join(dir, 'index.html'),
    withTitle(shellFor(route.replace(/\//g, '__')), route),
    'utf8',
  )
}

await writeFile(join(DIST, 'index.html'), shellFor('home'), 'utf8')
await writeFile(join(DIST, '404.html'), withTitle(shellFor('404'), '404'), 'utf8')
await writeFile(join(DIST, '.nojekyll'), '')

// --- sitemap, crawl policy, catalog ---------------------------------------
const sitemapUrls = ['', ...routes.map((route) => `${route}/`)]
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls.map((route) => `  <url><loc>${route ? `${SITE}/${route}` : `${SITE}/`}</loc></url>`),
  '</urlset>',
  '',
].join('\n')
await writeFile(join(DIST, 'sitemap.xml'), sitemap, 'utf8')

await writeFile(
  join(DIST, 'robots.txt'),
  ['User-agent: *', 'Allow: /', '', `Sitemap: ${SITE}/sitemap.xml`, ''].join('\n'),
  'utf8',
)

const catalog = {
  name: 'le.zz',
  url: `${SITE}/`,
  description:
    'The lezz.go site: install, update, and run the lab cluster. A le.gume seed with The GridCN as its UI.',
  entries: [
    { type: 'text/plain', url: `${SITE}/llms.txt`, name: 'llms.txt' },
    { type: 'application/xml', url: `${SITE}/sitemap.xml`, name: 'sitemap.xml' },
    { type: 'text/html', url: `${SITE}/`, name: 'home' },
    { type: 'text/html', url: `${SITE}/design/`, name: 'design system' },
  ],
}
await mkdir(join(DIST, '.well-known'), { recursive: true })
await writeFile(join(DIST, '.well-known', 'ai-catalog.json'), `${JSON.stringify(catalog, null, 2)}\n`, 'utf8')

await rm(PRERENDER, { recursive: true, force: true })

// --- llms.txt -------------------------------------------------------------
const LABELS = { docs: 'Docs', adr: 'Decisions' }
const SECTION_ORDER = ['docs', 'adr']

const pages = [...pageMeta.entries()]
  .map(([route, data]) => ({ route, section: route.split('/')[0], ...data }))
  .sort((a, b) => a.section.localeCompare(b.section) || a.title.localeCompare(b.title))

const lines = [
  '# le.zz',
  '',
  '> The lezz.go site, cut as a le.gume seed: one command for a local MCP cluster.',
  '> The orchestrator installs and updates the lab tools, then runs them together.',
  '',
  `Live: ${SITE}/`,
  `Repo: ${REPO}`,
  'Stack: React 19, Vite, Tailwind CSS v4, The GridCN (shadcn registry). Static output, no runtime services.',
  'Source of truth: src/content/<section>/<slug>.md — the file path is the URL.',
  '',
  '## Publish',
  '',
  'Push to main. The deploy workflow runs `npm ci && npm run build` and publishes the',
  'result; there is no release step and nothing to upload. A local build is optional —',
  'it is the same command CI runs — so an agent that only needs the site published can',
  'skip it and read the workflow log instead.',
  '',
  '## Build and verify',
  '',
  '    npm ci',
  '    npm run build    # tsc --noEmit, vite build, prerender, llms.txt, publish guard',
  '    npm run smoke    # renders every route server-side; fails if one throws',
  '',
  'The guard refuses placeholders, absolute local paths, credentials, a base path that',
  'disagrees with package.json homepage, a route without its shell, or a page that never',
  'reached the bundle — locally and in CI, so a failure means nothing is published.',
  '',
  '## Invariants',
  '',
  '- Navigation, section indexes, table of contents, previous/next and counts are',
  '  derived from the content tree. There is no nav array to edit.',
  '- Router links are basename-relative; raw href strings use import.meta.env.BASE_URL.',
  '- Content is Markdown, never MDX. A live widget is a route under src/pages/.',
  '- /design is the live design system: the same GridCN components the site ships.',
  '- This file is generated at build time; editing it in dist/ changes nothing.',
  '',
  '## What came from le.gume, and what changed',
  '',
  'le.zz is a child seed. It keeps the content model (src/lib/content.ts), the',
  'prerender (scripts/prerender.tsx), the postbuild route shells and the publish',
  'guard. It replaces the starter\'s fancy-ui design system with The GridCN, and it',
  'keeps no seeds, factors, isotopes or deck: those subjects live in the parent.',
  'The local override is recorded in docs/inherited.md.',
  '',
]

const sectionIds = [...new Set(pages.map((p) => p.section))].sort(
  (a, b) =>
    (SECTION_ORDER.indexOf(a) === -1 ? 99 : SECTION_ORDER.indexOf(a)) -
      (SECTION_ORDER.indexOf(b) === -1 ? 99 : SECTION_ORDER.indexOf(b)) || a.localeCompare(b),
)
for (const id of sectionIds) {
  const list = pages.filter((p) => p.section === id)
  if (!list.length) continue
  lines.push(`## ${LABELS[id] ?? id}`, '')
  for (const page of list) {
    lines.push(`- [${page.title}](${SITE}/${page.route}/): ${page.description}`)
  }
  lines.push('')
}

lines.push(
  '## For agents',
  '',
  `- [Design](${SITE}/design/): every component in use, live, under six token sets.`,
  `- [Seed](${SITE}/docs/seed/): the project-local identity and placement file.`,
  `- [Surfaces](${SITE}/docs/surfaces/): anonymous, debug and trusted, and the gate.`,
  '',
)

await writeFile(join(DIST, 'llms.txt'), lines.join('\n'), 'utf8')

// --- feed.xml -------------------------------------------------------------
const xml = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const newest = [...pages].filter((page) => page.updated).sort((a, b) => b.updated.localeCompare(a.updated))

const feed = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0">',
  '  <channel>',
  '    <title>le.zz</title>',
  `    <link>${SITE}/</link>`,
  '    <description>The lezz.go site, cut as a le.gume seed.</description>',
  '    <language>en</language>',
  ...newest.flatMap((page) => [
    '    <item>',
    `      <title>${xml(page.title)}</title>`,
    `      <link>${SITE}/${page.route}/</link>`,
    `      <guid isPermaLink="true">${SITE}/${page.route}/</guid>`,
    `      <description>${xml(page.description)}</description>`,
    `      <pubDate>${new Date(`${page.updated}T00:00:00Z`).toUTCString()}</pubDate>`,
    '    </item>',
  ]),
  '  </channel>',
  '</rss>',
  '',
].join('\n')
await writeFile(join(DIST, 'feed.xml'), feed, 'utf8')

console.log(
  `postbuild: ${routes.length} shells, 404.html, sitemap.xml, robots.txt, ai-catalog.json, llms.txt, feed.xml (${pages.length} pages, ${commit})`,
)
