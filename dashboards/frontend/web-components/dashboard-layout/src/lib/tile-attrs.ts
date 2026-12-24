// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { CompiledTile } from '../types'
import { hasInnerMarker, inputParamNames, paramNamesOf, paramsObject, resolveParams } from './params'
import type { ParamValues } from './params'
import { effectiveStateDisplay } from './frame'
import type { SizeClass } from './size'

export interface TileAttributeInput {
  pageUrl: string
  tileId: string
  tile: CompiledTile
  values: ParamValues
  requestId: string
  /** The current size class of the tile element. `compact` until the board has measured it. */
  sizeClass?: SizeClass
  /** How often each input of this tile was asked to read again after an action. A change makes the helper read that input. */
  epochs?: Record<string, number>
  /** How often the viewer asked to refresh each input of this tile (tile or page refresh control). A higher value makes the helper read that input once. */
  refreshes?: Record<string, number>
}

function baseUrl(pageUrl: string): string {
  return pageUrl.replace(/\/+$/, '')
}

const encoder = new TextEncoder()

/**
 * The text of `params` as the server writes it into an address: every UTF-8 byte except `A-Z a-z 0-9 - . _ ~`
 * becomes `%XX` with capital letters. `encodeURIComponent` keeps `! ' ( ) *`, so it does not do. The helper compares
 * the address of a subscription in an answer with the address that it has, character by character.
 */
export function encodeParamsText(text: string): string {
  let out = ''
  for (const byte of encoder.encode(text)) {
    const plain = (byte >= 0x30 && byte <= 0x39) || (byte >= 0x41 && byte <= 0x5A) || (byte >= 0x61 && byte <= 0x7A)
      || byte === 0x2D || byte === 0x2E || byte === 0x5F || byte === 0x7E
    out += plain ? String.fromCharCode(byte) : `%${byte.toString(16).toUpperCase().padStart(2, '0')}`
  }
  return out
}

/** The address with `params=<text>` at the end of its query. `?stream=0` stays first. */
export function addParams(url: string, text: string): string {
  return `${url}${url.includes('?') ? '&' : '?'}params=${encodeParamsText(text)}`
}

/** The `live` object with `params` in the address of its subscription. Nothing else changes. */
function liveWithParams(live: Record<string, unknown>, text: string): Record<string, unknown> {
  const subscribe = live.subscribe
  const url = subscribe !== null && typeof subscribe === 'object' ? (subscribe as { url?: unknown }).url : undefined
  if (typeof url !== 'string' || url === '')
    return live
  return { ...live, subscribe: { ...(subscribe as Record<string, unknown>), url: addParams(url, text) } }
}

/**
 * The `live` object of an input. For the input that streams, it also carries the stream settings of the
 * tile's claim (`modes`, `max_rate_hz`), so the helper draws at most that often (tile contract section 7).
 * `stream: false` (the page turned the stream off for this tile) stays as it is.
 */
function streamedLive(tile: CompiledTile, input: string, live: Record<string, unknown>): Record<string, unknown> {
  const stream = tile.stream
  if (live.stream === false || live.subscribe === undefined || !stream || (stream.input !== undefined && stream.input !== input))
    return live
  const settings: Record<string, unknown> = {}
  if (Array.isArray(stream.modes))
    settings.modes = stream.modes
  if (typeof stream.max_rate_hz === 'number')
    settings.max_rate_hz = stream.max_rate_hz
  return { ...live, stream: settings }
}

/**
 * `data-sources` (tile contract section 3): one entry per input, URL built from `page-url`. The entry
 * carries the input's `live` settings when the compiled tile has them, else the older flat keys.
 * `epoch` is set only for an input that an action asked to read again. `refresh` is set only for an input
 * that the viewer asked to refresh, and it counts the requests.
 */
