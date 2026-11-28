import assert from 'node:assert/strict';
import {
  ALL_CHARS,
  LETTERS,
  LOWERCASE,
  CYR_UPPER,
  CYR_LOWER,
  DIGITS,
  SYMBOLS,
  CLASSIC_FONT,
  GRID_PRESETS,
  BRUSH_PRESETS,
  createCalligraphicPreset,
  getPixel,
  setPixel,
  paintBrush,
  shiftGlyph,
  flipGlyphH,
  invertGlyph,
  resizeFont,
  computeGlyphBounds,
  diffGlyphs,
  getChangedLetters,
  exportCompactJson,
  exportCHeader,
  glyphToColumnBytes,
  toCp1251,
  charsForGroups,
  exportProject,
  parseFontImport,
  sanitizeSymbolPrefix,
  exportBdf,
  exportSvgSheet
} from '../src/lib/font5x7.js';

// 1. Full charset completeness
assert.equal(LETTERS.length, 26);
assert.equal(LOWERCASE.length, 26);
assert.equal(CYR_UPPER.length, 33);
assert.equal(CYR_LOWER.length, 33);
assert.equal(DIGITS.length, 10);
assert.equal(SYMBOLS.length, 15);
assert.equal(ALL_CHARS.length, 143);
assert.equal(GRID_PRESETS.length, 4);
assert.equal(BRUSH_PRESETS.length, 5);
for (const ch of ALL_CHARS) {
  assert.equal(CLASSIC_FONT[ch].length, 7, `Missing 7 rows for ${ch}`);
}

// 2. Pixel read/write
const blank = [0, 0, 0, 0, 0, 0, 0];
const withTopLeft = setPixel(blank, 0, 0, true);
assert.equal(getPixel(withTopLeft, 0, 0), true);
assert.equal(getPixel(withTopLeft, 1, 0), false);
assert.equal(withTopLeft[0], 0b10000);

const cleared = setPixel(withTopLeft, 0, 0, false);
assert.deepEqual(cleared, blank);

// 3. Calligraphic brush painting on 16x16
const blank16 = Array.from({ length: 16 }, () => 0);
const nibPainted = paintBrush(blank16, 4, 4, true, 'nib-r', 16, 16);
assert.equal(getPixel(nibPainted, 4, 4, 16), true);
assert.equal(getPixel(nibPainted, 5, 3, 16), true);

// 4. Transforms: shift, flipH, invert
const shiftedRight = shiftGlyph(withTopLeft, 1, 0);
assert.equal(getPixel(shiftedRight, 1, 0), true);
assert.equal(getPixel(shiftedRight, 0, 0), false);

const flipped = flipGlyphH(withTopLeft);
assert.equal(getPixel(flipped, 4, 0), true);
assert.equal(getPixel(flipped, 0, 0), false);

const inverted = invertGlyph(blank);
assert.deepEqual(inverted, [31, 31, 31, 31, 31, 31, 31]);

// 5. Proportional bounds
const iBounds = computeGlyphBounds(CLASSIC_FONT.i, 5);
assert.ok(iBounds.advanceWidth <= 5);

// 6. Resize font from 5x7 to 16x16
const scaled16 = resizeFont(CLASSIC_FONT, 5, 7, 16, 16);
assert.equal(scaled16.A.length, 16);
assert.equal(scaled16.a.length, 16);
assert.ok(scaled16.A.some((row) => row > 0));
// Whole-factor upscale: every 5x7 pixel becomes an identical 2x2 block (uniform stroke width)
const litCount = (rows, cols) => rows.reduce((n, r) => n + r.toString(2).split('').filter((b) => b === '1').length, 0);
assert.equal(litCount(scaled16.A, 16), litCount(CLASSIC_FONT.A, 5) * 4);

// 7. Diffing and preset comparison
const calli = createCalligraphicPreset();
const changed = getChangedLetters(CLASSIC_FONT, calli);
assert.ok(changed.includes('A'));
assert.ok(changed.length >= 1);

const diffA = diffGlyphs(CLASSIC_FONT.A, calli.A);
assert.ok(diffA.changed > 0);
assert.equal(diffA.changed, diffA.added + diffA.removed);
assert.equal(diffA.grid.length, 7);
assert.equal(diffA.grid[0].length, 5);

const sameDiff = diffGlyphs(CLASSIC_FONT.B, CLASSIC_FONT.B);
assert.equal(sameDiff.changed, 0);
assert.equal(sameDiff.added, 0);
assert.equal(sameDiff.removed, 0);

// 8. Exports (JSON, C header, BDF, SVG)
const hexJson = JSON.parse(exportCompactJson(CLASSIC_FONT, 'hex'));
assert.equal(hexJson.A.length, 7);
assert.equal(hexJson.a.length, 7);
assert.equal(hexJson['0'].length, 7);
assert.ok(hexJson.A[0].startsWith('0x'));

const hex16Json = JSON.parse(exportCompactJson(scaled16, 'hex', 16, 16));
assert.equal(hex16Json.A.length, 16);
assert.equal(hex16Json.A[0].length, 6);

const cHeader = exportCHeader(CLASSIC_FONT, 5, 7);
assert.ok(cHeader.includes('static const uint8_t PIXEL_FONT_LAB_GLYPHS[143][7]'));

