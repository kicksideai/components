<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import Disclosure from '@kickside/ui-kit/Disclosure.vue'
import { computed, ref, useId, watch } from 'vue'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import Textarea from 'primevue/textarea'
import AdminError from '../shared/AdminError.vue'
import { presentError } from '../shared/transport'
import { ensureTag } from './mount'
import { pim } from '../api'
import type { CatalogIdentityPatch, CatalogIdentityResult, CatalogRow, UIApp } from '../types'

const props = defineProps<{
  catalogId: string
  catalog?: CatalogRow
  uiApps?: UIApp[]
  editable: boolean
}>()

const emit = defineEmits<{
  saved: [updated: CatalogIdentityResult]
  'dirty-change': [dirty: boolean]
}>()

const appearanceOpen = ref(false)
const title = ref('')
const description = ref('')
const icon = ref('')
const app = ref('')
const iconReady = ref(false)
const busy = ref(false)
const error = ref<ReturnType<typeof presentError>>()
const message = ref('')

const nameId = useId()
const appId = useId()
const original = ref({ title: '', description: '', icon: '', app: '' })

const catalogDetails = computed(() => ({
  title: props.catalog?.title ?? '',
  description: props.catalog?.description ?? '',
  icon: props.catalog?.icon ?? '',
  app: props.catalog?.ui_app ?? '',
}))

const appChoices = computed(() => [
  { id: '', title: 'Default Products UI' },
  ...(props.uiApps ?? []).map(choice => ({ id: choice.id, title: choice.title })),
  ...(props.catalog?.ui_app && !props.uiApps?.some(choice => choice.id === props.catalog?.ui_app)
    ? [{ id: props.catalog.ui_app, title: props.uiApps ? 'Unavailable app' : 'Configured catalog app', disabled: true }]
    : []),
])

const appLabel = computed(() => appChoices.value.find(choice => choice.id === app.value)?.title)
const canChooseApp = computed(() => !!props.uiApps?.length || !!props.catalog?.ui_app)

function reset() {
  original.value = catalogDetails.value
  title.value = catalogDetails.value.title
  description.value = catalogDetails.value.description
  icon.value = catalogDetails.value.icon
  app.value = catalogDetails.value.app
}

function loadIconPicker() {
  void ensureTag('wc-icon-picker').then(ready => { iconReady.value = ready })
}

const changes = computed<CatalogIdentityPatch>(() => {
  const patch: CatalogIdentityPatch = {}
  if (title.value.trim() !== original.value.title) patch.title = title.value.trim()
  if (description.value.trim() !== original.value.description) patch.description = description.value.trim()
  if (icon.value.trim() !== original.value.icon) patch.icon = icon.value.trim()
  if (app.value !== original.value.app) patch.ui_app = app.value
  return patch
})

const dirty = computed(() => Object.keys(changes.value).length > 0)

watch(catalogDetails, () => {
  if (!dirty.value) reset()
}, { immediate: true })

watch(() => props.catalogId, () => {
  error.value = undefined
  message.value = ''
  reset()
})

watch(appearanceOpen, open => {
  if (open) loadIconPicker()
})

watch(() => props.editable, allowed => {
  if (!allowed) cancel()
})

watch(dirty, value => emit('dirty-change', value), { immediate: true })

function cancel() {
  error.value = undefined
  message.value = ''
  reset()
}

async function save() {
  if (!props.editable || busy.value || !title.value.trim()) return
  const patch = changes.value
  if (!Object.keys(patch).length) {
    message.value = 'Nothing changed.'
    return
  }
  busy.value = true
  error.value = undefined
  message.value = ''
  try {
    const result = await pim.updateCatalogSettings(props.catalogId, patch)
    title.value = result.title ?? title.value.trim()
    description.value = result.description ?? ''
    icon.value = result.icon ?? ''
    app.value = result.ui_app ?? ''
    original.value = { title: title.value, description: description.value, icon: icon.value, app: app.value }
    message.value = 'Catalog details saved.'
    emit('saved', result)
  } catch (e) {
    error.value = presentError(e, 'Could not save catalog details.')
  } finally {
    busy.value = false
  }
}
</script>
<template>
  <form class="pim-catalog-identity form" aria-label="Edit catalog details" @submit.prevent="save">
    <div class="pim-identity-row">
      <label :for="nameId" class="pim-identity-main">
        <span class="pim-identity-title">Catalog name</span>
      </label>
      <InputText :id="nameId" v-model="title" required :disabled="busy || !editable" />
    </div>
    <div class="pim-identity-row">
      <div class="pim-identity-main">
        <h3 class="pim-identity-title" :id="appId">Catalog app</h3>
        <p class="muted small">Opens this catalog from KickSide navigation.</p>
      </div>
      <Select
        v-model="app"
        :aria-labelledby="appId"
        :options="appChoices"
        :placeholder="appLabel"
        optionLabel="title"
        optionValue="id"
        optionDisabled="disabled"
        appendTo="self"
        :disabled="busy || !editable || !canChooseApp"
      />
    </div>
    <Disclosure v-model:open="appearanceOpen" class="pim-identity-appearance" label="Catalog description and icon">
      <div v-if="appearanceOpen" class="pim-identity-grid">
        <label class="pim-stack tight">
          <span class="small muted">Description</span>
          <Textarea v-model="description" rows="2" :disabled="busy || !editable" placeholder="What products does this catalog hold?" />
        </label>
        <div class="pim-stack tight">
          <span class="small muted">Catalog icon</span>
          <wc-icon-picker
            v-if="iconReady"
            :value="icon"
            fallback="tabler:packages"
            :inert="busy || !editable || undefined"
            @select="icon = ($event as CustomEvent<string>).detail"
          />
          <p v-else class="muted small">The icon picker is unavailable.</p>
        </div>
      </div>
    </Disclosure>
    <div v-if="dirty || error || message" class="pim-identity-footer">
      <AdminError v-if="error" :error="error" />
      <p v-else-if="message && !dirty" class="muted small" role="status">{{ message }}</p>
      <div v-if="dirty" class="pim-identity-actions">
        <Button label="Save catalog details" type="submit" size="small" :disabled="!title.trim() || busy || !editable" :loading="busy" />
        <Button label="Cancel" type="button" severity="secondary" text size="small" :disabled="busy" @click="cancel" />
      </div>
    </div>
  </form>
</template>
