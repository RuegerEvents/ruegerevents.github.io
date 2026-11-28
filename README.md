# rueger.events

Website of Rüger Events, built with [Astro](https://astro.build) and deployed to GitHub Pages on every push to `main` (`.github/workflows/deploy.yml`).

## Local development

```sh
pnpm install
pnpm dev       # http://localhost:4321 with live reload
pnpm build     # static site in dist/
pnpm preview   # serve dist/ locally
```

## Content

| What | Where |
| --- | --- |
| Events (Referenzen) | `src/content/events/<slug>/index.md` plus the photos in that folder |
| Software | `src/content/software/<slug>/index.md` plus logo |
| Home page tiles | `src/content/home/*.md` |
| Service cards and strips on /events/ | `src/content/services/*.md` (first three by `weight` are cards) |
| Partners | `src/content/partners/*.md` |
| Imprint, privacy, contact, section intros | `src/content/pages/*.md` |

Frontmatter fields are checked against `src/content.config.ts`; a typo or a missing image fails the build.
Images referenced in frontmatter are resized and converted to WebP at build time.
