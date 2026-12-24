// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { expect, it, vi } from 'vitest'
import { ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import type { Component } from 'vue'

const host = vi.hoisted(() => ({ props: null as unknown, data: null as unknown }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => host.props,
  useEvents: () => () => {},
}))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: () => Promise.resolve({ status: 200, data: { state: 'ready', data: host.data } }) },
  on: () => () => {},
  loadByTagName: (tag: string) => tag === 'wippy-markdown' ? Promise.reject(new Error('Markdown unavailable')) : Promise.resolve(),
}))

const { default: Kpi } = await import('./dash-kpi.vue')
const { default: Stats } = await import('./dash-stats.vue')
const { default: Text } = await import('./dash-text.vue')
const { default: Chart } = await import('./dash-chart.vue')
const { default: Table } = await import('./dash-table.vue')
const { default: ECharts } = await import('./dash-echarts.vue')

const red = 'rgb(255, 0, 0)'
const normal = 'rgb(20, 30, 40)'
const muted = 'rgb(80, 90, 100)'
const chartData = {
  fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }],
  rows: [['A', 1], ['B', 2]],
}

type StyleCheck = [selector: string, property: string, fallback: string, override: string]

async function check(
  component: Component,
  data: unknown,
  options: Record<string, unknown>,
  fields: Record<string, unknown>,
  hooks: string,
  styles: StyleCheck[],
  colorScheme: 'light' | 'dark' = 'light',
  hostStyles = '',
) {
  host.data = data
  host.props = ref({
    'tile-id': 'sample', 'request-id': 'r1', 'data-sources': { main: { url: '/point', args: {} } }, options, fields,
  })
  const wrapper = mount(component)
  try {
    await flushPromises()
    const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
    const { chromium } = require('@playwright/test')
    const browser = await chromium.launch({ headless: true })
    try {
      const page = await browser.newPage({ colorScheme })
      await page.setContent(`<style>body { font-size: 16px; } [data-tile-name="styled"] { ${hooks} }</style>
        <section data-tile-name="plain"><div></div></section>
        <section data-tile-name="styled"><div></div></section>`)
      const css = readFileSync('src/styles.css', 'utf8').replace(/^@import[^\n]+\n/gm, '')
      await page.evaluate(({ markup, css, hostStyles }: { markup: string, css: string, hostStyles: string }) => {
        for (const tile of document.querySelectorAll('section > div')) {
          const root = tile.attachShadow({ mode: 'open' })
          root.innerHTML = `<style>
            :host { --p-text-color: rgb(20, 30, 40); --p-text-muted-color: rgb(80, 90, 100);
              --p-success-800: green; --p-danger-700: maroon;
              --p-success-300: lime; --p-danger-300: pink; width: 400px; height: 300px; }
            ${css}
            :host { ${hostStyles} }
          </style>${markup}`
        }
      }, { markup: wrapper.html({ raw: true }), css, hostStyles })
      for (const [selector, property, fallback, override] of styles) {
        for (const [name, expected] of [['plain', fallback], ['styled', override]]) {
          const value = await page.locator(`[data-tile-name="${name}"] ${selector}`).evaluate(
            (element: HTMLElement, property: string) => getComputedStyle(element).getPropertyValue(property), property,
          )
          expect(value, `${name} ${selector} ${property}`).toBe(expected)
        }
      }
    }
    finally { await browser.close() }
  }
  finally { wrapper.unmount() }
}

const chromium = it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)

chromium('keeps the text below a lead figure small, with the chip at its size', async () => {
  const claim = { up: 'Ahead of last month', down: 'Behind last month', flat: 'Level with last month' }
  const selectors = ['.dash-kpi__baseline', '.dash-kpi__caption', '.dash-kpi__delta']
  for (const [width, size] of [[240, '16px'], [350, '16px'], [560, '18px'], [900, '18px']] as const)
    await check(Kpi, { value: 137, previous: 100 }, { size: 'hero', claim }, { previous: 'previous' }, '', selectors.map(selector => [selector, 'font-size', size, size]), 'light', `width: ${width}px;`)
  // The other cards keep their sizes.
  for (const size of ['support', undefined])
    await check(Kpi, { value: 137, previous: 100 }, { size, claim }, { previous: 'previous' }, '', [
      ['.dash-kpi__baseline', 'font-size', '13px', '13px'], ['.dash-kpi__caption', 'font-size', '14px', '14px'], ['.dash-kpi__delta', 'font-size', '13px', '13px'],
    ], 'light', 'width: 560px;')
}, 60_000)

