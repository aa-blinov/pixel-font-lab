# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Added

- `Specimen` panel with a live working-draft preview and the active charset sheet.
- Working draft autosaves to `localStorage` (`pixel-font-lab:draft`) and survives reloads.
- Keyboard pixel editing: arrow keys move focus inside the grid, `Enter`/`Space` toggles a pixel.
- Full Russian Cyrillic charset (`А-Я`, `а-я`, including `Ё`/`ё`, 66 glyphs) with built-in 5x7 bitmaps and `А–Я` / `а–я` picker tabs; total coverage is now 142 glyphs across JSON, C header, BDF, and SVG exports.

- Type any supported character (Latin, Cyrillic, digits, symbols) to jump to its glyph; `Shift`+arrows move the glyph, `Delete` clears it.
- Upscaling to `12x16` / `16x16` uses whole-factor scaling, so strokes stay uniform.

- `Zoom` mode for `12x16` / `16x16`: 32px cells, swipe to scroll, tap to toggle; large grids also stretch to the full panel width.
- Touch drag painting on phones and tablets (the finger's cell is tracked while dragging).
- `Keys` panel listing every keyboard shortcut (`Esc` closes it).
- C header export: Unicode code point, Windows-1251 and advance-width tables, `pixel_font_lab_index()` / `pixel_font_lab_index_cp1251()` lookups, and an `SSD1306 cols` byte layout (page-major column bytes, bit 0 = top row).
- Space glyph (`U+0020`), shown as `␣` in the picker; the font now has 143 glyphs.

- `Import` reads Pixel Font Lab JSON (Hex / Int / Bin), BDF fonts and project backups; a partial font at the current size merges into the draft; errors explain what is wrong.
- `Backup` downloads a project file with the draft, every grid version and all snapshots.
- Export only the charsets you need (`Include` toggles); counts, C tables, BDF and SVG follow the subset.
- Configurable C symbol prefix (sanitized to a valid identifier) for array and helper names.
- `Help` panel explains onion skin, Base/Target, grid dots, nibs, spacing, byte layouts and import, next to the keyboard list; it works on touch and receives focus when opened.
- On/off toggles (Onion skin, Zoom, Proportional, Include) share one style with a checkbox square, distinct from pick-one choices.
- Glyph picker cells show your own bitmaps (empty glyphs show a faint letter), so unfinished glyphs are visible at a glance.
- Explicit `Spacing` (Monospace / Proportional) control for BDF and SVG export, synced with the Specimen toggle.
- Dot on grid presets that already hold a version of your font.

### Changed

- Panel titles shortened to `Compare` and `Export` (glyph count and size shown as a caption).
- `Zoom` appears only on touch or narrow screens, where it helps; desktop grids already fit.
- Phones show a live sample line right under the editor, so you see words while painting.
- Toasts appear at the top on phones so they never cover the tools under the grid.
- Switching light/dark changes every colour in one frame (no element-by-element fade).
- Specimen lists characters the font does not contain instead of dropping them silently.
- C header labels the apostrophe glyph as `'apostrophe'` instead of `'''`.
- Undo/redo and glyph tools moved under the grid (thumb reach on phones) with word labels: `Copy`, `Paste`, `Flip`, `Invert`, `Clear`, `Reset`.
- `Copy` / `Download` moved next to the export format picker.
- Charset tabs read `ABC`, `abc`, `АБВ`, `абв` so Latin and Cyrillic are distinguishable at a glance.
- Compare output is one flat well instead of nested bordered boxes; editor, specimen and export wells share one borderless style.

### Fixed

- Uppercase styling no longer turns lowercase glyphs into capitals in headings and labels (`Glyph 'ж'`, snapshot names keep their case).
- Snapshot pills have an explicit `Load` action; loading keeps the previous draft as the version for its grid size.
- `Save Snapshot` keeps B on the live draft and sets A to the new snapshot, so the diff keeps reacting while you paint.
- Onion-skin cells get a visible warning border (the `/60` alpha variant was never generated for the CSS-variable colour).
- Pasting a glyph between grid sizes rescales it instead of refusing or misaligning.
- Diff and changed glyphs no longer rely on colour alone: removed pixels are hollow, a legend explains both, changed picker cells get a corner dot and an accessible "changed" label.
- Active glyph is announced to screen readers; mobile pills and snapshot actions meet touch-target size; helper captions use 12px.
- Default snapshot names no longer repeat the grid size; badge reads "1 glyph differs".
- Per-grid copies persist with the draft and live in undo history: reloading or loading a snapshot no longer loses other grid versions.
- Compare and onion skin work on every grid: Base A is rescaled to the size it is compared at.
- `Delete` / `Backspace` clear the glyph only when the pixel grid has focus.
- Storage failures (full or blocked `localStorage`) show a persistent warning instead of failing silently.
- Snapshot Compare against `Working Draft (live)` now updates while you paint (diff, badge, preview, changed-glyph markers).
- Switching grid size no longer resamples your artwork: each resolution keeps its own copy, so `5x7 → 16x16 → 5x7` returns the original.
- Word previews wrap only between words, never mid-word.
- Cyrillic 5x7 glyphs: distinct `Й` vs `й`, `у`/`р` aligned with Latin `y`/`p`, `д` on the x-height, `б` distinct from `6`.
- Toggles expose `aria-pressed`; pixel cells use valid ARIA; UI labels are at least 11px.
- Deleting a snapshot asks for confirmation.
- C header glyph comments now show Unicode code points (`U+0410`) instead of mislabeled "ASCII" codes.

## [0.1.0] - 2026-11-28

### Added

- Interactive 5x7 pixel glyph editor for `A-Z` with paint/erase drag support and keyboard/button transforms (`Shift`, `Flip H`, `Invert`, `Clear`, `Reset`).
- Pre-seeded `Classic 5x7` and `Calligraphic` presets plus `localStorage` named snapshot management (`bitmap-font-5x7:snapshots`).
- Effortless Snapshot Compare (`A vs B`) mode with per-glyph pixel diff grid (`+added` / `-removed`), changed-glyph highlights on the `A-Z` picker, and side-by-side live word preview.
- Compact JSON bitmap map exporter supporting `Hex`, `Int`, and `Bin` row encodings with clipboard copy and `.json` download.
