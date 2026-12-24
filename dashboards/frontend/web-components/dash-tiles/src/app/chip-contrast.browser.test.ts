// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment node
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { expect, it } from 'vitest'

// The text of each chip on its own ground, with the theme of the host. Chromium resolves the colours and lays them over
// each other, so the numbers are those of the drawn chip.

const PRIMARY = { red: '#d63a22', green: '#15803d', blue: '#2563eb' }
const DELTAS = ['good', 'bad', 'neutral'].map(tone => `<span class="dash-kpi__delta dash-kpi__delta--${tone}" data-chip="delta ${tone}">↑ 37.0%</span>`)
const TONES = ['good', 'warning', 'bad', 'neutral', 'info', 'routine'].map(tone => `<span class="dash-probe dash-probe--tone" data-tone="${tone}" data-bar="bar ${tone}"></span>`)
const STATUSES = ['good', 'warning', 'bad', 'neutral', 'info'].map(tone => `<span class="dash-table__status" data-tone="${tone}" data-chip="status ${tone}">Urgent</span>`)

it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('gives the text of every chip a contrast of 4.5:1 and every bar with a tone 3:1, in both themes and with three primary colours', async () => {
  const { chromium } = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE ?? '')('@playwright/test')
  const theme = readFileSync('node_modules/@wippy-fe/theme/theme-config.css', 'utf8')
  const css = readFileSync('src/styles.css', 'utf8').replace(/^@import[^\n]+\n/gm, '')
  const browser = await chromium.launch({ headless: true })
  try {
    const measured: Record<string, number> = {}
    for (const mode of ['light', 'dark']) {
      for (const [name, primary] of Object.entries(PRIMARY)) {
        const page = await browser.newPage({ colorScheme: mode })
        await page.setContent(`<html class="w-theme-${mode}"><head><style>${theme}</style><style>:root,.w-theme-light,.w-theme-dark{--p-primary:${primary} !important}</style></head><body><div id="tile" class="w-theme-${mode}"></div></body></html>`)
        const ratios = await page.evaluate(({ css, chips }: { css: string, chips: string }) => {
          const root = document.getElementById('tile')!.attachShadow({ mode: 'open' })
          root.innerHTML = `<style>${css}</style><div id="card" style="background:var(--p-content-background)">${chips}</div>`
          const context = new OffscreenCanvas(1, 1).getContext('2d')!
          const over = (...colors: string[]) => {
            context.clearRect(0, 0, 1, 1)
            for (const color of colors) {
              context.fillStyle = color
              context.fillRect(0, 0, 1, 1)
            }
            return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3)
          }
          const luminance = (rgb: number[]) => {
            const [r, g, b] = rgb.map(value => value / 255 <= 0.04045 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4)
            return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
          }
          const card = getComputedStyle(root.getElementById('card')!).backgroundColor
          return [...root.querySelectorAll<HTMLElement>('[data-chip], [data-bar]')].map((chip) => {
            const { color, backgroundColor } = getComputedStyle(chip)
            const [text, ground] = [luminance(over(card, backgroundColor, color)), luminance(over(card, backgroundColor))]
            return [chip.dataset.chip ?? chip.dataset.bar, (Math.max(text, ground) + 0.05) / (Math.min(text, ground) + 0.05)] as const
          })
        }, { css, chips: [...DELTAS, ...STATUSES, ...TONES].join('') })
        for (const [chip, ratio] of ratios)
          measured[`${mode} ${name} ${chip}`] = Math.round(ratio * 100) / 100
        await page.close()
      }
    }
    if (process.env.SHOW)
      console.log(measured)
    expect(Object.keys(measured)).toHaveLength(2 * 3 * 14)
    expect(Object.fromEntries(Object.entries(measured).filter(([name, ratio]) => ratio < (name.includes(' bar ') ? 3 : 4.5)))).toEqual({})
  }
  finally { await browser.close() }
}, 60_000)
