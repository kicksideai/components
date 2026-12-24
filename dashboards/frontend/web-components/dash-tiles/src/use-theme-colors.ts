// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { onBeforeUnmount, onMounted, shallowRef } from 'vue'
import { on } from '@wippy-fe/proxy'
import type { Ref } from 'vue'
import type { ChartColors } from './lib/chart.ts'
import { gridTone } from './lib/compare.ts'
import { DEFAULT_CHART_PALETTE, DRAWN_TONES } from './lib/chart.ts'

/**
 * Colours that a canvas needs as text, because Chart.js cannot read a CSS variable.
 *
 * The tile template holds probe elements whose CSS colour is a theme token (see styles.css,
 * `.dash-probe--*`). The browser resolves the token, so the value is right whatever form the theme
 * writes it in. The composable reads the resolved colour and reads it again when the theme can have
 * changed: the operating system scheme, attributes on the page root or the host element, and changes
 * to the stylesheets in the tile's shadow root. It never writes to the DOM, so it cannot loop.
 */
export function useThemeColors(root: Ref<HTMLElement | null>, palette: readonly string[] = DEFAULT_CHART_PALETTE) {
  const colors = shallowRef<ChartColors | null>(null)
  let observer: MutationObserver | null = null
  let media: MediaQueryList | null = null
  let frame = 0
  const unsubscribe: Array<() => void> = []

  function resolved(selector: string, property: 'color' | 'backgroundColor' = 'color'): string {
    const probe = root.value?.querySelector(selector)
    return probe ? getComputedStyle(probe)[property] : ''
  }

  function read() {
    frame = 0
    const next: ChartColors = {
      fontFamily: root.value ? getComputedStyle(root.value.getRootNode() instanceof ShadowRoot ? (root.value.getRootNode() as ShadowRoot).host : root.value).fontFamily : undefined,
      text: resolved('.dash-probe--text'),
      muted: resolved('.dash-probe--muted'),
      grid: resolved('.dash-probe--grid'),
      surface: resolved('.dash-probe--surface'),
      status: Object.fromEntries(DRAWN_TONES.map(tone => [tone, resolved(`.dash-probe--tone[data-tone="${tone}"]`)])),
      badText: resolved('.dash-probe--status'),
      palette: palette.map((_, i) => resolved(`.dash-probe--series-${i + 1}`)),
      fills: palette.map((_, i) => resolved(`.dash-probe--series-${i + 1}`, 'backgroundColor')),
    }
    if (!next.text || !next.muted || !next.grid)
      return
    next.gridLine = gridTone(next.muted, next.surface, next.grid)
    const prev = colors.value
    if (!prev || JSON.stringify(prev) !== JSON.stringify(next))
      colors.value = next
  }

  function schedule() {
    if (frame === 0)
      frame = requestAnimationFrame(read)
  }

  onMounted(() => {
    read()
    unsubscribe.push(on('@theme', schedule), on('@config', schedule))
    media = window.matchMedia('(prefers-color-scheme: dark)')
    media.addEventListener('change', schedule)
    observer = new MutationObserver(schedule)
    const node = root.value?.getRootNode()
    if (node)
      observer.observe(node, { attributes: true, childList: true, characterData: true, subtree: true })
    if (node instanceof ShadowRoot) {
      observer.observe(node.host, { attributes: true })
      const boardRoot = node.host.getRootNode()
      boardRoot.addEventListener('dash-page-colors', schedule)
      unsubscribe.push(() => boardRoot.removeEventListener('dash-page-colors', schedule))
    }
    observer.observe(document.documentElement, { attributes: true })
  })

  onBeforeUnmount(() => {
    unsubscribe.forEach(off => off())
    observer?.disconnect()
    media?.removeEventListener('change', schedule)
    if (frame !== 0)
      cancelAnimationFrame(frame)
  })

  return colors
}
