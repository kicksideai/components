// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { expect, it } from 'vitest'

it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('rejects holes below uneven rows and at the board end in Chromium', async () => {
  const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
  const { chromium } = require('@playwright/test')
  const { measureSpacing, assertSpacing } = createRequire(import.meta.url)('../../browser/spacing-probe.cjs')
  const browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
  try {
    const page = await browser.newPage()
    const tile = (id: string) => `<div class="frame" data-tile-id="${id}"><div class="frame__tile"><canvas></canvas></div></div>`
    await page.setContent(`<style>body{margin:0}.board{width:600px}.board__header svg{display:block}
      .row{display:flex}.frame{margin:8px;flex:1}.frame__tile,canvas{display:block;width:100%;height:100%}
      .row .frame{height:200px}.last{display:flow-root;height:100px}</style><div class="board">
      <header class="board__header"><svg width="10" height="20"></svg></header><div data-board-canvas>
      <div class="row">${tile('left')}${tile('right')}</div><div class="last">${tile('last')}</div></div></div>`)
    await page.locator('.last .frame').evaluate((e: HTMLElement) => { e.style.height = '84px' })
    const balanced = await page.evaluate(measureSpacing)
    expect(() => assertSpacing(balanced)).not.toThrow()
    expect(balanced.between.filter((gap: { id: string }) => gap.id !== 'last').map((gap: { gap: number }) => gap.gap)).toEqual([16, 16])
    // A filled short card still leaves a hole beneath its taller neighbour.
    await page.locator('[data-tile-id="left"]').evaluate((e: HTMLElement) => { e.style.height = '150px' })
    const uneven = await page.evaluate(measureSpacing)
    expect(uneven.tiles.every((tile: { empty: number }) => tile.empty === 0)).toBe(true)
    expect(uneven.between.find((gap: { id: string }) => gap.id === 'left').excess).toBe(50)
    expect(() => assertSpacing(uneven)).toThrow(/Empty space exceeds/)
    await page.locator('[data-tile-id="left"]').evaluate((e: HTMLElement) => { e.style.height = '200px' })
    // The limit applies beyond the normal 16px panel gap, including at the end.
    for (const [extra, passes] of [[32, true], [33, false]] as const) {
      await page.locator('.last').evaluate((e: HTMLElement, extra: number) => { e.style.marginTop = `${extra}px` }, extra)
      const result = await page.evaluate(measureSpacing)
      if (passes) expect(() => assertSpacing(result)).not.toThrow()
      else expect(() => assertSpacing(result)).toThrow(/Empty space exceeds/)
    }
    await page.locator('.last').evaluate((e: HTMLElement) => { e.style.marginTop = '0'; e.style.height = '150px' })
    const trailing = await page.evaluate(measureSpacing)
    expect(() => assertSpacing(trailing)).toThrow(/Empty space exceeds/)
    expect(() => assertSpacing(trailing, 32, { columnEnds: ['last'] })).not.toThrow()
    expect(trailing.between.find((gap: { id: string }) => gap.id === 'last').excess).toBeGreaterThan(32)
    // A full-width tile above two balanced columns must not turn their
    // horizontal gutter into a false vertical hole extending to the board end.
    await page.setContent(`<style>body{margin:0}.board{width:600px}.board__header svg{display:block}
      [data-board-canvas]{display:flow-root}.row{display:flex}.frame{margin:8px;flex:1;height:200px}
      .frame__tile,canvas{display:block;width:100%;height:100%}</style><div class="board">
      <header class="board__header"><svg width="10" height="20"></svg></header><div data-board-canvas>
      ${tile('wide')}<div class="row">${tile('left')}${tile('right')}</div></div></div>`)
    const gutter = await page.evaluate(measureSpacing)
    expect(() => assertSpacing(gutter)).not.toThrow()
  }
  finally { await browser.close() }
}, 30_000)

