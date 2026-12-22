<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { Icon } from '@iconify/vue'
import type { Entry } from '../types'

defineProps<{ entries: Entry[]; writable: boolean; note?: (entry: Entry) => string }>()
defineEmits<{ open: [entry: Entry]; date: [event: Event, entry: Entry]; grab: [event: PointerEvent, entry: Entry] }>()
</script>

<template>
  <ul class="calendar-list">
    <li v-for="entry in entries" :key="entry.id" class="calendar-row" :data-done="entry.done || undefined">
      <button type="button" class="calendar-open" :title="entry.title" @click="$emit('open', entry)" @pointerdown="writable && $emit('grab', $event, entry)">
        <i class="calendar-dot" :data-tone="entry.tone" aria-hidden="true" />
        <span class="calendar-title">{{ entry.title }}</span>
        <small>{{ note?.(entry) ?? entry.status }}</small>
      </button>
      <button v-if="writable" type="button" class="kx-iconbtn lg"
        :aria-label="(entry.due ? 'Change the due date of ' : 'Set a due date for ') + entry.title" @click.stop="$emit('date', $event, entry)">
        <Icon icon="tabler:calendar-plus" aria-hidden="true" />
      </button>
    </li>
  </ul>
</template>
