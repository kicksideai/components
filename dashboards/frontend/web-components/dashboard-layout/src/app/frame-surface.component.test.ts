// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick, ref } from 'vue'
import type { Ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import type { ComponentProps } from '../types'

// Component tests of the surface types and of the names in the markup (Wave 1, task T003): the real board and the
// real tile frames. Only the layout package (it needs a real canvas) and the Host proxy are replaced, as in
// refresh.component.test.ts.

const hoisted = vi.hoisted(() => ({ props: null as unknown }))

vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => hoisted.props,
  useEvents: () => () => {},
  usePropsErrors: () => ref([]),
}))

vi.mock('@wippy-fe/proxy', () => ({
  loadByTagName: () => Promise.resolve(),
}))

vi.mock('../../vendor/layout', async () => {
  const vue = await import('vue')
  class LayoutManager {
    activeBreakpoint = 'default'
    declaration: { panels: Record<string, { component: unknown, props: Record<string, unknown> }> }
    constructor(declaration: LayoutManager['declaration']) {
      this.declaration = declaration
    }

    setLayout(declaration: LayoutManager['declaration']) {
      this.declaration = declaration
    }

    on() {
      return () => {}
    }
  }
  class LayoutValidationError extends Error {
    issues: Array<{ message: string }> = []
  }
  const LayoutManagerView = vue.defineComponent({
    props: { manager: { type: Object, required: true } },
    setup(props) {
      return () => vue.h('div', Object.entries((props.manager as LayoutManager).declaration.panels).map(
        ([id, entry]) => vue.h(entry.component as never, { ...entry.props, key: id }),
      ))
    },
  })
  return { LayoutManager, LayoutManagerView, LayoutValidationError }
})

const { default: DashboardBoard } = await import('./dashboard-board.vue')

function pageProps(): ComponentProps {
  return {
    pageUrl: '/api/v1/dashboards/pages/usage_growth',
    pageId: 'usage_growth',
    pageName: 'usage-growth',
    params: {},
    layout: {
      layouts: {
        default: {
          direction: 'vertical',
          children: [
            { panel: 'plain_tile', size: '200px' },
            { panel: 'glass_tile', size: '200px' },
            { panel: 'bare_tile', size: '200px' },
            { panel: 'old_tile', size: '200px' },
            { panel: 'bad_tile', size: '200px' },
            { panel: 'flat_tile', size: '200px' },
            { panel: 'half_tile', size: '200px' },
          ],
        },
      },
    },
    tiles: {
      plain_tile: { tag: 'x-tile', name: 'weekly-chart', surface: 'plain', surface_base: 'plain' },
      glass_tile: { tag: 'x-tile', name: 'glass', surface: 'glass', surface_base: 'card' },
      bare_tile: { tag: 'x-tile', name: 'bare', surface: 'bare', surface_base: 'plain', emphasis: 'hero' },
      old_tile: { tag: 'x-tile' },
      bad_tile: { tag: 'x-tile', name: 'bad', surface: 'a b"c', surface_base: 'plain' },
      flat_tile: { tag: 'x-tile', name: 'Flat Name', surface: 'flat_note', surface_base: 'plain' },
      half_tile: { tag: 'x-tile', name: 'half', surface_base: 'plain' },
    },
  }
}

function mountBoard(props: ComponentProps = pageProps()) {
  hoisted.props = ref(props) as Ref<ComponentProps>
  return mount(DashboardBoard, { attachTo: document.body, global: { plugins: [PrimeVue] } })
}

async function settle() {
  await flushPromises()
  await new Promise(resolve => setTimeout(resolve, 20))
  await flushPromises()
}

afterEach(() => document.body.replaceChildren())

