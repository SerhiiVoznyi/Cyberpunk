# Serhii Voznyi — personal site

A personal brand site with two faces:

- **Landing page** (`/`) — a professional, responsive site in light and dark themes that presents Serhii Voznyi as a principal AI-driven engineer helping businesses with AI transformation: services, track record, selected work and how an engagement runs, with a plain blog at `/blog`.
- **Cyberpunk edition** (`/cyberpunk`) — the same blog and the full profile as an interactive artbook reader in a Cyberpunk 2077 comic style. Every artbook route is a _spread_: a stack of drawn paper sheets at different depths that drift with the pointer, reorder when you click them, and turn like a comic page when you navigate.

## Scripts

| Command           | What it does                                              |
| ----------------- | --------------------------------------------------------- |
| `npm run dev`     | Vite dev server                                           |
| `npm run build`   | Type-check, then production build                         |
| `npm start`       | Production server (`server.js`): serves `dist/` on `PORT` |
| `npm run lint`    | ESLint with zero warnings allowed                         |
| `npm run preview` | Vite preview of the production build                      |

Stack: Vite, React 19, TypeScript, Mantine, React Router, indented Sass, and `marked` for post rendering.

## How it fits together

The repo is laid out as a platform for several web apps. `src/main.tsx`, `src/app.tsx` and `src/platform/` are the platform shell: it picks the app from the URL, lazy-loads it, and rewrites links shared before the split (such as `/profile`) to the same path under `/cyberpunk`. Old `/blog/<slug>` links open the landing blog, which shows the same posts. Each app lives in `src/apps/<app>/`: the landing page is `src/apps/landing/` (`@landing/...`) and the artbook is `src/apps/cyberpunk/` (`@cyberpunk/...`), mounted with React Router's `basename="/cyberpunk"` so its own paths below stay root-relative. Profile facts both apps show live in `src/shared/profile.ts`, and the posts and their data layer in `src/shared/content/posts/` and `src/shared/posts/`.

The rest of this section describes the artbook; its paths are relative to `/cyberpunk`.

- **Reader shell** (`src/apps/cyberpunk/components/reader-shell/`) — the persistent HUD: wordmark, handle chip, spread counter, view-mode toggle, soundtrack transport and zoom. It never re-mounts on navigation.
- **Spread transition** (`src/apps/cyberpunk/lib/spread-transition/`) — holds the rendered route back while the current spread turns away in 3D, then lets the next one settle in. Direction follows the spread registry, so paging back turns the other way.
- **Sheet stack** (`src/apps/cyberpunk/lib/sheet-stack/`) — `SheetScene` is the perspective and parallax root, `SheetStack` the positioned region, `Sheet` a promotable page and `Plate` a fixed art layer. All geometry is derived in CSS from a single `--layer-depth` value per layer.
- **Spread registry** (`src/apps/cyberpunk/content/spreads.ts`) — the ordered list of spreads behind the counter, prev/next, the map and turn direction. Each blog post is added as its own spread automatically.
- **Pages** (`src/apps/cyberpunk/pages/`) — Map (`/`), Profile, Experience, Applications (`/experience/applications`, one page per app), Games (`/experience/games`, one playable page per game), Journal (`/blog`, the Archive on the Map), Article (`/blog/:slug`), Contact, and the Signal Lost 404. Every chapter is one entry in `SPREADS` (`src/apps/cyberpunk/content/spreads.ts`); applications and games are one file each under `src/apps/cyberpunk/content/applications/` and `src/apps/cyberpunk/content/games/`.
- **Protected routes** (`src/apps/cyberpunk/content/breach.ts`) — list a path, a `'/prefix/*'` rule (everything under it) or a `'/prefix/**'` rule (the path and everything under it; the Journal uses `'/blog/**'`) in `PROTECTED_ROUTES` and it shows a playable Breach Protocol riddle at its own URL until the reader solves it; Retry builds a fresh matrix. It is a game gate, not access control: the content still ships to the browser.
- **Breach balance** (`src/apps/cyberpunk/content/breach-game.ts`) — grid size, sequence length, buffer (defaults to sequence length + 2), lead-in picks, decoys and timers for the desktop and phone riddle.

Keyboard: arrow keys page between spreads, `M` mutes, `+` / `-` zoom, `Escape` resets zoom or returns to the map.

## Writing a post

Add a markdown file to `src/shared/content/posts/`. It appears on the landing blog (`/blog/<slug>`) and in the artbook Journal (`/cyberpunk/blog/<slug>`):

```markdown
---
title: A title
slug: a-title
date: 2026-11-14
summary: One or two sentences for cards and the map.
tags: [architecture, aws]
cover: /assets/art/server-hall.webp
altCover: /assets/art/journal/a-title/cover.gif
listCover: /assets/art/journal/a-title/list.webp
draft: false
---

Body in GitHub-flavoured markdown. Start sections at `##`.
```

`title` and a valid `date` are required; `slug` defaults to the file name. Drafts are hidden in production builds. Post HTML is rendered without sanitizing because posts are first-party content from this repository — do not feed it untrusted markdown.

## Artwork and audio

- Art plates, textures and the decal live in `public/assets/art/`. The hero figure is a placeholder illustration; swap `profile-figure.webp` for a real portrait whenever you like.
- The soundtrack playlist is defined in `src/apps/cyberpunk/content/soundtrack.ts` and plays files from `public/assets/audio/`. It starts muted and paused; tracks whose files are missing are detected and skipped.
- Self-hosted fonts: Chakra Petch (display), Share Tech Mono (HUD), Source Sans 3 (body) and Line Awesome icons, under `public/assets/fonts/`.

## Hosting

`public/404.html` plus a small script in `index.html` restore deep links on static hosts such as GitHub Pages, which otherwise 404 on routes like `/cyberpunk/blog/some-post`. The same script paints the right color scheme before the app loads.

## AI agent OS

This repository includes a repo-local AI operating system (context, rules, agents, skills, workflows, templates). See [`.ai/README.md`](.ai/README.md).
