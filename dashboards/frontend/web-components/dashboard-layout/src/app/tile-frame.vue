<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, inject, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import Button from 'primevue/button'
import FrameSurface from './frame-surface.vue'
import { loadByTagName } from '@wippy-fe/proxy'
import { BOARD_KEY } from '../constants'
import type { BoardContext } from '../constants'
import type { RenderStateDetail, TileEventDetail } from '../types'
import { buildTileAttributes, buildTileParams } from '../lib/tile-attrs'
import { isValidTileTag, withDeadline } from '../lib/deadline'
import { tileLabel } from '../lib/refresh'
import { sizeClassFor } from '../lib/size'
import { readableName, surfaceOf } from '../lib/surface'
import type { SizeClass } from '../lib/size'
import {
  COMPONENT_LOAD_DEADLINE_MS,
  applyLoadFailure,
  applyRenderState,
  applyTimeout,
  canTimeOut,
  coversTile,
  deadlineAt,
  basisDescription,
  agoText,
  dataTime,
  readTime,
  deadlineMs,
  effectiveStateDisplay,
  footerTimeLabel,
  incompatibleFrame,
  initialFrame,
  presentFrame,
  restartFrame,
} from '../lib/frame'
import type { FrameState } from '../lib/frame'

const props = defineProps<{ tileId: string, inline?: boolean }>()

const injected = inject(BOARD_KEY)
if (!injected)
  throw new Error('tile-frame needs the board context')
const board: BoardContext = injected
const layer = board.layer

const tile = computed(() => board.tiles.value[props.tileId])
const requestId = computed(() => board.requestIds[props.tileId] ?? '')
const incompatible = computed(() => tile.value?.incompatible !== undefined && tile.value.incompatible !== null)
const drawsStates = computed(() => tile.value?.draws_states === true)
const ownsRefreshing = computed(() => tile.value?.refreshing === 'self')
const display = computed(() => effectiveStateDisplay(tile.value))
const emphasis = computed(() => tile.value?.emphasis ?? 'default')
// The surface type of the tile, drawn as its base. A tile without a safe type is a card with the base card.
const surfaceInfo = computed(() => surfaceOf(tile.value?.surface, tile.value?.surface_base))
const surface = computed(() => surfaceInfo.value.name)
const surfaceBase = computed(() => surfaceInfo.value.base)
// A tile without a readable name counts as its id, with each `_` written as `-` (the default of the name).
const tileName = computed(() => readableName(tile.value?.name, props.tileId))
const quietFooter = computed(() => board.footer.value !== 'full')
const reportFooter = computed(() => board.footer.value === 'report')
const hasTitle = computed(() => {
  const kind = tile.value?.tile ?? ''
  // These renderers never draw a dedicated title row, even with label metadata.
  if (['text', 'stats', 'artifact'].includes(kind))
    return false
  if (['chart', 'chart.echarts'].includes(kind))
    return true
  const keys = kind === 'table' ? ['label'] : ['label', 'eyebrow']
  return keys.some(key => typeof tile.value?.options?.[key] === 'string' && (tile.value.options[key] as string).trim() !== '')
})
const tooltipId = useId()
const tooltip = ref<HTMLElement | null>(null)
const tooltipVisible = ref(false)
const tooltipPosition = ref({ top: '0px !important', left: '0px !important' })

async function showRefreshDetails(event: FocusEvent) {
  if (!quietFooter.value || !layer.value)
    return
  const bounds = (event.currentTarget as HTMLElement).getBoundingClientRect()
  tooltipVisible.value = true
  await nextTick()
  if (!tooltipVisible.value || !tooltip.value)
    return
  tooltip.value.showPopover?.()
  const details = tooltip.value.getBoundingClientRect()
  const { clientWidth, clientHeight } = tooltip.value.ownerDocument.documentElement
  const above = bounds.top - details.height - 4
  const top = above >= 8 ? above : bounds.bottom + 4
  tooltipPosition.value = {
    top: `${Math.max(8, Math.min(top, clientHeight - details.height - 8))}px !important`,
    left: `${Math.max(8, Math.min(bounds.right - details.width, clientWidth - details.width - 8))}px !important`,
  }
}

