<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import EmptyState from '@kickside/ui-kit/EmptyState.vue'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { useEvents, useHostVisibilityRefresh, useProps } from '@wippy-fe/webcomponent-vue'
import Button from 'primevue/button'
import Skeleton from 'primevue/skeleton'
import { computed, shallowRef, watch } from 'vue'
import { calendarDates, isAccessLoss, problem } from '../model'
import type { BoardSchema } from '../types'
import { readSchema } from '../work'
import CalendarPanel from './CalendarPanel.vue'
import type { CalendarEvents, CalendarProps } from './protocol'

const props = useProps<CalendarProps>()
const emit = useEvents<CalendarEvents>()
const schema = shallowRef<BoardSchema>()
const error = shallowRef<unknown>()
const begin = latestRequest()
const setup = computed(() => schema.value && calendarDates(schema.value))

async function loadSchema() {
  const board = props.value.boardId
  const current = begin()
  error.value = undefined
  if (!board) {
    schema.value = undefined
    return
  }
  try {
    const result = await readSchema(board)
    if (current()) schema.value = result
  } catch (failed) {
    if (!current()) return
    error.value = failed
    denied(failed)
  }
}
function denied(failed: unknown) {
  if (isAccessLoss(failed)) emit('error', { message: problem(failed) })
}

// A new schema also reads the items again.
useHostVisibilityRefresh(loadSchema)
watch(() => props.value.boardId, (board, previous) => {
  if (board === previous) return
  schema.value = undefined
  void loadSchema()
})
</script>

<template>
  <div v-if="error" class="calendar-state">
    <div class="kx-notice error" role="alert"><span>{{ problem(error) }}</span><Button type="button" label="Retry" size="small" text @click="loadSchema" /></div>
  </div>
  <div v-else-if="!schema" class="calendar-state" role="status">
    <span class="calendar-hidden">Loading calendar…</span>
    <Skeleton animation="none" height="28px" aria-hidden="true" /><Skeleton animation="none" height="320px" aria-hidden="true" />
  </div>
  <div v-else-if="!setup?.dates" class="calendar-state">
    <EmptyState v-if="setup?.unindexed" icon="tabler:calendar-off" :title="`“${setup.unindexed.title ?? setup.unindexed.code}” cannot be searched yet`"
      hint="A board administrator can turn on searching for this field in the board's settings, or update the board's pack." />
    <EmptyState v-else icon="tabler:calendar-off" title="This board has no due date" hint="A board administrator chooses the date field in the settings of the Calendar plugin." />
  </div>
  <CalendarPanel v-else :board="props.boardId!" :schema="schema.compiled" :dates="setup.dates" :writable="props.canWrite === true" :sequence="props.sequence"
    @open="itemId => emit('issue-open', { itemId })" @changed="seq => emit('board-changed', seq === undefined ? {} : { seq })" @denied="denied" />
</template>
