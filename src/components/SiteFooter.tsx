import { Link } from 'react-router-dom'
import { PAGES, SECTIONS } from '../lib/content'
import { AgentCta } from './AgentCta'
import { StatusBar } from './thegridcn/status-bar'

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border/70 bg-card/20">
      <AgentCta />

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 pb-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-sm font-semibold tracking-[0.12em] text-foreground">
            le<span className="text-primary">.</span>zz
          </p>
          <p className="mt-2 max-w-xs text-sm leading-6 text-muted-foreground">
            The lezz.go site, cut as a le.gume seed: same content model, same guard, a Tron grid for
            a UI. The orchestrator installs the lab, then gets out of the way.
          </p>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            {PAGES.length} pages · {SECTIONS.length} sections · 1 build
          </p>
        </div>

        {SECTIONS.map((section) => (
          <div key={section.id}>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {section.label}
            </p>
            <ul className="mt-3 space-y-2">
              {PAGES.filter((p) => p.section === section.id)
                .slice(0, 5)
                .map((page) => (
                  <li key={page.path}>
                    <Link
                      to={`/${page.section}/${page.slug}`}
                      className="text-sm text-muted-foreground transition-colors hover:text-primary"
                    >
                      {page.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>

      <StatusBar
        leftContent={<span>SITE ONLINE · AGPL-3.0</span>}
        rightContent={
          <span>
            <a
              href="https://github.com/james-gibson/le.zz"
              target="_blank"
              rel="noreferrer noopener"
              className="hover:text-primary"
            >
              james-gibson/le.zz
            </a>
            <span className="mx-2 text-border">/</span>
            <a href="https://thegridcn.com" target="_blank" rel="noreferrer noopener" className="hover:text-primary">
              thegridcn
            </a>
          </span>
        }
      />
    </footer>
  )
}
