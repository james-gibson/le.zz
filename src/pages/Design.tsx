import { useState } from 'react'
import { Activity, Boxes, Palette, TerminalSquare } from 'lucide-react'
import { usePageMeta } from '../lib/usePageMeta'
import { THEMES, THEME_LABEL, useTheme } from '../lib/theme'
import { AnomalyBanner } from '../components/thegridcn/anomaly-banner'
import { ArrivalPanel } from '../components/thegridcn/arrival-panel'
import { CircuitBackground } from '../components/thegridcn/circuit-background'
import { DataCard } from '../components/thegridcn/data-card'
import { DiagnosticsPanel } from '../components/thegridcn/diagnostics-panel'
import { EnergyMeter } from '../components/thegridcn/energy-meter'
import { FloatingPanel } from '../components/thegridcn/floating-panel'
import { GlowContainer } from '../components/thegridcn/glow-container'
import { GridScanOverlay } from '../components/thegridcn/grid-scan-overlay'
import { HUDCornerFrame } from '../components/thegridcn/hud-corner-frame'
import { HUDFrame } from '../components/thegridcn/hud-frame'
import { IdentityDisc } from '../components/thegridcn/identity-disc'
import { LocationDisplay } from '../components/thegridcn/location-display'
import { RegenIndicator } from '../components/thegridcn/regen-indicator'
import { Reticle } from '../components/thegridcn/reticle'
import { SpeedIndicator } from '../components/thegridcn/speed-indicator'
import { Stat } from '../components/thegridcn/stat'
import { StatusBar, InfoPanel } from '../components/thegridcn/status-bar'
import { Terminal } from '../components/thegridcn/terminal'
import { TimelineBar } from '../components/thegridcn/timeline-bar'
import { UplinkHeader } from '../components/thegridcn/uplink-header'
import { Badge } from '../components/ui/badge'
import { Button } from '../components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import { Kbd, KbdGroup } from '../components/ui/kbd'
import { Separator } from '../components/ui/separator'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../components/ui/tooltip'

function Panel({
  title,
  source,
  children,
}: {
  title: string
  source: string
  children: React.ReactNode
}) {
  return (
    <section className="border border-border/70 bg-background/40">
      <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border/60 bg-card/40 px-4 py-3">
        <h2 className="font-display text-lg font-semibold tracking-[0.04em] text-foreground">
          {title}
        </h2>
        <code className="font-mono text-[10px] text-primary">{source}</code>
      </header>
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  )
}

