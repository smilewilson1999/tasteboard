# tasteboard

<div align="center">

Drop a URL, screenshot, or `extract-taste` canvas. Your agent turns its design language into a live, interactive design board—and your team reviews every token, component, and motion on [artifact.cafe](https://artifact.cafe), no account needed.

[![License](https://img.shields.io/github/license/smilewilson1999/tasteboard?color=5E6AD2&labelColor=121214)](LICENSE) [![Agent skill](https://img.shields.io/badge/agent-skill-5E6AD2&labelColor=121214)](https://agentskills.io) [![Review on artifact.cafe](https://img.shields.io/badge/review-artifact.cafe-5E6AD2&labelColor=121214)](https://artifact.cafe)

</div>

## Install

```bash
npx skills add smilewilson1999/tasteboard --skill tasteboard
```

Works with Claude Code, Codex, Cursor, and [any agent that supports skills](https://agentskills.io). Then ask:

> *"Build a tasteboard from this site/screenshot and publish it to artifact.cafe so my team can review the direction before we code."*

**Try it live:** [Obsidian DevTool — Tasteboard](https://artifact.cafe/a/obsidian-devtool-tasteboard-cz8gnq) — click any swatch, type scale row, command palette item, or motion demo and leave a review note. No account needed.

## Why tasteboard?

Tools like [`extract-taste`](https://github.com/ibelick/skills) are great for studying a visual reference locally with your agent. **tasteboard** closes the team loop:

- **One self-contained HTML file.** No external `canvas.js` folder, no build step—publish straight to [artifact.cafe](https://artifact.cafe) or open locally.
- **Native review anchors (`data-ac-part`).** Every palette swatch, font specimen, type scale row, component state, and motion demo is semantically anchored so reviewers can pin comments to exact pieces, and your agent iterates v2 from the threads.
- **Share-safe by default.** Rebuilds every visual in real code (HTML/CSS/SVG) without bundling copyrighted reference screenshots (`source.*`), so you can share links publicly with teammates or clients.
- **Compatible with `extract-taste`.** Already have a `taste/<slug>/index.html`? Point `tasteboard` at it to turn your local study into a review-ready team board.
- **Ship from the approved spec.** Every board includes one-click **Copy `:root` CSS** and **Copy `DESIGN.md`** buttons so coding agents can build directly from the approved direction.

## What's on a tasteboard

1. **Header & Rules** — `Feels`, 3–6 quantified one-line rules, font swaps, `Avoid` guardrails, and one-click `:root` CSS / `DESIGN.md` export.
2. **Palette** — Proportional color share strip, clickable hex swatches, and verified AA contrast (≥ 4.5:1).
3. **Fonts & Type scale** — Live specimens at exact sizes, weights, line-heights, and tracking.
4. **Signature** — The defining interaction or visual moment rebuilt live in code.
5. **Components & Surfaces** — Interactive buttons, controls, and corner/hairline depth tiles with real `:hover`, `:active`, and `:focus-visible` states.
6. **Motion** — Restrained looping transitions with a Pause/Play toggle and `prefers-reduced-motion` support.
7. **Application** — A brand-new component built strictly from the extracted rules to prove the design language generalizes.

## Examples

- [`examples/obsidian-devtool/index.html`](examples/obsidian-devtool/index.html) — Dense dark technical UI ([live on artifact.cafe](https://artifact.cafe/a/obsidian-devtool-tasteboard-cz8gnq))

## License

[MIT](LICENSE)