it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('measures rendered iframe and aria-hidden content in Chromium', async () => {
  const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
  const { chromium } = require('@playwright/test')
  const { measureSpacing, assertSpacing } = createRequire(import.meta.url)('../../browser/spacing-probe.cjs')
  const browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
  try {
    const page = await browser.newPage()
    await page.setContent(`<style>body{margin:0;padding-top:75px}.board__header{height:20px}.frame{margin-top:32px}.frame__tile{height:200px}iframe,canvas{display:block;width:300px;height:200px;border:0}</style>
      <div class="board"><header class="board__header"><svg width="10" height="20"></svg></header>
      <div class="frame" data-tile-id="iframe"><div class="frame__tile"><iframe></iframe></div></div>
      <div class="frame" data-tile-id="canvas"><div class="frame__tile"><canvas aria-hidden="true"></canvas></div></div></div>`)
    const iframe = page.locator('iframe')
    await iframe.evaluate((e: HTMLIFrameElement) => {
      e.contentDocument!.body.innerHTML = '<style>body{margin:0}canvas{display:block;width:300px;height:200px}</style><canvas aria-hidden="true"></canvas>'
    })
    const filled = await page.evaluate(measureSpacing)
    expect(filled.tiles.map((tile: { empty: number }) => tile.empty)).toEqual([0, 0])
    expect(filled.header).toBe(32)
    expect(() => assertSpacing(filled)).not.toThrow()
    // Both nested text and graphics must use the iframe's translated coordinates.
    await iframe.evaluate((e: HTMLIFrameElement) => {
      e.contentDocument!.body.innerHTML = '<p style="margin:0;height:200px;display:flex;align-items:flex-end;line-height:20px">Frame content</p>'
    })
    expect((await page.evaluate(measureSpacing)).tiles[0].empty).toBe(0)
    for (const hidden of ['display:none', 'visibility:hidden', 'opacity:0', 'height:0']) {
      await page.locator('canvas').evaluate((e: HTMLElement, css: string) => { e.style.cssText = css }, hidden)
      const result = await page.evaluate(measureSpacing)
      expect(result.tiles[1].empty, hidden).toBe(200)
      expect(() => assertSpacing(result)).toThrow(/Empty space exceeds/)
    }
  }
  finally { await browser.close() }
}, 30_000)

it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('measures shadow leaves instead of a filling host or its unassigned text in Chromium', async () => {
  const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
  const { chromium } = require('@playwright/test')
  const { measureSpacing, assertSpacing } = createRequire(import.meta.url)('../../browser/spacing-probe.cjs')
  const browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
  try {
    const page = await browser.newPage()
    await page.setContent(`<style>body{margin:0}.board__header svg{display:block}.frame__tile{height:200px}
      leaf-fixture{display:block;height:100%}</style><div class="board">
      <header class="board__header"><svg width="10" height="20"></svg></header>
      <div class="frame" data-tile-id="shadow"><div class="frame__tile"><leaf-fixture>Unassigned text</leaf-fixture></div></div></div>`)
    const host = page.locator('leaf-fixture')
    await host.evaluate((e: HTMLElement) => {
      e.attachShadow({ mode: 'open' }).innerHTML = '<div style="height:200px"><canvas style="display:block;width:100px;height:120px"></canvas></div>'
    })
    const shadow = await page.evaluate(measureSpacing)
    expect(shadow.tiles[0].empty).toBe(80)
    expect(() => assertSpacing(shadow)).toThrow(/Empty space exceeds/)
    // Text ranges and controls count, while their full-height wrapper does not.
    await host.evaluate((e: HTMLElement) => {
      e.shadowRoot!.innerHTML = '<div style="height:200px"><p style="margin:0;height:120px;display:flex;align-items:end;line-height:20px">Visible leaf</p></div>'
    })
    const textGap = (await page.evaluate(measureSpacing)).tiles[0].empty
    expect(textGap).toBeGreaterThanOrEqual(78)
    expect(textGap).toBeLessThanOrEqual(84)
    await host.evaluate((e: HTMLElement) => {
      e.shadowRoot!.innerHTML = '<div style="height:200px"><input style="display:block;box-sizing:border-box;height:120px"></div>'
    })
    expect((await page.evaluate(measureSpacing)).tiles[0].empty).toBe(80)
    // Assigned content is visible through slots and must still be measured.
    await host.evaluate((e: HTMLElement) => {
      e.innerHTML = '<canvas style="display:block;width:100px;height:200px"></canvas>'
      e.shadowRoot!.innerHTML = '<slot></slot>'
    })
    expect((await page.evaluate(measureSpacing)).tiles[0].empty).toBe(0)
    for (const hidden of ['opacity:0', 'visibility:hidden', 'display:none']) {
      await host.evaluate((e: HTMLElement, css: string) => {
        e.shadowRoot!.innerHTML = `<slot style="${css}"></slot>`
      }, hidden)
      const result = await page.evaluate(measureSpacing)
      expect(result.tiles[0].empty, hidden).toBe(200)
      expect(() => assertSpacing(result)).toThrow(/Empty space exceeds/)
    }
    // Directly slotted text also follows its slot's visibility.
    await host.evaluate((e: HTMLElement) => {
      e.textContent = 'Hidden text'
      e.shadowRoot!.innerHTML = '<slot style="opacity:0"></slot>'
    })
    expect((await page.evaluate(measureSpacing)).tiles[0].empty).toBe(200)
  }
  finally { await browser.close() }
}, 30_000)

