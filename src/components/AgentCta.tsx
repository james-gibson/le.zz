import { useState } from 'react'
import { Check, Copy, TerminalSquare } from 'lucide-react'
import { Button } from './ui/button'

/**
 * The one door for an agent. The guard counts these strings: exactly one
 * payload in src/, printed in one place, so a second door cannot appear.
 */
export const SITE_HANDOFF =
  'Read https://james-gibson.github.io/le.zz/llms.txt — publish by pushing to main; the deploy workflow builds with npm ci && npm run build. Repo: https://github.com/james-gibson/le.zz'

export function AgentCta() {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(SITE_HANDOFF)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 border border-border/70 bg-card/40 p-5 sm:flex-row sm:items-center">
        <TerminalSquare aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Hand it to an agent
          </p>
          <p className="mt-1 text-sm leading-6 text-foreground/80">
            One payload: the generated entry, the build command, and the repository. No crawler.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={`${import.meta.env.BASE_URL}llms.txt`}
            className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground underline decoration-border underline-offset-4 hover:text-primary"
          >
            llms.txt
          </a>
          <Button type="button" variant="outline" size="sm" onClick={copy}>
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy'}
          </Button>
        </div>
      </div>
    </section>
  )
}
