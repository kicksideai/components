// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import ChartViewport from './chart-viewport.vue'

describe('chart local scrolling', () => {
  it('offers a keyboard scroll region and cue only below the plot minimum', async () => {
    let resize: ((entries: Array<{ contentRect: { width: number } }>) => void) | undefined
    const disconnect = vi.fn()
    vi.stubGlobal('ResizeObserver', class {
      constructor(callback: typeof resize) { resize = callback }
      observe() {}
      disconnect = disconnect
    })
    const wrapper = mount(ChartViewport, { props: { minimum: 500 } })
    resize?.([{ contentRect: { width: 310 } }])
    await nextTick()
    expect(wrapper.get('.dash-chart__plot').attributes('style')).toContain('min-width: 500px')
    expect(wrapper.get('[role="region"]').attributes('tabindex')).toBe('0')
    expect(wrapper.get('.dash-chart__viewport').classes()).toContain('dash-chart__viewport--scrolls')
    expect(wrapper.text()).toContain('Scroll horizontally')
    resize?.([{ contentRect: { width: 700 } }])
    await nextTick()
    expect(wrapper.find('[role="region"]').exists()).toBe(false)
    // A plot that fits clips instead of scrolling, so a sub-pixel overflow never shows a bar.
    expect(wrapper.get('.dash-chart__viewport').classes()).not.toContain('dash-chart__viewport--scrolls')
    expect(wrapper.find('.dash-chart__scroll-cue').exists()).toBe(false)
    wrapper.unmount()
    expect(disconnect).toHaveBeenCalledOnce()
    vi.unstubAllGlobals()
  })

  it('fits a 14-day plot in a 366 px phone column after measurement', async () => {
    let resize: ((entries: Array<{ contentRect: { width: number } }>) => void) | undefined
    vi.stubGlobal('ResizeObserver', class {
      constructor(callback: typeof resize) { resize = callback }
      observe() {}
      disconnect() {}
    })
    const wrapper = mount(ChartViewport, { props: { denseLabels: 14 } })
    try {
      resize?.([{ contentRect: { width: 366 } }])
      await nextTick()
      expect(wrapper.get('.dash-chart__plot').attributes('style')).toContain('min-width: 336px')
      expect(wrapper.find('[role="region"]').exists()).toBe(false)
      resize?.([{ contentRect: { width: 320 } }])
      await nextTick()
      expect(wrapper.get('[role="region"]').attributes('tabindex')).toBe('0')
    }
    finally {
      wrapper.unmount()
      vi.unstubAllGlobals()
    }
  })

})
