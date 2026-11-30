---
name: lezz-content
description: "Use when adding, editing, restructuring or shipping content on the le.zz site (james-gibson/le.zz) — the lezz.go documentation site cut as a le.gume child seed. Covers the one-file content model (src/content/<section>/<slug>.md), frontmatter, derived navigation and TOC, base-path-safe links, the publish guard, the smoke test, the audited inheritance rule, and The GridCN component/props contract. Trigger on: le.zz, lezz site, lezz.go site, add a page, edit a doc, publish le.zz, content model, design system page, GridCN component."
---

# le.zz content

`le.zz` publishes the `lezz.go` record: the orchestration layer for the lab, its surfaces, its
queue, its seed and its architecture decisions. It is a child seed of `le.gume`, so the content
model, the prerender and the guard are inherited; the UI and the subject are not.

Repo: `~/projects/personal/le.zz`. Live: https://james-gibson.github.io/le.zz/
Upstream content: `~/projects/personal/lezz.go/docs/*.md`.

## The rules

- **One page = one file.** `src/content/<section>/<slug>.md`. Adding a file is adding a page:
  nav, section index, TOC, neighbours, `llms.txt`, sitemap and feed all derive from the tree.
- **The path is the URL.** A rename breaks public links; grep the content before doing it.
- **Links are root-absolute.** Write `](/docs/seed)` in Markdown. `src/lib/markdown.tsx` prepends
  `import.meta.env.BASE_URL`; a hand-written `/le.zz/` will double the mount.
- **Frontmatter is small.** `title`, `description`, `order`, `updated`, `tags`. The guard refuses a
  page without title, description or order.
- **The audit is the only exception.** `docs/inherited.md` may name `le.gume` and `fancy-ui`; every
  other page must be true of this repository. The guard fails a page that still names the parent.
- **Voice.** Dry, technical, cost-first. Say what a thing costs, then what it buys. The legume
  idioms are ordinary phrases, never explained.

## Sections

| Section | For |
| --- | --- |
| `docs` | What lezz installs, supervises or proposes; the surfaces, queue, seed, app and auth |
| `adr` | An architecture decision: status, context, decision, consequences |

A new section is an entry in `SECTIONS` (`src/lib/content.ts`) plus a folder. That is the whole
change; the header, footer, index, 404 and `llms.txt` follow.

## Add a page

```bash
cd ~/projects/personal/le.zz
# 1. write src/content/docs/<slug>.md
# 2. frontmatter: title, description, order, updated, tags
# 3. verify
npm run build && npm run smoke
```

If the page came from `lezz.go/docs/`, copy the body, strip the leading `# Title` (the header
renders the frontmatter title), and rewrite relative links (`seed.md` → `/docs/seed`). Record the
page in `docs/inherited.md` if it changes the adoption table.

## Design

The GridCN items are vendored source:

- `src/components/ui/*` — the shadcn primitives (button, card, badge, table, tabs, tooltip, kbd,
  separator).
- `src/components/thegridcn/*` — the Tron components (HUD, data card, diagnostics, terminal,
  status bar, identity disc, energy meter, timeline, grid overlays, anomaly banner, circuit
  background, stat, reticle, speed/regen indicators, floating/arrival panels, location display).

Before using a prop, read the component in the tree (it is short) or the registry item
`https://thegridcn.com/r/<name>.json`. Tokens come from `src/index.css`; use `bg-card`,
`text-foreground`, `text-muted-foreground`, `border-border`, `text-primary` — not raw hex.

`/design` must stay in step: a component the site ships belongs there with the props actually
used. Effects are opt-in per surface, and `prefers-reduced-motion` overrides them all.

## Ship

```bash
npm run build      # the guard is part of it
npm run smoke
git add -A && git commit -m "content: …" && git push
```

The push is the deploy (`deploy.yml` → Pages). Confirm the run and a deep link:

```bash
gh run list -R james-gibson/le.zz --limit 1
curl -s -o /dev/null -w '%{http_code}\n' https://james-gibson.github.io/le.zz/docs/seed/
```

## Failure modes

| Symptom | Cause |
| --- | --- |
| Guard: `content` title missing from bundle | A title with characters the minifier escapes (backticks); keep titles plain text |
| Guard: `inheritance` | A page still names the parent seed; move that sentence to `docs/inherited.md` or delete it |
| Guard: `link` | A Markdown link points at a route with no file |
| Deep link 404s in production | Route shell missing — run the full `npm run build`, not `vite build` |
| A component renders unstyled | A token class with no `@theme` mapping; add the mapping in `src/index.css` |
