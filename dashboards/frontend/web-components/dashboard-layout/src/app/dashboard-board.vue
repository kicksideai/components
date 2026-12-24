<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, markRaw, nextTick, onBeforeUnmount, onMounted, provide, reactive, ref, shallowRef, watch } from 'vue'
import Button from 'primevue/button'
import { LayoutManager, LayoutManagerView, LayoutValidationError } from '../../vendor/layout'
import { BOARD_KEY, useComponentProps } from '../constants'
import type { BoardContext, TileStatus } from '../constants'
import type { CompiledTile, LayoutProp, TileEventDetail } from '../types'
import { buildPanels, layoutDeclaration, pageHeight } from '../lib/layout'
import { footerHeight, frameMargin, frameMetrics, layoutWithWidths, minBoardWidth } from '../lib/size'
import {
  acceptTileEvent,
  acceptOptionLabels,
  activeSelections,
  changedParams,
  changesAfterPathChange,
  clearedChanges,
  currentParamValues,
  inputsToRefreshAfterAction,
  tilesToRefreshFor,
} from '../lib/params'
import type { ParamValues } from '../lib/params'
import type { OptionLabels } from '../lib/params'
import { refreshPage, refreshTile } from '../lib/refresh'
import { agoText, createRequestIds } from '../lib/frame'
import { readableName } from '../lib/surface'
import { cutLine, emptyLine, hiddenLine, measureBandFindings, measureBoardHeight, measureComposition, measureCutTiles, measureHiddenTiles, measureRepeatedFigures, measureTileSpace, parseInspectWidth, revisionText, themeOf } from '../lib/inspect'
import { themeAncestors, themeOf as boardThemeOf } from '../lib/theme'
import type { CutTile, EmptyFinding, HiddenFinding, PanelMeasurement } from '../lib/inspect'
import { OUTLINE_REQUEST_EVENT, buildOutline } from '../lib/outline'
import { contentLayout, growthAbove, isContentMode } from '../lib/rows'
import { TABLE_ROWS } from '../lib/row-needs'
import { useContentRows } from './content-rows'
import TileFrame from './tile-frame.vue'

const props = useComponentProps()
const shell = defineProps<{ boardLayer?: HTMLElement | null }>()

const manager = shallowRef<LayoutManager | null>(null)
const layoutError = ref('')
const breakpoint = ref('default')
const requestIds = reactive<Record<string, string>>({})
// How often an action asked each input of each tile to read again. The tile helper reads an input whose epoch changed.
const epochs = reactive<Record<string, Record<string, number>>>({})
// How often the viewer asked to refresh each input of each tile. The tile helper reads an input whose counter rose.
const refreshes = reactive<Record<string, Record<string, number>>>({})
const ids = createRequestIds()

