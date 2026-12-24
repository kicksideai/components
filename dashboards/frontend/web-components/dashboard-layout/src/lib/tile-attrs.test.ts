// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import type { CompiledTile } from '../types'
import { addParams, buildActions, buildDataSources, buildTileAttributes, buildTileParams, encodeParamsText } from './tile-attrs'

const tile: CompiledTile = {
  tag: 'dash-chart',
  fields: { x: 'day', y: ['tokens'] },
  options: { label: 'Tokens by day' },
  data: {
    main: { point: 'by_day', args: { model: { $param: 'model' } }, refresh_ms: 30000, live_topic: 'dash.users.changed' },
    extra: { point: 'with space', args: {} },
  },
  actions: { set_status: { confirm: true, allowed: true, refreshes: ['users'] }, ping: {} },
  params: ['day'],
}

const values = { model: 'claude-sonnet-4-6', day: null }

describe('buildDataSources', () => {
  it('builds each url from page-url and the point name', () => {
    const sources = buildDataSources('/api/v1/dashboards/pages/llm_usage', tile, values) as Record<string, Record<string, unknown>>
    expect(sources.main.url).toBe('/api/v1/dashboards/pages/llm_usage/points/by_day')
    expect(sources.main.args).toEqual({ model: 'claude-sonnet-4-6' })
    expect(sources.main.refresh_ms).toBe(30000)
    expect(sources.main.live_topic).toBe('dash.users.changed')
  })

  it('encodes the point name and defaults refresh_ms and live_topic to null', () => {
    const sources = buildDataSources('/p/x', tile, values) as Record<string, Record<string, unknown>>
    expect(sources.extra.url).toBe('/p/x/points/with%20space')
    expect(sources.extra.refresh_ms).toBeNull()
    expect(sources.extra.live_topic).toBeNull()
  })

  it('treats missing refresh_ms and live_topic as null', () => {
    const sources = buildDataSources('/p/x', { tag: 'dash-kpi', data: { main: { point: 'tokens' } } }, {}) as Record<string, Record<string, unknown>>
    expect(sources.main).toEqual({ url: '/p/x/points/tokens', args: {}, refresh_ms: null, live_topic: null })
  })

  it('ignores a trailing slash on page-url', () => {
    const sources = buildDataSources('/p/x/', tile, values) as Record<string, Record<string, unknown>>
    expect(sources.main.url).toBe('/p/x/points/by_day')
  })

  it('gives an empty object for a tile without data', () => {
    expect(buildDataSources('/p/x', { tag: 'dash-text' }, {})).toEqual({})
  })
})

describe('live settings and epochs in data-sources', () => {
  it('copies the live object of the compiled input, and drops the flat keys', () => {
    const live = { refresh_ms: 30000, signal: { topic: 'dash:a' }, subscribe: { url: '/p/x/points/a/subscriptions' } }
    const sources = buildDataSources('/p/x', { tag: 'dash-kpi', data: { main: { point: 'a', live } } }, {}) as Record<string, Record<string, unknown>>
    expect(sources.main).toEqual({ url: '/p/x/points/a', args: {}, live })
  })

  it('marks an optional input, and an input that an action asked to read again', () => {
    const sources = buildDataSources('/p/x', { tag: 'dash-kpi', data: { main: { point: 'a' }, trend: { point: 'b', required: false } } }, {}, { main: 2 }) as Record<string, Record<string, unknown>>
    expect(sources.main.epoch).toBe(2)
    expect('epoch' in sources.trend).toBe(false)
    expect(sources.trend.required).toBe(false)
    expect('required' in sources.main).toBe(false)
  })
})

describe('buildActions', () => {
  it('builds each url from page-url and the action name, with confirm and allowed as booleans', () => {
    expect(buildActions('/p/x', tile)).toEqual({
      set_status: { url: '/p/x/actions/set_status', confirm: true, allowed: true },
      ping: { url: '/p/x/actions/ping', confirm: false, allowed: false },
    })
  })

  it('passes allowed false when the server says the viewer may not run the action', () => {
    const refused: CompiledTile = { tag: 'user-status', actions: { set_status: { confirm: true, allowed: false } } }
    expect(buildActions('/p/x', refused)).toEqual({
      set_status: { url: '/p/x/actions/set_status', confirm: true, allowed: false },
    })
  })

  it('names the page action in the url when the page maps the tile action to another name', () => {
    const aliased: CompiledTile = { tag: 'user-status', actions: { set_status: { action: 'disable_user', confirm: true, allowed: true } } }
    expect(buildActions('/p/x', aliased)).toEqual({
      set_status: { url: '/p/x/actions/disable_user', confirm: true, allowed: true },
    })
  })
})

