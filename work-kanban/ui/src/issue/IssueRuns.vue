<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import Button from 'primevue/button'
import Tag from 'primevue/tag'
import { computed, ref, watch } from 'vue'
import { exactTime, relativeTime } from './markdown'
import { useCursorPage, workRows } from './cursor'
import { issuePageLimit, issueProblem } from './model'
import { runOutcome, runOutputs, runStop } from './runs'
import type { IssueDetail, Schema, StageRun } from './types'
import type { IssueWork } from './work'

const props = defineProps<{ work: IssueWork; board: string; item: IssueDetail; schema: Schema; sequence?: number }>()
const emit = defineEmits<{ denied: [problem: unknown] }>()
const now = ref(Date.now())
const runs = useCursorPage(async (after?: string) => {
  const page = await props.work.boardRead<{ stage_runs: StageRun[] | Record<string, never>; after?: string }>(props.board,
    'list_stage_runs', { item: { id: props.item.id }, limit: issuePageLimit, after })
  return { rows: workRows(page.stage_runs), after: page.after }
}, row => row.visit + ':' + row.attempt, error => emit('denied', error))
const states = computed(() => new Map(props.schema.processes.flatMap(process => process.states.map(state => [state.id, state.name]))))

watch([() => props.item.id, () => props.sequence], ([id], [previous]) => {
  now.value = Date.now()
  if (id !== previous) runs.reset()
  void runs.load()
}, { immediate: true })
</script>

<template>
  <div class="issue-runs">
    <p v-if="runs.pending.value && !runs.loaded.value" role="status" class="kanban-issue-pending">Loading runs…</p>
    <div v-if="runs.error.value" role="alert">{{ issueProblem(runs.error.value).message }}
      <Button text size="small" label="Retry runs" @click="runs.retry()" />
    </div>
    <p v-else-if="runs.loaded.value && !runs.rows.value.length" class="kanban-rich-empty">No runs yet.</p>
    <ol v-if="runs.rows.value.length" class="issue-stream-list issue-run-list">
      <li v-for="run in runs.rows.value" :key="run.visit + ':' + run.attempt" class="issue-run">
        <div class="issue-run-head">
          <span class="issue-run-title" :title="(states.get(run.state) ?? run.state) + ', attempt ' + run.attempt">
            {{ states.get(run.state) ?? run.state }} · Attempt {{ run.attempt }}
          </span>
          <Tag :value="runOutcome(run).label" :severity="runOutcome(run).severity" />
          <time :datetime="run.finished_at ?? run.started_at" :title="exactTime(run.finished_at ?? run.started_at)">
            {{ relativeTime(run.finished_at ?? run.started_at, now) }}
          </time>
        </div>
        <p v-if="runStop(run, runs.rows.value, item.stopped)" class="issue-run-stopped">{{ runStop(run, runs.rows.value, item.stopped)?.message }}</p>
        <dl v-if="runOutputs(run, schema.fields).length" class="issue-run-outputs">
          <template v-for="output in runOutputs(run, schema.fields)" :key="output.key">
            <dt>{{ output.key }}</dt>
            <dd :title="output.text">
              <a v-if="output.href" :href="output.href" target="_blank" rel="noopener noreferrer">{{ output.text }}</a>
              <template v-else>{{ output.text }}</template>
            </dd>
          </template>
        </dl>
      </li>
    </ol>
    <Button v-if="runs.after.value" text label="Load more runs" size="small" :loading="runs.pending.value" @click="runs.load(true)" />
  </div>
</template>
