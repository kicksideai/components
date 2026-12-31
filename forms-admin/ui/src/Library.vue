<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { onBeforeUnmount, ref, watch } from 'vue'
import { on } from '@wippy-fe/proxy'
import { useHostVisibilityRefresh } from '@wippy-fe/webcomponent-vue'
import { Icon } from '@iconify/vue'
import ComponentDeletion from '@kickside/ui-kit/ComponentDeletion.vue'
import KxFormField from '@kickside/ui-kit/KxFormField.vue'
import KxNotice from '@kickside/ui-kit/KxNotice.vue'
import KxPill from '@kickside/ui-kit/KxPill.vue'
import KxSearchField from '@kickside/ui-kit/KxSearchField.vue'
import SettingsSectionHead from '@kickside/ui-kit/SettingsSectionHead.vue'
import { componentMetaEvent } from '@kickside/ui-kit/componentRealtime'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { useComponentDeletion } from '@kickside/ui-kit/useComponentDeletion'
import type { Opened } from './App.vue'
import Pager from './Pager.vue'
import Share from './Share.vue'
import {
  agree,
  command,
  day,
  DELETE,
  META,
  SHARE,
  starter,
  useAction,
  type Definition,
  type FormData,
  type Summary,
} from './model'

const emit = defineEmits<{ open: [form: Opened]; origin: [origin: string] }>()
const PAGE = 50
const templates = [
  { name: 'Blank form', key: 'blank', icon: 'tabler:file-plus' },
  { name: 'Contact us', key: 'contact', icon: 'tabler:mail' },
  { name: 'Property review', key: 'review', icon: 'tabler:building' },
  { name: 'Feedback', key: 'feedback', icon: 'tabler:message' },
]
const contact = { provider: 'kickside.forms:registry_provider', id: 'kickside.forms:contact', revision: '1' }
const forms = ref<Summary[]>([]),
  loaded = ref(false),
  query = ref(''),
  page = ref(0),
  more = ref(false),
  sharing = ref<Summary>(),
  importing = ref(false),
  source = ref({ ...contact })
const { busy, error, run } = useAction()

const begin = latestRequest()
async function list(at = page.value) {
  const current = begin()
  const found = await command<{ forms: Summary[]; origin: string; more: boolean }>('list', {
    offset: at * PAGE,
    search: query.value,
  })
  if (!current()) return
  page.value = at
  more.value = found.more
  forms.value = found.forms
  loaded.value = true
  emit('origin', found.origin)
}
const reload = () => run(() => list())
useHostVisibilityRefresh(reload)
watch(query, (_, __, cleanup) => {
  const timer = window.setTimeout(() => void list(0).catch((e) => (error.value = e.message)), 250)
  cleanup(() => window.clearTimeout(timer))
})
const { acceptDeletion } = useComponentDeletion(forms, (form) => form.id, undefined, reload)
const off = on('@message', (message: unknown) => {
  const event = componentMetaEvent(message, undefined, META)
  if (!event) return
  const form = forms.value.find((item) => item.id === event.component_id)
  // The form that changed last leads the list, so the first page shows it.
  if (!form) return void ('live_revision' in event.meta && !page.value && !query.value && reload())
  const { title, version, live_revision, response_count } = event.meta as Record<string, never>
  Object.assign(form, { title, version, live: live_revision, responses: response_count })
})
onBeforeUnmount(() => off())

const open = (id: string) =>
  run(async () => {
    const record = await command<FormData>('get', { id })
    emit('open', { definition: record.definition, record })
  })
const use = (ref: typeof contact) =>
  run(async () => {
    const { definition } = await command<{ definition: Definition }>('resolve', { ref })
    emit('open', { definition: { ...definition, audience: 'internal' } })
  })
const create = (key: string) => (key === 'contact' ? use(contact) : emit('open', { definition: starter(key) }))
async function remove(form: Summary) {
  if (!(await agree('Delete form', `Delete “${form.title}” with all its responses and files? This can't be undone.`, 'Delete')))
    return
  await run(async () => acceptDeletion(form.id, await command('delete', { id: form.id })))
}
</script>
<template>
  <main class="workspace library" :aria-busy="busy">
    <SettingsSectionHead title="Forms" description="Build a form, publish it and review the responses.">
      <template #actions>
        <button class="kx-btn kx-btn-ghost" :aria-expanded="importing" @click="importing = !importing">
          <Icon icon="tabler:stack-2" aria-hidden="true" />From provider
        </button>
        <button class="kx-btn kx-btn-primary" :disabled="busy" @click="create('blank')">
          <Icon icon="tabler:plus" aria-hidden="true" />New form
        </button>
      </template>
    </SettingsSectionHead>
    <KxNotice v-if="error" severity="danger" @dismiss="error = ''">{{ error }}</KxNotice>
    <form v-if="importing" class="import" @submit.prevent="use(source)">
      <KxFormField label="Provider binding"><input v-model.trim="source.provider" class="kx-textinput" required /></KxFormField>
      <KxFormField label="Definition ID"><input v-model.trim="source.id" class="kx-textinput" required /></KxFormField>
      <KxFormField label="Revision"><input v-model.trim="source.revision" class="kx-textinput" required /></KxFormField>
      <button class="kx-btn kx-btn-primary" :disabled="busy">Use definition</button>
    </form>
    <h2>Start with a template</h2>
    <div class="templates">
      <button v-for="t in templates" :key="t.key" class="tile" :disabled="busy" @click="create(t.key)">
        <Icon :icon="t.icon" aria-hidden="true" /><strong>{{ t.name }}</strong>
      </button>
    </div>
    <div class="line spread">
      <h2>Your forms</h2>
      <KxSearchField v-model="query" class="kx-search-bar" placeholder="Search forms" />
    </div>
    <div class="rows">
      <div v-for="form in forms" :key="form.id" class="row">
        <button class="name" :disabled="busy || !!form.deleting_at" @click="open(form.id)">
          <strong>{{ form.title }}</strong>
          <span class="facts">
            <KxPill :severity="form.live ? 'success' : 'secondary'">{{ form.live ? 'Live · v' + form.live : 'Draft' }}</KxPill>
            <span>{{ form.responses }} {{ form.responses === 1 ? 'response' : 'responses' }}</span>
            <span>Changed {{ day(form.changed) }}</span>
          </span>
        </button>
        <ComponentDeletion v-if="form.deleting_at" :state="form" @retry="remove(form)" />
        <template v-else>
          <button v-if="form.access & SHARE" class="kx-iconbtn lg" title="Share" :aria-label="'Share ' + form.title" @click="sharing = form">
            <Icon icon="tabler:share" aria-hidden="true" />
          </button>
          <button v-if="form.access & DELETE" class="kx-iconbtn lg danger" title="Delete" :aria-label="'Delete ' + form.title" :disabled="busy" @click="remove(form)">
            <Icon icon="tabler:trash" aria-hidden="true" />
          </button>
        </template>
      </div>
      <p v-if="!forms.length">
        {{ !loaded ? 'Loading forms…' : query ? 'No matching forms.' : 'Forms you create or that are shared with you appear here.' }}
      </p>
    </div>
    <Pager label="Forms" :page="page" :busy="busy" :more="more" @change="(n) => run(() => list(n))" />
    <Share v-if="sharing" :id="sharing.id" :key="sharing.id" :title="sharing.title" @close="sharing = undefined" @failed="(m) => { sharing = undefined; error = m }" />
  </main>
</template>