export function buildDataSources(
  pageUrl: string,
  tile: CompiledTile,
  values: ParamValues,
  epochs: Record<string, number> = {},
  refreshes: Record<string, number> = {},
): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const [input, source] of Object.entries(tile.data ?? {})) {
    // A parameter inside the stored query: the browser sends only the values by name, in the address of the point
    // and of the subscription. A tile package carries its own copy of the helper, and an older copy passes an
    // address on unchanged, so the values must not travel in a field that it does not know.
    const inner = hasInnerMarker(source.args)
    const text = inner ? JSON.stringify(paramsObject(paramNamesOf(source.args), values)) : ''
    const url = `${baseUrl(pageUrl)}/points/${encodeURIComponent(source.point)}`
    const entry: Record<string, unknown> = {
      url: inner ? addParams(url, text) : url,
      args: inner ? {} : resolveParams(source.args ?? {}, values),
    }
    if (source.live && typeof source.live === 'object') {
      const live = streamedLive(tile, input, source.live)
      entry.live = inner ? liveWithParams(live, text) : live
    }
    else {
      entry.refresh_ms = source.refresh_ms ?? null
      entry.live_topic = source.live_topic ?? null
    }
    if (source.required === false)
      entry.required = false
    if ((epochs[input] ?? 0) > 0)
      entry.epoch = epochs[input]
    if ((refreshes[input] ?? 0) > 0)
      entry.refresh = refreshes[input]
    out[input] = entry
  }
  return out
}

/**
 * `actions`: one entry per action under the tile's own name. The URL names the
 * page's action, which differs from the tile's name when the page maps the tile action to another one.
 * `allowed` is true only when the server said the viewer may run the action.
 */
export function buildActions(pageUrl: string, tile: CompiledTile, values: ParamValues = {}): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  for (const [name, action] of Object.entries(tile.actions ?? {})) {
    const target = typeof action.action === 'string' && action.action !== '' ? action.action : name
    const entry: Record<string, unknown> = {
      url: `${baseUrl(pageUrl)}/actions/${encodeURIComponent(target)}`,
      confirm: action.confirm === true,
      allowed: action.allowed === true,
    }
    // An action that asks for the facts of its tile also gets the values of every parameter that the inputs use.
    if (action.tile_context === true)
      entry.params = paramsObject(inputParamNames(tile), values)
    out[name] = entry
  }
  return out
}

/**
 * `params`: current values of the parameters the tile declares. A control tile (`param` set) also
 * gets its own parameter, so it can show the selection.
 */
export function buildTileParams(tile: CompiledTile, values: ParamValues): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  const names = tile.param ? [...(tile.params ?? []), tile.param] : (tile.params ?? [])
  for (const name of names)
    out[name] = Object.prototype.hasOwnProperty.call(values, name) ? values[name] : null
  return out
}

/** Match the event assignment shape consumed by eventChanges; empty or invalid rules do nothing. */
function eventBindings(tile: CompiledTile): Record<string, string[]> {
  return Object.fromEntries(Object.entries(tile.on ?? {}).flatMap(([name, rule]) => {
    if (rule === null || typeof rule !== 'object')
      return []
    const set = (rule as { set?: unknown }).set
    if (set === null || typeof set !== 'object')
      return []
    const fields = [...new Set(Object.values(set).flatMap((source) => {
      const field = source !== null && typeof source === 'object' ? (source as { $event?: unknown }).$event : undefined
      return typeof field === 'string' ? [field] : []
    }))]
    return fields.length ? [[name, fields]] : []
  }))
}

/**
 * The attributes the board sets on a tile element, in the order it sets them.
 * `request-id` is last: it commits the configuration. `size-class` comes before it, and a change
 * of `size-class` alone never changes `request-id`. `state-display` is set only on a tile that draws
 * its own states.
 */
export function buildTileAttributes(input: TileAttributeInput): Array<[string, string]> {
  const { pageUrl, tileId, tile, values, requestId } = input
  const attributes: Array<[string, string]> = [
    ['tile-id', tileId],
    ['data-sources', JSON.stringify(buildDataSources(pageUrl, tile, values, input.epochs, input.refreshes))],
    ['actions', JSON.stringify(buildActions(pageUrl, tile, values))],
    ['fields', JSON.stringify(tile.fields ?? {})],
    ['options', JSON.stringify(tile.options ?? {})],
    ['params', JSON.stringify(buildTileParams(tile, values))],
    // Expose the fields read by each rule, without its parameter names or event values.
    ['event-bindings', JSON.stringify(eventBindings(tile))],
    ['mode', 'view'],
    ['size-class', input.sizeClass ?? 'compact'],
  ]
  if (tile.draws_states === true)
    attributes.push(['state-display', JSON.stringify(effectiveStateDisplay(tile))])
  attributes.push(['request-id', requestId])
  return attributes
}
