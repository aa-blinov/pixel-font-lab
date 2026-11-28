<!-- impeccable:product-schema 1 -->
# Product Definition

## Platform

Web application (static SPA built with Svelte, Vite, and Tailwind CSS, hosted on GitHub Pages).

## Users

Calligraphers, pixel artists, embedded display tinkerers, and hardware UI builders designing compact bitmap fonts (5x7 up to 16x16) with Latin and Cyrillic coverage.

## Product Purpose

Let creators paint custom pixel glyphs for `A-Z`, `a-z`, Cyrillic `А-Я`/`а-я`, digits and symbols (143 glyphs including space), save named versions, effortlessly compare any two saved states pixel-by-pixel and in live word previews, and export compact JSON bitmap maps.

## Positioning

A focused, zero-backend creative utility for 5x7 bitmap typography that makes iterating and comparing font revisions as fast as painting pixels.

## Operating Context

Runs completely client-side in desktop and mobile browsers, persisting named snapshots (`pixel-font-lab:snapshots`) and the working draft (`pixel-font-lab:draft`) in `localStorage`.

## Capabilities and Constraints

- Supports 143 glyphs (Latin, Cyrillic, digits, symbols) on `5x7`, `8x12`, `12x16`, and `16x16` bitmask grids; each grid keeps its own copy of the font.
- Provides per-glyph transforms (`Shift`, `Flip H`, `Invert`, `Clear`, `Reset`).
- Compares any two states (`Working Draft (live)` or saved snapshots) with pixel-level `+added` / `-removed` diffing and side-by-side live text preview.
- Exports compact JSON (`Hex`, `Int`, `Bin`), C header (row-major or SSD1306 column-major, with code point / CP1251 / width tables), BDF, and SVG sprite sheets.
- Imports Pixel Font Lab JSON, BDF fonts and project backups; exports any subset of charsets with a configurable C symbol prefix.
- Does not require accounts, servers, or external fonts.

## Brand Commitments

- Immediate utility on first load with pre-seeded `Classic 5x7` and `Calligraphic` snapshots.
- Honest, uncluttered `@monos/ui` visual language.
- Reliable local persistence and instant JSON export.

## Evidence on Hand

Verified unit tests for glyph transforms, diffing, and JSON export, plus `svelte-check` and Vite production build checks.

## Product Principles

1. **Zero-friction comparison**: Diffing two snapshots should take one click, not a separate workflow.
2. **Direct manipulation**: Every pixel and transform responds immediately.
3. **Compact output**: Exported JSON maps are ready to paste into firmware, shaders, or creative coding sketches.

## Accessibility & Inclusion

- Semantic buttons with `aria-pressed` and `aria-label` attributes on glyph cells and selector buttons.
- High-contrast `@monos/ui` tokens and keyboard-focusable controls.
- Distinct `+` / `-` diff markers and counts alongside color highlights.
