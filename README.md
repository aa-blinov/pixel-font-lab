# pixel-font-lab

Paint custom bitmap and calligraphic glyphs for `A-Z`, `a-z`, Cyrillic `А-Я`/`а-я` (incl. `Ё`), `0-9`, and symbols (`5x7`, `8x12`, `12x16`, `16x16`), save and switch between named versions, import JSON/BDF/project backups, compare any two states side-by-side, and export to JSON, C header (`.h`, row- or SSD1306 column-major, with Unicode/CP1251/width lookup tables), BDF (`.bdf`), or SVG sprite sheet (`.svg`).

Live demo: https://aa-blinov.github.io/pixel-font-lab/

## Install

```bash
git clone https://github.com/aa-blinov/pixel-font-lab.git
cd pixel-font-lab
npm install
```

## What It Does

- **5x7 Glyph Editor**: Click or drag to paint/erase pixels for `A-Z`, with `Shift` (`← ↑ ↓ →`), `Flip H`, `Invert`, `Clear`, and `Reset` transforms.
- **Named Snapshots**: Save, load, switch, and delete named font versions in `localStorage` (pre-seeded with `Classic 5x7` and `Calligraphic`).
- **Effortless Snapshot Compare (`A vs B`)**: Pick any two states (including `Working Draft (live)`), inspect the per-glyph 5x7 pixel diff (`+added` / `-removed`), spot modified letters in the `A-Z` picker, and compare live rendered words side-by-side.
- **Compact JSON Export**: Export `A-Z` bitmap maps in `Hex`, `Int`, or `Bin` format with one-click copy or `.json` download.

## Development

```bash
npm run dev
```

Run checks and build:

```bash
node tests/font5x7.test.mjs
npm run check
npm run build
```

## License

[MIT](LICENSE)
