import { NavLink } from 'react-router-dom'
import { SECTIONS } from '../lib/content'
import { THEMES, THEME_LABEL, useTheme } from '../lib/theme'
import { UplinkHeader } from './thegridcn/uplink-header'

const linkBase =
  'shrink-0 border border-transparent px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary'
const linkActive = 'border-primary/50 bg-primary/10 text-primary'

export function SiteHeader() {
  const { theme, setTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <UplinkHeader
        leftText="LEZZ.GO // LAB ORCHESTRATOR"
        rightText="42i · LOCAL CLUSTER"
        variant="primary"
        className="hidden sm:flex"
      />
      <div className="mx-auto flex w-full max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <NavLink to="/" className="group flex items-center gap-2.5" aria-label="le.zz — home">
          <span className="relative grid h-8 w-8 place-items-center border border-primary/60 bg-card">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
              <path
                d="M4 4h16M4 12h16M4 20h16M4 4v16M12 4v16M20 4v16"
                stroke="currentColor"
                strokeWidth=".75"
                className="text-primary/40"
              />
              <path
                d="M8 8h8l-8 8h8"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="square"
                className="text-primary"
              />
            </svg>
          </span>
          <span className="font-display text-sm font-semibold tracking-[0.12em] text-foreground">
            le<span className="text-primary">.</span>zz
          </span>
        </NavLink>

        <nav
          aria-label="Sections"
          className="ml-2 flex flex-1 items-center gap-1 overflow-x-auto [scrollbar-width:none]"
        >
          {SECTIONS.map((section) => (
            <NavLink
              key={section.id}
              to={`/${section.id}`}
              className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ''}`}
            >
              {section.label}
            </NavLink>
          ))}
          <NavLink
            to="/design"
            className={({ isActive }) => `${linkBase} ${isActive ? linkActive : ''}`}
          >
            Design
          </NavLink>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <label className="sr-only" htmlFor="theme">
            Colour scheme
          </label>
          <select
            id="theme"
            value={theme}
            onChange={(event) => setTheme(event.target.value as (typeof THEMES)[number])}
            className="h-7 cursor-pointer border border-border bg-card px-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground hover:border-primary/50 hover:text-primary"
          >
            {THEMES.map((id) => (
              <option key={id} value={id}>
                {THEME_LABEL[id]}
              </option>
            ))}
          </select>
          <a
            href="https://github.com/james-gibson/lezz.go"
            target="_blank"
            rel="noreferrer noopener"
            className="hidden border border-border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary sm:block"
          >
            Source
          </a>
        </div>
      </div>
    </header>
  )
}