describe('buildTileParams', () => {
  it('holds the current value of each parameter the tile declares', () => {
    expect(buildTileParams(tile, values)).toEqual({ day: null })
    expect(buildTileParams({ tag: 'x', params: ['model'] }, values)).toEqual({ model: 'claude-sonnet-4-6' })
  })

  it('gives a control tile its own parameter', () => {
    expect(buildTileParams({ tag: 'dash-select', param: 'model' }, values)).toEqual({ model: 'claude-sonnet-4-6' })
    expect(buildTileParams({ tag: 'dash-select', param: 'day', params: ['model'] }, values)).toEqual({ model: 'claude-sonnet-4-6', day: null })
  })

  it('gives null for a parameter that has no value', () => {
    expect(buildTileParams({ tag: 'dash-select', param: 'model' }, {})).toEqual({ model: null })
  })
})

describe('buildTileAttributes', () => {
  const attrs = buildTileAttributes({ pageUrl: '/p/x', tileId: 'by_day', tile, values, requestId: 'r1:by_day' })

  it('sets request-id last and mode to view', () => {
    expect(attrs.map(([name]) => name)).toEqual([
      'tile-id', 'data-sources', 'actions', 'fields', 'options', 'params', 'event-bindings', 'mode', 'size-class', 'request-id',
    ])
    expect(attrs[attrs.length - 1]).toEqual(['request-id', 'r1:by_day'])
    expect(Object.fromEntries(attrs).mode).toBe('view')
  })

  it('sets size-class, compact until the board has measured the tile', () => {
    expect(Object.fromEntries(attrs)['size-class']).toBe('compact')
    const medium = Object.fromEntries(buildTileAttributes({ pageUrl: '/p/x', tileId: 'by_day', tile, values, requestId: 'r1:by_day', sizeClass: 'medium' }))
    expect(medium['size-class']).toBe('medium')
  })

  it('collects distinct event fields from every assignment and event', () => {
    const bound = { ...tile, on: { select: { set: { day: { $event: 'x' }, model: { $event: 'series' }, again: { $event: 'x' }, amount: { $event: 'value' } } }, change: { set: { model: { $event: 'value' } } }, empty: { set: {} }, invalid: null, literal: { set: { day: 'x', bad: { $event: 1 } } } } }
    const map = Object.fromEntries(buildTileAttributes({ pageUrl: '/p', tileId: 't', tile: bound, values, requestId: 'r' }))
    expect(JSON.parse(map['event-bindings'])).toEqual({ select: ['x', 'series', 'value'], change: ['value'] })
    expect(Object.fromEntries(attrs)['event-bindings']).toBe('{}')
  })

  it('sets state-display only on a tile that draws its own states, with every state filled in', () => {
    expect('state-display' in Object.fromEntries(attrs)).toBe(false)
    const drawn: CompiledTile = { ...tile, draws_states: true, state_display: { computing: 'replace' } }
    const map = Object.fromEntries(buildTileAttributes({ pageUrl: '/p/x', tileId: 't', tile: drawn, values, requestId: 'r' }))
    expect(JSON.parse(map['state-display'])).toEqual({ refreshing: 'keep', computing: 'replace', error: 'keep' })
  })

  it('serializes the JSON attributes', () => {
    const map = Object.fromEntries(attrs)
    expect(map['tile-id']).toBe('by_day')
    expect(JSON.parse(map.fields)).toEqual({ x: 'day', y: ['tokens'] })
    expect(JSON.parse(map.options)).toEqual({ label: 'Tokens by day' })
    expect(JSON.parse(map['data-sources']).main.args).toEqual({ model: 'claude-sonnet-4-6' })
  })

  it('defaults fields and options to empty objects', () => {
    const map = Object.fromEntries(buildTileAttributes({ pageUrl: '/p', tileId: 't', tile: { tag: 'dash-text' }, values: {}, requestId: 'r' }))
    expect(map.fields).toBe('{}')
    expect(map.options).toBe('{}')
    expect(map['data-sources']).toBe('{}')
    expect(map.actions).toBe('{}')
    expect(map.params).toBe('{}')
  })
})

