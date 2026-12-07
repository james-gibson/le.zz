import { Link } from 'react-router-dom'
import { ArrowRight, Download, Radio, ShieldCheck } from 'lucide-react'
import { PAGES, SECTIONS, pagesIn } from '../lib/content'
import { usePageMeta } from '../lib/usePageMeta'
import { DataCard } from '../components/thegridcn/data-card'
import { DiagnosticsPanel } from '../components/thegridcn/diagnostics-panel'
import { GridScanOverlay } from '../components/thegridcn/grid-scan-overlay'
import { HUDCornerFrame } from '../components/thegridcn/hud-corner-frame'
import { HUDFrame } from '../components/thegridcn/hud-frame'
import { Terminal } from '../components/thegridcn/terminal'
import { Stat } from '../components/thegridcn/stat'
import { UplinkHeader } from '../components/thegridcn/uplink-header'
import { Button } from '../components/ui/button'

const asset = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`

const QUICKSTART = [
  { text: 'lezz install adhd', type: 'input' as const },
  { text: 'fetched ocd-smoke-alarm, adhd, tuner into ~/.lezz/bin', type: 'output' as const },
  { text: 'lezz demo', type: 'input' as const },
  { text: 'registry :19100 · monitor :19200 · dashboard :19210', type: 'output' as const },
  { text: 'lezz service list', type: 'input' as const },
  { text: '3 services loaded; 0 stale', type: 'system' as const },
]

export function Home() {
  usePageMeta(undefined, 'lezz.go installs and updates the lab tools, then runs them together.')

  return (
    <div>
      <section className="relative overflow-hidden border-b border-border/60">
        <GridScanOverlay gridSize={72} scanSpeed={9} />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 opacity-25 grid-floor"
          style={{ transform: 'perspective(600px) rotateX(58deg)', transformOrigin: 'center bottom' }}
        />
        <div className="relative mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <UplinkHeader
              leftText="RELEASE // DEV CHANNEL"
              rightText="MACOS · LINUX · WINDOWS"
              variant="primary"
              className="mb-7"
            />
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
              the lab orchestrator
            </p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-[0.02em] text-foreground sm:text-5xl lg:text-6xl">
              The lab assembles itself.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-foreground/80 sm:text-lg sm:leading-8">
              <strong className="font-semibold text-foreground">lezz</strong> is the orchestration
              layer for a working prototype lab. It installs the other tools and keeps them current,
              brings a whole cluster up with one command, and gives every caller a trust rung you
              can measure rather than assume.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <a
                  href="https://github.com/james-gibson/lezz.sea/releases/download/dev/lezz.sea.app.zip"
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <Download aria-hidden="true" />
                  Download lezz.sea
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/docs/app">
                  Read the docs
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              macOS 14+ · signed and notarised on the maintainer's machine · dev build
            </p>
          </div>

          <HUDFrame label="CLUSTER // LIVE" className="bg-card/60">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                lezz demo
              </span>
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-green-400">
                <span className="h-1.5 w-1.5 bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
                nominal
              </span>
            </div>
            <DiagnosticsPanel
              className="mt-4"
              title="CLUSTER"
              status="online"
              unit="count"
              metrics={[
                { label: 'LIGHTS', value: 12, status: 'ok' },
                { label: 'EVENTS / MIN', value: 34, status: 'ok' },
                { label: 'DRIFT', value: 2, status: 'ok' },
              ]}
            />
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Stat label="tools" value="4" direction="neutral" />
              <Stat label="rungs" value="7" direction="neutral" />
              <Stat label="registry" value="19100" direction="neutral" />
              <Stat label="seed" value="42" direction="neutral" />
            </div>
            <p className="mt-4 border-t border-border/50 pt-3 font-mono text-[10px] leading-5 text-muted-foreground">
              A cluster is up when the registry answers — not when a process exists.
            </p>
            <HUDCornerFrame position="top-left" size={22} />
            <HUDCornerFrame position="bottom-right" size={22} />
          </HUDFrame>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <HUDFrame label="ADHD // LIGHTS" className="bg-card/30 p-0">
            <img
              src={asset('lights.png')}
              width={1120}
              height={720}
              alt="lezz.sea showing adhd lights as green and red rows, each with its instance name and trust rung"
              className="block w-full"
              loading="lazy"
            />
          </HUDFrame>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
              companion app
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[0.02em] text-foreground sm:text-4xl">
              Watch the lab, not a log file.
            </h2>
            <p className="mt-4 text-base leading-7 text-foreground/80">
              <strong className="font-semibold text-foreground">lezz.sea</strong> is a small macOS
              app for watching an{' '}
              <a
                href="https://github.com/james-gibson/adhd"
                target="_blank"
                rel="noreferrer noopener"
                className="text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
              >
                adhd
              </a>{' '}
              cluster: the lights it reports, and the MCP traffic it logs, live.
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-foreground/75">
              <li>
                <strong className="text-foreground">Lights.</strong> Green, red, yellow, dark — with
                the instance name and its 42i trust rung, refreshed on an interval you set.
              </li>
              <li>
                <strong className="text-foreground">Events.</strong> One row per request, response
                and light update, filterable and searchable, with the raw JSONL line on the context
                menu.
              </li>
              <li>
                <strong className="text-foreground">Discovery.</strong> Reads the lezz cluster
                registry, probes the default adhd endpoint, and watches Bonjour for the isotope
                service.
              </li>
            </ul>
          </div>
        </div>
      </section>


      <section className="mx-auto w-full max-w-6xl px-4 pb-14 sm:px-6 sm:pb-16">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
              one row per call
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[0.02em] text-foreground sm:text-4xl">
              MCP traffic, as it happens.
            </h2>
            <p className="mt-4 text-base leading-7 text-foreground/80">
              Every request and response is a row with a timing. Filter by tool, follow a call that
              crosses the cluster, and open the raw JSONL on the context menu when the summary is
              not enough.
            </p>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">
              The app watches; it does not proxy. If it is closed, the cluster keeps running — the
              registry is the source of truth, not the viewer.
            </p>
          </div>
          <HUDFrame label="ADHD // EVENTS" className="bg-card/30 p-0">
            <img
              src={asset('events.png')}
              width={1120}
              height={720}
              alt="lezz.sea showing a filterable list of MCP requests and responses with timings"
              className="block w-full"
              loading="lazy"
            />
          </HUDFrame>
        </div>
      </section>

      <section className="border-y border-border/60 bg-card/20">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <div className="grid gap-4 md:grid-cols-3">
            <DataCard
              title="Stay current"
              subtitle="TOOL LIFECYCLE"
              fields={[
                { label: 'install', value: 'from the release', highlight: true },
                { label: 'upgrade', value: 'compares versions' },
                { label: 'self-update', value: 'checksum first' },
              ]}
            />
            <DataCard
              title="One command"
              subtitle="CLUSTER BRING-UP"
              fields={[
                { label: 'demo', value: 'self-contained', highlight: true },
                { label: 'auto', value: 'empty, awaiting' },
                { label: 'prod', value: 'mirrored alarms' },
              ]}
            />
            <DataCard
              title="Trust after connection"
              subtitle="42i DISTANCE"
              fields={[
                { label: 'distance', value: '42i from nominal', highlight: true },
                { label: 'maps to', value: 'a rung' },
                { label: 'rung limits', value: 'what it may read' },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
            quickstart
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[0.02em] text-foreground sm:text-4xl">
            Start here
          </h2>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            Binaries are published as signed archives for linux, darwin and windows. A download
            that does not publish a checksum is not installed rather than installed unchecked.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Button asChild variant="outline" size="sm">
              <a
                href="https://github.com/james-gibson/lezz.go/releases"
                target="_blank"
                rel="noreferrer noopener"
              >
                <Download aria-hidden="true" />
                Releases
              </a>
            </Button>
            <Button asChild variant="ghost" size="sm">
              <Link to="/docs/seed">
                <ShieldCheck aria-hidden="true" />
                seed.json
              </Link>
            </Button>
          </div>
        </div>
        <Terminal lines={QUICKSTART} title="LEZZ // TERMINAL" />
      </section>

      <section className="border-t border-border/60 bg-card/20">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary">
                documentation
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[0.02em] text-foreground">
                Read the record
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-muted-foreground">
              {PAGES.length} pages across {SECTIONS.length} sections. The docs and the decisions are
              published from the same release the binaries came from.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {SECTIONS.map((section) => (
              <div key={section.id} className="border border-border/70 bg-background/40 p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-lg font-semibold tracking-[0.06em] text-foreground">
                    {section.label}
                  </h3>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                    {pagesIn(section.id).length} pages
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{section.blurb}</p>
                <ul className="mt-4 space-y-2">
                  {pagesIn(section.id)
                    .slice(0, 5)
                    .map((page) => (
                      <li key={page.path}>
                        <Link
                          to={`/${page.section}/${page.slug}`}
                          className="group flex items-baseline gap-2 text-sm text-foreground/80 hover:text-primary"
                        >
                          <Radio aria-hidden="true" className="h-3 w-3 shrink-0 text-primary/60" />
                          <span className="underline decoration-border underline-offset-4 group-hover:decoration-primary">
                            {page.title}
                          </span>
                        </Link>
                      </li>
                    ))}
                </ul>
                <Link
                  to={`/${section.id}`}
                  className="mt-4 inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-primary hover:underline"
                >
                  All {section.label}
                  <ArrowRight aria-hidden="true" className="h-3 w-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
