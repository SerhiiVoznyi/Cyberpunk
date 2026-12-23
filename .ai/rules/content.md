# Content and assets

## Copy

- Profile facts both apps show (name, role, title, location, experience, summary, availability, links) come only from `src/shared/profile.ts`. The artbook's `src/apps/cyberpunk/content/profile.ts` spreads them and adds artbook-only fields (handle, about, focus, stack, glance and the rest); employers, projects and metrics come from `src/apps/cyberpunk/content/career.ts`. Do not invent biography, employers, metrics or quotes; if copy needs a fact that is not there, ask.
- Landing page phrasing (hero labels, calls to action) lives in `src/apps/landing/content/`; the facts it shows still come from `src/shared/profile.ts`. The Contact band's statement and invitation are landing-only strings in `CONTACT_BAND`: the artbook's Contact spread reads `PROFILE_FACTS.availability`, so rewording the landing must never edit it there.
- The landing page's proof (metrics, credentials, NDA-safe case studies) comes from `src/shared/track-record.ts`, copied from the artbook's `career.ts` and `profile.ts`, which keep their own copies. When a fact changes, change both. Case studies there are described by domain only: no employer or customer names, and no corp aliases. Their landing phrasing is rewritten for prospective clients (a headline, grouped focus points, a team scope; no dates, periods or job titles, at the user's request), so it may differ from `career.ts`, but every claim must come from it.
- The link-preview card is the user's LinkedIn banner (`scripts/source/linkedin-banner.jpg`); after replacing the banner, rerun `node scripts/og-card.mjs`.
- **Company names are under NDA.** Real employer and customer names, client contact names, office addresses and client-identifying project codenames never enter the repository — not in code, comments, posts, commit messages or alt text. Use the Cyberpunk 2077 corp aliases in `src/apps/cyberpunk/content/corps.ts` and always render them through `CorpName` (marker plus NDA tooltip); any sheet that shows a corp name also renders `NdaNote`. Everything else in the career data is real and stays accurate.
- Blog posts are written in Serhii's voice and are his to approve. Agents may draft posts on request but must say they are drafts.

## Blog posts

- One folder per post in `src/shared/content/posts/`; the kebab-case folder name is the slug. `en.md` is required and holds everything below; `uk.md` and `pl.md` are optional translations that hold only `title`, `summary`, `draft` and the body (see [Languages](#languages)). Every post appears in both apps: the landing blog (`/blog/<slug>`) and the artbook Journal (`/cyberpunk/blog/<slug>`). `en.md` has frontmatter with `title`, `date` (ISO), `summary`, `tags` (lowercase), optional `cover`, `altCover`, `listCover`, `draft`.
- `cover` is the article plate (WebP). Optional `altCover` is card-only art on journal / related plates; when set, cards prefer it over `cover` (GIF allowed for motion).
- Optional `listCover` is the row art on the landing `/blog` list and the card header in the home "Latest writing" section (`/assets/art/journal/<slug>/list.webp`); the artbook never reads it. It is a generated night scene in the landing palette, rendered by `node scripts/post-art.mjs <slug>` from `scripts/source/post-<slug>.jpg` (see [`landing-design.md`](landing-design.md#blog-pages)).
- Posts are compiled at build time by `plugins/journal/`, never bundled: the bundle carries only a small manifest (`virtual:journal-manifest`), and everything else is static JSON under `/journal/<locale>/`, a full set per language (24-entry index, tag and month pages, one file per entry with its html and neighbours, search shards). Client code reads it through the async, cached API in `src/shared/posts/posts.service.ts` (imported from the `@/shared/posts` barrel); do not import markdown, `frontmatter.ts` or `markdown.ts` into the client.
- `plugins/site-index.ts` turns the same posts into the crawler and AI files: `sitemap.xml`, `llms.txt`, `llms-full.txt` and a markdown copy of each post at `/blog/<slug>.md` (drafts left out). Publishing a post updates them on the next build; never hand-edit them. The site URL lives in `SITE_URL` (`src/shared/constants/site.ts`, read by the plugin and the landing's `usePageMeta`) and in `index.html` (canonical, `og:image`, JSON-LD); change both together. The crawler policy is `public/robots.txt`: search engines and AI answer bots allowed, AI training crawlers blocked.
- `JOURNAL_FIXTURES=<n> npm run build -- --outDir dist-fixtures` adds `n` synthetic entries for load testing. Never deploy that output or commit generated fixtures; delete `dist-fixtures` afterwards.
- Start sections at `##`; the renderer compiles them as `h3`, below the artbook sheet's `h2`. The landing post page shifts them back to `h2` under its `h1` with `shiftHeadings`.
- Post HTML is rendered without sanitizing because posts are first-party repository content. Never route user-supplied or remote markdown through `renderMarkdown`.
- Use `draft: true` for unfinished posts; drafts are hidden in production builds.

## Languages

The site is in English (default), Ukrainian and Polish. Codes are `en`, `uk` and `pl` everywhere (URLs, file names, `<html lang>`); selectors show EN, UA and PL.

- **Where text lives:** `src/shared/i18n/messages/<locale>.ts` (profile, track record, tag labels), `src/apps/landing/i18n/<locale>.ts` and `src/apps/cyberpunk/i18n/<locale>.ts`. `content/` files combine that text with ids, icons, art and stacks. Never write visible text or an `aria-label` straight into a component.
- `en.ts` defines the type, so a missing key fails the build; `messages.test.ts` also checks list lengths and blank text. Change all three languages together.
- Counted nouns go through `pluralizer(locale)`: Ukrainian and Polish need `one`, `few` and `many`. Dates and numbers go through `Intl` with `intlLocale()`.
- `index.html` is translated at build time from `plugins/localized-html-text.ts`; when its English text changes, change the matching `en` phrase there or the build fails.
- **Articles:** a missing translation, or one with `draft: true`, shows the English text with a notice in production; the dev server shows drafts. Agents add translations as drafts, and Serhii removes `draft` to publish. `translations.test.ts` requires the same headings, links, images, lists and code blocks as `en.md`.
- `llms.txt`, `llms-full.txt`, the `/blog/<slug>.md` copies and the share image stay English.

**Voice:** translate the meaning, keep the humour and rhythm, and add no claims. The landing page is polite (`ви`, `Państwo`), articles speak to the reader (`ви`, `ty`), the artbook is street-level (`ти`, `ty`). Avoid gendered forms when addressing the reader.

| English | Ukrainian | Polish |
| ------------------------------------------------------------------------------ | ------------------- | ------------------------------ |
| AI | ШІ | AI |
| AI transformation | ШІ-трансформація | transformacja AI |
| Netrunner | мережник | netrunner |
| Blackwall | Чорномур | Czarny Mur |
| Breach Protocol | Протокол зламу | Naruszenie protokołu |
| ICE | ЛІД | LOD |
| Braindance | мозкограй | braindans |
| Shard | скіпка | drzazga |
| Night City | Найт-Сіті | Night City |
| Daemon | демон | demon |
| AI Champion, job titles, product names, Netwatch, corp aliases, code, fake logs | unchanged | unchanged |

Ukrainian game terms follow the official localization, except "Протокол зламу", whose official wording is not confirmed; the same goes for Polish "drzazga".

## Art

- Plates and textures go in `public/assets/art/` as WebP, roughly 1280px wide and about 200 KB or less. Decorative images use `alt=""` and `aria-hidden`.
- Reference artwork through `Plate src`, `Decal src`, or the `--app-art-*` CSS variables so it can be swapped without touching layout.
- `profile-figure.webp` is a placeholder illustration with a hidden face; replace it rather than generating a likeness of a real person.
- Existing art is final. Never regenerate, re-render, overwrite, recolor or "improve" any image in `public/assets/art/` (including `logo-serpent-s.webp`) unless the user explicitly asks for that specific file by name in the current request. Approval is per image: a request to regenerate one image does not extend to others, and a general request (for example "refresh the art") is not approval, so ask first.
- New images get new file names; never replace an existing asset as a side effect of another task.

## Downloads

- Downloadable app archives live in `public/downloads/` and are linked from their Applications item with `download: true`, which renders a Download button instead of a new-tab link. `.gitignore` ignores `*.zip` everywhere except there.
- Before publishing an archive, strip build caches (`__pycache__`, `node_modules`, logs), give it a root folder named after the app, write entry paths with forward slashes, and put its real size in the link label.

## Audio

- Soundtrack files live in `public/assets/audio/` and are git-ignored on purpose: the current tracks are licensed game music. Never commit MP3s or remove that ignore rule.
- The playlist is `src/apps/cyberpunk/content/soundtrack.ts`. Missing files are detected at runtime; keep that.
- The soundtrack autoplays (the user's request, replacing the earlier muted-and-paused start). Browsers block audible autoplay until a gesture, so a blocked start waits for the reader's first click, key or tap. Pausing or muting stores `sv:soundtrack-off` and stops autoplay on later visits; play or unmute clears it. While autoplayed music plays, the mute button (and the phone drawer trigger) pulse yellow (`.soundtrack-beacon`) until the reader uses a sound control or 20 seconds pass; using a control stores `sv:soundtrack-hint-seen`.
