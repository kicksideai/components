<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { Icon } from '@iconify/vue'
import KxNotice from '@kickside/ui-kit/KxNotice.vue'
import Button from 'primevue/button'
import DatePicker from 'primevue/datepicker'
import Popover from 'primevue/popover'
import { computed, nextTick, onScopeDispose, ref, shallowRef, useTemplateRef, watch } from 'vue'
import { addDays, daysBetween, formatDay, monthOf, monthWeeks, shiftMonth, today as todayOf } from '../days'
import { entriesOn, isAccessLoss, itemsBetween, overdueItems, problem, undatedItems } from '../model'
import type { Dates, Entry, Schema } from '../types'
import { countItems } from '../work'
import AgendaList from './AgendaList.vue'
import ItemList from './ItemList.vue'
import MonthGrid from './MonthGrid.vue'
import { useDrag } from './useDrag'
import { useItems } from './useItems'
import { useMoves } from './useMoves'

const monthLimit = 1000
const listLimit = 100
const props = defineProps<{ board: string; schema: Schema; dates: Dates; writable: boolean; sequence?: number }>()
const emit = defineEmits<{ open: [id: string]; changed: [sequence?: number]; denied: [problem: unknown] }>()

const root = useTemplateRef<HTMLElement>('root')
const popover = useTemplateRef<InstanceType<typeof Popover>>('popover')
const today = ref(todayOf())
const month = ref(monthOf(today.value))
const side = ref<string>()
const refusal = ref('')
const announcement = ref('')
const dating = shallowRef<Entry>()
const undatedCount = ref<number>()
const narrow = window.matchMedia('(max-width: 640px)')
const phone = ref(narrow.matches)
const listen = new AbortController()
narrow.addEventListener('change', event => { phone.value = event.matches }, { signal: listen.signal })
onScopeDispose(() => listen.abort())

const weeks = computed(() => monthWeeks(month.value))
const monthTitle = computed(() => formatDay(month.value + '-01', { month: 'long', year: 'numeric' }))
const failed = (error: unknown) => { if (isAccessLoss(error)) emit('denied', error) }
const source = { board: () => props.board, schema: () => props.schema, dates: () => props.dates, failed }
const items = useItems({ ...source, limit: monthLimit, where: () => itemsBetween(props.dates, weeks.value[0]![0]!, addDays(weeks.value.at(-1)![6]!, 1)) })
const late = useItems({ ...source, limit: listLimit, where: () => overdueItems(props.dates, today.value) })
const undated = useItems({ ...source, limit: listLimit, where: () => undatedItems(props.schema, props.dates) })
const lateShown = computed(() => phone.value && month.value === monthOf(today.value))

const moves = useMoves({
  board: () => props.board, dates: () => props.dates,
  written: async sequence => {
    emit('changed', sequence)
    await load(sequence)
  },
  refused: (entry, error) => { refusal.value = `“${entry.title}” keeps its date. ${problem(error)}` },
})
const { entries: rows, pending, loaded, cut, error } = items
const { entries: undatedRows, cut: undatedCut } = undated
// A moved item shows on its new day also before the read of that month has it.
const entries = computed(() => {
  const known = new Map(moves.moved().map(entry => [entry.id, entry]))
  for (const entry of rows.value) known.set(entry.id, entry)
  return [...known.values()].map(moves.place)
})
const overdue = computed(() => lateShown.value ? late.entries.value.filter(entry => !moves.moving(entry.id)) : [])
const waiting = computed(() => undatedRows.value.filter(entry => !moves.moving(entry.id)))
const dayEntries = computed(() => side.value && side.value !== 'none' ? entriesOn(entries.value, side.value) : [])

let seen = -1
async function load(sequence = props.sequence) {
  today.value = todayOf()
  if (sequence !== undefined) seen = Math.max(seen, sequence)
  const lists = [items.load(sequence)]
  if (lateShown.value) lists.push(late.load(sequence))
  if (side.value === 'none') lists.push(undated.load(sequence))
  await Promise.all([...lists, countUndated()])
}
async function countUndated() {
  const board = props.board
  try {
    const count = await countItems(board, undatedItems(props.schema, props.dates))
    if (board === props.board) undatedCount.value = count
  } catch (problem) {
    undatedCount.value = undefined
    failed(problem)
  }
}
watch(month, () => {
  if (side.value !== 'none') side.value = undefined
  void items.load(props.sequence)
})
watch(() => props.board, () => {
  items.clear(); late.clear(); undated.clear()
  seen = -1
  side.value = undefined
  void load()
})
watch(() => [props.schema, props.dates], () => void load())
watch(lateShown, shown => { if (shown) void late.load(props.sequence) })
watch(() => props.sequence, sequence => { if (sequence !== undefined && sequence > seen) void load(sequence) })
void load()

