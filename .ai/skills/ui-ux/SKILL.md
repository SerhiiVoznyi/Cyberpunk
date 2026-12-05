---
name: ui-ux
description: Apply the AI-Hub UI/UX skills in this repo. Use for design direction, UX or accessibility reviews, color, typography, layout, motion or icon decisions, and loading, empty and error states, in the base view (landing) or, on a direct request, the Cyberpunk artbook.
---

# UI/UX

Entry point for UI/UX work in this repo. It binds two skills mirrored from AI-Hub to the two apps and their rules:

- [`ui-ux-design-intelligence.md`](../ui-ux-design-intelligence.md): design direction, UX rules and stack guidance from the offline search tool in [`ui-ux-pro-max/`](../ui-ux-pro-max/README.md).
- [`frontend-ui-states-and-accessibility.md`](../frontend-ui-states-and-accessibility.md): every reachable state designed; keyboard and assistive-technology support.

Read the mirrored skill for the method; this file says how it applies here. Where they disagree, this file and [`.ai/rules/`](../../rules/) win.

## Which app

Decide the app first, per [app scope](../../rules/app-scope.md). A request that names no app is a base-view request.

### Base view (landing, `src/apps/landing/`)

Use the full design-intelligence method, as [landing design](../../rules/landing-design.md) sets out:

- Stack `react`. Mantine is not in the catalog, so map every result onto Mantine and the semantic `--landing-*` tokens in `src/apps/landing/styles/variables.sass`; never paste catalog hex into components.
- Project name `Landing`; never put private names or data in queries.
- Persist only with `--output-dir` at the repo root, so records land in `design-system/landing/` (`MASTER.md`, `pages/<page>.md`). Read the existing record first; `--force` needs the user's approval.
- `preview.html` is regenerable and git-ignored; do not commit it.

### Cyberpunk view (artbook, `src/apps/cyberpunk/`)

Only when the user directly asks for a Cyberpunk change, and then only for UX and accessibility:

- Allowed: `--domain ux`, `icons`, `web` and `react` searches, and the checks in [`quick-reference.md`](../ui-ux-pro-max/references/quick-reference.md).
- Never: `--design-system`, `--tokens`, or `style`, `color`, `typography` and `google-fonts` searches, and no design records. The artbook's look comes only from the [design system](../../rules/design-system.md); a catalog result never overrides it.

## States and accessibility in this repo

Map [`frontend-ui-states-and-accessibility.md`](../frontend-ui-states-and-accessibility.md) onto the patterns that already exist instead of adding new ones:

| Concern               | Base view                                                   | Cyberpunk                                                                    |
| --------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Loading               | `PostCardSkeleton`, boxes reserved with `aspect-ratio`      | `PlateCardSkeleton`                                                          |
| Failure and retry     | `ErrorBoundary` (`components/error-boundary/`) with a retry | `JournalErrorBoundary` in the Journal; Signal Lost for unknown routes        |
| Announcements         | `role="status"` regions on the blog and post pages          | `spread-announcer.tsx` ("Spread N of M: Label")                              |
| Focus on route change | One `h1` per page                                           | The spread `h1` takes focus after each page turn                             |
| Motion                | Only under `prefers-reduced-motion: no-preference`          | Reduced motion collapses the turn to a fade; the FX toggle turns effects off |

## Commands

Run from the repo root. `-B` keeps Python from writing `__pycache__` into the mirror. If `py` is missing, use `python`.

```bash
py -3 -B .ai/skills/ui-ux-pro-max/scripts/search.py "error summary validation" --domain ux
py -3 -B .ai/skills/ui-ux-pro-max/scripts/search.py "list rerender memo" --stack react
py -3 -B .ai/skills/ui-ux-pro-max/scripts/search.py "engineer portfolio professional" --design-system -p "Landing"
```

The last one is base view only. Add `--persist --output-dir .` only deliberately, after reading `design-system/landing/MASTER.md`.

## Mirrors

- `ui-ux-design-intelligence.md`, `frontend-ui-states-and-accessibility.md` and `ui-ux-pro-max/` are read-only, byte-identical copies of AI-Hub's `skills/`. Never edit them; put project guidance here or in `.ai/rules/`.
- Refresh by copying the same three paths from AI-Hub again (excluding `__pycache__/`), then compare hashes with the hub.
- Some of their links point at AI-Hub files that are not copied: the Safety links to `knowledge/safety-policy.md` and `knowledge/scoped-context-discipline.md`, and the Related links to `frontend-component-design`, `frontend-api-client-seam` and `frontend-component-testing`. They resolve in AI-Hub. Here the matching guidance is the [shared baseline](../../agents/shared/baseline.md) and [engineering conventions](../../rules/engineering.md); AI-Hub's object-oriented TypeScript default does not apply in this repo.

## Checklist

1. App decided per app scope; Cyberpunk only on a direct request, and then UX and accessibility only.
2. Every applied recommendation came from a verified search result, or is labeled as a built-in default.
3. Results mapped onto the app's tokens and components; no raw catalog values in components.
4. Every reachable state rendered, keyboard operable, and announced.
5. Finish with [verify UI](../../workflows/verify-ui.md).