const tiles = computed<Record<string, CompiledTile>>(() => props.value.tiles ?? {})
const hasHeader = computed(() => props.value.header !== null && props.value.header !== undefined)
const headerControls = computed(() => props.value.header?.controls ?? [])
const gridTileIds = computed(() => Object.keys(tiles.value).filter(id => !headerControls.value.includes(id)))
// The time at which each content tile that shows data last got it. A tile with no data has no entry: its time stays out of the report line.
const readTimes = reactive<Record<string, string | null>>({})
const now = ref(Date.now())
let reportTimer: ReturnType<typeof setInterval> | undefined
// The oldest content read, or null when one is not known. A single tile refresh must not make the report
// appear newer than its remaining tiles. Source age stays in each refresh control.
const updatedAt = computed(() => {
  const times = gridTileIds.value.filter(id => id in readTimes).map(id => Date.parse(readTimes[id] ?? ''))
  return !times.length || times.some(time => !Number.isFinite(time)) ? null : Math.min(...times)
})
const reportUpdated = computed(() => updatedAt.value === null ? 'Updated unknown' : `Updated ${agoText(updatedAt.value, now.value)}`)
// What the host shows under the title that it draws (page component contract). A tile without a subscription does not count for `live`.
const tileStatus = reactive<Record<string, TileStatus>>({})
const hostStatus = computed(() => {
  const all = gridTileIds.value.flatMap(id => tileStatus[id] ? [tileStatus[id]] : [])
  const followed = all.filter(tile => tile.live !== null)
  return JSON.stringify({
    updated_at: updatedAt.value === null ? null : new Date(updatedAt.value).toISOString(),
    live: followed.length > 0 && followed.every(tile => tile.live),
    failed: all.filter(tile => tile.failed).length,
  })
})
const STATUS_MS = 1000
let statusTimer: ReturnType<typeof setTimeout> | undefined
let sentStatus = ''
/** Send the status when it changed. The next one waits a second. */
function sendStatus() {
  statusTimer = undefined
  if (!props.value.hostHeader || !board.value || hostStatus.value === sentStatus)
    return
  sentStatus = hostStatus.value
  board.value.dispatchEvent(new CustomEvent('dashboard-status', { detail: JSON.parse(sentStatus), bubbles: true, composed: true }))
  statusTimer = setTimeout(sendStatus, STATUS_MS)
}
// The viewer's changes sit on top of the default and the `from_path` value (contracts section 6).
const userChanges = ref<ParamValues>({})
const values = computed(() => currentParamValues(props.value.params, props.value.subPath ?? '', userChanges.value))
const subtitle = computed(() => (props.value.header?.subtitle ?? '').replace(/\{([^{}]+)\}/g, (_match, name: string) => {
  const value = values.value[name]
  return value === null || value === undefined ? '' : String(value)
}))
const optionLabels = ref<OptionLabels>({})
const selections = computed(() => activeSelections(props.value.params, values.value, optionLabels.value))
const showHeader = computed(() => hasHeader.value && (
  !props.value.hostHeader || props.value.header?.badge
  || props.value.header?.badge_note || headerControls.value.length || selections.value.length
))

const frame = computed(() => frameMetrics(props.value.frame))

// Inspect mode: the whole board is drawn at a fixed width (board-shell.vue adds the wrapper). A width outside
// 364 to 3840 is no inspect mode.
const inspectWidth = computed(() => parseInspectWidth(props.value.inspectWidth))
const inspecting = computed(() => inspectWidth.value !== null)
// The room of the vertical scrollbar of the board. The width that the layout engine measures is the canvas, which
// is the board's content box, so the board is as much wider than the requested width as the scrollbar takes.
const gutter = ref(0)
const inspectTheme = ref<'light' | 'dark'>('light')
const cutTiles = ref<CutTile[]>([])
const hiddenTiles = ref<HiddenFinding[]>([])
const compositionMetrics = ref<ReturnType<typeof measureComposition> & { board_px: number, band_findings: ReturnType<typeof measureBandFindings>, repeated_figures: ReturnType<typeof measureRepeatedFigures> }>()
const panelMeasurements = ref<PanelMeasurement[]>([])
const emptyTiles = ref<EmptyFinding[]>([])
const inspectPageId = computed(() => props.value.pageId || 'unknown')
const inspectError = computed(() => typeof props.value.inspectError === 'string' ? props.value.inspectError.trim() : '')
// A page that could not be read again may show an old revision, so the bar does not name one.
const inspectRevision = computed(() => inspectError.value === '' ? revisionText(props.value.pageRevision) : 'unknown')

const frameStyle = computed(() => ({
  '--dash-frame-margin': `${frameMargin(frame.value)}px`,
  '--dash-frame-footer': `${footerHeight(frame.value)}px`,
  '--dash-frame-padding': `${frame.value.padding ?? 0}px`,
  // The narrowest canvas: a tile alone on its row is still MIN_TILE_WIDTH wide (tile contract section 5.5).
  '--dash-board-min': `${minBoardWidth(frame.value)}px`,
  ...(inspectWidth.value === null ? {} : { 'width': `${inspectWidth.value + gutter.value}px` }),
}))

