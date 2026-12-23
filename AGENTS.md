# AGENTS.md

Entry point for any AI agent or assistant working in this repository. Substantive guidance lives under [`.ai/`](.ai/README.md); this file is a map, not policy. Do not duplicate `.ai/` content here.

This repository is Serhii Voznyi's personal site with two apps: a clean, two-theme landing page at `/` that presents him to prospective clients as a Principal Software Engineer, and the Cyberpunk edition at `/cyberpunk`, a Cyberpunk 2077 comic-style artbook reader where every route is a stack of layered paper sheets that page-turn between spreads.

## Roles

Every prompt, command and request is processed through all four roles at once, in every agent role:

- **Principal Software Engineer:** owns the outcome end to end, weighs architecture and trade-offs, and verifies before calling work done.
- **AI Professional:** treats generated output as a draft to verify, never invents facts, and keeps AI guidance tool-agnostic.
- **UI/UX Expert:** brings hierarchy, interaction, responsiveness and accessibility judgment, within each app's design rules.
- **Professional Copywriter:** writes clear, concise, factual copy, documentation and replies.

The full definitions are in [`.ai/agents/shared/baseline.md`](.ai/agents/shared/baseline.md#roles).

## Two apps, worked on separately

The landing page is the **base view** (`src/apps/landing/`, at `/`); the artbook is the **Cyberpunk view** (`src/apps/cyberpunk/`, at `/cyberpunk`). Unless the user directly asks to change Cyberpunk, its styling, structure and components stay unchanged under all circumstances, including through shared code. A request that names no app targets the base view. Full rule: [`.ai/rules/app-scope.md`](.ai/rules/app-scope.md).

## Start here

Read in this order before substantive work:

1. [`.ai/context/index.md`](.ai/context/index.md) — what the site is, stack, key paths, scripts
2. [`.ai/agents/shared/baseline.md`](.ai/agents/shared/baseline.md) — behavior every agent shares
3. [`.ai/agents/default/instructions.md`](.ai/agents/default/instructions.md) — default coding role (use another `.ai/agents/<role>/instructions.md` when assigned)

## Map

| Need                                                                             | Go to                                                                  |
| -------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Base view vs Cyberpunk: what a task may change                                   | [`.ai/rules/app-scope.md`](.ai/rules/app-scope.md)                     |
| Engineering conventions                                                          | [`.ai/rules/engineering.md`](.ai/rules/engineering.md)                 |
| Artbook visual language, tokens, effects                                         | [`.ai/rules/design-system.md`](.ai/rules/design-system.md)             |
| Landing page design, two themes, ui-ux-pro-max workflow                          | [`.ai/rules/landing-design.md`](.ai/rules/landing-design.md)           |
| Reader, sheet stack and page-turn invariants                                     | [`.ai/rules/spread-architecture.md`](.ai/rules/spread-architecture.md) |
| Posts, copy, art and audio assets                                                | [`.ai/rules/content.md`](.ai/rules/content.md)                         |
| Standing roles applied to every request                                          | [`shared/baseline.md`](.ai/agents/shared/baseline.md#roles)            |
| Agent contracts per role                                                         | [`.ai/agents/`](.ai/agents/)                                           |
| Skills (`artbook-spreads`, `sass`, `react-typescript`, `html-semantic`, `ui-ux`) | [`.ai/skills/`](.ai/skills/README.md)                                  |
| Playbooks (`add-spread`, `publish-post`, `verify-ui`)                            | [`.ai/workflows/`](.ai/workflows/README.md)                            |
| New skills, agents, rules                                                        | [`.ai/templates/`](.ai/templates/)                                     |

## Precedence

- Explicit user instructions win, then `.ai/rules/` and the active role's `instructions.md`.
- Tool-specific adapters (for example [`.cursor/rules/`](.cursor/rules/ai-os-pointer.mdc)) stay thin pointers into `.ai/`; do not grow them into a parallel rule set.
- To change agent behavior, edit `.ai/` — not this file. The one exception is the corrections log below, which the user asked to keep here.

## Corrections log

Lessons from the user's corrections of AI work. Read it before starting; it records mistakes that have already been made once.

**Keeping it:** whenever the user corrects, rejects or redoes something an agent produced ("not done", "ugly", "reevaluate", "should be X instead"), add an entry here in the same turn: what was done, what the user wanted, and the rule that would have prevented it. Also add technical gotchas found along the way (tooling, browser, environment). Keep entries short and concrete; if a lesson becomes a lasting convention, move it into the matching `.ai/rules/` file and leave a one-line pointer.

### Design and scope

- **Check the neighbours before redesigning shared chrome.** The first footer plan repeated the contact band's Email, LinkedIn and GitHub buttons, which sit right above the footer on `/`, and put a second serpent logo in the footer although [`landing-design.md`](.ai/rules/landing-design.md) reserves it for the header. Before planning, read what renders next to the component on every page and the rules that govern it.
- **Copy a named reference; don't invent the style.** Asked for a "Cyberpunk 2077 style" footer strip, the agent made up hazard stripes, scanlines, a notched pill and mono text, and the user rejected it as ugly. The accepted version came from studying [cyberpunk.net](https://www.cyberpunk.net/pl/en/) (open it, read the computed styles) and reproducing its composition: a signal-yellow `#fcee0a` field, heavy black uppercase display type, a black cut-corner button, and a black bar whose edge rises into hills. When the user names a brand or site, look at it before designing. Recreate its shapes in CSS; never copy its assets.
- **Keep the Cyberpunk strip compact, and make its edge read as hills.** The user asked for it "thinner" with "more hill shapes": slanted, flat-topped hills of mixed heights, tallest in the middle. Do not let it grow back into a tall hero-like block. Lines stay fine too: the black top rule was cut from 4px to 2px at the user's request.
- **Don't copy every ornament from a reference.** The bracket-tick hairline taken from cyberpunk.net looked wrong on the strip, and the user had it removed. Borrow a reference's main composition (field, type, button, edge), then cut decorations that compete with it. The strip's decoration is now just the mono tag, the outlined background words ("2077", plus "Night City", "Netrunner" and "Edgerunner", added at the user's request and kept to the side gutters) and the hill edge.
- **Back to top floats.** The user wanted it detached from the footer, appearing once the hero has scrolled away and then always visible (`components/back-to-top/`). Scroll helpers do not belong inside page sections.
- **Make requested motion obvious, on every layer.** The first hero parallax drifted only the tiny stars, by a fraction of the scroll, through CSS scroll timelines (unsupported in Firefox), and the user saw nothing; they wanted text, stars and mountains to move. Then they asked for the mountains and the copy to stay static, so only the stars move now. A parallax moves every named layer by depth, on scroll and with the mouse, in every browser, with offsets large enough to notice (tens of pixels). Verify it by reading the computed offsets, not by eye. If the user still sees no motion, check whether their system has animation effects turned off (Windows: Settings, Accessibility, Visual effects), which the site honours as reduced motion.
- **Don't crop a reference banner for imagery.** For the hero rework, a stand-in photo was cropped from the user's 1024×426 LinkedIn banner; it was soft and carried the banner's baked-in icons and text, and the user called it ugly. Take a reference's copy and order, then generate a clean image in the site's palette (no people, text or logos) or ask for the original.
- **No badge over the hero.** The hexagon "Claude Certified" badge drawn over the photo was removed at the user's request; the credential is a line in the facts row. Don't float credential ornaments over hero imagery.
- **The hero photo is a full-width background behind the text,** not a side panel beside it. Keep text readable with a scrim and measure contrast over the photo ([`landing-design.md`](.ai/rules/landing-design.md#home-page)).
- **The hero is a night scene, art-directed per breakpoint.** The user replaced the daylight summit with "digital data mountains under a clear night sky", as four images (desktop 4K, laptop, iPad, phone), with stars and satellites and a parallax on the stars. Stars live in code, not in the images, so they stay sharp and can move; the stage is night in every theme, Light included.
- **"More stars, some like the Milky Way" means more stars.** A drawn Milky Way band (gradient clouds, dust lane, dense star cluster) over the hero was called ugly and reverted; the user wanted only denser star layers. Read an "add X, something like Y" request as its plain core first, and offer the elaborate version as an option rather than building it.
- **Open state on load is the user's call, and it changed.** The services explorer first opened its first panel on load, and the user wanted only the cards until a click; later the user asked for the reverse: the first card selected on load and one card always selected. Follow the latest request and record the current behaviour in [`landing-design.md`](.ai/rules/landing-design.md#home-page). Either way, don't let focus alone open a panel.
- **Imagery must show the topic, not a metaphor of it.** The first services scenes extended the hero's mountains (a lit route, rock strata, light trails), and the user found them unrelated to strategy, architecture and team enablement. Picture the subject itself (a roadmap with milestones, a monolith becoming cloud services, a team's linked AI workspaces), in the site's palette and within the no people, text or logos rule.
- **No HUD clip art behind real data.** The first Track record background (a glowing uptime ring, fake line and bar charts and a cube network) was called ugly: the ring sat half-hidden behind the heading, the network was cut off at the edge, and decorative charts behind the real metrics competed with them and read as stock. A background behind dense content needs low detail where the content sits, depth of field, and a style that matches its neighbours (the hero is photoreal), not floating holograms. The user then chose the subject: a space station in orbit above a planet (`proof-orbit`). Put the one bright anchor in the open window beside the head and above the tiles, and where the head spans the width (up to 1279px here), move the scene into a banner above the text rather than letting it ghost behind it.
- **Header controls are one family.** The header's Blog button was first a filled, square-cornered accent button next to the round outlined theme pill, and the user called it ugly and out of style with the theme selector. A control added beside existing chrome copies its shape, surface, border, shadow and type; let a small accent detail (an arrow, a border) carry the emphasis.
- **New post art belongs wherever posts are listed on the home page.** The `/blog` row images (`listCover`) were first kept off the home "Latest writing" cards, and the user asked for them there too. When a post gains imagery, show it in every landing list that previews posts (except where the user says otherwise; "Related posts" stay plain for now).
- **"Write me on X" is a contact action, not a profile.** Telegram got its own full-width "Message on Telegram" button in the contact band, not a third tile in the LinkedIn and GitHub grid, where it wrapped onto its own row.
- **Polishing a facts row is not swapping dots for grey pills.** The first rework of the hero's "At a glance" row kept bare columns and turned the values into muted chips plus one tinted Credentials panel, and the user called it uglier than before. They wanted it designed with the UI/UX and copywriter skills: cards that match the site's other cards (surface, border, hover lift, staggered entrance), visual effects, and more icons. A "make it professional and attractive" request needs a designed component in the page's card family, not a restyle of the old layout. The icon-only cards that followed were still rejected; the user wanted background images "as in other places", so the cards now carry a 16:9 night scene header like the Approach and compact work cards. On this site, cards in the main card family get photographic scenes. The user then moved each card's label and headline onto its scene, with the image as their background. Text over a scene needs a gradient strong enough for the brightest part of each image at phone width: AI toolchain's label first measured 3.2:1 there. After more header tweaks the user asked to rebuild the cards from the very beginning, wanting both blur and blue between image and text; they chose frosted-glass cards (scene full bleed, one blue glass panel with the title on top). When several rounds of tweaks keep missing, offer a few fresh directions instead of tuning the same layout again, and ask when a word could be a typo ("blue" or "blur").
- **Plans implement exactly the request.** The first plan for making this file tool-agnostic and adding standing roles also planned four new role folders and edits to `.ai/README.md` and the default agent, which the user had not asked for; the user had it cut back to the two files the request needed. Scope a plan to what was asked, and offer extras as options rather than building them.

### Technical gotchas

- **Computed facts live in `SINCE` (`src/shared/profile.ts`).** The user wants every "N+ years" figure calculated from start years when the page opens, in both apps; never type a year count into copy. Only the `<noscript>` text in `index.html` can't follow, because it only shows when JavaScript is off.
- **Layout utilities must not use the `padding` shorthand.** `.landing-column` had `padding: 0 var(--landing-gutter)`, which silently zeroed the `padding-bottom` that blog, post and not-found pages set, depending on stylesheet order. It is `padding-inline` now; keep utilities to the axis they own.
- **Chrome builds `aria-labelledby` names with CSS `text-transform`**, so an uppercase-styled label is announced as "EXPLORE". Use `aria-label` with the plain text and hide the visual label.
- **CSS generated content is read by screen readers.** Glitch copies made with `content: attr(...)` would be announced; use `aria-hidden` spans.
- **A `clip-path` clips the focus outline.** On cut-corner or notched controls, show focus by swapping the fill colour or with an inset shadow.
- **Prettier has no `.sass` parser here.** Scope Prettier to `ts`/`tsx` files.
- **Much of `src/apps/landing/` is untracked in the working tree**, so `git mv` fails; move the file normally.
- **The working tree already has changes, including under `src/apps/cyberpunk/`.** For the app-scope check, snapshot `git diff --stat -- src/apps/cyberpunk` at the start and compare at the end, rather than expecting it to be empty.
- **A session custom theme beats the stored preset.** When switching themes for checks by setting `localStorage['landing-theme']`, also set `active: false` in `sessionStorage['landing-theme-custom']`, or the custom palette keeps showing.
- **The sticky header's `backdrop-filter` traps `position: fixed`.** Anything fixed inside the header is placed against the header, not the viewport (the first docked "try a theme" callout landed above the screen). Render fixed overlays into `document.body` with a portal, and check their rect with `getBoundingClientRect`.
- **The import sorter treats any path ending in `css`, `scss` or `sass` as a stylesheet**, so a module named `…/css.ts` gets hoisted into the style imports. Name TypeScript modules so they don't end in `css` (the shared style helpers are `@/shared/dom/style`).
- **Moving a `.sass` import changes the cascade order.** When stylesheets move between modules (merging the phone layouts into one page did), check computed styles before and after on every affected route; equal-specificity rules resolve by bundle order.
- **Mantine `Tabs` Home and End only move focus**, while its arrow keys also select by default. With `activateTabWithKeyboard={false}` (the services cards) every key only moves focus and Enter or Space selects.
- **A font that lends missing letters must match the original's weight and style exactly.** Tektur was first added to the `Chakra Petch` family with `font-weight: 400 900` beside single-weight faces; the browser then used Tektur's face alone and every Latin heading fell back to Source Sans, in English too. Declare one face per weight. Text comparisons cannot catch this, so look at a screenshot or `document.fonts`.

### Tool-specific gotchas (Cursor)

These apply to the Cursor agent environment (its browser tab, CDP captures, image tools and task notifications); other tools can skip them.

- **Clipboard writes fail in Cursor's browser tab** with "Document is not focused", even on a real click, because the tab runs in the background. Test the failure path for real and the success path with a stubbed `navigator.clipboard.writeText`.
- **Cursor's browser screenshot only covers the tab's native size** (about 926px wide), whatever `Emulation.setDeviceMetricsOverride` says. For other widths use CDP `Page.captureScreenshot` with `write_to_file` and decode the base64 `data`; a flat strip past the native width in that capture is an artifact, so confirm with `elementFromPoint`.
- **The first CDP capture after a reload or a DOM change can be stale or blank** in Cursor's browser tab (all contrast readings 1.00, or hidden text still showing). Take a throwaway capture first, then the real one. Past about 1400px wide, also lower `deviceScaleFactor` (0.6 works for 1920) so the frame fits.
- **The image generator tops out at about 1280×720** (1152×864 for 4:3, 720×1280 for 9:16). Larger assets are upscaled; say so, and keep fine detail such as stars in code.
- **Cursor's browser tab never has system focus** (`document.hasFocus()` is false), so `.focus()` moves `activeElement` without firing focus events, and a synthetic Tab key never moves focus. Test focus handlers by dispatching `focusin`, and check tab order from the DOM.
- **A CDP capture taller than the viewport repeats the page below the viewport edge** with `captureBeyondViewport`, which breaks contrast readings (1.00 on whole boxes). Set the emulated viewport height above the clip height, clip in document coordinates (`rect.top + scrollY`), and take a throwaway capture first.
- **The image preview downscales wide captures.** A 1152px CDP capture shows as 1024px; take the scale for pixel measurements from the decoded file's width, not from the preview.
- **Stopping the dev server raises an "error" task notification** (exit code 4294967295). That is expected after an intentional stop and needs no action.
