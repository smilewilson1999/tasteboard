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

- **[Linear Precision — Interactive Workspace (`@ui-sdk/core` bundled)](https://artifact.cafe/a/linear-precision-tasteboard-ui-sdk-core-2i2es5)** — dark keyboard-first issue triage powered by pre-bundled [`@ui-sdk/core`](https://ui-sdk.dev/docs) (WAI-ARIA typeahead, arrow-key navigation, status/priority cycling, live triage queue), luminance ramp, and 120ms cubic-bezier motion curve.
- **[Titanium Hardware — Flagship Launch Page (Spatial Canvas)](https://artifact.cafe/a/titanium-hardware-tasteboard-lql09z)** — obsidian & porcelain bands, drawn dual-phone hardware hero, brushed anodized titanium material swatches, pill CTAs, and an interactive configurator.
- **[Tangerine Brutalist — Album Cover → Live UI (Spatial Canvas)](https://artifact.cafe/a/tangerine-brutalist-tasteboard-h0nyci)** — brutalist orange print aesthetic translated into stacked display type, print grain marks, 0ms instant-invert buttons, a live tape scrubber, and a vinyl release ticket.

## Built on `extract-taste` + `ui-sdk.dev`, made for team review

Inspired by and compatible with [`extract-taste`](https://github.com/ibelick/skills/tree/main/skills/extract-taste) by Julien Thibeaut (MIT), with [`@ui-sdk/core`](https://ui-sdk.dev/docs) (Apache-2.0) pre-bundled into `skills/tasteboard/canvas/canvas-ui.js` (18 KB, zero build step):

- **Infinite spatial canvas.** Pan, zoom, drag pieces by their handle, click piece names to copy, press `1` to fit all, and open `?solo=<id>` for 1:1 screenshots.
- **Pre-bundled `@ui-sdk/core` behaviors.** Use `taste.setup(id, (root, ui) => ...)` to wire `ui.createTypeahead`, `ui.isTypeaheadKey`, `ui.bindDrag`, `ui.announce`, `ui.animateIn`, and `ui.animateOut` with zero bundler setup.
- **Native Artifact Cafe review anchors.** Every piece mounts with `data-ac-part="<id>"` and `data-ac-label`, and listens to `ac:goto` to smoothly pan and zoom the canvas straight to any commented piece.
- **One-click spec handoff.** Built-in **CSS** and **Spec** buttons in the canvas toolbar copy the `:root` token block and `DESIGN.md` rules straight to your clipboard.
- **Share-safe by default.** Rebuilds every specimen in real HTML/CSS/SVG without bundling copyrighted reference photos (`source.*`), so links are safe to share with teammates, clients, or on X.

## Examples

- [`examples/linear-precision/`](examples/linear-precision/) — Linear-style interactive workspace with `@ui-sdk/core` ([live on artifact.cafe](https://artifact.cafe/a/linear-precision-tasteboard-ui-sdk-core-2i2es5))
- [`examples/titanium-hardware/`](examples/titanium-hardware/) — Flagship hardware spatial canvas ([live on artifact.cafe](https://artifact.cafe/a/titanium-hardware-tasteboard-lql09z))
- [`examples/tangerine-brutalist/`](examples/tangerine-brutalist/) — Brutalist album cover → UI spatial canvas ([live on artifact.cafe](https://artifact.cafe/a/tangerine-brutalist-tasteboard-h0nyci))

## Credits & License

- Spatial canvas pattern and `<template>` format inspired by [`ibelick/skills`](https://github.com/ibelick/skills) (`extract-taste`, MIT License, Copyright (c) 2026 Julien Thibeaut).
- Pre-bundled interaction primitives powered by [`@ui-sdk/core`](https://github.com/vercel-labs/ui) (Vercel Labs, Apache-2.0).

[MIT](LICENSE)