function hideRefreshDetails() {
  tooltip.value?.hidePopover?.()
  tooltipVisible.value = false
}
const now = ref(Date.now())
let relativeTimer: ReturnType<typeof setInterval> | undefined

const slot = ref<HTMLElement | null>(null)
const frame = ref<FrameState>(incompatible.value
  ? incompatibleFrame(requestId.value, '')
  : initialFrame(requestId.value))
// The report line counts the time at which the tile last got its data (readTime in frame.ts).
// A tile with no data (loading for the first time, denied, empty) leaves its time out, also when the frame still holds an old one
// (tile contract section 5.6: "A content tile with no data leaves the board time out").
watch(
  () => (frame.value.hasData ? (readTime(frame.value) ?? null) : undefined),
  time => board.reportFreshness(props.tileId, time),
  { immediate: true },
)
// A tile that tries again keeps its failure until it has an answer. A denied tile did not fail: that is its answer.
const failed = ref(false)
watch(() => frame.value.status, (status) => {
  if (!['loading-component', 'loading', 'refreshing', 'computing'].includes(status))
    failed.value = ['error', 'timeout', 'load-failed', 'incompatible'].includes(status)
}, { immediate: true, flush: 'sync' })
watch(() => [frame.value.live, failed.value] as const, ([live, failed]) => board.reportStatus(props.tileId, { live, failed }), { immediate: true })
// A chart reads the hero accent from this frame (`--dash-hero-accent` on `.frame[data-emphasis="hero"]`), and a canvas cannot
// follow a CSS variable. When the emphasis changes at the same revision, the board signals the tiles to read their colours
// again, with the same event that a page CSS change sends (board-shell.vue).
watch(emphasis, () => {
  slot.value?.getRootNode().dispatchEvent(new Event('dash-page-colors'))
}, { flush: 'post' })
const sizeClass = ref<SizeClass>('compact')

let element: HTMLElement | null = null
let mountedTag = ''
// The request-id that the element was last configured with.
let configuredRequestId = ''
let timer: ReturnType<typeof setTimeout> | undefined
// When the frame entered its current status. Each change of status gets a fresh deadline.
let enteredAt = 0
let alive = true
// Counts mounts, so a slow load of an older mount cannot attach its element.
let mountSerial = 0
let observer: ResizeObserver | null = null

function clearTimer() {
  if (timer !== undefined) {
    clearTimeout(timer)
    timer = undefined
  }
}

/** Arm the deadline for the frame's current status, counted from the moment it entered that status. */
function armDeadline() {
  clearTimer()
  if (!canTimeOut(frame.value))
    return
  const id = frame.value.requestId
  const wait = Math.max(0, deadlineAt(frame.value.status, enteredAt) - Date.now())
  timer = setTimeout(() => {
    frame.value = applyTimeout(frame.value, id)
  }, wait)
}

/** Set the tile's attributes, `request-id` last, and start timing the new request. */
function configure() {
  const current = tile.value
  if (!element || !current)
    return
  // The frame expects the new request-id before the tile sees it. A tile may report from
  // attributeChangedCallback, and that report must not be dropped as stale.
  enteredAt = Date.now()
  configuredRequestId = requestId.value
  frame.value = restartFrame(frame.value, requestId.value, 'loading')
  for (const [name, value] of buildTileAttributes({
    pageUrl: board.pageUrl.value,
    tileId: props.tileId,
    tile: current,
    values: board.values.value,
    requestId: requestId.value,
    sizeClass: sizeClass.value,
    epochs: board.epochs[props.tileId],
    refreshes: board.refreshes[props.tileId],
  })) {
    element.setAttribute(name, value)
  }
  element.setAttribute('refreshing', String(updating.value))
  armDeadline()
}

function onRenderState(event: Event) {
  const detail = (event as CustomEvent<RenderStateDetail>).detail
  // An event from a tile nested inside this one bubbles through here too. Only the element itself counts.
  if (event.composedPath()[0] !== element)
    return
  const next = applyRenderState(frame.value, detail)
  if (next === frame.value)
    return
  if (next.status !== frame.value.status)
    enteredAt = Date.now()
  frame.value = next
  armDeadline()
}

