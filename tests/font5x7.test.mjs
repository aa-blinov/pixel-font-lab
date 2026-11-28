import assert from 'node:assert/strict';
import {
  LETTERS,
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
  diffGlyphs,
  getChangedLetters,
  exportCompactJson
} from '../src/lib/font5x7.js';

// 1. Alphabet completeness
assert.equal(LETTERS.length, 26);
assert.equal(GRID_PRESETS.length, 4);
assert.equal(BRUSH_PRESETS.length, 5);
for (const ch of LETTERS) {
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

// 5. Resize font from 5x7 to 16x16
const scaled16 = resizeFont(CLASSIC_FONT, 5, 7, 16, 16);
assert.equal(scaled16.A.length, 16);
assert.ok(scaled16.A.some((row) => row > 0));

// 6. Diffing and preset comparison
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

// 7. Compact JSON export (5x7 and 16x16)
const hexJson = JSON.parse(exportCompactJson(CLASSIC_FONT, 'hex'));
assert.equal(hexJson.A.length, 7);
assert.ok(hexJson.A[0].startsWith('0x'));

const hex16Json = JSON.parse(exportCompactJson(scaled16, 'hex', 16, 16));
assert.equal(hex16Json.A.length, 16);
assert.equal(hex16Json.A[0].length, 6); // 0x + 4 hex digits

const intJson = JSON.parse(exportCompactJson(CLASSIC_FONT, 'int'));
assert.equal(typeof intJson.A[0], 'number');

const binJson = JSON.parse(exportCompactJson(CLASSIC_FONT, 'bin'));
assert.equal(binJson.A[0].length, 5);

console.log('All 5x7 & multi-res font tests passed!');
