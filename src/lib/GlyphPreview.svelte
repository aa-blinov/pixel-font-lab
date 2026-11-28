<script>
  import { COLS, ROWS, computeGlyphBounds, emptyGlyph, getPixel } from './font5x7.js';

  export let text = 'HELLO';
  export let font = {};
  export let cols = COLS;
  export let rows = ROWS;
  export let pixelSize = 4;
  export let gap = 1;
  export let proportional = false;

  export let label = '';
  /** Charset sheets have no word boundaries, so allow wrapping between any two glyphs. */
  export let breakAnywhere = false;

  $: chars = Array.from(text || '').filter((c) => c === ' ' || font[c] || c.toUpperCase() !== c.toLowerCase());
  // Group glyphs into words so line wrapping happens only between words, never mid-word
  $: words = breakAnywhere
    ? chars.filter((c) => c !== ' ').map((c) => [c])
    : chars.join('').split(' ').filter((w) => w.length > 0).map((w) => Array.from(w));
  $: glyphGap = proportional ? Math.max(1, Math.round(pixelSize)) : Math.max(4, Math.round(pixelSize * 2));
  $: spaceWidth = Math.max(5, Math.round(cols * pixelSize * 0.45)) + glyphGap;

  function glyphWidth(ch) {
    if (!proportional) return cols;
    const glyphRows = font[ch] || emptyGlyph(rows);
    return computeGlyphBounds(glyphRows, cols).advanceWidth;
  }
</script>

<div
  class="flex flex-wrap items-center gap-y-1.5"
  style="column-gap: {breakAnywhere ? glyphGap : spaceWidth}px;"
  role="img"
  aria-label={label ? `${label}: ${text}` : `Bitmap preview: ${text}`}
>
  {#each words as word}
    <span class="inline-flex shrink-0 items-center whitespace-nowrap" style="column-gap: {glyphGap}px;">
      {#each word as ch}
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
                <rect {x} {y} width={1 - gap * 0.04} height={1 - gap * 0.04} class="fill-ink" />
              {/if}
            {/each}
          {/each}
        </svg>
      {/each}
    </span>
  {/each}
</div>