it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('clips tile leaves without clipping tiles to the board viewport in Chromium', async () => {
  const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
  const { chromium } = require('@playwright/test')
  const { measureSpacing, assertSpacing } = createRequire(import.meta.url)('../../browser/spacing-probe.cjs')
  const browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
  try {
    const page = await browser.newPage()
    await page.setContent(`<style>body{margin:0}.board{height:100px;overflow:auto}.board__header svg{display:block}
      .frame{margin-top:250px}.frame__tile,.wrapper{height:200px;width:300px}
      .wrapper{position:relative}canvas{position:absolute;display:block;width:300px;height:200px}</style>
      <div class="board"><header class="board__header"><svg width="10" height="20"></svg></header>
      <div class="frame" data-tile-id="clipped"><div class="frame__tile"><div class="wrapper"><canvas></canvas></div></div></div></div>`)
    // Even wholly below the board viewport, a filled tile still measures full.
    expect((await page.evaluate(measureSpacing)).tiles[0].empty).toBe(0)
    for (const css of ['overflow:hidden', 'overflow:clip', 'overflow:auto', 'overflow:scroll', 'contain:paint', 'clip-path:inset(0px)']) {
      await page.locator('.wrapper').evaluate((e: HTMLElement, css: string) => { e.style.cssText = css }, css)
      await page.locator('canvas').evaluate((e: HTMLElement) => { e.style.top = '250px' })
      const hidden = await page.evaluate(measureSpacing)
      expect(hidden.tiles[0].empty, css).toBe(200)
      expect(() => assertSpacing(hidden)).toThrow(/Empty space exceeds/)
      // A partly clipped leaf contributes only its visible bounds.
      await page.locator('canvas').evaluate((e: HTMLElement) => { e.style.top = '-100px' })
      expect((await page.evaluate(measureSpacing)).tiles[0].empty, css).toBe(100)
    }
    // Every ancestor clips, including through a shadow root and nested wrapper.
    await page.locator('.wrapper').evaluate((e: HTMLElement) => {
      e.style.cssText = 'overflow:hidden'
      e.innerHTML = ''
      e.attachShadow({ mode: 'open' }).innerHTML = '<div style="position:relative;height:150px;overflow:hidden"><canvas style="position:absolute;top:175px;width:100px;height:200px"></canvas></div>'
    })
    expect((await page.evaluate(measureSpacing)).tiles[0].empty).toBe(200)
    // Percentage insets also reduce a visible leaf's measured bottom edge.
    await page.locator('.wrapper').evaluate((e: HTMLElement) => {
      e.style.cssText = 'clip-path:inset(0 0 25%)'
      e.shadowRoot!.innerHTML = '<canvas style="display:block;width:100px;height:200px"></canvas>'
    })
    expect((await page.evaluate(measureSpacing)).tiles[0].empty).toBe(50)
  }
  finally { await browser.close() }
}, 30_000)

