<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { useNoun } from '../presentation/noun'
import Button from 'primevue/button'
import Select from 'primevue/select'
import { computed, onMounted, ref, useId, watch } from 'vue'
import { useCursorPage } from './cursor'
import { linkOperation, relationChoices, type LinkRow } from './links'
import { issuePageLimit, issueProblem, title } from './model'
import type { Issue, Operation, QueryCursor, Schema } from './types'
import { queryIssues, readIssueByKey, type IssueWork } from './work'

const noun = useNoun()

const props = defineProps<{
  work: IssueWork; board: string; schema: Schema; item: string; linked: readonly LinkRow[]; locked: boolean; relation?: string
}>()
const emit = defineEmits<{ link: [operation: Operation]; cancel: [] }>()
const id = useId()
const choices = computed(() => relationChoices(props.schema))
const relationId = ref(props.relation ?? choices.value[0]?.id)
const relation = computed(() => choices.value.find(choice => choice.id === relationId.value))
const other = ref<string>()
const issues = useCursorPage((after?: QueryCursor) => queryIssues(props.work, props.board, {
  order: [{ field: 'rank', dir: 'asc' }], limit: issuePageLimit, after,
}), row => row.id)
const found = ref<Issue>()
const options = computed(() => {
  const held = new Set(props.linked.filter(row => row.type === relation.value?.type && row.outward === relation.value.outward).map(row => row.item))
  const rows = found.value && !issues.rows.value.some(row => row.id === found.value!.id) ? [found.value, ...issues.rows.value] : issues.rows.value
  return rows.filter(row => row.id !== props.item && !held.has(row.id)).map(row => ({ id: row.id, label: row.key + ' ' + title(row) }))
})
watch(options, rows => { if (other.value && !rows.some(row => row.id === other.value)) other.value = undefined })
onMounted(() => { void issues.load() })
// A typed key finds an issue that is not on the loaded pages.
async function find(value: string) {
  const key = value.trim().toUpperCase()
  if (!/^[A-Z][A-Z0-9]*-\d+$/.test(key) || issues.rows.value.some(row => row.key === key)) return
  found.value = await readIssueByKey(props.work, props.board, key).then(detail => detail.item, () => undefined)
}
function submit() {
  if (relation.value && other.value && !props.locked) emit('link', linkOperation(props.item, relation.value, other.value))
}
</script>

<template>
  <form class="issue-link-form" :aria-label="'Link ' + noun.a" @submit.prevent="submit">
    <Select v-model="relationId" :input-id="id + '-relation'" aria-label="Relationship" :options="choices" option-label="label" option-value="id"
      size="small" :disabled="locked" class="issue-field-select" />
    <Select v-model="other" :input-id="id + '-issue'" :aria-label="noun.One" :options="options" option-label="label" option-value="id" filter
      size="small" :placeholder="'Choose ' + noun.a" filter-placeholder="Title or key" :loading="issues.pending.value" :disabled="locked"
      class="issue-field-select" :empty-message="'No other ' + noun.many" empty-filter-message="No match. Type a full key to find any other."
      @filter="find($event.value)">
      <template v-if="issues.after.value || issues.error.value" #footer>
        <Button type="button" size="small" text :loading="issues.pending.value"
          :label="issues.error.value ? issueProblem(issues.error.value).message + ' Retry' : 'Load more ' + noun.many"
          @click.stop="issues.error.value ? issues.retry() : issues.load(true)" />
      </template>
    </Select>
    <div class="issue-link-actions">
      <Button type="button" label="Cancel" size="small" text severity="secondary" :disabled="locked" @click="emit('cancel')" />
      <Button type="submit" label="Link" size="small" :disabled="locked || !other || !relation" />
    </div>
  </form>
</template>
