# Design system (locked)

Hallmark restyle of ar-hakim.com. Genre: editorial. Brand: terracotta accent and `/img/logo.png` kept.
Depth: restyle (system only; layout, sections, copy and wiring unchanged). The home tagline runway was later recomposed on the same system (see Component conventions), and a developer-layer pass added semantic component classes, a technical-metadata role for the mono face, and Lenis smooth scrolling; the home service cards and featured project cards were later recomposed on the same system.
Light + dark modes, both on the `.dark` class toggled on `<html>` by the inline script in `src/layouts/BaseLayout.astro`.

## Sources

| File | Owns |
| --- | --- |
| `src/styles/tokens.css` | Every token: palette, type scale, spacing, easings, durations, radii, semantic aliases, dark values |
| `src/styles/base.css` | Element defaults that win over utilities: overflow clipping, focus ring, heading scale, active/disabled states, reduced motion |
| `src/styles/theme.css` | Tailwind v4 `@theme inline` bridge: the project's token names (`--background`, `--primary`, …) and `--font-mono`, radii |
| `src/styles/fonts.css` | The three faces |
| `src/styles/components.css` | Semantic component classes: `btn`, `btn-primary`, `btn-secondary`, `btn-sm`, `btn-block`, `btn-icon`, `btn-icon-outline`, `card`, `card-interactive`, `card-featured`, `badge`, `badge-accent`, `tag`, `icon-tile`, `paper-grid` |
| `src/styles/index.css` | Stamp, contract, and import order: fonts, tailwind, tokens, base, theme, lenis, components |

Use the semantic component classes above for visual style, Tailwind utilities for layout, spacing and size (e.g. `btn btn-primary`, `card card-interactive p-5`, `badge`), and the project's semantic utilities (`bg-background`, `bg-card`, `bg-secondary`, `bg-muted`, `text-foreground`, `text-muted-foreground`, `text-primary`, `bg-primary`, `bg-accent`, `border-border`) rather than the palette tokens directly.

## Colour

| Role | Light (oklch) | Dark (oklch) |
| --- | --- | --- |
| `--background` (paper) | `0.972 0.008 45` | `0.155 0.012 42` |
| `--secondary` / `--muted` | `0.948 0.011 45` | `0.195 0.013 42` / `0.235 0.014 42` |
| `--card` | `0.972 0.008 45` | `0.195 0.013 42` |
| `--foreground` (ink) | `0.225 0.018 38` | `0.945 0.008 42` |
| `--muted-foreground` | `0.44 0.016 40` | `0.7 0.014 42` |
| `--border` / `--input` | `0.86 0.014 42` | `0.31 0.014 42` |
| `--primary` (terracotta) | `0.52 0.17 29.6` | `0.7 0.145 29.6` |
| `--primary-foreground` | `0.985 0.006 42` | `0.17 0.012 42` |
| `--accent` (soft band) | `0.935 0.010 50` | `0.255 0.012 48` |
| `--accent-foreground` | `0.42 0.16 29.6` | `0.8 0.12 29.6` |
| `--ring` (focus) | `0.52 0.19 29.6` | `0.72 0.16 29.6` |

- The brand hue stays on terracotta (29.6) in `--primary`, `--accent-foreground`, `--ring`. The soft `--accent` surface is a warm neutral stone (hue ~50, chroma ≤ 0.012), never pink: badges, active nav and icon tiles sit on stone and use terracotta text, not the other way round. Paper carries a warm hue of 45, never cream (55–105).
- No pure `#fff` or `#000`; every neutral has chroma ≥ 0.008.
- Contrast ≥ 4.5:1 for body text, buttons and links in both modes (light ink/paper 15.8, accent/paper 5.52, accent-ink/accent 5.74; dark 16.6, 6.89, 6.74).
- Accent posture: restrained. The accent covers under 5% of a screen: one filled primary per screen, soft accent bands for callouts, terracotta text for signals.
- No colour literals outside `tokens.css`. Sheen, logo shadows and surfaces are tokens (`--color-sheen`, `--logo-shadow`, …).

## Type

- **Display:** Newsreader (weight 600, tracking `-0.022em`), headings `h1`–`h4` by `base.css`: `h1` `--text-display-s` (~60px at 1440), `h2` `--text-section` (~52px), `h3` `--text-title` (~25px), `h4` `--text-lg`. Every head carries `text-wrap: balance`, `overflow-wrap: break-word`, `min-width: 0`.
- **Body:** Inter 16px, line-height 1.55; prose measure ≤ 65ch (aliases at 68ch). `p` gets `text-wrap: pretty`.
- **Figures and technical metadata:** JetBrains Mono (prices, durations, periods, step numbers, stat counts, tech tags and stack chips, section indices, gallery counters, the footer colophon). It is the outlier face for code-adjacent facts, not a label face.
- Three families total. Never declare any other `--font-*` token (no `--font-size`, `--font-weight-*`).
- Labels are body face, small (`text-xs` / `text-[11px]`), sentence case, untracked. No uppercase, no tracked caps, no mono labels.
- Headings are foreground ink; terracotta is for the role line, links and the small section label.

## Shape, surface, depth

- Radii: `--radius-card: 4px` for cards/inputs, `999px` for pills and badges; `--radius` drives Tailwind `rounded-md`/`lg`.
- Surface ladder: paper → (hairline border) → tinted `bg-secondary` band → well `bg-muted`. Cards commit to a hairline border, never a border plus a shadow. No `shadow-*`, no `backdrop-blur`.
- Borders do the separating: `border-border`; hover on a card turns its border `border-primary/50` and transitions colour only.

## Space and rhythm