it('marks only card surfaces for card styling and tracks the nearest theme class', async () => {
  document.body.classList.add('w-theme-dark')
  const wrapper = mountBoard(pageProps())
  try {
    await settle()
    expect(wrapper.get('[data-board]').attributes('data-board-theme')).toBe('dark')
    expect(wrapper.get('[data-tile-id="plain_tile"]').classes()).not.toContain('frame__card')
    expect(wrapper.findAll('.frame__card').length).toBeGreaterThan(0)
    document.body.classList.replace('w-theme-dark', 'w-theme-light')
    await settle()
    expect(wrapper.get('[data-board]').attributes('data-board-theme')).toBe('light')
  }
  finally {
    wrapper.unmount()
    document.body.classList.remove('w-theme-dark', 'w-theme-light')
  }
})

describe('the surface of a tile frame', () => {
  it('draws a plain tile without the Card and keeps the body, the content and the footer', async () => {
    const wrapper = mountBoard()
    await settle()
    const frame = wrapper.get('[data-tile-id="plain_tile"]')
    expect(frame.classes()).toContain('frame')
    expect(frame.classes()).toContain('frame--surface-plain')
    expect(frame.classes()).not.toContain('p-card')
    expect(frame.attributes('data-surface')).toBe('plain')
    expect(frame.attributes('data-surface-base')).toBe('plain')
    const body = frame.get(':scope > .frame__body')
    expect(body.get(':scope > .frame__content').find('.frame__tile').exists()).toBe(true)
    expect(body.get(':scope > .frame__footer').find('[data-frame-footer]').exists()).toBe(true)
    expect(frame.find('.p-card-body').exists()).toBe(false)
    wrapper.unmount()
  })

  it('draws a type with the base card as a Card and carries the name of the type', async () => {
    const wrapper = mountBoard()
    await settle()
    const frame = wrapper.get('[data-tile-id="glass_tile"]')
    expect(frame.classes()).toContain('p-card')
    expect(frame.classes()).toContain('frame--surface-glass')
    expect(frame.attributes('data-surface')).toBe('glass')
    expect(frame.attributes('data-surface-base')).toBe('card')
    expect(frame.get('.frame__body').classes()).toContain('p-card-body')
    expect(frame.find('.frame__content').exists()).toBe(true)
    expect(frame.find('.frame__footer [data-frame-footer]').exists()).toBe(true)
    wrapper.unmount()
  })

  it('draws a type with the base plain without the Card and keeps the emphasis class', async () => {
    const wrapper = mountBoard()
    await settle()
    const frame = wrapper.get('[data-tile-id="bare_tile"]')
    expect(frame.classes()).not.toContain('p-card')
    expect(frame.classes()).toContain('frame--surface-bare')
    expect(frame.classes()).toContain('frame--emphasis-hero')
    expect(frame.attributes('data-emphasis')).toBe('hero')
    expect(frame.attributes('data-surface')).toBe('bare')
    wrapper.unmount()
  })

  it('signals the tiles to read their colours again when the emphasis of a frame changes, and only then', async () => {
    const wrapper = mountBoard()
    await settle()
    const props = hoisted.props as Ref<ComponentProps>
    const signals: string[] = []
    const collect = () => signals.push('colors')
    document.addEventListener('dash-page-colors', collect)
    // The same tiles again: nothing changed, so no signal.
    props.value = { ...props.value, tiles: { ...props.value.tiles } }
    await settle()
    expect(signals).toEqual([])
    // One frame goes from hero to default, and one from default to hero: one signal for each frame.
    const tiles = props.value.tiles
    if (!tiles) throw new Error('the board props carry no tiles')
    props.value = { ...props.value, tiles: {
      ...tiles,
      bare_tile: { ...tiles.bare_tile, emphasis: 'default' },
      old_tile: { ...tiles.old_tile, emphasis: 'hero' },
    } }
    await settle()
    expect(wrapper.get('[data-tile-id="bare_tile"]').attributes('data-emphasis')).toBe('default')
    expect(wrapper.get('[data-tile-id="old_tile"]').attributes('data-emphasis')).toBe('hero')
    expect(signals).toEqual(['colors', 'colors'])
    document.removeEventListener('dash-page-colors', collect)
    wrapper.unmount()
  })

  it('draws a tile without a type as a card', async () => {
    const wrapper = mountBoard()
    await settle()
    const frame = wrapper.get('[data-tile-id="old_tile"]')
    expect(frame.classes()).toContain('p-card')
    expect(frame.classes()).toContain('frame--surface-card')
    expect(frame.attributes('data-surface')).toBe('card')
    expect(frame.attributes('data-surface-base')).toBe('card')
    wrapper.unmount()
  })

  it('does not let an unsafe surface name reach a class or an attribute', async () => {
    const wrapper = mountBoard()
    await settle()
    const frame = wrapper.get('[data-tile-id="bad_tile"]')
    expect(frame.attributes('data-surface')).toBe('card')
    expect(frame.attributes('data-surface-base')).toBe('card')
    expect(frame.classes()).toContain('frame--surface-card')
    expect(frame.classes()).toContain('p-card')
    expect(frame.classes()).not.toContain('frame--surface-a')
    wrapper.unmount()
  })

  it('draws a base without a type as a card with the base card', async () => {
    const wrapper = mountBoard()
    await settle()
    const frame = wrapper.get('[data-tile-id="half_tile"]')
    expect(frame.attributes('data-surface')).toBe('card')
    expect(frame.attributes('data-surface-base')).toBe('card')
    expect(frame.classes()).toContain('p-card')
    wrapper.unmount()
  })

  it('accepts a type name with an underscore, as the engine does, and keeps its base', async () => {
    const wrapper = mountBoard()
    await settle()
    const frame = wrapper.get('[data-tile-id="flat_tile"]')
    expect(frame.attributes('data-surface')).toBe('flat_note')
    expect(frame.attributes('data-surface-base')).toBe('plain')
    expect(frame.classes()).toContain('frame--surface-flat_note')
    expect(frame.classes()).not.toContain('p-card')
    expect(frame.find(':scope > .frame__body > .frame__content').exists()).toBe(true)
    // A tile name that is not of the readable form gives the default name of the id.
    expect(frame.attributes('data-tile-name')).toBe('flat-tile')
    wrapper.unmount()
  })

  it('keeps an inline header control inline, whatever its surface', async () => {
    const props = pageProps()
    props.header = { controls: ['picker'] }
    props.tiles = { ...props.tiles, picker: { tag: 'x-tile', name: 'picker', surface: 'plain', surface_base: 'plain' } }
    const wrapper = mountBoard(props)
    await settle()
    const frame = wrapper.get('[data-tile-id="picker"]')
    expect(frame.classes()).toContain('frame--inline')
    expect(frame.find('.frame__body').exists()).toBe(false)
    wrapper.unmount()
  })
})

