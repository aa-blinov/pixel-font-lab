# 5x7 Bitmap Font Editor (Snapshot Compare)

Paint custom 5x7 pixel glyphs for `A-Z`, save and switch between named versions, compare any two states side-by-side, and export a compact JSON bitmap map.

Live demo: https://aa-blinov.github.io/bitmap-font-5x7/

## Install

```bash
git clone https://github.com/aa-blinov/bitmap-font-5x7.git
cd bitmap-font-5x7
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
