# Publish a post

Use when adding or editing a blog post. Every post appears in both apps: the landing blog and the artbook Journal. Follow [content rules](../rules/content.md).

1. **Create the file.** `src/shared/content/posts/<kebab-slug>/en.md` with frontmatter (the folder name is the slug):

   ```markdown
   ---
   title: A title
   date: 2026-11-14
   summary: One or two sentences, shown on cards, the map and the spine teaser.
   tags: [architecture, aws]
   cover: /assets/art/server-hall.webp
   altCover: /assets/art/journal/<slug>/cover.gif
   listCover: /assets/art/journal/<slug>/list.webp
   draft: true
   ---
   ```

2. **Write the body.** Use GitHub-flavoured markdown and start sections at `##`. Code fences, tables, blockquotes and lists are styled by `.prose` in the artbook and `.prose-landing` on the landing blog.
3. **Cover art.** Reuse an existing plate or add a WebP to `public/assets/art/` (about 1280px wide, about 200 KB or less). Optional `altCover` overrides the image on artbook journal cards only (GIF allowed). Optional `listCover` is the row art on the landing `/blog` list: generate a 16:9 night scene of the article's subject (landing palette, subject on the right, no people, readable text or logos), save it as `scripts/source/post-<slug>.jpg` and run `node scripts/post-art.mjs <slug>`.
4. **Check it renders.** With `npm run dev` (the journal plugin recompiles and reloads on save):
   - **Landing:** open `/blog/<slug>`. Confirm the title, date, reading time, cover, tag links, headings (one `h1`, sections as `h2`), newer/older links and related posts. On `/blog` the row shows (with its `listCover` scene, if set) and the tag filter finds it; if it is among the newest three, it shows under the hero on `/`. Nothing scrolls sideways at 360px, including tables and code.
   - **Artbook:** open `/cyberpunk/blog/<slug>`. Confirm the title, cover, metadata sheet, related posts, the counter ("Entry N of M" beside the Journal spread), search and the tag filter on `/cyberpunk/blog`, and that the newest three entries show on the map. If `altCover` is set, confirm the journal card shows it.
5. **Translate.** Add `uk.md` and `pl.md` beside `en.md` with only `title`, `summary` and `draft: true`, then the body. Follow the voice and glossary in [content rules](../rules/content.md#languages); keep code blocks, links and image paths identical (`npm test` checks). A new tag needs a label in `src/shared/i18n/messages/uk.ts` and `pl.ts`. Check `/uk/blog/<slug>` and `/pl/blog/<slug>` on the dev server, which shows drafts.
6. **Publish.** Set `draft: false` (or remove the key) only once the author has approved the text; each translation has its own `draft` and is approved on its own. Run `npm run lint` and `npm run build`.
