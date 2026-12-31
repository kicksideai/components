<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useHostVisibilityRefresh } from '@wippy-fe/webcomponent-vue'
import { Icon } from '@iconify/vue'
import KxNotice from '@kickside/ui-kit/KxNotice.vue'
import KxTabs from '@kickside/ui-kit/KxTabs.vue'
import { subscribeComponentMeta } from '@kickside/ui-kit/componentRealtime'
import type { Opened } from './App.vue'
import Design from './Design.vue'
import Preview from './Preview.vue'
import Publish from './Publish.vue'
import Responses from './Responses.vue'
import { agree, command, copyOf, EDIT, META, useAction, type Definition, type FormData } from './model'

const props = defineProps<{ opened: Opened; origin: string }>()
const emit = defineEmits<{ close: []; dirty: [dirty: boolean] }>()
// A new form keeps this id, so a save that is sent again reaches the same form.
const id = props.opened.record?.id ?? crypto.randomUUID()
const doc = ref<Definition>(copyOf(props.opened.definition)),
  record = ref<FormData | undefined>(props.opened.record),
  baseline = ref(JSON.stringify(doc.value)),
  notice = ref(''),
  latest = ref<{ version: number; responses?: number }>({ version: record.value?.version ?? 0 })
const { busy, error, run } = useAction()

const editable = !record.value || (record.value.access & EDIT) !== 0
const tabs = ['Design', 'Preview', 'Publish', 'Responses']
  .filter((name) => editable || name === 'Preview' || name === 'Responses')
  .map((name) => ({ id: name, label: name }))
const tab = ref(tabs[0]!.id)

// A control may keep what a person types until it reports a change or loses the focus.
const typing = ref(false)
const dirty = computed(() => typing.value || baseline.value !== JSON.stringify(doc.value))
watch(dirty, (value) => emit('dirty', value), { flush: 'sync' })
watch(dirty, (value) => value && (notice.value = ''))
const status = computed(() => {
  if (!record.value) return dirty.value ? 'Not saved yet' : 'New form'
  if (dirty.value) return 'Unsaved changes'
  if (notice.value) return notice.value
  const { live, version } = record.value
  return live === version ? 'Published' : live ? `Draft, revision ${live} is live` : 'Draft'
})
const stale = computed(() => !busy.value && latest.value.version > (record.value?.version ?? 0))
const off = subscribeComponentMeta(
  id,
  ({ meta }) => (latest.value = { version: Number(meta.version), responses: Number(meta.response_count) }),
  META,
)

const pages = ref({ revisions: 0, invitations: 0 })
const read = (at = pages.value) =>
  command<FormData>('get', { id, revisionsOffset: at.revisions * 50, invitesOffset: at.invitations * 50 })
async function refresh(at = pages.value) {
  const found = await read(at)
  latest.value.version = found.version
  if (found.version !== record.value?.version) return
  pages.value = at
  record.value = found
}
// Notifications that arrive while the page is hidden are lost, so the version is read again.
let shown = false
useHostVisibilityRefresh(async () => {
  if (shown && record.value) await run(refresh)
  shown = true
})

async function store(action: 'save' | 'publish' | 'withdraw', done: (version: number) => string) {
  const definition = copyOf(doc.value),
    before = record.value
  const { version } = await command<{ version: number }>(action, { id, version: before?.version ?? 0, definition })
  baseline.value = JSON.stringify(definition)
  record.value = {
    ...(before ?? { id, access: 15, audience: 'internal', revisions: [], invitations: [] }),
    definition,
    version,
    live: action === 'publish' ? version : action === 'withdraw' ? 0 : (before?.live ?? 0),
  }
  notice.value = done(version)
  await refresh({ revisions: 0, invitations: 0 })
}
const save = () => run(() => store('save', () => 'Draft saved'))
const publish = () => run(() => store('publish', (version) => 'Published revision ' + version))
const withdraw = () => run(() => store('withdraw', () => 'Publication withdrawn'))

const discard = () => agree('Discard unsaved changes?', 'Your edits will be lost.', 'Discard', 'Keep editing')
async function close() {
  if (dirty.value && !(await discard())) return
  emit('dirty', false)
  emit('close')
}
const reopen = () =>
  run(async () => {
    if (dirty.value && !(await discard())) return
    const found = await read()
    record.value = found
    doc.value = copyOf(found.definition)
    baseline.value = JSON.stringify(doc.value)
  })
const reuse = (revision: number) =>
  run(async () => {
    if (
      dirty.value &&
      !(await agree('Replace your draft?', `Revision ${revision} replaces your unsaved edits.`, 'Use revision', 'Keep editing'))
    )
      return
    const { definition } = await command<{ definition: Definition }>('resolve', {
      ref: { provider: 'kickside.forms:database_provider', id, revision: String(revision) },
    })
    doc.value = definition
    tab.value = 'Design'
  })
function shortcut(e: KeyboardEvent) {
  if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 's' || !editable) return
  e.preventDefault()
  // A text control reports its change when it loses the focus.
  const control = e.target as HTMLElement
  control.blur()
  control.focus({ preventScroll: true })
  if (dirty.value || !record.value) void save()
}
onBeforeUnmount(() => off?.())
</script>
<template>
  <div class="workspace" :data-form-id="id" :aria-busy="busy" @keydown="shortcut">
    <header class="top">
      <button class="kx-iconbtn lg" aria-label="Back to forms" :disabled="busy" @click="close">
        <Icon icon="tabler:arrow-left" aria-hidden="true" />
      </button>
      <div class="who">
        <h1 :title="doc.title">{{ doc.title || 'Untitled form' }}</h1>
        <small role="status">{{ status }}</small>
      </div>
      <button
        v-if="editable"
        class="kx-btn kx-btn-ghost"
        aria-keyshortcuts="Control+S Meta+S"
        :disabled="busy || (!dirty && !!record)"
        @click="save"
      >
        Save draft
      </button>
    </header>
    <nav class="tabs"><KxTabs :tabs="tabs" :active="tab" @select="(name) => (tab = name)" /></nav>
    <KxNotice v-if="error" severity="danger" @dismiss="error = ''">{{ error }}</KxNotice>
    <p v-if="stale" class="kx-notice info" role="status">
      <span class="kx-notice-text">Another editor changed this form. Your draft is unchanged.</span>
      <button class="kx-btn kx-btn-ghost sm" @click="reopen">Reopen</button>
    </p>
    <Design
      v-if="editable"
      v-show="tab === 'Design'"
      v-model="doc"
      @refused="(m) => (error = m)"
      @input="typing = true"
      @change="typing = false"
      @focusout="typing = false"
    />
    <Preview v-if="tab === 'Preview'" :definition="doc" @failed="(m) => (error = m)" />
    <Publish
      v-else-if="tab === 'Publish'"
      v-model="doc"
      :record="record"
      :origin="origin"
      :dirty="dirty"
      :busy="busy"
      :pages="pages"
      :run="run"
      @publish="publish"
      @withdraw="withdraw"
      @reuse="reuse"
      @page="(at) => run(() => refresh(at))"
    />
    <Responses
      v-else-if="tab === 'Responses'"
      :id="id"
      :key="record?.live"
      :saved="!!record"
      :editable="editable"
      :received="latest.responses"
    />
  </div>
</template>
