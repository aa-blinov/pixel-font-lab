<script>
  import { Badge, Button, SegmentedControl, SelectField, TextField, Toaster, toast } from '@monos/ui';
  import {
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    ArrowUp,
    Check,
    Copy,
    Download,
    GitCompare,
    HelpCircle,
    Upload,
    Moon,
    Plus,
    Sun,
    Trash2
  } from 'lucide-svelte';
  import { tick } from 'svelte';
  import GlyphPreview from './lib/GlyphPreview.svelte';
  import Toggle from './lib/Toggle.svelte';
  import {
    ALL_CHARS,
    BRUSH_PRESETS,
    CHARSET_GROUPS,
    CLASSIC_FONT,
    COLS,
    GRID_PRESETS,
    ROWS,
    charsForGroups,
    cloneFont,
    createCalligraphicPreset,
    exportProject,
    parseFontImport,
    sanitizeSymbolPrefix,
    diffGlyphs,
    emptyGlyph,
    exportBdf,
    exportCHeader,
    exportCompactJson,
    exportSvgSheet,
    flipGlyphH,
    getChangedLetters,
    getPixel,
    invertGlyph,
    paintBrush,
    resizeFont,
    resizeGlyph,
    shiftGlyph
  } from './lib/font5x7.js';

  const MODE_KEY = 'pixel-font-lab:mode';
  const SNAPSHOTS_KEY = 'pixel-font-lab:snapshots';
  const DRAFT_KEY = 'pixel-font-lab:draft';

  function loadInitialDraft() {
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      const preset = GRID_PRESETS.find((g) => g.cols === parsed?.cols && g.rows === parsed?.rows);
      if (!preset || !parsed.font || typeof parsed.font !== 'object') return null;
      const others = {};
      for (const g of GRID_PRESETS) {
        const key = `${g.cols}x${g.rows}`;
        if (parsed.others?.[key] && typeof parsed.others[key] === 'object') others[key] = cloneFont(parsed.others[key], g.rows);
      }
      return { cols: preset.cols, rows: preset.rows, font: cloneFont(parsed.font, preset.rows), others };
    } catch {
      return null;
    }
  }

  function loadInitialMode() {
    try {
      const saved = localStorage.getItem(MODE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'dark';
  }

  function loadInitialSnapshots() {
    try {
      const raw = localStorage.getItem(SNAPSHOTS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length >= 2) {
          return parsed.map((s) => ({
            ...s,
            cols: s.cols || COLS,
            rows: s.rows || ROWS,
            font: cloneFont(s.font, s.rows || ROWS)
          }));
        }
      }
    } catch {
      // Ignore storage errors
    }
    return [
      { id: 'classic', name: 'Classic 5x7', cols: 5, rows: 7, font: cloneFont(CLASSIC_FONT, 7), builtIn: true },
      { id: 'calligraphic', name: 'Serif / Calligraphic', cols: 5, rows: 7, font: createCalligraphicPreset(), builtIn: true }
    ];
  }

  let mode = loadInitialMode();
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-mode', mode);
  }

  let snapshots = loadInitialSnapshots();
  const initialDraft = loadInitialDraft();
  let gridCols = initialDraft?.cols || snapshots[1]?.cols || COLS;
  let gridRows = initialDraft?.rows || snapshots[1]?.rows || ROWS;
  let workingFont = initialDraft?.font || cloneFont(snapshots[1]?.font || CLASSIC_FONT, gridRows);
  // Per-resolution copies so switching grids and back never resamples the original artwork
  let fontsByGrid = initialDraft?.others || {};
  let storageWarned = false;
  let draftSaveTimer = null;

  // Keyboard focus position inside the pixel editor (roving tabindex)
  let focusX = 0;
  let focusY = 0;
  let pixelGridEl;
  let zoomed = false;
  let showKeys = false;
  // Zoom only helps on touch or narrow screens; on a desktop the large grids already fit
  const zoomQuery = typeof window !== 'undefined' ? window.matchMedia('(pointer: coarse), (max-width: 640px)') : null;
  const phoneQuery = typeof window !== 'undefined' ? window.matchMedia('(max-width: 640px)') : null;
  let zoomUseful = zoomQuery?.matches ?? false;
  let isPhone = phoneQuery?.matches ?? false;
  zoomQuery?.addEventListener('change', (e) => (zoomUseful = e.matches));
  phoneQuery?.addEventListener('change', (e) => (isPhone = e.matches));
  let helpHeadingEl;
  let importInputEl;
  let exportGroups = CHARSET_GROUPS.map((g) => g.id);
  let symbolPrefixInput = 'PIXEL_FONT_LAB';

  const CONCEPTS = [
    ['Onion skin', 'Faint orange dots show where Base (A) has pixels, so you can trace or compare while painting.'],
    ['Base (A) / Target (B)', 'Compare compares A against B. B is usually your live draft; A is a saved snapshot, rescaled if its grid differs.'],
    ['Dot on a grid size', 'You already have a version of the font at that size. Switching back restores it exactly.'],
    ['Nibs', 'Brush shapes: 1px, flat or slanted calligraphy nibs, and a 2×2 block.'],
    ['Spacing', 'Monospace gives every glyph the full cell width; Proportional trims each glyph to its ink + 1px.'],
    ['Byte layout (C)', 'Rows: one integer per row, MSB = left pixel. SSD1306 cols: one byte per column per 8-row page, bit 0 = top.'],
    ['Import / Backup', 'Import reads Pixel Font Lab JSON, BDF fonts and project backups. Backup saves the draft, every grid version and your snapshots.']
  ];
  let cLayout = 'rows';
  const spacingOptions = [
    { value: 'mono', label: 'Monospace' },
    { value: 'proportional', label: 'Proportional' }
  ];

  const cLayoutOptions = [
    { value: 'rows', label: 'Rows' },
    { value: 'columns', label: 'SSD1306 cols' }
  ];

  const SHORTCUTS = [
    ['Type a character', 'Jump to its glyph (Latin, Cyrillic, digits, symbols)'],
    ['[  /  ]', 'Previous / next glyph in the tab'],
    ['Arrow keys', 'Move focus inside the pixel grid'],
    ['Enter / Space', 'Toggle the focused pixel'],
    ['Shift + arrows', 'Move the whole glyph'],
    ['Delete / Backspace', 'Clear the glyph (when the grid has focus)'],
    ['Cmd/Ctrl + Z', 'Undo'],
    ['Cmd/Ctrl + Shift + Z', 'Redo'],
    ['Esc', 'Close help']
  ];

  function glyphIsEmpty(rows) {
    return !rows || rows.every((r) => !r);
  }

  function glyphName(ch) {
    return ch === ' ' ? 'space' : ch;
  }
  let activeCharsetId = 'upper';
  let activeChar = 'A';
  let previewText = 'Hello, Привет! 0123';
  let exportFormat = 'hex';
  let newSnapshotName = '';
  let compareAId = snapshots[0]?.id || 'classic';
  let compareBId = '__working__';
  let copied = false;

  // Drawing tools & UX state
  let activeBrush = '1px';
  let showOnionSkin = true;
  let spacing = 'proportional';
  $: proportionalPreview = spacing === 'proportional';
  let clipboardGlyph = null;
  let undoStack = [];
  let redoStack = [];
  let strokeSnapshotTaken = false;

  // Pointer drag state for smooth pixel painting
  let isPainting = false;
  let paintValue = true;

  const formatOptions = [
    { value: 'hex', label: 'Hex' },
    { value: 'int', label: 'Int' },
    { value: 'bin', label: 'Bin' },
    { value: 'c', label: 'C .h' },
    { value: 'bdf', label: 'BDF' },
    { value: 'svg', label: 'SVG' }
  ];

  $: activePresetId = GRID_PRESETS.find((p) => p.cols === gridCols && p.rows === gridRows)?.id || '5x7';
  $: activeCharset = CHARSET_GROUPS.find((g) => g.id === activeCharsetId) || CHARSET_GROUPS[0];
  $: activeRows = workingFont[activeChar] || emptyGlyph(gridRows);
  $: scheduleDraftSave(workingFont, gridCols, gridRows, fontsByGrid);
  $: savedGridKeys = new Set([...Object.keys(fontsByGrid), `${gridCols}x${gridRows}`]);
  $: canZoom = gridCols > 8 && zoomUseful;
  $: if (!canZoom) zoomed = false;
  $: if (focusX >= gridCols) focusX = gridCols - 1;
  $: if (focusY >= gridRows) focusY = gridRows - 1;

  $: exportChars = charsForGroups(exportGroups);
  $: missingChars = [...new Set(Array.from(previewText || ''))].filter((c) => c !== ' ' && !ALL_CHARS.includes(c));
  $: symbolPrefix = sanitizeSymbolPrefix(symbolPrefixInput);
  $: exportOutput =
    exportFormat === 'c'
      ? exportCHeader(workingFont, gridCols, gridRows, { layout: cLayout, chars: exportChars, symbolPrefix })
      : exportFormat === 'bdf'
        ? exportBdf(workingFont, gridCols, gridRows, 'PixelFontLab', proportionalPreview, exportChars)
        : exportFormat === 'svg'
          ? exportSvgSheet(workingFont, gridCols, gridRows, proportionalPreview, exportChars)
          : exportCompactJson(workingFont, exportFormat, gridCols, gridRows, exportChars);

  function toggleExportGroup(id) {
    if (exportGroups.includes(id)) {
      if (exportGroups.length === 1) return;
      exportGroups = exportGroups.filter((g) => g !== id);
    } else {
      exportGroups = CHARSET_GROUPS.map((g) => g.id).filter((g) => g === id || exportGroups.includes(g));
    }
  }

  async function toggleHelp() {
    showKeys = !showKeys;
    if (showKeys) {
      await tick();
      helpHeadingEl?.focus();
    }
  }

  function downloadText(text, fileName, mime) {
    const blob = new Blob([text], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
  }

  function downloadBackup() {
    const others = { ...fontsByGrid, [gridKey(gridCols, gridRows)]: workingFont };
    downloadText(exportProject({ cols: gridCols, rows: gridRows, font: workingFont, others, snapshots }), 'pixel-font-lab-project.json', 'application/json');
    toast({ title: 'Project backup downloaded', description: 'Draft, every grid version and your snapshots.', duration: 2000 });
  }

  async function handleImportFile(event) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = '';
    if (!file) return;
    let result;
    try {
      result = parseFontImport(await file.text(), file.name);
    } catch (err) {
      toast({ title: `Couldn't import ${file.name}`, description: err.message, tone: 'danger', duration: 6000 });
      return;
    }
    pushHistory();
    const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
    const extra = result.skipped ? `, ${plural(result.skipped, 'unsupported character')} skipped` : '';
    const partial = result.kind === 'glyphs' && result.present.length < ALL_CHARS.length;
    if (partial && result.cols === gridCols && result.rows === gridRows) {
      // A partial font at the current size updates only the glyphs it contains
      const merged = { ...workingFont };
      for (const ch of result.present) merged[ch] = result.font[ch];
      workingFont = merged;
      toast({ title: `Merged ${plural(result.count, 'glyph')} into your draft`, description: `From ${file.name}${extra}. Undo reverts it.`, tone: 'success', duration: 3000 });
      return;
    }
    const prevKey = gridKey(gridCols, gridRows);
    const prevFont = cloneFont(workingFont, gridRows);
    gridCols = result.cols;
    gridRows = result.rows;
    workingFont = result.font;
    if (result.kind === 'project') {
      fontsByGrid = result.others;
      const stamp = Date.now();
      const added = result.snapshots.map((sn, i) => ({ ...sn, id: `snap_${stamp}_${i}`, builtIn: false }));
      if (added.length) persistSnapshots([...snapshots, ...added]);
      toast({ title: `Imported project from ${file.name}`, description: `${plural(added.length, 'snapshot')} added. Undo restores your previous draft.`, tone: 'success', duration: 3000 });
    } else {
      const { [gridKey(result.cols, result.rows)]: _replaced, ...rest } = { ...fontsByGrid, [prevKey]: prevFont };
      fontsByGrid = rest;
      toast({ title: `Imported ${plural(result.count, 'glyph')} (${result.cols}×${result.rows})`, description: `From ${file.name}${extra}. Undo restores your previous draft.`, tone: 'success', duration: 3000 });
    }
  }

  $: compareOptions = [
    { value: '__working__', label: `Working Draft (live, ${gridCols}×${gridRows})` },
    ...snapshots.map((s) => ({ value: s.id, label: `${s.name} (${s.cols || 5}×${s.rows || 7})` }))
  ];

  function resolveSnapshot(id, allSnapshots, draftFont, draftCols, draftRows) {
    if (id === '__working__') {
      return { name: 'Working Draft', cols: draftCols, rows: draftRows, font: draftFont };
    }
    const found = allSnapshots.find((s) => s.id === id);
    if (found) {
      return {
        name: found.name,
        cols: found.cols || COLS,
        rows: found.rows || ROWS,
        font: found.font
      };
    }
    return { name: 'Classic', cols: COLS, rows: ROWS, font: CLASSIC_FONT };
  }

  // Pass every dependency explicitly so Svelte recomputes the compare as you paint
  $: snapA = resolveSnapshot(compareAId, snapshots, workingFont, gridCols, gridRows);
  $: snapB = resolveSnapshot(compareBId, snapshots, workingFont, gridCols, gridRows);
  // A is rescaled to B's size (and to the editor's size for onion skin), so compare works across grids
  $: snapAcmp = scaleSnapshot(snapA, snapB.cols, snapB.rows);
  $: changedLetters = getChangedLetters(snapAcmp.font, snapB.font, snapB.rows);
  $: activeDiff = diffGlyphs(snapAcmp.font[activeChar] || [], snapB.font[activeChar] || [], snapB.cols, snapB.rows);
  $: onionSnap = scaleSnapshot(snapA, gridCols, gridRows);
  $: onionRows = showOnionSkin ? onionSnap.font[activeChar] || [] : null;

  function scaleSnapshot(snap, cols, rows) {
    if (snap.cols === cols && snap.rows === rows) return snap;
    return { ...snap, cols, rows, rescaled: true, font: resizeFont(snap.font, snap.cols, snap.rows, cols, rows) };
  }

  function cellSizeClass(cols, rows) {
    if (cols <= 5 && rows <= 7) return 'h-9 w-9 sm:h-10 sm:w-10';
    if (cols <= 8 && rows <= 12) return 'h-6 w-6 sm:h-7 sm:w-7';
    return 'aspect-square w-full';
  }

  function diffCellSizeClass(cols) {
    if (cols <= 5) return 'h-4 w-4';
    if (cols <= 8) return 'h-3 w-3';
    if (cols <= 12) return 'h-2.5 w-2.5';
    return 'h-2 w-2';
  }

  // History entries capture the per-grid copies too, so undo can bring back anything a load or switch replaced
  function historyEntry() {
    return { font: cloneFont(workingFont, gridRows), cols: gridCols, rows: gridRows, others: fontsByGrid };
  }

  function restoreEntry(entry) {
    gridCols = entry.cols;
    gridRows = entry.rows;
    workingFont = cloneFont(entry.font, entry.rows);
    fontsByGrid = entry.others || {};
  }

  function pushHistory() {
    undoStack = [...undoStack.slice(-49), historyEntry()];
    redoStack = [];
  }

  function undo() {
    if (undoStack.length === 0) return;
    const prev = undoStack[undoStack.length - 1];
    undoStack = undoStack.slice(0, -1);
    redoStack = [...redoStack, historyEntry()];
    restoreEntry(prev);
  }

  function redo() {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    redoStack = redoStack.slice(0, -1);
    undoStack = [...undoStack, historyEntry()];
    restoreEntry(next);
  }

  function warnStorage() {
    if (storageWarned) return;
    storageWarned = true;
    toast({
      title: 'Browser storage is full or blocked',
      description: 'Changes are not being saved. Export your font or free space.',
      tone: 'danger',
      duration: 0
    });
  }

  function gridKey(cols, rows) {
    return `${cols}x${rows}`;
  }

  function switchGridPreset(preset) {
    if (preset.cols === gridCols && preset.rows === gridRows) return;
    pushHistory();
    const cached = fontsByGrid[gridKey(preset.cols, preset.rows)];
    fontsByGrid = { ...fontsByGrid, [gridKey(gridCols, gridRows)]: cloneFont(workingFont, gridRows) };
    if (cached) {
      workingFont = cloneFont(cached, preset.rows);
      toast({ title: `Back to your ${preset.label} version`, duration: 1600 });
    } else {
      const fromLabel = `${gridCols}×${gridRows}`;
      workingFont = resizeFont(workingFont, gridCols, gridRows, preset.cols, preset.rows);
      toast({ title: `Rescaled from ${fromLabel} to ${preset.label}`, description: `Your ${fromLabel} version is kept; switch back anytime.`, duration: 2400 });
    }
    gridCols = preset.cols;
    gridRows = preset.rows;
  }

  function scheduleDraftSave(font, cols, rows, others) {
    if (typeof window === 'undefined') return;
    clearTimeout(draftSaveTimer);
    draftSaveTimer = setTimeout(() => {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ cols, rows, font, others }));
        storageWarned = false;
      } catch {
        warnStorage();
      }
    }, 300);
  }

  function jumpToChar(ch) {
    const group = CHARSET_GROUPS.find((g) => g.chars.includes(ch));
    if (group) activeCharsetId = group.id;
    activeChar = ch;
  }

  function selectCharsetGroup(group) {
    activeCharsetId = group.id;
    if (!group.chars.includes(activeChar)) {
      activeChar = group.chars[0];
    }
  }

  function persistSnapshots(next) {
    snapshots = next;
    try {
      localStorage.setItem(SNAPSHOTS_KEY, JSON.stringify(next));
    } catch {
      warnStorage();
    }
  }

  function toggleMode() {
    mode = mode === 'light' ? 'dark' : 'light';
    // Switch every colour at once instead of letting each element's transition fade through mixed states
    const root = document.documentElement;
    root.classList.add('theme-switching');
    root.setAttribute('data-mode', mode);
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-switching')));
    try {
      localStorage.setItem(MODE_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  }

  function startPaint(x, y) {
    const current = getPixel(activeRows, x, y, gridCols);
    paintValue = !current;
    isPainting = true;
    if (!strokeSnapshotTaken) {
      pushHistory();
      strokeSnapshotTaken = true;
    }
    workingFont = {
      ...workingFont,
      [activeChar]: paintBrush(activeRows, x, y, paintValue, activeBrush, gridCols, gridRows)
    };
  }

  function continuePaint(x, y) {
    if (!isPainting) return;
    workingFont = {
      ...workingFont,
      [activeChar]: paintBrush(workingFont[activeChar], x, y, paintValue, activeBrush, gridCols, gridRows)
    };
  }

  function togglePixel(x, y) {
    pushHistory();
    const value = !getPixel(activeRows, x, y, gridCols);
    workingFont = {
      ...workingFont,
      [activeChar]: paintBrush(activeRows, x, y, value, activeBrush, gridCols, gridRows)
    };
  }

  function handlePixelKeydown(event, x, y) {
    const moves = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
    if (moves[event.key]) {
      event.preventDefault();
      event.stopPropagation();
      const [dx, dy] = moves[event.key];
      focusX = Math.min(gridCols - 1, Math.max(0, x + dx));
      focusY = Math.min(gridRows - 1, Math.max(0, y + dy));
      pixelGridEl?.querySelector(`[data-px="${focusX},${focusY}"]`)?.focus();
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      togglePixel(x, y);
    }
  }

  // Touch pointers stay captured by the first cell, so pointerenter never fires on the others;
  // find the cell under the finger instead.
  function handleGridPointerMove(event) {
    if (!isPainting || event.pointerType === 'mouse') return;
    const el = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-px]');
    if (!el) return;
    const [x, y] = el.dataset.px.split(',').map(Number);
    continuePaint(x, y);
  }

  function stopPaint() {
    isPainting = false;
    strokeSnapshotTaken = false;
  }

  function updateActiveRows(nextRows) {
    pushHistory();
    workingFont = { ...workingFont, [activeChar]: nextRows };
  }

  function copyGlyph() {
    clipboardGlyph = { rows: [...activeRows], cols: gridCols, height: gridRows };
    toast({ title: `Copied '${activeChar}' glyph`, duration: 1300 });
  }

  function pasteGlyph() {
    if (!clipboardGlyph) return;
    const { rows, cols, height } = clipboardGlyph;
    const fits = cols === gridCols && height === gridRows;
    updateActiveRows(fits ? [...rows] : resizeGlyph(rows, cols, height, gridCols, gridRows));
    toast({ title: fits ? `Pasted into '${glyphName(activeChar)}'` : `Pasted and rescaled ${cols}×${height} → ${gridCols}×${gridRows}`, duration: 1500 });
  }

  function resetActiveGlyph() {
    const classic = CLASSIC_FONT[activeChar] || emptyGlyph(ROWS);
    const scaled =
      gridCols === COLS && gridRows === ROWS
        ? [...classic]
        : resizeFont({ [activeChar]: classic }, COLS, ROWS, gridCols, gridRows)[activeChar];
    updateActiveRows(scaled);
  }

  function saveSnapshot() {
    const trimmed = newSnapshotName.trim() || `v${snapshots.length + 1}`;
    const id = `snap_${Date.now()}`;
    const next = [
      ...snapshots,
      { id, name: trimmed, cols: gridCols, rows: gridRows, font: cloneFont(workingFont, gridRows), builtIn: false }
    ];
    persistSnapshots(next);
    // Compare the live draft against what was just saved
    compareAId = id;
    compareBId = '__working__';
    newSnapshotName = '';
    toast({ title: `Saved "${trimmed}"`, tone: 'success', duration: 1600 });
  }

  function loadSnapshot(snap) {
    pushHistory();
    const prevCols = gridCols;
    const prevRows = gridRows;
    const prevFont = cloneFont(workingFont, gridRows);
    gridCols = snap.cols || COLS;
    gridRows = snap.rows || ROWS;
    workingFont = cloneFont(snap.font, gridRows);
    // Keep the previous draft as the version for its own grid size; the loaded font takes over its size
    const { [gridKey(gridCols, gridRows)]: _replaced, ...rest } = { ...fontsByGrid, [gridKey(prevCols, prevRows)]: prevFont };
    fontsByGrid = rest;
    toast({ title: `Loaded "${snap.name}" (${gridCols}×${gridRows})`, description: 'Undo restores your previous draft.', duration: 2400 });
  }

  function deleteSnapshot(id) {
    const target = snapshots.find((s) => s.id === id);
    if (target && !window.confirm(`Delete snapshot "${target.name}"? This cannot be undone.`)) return;
    const next = snapshots.filter((s) => s.id !== id);
    persistSnapshots(next);
    if (compareAId === id) compareAId = next[0]?.id || '__working__';
    if (compareBId === id) compareBId = '__working__';
  }

  async function copyExport() {
    try {
      await navigator.clipboard.writeText(exportOutput);
      copied = true;
      setTimeout(() => {
        copied = false;
      }, 1500);
      toast({ title: `${exportFormat.toUpperCase()} copied`, duration: 1600 });
    } catch {
      toast({ title: 'Clipboard blocked', tone: 'danger', duration: 2000 });
    }
  }

  function downloadExport() {
    const ext = exportFormat === 'c' ? 'h' : exportFormat === 'bdf' ? 'bdf' : exportFormat === 'svg' ? 'svg' : 'json';
    const mime = exportFormat === 'svg' ? 'image/svg+xml' : exportFormat === 'c' || exportFormat === 'bdf' ? 'text/plain' : 'application/json';
    downloadText(exportOutput, `${symbolPrefix.toLowerCase().replace(/_/g, '-')}-${gridCols}x${gridRows}.${ext}`, mime);
    toast({ title: `Downloaded .${ext}`, duration: 1500 });
  }

  function handleKeydown(event) {
    if (event.key === 'Escape' && showKeys) {
      showKeys = false;
      return;
    }
    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'z') {
      event.preventDefault();
      if (event.shiftKey) redo();
      else undo();
      return;
    }

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'y') {
      event.preventDefault();
      redo();
      return;
    }

    if (event.metaKey || event.ctrlKey) return;

    const shiftMoves = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (event.shiftKey && !event.altKey && shiftMoves[event.key]) {
      event.preventDefault();
      const [dx, dy] = shiftMoves[event.key];
      updateActiveRows(shiftGlyph(activeRows, dx, dy, gridCols, gridRows));
      return;
    }

    const inGrid = event.target === document.body || !!event.target?.closest?.('[data-px]');
    if ((event.key === 'Delete' || event.key === 'Backspace') && inGrid) {
      event.preventDefault();
      updateActiveRows(emptyGlyph(gridRows));
      return;
    }

    // Type any supported character to jump straight to its glyph
    if (!event.altKey && event.key !== ' ' && event.key !== '[' && event.key !== ']' && ALL_CHARS.includes(event.key)) {
      event.preventDefault();
      jumpToChar(event.key);
      return;
    }

    if (event.key === '[' || (event.altKey && event.key === 'ArrowLeft')) {
      event.preventDefault();
      const chars = activeCharset.chars;
      const idx = chars.indexOf(activeChar);
      activeChar = chars[(idx - 1 + chars.length) % chars.length];
    } else if (event.key === ']' || (event.altKey && event.key === 'ArrowRight')) {
      event.preventDefault();
      const chars = activeCharset.chars;
      const idx = chars.indexOf(activeChar);
      activeChar = chars[(idx + 1) % chars.length];
    }
  }
