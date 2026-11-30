# Notices

## The GridCN

The components under `src/components/thegridcn/` and `src/components/ui/` are vendored from
[The GridCN](https://github.com/educlopez/thegridcn-ui) (`educlopez/thegridcn-ui`), a
shadcn-compatible Tron: Ares-inspired registry, MIT licensed.

- Registry: `https://thegridcn.com/r/<name>.json`
- Vendored by: `scripts/vendor-gridcn.mjs` (the item list is in that file)
- Local edits: the Next.js `"use client"` directives are dropped and `<style jsx>` becomes
  `<style>`, because this site is Vite, not Next.js. The `identity-disc` SVG id is sanitised for
  server rendering. No visual change is intended.

The theme token sets in `src/index.css` (Tron, Ares, Clu, Athena, Aphrodite, Poseidon) are the
registry's `theme-*.json` styles, merged with the base mapping from the project's `globals.css`.

## Fonts

Rajdhani, Orbitron and Geist Mono are installed from `@fontsource` (SIL Open Font License 1.1).

## The content

The Markdown under `src/content/` is the documentation published by
[james-gibson/lezz.go](https://github.com/james-gibson/lezz.go), rewritten with frontmatter and
repository-relative links. `docs/inherited.md` records the adoption.

## This site

AGPL-3.0-only. See `LICENSE`.
