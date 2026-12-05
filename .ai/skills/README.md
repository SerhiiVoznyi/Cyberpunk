# Skills

Reusable capability modules for agents.

## Layout

```text
.ai/skills/
  example-skill/
    SKILL.md          # required entry point
    reference.md      # optional
```

Canonical skills live here (not under `.cursor/skills/`). Seed new skills from [`.ai/templates/skill.md`](../templates/skill.md). Use kebab-case folder names. Skills mirrored from AI-Hub keep the hub's layout (flat `<name>.md` files plus tool folders); see [Mirrored from AI-Hub](#mirrored-from-ai-hub).

## Available skills

| Skill                                           | When to use                                                                                               |
| ----------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| [`artbook-spreads`](artbook-spreads/SKILL.md)   | Composing spreads, sheets, plates and depth; promotion, parallax, page turn, reader chrome                |
| [`sass`](sass/SKILL.md)                         | `.sass` styles, tokens, mixins, cascade scoping, effects                                                  |
| [`react-typescript`](react-typescript/SKILL.md) | React/TS components, hooks, routing, contexts, Mantine                                                    |
| [`html-semantic`](html-semantic/SKILL.md)       | Semantic HTML, landmarks, headings, sheets as sections, `index.html`                                      |
| [`ui-ux`](ui-ux/SKILL.md)                       | Design direction, UX and accessibility reviews, UI states; binds the AI-Hub UI/UX mirrors to the two apps |

## Mirrored from AI-Hub

Read-only, byte-identical copies of AI-Hub's `skills/`. Never edit them; project guidance goes in [`ui-ux`](ui-ux/SKILL.md) or [`.ai/rules/`](../rules/). Refresh by copying the same paths from AI-Hub again.

| Path                                                                                 | Holds                                                                      |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| [`ui-ux-design-intelligence.md`](ui-ux-design-intelligence.md)                       | Design direction, UX rules and stack guidance from the offline search tool |
| [`ui-ux-pro-max/`](ui-ux-pro-max/README.md)                                          | The search tool: Python scripts, CSV catalogs, references, tests           |
| [`frontend-ui-states-and-accessibility.md`](frontend-ui-states-and-accessibility.md) | Every reachable state designed; keyboard and assistive-technology support  |
