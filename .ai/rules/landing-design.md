# Landing design

Scope: the landing app in `src/apps/landing/`, mounted at `/`. It is the professional front door: it positions Serhii as a principal AI-driven engineer who helps businesses with AI transformation. The Cyberpunk artbook at `/cyberpunk` keeps its own rule, [`design-system.md`](design-system.md), and landing work never changes it ([`app-scope.md`](app-scope.md)).

## Source of the design

- The visual system comes from the `ui-ux-pro-max` skill ([`../skills/ui-ux-design-intelligence.md`](../skills/ui-ux-design-intelligence.md), a read-only AI-Hub mirror); commands and per-app limits are in [`../skills/ui-ux/SKILL.md`](../skills/ui-ux/SKILL.md). Follow its method: detect the stack (`react`; Mantine is not in the catalog, so map onto Mantine and CSS custom properties), one query per intent, verify the top result, retry once, then label built-in defaults honestly.
- The persisted record is `design-system/landing/MASTER.md` (light theme, pattern "Trust & Authority + Conversion", style "Accessible & Ethical"), generated with the query `"AI transformation consulting principal engineer B2B trust"`. `pages/home.md` and `pages/blog.md` override it; their generated rows described an AI chat product and were replaced by hand with the verified rules. Never regenerate with `--force` without the user's approval, and never put private names in queries; the project name is `Landing`.
- The skill resolves one color mode per run, so the dark theme comes from a second, unpersisted run (`--tokens css` with "dark mode" in the query). Its values are recorded below.
- `preview.html` is a regenerable artifact and is git-ignored; do not commit it.

## Themes and tokens

- Four presets (System, Light, Dark, Serpent) and a Custom theme, chosen in the header's Appearance popup (`components/theme-switcher/`, a Mantine `Modal`). The default is System. Picking a theme applies it at once, so the popup previews it together with the page.
- The theme model lives in `src/apps/landing/lib/theme/`: `themes.ts` (ids, Mantine scheme per preset, storage keys, swatches), `custom-palette.ts` (pure `derivePalette`), `theme-storage.ts`, and `LandingThemeProvider` with `useLandingTheme`. Copy lives in `content/appearance.ts`.
- **Storage:** the preset is in `localStorage['landing-theme']` and kept across visits. When that key is missing, Mantine's `mantine-color-scheme-value` is read, so older light or dark choices still apply. The custom palette is in `sessionStorage['landing-theme-custom']` as `{ active, colors, scheme, tokens }` and lasts for the browser session. Choosing a preset sets `active: false` and keeps the colours.
- **On `<html>`:** Light and Dark come from `data-mantine-color-scheme`. Serpent adds `data-landing-theme="serpent"`, whose block comes last in `variables.sass` and runs on the dark scheme. Custom adds `data-landing-theme="custom"` and sets every token inline; its Mantine scheme follows the background. The provider also points both `theme-color` metas at the active background.
- **Before first paint:** the landing branch of the inline script in `index.html` applies an active custom theme from its stored `tokens`, else the stored preset, else the system setting, so no theme flashes. It must keep using the same keys as `themes.ts`. The artbook branch never reads them.
- Components read only the semantic `--landing-*` custom properties. No raw hex in components; when a preset's palette changes, change `variables.sass` and the matching background and `theme-color` values in `index.html` and `public/manifest.json`.
- Every text pair is at least 4.5:1 in every preset (lowest: accent on `surface-muted` in Light, 5.0:1). Recompute when a value changes.
- **Custom derivation:** visitors pick Background, Primary and Accent. Text is near-white or near-black, whichever reads better (pure white or black if needed). Surfaces and borders are mixed from the background and text. Primary becomes the links, buttons and focus; Accent tints the bands and the metric numbers. Any colour short of 4.5:1 is moved toward the text colour in small steps, and the popup says what changed. Checked over 20,000 random palettes plus extremes (white, black, mid-grey, identical colours): every text pair reached at least 4.5:1. Rerun that check after changing `derivePalette`.