function onTileEvent(event: Event) {
  // A tile nested inside this one bubbles its events through here too. Only the element itself counts.
  if (event.composedPath()[0] !== element)
    return
  board.tileEvent(props.tileId, (event as CustomEvent<TileEventDetail>).detail)
}

/**
 * The size class comes from the width of the tile element itself, which has no padding or border
 * (tile contract section 5.4). A change of class sets one attribute: no new request-id, no new read,
 * and the same element.
 */
function applySize(width: number) {
  const next = sizeClassFor(width, tile.value?.size_classes)
  if (next === sizeClass.value)
    return
  sizeClass.value = next
  element?.setAttribute('size-class', next)
}

function observeSize(target: HTMLElement) {
  observer?.disconnect()
  applySize(target.clientWidth)
  if (typeof ResizeObserver === 'undefined')
    return
  observer = new ResizeObserver((entries) => {
    const entry = entries[entries.length - 1]
    if (entry)
      applySize(entry.contentRect.width)
  })
  observer.observe(target)
}

function removeElement() {
  observer?.disconnect()
  observer = null
  element?.removeEventListener('render-state', onRenderState)
  element?.removeEventListener('tile-event', onTileEvent)
  element?.remove()
  element = null
  mountedTag = ''
}

function failLoad(id: string, message: string) {
  clearTimer()
  frame.value = applyLoadFailure(frame.value, id, message)
}

function incompatibleReason(): string {
  const current = tile.value
  const reason = current?.incompatible?.reason
  if (typeof reason === 'string' && reason !== '')
    return reason
  const name = current?.tile ?? 'This tile'
  const major = current?.tile_major === undefined ? '' : ` version ${current.tile_major}`
  return `${name}${major} is not installed any more. Publish the page again to use the installed version.`
}

async function mountTile() {
  const current = tile.value
  if (!current || !slot.value)
    return
  const id = requestId.value
  const serial = ++mountSerial
  clearTimer()
  removeElement()
  // No installed claim matches the stored major version: show the error and mount nothing.
  if (current.incompatible) {
    frame.value = incompatibleFrame(id, incompatibleReason())
    return
  }
  const tag: unknown = current.tag
  enteredAt = Date.now()
  frame.value = restartFrame(frame.value, id, 'loading-component')
  // The tag comes from the page spec. Only a custom element name is loaded or created.
  if (!isValidTileTag(tag)) {
    failLoad(id, `${String(tag)} is not a valid tile tag.`)
    return
  }
  let created: HTMLElement
  try {
    // loadByTagName bounds only the wait for customElements.define, so the board bounds the whole load.
    await withDeadline(
      () => loadByTagName(tag, { timeoutMs: COMPONENT_LOAD_DEADLINE_MS }),
      COMPONENT_LOAD_DEADLINE_MS,
      `The component did not load within ${COMPONENT_LOAD_DEADLINE_MS / 1000} seconds.`,
    )
    if (!alive || serial !== mountSerial || !slot.value || tile.value?.tag !== tag)
      return
    created = document.createElement(tag)
  }
  catch (err) {
    if (alive && serial === mountSerial)
      failLoad(id, err instanceof Error ? err.message : String(err))
    return
  }
  element = created
  mountedTag = tag
  element.addEventListener('render-state', onRenderState)
  element.addEventListener('tile-event', onTileEvent)
  slot.value.appendChild(element)
  observeSize(element)
  configure()
}

onMounted(() => {
  void mountTile()
  relativeTimer = setInterval(() => { now.value = Date.now() }, 60_000)
})

// A new request-id gives the existing element a new configuration.
watch(requestId, (id, old) => {
  if (id === old || !element)
    return
  configure()
})

