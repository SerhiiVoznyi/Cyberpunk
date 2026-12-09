# App scope: base view and Cyberpunk

Scope: every task in this repo. The site has two apps, and they are worked on separately:

- **Base view**: the landing app in `src/apps/landing/`, mounted at `/` (home, `/blog`, posts). Design rule: [`landing-design.md`](landing-design.md).
- **Cyberpunk view**: the artbook in `src/apps/cyberpunk/`, mounted at `/cyberpunk`. Design rule: [`design-system.md`](design-system.md).

## Cyberpunk changes only on a direct request

- Change the Cyberpunk view only when the user directly asks for it: the request names Cyberpunk, the artbook, `/cyberpunk`, or a specific Cyberpunk spread, component or file. Otherwise its styling, structure and components stay exactly as they are, under all circumstances. "It would be more consistent", "it is a one-line fix" and "the linter wanted it" are not exceptions.
- A request that names no app is a base-view request. "Make the header bigger", "fix the blog" or "change the accent color" apply to the landing app only.
- Unchanged covers everything the artbook renders and how it renders it: all of `src/apps/cyberpunk/` (components, pages and spreads, sheet metadata, routes and registries, `lib/` engines, `.sass` styles and `--app-*` tokens, content and copy), plus its parts of shared files: the `/cyberpunk` branch of `index.html` (forced dark scheme, display-font preload), its lazy mount and `basename` in `src/app.tsx`, its routing and legacy redirects in `src/platform/`, and its art, fonts and audio under `public/assets/`.
- Shared code must not change the artbook as a side effect. Edits to `src/shared/`, `src/platform/`, `src/app.tsx`, `index.html`, `public/`, `plugins/journal.ts`, `package.json` or global config (ESLint, Prettier, TypeScript, Vite) must leave Cyberpunk rendering and behaving as before. Keep shared contracts backward compatible: add fields instead of renaming or removing ones the artbook reads, and do not change the shape or format of data it displays. Content the user asks for (a new post, a corrected profile fact) reaching both apps through `src/shared/` is expected; that is what shared content is for.
- If a base-view task cannot be done without touching Cyberpunk, stop and ask before changing anything there. Do not work around the rule with a "small" edit.
- No incidental edits: no drive-by fixes, refactors, renames, lint autofixes, formatting runs or codemods that rewrite Cyberpunk files. Scope tool runs to the files you changed (for example `npx prettier --write "src/apps/landing/**/*.{ts,tsx,sass}"`, never the whole `src/`). If you notice a Cyberpunk bug during base-view work, report it to the user instead of fixing it.

## Cyberpunk work stays in Cyberpunk

- A Cyberpunk request does not cover the base view: the landing app's styling, structure and components stay as they are unless the request names them too.
- A direct request covers what it names. If a Cyberpunk change would spread beyond it (other spreads, the reader chrome, shared artbook components such as `HudButton`, or the tokens in `variables.sass`), say so and confirm before widening it.

## Check before handing off

- Run `git diff --stat -- src/apps/cyberpunk` and confirm this task changed nothing there unless the user asked for it. If the working tree was already dirty, compare against its state when you started.
- If shared code changed, open `/cyberpunk` and every artbook route that reads the changed code, and confirm each looks and behaves as before.

## Examples

| Request                                | Scope                                                                                 |
| -------------------------------------- | ------------------------------------------------------------------------------------- |
| "Make the hero more compact"           | Base view only                                                                        |
| "Change the accent color"              | `--landing-color-accent` in `src/apps/landing/styles/variables.sass`; never `--app-*` |
| "Fix the post page layout"             | The landing `/blog/:slug` page; the artbook Article spread stays as is                |
| "Rename `title` in `PROFILE_FACTS`"    | The artbook reads it, so ask first                                                    |
| "Restyle the Cyberpunk Contact spread" | That spread only; confirm before touching shared artbook components or tokens         |
