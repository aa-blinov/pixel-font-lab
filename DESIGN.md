---
name: bitmap-font-5x7
description: Monospace 5x7 bitmap font editor and snapshot comparison workbench built with @monos/ui tokens.
title: Bitmap Font 5x7 Design System
package: bitmap-font-5x7
design_system: "@monos/ui"
---

# Design

## Aesthetic Direction

`bitmap-font-5x7` uses the `@monos/ui` monospace workbench aesthetic: crisp 1px borders, tabular numbers, restrained surface contrast, and semantic diff colors (`success` for added pixels, `danger` for removed pixels, `warning` for modified glyphs).

## Layout & Hierarchy

- **Top bar**: Brand mark, mode/preset actions, and snapshot quick status.
- **Left / Primary column**: `A-Z` glyph selector with changed-glyph indicators, interactive 5x7 pixel grid, and single-click transforms.
- **Secondary column**: Named Snapshot manager, `A vs B` Snapshot Compare panel (diff grid + side-by-side `GlyphPreview`), and compact JSON export (`Hex`, `Int`, `Bin`).

## Interaction Notes

- Pointer-down + drag paints or erases cells smoothly without accidental text selection.
- Compare mode defaults `Base (A)` to a saved snapshot and `Target (B)` to `Working Draft (live)` so changes are visible immediately as you paint.