describe('the names in the markup', () => {
  it('puts the page id and the page name on the board beside the page url', async () => {
    const wrapper = mountBoard()
    await settle()
    const board = wrapper.get('.board')
    expect(board.attributes('data-page-url')).toBe('/api/v1/dashboards/pages/usage_growth')
    expect(board.attributes('data-page-id')).toBe('usage_growth')
    expect(board.attributes('data-page-name')).toBe('usage-growth')
    wrapper.unmount()
  })

  it('uses the id for a page name that is not of the readable form, and no name without an id', async () => {
    const props = pageProps()
    props.pageName = 'Usage "Growth"'
    const wrapper = mountBoard(props)
    await settle()
    expect(wrapper.get('.board').attributes('data-page-name')).toBe('usage-growth')
    wrapper.unmount()
    const bare = pageProps()
    delete bare.pageId
    delete bare.pageName
    const second = mountBoard(bare)
    await settle()
    expect(second.get('.board').attributes('data-page-id')).toBeUndefined()
    expect(second.get('.board').attributes('data-page-name')).toBeUndefined()
    second.unmount()
  })

  it('uses the id with each underscore written as a hyphen when the page has no name', async () => {
    const props = pageProps()
    delete props.pageName
    const wrapper = mountBoard(props)
    await settle()
    expect(wrapper.get('.board').attributes('data-page-name')).toBe('usage-growth')
    wrapper.unmount()
  })

  it('puts the tile name and the tile id on each frame, with the id as the default name', async () => {
    const wrapper = mountBoard()
    await settle()
    const frame = wrapper.get('[data-tile-id="plain_tile"]')
    expect(frame.attributes('data-tile-name')).toBe('weekly-chart')
    expect(wrapper.get('[data-tile-id="old_tile"]').attributes('data-tile-name')).toBe('old-tile')
    wrapper.unmount()
  })

  it('one rule of a page name and a tile name selects one frame, and so does the rule of the ids', async () => {
    const wrapper = mountBoard()
    await settle()
    const board = wrapper.get('.board').element
    expect(board.matches('.board[data-page-name="usage-growth"]')).toBe(true)
    expect(board.querySelectorAll('.frame[data-tile-name="weekly-chart"]')).toHaveLength(1)
    expect(board.matches('.board[data-page-id="usage_growth"]')).toBe(true)
    expect(board.querySelectorAll('.frame[data-tile-id="plain_tile"]')).toHaveLength(1)
    wrapper.unmount()
  })
})