| Token                                                     | Role                                                                            |
| --------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `--landing-color-bg` / `-surface` / `-surface-muted`      | Page, raised cards, and tinted sections and chips                               |
| `--landing-color-text` / `-text-muted`                    | Body text and secondary text                                                    |
| `--landing-color-border`                                  | Dividers, card and secondary button outlines                                    |
| `--landing-color-accent` / `-accent-hover` / `-on-accent` | Calls to action, kickers, links; `on-accent` is text on the accent              |
| `--landing-color-focus`                                   | Focus outline                                                                   |
| `--landing-color-success`                                 | The availability dot (its text carries the meaning)                             |
| `--landing-color-band` / `-on-band` / `-band-muted`       | The navy proof and contact bands and their text                                 |
| `--landing-color-band-accent` / `-band-border`            | Numbers, links and focus on the bands; band dividers                            |
| `--landing-font-heading` / `-body` / `-mono`              | Plus Jakarta Sans (self-hosted) for both; system monospace for step numbers     |
| `--landing-measure` / `-wide` / `-max`                    | Reading width (42rem), blog list (56rem), home sections, header, footer (72rem) |

- **Serpent values** come from the user's logo palette, not the ui-ux-pro-max catalog: bg Midnight Indigo `#10083B`, surface Deep Royal Purple `#260757`, surface-muted `#1A0A4A`, text Soft White `#E9E8EA`, muted text `#C4BCD6`, border Royal Violet `#57228D`, accent Neon Lavender `#BD70E0` (hover `#D49AEC`, text on it `#10083B`), success Muted Teal `#659388`, band Deep Ocean Blue `#0E2568` with numbers in `#C688E2` and dividers in Sapphire Blue `#284B8B`. Electric Purple `#9A49CA` appears only in the palette notes: white on it is 4.11:1, and it is 3.73:1 on the bg, so it carries no text. The lowest pair is accent on surface, 5.24:1.
- **Dark-theme values** from the run `"dark mode navy B2B trust consulting" --design-system --tokens css`: bg `#0F172A`, text `#F8FAFC`, muted text `#CBD5E1`, border `#334155`, surface `#1E293B` (the run's `muted`). The run's accent `#0369A1` is about 3:1 on the dark bg, so the dark accent `#38BDF8` (hover `#7DD3FC`, text on it `#0F172A`) and the dark band `#020617` are built-in defaults chosen for contrast, not catalog matches.

## Type

- Plus Jakarta Sans (OFL-1.1), a variable font (200–800), self-hosted in `public/assets/fonts/plus-jakarta-sans/` (latin and latin-ext only) with its license. `src/apps/landing/styles/fonts.sass` declares it and a size-adjusted Arial fallback; only the landing app imports that file, so the artbook never downloads it. `src/apps/landing/app.tsx` preloads the latin file with React's `preload()`.
- The latin subset lacks some symbols (for example `→`); avoid them in landing copy or they fall back to a system font.

## Conventions

- Keep the landing page light: no artbook styles, fonts or effects. Icons are inline SVGs from one stroke family in `components/icons/` (no icon font, no emoji). Brand names are text labels, not redrawn logos. No purple or pink "AI" gradients, stock imagery or invented portraits. The Serpent preset is the user's own purple palette, applied as flat tokens, not gradients.
- The main logo is the serpent S, chosen by the user: `public/assets/brand/logo.webp`, a 160px copy of the artbook's `public/assets/art/logo-serpent-s.webp` (the original stays untouched). It is the header mark at 40px, decorative inside the home link, which carries the accessible name. Outside the Serpent preset it is the one purple element on the page.
- Semantic HTML: one `h1`, `header` and `main`; targets at least 44×44px; visible focus outline; motion only under `prefers-reduced-motion: no-preference`.
- Copy facts come only from `src/shared/profile.ts` and `src/shared/track-record.ts`; phrasing lives in `src/apps/landing/content/`. The user approves hero copy.
- The link to the artbook is a plain `<a href="/cyberpunk">` (in the footer and the not-found page): it is another app, so it must not go through the landing router.
- **One exception to "no artbook styles":** the footer's closing strip (`.edition`, styles in `components/site-footer/edition.sass`) is the doorway to the Cyberpunk edition and, at the user's request, follows the look of cyberpunk.net: a signal-yellow field under a 2px black top rule, with a mono `///` tag, a heavy uppercase display line, oversized outlined numerals, and a black button with a cut corner; then a black bar whose stepped razor edge bites into the yellow, carrying the copyright. The shapes are drawn in CSS, not copied from cyberpunk.net assets. Chakra Petch and Share Tech Mono set the type. It reads only the `--landing-edition-*` tokens in `variables.sass` (the artbook's palette, fixed in every theme) and the `Landing Edition Display` / `Landing Edition Mono` faces declared in `fonts.sass` from the shared `public/assets/fonts/` files. It never imports from `src/apps/cyberpunk/`. Decorative parts (tag, numerals) are `aria-hidden`; the clip-path clips outlines, so keyboard focus swaps the button to cyan; the hover glitch and arrow motion run only under `prefers-reduced-motion: no-preference`. Nothing else on the landing page uses these tokens.
- **Back to top** (`components/back-to-top/`) floats bottom-right on every page, rendered by `PageShell`. It appears once the element marked `data-back-to-top-anchor` (the home hero) has scrolled out above the viewport, or after three quarters of a viewport on pages without one, and stays visible from then on. While hidden it uses `visibility: hidden`, so it is out of the tab order. A click scrolls to the top and focuses the header's home link.
- Every page renders inside `PageShell` (sticky header, one `main`, footer) and sets its own React `<title>`. Pages set their description with `useMetaDescription`, which updates the one `<meta name="description">` from `index.html`; never render a second description tag.
- Header section links are router links to `/#<section>`. `ScrollToTop` scrolls a hash target into view (below the sticky header through `scroll-padding-top`) and focuses its `[data-section-heading]`; it scrolls to the top only when the pathname changes, so the blog's `?tag=` filter keeps its position.

## Home page

- Section order: hero (headline, pitch, calls to action, availability and credentials panel) > proof band > services > selected work > approach > latest writing > contact band. Sections live in `src/apps/landing/pages/home/home-*.tsx`, each with its own `.sass`, and use the shared frame classes in `base.sass` (`landing-section`, `landing-band`, `landing-chips`, `landing-status-dot`, `landing-reveal`).
- Metrics always show their source line (`IMPACT_INTRO`): they come from one platform modernization, so they never read as promises. Case studies are described by domain only; client names and the artbook's corp aliases never appear on the landing page.
- The hero is two columns from 1180px; below that it stacks. The header hides the section anchors under 768px and the name between 768px and 1023px.
- The scroll reveal (`landing-reveal`) runs only where `animation-timeline: view()` is supported and motion is allowed; content is visible everywhere else. Put it on cards and items, not on whole sections.

## Share card

- `public/assets/og/site-card.png` (1200×630) is the `og:image` for the whole site, `/cyberpunk` included, because every URL serves the same `index.html`. `scripts/og-card.mjs` renders it with sharp and the OFL TTFs in `scripts/fonts/`; its copy mirrors `src/shared/profile.ts` and `content/home.ts`, so rerun `node scripts/og-card.mjs` after changing either. The old artbook cover `public/assets/art/og-cover.jpg` stays on disk, unreferenced.

## Blog pages

- The blog page record is `design-system/landing/pages/blog.md`; it overrides the master for `/blog` and `/blog/:slug`.
- `/blog` lists posts newest first, 12 at a time with "Load more", and a tag filter of toggle chips (`aria-pressed`, an "All" chip, the top tags from the manifest plus the selected one). The selected tag lives in `?tag=<key>`, and each choice is a history entry. Every list has loading skeletons, an empty state and an error state with a retry (`ErrorBoundary`).
- Card titles sit one level below their section: `h2` on `/blog` (under the page `h1`), `h3` under "Latest writing" and "Related posts".
- Post bodies render through `Prose`, which shifts compiled headings from `h3` to `h2` (`shiftHeadings(html, -1)`) so the outline is `h1` then `h2`. Wide code and tables scroll inside their own box; the page never scrolls sideways. Code uses the system monospace stack, not the artbook's fonts.
- A post page links to its artbook twin with a plain `<a href="/cyberpunk/blog/<slug>">`. Covers are decorative (`alt=""`) and keep their box reserved (`aspect-ratio`) so the text never jumps.

## Examples

```sass
// Prefer
.hero__kicker
    color: var(--landing-color-accent)

// Avoid
.hero__kicker
    color: #0e7490
```
