# le.zz

The [lezz.go](https://github.com/james-gibson/lezz.go) site, cut as a
[le.gume](https://github.com/james-gibson/le.gume) seed: the same content model, the same
prerender, the same publish guard — and a different design system, **The GridCN**.

<p align="center">
  <a href="https://github.com/james-gibson/le.zz/actions/workflows/deploy.yml"><img src="https://shieldcn.dev/github/ci/james-gibson/le.zz.svg?workflow=deploy.yml&branch=main&variant=secondary" alt="deploy" /></a>
  <a href="https://github.com/james-gibson/le.zz/blob/main/LICENSE"><img src="https://shieldcn.dev/github/license/james-gibson/le.zz.svg?variant=secondary" alt="license" /></a>
  <a href="https://github.com/james-gibson/le.zz/commits/main"><img src="https://shieldcn.dev/github/last-commit/james-gibson/le.zz.svg?variant=secondary" alt="last commit" /></a>
</p>

**Live:** https://james-gibson.github.io/le.zz/

## What this is

lezz.go is the orchestration layer for a working prototype lab. It installs and updates the
other lab tools, brings a cluster up with one command, and measures how far a caller has drifted
from nominal before it lets that caller read anything.

The site is the same record the Go repository already published — rewritten from the Markdown,
not from the generator. The Go program under `lezz.go/site/` rendered `docs/*.md` with goldmark;
this repository keeps the files, adds frontmatter, and derives the navigation, the section
indexes, the table of contents, `llms.txt`, the sitemap and the feed from the same tree.

- **Content is navigation.** `src/content/**/*.md` is the only place a page is declared.
- **A guard, not a checklist.** `scripts/verify-publish.mjs` fails the build on placeholders,
  leaked local paths, credentials, a base path that disagrees with Pages, a route without its
  shell, a page that never reached the bundle, or content that still names the parent seed.
- **A live design system.** `/design` renders the [The GridCN](https://thegridcn.com) components
  this site ships, with the props it actually uses and six switchable token sets.
- **An agent entry.** `dist/llms.txt` is generated at build time: every route, the build
  commands, the invariants.

## Inherited, kept, replaced

| Kept | Added | Lost |
| --- | --- | --- |
| the content model, the prerender, the route shells, the guard | frontmatter, a Tron grid, `/design`, six themes | the Go generator, `landing.html`, `style.css` |
| all twelve docs pages, the three ADRs, the landing argument | an inheritance page that records this table | seeds, factors, isotopes, deck, fancy-ui |

The audit lives at `/docs/inherited` and is the only page allowed to name the parent. Everything
else has to be true of this repository.

## Quickstart

```bash
git clone https://github.com/james-gibson/le.zz my-site
cd my-site
npm install
npm run dev
```

Node 22+. Nothing else is required.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | `tsc --noEmit`, Vite, prerender, postbuild, doomlint, a11y, overflow, then the publish guard |
| `npm run smoke` | Renders every route (and the 404) to a string; fails on a render error |
| `npm run guard` | The guard alone, against an existing `dist/` |
| `npm run preview` | Serve the production build locally |

## Layout

```text
src/content/<section>/<slug>.md   pages (frontmatter: title, description, order, updated, tags)
src/lib/content.ts                the content model: glob, ordering, headings, neighbours
src/components/thegridcn/         vendored The GridCN items (scripts/vendor-gridcn.mjs)
src/components/ui/                the shadcn primitives those items use
src/pages/Design.tsx              the live design system
scripts/postbuild.mjs             per-route shells, 404.html, sitemap, llms.txt, feed.xml
scripts/verify-publish.mjs        the publish guard
```

## The design system

The GridCN is a shadcn-compatible registry, not a package: every component is source this
repository owns. `scripts/vendor-gridcn.mjs` records the items that were taken and applies the two
edits a Next.js registry needs before it runs in Vite (`<style jsx>` → `<style>`, `@/` aliases).
Re-run it to upgrade, then read the diff.

The themes are Tron (default), Ares, Clu, Athena, Aphrodite and Poseidon. The switcher writes
`data-theme` on `<html>`; every component reads the same `--primary`, `--border` and `--glow`
tokens, so one attribute repaints the site.

## Licence

AGPL-3.0-only. The GridCN components are MIT and are vendored with their notices intact.
