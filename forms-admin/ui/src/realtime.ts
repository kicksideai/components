// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { on } from '@wippy-fe/proxy'
import { onBeforeUnmount } from 'vue'

// Coalesce bursts and recover messages missed while a tab was suspended.
export function useInvalidation(reload: () => Promise<void>) {
  let timer: number | undefined
  let pending = false
  let closed = false
  let running = false
  function schedule() {
    if (closed) return
    pending = true
    if (running || timer !== undefined || document.hidden) return
    timer = window.setTimeout(async () => {
      timer = undefined
      pending = false
      running = true
      try {
        await reload()
      } finally {
        running = false
        if (pending) schedule()
      }
    }, 350)
  }
  const off = on('forms.changed', schedule)
  document.addEventListener('visibilitychange', schedule)
  window.addEventListener('online', schedule)
  onBeforeUnmount(() => {
    closed = true
    off()
    window.clearTimeout(timer)
    document.removeEventListener('visibilitychange', schedule)
    window.removeEventListener('online', schedule)
  })
  return schedule
}
