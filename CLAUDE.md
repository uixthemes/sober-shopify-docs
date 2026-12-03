# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

User documentation for the Sober Shopify theme, built with **Astro 7 + Starlight 0.43**. Hosted at `https://docs.uix.store/sober-shopify/`. Pure documentation site — no API routes, no server code, no database.

The site was migrated from Docsify. The original Docsify sources (`_sidebar.md`, section folders at the repo root, `_images/`) are in git history before the migration commit. Old Docsify hash URLs (`/sober-shopify/#/theme-settings/colors`) are redirected by an inline script in `src/content/docs/index.mdx`; keep it.

## Developer commands

```bash
nvm use            # Node 22 LTS (pinned in .nvmrc)
pnpm install
pnpm dev           # http://localhost:4321/sober-shopify/
pnpm build         # production build → ./dist/
pnpm check         # Astro type-check
pnpm exec prettier --check .
pnpm exec markdownlint-cli2 "**/*.md"
```

Pre-commit (husky + lint-staged) auto-formats and lints staged `.md` files. Do not bypass it.

## Architecture

- **Framework**: Starlight (Astro). Pages are plain Markdown/MDX in `src/content/docs/<section>/`.
- **`base: '/sober-shopify'`** in `astro.config.mjs` — all internal links/assets are prefixed. Never change this.
- **Sidebar is explicitly configured** in `astro.config.mjs` (page slugs, nested groups, external links). It mirrors the old Docsify `_sidebar.md`. When you add a page, add its slug to the sidebar too.
- **Images** live in `src/assets/images/` (flat, shared across pages). Files are named `<section>--<name>.png`. Reference them with a relative path, e.g. `![Logo settings](../../../assets/images/theme-settings--logo.png)`. An italic line right after an image renders as its caption. Animated GIFs go in `public/images/` (Astro turns them into still images) and are referenced as `/sober-shopify/images/<name>.gif`. Astro optimizes them at build.
- **No code logic** — this is a pure documentation site.

## Content structure

```
src/content/docs/
├── index.mdx            # homepage (splash) + Docsify hash-URL redirect
├── getting-started/    # introduction, install, demo, apps, license, support
├── theme-settings/
├── header/
├── footer/
├── homepage/
├── collection/
├── product/
├── blog/
├── pages/
├── sections/
└── updates/             # includes changelog.md
```

Folder names become URL slugs. Filenames become URL slugs within a folder.

## Frontmatter (every page)

```yaml
---
title: Change your logo # sentence case, required
description: Replace the default... # meta description, required, ≤160 chars
draft: false # set true to hide from prod build
---
```

## Writing standards

- **Voice**: second person ("you"), present tense, active voice, contractions OK.
- **No**: "easy", "simple", "just", "obviously", "merely", "of course".
- **UI labels**: **bold** — "Click **Save Changes**".
- **Paths**: **Online Store → Themes → Customize**.
- **Admonitions**: `:::note`, `:::tip`, `:::caution`, `:::danger` only.
- **Plain words**: use not utilize, help not assist, change not modify, turn on/off not enable/disable.
- **Terms**: theme editor (not Customizer), section, block, app (not plugin), Shopify admin.
- Drafting skill: `.claude/skills/write-docs/`.

Migrated pages keep their original wording; they have not been rewritten to this style yet.

## Updating the changelog

Add the new release at the top of `src/content/docs/updates/changelog.md`, using the same format as the existing entries.

## Deploying

- Every push to `main` deploys to production via `.github/workflows/deploy.yml` (build, rsync to the VPS, Cloudflare purge). Run it by hand with `gh workflow run deploy.yml`.
- The target folder is `SITE_DIR` at the top of the workflow. Secrets are shared at the `uixthemes` org level.
- There's no local deploy script: deploy only through the workflow.

## Conventions

- Package manager: **pnpm** (not npm or yarn).
- Markdown files only for content. Astro components only if customizing Starlight.
- `draft: true` hides a page from production builds — safe to commit WIP.
- Internal links use relative paths with a trailing slash (`../logo/`, `../../shop/wishlist/`). Never use absolute URLs for internal pages.
