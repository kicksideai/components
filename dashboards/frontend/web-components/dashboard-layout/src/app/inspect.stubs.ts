// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Stand-ins for the two Host packages that the board imports, for the Chromium harness of inspect mode
// (inspect.harness.ts, inspect.browser.test.ts). The test build aliases `@wippy-fe/webcomponent-vue` and
// `@wippy-fe/proxy` to this file. It is not part of the shipped component.
import { inject, ref } from 'vue'
import type { Ref } from 'vue'

export const PROPS = Symbol('inspect-harness-props')

export const useProps = <T>(): Ref<T> => inject(PROPS) as Ref<T>
export const useEvents = () => () => {}
export const usePropsErrors = () => ref<string[]>([])

/** The harness defines its test tile itself, so there is nothing to load. */
export const loadByTagName = () => Promise.resolve()

// The chart tiles of the colour test (page-css.browser.test.ts) read these two frames. Every other tile reads one value.
const CHART_FRAME = { fields: [{ name: 'x', type: 'string' }, { name: 'y', type: 'number' }, { name: 'z', type: 'number' }], rows: [['A', 1, 2], ['B', 2, 3]] }
const RING_FRAME = { fields: [{ name: 'value', type: 'number' }, { name: 'total', type: 'number' }], rows: [[3, 4]] }
// The table tiles of the scroll cue test (scroll-cue.browser.test.ts): a table of eight rows that is too
// wide for a phone, and one of two rows that fits.
const USAGE = ['claude-fable-4-6', 'claude-sonnet-4-6', 'claude-haiku-4-5', 'gpt-5', 'gpt-5-mini', 'gemini-3-pro', 'gemini-3-flash', 'deepseek-v4']
const table = (count: number, more: string[] = []) => ({
  schema: 'kickside.dashboard_frame',
  fields: [{ name: 'model', type: 'string' }, ...['calls', 'tokens', ...more].map(name => ({ name, type: 'number' }))],
  rows: USAGE.slice(0, count).map((model, i) => [model, 40 - i * 3, 534_297 - i * 61_000, ...more.map(() => 120_400 - i * 9_000)]),
})
const frameFor = (url: string) => url.includes('/test-chart') ? CHART_FRAME
  : url.includes('/test-ring') ? RING_FRAME
    : url.includes('/test-table-short') ? table(2)
      : url.includes('/test-table') ? table(8, ['prompt', 'completion', 'cached']) : { value: 1240000 }
export const api = {
  get: (url?: string) => Promise.resolve({ status: 200, data: { state: 'ready', data: frameFor(typeof url === 'string' ? url : '') } }),
}
export const on = () => () => {}
export const host = {}
