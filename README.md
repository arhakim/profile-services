# ar-hakim.com — Portfolio

Static portfolio site for Andri Rahman Hakim (Fullstack Web Developer), built with
[Astro](https://astro.build) 7 + React islands. All portfolio content lives as markdown
files in the repository and is validated through Astro content collections.

## Requirements

- Node.js >= 22.23.4
- pnpm (the repository uses `pnpm-lock.yaml` and `pnpm-workspace.yaml`)

## Commands

```bash
pnpm install     # install dependencies
pnpm dev         # start the dev server
pnpm build       # produce the static site in dist/
pnpm preview     # preview the production build locally
```

## Project structure

```
src/
  content.config.ts        # content collection schemas (Zod)
  content/                 # markdown content (frontmatter only, one file per item)
    services/              # service packages + detail page content
    long-term-services/    # long-term engagement offers
    projects/              # portfolio projects
    testimonials/          # client testimonials
    education/             # education entries
    experiences/           # work experience entries
    global-faqs/           # FAQ shown on the services page
    pages/                 # per-page SEO metadata (title, description, keywords)
    site/                  # site settings (favicon, logo, optional Google tag id)
  layouts/BaseLayout.astro # <head> SEO, hreflang, theme init, Navbar/Footer
  components/
    Navbar.astro, Footer.astro, HireSection.astro
    pages/                 # full page markup (one .astro per page)
    islands/               # interactive React islands (stat counters, projects explorer, timeline)
  pages/                   # Indonesian routes (default locale, unprefixed)
    en/                    # English routes (/en/...)
  lib/
    i18n.ts                # UI chrome strings (en/id) + BL/BLA helpers
    routing.ts             # locale-aware URL helpers (localePath, swapLocalePath)
  styles/                  # fonts.css, tailwind.css, theme.css, index.css
public/                    # static files served from the site root (favicon.png, img/logo.png)
```

## Content

Each entry is a single markdown file named after its slug (e.g.
`src/content/services/company-profile.md` → `/services/company-profile/`). Entries contain
frontmatter only; bilingual fields are nested `{ en, id }` objects:

```yaml
---
order: 1
name:
  en: "Custom Web Application"
  id: "Custom Web Application"
description:
  en: "..."
  id: "..."
---
```

Adding or changing a field requires updating the matching schema in
`src/content.config.ts`. Services, projects, experiences, etc. are sorted by their `order`
field.

To add a new service detail page, create `src/content/services/<slug>.md` — the dynamic
routes `src/pages/services/[slug].astro` and `src/pages/en/services/[slug].astro` pick it up
automatically.

## Routing and languages

- Indonesian (default locale) is served unprefixed: `/`, `/about/`, `/services/...`
- English is served under `/en/`: `/en/`, `/en/about/`, `/en/services/...`
- Pages emit `hreflang` alternates (`id`, `en`, `x-default`) and a canonical URL.
- The Navbar language switch links to the same page in the other locale.

## Theming

Theme (`light` | `dark` | `system`) is stored in `localStorage` and applied by toggling the
`.dark` class on `<html>`. An inline script in `BaseLayout.astro` applies the stored theme
before paint; the toggle lives in `Navbar.astro`.

## Deployment

`pnpm build` outputs static HTML/CSS/JS to `dist/` along with a sitemap
(`@astrojs/sitemap`). Serve `dist/` with any static host.