chromium('inherits KPI figure and favourable comparison styles through the tile shadow root', async () => {
  await check(Kpi, { value: 42, previous: 21 }, { label: 'Total calls' }, { previous: 'previous' }, `
    --dash-kpi-value-color: ${red}; --dash-kpi-value-size: 48px; --dash-kpi-value-weight: 800;
    --dash-tile-title-color: black; --dash-kpi-label-color: ${red}; --dash-kpi-delta-positive-color: ${red};
  `, [
    ['.dash-kpi__value', 'color', normal, red],
    ['.dash-kpi__value', 'font-size', '32px', '48px'],
    ['.dash-kpi__value', 'font-weight', '600', '800'],
    ['.dash-kpi__label', 'color', muted, red],
    ['.dash-kpi__delta--good', 'color', 'rgb(0, 128, 0)', red],
  ])
}, 30_000)

chromium('inherits the KPI unfavourable comparison colour through the tile shadow root', async () => {
  await check(Kpi, { value: 21, previous: 42 }, {}, { previous: 'previous' }, `--dash-kpi-delta-negative-color: ${red};`, [
    ['.dash-kpi__delta--bad', 'color', 'rgb(128, 0, 0)', red],
  ])
}, 30_000)

chromium.each([
  [42, 21, 'good', 'positive', 'rgb(0, 255, 0)'],
  [21, 42, 'bad', 'negative', 'rgb(255, 192, 203)'],
] as const)('inherits the dark KPI delta hook for %s compared with %s', async (value, previous, tone, hook, fallback) => {
  await check(Kpi, { value, previous }, {}, { previous: 'previous' }, `--dash-kpi-delta-${hook}-color: ${red};`, [
    [`.dash-kpi__delta--${tone}`, 'color', fallback, red],
  ], 'dark')
}, 30_000)

chromium('inherits stats label and value colours through the tile shadow root', async () => {
  await check(Stats, { calls: 42 }, { items: [{ field: 'calls', label: 'Calls' }] }, {}, `
    --dash-stats-value-color: ${red}; --dash-stats-label-color: ${red};
  `, [
    ['.dash-stats dd', 'color', normal, red],
    ['.dash-stats dt', 'color', muted, red],
  ])
}, 30_000)

chromium('inherits the plain text colour and size through the tile shadow root', async () => {
  await check(Text, { text: 'Notes' }, {}, {}, `--dash-text-color: ${red}; --dash-text-size: 24px;`, [
    ['.dash-text__plain', 'color', normal, red],
    ['.dash-text__plain', 'font-size', '16px', '24px'],
  ])
}, 30_000)

for (const [label, component, first, second] of [
  ['Chart.js', Chart, 'rgb(170, 68, 153)', 'rgb(136, 204, 238)'],
  ['ECharts', ECharts, 'rgb(37, 99, 235)', 'rgb(13, 148, 136)'],
] as const) {
  chromium(`inherits the title and first ${label} palette colour through the tile shadow root`, async () => {
    await check(component, chartData, { label: 'Calls', kind: 'bar' }, { x: 'x', y: ['y'] }, `
      --dash-tile-title-color: ${red}; --dash-chart-accent: ${red};
      --dash-tile-title-size: 19px; --dash-tile-title-weight: 700;
    `, [
      ['.dash-chart__title', 'color', normal, red],
      ['.dash-chart__title', 'font-size', '14px', '19px'],
      ['.dash-chart__title', 'font-weight', '600', '700'],
      ['.dash-probe--series-1', 'color', first, red],
      ['.dash-probe--series-2', 'color', second, second],
    ])
  }, 30_000)
}

