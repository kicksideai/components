// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The harness of the Chromium test of the table scroll cue (scroll-cue.browser.test.ts).
// It adds to the board harness (inspect.harness.ts) two events that mount a real tile in the shadow root of a test
// tile: the table tile (`test-render-table`) and the KPI tile (`test-render-kpi`). The tile reads the frame that
// the stand-in proxy returns for its data source (inspect.stubs.ts).
import { createApp, ref } from 'vue'
import DashKpi from '../../../dash-tiles/src/app/dash-kpi.vue'
import DashTable from '../../../dash-tiles/src/app/dash-table.vue'
import { PROPS } from './inspect.stubs'
import cardStyles from '@wippy-fe/theme/primevue/card.css?inline'
import './inspect.harness'

document.addEventListener('test-render-card-styles', (event) => {
  const style = document.createElement('style')
  style.textContent = cardStyles
  // The host's PrimeVue sheet comes after the board's own inline sheet, as in the app.
  ;(event as CustomEvent<ShadowRoot>).detail.append(style)
})

function mountReal(tile: Element, styles: string, component: typeof DashTable | typeof DashKpi, props: Record<string, unknown>) {
  const root = tile.shadowRoot
  if (!root)
    throw new Error('Missing test tile shadow root')
  tile.setAttribute('data-real', '')
  const style = document.createElement('style')
  style.textContent = styles
  const target = document.createElement('div')
  target.style.height = '100%'
  root.replaceChildren(style, target)
  const app = createApp(component)
  app.provide(PROPS, ref(props))
  app.mount(target)
}

document.addEventListener('test-render-table', (event) => {
  const { tile, styles, url, label } = (event as CustomEvent<{ tile: Element, styles: string, url: string, label: string }>).detail
  mountReal(tile, styles, DashTable, {
    'tile-id': 'table',
    'request-id': 'test-table',
    'data-sources': { main: { url, args: {} } },
    'options': { label },
  })
})

document.addEventListener('test-render-kpi', (event) => {
  const { tile, styles } = (event as CustomEvent<{ tile: Element, styles: string }>).detail
  mountReal(tile, styles, DashKpi, {
    'tile-id': 'kpi',
    'request-id': 'test-kpi',
    'data-sources': { main: { url: '/test-kpi', args: {} } },
    'options': { label: 'Calls', unit: ' calls' },
  })
})
