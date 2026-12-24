// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { computed, onScopeDispose, shallowRef, watch } from 'vue'
import type { Ref } from 'vue'
import { mappedField, parseTileAttributes } from './attrs.ts'
import { createTileController } from './controller.ts'
import type { InputValidator, TileController, TileSnapshot } from './controller.ts'
import { createDefaultDeps } from './default-deps.ts'
import { createConfirm } from './host-confirm.ts'
import { presentState } from './state-display.ts'
import type { StatePresentation } from './state-display.ts'
import type {
  ActionResult,
  ConfirmRequest,
  EmitFn,
  InputState,
  LocalTileState,
  RenderStatus,
  RunActionOptions,
  TileDeps,
  TileError,
} from './types.ts'

export interface UseTileOptions {
  /** The props of the element: `useProps()` of `@wippy-fe/webcomponent-vue`. */
  props: Ref<Record<string, unknown>>
  /** The event emitter: `useEvents()` of `@wippy-fe/webcomponent-vue`. */
  emit: EmitFn
  /** Replace parts of the network layer. Unit tests do this. */
  deps?: Partial<TileDeps>
  /**
   * Checks per input. A ready value that fails a check shows as `error` from the start, so a tile never
   * reports `ready` for data it cannot draw. Return a TileError (for example code `format_mismatch`).
   */
  validate?: Record<string, InputValidator>
  /**
   * The inputs of the claim with `required: false`. An optional input that is absent, computing,
   * empty, denied or failed does not change the tile's status; a denied or failed one makes the
   * tile report `completeness: partial` and `missing_inputs` (tile contract section 4.1).
   */
  optionalInputs?: string[]
}

const EMPTY: TileSnapshot = { status: 'loading', inputs: {}, hasData: false, error: null, missingInputs: [] }

/**
 * The value of an input when a tile may draw it: ready, an older value under a new read, a computing
 * result with a stale value, or an older value after a failed read. A tile with `draws_states` decides
 * with `presentation` whether to hide it. Else null.
 */
export function usableData(input: InputState | undefined): unknown {
  if (!input)
    return null
  if (input.status === 'empty' || input.status === 'denied' || input.status === 'loading')
    return null
  return input.data ?? null
}

/**
 * The one composable every tile uses. It owns the tile protocol: it waits for `request-id`, reads the
 * data sources, follows slow results, reacts to live signals, runs actions and reports `render-state`.
 * A new `request-id` stops the old reads and starts new ones; an input whose point and arguments did
 * not change keeps its data and reads nothing, and an input with new arguments keeps its data and shows
 * it as `refreshing`. Unmounting stops everything.
 */
