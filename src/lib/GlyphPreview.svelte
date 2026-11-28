<script>
  import { COLS, ROWS, getPixel } from './font5x7.js';

  export let text = 'HELLO';
  export let font = {};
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
      <div style="width: {pixelSize * 3}px; height: {ROWS * pixelSize}px;"></div>
    {:else}
      {@const rows = font[ch] || [0, 0, 0, 0, 0, 0, 0]}
      <svg
        width={COLS * pixelSize}
        height={ROWS * pixelSize}
        viewBox="0 0 {COLS} {ROWS}"
        class="shrink-0"
        aria-hidden="true"
      >
        {#each Array(ROWS) as _, y}
          {#each Array(COLS) as __, x}
            {#if getPixel(rows, x, y)}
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