// A control tile shows its own parameter. When that value changes, only the `params` attribute is
// updated: the tile keeps its request-id and does not read again. When a new request-id is pending,
// configure() sets `params` together with the rest of the configuration instead. A parameter that a
// tile only displays (its `params` list) is updated the same way, and reads nothing (RC1-02).
watch(
  () => (tile.value ? JSON.stringify(buildTileParams(tile.value, board.values.value)) : ''),
  (serialized) => {
    if (!element || !tile.value || requestId.value !== configuredRequestId)
      return
    if (element.getAttribute('params') !== serialized)
      element.setAttribute('params', serialized)
  },
)

// A tile that changes its tag mounts anew. So does one that becomes (in)compatible.
watch(() => [tile.value?.tag, incompatible.value] as const, ([tag, bad], [oldTag, oldBad]) => {
  if (bad !== oldBad || (tag && tag !== mountedTag && tag !== oldTag))
    void mountTile()
})

// A change of the base replaces the surface element, and with it the slot that holds the tile element. The
// tile mounts again in the new slot, as it does for a new tag. The post flush runs after the new slot exists.
watch(() => (props.inline ? 'inline' : surfaceBase.value), (base, old) => {
  if (base !== old && element)
    void mountTile()
}, { flush: 'post' })

// New size classes in the compiled tile apply to the width already measured.
watch(() => JSON.stringify(tile.value?.size_classes ?? {}), () => {
  if (element)
    applySize(element.clientWidth)
})

onBeforeUnmount(() => {
  alive = false
  board.reportStatus(props.tileId, null)
  clearTimer()
  clearInterval(relativeTimer)
  removeElement()
})

const presentation = computed(() => presentFrame(frame.value, display.value, drawsStates.value))
const updating = computed(() => frame.value.hasData && ['loading', 'refreshing', 'computing'].includes(frame.value.status))
const updateOverlay = computed(() => updating.value && !ownsRefreshing.value && !drawsStates.value)
const visibleMark = computed(() => updateOverlay.value
  ? (frame.value.status === 'computing' ? 'computing' : 'refreshing')
  : updating.value ? null : presentation.value.mark)
// A self-rendering claim receives state changes without a new request or read.
watch([updating, ownsRefreshing], () => {
  element?.setAttribute('refreshing', String(updating.value))
}, { flush: 'sync' })
const covered = computed(() => coversTile(presentation.value))
const loading = computed(() => presentation.value.bar && (!updating.value || updateOverlay.value))
const seconds = computed(() => Math.round(deadlineMs(frame.value.timedOutWhileComputing ? 'computing' : 'loading') / 1000))

/** The time of day, as `09:30`, for the full footer. The tooltip has the full time. */
function formatClock(value: string): string {
  const date = new Date(value)
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false })
}

function formatTime(value: string | null): string {
  if (!value)
    return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString()
}

const panelTitle = computed(() => {
  switch (presentation.value.panel) {
    case 'loading':
    case 'loading-component': return 'Loading'
    case 'refreshing': return 'Updating'
    case 'computing': return 'Computing'
    case 'empty': return 'No data'
    case 'denied': return 'Access denied'
    case 'error': return frame.value.errorCode === 'invalid_options' ? 'This tile has invalid options' : 'This tile could not load its data'
    case 'timeout': return 'No response'
    case 'load-failed': return 'This tile could not be loaded'
    case 'incompatible': return 'This tile is not compatible'
    default: return ''
  }
})

const panelDetail = computed(() => {
  const f = frame.value
  switch (presentation.value.panel) {
    case 'timeout': return `The tile did not report a state within ${seconds.value} seconds.`
    case 'load-failed': return `Tag ${tile.value?.tag ?? ''}: ${f.errorMessage ?? 'unknown error'}`
    case 'incompatible': return f.errorMessage ?? ''
    case 'error':
    case 'denied':
      return [f.errorMessage, f.errorCode ? `(${[f.errorCode, f.errorField ? `field ${f.errorField}` : ''].filter(Boolean).join(', ')})` : ''].filter(Boolean).join(' ')
    default: return ''
  }
})

const markText = computed(() => {
  switch (visibleMark.value) {
    case 'refreshing': return 'Updating'
    case 'computing': return 'Computing'
    case 'error': {
      const since = formatTime(frame.value.dataAsOf ?? frame.value.computedAt)
      return since ? `Could not refresh, showing data from ${since}` : 'Could not refresh, showing the data from before'
    }
    default: return ''
  }
})