// A page without a name counts as its id, with each `_` written as `-`.
const pageName = computed(() => readableName(props.value.pageName, props.value.pageId))

const board = ref<HTMLElement | null>(null)
const boardTheme = ref<'light' | 'dark'>('light')
const selectionsBar = ref<HTMLElement | null>(null)

const context: BoardContext = {
  layer: computed(() => shell.boardLayer ?? null),
  pageUrl: computed(() => props.value.pageUrl ?? ''),
  tiles,
  values,
  requestIds,
  epochs,
  refreshes,
  frame,
  footer: computed(() => props.value.footer === 'quiet' || props.value.footer === 'report' ? props.value.footer : 'full'),
  reportFreshness(tileId, dataTime) {
    if (dataTime === undefined)
      Reflect.deleteProperty(readTimes, tileId)
    else
      readTimes[tileId] = dataTime
  },
  reportStatus(tileId, status) {
    if (status === null)
      Reflect.deleteProperty(tileStatus, tileId)
    else
      tileStatus[tileId] = status
  },
  refreshTile(tileId: string) {
    if (!(tileId in requestIds))
      return
    // Every input of this tile reads once. No other tile gets a new request-id, so no other tile reads.
    refreshTile(refreshes, tiles.value, tileId)
    requestIds[tileId] = ids.next(tileId)
  },
  retry(tileId: string) {
    if (!(tileId in requestIds))
      return
    // A retry reads every input of the tile again, also an input that did not change: its last read failed.
    const own = epochs[tileId] ?? (epochs[tileId] = {})
    for (const input of Object.keys(tiles.value[tileId]?.data ?? {}))
      own[input] = (own[input] ?? 0) + 1
    requestIds[tileId] = ids.next(tileId)
  },
  tileEvent(tileId: string, detail: TileEventDetail) {
    const options = acceptOptionLabels(tiles.value[tileId], requestIds[tileId], detail)
    if (options) {
      optionLabels.value = { ...optionLabels.value, [options.param]: options.labels }
      return
    }
    const changes = acceptTileEvent(tiles.value[tileId], requestIds[tileId], detail, props.value.params)
    if (Object.keys(changes).length > 0)
      userChanges.value = { ...userChanges.value, ...changes }
    // A finished action gives the tiles that use the points it refreshes a new request-id, and marks the
    // inputs on those points, so only those inputs read again.
    for (const [id, inputs] of Object.entries(inputsToRefreshAfterAction(tiles.value, tileId, requestIds[tileId], detail))) {
      if (!(id in requestIds))
        continue
      const own = epochs[id] ?? (epochs[id] = {})
      for (const input of inputs)
        own[input] = (own[input] ?? 0) + 1
      requestIds[id] = ids.next(id)
    }
  },
}
provide(BOARD_KEY, context)

// Only the tiles that depend on a parameter whose value changed get a new request-id. Every other
// tile keeps its attributes and state and sends no request.
watch(values, (next, previous) => {
  const changed = changedParams(previous, next)
  if (changed.length === 0)
    return
  for (const id of tilesToRefreshFor(tiles.value, changed)) {
    if (id in requestIds)
      requestIds[id] = ids.next(id)
  }
})

// Browser back and forward move the sub-path. A parameter that comes from the path takes the new value.
watch(() => props.value.subPath ?? '', (next, previous) => {
  userChanges.value = changesAfterPathChange(props.value.params, previous, next, userChanges.value)
})

/** The page refresh control: every input of every tile reads once. */
function refreshAll() {
  for (const id of Object.keys(refreshPage(refreshes, tiles.value))) {
    if (id in requestIds)
      requestIds[id] = ids.next(id)
  }
}

/** Return focus to something that still exists after the control that held it left the page. */
async function restoreFocus() {
  await nextTick()
  const next = selectionsBar.value?.querySelector<HTMLElement>('button')
  ;(next ?? board.value)?.focus()
}

