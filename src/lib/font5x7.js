export const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
export const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz'.split('');
export const DIGITS = '0123456789'.split('');
export const SYMBOLS = [' ', '.', ',', '!', '?', ':', ';', '-', '+', '/', "'", '"', '(', ')', '_'];
export const CYR_UPPER = 'АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ'.split('');
export const CYR_LOWER = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя'.split('');
export const ALL_CHARS = [...LETTERS, ...LOWERCASE, ...DIGITS, ...SYMBOLS, ...CYR_UPPER, ...CYR_LOWER];

export const CHARSET_GROUPS = [
  { id: 'upper', label: 'ABC', chars: LETTERS },
  { id: 'lower', label: 'abc', chars: LOWERCASE },
  { id: 'cyr-upper', label: 'АБВ', chars: CYR_UPPER },
  { id: 'cyr-lower', label: 'абв', chars: CYR_LOWER },
  { id: 'digits', label: '0–9', chars: DIGITS },
  { id: 'symbols', label: 'Sym', chars: SYMBOLS }
];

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
  Z: [0b11111, 0b00001, 0b00010, 0b00100, 0b01000, 0b10000, 0b11111],
  a: [0b00000, 0b00000, 0b01110, 0b00001, 0b01111, 0b10001, 0b01111],
  b: [0b10000, 0b10000, 0b11110, 0b10001, 0b10001, 0b10001, 0b11110],
  c: [0b00000, 0b00000, 0b01110, 0b10001, 0b10000, 0b10001, 0b01110],
  d: [0b00001, 0b00001, 0b01111, 0b10001, 0b10001, 0b10001, 0b01111],
  e: [0b00000, 0b00000, 0b01110, 0b10001, 0b11111, 0b10000, 0b01110],
  f: [0b00110, 0b01001, 0b01000, 0b11100, 0b01000, 0b01000, 0b01000],
  g: [0b00000, 0b01111, 0b10001, 0b01111, 0b00001, 0b10001, 0b01110],
  h: [0b10000, 0b10000, 0b11110, 0b10001, 0b10001, 0b10001, 0b10001],
  i: [0b00100, 0b00000, 0b01100, 0b00100, 0b00100, 0b00100, 0b01110],
  j: [0b00010, 0b00000, 0b00110, 0b00010, 0b00010, 0b10010, 0b01100],
  k: [0b10000, 0b10000, 0b10010, 0b10100, 0b11000, 0b10100, 0b10010],
  l: [0b01100, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b01110],
  m: [0b00000, 0b00000, 0b11010, 0b10101, 0b10101, 0b10101, 0b10001],
  n: [0b00000, 0b00000, 0b11110, 0b10001, 0b10001, 0b10001, 0b10001],
  o: [0b00000, 0b00000, 0b01110, 0b10001, 0b10001, 0b10001, 0b01110],
  p: [0b00000, 0b11110, 0b10001, 0b10001, 0b11110, 0b10000, 0b10000],
  q: [0b00000, 0b01111, 0b10001, 0b10001, 0b01111, 0b00001, 0b00001],
  r: [0b00000, 0b00000, 0b10110, 0b11001, 0b10000, 0b10000, 0b10000],
  s: [0b00000, 0b00000, 0b01111, 0b10000, 0b01110, 0b00001, 0b11110],
  t: [0b01000, 0b01000, 0b11100, 0b01000, 0b01000, 0b01001, 0b00110],
  u: [0b00000, 0b00000, 0b10001, 0b10001, 0b10001, 0b10011, 0b01101],
  v: [0b00000, 0b00000, 0b10001, 0b10001, 0b10001, 0b01010, 0b00100],
  w: [0b00000, 0b00000, 0b10001, 0b10101, 0b10101, 0b10101, 0b01010],
  x: [0b00000, 0b00000, 0b10001, 0b01010, 0b00100, 0b01010, 0b10001],
  y: [0b00000, 0b10001, 0b10001, 0b01111, 0b00001, 0b10001, 0b01110],
  z: [0b00000, 0b00000, 0b11111, 0b00010, 0b00100, 0b01000, 0b11111],
  '0': [0b01110, 0b10001, 0b10011, 0b10101, 0b11001, 0b10001, 0b01110],
  '1': [0b00100, 0b01100, 0b00100, 0b00100, 0b00100, 0b00100, 0b01110],
  '2': [0b01110, 0b10001, 0b00001, 0b00110, 0b01000, 0b10000, 0b11111],
  '3': [0b11110, 0b00001, 0b00001, 0b01110, 0b00001, 0b00001, 0b11110],
  '4': [0b00010, 0b00110, 0b01010, 0b10010, 0b11111, 0b00010, 0b00010],
  '5': [0b11111, 0b10000, 0b11110, 0b00001, 0b00001, 0b10001, 0b01110],
  '6': [0b00110, 0b01000, 0b10000, 0b11110, 0b10001, 0b10001, 0b01110],
  '7': [0b11111, 0b00001, 0b00010, 0b00100, 0b01000, 0b01000, 0b01000],
  '8': [0b01110, 0b10001, 0b10001, 0b01110, 0b10001, 0b10001, 0b01110],
  '9': [0b01110, 0b10001, 0b10001, 0b01111, 0b00001, 0b00010, 0b01100],
  '.': [0b00000, 0b00000, 0b00000, 0b00000, 0b00000, 0b01100, 0b01100],
  ',': [0b00000, 0b00000, 0b00000, 0b00000, 0b00110, 0b00110, 0b01100],
  '!': [0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b00000, 0b00100],
  '?': [0b01110, 0b10001, 0b00001, 0b00110, 0b00100, 0b00000, 0b00100],
  ':': [0b00000, 0b01100, 0b01100, 0b00000, 0b01100, 0b01100, 0b00000],
  ';': [0b00000, 0b00110, 0b00110, 0b00000, 0b00110, 0b00110, 0b01100],
  '-': [0b00000, 0b00000, 0b00000, 0b11111, 0b00000, 0b00000, 0b00000],
  '+': [0b00000, 0b00100, 0b00100, 0b11111, 0b00100, 0b00100, 0b00000],
  '/': [0b00001, 0b00010, 0b00010, 0b00100, 0b01000, 0b01000, 0b10000],
  "'": [0b00100, 0b00100, 0b01000, 0b00000, 0b00000, 0b00000, 0b00000],
  '"': [0b01010, 0b01010, 0b01010, 0b00000, 0b00000, 0b00000, 0b00000],
  '(': [0b00010, 0b00100, 0b01000, 0b01000, 0b01000, 0b00100, 0b00010],
  ')': [0b01000, 0b00100, 0b00010, 0b00010, 0b00010, 0b00100, 0b01000],
  _: [0b00000, 0b00000, 0b00000, 0b00000, 0b00000, 0b00000, 0b11111],
  ' ': [0b00000, 0b00000, 0b00000, 0b00000, 0b00000, 0b00000, 0b00000],
  А: [0b01110, 0b10001, 0b10001, 0b11111, 0b10001, 0b10001, 0b10001],
  Б: [0b11111, 0b10000, 0b10000, 0b11110, 0b10001, 0b10001, 0b11110],
  В: [0b11110, 0b10001, 0b10001, 0b11110, 0b10001, 0b10001, 0b11110],
  Г: [0b11111, 0b10000, 0b10000, 0b10000, 0b10000, 0b10000, 0b10000],
  Д: [0b01110, 0b01010, 0b01010, 0b01010, 0b01010, 0b11111, 0b10001],
  Е: [0b11111, 0b10000, 0b10000, 0b11110, 0b10000, 0b10000, 0b11111],
  Ё: [0b01010, 0b11111, 0b10000, 0b11110, 0b10000, 0b10000, 0b11111],
  Ж: [0b10101, 0b10101, 0b01110, 0b00100, 0b01110, 0b10101, 0b10101],
  З: [0b01110, 0b10001, 0b00001, 0b00110, 0b00001, 0b10001, 0b01110],
  И: [0b10001, 0b10001, 0b10011, 0b10101, 0b11001, 0b10001, 0b10001],
  Й: [0b00100, 0b10001, 0b10011, 0b10101, 0b11001, 0b10001, 0b10001],
  К: [0b10001, 0b10010, 0b10100, 0b11000, 0b10100, 0b10010, 0b10001],
  Л: [0b00111, 0b01001, 0b01001, 0b01001, 0b01001, 0b01001, 0b10001],
  М: [0b10001, 0b11011, 0b10101, 0b10101, 0b10001, 0b10001, 0b10001],
  Н: [0b10001, 0b10001, 0b10001, 0b11111, 0b10001, 0b10001, 0b10001],
  О: [0b01110, 0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b01110],
  П: [0b11111, 0b10001, 0b10001, 0b10001, 0b10001, 0b10001, 0b10001],
  Р: [0b11110, 0b10001, 0b10001, 0b11110, 0b10000, 0b10000, 0b10000],
  С: [0b01110, 0b10001, 0b10000, 0b10000, 0b10000, 0b10001, 0b01110],
  Т: [0b11111, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100, 0b00100],
  У: [0b10001, 0b10001, 0b10001, 0b01111, 0b00001, 0b10001, 0b01110],
  Ф: [0b00100, 0b01110, 0b10101, 0b10101, 0b10101, 0b01110, 0b00100],
  Х: [0b10001, 0b10001, 0b01010, 0b00100, 0b01010, 0b10001, 0b10001],
  Ц: [0b10010, 0b10010, 0b10010, 0b10010, 0b10010, 0b11111, 0b00001],
  Ч: [0b10001, 0b10001, 0b10001, 0b01111, 0b00001, 0b00001, 0b00001],
  Ш: [0b10101, 0b10101, 0b10101, 0b10101, 0b10101, 0b10101, 0b11111],
  Щ: [0b10101, 0b10101, 0b10101, 0b10101, 0b10101, 0b11111, 0b00001],
  Ъ: [0b11000, 0b01000, 0b01000, 0b01110, 0b01001, 0b01001, 0b01110],
  Ы: [0b10001, 0b10001, 0b10001, 0b11101, 0b10011, 0b10011, 0b11101],
  Ь: [0b10000, 0b10000, 0b10000, 0b11110, 0b10001, 0b10001, 0b11110],
  Э: [0b01110, 0b10001, 0b00001, 0b01111, 0b00001, 0b10001, 0b01110],
  Ю: [0b10010, 0b10101, 0b10101, 0b11101, 0b10101, 0b10101, 0b10010],
  Я: [0b01111, 0b10001, 0b10001, 0b01111, 0b00101, 0b01001, 0b10001],
  а: [0b00000, 0b00000, 0b01110, 0b00001, 0b01111, 0b10001, 0b01111],
  б: [0b01111, 0b10000, 0b10000, 0b11110, 0b10001, 0b10001, 0b01110],
  в: [0b00000, 0b00000, 0b11110, 0b10001, 0b11110, 0b10001, 0b11110],
  г: [0b00000, 0b00000, 0b11111, 0b10000, 0b10000, 0b10000, 0b10000],
  д: [0b00000, 0b00000, 0b01110, 0b01010, 0b01010, 0b11111, 0b10001],
  е: [0b00000, 0b00000, 0b01110, 0b10001, 0b11111, 0b10000, 0b01110],
  ё: [0b01010, 0b00000, 0b01110, 0b10001, 0b11111, 0b10000, 0b01110],
  ж: [0b00000, 0b00000, 0b10101, 0b01110, 0b00100, 0b01110, 0b10101],
  з: [0b00000, 0b00000, 0b11110, 0b00001, 0b00110, 0b00001, 0b11110],
  и: [0b00000, 0b00000, 0b10001, 0b10011, 0b10101, 0b11001, 0b10001],
  й: [0b01110, 0b00000, 0b10001, 0b10011, 0b10101, 0b11001, 0b10001],
  к: [0b00000, 0b00000, 0b10001, 0b10010, 0b11100, 0b10010, 0b10001],
  л: [0b00000, 0b00000, 0b00111, 0b01001, 0b01001, 0b01001, 0b10001],
  м: [0b00000, 0b00000, 0b10001, 0b11011, 0b10101, 0b10001, 0b10001],
  н: [0b00000, 0b00000, 0b10001, 0b10001, 0b11111, 0b10001, 0b10001],
  о: [0b00000, 0b00000, 0b01110, 0b10001, 0b10001, 0b10001, 0b01110],
  п: [0b00000, 0b00000, 0b11111, 0b10001, 0b10001, 0b10001, 0b10001],
  р: [0b00000, 0b11110, 0b10001, 0b10001, 0b11110, 0b10000, 0b10000],
  с: [0b00000, 0b00000, 0b01110, 0b10001, 0b10000, 0b10001, 0b01110],
  т: [0b00000, 0b00000, 0b11111, 0b00100, 0b00100, 0b00100, 0b00100],
  у: [0b00000, 0b10001, 0b10001, 0b01111, 0b00001, 0b10001, 0b01110],
  ф: [0b00000, 0b00100, 0b01110, 0b10101, 0b10101, 0b01110, 0b00100],
  х: [0b00000, 0b00000, 0b10001, 0b01010, 0b00100, 0b01010, 0b10001],
  ц: [0b00000, 0b00000, 0b10010, 0b10010, 0b10010, 0b11111, 0b00001],
  ч: [0b00000, 0b00000, 0b10001, 0b10001, 0b01111, 0b00001, 0b00001],
  ш: [0b00000, 0b00000, 0b10101, 0b10101, 0b10101, 0b10101, 0b11111],
  щ: [0b00000, 0b00000, 0b10101, 0b10101, 0b10101, 0b11111, 0b00001],
  ъ: [0b00000, 0b00000, 0b11000, 0b01000, 0b01110, 0b01001, 0b01110],
  ы: [0b00000, 0b00000, 0b10001, 0b10001, 0b11101, 0b10011, 0b11101],
  ь: [0b00000, 0b00000, 0b10000, 0b10000, 0b11110, 0b10001, 0b11110],
  э: [0b00000, 0b00000, 0b01110, 0b00001, 0b01111, 0b00001, 0b01110],
  ю: [0b00000, 0b00000, 0b10010, 0b10101, 0b11101, 0b10101, 0b10010],
  я: [0b00000, 0b00000, 0b01111, 0b10001, 0b01111, 0b00101, 0b10001]
};

