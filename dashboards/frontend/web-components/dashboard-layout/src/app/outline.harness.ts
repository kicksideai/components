// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The harness of the Chromium test of the page outline (outline.browser.test.ts). It adds to the harness of inspect mode
// (inspect.harness.ts: the real board in <test-board>) tiles that draw the shapes of the real tiles, in shadow roots:
//   dash-kpi      label, value and delta parts, a probe, and a copy of the value for screen readers
//                 (the probes and the copy carry a part name too, to prove that a hidden box is dropped with it; the
//                 delta has two part names; `customer-123` is a part name that the tile derives from data and declares nowhere)
//   dash-table    a caption, a head with three header cells and seven rows of three cells (parts)
//   dash-text     a nested component (<wippy-markdown part="body">) that has a shadow tree with a part, not exported
//   dash-chart    a title part, a figure with probes of no size, a hidden copy of the data, and a canvas
//   dash-slot     a nested component with a <slot>: a slotted part, a fallback, and parts that a host exports (`chip` under two aliases)
//   dash-stats    a list of eight items, each with a label and a value
//   dash-echarts  a title, a ring with a value and a caption, a context line, a legend with swatches, and a denominator
//   dash-select   a label and a control (a header control)
// The tile draws what its tag says. Its `options` carry `variant`, which sets the colour of its value, so that tiles of
// one type can differ. The exports are on the window, so that the test can call the walker and the builder directly.
import './inspect.harness'
import { composedElements } from '../lib/inspect'
import { buildOutline } from '../lib/outline'

const READ_AT = '2026-01-01T00:00:00Z'

const SHARED = `
  :host { display: block; color: var(--p-text-color); font: 14px/1.2 Arial, sans-serif }
  .root { padding: 8px }
  p { margin: 0 }
  td, th { padding: 0 }
  [part="label"] { color: var(--p-text-muted-color); font-weight: 500 }
  [part="value"] { font-size: 32px; font-weight: 600 }
  [part~="delta"] { color: var(--tone); display: inline }
  [part="title"] { font-size: 15px; font-weight: 600 }
  [part="caption"] { font-size: 15px; font-weight: 600; padding: 4px 8px }
  [part="header-cell"] { color: var(--p-text-muted-color); font-weight: 600; background: var(--p-content-background) }
  [part="control"] { border-radius: 6px; padding: 4px 8px }
  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap }
  .probe { display: inline-block; width: 0; height: 0 }
  .gone { display: none }
`

function cells(tag: string, part: string, count: number, text: string): string {
  return Array.from({ length: count }, (_, i) => `<${tag} part="${part}">${text} ${i}</${tag}>`).join('')
}

interface DrawOptions {
  variant?: number
  /** The tile overrides a theme token in its own style context (`:host`). */
  override?: boolean
}