describe('a change of the base of a mounted tile', () => {
  it('mounts the tile again in the new surface, with its attributes, its listener and its size observer', async () => {
    const observers: Array<{ callback: (entries: unknown[]) => void, targets: Element[], disconnected: boolean }> = []
    vi.stubGlobal('ResizeObserver', class {
      record: (typeof observers)[number]
      constructor(callback: (entries: unknown[]) => void) {
        this.record = { callback, targets: [], disconnected: false }
        observers.push(this.record)
      }

      observe(target: Element) { this.record.targets.push(target) }
      unobserve() {}
      disconnect() { this.record.disconnected = true }
    })
    try {
      const tileOf = (surface?: string, base?: 'card' | 'plain') => ({ tag: 'x-tile', name: 'm', size_classes: { medium: 480 }, ...(surface ? { surface, surface_base: base } : {}) })
      const props: ComponentProps = {
        pageUrl: '/p/m',
        params: {},
        layout: { layouts: { default: { direction: 'vertical', children: [{ panel: 'm', size: '200px' }] } } },
        tiles: { m: tileOf() },
      }
      const wrapper = mountBoard(props)
      await settle()
      const first = wrapper.get('[data-tile-id="m"] x-tile').element
      expect(document.contains(first)).toBe(true)
      expect(wrapper.get('[data-tile-id="m"]').classes()).toContain('p-card')

      ;(hoisted.props as Ref<ComponentProps>).value = { ...props, tiles: { m: tileOf('plain', 'plain') } }
      await settle()

      const frame = wrapper.get('[data-tile-id="m"]')
      expect(frame.classes()).not.toContain('p-card')
      expect(frame.classes()).toContain('frame--surface-plain')
      const second = frame.get('x-tile').element
      expect(second).not.toBe(first)
      expect(document.contains(second)).toBe(true)
      expect(document.contains(first)).toBe(false)
      expect(frame.findAll('x-tile')).toHaveLength(1)
      expect(second.getAttribute('request-id')).toBeTruthy()
      expect(second.getAttribute('size-class')).toBe('compact')
      expect(second.getAttribute('refreshing')).toBe('false')

      // The size observer follows the new element, and the old one is released.
      const current = observers[observers.length - 1]
      expect(current.targets).toEqual([second])
      expect(observers.filter(observer => observer.targets.includes(first)).every(observer => observer.disconnected)).toBe(true)
      current.callback([{ contentRect: { width: 500 } }])
      await nextTick()
      expect(second.getAttribute('size-class')).toBe('medium')

      // The listener is on the new element: its render-state reaches the frame.
      await frame.get('x-tile').trigger('render-state', { detail: { request_id: second.getAttribute('request-id'), status: 'error', has_data: false, error: { code: 'offline', message: 'Offline' } } })
      await settle()
      expect(frame.find('[data-frame-panel="error"]').exists()).toBe(true)

      // And back to a card.
      ;(hoisted.props as Ref<ComponentProps>).value = { ...props, tiles: { m: tileOf('card', 'card') } }
      await settle()
      const third = wrapper.get('[data-tile-id="m"]').get('x-tile').element
      expect(document.contains(third)).toBe(true)
      expect(wrapper.get('[data-tile-id="m"]').classes()).toContain('p-card')
      expect(wrapper.findAll('x-tile')).toHaveLength(1)
      wrapper.unmount()
    }
    finally { vi.unstubAllGlobals() }
  })
})

