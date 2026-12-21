<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { useNoun } from '../presentation/noun'
import { Icon } from '@iconify/vue'
import Button from 'primevue/button'
import Menu from 'primevue/menu'
import type { MenuItem } from 'primevue/menuitem'
import Select from 'primevue/select'
import { computed, nextTick, onMounted, onScopeDispose, ref, shallowRef, useId, watch } from 'vue'
import type { WorkExtension } from '../work/types'
import { workFailure } from '../work/errors'
import { statusSeverity, type PresentationContext } from '../presentation/context'
import type { Issue } from '../issue/types'
import { titleOf, type ItemSummary } from '../presentation/query'
import type { BoardColumn } from '../presentation/usePages'
import IssueCard from './IssueCard.vue'
import { useBoardMove, type MoveResult } from './useBoardMove'
import { boardWindow, columnStride, maxMountedColumns, rowAtOffset, rowLayout, rowWindow, type MoveIntent, type RowLayout } from './window'

const noun = useNoun()

const props = defineProps<{
  columns: BoardColumn[]
  context: PresentationContext
  placements: readonly WorkExtension[]
  writable: boolean
  active: boolean
  compact?: boolean
  frozen?: boolean
  // The board holds no issue yet, so its first column offers to create one.
  unused?: boolean
  openIssueState?: Issue['state']
  statusHost?: HTMLElement
  move: (intent: MoveIntent) => Promise<MoveResult>
  pendingIds: ReadonlySet<string>
  paging: ReadonlyMap<string, unknown>
  person: (item: ItemSummary) => string | undefined
  destinations: (item: ItemSummary) => Promise<string[]>
}>()
const emit = defineEmits<{
  open: [item: ItemSummary], more: [column: BoardColumn], prefetch: [item: string], cancelPrefetch: [],
  create: [], visible: [ids: string[]], hold: [ids: string[]], window: [column: string, firstRow: number],
}>()
const viewport = ref<HTMLElement>()
const menu = ref<InstanceType<typeof Menu>>()
const actions = shallowRef<MenuItem[]>([])
const width = ref(0)
const height = ref(0)
const x = ref(0)
const focusItem = ref<string>()
const y = shallowRef(new Map<string, number>())
const instructions = useId()
const columnsPerFrame = 2
const gap = ref(0)
const rowGap = ref(0)
const mobile = computed(() => width.value <= 520)
// Lanes keep their width while the issue panel narrows the viewport.
const layoutWidth = ref(0)
watch(width, next => {
  if (!props.frozen || !layoutWidth.value) layoutWidth.value = next
}, { immediate: true })
const stride = computed(() => mobile.value ? Math.max(260 + gap.value, (layoutWidth.value + gap.value) / Math.min(5, props.columns.length || 1))
  : columnStride(layoutWidth.value, props.columns.length, gap.value, 216, 40))
const contentWidth = computed(() => Math.max(width.value, stride.value * props.columns.length - gap.value))
const issueColumn = computed(() => {
  const state = props.openIssueState
  if (!state) return -1
  const states = typeof state === 'string' ? [state] : Object.values(state)
  return props.columns.findIndex(column => states.includes(column.state))
})
watch([issueColumn, width, stride], ([index]) => {
  if (index >= 0 && width.value) void revealColumn(index)
}, { flush: 'post' })
const motion = useBoardMove({
  viewport, active: () => props.active, columns: () => props.columns, columnElement,
  columnStride: () => stride.value, rowGap: () => rowGap.value,
  rows: id => layoutOf(props.columns.find(column => column.id === id)!).rows,
  canMove, hold: ids => emit('hold', ids), move: intent => props.move(intent), reveal,
  focus: (id, state) => restore(id, state, true),
})
const { pick, moving, lift, liftItem, liftBox, landing, announcement } = motion

