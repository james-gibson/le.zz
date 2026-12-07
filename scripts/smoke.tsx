/**
 * Route smoke test.
 *
 * Builds the app for Node and renders every route to a string. This catches the
 * failure a green `vite build` cannot: a route that throws while rendering, a
 * component whose props changed shape, a page whose Markdown no longer parses.
 *
 *   npm run smoke
 *
 * It is intentionally not part of `npm run build` — the guard is about the
 * published output, this is about the React tree.
 */
import { renderToString } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { App } from '../src/App'
import { DiagnosticsPanel } from '../src/components/thegridcn/diagnostics-panel'
import { PAGES } from '../src/lib/content'

const routes = [
  '/',
  '/design',
  ...PAGES.map((page) => `/${page.section}/${page.slug}`),
  '/this-route-does-not-exist',
]

let failures = 0
let homeHtml = ''

for (const route of routes) {
  try {
    const html = renderToString(
      <MemoryRouter initialEntries={[route]}>
        <App />
      </MemoryRouter>,
    )
    if (route === '/') homeHtml = html
    const heading = /<h1[^>]*>([\s\S]*?)<\/h1>/i
      .exec(html)?.[1]
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
    if (!heading) throw new Error('rendered without an <h1>')
    console.log(`  ok  ${route.padEnd(34)} ${heading.slice(0, 48)}`)
  } catch (error) {
    failures += 1
    console.error(`FAIL  ${route.padEnd(34)} ${(error as Error).message}`)
  }
}

/**
 * The diagnostics panel used to clamp every number to 100 and print `%`, so
 * counts of 12 lights, 34 events/min and 2 drifts read as 12% / 34% / 2%
 * health. The values are counts, and the average is not meaningful.
 */
const homeText = homeHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
for (const metric of [
  { label: 'LIGHTS', value: '12' },
  { label: 'EVENTS / MIN', value: '34' },
  { label: 'DRIFT', value: '2' },
]) {
  const rendered = `data-metric="${metric.label}"\\s+data-rendered-value="${metric.value}"`
  if (!new RegExp(rendered).test(homeHtml)) {
    failures += 1
    console.error(`FAIL  /                                  ${metric.label} missing rendered count ${metric.value}`)
  } else {
    console.log(`  ok  /                                  ${metric.label} rendered as ${metric.value}`)
  }
  if (homeText.includes(`${metric.value}%`)) {
    failures += 1
    console.error(`FAIL  /                                  ${metric.label} still rendered with a percent sign`)
  }
}

if (homeText.includes('AVG LOAD')) {
  failures += 1
  console.error('FAIL  /                                  count panel still renders AVG LOAD')
}

const percentPanel = renderToString(
  <DiagnosticsPanel
    unit="percent"
    metrics={[{ label: 'LOAD', value: 42, status: 'warning' }]}
  />,
)
if (!percentPanel.includes('data-rendered-value="42%"')) {
  failures += 1
  console.error('FAIL  diagnostics                        percent unit did not render 42%')
}
if (!percentPanel.includes('AVG LOAD')) {
  failures += 1
  console.error('FAIL  diagnostics                        percent unit lost AVG LOAD')
}

console.log(
  failures
    ? `\nsmoke: ${failures} of ${routes.length} routes failed`
    : `\nsmoke: ${routes.length} routes rendered`,
)
process.exit(failures ? 1 : 0)