export function emptyGlyph(totalRows = ROWS) {
  return Array.from({ length: totalRows }, () => 0);
}

export function cloneFont(font, totalRows = ROWS) {
  const out = {};
  for (const ch of ALL_CHARS) {
    const src = font?.[ch];
    if (Array.isArray(src)) {
      out[ch] = [...src];
    } else if (totalRows === ROWS && CLASSIC_FONT[ch]) {
      out[ch] = [...CLASSIC_FONT[ch]];
    } else {
      out[ch] = emptyGlyph(totalRows);
    }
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

  // Upscaling by a whole factor keeps every stroke the same width (no uneven 3/4px columns);
  // the scaled glyph is centered in the larger cell.
  const scale = Math.min(Math.floor(toCols / fromCols), Math.floor(toRows / fromRows));
  if (scale >= 2) {
    const offsetX = Math.floor((toCols - fromCols * scale) / 2);
    const offsetY = Math.floor((toRows - fromRows * scale) / 2);
    for (let y = 0; y < fromRows; y += 1) {
      for (let x = 0; x < fromCols; x += 1) {
        if (!getPixel(rows, x, y, fromCols)) continue;
        for (let dy = 0; dy < scale; dy += 1) {
          for (let dx = 0; dx < scale; dx += 1) {
            out = setPixel(out, offsetX + x * scale + dx, offsetY + y * scale + dy, true, toCols);
          }
        }
      }
    }
    return out;
  }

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
  for (const ch of ALL_CHARS) {
    const src = font?.[ch] || (fromRows === ROWS && CLASSIC_FONT[ch] ? CLASSIC_FONT[ch] : emptyGlyph(fromRows));
    out[ch] = resizeGlyph(src, fromCols, fromRows, toCols, toRows);
  }
  return out;
}

export function computeGlyphBounds(rows, cols = COLS) {
  let minX = cols;
  let maxX = -1;
  for (let y = 0; y < (rows?.length || 0); y += 1) {
    for (let x = 0; x < cols; x += 1) {
      if (getPixel(rows, x, y, cols)) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      }
    }
  }
  if (maxX < minX) {
    return { empty: true, minX: 0, maxX: 0, advanceWidth: Math.max(2, Math.ceil(cols * 0.45)) };
  }
  return { empty: false, minX, maxX, advanceWidth: Math.min(cols + 1, maxX + 2) };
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

export function getChangedLetters(fontA, fontB, totalRows = ROWS, chars = ALL_CHARS) {
  const changed = [];
  for (const ch of chars) {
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

export function exportCompactJson(font, format = 'hex', cols = COLS, totalRows = ROWS, chars = ALL_CHARS) {
  const hexDigits = Math.max(2, Math.ceil(cols / 4));
  const out = {};
  for (const ch of chars) {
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

/** Windows-1251 byte for a supported character (ASCII passes through; unknown → '?'). */
export function toCp1251(ch) {
  const code = ch.charCodeAt(0);
  if (code < 0x80) return code;
  if (code >= 0x410 && code <= 0x44f) return code - 0x410 + 0xc0;
  if (code === 0x401) return 0xa8;
  if (code === 0x451) return 0xb8;
  return 0x3f;
}

function hexByte(n, digits = 2) {
  return '0x' + n.toString(16).toUpperCase().padStart(digits, '0');
}

/**
 * Pack one glyph for page-addressed displays (SSD1306, SH1106, PCD8544):
 * one byte per column per 8-row page, bit 0 = top row of the page, pages in order.
 */
export function glyphToColumnBytes(rows, cols = COLS, totalRows = ROWS) {
  const pages = Math.ceil(totalRows / 8);
  const bytes = [];
  for (let page = 0; page < pages; page += 1) {
    for (let x = 0; x < cols; x += 1) {
      let byte = 0;
      for (let bit = 0; bit < 8; bit += 1) {
        const y = page * 8 + bit;
        if (y < totalRows && getPixel(rows, x, y, cols)) byte |= 1 << bit;
      }
      bytes.push(byte);
    }
  }
  return bytes;
}

/**
 * C header with the bitmap table plus lookup tables firmware needs:
 * Unicode code points, Windows-1251 bytes, advance widths, and an index helper.
 * layout: 'rows' (one integer per row, MSB = left pixel) or 'columns' (page-major bytes for SSD1306-style displays).
 */
export function exportCHeader(font, cols = COLS, totalRows = ROWS, options = {}) {
  const { layout = 'rows', symbolPrefix = 'PIXEL_FONT_LAB' } = typeof options === 'string' ? { symbolPrefix: options } : options;
  const fn = symbolPrefix.toLowerCase();
  const count = ALL_CHARS.length;
  const guard = `${symbolPrefix}_${cols}X${totalRows}_H`;
  const columnMajor = layout === 'columns';
  const bytesPerGlyph = columnMajor ? cols * Math.ceil(totalRows / 8) : totalRows;
  const cType = columnMajor || cols <= 8 ? 'uint8_t' : 'uint16_t';
  const hexDigits = columnMajor ? 2 : Math.max(2, Math.ceil(cols / 4));

  const lines = [
    `#ifndef ${guard}`,
    `#define ${guard}`,
    '',
    '#include <stdint.h>',
    '',
    columnMajor
      ? `/* Column-major, page-addressed: ${Math.ceil(totalRows / 8)} page(s) x ${cols} column bytes per glyph, bit 0 = top row of each page. */`
      : `/* Row-major: ${totalRows} rows per glyph, MSB of the ${cols}-bit value = leftmost pixel. */`,
    `#define ${symbolPrefix}_COLS ${cols}`,
    `#define ${symbolPrefix}_ROWS ${totalRows}`,
    `#define ${symbolPrefix}_COUNT ${count}`,
    `#define ${symbolPrefix}_BYTES_PER_GLYPH ${bytesPerGlyph}`,
    '',
    `static const ${cType} ${symbolPrefix}_GLYPHS[${count}][${bytesPerGlyph}] = {`
  ];

  for (const ch of ALL_CHARS) {
    const rows = font[ch] || emptyGlyph(totalRows);
    const values = columnMajor ? glyphToColumnBytes(rows, cols, totalRows) : rows;
    const list = values.map((v) => hexByte(v, hexDigits)).join(', ');
    const label = ch === ' ' ? 'space' : ch === '\\' ? 'backslash' : ch;
    lines.push(`  { ${list} }, // '${label}' U+${ch.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')}`);
  }
  lines.push('};', '');

  const chunked = (items, perLine) => {
    const out = [];
    for (let k = 0; k < items.length; k += perLine) out.push('  ' + items.slice(k, k + perLine).join(', ') + ',');
    return out;
  };

  lines.push(`/* Unicode code point of each glyph, same order as ${symbolPrefix}_GLYPHS. */`);
  lines.push(`static const uint16_t ${symbolPrefix}_CODEPOINTS[${count}] = {`);
  lines.push(...chunked(ALL_CHARS.map((ch) => hexByte(ch.charCodeAt(0), 4)), 12));
  lines.push('};', '');

  lines.push('/* Windows-1251 byte of each glyph, for 8-bit LCD / firmware text. */');
  lines.push(`static const uint8_t ${symbolPrefix}_CP1251[${count}] = {`);
  lines.push(...chunked(ALL_CHARS.map((ch) => hexByte(toCp1251(ch))), 16));
  lines.push('};', '');

  lines.push('/* Advance width in pixels (glyph ink + 1px spacing) for proportional rendering. */');
  lines.push(`static const uint8_t ${symbolPrefix}_WIDTHS[${count}] = {`);
  lines.push(...chunked(ALL_CHARS.map((ch) => String(computeGlyphBounds(font[ch] || emptyGlyph(totalRows), cols).advanceWidth)), 24));
  lines.push('};', '');

  lines.push('/* Glyph index for a Unicode code point, or -1 if the font has no such glyph. */');
  lines.push(`static inline int ${fn}_index(uint16_t codepoint) {`);
  lines.push(`  for (int i = 0; i < ${symbolPrefix}_COUNT; i++) {`);
  lines.push(`    if (${symbolPrefix}_CODEPOINTS[i] == codepoint) return i;`);
  lines.push('  }');
  lines.push('  return -1;');
  lines.push('}', '');

  lines.push('/* Glyph index for a Windows-1251 byte, or -1. */');
  lines.push(`static inline int ${fn}_index_cp1251(uint8_t byte) {`);
  lines.push(`  for (int i = 0; i < ${symbolPrefix}_COUNT; i++) {`);
  lines.push(`    if (${symbolPrefix}_CP1251[i] == byte) return i;`);
  lines.push('  }');
  lines.push('  return -1;');
  lines.push('}', '');

  lines.push(`#endif // ${guard}`);
  return lines.join('\n');
}

export function exportBdf(font, cols = COLS, totalRows = ROWS, fontName = 'PixelFontLab', proportional = false) {
  const lines = [
    'STARTFONT 2.1',
    `FONT -PixelFontLab-${fontName}-Medium-R-Normal--${totalRows}-${totalRows * 10}-75-75-C-${cols * 10}-ISO10646-1`,
    `SIZE ${totalRows} 75 75`,
    `FONTBOUNDINGBOX ${cols} ${totalRows} 0 0`,
    'STARTPROPERTIES 2',
    `FONT_ASCENT ${totalRows}`,
    'FONT_DESCENT 0',
    'ENDPROPERTIES',
    `CHARS ${ALL_CHARS.length}`
  ];

  const byteAlignedDigits = Math.ceil(cols / 8) * 2;
  const shiftRightToByte = Math.ceil(cols / 8) * 8 - cols;

  for (const ch of ALL_CHARS) {
    const rows = font[ch] || emptyGlyph(totalRows);
    const code = ch.charCodeAt(0);
    const adv = proportional ? computeGlyphBounds(rows, cols).advanceWidth : cols;
    lines.push(`STARTCHAR U+${code.toString(16).toUpperCase().padStart(4, '0')}`);
    lines.push(`ENCODING ${code}`);
    lines.push(`SWIDTH ${Math.round((adv / totalRows) * 1000)} 0`);
    lines.push(`DWIDTH ${adv} 0`);
    lines.push(`BBX ${cols} ${totalRows} 0 0`);
    lines.push('BITMAP');
    for (let y = 0; y < totalRows; y += 1) {
      const shifted = (rows[y] || 0) << shiftRightToByte;
      lines.push(shifted.toString(16).toUpperCase().padStart(byteAlignedDigits, '0'));
    }
    lines.push('ENDCHAR');
  }

  lines.push('ENDFONT');
  return lines.join('\n');
}

export function exportSvgSheet(font, cols = COLS, totalRows = ROWS, proportional = false) {
  const perRow = 13;
  const cellW = cols + 3;
  const cellH = totalRows + 3;
  const totalGridRows = Math.ceil(ALL_CHARS.length / perRow);
  const svgW = perRow * cellW + 2;
  const svgH = totalGridRows * cellH + 2;

  const groups = ALL_CHARS.map((ch, idx) => {
    const gx = (idx % perRow) * cellW + 2;
    const gy = Math.floor(idx / perRow) * cellH + 2;
    const rows = font[ch] || emptyGlyph(totalRows);
    const adv = proportional ? computeGlyphBounds(rows, cols).advanceWidth : cols;
    let d = '';
    for (let y = 0; y < totalRows; y += 1) {
      for (let x = 0; x < cols; x += 1) {
        if (getPixel(rows, x, y, cols)) {
          d += `M${gx + x},${gy + y}h1v1h-1z`;
        }
      }
    }
    const safeChar = ch.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    return `  <g id="char-${ch.charCodeAt(0)}" data-char="${safeChar}" data-advance="${adv}">\n    <path d="${d || 'M0,0'}" />\n  </g>`;
  });

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${svgW} ${svgH}" fill="currentColor">`,
    ...groups,
    '</svg>'
  ].join('\n');
}
