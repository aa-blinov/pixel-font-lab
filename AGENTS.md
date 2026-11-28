# Agent Guidance

## Project

`pixel-font-lab` is a browser-based bitmap and calligraphy font editor (`5x7`, `8x12`, `12x16`, `16x16`) with named snapshot persistence and side-by-side `A vs B` glyph diffing for `A-Z`.

## Architecture

- Pure font math, preset data, diffing, and compact JSON export live in `src/lib/font5x7.js`.
- Live word preview rendering lives in `src/lib/GlyphPreview.svelte`.
- Application state, snapshot storage (`localStorage`), editor grid, and compare view live in `src/App.svelte`.
- Unit tests live in `tests/font5x7.test.mjs` and run directly with Node.

## Commands

- `npm run dev` starts the Vite dev server.
- `npm run check` runs `svelte-check`.
- `npm run build` produces the production bundle in `dist/`.
- `node tests/font5x7.test.mjs` runs unit tests for `src/lib/font5x7.js`.
- `uv run python /Users/justcomex/Documents/pet/golden-repo/scripts/housecheck.py --strict .` checks repository hygiene.

## Conventions

- Keep logic in `src/lib/font5x7.js` pure and dependency-free so Node tests run without bundling.
- Use `@monos/ui` semantic tokens and components.
- Avoid middle-dot (`·`) separators in UI copy and documentation.
