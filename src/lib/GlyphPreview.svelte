<script>
  import { COLS, ROWS, emptyGlyph, getPixel } from './font5x7.js';

  export let text = 'HELLO';
  export let font = {};
  export let cols = COLS;
  export let rows = ROWS;
  export let pixelSize = 4;
  export let gap = 1;

  $: chars = (text || '')
    .toUpperCase()
    .split('')
    .filter((c) => c === ' ' || (c >= 'A' && c <= 'Z'));
</script>

<div class="flex flex-wrap items-center gap-x-2 gap-y-1.5" aria-label="Bitmap text preview">
  {#each chars as ch}
    {#if ch === ' '}
      <div style="width: {Math.max(6, Math.round(cols * pixelSize * 0.55))}px; height: {rows * pixelSize}px;"></div>
    {:else}
      {@const glyphRows = font[ch] || emptyGlyph(rows)}
      <svg
        width={cols * pixelSize}
        height={rows * pixelSize}
        viewBox="0 0 {cols} {rows}"
        class="shrink-0"
        aria-hidden="true"
      >
        {#each Array(rows) as _, y}
          {#each Array(cols) as __, x}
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
