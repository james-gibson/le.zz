#!/usr/bin/env node
/**
 * The publish guard.
 *
 * A public documentation site is a small, permanent promise. This file is the
 * only thing standing between a careless build and that promise, so every check
 * below names the failure it prevents and fails with a message a human can act
 * on.
 *
 * le.zz is a child seed of le.gume. It inherits the guard's stance, not every
 * check the parent runs: the seed/factor/isotope/deck rules had no subject here
 * and were deleted with it (see src/content/docs/inherited.md). Two rules are
 * deliberately narrower, and both say why where they live:
 *
 *   - loopback URLs are allowed: the subject *is* a loopback cluster, and the
 *     docs quote its endpoints. Credentials and home paths are still refused.
 *   - the parent's prose is not required to appear: a child seed owns its words.
 *
 * Run after `vite build` (it is part of `npm run build`), or standalone with
 * `npm run guard` against an existing dist/.
 */
import { readFileSync } from 'node:fs'
import { access, readFile, readdir, stat } from 'node:fs/promises'
import { join, relative } from 'node:path'

const DIST = 'dist'
const failures = []
const notes = []

function fail(check, detail) {
  failures.push({ check, detail })
}

async function readText(path) {
  return readFile(path, 'utf8')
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

// --- 1. the output exists and is the shape Pages expects -------------------
let files
try {
  files = await walk(DIST)
} catch {
  console.error('guard: dist/ is missing — run `npm run build` first')
  process.exit(1)
}

const rel = files.map((f) => relative(DIST, f))
for (const required of [
  'index.html',
  '404.html',
  '.nojekyll',
  'favicon.svg',
  'robots.txt',
  'llms.txt',
  'sitemap.xml',
  'feed.xml',
]) {
  if (!rel.includes(required)) {
    fail('required-file', `${required} is missing from dist/ (see scripts/postbuild.mjs)`)
  }
}

const indexHtml = await readText(join(DIST, 'index.html')).catch(() => '')
const notFoundHtml = await readText(join(DIST, '404.html')).catch(() => '')

const appScript = /<script[^>]+src="[^"]*assets\/index-[^"]+\.js"/.exec(indexHtml)?.[0]
if (!appScript) {
  fail('spa-fallback', 'dist/index.html does not load the application bundle')
} else if (notFoundHtml && !notFoundHtml.includes(appScript)) {
  fail('spa-fallback', 'dist/404.html does not load the application bundle')
}

// --- 2. the base path agrees with the deployed location -------------------
const pkg = JSON.parse(await readText('package.json'))
const expectedBase = pkg.homepage ? new URL(pkg.homepage).pathname : '/'
if (!indexHtml.includes(`${expectedBase}assets/`)) {
  fail(
    'base-path',
    `index.html does not load assets from ${expectedBase}assets/ — check vite.config.ts base ` +
      `against package.json homepage`,
  )
}

const mount = expectedBase.replace(/\/$/, '')
const rootRefs = [...indexHtml.matchAll(/(?:src|href)="(\/[^"]*)"/g)].map((m) => m[1])
for (const ref of rootRefs) {
  if (ref !== mount && !ref.startsWith(expectedBase)) {
    fail('base-path', `index.html references ${ref}, which escapes the mount ${expectedBase}`)
  }
}

// --- 3. nothing shipped points back at source or at a map -----------------
for (const file of rel) {
  if (file.endsWith('.map')) fail('sourcemap', `${file} is a source map; set sourcemap: false`)
}
const scripts = files.filter((f) => f.endsWith('.js'))
const jsText = (await Promise.all(scripts.map((f) => readText(f)))).join('\n')

if (/\/src\/[A-Za-z0-9_-]+\.(?:tsx?|css)/.test(indexHtml) || /from\s*"\/src\//.test(jsText)) {
  fail('dev-paths', 'output refers to /src/ — a dev server URL leaked into the bundle')
}

// --- 4. placeholders in shipped markup ------------------------------------
const placeholder = /\b(?:TODO|FIXME|lorem ipsum)\b|example\.com/i
for (const [name, html] of [
  ['index.html', indexHtml],
  ['404.html', notFoundHtml],
]) {
  if (placeholder.test(html)) fail('placeholder', `${name} still contains a placeholder`)
}

// --- 5. nothing private or secret-looking anywhere ------------------------
// Loopback URLs are not on this list on purpose: this site documents a local
// cluster, and 127.0.0.1:19100 is the subject, not a leak. A credential is
// never the subject, so those patterns stay.
const leakPatterns = [
  [/\/Users\/[A-Za-z0-9._-]+/, 'an absolute macOS home path'],
  [/\/home\/[A-Za-z0-9._-]+/, 'an absolute Linux home path'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'a private key'],
  [/\bAKIA[0-9A-Z]{16}\b/, 'an AWS access key id'],
  [/\bsk-(?:live|proj|ant)-[A-Za-z0-9_-]{16,}/, 'an API secret'],
  [/\b(?:password|passwd|secret|token)\s*[:=]\s*["'][^"']{8,}["']/i, 'a hardcoded credential'],
]
for (const [pattern, what] of leakPatterns) {
  const hit = jsText.match(pattern) ?? indexHtml.match(pattern)
  if (hit) fail('leak', `output contains ${what}: ${hit[0].slice(0, 60)}`)
}

// --- 6. every real route has its own shell, and the content is in the bundle -
const contentFiles = (await walk('src/content')).filter((f) => f.endsWith('.md'))
if (contentFiles.length === 0) fail('content', 'src/content/**/*.md matched nothing')

const sections = [...new Set(contentFiles.map((f) => relative('src/content', f).split('/')[0]))]
const routes = [...sections, ...contentFiles.map((f) => relative('src/content', f).replace(/\.md$/, ''))]

for (const route of routes) {
  try {
    await access(join(DIST, route, 'index.html'))
  } catch (error) {
    if (!error || error.code !== 'ENOENT') throw error
    fail(
      'route-shell',
      `dist/${route}/index.html is missing — GitHub Pages would answer 404 for /${route}`,
    )
  }
}

for (const file of contentFiles) {
  const route = relative('src/content', file).replace(/\.md$/, '')
  const source = await readText(file)
  const title = /^title:\s*(.+)$/m.exec(source)?.[1]?.trim().replace(/^["']|["']$/g, '')
  const description = /^description:\s*(.+)$/m.exec(source)?.[1]
  if (!title) {
    fail('content', `${file} has no title: in frontmatter`)
    continue
  }
  if (!description) fail('content', `${file} has no description: in frontmatter`)
  if (!/^order:\s*\d+/m.test(source)) fail('content', `${file} has no order: in frontmatter`)
  if (!jsText.includes(title)) {
    fail('content', `${file} ("${title}") is not present in the built bundle`)
  }
}

// --- 7. internal links point at routes that exist -------------------------
const knownRoutes = new Set([
  '/',
  '/design',
  ...sections.map((s) => `/${s}`),
  ...contentFiles.map((f) => `/${relative('src/content', f).replace(/\.md$/, '')}`),
])
const knownFiles = new Set(['/llms.txt', '/robots.txt', '/feed.xml', '/favicon.svg'])
for (const file of contentFiles) {
  const source = await readText(file)
  for (const match of source.matchAll(/\]\((\/[^)\s]*)\)/g)) {
    const target = match[1].replace(/#.*$/, '').replace(/\/$/, '') || '/'
    if (knownRoutes.has(target) || knownFiles.has(target)) continue
    fail('link', `${file} links to ${match[1]}, which is not a route on this site`)
  }
}

// --- 8. the machine entry lists every page -------------------------------
const llms = rel.includes('llms.txt') ? await readText(join(DIST, 'llms.txt')) : ''
if (!llms) {
  fail('llms', 'dist/llms.txt is empty or missing (see scripts/postbuild.mjs)')
} else {
  for (const file of contentFiles) {
    const route = relative('src/content', file).replace(/\.md$/, '')
    if (!llms.includes(`/${route}/)`)) fail('llms', `dist/llms.txt does not list /${route}`)
  }
  for (const anchor of ['## Publish', '## For agents', '## Invariants', '## Build and verify']) {
    if (!llms.includes(anchor)) fail('llms', `dist/llms.txt is missing the "${anchor}" section`)
  }
}

// --- 9. one door for agents ----------------------------------------------
const srcFiles = await walk('src').catch(() => [])
const tsSources = (
  await Promise.all(srcFiles.filter((f) => /\.(ts|tsx)$/.test(f)).map((f) => readText(f)))
).join('\n')

const payloads = (tsSources.match(/Read https:\/\//g) ?? []).length
if (payloads !== 1) {
  fail('agents', `found ${payloads} agent payload strings in src/ — there must be exactly one`)
}
if (!/export const SITE_HANDOFF/.test(tsSources)) {
  fail('agents', 'SITE_HANDOFF is not exported — the door has no constant')
}
const footer = await readText('src/components/SiteFooter.tsx').catch(() => '')
if (!footer.includes('<AgentCta')) {
  fail('agents', 'SiteFooter does not render the agent call to action')
}

// --- 10. agent-ready: find and read --------------------------------------
const ORIGIN = 'https://james-gibson.github.io/le.zz'

const robots = await readText('dist/robots.txt').catch(() => '')
if (!/^User-agent: \*/m.test(robots)) {
  fail('agent-ready', 'dist/robots.txt has no wildcard rule — one policy for all agents')
}
if (!robots.includes(`Sitemap: ${ORIGIN}/sitemap.xml`)) {
  fail('agent-ready', 'dist/robots.txt does not point at the sitemap')
}

const sitemap = await readText('dist/sitemap.xml').catch(() => '')
for (const route of ['', ...routes.map((r) => `${r}/`)]) {
  const loc = route ? `${ORIGIN}/${route}` : `${ORIGIN}/`
  if (!sitemap.includes(`<loc>${loc}</loc>`)) {
    fail('agent-ready', `dist/sitemap.xml is missing ${loc}`)
  }
}

const catalogSource = await readText('dist/.well-known/ai-catalog.json').catch(() => '')
if (!catalogSource) {
  fail('agent-ready', 'dist/.well-known/ai-catalog.json is missing')
} else {
  try {
    const catalog = JSON.parse(catalogSource)
    if (!JSON.stringify(catalog).includes('/llms.txt')) {
      fail('agent-ready', 'the AI catalog does not list llms.txt')
    }
  } catch {
    fail('agent-ready', 'dist/.well-known/ai-catalog.json is not JSON')
  }
}

// AR-READ-01: the answer is in the initial HTML, not only in a script.
const shells = (await walk(DIST)).filter((f) => f.endsWith('index.html') || f.endsWith('404.html'))
if (shells.length < routes.length) {
  fail('agent-ready', `found ${shells.length} HTML shells for ${routes.length} routes`)
}
for (const shell of shells) {
  const html = await readText(shell)
  if (!/<h1[\s>]/.test(html)) {
    fail('agent-ready', `${shell} has no <h1> in the initial HTML — the answer is JavaScript-only`)
  }
}

// --- 11. the feed is generated and complete ------------------------------
const feed = await readText('dist/feed.xml').catch(() => '')
if (!feed) {
  fail('feed', 'dist/feed.xml is missing')
} else {
  for (const route of routes) {
    if (!feed.includes(`${ORIGIN}/${route}/`)) fail('feed', `dist/feed.xml is missing ${route}`)
  }
}

// --- 12. the publish workflow runs on the current LTS --------------------
const NODE_LTS_ACTION_MAJORS = {
  checkout: 5,
  'setup-node': 5,
  'configure-pages': 6,
  'upload-pages-artifact': 5,
  'deploy-pages': 5,
  'upload-artifact': 6,
  'download-artifact': 7,
}
const workflowDir = '.github/workflows'
let workflowFiles = []
try {
  workflowFiles = (await readdir(workflowDir)).filter((f) => /\.ya?ml$/.test(f))
} catch {
  workflowFiles = []
}
if (!workflowFiles.length) fail('workflow', 'no .github/workflows/*.yml — the deploy is not checked in')
for (const name of workflowFiles) {
  const text = await readText(join(workflowDir, name))
  for (const match of text.matchAll(/uses:\s*actions\/([a-z0-9-]+)@v(\d+)/g)) {
    const minimum = NODE_LTS_ACTION_MAJORS[match[1]]
    if (minimum && Number(match[2]) < minimum) {
      fail('workflow', `${name}: actions/${match[1]}@v${match[2]} runs on an older Node; use v${minimum} or later`)
    }
  }
}

// --- 13. the inheritance audit -------------------------------------------
// A child seed that still names its parent's repository or design system in
// its content is wearing a costume. The one page allowed to discuss them is the
// audit itself, which records what was kept, added and lost.
const AUDIT = 'docs/inherited'
for (const file of contentFiles) {
  const route = relative('src/content', file).replace(/\.md$/, '')
  if (route === AUDIT) continue
  const source = await readText(file)
  if (/james-gibson\/le\.gume|fancy-ui|fancy-ui-react|le\.gume\//.test(source)) {
    fail('inheritance', `${file} still names the parent seed; the audit records inheritance, pages do not carry it`)
  }
}
const audit = await readText(`src/content/${AUDIT}.md`).catch(() => '')
if (!audit) fail('inheritance', `src/content/${AUDIT}.md is missing — a child seed must record what it kept`)

// --- 14. size sanity ------------------------------------------------------
const total = (await Promise.all(files.map(async (f) => (await stat(f)).size))).reduce(
  (a, b) => a + b,
  0,
)
const budgetMb = 8
if (total > budgetMb * 1024 * 1024) {
  fail('size', `dist/ is ${(total / 1024 / 1024).toFixed(1)}MB, over the ${budgetMb}MB budget`)
}
notes.push(`${rel.length} files, ${(total / 1024).toFixed(0)}KB total`)

// --- report ---------------------------------------------------------------
if (failures.length) {
  console.error('guard: refused to publish\n')
  for (const { check, detail } of failures) console.error(`  [${check}] ${detail}`)
  console.error('\nNothing was published. Fix the checks above and rebuild.')
  process.exit(1)
}

console.log(`guard: clean — ${notes.join(', ')}`)
