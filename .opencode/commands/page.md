---
description: Add one page to a section, verify the build and the guard, and commit locally.
---

# /page <section>

Add one page to `src/content/<section>/<slug>.md`, then verify.

1. Read `AGENTS.md` and the `lezz-content` skill.
2. Pick the section (`docs` or `adr`). If it does not exist, add it to `SECTIONS` in
   `src/lib/content.ts` and create the folder.
3. Write one Markdown file with `title`, `description`, `order`, `updated`, `tags`. Internal links
   are root-absolute (`/docs/seed`); do not write the `/le.zz/` mount by hand.
4. Run `npm run build` (the guard is part of it) and `npm run smoke`.
5. If every route renders and the guard is clean, commit locally:

   ```bash
   git add -A && git commit -m "content: <what changed>"
   ```

Do not push unless the request says publish or ship. Do not weaken a guard check to get green.
