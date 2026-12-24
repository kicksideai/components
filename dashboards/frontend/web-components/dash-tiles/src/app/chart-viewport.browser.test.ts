// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import ChartViewport from './chart-viewport.vue'

it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('scrolls before measurement, clips renderer rounding, and handles shrinking in Chromium', async () => {
  const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
  const { chromium } = require('@playwright/test')
  const browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
  // No callback has happened when the component's initial HTML is captured.
  vi.stubGlobal('ResizeObserver', class { observe() {} disconnect() {} })
  const wrapper = mount(ChartViewport, { props: { minimum: 500 }, slots: { default: '<div class="renderer"></div>' } })
  try {
    const page = await browser.newPage()
    const css = readFileSync('src/styles.css', 'utf8').replace(/^@import[^\n]+\n/gm, '')
    await page.setContent(`<style>${css} #sample { width:600px; height:300px; } .renderer { height:200px; }</style><div id="sample">${wrapper.html({ raw: true })}</div>`)
    const viewport = page.locator('.dash-chart__viewport')
    expect(await viewport.evaluate((e: HTMLElement) => getComputedStyle(e).overflowX)).toBe('auto')
    expect(await viewport.getAttribute('class')).not.toContain('dash-chart__viewport--scrolls')
    for (const excess of [0.5, 1, 2]) {
      await page.locator('.renderer').evaluate((e: HTMLElement, extra: number) => { e.style.width = `calc(100% + ${extra}px)` }, excess)
      expect(await viewport.evaluate((e: HTMLElement) => e.scrollWidth === e.clientWidth)).toBe(true)
    }
    await page.locator('#sample').evaluate((e: HTMLElement) => { e.style.width = '320px' })
    expect(await viewport.evaluate((e: HTMLElement) => getComputedStyle(e).overflowX)).toBe('auto')
    expect(await viewport.evaluate((e: HTMLElement) => ({ client: e.clientWidth, scroll: e.scrollWidth }))).toEqual({ client: 320, scroll: 500 })
    await viewport.hover()
    await page.mouse.wheel(100, 0)
    await page.waitForFunction(() => (document.querySelector('.dash-chart__viewport') as HTMLElement).scrollLeft > 0)
    expect(await viewport.evaluate((e: HTMLElement) => e.scrollLeft)).toBeGreaterThan(0)
    await page.locator('#sample').evaluate((e: HTMLElement) => { e.style.width = '600px' })
    expect(await viewport.evaluate((e: HTMLElement) => e.scrollWidth === e.clientWidth)).toBe(true)
  }
  finally {
    wrapper.unmount()
    vi.unstubAllGlobals()
    await browser.close()
  }
}, 30_000)
