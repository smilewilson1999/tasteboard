# Tasteboard Specification

## 1. Review Anchors (`data-ac-part`)

Every reviewable section and sub-specimen must carry both a stable `id` and a `data-ac-part` path so Artifact Cafe comment threads survive v2 updates:

| Part path | Purpose |
| --- | --- |
| `header` | Overall direction, title, `Feels`, export actions |
| `header/rules` | Quantified rules list |
| `header/guardrails` | Font swaps and `Avoid` list |
| `palette` | Proportional color strip and swatches |
| `palette/<role>` | Individual swatch (`ground`, `surface`, `elevated`, `ink`, `accent`) |
| `fonts` | Font family specimen container |
| `fonts/<family>` | Individual font specimen |
| `type-scale` | Type hierarchy list |
| `type-scale/<role>` | Individual scale row (`display`, `heading`, `body`, `caption`) |
| `signature` | Defining interactive or visual moment |
| `components` | Interactive states and surface hierarchy |
| `components/buttons` | Buttons, segmented controls, pills |
| `components/surfaces` | Radii, hairlines, elevation tiles |
| `motion` | Looping transition demos + Pause/Play |
| `application` | New component proving the taste generalizes |

## 2. Token Mapping (`extract-taste` ↔ `tasteboard` ↔ Artifact Cafe `design.md`)

When importing from `ibelick/extract-taste` or handing off an approved Tasteboard to an Artifact Cafe page:

| `tasteboard` / `extract-taste` | Artifact Cafe `authoring.md` | Role |
| --- | --- | --- |
| `--taste-ground` | `--bg` | Page background |
| `--taste-surface` | `--surface` / `--card` | Panel and card fill |
| `--taste-ink` | `--text` | Primary reading text |
| `--taste-ink-soft` / `--taste-ink-muted` | `--muted` | Secondary text, labels, captions |
| `--taste-line` | `--line` | Hairline dividers |
| `--taste-line-strong` | `--edge` | Interactive borders |
| `--taste-accent` | `--accent` | Primary CTA, focus, highlight |
| `--taste-sans` | `--font` / `--font-heading` / `--font-ui` | Primary UI & display face |
| `--taste-mono` | `--mono` / `--font-figures` | Code, IDs, tabular metrics |
| `--taste-radius-control` / `--taste-radius-panel` | `--radius` | Corner radius |

## 3. Share-Safety Rules

- Never bundle reference screenshots (`source.png`, `source.webp`, etc.) inside the published HTML.
- Never copy third-party logos, brand names, product photography, or marketing copy.
- Always invent original copy and product names in the same tone and density as the reference.
