import assert from 'node:assert/strict';
import {
  LETTERS,
  CLASSIC_FONT,
  createCalligraphicPreset,
  getPixel,
  setPixel,
  shiftGlyph,
  flipGlyphH,
  invertGlyph,
  diffGlyphs,
  getChangedLetters,
  exportCompactJson
} from '../src/lib/font5x7.js';

// 1. Alphabet completeness
assert.equal(LETTERS.length, 26);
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

// 3. Transforms: shift, flipH, invert
const shiftedRight = shiftGlyph(withTopLeft, 1, 0);
assert.equal(getPixel(shiftedRight, 1, 0), true);
assert.equal(getPixel(shiftedRight, 0, 0), false);

const flipped = flipGlyphH(withTopLeft);
assert.equal(getPixel(flipped, 4, 0), true);
assert.equal(getPixel(flipped, 0, 0), false);

const inverted = invertGlyph(blank);
assert.deepEqual(inverted, [31, 31, 31, 31, 31, 31, 31]);

// 4. Diffing and preset comparison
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

// 5. Compact JSON export
const hexJson = JSON.parse(exportCompactJson(CLASSIC_FONT, 'hex'));
assert.equal(hexJson.A.length, 7);
assert.ok(hexJson.A[0].startsWith('0x'));

const intJson = JSON.parse(exportCompactJson(CLASSIC_FONT, 'int'));
assert.equal(typeof intJson.A[0], 'number');

const binJson = JSON.parse(exportCompactJson(CLASSIC_FONT, 'bin'));
assert.equal(binJson.A[0].length, 5);

console.log('All 5x7 font tests passed!');