// T278a: the first series reads var(--dash-chart-accent, var(--dash-hero-accent, <slot 1>)). A hero frame sets the hero
// variable (dashboard-layout styles.css), a page accent on the board sets the chart variable, and the accent wins.
const blue = 'rgb(0, 0, 255)'
for (const [label, component, first, second] of [
  ['Chart.js', Chart, 'rgb(170, 68, 153)', 'rgb(136, 204, 238)'],
  ['ECharts', ECharts, 'rgb(37, 99, 235)', 'rgb(13, 148, 136)'],
] as const) {
  chromium(`colours the first ${label} series with the hero accent and lets a page accent win`, async () => {
    // A hero frame: the hero accent replaces slot 1 only. A plain frame sets nothing and keeps slot 1.
    await check(component, chartData, { label: 'Calls', kind: 'bar' }, { x: 'x', y: ['y'] }, `--dash-hero-accent: ${red};`, [
      ['.dash-probe--series-1', 'color', first, red],
      ['.dash-probe--series-2', 'color', second, second],
    ])
    // A page accent set on the board wins over the hero accent.
    await check(component, chartData, { label: 'Calls', kind: 'bar' }, { x: 'x', y: ['y'] }, `--dash-hero-accent: ${red}; --dash-chart-accent: ${blue};`, [
      ['.dash-probe--series-1', 'color', first, blue],
      ['.dash-probe--series-2', 'color', second, second],
    ])
  }, 60_000)
}

for (const [label, component, fallback] of [['Chart.js', Chart, 'rgb(170, 68, 153)'], ['ECharts', ECharts, 'rgb(37, 99, 235)']] as const) {
  chromium(`uses the hex fallback when a ${label} theme token is not a colour`, async () => {
    await check(component, chartData, { label: 'Calls', kind: 'bar' }, { x: 'x', y: ['y'] }, '--p-primary-color: 12px;', [
      ['.dash-probe--series-1', 'color', fallback, fallback],
    ])
  })

  chromium(`resolves the semantic, legacy and dashboard palette for ${label}`, async () => {
    const semantics = `--p-primary-color: ${normal}; --p-accent-color: ${muted};`
    const legacy = `--wippy-chart-1: ${blue}; --wippy-chart-2: ${red};`
    await check(component, chartData, { label: 'Calls', kind: 'bar' }, { x: 'x', y: ['y'] }, legacy, [
      ['.dash-probe--series-1', 'color', normal, blue],
      ['.dash-probe--series-2', 'color', muted, red],
    ], 'light', semantics)
    await check(component, chartData, { label: 'Calls', kind: 'bar' }, { x: 'x', y: ['y'] },
      `--dash-chart-1: ${red}; --dash-chart-2: ${blue};`, [
        ['.dash-probe--series-1', 'color', blue, red],
        ['.dash-probe--series-2', 'color', red, blue],
      ], 'light', `${semantics} ${legacy}`)
  }, 60_000)
}

const statusTones = {
  Ready: 'good', Waiting: 'warning', Failed: 'bad', Idle: 'neutral', New: 'info',
}
const statusValues = [...Object.keys(statusTones), 'Other']
const statusData = {
  fields: [{ name: 'status', type: 'string' }],
  rows: [...statusValues.map(value => [value]), [null]],
}
const statusOptions = { column_formats: { status: { format: 'status', tones: statusTones } } }

it('renders each table status tone with its original text and a decorative dot', async () => {
  host.data = statusData
  host.props = ref({
    'tile-id': 'jobs', 'request-id': 'r1', 'data-sources': { main: { url: '/point', args: {} } },
    options: statusOptions, fields: {},
  })
  const wrapper = mount(Table)
  try {
    await flushPromises()
    const chips = wrapper.findAll('.dash-table__status')
    expect(chips.map(chip => chip.text())).toEqual(statusValues)
    expect(chips.map(chip => chip.attributes('data-tone'))).toEqual([...Object.values(statusTones), 'neutral'])
    expect(chips.every(chip => chip.get('.dash-table__status-dot').attributes('aria-hidden') === 'true')).toBe(true)
    expect(wrapper.get('td[data-missing]').text()).toBe('No status')
  }
  finally { wrapper.unmount() }
})

const statusPalettes = [
  ['good', 'success', 'rgb(22, 101, 52)', 'rgb(220, 252, 231)', 'rgb(187, 247, 208)', 'rgb(5, 46, 22)'],
  ['warning', 'warn', 'rgb(133, 77, 14)', 'rgb(254, 249, 195)', 'rgb(254, 240, 138)', 'rgb(66, 32, 6)'],
  ['bad', 'danger', 'rgb(153, 27, 27)', 'rgb(254, 226, 226)', 'rgb(254, 202, 202)', 'rgb(69, 10, 10)'],
  ['neutral', 'surface', 'rgb(39, 39, 42)', 'rgb(244, 244, 245)', 'rgb(228, 228, 231)', 'rgb(9, 9, 11)'],
  ['info', 'info', 'rgb(30, 64, 175)', 'rgb(219, 234, 254)', 'rgb(191, 219, 254)', 'rgb(23, 37, 84)'],
] as const