// Cards are as high as their content. A mounted card is measured; until then its height follows from its title.
const heights = shallowRef<ReadonlyMap<string, number>>(new Map())
const lineHeight = 18
const cardFrame = 44
const titleCharacter = 7
function heightOf(item: ItemSummary) {
  const measured = heights.value.get(item.id)
  if (measured) return measured
  const titleWidth = stride.value - gap.value - 4 * rowGap.value - 26
  const lines = props.compact || titleOf(item).length * titleCharacter <= titleWidth ? 1 : 2
  return cardFrame + lines * lineHeight
}
interface ColumnLayout { base: RowLayout; rows: RowLayout; remove: number; insertion: number }
// base places the column's cards; rows places them with the picked card taken out and its open place put in.
function layoutOf(column: BoardColumn): ColumnLayout {
  const base = rowLayout(column.items.map(heightOf), rowGap.value)
  const current = pick.value
  const source = current?.source.column === column.id
  const target = current?.target.column === column.id
  let remove = -1
  if (current && (source || target && current.placed)) {
    const row = current.source.row
    remove = column.items[row]?.id === current.item.id ? row : column.items.findIndex(item => item.id === current.item.id)
  }
  if (!current || remove < 0 && !target) return { base, rows: base, remove, insertion: -1 }
  const rows = base.heights.filter((_, row) => row !== remove)
  const insertion = target ? Math.min(current.target.row, rows.length) : -1
  if (insertion >= 0) rows.splice(insertion, 0, heightOf(current.item))
  return { base, rows: rowLayout(rows, rowGap.value), remove, insertion }
}
const measuredCards = new Map<Element, string>()
let cardObserver: ResizeObserver | undefined
const vMeasure = {
  mounted(element: HTMLElement, { value }: { value?: string }) {
    if (!value) return
    measuredCards.set(element, value)
    cardObserver?.observe(element)
  },
  beforeUnmount(element: HTMLElement) {
    measuredCards.delete(element)
    cardObserver?.unobserve(element)
  },
}
function measureCards(entries: ResizeObserverEntry[]) {
  let next: Map<string, number> | undefined
  for (const { target, borderBoxSize } of entries) {
    const id = measuredCards.get(target)
    const height = borderBoxSize[0]?.blockSize
    if (!id || !height || heights.value.get(id) === height) continue
    next ??= new Map(heights.value)
    next.set(id, height)
  }
  if (next) void keepInPlace(() => { heights.value = next })
}
// The first card in view stays where it is when the heights of other cards change.
async function keepInPlace(change: () => void) {
  const anchors = visible.value.flatMap(index => {
    const column = props.columns[index]
    const offset = pendingScroll.get(column.id) ?? y.value.get(column.id) ?? 0
    if (!offset) return []
    const { base } = layoutOf(column)
    const row = rowAtOffset(offset, base)
    return row < base.tops.length ? [{ id: column.id, item: column.items[row].id, within: offset - base.tops[row] }] : []
  })
  change()
  const offsets = new Map(y.value)
  let moved = false
  for (const { id, item, within } of anchors) {
    const column = props.columns.find(column => column.id === id)
    const row = column?.items.findIndex(entry => entry.id === item) ?? -1
    if (!column || row < 0) continue
    const offset = layoutOf(column).base.tops[row] + within
    if (offset === (pendingScroll.get(id) ?? y.value.get(id))) continue
    pendingScroll.delete(id)
    offsets.set(id, offset)
    moved = true
  }
  if (moved) await applyOffsets(offsets)
}
const windowed = computed<number[]>(prior => {
  if (!width.value || !height.value) return []
  const indices = boardWindow(x.value, width.value, stride.value, props.columns.length)
  const retained = pick.value ? [pick.value.source.column, pick.value.target.column]
    .map(id => props.columns.findIndex(column => column.id === id)) : []
  for (const index of new Set(retained)) {
    if (index < 0 || indices.includes(index)) continue
    if (indices.length === maxMountedColumns) {
      const overscan = indices.find(candidate => candidate * stride.value < x.value - stride.value
        && !retained.includes(candidate)) ?? [...indices].reverse().find(candidate => !retained.includes(candidate))
      if (overscan !== undefined) indices.splice(indices.indexOf(overscan), 1)
    }
    indices.push(index)
  }
  if (retained.length) indices.sort((a, b) => a - b)
  return prior?.length === indices.length && indices.every((index, offset) => index === prior[offset]) ? prior : indices
})
// A long jump mounts the columns in view first and the rest over the following frames.
const visible = shallowRef<number[]>([])
let mountFrame = 0
function mountColumns() {
  mountFrame = 0
  const target = windowed.value
  const mounted = visible.value.filter(index => target.includes(index))
  const fresh = target.filter(index => !mounted.includes(index))
  const inView = (index: number) => index * stride.value < x.value + width.value && (index + 1) * stride.value > x.value
  const next = [...fresh.filter(inView), ...fresh.filter(index => !inView(index))].slice(0, columnsPerFrame)
  visible.value = [...mounted, ...next].sort((a, b) => a - b)
  if (fresh.length > next.length) mountFrame = requestAnimationFrame(mountColumns)
}
watch(windowed, target => {
  cancelAnimationFrame(mountFrame)
  mountFrame = 0
  const fresh = target.filter(index => !visible.value.includes(index))
  if (fresh.length <= columnsPerFrame || !visible.value.length || pick.value) visible.value = target
  else mountColumns()
}, { immediate: true })
const activeColumn = computed(() => {
  if (x.value === 0) return props.columns[0]?.id
  if (x.value >= contentWidth.value - width.value - 1) return props.columns.at(-1)?.id
  return props.columns[Math.round(x.value / stride.value)]?.id
})
const jumpOptions = computed(() => props.columns.map(column => ({ id: column.id, title: column.title + ' (' + column.count + ')' })))
const loaded = computed(() => new Map(props.columns.flatMap(column => column.items.map(item => [item.id, item]))))
function parentOf(item: ItemSummary) {
  return item.parent ? loaded.value.get(item.parent) : undefined
}
const statusTones = computed(() => Object.fromEntries(props.context.statuses.map(status => [status.id, statusSeverity(status)])))
const firstFocusable = computed(() => visible.value.find(index => props.columns[index].items.length > 0))
let observer: ResizeObserver | undefined
let menuRequest = 0
let frame = 0
let pendingX: number | undefined
const pendingScroll = new Map<string, number>()
watch(() => visible.value.map(index => props.columns[index].id).join('\0'), () => {
  emit('visible', visible.value.map(index => props.columns[index].id))
}, { immediate: true })
watch(() => props.columns, async (next, previous) => {
  const offsets = new Map(y.value)
  for (const index of visible.value) {
    const column = next[index]
    const prior = previous.find(row => row.id === column.id)
    const body = columnElement(index)?.querySelector<HTMLElement>('.kanban-column-body')
    if (!prior || !body || prior === column || !body.scrollTop) continue
    if (pick.value?.source.column === column.id || pick.value?.target.column === column.id) continue
    const before = layoutOf(prior).base
    const oldIndex = rowAtOffset(body.scrollTop, before)
    const anchor = prior.items[oldIndex]
    const newIndex = anchor ? column.items.findIndex(item => item.id === anchor.id) : -1
    if (newIndex < 0) continue
    const offset = body.scrollTop + layoutOf(column).base.tops[newIndex] - before.tops[oldIndex]
    if (offset !== body.scrollTop) offsets.set(column.id, offset)
  }
  if ([...offsets].every(([id, offset]) => y.value.get(id) === offset)) return
  await applyOffsets(offsets)
})
// Another card width or density gives every card a new height: the cards in view are measured again.
watch([stride, () => props.compact], () => keepInPlace(() => {
  heights.value = new Map()
  for (const element of measuredCards.keys()) {
    cardObserver?.unobserve(element)
    cardObserver?.observe(element)
  }
}))
onMounted(() => {
  const element = viewport.value
  if (!element) return
  const measure = () => {
    const css = getComputedStyle(element)
    rowGap.value = parseFloat(css.rowGap) || 0
    gap.value = parseFloat(css.columnGap) || 0
    width.value = element.clientWidth
    height.value = element.clientHeight
  }
  measure()
  cardObserver = new ResizeObserver(measureCards)
  for (const card of measuredCards.keys()) cardObserver.observe(card)
  observer = new ResizeObserver(([size]) => {
    if (!size || size.contentRect.width <= 0) return
    measure()
  })
  observer.observe(element)
})
watch(() => props.active, active => {
  if (active) return
  cancelAnimationFrame(frame)
  frame = 0
  pendingScroll.clear()
  pendingX = undefined
  menuRequest++
  menu.value?.hide()
})
onScopeDispose(() => {
  observer?.disconnect()
  cardObserver?.disconnect()
  cancelAnimationFrame(frame)
  cancelAnimationFrame(mountFrame)
  menuRequest++
})

