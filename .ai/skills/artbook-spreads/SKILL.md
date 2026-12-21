---
name: artbook-spreads
description: Compose and modify spreads with the sheet-stack layer engine (SheetScene, SheetStack, Sheet, Plate, decals, display titles) and the page-turn transition. Use when adding or redesigning a spread, adding sheets, changing depth, parallax, promotion or scroll-depth behavior, or touching the reader chrome.
---

# Artbook spreads

Read [spread-architecture](../../rules/spread-architecture.md) and [design-system](../../rules/design-system.md) first; this skill is the how-to on top of those rules.

## Anatomy of a spread

Every page is one `Spread` (`@cyberpunk/components`), which renders the desktop or the phone layout of the same sheets:

```tsx
// experience-sheets.ts: ids and indexes come from the keys, front to back.
export const EXPERIENCE_SHEETS = defineSheets({
  about: { title: 'About', teaser: '…', edge: 'torn' },
  focus: { title: 'What I do', teaser: '…' },
})

// experience.tsx
<Spread
  kind="split"
  block="experience"
  sheets={{
    label: 'Experience sheets',
    items: [
      { meta: EXPERIENCE_SHEETS.about, body: <ExperienceAbout /> },
      { meta: EXPERIENCE_SHEETS.focus, body: <ExperienceFocus /> },
    ],
  }}
  desktop={{
    layers: (
      <>
        <Plate
          src={PLATES.serverHall}
          depth={DEPTH.sidePlate}
          region="right"
          glitch
          caption="…"
        />
        <Decal
          src={SERPENT_DECAL}
          className="experience__decal"
        />
      </>
    ),
    title: (
      <Layer
        depth={DEPTH.title}
        className="experience__title">
        <DisplayTitle
          lines={['Experience']}
          size="lg"
          spreadHeading
        />
      </Layer>
    ),
    stack: { region: 'left' },
  }}
  phone={{
    layers: (
      <Plate
        src={PLATES.serverHall}
        depth={DEPTH.backdrop}
        tone="dim"
      />
    ),
    title: <MobileHeader lines={['Experience']} />,
  }}
/>
```

- `Spread` builds the `SheetScene` (class `<block>`, plus `<block>-m` on phones), the `SheetStackProvider` (order from the items), the layers, the title and the `SheetStack`. `BackToMap` is the desktop `overlay` unless set; `wrap` puts providers (a riddle, a game run) around the title and the stack.
- `kind` matches the registry entry: `map`, `art`, `paper` or `split`.
- Depths, plate paths and other numbers come from `src/apps/cyberpunk/constants/` (`DEPTH`, `PLATES`); sheet bodies read `useDecorated()` to skip decoration on phones.
- `SheetStack` regions: `full`, `left`, `right`, `map`, or `full` plus a page class with a custom `inset`.
- `Plate` props: `depth` (positive is farther), `region` (`full` / `left` / `right` / `figure`), `tone` (`color` / `mono` / `dim`), `glitch` (RGB-split fringe), `caption`, `focus` (crop). Plates have no zoom or magnify button; do not add one.
- `Decal` defaults to depth `-1`, in front of the front sheet.

## Depth scale

| Depth | Typical layer                              |
| ----- | ------------------------------------------ |
| -1    | Decals, stickers                           |
| 0     | Front sheet (stacked sheets take 1, 2, 3…) |
| 1     | Display title block                        |
| 2     | Side art plate in split spreads            |
| 3     | Full-bleed background plate                |

Near layers drift with the pointer and far ones drift against it, so keep text on depth 0–1 and art on 2–3.

## Making layout respond to the stack

- Read `useSheetStack()` inside the provider to react to the front sheet: for example, the map highlights the perk whose chapter sheet is in front.
- Call `promote(id)` for hover or scroll-driven promotion, and `promote(id, { focus: true })` when the control that triggered it disappears (spines, filters).
- Content that should change with depth goes inside the `Sheet` children; stacked sheets only show the spine.

## Sizing checklist

- Check at 1280×720 (spread view), at a near-square window (forced single view), and at 360×740 (phone).
- Front sheet text must fit or scroll inside `.sheet__body`; do not let headers wrap. Hide `aside` readouts on phones.
- Overlay pills sit at the top-left of the stage; keep titles and captions clear of them in both view modes.

## Debugging tips

- Click not registering on a spine or marker? Check `document.elementFromPoint` at that spot: a `preserve-3d` container without `pointer-events: none` is the usual culprit.
- Layer jumps at the end of a page turn? A rule is setting `translate` or a fixed keyframe `opacity` on that layer.
- Turn timeline: sample `.spread-transition[data-phase]` per animation frame; expect `exiting` for about 280ms, then `entering` for about 420ms, then `idle`.
