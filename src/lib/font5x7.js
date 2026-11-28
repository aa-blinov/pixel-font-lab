export const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
export const COLS = 5;
export const ROWS = 7;

// Classic 5x7 bitmap font (each row is a 5-bit mask: bit 4 = left col, bit 0 = right col)
export const CLASSIC_FONT = {
  A: [0b01110, 0b10001, 0b10001, 0b11111, 0b10001, 0b10001, 0b10001],
  B: [0b11110, 0b10001, 0b10001, 0b11110, 0b10001, 0b10001, 0b11110],
  C: [0b01110, 0b10001, 0b10000, 0b10000, 0b10000, 0b10001, 0b01110],
  D: [0b11100, 0b10010, 0b10001, 0b10001, 0b10001, 0b10010, 0b11100],
  E: [0b11111, 0b10000, 0b10000, 0b11110, 0b10000, 0b10000, 0b11111],
  F: [0b11111, 0b10000, 0b10000, 0b11110, 0b10000, 0b10000, 0b10000],
  G: [0b01110, 0b10001, 0b10000, 0b10111, 0b10001, 0b10001, 0b01110],
  H: [0b10001, 0b10001, 0b10001, 0b11111, 0b10001, 0b10001, 0b10001],
  I: [0b01110, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b01110],
  J: [0b00111, 0b00010, 0b00010, 0b00010, 0b10010, 0b10010, 0b01100],
  K: [0b10001, 0b10010, 0b10100, 0b11000, 0b10100, 0b10010, 0b10001],
  L: [0b10000, 0b10000, 0b10000, 0b10000, 0b10000, 0b10000, 0b11111],
  M: [0b10001, 0b11011, 0b10101, 0b10101, 0b10001, 0b10001, 0b10001],
  N: [0b10001, 0b11001, 0b10101, 0b10011, 0b10001, 0b10001, 0b10001],
  O: [0b01110, 0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b01110],
  P: [0b11110, 0b10001, 0b10001, 0b11110, 0b10000, 0b10000, 0b10000],
  Q: [0b01110, 0b10001, 0b10001, 0b10001, 0b10101, 0b10010, 0b01101],
  R: [0b11110, 0b10001, 0b10001, 0b11110, 0b10100, 0b10010, 0b10001],
  S: [0b01111, 0b10000, 0b10000, 0b01110, 0b00001, 0b00001, 0b11110],
  T: [0b11111, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100],
  U: [0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b01110],
  V: [0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b01010, 0b00100],
  W: [0b10001, 0b10001, 0b10001, 0b10101, 0b10101, 0b11011, 0b10001],
  X: [0b10001, 0b10001, 0b01010, 0b00100, 0b01010, 0b10001, 0b10001],
  Y: [0b10001, 0b10001, 0b01010, 0b00100, 0b00100, 0b00100, 0b00100],
  Z: [0b11111, 0b00001, 0b00010, 0b00100, 0b01000, 0b10000, 0b11111]
};

export function cloneFont(font) {
  const out = {};
  for (const ch of LETTERS) {
    out[ch] = [...(font[ch] || [0, 0, 0, 0, 0, 0, 0])];
  }
  return out;
}

// Calligraphic / Serifed variant for immediate out-of-the-box Snapshot Compare
export function createCalligraphicPreset() {
  const f = cloneFont(CLASSIC_FONT);
  f.A = [0b00100, 0b01010, 0b10001, 0b11111, 0b10001, 0b10001, 0b11011];
  f.E = [0b11111, 0b10001, 0b10000, 0b11110, 0b10000, 0b10001, 0b11111];
  f.H = [0b11011, 0b01010, 0b01010, 0b01110, 0b01010, 0b01010, 0b11011];
  f.I = [0b11111, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b11111];
  f.T = [0b11111, 0b10101, 0b00100, 0b00100, 0b00100, 0b00100, 0b01110];
  f.Y = [0b11011, 0b01010, 0b01010, 0b00100, 0b00100, 0b00100, 0b01110];
  f.Z = [0b11111, 0b10001, 0b00010, 0b00100, 0b01000, 0b10001, 0b11111];
  return f;
}

export function getPixel(rows, x, y) {
  const mask = 1 << (COLS - 1 - x);
  return ((rows?.[y] || 0) & mask) !== 0;
}

export function setPixel(rows, x, y, on) {
  const next = [...rows];
  const mask = 1 << (COLS - 1 - x);
  next[y] = on ? next[y] | mask : next[y] & ~mask;
  return next;
}

export function shiftGlyph(rows, dx, dy) {
  const out = [0, 0, 0, 0, 0, 0, 0];
  for (let y = 0; y < ROWS; y += 1) {
    const sy = y - dy;
    if (sy < 0 || sy >= ROWS) continue;
    let r = rows[sy] || 0;
    if (dx > 0) r = r >> dx;
    else if (dx < 0) r = (r << -dx) & 0b11111;
    out[y] = r;
  }
  return out;
}

export function flipGlyphH(rows) {
  return rows.map((r) => {
    let flipped = 0;
    for (let x = 0; x < COLS; x += 1) {
      if ((r & (1 << x)) !== 0) {
        flipped |= 1 << (COLS - 1 - x);
      }
    }
    return flipped;
  });
}

export function invertGlyph(rows) {
  return rows.map((r) => (~r) & 0b11111);
}

export function diffGlyphs(rowsA, rowsB) {
  const grid = [];
  let added = 0;
  let removed = 0;
  for (let y = 0; y < ROWS; y += 1) {
    const row = [];
    for (let x = 0; x < COLS; x += 1) {
      const a = getPixel(rowsA, x, y);
      const b = getPixel(rowsB, x, y);
      if (a && b) row.push('same');
      else if (!a && b) {
        row.push('added');
        added += 1;
      } else if (a && !b) {
        row.push('removed');
        removed += 1;
      } else {
        row.push('empty');
      }
    }
    grid.push(row);
  }
  return { grid, added, removed, changed: added + removed };
}

export function getChangedLetters(fontA, fontB) {
  const changed = [];
  for (const ch of LETTERS) {
    const a = fontA?.[ch] || [];
    const b = fontB?.[ch] || [];
    let differs = false;
    for (let y = 0; y < ROWS; y += 1) {
      if ((a[y] || 0) !== (b[y] || 0)) {
        differs = true;
        break;
      }
    }
    if (differs) changed.push(ch);
  }
  return changed;
}

export function exportCompactJson(font, format = 'hex') {
  const out = {};
  for (const ch of LETTERS) {
    const rows = font[ch] || [0, 0, 0, 0, 0, 0, 0];
    if (format === 'int') {
      out[ch] = rows;
    } else if (format === 'bin') {
      out[ch] = rows.map((r) => r.toString(2).padStart(5, '0'));
    } else {
      out[ch] = rows.map((r) => '0x' + r.toString(16).padStart(2, '0'));
    }
  }
  return JSON.stringify(out, null, 2);
}
