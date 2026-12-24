// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import type { Ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import { createTileController, parseTileAttributes } from '../../../../packages/dash-tile-helper/package/index.ts'
import type { TileController } from '../../../../packages/dash-tile-helper/package/index.ts'
import type { ComponentProps } from '../types'

// A parameter inside a stored query: the real board, the real tile frames and the real tile helper, with a select tile
// and a table tile. A test element runs the helper on the attributes that the board sets. Only the layout package and the
// Host proxy are replaced, and the server is a function from an address to an answer.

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

/** Every GET that a tile sent. */
const reads: string[] = []

const ROWS: Record<string, string[][]> = {
  all: [['Kim', '3'], ['Lee', '5']],
  Kim: [['Kim', '3']],
  Lee: [['Lee', '5']],
}

/**
 * The server: it reads `params` from the address, as the engine does. A table gives the rows of the owner, and all rows when
 * the owner is empty. The detail point has `when_empty: no_rows`: without an owner it gives an empty answer.
 */
function server(url: string): { status: number, data: unknown } {
  const [path, query = ''] = url.split('?')
  const text = new URLSearchParams(query).get('params')
  const params = text === null ? null : JSON.parse(text) as Record<string, unknown>
  const owner = params && typeof params.owner === 'string' ? params.owner : null
  if (path.endsWith('/points/owners'))
    return { status: 200, data: { state: 'ready', data: { options: [{ value: 'Kim', label: 'Kim' }, { value: 'Lee', label: 'Lee' }] } } }
  if (path.endsWith('/points/rows'))
    return { status: 200, data: { state: 'ready', data: { rows: owner === null ? ROWS.all : ROWS[owner] } } }
  if (path.endsWith('/points/detail')) {
    return owner === null
      ? { status: 200, data: { state: 'empty', data: { rows: [] } } }
      : { status: 200, data: { state: 'ready', data: { rows: ROWS[owner] } } }
  }
  return { status: 404, data: null }
}

const controllers = new Set<TileController>()

class TestTile extends HTMLElement {
  static get observedAttributes() {
    return ['request-id']
  }

  private controller: TileController | null = null

  attributeChangedCallback(name: string, _old: string | null, value: string | null) {
    if (name !== 'request-id' || !value)
      return
    const attrs: Record<string, unknown> = {}
    for (const attr of Array.from(this.attributes))
      attrs[attr.name] = attr.value
    const config = parseTileAttributes(attrs)
    if (this.controller) {
      this.controller.reconfigure(config)
      return
    }
    this.controller = createTileController(config, {
      http: {
        get: (url) => {
          reads.push(url)
          return Promise.resolve(server(url))
        },
        post: () => Promise.reject(new Error('unused')),
      },
      subscribe: () => () => {},
      confirm: async () => true,
      uuid: () => 'u',
      isVisible: () => true,
    }, (event, detail) => {
      this.dispatchEvent(new CustomEvent(event, { detail, bubbles: true, composed: true }))
    }, (snapshot) => {
      // what the tile shows
      this.setAttribute('data-shown', JSON.stringify({ status: snapshot.status, data: snapshot.inputs.main?.data ?? null }))
    })
    controllers.add(this.controller)
    this.controller.start()
  }

  disconnectedCallback() {
    this.controller?.dispose()
  }
}
customElements.define('test-tile', TestTile)

function pageProps(): ComponentProps {
  return {
    pageUrl: '/p/x',
    params: { owner: { type: 'select', label: 'Owner' } },
    header: { controls: ['picker'] },
    layout: {
      layouts: {
        default: { direction: 'vertical', children: [{ panel: 'table', size: '200px' }, { panel: 'detail', size: '200px' }] },
      },
    },
    tiles: {
      picker: { tag: 'test-tile', tile: 'control.select', param: 'owner', data: { main: { point: 'owners' } } },
      table: {
        tag: 'test-tile',
        data: { main: { point: 'rows', args: { query: { filters: [{ field: 'owner', op: 'eq', value: { $param: 'owner' } }] } } } },
      },
      detail: {
        tag: 'test-tile',
        data: { main: { point: 'detail', args: { query: { filters: [{ field: 'owner', op: 'eq', value: { $param: 'owner', when_empty: 'no_rows' } }] } } } },
      },
    },
  }
}

async function settle() {
  await flushPromises()
  await new Promise(resolve => setTimeout(resolve, 20))
  await flushPromises()
}

const shown = (wrapper: ReturnType<typeof mount>, id: string) => JSON.parse(wrapper.get(`[data-tile-id="${id}"] test-tile`).attributes('data-shown') ?? 'null') as { status: string, data: { rows?: string[][] } | null }

