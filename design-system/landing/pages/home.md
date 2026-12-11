# Home Page Overrides

> **PROJECT:** Landing
> **Generated:** 2026-12-05 13:16:14, then verified by hand
> **Page Type:** Landing / Marketing (B2B service)

> ⚠️ **IMPORTANT:** Rules in this file **override** the Master file (`design-system/landing/MASTER.md`).
> Only deviations from the Master are documented here. For all other rules, refer to the Master.

The generated overrides read the query's "AI transformation" as an AI chat product (voice UI, streamed responses, "Regenerate" buttons) and forced an 800px single column. Those rows did not fit a B2B service page and were replaced with the verified rules below.

---

## Page-Specific Rules

### Layout Overrides

- **Max Width:** 72rem (`--landing-max`) for sections; text blocks keep the 42rem reading measure
- **Layout:** Multi-column from 1024px (card grids, horizontal stepper, hero facts row); the hero copy keeps one column over a full-width photo; single column below 768px
- **Sections:** Hero (mission and credibility) > Proof (attributed metrics) > Selected work > Services > Approach > Writing > Contact

### Spacing Overrides

- **Content Density:** Low; section padding `clamp(4rem, 10vw, 7rem)`

### Typography Overrides

- Metrics use tabular numerals (`--landing-font-mono` stack)

### Color Overrides

- Proof and contact bands use the navy band tokens (`--landing-color-band`, `--landing-color-on-band`); the accent stays reserved for calls to action and links

### Component Overrides

- Never present results as guarantees: every metric carries its source line
- No logo carousel (client names are under NDA); proof is metrics, case studies and credentials

---

## Page-Specific Components

- Hero after the user's LinkedIn banner: "AI Champion" headline, availability pill, four pillars on a night stage in every theme (per-breakpoint images of data mountains, code-drawn stars and satellites with a scroll parallax, a scrim in the theme's band tint; text contrast measured over the image), then the motto as a pull quote and the facts row as four matching cards (experience, cloud with year bars, AI toolchain, credentials), built as frosted-glass cards like the Track record tiles: the night scene fills each card, and one blue-tinted glass panel holds the icon label and headline at the top and the icon rows below
- Services explorer: an h2-sized glowing kicker, three card tabs over one night-stage panel ("Why it is like this", "Why it is important", "What value it brings to your business", "What you get") with a generated night scene per service behind the text (contrast measured over the scene); tab semantics follow the WAI-ARIA Tabs pattern (built-in default, no catalog row)
- Selected work: the featured case study on a night stage (generated scene, scrim, three frosted focus tiles; contrast measured over the scene), the others as themed cards with a scene header; case studies carry a headline and grouped focus points, never dates or job titles
- Track record and Contact: navy bands over a generated night scene (Track record a space station in orbit, a top banner up to 1279px and a scrim from 1280px; Contact a 16:9 banner on phones and a scrim from 768px), frosted metric tiles with a one-time count-up and a frosted actions panel; contrast measured over the scenes
- Approach: four step cards with scene headers and a "You leave with" outcome, on a timeline that draws on entrance
- Shared kit: `section-grid` and `section-halo` (one grid per neighbourhood) and `useEntrance` entrances that keep content visible without JavaScript and under reduced motion
- Every home section has an id (`hero`, `track-record`, `work`, `services`, `approach`, `writing`, `contact`), and `/#<id>` focuses its heading
- Metric grid, case-study cards with stack chips, numbered stepper, contact band