const { dragged, target, begin, clicked } = useDrag(root, (entry, day, from) => {
  if (entry.due) shift(entry, daysBetween(from ?? entry.due, day))
  else setDue(entry, day)
})
function shift(entry: Entry, days: number, delay = 0) {
  const due = addDays(entry.due!, days)
  moves.move(entry, { start: addDays(entry.start!, days), due }, delay)
  announce(entry, due)
}
function setDue(entry: Entry, day: string) {
  moves.move(entry, { start: entry.due && entry.start! < entry.due && entry.start! <= day ? entry.start : undefined, due: day })
  announce(entry, day)
}
function announce(entry: Entry, day: string) {
  refusal.value = ''
  announcement.value = `${entry.title}, now due ${formatDay(day, { day: 'numeric', month: 'long' })}`
}
// The keys move an item step by step; one write follows the last step, and the focus follows the item.
async function step(entry: Entry, days: number) {
  shift(entry, days, 400)
  const due = addDays(entry.due!, days)
  if (due < weeks.value[0]![0]! || due > weeks.value.at(-1)![6]!) month.value = monthOf(due)
  await nextTick()
  root.value?.querySelector<HTMLElement>(`[data-item="${CSS.escape(entry.id)}"]`)?.focus()
}
function open(entry: Entry) {
  if (clicked()) emit('open', entry.id)
}
function show(next: string) {
  side.value = side.value === next ? undefined : next
  if (side.value === 'none') void undated.load(props.sequence)
}
function chooseDate(event: Event, entry: Entry) {
  dating.value = entry
  popover.value?.toggle(event)
}
function dateChosen(value: unknown) {
  popover.value?.hide()
  if (dating.value && typeof value === 'string' && value !== dating.value.due) setDue(dating.value, value)
}
</script>

<template>
  <section ref="root" class="calendar" aria-label="Calendar" :data-dragging="dragged ? true : undefined">
    <header class="calendar-bar">
      <Button type="button" text rounded size="small" severity="secondary" aria-label="Previous month" @click="month = shiftMonth(month, -1)"><template #icon><Icon icon="tabler:chevron-left" aria-hidden="true" /></template></Button>
      <Button type="button" text rounded size="small" severity="secondary" aria-label="Next month" @click="month = shiftMonth(month, 1)"><template #icon><Icon icon="tabler:chevron-right" aria-hidden="true" /></template></Button>
      <Button type="button" text size="small" severity="secondary" label="Today" @click="month = monthOf(today)" />
      <h2 aria-live="polite">{{ monthTitle }}</h2>
      <Button type="button" :text="side !== 'none'" size="small" severity="secondary" :aria-pressed="side === 'none'" @click="show('none')">No date<span v-if="undatedCount !== undefined" class="calendar-count">{{ undatedCount }}</span></Button>
    </header>
    <div v-if="refusal || error || cut" class="calendar-notices">
      <KxNotice v-if="refusal" severity="danger" @dismiss="refusal = ''">{{ refusal }}</KxNotice>
      <div v-if="error" class="kx-notice error" role="alert"><span>{{ problem(error) }}</span><Button type="button" label="Retry" size="small" text @click="load()" /></div>
      <p v-if="cut" class="kx-notice" role="status">This month has more items than the calendar can show. It shows the first {{ monthLimit.toLocaleString() }}.</p>
    </div>
    <div class="calendar-body" :data-side="side && !phone || undefined" :aria-busy="pending">
      <MonthGrid v-if="!phone" :weeks="weeks" :month="month" :today="today" :entries="entries" :writable="writable" :target="target" :dragged="dragged?.id" :open="side"
        @open="open" @day="show" @grab="begin" @shift="step" />
      <AgendaList v-else-if="!side && loaded" :weeks="weeks" :month="month" :today="today" :entries="entries" :overdue="overdue" :writable="writable" @open="open" @date="chooseDate" />
      <aside v-if="side" class="calendar-side" :aria-label="side === 'none' ? 'Items without a date' : 'Items of the day'">
        <template v-if="side === 'none'">
          <h3>No date</h3>
          <p v-if="writable && waiting.length" class="calendar-hint">{{ phone ? 'Choose a due date for an item.' : 'Drag an item to its due date.' }}</p>
          <p v-if="!waiting.length && undated.loaded.value" class="calendar-hint">Every open item has a date.</p>
          <ItemList :entries="waiting" :writable="writable" @open="open" @date="chooseDate" @grab="begin" />
          <p v-if="undatedCut" class="calendar-hint">These are the first {{ listLimit }}.</p>
        </template>
        <template v-else>
          <h3>{{ formatDay(side, { weekday: 'long', day: 'numeric', month: 'long' }) }}
            <Button type="button" text rounded size="small" severity="secondary" aria-label="Close the day" @click="side = undefined"><template #icon><Icon icon="tabler:x" aria-hidden="true" /></template></Button></h3>
          <ItemList :entries="dayEntries" :writable="writable" @open="open" @date="chooseDate" @grab="begin" />
        </template>
      </aside>
    </div>
    <p class="calendar-hidden" role="status">{{ announcement }}</p>
    <Popover ref="popover" append-to="self" aria-label="Due date"><DatePicker :model-value="dating?.due ? new Date(dating.due + 'T00:00:00') : null" inline date-format="yy-mm-dd" update-model-type="string" @update:model-value="dateChosen" /></Popover>
  </section>
</template>