// The expected texts below were written with the percent encoding of the server (`subscribe_url` in src/live/compile.lua):
// every byte except A-Z a-z 0-9 - . _ ~ as %XX with capital letters. They were made with
// urllib.parse.quote(text, safe='-._~') and never with a function of this package.
describe('the text of params in an address', () => {
  const cases: Array<[string, string, string]> = [
    ['punctuation that encodeURIComponent keeps', '{"owner":"O\'Brien & <Kim> (*!)"}', '%7B%22owner%22%3A%22O%27Brien%20%26%20%3CKim%3E%20%28%2A%21%29%22%7D'],
    ['a letter with an accent', '{"owner":"é"}', '%7B%22owner%22%3A%22%C3%A9%22%7D'],
    ['an emoji', '{"owner":"😀"}', '%7B%22owner%22%3A%22%F0%9F%98%80%22%7D'],
    ['the characters that stay', '{"a":"x y/z~._-"}', '%7B%22a%22%3A%22x%20y%2Fz~._-%22%7D'],
    ['null, false, 0 and an empty text', '{"flag":false,"n":0,"q":""}', '%7B%22flag%22%3Afalse%2C%22n%22%3A0%2C%22q%22%3A%22%22%7D'],
  ]
  for (const [name, text, expected] of cases) {
    it(`encodes ${name} as the server does`, () => {
      expect(encodeParamsText(text)).toBe(expected)
    })
  }

  it('puts params after the query that the address has, else it starts the query', () => {
    expect(addParams('/p/x/points/a', '{"a":1}')).toBe('/p/x/points/a?params=%7B%22a%22%3A1%7D')
    expect(addParams('/p/x/points/a/subscriptions?stream=0', '{"a":1}')).toBe('/p/x/points/a/subscriptions?stream=0&params=%7B%22a%22%3A1%7D')
  })
})

