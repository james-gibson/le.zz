# Agent hints

## This repository

`le.zz` is the site for [`lezz.go`](https://github.com/james-gibson/lezz.go), cut as a child seed
of [`le.gume`](https://github.com/james-gibson/le.gume). React 19 + Vite + Tailwind v4, Markdown
content, derived navigation, a prerender, a publish guard and GitHub Pages on push.

The UI is **The GridCN** — a shadcn-compatible registry of Tron-inspired components, vendored as
source under `src/components/thegridcn/` and `src/components/ui/`.

Live: https://james-gibson.github.io/le.zz/ · Repo: `james-gibson/le.zz`

## Commands

```bash
npm run dev      # vite
npm run build    # tsc, vite, prerender, postbuild, doomlint, a11y, overflow, guard  <- what CI runs
npm run smoke    # render every route (and the 404) to a string
npm run guard    # the guard alone, against an existing dist/
```

`npm run build` is the gate. The guard fails on placeholders, leaked absolute paths or
credentials, a base path that disagrees with `package.json.homepage`, a missing
`404.html`/`.nojekyll`, source maps, a route without its shell, a page that never reached the
bundle, or a content page that still names the parent seed. Do not weaken a check to make a build
pass; fix the output.

## Content

- One page = one file: `src/content/<section>/<slug>.md`, frontmatter `title` + `description`
  (plus `order`, `updated`, `tags`).
- Sections are `docs` and `adr`, declared in `src/lib/content.ts`. There is no nav array.
- The path is the URL. A rename is a breaking public change.
- Internal links are written root-absolute (`/docs/seed`); `src/lib/markdown.tsx` prefixes the
  Pages mount. Never hand-write `/le.zz/` into a link.
- `docs/inherited.md` is the audit: the only page allowed to name `le.gume` or `fancy-ui`. Every
  other page has to be true of this repository. The guard enforces it.

## Design

The GridCN components are source, not a dependency. Read the component before using a prop; the
registry page is `https://thegridcn.com/components` and the item JSON is
`https://thegridcn.com/r/<name>.json`.

- `scripts/vendor-gridcn.mjs` lists the items taken and applies the Vite edits
  (`<style jsx>` → `<style>`, `@/` aliases). Re-run it to upgrade, then read the diff.
- Tokens are in `src/index.css`: `--primary`, `--border`, `--glow`, `--card`, `--muted`. Six
  themes are declared; the header switcher writes `data-theme` on `<html>`.
- `/design` is the live catalogue. A component the site ships belongs there with the props
  actually used.
- Effects are per-surface and opt-in: `GridScanOverlay` on the hero, `CircuitBackground` on
  section headers, nothing that animates on a docs page. `prefers-reduced-motion` wins.

## Agent entry

`dist/llms.txt` is generated at build time from the content tree. `AgentCta.tsx` exports the one
`SITE_HANDOFF` payload; the guard counts it, so a second door cannot appear. Do not hand-edit
`llms.txt`; rebuild.

## Where this came from

The original site is [lezz.go](https://james-gibson.github.io/lezz.go/), rendered by
`lezz.go/site/main.go`. Its `docs/*.md` are the source of this repository's `docs/` pages. When
lezz.go changes a doc, apply the change here too — or record why this projection differs.

## Skills

`.opencode/skills/lezz-content/SKILL.md` — the content workflow (add, edit, verify, ship).
`.opencode/commands/page.md` — `/page <section>`: one file, guard, smoke, local commit.