interface RenderedColumn {
  column: BoardColumn
  index: number
  rows: { row: number; top: number; shift: number; item?: ItemSummary }[]
  window: number[]
  size: number
  slots: number
  count: number
  target: boolean
  preview: typeof pick.value
}
async function applyOffsets(offsets: Map<string, number>) {
  y.value = offsets
  await nextTick()
  for (const index of visible.value) {
    const body = columnElement(index)?.querySelector<HTMLElement>('.kanban-column-body')
    if (body) body.scrollTop = offsets.get(props.columns[index].id) ?? 0
  }
}
const rendered = computed<RenderedColumn[]>(prior => {
  const next = visible.value.map(renderColumn)
  return prior?.length === next.length && next.every((column, index) => column === prior[index]) ? prior : next

  function renderColumn(index: number): RenderedColumn {
    const column = props.columns[index]
    const current = pick.value
    const source = current?.source.column === column.id
    const target = current?.target.column === column.id
    const { base, rows: layout, remove, insertion } = layoutOf(column)
    const slots = layout.tops.length
    const visibleRows = rowWindow(y.value.get(column.id) ?? 0, Math.max(0, height.value - 40), layout)
    const preview = source || target ? current : undefined
    const delta = current?.placed ? Number(target && remove < 0) - Number(source && !target && remove >= 0) : 0
    const count = column.count + delta
    const rows = visibleRows.map(row => {
      const top = layout.tops[row]
      if (row === insertion) return { row, top, shift: 0, item: current?.placed ? current.item : undefined }
      const other = row - Number(insertion >= 0 && row > insertion)
      const place = other + Number(remove >= 0 && other >= remove)
      return { row, top: base.tops[place], shift: top - base.tops[place], item: column.items[place] }
    })
    const existing = prior?.find(entry => entry.index === index)
    if (existing && existing.size === layout.size && existing.preview === preview && existing.rows.length === rows.length
      && rows.every((entry, at) => {
        const was = existing.rows[at]
        return was.row === entry.row && was.item === entry.item && was.top === entry.top && was.shift === entry.shift
      })) {
      return existing.column === column ? existing : { ...existing, column, count }
    }
    return { column, index, rows, window: visibleRows, size: layout.size, slots, count, target: target && !current?.placed, preview }
  }
})
// A column re-renders for focus only when its roving tab stop changes.
function focusKey(index: number, rows: RenderedColumn['rows']) {
  if (focusItem.value) return rows.some(({ item }) => item?.id === focusItem.value) ? focusItem.value : ''
  return index === firstFocusable.value ? 'first' : ''
}
function cardTabIndex(item: ItemSummary, column: number, row: number) {
  return focusItem.value === item.id || (!focusItem.value && column === firstFocusable.value && row === 0) ? 0 : -1
}
function canMove(item: string) {
  return props.writable && !props.pendingIds.has(item)
}
function rtl() {
  return viewport.value && getComputedStyle(viewport.value).direction === 'rtl'
}
function scrollRows(column: string, event: Event) {
  pendingScroll.set(column, (event.currentTarget as HTMLElement).scrollTop)
  scheduleWindow()
}
function horizontal(event: Event) {
  pendingX = Math.abs((event.currentTarget as HTMLElement).scrollLeft)
  scheduleWindow()
}
function scheduleWindow() {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    if (pendingX !== undefined) {
      x.value = pendingX
      pendingX = undefined
    }
    if (pendingScroll.size) {
      y.value = new Map([...y.value, ...pendingScroll])
      for (const [id, offset] of pendingScroll) {
        const column = props.columns.find(column => column.id === id)
        if (column) emit('window', id, rowAtOffset(offset, layoutOf(column).rows))
      }
      pendingScroll.clear()
    }
  })
}
const vColumnScroll = {
  mounted(element: HTMLElement, { value }: { value: string }) {
    const offset = y.value.get(value)
    if (offset) element.scrollTop = offset
  },
}
async function jumpToColumn(index: number) {
  const element = viewport.value
  if (index < 0 || !element) return
  x.value = Math.min(index * stride.value, element.scrollWidth - element.clientWidth)
  await nextTick()
  element.scrollLeft = rtl() ? -x.value : x.value
}
function jump(id: string) {
  return jumpToColumn(props.columns.findIndex(column => column.id === id))
}
function columnElement(index: number) {
  return viewport.value?.querySelector<HTMLElement>('[data-column-index="' + index + '"]')
}
function revealColumn(index: number) {
  const start = index * stride.value
  const offset = Math.abs(viewport.value?.scrollLeft ?? 0)
  if (start < offset || start + stride.value - gap.value > offset + width.value) return jumpToColumn(index)
}
async function reveal(id: string, row: number) {
  const index = props.columns.findIndex(column => column.id === id)
  await revealColumn(index)
  await nextTick()
  const body = columnElement(index)?.querySelector<HTMLElement>('.kanban-column-body')
  if (!body || row < 0) return
  const layout = layoutOf(props.columns[index]).rows
  const top = layout.tops[row] ?? layout.size
  const bottom = top + (layout.heights[row] ?? 0) + 2 * rowGap.value
  if (top < body.scrollTop) body.scrollTop = top
  else if (bottom > body.scrollTop + body.clientHeight) body.scrollTop = bottom - body.clientHeight
  y.value = new Map(y.value).set(id, body.scrollTop)
  await nextTick()
}
async function restore(id: string, status?: string, handle = false) {
  const preview = pick.value
  const column = preview?.placed && preview.item.id === id
    ? props.columns.find(column => column.id === preview.target.column)
    : props.columns.find(column => column.items.some(item => item.id === id)) ?? props.columns.find(column => column.state === status)
  if (!column) {
    viewport.value?.focus()
    return
  }
  const row = preview?.placed && preview.item.id === id ? preview.target.row : column.items.findIndex(item => item.id === id)
  await reveal(column.id, row)
  const node = columnElement(props.columns.indexOf(column))
  const selector = '[data-card-id="' + CSS.escape(id) + '"] ' + (handle ? '.kanban-card-menu' : '.kanban-card-title')
  const element = node?.querySelector<HTMLElement>(selector)
  if (!element) {
    node?.focus({ preventScroll: true })
    return
  }
  focusItem.value = id
  element.focus({ preventScroll: true })
}
defineExpose({ restore })

