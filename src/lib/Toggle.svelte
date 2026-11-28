<script>
  /**
   * On/off toggle. A leading checkbox square tells it apart from pick-one choices
   * (grid size, nib, charset tab), which only change their border.
   */
  export let pressed = false;
  export let title = undefined;
  export let label = undefined;
  /** Uppercase the visible text (off for labels whose case carries meaning, like "abc" / "абв"). */
  export let caps = true;
</script>

<button
  type="button"
  aria-pressed={pressed}
  aria-label={label}
  {title}
  on:click
  class="inline-flex items-center gap-1.5 rounded-ui border px-2 py-0.5 text-[11px] font-medium transition-colors duration-fast max-sm:py-2 {caps
    ? 'uppercase tracking-wider'
    : ''} {pressed ? 'border-ink text-ink' : 'border-line text-ink-faint hover:text-ink'}"
>
  <span
    class="flex h-2.5 w-2.5 shrink-0 items-center justify-center rounded-[2px] border {pressed ? 'border-ink bg-ink' : 'border-ink-faint'}"
    aria-hidden="true"
  ></span>
  <slot />
</button>
