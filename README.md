# Sober Shopify Docs

User documentation for the [Sober](https://themeforest.net/item/sober-minimal-multipurpose-shopify-theme-for-high-conversion-rates/57615911) Shopify theme by UIX Themes.

Live site: `https://docs.uix.store/sober-shopify/`

This is the contributor README. Writing standards and repo conventions live in [`CLAUDE.md`](./CLAUDE.md).

## Setup

Requirements: **Node 22 LTS** and **pnpm**.

```bash
nvm use            # picks up Node 22 from .nvmrc
pnpm install
pnpm dev           # http://localhost:4321/sober-shopify/
```

## Useful scripts

| Script         | What it does                          |
| -------------- | ------------------------------------- |
| `pnpm dev`     | Start the local dev server            |
| `pnpm build`   | Build the production site to `./dist` |
| `pnpm preview` | Preview the built site                |
| `pnpm check`   | Run Astro type-checking               |

## Writing a page

Every page lives in `src/content/docs/<section>/`. Filename becomes the URL slug. Add new pages to the `sidebar` in `astro.config.mjs`.

Required frontmatter:

```yaml
---
title: Change your logo
description: Replace the default Sober logo, set a retina version, and adjust its size.
---
```

`description` is the meta description — keep it specific and under ~160 characters.

Voice and style rules are in [`CLAUDE.md`](./CLAUDE.md). The short version: concise, friendly, second person, present tense, no patronizing words.

## Quality gates

Pre-commit runs automatically and formats / lints staged files:

- **Prettier** — formats Markdown and config files.
- **Markdownlint** — catches broken Markdown.

To run any of these manually:

```bash
pnpm exec prettier --check .
pnpm exec markdownlint-cli2 "**/*.md"
```

## Deploying

`main` is production. Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site, `rsync`s `./dist/` to the VPS, and purges the Cloudflare cache for `/sober-shopify/`. To deploy without pushing, run `gh workflow run deploy.yml` or use **Run workflow** on the **Actions** tab.

The secrets are shared at the `uixthemes` organization level: `VPS_SSH_HOST`, `VPS_SSH_KEY`, `VPS_KNOWN_HOSTS`, `VPS_SSH_PORT` (optional), `CLOUDFLARE_ZONE_ID`, `CLOUDFLARE_API_TOKEN`.

## Project structure

```text
.
├── astro.config.mjs            # site, base, sidebar
├── src/
│   ├── content.config.ts       # Starlight content collection schema
│   ├── content/docs/           # all docs pages
│   ├── assets/images/          # screenshots & images
│   └── styles/custom.css       # brand overrides
├── public/                     # static files served as-is
└── .github/workflows/          # CI / deploy
```
