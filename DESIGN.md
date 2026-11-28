---
name: pixel-font-lab
description: Monospace bitmap & calligraphy font editor and snapshot comparison workbench built with @monos/ui tokens.
title: Pixel Font Lab Design System
package: pixel-font-lab
design_system: "@monos/ui"
---

# Design

## Aesthetic Direction

`pixel-font-lab` uses the `@monos/ui` monospace workbench aesthetic: crisp 1px borders, tabular numbers, restrained surface contrast, and semantic diff colors (`success` for added pixels, `danger` for removed pixels, `warning` for modified glyphs).

## Layout & Hierarchy

- **Top bar**: Brand mark and light/dark toggle only.
- **Left / Primary column**: Interactive pixel grid (5x7 up to 16x16) with grid presets and nibs above, word-labelled history/move/edit tools directly below (thumb reach on phones), then the charset picker (`ABC`, `abc`, `АБВ`, `абв`, `0–9`, `Sym`) with changed-glyph indicators.
- **Secondary column**: `Specimen` (live working-draft text and charset sheet), `Snapshot Compare` (save, A/B selection, one flat well holding the diff grid and side-by-side previews), and `Export` with `Copy` / `Download` beside the format picker.
- **Controls**: Pick-one choices (grid size, nib, charset tab) change only their border; on/off toggles (`Toggle.svelte`: Onion skin, Zoom, Proportional, Include) add a leading checkbox square.
- **Wells**: Editor, specimen, compare output, and export code sit on borderless `bg-canvas` wells inside `bg-surface` panels; never a bordered box inside a bordered box.

## Interaction Notes

- Pointer-down + drag paints or erases cells smoothly without accidental text selection; arrow keys move focus inside the grid and `Enter`/`Space` toggle a pixel.
- Typing any supported character jumps to its glyph; `Shift`+arrows move the glyph; `Delete` clears it.
- Compare mode defaults `Base (A)` to a saved snapshot and `Target (B)` to `Working Draft (live)` so changes are visible immediately as you paint.
