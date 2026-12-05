# AGENTS.md

Entry point for AI coding agents. Substantive guidance lives under [`.ai/`](.ai/README.md) — this file is a map, not policy. Do not duplicate `.ai/` content here.

This repo is Serhii Voznyi's personal site with two apps: a clean, two-theme landing page at `/` that presents him to prospective clients as a Principal Software Engineer, and the Cyberpunk edition at `/cyberpunk`, a Cyberpunk 2077 comic-style artbook reader where every route is a stack of layered paper sheets that page-turn between spreads.

## Perspective

Handle every prompt, command and request as a **Principal Software Engineer with AI and UX/UI expertise**. This applies to every agent role; what it means in practice is defined in [`.ai/agents/shared/baseline.md`](.ai/agents/shared/baseline.md#role-and-perspective).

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
| Agent roles                                                                      | [`.ai/agents/`](.ai/agents/)                                           |
| Skills (`artbook-spreads`, `sass`, `react-typescript`, `html-semantic`, `ui-ux`) | [`.ai/skills/`](.ai/skills/README.md)                                  |
| Playbooks (`add-spread`, `publish-post`, `verify-ui`)                            | [`.ai/workflows/`](.ai/workflows/README.md)                            |
| New skills, agents, rules                                                        | [`.ai/templates/`](.ai/templates/)                                     |

## Precedence

- Explicit user instructions win, then `.ai/rules/` and the active role's `instructions.md`.
- [`.cursor/rules/`](.cursor/rules/ai-os-pointer.mdc) stays a thin Cursor pointer into `.ai/`; do not grow it into a parallel rule set.
- To change agent behavior, edit `.ai/` — not this file. The one exception is the corrections log below, which the user asked to keep here.

## Corrections log

Lessons from the user's corrections of AI work. Read it before starting; it records mistakes that have already been made once.

**Keeping it:** whenever the user corrects, rejects or redoes something an agent produced ("not done", "ugly", "reevaluate", "should be X instead"), add an entry here in the same turn: what was done, what the user wanted, and the rule that would have prevented it. Also add technical gotchas found along the way (tooling, browser, environment). Keep entries short and concrete; if a lesson becomes a lasting convention, move it into the matching `.ai/rules/` file and leave a one-line pointer.

### Design and scope

- **Check the neighbours before redesigning shared chrome.** The first footer plan repeated the contact band's Email, LinkedIn and GitHub buttons, which sit right above the footer on `/`, and put a second serpent logo in the footer although [`landing-design.md`](.ai/rules/landing-design.md) reserves it for the header. Before planning, read what renders next to the component on every page and the rules that govern it.
- **Copy a named reference; don't invent the style.** Asked for a "Cyberpunk 2077 style" footer strip, the agent made up hazard stripes, scanlines, a notched pill and mono text, and the user rejected it as ugly. The accepted version came from studying [cyberpunk.net](https://www.cyberpunk.net/pl/en/) (open it, read the computed styles) and reproducing its composition: a signal-yellow `#fcee0a` field, heavy black uppercase display type, a black cut-corner button, and a black bar whose edge rises into hills. When the user names a brand or site, look at it before designing. Recreate its shapes in CSS; never copy its assets.
- **Keep the Cyberpunk strip compact, and make its edge read as hills.** The user asked for it "thinner" with "more hill shapes": slanted, flat-topped hills of mixed heights, tallest in the middle. Do not let it grow back into a tall hero-like block. Lines stay fine too: the black top rule was cut from 4px to 2px at the user's request.
- **Don't copy every ornament from a reference.** The bracket-tick hairline taken from cyberpunk.net looked wrong on the strip, and the user had it removed. Borrow a reference's main composition (field, type, button, edge), then cut decorations that compete with it. The strip's decoration is now just the mono tag, the outlined "2077" and the hill edge.
- **Back to top floats.** The user wanted it detached from the footer, appearing once the hero has scrolled away and then always visible (`components/back-to-top/`). Scroll helpers do not belong inside page sections.
- **"Write me on X" is a contact action, not a profile.** Telegram got its own full-width "Message on Telegram" button in the contact band, not a third tile in the LinkedIn and GitHub grid, where it wrapped onto its own row.

### Technical gotchas

- **Layout utilities must not use the `padding` shorthand.** `.landing-column` had `padding: 0 var(--landing-gutter)`, which silently zeroed the `padding-bottom` that blog, post and not-found pages set, depending on stylesheet order. It is `padding-inline` now; keep utilities to the axis they own.
- **Clipboard writes fail in Cursor's browser tab** with "Document is not focused", even on a real click, because the tab runs in the background. Test the failure path for real and the success path with a stubbed `navigator.clipboard.writeText`.
- **Chrome builds `aria-labelledby` names with CSS `text-transform`**, so an uppercase-styled label is announced as "EXPLORE". Use `aria-label` with the plain text and hide the visual label.
- **CSS generated content is read by screen readers.** Glitch copies made with `content: attr(...)` would be announced; use `aria-hidden` spans.
- **A `clip-path` clips the focus outline.** On cut-corner or notched controls, show focus by swapping the fill colour or with an inset shadow.
- **Prettier has no `.sass` parser here.** Scope Prettier to `ts`/`tsx` files.
- **Much of `src/apps/landing/` is untracked in the working tree**, so `git mv` fails; move the file normally.
- **The working tree already has changes, including under `src/apps/cyberpunk/`.** For the app-scope check, snapshot `git diff --stat -- src/apps/cyberpunk` at the start and compare at the end, rather than expecting it to be empty.
- **Stopping the dev server raises an "error" task notification** (exit code 4294967295). That is expected after an intentional stop and needs no action.
