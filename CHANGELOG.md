# Changelog

All notable changes to this project will be documented in this file.

## [0.1.0] - 2026-11-28

### Added

- Interactive 5x7 pixel glyph editor for `A-Z` with paint/erase drag support and keyboard/button transforms (`Shift`, `Flip H`, `Invert`, `Clear`, `Reset`).
- Pre-seeded `Classic 5x7` and `Calligraphic` presets plus `localStorage` named snapshot management (`bitmap-font-5x7:snapshots`).
- Effortless Snapshot Compare (`A vs B`) mode with per-glyph pixel diff grid (`+added` / `-removed`), changed-glyph highlights on the `A-Z` picker, and side-by-side live word preview.
- Compact JSON bitmap map exporter supporting `Hex`, `Int`, and `Bin` row encodings with clipboard copy and `.json` download.