</script>

<svelte:window on:pointerup={stopPaint} on:pointercancel={stopPaint} on:keydown={handleKeydown} />

<div class="flex min-h-screen flex-col bg-canvas font-mono text-ink">
  <header class="border-b border-line bg-canvas px-3 py-2.5 sm:px-5">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
      <div class="flex min-w-0 items-center gap-2.5">
        <span class="text-sm font-semibold text-ink sm:text-base">pixel-font-lab</span>
        <span class="hidden text-xs text-ink-faint md:inline">│ Bitmap &amp; Calligraphy Font Workbench</span>
      </div>

      <div class="flex items-center">
        <Button
          variant="secondary"
          size="sm"
          class="px-2"
          on:click={toggleHelp}
          aria-expanded={showKeys}
          aria-controls="shortcut-panel"
          title="Help and keyboard shortcuts"
        >
          <HelpCircle class="h-3.5 w-3.5" />
          <span>Help</span>
        </Button>
        <Button variant="secondary" size="sm" class="px-2" on:click={toggleMode} aria-label="Toggle color mode" title="Toggle light / dark">
          {#if mode === 'light'}
            <Moon class="h-3.5 w-3.5" />
          {:else}
            <Sun class="h-3.5 w-3.5" />
          {/if}
        </Button>
      </div>
    </div>
    {#if showKeys}
      <div id="shortcut-panel" class="mx-auto mt-2.5 grid max-w-6xl grid-cols-1 gap-x-10 gap-y-4 border-t border-line pt-3 lg:grid-cols-2">
        <section aria-labelledby="help-concepts">
          <h2 id="help-concepts" tabindex="-1" bind:this={helpHeadingEl} class="mb-2 text-xs font-semibold uppercase tracking-wider text-ink">How it works</h2>
          <dl class="space-y-2 text-xs">
            {#each CONCEPTS as [term, meaning]}
              <div>
                <dt class="font-semibold text-ink">{term}</dt>
                <dd class="text-ink-soft">{meaning}</dd>
              </div>
            {/each}
          </dl>
        </section>
        <section aria-labelledby="help-keys">
          <h2 id="help-keys" class="mb-2 text-xs font-semibold uppercase tracking-wider text-ink">Keyboard</h2>
          <dl class="space-y-1.5 text-xs">
            {#each SHORTCUTS as [keys, action]}
              <div class="flex items-baseline gap-3">
                <dt class="w-40 shrink-0 font-semibold text-ink">{keys}</dt>
                <dd class="text-ink-soft">{action}</dd>
              </div>
            {/each}
          </dl>
        </section>
      </div>
    {/if}
  </header>

  <main class="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-4 px-3 py-4 sm:px-5 lg:grid-cols-[380px_minmax(0,1fr)] lg:items-start">
    <!-- Left Column: Glyph Painter + Brushes + Resolution + Full Charset Picker -->
    <section class="space-y-4">
      <div class="rounded-ui border border-line bg-surface p-3.5">
        <div class="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-xs font-semibold uppercase tracking-wider text-ink">
            Glyph '<span class="normal-case">{glyphName(activeChar)}</span>' ({gridCols}×{gridRows})
          </h2>
          <div class="flex items-center gap-1.5">
          {#if canZoom}
            <Toggle pressed={zoomed} on:click={() => (zoomed = !zoomed)} title="Bigger cells: swipe to scroll, tap to toggle a pixel">Zoom</Toggle>
          {/if}
          <Toggle pressed={showOnionSkin} on:click={() => (showOnionSkin = !showOnionSkin)} title="Show Base (A) as faint dots inside the editor">Onion skin</Toggle>
          </div>
        </div>

        <!-- Grid Size Switcher -->
        <div class="mb-2.5 grid grid-cols-4 gap-1">
          {#each GRID_PRESETS as preset}
            <button
              type="button"
              on:click={() => switchGridPreset(preset)}
              aria-pressed={activePresetId === preset.id}
              class="rounded-ui border px-1.5 py-1 text-center transition-colors duration-fast {activePresetId === preset.id
                ? 'border-ink bg-canvas text-ink'
                : 'border-line text-ink-soft hover:border-ink-soft hover:text-ink'}"
            >
              <div class="flex items-center justify-center gap-1 text-[11px] font-semibold">
                {preset.label}
                {#if savedGridKeys.has(`${preset.cols}x${preset.rows}`) && activePresetId !== preset.id}
                  <span class="h-1.5 w-1.5 rounded-full bg-ink-soft" title="You have a version at this size"></span>
                {/if}
              </div>
              <div class="text-[11px] text-ink-faint">{preset.tag}</div>
            </button>
          {/each}
        </div>

        <!-- Calligraphic Brush / Nib Selector -->
        <div class="mb-3 flex flex-wrap items-center gap-1">
          <span class="mr-1 text-[11px] uppercase tracking-wider text-ink-faint">Nib:</span>
          {#each BRUSH_PRESETS as brush}
            <button
              type="button"
              on:click={() => (activeBrush = brush.id)}
              aria-pressed={activeBrush === brush.id}
              class="rounded-ui border px-2 py-0.5 max-sm:py-2 text-[11px] transition-colors duration-fast {activeBrush === brush.id
                ? 'border-ink bg-canvas font-semibold text-ink'
                : 'border-line text-ink-soft hover:border-ink-soft hover:text-ink'}"
            >
              {brush.label}
            </button>
          {/each}
        </div>

        <!-- Interactive Pixel Grid -->
        <div class={zoomed ? 'max-h-[65vh] overflow-auto overscroll-contain rounded-ui bg-canvas' : ''} style={zoomed ? 'touch-action: pan-x pan-y;' : ''}>
        <div
          class="grid select-none rounded-ui bg-canvas {zoomed
            ? 'w-max gap-px p-1.5'
            : canZoom
              ? 'mx-auto w-full max-w-[22rem] touch-none gap-px p-1.5'
              : 'mx-auto w-fit touch-none gap-1 p-2.5'}"
          style="grid-template-columns: repeat({gridCols}, {zoomed ? '2rem' : 'minmax(0, 1fr)'});"
          role="group"
          on:pointermove={handleGridPointerMove}
          aria-label="{gridCols} by {gridRows} pixel editor for character {glyphName(activeChar)}. Arrow keys move, Enter or Space toggles."
          bind:this={pixelGridEl}
        >
          {#each Array(gridRows) as _, y}
            {#each Array(gridCols) as __, x}
              {@const on = getPixel(activeRows, x, y, gridCols)}
              {@const onion = onionRows ? getPixel(onionRows, x, y, gridCols) : false}
              <button
                type="button"
                aria-label="Pixel column {x + 1}, row {y + 1}"
                aria-pressed={on}
                data-px="{x},{y}"
                tabindex={x === focusX && y === focusY ? 0 : -1}
                on:pointerdown={(e) => {
                  if (zoomed) return;
                  e.preventDefault();
                  startPaint(x, y);
                }}
                on:click={() => zoomed && togglePixel(x, y)}
                on:pointerenter={() => continuePaint(x, y)}
                on:keydown={(e) => handlePixelKeydown(e, x, y)}
                on:focus={() => { focusX = x; focusY = y; }}
                class="relative flex items-center justify-center rounded-[2px] border transition-colors duration-fast {zoomed ? 'h-8 w-8' : cellSizeClass(gridCols, gridRows)} {on
                  ? 'border-ink bg-ink'
                  : onion
                    ? 'border-warning bg-surface hover:border-ink-soft'
                    : 'border-line bg-surface hover:border-ink-soft'}"
              >
                {#if !on && onion}
                  <span class="h-1.5 w-1.5 rounded-full bg-warning"></span>
                {/if}
              </button>
            {/each}
          {/each}
        </div>
        </div>

        <!-- Phones: see the sample text while painting, without scrolling to Specimen -->
        <div class="mt-3 overflow-hidden rounded-ui bg-canvas px-3 py-2 lg:hidden">
          <GlyphPreview
            text={previewText}
            font={workingFont}
            cols={gridCols}
            rows={gridRows}
            proportional={proportionalPreview}
            pixelSize={gridRows <= 7 ? 2 : gridRows <= 12 ? 1.5 : 1}
            label="Live sample"
          />
        </div>

        <!-- History, move and edit tools: right under the grid, within thumb reach on phones -->
        <div class="mt-3 space-y-1">
          <div class="flex items-center justify-between gap-2">
            <div class="flex items-center">
              <Button variant="secondary" size="sm" class="px-2" on:click={undo} disabled={undoStack.length === 0} title="Undo (Cmd/Ctrl+Z)">Undo</Button>
              <Button variant="secondary" size="sm" class="px-2" on:click={redo} disabled={redoStack.length === 0} title="Redo (Cmd/Ctrl+Shift+Z)">Redo</Button>
            </div>
            <div class="flex items-center" role="group" aria-label="Move glyph (Shift + arrow keys)">
              <Button variant="secondary" size="sm" class="px-2" on:click={() => updateActiveRows(shiftGlyph(activeRows, -1, 0, gridCols, gridRows))} aria-label="Move left" title="Move left (Shift+←)">
                <ArrowLeft class="h-3.5 w-3.5" />
              </Button>
              <Button variant="secondary" size="sm" class="px-2" on:click={() => updateActiveRows(shiftGlyph(activeRows, 0, -1, gridCols, gridRows))} aria-label="Move up" title="Move up (Shift+↑)">
                <ArrowUp class="h-3.5 w-3.5" />
              </Button>
              <Button variant="secondary" size="sm" class="px-2" on:click={() => updateActiveRows(shiftGlyph(activeRows, 0, 1, gridCols, gridRows))} aria-label="Move down" title="Move down (Shift+↓)">
                <ArrowDown class="h-3.5 w-3.5" />
              </Button>
              <Button variant="secondary" size="sm" class="px-2" on:click={() => updateActiveRows(shiftGlyph(activeRows, 1, 0, gridCols, gridRows))} aria-label="Move right" title="Move right (Shift+→)">
                <ArrowRight class="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
          <div class="grid grid-cols-3 border-t border-line pt-1 sm:grid-cols-6">
            <Button variant="secondary" size="sm" class="px-1" on:click={copyGlyph} title="Copy this glyph">Copy</Button>
            <Button variant="secondary" size="sm" class="px-1" on:click={pasteGlyph} disabled={!clipboardGlyph} title="Paste copied glyph">Paste</Button>
            <Button variant="secondary" size="sm" class="px-1" on:click={() => updateActiveRows(flipGlyphH(activeRows, gridCols))} title="Mirror horizontally">Flip</Button>
            <Button variant="secondary" size="sm" class="px-1" on:click={() => updateActiveRows(invertGlyph(activeRows, gridCols))} title="Invert all pixels">Invert</Button>
            <Button variant="secondary" size="sm" class="px-1" on:click={() => updateActiveRows(emptyGlyph(gridRows))} title="Clear glyph (Delete)">Clear</Button>
            <Button variant="secondary" size="sm" class="px-1" on:click={resetActiveGlyph} title="Restore the built-in glyph">Reset</Button>
          </div>
        </div>
      </div>

      <!-- Full Charset Picker (A-Z, a-z, А-Я, а-я, 0-9, Symbols) -->
      <div class="rounded-ui border border-line bg-surface p-3.5">
        <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-1">
            {#each CHARSET_GROUPS as group}
              <button
                type="button"
                on:click={() => selectCharsetGroup(group)}
                aria-pressed={activeCharsetId === group.id}
                class="rounded-ui border px-2 py-0.5 max-sm:py-2 text-[11px] font-semibold transition-colors duration-fast {activeCharsetId === group.id
                  ? 'border-ink bg-canvas text-ink'
                  : 'border-line text-ink-soft hover:border-ink-soft hover:text-ink'}"
              >
                {group.label}
              </button>
            {/each}
          </div>
          <span class="text-xs text-ink-faint">Type a letter to jump · [ ]</span>
        </div>

        <div class="grid grid-cols-7 gap-1.5">
          {#each activeCharset.chars as ch}
            {@const isDiff = changedLetters.includes(ch)}
            <button
              type="button"
              on:click={() => (activeChar = ch)}
              aria-label={isDiff ? `${glyphName(ch)}, changed` : glyphName(ch)}
              aria-pressed={activeChar === ch}
              title={isDiff ? `${glyphName(ch)} (changed vs A)` : glyphName(ch)}
              class="relative flex h-9 items-center justify-center rounded-ui border text-xs font-semibold transition-colors duration-fast {activeChar === ch
                ? 'border-ink bg-canvas text-ink'
                : isDiff
                  ? 'border-warning text-warning-text hover:bg-canvas'
                  : 'border-line text-ink-soft hover:border-ink-soft hover:text-ink'}"
            >
              {#if glyphIsEmpty(workingFont[ch])}
                <span class="text-ink-faint" aria-hidden="true">{ch === ' ' ? '␣' : ch}</span>
              {:else}
                {@const thumbPx = gridRows <= 7 ? 2.5 : gridRows <= 12 ? 1.5 : 1.25}
                <svg width={gridCols * thumbPx} height={gridRows * thumbPx} viewBox="0 0 {gridCols} {gridRows}" aria-hidden="true">
                  {#each Array(gridRows) as _, y}
                    {#each Array(gridCols) as __, x}
                      {#if getPixel(workingFont[ch], x, y, gridCols)}
                        <rect {x} {y} width="1" height="1" class="fill-current" />
                      {/if}
                    {/each}
                  {/each}
                </svg>
              {/if}
              {#if isDiff}
                <span class="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-warning" aria-hidden="true"></span>
              {/if}
            </button>
          {/each}
        </div>
      </div>
    </section>

    <!-- Right Column: Live Word Preview, Snapshot Compare, Pro Exports -->
    <section class="min-w-0 space-y-4">
      <!-- Specimen: live preview of the working draft -->
      <div class="rounded-ui border border-line bg-surface p-3.5">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-xs font-semibold uppercase tracking-wider text-ink">Specimen</h2>
          <span class="text-xs text-ink-faint">Working draft · {gridCols}×{gridRows}</span>
        </div>
        <div class="flex flex-wrap items-end gap-2">
          <div class="min-w-[160px] flex-1">
            <TextField label="Sample text" variant="boxed" size="sm" bind:value={previewText} />
          </div>
          <div class="mb-1">
            <Toggle pressed={proportionalPreview} on:click={() => (spacing = proportionalPreview ? 'mono' : 'proportional')} title="Proportional advance widths (also used by BDF and SVG export)">Proportional</Toggle>
          </div>
        </div>
        <div class="mt-3 space-y-3 rounded-ui bg-canvas p-3">
          <GlyphPreview
            text={previewText}
            font={workingFont}
            cols={gridCols}
            rows={gridRows}
            proportional={proportionalPreview}
            pixelSize={gridRows <= 7 ? 4 : gridRows <= 12 ? 3 : 2}
            label="Working draft specimen"
          />
          {#if missingChars.length}
            <p class="text-xs text-ink-faint">Not in this font: {missingChars.join(' ')}</p>
          {/if}
          <div class="border-t border-line pt-3">
            <GlyphPreview
              text={activeCharset.chars.join('')}
              font={workingFont}
              cols={gridCols}
              rows={gridRows}
              proportional={proportionalPreview}
              pixelSize={gridRows <= 7 ? 2 : gridRows <= 12 ? 1.5 : 1}
              label="{activeCharset.label} charset"
              breakAnywhere
            />
          </div>
        </div>
      </div>

      <!-- Effortless Snapshot Compare -->
      <div class="rounded-ui border border-line bg-surface p-3.5">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <GitCompare class="h-4 w-4 text-ink-soft" />
            <h2 class="text-xs font-semibold uppercase tracking-wider text-ink">Compare</h2>
          </div>
          <Badge tone={changedLetters.length > 0 ? 'warning' : 'success'}>
            {changedLetters.length === 0
                ? 'Identical'
                : `${changedLetters.length} ${changedLetters.length === 1 ? 'glyph differs' : 'glyphs differ'}`}
          </Badge>
        </div>

        <!-- Save & Switch Named Versions -->
        <div class="mb-3 flex flex-wrap items-end gap-2 border-b border-line pb-3">
          <div class="min-w-[160px] flex-1">
            <TextField
              label="Save current draft as snapshot"
              placeholder="e.g. v2-calligraphy-16x16"
              variant="boxed"
              size="sm"
              bind:value={newSnapshotName}
            />
          </div>
          <Button variant="primary" size="sm" on:click={saveSnapshot}>
            <Plus class="h-3.5 w-3.5" />
            <span>Save Snapshot</span>
          </Button>
        </div>

        <div class="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs text-ink-faint">Saved versions</span>
          <div class="flex items-center">
            <Button variant="secondary" size="sm" class="px-2" on:click={() => importInputEl?.click()} title="Import a Pixel Font Lab JSON, BDF font or project backup">
              <Upload class="h-3.5 w-3.5" />
              <span>Import</span>
            </Button>
            <Button variant="secondary" size="sm" class="px-2" on:click={downloadBackup} title="Download the draft, every grid version and your snapshots">
              <Download class="h-3.5 w-3.5" />
              <span>Backup</span>
            </Button>
            <input
              bind:this={importInputEl}
              type="file"
              accept=".json,.bdf,application/json"
              class="sr-only"
              tabindex="-1"
              aria-hidden="true"
              on:change={handleImportFile}
            />
          </div>
        </div>

        <!-- Saved Version Pills -->
        <div class="mb-3 flex flex-wrap gap-1.5">
          {#each snapshots as snap}
            <div class="flex items-center gap-2 rounded-ui border border-line bg-canvas py-0.5 pl-2.5 pr-0.5 text-xs">
              <span class="font-medium text-ink-soft">
                {snap.name}
                <span class="text-ink-faint">({snap.cols || 5}×{snap.rows || 7})</span>
              </span>
              <button
                type="button"
                on:click={() => loadSnapshot(snap)}
                class="min-h-7 rounded-ui px-2 font-semibold uppercase tracking-wider text-ink hover:bg-surface max-sm:min-h-9"
                aria-label="Load {snap.name} into the editor"
              >
                Load
              </button>
              {#if !snap.builtIn}
                <button
                  type="button"
                  on:click={() => deleteSnapshot(snap.id)}
                  class="flex min-h-7 items-center rounded-ui px-1.5 text-ink-faint hover:text-danger-text max-sm:min-h-9"
                  aria-label="Delete snapshot {snap.name}"
                >
                  <Trash2 class="h-3.5 w-3.5" />
                </button>
              {/if}
            </div>
          {/each}
        </div>

        <!-- Compare Selectors -->
        <div class="mb-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <SelectField label="Base (A)" variant="boxed" size="sm" options={compareOptions} bind:value={compareAId} />
          <SelectField label="Target (B)" variant="boxed" size="sm" options={compareOptions} bind:value={compareBId} />
        </div>

        <!-- Diff Output: Pixel Overlay + Side-by-Side Word Preview -->
        <div class="grid grid-cols-1 rounded-ui bg-canvas md:grid-cols-[auto_1fr]">
          <div class="border-b border-line p-3 md:border-b-0 md:border-r">
            <div class="mb-1.5 flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-ink-faint">
              <span>Diff '<span class="normal-case">{glyphName(activeChar)}</span>'</span>
              <span>
                <span class="text-success-text">+{activeDiff.added}</span>
                /
                <span class="text-danger-text">-{activeDiff.removed}</span>
              </span>
            </div>
              <div
                class="grid w-fit gap-0.5"
                style="grid-template-columns: repeat({snapB.cols}, minmax(0, 1fr));"
              >
                {#each activeDiff.grid as row}
                  {#each row as cell}
                    <div
                      class="rounded-[1px] {diffCellSizeClass(snapB.cols)} {cell === 'same'
                        ? 'bg-ink'
                        : cell === 'added'
                          ? 'bg-success'
                          : cell === 'removed'
                            ? 'bg-transparent ring-1 ring-inset ring-danger'
                            : 'bg-surface'}"
                    ></div>
                  {/each}
                {/each}
              </div>
            <div class="mt-2 flex items-center gap-3 text-xs text-ink-faint">
              <span class="inline-flex items-center gap-1"><span class="h-2.5 w-2.5 rounded-[1px] bg-success"></span>added</span>
              <span class="inline-flex items-center gap-1"><span class="h-2.5 w-2.5 rounded-[1px] ring-1 ring-inset ring-danger"></span>removed</span>
            </div>
          </div>

          <div class="min-w-0 p-3">

            <div class="space-y-2">
              <div>
                <div class="mb-1 text-xs text-ink-faint">A · {snapA.name} ({snapA.cols}×{snapA.rows}){snapAcmp.rescaled ? `, diff rescaled to ${snapB.cols}×${snapB.rows}` : ''}</div>
                <GlyphPreview
                  text={previewText}
                  font={snapA.font}
                  cols={snapA.cols}
                  rows={snapA.rows}
                  proportional={proportionalPreview}
                  pixelSize={snapA.rows <= 7 ? 3 : snapA.rows <= 12 ? 2 : 1.5}
                />
              </div>
              <div class="border-t border-line pt-2">
                <div class="mb-1 text-xs text-ink-faint">B · {snapB.name} ({snapB.cols}×{snapB.rows})</div>
                <GlyphPreview
                  text={previewText}
                  font={snapB.font}
                  cols={snapB.cols}
                  rows={snapB.rows}
                  proportional={proportionalPreview}
                  pixelSize={snapB.rows <= 7 ? 3 : snapB.rows <= 12 ? 2 : 1.5}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Multi-Format Export (JSON / C Header / BDF / SVG) -->
      <div class="rounded-ui border border-line bg-surface p-3.5">
        <div class="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-baseline gap-2">
            <h2 class="text-xs font-semibold uppercase tracking-wider text-ink">Export</h2>
            <span class="text-xs text-ink-faint">{exportChars.length} glyphs · {gridCols}×{gridRows}</span>
          </div>
          <div class="flex items-center">
            <Button variant="secondary" size="sm" class="px-2" on:click={copyExport} title="Copy to clipboard">
              {#if copied}
                <Check class="h-3.5 w-3.5" />
              {:else}
                <Copy class="h-3.5 w-3.5" />
              {/if}
              <span>Copy</span>
            </Button>
            <Button variant="secondary" size="sm" class="px-2" on:click={downloadExport} title="Download file">
              <Download class="h-3.5 w-3.5" />
              <span>Download</span>
            </Button>
          </div>
        </div>
        <div class="mb-2.5">
          <SegmentedControl options={formatOptions} bind:value={exportFormat} label="Export format" size="sm" full />
        </div>
        <div class="mb-2.5 flex flex-wrap items-center gap-1.5">
          <span class="mr-1 text-[11px] uppercase tracking-wider text-ink-faint">Include</span>
          {#each CHARSET_GROUPS as group}
            <Toggle
              caps={false}
              pressed={exportGroups.includes(group.id)}
              on:click={() => toggleExportGroup(group.id)}
              title={exportGroups.includes(group.id) && exportGroups.length === 1 ? 'At least one group is exported' : `Include ${group.label}`}
            >
              {group.label}
            </Toggle>
          {/each}
        </div>
        {#if exportFormat === 'bdf' || exportFormat === 'svg'}
          <div class="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span class="text-[11px] uppercase tracking-wider text-ink-faint">Spacing</span>
            <div class="w-full sm:w-64">
              <SegmentedControl options={spacingOptions} bind:value={spacing} label="Glyph spacing" size="sm" full />
            </div>
          </div>
        {/if}
        {#if exportFormat === 'c'}
          <div class="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span class="text-[11px] uppercase tracking-wider text-ink-faint">Byte layout</span>
            <div class="w-full sm:w-64">
              <SegmentedControl options={cLayoutOptions} bind:value={cLayout} label="C byte layout" size="sm" full />
            </div>
            <div class="w-full sm:w-64">
              <TextField label="Symbol prefix" variant="boxed" size="sm" bind:value={symbolPrefixInput} />
            </div>
            <span class="basis-full text-xs text-ink-faint">Arrays are named <code>{symbolPrefix}_GLYPHS</code>, <code>_CODEPOINTS</code>, <code>_CP1251</code>, <code>_WIDTHS</code>, with <code>{symbolPrefix.toLowerCase()}_index()</code> lookups.</span>
          </div>
        {/if}
                <pre class="max-h-56 overflow-auto rounded-ui bg-canvas p-3 text-[11px] leading-relaxed text-ink-soft">{exportOutput}</pre>
      </div>
    </section>
  </main>

  <p class="sr-only" aria-live="polite">Editing glyph {glyphName(activeChar)}</p>
  <Toaster position={isPhone ? 'top-right' : 'bottom-right'} />
</div>