function clearSelection(name: string) {
  userChanges.value = clearedChanges(props.value.params, userChanges.value, [name])
  void restoreFocus()
}

function clearAllSelections() {
  userChanges.value = clearedChanges(props.value.params, userChanges.value)
  void restoreFocus()
}

/** Give each new or changed tile a request-id, and drop the ids of removed tiles. The URLs of a tile come from the page URL, so another page URL changes every tile. */
const seen = new Map<string, string>()
function syncRequestIds() {
  const live = new Set(Object.keys(tiles.value))
  for (const id of live) {
    const serialized = JSON.stringify([props.value.pageUrl ?? '', tiles.value[id]])
    if (seen.get(id) !== serialized) {
      seen.set(id, serialized)
      requestIds[id] = ids.next(id)
    }
  }
  for (const id of [...seen.keys()]) {
    if (!live.has(id)) {
      seen.delete(id)
      Reflect.deleteProperty(requestIds, id)
      Reflect.deleteProperty(readTimes, id)
    }
  }
}

// Rows with content height (tile contract section 5.6): the board measures what each tile needs and hands the engine a
// tree with these heights. With `row_height: "fixed"` the engine gets the stored tree.
const contentRows = computed(() => isContentMode(props.value.layout))
const boardWidth = ref(0)
const rows = useContentRows({ board, tiles, enabled: contentRows, frameY: () => frame.value.y, apply: applyRows })
const activeLayout = computed(() => {
  const layout = props.value.layout
  return layout?.layouts?.default && contentRows.value ? contentLayout(layout, rows.needs.value, boardWidth.value) : layout
})

/** The box that scrolls the board: the board itself, or a box around it when the host gives the board no height. */
function scroller(from: Element): Element | null {
  let node: Node | null = from
  while (node) {
    if (node instanceof Element && node.scrollHeight > node.clientHeight + 1 && ['auto', 'scroll'].includes(getComputedStyle(node).overflowY))
      return node
    node = node instanceof ShadowRoot ? node.host : node.parentNode
  }
  return from.ownerDocument.scrollingElement
}

/**
 * Draw the rows with new heights. The engine places the tiles in a few microtasks, so all of it happens before the next
 * paint. When rows above the view grow or shrink, the board scrolls by the same distance and the text in view stays.
 */
async function applyRows() {
  const element = board.value
  const canvas = element?.querySelector<HTMLElement>('[data-board-canvas]')
  const tree = () => activeLayout.value?.layouts[breakpoint.value] ?? activeLayout.value?.layouts.default
  // The needs changed already, so the rows on the page are the ones that the engine has.
  const before = drawnLayout?.layouts[breakpoint.value] ?? drawnLayout?.layouts.default
  const box = element && scroller(element)
  const top = box?.scrollTop ?? 0
  const edge = box && box !== element?.ownerDocument.scrollingElement ? box.getBoundingClientRect().top : 0
  const line = canvas ? edge - canvas.getBoundingClientRect().top : 0
  for (let turn = 0; turn < 8; turn++)
    await nextTick()
  const after = tree()
  const growth = before && after && top > 0 ? growthAbove(before, after, line) : 0
  if (box && growth !== 0)
    box.scrollTop = top + growth
  if (inspecting.value)
    measureInspect()
}

