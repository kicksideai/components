<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { useNoun } from '../presentation/noun'
import { Icon } from '@iconify/vue'
import Button from 'primevue/button'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
import Menu from 'primevue/menu'
import type { MenuItem } from 'primevue/menuitem'
import { computed, onDeactivated, ref, shallowRef } from 'vue'
import { principalRef, statusSeverity, type PresentationContext } from '../presentation/context'
import IssueAssignee from '../presentation/IssueAssignee.vue'
import IssuePriority from '../presentation/IssuePriority.vue'
import IssueStatus from '../presentation/IssueStatus.vue'
import IssueType from '../presentation/IssueType.vue'
import { titleOf, type ItemSummary, type QueryPage } from '../presentation/query'
import { cellText, tableColumns } from './columns'

const noun = useNoun()

const props = defineProps<{
  page: QueryPage
  pageIndex: number
  label: string
  columns?: readonly string[]
  context: PresentationContext
  writable: boolean
  canEdit: boolean
  fetching: boolean
  pendingIds: ReadonlySet<string>
  person: (item: ItemSummary, field: string) => string | undefined
}>()
const columns = computed(() => tableColumns(props.columns, props.context.fields, noun.value.One))
// Titles start on one line: every key takes the width of the longest key on the page.
const keyWidth = computed(() => Math.max(0, ...props.page.items.map(item => item.key.length)) + 'ch')
const emit = defineEmits<{
  open: [item: ItemSummary], page: [direction: -1 | 1], edit: [item: ItemSummary],
}>()
const menu = ref<InstanceType<typeof Menu>>()
const actions = shallowRef<MenuItem[]>([])
const viewport = ref<HTMLElement>()
onDeactivated(() => menu.value?.hide())

function status(item: ItemSummary) {
  return typeof item.state === 'string' ? item.state : Object.values(item.state).join(', ')
}
function actionMenu(event: MouseEvent, item: ItemSummary) {
  actions.value = [{ label: 'Edit fields', command: () => emit('edit', item) }]
  menu.value?.toggle(event)
}
function restore(item: string) {
  const button = viewport.value?.querySelector<HTMLElement>('[data-backlog-id="' + CSS.escape(item) + '"] button')
  if (button) button.focus()
  else viewport.value?.focus()
}
defineExpose({ restore })
function cellClass(kind: string) {
  return kind === 'issue' ? 'kanban-backlog-issue-cell' : kind === 'status' ? 'kanban-backlog-status' : 'kanban-backlog-secondary'
}
</script>

<template>
  <section ref="viewport" class="kanban-backlog kx-focus-outline" :aria-label="label" tabindex="-1" :aria-busy="fetching">
    <DataTable :value="page.items" data-key="id" size="small" class="kanban-backlog-table" :style="{ '--kanban-key-width': keyWidth }"
      :pt="{ table: { 'aria-label': label + ' ' + noun.many } }">
      <template #empty><slot name="empty">No {{ noun.many }} in the backlog.</slot></template>
      <Column v-for="column in columns" :key="column.code" :header="column.header"
        :header-class="cellClass(column.kind)" :body-class="cellClass(column.kind)">
        <template #body="{ data }">
          <div v-if="column.kind === 'issue'" class="kanban-backlog-issue" :data-backlog-id="data.id">
            <IssueType :type="data.type" :label="context.typeLabels[data.type]" />
            <button type="button" class="kanban-backlog-title kx-focus-outline"
              :aria-label="data.key + ' ' + titleOf(data)" :title="titleOf(data)" @click="emit('open', data)">
              <span class="kanban-backlog-key">{{ data.key }}</span>
              <span class="kanban-backlog-summary" dir="auto">{{ titleOf(data) }}</span>
            </button>
          </div>
          <IssueStatus v-else-if="column.kind === 'status'" :label="context.statusLabels[status(data)] ?? status(data)"
            :tone="statusSeverity(context.statuses.find(state => state.id === status(data)))" />
          <IssuePriority v-else-if="column.kind === 'priority' && typeof data.values[column.code] === 'string'"
            :priority="data.values[column.code]" :label="context.priorityLabels[data.values[column.code]]" text />
          <IssueAssignee v-else-if="column.kind === 'principal' && principalRef(data.values[column.code])"
            :id="principalRef(data.values[column.code])!.id" :name="person(data, column.code)" text />
          <span v-else-if="column.kind === 'number' && typeof data.values[column.code] === 'number'"
            class="kanban-points">{{ data.values[column.code] }}</span>
          <span v-else-if="cellText(column, data.values[column.code])" class="kanban-backlog-text"
            :title="cellText(column, data.values[column.code])">{{ cellText(column, data.values[column.code]) }}</span>
          <span v-else class="kanban-empty-value">—</span>
        </template>
      </Column>
      <Column v-if="writable && canEdit" header-class="kanban-backlog-actions" body-class="kanban-backlog-actions">
        <template #header><span class="kanban-visually-hidden">Actions</span></template>
        <template #body="{ data }">
          <Button :aria-label="'Actions for ' + data.key" text size="small" severity="secondary"
            :disabled="pendingIds.has(data.id)" @click="actionMenu($event, data)">
            <template #icon><Icon icon="tabler:dots" /></template>
          </Button>
        </template>
      </Column>
    </DataTable>
    <div v-if="page.after || pageIndex" class="kanban-backlog-pager">
      <Button label="Previous" text size="small" severity="secondary" :disabled="!pageIndex || fetching" @click="emit('page', -1)" />
      <span aria-current="page">Page {{ pageIndex + 1 }}</span>
      <Button label="Next" text size="small" severity="secondary" :disabled="!page.after || fetching" @click="emit('page', 1)" />
    </div>
    <Menu ref="menu" :model="actions" popup />
  </section>
</template>
