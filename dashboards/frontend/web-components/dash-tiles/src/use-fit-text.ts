// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { nextTick, onBeforeUnmount, watch } from 'vue'
import type { Ref } from 'vue'

/**
 * Keeps a one-line text inside its element: when the text is wider, the font gets smaller until it fits. The size comes from
 * the styles again at each change of the text or of the width, so a shorter text gets its full size back. `fitted` runs after
 * each fit.
 */
export function useFitText(element: Ref<HTMLElement | null>, text: () => unknown, fitted?: (el: HTMLElement) => void) {
  function fit() {
    const el = element.value
    if (el) {
      shrink(el)
      fitted?.(el)
    }
  }
  function shrink(el: HTMLElement) {
    el.style.fontSize = ''
    // The second pass takes the rounding of glyph widths.
    for (let pass = 0; pass < 2 && el.scrollWidth > el.clientWidth && el.clientWidth > 0; pass++) {
      const size = Number.parseFloat(getComputedStyle(el).fontSize)
      if (!(size > 0))
        return
      el.style.fontSize = `${Math.floor(size * el.clientWidth / el.scrollWidth * 10) / 10}px`
    }
  }
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(fit)
  watch(element, (el) => {
    observer?.disconnect()
    if (el) {
      observer?.observe(el)
      fit()
    }
  }, { flush: 'post', immediate: true })
  watch(() => JSON.stringify(text()), () => void nextTick(fit), { flush: 'post' })
  // A font that arrives later is often wider.
  if (typeof document !== 'undefined')
    document.fonts?.ready.then(fit).catch(() => {})
  onBeforeUnmount(() => observer?.disconnect())
}
