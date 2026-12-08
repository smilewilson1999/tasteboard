# Tasteboard

**Turn any aesthetic direction into an interactive spatial canvas moodboard — built with [`@ui-sdk/core`](https://ui-sdk.dev/docs) and published to [Artifact Cafe](https://artifact.cafe) for instant team review.**

> Inspired by [Julien Thibeaut's `extract-taste`](https://github.com/ibelick/skills/tree/main/skills/extract-taste) (MIT) and powered by [Vercel Labs `@ui-sdk/core`](https://ui-sdk.dev/docs) (Apache-2.0) pre-bundled into a single zero-build `canvas-ui.js` (18.3 KB).

---

## Live Gallery

Click any board to open the interactive spatial canvas on Artifact Cafe — zoom, pan (`Space + Drag` or scroll), try interactive `@ui-sdk/core` controls, or box-select anywhere to leave pinned feedback.

<table>
  <tr>
    <td width="50%">
      <a href="https://artifact.cafe/a/artifact-cafe-tasteboard-srd5tf">
        <img src="docs/artifact-cafe.svg" alt="Artifact Cafe Tasteboard" width="100%" />
      </a>
      <br />
      <strong><a href="https://artifact.cafe/a/artifact-cafe-tasteboard-srd5tf">Artifact Cafe</a></strong> — Warm editorial paper, espresso ink, amber &amp; matcha critique pins
    </td>
    <td width="50%">
      <a href="https://artifact.cafe/a/linear-precision-tasteboard-ui-sdk-core-2i2es5">
        <img src="docs/linear-precision.svg" alt="Linear Precision Tasteboard" width="100%" />
      </a>
      <br />
      <strong><a href="https://artifact.cafe/a/linear-precision-tasteboard-ui-sdk-core-2i2es5">Linear Precision (<code>@ui-sdk/core</code>)</a></strong> — Obsidian dark mode, <code>⌘K</code> typeahead palette, 1px hairline chrome
    </td>
  </tr>
  <tr>
    <td width="50%">
      <a href="https://artifact.cafe/a/spacex-telemetry-tasteboard-xhr9m6">
        <img src="docs/spacex-telemetry.svg" alt="SpaceX Telemetry Tasteboard" width="100%" />
      </a>
      <br />
      <strong><a href="https://artifact.cafe/a/spacex-telemetry-tasteboard-xhr9m6">SpaceX Telemetry</a></strong> — Mission-control matte black HUD, orbital trajectory &amp; tabular telemetry
    </td>
    <td width="50%">
      <a href="https://artifact.cafe/a/titanium-hardware-tasteboard-lql09z">
        <img src="docs/titanium-hardware.svg" alt="Titanium Hardware Tasteboard" width="100%" />
      </a>
      <br />
      <strong><a href="https://artifact.cafe/a/titanium-hardware-tasteboard-lql09z">Titanium Hardware</a></strong> — Bead-blasted Grade 5 alloy, machined chamfer dial &amp; safety orange
    </td>
  </tr>
  <tr>
    <td width="50%">
      <a href="https://artifact.cafe/a/tangerine-brutalist-tasteboard-h0nyci">
        <img src="docs/tangerine-brutalist.svg" alt="Tangerine Brutalist Tasteboard" width="100%" />
      </a>
      <br />
      <strong><a href="https://artifact.cafe/a/tangerine-brutalist-tasteboard-h0nyci">Tangerine Brutalist</a></strong> — Electric tangerine, 4px stark strokes, hard offset shadows &amp; zero blur
    </td>
    <td width="50%">
      <a href="https://artifact.cafe/a/teenage-synth-tasteboard-egau9i">
        <img src="docs/teenage-synth.svg" alt="Teenage Synth Tasteboard" width="100%" />
      </a>
      <br />
      <strong><a href="https://artifact.cafe/a/teenage-synth-tasteboard-egau9i">Teenage Synth</a></strong> — Matte aluminum OP-field chassis, color-coded encoders &amp; OLED waveform
    </td>
  </tr>
  <tr>
    <td width="50%">
      <a href="https://artifact.cafe/a/swiss-editorial-tasteboard-ad41yi">
        <img src="docs/swiss-editorial.svg" alt="Swiss Editorial Tasteboard" width="100%" />
      </a>
      <br />
      <strong><a href="https://artifact.cafe/a/swiss-editorial-tasteboard-ad41yi">Swiss Editorial</a></strong> — International Typographic Style, 12-column hairline grid &amp; vermilion red
    </td>
    <td width="50%">
      <a href="https://artifact.cafe/a/macintosh-1984-tasteboard-7enllt">
        <img src="docs/macintosh-1984.svg" alt="Macintosh 1984 Tasteboard" width="100%" />
      </a>
      <br />
      <strong><a href="https://artifact.cafe/a/macintosh-1984-tasteboard-7enllt">Macintosh 1984</a></strong> — 1-bit pixel dither desktop, striped Platinum windows &amp; double-ring OK buttons
    </td>
  </tr>
</table>

---

## Install

```bash
npx skills add smilewilson1999/tasteboard
```

Or copy `skills/tasteboard/` into your agent's skills directory (`.claude/skills/`, `.agents/skills/`, etc.).

---

## Why Tasteboard?

- **Spatial canvas, not a static PDF**: Pan, zoom, fit-all, and inspect real rendered components side-by-side.
- **Select-first review**: Canvas defaults to **Select mode** so Artifact Cafe's area/box comment tool never accidentally drags the viewport. Pan via scroll/trackpad, `Space + Drag`, middle-click, or the `Pan` toggle.
- **Real interactivity via `@ui-sdk/core`**: Pre-bundled `canvas-ui.js` (18.3 KB, zero build step) includes `createTypeahead`, `bindDrag`, `announce`, `animateIn`, and `animateOut` so command palettes, filters, and drawers actually work inside the moodboard.
- **One-link team review**: Publish directly to [Artifact Cafe](https://artifact.cafe) so designers, PMs, and engineers can pin feedback directly on any swatch, type specimen, or component card.

---

## Repository Structure

```text
tasteboard/
├── docs/                           # Gallery vector cover cards (1280×720 SVG)
├── skills/tasteboard/
│   ├── SKILL.md                    # Agent skill instructions
│   ├── references/spec.md          # Aesthetic extraction & spatial board spec
│   └── canvas/
│       ├── canvas.js               # Lightweight spatial canvas runtime
│       └── canvas-ui.js            # Pre-bundled @ui-sdk/core + canvas runtime (18.3 KB)
└── examples/                       # Standalone HTML board examples
```

---

## Credits & License

- Taste extraction methodology adapted from [`ibelick/skills/extract-taste`](https://github.com/ibelick/skills/tree/main/skills/extract-taste) by Julien Thibeaut (MIT).
- Interactive UI primitives powered by [`@ui-sdk/core`](https://ui-sdk.dev/docs) by Vercel Labs (Apache-2.0).
- Released under the [MIT License](LICENSE).