function rove(event: KeyboardEvent, columnIndex: number, itemIndex: number) {
  if (!(event.target instanceof HTMLElement) || !event.target.classList.contains('kanban-card-title')) return
  let nextColumn = columnIndex
  let nextItem = itemIndex
  if (event.key === 'ArrowDown') nextItem++
  else if (event.key === 'ArrowUp') nextItem--
  else if (event.key === 'ArrowRight') nextColumn += rtl() ? -1 : 1
  else if (event.key === 'ArrowLeft') nextColumn += rtl() ? 1 : -1
  else return
  const column = props.columns[nextColumn]
  const item = column?.items[Math.min(nextItem, column.items.length - 1)]
  if (!column || !item) return
  event.preventDefault()
  void restore(item.id, column.state)
}

async function request(event: MouseEvent, sourceId: string, itemId: string, targetId: string, offset?: -1 | 1) {
  if (pick.value || moving.value || !canMove(itemId)) return
  const columnIndex = props.columns.findIndex(column => column.id === sourceId)
  const column = props.columns[columnIndex]
  const target = props.columns.find(column => column.id === targetId)
  if (!column || !target) return
  const row = column.items.findIndex(item => item.id === itemId)
  const item = column.items[row]
  const source = columnElement(columnIndex)?.querySelector('[data-card-id="' + CSS.escape(itemId) + '"]')
  if (!source || !item) return
  const targetRow = offset ? Math.max(0, Math.min(row + offset, column.items.length - 1)) : target.items.length
  motion.start(item, { column: column.id, row }, source.getBoundingClientRect(), event.detail === 0)
  motion.setTarget({ column: target.id, row: targetRow })
  await reveal(target.id, targetRow)
  await motion.finish()
}

