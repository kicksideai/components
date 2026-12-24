// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { resolveStateDisplay } from './state-display.ts'
import type { ActionDecl, DataSource, LiveSettings, SizeClass, TileConfig } from './types.ts'

/** Props schema of the tile attributes. Kebab-case on purpose: only declared kebab-case attributes are reactive after mount. */
export const tilePropsSchema = {
  type: 'object',
  properties: {
    'tile-id': { type: 'string', default: '', description: 'Tile id in the page.' },
    'request-id': { type: 'string', default: '', description: 'A new id for each configuration. The board sets it last, and the tile starts work only when it is set.' },
    'data-sources': { type: 'object', description: 'Map from input name to { url, args, live, epoch, refresh }. `live` holds refresh_ms, signal, version and subscribe. `refresh` is a counter: a higher value reads the input once.' },
    'actions': { type: 'object', description: 'Map from action name to { url, confirm, allowed, params }. `params` is set only for an action that asks for the facts of its tile.' },
    'fields': { type: 'object', description: 'Map from the tile field names to data field names.' },
    'options': { type: 'object', description: 'Tile options.' },
    'params': { type: 'object', description: 'Current values of the page parameters the tile declares.' },
    'mode': { type: 'string', default: 'view', description: 'view or edit.' },
    'size-class': { type: 'string', default: 'compact', description: 'compact, medium or expanded: the width class of the tile element, set by the board from the size_classes of the claim.' },
    'state-display': { type: 'object', description: 'Effective state display preference { refreshing, computing, error }, each keep or replace. Set only on a tile whose claim has draws_states.' },
  },
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** An attribute arrives as a parsed object (props schema type object) or as a JSON string. Anything else is null. */
function readObject(value: unknown): Record<string, unknown> | null {
  if (isRecord(value))
    return value
  if (typeof value === 'string' && value.trim() !== '') {
    try {
      const parsed: unknown = JSON.parse(value)
      return isRecord(parsed) ? parsed : null
    }
    catch {
      return null
    }
  }
  return null
}

/** The value under a kebab-case attribute name or its camelCase prop name. */
function pick(raw: Record<string, unknown>, kebab: string): unknown {
  if (kebab in raw)
    return raw[kebab]
  const camel = kebab.replace(/-([a-z])/g, (_m, c: string) => c.toUpperCase())
  return raw[camel]
}

function readString(value: unknown, fallback: string): string {
  return typeof value === 'string' ? value : fallback
}

function readSource(value: unknown): DataSource {
  const source = isRecord(value) ? value : {}
  const live = readLive(source.live)
  // The `live` object replaces the flat `refresh_ms` and `live_topic` keys. The flat keys still work.
  const refresh = source.refresh_ms ?? live?.refresh_ms
  const topic = source.live_topic ?? live?.signal?.topic
  return {
    url: typeof source.url === 'string' ? source.url : '',
    args: isRecord(source.args) ? source.args : {},
    refresh_ms: typeof refresh === 'number' && Number.isFinite(refresh) && refresh > 0 ? refresh : null,
    live_topic: typeof topic === 'string' && topic !== '' ? topic : null,
    ...(live ? { live } : {}),
    ...(source.required === false ? { required: false } : {}),
    ...(typeof source.epoch === 'number' && source.epoch > 0 ? { epoch: source.epoch } : {}),
    ...(typeof source.refresh === 'number' && Number.isInteger(source.refresh) && source.refresh > 0 ? { refresh: source.refresh } : {}),
  }
}

/** The `live` object of a data source entry, or null when the entry has none. Only the known keys are kept. */
function readLive(value: unknown): LiveSettings | null {
  if (!isRecord(value))
    return null
  const live: LiveSettings = {}
  if (typeof value.refresh_ms === 'number' && Number.isFinite(value.refresh_ms) && value.refresh_ms > 0)
    live.refresh_ms = value.refresh_ms
  if (isRecord(value.signal) && typeof value.signal.topic === 'string' && value.signal.topic !== '')
    live.signal = { topic: value.signal.topic }
  if (isRecord(value.subscribe) && typeof value.subscribe.url === 'string' && value.subscribe.url !== '')
    live.subscribe = { url: value.subscribe.url }
  if (isRecord(value.version) && typeof value.version.poll_ms === 'number' && Number.isFinite(value.version.poll_ms) && value.version.poll_ms > 0)
    live.version = { poll_ms: value.version.poll_ms }
  if (value.stream === false) {
    live.stream = false
  }
  else if (isRecord(value.stream)) {
    const stream: Exclude<LiveSettings['stream'], false | undefined> = {}
    if (Array.isArray(value.stream.modes))
      stream.modes = value.stream.modes.filter((m): m is string => typeof m === 'string')
    if (typeof value.stream.max_rate_hz === 'number' && Number.isFinite(value.stream.max_rate_hz) && value.stream.max_rate_hz > 0)
      stream.max_rate_hz = value.stream.max_rate_hz
    live.stream = stream
  }
  return live
}

function readAction(value: unknown): ActionDecl {
  const action = isRecord(value) ? value : {}
  return {
    url: typeof action.url === 'string' ? action.url : '',
    confirm: action.confirm === true,
    allowed: action.allowed === true,
    ...(isRecord(action.params) ? { params: action.params } : {}),
  }
}

/**
 * Parse the tile attributes (contracts section 8). `raw` is the props object of `useProps()` or a map
 * of attribute strings. Missing keys become null or empty values, because the server leaves null keys out.
 */
export function parseTileAttributes(raw: Record<string, unknown>): TileConfig {
  const sources = readObject(pick(raw, 'data-sources')) ?? {}
  const actions = readObject(pick(raw, 'actions')) ?? {}
  const dataSources: Record<string, DataSource> = {}
  for (const [name, value] of Object.entries(sources))
    dataSources[name] = readSource(value)
  const declared: Record<string, ActionDecl> = {}
  for (const [name, value] of Object.entries(actions))
    declared[name] = readAction(value)
  return {
    tileId: readString(pick(raw, 'tile-id'), ''),
    requestId: readString(pick(raw, 'request-id'), ''),
    dataSources,
    actions: declared,
    fields: readObject(pick(raw, 'fields')) ?? {},
    options: readObject(pick(raw, 'options')) ?? {},
    params: readObject(pick(raw, 'params')) ?? {},
    mode: readString(pick(raw, 'mode'), 'view') || 'view',
    sizeClass: readSizeClass(pick(raw, 'size-class')),
    stateDisplay: resolveStateDisplay(readObject(pick(raw, 'state-display'))),
  }
}

function readSizeClass(value: unknown): SizeClass {
  return value === 'medium' || value === 'expanded' ? value : 'compact'
}

/** Resolve a string or singleton list mapping, falling back to the tile field name. */
export function mappedField(fields: Record<string, unknown>, name: string): string {
  const mapped = fields[name]
  const field = Array.isArray(mapped) && mapped.length === 1 ? mapped[0] : mapped
  return typeof field === 'string' && field !== '' ? field : name
}

/**
 * The URL of one plain read of an input. The live settings of the answer replace the settings of the tile, so the engine
 * must know that the page turned the stream off. Else the answer offers a subscription with the stream.
 */
export function readUrlOf(source: Pick<DataSource, 'url' | 'args' | 'live'>, operation?: string): string {
  const url = buildReadUrl(source.url, source.args, operation)
  return source.live?.stream === false ? `${url}&stream=0` : url
}

/**
 * The URL of one read (contracts section 3): `args` as one URL-encoded JSON value in the `args`
 * query parameter, and `operation` when the read follows a `computing` result.
 */
export function buildReadUrl(url: string, args: Record<string, unknown>, operation?: string): string {
  const join = url.includes('?') ? '&' : '?'
  let out = `${url}${join}args=${encodeURIComponent(JSON.stringify(args))}`
  if (operation !== undefined && operation !== '')
    out += `&operation=${encodeURIComponent(operation)}`
  return out
}
