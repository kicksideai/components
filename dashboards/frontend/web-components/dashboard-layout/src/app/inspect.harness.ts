// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The harness of the Chromium test of inspect mode (inspect.browser.test.ts). The test bundles this file with the
// real board (board-shell.vue, dashboard-board.vue, tile-frame.vue), the real layout package and the real CSS
// (styles.css and the layout package's own). It defines two elements:
//   <test-board>  a stand-in for the web component: attributes become the props of the board, in a shadow root.
//   <test-tile>   a tile that reports `ready` and draws one of these contents: plain; cut (a caption that a box of
//                 60 px cuts by `cut` px); ellipsis (a line that ends in an ellipsis); scroll (a chart viewport that
//                 scrolls sideways by design); scroll-tall (the same viewport, with content that is 40 px too tall);
//                 sr-only (text that is hidden for the eye on purpose, wider than its 1 px box); root-scroll (the tile's
//                 own scroll box, 34 px too tall); nested-scroll (a scroll box inside the tile's scroll box, with
//                 content that a viewer can scroll to);
//                 error (the tile reports an error with a message that is longer than the frame).
import { createApp, ref } from 'vue'
import type { App } from 'vue'
import PrimeVue from 'primevue/config'
import BoardShell from './board-shell.vue'
import { PROPS } from './inspect.stubs'
import stylesText from '../styles.css?inline'
import layoutCss from '../../vendor/layout/style.css?inline'
import pkg from '../../package.json'

const SCHEMA = pkg.wippy.props.properties as Record<string, { type: string, default?: unknown }>
const camel = (name: string) => name.replace(/-([a-z])/g, (_match, letter: string) => letter.toUpperCase())

class TestBoard extends HTMLElement {
  static get observedAttributes() { return Object.keys(SCHEMA) }

  private readonly props = ref<Record<string, unknown>>({})
  private app: App | null = null

  private read() {
    const next: Record<string, unknown> = {}
    for (const [name, def] of Object.entries(SCHEMA)) {
      const raw = this.getAttribute(name)
      if (raw === null) {
        if (def.default !== undefined)
          next[camel(name)] = def.default
        continue
      }
      next[camel(name)] = def.type === 'object' ? JSON.parse(raw) : raw
    }
    this.props.value = next
  }

  attributeChangedCallback() {
    this.read()
  }

  connectedCallback() {
    if (this.app)
      return
    this.read()
    const shadow = this.shadowRoot ?? this.attachShadow({ mode: 'open' })
    const style = document.createElement('style')
    style.textContent = layoutCss + stylesText
    // A desktop browser with classic scrollbars takes room for them, and the board reserves a gutter for its own.
    // Headless Chromium on a Mac draws overlay scrollbars, so the test asks for classic ones of 15 px.
    if (this.hasAttribute('classic-scrollbars'))
      style.textContent += '*::-webkit-scrollbar{width:15px;height:15px}*::-webkit-scrollbar-thumb{background:#888}'
    const container = document.createElement('div')
    shadow.append(style, container)
    this.app = createApp(BoardShell)
    this.app.use(PrimeVue)
    this.app.provide(PROPS, this.props)
    this.app.mount(container)
  }

  disconnectedCallback() {
    this.app?.unmount()
    this.app = null
    this.shadowRoot?.replaceChildren()
  }
}

const READ_AT = '2026-01-01T00:00:00Z'

class TestTile extends HTMLElement {
  static get observedAttributes() { return ['options', 'request-id'] }

  private draw() {
    // A test that mounts a real tile in this shadow root sets `data-real`, and the tile keeps its content.
    if (this.hasAttribute('data-real'))
      return
    const root = this.shadowRoot ?? this.attachShadow({ mode: 'open' })
    const options = JSON.parse(this.getAttribute('options') ?? '{}') as { kind?: string, cut?: number, focal?: number }
    let body = '<div style="height:40px">A number and its caption</div>'
    if (options.kind === 'kpi')
      body = `<div class="dash-kpi__value" style="font-size:${options.focal ?? 30}px">38%</div>`
    if (options.kind === 'large-kpi')
      body = `<div class="dash-kpi dash-kpi--hero"><p class="dash-kpi__value" style="margin:0;width:248px;max-width:100%;font:${options.focal}px/1.2 Arial,sans-serif;letter-spacing:-1px;overflow-wrap:anywhere"><span>1240000</span></p></div>`
    if (options.kind === 'table') {
      const rows = Array.from({ length: 20 }, (_, i) => `<tr><td>${i + 1}</td><td>Idle</td></tr>`).join('')
      body = `<div class="dash-table" style="height:360px;overflow:auto"><table style="border-collapse:collapse"><caption style="height:20px">20 most recent sessions</caption><tbody>${rows}</tbody></table></div><style>td{height:20px;padding:0;line-height:20px;font-size:14px}</style>`
    }
    if (options.kind === 'bare-kpi')
      body = '<div class="dash-kpi"><p class="dash-kpi__value">351</p></div>'
    if (options.kind === 'time')
      body = '<div data-time-chart="true">Time chart</div>'
    if (options.kind === 'full')
      body = '<div style="height:100%">A full tile</div>'
    if (options.kind === 'cut')
      body = `<div class="box" style="height:60px;overflow:hidden"><p style="margin:0;height:${60 + (options.cut ?? 0)}px">A caption that the box cuts</p></div>`
    if (options.kind === 'scroll')
      body = '<div class="dash-chart__viewport dash-chart__viewport--scrolls" style="height:80px;overflow-x:auto;overflow-y:hidden"><div style="width:2000px;height:40px"></div></div>'
    if (options.kind === 'ellipsis')
      body = '<div style="width:80px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">A caption that is much longer than its box</div>'
    if (options.kind === 'scroll-tall')
      body = '<div class="dash-chart__viewport dash-chart__viewport--scrolls" style="height:60px;overflow-x:auto;overflow-y:hidden"><div style="width:2000px;height:100px"></div></div>'
    if (options.kind === 'sr-only')
      body = '<div style="height:40px">A number<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap">Text for screen readers that is much wider and taller than its box<br>second line<br>third line</span></div>'
    if (options.kind === 'root-scroll')
      body = '<div style="height:60px;overflow:auto"><div style="height:94px">A caption that the tile scrolls</div></div>'
    if (options.kind === 'nested-scroll')
      body = '<div style="height:80px;overflow:auto"><div style="height:60px;overflow:auto"><div style="height:300px;width:900px">Rows that a viewer scrolls to</div></div></div>'
    root.innerHTML = body
  }

  attributeChangedCallback(name: string) {
    if (name === 'options')
      this.draw()
    // The board sets `request-id` last. The frame ignores a state that carries another id.
    if (name === 'request-id') {
      this.draw()
      const failing = (JSON.parse(this.getAttribute('options') ?? '{}') as { kind?: string }).kind === 'error'
      this.dispatchEvent(new CustomEvent('render-state', {
        bubbles: true,
        composed: true,
        detail: failing
          ? { request_id: this.getAttribute('request-id'), status: 'error', error: { code: 'failed', message: 'This message is much too long for its frame. '.repeat(400) } }
          : { request_id: this.getAttribute('request-id'), status: 'ready', computed_at: READ_AT, data_as_of: READ_AT, source_title: 'test', has_data: true },
      }))
    }
  }
}

customElements.define('test-board', TestBoard)
customElements.define('test-tile', TestTile)