function draw(tag: string, { variant = 0, override = false }: DrawOptions): string {
  const tone = `<style>[part="value"]{color:hsl(${variant * 7 % 360} 60% 40%)}${override ? ':host{--p-text-muted-color:#ff0000}' : ''}</style>`
  if (tag === 'dash-kpi') {
    return `${tone}<div class="root"><p part="label">Calls</p><p part="value"><span>42</span><span class="sr" part="reader-copy">Forty-two copy for screen readers</span></p>`
      + '<span part="delta tone-good"><span>+3%</span></span><span part="customer-123">Acme</span><span class="probe" part="probe"></span><span class="gone" part="gone">probe</span></div>'
  }
  if (tag === 'dash-table') {
    const rows = Array.from({ length: 7 }, (_, i) => `<tr part="row">${cells('td', 'cell', 3, `row${i}`)}</tr>`).join('')
    return `<div class="root"><table><caption part="caption">Calls by model</caption><thead part="head"><tr>${cells('th', 'header-cell', 3, 'col')}</tr></thead><tbody>${rows}</tbody></table></div>`
  }
  if (tag === 'dash-text')
    return '<div class="root"><wippy-markdown part="body"></wippy-markdown></div>'
  if (tag === 'dash-chart') {
    return '<div class="root"><figure style="margin:0"><p part="title">Messages by day</p>'
      + '<span class="probe" part="probe"></span><span class="probe" part="probe"></span><span class="gone" part="gone">probe</span>'
      + '<span class="sr" part="reader-copy">January 5 messages, January 6 messages, a long copy of the data for screen readers</span>'
      + '<canvas width="200" height="80"></canvas></figure></div>'
  }
  if (tag === 'dash-slot') {
    return '<div class="root"><outline-card><p part="note">Slotted note</p><p slot="missing" part="lost">Taken by no slot</p></outline-card>'
      + '<outline-badges exportparts="chip:badge, chip:alias, chip:customer-123, hidden-chip:also"></outline-badges></div>'
  }
  if (tag === 'dash-stats') {
    const item = '<div part="item"><dt part="label">Sessions</dt><dd part="value">84,500</dd></div>'
    return `<div class="root"><dl part="list" style="margin:0">${item.repeat(8)}</dl></div>`
  }
  if (tag === 'dash-echarts') {
    return '<div class="root"><p part="title">Adoption</p><div part="ring-value">72%</div><div part="ring-caption">of seats</div><p part="context">Last 30 days</p>'
      + '<ul part="legend" style="margin:0;padding:0;list-style:none">'
      + '<li><span part="swatch" style="display:inline-block;width:8px;height:8px;background:#7a5af8"></span> Active</li>'
      + '<li><span part="swatch" style="display:inline-block;width:8px;height:8px;background:#98a2b3"></span> Idle</li></ul>'
      + '<span part="denominator">of 120</span><canvas width="120" height="120"></canvas></div>'
  }
  if (tag === 'dash-select')
    return '<label part="label">Model</label><select part="control"><option>all</option></select>'
  return ''
}

class OutlineTile extends HTMLElement {
  static get observedAttributes() { return ['options', 'request-id'] }

  private render() {
    const root = this.shadowRoot ?? this.attachShadow({ mode: 'open' })
    const options = JSON.parse(this.getAttribute('options') ?? '{}') as DrawOptions
    root.innerHTML = `<style>${SHARED}</style>${draw(this.localName, options)}`
  }

  attributeChangedCallback(name: string) {
    if (name === 'options')
      this.render()
    if (name === 'request-id') {
      this.render()
      this.dispatchEvent(new CustomEvent('render-state', {
        bubbles: true,
        composed: true,
        detail: { request_id: this.getAttribute('request-id'), status: 'ready', computed_at: READ_AT, data_as_of: READ_AT, source_title: 'test', has_data: true },
      }))
    }
  }
}

// A nested component with a slot: its own shadow tree has a part that the page cannot reach, and the light children are slotted.
class OutlineCard extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' }).innerHTML = '<style>:host{display:block}</style><div part="inner-frame"><slot></slot><slot name="footer"><span part="fallback">Fallback</span></slot></div>'
  }
}

// A nested component whose parts are exported by its host element: `chip` as `badge`, and `hidden-chip` as `also`.
class OutlineBadges extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' }).innerHTML = '<style>:host{display:block}</style><span part="chip">One</span><span part="hidden-chip">Two</span><span part="private">Three</span>'
  }
}

class MarkdownStandIn extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' }).innerHTML = '<style>:host{display:block}</style><p part="paragraph">Markdown text that the page cannot reach</p>'
  }
}

for (const tag of ['dash-kpi', 'dash-table', 'dash-text', 'dash-chart', 'dash-slot', 'dash-select', 'dash-stats', 'dash-echarts'])
  customElements.define(tag, class extends OutlineTile {})
customElements.define('outline-card', OutlineCard)
customElements.define('outline-badges', OutlineBadges)
customElements.define('wippy-markdown', MarkdownStandIn)

Object.assign(window, { composedElements, buildOutline })
