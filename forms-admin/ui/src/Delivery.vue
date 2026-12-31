<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { nextTick, ref } from 'vue'
import { api, loadByTagName } from '@wippy-fe/proxy'
import KxPanel from '@kickside/ui-kit/KxPanel.vue'
import { useAction, type FormData } from './model'

const props = defineProps<{ record: FormData; title: string }>()
const sync = ref<HTMLElement>(),
  open = ref(false),
  saving = ref(false),
  status = ref(''),
  asked = ref(false)
const { busy, error, run } = useAction()
let setup: HTMLElement | undefined

// The platform's Data Sync setup picks the workflow, or another destination, and the schedule.
const connect = () =>
  run(async () => {
    try {
      await loadByTagName('kickside-sync-create', { timeoutMs: 8000 })
    } catch {
      throw Error('Install Data Sync to send responses on.')
    }
    open.value = true
    await nextTick()
    setup = document.createElement('kickside-sync-create')
    setup.setAttribute(
      'input',
      JSON.stringify({
        title: props.title,
        trigger: {
          v: 2,
          source: 'kickside.forms:submissions',
          config: { form_id: props.record.id },
          schedule: { type: 'ticker', expression: '1m' },
          backfill: 'none',
        },
      }),
    )
    setup.addEventListener('submit-state', (e) => (saving.value = (e as CustomEvent).detail.saving))
    setup.addEventListener('created', () => {
      open.value = false
      status.value = 'Connected. Manage it in Automations.'
    })
    sync.value?.replaceChildren(setup)
  })
let nonce = 0
const submit = () => setup?.setAttribute('submit-nonce', String(++nonce))

const request = () =>
  run(async () => {
    await api.post('/api/v1/inbox', {
      item_type: 'form_request',
      title: props.title,
      metadata: { form_id: props.record.id, revision: props.record.live, request_id: crypto.randomUUID() },
    })
    asked.value = true
    status.value = 'Request added to your Inbox.'
  })
</script>
<template>
  <KxPanel title="After submission">
    <p>Start a workflow for each new response, or send it to another destination.</p>
    <template v-if="open">
      <div ref="sync" class="sync" />
      <div class="line">
        <button class="kx-btn kx-btn-primary" :disabled="saving" @click="submit">Create automation</button>
        <button class="kx-btn kx-btn-ghost" :disabled="saving" @click="open = false">Cancel</button>
      </div>
    </template>
    <div v-else class="line">
      <button class="kx-btn kx-btn-ghost" :disabled="busy" @click="connect">Connect responses</button>
      <button v-if="record.audience !== 'invite'" class="kx-btn kx-btn-ghost" :disabled="busy || asked" @click="request">
        Add to my Inbox
      </button>
    </div>
    <p v-if="status" role="status">{{ status }}</p>
    <p v-if="error" class="kx-notice error" role="alert">{{ error }}</p>
  </KxPanel>
</template>
