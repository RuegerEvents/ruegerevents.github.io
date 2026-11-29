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
| Projects (/projekte/) | `src/content/projects/<slug>.md` or `<slug>/index.md` with images; `group` sorts them into own, client, contribution or archive. Entries without body text get no own page. |
| Home page tiles | `src/content/home/*.md` |
| Service cards and strips on /events/ | `src/content/services/*.md` (first three by `weight` are cards) |
| Partners | `src/content/partners/*.md` |
| Imprint, privacy, contact, section intros | `src/content/pages/*.md` |

Frontmatter fields are checked against `src/content.config.ts`; a typo or a missing image fails the build.
Images referenced in frontmatter are resized and converted to WebP at build time.

## Design

Colours, type and shared components live in `src/styles/global.css`: tokens on `:root`, with a dark variant under `prefers-color-scheme: dark`. The accent is the green of the logo. Font: Inter, self-hosted via `@fontsource-variable/inter`.

## GitHub data

Project pages show release, licence and last activity from the GitHub API, fetched at build time (`src/lib/github.ts`). Locally the token of the GitHub CLI is used if you are logged in; in CI the workflow's `GITHUB_TOKEN`. Without either, pages still build, just without these facts.