describe('a parameter inside the stored query', () => {
  const query = { filters: [{ field: 'owner', op: 'eq', value: { $param: 'owner' } }, { field: '@id', op: 'eq', value: { $param: 'row', when_empty: 'no_rows' } }] }
  const inner: CompiledTile = {
    tag: 'dash-table',
    data: {
      main: {
        point: 'rows',
        args: { query, source: 'sales', model: { $param: 'model' } },
        live: { signal: { topic: 'dash:a' }, subscribe: { url: '/api/v1/dashboards/pages/p/points/rows/subscriptions' } },
      },
      plain: { point: 'totals', args: { model: { $param: 'model' } }, live: { subscribe: { url: '/api/v1/dashboards/pages/p/points/totals/subscriptions?stream=0' } } },
    },
  }
  const sources = (values: Record<string, unknown>, tile = inner) => buildDataSources('/api/v1/dashboards/pages/p', tile, values) as Record<string, { url: string, args: unknown, live?: { subscribe?: { url: string } } }>

  it('sends every parameter of the input in the address of the point and of the subscription, and empty args', () => {
    const text = '%7B%22model%22%3A%22m%22%2C%22owner%22%3A%22Kim%22%2C%22row%22%3Anull%7D'
    const { main } = sources({ owner: 'Kim', row: null, model: 'm', unused: 'x' })
    expect(main.url).toBe(`/api/v1/dashboards/pages/p/points/rows?params=${text}`)
    expect(main.args).toEqual({})
    expect(main.live?.subscribe?.url).toBe(`/api/v1/dashboards/pages/p/points/rows/subscriptions?params=${text}`)
    expect(main.live).toEqual({ signal: { topic: 'dash:a' }, subscribe: { url: main.live?.subscribe?.url } })
  })

  it('sends a name without a value as null and never leaves it out', () => {
    const { main } = sources({})
    expect(main.url).toBe('/api/v1/dashboards/pages/p/points/rows?params=%7B%22model%22%3Anull%2C%22owner%22%3Anull%2C%22row%22%3Anull%7D')
  })

  it('keeps false, 0 and an empty text as values', () => {
    const { main } = sources({ owner: '', row: 0, model: false })
    expect(decodeURIComponent(main.url.split('params=')[1])).toBe('{"model":false,"owner":"","row":0}')
  })

  it('puts the params after ?stream=0 of a subscription that has it', () => {
    const tile: CompiledTile = { tag: 'dash-table', data: { main: { point: 'rows', args: { query }, live: { subscribe: { url: '/s/rows/subscriptions?stream=0' } } } } }
    expect(sources({ owner: 'Kim', row: 'r1' }, tile).main.live?.subscribe?.url).toBe('/s/rows/subscriptions?stream=0&params=%7B%22owner%22%3A%22Kim%22%2C%22row%22%3A%22r1%22%7D')
  })

  it('writes the same address as the server for the awkward characters', () => {
    const tile: CompiledTile = { tag: 'dash-table', data: { main: { point: 'rows', args: { query }, live: { subscribe: { url: '/s/rows/subscriptions' } } } } }
    expect(sources({ owner: 'O\'Brien & <Kim> (*!)', row: 'é😀' }, tile).main.live?.subscribe?.url)
      .toBe('/s/rows/subscriptions?params=%7B%22owner%22%3A%22O%27Brien%20%26%20%3CKim%3E%20%28%2A%21%29%22%2C%22row%22%3A%22%C3%A9%F0%9F%98%80%22%7D')
  })

  it('leaves an input with whole markers only as it was', () => {
    const { plain } = sources({ model: 'm' })
    expect(plain.url).toBe('/api/v1/dashboards/pages/p/points/totals')
    expect(plain.args).toEqual({ model: 'm' })
    expect(plain.live?.subscribe?.url).toBe('/api/v1/dashboards/pages/p/points/totals/subscriptions?stream=0')
  })

  it('does not change the compiled tile', () => {
    const before = JSON.stringify(inner)
    sources({ owner: 'Kim' })
    expect(JSON.stringify(inner)).toBe(before)
  })

  it('adds params to an input without a live object only to the point address', () => {
    const tile: CompiledTile = { tag: 'dash-table', data: { main: { point: 'rows', args: { query } } } }
    const { main } = sources({ owner: 'Kim' }, tile) as unknown as Record<string, Record<string, unknown>>
    expect(main.url).toBe('/api/v1/dashboards/pages/p/points/rows?params=%7B%22owner%22%3A%22Kim%22%2C%22row%22%3Anull%7D')
    expect(main.refresh_ms).toBeNull()
  })

  it('keeps the live object of an input with inner markers when it has no subscription', () => {
    const live = { signal: { topic: 'dash:a' } }
    const tile: CompiledTile = { tag: 'dash-table', data: { main: { point: 'rows', args: { query }, live } } }
    expect(sources({}, tile).main.live).toEqual(live)
  })
})

describe('the facts of a tile for an action', () => {
  const query = { filters: [{ value: { $param: 'owner' } }] }
  const tile: CompiledTile = {
    tag: 'dash-table',
    data: { main: { point: 'rows', args: { query } }, side: { point: 'totals', args: { model: { $param: 'model' } } } },
    actions: { edit: { confirm: false, allowed: true, tile_context: true }, ping: { allowed: true }, off: { tile_context: false } },
  }

  it('adds params to an action with tile_context, with every parameter that the inputs use', () => {
    const actions = buildActions('/p/x', tile, { owner: 'Kim', model: 'm', other: 1 }) as Record<string, Record<string, unknown>>
    expect(actions.edit).toEqual({ url: '/p/x/actions/edit', confirm: false, allowed: true, params: { model: 'm', owner: 'Kim' } })
    expect(JSON.stringify(actions.edit)).toBe('{"url":"/p/x/actions/edit","confirm":false,"allowed":true,"params":{"model":"m","owner":"Kim"}}')
  })

  it('sends null for a name without a value, and {} for a tile with no parameter in its inputs', () => {
    expect((buildActions('/p/x', tile) as Record<string, Record<string, unknown>>).edit.params).toEqual({ model: null, owner: null })
    const bare: CompiledTile = { tag: 'dash-table', data: { main: { point: 'rows' } }, actions: { edit: { tile_context: true } } }
    expect((buildActions('/p/x', bare, { owner: 'Kim' }) as Record<string, Record<string, unknown>>).edit.params).toEqual({})
  })

  it('gives every other action the same entry as before', () => {
    const actions = buildActions('/p/x', tile, { owner: 'Kim' }) as Record<string, Record<string, unknown>>
    expect(JSON.stringify(actions.ping)).toBe('{"url":"/p/x/actions/ping","confirm":false,"allowed":true}')
    expect(JSON.stringify(actions.off)).toBe('{"url":"/p/x/actions/off","confirm":false,"allowed":false}')
  })

  it('carries the values in the actions attribute', () => {
    const attributes = Object.fromEntries(buildTileAttributes({ pageUrl: '/p/x', tileId: 't', tile, values: { owner: 'Kim', model: 'm' }, requestId: 'r' }))
    expect(JSON.parse(attributes.actions).edit.params).toEqual({ model: 'm', owner: 'Kim' })
  })
})