assert.ok(cHeader.includes('PIXEL_FONT_LAB_CODEPOINTS[143]'));
assert.ok(cHeader.includes('PIXEL_FONT_LAB_CP1251[143]'));
assert.ok(cHeader.includes('PIXEL_FONT_LAB_WIDTHS[143]'));
assert.ok(cHeader.includes('static inline int pixel_font_lab_index(uint16_t codepoint)'));
assert.ok(cHeader.includes("// 'space' U+0020"));
assert.equal(toCp1251('A'), 0x41);
assert.equal(toCp1251('А'), 0xc0);
assert.equal(toCp1251('я'), 0xff);
assert.equal(toCp1251('Ё'), 0xa8);
assert.equal(toCp1251('ё'), 0xb8);

// Column-major (SSD1306): bit 0 = top row; 'I' middle column is a full vertical stroke
const colBytes = glyphToColumnBytes(CLASSIC_FONT.I, 5, 7);
assert.equal(colBytes.length, 5);
assert.equal(colBytes[2], 0b1111111);
assert.equal(glyphToColumnBytes(scaled16.A, 16, 16).length, 32);
const cCols = exportCHeader(CLASSIC_FONT, 5, 7, { layout: 'columns' });
assert.ok(cCols.includes('PIXEL_FONT_LAB_GLYPHS[143][5]'));
assert.ok(cCols.includes('Column-major'));

const bdf = exportBdf(CLASSIC_FONT, 5, 7, 'PixelFontLab', true);
assert.ok(bdf.startsWith('STARTFONT 2.1'));
assert.ok(bdf.includes('CHARS 143'));
assert.ok(bdf.endsWith('ENDFONT'));

const hexCyr = JSON.parse(exportCompactJson(CLASSIC_FONT, 'hex'));
assert.equal(hexCyr['А'].length, 7);
assert.equal(hexCyr['я'].length, 7);

// Cyrillic glyph consistency
assert.notDeepEqual(CLASSIC_FONT['Й'], CLASSIC_FONT['й']);
assert.deepEqual(CLASSIC_FONT['у'], CLASSIC_FONT.y);
assert.deepEqual(CLASSIC_FONT['р'], CLASSIC_FONT.p);
assert.notDeepEqual(CLASSIC_FONT['б'], CLASSIC_FONT['6']);

const svg = exportSvgSheet(CLASSIC_FONT, 5, 7, true);
assert.ok(svg.startsWith('<svg '));
assert.ok(svg.includes('data-advance='));
assert.ok(svg.endsWith('</svg>'));

console.log('All pixel-font-lab tests passed!');

// Subsets, prefixes and import round-trips
const cyrDigits = charsForGroups(['cyr-upper', 'cyr-lower', 'digits']);
assert.equal(cyrDigits.length, 76);
assert.equal(cyrDigits[0], '0');
const subsetHeader = exportCHeader(CLASSIC_FONT, 5, 7, { chars: cyrDigits, symbolPrefix: 'oled font' });
assert.ok(subsetHeader.includes('static const uint8_t OLED_FONT_GLYPHS[76][7]'));
assert.ok(subsetHeader.includes('static inline int oled_font_index(uint16_t codepoint)'));
assert.equal(sanitizeSymbolPrefix('8bit-font'), 'F_8BIT_FONT');
assert.equal(sanitizeSymbolPrefix(''), 'PIXEL_FONT_LAB');
assert.ok(exportBdf(CLASSIC_FONT, 5, 7, 'X', false, cyrDigits).includes('CHARS 76'));

for (const fmt of ['hex', 'int', 'bin']) {
  const back = parseFontImport(exportCompactJson(CLASSIC_FONT, fmt, 5, 7));
  assert.equal(back.cols, 5, fmt);
  assert.equal(back.rows, 7, fmt);
  assert.deepEqual(back.font['Ж'], CLASSIC_FONT['Ж'], fmt);
  assert.equal(back.count, 143, fmt);
}
const scaledBack = parseFontImport(exportCompactJson(scaled16, 'hex', 16, 16));
assert.equal(scaledBack.cols, 16);
assert.deepEqual(scaledBack.font.A, scaled16.A);

const bdfBack = parseFontImport(exportBdf(CLASSIC_FONT, 5, 7, 'X', true), 'font.bdf');
assert.equal(bdfBack.cols, 5);
assert.deepEqual(bdfBack.font['я'], CLASSIC_FONT['я']);
assert.deepEqual(bdfBack.font.A, CLASSIC_FONT.A);

const project = parseFontImport(exportProject({ cols: 5, rows: 7, font: CLASSIC_FONT, others: { '16x16': scaled16 }, snapshots: [{ name: 'v2', cols: 5, rows: 7, font: CLASSIC_FONT }] }));
assert.equal(project.kind, 'project');
assert.equal(project.snapshots.length, 1);
assert.deepEqual(project.others['16x16'].A, scaled16.A);

assert.throws(() => parseFontImport('{"A":[1,2,3]}'), /not supported/);
assert.throws(() => parseFontImport('hello'), /Unrecognized file/);

console.log('Import/export round-trips passed.');

