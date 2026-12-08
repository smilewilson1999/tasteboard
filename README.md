# tasteboard

<div align="center">

Drop any visual reference—a website, an album cover, a hardware launch page, or an `extract-taste` canvas. Your agent rebuilds its design language on a zoomable spatial canvas, and your team reviews every piece on [artifact.cafe](https://artifact.cafe), no account needed.

[![License](https://img.shields.io/github/license/smilewilson1999/tasteboard?color=F58B57&labelColor=141311)](LICENSE) [![Agent skill](https://img.shields.io/badge/agent-skill-F58B57&labelColor=141311)](https://agentskills.io) [![Review on artifact.cafe](https://img.shields.io/badge/review-artifact.cafe-F58B57&labelColor=141311)](https://artifact.cafe)

</div>

## Install

```bash
npx skills add smilewilson1999/tasteboard --skill tasteboard
```

Works with Claude Code, Codex, Cursor, and [any agent that supports skills](https://agentskills.io). Then ask:

> *"Extract the design language from this site / album cover into a tasteboard and publish it to artifact.cafe so my team can review it before we code."*

## Try them live on artifact.cafe

No account needed—drag to pan, scroll/pinch to zoom (`1` to fit), test interactive components, copy `:root` CSS / `DESIGN.md` from the bottom-right toolbar, or pin a review comment onto any piece:

- **[Titanium Hardware — Flagship Launch Page (Spatial Canvas)](https://artifact.cafe/a/titanium-hardware-tasteboard-lql09z)** — obsidian & porcelain bands, drawn dual-phone hardware hero, brushed anodized titanium material swatches, pill CTAs, and an interactive configurator.
- **[Tangerine Brutalist — Album Cover → Live UI (Spatial Canvas)](https://artifact.cafe/a/tangerine-brutalist-tasteboard-h0nyci)** — brutalist orange print aesthetic translated into stacked display type, print grain marks, 0ms instant-invert buttons, a live tape scrubber, and a vinyl release ticket.
- **[Obsidian DevTool — Dark Technical UI](https://artifact.cafe/a/obsidian-devtool-tasteboard-cz8gnq)** — dense near-black technical interface with specular hairlines, luminance ladder, layout redlines, and cubic-bezier motion curve.

## Built on `extract-taste`, made for team review

Inspired by and compatible with [`extract-taste`](https://github.com/ibelick/skills/tree/main/skills/extract-taste) by Julien Thibeaut (MIT). **tasteboard** keeps the same `<template id="..." data-name="..." data-w="...">` + infinite spatial canvas workflow—and adds the missing team collaboration layer:

- **Infinite spatial canvas.** Pan, zoom, drag pieces by their handle, click piece names to copy, press `1` to fit all, and open `?solo=<id>` for 1:1 screenshots.
- **Native Artifact Cafe review anchors.** Every piece mounts with `data-ac-part="<id>"` and `data-ac-label`, and listens to `ac:goto` to smoothly pan and zoom the canvas straight to any commented piece.
- **One-click spec handoff.** Built-in **CSS** and **Spec** buttons in the canvas toolbar copy the `:root` token block and `DESIGN.md` rules straight to your clipboard.
- **Share-safe by default.** Rebuilds every specimen in real HTML/CSS/SVG without bundling copyrighted reference photos (`source.*`), so links are safe to share with teammates, clients, or on X.
- **Drop-in `extract-taste` compatibility.** Swap `taste/<slug>/canvas.js` with `skills/tasteboard/canvas/canvas.js`, remove `source.*`, and publish straight to `artifact.cafe`.

## Examples

- [`examples/titanium-hardware/`](examples/titanium-hardware/) — Flagship hardware spatial canvas ([live on artifact.cafe](https://artifact.cafe/a/titanium-hardware-tasteboard-lql09z))
- [`examples/tangerine-brutalist/`](examples/tangerine-brutalist/) — Brutalist album cover → UI spatial canvas ([live on artifact.cafe](https://artifact.cafe/a/tangerine-brutalist-tasteboard-h0nyci))
- [`examples/obsidian-devtool/`](examples/obsidian-devtool/) — Dark DevTool spec board ([live on artifact.cafe](https://artifact.cafe/a/obsidian-devtool-tasteboard-cz8gnq))

## Credits & License

Spatial canvas pattern and `<template>` format inspired by [`ibelick/skills`](https://github.com/ibelick/skills) (`extract-taste`, MIT License, Copyright (c) 2026 Julien Thibeaut).

[MIT](LICENSE)