// The real board, with the real tile frames and surfaces, copied with its source CSS into Chromium. The Card of
// PrimeVue has no CSS here, so a stand-in gives its root and body the defaults that the core rules override.
const PRIME_STAND_IN = '.p-card{display:flex;flex-direction:column}.p-card-body{display:flex;flex-direction:column;padding:1.25rem;gap:.5rem}'

describe('the boxes of the two bases in Chromium', () => {
  const states = [
    { name: 'ready', detail: { status: 'ready', has_data: true }, find: '[data-tile-refresh]' },
    { name: 'error', detail: { status: 'error', has_data: false, error: { code: 'offline', message: 'Offline' } }, find: '[data-frame-panel="error"]' },
    { name: 'refreshing', detail: { status: 'refreshing', has_data: true }, find: '[data-frame-mark="refreshing"]' },
  ]
  for (const footer of ['full', 'report'] as const) {
    it.skipIf(!process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE)(`gives a plain frame the box, the content and the footer of a card with the ${footer} footer in Chromium`, async () => {
      const require = createRequire(process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE || import.meta.url)
      const { chromium } = require('@playwright/test')
      const browser = await chromium.launch({ headless: true, ignoreDefaultArgs: ['--hide-scrollbars'] })
      const props = pageProps()
      props.footer = footer
      props.layout = { layouts: { default: { direction: 'vertical', children: [{ panel: 'card_tile', size: '280px' }, { panel: 'plain_tile', size: '280px' }] } } }
      props.tiles = {
        card_tile: { tag: 'x-tile', name: 'one', options: { label: 'One' } },
        plain_tile: { tag: 'x-tile', name: 'two', options: { label: 'Two' }, surface: 'plain', surface_base: 'plain' },
      }
      const wrapper = mountBoard(props)
      await settle()
      const css = readFileSync('src/styles.css', 'utf8').replace(/^@import[^\n]+\n/gm, '')
      try {
        const page = await browser.newPage()
        for (const state of states) {
          for (const id of ['card_tile', 'plain_tile']) {
            const tile = wrapper.get(`[data-tile-id="${id}"] x-tile`)
            await tile.trigger('render-state', { detail: { request_id: tile.attributes('request-id'), ...state.detail } })
          }
          await settle()
          const html = wrapper.html({ raw: true })
          await page.setContent(`<style>${PRIME_STAND_IN}${css}.board{width:700px;height:900px}.frame:not(.frame--inline){height:240px;width:320px}</style>${html}`)
          const measure = (id: string) => page.locator(`[data-tile-id="${id}"]`).evaluate((frame: HTMLElement, selectors: string[]) => {
            const base = frame.getBoundingClientRect()
            const rel = (e: Element | null) => {
              if (!e)
                return null
              const r = e.getBoundingClientRect()
              return { x: r.x - base.x, y: r.y - base.y, w: r.width, h: r.height }
            }
            return { frame: { w: base.width, h: base.height }, parts: selectors.map(selector => rel(frame.querySelector(selector))) }
          }, ['.frame__body', '.frame__content', '.frame__tile', '.frame__footer', '.frame__meta', '[data-tile-refresh]', '.frame__state', '.frame__mark'])
          const card = await measure('card_tile')
          const plain = await measure('plain_tile')
          const label = `${footer} ${state.name}`
          // The state is on screen in both frames, and a frame is not empty.
          expect(await page.locator(`[data-tile-id="card_tile"] ${state.find}`).count(), label).toBeGreaterThan(0)
          expect(await page.locator(`[data-tile-id="plain_tile"] ${state.find}`).count(), label).toBeGreaterThan(0)
          expect(card.parts[0], label).not.toBeNull()
          expect(card.frame.w, label).toBe(320)
          expect(plain, label).toEqual(card)
        }
      }
      finally { wrapper.unmount(); await browser.close() }
    }, 60_000)
  }
})