let drawnLayout: LayoutProp | undefined
let appliedKey = ''
// The function that ends the listener on the layout manager's breakpoint event.
let offBreakpoint: (() => void) | null = null
function syncLayout() {
  const layout = activeLayout.value
  const tileIds = gridTileIds.value
  if (!layout?.layouts?.default || tileIds.length === 0) {
    appliedKey = ''
    manager.value = null
    layoutError.value = ''
    return
  }
  // Panels hold the same component for every tile, so the layout and the tile ids are the whole key.
  const key = JSON.stringify([layout, props.value.widths ?? null, tileIds])
  if (key === appliedKey)
    return
  try {
    const declaration = layoutDeclaration(layoutWithWidths(layout, props.value.widths), buildPanels(tileIds, markRaw(TileFrame)))
    if (manager.value) {
      manager.value.setLayout(declaration as never)
    }
    else {
      // Separators stay off: a dashboard page is read-only, so nobody resizes a tile by dragging.
      const created = new LayoutManager(declaration as never, { separatorDrag: false })
      offBreakpoint?.()
      offBreakpoint = created.on('breakpoint', ({ name }: { name: string }) => {
        breakpoint.value = name
      })
      breakpoint.value = created.activeBreakpoint
      manager.value = created
    }
    appliedKey = key
    drawnLayout = layout
    layoutError.value = ''
  }
  catch (err) {
    manager.value = null
    appliedKey = ''
    layoutError.value = err instanceof LayoutValidationError
      ? err.issues.map((issue: { message: string }) => issue.message).join('; ')
      : (err instanceof Error ? err.message : String(err))
  }
}

watch(() => [props.value.tiles, props.value.pageUrl], syncRequestIds, { immediate: true, deep: true })
watch(() => [activeLayout.value, props.value.widths, props.value.tiles, props.value.header], syncLayout, { immediate: true, deep: true })

const canvasHeight = computed(() => {
  const height = pageHeight(activeLayout.value, breakpoint.value)
  return height > 0 ? `${height}px` : undefined
})

// Another tree places the tiles in other rows, and another theme can draw them in another font.
watch([breakpoint, boardTheme], rows.remeasure, { flush: 'post' })

function measureGutter() {
  const element = board.value
  if (!element || element.offsetWidth === 0)
    return
  boardWidth.value = element.clientWidth
  const room = Math.max(0, element.offsetWidth - element.clientWidth - 2 * element.clientLeft)
  if (room !== gutter.value)
    gutter.value = room
}

/** Measure what the inspect bar reports: the theme, cut text, hidden content and empty space. */
function measureInspect() {
  const element = board.value
  if (!element)
    return
  inspectTheme.value = themeOf(element)
  const next = measureCutTiles(element)
  if (JSON.stringify(next) !== JSON.stringify(cutTiles.value))
    cutTiles.value = next
  const hidden = measureHiddenTiles(element, contentRows.value ? TABLE_ROWS : undefined)
  if (JSON.stringify(hidden) !== JSON.stringify(hiddenTiles.value))
    hiddenTiles.value = hidden
  const contentEnds = new Map<string, number>()
  const space = measureTileSpace(element, tiles.value, contentEnds)
  const composition = { ...measureComposition(element), board_px: measureBoardHeight(element), band_findings: measureBandFindings(element, inspectWidth.value ?? 0, props.value.compositionPattern === 'story_rail', contentEnds), repeated_figures: measureRepeatedFigures(element) }
  if (JSON.stringify(composition) !== JSON.stringify(compositionMetrics.value))
    compositionMetrics.value = composition
  if (JSON.stringify(space.emptyTiles) !== JSON.stringify(emptyTiles.value))
    emptyTiles.value = space.emptyTiles
  if (JSON.stringify(space.measurements) !== JSON.stringify(panelMeasurements.value))
    panelMeasurements.value = space.measurements
}

/**
 * The page outline (contract: page-outline). The capture asks for it once, on the board that it draws off screen,
 * after the board is stable: the outline is not measured on the ticks of inspect mode, because it reads every tile.
 * The answer is the attribute `data-page-outline` of the board, set before the event returns. It needs inspect mode,
 * a whole revision number and a width; a failure leaves it out.
 */
function writeOutline(event: Event) {
  const element = event.currentTarget as HTMLElement
  element.removeAttribute('data-page-outline')
  const revision = Number(inspectRevision.value)
  const width = inspectWidth.value
  if (width === null || !Number.isInteger(revision))
    return
  try {
    const outline = buildOutline(element, { width, theme: themeOf(element), revision }, tiles.value)
    element.setAttribute('data-page-outline', JSON.stringify(outline))
  }
  catch {
    // A tile that cannot be outlined leaves the capture without an outline, and the image stands.
  }
}

