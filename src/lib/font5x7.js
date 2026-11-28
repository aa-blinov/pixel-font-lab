export const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
export const COLS = 5;
export const ROWS = 7;

export const GRID_PRESETS = [
  { id: '5x7', label: '5×7', cols: 5, rows: 7, tag: 'Hardware' },
  { id: '8x12', label: '8×12', cols: 8, rows: 12, tag: 'Compact' },
  { id: '12x16', label: '12×16', cols: 12, rows: 16, tag: 'Display' },
  { id: '16x16', label: '16×16', cols: 16, rows: 16, tag: 'Calligraphy' }
];

export const BRUSH_PRESETS = [
  { id: '1px', label: '1px', offsets: [[0, 0]] },
  { id: '2x1', label: 'Flat —', offsets: [[0, 0], [1, 0]] },
  { id: 'nib-r', label: 'Nib /', offsets: [[0, 0], [1, -1]] },
  { id: 'nib-l', label: 'Nib \\', offsets: [[0, 0], [-1, -1]] },
  { id: '2x2', label: '2×2', offsets: [[0, 0], [1, 0], [0, 1], [1, 1]] }
];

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

export function emptyGlyph(totalRows = ROWS) {
  return Array.from({ length: totalRows }, () => 0);
}

export function cloneFont(font, totalRows = ROWS) {
  const out = {};
  for (const ch of LETTERS) {
    const src = font?.[ch];
    out[ch] = Array.isArray(src) ? [...src] : emptyGlyph(totalRows);
  }
  return out;
}

// Calligraphic / Serifed variant for immediate out-of-the-box Snapshot Compare
export function createCalligraphicPreset() {
  const f = cloneFont(CLASSIC_FONT, ROWS);
  f.A = [0b00100, 0b01010, 0b10001, 0b11111, 0b10001, 0b10001, 0b11011];
  f.E = [0b11111, 0b10001, 0b10000, 0b11110, 0b10000, 0b10001, 0b11111];
  f.H = [0b11011, 0b01010, 0b01010, 0b01110, 0b01010, 0b01010, 0b11011];
  f.I = [0b11111, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b11111];
  f.T = [0b11111, 0b10101, 0b00100, 0b00100, 0b00100, 0b00100, 0b01110];
  f.Y = [0b11011, 0b01010, 0b01010, 0b00100, 0b00100, 0b00100, 0b01110];
  f.Z = [0b11111, 0b10001, 0b00010, 0b00100, 0b01000, 0b10001, 0b11111];
  return f;
}

export function getPixel(rows, x, y, cols = COLS) {
  if (x < 0 || x >= cols || y < 0) return false;
  const mask = 1 << (cols - 1 - x);
  return ((rows?.[y] || 0) & mask) !== 0;
}

export function setPixel(rows, x, y, on, cols = COLS) {
  if (x < 0 || x >= cols || y < 0 || y >= rows.length) return rows;
  const next = [...rows];
  const mask = 1 << (cols - 1 - x);
  next[y] = on ? (next[y] || 0) | mask : (next[y] || 0) & ~mask;
  return next;
}

export function paintBrush(rows, x, y, on, brushId = '1px', cols = COLS, totalRows = rows.length) {
  const brush = BRUSH_PRESETS.find((b) => b.id === brushId) || BRUSH_PRESETS[0];
  let next = [...rows];
  for (const [dx, dy] of brush.offsets) {
    const nx = x + dx;
    const ny = y + dy;
    if (nx >= 0 && nx < cols && ny >= 0 && ny < totalRows) {
      next = setPixel(next, nx, ny, on, cols);
    }
  }
  return next;
}

export function shiftGlyph(rows, dx, dy, cols = COLS, totalRows = rows.length) {
  const rowMask = (1 << cols) - 1;
  const out = emptyGlyph(totalRows);
  for (let y = 0; y < totalRows; y += 1) {
    const sy = y - dy;
    if (sy < 0 || sy >= totalRows) continue;
    let r = rows[sy] || 0;
    if (dx > 0) r = r >> dx;
    else if (dx < 0) r = (r << -dx) & rowMask;
    out[y] = r;
  }
  return out;
}

export function flipGlyphH(rows, cols = COLS) {
  return rows.map((r) => {
    let flipped = 0;
    for (let x = 0; x < cols; x += 1) {
      if ((r & (1 << x)) !== 0) {
        flipped |= 1 << (cols - 1 - x);
      }
    }
    return flipped;
  });
}

export function invertGlyph(rows, cols = COLS) {
  const rowMask = (1 << cols) - 1;
  return rows.map((r) => (~r) & rowMask);
}

export function resizeGlyph(rows, fromCols, fromRows, toCols, toRows) {
  if (fromCols === toCols && fromRows === toRows) return [...rows];
  let out = emptyGlyph(toRows);
  for (let y = 0; y < toRows; y += 1) {
    const sy = Math.min(fromRows - 1, Math.floor((y * fromRows) / toRows));
    for (let x = 0; x < toCols; x += 1) {
      const sx = Math.min(fromCols - 1, Math.floor((x * fromCols) / toCols));
      if (getPixel(rows, sx, sy, fromCols)) {
        out = setPixel(out, x, y, true, toCols);
      }
    }
  }
  return out;
}

export function resizeFont(font, fromCols, fromRows, toCols, toRows) {
  const out = {};
  for (const ch of LETTERS) {
    out[ch] = resizeGlyph(font?.[ch] || emptyGlyph(fromRows), fromCols, fromRows, toCols, toRows);
  }
  return out;
}

export function diffGlyphs(rowsA, rowsB, cols = COLS, totalRows = ROWS) {
  const grid = [];
  let added = 0;
  let removed = 0;
  for (let y = 0; y < totalRows; y += 1) {
    const row = [];
    for (let x = 0; x < cols; x += 1) {
      const a = getPixel(rowsA, x, y, cols);
      const b = getPixel(rowsB, x, y, cols);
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

export function getChangedLetters(fontA, fontB, totalRows = ROWS) {
  const changed = [];
  for (const ch of LETTERS) {
    const a = fontA?.[ch] || [];
    const b = fontB?.[ch] || [];
    const maxRows = Math.max(totalRows, a.length, b.length);
    let differs = false;
    for (let y = 0; y < maxRows; y += 1) {
      if ((a[y] || 0) !== (b[y] || 0)) {
        differs = true;
        break;
      }
    }
    if (differs) changed.push(ch);
  }
  return changed;
}

export function exportCompactJson(font, format = 'hex', cols = COLS, totalRows = ROWS) {
  const hexDigits = Math.max(2, Math.ceil(cols / 4));
  const out = {};
  for (const ch of LETTERS) {
    const rows = font[ch] || emptyGlyph(totalRows);
    if (format === 'int') {
      out[ch] = rows;
    } else if (format === 'bin') {
      out[ch] = rows.map((r) => r.toString(2).padStart(cols, '0'));
    } else {
      out[ch] = rows.map((r) => '0x' + r.toString(16).padStart(hexDigits, '0'));
    }
  }
  return JSON.stringify(out, null, 2);
}