- Section vertical padding ≥ 64px per side near a band change and ≥ 112px between same-colour sections; vary the rhythm (hero, content band, CTA band, footer).
- Footer is a `bg-secondary` band with `pt-20 pb-12`.
- Container: `max-w-6xl mx-auto px-5 sm:px-8`. Nav height 56px (`h-14`), sticky `top-0`; any second sticky offset by `top-14`.

## Motion

- Durations: `--dur-micro 120ms`, `--dur-short 220ms`, `--dur-long 420ms`; easing `--ease-out`, `--ease-in`, `--ease-in-out` (no overshoot, no bounce).
- Only `transform`, `opacity`, colour and border-colour animate. Never `transition: all`, never width/height/top/left.
- Reveals run through `src/lib/reveal.ts` with `power2.out`; reduced motion sets everything visible in place.
- Hover pauses the tech marquee and the testimonial track; `prefers-reduced-motion` stops both.

## States

- `:focus-visible`: 2px solid `--ring` (`var(--color-focus)`), 2px offset, instant — set in `base.css`.
- `:active`: `a:active, button:active` 0.82 opacity. `:disabled`: 0.55 opacity + `not-allowed`.
- Controls in marketing surfaces stand 42–54px tall (`min-h-11`).
- Hover signals are colour/border changes only.

## Component conventions

- **Buttons:** `btn` plus `btn-primary` (one filled terracotta per screen) or `btn-secondary`; modifiers `btn-sm`, `btn-block`; icon-only controls use `btn-icon` or `btn-icon-outline`. Layout utilities (`min-h-11`, padding, width) stay in markup only where a one-off size is needed.
- **Badges:** `.badge` (solid `bg-background` outline) or `.badge-accent` (stone surface `--accent`, terracotta-deep text), never translucent, never blurred; above media via `z-10`. Tech chips use `.tag`; icon surfaces use `.icon-tile` (stone by default, `bg-muted` override where muted).
- **Cards:** `.card`; interactive cards add `.card-interactive` (hover border terracotta mix); highlighted cards add `.card-featured` (terracotta-mix border plus hairline ring).
- **Service cards (home):** 5-card bento; the featured cell spans 2×2 with `.card-featured`, a larger Newsreader title, and the first three includes (`lg+`, hidden on tablet where the first row holds the two popular cards); every card has a top row of `.icon-tile`, mono order index and popular `.badge-accent`, title and description, then a hairline footer with mono duration/price and an arrow `.icon-tile`. Left-aligned; tablet (md–lg) lays two rows — the popular cards in row one, the other three in row two; desktop deals the cards in on scroll, mobile reveals each card as it enters the viewport, and reduced motion keeps them in normal flow.
- **Featured project cards (home):** horizontal strip of landscape screenshot cards sized to the pinned stage (fine-pointer desktop height `min(43rem, 100svh - 18rem)`); the image carries category and Featured `.badge`s above a surface-toned scrim shown at rest that fades out on card hover or `:focus-within`; the body holds a terracotta role line, mono index counter, Newsreader title, description, an optional result/challenge well, and a hairline tech-tag row. The end card uses `.paper-grid` and the same card frame. A hairline segmented indicator below the strip marks the active project and jumps to that card on click. Touch screens and coarse pointers never pin: the strip scrolls natively with snap, a horizontal swipe on the screenshot changes the in-card slide (vertical swipes still scroll the page), and the dot controls keep a 24px-tall hit area. Hover pauses auto-advance for mice only.
- **Experience timeline:** `lg+` pins a vertical timeline where every role is listed and the active detail panel expands with a GSAP height/opacity tween. Below `lg` the role list becomes a horizontally scrolling tab strip with a single active panel: it swaps at natural height and fades/slides in via `experience-timeline.css` (never animating height from 0), and clicking a tab scrolls the runway to that role without flashing the ones in between.
- **Paper grid:** `.paper-grid` draws the 48px hairline blueprint grid on hero and CTA bands and the featured-projects end card (token-derived lines, never a literal colour).
- **CTA band:** `bg-secondary` with `.paper-grid`, never a tinted accent fill; status line is a `.badge` after the actions.
- **Footer colophon:** a mono `text-xs` line beside the copyright naming the real stack (Astro, Tailwind CSS, GSAP, Lenis) and faces (Newsreader, Inter, JetBrains Mono).
- **Detail rows:** label `text-[11px] font-medium text-muted-foreground`, body `text-xs text-foreground leading-relaxed`.
- **Tagline runway (home):** 200vh band with a sticky `100svh` stage: hairline top rule, vertical progress rail at `lg+` filled by scroll, Newsreader statement at `--text-display-s` whose words reveal from `--muted-foreground` to `--primary` (`--reveal` word tween driven by ScrollTrigger), and a signed credit line (profile name + role). Reduced motion lays it out static at auto height with the reveal complete.
- **Decorative dots/spinners** are not used.

## Dark mode

Dark values live only in the `.dark` block of `tokens.css`; `@custom-variant dark (&:is(.dark *))` stays in `theme.css`. Cards in dark are lighter than the canvas (`paper-2`), shadows are off, accents lift lightness and drop chroma slightly, hue never moves. No `@media (prefers-color-scheme)` rules fight the explicit Light/Dark toggle.

## Hallmark stamp

The stamp is the first block of `src/styles/index.css` (`genre: editorial · theme: brand · redesign: restyle · modes: light+dark · posture: restrained`). Waivers in force: gate 83 (screenshot-heavy pages, kept unchanged by a restyle); recorded reword: `"29+" to "30+"` (stat count-up sampled mid-animation in the before record).