let gutterObserver: ResizeObserver | undefined
watch(board, (element, _old, onCleanup) => {
  gutterObserver?.disconnect()
  gutterObserver = undefined
  if (!element)
    return
  element.addEventListener(OUTLINE_REQUEST_EVENT, writeOutline)
  onCleanup(() => element.removeEventListener(OUTLINE_REQUEST_EVENT, writeOutline))
  const root = element.getRootNode()
  const host = root instanceof ShadowRoot ? root.host : null
  host?.addEventListener('dash-refresh-request', refreshAll)
  const updateTheme = () => { boardTheme.value = boardThemeOf(element) }
  const media = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null
  const observer = new MutationObserver(updateTheme)
  for (const ancestor of themeAncestors(element))
    observer.observe(ancestor, { attributes: true, attributeFilter: ['class'] })
  media?.addEventListener('change', updateTheme)
  updateTheme()
  onCleanup(() => {
    host?.removeEventListener('dash-refresh-request', refreshAll)
    observer.disconnect()
    media?.removeEventListener('change', updateTheme)
  })
  measureGutter()
  if (typeof ResizeObserver !== 'undefined') {
    gutterObserver = new ResizeObserver(measureGutter)
    gutterObserver.observe(element)
  }
}, { flush: 'post' })

// Tiles load and draw after the board, so the measure repeats while the mode is on.
let inspectTimer: ReturnType<typeof setInterval> | undefined
watch(inspecting, (on) => {
  clearInterval(inspectTimer)
  inspectTimer = undefined
  if (!on) {
    cutTiles.value = []
    hiddenTiles.value = []
    emptyTiles.value = []
    panelMeasurements.value = []
    compositionMetrics.value = undefined
    return
  }
  void nextTick(measureInspect)
  inspectTimer = setInterval(measureInspect, 500)
}, { immediate: true })

/**
 * Leave inspect mode. The page app listens for `inspect-exit` and moves to the route without the segment. When
 * nobody handles the event, the board removes its own attribute.
 */
function leaveInspect() {
  const root = board.value?.getRootNode() as ShadowRoot | undefined
  const host = root?.host
  if (!host)
    return
  const unhandled = host.dispatchEvent(new CustomEvent('inspect-exit', { bubbles: true, composed: true, cancelable: true }))
  if (unhandled)
    host.removeAttribute('inspect-width')
}

onMounted(() => { reportTimer = setInterval(() => { now.value = Date.now() }, 60_000) })
watch(() => [hostStatus.value, props.value.hostHeader, board.value], () => {
  // A host that draws the header again needs the status again.
  if (!props.value.hostHeader)
    sentStatus = ''
  if (statusTimer === undefined)
    sendStatus()
}, { flush: 'post' })
onBeforeUnmount(() => {
  clearTimeout(statusTimer)
  clearInterval(reportTimer)
  clearInterval(inspectTimer)
  gutterObserver?.disconnect()
  offBreakpoint?.()
  offBreakpoint = null
  manager.value = null
})
</script>

