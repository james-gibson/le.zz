import { Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { ArrowLeft, ArrowRight, PencilLine } from 'lucide-react'
import { neighbours, sectionMeta, type Page } from '../lib/content'
import { markdownComponents } from '../lib/markdown'
import { usePageMeta } from '../lib/usePageMeta'
import { UplinkHeader } from '../components/thegridcn/uplink-header'

export function DocPage({ page }: { page: Page }) {
  const meta = sectionMeta(page.section)
  const { prev, next } = neighbours(page)
  usePageMeta(page.title, page.description)

  const editUrl = `https://github.com/james-gibson/le.zz/edit/main/src/content/${page.path}.md`

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1fr)_230px]">
      <article className="min-w-0">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          <Link to={`/${page.section}`} className="hover:text-primary">
            {meta.label}
          </Link>
          <span className="text-border">/</span>
          <span className="text-primary">{page.slug}</span>
        </nav>

        <header className="mt-6 border-b border-border/60 pb-8">
          <UplinkHeader
            leftText={`${meta.label} // ${page.updated || 'undated'}`}
            rightText={page.tags.length ? page.tags.join(' · ') : undefined}
            variant="primary"
            className="mb-6"
          />
          <h1 className="font-display text-3xl font-bold tracking-[0.02em] text-foreground sm:text-4xl">
            {page.title}
          </h1>
          {page.description && (
            <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">
              {page.description}
            </p>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            {page.updated && <span>updated {page.updated}</span>}
            <a
              href={editUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="ml-auto inline-flex items-center gap-1.5 hover:text-primary"
            >
              <PencilLine aria-hidden="true" className="h-3 w-3" />
              Edit this page
            </a>
          </div>
        </header>

        <div className="pb-4">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {/* The body opens with "# Title", which the header above already
                renders as the page's <h1>. Rendering both gives every page two
                h1s and an outline that starts twice. */}
            {page.body.replace(/^\s*#\s+[^\n]*\n/, '')}
          </ReactMarkdown>
        </div>

        <nav className="mt-12 grid gap-3 border-t border-border/60 pt-8 sm:grid-cols-2">
          {prev ? (
            <Link
              to={`/${prev.section}/${prev.slug}`}
              className="group border border-border/70 bg-card/30 p-4 transition-colors hover:border-primary/50 hover:bg-primary/5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Previous
              </span>
              <span className="mt-1 flex items-center gap-2 text-sm text-foreground group-hover:text-primary">
                <ArrowLeft aria-hidden="true" className="h-3.5 w-3.5" />
                {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              to={`/${next.section}/${next.slug}`}
              className="group border border-border/70 bg-card/30 p-4 text-right transition-colors hover:border-primary/50 hover:bg-primary/5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Next
              </span>
              <span className="mt-1 flex items-center justify-end gap-2 text-sm text-foreground group-hover:text-primary">
                {next.title}
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
            </Link>
          )}
        </nav>
      </article>

      {page.headings.length > 0 && (
        <aside className="hidden lg:block">
          <div className="sticky top-28 border border-border/70 bg-card/30 p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              On this page
            </p>
            <ul className="mt-3 space-y-2 border-l border-border/60 pl-4">
              {page.headings.map((heading) => (
                <li key={heading.id} className={heading.depth === 3 ? 'pl-3' : ''}>
                  <a
                    href={`#${heading.id}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      )}
    </div>
  )
}
