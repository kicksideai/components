// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { onBeforeUnmount, ref, watch } from 'vue'
import type { Ref } from 'vue'

/** The size of an element in px. It is 0 by 0 until the browser measures it. */
export function useElementSize(element: Ref<HTMLElement | null>) {
  const size = ref({ width: 0, height: 0 })
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(([entry]) => {
    if (entry?.contentRect)
      size.value = { width: entry.contentRect.width, height: entry.contentRect.height }
  })
  watch(element, (el) => {
    observer?.disconnect()
    if (el)
      observer?.observe(el)
  }, { flush: 'post', immediate: true })
  onBeforeUnmount(() => observer?.disconnect())
  return size
}
