// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The harness of the Chromium test of rows with content height (rows.browser.test.ts). It draws the real board with the
// real tiles: each tile element mounts the Vue component of dash-tiles in a shadow root with the CSS of dash-tiles, and
// its attributes become props, as in the app. The renderers of the Host are stand-ins, unless the page defined the real
// ones before: `wippy-chartjs` (a canvas of at least 200 px), `wippy-echarts` and `wippy-markdown` (paragraphs with margins).
import { createApp, ref } from 'vue'
import type { Component } from 'vue'
import PrimeVue from 'primevue/config'
import cardStyles from '@wippy-fe/theme/primevue/card.css?inline'
import BoardShell from './board-shell.vue'
import { EMIT, PROPS } from './rows.stubs'
import stylesText from '../styles.css?inline'
import layoutCss from '../../vendor/layout/style.css?inline'
import tileStyles from '../../../dash-tiles/src/styles.css?inline'
import DashArtifact from '../../../dash-tiles/src/app/dash-artifact.vue'
import DashChart from '../../../dash-tiles/src/app/dash-chart.vue'
import DashECharts from '../../../dash-tiles/src/app/dash-echarts.vue'
import DashKpi from '../../../dash-tiles/src/app/dash-kpi.vue'
import DashStats from '../../../dash-tiles/src/app/dash-stats.vue'
import DashTable from '../../../dash-tiles/src/app/dash-table.vue'
import DashText from '../../../dash-tiles/src/app/dash-text.vue'
import pkg from '../../package.json'

const BOARD_PROPS = Object.fromEntries(Object.entries(pkg.wippy.props.properties as Record<string, { type: string }>).map(([name, def]) => [name, def.type]))
const TILE_PROPS = { 'tile-id': 'string', 'data-sources': 'object', 'actions': 'object', 'fields': 'object', 'options': 'object', 'params': 'object', 'event-bindings': 'object', 'mode': 'string', 'size-class': 'string', 'refreshing': 'string', 'request-id': 'string' }
const camel = (name: string) => name.replace(/-([a-z])/g, (_match, letter: string) => letter.toUpperCase())

function defineElement(tag: string, component: Component, types: Record<string, string>, styles: string, key: (name: string) => string) {
  customElements.define(tag, class extends HTMLElement {
    static get observedAttributes() { return Object.keys(types) }
    private readonly props = ref<Record<string, unknown>>({})
    private mounted = false

    private read() {
      this.props.value = Object.fromEntries(Object.entries(types).flatMap(([name, type]) => {
        const raw = this.getAttribute(name)
        return raw === null ? [] : [[key(name), type === 'object' ? JSON.parse(raw) : type === 'boolean' ? raw !== 'false' : raw]]
      }))
    }

    attributeChangedCallback() { this.read() }

    connectedCallback() {
      if (this.mounted)
        return
      this.mounted = true
      this.read()
      const shadow = this.attachShadow({ mode: 'open' })
      const style = document.createElement('style')
      style.textContent = styles
      const container = document.createElement('div')
      shadow.append(style, container)
      const app = createApp(component)
      app.use(PrimeVue)
      app.provide(PROPS, this.props)
      app.provide(EMIT, (name: string, detail: unknown) => this.dispatchEvent(new CustomEvent(name, { bubbles: true, composed: true, detail })))
      app.mount(container)
    }
  })
}

const TILES: Record<string, Component> = { 'dash-artifact': DashArtifact, 'dash-chart': DashChart, 'dash-echarts': DashECharts, 'dash-kpi': DashKpi, 'dash-stats': DashStats, 'dash-table': DashTable, 'dash-text': DashText }
for (const [tag, component] of Object.entries(TILES))
  defineElement(tag, component, TILE_PROPS, tileStyles, name => name)
defineElement('test-board', BoardShell, BOARD_PROPS, layoutCss + stylesText + cardStyles, camel)

/** A drawing that fills its place and never gets lower than 200 px, like the Chart.js component of the Host. */
if (!customElements.get('wippy-chartjs')) {
  customElements.define('wippy-chartjs', class extends HTMLElement {
    connectedCallback() {
      this.attachShadow({ mode: 'open' }).innerHTML = '<style>canvas{display:block;width:100%;height:100%;min-height:200px;background:linear-gradient(0deg,#b4301f33,#b4301f88)}</style><canvas></canvas>'
    }
  })
}

/** The ECharts component of the Host: a drawing without a least height, which reports that it is ready. */
if (!customElements.get('wippy-echarts')) {
  customElements.define('wippy-echarts', class extends HTMLElement {
    connectedCallback() {
      this.attachShadow({ mode: 'open' }).innerHTML = '<style>canvas{display:block;width:100%;height:100%;background:linear-gradient(0deg,#b4301f33,#b4301f88)}</style><canvas></canvas>'
      requestAnimationFrame(() => this.dispatchEvent(new CustomEvent('chart-rendered')))
    }
  })
}

if (!customElements.get('wippy-markdown')) {
  customElements.define('wippy-markdown', class extends HTMLElement {
    private text = ''
    set content(value: string) {
      this.text = value
      this.draw()
    }

    connectedCallback() { this.draw() }

    private draw() {
      const root = this.shadowRoot ?? this.attachShadow({ mode: 'open' })
      root.innerHTML = '<style>p{margin:1em 0;font-size:.875rem;line-height:1.5}</style>'
      for (const text of this.text.split(/\n{2,}/))
        root.append(Object.assign(document.createElement('p'), { textContent: text }))
    }
  })
}

/** An artifact that has a height of its own, and one that fills its place. */
customElements.define('test-note', class extends HTMLElement {
  connectedCallback() { this.attachShadow({ mode: 'open' }).innerHTML = '<div style="height:150px;background:#8884">A block of 150 px</div>' }
})
customElements.define('test-filler', class extends HTMLElement {
  connectedCallback() { this.attachShadow({ mode: 'open' }).innerHTML = '<div style="height:100%;background:#8884">A block that fills its place</div>' }
})
