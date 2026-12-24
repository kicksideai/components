// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import type { CompiledTile } from '../types'
import { acceptOptionLabels, activeSelections, currentParamValues, hasInnerMarker, inputParamNames, paramNamesOf, paramsObject, resolveParams, tileDependencies, tileDependsOn, tilesToRefresh } from './params'

describe('currentParamValues', () => {
  it('keeps null reset selections chip-free and resolves labels without replacing IDs', () => {
    const decls = { model: { type: 'select', label: 'Model', default: '' } }
    expect(activeSelections(decls, { model: null })).toEqual([])
    expect(activeSelections(decls, { model: 'mini' }, { model: { mini: 'GPT-4.1 mini' } })[0]).toMatchObject({ value: 'mini', text: 'GPT-4.1 mini' })
  })

  it('accepts option labels only from a current select control', () => {
    const tile = { tile: 'control.select', tag: 'dash-select', param: 'model' }
    const event = { request_id: 'r1', name: 'options', detail: { options: [{ value: 'mini', label: 'GPT-4.1 mini' }] } }
    expect(acceptOptionLabels(tile, 'r1', event)).toEqual({ param: 'model', labels: { mini: 'GPT-4.1 mini' } })
    expect(acceptOptionLabels(tile, 'r2', event)).toBeNull()
    expect(acceptOptionLabels({ ...tile, tile: 'chart.echarts' }, 'r1', event)).toBeNull()
    expect(acceptOptionLabels(tile, 'r1', { ...event, detail: { options: [{ value: 'mini' }] } })).toBeNull()
  })
  it('uses the declared default, and null when the default is null or missing', () => {
    const values = currentParamValues({
      model: { type: 'select', default: null },
      day: { type: 'date', default: '2026-06-10' },
      limit: { type: 'number', default: 0 },
    })
    expect(values).toEqual({ model: null, day: '2026-06-10', limit: 0 })
  })

  it('treats a missing default key as null', () => {
    expect(currentParamValues({ model: { type: 'select', label: 'Model' } })).toEqual({ model: null })
  })

  it('returns no values without declarations', () => {
    expect(currentParamValues(undefined)).toEqual({})
  })
})

describe('resolveParams', () => {
  const values = { model: 'claude-sonnet-4-6', limit: 0, tags: ['a'] }

  it('replaces a $param reference with the typed value', () => {
    expect(resolveParams({ model: { $param: 'model' } }, values)).toEqual({ model: 'claude-sonnet-4-6' })
    expect(resolveParams({ limit: { $param: 'limit' } }, values)).toEqual({ limit: 0 })
  })

  it('never interpolates into strings', () => {
    expect(resolveParams({ label: 'model is {{model}}' }, values)).toEqual({ label: 'model is {{model}}' })
  })

  it('resolves inside arrays and nested objects', () => {
    expect(resolveParams({ list: [{ $param: 'model' }, 1], nested: { t: { $param: 'tags' } } }, values))
      .toEqual({ list: ['claude-sonnet-4-6', 1], nested: { t: ['a'] } })
  })

  it('gives null for an unknown parameter', () => {
    expect(resolveParams({ x: { $param: 'nope' } }, values)).toEqual({ x: null })
  })

  it('does not treat an object with more keys as a reference', () => {
    expect(resolveParams({ $param: 'model', other: 1 }, values)).toEqual({ $param: 'model', other: 1 })
  })
})

const tiles: Record<string, CompiledTile> = {
  picker: { tag: 'dash-select', param: 'model', params: [], data: { main: { point: 'models' } } },
  tokens: { tag: 'dash-kpi', data: { main: { point: 'tokens', args: { model: { $param: 'model' } } } } },
  chart: { tag: 'dash-chart', data: { main: { point: 'by_day', args: { filter: { models: [{ $param: 'model' }] } } } } },
  note: { tag: 'dash-text', params: ['day'], data: { main: { point: 'note' } } },
  plain: { tag: 'dash-text', data: { main: { point: 'plain', args: {} } } },
}

describe('tileDependencies', () => {
  it('reads $param references in data args only; the params list is for display and reads nothing (RC1-02)', () => {
    expect([...tileDependencies(tiles.tokens)]).toEqual(['model'])
    expect([...tileDependencies(tiles.chart)]).toEqual(['model'])
    expect([...tileDependencies(tiles.note)]).toEqual([])
    expect([...tileDependencies(tiles.plain)]).toEqual([])
  })

  it('does not count the control tile as depending on its own parameter', () => {
    expect(tileDependsOn(tiles.picker, 'model')).toBe(false)
  })
})

