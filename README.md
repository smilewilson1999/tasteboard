# tasteboard

<div align="center">

Drop any visual reference—a website, an album cover, a hardware synth, or an `extract-taste` canvas. Your agent rebuilds its design language on a zoomable spatial canvas, and your team reviews every piece on [artifact.cafe](https://artifact.cafe), no account needed.

[![License](https://img.shields.io/github/license/smilewilson1999/tasteboard?color=B25F28&labelColor=2B2622)](LICENSE) [![Agent skill](https://img.shields.io/badge/agent-skill-B25F28&labelColor=2B2622)](https://agentskills.io) [![Review on artifact.cafe](https://img.shields.io/badge/review-artifact.cafe-B25F28&labelColor=2B2622)](https://artifact.cafe)

</div>

## Install

```bash
npx skills add smilewilson1999/tasteboard --skill tasteboard
```

Works with Claude Code, Codex, Cursor, and [any agent that supports skills](https://agentskills.io). Then ask:

> *"Extract the design language from this site / album cover / product into a tasteboard and publish it to artifact.cafe so my team can review it before we code."*

## Gallery

Click any cover to open the live, interactive spatial canvas on [artifact.cafe](https://artifact.cafe) — no account needed. Scroll to pan, `Ctrl/⌘ + Scroll` to zoom (`1` to fit), hold `Space` or toggle `Pan` to drag, test interactive pieces, copy `:root` CSS / `DESIGN.md`, or box-select any piece to leave a review comment.

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://artifact.cafe/a/artifact-cafe-tasteboard-srd5tf">
        <img src="docs/artifact-cafe.webp" alt="Artifact Cafe — Warm Editorial Review Studio Tasteboard" width="100%">
      </a>
      <p><b><a href="https://artifact.cafe/a/artifact-cafe-tasteboard-srd5tf">Artifact Cafe · Review Studio</a></b><br><sub>Warm unbleached paper, espresso ink, roasted amber comment pins, clickable review rail, and crisp 1px <code>currentColor</code> borders.</sub></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://artifact.cafe/a/linear-precision-tasteboard-ui-sdk-core-2i2es5">
        <img src="docs/linear-precision.webp" alt="Linear Precision — Interactive Workspace Tasteboard powered by @ui-sdk/core" width="100%">
      </a>
      <p><b><a href="https://artifact.cafe/a/linear-precision-tasteboard-ui-sdk-core-2i2es5">Linear Precision · @ui-sdk/core</a></b><br><sub>Keyboard-first dark issue triage with pre-bundled <code>@ui-sdk/core</code> WAI-ARIA typeahead, luminance ladder, and 120ms bezier curve.</sub></p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://artifact.cafe/a/tangerine-brutalist-tasteboard-h0nyci">
        <img src="docs/tangerine-brutalist.webp" alt="Tangerine Brutalist — Album Cover to Live UI Tasteboard" width="100%">
      </a>
      <p><b><a href="https://artifact.cafe/a/tangerine-brutalist-tasteboard-h0nyci">Tangerine Brutalist · Album Cover → UI</a></b><br><sub>Stacked condensed display type, SVG film grain, 0ms instant-invert buttons, clickable waveform scrubber, and vinyl release pass.</sub></p>
    </td>
    <td width="50%" valign="top">
      <a href="https://artifact.cafe/a/teenage-synth-tasteboard-egau9i">
        <img src="docs/teenage-synth.webp" alt="Teenage Synth — Industrial Hardware to UI Tasteboard" width="100%">
      </a>
      <p><b><a href="https://artifact.cafe/a/teenage-synth-tasteboard-egau9i">Teenage Synth · Hardware Object → UI</a></b><br><sub>CNC aluminum chassis, live OLED waveform, 4 clickable encoder dials, 8-step LED triggers, and a 4-track tape mixer.</sub></p>
    </td>
  </tr>
  <tr>
    <td colspan="2" valign="top">
      <a href="https://artifact.cafe/a/titanium-hardware-tasteboard-lql09z">
        <img src="docs/titanium-hardware.webp" alt="Titanium Hardware — Flagship Launch Page Tasteboard" width="100%">
      </a>
      <p><b><a href="https://artifact.cafe/a/titanium-hardware-tasteboard-lql09z">Titanium Hardware · Flagship Launch</a></b><br><sub>Obsidian &amp; porcelain contrast bands, drawn dual-phone hardware hero, brushed anodized titanium swatches, pill CTAs, and an interactive configurator.</sub></p>
    </td>
  </tr>
</table>

## Built on `extract-taste` + `ui-sdk.dev`, made for team review

Inspired by and compatible with [`extract-taste`](https://github.com/ibelick/skills/tree/main/skills/extract-taste) by Julien Thibeaut (MIT), with [`@ui-sdk/core`](https://ui-sdk.dev/docs) (Apache-2.0) pre-bundled into `skills/tasteboard/canvas/canvas-ui.js` (18 KB, zero build step):

- **Box-select safe spatial canvas.** Defaults to Select mode so Artifact Cafe's area/box comments never shift the canvas; pan via trackpad scroll, `Space + Drag`, middle-click, or the `Pan` toggle.
- **Pre-bundled `@ui-sdk/core` behaviors.** Use `taste.setup(id, (root, ui) => ...)` to wire `ui.createTypeahead`, `ui.isTypeaheadKey`, `ui.bindDrag`, `ui.announce`, `ui.animateIn`, and `ui.animateOut` with zero bundler setup.
- **Native Artifact Cafe review anchors.** Every piece mounts with `data-ac-part="<id>"` and `data-ac-label`, and listens to `ac:goto` to smoothly pan and zoom straight to any commented piece.
- **One-click spec handoff.** Built-in **CSS** and **Spec** buttons in the canvas toolbar copy the `:root` token block and `DESIGN.md` rules straight to your clipboard.
- **Share-safe by default.** Rebuilds every specimen in real HTML/CSS/SVG without bundling copyrighted reference photos (`source.*`).

## Credits & License

- Spatial canvas pattern and `<template>` format inspired by [`ibelick/skills`](https://github.com/ibelick/skills) (`extract-taste`, MIT License, Copyright (c) 2026 Julien Thibeaut).
- Pre-bundled interaction primitives powered by [`@ui-sdk/core`](https://github.com/vercel-labs/ui) (Vercel Labs, Apache-2.0).

[MIT](LICENSE)