export function Design() {
  usePageMeta('Design', 'Every The GridCN component this site ships, with the props it actually uses.')
  const { theme, setTheme } = useTheme()
  const [meter, setMeter] = useState(72)

  return (
    <div>
      <CircuitBackground className="border-b border-border/60 bg-card/20" opacity={0.08}>
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <UplinkHeader
            leftText="DESIGN // LIVE SYSTEM"
            rightText="THE GRIDCN · SHADCN REGISTRY"
            variant="primary"
            className="mb-6"
          />
          <h1 className="font-display text-3xl font-bold tracking-[0.02em] text-foreground sm:text-5xl">
            The components this site ships
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
            Not a screenshot of a design system. The registry items are vendored source under{' '}
            <code className="text-primary">src/components/</code>; each sample below is the import
            the site uses, and every colour is a token the theme switcher can replace.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {THEMES.map((id) => (
              <Button
                key={id}
                type="button"
                size="sm"
                variant={theme === id ? 'default' : 'outline'}
                onClick={() => setTheme(id)}
              >
                {THEME_LABEL[id]}
              </Button>
            ))}
          </div>
        </div>
      </CircuitBackground>

      <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-10 sm:px-6">
        <Panel title="Buttons and badges" source="ui/button · ui/badge">
          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
          </div>
          <Separator className="my-4" />
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
          </div>
        </Panel>

        <div className="grid gap-6 lg:grid-cols-2">
          <Panel title="HUD frame" source="thegridcn/hud-frame">
            <HUDFrame label="FRAME // LABEL">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">payload</span>
                <RegenIndicator />
              </div>
              <p className="mt-3 text-sm leading-6 text-foreground/75">
                A bordered panel with corner marks, a label and a faint grid. Used for the hero
                cluster and every screenshot on the home page.
              </p>
              <HUDCornerFrame position="top-right" size={26} />
              <HUDCornerFrame position="bottom-left" size={26} />
            </HUDFrame>
          </Panel>

          <Panel title="Data card" source="thegridcn/data-card">
            <DataCard
              title="Cluster"
              subtitle="TOOL LIFECYCLE"
              fields={[
                { label: 'install', value: 'from release', highlight: true },
                { label: 'upgrade', value: 'version compare' },
                { label: 'self-update', value: 'checksum first' },
              ]}
            />
          </Panel>

          <Panel title="Diagnostics" source="thegridcn/diagnostics-panel">
            <DiagnosticsPanel
              status="degraded"
              unit="count"
              metrics={[
                { label: 'LIGHTS', value: 44 },
                { label: 'EVENTS', value: 61 },
                { label: 'DRIFT', value: 12, status: 'ok' },
              ]}
            />
          </Panel>

          <Panel title="Energy meter" source="thegridcn/energy-meter">
            <EnergyMeter value={meter} label="CLAIM" showValue />
            <input
              aria-label="Meter value"
              type="range"
              min={0}
              max={100}
              value={meter}
              onChange={(event) => setMeter(Number(event.target.value))}
              className="mt-4 w-full accent-[var(--primary)]"
            />
          </Panel>
        </div>

        <Panel title="Status, uplink and timeline" source="thegridcn/status-bar · uplink-header · timeline-bar">
          <UplinkHeader leftText="UPLINK // PRIMARY" rightText="42i" variant="primary" />
          <StatusBar
            className="mt-3"
            leftContent={<span>LEFT · SITE ONLINE</span>}
            rightContent={<span>RIGHT · 1 BUILD</span>}
          />
          <TimelineBar
            className="mt-6"
            progress={64}
            leftLabel="seed"
            rightLabel="cluster"
            markers={[
              { id: 'install', position: 12, active: true },
              { id: 'demo', position: 48 },
              { id: 'prod', position: 82 },
            ]}
          />
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <InfoPanel title="Nominal" subtitle="LIGHT" status="active" timestamp="now">
              <p className="text-sm text-muted-foreground">Green, with a rung.</p>
            </InfoPanel>
            <InfoPanel title="Pending" subtitle="LIGHT" status="pending">
              <p className="text-sm text-muted-foreground">Registered, not answering.</p>
            </InfoPanel>
            <InfoPanel title="Complete" subtitle="LIGHT" status="complete">
              <p className="text-sm text-muted-foreground">Answered once.</p>
            </InfoPanel>
          </div>
        </Panel>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <Panel title="Identity disc" source="thegridcn/identity-disc">
            <div className="flex justify-center">
              <IdentityDisc name="lezz" designation="ORCHESTRATOR" id="42i-00" accessLevel="system" />
            </div>
          </Panel>

          <Panel title="Terminal" source="thegridcn/terminal">
            <Terminal
              typewriter={false}
              title="LEZZ // TERMINAL"
              lines={[
                { text: 'lezz install adhd', type: 'input' },
                { text: 'fetched into ~/.lezz/bin', type: 'output' },
                { text: 'lezz demo', type: 'input' },
                { text: 'watching registry :19100', type: 'system' },
              ]}
            />
          </Panel>
        </div>

        <Panel title="Floating panel and arrival" source="thegridcn/floating-panel · arrival-panel">
          <div className="flex flex-wrap items-start gap-4">
            <FloatingPanel
              title="TARGET"
              subtitle="CLUSTER"
              data={[
                { label: 'REGISTRY', value: ':19100' },
                { label: 'MONITOR', value: ':19200' },
              ]}
            />
            <ArrivalPanel title="CLUSTER COMES UP" time="02" unit="SECONDS" />
          </div>
          <LocationDisplay className="mt-4" sector="LAB" grid="GRID 42-0" coordinates="X: 42.00 Y: 0.00" status="NOMINAL" />
        </Panel>

        <Panel title="Stats, reticle, speed" source="thegridcn/stat · reticle · speed-indicator">
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="space-y-2">
              <Stat label="tools" value="4" direction="neutral" />
              <Stat label="drift" value="2" direction="down" />
              <Stat label="events" value="34" direction="up" unit="/min" />
            </div>
            <div className="flex items-center justify-center">
              <Reticle />
            </div>
            <div className="flex items-center justify-center">
              <SpeedIndicator speed={72} />
            </div>
          </div>
        </Panel>

        <Panel title="Glow container, keyboard, table" source="thegridcn/glow-container · ui/kbd · ui/table">
          <GlowContainer pulse={false}>
            <p className="text-sm text-foreground/80">
              A glow is a token (<code className="text-primary">--glow</code>), so the effect
              follows the theme rather than the component.
            </p>
          </GlowContainer>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <KbdGroup>
              <Kbd>⌘</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm">
                    Hover for a tooltip
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Radix, with the same tokens.</TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
          <div className="mt-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tool</TableHead>
                  <TableHead>Port</TableHead>
                  <TableHead>Role</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>adhd</TableCell>
                  <TableCell>19210</TableCell>
                  <TableCell>dashboard / MCP</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>ocd-smoke-alarm</TableCell>
                  <TableCell>19200</TableCell>
                  <TableCell>monitor</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </Panel>

        <Panel title="Cards and tabs" source="ui/card · ui/tabs">
          <Tabs defaultValue="cards">
            <TabsList>
              <TabsTrigger value="cards">
                <Boxes aria-hidden="true" /> Cards
              </TabsTrigger>
              <TabsTrigger value="palette">
                <Palette aria-hidden="true" /> Palette
              </TabsTrigger>
              <TabsTrigger value="activity">
                <Activity aria-hidden="true" /> Tokens
              </TabsTrigger>
            </TabsList>
            <TabsContent value="cards" className="mt-4">
              <div className="grid gap-4 sm:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle>Install</CardTitle>
                    <CardDescription>One binary, from its release.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <code className="font-mono text-xs text-primary">lezz install adhd</code>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Cluster</CardTitle>
                    <CardDescription>Stable ports, one command.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <code className="font-mono text-xs text-primary">lezz demo</code>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Trust</CardTitle>
                    <CardDescription>A rung, after connection.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <code className="font-mono text-xs text-primary">42i</code>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            <TabsContent value="palette" className="mt-4">
              <p className="text-sm text-foreground/75">
                Six token sets, one component tree. The header switcher writes{' '}
                <code className="text-primary">data-theme</code> on{' '}
                <code className="text-primary">&lt;html&gt;</code>; every sample on this page
                follows it.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  ['background', 'var(--background)'],
                  ['card', 'var(--card)'],
                  ['primary', 'var(--primary)'],
                  ['secondary', 'var(--secondary)'],
                  ['muted', 'var(--muted)'],
                  ['border', 'var(--border)'],
                  ['glow', 'var(--glow)'],
                  ['destructive', 'var(--destructive)'],
                ].map(([name, value]) => (
                  <div key={name} className="border border-border/70">
                    <div className="h-10" style={{ background: value }} />
                    <p className="px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                      {name}
                    </p>
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="activity" className="mt-4">
              <TerminalSquare aria-hidden="true" className="h-5 w-5 text-primary" />
              <p className="mt-2 text-sm text-foreground/75">
                Effects are opt-in per surface: <code className="text-primary">GridScanOverlay</code>{' '}
                on the hero, <code className="text-primary">CircuitBackground</code> on section
                headers, and nothing that animates on a docs page. The reduced-motion rule in{' '}
                <code className="text-primary">index.css</code> wins over every one of them.
              </p>
            </TabsContent>
          </Tabs>
        </Panel>

        <Panel title="Anomaly" source="thegridcn/anomaly-banner">
          <AnomalyBanner title="OFF GRID" subtitle="404 route" animated={false} />
        </Panel>

        <Panel title="Grid scan overlay" source="thegridcn/grid-scan-overlay">
          <div className="relative h-40 overflow-hidden border border-border/70 bg-background">
            <GridScanOverlay gridSize={48} scanSpeed={6} />
            <div className="relative grid h-full place-items-center font-mono text-[10px] uppercase tracking-[0.24em] text-primary">
              scan overlay
            </div>
          </div>
        </Panel>
      </div>
    </div>
  )
}
