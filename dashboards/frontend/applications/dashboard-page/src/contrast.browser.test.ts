// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { createRequire } from 'node:module'
import { resolve } from 'node:path'
import { build } from 'vite'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import type { ContrastFinding } from './contrast'

// Chromium checks of the text contrast on a drawn board. Only a browser resolves the colours, the layers and the boxes,
// so the checks run when DASHBOARDS_PLAYWRIGHT_PACKAGE is set, like the other browser tests.

const PLAYWRIGHT = process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE
const WHITE = 'rgb(255, 255, 255)'

async function bundle(): Promise<string> {
  const result = await build({
    configFile: false,
    logLevel: 'silent',
    build: {
      write: false,
      minify: false,
      target: 'esnext',
      lib: { entry: resolve('src/contrast.ts'), formats: ['iife'], name: 'Contrast', fileName: () => 'contrast.js' },
    },
  })
  const { output } = (Array.isArray(result) ? result[0] : result) as { output: Array<{ type: string, code?: string }> }
  return output.find(item => item.type === 'chunk')!.code!
}

describe.skipIf(!PLAYWRIGHT)('the contrast of the text in Chromium', () => {
  let browser: any
  let page: any
  let code = ''

  beforeAll(async () => {
    code = await bundle()
    const { chromium } = createRequire(PLAYWRIGHT || import.meta.url)('@playwright/test')
    browser = await chromium.launch({ headless: true })
    page = await browser.newPage({ viewport: { width: 1000, height: 700 } })
  }, 180_000)

  afterAll(async () => {
    await browser?.close()
  })

  /** Draws the tile in a shadow root inside a frame on a white ground, and measures the board. */
  async function measure(tile: string, options: { ground?: string, header?: string } = {}): Promise<ContrastFinding[]> {
    await page.setContent(`<style>body { margin: 0; font: 14px/1.4 sans-serif; color: #000 } .frame { width: 400px }</style>
      <div id="board"><div class="board__header">${options.header ?? ''}</div><div class="frame" data-tile-id="revenue"><div id="tile"></div></div></div>`)
    await page.addScriptTag({ content: code })
    return page.evaluate(({ tile, ground }: { tile: string, ground: string }) => {
      document.querySelector('#tile')!.attachShadow({ mode: 'open' }).innerHTML = tile
      document.body.style.background = ground
      return (window as any).Contrast.measureContrast(document.querySelector('#board')!, ground)
    }, { tile, ground: options.ground ?? WHITE })
  }

  it('finds the badge of 2.28 in the light theme and the badge of 1.41 in the dark theme', async () => {
    const badge = (color: string, fill: string) => `<span part="delta" style="color: ${color}; background: ${fill}">+39.1%</span>`
    expect(await measure(badge('#fff', 'rgb(34, 197, 94)'))).toEqual([
      { tile: 'revenue', part: 'delta', text: '+39.1%', ratio: 2.28, limit: 4.5, color: WHITE, background: 'rgb(34, 197, 94)' },
    ])
    const dark = 'rgb(12, 14, 18)'
    expect(await measure(badge('#fff', 'rgb(167, 232, 191)'), { ground: dark })).toEqual([
      { tile: 'revenue', part: 'delta', text: '+39.1%', ratio: 1.41, limit: 4.5, color: WHITE, background: 'rgb(167, 232, 191)' },
    ])
  })

  it.each([
    ['4.54 for small text', 'color: #767676', undefined],
    ['4.48 for small text', 'color: #777', 4.48],
    ['3.03 for text of 24 px', 'color: #949494; font-size: 24px', undefined],
    ['2.85 for text of 24 px', 'color: #999; font-size: 24px', 2.85],
    ['3.03 for bold text of 19 px', 'color: #949494; font-size: 19px; font-weight: 700', undefined],
    ['4.498 for small text, which is below 4.5', 'color: rgb(110, 121, 120)', 4.49],
    ['3.03 for text of 19 px', 'color: #949494; font-size: 19px', 3.03],
  ])('applies the limit to %s', async (_name, style, ratio) => {
    expect((await measure(`<p style="${style}">Orders</p>`)).map(finding => finding.ratio)).toEqual(ratio ? [ratio] : [])
  })

  it('blends translucent grounds, text and opacity in any colour form', async () => {
    const [tint] = await measure('<p style="color: rgb(34 197 94); background: color-mix(in srgb, rgb(34 197 94) 15%, transparent)">up</p>')
    expect(tint).toMatchObject({ ratio: 2, background: 'rgb(222, 246, 231)' })
    expect((await measure('<p style="color: rgb(0 0 0 / 40%)">half</p>'))[0]).toMatchObject({ ratio: 2.85, color: 'rgb(153, 153, 153)' })
    // White on a black box is readable, and the opacity of the box makes both of them pale.
    const [group] = await measure('<div style="opacity: 0.4"><p style="color: #fff; background: #000">pale</p></div>')
    expect(group).toMatchObject({ ratio: 2.85, color: WHITE, background: 'rgb(153, 153, 153)' })
    expect(await measure('<p style="color: oklch(0.2 0 0); background: hsl(210 40% 90%)">dark</p>')).toEqual([])
  })

  it('reports text on a gradient only when it fails on every colour of it', async () => {
    expect(await measure('<p style="color: #fff; background: linear-gradient(90deg, #000, #eee)">part</p>')).toEqual([])
    expect((await measure('<p style="color: #fff; background: linear-gradient(90deg, #ddd, #eee)">all</p>'))[0]).toMatchObject({ ratio: 1.36 })
    // White has 4 on the red and on the green, and 7 on the brown between them.
    expect(await measure('<p style="color: #fff; background: linear-gradient(90deg, #f00, #009400)">brown</p>')).toEqual([])
    // The stripe covers a part of the box only, so the card can be the ground too.
    expect(await measure('<p style="color: #000; background: linear-gradient(#111, #111) 0 100% / 100% 2px no-repeat">line</p>')).toEqual([])
    expect(await measure('<p style="color: #fff; background: #000 linear-gradient(#fff, #fff) 1000px 0 / 100% 100% no-repeat">beside</p>')).toEqual([])
  })

  it.each([
    ['a picture', '<p style="color: #ccc; background: url(data:,)">text</p>'],
    ['a blend mode', '<p style="color: #ccc; mix-blend-mode: multiply">text</p>'],
    ['a filter', '<p style="color: #ccc; filter: invert(1)">text</p>'],
    ['a gradient as text colour', '<p style="color: transparent; background: linear-gradient(#ccc, #ddd); background-clip: text">text</p>'],
    ['two gradients', '<p style="color: #fff; background: linear-gradient(#ddd8, #ddd8), linear-gradient(#000, #000)">text</p>'],
    ['a gradient in another colour space', '<p style="color: #fff; background: linear-gradient(in oklch longer hue, #ddd, #eee)">text</p>'],
    ['a deep inset shadow', '<p style="color: #fff; background: #fff; box-shadow: inset 0 0 0 200px #000">text</p>'],
    ['a running transition', '<style>p { color: #ccc; animation: turn 60s } @keyframes turn { to { color: #000 } }</style><p>text</p>'],
    ['a text shadow', '<p style="color: #ccc; text-shadow: 0 0 3px #000">text</p>'],
    ['another element below the text', '<div style="position: relative; height: 40px"><i style="position: absolute; inset: 0; background: #000"></i><b style="position: absolute; left: 0; top: 0; color: #fff">text</b></div>'],
    ['a pseudo-element that can be its ground', '<style>p { position: relative; z-index: 0; color: #fff } p::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #000 }</style><p>text</p>'],
  ])('reports nothing when the ground is not certain: %s', async (_name, tile) => {
    expect(await measure(tile)).toEqual([])
  })

  it('measures a box with a thin inset border, and after the end of an animation', async () => {
    expect(await measure('<p style="color: #ccc; box-shadow: inset 0 0 0 1px #000, 0 20px 40px #0003">text</p>')).toHaveLength(1)
    expect(await measure('<p style="color: #ccc; transition: color 1s">text</p>')).toHaveLength(1)
  })

  it('leaves out text that nobody reads', async () => {
    const pale = 'color: #ccc'
    expect(await measure(`
      <p style="${pale}; display: none">none</p><p style="${pale}; visibility: hidden">hidden</p><p style="${pale}; opacity: 0">clear</p>
      <p style="${pale}; position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%)">reader</p>
      <button style="${pale}; background: none; border: 0" disabled>off</button><p style="${pale}">·</p><p style="${pale}"> </p>
      <div style="height: 20px; overflow: hidden"><p style="margin: 60px 0 0; ${pale}">cut</p></div><style>p { margin: 0 }</style>`)).toEqual([])
  })

  it('counts the text that the reader scrolls to', async () => {
    expect((await measure('<div style="height: 20px; overflow: auto"><p style="margin: 60px 0 0; color: #ccc">below</p></div>')).map(finding => finding.text)).toEqual(['below'])
  })

  it('gives one finding for each part and colour pair, the worst first, at most 30', async () => {
    const rows = await measure('<p part="cell" style="color: #999">one</p><p part="cell" style="color: #999">two</p><p part="head" style="color: #ccc">three</p>')
    expect(rows.map(({ part, text }) => [part, text])).toEqual([['head', 'three'], ['cell', 'one']])
    const many = Array.from({ length: 40 }, (_, i) => `<p part="cell" style="color: rgb(${200 - i}, 200, 200)">${'long '.repeat(30)}</p>`).join('')
    const found = await measure(many)
    expect(found).toHaveLength(30)
    expect([...found].sort((a, b) => a.ratio - b.ratio)).toEqual(found)
    expect(found.every(finding => finding.text.length <= 60)).toBe(true)
  })

  it('measures the header without a tile, and text in slots and nested shadow roots', async () => {
    expect(await measure('', { header: '<h1 style="font-size: 30px; color: #ccc">Orders today</h1>' })).toEqual([
      { text: 'Orders today', ratio: 1.61, limit: 3, color: 'rgb(204, 204, 204)', background: WHITE },
    ])
    await page.evaluate(() => {
      customElements.define('test-card', class extends HTMLElement {
        constructor() {
          super()
          this.attachShadow({ mode: 'open' }).innerHTML = '<div style="background: #000"><slot></slot></div>'
        }
      })
    })
    expect((await measure('<test-card><span style="color: #333">slotted</span></test-card>'))[0]).toMatchObject({ text: 'slotted', background: 'rgb(0, 0, 0)' })
  })

  it('sends only names and texts that the server takes', async () => {
    expect(await measure('<p part="cell odd" style="color: #ccc">a\u0007b\u007f  c</p><p part="x:y" style="color: #ddd">d</p>')).toEqual([
      expect.not.objectContaining({ part: expect.anything() }),
      expect.objectContaining({ part: 'cell', text: 'a b c' }),
    ])
  })

  it('reports nothing without an opaque ground', async () => {
    expect(await measure('<p style="color: #ccc">text</p>', { ground: 'rgba(255, 255, 255, 0.5)' })).toEqual([])
  })
})
