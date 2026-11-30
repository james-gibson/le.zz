import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { SECTIONS, pagesIn, sectionMeta, type SectionId } from '../lib/content'
import { usePageMeta } from '../lib/usePageMeta'
import { CircuitBackground } from '../components/thegridcn/circuit-background'
import { UplinkHeader } from '../components/thegridcn/uplink-header'

export function SectionIndex({ section }: { section: SectionId }) {
  const meta = sectionMeta(section)
  const pages = pagesIn(section)
  usePageMeta(meta.label, meta.blurb)

  return (
    <div>
      <CircuitBackground className="border-b border-border/60 bg-card/20" opacity={0.08}>
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <UplinkHeader
            leftText={`SECTION // ${meta.label.toUpperCase()}`}
            rightText={`${pages.length} PAGES`}
            variant="primary"
            className="mb-6"
          />
          <h1 className="max-w-3xl font-display text-3xl font-bold tracking-[0.02em] text-foreground sm:text-5xl">
            {meta.blurb}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground">
            Every page is a Markdown file under <code className="text-primary">src/content/{section}/</code>.
            The order is the frontmatter; there is no nav array to keep in step.
          </p>
        </div>
      </CircuitBackground>

      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
        <ul className="divide-y divide-border/50 border-y border-border/50">
          {pages.map((page, i) => (
            <li key={page.path}>
              <Link
                to={`/${page.section}/${page.slug}`}
                className="group flex flex-col gap-2 py-6 transition-colors hover:bg-primary/5 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="font-mono text-[11px] tabular-nums text-muted-foreground sm:w-10">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 font-display text-lg font-semibold tracking-[0.02em] text-foreground group-hover:text-primary">
                    {page.title}
                    <ArrowRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </span>
                  <span className="mt-1 block text-sm leading-6 text-muted-foreground">
                    {page.description}
                  </span>
                </span>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {page.updated || '—'}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-sm text-muted-foreground">
          Other sections:{' '}
          {SECTIONS.filter((s) => s.id !== section).map((s, i) => (
            <span key={s.id}>
              {i > 0 && ' · '}
              <Link to={`/${s.id}`} className="text-foreground hover:text-primary">
                {s.label}
              </Link>
            </span>
          ))}
        </p>
      </div>
    </div>
  )
}
