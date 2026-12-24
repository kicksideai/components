<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { useNoun } from '../presentation/noun'
import { Icon } from '@iconify/vue'
import Button from 'primevue/button'
import Select from 'primevue/select'
import { ref, watch } from 'vue'
import type { KanbanTab } from '../route'
import type { BoardOption } from '../work/types'

const noun = useNoun()

const props = defineProps<{
  boards: BoardOption[]
  active?: BoardOption
  summary?: string
  tab?: KanbanTab
  tabs: { value: KanbanTab, label: string }[]
  panel: string
  hasMore: boolean
  paging: boolean
  pageError?: string
  issueOpen: boolean
  compact: boolean
  refreshing: boolean
}>()
const emit = defineEmits<{
  select: [board: string], loadMore: [], create: [], copy: [kind: 'board' | 'issue'], tab: [tab: KanbanTab],
  density: [], refresh: [],
}>()
const picker = ref<InstanceType<typeof Select>>()
const showRefresh = ref(false)
watch(() => props.refreshing, (refreshing, _, cleanup) => {
  showRefresh.value = false
  if (!refreshing) return
  const timer = setTimeout(() => { showRefresh.value = true }, 200)
  cleanup(() => clearTimeout(timer))
}, { immediate: true })
const pickerParts = {
  label: { class: 'kanban-picker-title' },
  pcFilter: { root: { 'aria-label': 'Search boards' } },
  overlay: { class: 'kanban-picker-overlay' },
  listContainer: { class: 'kanban-picker-list' },
}

function create() {
  picker.value?.hide()
  emit('create')
}
function copy(kind: 'board' | 'issue') {
  picker.value?.hide()
  emit('copy', kind)
}

function changeTab(value: string) {
  if (props.tabs.some(tab => tab.value === value)) emit('tab', value)
}

function onTabKeydown(event: KeyboardEvent, index: number) {
  if (!props.tabs.length) return
  let next = -1
  if (event.key === 'ArrowRight') next = (index + 1) % props.tabs.length
  else if (event.key === 'ArrowLeft') next = (index - 1 + props.tabs.length) % props.tabs.length
  else if (event.key === 'Home') next = 0
  else if (event.key === 'End') next = props.tabs.length - 1
  if (next < 0) return
  event.preventDefault()
  changeTab(props.tabs[next].value)
  const list = (event.currentTarget as HTMLElement | null)?.parentElement
  const buttons = list?.querySelectorAll<HTMLButtonElement>('[role="tab"]')
  buttons?.[next]?.focus()
}
</script>

<template>
  <div class="kanban-chrome">
    <header class="kx-head kanban-head">
      <div class="kx-head-icon"><Icon icon="tabler:layout-kanban" aria-hidden="true" /></div>
      <div class="kx-head-text">
        <h1 class="kanban-visually-hidden">Kanban</h1>
        <Select
          ref="picker" append-to="self" class="kanban-board-picker" filter
          :pt="pickerParts" filter-placeholder="Search boards"
          :model-value="active?.board_id" :options="boards" option-label="title" option-value="board_id"
          placeholder="Select a board" aria-label="Board switcher" :title="active?.title"
          empty-message="No boards" empty-filter-message="No matching boards on loaded pages"
          @update:model-value="value => typeof value === 'string' && emit('select', value)"
        >
          <template #dropdownicon><Icon icon="tabler:selector" aria-hidden="true" /></template>
          <template #footer>
            <div class="kanban-board-picker-actions">
              <small v-if="pageError" role="alert">{{ pageError }}</small>
              <Button
                v-if="hasMore" type="button" size="small" text :loading="paging"
                :label="pageError ? 'Retry loading boards' : 'Load more boards'" @click.stop="emit('loadMore')"
              />
              <Button type="button" size="small" text label="New board" @click.stop="create">
                <template #icon><Icon icon="tabler:plus" aria-hidden="true" /></template>
              </Button>
              <Button v-if="active" type="button" size="small" text severity="secondary" label="Copy board link" @click.stop="copy('board')">
                <template #icon><Icon icon="tabler:link" aria-hidden="true" /></template>
              </Button>
              <Button v-if="issueOpen" type="button" size="small" text severity="secondary" :label="'Copy ' + noun.one + ' link'" @click.stop="copy('issue')">
                <template #icon><Icon icon="tabler:link" aria-hidden="true" /></template>
              </Button>
            </div>
          </template>
        </Select>
        <p v-if="summary" class="kx-head-sub" :title="summary">{{ summary }}</p>
      </div>
      <div
        v-if="active || refreshing"
        class="kanban-tabs"
        role="tablist"
        aria-label="Work views"
      >
        <button
          v-for="(item, index) in props.tabs"
          :key="item.value"
          type="button"
          role="tab"
          class="kanban-tab"
          :class="{ active: tab === item.value }"
          :aria-selected="tab === item.value"
          :aria-controls="panel"
          :tabindex="tab === item.value ? 0 : -1"
          @click="changeTab(item.value)"
          @keydown="onTabKeydown($event, index)"
        >{{ item.label }}</button>
      </div>
      <div class="kx-head-actions kanban-actions">
        <Button v-if="active && tab === 'board'" class="kanban-icon-action" type="button" text severity="secondary"
          aria-label="Compact card density" :aria-pressed="compact" :title="compact ? 'Show standard cards' : 'Show compact cards'"
          @click="emit('density')">
          <template #icon="{ class: iconClass }">
            <Icon :icon="compact ? 'tabler:layout-list' : 'tabler:layout-rows'" :class="iconClass" aria-hidden="true" />
          </template>
        </Button>
        <slot name="open-key" />
        <slot name="filters" />
        <Button v-if="active" type="button" text severity="secondary" class="kanban-icon-action"
          aria-label="Refresh issues" title="Refresh issues" :loading="showRefresh" :disabled="refreshing" @click="emit('refresh')">
          <template #icon="{ class: iconClass }"><Icon icon="tabler:refresh" :class="iconClass" aria-hidden="true" /></template>
        </Button>
        <div class="kanban-head-create"><slot name="create-issue" /></div>
      </div>
    </header>
  </div>
</template>
