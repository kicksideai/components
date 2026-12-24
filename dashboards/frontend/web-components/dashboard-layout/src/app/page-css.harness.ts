// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { createApp, ref } from 'vue'
import DashKpi from '../../../dash-tiles/src/app/dash-kpi.vue'
import DashChart from '../../../dash-tiles/src/app/dash-chart.vue'
import DashEcharts from '../../../dash-tiles/src/app/dash-echarts.vue'
import { PROPS } from './inspect.stubs'
import cardStyles from '@wippy-fe/theme/primevue/card.css?inline'
import './inspect.harness'

document.addEventListener('test-render-card-styles', (event) => {
  const root = (event as CustomEvent<ShadowRoot>).detail
  const style = document.createElement('style')
  style.textContent = cardStyles
  // The host's PrimeVue sheet comes after the board's own inline sheet, as in the app.
  root.append(style)
})

// Keep the real frame and its test host. Mount the real KPI in that host's shadow root.
document.addEventListener('test-render-kpi', (event) => {
  const tile = (event as CustomEvent<Element>).detail
  const root = tile.shadowRoot
  if (!root)
    throw new Error('Missing test tile shadow root')
  const target = document.createElement('div')
  root.replaceChildren(target)
  const app = createApp(DashKpi)
  app.provide(PROPS, ref({
    'tile-id': 'kpi',
    'request-id': 'test-kpi',
    'data-sources': { main: { url: '/test-kpi', args: {} } },
    'options': { unit: 'calls' },
  }))
  app.mount(target)
})

// The real chart tiles in the shadow root of a test tile. `wippy-chartjs` and `wippy-echarts` are not defined here, so
// each stays an unknown element that carries the attributes that the tile hands to the plotter: `data` for Chart.js,
// `palette` and `options` for ECharts. The test reads those attributes, the colour inputs of the renderer.
document.addEventListener('test-render-chart', (event) => {
  const { tile, kind } = (event as CustomEvent<{ tile: Element, kind: 'chartjs' | 'line' | 'ring' }>).detail
  const root = tile.shadowRoot
  if (!root)
    throw new Error('Missing test tile shadow root')
  tile.setAttribute('data-real', '')
  const target = document.createElement('div')
  root.append(target)
  const app = createApp(kind === 'chartjs' ? DashChart : DashEcharts)
  const ring = kind === 'ring'
  app.provide(PROPS, ref({
    'tile-id': kind,
    'request-id': `test-${kind}`,
    'data-sources': { main: { url: ring ? '/test-ring' : '/test-chart', args: {} } },
    'options': kind === 'chartjs' ? { kind: 'bar', label: 'Calls' } : ring ? { kind: 'ring', label: 'Share' } : { kind: 'line', label: 'Calls' },
    'fields': ring ? { value: 'value', total: 'total' } : { x: 'x', y: ['y', 'z'] },
  }))
  app.mount(target)
})
