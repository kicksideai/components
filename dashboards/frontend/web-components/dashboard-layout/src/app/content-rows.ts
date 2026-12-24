// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { onBeforeUnmount, shallowRef, watch } from 'vue'
import type { Ref } from 'vue'
import type { CompiledTile } from '../types'
import { firstNeed, isSteady, naturalHeight, watchable } from '../lib/row-needs'
import { holdHeight, newHold } from '../lib/rows'
import type { Hold, TileNeeds } from '../lib/rows'

/**
 * Keeps the needed height of every tile of the board up to date, for rows with content height.
 *
 * Why this cannot run in a circle:
 * 1. A need does not depend on the height of the tile (row-needs.ts checks each new value at two other heights). A tile
 *    that follows its place has no natural height and keeps the height that the page prefers.
 * 2. A need changes at once only upwards. Downwards it takes a difference of more than 24 px, or 60 px for a tile of
 *    numbers, and a tile that goes back and forth keeps its largest height (`holdHeight`).
 * 3. All changes of one frame make one measurement, and the board gets a new layout only when a need changed. The resize
 *    that a new layout causes is measured once more, gives the same needs, and ends there.
 */
export interface ContentRowsOptions {
  board: Readonly<Ref<HTMLElement | null>>
  tiles: Readonly<Ref<Record<string, CompiledTile>>>
  enabled: Readonly<Ref<boolean>>
  frameY: () => number
  /** Draws the rows with the new needs. It returns when the page has its new geometry. */
  apply: (needs: TileNeeds) => Promise<void>
}

/** A hidden tab draws no animation frames. A capture can still run in it. */
const HIDDEN_TAB_MS = 100

export function useContentRows({ board, tiles, enabled, frameY, apply }: ContentRowsOptions) {
  const needs = shallowRef<TileNeeds>({})
  const holds = new Map<string, { hold: Hold, width: number, config: string }>()
  const dirty = new Set<string>()
  let watched = new WeakSet<Node>()
  const owner = new WeakMap<Element, string>()
  let resize: ResizeObserver | undefined
  let mutation: MutationObserver | undefined
  let frameRequest = 0
  let timer: ReturnType<typeof setTimeout> | undefined
  let running = false

  const frames = () => [...(board.value?.querySelectorAll<HTMLElement>('[data-board-canvas] .frame[data-tile-id]') ?? [])]

  function schedule() {
    if (!enabled.value || frameRequest || timer !== undefined || running || dirty.size === 0)
      return
    const run = () => {
      cancelAnimationFrame(frameRequest)
      clearTimeout(timer)
      frameRequest = 0
      timer = undefined
      void update()
    }
    frameRequest = requestAnimationFrame(run)
    if (document.visibilityState === 'hidden')
      timer = setTimeout(run, HIDDEN_TAB_MS)
  }

  function mark(id: string | undefined) {
    if (id) {
      dirty.add(id)
      schedule()
    }
  }

  function markAll() {
    for (const frame of frames())
      dirty.add(frame.dataset.tileId!)
    schedule()
  }

  function ownerOf(node: Node): string | undefined {
    for (let at: Node | null = node; at; at = at instanceof ShadowRoot ? at.host : at.parentNode) {
      if (at instanceof HTMLElement && at.matches('.frame[data-tile-id]'))
        return at.dataset.tileId
      if (at === board.value)
        return undefined
    }
  }

  /** Watch the content of a tile. New parts of it get a watcher at the next measurement. */
  function follow(frame: HTMLElement, id: string) {
    const { roots, boxes } = watchable(frame)
    const place = frame.querySelector('.frame__tile')
    for (const root of roots) {
      if (!watched.has(root)) {
        watched.add(root)
        mutation?.observe(root, { childList: true, characterData: true, subtree: true })
      }
    }
    for (const box of [frame, ...(place ? [place] : []), ...boxes]) {
      if (!watched.has(box)) {
        watched.add(box)
        owner.set(box, id)
        resize?.observe(box)
      }
    }
  }

  function measure(frame: HTMLElement, id: string): boolean {
    const tile = tiles.value[id]
    if (!tile)
      return false
    const width = Math.round(frame.getBoundingClientRect().width)
    const config = JSON.stringify([tile.tile, tile.options, tile.fields])
    const known = holds.get(id) ?? { hold: newHold(), width, config }
    const at = { now: performance.now(), steady: isSteady(tile.tile ?? ''), resized: known.width !== width || known.config !== config }
    const result = naturalHeight(frame, height => holdHeight(known.hold, height, at) !== known.hold)
    if (result.kind === 'unknown')
      return false
    const hold = result.kind === 'fills' ? newHold() : holdHeight(known.hold, result.px, at)
    holds.set(id, { hold, width, config })
    if (hold.height === known.hold.height)
      return false
    needs.value = { ...needs.value, [id]: { ...firstNeed(tile, frameY()), height: hold.height } }
    return true
  }

  async function update() {
    if (!enabled.value || !board.value)
      return
    running = true
    try {
      let changed = false
      for (const frame of frames()) {
        const id = frame.dataset.tileId!
        if (!dirty.has(id) || frame.closest('[data-wippy-panel-active="false"]'))
          continue
        follow(frame, id)
        changed = measure(frame, id) || changed
      }
      dirty.clear()
      if (changed)
        await apply(needs.value)
    }
    finally {
      running = false
      schedule()
    }
  }

  function stop() {
    cancelAnimationFrame(frameRequest)
    clearTimeout(timer)
    frameRequest = 0
    timer = undefined
    resize?.disconnect()
    mutation?.disconnect()
    resize = mutation = undefined
  }

  // The needs of the tiles that nobody measured yet, and without the tiles that left the page.
  watch(() => [tiles.value, enabled.value] as const, () => {
    const next: TileNeeds = {}
    for (const [id, tile] of Object.entries(tiles.value))
      next[id] = { ...firstNeed(tile, frameY()), height: needs.value[id]?.height ?? null }
    needs.value = next
    for (const id of [...holds.keys()]) {
      if (!(id in next))
        holds.delete(id)
    }
    markAll()
  }, { immediate: true })

  watch([board, enabled] as const, ([element, on], _old, onCleanup) => {
    stop()
    if (!element || !on || typeof ResizeObserver === 'undefined')
      return
    watched = new WeakSet()
    resize = new ResizeObserver((entries) => {
      for (const { target } of entries)
        mark(owner.get(target))
    })
    mutation = new MutationObserver((records) => {
      for (const { target, addedNodes } of records) {
        mark(ownerOf(target))
        for (const node of addedNodes) {
          if (node instanceof Element) {
            for (const frame of node.matches('.frame[data-tile-id]') ? [node] : node.querySelectorAll('.frame[data-tile-id]'))
              mark((frame as HTMLElement).dataset.tileId)
          }
        }
      }
    })
    mutation.observe(element, { childList: true, subtree: true })
    const root = element.getRootNode()
    // New page CSS, another theme or a font that arrives can change every height.
    root.addEventListener('dash-page-colors', markAll)
    let alive = true
    void document.fonts?.ready.then(() => alive && markAll())
    markAll()
    onCleanup(() => {
      alive = false
      root.removeEventListener('dash-page-colors', markAll)
      stop()
    })
  }, { flush: 'post', immediate: true })

  onBeforeUnmount(stop)

  return { needs, remeasure: markAll }
}
