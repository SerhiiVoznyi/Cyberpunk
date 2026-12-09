# Engineering conventions

- Prefer TypeScript; match the existing patterns of the app you work in and its naming (kebab-case for files and folders, PascalCase component identifiers).
- Follow the repo ESLint and Prettier configs; do not fight the linter. `npm run lint` must pass with zero warnings.
- Keep changes small and focused; avoid drive-by refactors unrelated to the task.
- Colocate styles with components (`thing.tsx` ↔ `thing.sass`) and import the `.sass` from the component.
- Prefer libraries already in `package.json` (Mantine, React Router, `marked`) over new dependencies. Motion stays dependency-free: CSS keyframes and transitions plus `src/apps/cyberpunk/lib/spread-transition/`.
- Each app lives in `src/apps/<app>/` (`cyberpunk`, `landing`); `src/main.tsx`, `src/app.tsx` and `src/platform/` are the platform shell. An app never imports from another app.
- The platform picks the app from the URL in `src/platform/resolve-app.ts` and lazy-loads it, so each app's global styles stay out of the other. The artbook gets its mount point as a `basename` prop and keeps every route root-relative; never hard-code `/cyberpunk` inside it. A plain `<a href>` to an artbook route (for example a new-tab link) must resolve through `useHref`, because only router links get the base path.
- `src/shared/` holds UI-free data and data access both apps read: `profile.ts`, the posts in `content/posts/`, and the posts data layer in `posts/`. Apps may import it through `@/shared/...`; otherwise `@/` is reserved for platform-level code. Shared code never renders UI and never formats for one app's look (the artbook's uppercase dates live in its own `services/format.ts`).
- Import posts in the browser only through the `@/shared/posts` barrel. `src/shared/posts/frontmatter.ts` and `markdown.ts` run at build time inside `plugins/journal.ts`; client code must never import them (they would pull `marked` into the bundle).
- Inside an app, import across its top-level folders with the app alias (`@cyberpunk/components`, `@landing/components/...`); use relative paths inside a folder.
- Layering: `lib/` holds engines and state with no knowledge of pages; `components/` is shared UI; `pages/` composes both. Lower layers never import upward.
- Do not export `ReaderShell` from the `components` barrel — pages import the barrel, and the shell renders the router, so that would create an import cycle.
- Context modules are split so React Fast Refresh stays happy: `*-context.ts` (context object and types), `*-provider.tsx` (component), `use-*.ts` (hook).
- Satisfy `eslint-plugin-react-hooks` v7: no synchronous `setState` in effect bodies (derive during render, or set from timers or event callbacks), and no reading `ref.current` during render.
- When using a new Mantine component, add its stylesheet to the per-component imports at the top of that app's `app.tsx` (for example `@mantine/core/styles/Modal.css`). A component rendered `unstyled` (the services `Tabs`) gets no Mantine classes, so it needs no stylesheet. Do not import the full `styles.css`.

## Examples

```ts
// Prefer
import { DisplayTitle } from '@cyberpunk/components'
import { useReader } from '@cyberpunk/lib/reader'

// Avoid
import { DisplayTitle } from '../../components/display-title/display-title'
import '@mantine/core/styles.css'
```
