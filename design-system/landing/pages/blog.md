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
- **Layout:** Single column; the list is a responsive card grid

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

- Post card, tag filter, prose
