// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { onScopeDispose, ref, watch, type Ref } from 'vue'

// The form is one page: its sections stand below each other and are saved together. The bar above it names the
// section in view and jumps to another; it is of use only when the page does not fit its window.

// currentSection returns the section a reader is in: the last one whose top has passed the line under the bar, and at
// the end of the page the last one of all.
export function currentSection(tops: readonly number[], line: number, atEnd: boolean): number {
  if (atEnd) return tops.length - 1
  let current = 0
  tops.forEach((top, index) => { if (top <= line) current = index })
  return current
}

export function useSections(form: Ref<HTMLElement | null>, bar: Ref<HTMLElement | null>) {
  const current = ref('')
  const scrolls = ref(false)
  // A jump marks its section until the reader scrolls: near the end of the page it may not reach the line.
  let jumped = false
  let page: HTMLElement | null = null
  const sections = () => Array.from(form.value?.querySelectorAll<HTMLElement>('[data-aspect]') ?? [])

  function mark() {
    if (!page || jumped) return
    const all = sections()
    if (!all.length) return
    const line = page.getBoundingClientRect().top + (bar.value?.offsetHeight ?? 0) + 24
    const atEnd = page.scrollTop > 0 && page.scrollTop + page.clientHeight >= page.scrollHeight - 2
    current.value = all[currentSection(all.map(section => section.getBoundingClientRect().top), line, atEnd)].dataset.aspect ?? ''
  }
  function measure() {
    if (!page) return
    const own = scrolls.value ? bar.value?.offsetHeight ?? 0 : 0
    scrolls.value = page.scrollHeight - own > page.clientHeight + 1
    mark()
  }
  function jump(name: string) {
    const section = sections().find(entry => entry.dataset.aspect === name)
    if (!section) return
    jumped = true
    current.value = name
    const still = section.ownerDocument.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches
    section.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' })
  }
  const release = () => { jumped = false }

  let observer: ResizeObserver | undefined
  const byReader = ['wheel', 'touchmove', 'keydown', 'pointerdown'] as const
  function stop() {
    observer?.disconnect()
    page?.removeEventListener('scroll', mark)
    for (const event of byReader) page?.removeEventListener(event, release)
    page = null
  }
  watch(form, element => {
    stop()
    page = element?.closest<HTMLElement>('.pim-page') ?? null
    if (!element || !page) return
    page.addEventListener('scroll', mark, { passive: true })
    for (const event of byReader) page.addEventListener(event, release, { passive: true })
    observer = new ResizeObserver(measure)
    observer.observe(page)
    observer.observe(element)
  }, { flush: 'post' })
  onScopeDispose(stop)
  return { current, scrolls, jump }
}
