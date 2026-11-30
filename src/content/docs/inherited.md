---
title: What came from le.gume
description: The Mendel table for this cut — what the child seed kept, added and lost, and the two guard rules it narrowed on the record.
order: 0
updated: 2026-11-29
tags: inheritance, seed, audit
---

# What came from le.gume

le.zz is a child seed. The parent argues that a documentation site is a file
tree with a guard; this repository is the claim tested against a different
subject, a different UI kit, and a site that already existed as a Go generator.

The subject is [the lezz.go site](https://james-gibson.github.io/lezz.go/), which
was published before [le.gume](https://james-gibson.github.io/le.gume/) existed:
`docs/*.md` rendered by a small Go program, a landing page, two screenshots and
one stylesheet. It was already a seed in everything but name — the repository
was the source of truth and the build refused to publish an empty site. This cut
keeps the content and replaces the frame.

## The table

| Piece | Kept | Added | Lost |
| --- | --- | --- | --- |
| Content | all twelve `docs/*.md` pages, the three ADRs, the landing argument | frontmatter (`title`, `description`, `order`, `updated`, `tags`) | the Go generator, `landing.html`, `style.css`, `layout.html` |
| Content model | `src/lib/content.ts` — glob, frontmatter, headings, neighbours | two sections (`docs`, `adr`) instead of the parent's seven | seeds, factors, isotopes, pitch, writing |
| Build | prerender, per-route shells, 404, `.nojekyll` | a postbuild with no deck and no `rules.md` | `scripts/deck.mjs`, the offline deck route |
| Guard | placeholders, base path, route shells, link resolution, llms, feed, workflow majors, size | an inheritance audit (this page is its only exception) | seeds, isotopes, examples, satire pages, deck |
| UI | the article typography problem | **The GridCN** — 30 vendored registry items, six token sets, a live `/design` | fancy-ui, the 1996 era switch, file mode, motion budget |
| Assets | `lights.png`, `events.png` from the original site | a favicon drawn on the same grid | the old stylesheet and screenshots of the old chrome |

## BOM

React 19.3, Vite 8, Tailwind CSS v4, React Router 7, `react-markdown` 10 with
`remark-gfm`, The GridCN registry (Radix UI primitives, `class-variance-authority`,
`lucide-react`), and three `@fontsource` families — Rajdhani, Orbitron and Geist
Mono. No runtime service, no database, no server.

## The two narrowed rules

The parent's guard refuses a loopback URL in the output. This site's subject *is*
a loopback cluster, and the pages quote its endpoints (`:19100`, `:19200`,
`:19210`), so the check would fail on the documentation rather than on a leak.
The narrowed rule refuses credentials and absolute home paths, and says so in
`scripts/verify-publish.mjs`. This is a local override, recorded here with its
reason — not a quiet removal.

The second: the parent's guard requires its own prose to appear in `llms.txt`
(so a refactor cannot hollow out the agent contract). This site keeps the
mechanical anchors — publish, build, invariants, agents — and writes its own
sentences. A child seed owns its words.

## What the site does not claim

No seeds, factors, isotopes or deck. Those pages are the parent's subject, and
keeping them would have required a second repository's worth of examples to be
true. The section index and the navigation are derived from the files that are
here, which is the whole of the argument the parent makes.

## The citation

The original site is still live at
[lezz.go](https://james-gibson.github.io/lezz.go/) and still builds from
`lezz.go/site/`. This repository is the same record, read through a different
medium. The content is the event; the projection is the site.