export function useTile(options: UseTileOptions) {
  const config = computed(() => parseTileAttributes(options.props.value))
  const snapshot = shallowRef<TileSnapshot>(EMPTY)
  const confirmRequest = shallowRef<ConfirmRequest | null>(null)
  let answer: ((confirmed: boolean) => void) | null = null
  let controller: TileController | null = null
  // The tile's own state. It is kept here too, so one that is set before the first `request-id` is applied then.
  let local: LocalTileState | null = null

  function setLocal(next: LocalTileState | null) {
    local = next
    controller?.setLocal(next)
  }

  function settleConfirm(confirmed: boolean) {
    const resolve = answer
    answer = null
    confirmRequest.value = null
    resolve?.(confirmed)
  }

  /** The helper's own dialog (`<TileConfirm>`). It answers only when the Host has no `host.confirm`. */
  const shadowConfirm = (request: ConfirmRequest): Promise<boolean> => {
    settleConfirm(false)
    return new Promise<boolean>((resolve) => {
      answer = resolve
      confirmRequest.value = request
    })
  }

  const confirm = createConfirm(shadowConfirm)
  const deps: TileDeps = { ...createDefaultDeps(confirm), ...options.deps }

  watch(
    () => config.value.requestId,
    (requestId) => {
      settleConfirm(false)
      // The board sets request-id last. Without it the configuration is not complete.
      if (!requestId) {
        controller?.dispose()
        controller = null
        snapshot.value = EMPTY
        return
      }
      // A new request-id is a new configuration of the same tile. The controller reconciles it input by
      // input: an input whose point and arguments did not change keeps its data and its request in flight.
      if (controller) {
        controller.reconfigure(config.value)
        return
      }
      const mine = createTileController(config.value, deps, options.emit, (next) => {
        if (controller === mine)
          snapshot.value = next
      }, options.validate, { optionalInputs: options.optionalInputs })
      controller = mine
      if (local)
        mine.setLocal(local)
      mine.start()
    },
    { immediate: true },
  )

  onScopeDispose(() => {
    controller?.dispose()
    controller = null
    settleConfirm(false)
  })

  const status = computed<RenderStatus>(() => snapshot.value.status)
  const inputs = computed<Record<string, InputState>>(() => snapshot.value.inputs)
  const hasData = computed(() => snapshot.value.hasData)
  const presentation = computed<StatePresentation>(() => presentState(status.value, hasData.value, config.value.stateDisplay))

  return {
    /** The tile attributes, parsed. */
    config,
    /** The status of the whole tile, from its required inputs. */
    status,
    /** True while the tile has data from an earlier read to show, also during a new read or after an error. */
    hasData,
    /** The error of a required input that failed or was denied, else null. */
    error: computed<TileError | null>(() => snapshot.value.error),
    /** Optional inputs that were denied or failed. */
    missingInputs: computed(() => snapshot.value.missingInputs),
    /** Every input by name. */
    inputs,
    /** The value of an input that the tile may draw, else null. */
    data: (name: string): unknown => (snapshot.value.status === 'denied' ? null : usableData(snapshot.value.inputs[name])),
    /** The data field that a tile field maps to (`fields` attribute). */
    fieldName: (name: string): string => mappedField(config.value.fields, name),
    options: computed(() => config.value.options),
    params: computed(() => config.value.params),
    fields: computed(() => config.value.fields),
    /** `compact`, `medium` or `expanded` (tile contract section 5.4). */
    sizeClass: computed(() => config.value.sizeClass),
    /** The effective state display preference. It is set only on a tile whose claim has `draws_states`, else all `keep`. */
    stateDisplay: computed(() => config.value.stateDisplay),
    /**
     * What a tile with `draws_states: true` draws for its status: a status panel (`panel`) in place of the data,
     * or a mark (`mark`) beside the old data. The board draws neither for such a tile (tile contract section 4.4).
     */
    presentation,
    /** The pending confirmation of the fallback dialog, for `<TileConfirm>`. The Host's `host.confirm()` is used first. */
    confirmRequest,
    answerConfirm: settleConfirm,
    runAction: (name: string, tileArgs: Record<string, unknown> = {}, runOptions: RunActionOptions = {}): Promise<ActionResult> =>
      controller
        ? controller.runAction(name, tileArgs, runOptions)
        : Promise.resolve({ action: name, status: 'failed', error: { code: 'not_started', message: 'The tile has no configuration yet.' }, envelope: null }),
    emitTileEvent: (name: string, detail: unknown) => controller?.emitTileEvent(name, detail),
    /**
     * Read one input (or all) again, as a viewer's refresh. An input that is computing follows its running
     * operation and starts no second run. The board's refresh controls reach the tile through its `data-sources`
     * (`refresh` counter), and the helper calls the same method.
     */
    refresh: (input?: string) => controller?.refresh(input),
    /**
     * The tile reports its own failure: the status is `error` with this code, message and field, whatever the
     * inputs say. Use it for a value that the tile checks itself, and for a failed optional input that the tile
     * needs (an optional input never reaches the tile's error by itself). A denied required input still wins.
     */
    fail: (error: TileError) => setLocal({ status: 'error', error }),
    /** End a failure that `fail` set. A state that `setLocal` set for another reason stays. */
    clearFail: () => {
      if (local?.status === 'error')
        setLocal(null)
    },
    /** Set the tile's own state (`loading`, `computing`, `empty` or `error`), or `null` to end it. */
    setLocal,
  }
}

export type UseTile = ReturnType<typeof useTile>
