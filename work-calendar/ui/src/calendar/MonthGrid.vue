<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import { formatDay, monthOf } from '../days'
import { weekBars } from '../model'
import type { Entry } from '../types'

const rows = 3
const props = defineProps<{ weeks: string[][]; month: string; today: string; entries: Entry[]; writable: boolean; target?: string; dragged?: string; open?: string }>()
const emit = defineEmits<{ open: [entry: Entry]; day: [day: string]; grab: [event: PointerEvent, entry: Entry]; shift: [entry: Entry, days: number] }>()

const steps: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }
const laid = computed(() => props.weeks.map(week => ({ week, ...weekBars(props.entries, week, rows) })))

function key(event: KeyboardEvent, entry: Entry) {
  const step = steps[event.key]
  if (!props.writable || !event.shiftKey || !step) return
  event.preventDefault()
  emit('shift', entry, step)
}

function label(entry: Entry) {
  const day = (value: string) => formatDay(value, { day: 'numeric', month: 'long' })
  const span = entry.start === entry.due ? day(entry.due!) : `${day(entry.start!)} to ${day(entry.due!)}`
  return `${entry.title}, ${entry.status}, ${span}`
}
</script>

<template>
  <div class="calendar-grid">
    <div class="calendar-week" aria-hidden="true">
      <span v-for="day in weeks[0]" :key="day" class="calendar-weekday">{{ formatDay(day, { weekday: 'short' }) }}</span>
    </div>
    <div v-for="{ week, bars, more } in laid" :key="week[0]" class="calendar-week" role="group" :aria-label="'Week of ' + formatDay(week[0]!, { day: 'numeric', month: 'long' })">
      <div v-for="(day, index) in week" :key="day" class="calendar-day" :data-day="day" :style="{ gridColumn: index + 1 }"
        :data-out="monthOf(day) !== month || undefined" :data-today="day === today || undefined" :data-target="(day === target || day === open) || undefined">
        <time :datetime="day" :aria-current="day === today ? 'date' : undefined">{{ Number(day.slice(8)) }}</time>
      </div>
      <button v-for="bar in bars" :key="bar.entry.id" type="button" class="calendar-item" :data-item="bar.entry.id"
        :data-done="bar.entry.done || undefined" :data-continues="bar.continues || undefined" :data-extends="bar.extends || undefined"
        :data-dragged="bar.entry.id === dragged || undefined" :data-writable="writable || undefined"
        :style="{ gridColumn: bar.column + ' / span ' + bar.span, gridRow: bar.row + 2 }" :title="bar.entry.title" :aria-label="label(bar.entry)"
        :aria-keyshortcuts="writable ? 'Shift+ArrowLeft Shift+ArrowRight Shift+ArrowUp Shift+ArrowDown' : undefined"
        @click="$emit('open', bar.entry)" @pointerdown="writable && $emit('grab', $event, bar.entry)" @keydown="key($event, bar.entry)">
        <i class="calendar-dot" :data-tone="bar.entry.tone" aria-hidden="true" /><span class="calendar-title">{{ bar.entry.title }}</span>
      </button>
      <button v-for="[day, count] in more" :key="day" type="button" class="calendar-more" :style="{ gridColumn: week.indexOf(day) + 1, gridRow: rows + 2 }"
        :aria-label="`${count} more on ${formatDay(day, { day: 'numeric', month: 'long' })}`" @click="$emit('day', day)">{{ count }} more</button>
    </div>
  </div>
</template>