// The attributes of the board of version 0.0.11 (commit 03efc92) for a page without an inner marker and without
// tile_context, written once from that code. Each text is exact: a change of one byte fails the test.
describe('a page of version 0.0.11', () => {
  const old: CompiledTile = {
    tag: 'dash-table',
    name: 'Rows',
    fields: { x: 'day', y: ['tokens'] },
    options: { label: 'Tokens by day' },
    params: ['day'],
    param: 'model',
    draws_states: true,
    on: { select: { set: { model: { $event: 'series' } } } },
    data: {
      main: {
        point: 'by day',
        args: { model: { $param: 'model' }, limit: 5, query: { filters: [{ field: 'a', value: 'fixed' }] } },
        live: { signal: { topic: 'dash:a' }, subscribe: { url: '/api/v1/dashboards/pages/ops/points/by%20day/subscriptions?stream=0' }, version: { poll_ms: 5000 } },
      },
      side: { point: 'plain', args: {}, refresh_ms: 30000, live_topic: 'dash.users.changed', required: false },
    },
    actions: { set_status: { action: 'set', confirm: true, allowed: true, refreshes: ['users'] }, ping: {} },
  }
  const expected: Array<[string, string]> = [
    ['tile-id', 't1'],
    ['data-sources', '{"main":{"url":"/api/v1/dashboards/pages/ops/points/by%20day","args":{"model":"claude-sonnet-4-6","limit":5,"query":{"filters":[{"field":"a","value":"fixed"}]}},"live":{"signal":{"topic":"dash:a"},"subscribe":{"url":"/api/v1/dashboards/pages/ops/points/by%20day/subscriptions?stream=0"},"version":{"poll_ms":5000}},"epoch":2},"side":{"url":"/api/v1/dashboards/pages/ops/points/plain","args":{},"refresh_ms":30000,"live_topic":"dash.users.changed","required":false,"refresh":3}}'],
    ['actions', '{"set_status":{"url":"/api/v1/dashboards/pages/ops/actions/set","confirm":true,"allowed":true},"ping":{"url":"/api/v1/dashboards/pages/ops/actions/ping","confirm":false,"allowed":false}}'],
    ['fields', '{"x":"day","y":["tokens"]}'],
    ['options', '{"label":"Tokens by day"}'],
    ['params', '{"day":null,"model":"claude-sonnet-4-6"}'],
    ['event-bindings', '{"select":["series"]}'],
    ['mode', 'view'],
    ['size-class', 'medium'],
    ['state-display', '{"refreshing":"keep","computing":"keep","error":"keep"}'],
    ['request-id', 'r:1:t1'],
  ]

  it('gives the same attribute texts as version 0.0.11, byte for byte', () => {
    const out = buildTileAttributes({ pageUrl: '/api/v1/dashboards/pages/ops/', tileId: 't1', tile: old, values: { model: 'claude-sonnet-4-6', day: null }, requestId: 'r:1:t1', sizeClass: 'medium', epochs: { main: 2 }, refreshes: { side: 3 } })
    expect(out).toEqual(expected)
  })
})
