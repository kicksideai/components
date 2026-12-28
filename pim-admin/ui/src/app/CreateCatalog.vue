<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { Icon } from '@iconify/vue'
import { computed, ref, useId, watch } from 'vue'
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Select from 'primevue/select'
import SelectButton from 'primevue/selectbutton'
import ToggleSwitch from 'primevue/toggleswitch'
import AdminError from '../shared/AdminError.vue'
import { requestGeneration } from '../shared/requests'
import { presentError } from '../shared/transport'
import NativeDialog from '../shared/NativeDialog.vue'
import { pim } from '../api'
import type { Pack, UIApp } from '../types'

const props = defineProps<{ visible: boolean }>()
const emit = defineEmits<{ close: []; created: [id: string] }>()

const title = ref('')
const selectedPack = ref('')
const selectedApp = ref('')
const starter = ref(true)
const error = ref<ReturnType<typeof presentError>>()
const discoveryError = ref<ReturnType<typeof presentError>>()
const busy = ref(false)
const loadingPacks = ref(false)
const packs = ref<Pack[]>([])
const uiApps = ref<UIApp[]>([])

const titleId = useId()
const appId = useId()
const discoveryReads = requestGeneration()
let idempotencyKey = ''
let attempted = ''

function freshKey(): string {
  const words = crypto.getRandomValues(new Uint32Array(4))
  return Array.from(words, word => word.toString(16).padStart(8, '0')).join('')
}

function packOption(pack: Pack) {
  const pluginProblem = pack.plugins?.find(plugin => plugin.problem && plugin.installed)?.problem
  const missingPlugin = pack.plugins?.some(plugin => !plugin.installed)
  const problem = pack.problem ?? pluginProblem
  const unavailable = problem
    ? `${problem.message} (${problem.code})`
    : missingPlugin
      ? 'A required plugin is unavailable.'
      : undefined
  return {
    id: pack.id,
    title: pack.title || 'Unnamed pack',
    version: pack.version || '',
    description: pack.description || (pack.has_declaration ? 'Includes a starter catalog schema.' : 'Uses a catalog app preset.'),
    icon: pack.icon || (unavailable ? 'tabler:package-off' : 'tabler:package'),
    ui_app: pack.ui_app,
    has_starter: pack.has_starter === true,
    disabled: !!unavailable,
    unavailable,
  }
}

const packChoices = computed(() => [
  {
    id: '',
    title: 'Empty catalog',
    version: '',
    description: 'Set up families, fields and channels after creating the catalog.',
    icon: 'tabler:packages',
    ui_app: undefined as string | undefined,
    has_starter: false,
    disabled: false,
    unavailable: undefined as string | undefined,
  },
  ...packs.value.map(packOption),
])

const chosenPack = computed(() => packChoices.value.find(choice => choice.id === selectedPack.value))

const appChoices = computed(() => [
  { id: '', title: 'Default Products UI' },
  ...uiApps.value.map(app => ({ id: app.id, title: app.title })),
])

const valid = computed(() => !!title.value.trim() && !!chosenPack.value && !chosenPack.value.disabled)

async function loadPacks() {
  const generation = discoveryReads.begin()
  loadingPacks.value = true
  discoveryError.value = undefined
  try {
    const result = await pim.listPacks()
    if (!discoveryReads.current(generation)) return
    packs.value = result.packs ?? []
    uiApps.value = result.ui_apps ?? []
  } catch (e) {
    if (discoveryReads.current(generation)) {
      discoveryError.value = presentError(e, 'Could not load catalog packs.')
    }
  } finally {
    if (discoveryReads.current(generation)) loadingPacks.value = false
  }
}

watch(selectedPack, (id) => {
  const pack = packs.value.find(item => item.id === id)
  selectedApp.value = pack?.ui_app && uiApps.value.some(app => app.id === pack.ui_app) ? pack.ui_app : ''
  starter.value = true
})