function luminance(rgb: string) {
  const channels = rgb.match(/\d+/g) ?? []
  return channels.reduce((sum, channel, index) => {
    const srgb = Number(channel) / 255
    const linear = srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
    return sum + linear * ([0.2126, 0.7152, 0.0722][index] ?? 0)
  }, 0)
}

it('keeps the light and dark status palette fixtures at WCAG AA text contrast', () => {
  for (const [tone, , lightText, lightBg, darkText, darkBg] of statusPalettes) {
    for (const [fg, bg] of [[lightText, lightBg], [darkText, darkBg]] as const) {
      const a = luminance(fg)
      const b = luminance(bg)
      expect((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), tone).toBeGreaterThanOrEqual(4.5)
    }
  }
})

for (const mode of ['light', 'dark'] as const) {
  chromium(`uses the tone hooks of the chips in both chart probes in ${mode} mode`, async () => {
    for (const component of [Chart, ECharts]) {
      await check(component, chartData, { kind: 'doughnut', tones: { A: 'good' } }, { x: 'x', y: 'y' },
        `--dash-status-good: ${red};`,
        [['.dash-probe--tone[data-tone="good"]', 'color', mode === 'light' ? 'color(srgb 0 0.441176 0)' : 'rgb(0, 150, 0)', red]],
        mode, '--p-success-500: rgb(0, 150, 0);')
    }
  }, 30_000)

  chromium(`renders table status chips from ${mode} theme tokens and inherits the page hooks`, async () => {
    const hostStyles = statusPalettes.map(([, palette, lightText, lightBg, darkText, darkBg]) =>
      `--p-${palette}-${palette === 'surface' ? 600 : 800}: ${lightText}; --p-${palette}-100: ${lightBg};
       --p-${palette}-400: ${darkText}; --p-${palette}-950: ${darkBg};`,
    ).join('')
    const hooks = statusPalettes.map(([tone]) => `--dash-status-${tone}: ${red};`).join('')
    const styles = statusPalettes.flatMap<StyleCheck>(([tone, , lightText, lightBg, darkText, darkBg], index) => {
      const [fg, bg] = mode === 'light' ? [lightText, lightBg] : [darkText, darkBg]
      const chip = `tbody tr:nth-child(${index + 1}) .dash-table__status[data-tone="${tone}"]`
      return [
        [chip, 'color', fg, red],
        [chip, 'background-color', bg, bg],
        [`${chip} .dash-table__status-dot`, 'background-color', fg, red],
      ]
    })
    const neutral = statusPalettes[3]
    styles.push(['tbody tr:nth-child(6) .dash-table__status[data-tone="neutral"]', 'color', mode === 'light' ? neutral[2] : neutral[4], red])
    await check(Table, statusData, statusOptions, {}, hooks, styles, mode, hostStyles)
  }, 30_000)
}


chromium('caps the narrow Check O status doughnut and keeps its total in the middle', async () => {
  const status = {
    fields: [{ name: 'status', type: 'string' }, { name: 'sessions', type: 'number' }],
    rows: [['active', 4], ['idle', 9], ['waiting', 4], ['failed', 3]],
  }
  const options = {
    kind: 'doughnut', size: 'values', label: 'Exact session status counts', unit: ' sessions',
    tones: { active: 'good', failed: 'bad', idle: 'neutral', waiting: 'warning' },
  }
  await check(Chart, status, options, { x: 'status', y: ['sessions'] }, '', [
    ['.dash-chart__plot', 'width', '160px', '160px'],
    ['.dash-chart__plot', 'height', '160px', '160px'],
    // The text stays inside the hole.
    ['.dash-ring__total', 'width', '96px', '96px'],
  ], 'light', 'width: 248px; height: 320px;')
}, 30_000)

chromium('keeps compact dates on one line and exposes the timestamp in accessible text', async () => {
  const value = '2025-01-02T00:05:00Z'
  const data = { fields: [{ name: 'at', type: 'time' }], rows: [[value]] }
  await check(Table, data, { column_formats: { at: { format: 'datetime', style: 'compact' } } }, {}, '', [
    [`time[datetime="${value}"] [aria-hidden=true]`, 'white-space', 'nowrap', 'nowrap'],
    [`time[datetime="${value}"] .dash-sr-only`, 'position', 'absolute', 'absolute'],
  ], 'light', 'width: 320px;')
}, 30_000)
