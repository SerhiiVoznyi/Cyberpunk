---
name: react-typescript
description: Build and edit React 19 + TypeScript UI in this Vite app (components, hooks, routing, Mantine, reader and sheet-stack contexts). Use when working on .tsx/.ts under src/, adding pages or components, or wiring routing, state or Mantine.
---

# React with TypeScript

## Conventions

- **Kebab-case** file names; PascalCase component identifiers; named exports everywhere except the default-exported platform root in `src/app.tsx` (the artbook's root is the named `CyberpunkApp` in `src/apps/cyberpunk/app.tsx`).
- Function components only. Type props explicitly; no `any`.
- Providers live in `src/apps/cyberpunk/app.tsx` (`MantineProvider` → `BrowserRouter` → `ReaderProvider` → `AudioProvider` → `ReaderShell`).
- Routes live in `src/apps/cyberpunk/router.tsx` as `AppRouter({ location, locked })`, built from `SPREADS` and `SPREAD_PAGES`. `ReaderShell` receives it as `renderSpread`, and `SpreadTransition` decides which location is rendered. Do not add a second router or read `useLocation()` to decide what a page shows outside the routed tree.
- Reach reader-wide state through hooks: `useReader()` (view mode, zoom, FX), `useSpreadNavigation()` (index, prev/next, map), `useSoundtrack()`, `useSheetStack()` / `useSheetState(id)`.
- Use Mantine for accessible primitives (`Tooltip`, `VisuallyHidden`) and `@mantine/hooks` (`useLocalStorage`, `useMediaQuery`, `useReducedMotion`, `useHotkeys`) before writing your own. Register any new Mantine component's CSS at the top of `src/apps/cyberpunk/app.tsx`.
- CSS custom properties in `style` props go through `cssVars({...})` from `@/shared/dom/style` (typed, no `as` casts); class lists use `cx(...)` from the same module. A layer's depth is `<Layer depth>` or `layerDepth(depth)` from `@cyberpunk/lib/sheet-stack`.
- Constants (timings, breakpoints, storage keys, asset paths, geometry, art-direction tables) live in each app's `constants/*.ts`, imported directly (`@cyberpunk/constants/timing`); copy lives in `content/`.
- Keep stateful, rule-heavy logic out of components and providers in small classes or pure modules with unit tests (`BreachRun`, `SoundtrackPlayer`, `ReadingOrder`, `turnReducer`, `ThemePreferences`, `VisibleFrameLoop`), then let React subscribe.
- Colocate `.sass` imports; follow the [sass](../sass/SKILL.md) skill.
- Build markup semantically; follow [html-semantic](../html-semantic/SKILL.md).

## Hooks rules that bite here

- `react-hooks` v7 rejects synchronous `setState` in an effect body. Use the "adjust state during render" pattern (see `use-spread-transition.ts`) or set state from timers, promises and event callbacks.
- Do not read `ref.current` during render; read it in effects and handlers.
- High-frequency input (pointer, wheel, drag) writes CSS variables on a DOM node inside `requestAnimationFrame` or the handler, never React state.

## Structure

- New context: `name-context.ts` (context + types), `name-provider.tsx` (provider), `use-name.ts` (hook), re-exported from the folder's `index.ts`.
- Barrels (`components/index.ts`, `pages/index.ts`, `lib/*/index.ts`) list `export *` lines alphabetically (`simple-import-sort/exports`).
- Never export the reader shell from the `components` barrel (import cycle through the router).

## Checklist

1. Read `app.tsx`, `router.tsx`, the target page, and [spread-architecture](../../rules/spread-architecture.md) before changing structure.
2. Register navigable spreads in `src/apps/cyberpunk/content/spreads.ts` and their layouts in `SPREAD_PAGES` (`src/apps/cyberpunk/pages/registry.tsx`); the router builds its routes from both.
3. Run `npm run lint` (zero warnings), `npm test` and `npm run build`.