watch(() => props.visible, visible => {
  discoveryReads.begin()
  if (!visible) return
  idempotencyKey = freshKey()
  attempted = ''
  title.value = ''
  selectedPack.value = ''
  selectedApp.value = ''
  starter.value = true
  error.value = undefined
  discoveryError.value = undefined
  packs.value = []
  uiApps.value = []
  void loadPacks()
}, { immediate: true })

async function create() {
  const name = title.value.trim()
  if (!name || !valid.value || busy.value) return
  const options: { pack?: string; version?: string; ui_app?: string; starter?: boolean } = {}
  if (selectedPack.value) {
    options.pack = selectedPack.value
    if (chosenPack.value?.version) options.version = chosenPack.value.version
    if (chosenPack.value?.has_starter) options.starter = starter.value
  }
  if (selectedApp.value && selectedApp.value !== chosenPack.value?.ui_app) {
    options.ui_app = selectedApp.value
  }
  const request = JSON.stringify([name, options])
  if (attempted && attempted !== request) idempotencyKey = freshKey()
  attempted = request
  busy.value = true
  error.value = undefined
  try {
    const result = await pim.createCatalog(name, idempotencyKey, undefined, {}, options)
    title.value = ''
    emit('close')
    emit('created', result.catalog_id)
  } catch (e) {
    error.value = presentError(e, 'Could not create the catalog.')
  } finally {
    busy.value = false
  }
}
</script>
<template>
  <NativeDialog :visible="visible" label="Create catalog" :busy="busy" @close="emit('close')">
    <form class="dialog-box" @submit.prevent="create">
      <h2>Create catalog</h2>
      <p class="muted">After creating it, set up the product families and fields it needs.</p>
      <label class="pim-stack" :for="titleId">
        <span class="small muted">Catalog name</span>
        <InputText :id="titleId" v-model="title" autofocus placeholder="For example, Outdoor equipment" :disabled="busy" />
      </label>

      <p v-if="loadingPacks" class="muted small" role="status">Loading packs…</p>
      <AdminError v-if="discoveryError" :error="discoveryError">
        <Button type="button" label="Reload packs" severity="secondary" outlined size="small" :disabled="busy || loadingPacks" @click="loadPacks()" />
      </AdminError>

      <div v-if="packs.length" class="pim-stack tight">
        <span class="small muted">Catalog pack</span>
        <SelectButton
          v-model="selectedPack"
          class="pim-pack-choices"
          :options="packChoices"
          optionLabel="title"
          optionValue="id"
          optionDisabled="disabled"
          :allowEmpty="false"
          :disabled="busy"
          aria-label="Catalog pack"
        >
          <template #option="{ option }">
            <span class="pim-pack-choice">
              <span class="pim-pack-choice-head">
                <Icon :icon="option.icon" aria-hidden="true" />
                <strong>{{ option.title }}</strong>
                <span v-if="option.version" class="muted small">{{ option.version }}</span>
              </span>
              <span class="muted small">{{ option.description }}</span>
              <span v-if="option.disabled" class="pim-pack-unavailable">{{ option.unavailable }}</span>
            </span>
          </template>
        </SelectButton>
      </div>

      <label v-if="selectedPack && chosenPack?.has_starter" class="row small">
        <ToggleSwitch v-model="starter" :disabled="busy" aria-label="Include starter items" />
        Include starter items
      </label>

      <div v-if="uiApps.length" class="pim-stack tight">
        <label :id="appId" class="small muted">Catalog app</label>
        <Select
          v-model="selectedApp"
          :aria-labelledby="appId"
          :options="appChoices"
          optionLabel="title"
          optionValue="id"
          appendTo="self"
          :disabled="busy"
        />
      </div>

      <AdminError v-if="error" :error="error" />
      <div class="dialog-actions">
        <Button type="button" severity="secondary" outlined :disabled="busy" @click="emit('close')">
          <Icon icon="tabler:x" aria-hidden="true" /> Cancel
        </Button>
        <Button type="submit" :disabled="busy || !valid" :loading="busy">Create catalog</Button>
      </div>
    </form>
  </NativeDialog>
</template>
