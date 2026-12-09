# Blog Page Overrides

> **PROJECT:** Landing
> **Generated:** 2026-12-05 13:16:15, then verified by hand
> **Page Type:** Blog / Article

> ⚠️ **IMPORTANT:** Rules in this file **override** the Master file (`design-system/landing/MASTER.md`).
> Only deviations from the Master are documented here. For all other rules, refer to the Master.

The generated overrides carried AI chat product rows (typing indicators, streamed text, before and after sliders) that do not apply to a blog. They were replaced with the verified rules below, which also cover `/blog/:slug`.

---

## Page-Specific Rules

### Layout Overrides

- **Max Width:** 56rem (`--landing-wide`) for the post list, 42rem (`--landing-measure`) for post bodies
- **Layout:** Single column; `/blog` lists posts as full-width rows (copy left, the post's `listCover` night scene fading in on the right from 768px, a 3:1 banner on top below it). Home "Latest writing" keeps its card grid, with the same scene as a 16:9 card header; "Related posts" stay plain cards.
- **Head:** a display kicker over the `h1` and intro, with the home sections' halo and grid texture

### Spacing Overrides

- **Content Density:** Low — focus on reading

### Typography Overrides

- No overrides — use Master typography; code uses the system monospace stack

### Color Overrides

- No overrides — use Master colors

### Component Overrides

- Every list has loading skeletons, an empty state and an error state with a retry
- Tag filter chips are toggle buttons (`aria-pressed`)

---

## Page-Specific Components

- Post row (`/blog`), post card (home and related posts), tag filter, prose

### Imagery

- Row art is one generated 16:9 night scene per post (navy and ice-blue, subject on the right, no people, readable text or logos), set by `listCover`. Copy never overlaps it, so text contrast is the token pairs (lowest 5.93:1, Light).