describe('compiled tiles with missing null keys', () => {
  it('reads dependencies from a tile that has no param, params or refresh keys', () => {
    const bare: CompiledTile = { tag: 'dash-kpi', data: { main: { point: 'tokens', args: { model: { $param: 'model' } } } } }
    expect([...tileDependencies(bare)]).toEqual(['model'])
    expect(tileDependsOn({ tag: 'dash-text' }, 'model')).toBe(false)
  })
})

describe('tilesToRefresh', () => {
  it('lists only dependent tiles', () => {
    expect(tilesToRefresh(tiles, 'model')).toEqual(['tokens', 'chart'])
    expect(tilesToRefresh(tiles, 'day')).toEqual([])
    expect(tilesToRefresh(tiles, 'other')).toEqual([])
  })
})

describe('a parameter inside the stored query', () => {
  const inner = { query: { filters: [{ field: 'owner', op: 'eq', value: { $param: 'owner' } }, { field: '@id', op: 'eq', value: { $param: 'row', when_empty: 'no_rows' } }] } }
  const table: CompiledTile = { tag: 'dash-table', data: { main: { point: 'rows', args: inner } } }

  it('finds the marker at any depth, also with when_empty', () => {
    expect([...tileDependencies(table)].sort()).toEqual(['owner', 'row'])
    const deep: CompiledTile = { tag: 'dash-table', data: { main: { point: 'rows', args: { query: { measures: [{ filters: [{ value: { $param: 'deep', when_empty: 'no_rows' } }] }] } } } } }
    expect([...tileDependencies(deep)]).toEqual(['deep'])
    expect(tileDependsOn(table, 'row')).toBe(true)
  })

  it('gives a tile a new request when the parameter of a marker with when_empty changes', () => {
    expect(tilesToRefresh({ table }, 'row')).toEqual(['table'])
    expect(tilesToRefresh({ table }, 'other')).toEqual([])
  })

  it('does not take another member next to the marker, or another value of when_empty', () => {
    const odd: CompiledTile = { tag: 'dash-table', data: { main: { point: 'rows', args: { query: { filters: [{ value: { $param: 'a', other: 1 } }, { value: { $param: 'b', when_empty: 'x' } }] } } } } }
    expect([...tileDependencies(odd)]).toEqual([])
  })

  it('knows an inner marker only below the argument query', () => {
    expect(hasInnerMarker(inner)).toBe(true)
    expect(hasInnerMarker({ query: { $param: 'q' } })).toBe(false)
    expect(hasInnerMarker({ model: { $param: 'model' } })).toBe(false)
    expect(hasInnerMarker({ other: { filters: [{ value: { $param: 'owner' } }] } })).toBe(false)
    expect(hasInnerMarker({ query: { filters: [{ value: 'fixed' }] } })).toBe(false)
    expect(hasInnerMarker({ query: 'select 1' })).toBe(false)
    expect(hasInnerMarker(undefined)).toBe(false)
  })

  it('lists the names of one input and of every input of a tile, sorted', () => {
    expect(paramNamesOf({ ...inner, model: { $param: 'model' } })).toEqual(['model', 'owner', 'row'])
    const two: CompiledTile = { tag: 'dash-table', data: { main: { point: 'a', args: { z: { $param: 'z' } } }, extra: { point: 'b', args: inner } } }
    expect(inputParamNames(two)).toEqual(['owner', 'row', 'z'])
    expect(inputParamNames({ tag: 'dash-text' })).toEqual([])
  })

  it('writes every name, null for a name without a value, and keeps false, 0 and an empty text', () => {
    const text = JSON.stringify(paramsObject(['a', 'b', 'c', 'd', 'e'], { a: false, b: 0, c: '', d: null }))
    expect(text).toBe('{"a":false,"b":0,"c":"","d":null,"e":null}')
  })

  it('leaves the old resolve alone for a marker with when_empty', () => {
    expect(resolveParams({ value: { $param: 'row', when_empty: 'no_rows' } }, { row: 'x' })).toEqual({ value: { $param: 'row', when_empty: 'no_rows' } })
  })
})
