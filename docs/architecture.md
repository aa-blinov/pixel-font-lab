# Architecture

## Data Model

Each glyph in `A-Z` is stored as an array of 7 integers (`0..31`), where each integer represents one 5-pixel row (`bit 4` is the leftmost column `x = 0`, `bit 0` is the rightmost column `x = 4`).

## Modules

- `src/lib/font5x7.js`: Constants (`LETTERS`, `CLASSIC_FONT`), preset builders (`createCalligraphicPreset`), pixel helpers (`getPixel`, `setPixel`), transforms (`shiftGlyph`, `flipGlyphH`, `invertGlyph`), diff engine (`diffGlyphs`, `getChangedLetters`), and JSON serializer (`exportCompactJson`).
- `src/lib/GlyphPreview.svelte`: Renders an arbitrary text string using a provided 5x7 font map.
- `src/App.svelte`: Manages active glyph, working draft, named snapshots in `localStorage`, `A vs B` comparison controls, and JSON export UI.
