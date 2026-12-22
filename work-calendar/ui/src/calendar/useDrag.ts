// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { onScopeDispose, ref, shallowRef, type Ref } from 'vue'
import type { Entry } from '../types'

const threshold = 5

// Drags an item with the mouse or a pen onto a day. A touch scrolls; there a person chooses the date.
export function useDrag(root: Readonly<Ref<HTMLElement | null>>, dropped: (entry: Entry, day: string, from?: string) => void) {
  const dragged = shallowRef<Entry>()
  const target = ref<string>()
  let suppress = false
  let stop: (() => void) | undefined

  function dayAt(event: PointerEvent) {
    const scope = root.value?.getRootNode() as Document | ShadowRoot | undefined
    return scope?.elementsFromPoint(event.clientX, event.clientY)
      .map(element => (element as HTMLElement).dataset?.day).find(Boolean)
  }

  function begin(event: PointerEvent, entry: Entry) {
    if (event.button !== 0 || event.pointerType === 'touch') return
    stop?.()
    suppress = false
    const from = dayAt(event)
    const { clientX, clientY } = event
    const listen = new AbortController()
    const move = (next: PointerEvent) => {
      if (!dragged.value && Math.hypot(next.clientX - clientX, next.clientY - clientY) < threshold) return
      dragged.value = entry
      target.value = dayAt(next)
    }
    const end = (next?: PointerEvent) => {
      const day = next && dragged.value ? dayAt(next) : undefined
      suppress = dragged.value !== undefined
      stop?.()
      if (day && day !== from) dropped(entry, day, from)
    }
    stop = () => {
      listen.abort()
      dragged.value = target.value = stop = undefined
    }
    const { signal } = listen
    window.addEventListener('pointermove', move, { signal })
    window.addEventListener('pointerup', end, { signal })
    window.addEventListener('pointercancel', () => end(), { signal })
    window.addEventListener('keydown', next => { if (next.key === 'Escape') end() }, { signal })
  }

  // The click that ends a drag opens nothing.
  function clicked() {
    const open = !suppress
    suppress = false
    return open
  }

  onScopeDispose(() => stop?.())
  return { dragged, target, begin, clicked }
}
