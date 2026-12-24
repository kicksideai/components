// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { createInputReader, DEFAULT_RETRY_MS, initialInputState } from './reader.ts'
import type { InputReader } from './reader.ts'
import { inputHasData } from './types.ts'
import type {
  ActionResult,
  ActionStatus,
  DataSource,
  EmitFn,
  InputState,
  LocalTileState,
  RenderStateDetail,
  RenderStatus,
  RunActionOptions,
  TileConfig,
  TileDeps,
  TileError,
} from './types.ts'

/** Checks the data of one input. Returns an error when the tile cannot use it, else null. */
export type InputValidator = (data: unknown, config: TileConfig) => TileError | null

export interface TileSnapshot {
  /** The status of the whole tile, from its required inputs. */
  status: RenderStatus
  inputs: Record<string, InputState>
  /** True while a required input holds data that the tile shows (an earlier read, kept during a new read or an error). */
  hasData: boolean
  /** The error of the first required input that failed or was denied, else null. */
  error: TileError | null
  /** Optional inputs that were denied or failed. */
  missingInputs: string[]
}

export interface ControllerOptions {
  /** Inputs of the claim with `required: false`. They never change the tile's status (tile contract section 4.1). */
  optionalInputs?: string[]
}

export interface TileController {
  /** A new configuration of the same tile (a new request-id). Inputs that did not change keep their reads and data. */
  reconfigure: (config: TileConfig) => void
  /** Start the reads of every input. The tile calls it once `request-id` is set. */
  start: () => void
  /** Stop reads, timers and subscriptions. */
  dispose: () => void
  snapshot: () => TileSnapshot
  /** Read one input (or all) again now, as a viewer's refresh: an input that computes follows its run. */
  refresh: (input?: string) => void
  /**
   * Set or clear the tile's own state (a value that fails the tile's check, a parameter without a value).
   * It takes the place of the status of the data inputs, except `denied`. `null` clears it.
   */
  setLocal: (local: LocalTileState | null) => void
  /** Run a declared action (data point contract section 6). Never throws. */
  runAction: (name: string, tileArgs?: Record<string, unknown>, options?: RunActionOptions) => Promise<ActionResult>
  /** Dispatch a declared tile event as `tile-event` `{ request_id, name, detail }`. */
  emitTileEvent: (name: string, detail: unknown) => void
}

/**
 * One status for a tile with several inputs. `denied` wins over everything. While any input has no terminal
 * state yet, the tile is `computing` (some input computes) or `loading`. Then `computing` wins, `error` over `refreshing`, `refreshing` over `empty`, and `empty` over `ready`.
 */
export function aggregateStatus(inputs: InputState[]): RenderStatus {
  if (inputs.length === 0)
    return 'ready'
  // A denied input outranks every other state, also while another input still loads or computes.
  if (inputs.some(i => i.status === 'denied'))
    return 'denied'
  if (inputs.some(i => !i.settled))
    return inputs.some(i => i.status === 'computing') ? 'computing' : 'loading'
  // After the first read, a follow-up read that computes shows as computing.
  if (inputs.some(i => i.status === 'computing'))
    return 'computing'
  if (inputs.some(i => i.status === 'error'))
    return 'error'
  if (inputs.some(i => i.status === 'refreshing'))
    return 'refreshing'
  if (inputs.some(i => i.status === 'empty'))
    return 'empty'
  return 'ready'
}

/**
 * The `render-state` detail for a snapshot. Only values that exist are included. `inputs` are the
 * required inputs that decide the status. Both groups contribute data times and warnings.
 * Failed or denied optional inputs add `completeness: partial` and `missing_inputs`.
 */
