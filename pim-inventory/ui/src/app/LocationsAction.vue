<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import InputText from 'primevue/inputtext'
import ToggleSwitch from 'primevue/toggleswitch'
import { Icon } from '@iconify/vue'
import Button from 'primevue/button'
import Dialog from 'primevue/dialog'
import EmptyState from '@kickside/ui-kit/EmptyState.vue'
import { ref } from 'vue'
import { useProps, useEvents } from '@wippy-fe/webcomponent-vue'
import { inventory } from '../api'
import type { Location } from '../types'

// Catalog action: a button that opens the locations dialog. Emits done when a
// location changed so the page reloads its extensions.
const props = useProps<{ catalogId?: string; productIds?: string[]; target?: string }>()
const emit = useEvents<{ done: Record<string, never> }>()

const open = ref(false)
const locations = ref<Location[]>([])
const error = ref('')
const busy = ref(false)
const code = ref('')
const title = ref('')
const changed = ref(false)

async function load() {
  const catalog = props.value.catalogId
  if (!catalog) return
  error.value = ''
  try { locations.value = await inventory.locations(catalog) } catch (e) { error.value = e instanceof Error ? e.message : 'Could not load the locations.' }
}

function show() { open.value = true; void load() }
function close() { open.value = false; if (changed.value) { changed.value = false; emit('done', {}) } }

async function add() {
  const catalog = props.value.catalogId
  if (!catalog || !code.value.trim() || !title.value.trim()) return
  busy.value = true
  error.value = ''
  try {
    await inventory.upsertLocation(catalog, { code: code.value.trim().toLowerCase(), title: title.value.trim() })
    code.value = ''
    title.value = ''
    changed.value = true
    await load()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'The location was refused.'
  } finally {
    busy.value = false
  }
}

async function toggle(l: Location) {
  const catalog = props.value.catalogId
  if (!catalog) return
  busy.value = true
  try {
    await inventory.upsertLocation(catalog, { id: l.location_id, code: l.code, title: l.title, active: !l.active })
    changed.value = true
    await load()
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'The change was refused.'
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <Button type="button" @click="show" severity="secondary" outlined><Icon icon="tabler:map-pin" aria-hidden="true" /> Locations</Button>
  <Dialog :visible="open" modal :draggable="false" :closable="!busy" :close-on-escape="!busy" header="Locations" class="pim-dialog" append-to="self" @update:visible="visible => { if (!visible) close() }">
    <div class="pim-stack">
        <p class="muted small">{{ locations.length }} {{ locations.length === 1 ? 'location' : 'locations' }} in this catalog</p>
        <div v-if="error" class="kx-err" role="alert">{{ error }}</div>
        <EmptyState v-if="locations.length === 0" icon="tabler:map-pin" title="No locations yet" hint="Add a location to track stock." />
        <table v-else class="pim-grid pim-table">
          <thead><tr><th>Code</th><th>Title</th><th>Active</th></tr></thead>
          <tbody>
            <tr v-for="l in locations" :key="l.location_id">
              <td class="mono pim-one-line" :title="l.code">{{ l.code }}</td>
              <td class="pim-one-line" :title="l.title">{{ l.title }}</td>
              <td><ToggleSwitch :disabled="busy" @update:model-value="toggle(l)" class="row" :model-value="l.active" :aria-label="`Active ${l.title}`" /></td>
            </tr>
          </tbody>
        </table>
        <form id="location-create" class="pim-location-form" @submit.prevent="add">
          <InputText v-model="code" type="text" placeholder="code" aria-label="Location code" pattern="[a-z0-9][a-z0-9_-]*" required class="mono pim-location-code" />
          <InputText v-model="title" type="text" placeholder="Title" aria-label="Location title" required class="pim-location-title" />
          <Button type="submit" :disabled="busy">Add</Button>
        </form>
        <div class="pim-dialog-actions"><Button type="button" :disabled="busy" @click="close" severity="secondary" outlined>Done</Button></div>
    </div>
  </Dialog>
</template>
