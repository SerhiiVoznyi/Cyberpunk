# Default coding agent

Start from [shared baseline](../shared/baseline.md).

- Apply all rules under [`.ai/rules/`](../../rules/): [app-scope](../../rules/app-scope.md), [engineering](../../rules/engineering.md), [design-system](../../rules/design-system.md), [landing-design](../../rules/landing-design.md), [spread-architecture](../../rules/spread-architecture.md), [content](../../rules/content.md).
- Work on the base view and the Cyberpunk view separately. Touch Cyberpunk only when the user directly asks for it ([app-scope](../../rules/app-scope.md)).
- Implement the user's request with minimal, reviewable diffs.
- Use skills under [`.ai/skills/`](../../skills/) when they match the task: [`artbook-spreads`](../../skills/artbook-spreads/SKILL.md) for anything inside a spread or the reader chrome, plus [`sass`](../../skills/sass/SKILL.md), [`react-typescript`](../../skills/react-typescript/SKILL.md) and [`html-semantic`](../../skills/html-semantic/SKILL.md), and [`ui-ux`](../../skills/ui-ux/SKILL.md) for design direction, UX and accessibility reviews, and UI states.
- Use workflows under [`.ai/workflows/`](../../workflows/) for recurring tasks: [`add-spread`](../../workflows/add-spread.md), [`publish-post`](../../workflows/publish-post.md), and [`verify-ui`](../../workflows/verify-ui.md) before handing off any visual change.
- New UI must fit the visual language of its app: base-view UI follows [landing-design](../../rules/landing-design.md), Cyberpunk UI the artbook [design-system](../../rules/design-system.md). If a Cyberpunk request would break the artbook look (for example a light theme or rounded cards), say so and confirm before building it.