export function buildRenderState(requestId: string, status: RenderStatus, inputs: InputState[], optional: InputState[] = [], local: LocalTileState | null = null): RenderStateDetail {
  // A tile that set its own state shows nothing of its inputs: no data, no source details, and no `partial`
  // for an optional input that the state already names (the error of a failed `main` is the tile's error).
  if (local && local.status === status) {
    const own: RenderStateDetail = { request_id: requestId, status, has_data: false }
    if ((status === 'error' || status === 'denied') && local.error)
      own.error = { ...local.error }
    return own
  }
  const detail: RenderStateDetail = { request_id: requestId, status, has_data: inputs.some(inputHasData) }
  if (status === 'error' || status === 'denied') {
    const failing = inputs.find(i => i.status === status && i.error)
    if (failing?.error)
      detail.error = { ...failing.error, input: failing.error.input ?? failing.name }
  }
  const latest = (values: Array<string | null>): string | null => {
    const present = values.filter((v): v is string => v !== null)
    return present.length === 0 ? null : present.reduce((a, b) => (a > b ? a : b))
  }
  // Every required input counts, also an empty one (its result has a data time). An optional input counts only while it shows data.
  const contributing = [...inputs, ...optional.filter(inputHasData)]
  const oldest = contributing.reduce<InputState | undefined>((first, input) => {
    return input.dataAsOf && (!first?.dataAsOf || input.dataAsOf < first.dataAsOf) ? input : first
  }, undefined)
  const computedAt = latest(inputs.map(i => i.computedAt))
  const title = inputs.map(i => i.sourceTitle).find((t): t is string => t !== null) ?? null
  if (computedAt)
    detail.computed_at = computedAt
  if (oldest?.dataAsOf) {
    detail.data_as_of = oldest.dataAsOf
    if (oldest.dataAsOfBasis)
      detail.data_as_of_basis = oldest.dataAsOfBasis
  }
  if (contributing.some(input => input.dataAsOfBasis === 'source' && input.readAt !== null)) {
    const times = contributing.map(input => input.dataAsOfBasis === 'source' ? input.readAt : input.dataAsOf).filter((time): time is string => time !== null)
    detail.updated_at = times.reduce((first, time) => (Date.parse(time) < Date.parse(first) ? time : first))
  }
  const followed = [...inputs, ...optional].filter(input => input.live !== null && input.live !== undefined)
  if (followed.length)
    detail.live = followed.every(input => input.live)
  const warnings = new Map<string, InputState['warnings'][number]>()
  for (const input of [...inputs, ...optional]) {
    for (const warning of input.warnings) {
      if (warnings.size < 10)
        warnings.set(JSON.stringify([warning.code, warning.message]), warning)
    }
  }
  if (warnings.size)
    detail.warnings = [...warnings.values()]
  if (title)
    detail.source_title = title
  if (inputs.some(i => i.stale))
    detail.stale = true
  const missing = optional.filter(i => i.status === 'denied' || i.status === 'error').map(i => i.name)
  const completeness = missing.length > 0 || inputs.some(i => i.completeness === 'partial')
    || optional.some(i => inputHasData(i) && i.completeness === 'partial')
    ? 'partial'
    : inputs.map(i => i.completeness).find((c): c is string => c !== null) ?? null
  if (completeness)
    detail.completeness = completeness
  if (missing.length > 0)
    detail.missing_inputs = missing
  return detail
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** The error of an action that stopped following its run because the tile got a new configuration. */
const SUPERSEDED: TileError = { code: 'superseded', message: 'The tile has a new configuration. The action may still be running.' }

const ACTION_STATES: ReadonlySet<string> = new Set(['done', 'failed', 'denied', 'unknown'])

interface Pending {
  args: string
  key: string
}

/** The address without its query. A changed parameter changes the query of an address, not the point. */
function addressOf(url: string): string {
  const at = url.indexOf('?')
  return at < 0 ? url : url.slice(0, at)
}

/** What makes an input a new read: its point, arguments, live settings and the epoch that an action sets. */
function signatureOf(source: DataSource): string {
  return JSON.stringify([source.url, source.args, source.live ?? null, source.epoch ?? 0])
}

interface Slot {
  source: DataSource
  signature: string
  reader: InputReader
}

export function createTileController(
  initialConfig: TileConfig,
  deps: TileDeps,
  emit: EmitFn,
  onChange: (snapshot: TileSnapshot) => void,
  validators: Record<string, InputValidator> = {},
  options: ControllerOptions = {},
): TileController {
  let config = initialConfig
  const slots = new Map<string, Slot>()
  const states: Record<string, InputState> = {}
  const optional = new Set<string>(options.optionalInputs ?? [])
  const declaredOptional = new Set<string>(options.optionalInputs ?? [])
  let local: LocalTileState | null = null
  let disposed = false
  let started = false
  // Counts the configurations of the tile. An action started in an older one is superseded.
  let generation = 0
  let lastKey = ''
  // One counter for the reads of every input of the tile, so each read has its own id in the trace.
  let readId = 0
  // Idempotency keys of calls whose outcome is unknown, so a retry of the same call keeps its key.
  const pendingKeys = new Map<string, Pending>()
  // Waits between the POSTs of a slow action, so dispose can end them.
  const waits = new Set<{ timer: ReturnType<typeof setTimeout>, done: () => void }>()

  /** A ready value that the tile cannot use becomes an error before anything is reported, so the first terminal state is right. */
  function validate(name: string, state: InputState): InputState {
    const check = validators[name]
    if (!check || state.status !== 'ready')
      return state
    const error = check(state.data, config)
    if (!error)
      return state
    return { ...state, status: 'error', data: null, stale: false, error: { ...error, input: error.input ?? name } }
  }

  function required(): InputState[] {
    return Object.values(states).filter(i => !optional.has(i.name))
  }

  /** The tile's own state, unless a required input is denied: a denial outranks everything. */
  function activeLocal(aggregate: RenderStatus): LocalTileState | null {
    return local && aggregate !== 'denied' ? local : null
  }

  function snapshot(): TileSnapshot {
    const needed = required()
    const aggregate = aggregateStatus(needed)
    const own = activeLocal(aggregate)
    if (own) {
      return {
        status: own.status,
        inputs: { ...states },
        hasData: false,
        error: (own.status === 'error' || own.status === 'denied') && own.error ? { ...own.error } : null,
        missingInputs: [],
      }
    }
    const failing = needed.find(i => (i.status === 'error' || i.status === 'denied') && i.error)
    return {
      status: aggregate,
      inputs: { ...states },
      // A tile whose required input is denied keeps no data at all.
      hasData: aggregate !== 'denied' && needed.some(inputHasData),
      error: failing?.error ? { ...failing.error, input: failing.error.input ?? failing.name } : null,
      missingInputs: Object.values(states).filter(i => optional.has(i.name) && (i.status === 'denied' || i.status === 'error')).map(i => i.name),
    }
  }

  function report() {
    const snap = snapshot()
    onChange(snap)
    if (disposed)
      return
    // Before the first outcome the tile says nothing: the board shows its own loading state.
    if (snap.status === 'loading' && !local)
      return
    const optionalInputs = Object.values(snap.inputs).filter(i => optional.has(i.name))
    const detail = buildRenderState(config.requestId, snap.status, required(), optionalInputs, activeLocal(aggregateStatus(required())))
    const key = JSON.stringify(detail)
    if (key === lastKey)
      return
    lastKey = key
    emit('render-state', detail)
  }

  /**
   * A required input that is denied takes precedence over every other state: the tile keeps no data, and
   * every other input drops what it holds, ends the reads in flight (their results are discarded) and reads
   * again, so nothing read before the denial can show.
   */
  function dropSiblings(denied: string) {
    for (const [name, slot] of slots) {
      if (name !== denied && states[name]?.status !== 'denied')
        slot.reader.drop()
    }
  }

  function mount(name: string, source: DataSource, initial?: InputState) {
    states[name] = initial ?? initialInputState(name)
    const reader: InputReader = createInputReader(name, source, deps, (state) => {
      // A reader that was replaced says nothing any more.
      if (slots.get(name)?.reader !== reader || disposed)
        return
      const before = states[name]
      states[name] = validate(name, state)
      if (states[name].status === 'denied' && before?.status !== 'denied' && !optional.has(name))
        dropSiblings(name)
      report()
    }, states[name], () => ++readId)
    slots.set(name, { source, signature: signatureOf(source), reader })
  }

  function unmount(name: string) {
    const slot = slots.get(name)
    if (!slot)
      return
    slots.delete(name)
    slot.reader.dispose()
    Reflect.deleteProperty(states, name)
  }

  for (const [name, source] of Object.entries(config.dataSources)) {
    if (source.required === false)
      optional.add(name)
    mount(name, source)
  }

  function start() {
    if (disposed || started)
      return
    started = true
    for (const name of [...slots.keys()])
      slots.get(name)?.reader.start()
    report()
  }

  /**
   * A new configuration of the same tile (a new request-id), reconciled input by input. An input whose
   * point, arguments, live settings and epoch did not change keeps its reader as it is: its data, its
   * request in flight and its operation token stay, and it reads nothing. An input with new arguments gets a
   * new reader that keeps the old data as `refreshing`, and reads once. A removed input stops.
   */
  function reconfigure(next: TileConfig) {
    if (disposed)
      return
    config = next
    // The actions of the old configuration are superseded: the ones that wait to follow a slow run end now.
    generation++
    for (const wait of [...waits])
      wait.done()
    // The new request-id gets a render-state of its own.
    lastKey = ''
    for (const name of [...slots.keys()]) {
      if (!(name in next.dataSources)) {
        optional.delete(name)
        unmount(name)
      }
    }
    for (const [name, source] of Object.entries(next.dataSources)) {
      if (source.required === false)
        optional.add(name)
      else if (!declaredOptional.has(name))
        optional.delete(name)
      const slot = slots.get(name)
      if (slot && slot.signature === signatureOf(source)) {
        // A higher refresh counter is a viewer's request to read this input once more.
        const refreshed = started && (source.refresh ?? 0) > (slot.source.refresh ?? 0)
        slot.source = source
        // The rules of the tile may have changed: judge the data it holds again.
        states[name] = validate(name, slot.reader.state())
        if (refreshed)
          slot.reader.refresh()
        continue
      }
      const old = slot ? slot.reader.state() : undefined
      const carry = slot && old && addressOf(slot.source.url) === addressOf(source.url) && inputHasData(old) && old.status !== 'denied'
        ? { ...old, status: 'refreshing' as const, stale: false, error: null, settled: true, live: old.live === null ? null : false }
        : undefined
      unmount(name)
      mount(name, source, carry)
      if (started)
        slots.get(name)?.reader.start()
    }
    report()
  }

  function dispose() {
    disposed = true
    for (const slot of slots.values())
      slot.reader.dispose()
    for (const wait of [...waits])
      wait.done()
  }

  function refresh(input?: string) {
    if (input !== undefined)
      slots.get(input)?.reader.refresh()
    else
      for (const slot of slots.values()) slot.reader.refresh()
  }

  function setLocal(next: LocalTileState | null) {
    // The same state again changes nothing. A tile that sets its state from its own snapshot would loop otherwise.
    if (disposed || JSON.stringify(next) === JSON.stringify(local))
      return
    local = next
    report()
  }

  function emitTileEvent(name: string, detail: unknown) {
    emit('tile-event', { request_id: config.requestId, name, detail })
  }

  /** Wait `ms`, or until dispose. Resolves false when disposed. */
  function sleep(ms: number): Promise<boolean> {
    return new Promise((resolve) => {
      const wait = {
        timer: setTimeout(() => {
          waits.delete(wait)
          resolve(true)
        }, ms),
        done: () => {
          clearTimeout(wait.timer)
          waits.delete(wait)
          resolve(false)
        },
      }
      waits.add(wait)
    })
  }

  async function runAction(name: string, tileArgs: Record<string, unknown> = {}, runOptions: RunActionOptions = {}): Promise<ActionResult> {
    const decl = config.actions[name]
    // An action that asks for the facts of its tile names the tile and its parameters. They are taken here, once,
    // before the question to confirm, so every request of this call sends the same values.
    const tile = config.tileId
    const params = decl?.params ? { ...decl.params } : undefined
    // The action belongs to the configuration it started in. After a reconfiguration it is superseded: it
    // sends no further POST, and when it ends it still announces `action-done`, labelled with the request-id it
    // started under and never with the new one, because the data it changed is real. The board then refreshes
    // the points of the action, and applies no parameter rule of the new configuration to the event.
    const startedIn = generation
    const requestId = config.requestId
    const superseded = () => disposed || startedIn !== generation
    const finish = (status: ActionStatus, error: TileError | null, envelope: unknown, announce = true): ActionResult => {
      if (announce && !disposed)
        emit('tile-event', { request_id: requestId, name: 'action-done', detail: { action: name, status } })
      return { action: name, status, error, envelope }
    }
    if (!decl || !decl.url)
      return finish('failed', { code: 'undeclared', message: 'This action is not declared for the tile.' }, null)
    if (decl.confirm) {
      const confirmed = await deps.confirm({ action: name, args: tileArgs, ...(runOptions.confirmMessage ? { message: runOptions.confirmMessage } : {}) })
      if (!confirmed || superseded())
        return finish('cancelled', null, null, false)
    }
    // Reuse a key only to retry a call whose outcome was unknown. A call still in flight has not stored
    // its key, so an overlapping call with the same arguments gets its own key.
    const argsKey = params ? JSON.stringify([tileArgs, tile, params]) : JSON.stringify(tileArgs)
    const previous = pendingKeys.get(name)
    const key = previous && previous.args === argsKey ? previous.key : deps.uuid()
    pendingKeys.delete(name)
    const keepKey = () => pendingKeys.set(name, { args: argsKey, key })
    let status = 0
    let body: unknown = null
    let env: Record<string, unknown> | null = null
    // A slow action answers `computing` with a token. The same POST, with the same key and arguments,
    // follows the one run: it starts nothing new and answers `computing` until the work ends.
    for (;;) {
      try {
        const res = await deps.http.post(decl.url, params ? { args: tileArgs, idempotency_key: key, tile, params } : { args: tileArgs, idempotency_key: key })
        status = res.status
        body = res.data
      }
      catch {
        // No answer: the action may have run. The retry keeps its key.
        keepKey()
        return finish('unknown', { code: 'network_error', message: 'The action could not be reached.' }, null)
      }
      env = isRecord(body) && typeof body.state === 'string' ? body : null
      if (disposed)
        return finish('cancelled', null, null, false)
      if (!(env && env.state === 'computing' && status >= 200 && status < 300))
        break
      // A superseded action sends no follow-up POST. Its outcome is not known: it may still be running. A retry with
      // the same key follows that run and does not start a second one.
      if (superseded()) {
        keepKey()
        return finish('unknown', SUPERSEDED, body)
      }
      const wait = env.retry_after_ms
      const ms = typeof wait === 'number' && Number.isFinite(wait) && wait >= 0 ? wait : DEFAULT_RETRY_MS
      const woke = await sleep(ms)
      if (disposed)
        return finish('cancelled', null, null, false)
      if (!woke || superseded()) {
        keepKey()
        return finish('unknown', SUPERSEDED, body)
      }
    }
    const rawError = env && isRecord(env.error) ? env.error : null
    const error: TileError | null = rawError
      ? {
          code: typeof rawError.code === 'string' ? rawError.code : 'action_failed',
          message: typeof rawError.message === 'string' ? rawError.message : 'The action failed.',
        }
      : null
    let result: ActionStatus
    if (status === 403)
      result = 'denied'
    else if (env && typeof env.state === 'string' && ACTION_STATES.has(env.state) && status < 500)
      result = env.state as ActionStatus
    else if (status >= 500)
      result = 'unknown'
    else
      result = 'failed'
    // A definite answer ends the call. Only an unknown outcome keeps the key for a retry.
    if (result === 'unknown')
      keepKey()
    const fallback: TileError | null = result === 'done'
      ? null
      : error ?? { code: result === 'denied' ? 'denied' : `http_${status}`, message: result === 'denied' ? 'You may not run this action.' : 'The action did not finish.' }
    return finish(result, fallback, body)
  }

  return { start, reconfigure, dispose, snapshot, refresh, setLocal, runAction, emitTileEvent }
}
