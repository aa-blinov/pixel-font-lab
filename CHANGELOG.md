# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Added

- Full Russian Cyrillic charset (`А-Я`, `а-я`, including `Ё`/`ё`, 66 glyphs) with built-in 5x7 bitmaps and `А–Я` / `а–я` picker tabs; total coverage is now 142 glyphs across JSON, C header, BDF, and SVG exports.

### Fixed

- C header glyph comments now show Unicode code points (`U+0410`) instead of mislabeled "ASCII" codes.

## [0.1.0] - 2026-11-28

### Added

- Interactive 5x7 pixel glyph editor for `A-Z` with paint/erase drag support and keyboard/button transforms (`Shift`, `Flip H`, `Invert`, `Clear`, `Reset`).
- Pre-seeded `Classic 5x7` and `Calligraphic` presets plus `localStorage` named snapshot management (`bitmap-font-5x7:snapshots`).
- Effortless Snapshot Compare (`A vs B`) mode with per-glyph pixel diff grid (`+added` / `-removed`), changed-glyph highlights on the `A-Z` picker, and side-by-side live word preview.
- Compact JSON bitmap map exporter supporting `Hex`, `Int`, and `Bin` row encodings with clipboard copy and `.json` download.