beforeEach(() => {
  reads.length = 0
})

afterEach(() => {
  for (const controller of controllers)
    controller.dispose()
  controllers.clear()
  document.body.replaceChildren()
})

describe('a choice in a select tile filters a table through the stored query', () => {
  function mountBoard() {
    hoisted.props = ref(pageProps()) as Ref<ComponentProps>
    const boardLayer = document.createElement('div')
    boardLayer.className = 'board-layer'
    document.body.append(boardLayer)
    return mount(DashboardBoard, { props: { boardLayer }, attachTo: document.body, global: { plugins: [[PrimeVue, { unstyled: true }]] } })
  }

  const ownerNull = '/p/x/points/rows?params=%7B%22owner%22%3Anull%7D&args=%7B%7D'
  const ownerKim = '/p/x/points/rows?params=%7B%22owner%22%3A%22Kim%22%7D&args=%7B%7D'
  const ownerLee = '/p/x/points/rows?params=%7B%22owner%22%3A%22Lee%22%7D&args=%7B%7D'

  it('asks the table with params and args {}, then shows the rows of the choice', async () => {
    const wrapper = mountBoard()
    await settle()
    expect(reads).toContain(ownerNull)
    expect(shown(wrapper, 'table').data?.rows).toEqual(ROWS.all)
    // the request of the table holds no field of the stored query
    expect(reads.filter(url => url.includes('/points/rows')).every(url => !url.includes('filters'))).toBe(true)

    const picker = wrapper.get('[data-header-controls] test-tile')
    const from = reads.length
    await picker.trigger('tile-event', { detail: { request_id: picker.attributes('request-id'), name: 'change', detail: { value: 'Kim' } } })
    await settle()
    expect(reads.slice(from)).toContain(ownerKim)
    expect(shown(wrapper, 'table')).toEqual({ status: 'ready', data: { rows: ROWS.Kim } })

    const next = reads.length
    await picker.trigger('tile-event', { detail: { request_id: picker.attributes('request-id'), name: 'change', detail: { value: 'Lee' } } })
    await settle()
    expect(reads.slice(next)).toContain(ownerLee)
    expect(shown(wrapper, 'table')).toEqual({ status: 'ready', data: { rows: ROWS.Lee } })
    wrapper.unmount()
  })

  it('does not read the picker again when the owner changes, and reads the table once for each choice', async () => {
    const wrapper = mountBoard()
    await settle()
    const from = reads.length
    const picker = wrapper.get('[data-header-controls] test-tile')
    await picker.trigger('tile-event', { detail: { request_id: picker.attributes('request-id'), name: 'change', detail: { value: 'Kim' } } })
    await settle()
    const after = reads.slice(from)
    expect(after.filter(url => url.includes('/points/owners'))).toHaveLength(0)
    expect(after.filter(url => url.includes('/points/rows'))).toEqual([ownerKim])
    wrapper.unmount()
  })

  it('sends null for an empty choice and shows the empty state of a tile whose filter says no_rows', async () => {
    const wrapper = mountBoard()
    await settle()
    // nothing is chosen: the table shows all rows, and the detail tile has no rows
    expect(shown(wrapper, 'table').status).toBe('ready')
    expect(shown(wrapper, 'detail').status).toBe('empty')
    expect(reads).toContain('/p/x/points/detail?params=%7B%22owner%22%3Anull%7D&args=%7B%7D')

    const picker = wrapper.get('[data-header-controls] test-tile')
    await picker.trigger('tile-event', { detail: { request_id: picker.attributes('request-id'), name: 'change', detail: { value: 'Kim' } } })
    await settle()
    expect(shown(wrapper, 'detail')).toEqual({ status: 'ready', data: { rows: ROWS.Kim } })

    await picker.trigger('tile-event', { detail: { request_id: picker.attributes('request-id'), name: 'change', detail: { value: null } } })
    await settle()
    expect(shown(wrapper, 'detail').status).toBe('empty')
    expect(shown(wrapper, 'table').data?.rows).toEqual(ROWS.all)
    expect(reads.slice(-2).every(url => url.includes('params=%7B%22owner%22%3Anull%7D'))).toBe(true)
    wrapper.unmount()
  })

  it('puts params and empty args in the data-sources attribute of the table', async () => {
    const wrapper = mountBoard()
    await settle()
    const sources = JSON.parse(wrapper.get('[data-tile-id="table"] test-tile').attributes('data-sources') ?? '{}')
    expect(sources.main).toEqual({ url: '/p/x/points/rows?params=%7B%22owner%22%3Anull%7D', args: {}, refresh_ms: null, live_topic: null })
    wrapper.unmount()
  })
})
