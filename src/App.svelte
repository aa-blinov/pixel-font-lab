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
    Eraser,
    FlipHorizontal,
    GitCompare,
    Moon,
    Plus,
    RotateCcw,
    Sun,
    Trash2
  } from 'lucide-svelte';
  import GlyphPreview from './lib/GlyphPreview.svelte';
  import {
    CLASSIC_FONT,
    COLS,
    LETTERS,
    ROWS,
    cloneFont,
    createCalligraphicPreset,
    diffGlyphs,
    exportCompactJson,
    flipGlyphH,
    getChangedLetters,
    getPixel,
    invertGlyph,
    setPixel,
    shiftGlyph
  } from './lib/font5x7.js';

  const MODE_KEY = 'bitmap-font-5x7:mode';
  const SNAPSHOTS_KEY = 'bitmap-font-5x7:snapshots';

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
        if (Array.isArray(parsed) && parsed.length >= 2) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [
      { id: 'classic', name: 'Classic 5x7', font: cloneFont(CLASSIC_FONT), builtIn: true },
      { id: 'calligraphic', name: 'Serif / Calligraphic', font: createCalligraphicPreset(), builtIn: true }
    ];
  }

  let mode = loadInitialMode();
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-mode', mode);
  }

  let snapshots = loadInitialSnapshots();
  let workingFont = cloneFont(snapshots[1]?.font || CLASSIC_FONT);
  let activeChar = 'A';
  let previewText = 'CALLIGRAPHY';
  let jsonFormat = 'hex';
  let newSnapshotName = '';
  let compareAId = snapshots[0]?.id || 'classic';
  let compareBId = '__working__';
  let copied = false;

  // Pointer drag state for smooth pixel painting
  let isPainting = false;
  let paintValue = true;

  const formatOptions = [
    { value: 'hex', label: 'Hex' },
    { value: 'int', label: 'Int' },
    { value: 'bin', label: 'Bin' }
  ];

  $: activeRows = workingFont[activeChar] || [0, 0, 0, 0, 0, 0, 0];
  $: jsonOutput = exportCompactJson(workingFont, jsonFormat);

  $: compareOptions = [
    { value: '__working__', label: 'Working Draft (live)' },
    ...snapshots.map((s) => ({ value: s.id, label: s.name }))
  ];

  function resolveSnapshotFont(id) {
    if (id === '__working__') return workingFont;
    return snapshots.find((s) => s.id === id)?.font || CLASSIC_FONT;
  }

  function resolveSnapshotName(id) {
    if (id === '__working__') return 'Working Draft';
    return snapshots.find((s) => s.id === id)?.name || 'Snapshot';
  }

  $: fontA = resolveSnapshotFont(compareAId);
  $: fontB = resolveSnapshotFont(compareBId);
  $: nameA = resolveSnapshotName(compareAId);
  $: nameB = resolveSnapshotName(compareBId);
  $: changedLetters = getChangedLetters(fontA, fontB);
  $: activeDiff = diffGlyphs(fontA[activeChar] || [], fontB[activeChar] || []);

  function persistSnapshots(next) {
    snapshots = next;
    try {
      localStorage.setItem(SNAPSHOTS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }

  function toggleMode() {
    mode = mode === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-mode', mode);
    try {
      localStorage.setItem(MODE_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  }

  function startPaint(x, y) {
    const current = getPixel(activeRows, x, y);
    paintValue = !current;
    isPainting = true;
    workingFont = {
      ...workingFont,
      [activeChar]: setPixel(activeRows, x, y, paintValue)
    };
  }

  function continuePaint(x, y) {
    if (!isPainting) return;
    workingFont = {
      ...workingFont,
      [activeChar]: setPixel(workingFont[activeChar], x, y, paintValue)
    };
  }

  function stopPaint() {
    isPainting = false;
  }

  function updateActiveRows(nextRows) {
    workingFont = { ...workingFont, [activeChar]: nextRows };
  }

  function saveSnapshot() {
    const trimmed = newSnapshotName.trim() || `v${snapshots.length + 1} (${activeChar})`;
    const id = `snap_${Date.now()}`;
    const next = [...snapshots, { id, name: trimmed, font: cloneFont(workingFont), builtIn: false }];
    persistSnapshots(next);
    compareBId = id;
    newSnapshotName = '';
    toast({ title: `Saved "${trimmed}"`, tone: 'success', duration: 1600 });
  }

  function loadSnapshot(snap) {
    workingFont = cloneFont(snap.font);
    toast({ title: `Loaded "${snap.name}" into editor`, duration: 1600 });
  }

  function deleteSnapshot(id) {
    const next = snapshots.filter((s) => s.id !== id);
    persistSnapshots(next);
    if (compareAId === id) compareAId = next[0]?.id || '__working__';
    if (compareBId === id) compareBId = '__working__';
  }

  async function copyJson() {
    try {
      await navigator.clipboard.writeText(jsonOutput);
      copied = true;
      setTimeout(() => {
        copied = false;
      }, 1500);
      toast({ title: 'JSON bitmap map copied', duration: 1600 });
    } catch {
      toast({ title: 'Clipboard blocked', tone: 'danger', duration: 2000 });
    }
  }

  function downloadJson() {
    const blob = new Blob([jsonOutput], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bitmap-font-5x7-${jsonFormat}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: 'JSON downloaded', duration: 1500 });
  }
</script>

<svelte:window on:pointerup={stopPaint} />

<div class="flex min-h-screen flex-col bg-canvas font-mono text-ink">
  <header class="border-b border-line bg-canvas px-3 py-2.5 sm:px-5">
    <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
      <div class="flex min-w-0 items-center gap-2.5">
        <span class="text-sm font-semibold text-ink sm:text-base">bitmap-font-5x7</span>
        <span class="hidden text-xs text-ink-faint md:inline">│ A–Z Pixel Editor &amp; Snapshot Compare</span>
      </div>

      <div class="flex items-center gap-1.5">
        <Button variant="ghost" size="sm" on:click={copyJson} title="Copy compact JSON">
          {#if copied}
            <Check class="h-3.5 w-3.5" />
          {:else}
            <Copy class="h-3.5 w-3.5" />
          {/if}
          <span class="hidden sm:inline">Copy JSON</span>
        </Button>
        <Button variant="ghost" size="sm" on:click={downloadJson} title="Download JSON file">
          <Download class="h-3.5 w-3.5" />
          <span class="hidden sm:inline">.json</span>
        </Button>
        <Button variant="secondary" size="sm" on:click={toggleMode} aria-label="Toggle color mode">
          {#if mode === 'light'}
            <Moon class="h-3.5 w-3.5" />
          {:else}
            <Sun class="h-3.5 w-3.5" />
          {/if}
        </Button>
      </div>
    </div>
  </header>

  <main class="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-4 px-3 py-4 sm:px-5 lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start">
    <!-- Left Column: Glyph Painter + Alphabet Strip -->
    <section class="space-y-4">
      <div class="rounded-ui border border-line bg-surface p-3.5">
        <div class="mb-2.5 flex items-center justify-between">
          <h2 class="text-xs font-semibold uppercase tracking-wider text-ink">Glyph: '{activeChar}' (5×7)</h2>
          <span class="text-[11px] text-ink-faint">Click or drag to paint</span>
        </div>

        <!-- 5x7 Interactive Pixel Grid -->
        <div
          class="mx-auto grid w-fit touch-none select-none grid-cols-5 gap-1.5 rounded-ui border border-line bg-canvas p-3"
          role="grid"
          aria-label="5 by 7 pixel editor for letter {activeChar}"
        >
          {#each Array(ROWS) as _, y}
            {#each Array(COLS) as __, x}
              {@const on = getPixel(activeRows, x, y)}
              <button
                type="button"
                aria-label="Pixel {x},{y} {on ? 'on' : 'off'}"
                on:pointerdown|preventDefault={() => startPaint(x, y)}
                on:pointerenter={() => continuePaint(x, y)}
                class="h-9 w-9 rounded-ui border transition-colors duration-fast sm:h-10 sm:w-10 {on
                  ? 'border-ink bg-ink'
                  : 'border-line bg-surface hover:border-ink-soft'}"
              ></button>
            {/each}
          {/each}
        </div>

        <!-- Glyph Transform Tools -->
        <div class="mt-3 flex flex-wrap items-center justify-between gap-1.5">
          <div class="flex items-center gap-1">
            <Button variant="ghost" size="sm" on:click={() => updateActiveRows(shiftGlyph(activeRows, -1, 0))} title="Shift left">
              <ArrowLeft class="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="sm" on:click={() => updateActiveRows(shiftGlyph(activeRows, 0, -1))} title="Shift up">
              <ArrowUp class="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="sm" on:click={() => updateActiveRows(shiftGlyph(activeRows, 0, 1))} title="Shift down">
              <ArrowDown class="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="sm" on:click={() => updateActiveRows(shiftGlyph(activeRows, 1, 0))} title="Shift right">
              <ArrowRight class="h-3.5 w-3.5" />
            </Button>
          </div>

          <div class="flex items-center gap-1">
            <Button variant="ghost" size="sm" on:click={() => updateActiveRows(flipGlyphH(activeRows))} title="Flip horizontal">
              <FlipHorizontal class="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="sm" on:click={() => updateActiveRows(invertGlyph(activeRows))} title="Invert pixels">
              <span>Inv</span>
            </Button>
            <Button variant="ghost" size="sm" on:click={() => updateActiveRows([0, 0, 0, 0, 0, 0, 0])} title="Clear glyph">
              <Eraser class="h-3.5 w-3.5" />
            </Button>
            <Button variant="ghost" size="sm" on:click={() => updateActiveRows([...CLASSIC_FONT[activeChar]])} title="Reset to Classic">
              <RotateCcw class="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </div>

      <!-- A-Z Picker -->
      <div class="rounded-ui border border-line bg-surface p-3.5">
        <div class="mb-2 flex items-center justify-between">
          <h2 class="text-xs font-semibold uppercase tracking-wider text-ink">Alphabet (A–Z)</h2>
          <span class="text-[11px] text-ink-faint">{changedLetters.length} differ in compare</span>
        </div>
        <div class="grid grid-cols-7 gap-1.5">
          {#each LETTERS as ch}
            {@const isDiff = changedLetters.includes(ch)}
            <button
              type="button"
              on:click={() => (activeChar = ch)}
              class="relative rounded-ui border py-1.5 text-center text-xs font-semibold transition-colors duration-fast {activeChar === ch
                ? 'border-ink bg-canvas text-ink'
                : isDiff
                  ? 'border-warning text-warning-text hover:bg-canvas'
                  : 'border-line text-ink-soft hover:border-ink-soft hover:text-ink'}"
            >
              {ch}
            </button>
          {/each}
        </div>
      </div>
    </section>

    <!-- Right Column: Live Word Preview, Snapshot Compare, JSON Export -->
    <section class="min-w-0 space-y-4">
      <!-- Effortless Snapshot Compare -->
      <div class="rounded-ui border border-line bg-surface p-3.5">
        <div class="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <GitCompare class="h-4 w-4 text-ink-soft" />
            <h2 class="text-xs font-semibold uppercase tracking-wider text-ink">Snapshot Compare (A vs B)</h2>
          </div>
          <Badge tone={changedLetters.length > 0 ? 'warning' : 'success'}>
            {changedLetters.length === 0 ? 'Identical' : `${changedLetters.length} glyphs differ`}
          </Badge>
        </div>

        <!-- Save & Switch Named Versions -->
        <div class="mb-3 flex flex-wrap items-end gap-2 border-b border-line pb-3">
          <div class="min-w-[160px] flex-1">
            <TextField
              label="Save current draft as snapshot"
              placeholder="e.g. v2-serif"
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

        <!-- Saved Version Pills -->
        <div class="mb-3 flex flex-wrap gap-1.5">
          {#each snapshots as snap}
            <div class="flex items-center gap-1 rounded-ui border border-line bg-canvas px-2 py-1 text-[11px]">
              <button
                type="button"
                on:click={() => loadSnapshot(snap)}
                class="font-medium text-ink-soft hover:text-ink"
                title="Load into editor"
              >
                {snap.name}
              </button>
              {#if !snap.builtIn}
                <button
                  type="button"
                  on:click={() => deleteSnapshot(snap.id)}
                  class="text-ink-faint hover:text-danger-text"
                  aria-label="Delete snapshot {snap.name}"
                >
                  <Trash2 class="h-3 w-3" />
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
        <div class="grid grid-cols-1 gap-3 md:grid-cols-[auto_1fr]">
          <div class="rounded-ui border border-line bg-canvas p-3">
            <div class="mb-1.5 flex items-center justify-between gap-2 text-[10px] uppercase tracking-wider text-ink-faint">
              <span>Diff '{activeChar}'</span>
              <span>
                <span class="text-success-text">+{activeDiff.added}</span>
                /
                <span class="text-danger-text">-{activeDiff.removed}</span>
              </span>
            </div>
            <div class="grid w-fit grid-cols-5 gap-1">
              {#each activeDiff.grid as row}
                {#each row as cell}
                  <div
                    class="h-4 w-4 rounded-[2px] {cell === 'same'
                      ? 'bg-ink'
                      : cell === 'added'
                        ? 'bg-success'
                        : cell === 'removed'
                          ? 'bg-danger'
                          : 'bg-surface'}"
                  ></div>
                {/each}
              {/each}
            </div>
          </div>

          <div class="space-y-2.5 rounded-ui border border-line bg-canvas p-3">
            <TextField label="Sample word preview" variant="boxed" size="sm" bind:value={previewText} />
            <div class="space-y-2 pt-1">
              <div>
                <div class="mb-1 text-[10px] uppercase tracking-wider text-ink-faint">A: {nameA}</div>
                <GlyphPreview text={previewText} font={fontA} pixelSize={3} />
              </div>
              <div class="border-t border-line pt-2">
                <div class="mb-1 text-[10px] uppercase tracking-wider text-ink-faint">B: {nameB}</div>
                <GlyphPreview text={previewText} font={fontB} pixelSize={3} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Compact JSON Export -->
      <div class="rounded-ui border border-line bg-surface p-3.5">
        <div class="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <h2 class="text-xs font-semibold uppercase tracking-wider text-ink">Compact JSON Bitmap Map</h2>
          <div class="w-40">
            <SegmentedControl options={formatOptions} bind:value={jsonFormat} label="JSON format" size="sm" full />
          </div>
        </div>
        <pre class="max-h-56 overflow-auto rounded-ui border border-line bg-canvas p-3 text-[11px] leading-relaxed text-ink-soft">{jsonOutput}</pre>
      </div>
    </section>
  </main>

  <Toaster />
</div>