async function openMenu(event: MouseEvent, column: BoardColumn, item: ItemSummary, index: number) {
  const requestId = ++menuRequest
  const count = column.items.length
  const commands: MenuItem[] = [
    { label: 'Move up', disabled: index === 0, command: () => request(event, column.id, item.id, column.id, -1) },
    { label: 'Move down', disabled: index === count - 1, command: () => request(event, column.id, item.id, column.id, 1) },
  ]
  actions.value = [...commands, { label: 'Checking eligible statuses…', disabled: true }]
  menu.value?.toggle(event)
  try {
    const states = await props.destinations(item)
    if (requestId !== menuRequest) return
    actions.value = [...commands, ...states.map(state => ({
      label: props.context.statusLabels[state] ?? state,
      command: () => {
        const target = props.columns.find(column => column.state === state)
        if (target) void request(event, column.id, item.id, target.id)
      },
    }))]
  } catch (error) {
    if (requestId === menuRequest) actions.value = [...commands, { label: workFailure(error).message, disabled: true }]
  }
}

function pageProblem(column: BoardColumn) {
  const problem = props.paging.get(column.id)
  return problem === undefined || problem === true ? undefined : workFailure(problem).message
}
</script>

<template>
  <Teleport :to="statusHost" :disabled="!statusHost" :defer="true">
    <div v-if="active && mobile && columns.length > 5" class="kanban-window-tools">
      <Select :model-value="activeColumn" :options="jumpOptions"
        option-value="id" option-label="title" aria-label="Jump to status" size="small" @update:model-value="jump" />
    </div>
    <nav v-else-if="active && mobile && columns.length > 1" class="kanban-status-nav" aria-label="Jump to status">
      <Button v-for="column in columns" :key="column.id" :label="column.title"
        :aria-current="activeColumn === column.id ? 'true' : undefined" size="small"
        outlined :severity="activeColumn === column.id ? undefined : 'secondary'" @click="jump(column.id)" />
    </nav>
  </Teleport>
  <section ref="viewport" class="kanban-board-viewport kx-focus-outline"
    :data-moving="!!pick || moving || undefined" :data-compact="compact || undefined"
    aria-label="Workflow board" tabindex="0" @scroll.passive="horizontal" @keydown="motion.keyboard">
    <div class="kanban-board-track" :style="{ width: contentWidth + 'px' }">
      <section v-for="{ column, index, rows, size, slots, count, target } in rendered" :key="column.id"
        v-memo="[column, index, rows, size, slots, count, target, stride, unused, context, placements, compact, writable,
          pendingIds, paging, focusKey(index, rows), ...rows.map(({ item }) => item && person(item)),
          ...rows.map(({ item }) => item && parentOf(item))]"
        class="kanban-column kx-focus-outline"
        :style="{ width: stride - gap + 'px', insetInlineStart: index * stride + 'px' }"
        :data-state="column.state" :data-column-index="index" :data-drop-target="target || undefined"
        :aria-label="column.title" tabindex="-1">
        <header class="kanban-column-head">
          <span class="kanban-column-signal" :data-status-tone="statusTones[column.state] ?? 'secondary'" aria-hidden="true" />
          <h2 :title="column.title">{{ column.title }}</h2>
          <span class="kanban-column-count" :aria-label="count + ' ' + noun.many">{{ count }}</span>
        </header>
        <div v-column-scroll="column.id" class="kanban-column-body" @scroll.passive="scrollRows(column.id, $event)">
          <div class="kanban-row-track" :style="{ height: size + 'px' }">
            <div v-for="{ row, top, shift, item } in rows" :key="item?.id ?? 'drop-slot'" v-measure="item?.id"
              class="kanban-row" :style="{
                insetBlockStart: top + 'px', height: item || !liftBox ? undefined : liftBox.height,
                transform: shift ? 'translateY(' + shift + 'px)' : undefined,
              }"
              @keydown="item && rove($event, index, row)">
              <IssueCard v-if="item" :item="item" :context="context" :placements="placements" :compact="compact"
                :writable="writable" :pending="pendingIds.has(item.id)" :person="person(item)" :parent="parentOf(item)"
                :move-help="instructions"
                :tab-index="cardTabIndex(item, index, row)"
                @open="emit('open', item)" @focus="focusItem = item.id"
                @prefetch="emit('prefetch', item.id)" @cancel-prefetch="emit('cancelPrefetch')"
                @menu="openMenu($event, column, item, row)"
                @pickup="motion.pickup($event, { column: column.id, row }, item)"
                @pointer="motion.begin($event, item)" />
              <div v-else class="kanban-drop-slot" aria-hidden="true" />
            </div>
          </div>
          <div v-if="column.after" class="kanban-column-footer">
            <p v-if="pageProblem(column)" role="alert">{{ pageProblem(column) }}</p>
            <Button :label="pageProblem(column) ? 'Retry' : 'Load more ' + noun.many" text size="small" severity="secondary"
              :loading="paging.get(column.id) === true" @click="emit('more', column)" />
          </div>
          <div v-else-if="unused && writable && !index" class="kanban-column-empty">
            <Button :label="'Create the first ' + noun.one" text size="small" @click="emit('create')">
              <template #icon="{ class: iconClass }"><Icon icon="tabler:plus" :class="iconClass" aria-hidden="true" /></template>
            </Button>
          </div>
          <p v-else-if="!slots" class="kanban-column-empty"><Icon icon="tabler:inbox" aria-hidden="true" /> No {{ noun.many }}</p>
        </div>
      </section>
    </div>
  </section>
  <div v-if="liftBox && liftItem" v-show="!landing" ref="lift" class="kanban-drag-lift" :style="liftBox" inert aria-hidden="true">
    <IssueCard :item="liftItem" :context="context" :placements="[]" :compact="compact"
      :writable="writable" :pending="false" :person="person(liftItem)" :parent="parentOf(liftItem)" :tab-index="-1" />
  </div>
  <span :id="instructions" class="kanban-visually-hidden">Press Space to pick up, use arrow keys to move, and press Space to drop or Escape to cancel.</span>
  <span class="kanban-visually-hidden" role="status">{{ announcement }}</span>
  <Menu ref="menu" :model="actions" popup />
</template>