<template>
  <div
    v-if="inspecting"
    class="board__inspect-bar"
    data-inspect-bar
    :style="{ maxInlineSize: `${inspectWidth}px` }"
  >
    <span
      class="board__inspect-text"
      data-inspect-text
    >Inspect: {{ inspectPageId }}, revision {{ inspectRevision }}, {{ inspectWidth }} px, {{ inspectTheme }}</span>
    <span
      v-if="inspectError"
      class="board__inspect-cut"
      data-inspect-error
    >{{ inspectError }}</span>
    <span
      v-if="cutTiles.length"
      class="board__inspect-cut"
      data-inspect-cut
    >{{ cutLine(cutTiles) }}</span>
    <span
      v-if="hiddenTiles.length"
      class="board__inspect-cut"
      data-inspect-hidden
    >{{ hiddenLine(hiddenTiles) }}</span>
    <span
      v-if="emptyTiles.length"
      class="board__inspect-cut"
      data-inspect-empty
    >{{ emptyLine(emptyTiles) }}</span>
    <template
      v-for="(finding, index) in compositionMetrics?.band_findings"
      :key="index"
    >
      <span
        v-if="finding.rule === 'wrapped_figure'"
        class="board__inspect-cut"
        data-inspect-wrapped-figure
      >Wrapped figure in {{ finding.tile }} at {{ inspectWidth }} px: {{ finding.value }}</span>
      <span
        v-else-if="finding.rule === 'chart_scroll_desktop'"
        class="board__inspect-cut"
        data-inspect-chart-scroll
      >Chart {{ finding.tile }} needs horizontal scrolling at {{ inspectWidth }} px</span>
      <span
        v-else-if="finding.rule === 'stats_outside_strip'"
        class="board__inspect-cut"
        data-inspect-stats-outside-strip
      >Stats tile {{ finding.tile }} shares a tall band at {{ inspectWidth }} px</span>
      <span
        v-else-if="finding.rule === 'hole'"
        class="board__inspect-cut"
        data-inspect-hole
      >Gap of {{ finding.px }} px at {{ finding.tile }}</span>
      <span
        v-else-if="finding.rule === 'repeated_sentence'"
        class="board__inspect-text"
        data-inspect-repeated-sentence
      >{{ finding.tile }} and {{ finding.other_tile }} repeat “{{ finding.value }}”</span>
      <span
        v-else-if="finding.rule === 'weak_focal_ratio'"
        class="board__inspect-text"
        data-inspect-weak-focal-ratio
      >Hero figure in {{ finding.tile }} is {{ finding.hero_px }} px. The next figure is {{ finding.peer_px }} px.</span>
      <span
        v-else-if="finding.rule === 'no_lead_chart'"
        class="board__inspect-text"
        data-inspect-no-lead-chart
      >No lead chart at {{ inspectWidth }} px</span>
    </template>
    <Button
      class="board__inspect-leave"
      label="Leave inspect mode"
      size="small"
      severity="secondary"
      text
      data-inspect-leave
      @click="leaveInspect"
    />
  </div>
  <div
    ref="board"
    class="board"
    data-board
    :data-row-height="contentRows ? 'content' : 'fixed'"
    :data-board-theme="boardTheme"
    :data-page-url="props.pageUrl"
    :data-page-id="props.pageId || undefined"
    :data-page-name="pageName"
    :data-inspect-width="inspectWidth ?? undefined"
    :data-page-revision="inspecting ? inspectRevision : undefined"
    :data-cut-tiles="inspecting ? cutTiles.map(tile => tile.id).join(' ') : undefined"
    :data-focal-px="inspecting ? compositionMetrics?.focal_px : undefined"
    :data-focal-tile="inspecting ? compositionMetrics?.focal_tile : undefined"
    :data-single-rows="inspecting ? compositionMetrics?.single_rows : undefined"
    :data-board-px="inspecting ? compositionMetrics?.board_px : undefined"
    :data-band-findings="inspecting ? JSON.stringify(compositionMetrics?.band_findings ?? []) : undefined"
    :data-repeated-figures="inspecting ? JSON.stringify(compositionMetrics?.repeated_figures ?? []) : undefined"
    :data-panel-measurements="inspecting ? JSON.stringify(panelMeasurements) : undefined"
    :data-empty-tiles="inspecting ? JSON.stringify(emptyTiles) : undefined"
    :data-hidden-tiles="inspecting ? JSON.stringify(hiddenTiles) : undefined"
    tabindex="-1"
    :style="frameStyle"
  >
    <component
      :is="showHeader ? 'header' : 'div'"
      class="board__top"
      :class="{ 'board__header': showHeader }"
      :data-board-header="showHeader ? '' : undefined"
    >
      <div
        v-if="hasHeader && !props.hostHeader"
        class="board__heading"
      >
        <p
          v-if="props.header?.eyebrow"
          class="board__eyebrow"
        >
          {{ props.header.eyebrow }}
        </p>
        <h1
          class="board__title"
        >
          {{ props.pageTitle }}
        </h1>
        <p
          v-if="subtitle"
          class="board__subtitle"
          data-header-subtitle
        >
          {{ subtitle }}
        </p>
      </div>
      <div
        v-if="hasHeader && (props.header?.badge || props.header?.badge_note)"
        class="board__disclosure"
      >
        <span
          v-if="props.header?.badge"
          class="board__badge"
          data-header-badge
        >{{ props.header.badge }}</span>
        <span
          v-if="props.header?.badge_note"
          class="board__badge-note"
        >{{ props.header.badge_note }}</span>
      </div>
      <div
        v-if="headerControls.length"
        class="board__controls"
        data-header-controls
      >
        <TileFrame
          v-for="id in headerControls"
          :key="id"
          :tile-id="id"
          inline
        />
        <div
          v-if="selections.length"
          ref="selectionsBar"
          class="board__selection-summary"
          data-selections
          aria-label="Active selections"
        >
          <span :title="selections.map(s => `${s.label}: ${s.text}`).join(', ')">
            <span v-for="selection in selections" :key="selection.name" :data-selection="selection.name" data-selection-value>{{ selection.text }}</span>
          </span>
          <Button label="Clear all" size="small" severity="secondary" text data-selections-clear-all @click="clearAllSelections" />
        </div>
      </div>
      <div
        v-if="!props.hostHeader && (manager || headerControls.length) && !layoutError"
        class="board__toolbar"
      >
        <Button
          class="board__refresh"
          label="Refresh page"
          size="small"
          severity="secondary"
          text
          data-page-refresh
          @click="refreshAll"
        >
          <template #icon>
            <svg
              class="refresh-icon"
              viewBox="0 0 16 16"
              width="14"
              height="14"
              aria-hidden="true"
              focusable="false"
            >
              <path
                d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 2.5v3h-3"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </template>
        </Button>
      </div>
      <section
        v-if="(!hasHeader || !headerControls.length) && selections.length > 0"
        ref="selectionsBar"
        class="selections"
        aria-label="Active selections"
        data-selections
        :aria-hidden="selections.length === 0 ? true : undefined"
      >
        <ul class="selections__list">
          <li
            v-for="selection in selections"
            :key="selection.name"
            class="selections__chip"
            :data-selection="selection.name"
          >
            <span class="selections__label">{{ selection.label }}:</span>
            <span
              class="selections__value"
              data-selection-value
            >{{ selection.text }}</span>
            <Button
              class="selections__clear"
              label="Clear"
              size="small"
              severity="secondary"
              text
              :aria-label="`Clear ${selection.label}: ${selection.text}`"
              :data-selection-clear="selection.name"
              @click="clearSelection(selection.name)"
            />
          </li>
        </ul>
        <Button
          v-if="selections.length > 0"
          class="selections__clear-all"
          label="Clear all"
          size="small"
          severity="secondary"
          data-selections-clear-all
          @click="clearAllSelections"
        />
      </section>
    </component>
    <p
      v-if="layoutError"
      class="board__notice board__notice--error"
      role="alert"
    >
      This page layout is not valid: {{ layoutError }}
    </p>
    <div
      v-else-if="manager"
      class="board__canvas"
      data-board-canvas
      :data-breakpoint="breakpoint"
      :style="{ height: canvasHeight }"
    >
      <LayoutManagerView :manager="manager" />
    </div>
    <p
      v-else-if="!headerControls.length"
      class="board__notice"
    >
      This page has no tiles yet.
    </p>
    <footer
      v-if="props.footer === 'report' && gridTileIds.length"
      class="board__report-footer"
      data-report-updated
    >
      {{ reportUpdated }}
    </footer>
  </div>
</template>
