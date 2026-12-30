<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { ref, computed } from 'vue'
import { command } from './model'
import { api } from '@wippy-fe/proxy'
import { Inbox, Workflow } from 'lucide-vue-next'
type WorkflowRef = { id: string; kind: 'flow'; version: number }
type Published = { title: string; flow_ref: WorkflowRef }
const props = defineProps<{
  id: string
  title: string
  revision: number
  placement: string
  audience: string
}>()
const workflows = ref<Published[]>([]),
  choice = ref(0),
  loaded = ref(false),
  running = ref(false),
  cadence = ref('1m')
const status = ref(''),
  error = ref(''),
  installed = ref(false),
  inbox = ref(false)
const workflow = computed(() => workflows.value[choice.value])
async function action(fn: () => Promise<void>) {
  if (running.value) return
  running.value = true
  status.value = error.value = ''
  try {
    await fn()
  } catch (e) {
    const failure = (e as { response?: { data?: { error?: { message?: string } } } }).response
    error.value =
      failure?.data?.error?.message ?? 'Operation unavailable. Check installed modules and access.'
  } finally {
    running.value = false
  }
}
async function load() {
  workflows.value = (await api.get<{ items: Published[] }>('/api/v1/workflows/published')).data.items
  loaded.value = true
}
async function connect() {
  if (!workflow.value || installed.value) return
  const boundary = await command<{ seq: number; live: number }>('get', { id: props.id })
  if (boundary.live !== props.revision) {
    error.value = 'Publication changed. Reopen the form.'
    return
  }
  const input = {
    title: props.title + ' → ' + workflow.value.title,
    trigger: {
      v: 2,
      source: 'kickside.forms:submissions',
      config: { form_id: props.id, placement: props.placement, after_seq: String(boundary.seq) },
      schedule: { type: 'ticker', expression: cadence.value },
      backfill: 'all',
    },
    enabled: true,
    sink_port: 'kickside.workflows:run_sink',
    sink_config: { flow_ref: workflow.value.flow_ref },
    transform: { kind: 'none' },
  }
  const result = await api.post<{ id: string }>('/api/v1/automations', {
    type: 'kickside.sync:sync',
    input,
  })
  installed.value = true
  status.value = 'Created automation ' + result.data.id + '. Manage delivery in Automations.'
}
async function send() {
  await api.post('/api/v1/inbox', {
    item_type: 'form_request',
    title: props.title,
    metadata: { form_id: props.id, revision: props.revision, request_id: crypto.randomUUID() },
  })
  inbox.value = true
  status.value = 'Request added to your Inbox.'
}
</script>
<template>
  <div class="box">
    <h2>After submission</h2>
    <p>
      Connect new responses to a published workflow. Each submission includes the receipt, form ID,
      revision, placement and fields grouped by section and row.
    </p>
    <button v-if="!loaded" class="kx-btn kx-btn-ghost" :disabled="running" @click="action(load)">
      <Workflow />Choose workflow
    </button>
    <template v-else-if="workflows.length">
      <label
        >Workflow<select v-model="choice" :disabled="running || installed">
          <option v-for="(flow, i) in workflows" :value="i" :key="flow.flow_ref.id">
            {{ flow.title }} · v{{ flow.flow_ref.version }}
          </option>
        </select></label
      >
      <label
        >Check for new responses<select v-model="cadence" :disabled="running || installed">
          <option value="15s">Every 15 seconds</option>
          <option value="1m">Every minute</option>
          <option value="5m">Every five minutes</option>
          <option value="1h">Hourly</option>
        </select></label
      >
      <p>
        Creates a separate Data Sync. Prior submissions are excluded. Verify the workflow accepts the full
        record and check for existing connections in Automations.
      </p>
      <button class="kx-btn kx-btn-primary" :disabled="running || installed" @click="action(connect)">
        Create automation
      </button>
    </template>
    <p v-else>Publish a workflow first.</p>
    <template v-if="audience !== 'invite'">
      <hr />
      <h3>Workspace request</h3>
      <p>Create a request for this revision. Only accepted responses can resolve it.</p>
      <button class="kx-btn kx-btn-ghost" :disabled="running || inbox" @click="action(send)">
        <Inbox />Add to my Inbox
      </button>
    </template>
    <p v-if="status" role="status">{{ status }}</p>
    <p v-if="error" role="alert">{{ error }}</p>
  </div>
</template>