it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)('clips iframe text and graphics to the visible viewport in Chromium', async () => {
  const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
  const { chromium } = require('@playwright/test')
  const { measureSpacing, assertSpacing } = createRequire(import.meta.url)('../../browser/spacing-probe.cjs')
  const browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
  try {
    const page = await browser.newPage()
    await page.setContent(`<style>body{margin:0;padding-top:75px}.board__header{height:20px}.frame{margin-top:32px}
      .frame__tile{height:200px}iframe{display:block;width:300px;height:200px;border:0}</style>
      <div class="board"><header class="board__header"><svg width="10" height="20"></svg></header>
      <div class="frame" data-tile-id="iframe"><div class="frame__tile"><iframe></iframe></div></div></div>`)
    const iframe = page.locator('iframe')
    for (const tag of ['canvas', 'span']) {
      for (const fixture of [
        { top: 250, left: 0, scroll: 0, empty: 200 },
        { top: 0, left: 0, scroll: 250, empty: 200 },
        { top: 0, left: 350, scroll: 0, empty: 200 },
        { top: 0, left: -350, scroll: 0, empty: 200 },
        { top: 100, left: 0, scroll: 0, empty: 0 },
        { top: -100, left: 0, scroll: 0, empty: 100 },
      ]) {
        if (tag === 'span' && fixture.top === -100) continue
        await iframe.evaluate((e: HTMLIFrameElement, { tag, fixture }: { tag: string; fixture: { top: number; left: number; scroll: number } }) => {
          const doc = e.contentDocument!
          doc.body.innerHTML = `<style>body{margin:0;height:1000px}canvas,span{position:absolute;display:block;width:300px;height:200px;font-size:200px;line-height:200px;font-family:monospace}</style><${tag} style="top:${fixture.top}px;left:${fixture.left}px">${tag === 'span' ? 'X' : ''}</${tag}>`
          e.contentWindow!.scrollTo(0, fixture.scroll)
        }, { tag, fixture })
        const result = await page.evaluate(measureSpacing)
        expect(result.tiles[0].empty, `${tag} ${JSON.stringify(fixture)}`).toBe(fixture.empty)
        if (fixture.empty === 0) {
          expect(result.tiles[0].last).toBe(result.tiles[0].bottom)
          expect(() => assertSpacing(result)).not.toThrow()
        }
        else expect(() => assertSpacing(result)).toThrow(/Empty space exceeds/)
      }
    }
    // The outer viewport also clips content inside a nested frame's shadow root.
    await iframe.evaluate((e: HTMLIFrameElement) => {
      const doc = e.contentDocument!
      doc.body.innerHTML = '<iframe style="display:block;border:0;width:300px;height:500px"></iframe>'
      e.contentWindow!.scrollTo(0, 0)
      const nested = doc.querySelector('iframe')!.contentDocument!
      nested.body.attachShadow({ mode: 'open' }).innerHTML = '<canvas style="position:absolute;top:250px;width:300px;height:200px"></canvas>'
    })
    const nested = await page.evaluate(measureSpacing)
    expect(nested.tiles[0].empty).toBe(200)
    expect(() => assertSpacing(nested)).toThrow(/Empty space exceeds/)
  }
  finally { await browser.close() }
}, 30_000)

