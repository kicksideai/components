// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * Options of the `artifact` tile (tile contract section 4.5). The tile shows an artifact by `artifact_id`
 * and `artifact_type`, or an installed web component by `tag` with `props`. Never both.
 *
 * The target has four sources (interfaces section f.2):
 * - a fixed `artifact_id` (text);
 * - an `artifact_id` that is `{ "$param": "<name>" }`: the value of that page parameter;
 * - no `artifact_id` and no `tag`: the record of the data input `main` gives `artifact_id`;
 * - a `tag`: the options `props` (top-level values may be `{ "$param": "<name>" }`), and the record of `main`
 *   may give `props` on top.
 *
 * Every rule here is the tile's own check of a value that it resolved in the browser. The engine checks the
 * same rules at publish time and after each read of `main`.
 */

import type { InputState, LocalTileState, TileError } from '@kickside/dashboards-tile-helper'

export type ArtifactTarget =
  | { kind: 'artifact', id: string, hostType: 'artifact' | 'page' }
  | { kind: 'component', tag: string, props: Record<string, unknown> }
  /** A parameter that the target needs has no value yet, or the record of `main` is not there. Nothing shows, and it is not an error. */
  | { kind: 'empty' }
  /** A value is not valid. `field` names the option or the record field. */
  | { kind: 'invalid', message: string, field: string }

/** A custom element name: lowercase, starts with a letter, has a hyphen. Anything else is never created. */
const TAG = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)+$/

/**
 * The module's own components: the tiles, the board and the page view. They take their data addresses and their page from
 * the engine, so this tile never shows one of them. The publish check refuses them too (src/check/artifact.lua). A test
 * compares this list with the registry of the module.
 */
const OWN_TAG = /^(?:dash-(?:text|kpi|stats|select|chart|echarts|table|artifact)|dashboard-(?:layout|page-view)|kickside-dashboard-page)$/

/** The most bytes that `props` may take after the merge (interfaces section f.2). */
export const MAX_PROPS_BYTES = 16 * 1024

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function hasValue(value: unknown): boolean {
  return value !== undefined && value !== null
}

/** The parameter name of a `{ "$param": "<name>" }` marker, else null. */
function markerName(value: unknown): string | null {
  if (!isRecord(value) || Object.keys(value).length !== 1)
    return null
  const name = value.$param
  return typeof name === 'string' && name !== '' ? name : null
}

/** `page` shows a page; `component` shows an artifact (the Host's default type). */
export function hostTypeOf(artifactType: unknown): 'artifact' | 'page' | null {
  if (artifactType === undefined || artifactType === null || artifactType === '' || artifactType === 'component' || artifactType === 'artifact')
    return 'artifact'
  return artifactType === 'page' ? 'page' : null
}

/** What the tile knows when it resolves its target. */
export interface ArtifactInputs {
  /** Current values of the page parameters that the tile declares (the `params` attribute). */
  params?: Record<string, unknown>
  /** The record of the data input `main`, when it holds one. */
  record?: Record<string, unknown> | null
  /** True when the tile has a data input `main`. Without a record the target is then empty, not invalid. */
  mainBound?: boolean
}

function invalid(field: string, message: string): ArtifactTarget {
  return { kind: 'invalid', message, field }
}

function propsBytes(props: Record<string, unknown>): number {
  return new TextEncoder().encode(JSON.stringify(props)).length
}

/**
 * The `props` of a component. Every top-level marker of the options is resolved first, and a marker without a
 * value leaves the tile empty, also when the record has the same key (f.2a rule 2). Only then do the props of
 * the record replace the keys of the same name, whole.
 */
