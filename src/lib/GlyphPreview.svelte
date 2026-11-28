<script>
  import { COLS, ROWS, computeGlyphBounds, emptyGlyph, getPixel } from './font5x7.js';

  export let text = 'HELLO';
  export let font = {};
  export let cols = COLS;
  export let rows = ROWS;
  export let pixelSize = 4;
  export let gap = 1;
  export let proportional = false;

  $: chars = (text || '').split('').filter((c) => c === ' ' || font[c] || c.toUpperCase() !== c.toLowerCase());

  function glyphWidth(ch) {
    if (!proportional) return cols;
    const glyphRows = font[ch] || emptyGlyph(rows);
    return computeGlyphBounds(glyphRows, cols).advanceWidth;
  }
</script>

<div class="flex flex-wrap items-center gap-y-1.5" style="column-gap: {proportional ? Math.max(1, Math.round(pixelSize)) : Math.max(4, Math.round(pixelSize * 2))}px;" aria-label="Bitmap text preview">
  {#each chars as ch}
    {#if ch === ' '}
      <div style="width: {Math.max(5, Math.round(cols * pixelSize * 0.45))}px; height: {rows * pixelSize}px;"></div>
    {:else}
      {@const glyphRows = font[ch] || emptyGlyph(rows)}
      {@const advCols = glyphWidth(ch)}
      <svg
        width={advCols * pixelSize}
        height={rows * pixelSize}
        viewBox="0 0 {advCols} {rows}"
        class="shrink-0"
        aria-hidden="true"
      >
        {#each Array(rows) as _, y}
          {#each Array(advCols) as __, x}
            {#if getPixel(glyphRows, x, y, cols)}
              <rect
                x={x}
                y={y}
                width={1 - gap * 0.04}
                height={1 - gap * 0.04}
                class="fill-ink"
              />
            {/if}
          {/each}
        {/each}
      </svg>
    {/if}
  {/each}
</div>