const refreshLabel = computed(() => `Refresh ${tileLabel(props.tileId, tile.value)}`)

const canRetry = computed(() => ['timeout', 'error', 'load-failed'].includes(presentation.value.panel ?? ''))

const footerParts = computed(() => {
  const f = frame.value
  const parts: Array<{ key: string, text: string, asOf?: boolean }> = []
  if (f.sourceTitle)
    parts.push({ key: 'source', text: f.sourceTitle })
  // The label follows `data_as_of_basis` only. Equal times do not make a read live.
  const time = dataTime(f)
  if (time) {
    // A `source` basis needs the time that the source gave. Without `data_as_of` the label stays neutral.
    const basis = f.dataAsOfBasis === 'source' && !f.dataAsOf ? null : f.dataAsOfBasis
    parts.push({ key: 'time', text: `${footerTimeLabel(basis)} ${formatClock(time)}`, asOf: true })
  }
  if (f.status === 'computing')
    parts.push({ key: 'computing', text: 'Computing' })
  if (f.stale)
    parts.push({ key: 'stale', text: 'Stale' })
  if (f.completeness === 'partial')
    parts.push({ key: 'partial', text: partialText(f) })
  return parts
})

/** The texts that the footer shows. The report footer keeps only the ones about the state of the data. */
const footerTexts = computed(() => footerParts.value.filter(part => (!reportFooter.value || ['stale', 'partial', 'computing'].includes(part.key)) && (!updating.value || part.key !== 'computing')))
/** The tiles of the module draw into the footer while it is empty, so that each card ends at its padding. */
const drawsToEdge = computed(() => !props.inline && reportFooter.value && footerTexts.value.length === 0
  && /^(?:chart(?:\.|$)|(?:table|kpi|stats|text)$)/.test(tile.value?.tile ?? ''))

// The text after "Partial": the optional inputs that are missing, then the warning messages. The footer cuts it to fit
// and the tooltip of the refresh control has the full text.
function partialText(f: FrameState, withWarnings = true): string {
  const details = [
    ...(f.missingInputs.length > 0 ? [`${f.missingInputs.join(', ')} missing`] : []),
    ...(withWarnings ? f.warnings.map(warning => warning.message) : []),
  ]
  return details.length > 0 ? `Partial: ${details.join('; ')}` : 'Partial'
}

const updatedText = computed(() => {
  const at = dataTime(frame.value)
  const time = at ? Date.parse(at) : Number.NaN
  return Number.isFinite(time) ? `Updated ${agoText(time, now.value)}` : 'Updated unknown'
})

// Keep the original timestamps (including their zone), even when the visible footer is relative. The description
// has both times, the basis of the data time in words, and each warning. It is the tooltip and the accessible
// description of the refresh control in every footer mode.
const refreshDescription = computed(() => {
  const f = frame.value
  const basis = basisDescription(f.dataAsOfBasis)
  const lines = [
    `Source: ${f.sourceTitle || 'unknown'}.`,
    `Computed: ${f.computedAt || 'unknown'}.`,
    `Data as of ${f.dataAsOf || 'unknown'}.`,
    basis ? `Data time basis: ${f.dataAsOfBasis}, ${basis}.` : '',
    ...footerParts.value.filter(part => ['stale', 'computing'].includes(part.key)).map(part => `${part.text}.`),
    f.completeness === 'partial' ? `${partialText(f, false)}.` : '',
    ...f.warnings.map(warning => `Warning: ${warning.message}.`),
  ]
  return lines.filter(Boolean).join(' ')
})

async function retry() {
  if (frame.value.status === 'load-failed') {
    board.retry(props.tileId)
    void mountTile()
    return
  }
  board.retry(props.tileId)
}
</script>

