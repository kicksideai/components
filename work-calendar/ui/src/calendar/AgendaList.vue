<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import { formatDay, monthOf } from '../days'
import type { Entry } from '../types'
import ItemList from './ItemList.vue'

const props = defineProps<{ weeks: string[][]; month: string; today: string; entries: Entry[]; overdue: Entry[]; writable: boolean }>()
defineEmits<{ open: [entry: Entry]; date: [event: Event, entry: Entry] }>()

// Each item stands once, on its first day that is shown. The current month begins today.
const days = computed(() => {
  const first = monthOf(props.today) === props.month ? props.today : props.month + '-01'
  return props.weeks.flat().filter(day => day >= first && monthOf(day) === props.month).flatMap(day => {
    const entries = props.entries.filter(entry => entry.due! >= day && (entry.start! < first ? first : entry.start) === day)
    return entries.length ? [{ day, entries }] : []
  })
})
const short = (day: string) => formatDay(day, { day: 'numeric', month: 'short' })
const late = (entry: Entry) => 'due ' + short(entry.due!)
const until = (entry: Entry) => entry.due! > entry.start! ? 'until ' + short(entry.due!) : entry.status
const heading = (day: string) => (day === props.today ? 'Today, ' : '')
  + formatDay(day, { ...(day === props.today ? {} : { weekday: 'long' }), day: 'numeric', month: 'long' })
</script>

<template>
  <div class="calendar-agenda">
    <template v-if="overdue.length">
      <h3 data-late>Overdue</h3>
      <ItemList :entries="overdue" :writable="writable" :note="late" @open="$emit('open', $event)" @date="(event, entry) => $emit('date', event, entry)" />
    </template>
    <template v-for="{ day, entries: rows } in days" :key="day">
      <h3 :data-today="day === today || undefined">{{ heading(day) }}</h3>
      <ItemList :entries="rows" :writable="writable" :note="until" @open="$emit('open', $event)" @date="(event, entry) => $emit('date', event, entry)" />
    </template>
    <p v-if="!overdue.length && !days.length" class="calendar-hint">Nothing is due.</p>
  </div>
</template>
