<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import Select from 'primevue/select'
import Checkbox from 'primevue/checkbox'
import { computed, onUnmounted, ref, watch } from 'vue'
import { on } from '@wippy-fe/proxy'
import { latestRequest } from '@kickside/ui-kit/latestRequest'
import { useProps, useEvents, useHostVisibilityRefresh } from '@wippy-fe/webcomponent-vue'
import { inventory } from '../api'
import type { Location, Ref } from '../types'

// Picks a location for a ships_from link; the value is a ref (or a set of
// refs) as JSON text, the change carries the same shape back.
const props = useProps<{ catalogId?: string; kind?: string; value?: string; readonly?: boolean; cardinality?: string; context?: string; label?: string }>()
const emit = useEvents<{ change: { value: unknown } }>()

const locations = ref<Location[]>([])
const error = ref('')
const begin = latestRequest()

const parsed = computed<unknown>(() => {
  const raw = props.value.value
  if (typeof raw !== 'string' || raw === '') return null
  try { return JSON.parse(raw) as unknown } catch { return null }
})
const many = computed(() => props.value.cardinality === 'list' || props.value.cardinality === 'set')
const label = computed(() => props.value.label || 'Location')
const readonly = computed(() => props.value.readonly === true)
const selected = computed<string[]>(() => {
  const v = parsed.value
  const one = (x: unknown): string | null => (x && typeof x === 'object' && 'ref' in (x as Ref) ? (x as Ref).ref[1] : null)
  if (Array.isArray(v)) return v.map(one).filter((s): s is string => !!s)
  const s = one(v)
  return s ? [s] : []
})

function refOf(id: string): Ref { return { ref: [props.value.kind ?? 'inventory.location', id] } }
function pick(id: string | null) {
  if (props.value.readonly) return
  emit('change', { value: id ? refOf(id) : undefined })
}
function toggle(id: string, on: boolean) {
  if (props.value.readonly) return
  const next = selected.value.filter((s) => s !== id)
  if (on) next.push(id)
  emit('change', { value: next.map(refOf) })
}

async function load() {
  const current = begin(), catalog = props.value.catalogId
  if (!catalog) { locations.value = []; return }
  error.value = ''
  try {
    const result = await inventory.locations(catalog)
    if (current()) locations.value = result
  } catch (e) {
    if (current()) error.value = e instanceof Error ? e.message : 'Could not load locations.'
  }
}
let stop = () => {}
watch(() => props.value.catalogId, (catalog, previous) => {
  stop()
  stop = catalog ? on(`component.${catalog}`, () => { void load() }) : () => {}
  if (previous !== undefined) void load()
}, { immediate: true })
useHostVisibilityRefresh(load)
onUnmounted(() => { stop(); begin() })
</script>

<template>
  <div v-if="error" class="kx-err">{{ error }}</div>
  <div v-else-if="many" role="group" :aria-label="label" class="row" style="flex-wrap: wrap; gap: 6px">
    <label v-for="l in locations" :key="l.location_id" class="row">
      <Checkbox :model-value="selected.includes(l.location_id)" :disabled="readonly" @update:model-value="toggle(l.location_id, $event)" binary /> {{ l.title }}
    </label>
  </div>
  <Select v-else class="pim-picker" :aria-label="label" :model-value="selected[0] ?? null" placeholder="No location" :show-clear="!readonly && selected.length > 0" :disabled="readonly" @update:model-value="pick($event)" :options="locations.map((l) => ({ value: l.location_id, label: String(l.title) + (!l.active ? ' (inactive)' : '') }))" option-label="label" option-value="value" appendTo="self" />
</template>