// Optional consumer-theme regression, run with the normal Makefile test-ui gate.
it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || !process.env.DASHBOARDS_DEMO_THEME)('preserves both Ultraviolet frame metrics and caption edges in Chromium', async () => {
  const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
  const { chromium } = require('@playwright/test')
  const browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
  const css = `${readFileSync('src/styles.css', 'utf8')}\n${readFileSync(process.env.DASHBOARDS_DEMO_THEME || '', 'utf8')}`.replace(/^@import[^\n]+\n/gm, '')
  try {
    const page = await browser.newPage()
    const { measureSpacing, assertSpacing } = createRequire(import.meta.url)('../../browser/spacing-probe.cjs')
    // The same probe used by the live matrix must fail for either empty band.
    await page.setContent('<div class="board"><header class="board__header"><svg width="10" height="20" style="display:block"></svg></header><div class="frame" data-tile-id="sample"><div class="frame__tile"></div></div></div>')
    await page.locator('.frame__tile').evaluate((e: HTMLElement) => {
      e.attachShadow({ mode: 'open' }).innerHTML = '<svg width="10" height="20" style="display:block"></svg>'
    })
    for (const [band, empty, passes] of [[32, 32, true], [33, 32, false], [32, 33, false]] as const) {
      await page.addStyleTag({ content: `.board__header{display:block;padding:0;height:20px;line-height:20px}.board__header span{display:inline-block;height:20px}.frame{margin-top:${band}px}.frame__tile{height:${20 + empty}px;line-height:20px}` })
      const result = await page.evaluate(measureSpacing)
      if (passes) expect(() => assertSpacing(result)).not.toThrow()
      else expect(() => assertSpacing(result)).toThrow(/Empty space exceeds/)
    }
    for (const mode of ['light', 'dark']) {
      for (const metric of [{ x: 44, y: 68, margin: 12, padding: 10 }, { x: 14, y: 38, margin: 7, padding: 0 }]) {
        await page.setContent(`<style>${css} body{margin:0;color-scheme:${mode}} .board{width:600px;height:500px;overflow:visible;--dash-frame-margin:${metric.margin}px;--dash-frame-padding:${metric.padding}px;--dash-frame-footer:24px}.sample{display:flex;width:400px;height:400px}.tile{width:100%;height:100%;display:block}</style><div class="board" data-page-url="/api/v1/dashboards/pages/demo_ultraviolet"><div class="sample"><div class="frame"><div class="frame__body"><div class="frame__content"><div class="tile"></div></div><div class="frame__footer"><div class="frame__meta"></div></div></div></div></div></div>`)
        expect(await page.locator('.tile').evaluate((e: HTMLElement) => {
          const r = e.getBoundingClientRect()
          return { w: r.width, h: r.height, x: r.x, y: r.y }
        })).toEqual({ w: 400 - metric.x, h: 400 - metric.y, x: metric.x / 2, y: metric.x / 2 })
      }
      for (const width of [450, 451, 699, 700]) {
        await page.setContent(`<style>${css}.board{width:${width}px;height:600px;overflow:visible;scrollbar-gutter:auto}.panel{position:relative;width:100%;height:388px}</style><div class="board" data-page-url="/api/v1/dashboards/pages/demo_ultraviolet"><div class="panel" data-wippy-panel-mount="daily"><div class="frame frame--emphasis-hero" data-tile-id="daily"></div></div><div data-wippy-panel-mount="growth"></div></div>`)
        expect(await page.locator('.board').evaluate((e: HTMLElement) => e.clientWidth)).toBe(width)
        expect(await page.locator('.panel').evaluate((e: HTMLElement) => getComputedStyle(e, '::before').bottom)).toBe('8px')
        expect(await page.locator('[data-wippy-panel-mount="growth"]').evaluate((e: HTMLElement) => getComputedStyle(e, '::before').content)).toBe('none')
        expect(await page.locator('.frame').evaluate((e: HTMLElement) => getComputedStyle(e).backdropFilter)).toBe('none')
      }
      for (const width of [999, 1000, 1044, 1130, 1204, 1684]) {
        await page.setContent(`<style>${css}.board{width:${width}px;max-width:none;scrollbar-gutter:auto;container-type:inline-size;container-name:board}.frame{height:324px}</style><div class="board" data-page-url="/api/v1/dashboards/pages/demo_ultraviolet"><div data-wippy-panel-mount="supporting"><div class="frame" data-tile-id="supporting"></div></div></div>`)
        expect(await page.locator('.board').evaluate((e: HTMLElement) => e.clientWidth)).toBe(width)
        const translate = await page.locator('.frame').evaluate((e: HTMLElement) => getComputedStyle(e).translate)
        expect(translate).toBe(width >= 1000 ? '0px -76px' : 'none')
      }
    }
  }
  finally { await browser.close() }
}, 30_000)
