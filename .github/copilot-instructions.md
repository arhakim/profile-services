# Copilot Instructions for `profile-services`

## Build, test, and lint commands

Use the commands defined in `package.json` and documented in `README.md`:

- Install dependencies: `pnpm install`
- Start dev server: `pnpm dev` (Astro dev server)
- Production build: `pnpm build` (outputs static HTML to `dist/`)
- Preview build: `pnpm preview`

Current repository status:

- No lint script is defined.
- No automated test script/framework is configured.

## High-level architecture

- This is an Astro 7 static site with React used only for small interactive islands
  (`@astrojs/react`). There is no server runtime and no backend/database; the old Supabase
  admin panel has been removed.
- Content is managed as markdown files in `src/content/` via Astro content collections:
  - Schemas are defined in `src/content.config.ts` (`defineCollection` + `glob()` loader,
    `z` from `astro/zod`).
  - Collections: `services`, `long-term-services`, `projects`, `testimonials`, `education`,
    `experiences`, `global-faqs`, `pages` (per-page SEO: title, description, keywords),
    `site` (favicon, logo, optional Google tag id).
  - Entry id = filename slug; list collections are sorted by their `order` frontmatter field.
- Routing:
  - `src/pages/` holds the Indonesian (default locale) routes, unprefixed.
  - `src/pages/en/` mirrors them under `/en/`.
  - Route files are thin: they render a page component from `src/components/pages/*.astro`
    with a `lang` prop. Dynamic service pages use `getStaticPaths` over the `services`
    collection (`services/[slug].astro` in both locales).
  - `src/lib/routing.ts` provides `localePath(lang, path)`, `swapLocalePath(pathname, target)`
    and `defaultLocalePath(pathname)` for locale-aware links/canonical/hreflang.
- `src/layouts/BaseLayout.astro` renders `<head>` SEO meta (title, description, keywords,
  canonical, `hreflang` id/en/x-default, Open Graph, Twitter), favicon/gtag from the `site`
  entry, the pre-paint theme init script, Navbar, `<main>` slot and Footer.
- UI chrome strings (nav, buttons, labels, section copy) stay in `src/lib/i18n.ts` with
  `makeT(lang)` / `bl` / `bla`; markdown content is selected by locale via `bl`/`bla`.
- Interactive islands live in `src/components/islands/`: `StatCounters.tsx` (home stats),
  `ProjectsExplorer.tsx` (category filter + expandable details), `ExperienceTimeline.tsx`
  (expandable timeline). Navbar theme cycle and mobile menu are plain `<script>` logic.
  FAQ accordions use native `<details>`/`<summary>`.
- Contact channels, platforms, home hero copy, tech stack, skill groups and service
  highlights remain hardcoded in the page components.

## Key conventions in this codebase

- Bilingual content is stored in a single markdown file per item, with nested localized
  objects `{ en, id }` for strings and `{ en: [...], id: [...] }` for lists (matching the
  `BL` / `BLA` types in `src/lib/i18n.ts`).
- When changing a content model, update the markdown frontmatter and the matching Zod schema
  in `src/content.config.ts` together.
- Service icon names (`Globe`, `Code2`, `Server`, `ShieldCheck`, `RefreshCw`, `Users`) map
  to lucide-react components via lookup maps in `ServicesPage.astro` and
  `ServiceDetailPage.astro`; a new icon name requires updating those maps and the schema enum.
- React islands receive serializable props only (plain objects/strings); page data is
  loaded at build time in the `.astro` components.
- Styling stack conventions:
  - `src/styles/index.css` import order is `fonts.css` -> `tailwind.css` -> `theme.css`.
  - Tailwind v4 is wired through `@tailwindcss/vite` in `astro.config.mjs`; `tailwind.css`
    uses `source(none)` plus an explicit `@source` glob covering `.astro`, `.ts`, `.tsx`,
    `.js` and `.md` files.
  - Theme is token-based in `theme.css`; dark mode is class-driven (`.dark`) and toggled via
    `localStorage` theme setting.
- `astro.config.mjs` sets `site: 'https://ar-hakim.com'`, `i18n` (defaultLocale `id`,
  `prefixDefaultLocale: false`), `compressHTML: true` and the React/sitemap integrations.