function componentProps(options: Record<string, unknown>, params: Record<string, unknown>, record: Record<string, unknown> | null): { props: Record<string, unknown> } | { stop: ArtifactTarget } {
  const base = options.props
  if (hasValue(base) && !isRecord(base))
    return { stop: invalid('props', 'props must be an object.') }
  const fromRecord = record?.props
  if (hasValue(fromRecord) && !isRecord(fromRecord))
    return { stop: invalid('props', 'The props of the record of main must be an object.') }
  const own = isRecord(fromRecord) ? fromRecord : {}
  const resolved: Record<string, unknown> = {}
  let missing = false
  for (const [key, value] of Object.entries(isRecord(base) ? base : {})) {
    const name = markerName(value)
    if (name === null) {
      resolved[key] = value
    }
    else if (hasValue(params[name])) {
      resolved[key] = params[name]
    }
    else {
      missing = true
    }
  }
  const merged = { ...resolved, ...own }
  if (propsBytes(merged) > MAX_PROPS_BYTES)
    return { stop: invalid('props', 'props are larger than 16 KiB after the merge.') }
  // An unresolved marker is never dropped while the component renders: the tile waits for every value it needs.
  return missing ? { stop: { kind: 'empty' } } : { props: merged }
}

export function readArtifactOptions(options: Record<string, unknown>, inputs: ArtifactInputs = {}): ArtifactTarget {
  const params = inputs.params ?? {}
  const record = inputs.record ?? null
  const rawId = options.artifact_id
  const tag = options.tag
  const hasTag = typeof tag === 'string' && tag !== ''
  let fixedId: string | null = null
  let idParam: string | null = null
  if (typeof rawId === 'string') {
    if (rawId !== '')
      fixedId = rawId
  }
  else if (markerName(rawId) !== null) {
    idParam = markerName(rawId)
  }
  else if (hasValue(rawId)) {
    return invalid('artifact_id', 'artifact_id must be a text or a { "$param": name } marker.')
  }
  const optionsHaveId = fixedId !== null || idParam !== null
  const recordHasId = record !== null && hasValue(record.artifact_id)

  // One source for the artifact id: the options or the record, never both (f.2a rule 1).
  if (recordHasId && (optionsHaveId || hasTag))
    return invalid('artifact_id', 'The record of main gives an artifact_id, and the options give an artifact_id or a tag. Set the target in one place.')
  if (optionsHaveId && hasTag)
    return invalid('artifact_id', 'Set either artifact_id or tag, not both.')

  if (optionsHaveId || recordHasId || !hasTag) {
    if (!optionsHaveId && !recordHasId) {
      // No source in the options: the record of main is the source.
      if (inputs.mainBound !== true)
        return invalid('artifact_id', 'This tile needs an artifact_id or a tag.')
      if (record === null)
        return { kind: 'empty' }
      return invalid('artifact_id', 'The record of main has no artifact_id.')
    }
    // A record props beside an artifact id is refused (f.2a rule 3).
    if (record !== null && hasValue(record.props))
      return invalid('props', 'The record of main gives props, and the target is an artifact. props go with a tag only.')
    const hostType = hostTypeOf(options.artifact_type)
    if (hostType === null)
      return invalid('artifact_type', 'artifact_type must be page or component.')
    let id: unknown = fixedId
    if (idParam !== null) {
      id = params[idParam]
      // A parameter without a value leaves the tile empty; a text that is empty counts as no value.
      if (!hasValue(id) || id === '')
        return { kind: 'empty' }
      if (typeof id !== 'string')
        return invalid('artifact_id', `The parameter ${idParam} does not hold a text, so it cannot name an artifact.`)
    }
    else if (recordHasId) {
      id = record?.artifact_id
      if (typeof id !== 'string' || id === '')
        return invalid('artifact_id', 'The artifact_id of the record of main must be a non-empty text.')
    }
    return { kind: 'artifact', id: id as string, hostType }
  }

  if (!TAG.test(tag as string))
    return invalid('tag', `${String(tag)} is not a valid component tag.`)
  if (OWN_TAG.test(tag as string))
    return invalid('tag', `${String(tag)} is a component of the dashboards and cannot show in an artifact tile.`)
  const built = componentProps(options, params, record)
  if ('stop' in built)
    return built.stop
  return { kind: 'component', tag: tag as string, props: built.props }
}