<template>
  <!-- The base `card` is a PrimeVue Card, the base `plain` has no Card and keeps its geometry. The Card uses the engine's inner padding and a fixed footer (tile contract section 5.6). -->
  <FrameSurface
    class="frame"
    :inline="inline"
    :base="surfaceBase"
    :class="[`frame--${frame.status}`, `frame--emphasis-${emphasis}`, `frame--surface-${surface}`, { 'frame--inline': inline, 'frame--report': reportFooter, 'frame--titled': hasTitle, 'frame--to-edge': drawsToEdge }]"
    :data-tile-id="tileId"
    :data-tile-name="tileName"
    :data-surface="surface"
    :data-surface-base="surfaceBase"
    :data-tile-type="tile?.tile"
    :data-composition-side="tile?.composition_side ? 'true' : undefined"
    :data-emphasis="emphasis"
    :data-frame-status="frame.status"
    :data-frame-error-code="frame.errorCode ?? undefined"
    :data-size-class="sizeClass"
    :aria-busy="loading || updating"
  >
    <template #default>
      <div
        v-if="loading"
        class="frame__bar"
        role="progressbar"
        aria-label="Loading"
      />
      <div
        ref="slot"
        class="frame__tile"
        :class="{ 'frame__tile--covered': covered && !updating, 'frame__tile--updating': updateOverlay }"
      />
      <div
        v-if="visibleMark"
        class="frame__mark"
        :class="`frame__mark--${visibleMark}`"
        :data-frame-mark="visibleMark"
        role="status"
      >
        <span>{{ markText }}</span>
        <Button
          v-if="visibleMark === 'error'"
          label="Retry"
          size="small"
          severity="secondary"
          text
          @click="retry"
        />
      </div>
      <div
        v-if="presentation.panel && !updating"
        class="frame__state"
        :data-frame-panel="presentation.panel"
        :role="presentation.panel === 'empty' || presentation.panel === 'loading' || presentation.panel === 'refreshing' || presentation.panel === 'computing' ? 'status' : 'alert'"
      >
        <span class="frame__state-title">{{ panelTitle }}</span>
        <span
          v-if="panelDetail"
          class="frame__state-detail"
        >{{ panelDetail }}</span>
        <Button
          v-if="canRetry"
          label="Retry"
          size="small"
          severity="secondary"
          @click="retry"
        />
      </div>
    </template>
    <template
      v-if="!inline"
      #footer
    >
      <!-- One line of fixed height, also when it has nothing to show, so that the frame adds the same height to every tile. -->
      <footer
        class="frame__meta"
        :class="{ 'frame__meta--quiet': quietFooter }"
        data-frame-footer
      >
        <span
          v-if="quietFooter && !reportFooter"
          class="frame__meta-text"
          data-frame-updated
        >{{ updatedText }}</span>
        <span
          v-else
          class="frame__meta-text"
        >
          <span
            v-for="part in footerTexts"
            :key="part.key"
            class="frame__meta-part"
            :data-as-of="part.asOf ? '' : undefined"
          >{{ part.text }}</span>
        </span>
        <!-- The refresh control is shown to every viewer who sees the page. It reads the inputs of this tile once. -->
        <Button
          v-if="!incompatible && (!reportFooter || hasTitle)"
          class="frame__refresh"
          size="small"
          severity="secondary"
          text
          rounded
          :aria-label="refreshLabel"
          :aria-describedby="quietFooter && layer && (reportFooter || tooltipVisible) ? tooltipId : undefined"
          :title="refreshDescription"
          data-tile-refresh
          @focus="showRefreshDetails"
          @blur="hideRefreshDetails"
          @keydown.esc="hideRefreshDetails"
          @click="board.refreshTile(tileId)"
        >
          <template #icon>
            <svg
              class="refresh-icon"
              viewBox="0 0 16 16"
              width="12"
              height="12"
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
      </footer>
    </template>
  </FrameSurface>
  <!-- Keep the top-layer tooltip and its accessible description in the same shadow root as the button. -->
  <Teleport v-if="quietFooter && layer" :to="layer">
    <span
      v-show="tooltipVisible"
      :id="tooltipId"
      ref="tooltip"
      role="tooltip"
      popover="manual"
      class="frame__refresh-details"
      :style="tooltipPosition"
    >{{ refreshDescription }}</span>
  </Teleport>
</template>