/** What the tile does with the state of its optional input `main` and its options. */
export type ArtifactView =
  | { kind: 'show', target: Extract<ArtifactTarget, { kind: 'artifact' | 'component' }> }
  /** The tile waits for the record of `main`. */
  | { kind: 'wait', status: 'loading' | 'computing' }
  | { kind: 'empty' }
  | { kind: 'denied', error: TileError }
  | { kind: 'error', error: TileError }

/** The input `main` as the tile sees it, or null when the tile has no such input. */
export type MainInput = Pick<InputState, 'status' | 'data' | 'error'> | null

function optionsGiveTarget(options: Record<string, unknown>): boolean {
  const id = options.artifact_id
  const tag = options.tag
  return (typeof id === 'string' ? id !== '' : hasValue(id)) || (typeof tag === 'string' && tag !== '')
}

/**
 * Decide what the tile shows (interfaces section f.4). `main` is optional, so the helper leaves a failed
 * `main` out of the tile's status. The tile promotes it here: when the target comes from the record, any
 * failure of `main` is the tile's error; when `main` only offers props, only `invalid_options` is.
 */
export function resolveArtifactView(options: Record<string, unknown>, params: Record<string, unknown>, main: MainInput): ArtifactView {
  let record: Record<string, unknown> | null = null
  if (main !== null) {
    const fromData = !optionsGiveTarget(options)
    const failure = main.error
    switch (main.status) {
      case 'error':
        if (failure && (fromData || failure.code === 'invalid_options'))
          return { kind: 'error', error: { code: failure.code, message: failure.message, ...(failure.field ? { field: failure.field } : {}) } }
        break
      case 'denied':
        if (fromData)
          return { kind: 'denied', error: failure ?? { code: 'denied', message: 'You may not see the data that names the artifact.' } }
        break
      case 'loading':
        return { kind: 'wait', status: 'loading' }
      case 'computing':
        if (!isRecord(main.data))
          return { kind: 'wait', status: 'computing' }
        record = main.data
        break
      case 'ready':
      case 'refreshing':
        record = isRecord(main.data) ? main.data : null
        break
      default:
        break
    }
  }
  const target = readArtifactOptions(options, { params, record, mainBound: main !== null })
  switch (target.kind) {
    case 'invalid':
      return { kind: 'error', error: { code: 'invalid_options', message: target.message, field: target.field } }
    case 'empty':
      return { kind: 'empty' }
    default:
      return { kind: 'show', target }
  }
}

/** The state that the tile sets on itself for a view, or null when it shows its target. */
export function localStateOf(view: ArtifactView): LocalTileState | null {
  switch (view.kind) {
    case 'show':
      return null
    case 'wait':
      return { status: view.status }
    case 'empty':
      return { status: 'empty' }
    case 'denied':
      return { status: 'denied', error: view.error }
    case 'error':
      return { status: 'error', error: view.error }
  }
}

/**
 * Names that a page cannot set: `on...`, `style`, and the names that only the tiles of the module set. HTML attribute names
 * ignore case. The publish check refuses them too (src/check/artifact.lua); this rule also covers stored pages and the props
 * of data.
 */
const KEPT_NAME = /^(?:on|(?:style|allowed-tags|allowed-attributes|data-sources|actions)$)/i

/** The attributes for a component's props: a text stays as it is, a number or a boolean becomes its text, an object or list becomes JSON. */
export function propAttributes(props: Record<string, unknown>): Array<[string, string]> {
  const out: Array<[string, string]> = []
  for (const [name, value] of Object.entries(props)) {
    if (!/^[a-z][a-z0-9-]*$/i.test(name) || KEPT_NAME.test(name) || value === undefined || value === null)
      continue
    out.push([name, typeof value === 'string' ? value : typeof value === 'object' ? JSON.stringify(value) : String(value)])
  }
  return out
}
